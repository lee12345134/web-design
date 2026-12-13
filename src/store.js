/* Saved progress for one learner on one device (localStorage).
   Everything the app remembers lives here: coins, words, room, stamps, daily study log, quests. */
import { useSyncExternalStore } from 'react';

const KEY = 'cev-data-v1';

export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const mmdd = (d = new Date()) => `${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

const STARTER = [
  { id: 1, word: 'cozy', pos: 'adj.', mean: 'warm, comfortable and relaxing', ex: 'The café is so cozy on rainy days.', status: 'review', src: 'Starter', stars: 1 },
  { id: 2, word: 'get the hang of', pos: 'idiom', mean: 'to learn how to do something', ex: 'You’ll get the hang of it in a few days.', status: 'review', src: 'Starter', stars: 2 },
  { id: 3, word: 'catch up', pos: 'phr.', mean: 'to talk about what is new in each other’s lives', ex: 'Let’s grab a coffee and catch up.', status: 'review', src: 'Starter', stars: 1 },
];

export const QUESTS = [
  { id: 'chat', t: 'Say 3 things to a neighbor', ev: 'chat', n: 3, r: 20, go: 'village' },
  { id: 'opic', t: 'Answer one OPIc question', ev: 'opic', n: 1, r: 30, go: 'downtown' },
  { id: 'iv', t: 'Finish a video job interview', ev: 'interview', n: 1, r: 50, go: 'room' },
  { id: 'review', t: 'Flash-review 10 words', ev: 'review', n: 10, r: 20, go: 'vocab' },
];
export const QUEST_BONUS = 50;

export const STAMP_LIST = [
  { id: 'uk', f: '🇬🇧', t: 'UK VISITOR', c: '#B4413C', how: 'Chat with Mia' },
  { id: 'ie', f: '🇮🇪', t: 'IRELAND', c: '#2F7D4F', how: 'Find a message bottle' },
  { id: 'ca', f: '🇨🇦', t: 'CANADA eTA', c: '#2F6E9E', how: 'Answer an OPIc question' },
  { id: 'us', f: '🇺🇸', t: 'USA F-1', c: '#3D4F8A', how: 'Pass the visa interview' },
  { id: 'au', f: '🇦🇺', t: 'AUS WHV', c: '#A87A20', how: 'Finish a job interview' },
  { id: 'nz', f: '🇳🇿', t: 'NZ WHV', c: '#6B5D50', how: 'Study 7 days in a row' },
];

const fresh = () => ({
  v: 1,
  coins: 100, earned: 0,
  vocab: STARTER, nextId: 4,
  outfit: 'sit', wall: 'oat',
  decorOwned: { plant: 1, cat: 1 }, decorOn: { plant: true, cat: true },
  days: {},            // 'YYYY-MM-DD' → { t: { speak, vocab, listen, write, play } (seconds), ev: { chat, opic, ... }, words }
  totals: {},          // lifetime event counts
  stamps: {},          // id → 'MM.DD'
  quests: { date: '', got: {}, bonus: false },
  tips: [],            // coach notes: { t, src, d }
  bestStreak: 0,
  letters: { last: '', sent: 0 },
});

let S;
try { S = { ...fresh(), ...(JSON.parse(localStorage.getItem(KEY)) || {}) }; } catch (e) { S = fresh(); }
const subs = new Set();
const notes = new Set();
let saveT;
const persist = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }, 250); };
const emit = () => { subs.forEach((f) => f()); persist(); };
const notify = (m) => notes.forEach((f) => f(m));

export const getS = () => S;
export const setS = (fn) => { S = { ...S, ...(typeof fn === 'function' ? fn(S) : fn) }; emit(); };
export const useStore = (sel = (s) => s) => sel(useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, getS));
export const onNotify = (f) => { notes.add(f); return () => notes.delete(f); };
try { window.addEventListener('pagehide', () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }); } catch (e) {}

/* ---------- coins ---------- */
export const addCoins = (n) => setS((s) => ({ coins: Math.max(0, s.coins + n), earned: s.earned + Math.max(0, n) }));

/* ---------- words ---------- */
export const hasWord = (w) => S.vocab.some((v) => v.word.toLowerCase() === String(w).toLowerCase());
export const addWords = (ws) => {
  const add = [];
  let id = S.nextId;
  for (const w of ws) {
    if (!w || !w.word || hasWord(w.word) || add.some((a) => a.word.toLowerCase() === w.word.toLowerCase())) continue;
    add.push({ status: 'review', stars: 1, ...w, id: id++, added: dayKey() });
  }
  if (add.length) { setS((s) => ({ vocab: [...add, ...s.vocab], nextId: id })); track('saved', { n: add.length }); }
  return add.length;
};
export const setWordStatus = (id, status) => setS((s) => ({ vocab: s.vocab.map((v) => (v.id === id && v.status !== 'bottle' ? { ...v, status } : v)) }));
export const removeWord = (id) => setS((s) => ({ vocab: s.vocab.filter((v) => v.id !== id) }));

/* ---------- coach notes ---------- */
export const addTip = (t, src) => {
  t = String(t || '').trim(); if (!t) return;
  setS((s) => ({ tips: [{ t, src, d: mmdd() }, ...s.tips.filter((x) => x.t !== t)].slice(0, 20) }));
};

/* ---------- streaks & levels ---------- */
const activeDay = (d) => { const x = S.days[d]; if (!x) return false; const sec = Object.values(x.t || {}).reduce((a, b) => a + b, 0); return sec >= 60 || Object.keys(x.ev || {}).length > 0; };
export const streak = () => {
  let d = new Date(); if (!activeDay(dayKey(d))) d = addDays(d, -1);
  let n = 0; while (activeDay(dayKey(d)) && n < 3650) { n++; d = addDays(d, -1); }
  return n;
};
const TITLES = ['Kitten', 'Curious Cat', 'Village Cat', 'Forest Cat', 'River Cat', 'Café Regular', 'Star Cat', 'Moon Cat', 'Legend Cat'];
export const level = (earned = S.earned) => { const lv = 1 + Math.floor(earned / 250); return { lv, title: TITLES[Math.min(TITLES.length - 1, Math.floor((lv - 1) / 3))], into: earned % 250, need: 250 }; };

const stampIt = (id) => {
  if (S.stamps[id]) return;
  const st = STAMP_LIST.find((x) => x.id === id);
  setS((s) => ({ stamps: { ...s.stamps, [id]: mmdd() } }));
  notify(`New passport stamp: ${st.f} ${st.t}`);
};

/* ---------- daily log, events, quests ---------- */
const today = () => { const k = dayKey(); const d = S.days[k] || { t: {}, ev: {}, words: 0 }; return [k, d]; };
const pruneDays = (days) => { const keys = Object.keys(days).sort(); return keys.length > 120 ? Object.fromEntries(keys.slice(-120).map((k) => [k, days[k]])) : days; };

export const questState = () => {
  const [k, d] = today();
  const got = S.quests.date === k ? S.quests.got : {};
  return QUESTS.map((q) => ({ ...q, have: Math.min(q.n, d.ev[q.ev] || 0), done: !!got[q.id] || (d.ev[q.ev] || 0) >= q.n }));
};

const checkQuests = () => {
  const [k, d] = today();
  let qs = S.quests.date === k ? S.quests : { date: k, got: {}, bonus: false };
  let gain = 0; const msgs = [];
  for (const q of QUESTS) if (!qs.got[q.id] && (d.ev[q.ev] || 0) >= q.n) { qs = { ...qs, got: { ...qs.got, [q.id]: 1 } }; gain += q.r; msgs.push(`Quest done: ${q.t} (+${q.r} coins)`); }
  if (!qs.bonus && QUESTS.every((q) => qs.got[q.id])) { qs = { ...qs, bonus: true }; gain += QUEST_BONUS; msgs.push(`All quests done! Bonus +${QUEST_BONUS} coins`); }
  if (qs !== S.quests) setS({ quests: qs });
  if (gain) { addCoins(gain); msgs.forEach((m, i) => setTimeout(() => notify(m), i * 2400)); }
};

/* track('chat', { who: 'mia', words: 6 }) — one learning event */
export function track(kind, x = {}) {
  const [k, d] = today();
  const n = x.n || 1;
  const nd = { ...d, ev: { ...d.ev, [kind]: (d.ev[kind] || 0) + n }, words: d.words + (x.words || 0) };
  const tot = { ...S.totals, [kind]: (S.totals[kind] || 0) + n };
  if (x.who) tot[`${kind}_${x.who}`] = (tot[`${kind}_${x.who}`] || 0) + n;
  if (x.words) tot.spoken = (tot.spoken || 0) + x.words;
  setS((s) => ({ days: pruneDays({ ...s.days, [k]: nd }), totals: tot }));
  if (kind === 'chat' && x.who === 'mia') stampIt('uk');
  if (kind === 'bottle') stampIt('ie');
  if (kind === 'opic') stampIt('ca');
  if (kind === 'embassy_pass') stampIt('us');
  if (kind === 'interview') stampIt('au');
  checkStreak();
  checkQuests();
}

const checkStreak = () => {
  const n = streak();
  if (n > S.bestStreak) setS({ bestStreak: n });
  if (n >= 7) stampIt('nz');
};

/* ---------- study time: counted while the app is open and being used ---------- */
const ACT = [];
export const pushAct = (cat) => { ACT.push(cat); return () => { const i = ACT.lastIndexOf(cat); if (i >= 0) ACT.splice(i, 1); }; };
let lastTouch = Date.now(), baseAct = 'play';
export const setBaseAct = (c) => { baseAct = c; };
try {
  ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach((e) => window.addEventListener(e, () => { lastTouch = Date.now(); }, { passive: true, capture: true }));
  setInterval(() => {
    if (document.hidden) return;
    const talking = !!(window.speechSynthesis && window.speechSynthesis.speaking);
    if (!talking && Date.now() - lastTouch > 90000) return;
    const cat = talking ? 'listen' : ACT[ACT.length - 1] || baseAct;
    if (!cat) return;
    const [k, d] = today();
    const wasActive = activeDay(k);
    setS((s) => ({ days: pruneDays({ ...s.days, [k]: { ...d, t: { ...d.t, [cat]: (d.t[cat] || 0) + 5 } } }) }));
    if (!wasActive && activeDay(k)) checkStreak();
  }, 5000);
} catch (e) {}

export const minutesOn = (k) => Math.round(Object.values((S.days[k] || {}).t || {}).reduce((a, b) => a + b, 0) / 60);
export const lastNDays = (n, end = new Date()) => Array.from({ length: n }, (_, i) => addDays(end, i - n + 1));

/* ---------- daily letter ---------- */
export const markLetterRead = () => setS((s) => ({ letters: { ...s.letters, last: dayKey() } }));
export const letterUnread = () => S.letters.last !== dayKey();
export const letterSent = () => setS((s) => ({ letters: { ...s.letters, sent: s.letters.sent + 1, sentDay: dayKey() } }));

/* ---------- backup ---------- */
export const exportData = () => JSON.stringify({ app: 'cozy-english-village', at: new Date().toISOString(), name: localStorage.getItem('cev-name') || '', data: S });
export const importData = (text) => {
  const o = JSON.parse(text);
  if (!o || o.app !== 'cozy-english-village' || !o.data || !Array.isArray(o.data.vocab)) throw new Error('not a backup');
  S = { ...fresh(), ...o.data }; emit();
  try { if (o.name) localStorage.setItem('cev-name', o.name); } catch (e) {}
  return o.name || '';
};
export const resetData = () => { S = fresh(); emit(); };
