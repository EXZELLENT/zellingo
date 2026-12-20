const clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>{t=clamp(t);return t*t*(3-2*t)},bell=(x,y)=>Math.exp(-x*x-y*y);


// Web Speech doesn't expose a waveform. Only animate during actual playback.
export function deviceVoice(t) {
 const beat = Math.sin(t*23) + .55*Math.sin(t*37);
 return [.1 + .68*clamp(.45 + .44*beat), .34*Math.sin(t*17)];
}

export function animateAstra(face, stillSrc, speechSrc, sample) {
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
async function texture(src){
 const img=new Image();img.src=src;await img.decode();
 const canvas=document.createElement('canvas');canvas.width=canvas.height=D;let c=canvas.getContext('2d');c.drawImage(img,0,0,D,D);return c.getImageData(0,0,D,D).data
}
const mesh=[],stride=6,N=W/stride;
for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
 const x=i*S*stride,y=j*S*stride,X=x-636,Y=y-443;
 const neck=1-ease((y-643)/152),mask=(1-ease((Math.hypot((x-607)/274,(y-429)/299)-.77)/.43))*neck*ease((y-123)/95);
 const z=mask*(145*Math.sqrt(Math.max(0,1-(X/225)**2-(Y/271)**2))+53*bell((X-3)/29,(Y-53)/58)+25*bell((X-10)/92,(Y-134)/71)-18*bell((Math.abs(X)-66)/36,Y/35)+40);
 mesh.push({X,Y,z,mask,jaw:bell((X-13)/118,(y-651)/62),chest:0})
}
let wasOpen=false,firstFrame=true;let last=-1,blinkAt=1.6,turnAt=0,target=0,yaw=0,vel=0;
const uv=new Float32Array(mesh.length*2),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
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
 const breath=0;
 // Project the head and jaw with a depth profile. The surrounding lake and wings stay anchored.
 for(let k=0;k<mesh.length;k++){
  const {X,Y,z,mask,jaw,chest}=mesh[k],rx=X*ca+z*sa,rz=z*ca-X*sa,ry=Y*cp-rz*sp;
  uv[2*k]=636+X-mask*(rx*cr-ry*sr-X);
  uv[2*k+1]=443+Y-mask*(rx*sr+ry*cr-Y)-jaw*open*18-chest*breath
 }
 for(let j=0;j<H;j++){
  if(!firstFrame&&(j<62||j>463))continue;
  const line=Math.floor(j/stride),q=j/stride-line;
  let index=j*W*4;
  for(let block=0;block<N;block++){
   if(!firstFrame&&(block<13||block>103)){index+=4*stride;continue}
   let k=(line*(N+1)+block)*2,l=k+2*(N+1);
   let x=uv[k]*(1-q)+uv[l]*q,y=uv[k+1]*(1-q)+uv[l+1]*q;
   const dx=(uv[k+2]*(1-q)+uv[l+2]*q-x)/stride,dy=(uv[k+3]*(1-q)+uv[l+3]*q-y)/stride;
   for(let h=0;h<stride;h++,x+=dx,y+=dy,index+=4){
    let u=x,v=y,mix=0,ax=x,ay=y;
    if(x>482&&x<771&&y>379&&y<510&&blink>0){
     const left=x<628,c=left?559:696,f=left?446:429;
     const r=y-f+.13*(x-c);
     const wt=blink*(1-ease((Math.abs(x-c)-32)/28))*(1-ease((Math.abs(r)-16)/24));
     v+=wt*(r<2? -10:6);ay+=7*(1-blink);mix=ease(wt*1.3)
    }
    if(x>527&&x<770&&y>518&&y<692&&(open>0||round!==0)){
     const a=x-650,r=y-579+.155*a+.00285*a*a;
     const edge=1-ease((Math.abs(a)-49)/52);
     const weight=edge*(1-ease((Math.abs(r-5)-31)/42));
     u=x+weight*a*round*.32;ax=u;
     const offset=579-.155*(u-650)-.00285*(u-650)**2;
     const height=Math.max(.01,open)*(1-ease((Math.abs(u-650)-23)/45));
     const top=-height*7, bottom=height*28;
     let ro=r;
     if(r<top)ro=r-top;else if(r>bottom)ro=r-bottom;else ro=0;
     v=y+weight*(offset+ro-y);
     const alt=r<top?r-top-3:r>bottom?r-bottom+35:-3+(r-top)*38/Math.max(.1,bottom-top);
     ay=offset+alt;mix=weight*ease(open*4.6)*(1-ease((Math.abs(u-650)-45)/27));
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
 ctx.putImageData(frame,0,0);firstFrame=false;
}

  Promise.all([texture(stillSrc),texture(speechSrc)]).then(([a,b])=>{
   if(disposed)return;
   still=a;other=b;blinkAt=performance.now()/1000+1.5;
   raf=requestAnimationFrame(render);face.style.opacity="1"
  }).catch(()=>{face.style.opacity="0"});
  return ()=>{disposed=true;observer?.disconnect();cancelAnimationFrame(raf)};
}
