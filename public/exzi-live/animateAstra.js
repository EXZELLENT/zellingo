const clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>{t=clamp(t);return t*t*(3-2*t)},bell=(x,y)=>Math.exp(-x*x-y*y);


// Web Speech supplies playback events, and some engines also report word boundaries.
// Reset the syllable envelope at each word and follow the selected playback rate.
export function trackSpeech(utterance) {
 let start=0,active=false;
 const mark=()=>{ start=performance.now()/1000; };
 utterance.onboundary=e=>{ if(active && e.name!=="sentence")mark(); };
 utterance.onpause=()=>{active=false;};
 utterance.onresume=()=>{active=true;mark();};
 return {
   begin(){active=true;mark();},
   sample(t){
     if(!active)return [0,0];
     const dt=Math.max(0,t-start)*(utterance.rate||1);
     const beat=Math.sin(dt*24)+.36*Math.sin(dt*37);
     return [.055+.73*clamp(.48+.48*beat),.35*Math.sin(dt*17)];
   }
 };
}

export function animateAstra(face, tutor, root, sample) {
 if(!face || typeof window.Image.prototype.decode!=="function")return;
 const ctx=face.getContext("2d",{alpha:false});
 if(!ctx)return;
 let disposed=false,raf,onscreen=true;
 const observer=typeof IntersectionObserver!=="undefined" ? new IntersectionObserver(([entry])=>{
   onscreen=entry.isIntersecting;
 }) : null;
 observer?.observe(face);
const W=600,H=600,S=1254/W,D=1254,frame=ctx.createImageData(W,H),pix=frame.data;
let still,other;
 const scale=D/tutor.size;
 const [lx,ly,rxEye,ryEye]=tutor.eyes.map(n=>n*scale);
 const [mx,my,half]=tutor.lips.map(n=>n*scale);
 const slope=tutor.lips[3];
 const [tx,topLip,lowerLip,talkWidth]=tutor.speech.map(n=>n*scale);
 const cx=(lx+rxEye)/2,cy=(ly+ryEye)/2;
 const span=(rxEye-lx)/137,vertical=(my-cy)/141;
 const seam=dx=>my+slope*dx-5*span*(dx/half)**2;
async function texture(src){
 const img=new Image();img.src=src;await img.decode();
 const canvas=document.createElement('canvas');canvas.width=canvas.height=D;let c=canvas.getContext('2d');c.drawImage(img,0,0,D,D);return c.getImageData(0,0,D,D).data
}
const mesh=[],stride=6,N=W/stride;
for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
 const x=i*S*stride,y=j*S*stride,X=x-cx,Y=y-cy;
 const nx=X/span,ny=Y/vertical;
 const neck=1-ease((ny-200)/152);
 const mask=(1-ease((Math.hypot(nx/244,ny/282)-.76)/.42))*neck*ease((ny+296)/112);
 const z=mask*span*(145*Math.sqrt(Math.max(0,1-(nx/225)**2-(ny/271)**2))
   +53*bell(nx/29,(ny-53)/58)+25*bell(nx/92,(ny-134)/71)
   -18*bell((Math.abs(nx)-66)/36,ny/35)+40);
 mesh.push({X,Y,z,mask,jaw:bell((x-mx)/(118*span),(y-my-72*vertical)/(62*vertical))})
}
let wasOpen=false,firstFrame=true;let last=-1,blinkAt=1.6,turnAt=0,target=0,yaw=0,vel=0;
const uv=new Float32Array(mesh.length*2),reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
function render(ms){
 if(disposed)return; raf=requestAnimationFrame(render);if(ms-last<29||document.hidden||!onscreen)return;
 const t=ms*.001,dt=Math.min(.07,(ms-last)/1000);last=ms;
 if(t>blinkAt+.24)blinkAt=t+2.55+Math.random()*3;
 const blink=reduced?0:ease((t-blinkAt)/.077)*ease((blinkAt+.21-t)/.119);
 if(t>turnAt){target=(target>0?-1:1)*(.032+.049*Math.random());turnAt=t+1.65+Math.random()*2.2}
 vel+=((target-yaw)*21-vel*8.6)*dt;yaw+=vel*dt;
 const [open,round]=sample(t);
 if(reduced&&!firstFrame&&!open&&!wasOpen)return;
 wasOpen=open>0;const playing=open>.03;
 const ang=reduced?0:yaw, pitch=reduced?0:.018*Math.sin(t*1.52)+(playing?.034*Math.sin(t*5):0),roll=reduced?0:.016*Math.sin(t*1.33)+.22*ang;
 const ca=Math.cos(ang),sa=Math.sin(ang),cp=Math.cos(pitch),sp=Math.sin(pitch),cr=Math.cos(roll),sr=Math.sin(roll);

 // Project the head and jaw with a depth profile. The surrounding lake and wings stay anchored.
 for(let k=0;k<mesh.length;k++){
  const {X,Y,z,mask,jaw}=mesh[k],rx=X*ca+z*sa,rz=z*ca-X*sa,ry=Y*cp-rz*sp;
  uv[2*k]=cx+X-mask*(rx*cr-ry*sr-X);
  uv[2*k+1]=cy+Y-mask*(rx*sr+ry*cr-Y)-jaw*open*18*vertical
 }
 for(let j=0;j<H;j++){
  if(!firstFrame&&(j<20||j>498))continue;
  const line=Math.floor(j/stride),q=j/stride-line;
  let index=j*W*4;
  for(let block=0;block<N;block++){
   if(!firstFrame&&(block<5||block>95)){index+=4*stride;continue}
   let k=(line*(N+1)+block)*2,l=k+2*(N+1);
   let x=uv[k]*(1-q)+uv[l]*q,y=uv[k+1]*(1-q)+uv[l+1]*q;
   const dx=(uv[k+2]*(1-q)+uv[l+2]*q-x)/stride,dy=(uv[k+3]*(1-q)+uv[l+3]*q-y)/stride;
   for(let h=0;h<stride;h++,x+=dx,y+=dy,index+=4){
    let u=x,v=y,mix=0,ax=x,ay=y;
    if(blink>0 && Math.abs(y-cy)<56*span){
     const left=x<cx,c=left?lx:rxEye,f=left?ly:ryEye;
     const r=(y-f-slope*(x-c))/span;
     const wt=blink*(1-ease((Math.abs(x-c)/span-36)/27))*(1-ease((Math.abs(r)-16)/24));
     v+=span*wt*(r<2?-10:6);
     ay+=span*7*(1-blink);
     mix=ease(wt*1.3);
    }
    if((open>0||round!==0)&&Math.abs(x-mx)<1.65*half&&Math.abs(y-my)<105*vertical){
     const a=x-mx,r=y-seam(a);
     const edge=1-ease((Math.abs(a)/half-.74)/.85);
     const weight=edge*(1-ease((Math.abs(r/vertical-5)-31)/42));
     u=x+weight*a*round*.32;
     const norm=(u-mx)/half;
     const height=Math.max(.01,open)*(1-ease((Math.abs(norm)-.34)/.68));
     const top=-height*8*vertical,bottom=height*30*vertical;
     const ro=r<top?r-top:r>bottom?r-bottom:0;
     v=y+weight*(seam(u-mx)+ro-y);
     ax=tx+norm*talkWidth;
     const offset=slope*(ax-tx)-5*span*norm*norm;
     ay=offset+(r<top?topLip+r-top:r>bottom?lowerLip+r-bottom:
       topLip+(r-top)*(lowerLip-topLip)/Math.max(.1,bottom-top));
     mix=weight*ease(open*4.6)*(1-ease((Math.abs(norm)-.68)/.44));
    }
    const a=4*((v|0)*D+(u|0)),b=4*((ay|0)*D+(ax|0)),fx=u%1,fy=v%1;
    for(let n=0;n<3;n++){
     let z=a+n,base=(still[z]*(1-fx)+still[z+4]*fx)*(1-fy)+(still[z+D*4]*(1-fx)+still[z+D*4+4]*fx)*fy;
     if(mix){let r=b+n,g=ax%1,d=ay%1;let alt=(other[r]*(1-g)+other[r+4]*g)*(1-d)+(other[r+D*4]*(1-g)+other[r+D*4+4]*g)*d;base+=(alt-base)*mix}
     pix[index+n]=base
    }
    pix[index+3]=255
   }
  }
 }
 ctx.putImageData(frame,0,0);
 if(firstFrame)face.style.opacity="1";
 firstFrame=false;
}

  Promise.all([texture(root+tutor.rest),texture(root+tutor.talk)]).then(([a,b])=>{
   if(disposed)return;
   still=a;other=b;blinkAt=performance.now()/1000+1.5;
   raf=requestAnimationFrame(render)
  }).catch(()=>{if(!disposed)face.style.opacity="0"});
  return ()=>{disposed=true;face.style.opacity="0";observer?.disconnect();cancelAnimationFrame(raf)};
}
