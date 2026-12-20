let talking=false;
import('./animateAstra.js').then(({animateAstra,deviceVoice})=>{
  animateAstra(document.querySelector('.portrait canvas'),'astra-rest.jpg','astra-talk.jpg',
    t=>talking ? deviceVoice(t) : [0,0]);
}).catch(()=>{ /* The portrait and exercise work without animation. */ });
const el = id => document.getElementById(id);
const questions = [
  ['Wo arbeiten Sie?', 'Where do you work?', 'Ich arbeite im Hotel.', 'I work in a hotel. With ich, arbeiten becomes arbeite.'],
  ['Welche Aufgaben haben Sie?', 'What duties do you have?', 'Ich begrüße die Gäste.', 'I welcome the guests. Die Gäste is plural.'],
  ['Was sind Ihre Stärken?', 'What are your strengths?', 'Ich arbeite gern im Team.', 'I enjoy teamwork. Gern expresses enjoyment.']
];
let index = 0, speech, recognition;
const statusText = text => el('status').textContent = text;
function stop() {
  const active = recognition;
  recognition = speech = null;
  active?.abort();
  window.speechSynthesis?.cancel();
  talking=false;
  el('mic').textContent = 'Speak';
}
function show() {
  stop();
  el('answer').value = '';
  el('hint').open = false;
  statusText('');
  el('step').textContent = 'QUESTION ' + (index + 1) + ' / 3';
  ['question','en','model','tip'].forEach((id,i) => el(id).textContent = questions[index][i]);
  el('next').textContent = index === 2 ? 'Finish practice' : 'Next question →';
}
function play(field, rate) {
  stop();
  statusText('');
  if (!window.speechSynthesis) return statusText('Playback unavailable. Read the sentence aloud.');
  const s = speech = new SpeechSynthesisUtterance(el(field).textContent);
  s.lang = 'de-DE';
  s.rate = rate;
  s.onstart = () => { if (speech === s) talking=true; };
  s.onend = s.onerror = e => {
    if (speech !== s) return;
    speech = null;
    talking=false;
    if (e.error) statusText('German audio unavailable. Read the sentence aloud.');
  };
  speechSynthesis.speak(s);
}
el('listen').onclick = () => play('question', .9);
el('slow').onclick = () => play('question', .65);
el('repeat').onclick = () => play('model', .8);
el('mic').onclick = () => {
  if (recognition) { stop(); statusText('Microphone off.'); return; }
  stop();
  const API = window.SpeechRecognition || window.webkitSpeechRecognition;
  const unavailable = () => statusText('On-device German transcription unavailable. Please type instead.');
  if (!API || !('processLocally' in API.prototype)) return unavailable();
  try {
    const r = recognition = new API();
    r.lang = 'de-DE';
    r.processLocally = true;
    if (r.processLocally !== true) { recognition = null; return unavailable(); }
    r.onresult = e => {
      if (recognition === r) el('answer').value = e.results[0][0].transcript;
    };
    r.onerror = () => { if (recognition === r) { stop(); unavailable(); } };
    r.onend = () => { if (recognition === r) { recognition = null; el('mic').textContent = 'Speak'; statusText('Microphone off.'); } };
    r.start();
    el('mic').textContent = 'Stop microphone';
    statusText('Listening…');
  } catch { stop(); unavailable(); }
};
el('reset').onclick = () => { index = 0; el('practice').hidden = false; el('upgrade').hidden = true; show(); el('question').focus(); };
el('next').onclick = () => {
  if (!el('answer').value.trim()) {
    statusText('Type or speak your answer first.');
    el('answer').focus();
    return;
  }
  if (++index === questions.length) {
    stop();
    el('answer').value = '';
    el('practice').hidden = true;
    el('upgrade').hidden = false;
    el('finished').focus();
  } else { show(); el('question').focus(); }
};
window.addEventListener('pagehide', () => { stop(); el('answer').value = ''; });
show();
