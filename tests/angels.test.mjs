import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { tutors, favourite, remember } from "../public/exzi-live/tutors.js";
import { trackSpeech } from "../public/exzi-live/animateAstra.js";

test("each tutor has two matching square JPEGs and distinct landmarks", () => {
  assert.equal(new Set(tutors.map(t => t.id)).size, 9);
  assert.equal(new Set(tutors.map(t => t.eyes.join())).size, 9);
  for (const tutor of tutors) {
    for (const name of [tutor.rest, tutor.talk]) {
      const file = readFileSync(new URL("../public/exzi-live/" + name, import.meta.url));
      assert.equal(file.readUInt16BE(0), 0xffd8);
      let i = 2;
      while (![0xffc0,0xffc2].includes(file.readUInt16BE(i))) i += 2 + file.readUInt16BE(i+2);
      assert.equal(file.readUInt16BE(i+5), tutor.size);
      assert.equal(file.readUInt16BE(i+7), tutor.size);
    }
    assert.ok(tutor.eyes[0] < tutor.lips[0] && tutor.lips[0] < tutor.eyes[2]);
    assert.ok(tutor.eyes[1] < tutor.lips[1] && tutor.speech[1] < tutor.speech[2]);
  }
});

test("unknown IDs cannot load external images and selection persists", () => {
  const prior = Object.getOwnPropertyDescriptor(globalThis,"localStorage");
  const values = new Map();
  Object.defineProperty(globalThis,"localStorage",{ configurable:true, value:{
    getItem:k=>values.get(k) || "https://example.invalid",
    setItem:(k,v)=>values.set(k,v)
  }});
  try {
    assert.equal(favourite().id,"astra");
    for (const t of tutors) {
      remember(t);
      assert.equal(favourite(),t);
    }
    assert.equal(values.size,1);
  } finally {
    if (prior) Object.defineProperty(globalThis,"localStorage",prior);
    else delete globalThis.localStorage;
  }
});

test("word timing starts on playback and is quiet on pause", () => {
  const utterance = {rate:.8};
  const motion = trackSpeech(utterance);
  assert.deepEqual(motion.sample(0),[0,0]);
  motion.begin();
  utterance.onboundary({name:"word"});
  const now=performance.now()/1000;
  assert.notDeepEqual(motion.sample(now),motion.sample(now+.05));
  utterance.onpause();
  assert.deepEqual(motion.sample(now+.1),[0,0]);
  utterance.onresume();
  assert.ok(motion.sample(now+.2)[0]>0);
});
