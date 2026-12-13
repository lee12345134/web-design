import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { PROMPTS, normalizeMessages, IV_CLOSING } from './prompts.js';
import { useStore, getS, setS, addCoins as storeCoins, addWords, setWordStatus, removeWord, addTip, track, pushAct, setBaseAct, onNotify, streak, level, questState, QUEST_BONUS, STAMP_LIST, dayKey, mmdd, minutesOn, lastNDays, markLetterRead, letterUnread, letterSent, exportData, importData, resetData } from './store.js';
const useAct = (cat) => useEffect(() => pushAct(cat), []);
const wc = (t) => (String(t || '').match(/[A-Za-z']+/g) || []).length;
const P = ({ children }) => createPortal(children, document.getElementById('modal-root'));
import {
  Home, Map as MapIcon, Building2, Library, BarChart3, Sparkles, Laptop, Palette, Coins, Sun, Mail,
  Mic, MicOff, FileText, PhoneOff, X, Check, ChevronRight, Camera, Upload, Zap, Volume2, Timer,
  Send, Keyboard, Fish, Trees, Coffee, Drama, Waves, Stamp, Award, Flame, TrendingUp, Clock,
  Video, MonitorUp, Play, RotateCcw, Shield, Heart, ScanLine, ImagePlus, Star, Captions,
  ChevronLeft, Bell, Plus, Globe, Square, AlertTriangle, Bookmark, Eye, EyeOff, Gift, Wind,
  CheckCircle2, Circle, Briefcase, GraduationCap, Landmark, MessageCircle, Lock, Target, Sprout, ShoppingBasket, VolumeX, Pencil, Settings, Download, Trash2,
} from 'lucide-react';

const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Jua&family=Nunito:wght@600;700;800;900&display=swap');
:root{color-scheme:light}
body{margin:0;background:radial-gradient(120% 80% at 50% 0%,#EAF0DC,#B8CEA0);font-family:'Nunito','Jua',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.font-app{font-family:'Nunito','Jua',system-ui,sans-serif;font-synthesis-weight:none}
.card3d{box-shadow:0 0 0 1.5px #EADFCB,0 4px 0 #E6D7BE,0 10px 18px -12px rgba(107,91,80,.35)}
.paper{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .45 0 0 0 0 .36 0 0 0 0 .25 0 0 0 .07 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E")}
.tilt{transform-box:fill-box;transform-origin:50% 100%;animation:tilt 3.2s ease-in-out infinite}
@keyframes tilt{0%,100%{transform:rotate(-2deg)}25%{transform:rotate(0) scaleY(1.02)}50%{transform:rotate(2deg)}75%{transform:rotate(0) scaleY(.985)}}
.joy{top:0;opacity:0;animation:joy 1.7s ease-out both}
@keyframes joy{0%{transform:translateY(0) scale(.4);opacity:0}20%{opacity:1;transform:translateY(-14px) scale(1)}100%{transform:translateY(-64px) scale(.9) rotate(12deg);opacity:0}}
.hop{animation:hop .45s ease 2}@keyframes hop{50%{transform:translateY(-10px)}}
.zoom-in{animation:zoom .45s cubic-bezier(.2,.8,.2,1) both;transform-origin:50% 45%}@keyframes zoom{from{transform:scale(.35);opacity:0}to{transform:none;opacity:1}}
.btn3d{box-shadow:0 4px 0 rgba(0,0,0,.16),0 8px 14px -8px rgba(0,0,0,.25);transition:transform .08s,box-shadow .08s}.btn3d:active{transform:translateY(2px);box-shadow:0 2px 0 rgba(0,0,0,.16)}.btn3d:disabled{box-shadow:0 4px 0 rgba(0,0,0,.06)}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}.float{animation:float 2.6s ease-in-out infinite}
@keyframes drifts{0%,100%{transform:translateX(0)}50%{transform:translateX(40px)}}.drift-slow{animation:drifts 14s ease-in-out infinite}
@keyframes fall{from{transform:translateY(-6px)}to{transform:translateY(8px)}}.fall{animation:fall .6s linear infinite}
@keyframes flow{to{stroke-dashoffset:-64}}.flow{animation:flow 3s linear infinite}.shore{animation:flow 6s linear infinite}
@keyframes bobs{0%,100%{transform:translate(70px,700px)}50%{transform:translate(70px,696px)}}.bob-svg{animation:bobs 2.4s ease-in-out infinite}
@keyframes rips{0%,100%{opacity:.9}50%{opacity:.3}}.ripple-svg{animation:rips 1.8s ease-in-out infinite}
.no-bar{scrollbar-width:none}.no-bar::-webkit-scrollbar{display:none}
@keyframes wave{0%,100%{transform:scaleY(.25)}50%{transform:scaleY(1)}}.wave{animation:wave .9s ease-in-out infinite;transform-origin:center}
@keyframes fade{from{opacity:0}to{opacity:1}}.fade-in{animation:fade .25s ease both}
@keyframes up{from{transform:translateY(100%)}to{transform:none}}.slide-up{animation:up .32s cubic-bezier(.2,.8,.2,1) both}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}.bob{animation:bob 2.2s ease-in-out infinite}
@keyframes ping{0%{box-shadow:0 0 0 0 rgba(229,72,77,.55)}100%{box-shadow:0 0 0 7px rgba(229,72,77,0)}}.ping-dot{animation:ping 1.4s infinite}
@keyframes ring{0%{box-shadow:0 0 0 0 rgba(185,212,177,.55)}100%{box-shadow:0 0 0 22px rgba(185,212,177,0)}}.speak-ring{animation:ring 1.6s infinite}.speak-ring-light{animation:ring 1.2s infinite}
@keyframes rec{0%{box-shadow:0 0 0 0 rgba(217,139,106,.55)}100%{box-shadow:0 0 0 26px rgba(217,139,106,0)}}.rec-ring{animation:rec 1.2s infinite}
@keyframes dot{0%,100%{opacity:.25}50%{opacity:1}}.dot{animation:dot 1s infinite}
@keyframes caret{50%{opacity:0}}.caret{animation:caret 1s steps(1) infinite}
@keyframes sway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}.sway{animation:sway 4s ease-in-out infinite;transform-origin:bottom center}
@keyframes dip{0%{transform:translate(-50%,0)}30%{transform:translate(-50%,14px)}60%{transform:translate(-50%,6px)}100%{transform:translate(-50%,12px)}}.dip{animation:dip .5s ease-in-out infinite alternate}
@keyframes ripple{from{transform:translateX(-50%) scale(.6);opacity:.9}to{transform:translateX(-50%) scale(1.8);opacity:0}}.ripple{animation:ripple 1.6s infinite}
@keyframes drift{0%,100%{transform:translateX(0)}50%{transform:translateX(14px)}}.drift{animation:drift 3s ease-in-out infinite}
@keyframes pop{0%{transform:scale(.85);opacity:0}100%{transform:scale(1);opacity:1}}.pop{animation:pop .3s cubic-bezier(.3,1.4,.5,1) both}
@keyframes scan{0%{top:-56px}100%{top:100%}}.scan{animation:scan 1.3s linear infinite}
@keyframes blink{0%{opacity:0}20%{opacity:1}35%{opacity:.15}55%,100%{opacity:1}}.blink-in{animation:blink .7s ease both}
@keyframes stamp{0%{transform:scale(2.2) rotate(-12deg);opacity:0}70%{transform:scale(.92) rotate(-12deg);opacity:1}100%{transform:scale(1) rotate(-12deg)}}.stamp{animation:stamp .5s cubic-bezier(.3,1.3,.5,1) both}
@keyframes grow{from{transform:scaleY(0)}to{transform:scaleY(1)}}.grow-up{animation:grow .6s cubic-bezier(.2,.8,.2,1) both;transform-origin:bottom}
@keyframes slidein{from{transform:translateY(-30px);opacity:0}to{opacity:1}}.slide-in{animation:slidein .35s ease both}
@keyframes toast{from{transform:translateY(-12px);opacity:0}to{transform:none;opacity:1}}.toast-in{animation:toast .25s ease both}
button{-webkit-tap-highlight-color:transparent}button:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #8FA98A;outline-offset:2px}
@keyframes breathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.02,.975)}}.breathe{transform-box:fill-box;transform-origin:50% 100%;animation:breathe 2.8s ease-in-out infinite}
@keyframes here{0%{transform:translate(-50%,50%) scale(.6);opacity:1}100%{transform:translate(-50%,50%) scale(1.6);opacity:0}}.here-ring{animation:here 1.8s ease-out infinite}
.squish{transform-box:fill-box;transform-origin:50% 100%;animation:squish 2.8s ease-in-out infinite}@keyframes squish{0%,100%{transform:scale(1,1)}50%{transform:scale(1.035,.965)}}
.steam{animation:rips 2s ease-in-out infinite}
@keyframes twinkle{0%,100%{opacity:1}50%{opacity:.35}}.twinkle{animation:twinkle 2.4s ease-in-out infinite}
@keyframes flutter{0%,100%{transform:translate(0,0) scaleX(1)}25%{transform:translate(-3px,-2px) scaleX(.6)}50%{transform:translate(-5px,1px) scaleX(1)}75%{transform:translate(-2px,-3px) scaleX(.6)}}.flutter{transform-box:fill-box;animation:flutter 1.6s ease-in-out infinite}
@keyframes floats{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}.float-svg{animation:floats 2s ease-in-out infinite}
@keyframes tshake{0%,100%{transform:rotate(0)}20%{transform:rotate(-4deg)}50%{transform:rotate(3.5deg)}80%{transform:rotate(-2deg)}}.tree-shake{transform-box:fill-box;transform-origin:50% 100%;animation:tshake .45s ease}
@keyframes tagbob{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,-4px)}}.tag-bob{animation:tagbob 1.8s ease-in-out infinite}
@keyframes firefly{0%,100%{transform:translate(0,0);opacity:.2}25%{opacity:1}50%{transform:translate(8px,-10px);opacity:.5}75%{transform:translate(-6px,-4px);opacity:1}}.firefly{animation:firefly 4.5s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
`;
const GlobalStyle = () => <style>{GLOBAL_CSS}</style>;

/* ---------------- sound: speech (TTS) + tiny effects ---------------- */
let SOUND_ON = (() => { try { return localStorage.getItem('cev-sound') !== 'off'; } catch (e) { return true; } })();
const setSound = (v) => { SOUND_ON = v; try { localStorage.setItem('cev-sound', v ? 'on' : 'off'); } catch (e) {} if (!v) hush(); else { sfx('pop'); speak('Sound on!'); } window.dispatchEvent(new Event('cev-sound')); };
const pickVoice = (lang) => {
  try {
    const vs = window.speechSynthesis.getVoices();
    return vs.find((v) => v.lang === lang && /Google|Samantha|Daniel|Karen|Serena|Natural/i.test(v.name))
      || vs.find((v) => v.lang === lang) || vs.find((v) => v.lang.replace('_', '-').startsWith(lang.slice(0, 2)));
  } catch (e) { return null; }
};
try { window.speechSynthesis && window.speechSynthesis.getVoices(); window.speechSynthesis && (window.speechSynthesis.onvoiceschanged = () => {}); } catch (e) {}
function speak(text, { lang = 'en-US', rate = 0.95, pitch = 1, onend } = {}) {
  try {
    const ss = window.speechSynthesis;
    if (!SOUND_ON || !ss || !text) { onend && setTimeout(onend, 600); return false; }
    ss.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/[“”…]/g, ''));
    u.lang = lang; u.rate = rate; u.pitch = pitch;
    const v = pickVoice(lang); if (v) u.voice = v;
    let ended = false; const fin = () => { if (!ended) { ended = true; onend && onend(); } };
    u.onend = fin; u.onerror = fin;
    setTimeout(fin, Math.max(2500, text.length * 85));
    ss.speak(u); return true;
  } catch (e) { onend && setTimeout(onend, 600); return false; }
}
const hush = () => { try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {} };
let AC = null;
function sfx(kind) {
  if (!SOUND_ON) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    const P = { pop: [[700, 1050, 0.1, 'sine']], coin: [[988, 988, 0.08, 'square'], [1319, 1319, 0.16, 'square', 0.08]], splash: [[420, 110, 0.32, 'triangle']],
      bite: [[600, 600, 0.06, 'square'], [600, 600, 0.06, 'square', 0.1]], fail: [[330, 160, 0.3, 'triangle']], shake: [[180, 240, 0.12, 'triangle']],
      win: [[660, 660, 0.1, 'sine'], [880, 880, 0.1, 'sine', 0.1], [1175, 1175, 0.22, 'sine', 0.2]] }[kind] || [];
    P.forEach(([f1, f2, d, type, at = 0]) => {
      const t = AC.currentTime + at, o = AC.createOscillator(), g = AC.createGain();
      o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(type === 'square' ? 0.05 : 0.16, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + 0.03);
    });
  } catch (e) {}
}
function SoundToggle({ className = '' }) {
  const [on, setOn] = useState(SOUND_ON);
  useEffect(() => { const f = () => setOn(SOUND_ON); window.addEventListener('cev-sound', f); return () => window.removeEventListener('cev-sound', f); }, []);
  return (
    <button onClick={() => setSound(!SOUND_ON)}
      className={`grid place-items-center rounded-full bg-white ${className}`} aria-label={on ? 'Sound off' : 'Sound on'} aria-pressed={on}>
      {on ? <Volume2 size={17} className="text-sage-600" /> : <VolumeX size={17} className="text-bark-400" />}
    </button>
  );
}
const SpeakBtn = ({ text, lang, className = '', dark }) => (
  <button onClick={(e) => { e.stopPropagation(); speak(text, { lang }); }} className={`w-8 h-8 shrink-0 rounded-full grid place-items-center ${dark ? 'bg-white/15 text-white' : 'bg-sage-100 text-sage-700'} ${className}`} aria-label="Listen"><Volume2 size={15} /></button>
);

/* ---------------- microphone: speech → text ----------------
   1) Claude artifact viewer: the `dictation` capability
   2) a deployed site (Chrome, Edge, Safari): the browser's SpeechRecognition
   3) neither available or permission refused: the scripted demo answer */
let DICT = null;
try { window.claude && window.claude.use && window.claude.use('dictation').then((d) => { DICT = d; }).catch(() => {}); } catch (e) {}
const SR = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
let MIC_BLOCKED = false;
const micAvailable = () => !MIC_BLOCKED && !!(DICT || SR);
const DICT_SUBS = new Set();
let dictWired = false;
function wireDict() {
  if (dictWired || !DICT) return; dictWired = true;
  try {
    DICT.onPartial(({ text }) => DICT_SUBS.forEach((f) => f('partial', text)));
    DICT.onFinal(({ text }) => DICT_SUBS.forEach((f) => f('final', text)));
    DICT.onState(({ state }) => DICT_SUBS.forEach((f) => f('state', state)));
  } catch (e) {}
}
function useMic() {
  const [listening, setListening] = useState(false);
  const [text, setText] = useState('');
  const [blocked, setBlocked] = useState(false);
  const R = useRef({ active: false, final: '', latest: '', rec: null, how: null });
  const put = (t) => { R.current.latest = t; setText(t); };
  useEffect(() => {
    const f = (kind, val) => {
      if (!R.current.active || R.current.how !== 'dict') return;
      if (kind === 'partial') put(`${R.current.final} ${val}`.trim());
      else if (kind === 'final') { R.current.final = `${R.current.final} ${val}`.trim(); put(R.current.final); }
      else if (kind === 'state') setListening(val === 'listening');
    };
    DICT_SUBS.add(f);
    return () => { DICT_SUBS.delete(f); if (R.current.active) { try { R.current.how === 'sr' ? R.current.rec.abort() : DICT && DICT.stop(); } catch (e) {} } };
  }, []);
  const fail = () => { MIC_BLOCKED = true; setBlocked(true); setListening(false); R.current.active = false; };
  /* call straight from a click: returns true when the real mic started */
  const start = (lang = 'en-US') => {
    if (!micAvailable()) return false;
    hush(); R.current.final = ''; put('');
    if (DICT) {
      wireDict(); R.current.how = 'dict'; R.current.active = true; setListening(true);
      try { DICT.start().catch((e) => { if (String(e && (e.code || e.message || e)).includes('not_granted')) fail(); else { setListening(false); R.current.active = false; } }); }
      catch (e) { fail(); return false; }
      return true;
    }
    try {
      const rec = new SR(); rec.lang = lang; rec.interimResults = true; rec.continuous = true;
      rec.onresult = (ev) => { let fin = '', par = ''; for (let i = 0; i < ev.results.length; i++) { const t = ev.results[i][0].transcript; if (ev.results[i].isFinal) fin += t + ' '; else par += t; } R.current.final = fin.trim(); put(`${fin}${par}`.trim()); };
      rec.onerror = (ev) => { if (['not-allowed', 'service-not-allowed', 'audio-capture'].includes(ev.error)) fail(); };
      rec.onend = () => setListening(false);
      R.current.rec = rec; R.current.how = 'sr'; R.current.active = true; rec.start(); setListening(true);
      return true;
    } catch (e) { fail(); return false; }
  };
  /* resolves with the recognised words ('' if nothing was heard) */
  const stop = () => new Promise((res) => {
    if (!R.current.active) { res(R.current.latest); return; }
    const done = () => { R.current.active = false; setListening(false); res(R.current.latest.trim()); };
    try {
      if (R.current.how === 'dict') { DICT.stop().then(() => setTimeout(done, 150), () => done()); }
      else { R.current.rec.stop(); setTimeout(done, 500); }
    } catch (e) { done(); }
  });
  return { start, stop, listening, text, blocked };
}
const MicNote = ({ real, blocked, dark }) => (
  <span className={`inline-flex items-center gap-1 text-[10.5px] font-bold ${dark ? 'text-white/60' : 'text-bark-400'}`}>
    {real ? <><span className="w-1.5 h-1.5 rounded-full bg-[#E5484D] ping-dot" />Listening with your mic</> : blocked ? 'Mic blocked · allow it in your browser settings' : 'No speech recognition here · sample answer'}
  </span>
);
const quickTip = (t) => (/\bI want\b/i.test(t) ? "💡 I want → I'd like sounds more polite" : /\bvery very\b/i.test(t) ? '💡 Try really / super instead of very very' : /\b(I|we) (go|eat|see) .*\b(yesterday|last)\b/i.test(t) ? '💡 Use the past tense (went, ate, saw) for past events' : null);

/* ---------------- AI replies ----------------
   1) Claude artifact viewer: the `sample` capability (asks Claude)
   2) a deployed site: POST /api/chat (Vercel function → Claude API)
   3) neither: the scripted lines */
let SAMPLE = null;
try { window.claude && window.claude.use && window.claude.use('sample').then((s) => { SAMPLE = s; }).catch(() => {}); } catch (e) {}
let API_STATE = 'unknown';
const aiOn = () => !!SAMPLE || API_STATE !== 'off';
const parseJSON = (t) => { const m = String(t || '').match(/\{[\s\S]*\}/); return JSON.parse(m ? m[0] : t); };
const withTimeout = (p, ms = 20000) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);
async function askAI(kind, vars, messages) {
  vars = { ...(vars || {}), name: USER.name };
  const msgs = normalizeMessages(messages);
  if (SAMPLE) {
    try {
      const system = PROMPTS[kind](vars);
      const input = msgs.map((m, i) => (i === 0 ? { role: 'user', content: `${system}\n\n---\n${m.content}` } : m));
      const r = await withTimeout(SAMPLE(input, { modelTier: 'quick', cache: false }));
      return parseJSON(r.text);
    } catch (e) { if (e && e.code === 'not_granted') SAMPLE = null; throw e; }
  }
  if (API_STATE === 'off') throw new Error('no-ai');
  let res;
  try { res = await withTimeout(fetch('/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ kind, vars, messages: msgs }) })); }
  catch (e) { API_STATE = 'off'; throw e; }
  if (res.status === 404 || res.status === 405 || res.status === 501) { API_STATE = 'off'; throw new Error('no-api'); }
  if (!res.ok) throw new Error('api-error');
  API_STATE = 'on';
  const d = await res.json();
  return parseJSON(d.text);
}
const AiBadge = ({ dark }) => (aiOn() ? <span className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9.5px] font-black ${dark ? 'bg-white/15 text-white' : 'bg-[#EDE6F7] text-[#6B55A0]'}`}><Sparkles size={9} />AI</span> : null);
const clip = (t, n = 400) => String(t || '').replace(/\s+/g, ' ').trim().slice(0, n);

/* ---------------- time of day ---------------- */
const todOf = (h) => (h >= 5 && h < 8 ? 'dawn' : h >= 8 && h < 17 ? 'day' : h >= 17 && h < 20 ? 'dusk' : 'night');
const TOD = {
  dawn: { label: 'Dawn', weather: 'Clear dawn 9°', tint: 'rgba(250,196,186,.34)', blend: 'multiply' },
  day: { label: 'Day', weather: 'Sunny 18°', tint: null },
  dusk: { label: 'Sunset', weather: 'Sunset 15°', tint: 'rgba(240,160,118,.3)', blend: 'multiply' },
  night: { label: 'Night', weather: 'Clear night 11°', tint: 'rgba(48,62,112,.68)', blend: 'multiply' },
};
const TOD_ORDER = [null, 'dawn', 'day', 'dusk', 'night'];
const TodIcon = ({ tod }) => (tod === 'night'
  ? <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M13.5 3.5 a7 7 0 1 0 3 10.5 a6 6 0 0 1 -3 -10.5 Z" fill="#F5DC8C" stroke="#D4A94C" strokeWidth="1.2" strokeLinejoin="round" /><circle cx="16.5" cy="4.5" r="1" fill="#F5DC8C" /></svg>
  : tod === 'day' ? <SunIcon />
    : <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 13 a6 6 0 0 1 12 0 Z" fill={tod === 'dusk' ? '#F29A6B' : '#F7B8A6'} /><path d="M2 14.5 h16 M5 17 h10" stroke="#D98B6A" strokeWidth="1.6" strokeLinecap="round" />{[0, 40, 80, 120, 160].map((a) => <rect key={a} x="9.2" y="2" width="1.6" height="3" rx=".8" fill={tod === 'dusk' ? '#F29A6B' : '#F7B8A6'} transform={`rotate(${a - 80} 10 13)`} />)}</svg>);
/* points on an island's 130x108 art → map coordinates (island is drawn at translate(-50%,-62%)) */
const ip = (cx, cy, sx, sy) => [cx - 65 + sx, cy - 71 + sy];
const Glow = ({ x, y, r = 6, c = '#FFD98A', o = 1, cls = '', d = 0 }) => (
  <span className={`absolute rounded-full pointer-events-none ${cls}`} style={{ animationDelay: `${d}s`, left: x - r, top: y - r, width: r * 2, height: r * 2, background: c, opacity: o, boxShadow: `0 0 ${r * 2}px ${r}px ${c}` }} />
);
function MapLights({ tod }) {
  if (tod === 'day') return null;
  const night = tod === 'night', k = night ? 1 : tod === 'dusk' ? 0.75 : 0.35;
  const cafe = [ip(92, 318, 48.5, 68.5), ip(92, 318, 81.5, 68.5), ip(92, 318, 65, 72)];
  const theater = [40, 48, 82, 90].map((x) => ip(96, 512, x, 56));
  const flies = [[60, 200], [150, 420], [250, 330], [330, 230], [200, 600], [40, 470], [290, 450], [120, 260], [230, 140], [340, 600]];
  return (
    <div className="absolute inset-0 z-[6] pointer-events-none" style={{ opacity: k }}>
      {cafe.map(([x, y], i) => <Glow key={'c' + i} x={x} y={y} r={i === 2 ? 5 : 6} c="#FFD98A" />)}
      {theater.map(([x, y], i) => <Glow key={'t' + i} x={x} y={y} r={3} c={['#FFE08A', '#FFB4A2', '#B8E3FF', '#FFE08A'][i]} cls="twinkle" />)}
      <Glow x={ip(96, 512, 65, 70)[0]} y={ip(96, 512, 65, 70)[1]} r={9} c="#FFC98A" o={0.8} />
      <Glow x={ip(96, 512, 27.5, 72)[0]} y={ip(96, 512, 27.5, 72)[1]} r={5} c="#FFE08A" />
      <Glow x={ip(302, 520, 106, 72)[0]} y={ip(302, 520, 106, 72)[1]} r={5} c="#FFD98A" />
      {night && flies.map(([x, y], i) => <Glow key={'f' + i} x={x} y={y} r={2.2} c="#E9FF9A" cls="firefly" d={-(i * 0.47)} />)}
      {night && <span className="absolute left-[150px] top-[690px] w-[90px] h-[16px] rounded-[50%] bg-[#FFF6D0]/60 blur-[6px]" />}
    </div>
  );
}

/* photo → vision AI */
async function shrinkImage(file, max = 1600) {
  let src;
  try { src = await createImageBitmap(file); }
  catch (e) { src = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('decode')); im.src = URL.createObjectURL(file); }); }
  const w = src.width, h = src.height, k = Math.min(1, max / Math.max(w, h));
  const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
  const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(src, 0, 0, c.width, c.height);
  const b64 = c.toDataURL('image/jpeg', 0.86).split(',')[1];
  const blob = await new Promise((res) => c.toBlob(res, 'image/jpeg', 0.86));
  return { blob, b64 };
}
async function askVision(blob, b64) {
  if (SAMPLE) {
    let lim = null; try { lim = await SAMPLE.limits(); } catch (e) {}
    if (lim && lim.images) {
      try {
        const r = await withTimeout(SAMPLE([{ role: 'user', content: `${PROMPTS.ocr()}\n\n---\nRead the attached photo.` }], { images: [blob], modelTier: 'default', cache: false }), 60000);
        return parseJSON(r.text);
      } catch (e) { if (e && e.code === 'not_granted') SAMPLE = null; else throw e; }
    }
  }
  if (API_STATE === 'off') throw new Error('no-ai');
  let res;
  try { res = await withTimeout(fetch('/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ kind: 'ocr', image: { media_type: 'image/jpeg', data: b64 } }) }), 60000); }
  catch (e) { if (e && e.message === 'timeout') throw e; API_STATE = 'off'; throw new Error('no-ai'); }
  if ([404, 405, 501].includes(res.status)) { API_STATE = 'off'; throw new Error('no-ai'); }
  if (!res.ok) throw new Error('api-error');
  API_STATE = 'on';
  return parseJSON((await res.json()).text);
}
const normPos = (p) => { p = String(p || '').toLowerCase().trim(); return p.startsWith('idiom') ? 'idiom' : p.startsWith('adj') ? 'adj.' : p.startsWith('adv') ? 'adv.' : p.startsWith('n') ? 'n.' : p.startsWith('v') ? 'v.' : 'phr.'; };
const cleanWords = (arr) => {
  const seen = new Set();
  return (Array.isArray(arr) ? arr : []).map((w) => ({ word: clip(w && w.word, 40), pos: normPos(w && w.pos), mean: clip(w && w.mean, 90), ex: clip(w && w.ex, 200) }))
    .filter((w) => w.word && w.mean && !seen.has(w.word.toLowerCase()) && seen.add(w.word.toLowerCase())).slice(0, 10);
};

/* ---------------- the learner's nickname ---------------- */
const USER = { name: 'Jiwoo' };
const nm = (t) => String(t || '').replace(/Jiwoo/g, USER.name);
const loadName = () => { try { return localStorage.getItem('cev-name') || ''; } catch (e) { return ''; } };
const saveName = (n) => { try { localStorage.setItem('cev-name', n); } catch (e) {} };
const cleanName = (n) => String(n || '').replace(/[<>{}"`]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16);
const partOfDay = (h) => (h >= 5 && h < 12 ? 'morning' : h >= 12 && h < 17 ? 'afternoon' : 'evening');
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function NameModal({ first, current, onSave, onClose }) {
  const [v, setV] = useState(first ? '' : current);
  const ok = cleanName(v).length > 0;
  const submit = (e) => { e && e.preventDefault(); if (ok) onSave(cleanName(v)); };
  return (
    <div className="absolute inset-0 z-[65] flex flex-col justify-end pointer-events-auto">
      <div className="absolute inset-0 bg-bark-900/45 fade-in" onClick={first ? undefined : onClose} />
      <form onSubmit={submit} className="relative bg-cream rounded-t-[30px] slide-up px-5 pt-6 pb-[calc(var(--bot)+22px)] shadow-2xl">
        {!first && <button type="button" onClick={onClose} className="absolute right-4 top-4 w-9 h-9 rounded-full bg-sand-100 grid place-items-center text-bark-500" aria-label="Close"><X size={18} /></button>}
        <div className="flex items-end gap-3">
          <div className="w-[78px] h-[78px] rounded-[24px] bg-[#F3EBDC] grid place-items-center shrink-0"><Cat who="me" size={64} /></div>
          <div>
            <div className="text-[19px] font-extrabold text-bark-700 leading-tight">{first ? 'Welcome to Cozy English Village!' : 'Your nickname'}</div>
            <div className="text-[12.5px] font-bold text-bark-400 mt-1">{first ? 'What should the villagers call you?' : 'Neighbors, interviewers and letters will use this name.'}</div>
          </div>
        </div>
        <input autoFocus value={v} onChange={(e) => setV(e.target.value)} maxLength={16} placeholder="Your nickname" aria-label="Nickname"
          className="mt-4 w-full rounded-2xl bg-white px-4 py-3.5 text-[16px] font-bold text-bark-700 outline-none focus:ring-2 ring-sage-300 card3d" />
        <div className="mt-1.5 flex justify-between text-[11px] font-bold text-bark-400"><span>Up to 16 characters</span><span className="tabular-nums">{cleanName(v).length}/16</span></div>
        <button disabled={!ok} className="mt-4 w-full rounded-2xl bg-sage-600 text-white font-extrabold py-4 disabled:opacity-50 btn3d">{first ? 'Let’s go!' : 'Save'}</button>
        {first && <button type="button" onClick={() => onSave('Friend')} className="mt-2 w-full text-[12.5px] font-bold text-bark-400 py-2">Skip for now</button>}
      </form>
    </div>
  );
}

/* ---------------- shared helpers ---------------- */
const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
const pick = (a) => a[Math.floor(Math.random() * a.length)];

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 15000); return () => clearInterval(t); }, []);
  return now;
}
/* phone (<=520px wide): fill the real screen; desktop: show inside a phone frame */
function calcFit() {
  const w = window.innerWidth, h = window.innerHeight;
  if (w <= 520) { const s = w / 390; return { s, mobile: true, H: Math.max(560, h / s) }; }
  return { s: Math.min(1, (h - 24) / 844, (w - 16) / 390), mobile: false, H: 844 };
}
function useFit() {
  const [fit, setFit] = useState(calcFit);
  useEffect(() => {
    const f = () => setFit(calcFit());
    window.addEventListener('resize', f); window.addEventListener('orientationchange', f);
    return () => { window.removeEventListener('resize', f); window.removeEventListener('orientationchange', f); };
  }, []);
  return fit;
}

function Wave({ n = 18, color = 'bg-sage-500', h = 'h-8', active = true }) {
  return (
    <div className={`flex items-center gap-[3px] ${h}`}>
      {Array.from({ length: n }).map((_, i) => (
        <span key={i} className={`w-[3px] h-full rounded-full ${color} ${active ? 'wave' : 'opacity-40 scale-y-[.25]'}`}
          style={{ animationDelay: `${(i * 97) % 700}ms`, animationDuration: `${700 + ((i * 53) % 500)}ms` }} />
      ))}
    </div>
  );
}

function Sheet({ open, onClose, children, tall }) {
  if (!open) return null;
  return (<P>
    <div className="absolute inset-0 z-40 flex flex-col justify-end pointer-events-auto">
      <div className="absolute inset-0 bg-bark-900/40 fade-in" onClick={onClose} />
      <div className={`relative bg-cream rounded-t-[30px] slide-up flex flex-col shadow-2xl ${tall ? 'h-[86%]' : 'max-h-[86%]'}`}>
        <div className="mx-auto mt-2.5 mb-1 h-1.5 w-10 rounded-full bg-sand-300 shrink-0" />
        <button onClick={onClose} className="absolute right-4 top-3 w-9 h-9 rounded-full bg-sand-100 grid place-items-center text-bark-500 z-10" aria-label="Close"><X size={18} /></button>
        {children}
      </div>
    </div>
  </P>);
}

function Pill({ children, className = '' }) {
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${className}`}>{children}</span>;
}

/* ---------------- data ---------------- */
const BOTTLES = [
  { slang: 'spill the tea', mean: 'to share gossip or a secret', pos: 'idiom', ex: 'Come on, spill the tea! What happened at the party?', from: 'Brooklyn, NY 🇺🇸' },
  { slang: 'hit the hay', mean: 'to go to bed', pos: 'idiom', ex: "It's getting late—I'm gonna hit the hay.", from: 'Austin, TX 🇺🇸' },
  { slang: 'lowkey', mean: 'a little, secretly', pos: 'adv.', ex: 'I lowkey want to skip the gym today.', from: 'Seattle, WA 🇺🇸' },
  { slang: 'chuffed', mean: 'really pleased (UK)', pos: 'adj.', ex: "I'm well chuffed with my exam results!", from: 'Leeds, UK 🇬🇧' },
  { slang: 'a piece of cake', mean: 'very easy', pos: 'idiom', ex: "Don't worry, the quiz was a piece of cake.", from: 'Dublin, IE 🇮🇪' },
];
const FISHES = [
  { e: 'minnow', en: 'Silver Minnow', ko: 'a small silver fish', coin: 10, rare: 'Common' },
  { e: 'trout', en: 'Rainbow Trout', ko: 'a colorful trout', coin: 30, rare: 'Rare' },
  { e: 'puffer', en: 'Puffy Pufferfish', ko: 'a round spiky fish', coin: 50, rare: 'Very rare' },
  { e: 'crab', en: 'Grumpy Crab', ko: 'a cranky crab', coin: 20, rare: 'Uncommon' },
];

/* =========================================================
   1. MY ROOM
   ========================================================= */
const WALLS = [
  { id: 'oat', name: 'Sunny Meadow', wall: 'linear-gradient(180deg,#F3E9D7,#EADBC1)', sw: '#EEDFC8' },
  { id: 'sage', name: 'Green Woods', wall: 'linear-gradient(180deg,#EDF3EA,#C9D8C0)', sw: '#D3DFCB' },
  { id: 'peach', name: 'Sunset Woods', wall: 'linear-gradient(180deg,#F7E3D5,#EDCDB8)', sw: '#F1D6C4' },
  { id: 'night', name: 'Starlit Woods', wall: 'linear-gradient(180deg,#46546A,#2F3949)', sw: '#3B475A' },
];
const DECOR = [
  { id: 'plant', name: 'Little Plant', price: 0 },
  { id: 'cat', name: 'Bundle Cushion', price: 0 },
  { id: 'lamp', name: 'Floor Lamp', price: 120 },
  { id: 'rug', name: 'Round Rug', price: 80 },
  { id: 'bear', name: 'Picture Books', price: 150 },
  { id: 'frame', name: 'Mug', price: 60 },
];

function MyRoom({ openInterview, coins, addCoins, toast, outfit, setOutfit, tod = 'day', onEditName, openSettings, go }) {
  const now = useClock();
  const st = useStore();
  const lv = level(st.earned), days = streak(), todayMin = minutesOn(dayKey()), toReview = st.vocab.filter((v) => v.status === 'review').length;
  const qs = questState(), qDone = qs.filter((q) => q.done).length;
  const part = partOfDay(now.getHours());
  const [closet, setCloset] = useState(false);
  const [owned, setOwned] = useState({ sit: 1, moon: 1, butterfly: 1, box: 1 });
  const [chirp, setChirp] = useState(0);
  const wear = (o) => {
    if (owned[o.id]) { setOutfit(o.id); return; }
    if (coins < o.price) { toast(`You need ${o.price - coins} more coins · earn them from today's quests`); return; }
    addCoins(-o.price); setOwned((s) => ({ ...s, [o.id]: 1 })); setOutfit(o.id); toast(`${o.name} unlocked! −${o.price} coins`);
  };
  const wall = WALLS.find((w) => w.id === st.wall) || WALLS[0];
  const setWall = (w) => setS({ wall: w.id });
  const items = st.decorOn;
  const toggleDecor = (d) => {
    if (!st.decorOwned[d.id] && d.price) {
      if (coins < d.price) { toast(`You need ${d.price - coins} more coins for the ${d.name}`); return; }
      addCoins(-d.price); setS((s) => ({ decorOwned: { ...s.decorOwned, [d.id]: 1 }, decorOn: { ...s.decorOn, [d.id]: true } })); sfx('coin'); toast(`${d.name} bought! −${d.price} coins`); return;
    }
    setS((s) => ({ decorOn: { ...s.decorOn, [d.id]: !s.decorOn[d.id] } }));
  };
  const [deco, setDeco] = useState(false);
  const night = wall.id === 'night';
  return (
    <div className="px-5 pt-2 pb-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[12px] text-bark-400 font-bold">{WEEKDAYS[now.getDay()]} {part} · Lv.{lv.lv} {lv.title}</p>
          <button onClick={onEditName} className="group text-left flex items-center gap-1.5 mt-0.5" aria-label="Change nickname">
            <h1 className="text-[22px] font-extrabold text-bark-700 leading-tight">Good {part}, {USER.name}</h1>
            <span className="w-6 h-6 shrink-0 rounded-full bg-white grid place-items-center text-bark-400 card3d"><Pencil size={12} /></span>
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={openSettings} className="w-9 h-9 rounded-full bg-white grid place-items-center text-bark-500 card3d" aria-label="Settings"><Settings size={17} /></button>
          <div className="flex items-center gap-1.5 bg-white rounded-full pl-2 pr-3 py-1.5 card3d" title="Days in a row">
            <Flame size={16} className={days ? 'text-clay' : 'text-sand-300'} fill={days ? '#F3C7B3' : 'none'} /><span className="text-[13px] font-extrabold text-bark-700 whitespace-nowrap">{days} {days === 1 ? 'day' : 'days'}</span>
          </div>
        </div>
      </div>

      {/* Room scene */}
      <div className="relative mt-4 h-[330px] rounded-[28px] overflow-hidden shadow-[0_10px_30px_-12px_rgba(74,63,53,.35)]" style={{ background: wall.wall }}>
        {(tod === 'night' || tod === 'dusk') && !night && <div className="absolute inset-0 z-[1] pointer-events-none" style={{ background: tod === 'night' ? 'rgba(52,62,104,.34)' : 'rgba(238,150,104,.16)', mixBlendMode: 'multiply' }} />}
        {tod === 'night' && items.lamp && <span className="absolute left-[2px] bottom-[60px] w-[90px] h-[90px] rounded-full z-[1] pointer-events-none" style={{ background: 'radial-gradient(closest-side,rgba(255,232,160,.55),transparent)' }} />}
        {/* window */}
        <div className="absolute left-5 top-5 w-[112px] h-[96px] rounded-2xl border-[4px] border-[#FFFDF8] outline outline-[2.5px] outline-[#6D584B] overflow-hidden"
          style={{ background: night || tod === 'night' ? 'linear-gradient(180deg,#1E2638,#3A4766)' : tod === 'dusk' ? 'linear-gradient(180deg,#E99A7A,#F7D3A6)' : tod === 'dawn' ? 'linear-gradient(180deg,#F4C3BC,#FBE6D2)' : 'linear-gradient(180deg,#BFDDEB,#EAF3E8)' }}>
          <div className="absolute inset-y-0 left-1/2 w-[4px] -ml-[2px] bg-white/90" />
          <div className="absolute inset-x-0 top-1/2 h-[4px] -mt-[2px] bg-white/90" />
          {night || tod === 'night' ? <><div className="absolute right-3 top-2 w-6 h-6 rounded-full bg-[#F6E7B4] shadow-[0_0_14px_#F6E7B4]" />{[[14, 10], [34, 22], [58, 8], [22, 40]].map(([x, y]) => <span key={x} className="absolute w-1 h-1 rounded-full bg-white twinkle" style={{ left: x, top: y }} />)}</>
            : tod !== 'day' ? <div className={`absolute w-7 h-7 rounded-full ${tod === 'dusk' ? 'right-4 top-9 bg-[#F6A86A] shadow-[0_0_18px_#F6A86A]' : 'left-4 top-8 bg-[#FBD2A0] shadow-[0_0_16px_#FBD2A0]'}`} />
            : <div className="absolute right-3 top-2 w-7 h-7 rounded-full bg-[#F6D27A] shadow-[0_0_18px_#F6D27A]" />}
          <div className="absolute left-2 bottom-3 w-12 h-4 rounded-full bg-white/80 float" />
        </div>
        <div className="absolute left-[150px] top-8 w-14 h-11 rounded-md bg-white p-1 border-[2px] border-[#6D584B]"><div className="w-full h-full rounded-sm" style={{ background: 'linear-gradient(180deg,#CFE2EE 50%,#B9D8A6 50%)' }} /></div>
        {/* shelf */}
        <div className="absolute right-4 top-[72px] w-[104px]">
          <div className="flex items-end gap-1 pl-2 h-10">
            <div className="w-3 h-9 rounded-sm bg-[#F6C6CF] border-2 border-[#6D584B]" /><div className="w-3 h-8 rounded-sm bg-[#CBE3B9] border-2 border-[#6D584B]" /><div className="w-3 h-10 rounded-sm bg-[#F8E3A3] border-2 border-[#6D584B]" />
            {items.bear && <span className="ml-1 -mb-0.5"><PropBooks s={30} /></span>}
          </div>
          <div className="h-2.5 rounded-full bg-[#D9BC94] border-2 border-[#6D584B]" />
        </div>
        {/* floor */}
        <div className="absolute inset-x-0 bottom-0 h-[34%]" style={{ background: 'repeating-linear-gradient(90deg,#D9BC94 0 46px,#D2B48A 46px 48px)' }} />
        {items.rug && <PropRug />}
        {items.plant && <span className="absolute right-[10px] bottom-[92px]"><PropPlant s={58} /></span>}
        {items.cat && <span className="absolute right-4 bottom-[10px] z-[1]"><PropCushion s={58} /></span>}
        {items.lamp && <span className="absolute left-3 bottom-[40px]"><PropLamp s={96} on={!night || true} /></span>}
        <button onClick={() => setChirp((n) => n + 1)} className="absolute left-1/2 -translate-x-1/2 bottom-[4px] z-[2]" aria-label="My character">
          {chirp > 0 && <span key={chirp} className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-2xl bg-white px-2.5 py-1 text-[11px] font-bold text-bark-700 shadow-[0_2px_0_#E8DCC6] pop">{['Mrrp! Ready to study?', "Let's explore the forest!", 'One more word… please?'][chirp % 3]}</span>}
          {chirp > 0 && <Joy key={'j' + chirp} className="left-1/2 top-2" />}
          <Cat who="me" size={78} />
        </button>

        {/* desk + laptop */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[54px] w-[200px]">
          <button onClick={openInterview} className="group relative mx-auto block w-[118px]" aria-label="Start the video job interview">
            <span className="absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-bark-700 text-cream text-[11px] font-bold px-3 py-1.5 shadow-lg bob">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#7EE08A] mr-1.5 align-middle ping-dot" />Start interview
            </span>
            <div className="relative h-[70px] rounded-t-xl bg-[#8C7A6B] border-[2.5px] border-[#6D584B] p-[4px] group-hover:-translate-y-0.5 transition">
              <div className="w-full h-full rounded-md flex flex-col items-center justify-center gap-1" style={{ background: 'linear-gradient(135deg,#E8EFD8,#9DBB83)' }}>
                <Video size={18} className="text-sage-700" />
                <span className="text-[8px] font-extrabold text-sage-700 tracking-tight">Forest Study Club</span>
              </div>
            </div>
            <div className="h-[8px] -mx-2 rounded-b-lg bg-[#C9B6A3] border-[2.5px] border-t-0 border-[#6D584B]" />
          </button>
          <div className="h-3.5 rounded-md bg-[#E3C79F] border-[2.5px] border-[#6D584B] mt-0.5" />
          <div className="flex justify-between px-4"><div className="w-3 h-[38px] bg-[#D9B88C] border-x-[2.5px] border-b-[2.5px] border-[#6D584B] rounded-b" /><div className="w-3 h-[38px] bg-[#D9B88C] border-x-[2.5px] border-b-[2.5px] border-[#6D584B] rounded-b" /></div>
          {items.frame && <span className="absolute left-0 top-[49px]"><PropMug s={30} /></span>}
        </div>

        <div className="absolute right-3 top-3 flex flex-col items-end gap-2">
        <button onClick={() => setCloset(true)} className="flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur pl-1 pr-3 py-1 text-[12px] font-extrabold text-bark-700 shadow-[0_3px_0_rgba(107,91,80,.18)] active:translate-y-0.5"><Avatar id="me" size={26} />Wardrobe</button>
        <button onClick={() => setDeco(true)} className="flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur px-3 py-2 text-[12px] font-extrabold text-bark-700 shadow">
          <Palette size={15} className="text-sage-600" />Decorate
        </button>
        </div>
      </div>

      {/* quick stats */}
      <div className="grid grid-cols-3 gap-2.5 mt-4">
        {[{ k: 'Coins', v: coins.toLocaleString(), i: <Coins size={15} className="text-honey" /> },
          { k: 'Today', v: `${todayMin} min`, i: <Clock size={15} className="text-sage-500" /> },
          { k: 'To review', v: `${toReview} ${toReview === 1 ? 'word' : 'words'}`, i: <Library size={15} className="text-clay" /> }].map((s) => (
          <div key={s.k} className="rounded-2xl bg-white p-3 card3d">
            <div className="flex items-center gap-1 text-[11px] font-bold text-bark-400">{s.i}{s.k}</div>
            <div className="text-[18px] font-extrabold text-bark-700 mt-1">{s.v}</div>
          </div>
        ))}
      </div>

      {/* quests */}
      <div className="mt-5 flex items-center justify-between"><h2 className="text-[16px] font-extrabold text-bark-700">Today’s quests</h2><span className="text-[12px] font-bold text-sage-600">{qDone} / {qs.length} done</span></div>
      <div className="mt-2.5"><QuestList go={go} onInterview={openInterview} /></div>
      <p className="mt-2 text-[11.5px] font-bold text-bark-400 text-center">Finish all four for a {QUEST_BONUS}-coin bonus · new quests every day</p>

      <Sheet open={closet} onClose={() => setCloset(false)}>
        <div className="px-5 pb-7 pt-2 overflow-y-auto">
          <h3 className="text-[18px] font-extrabold text-bark-700">Wardrobe</h3>
          <p className="text-[12.5px] text-bark-400 mt-0.5">Which star cat will you be today? Your new look shows up everywhere: the village, interviews and fishing.</p>
          <div className="mt-3 rounded-[22px] bg-[#F3EBDC] grid place-items-center py-4"><Cat who="me" size={96} /></div>
          <div className="grid grid-cols-4 gap-2 mt-3">
            {OUTFITS.map((o) => {
              const has = owned[o.id], on = outfit === o.id;
              return (
                <button key={o.id} onClick={() => wear(o)} className={`relative rounded-2xl p-2 pb-2.5 border-2 text-center transition ${on ? 'border-sage-500 bg-sage-100' : 'border-transparent bg-white card3d'}`}>
                  {on && <Check size={14} className="absolute right-2 top-2 text-sage-600" />}
                  {!has && <Lock size={13} className="absolute right-2 top-2 text-bark-400" />}
                  <div className={`mx-auto w-fit ${has ? '' : 'opacity-50'}`}><Cat who="me" outfit={o.id} view="bust" size={58} /></div>
                  <div className="text-[12px] font-bold text-bark-700 mt-1">{o.name}</div>
                  <div className="text-[10.5px] font-bold text-bark-400">{on ? 'Wearing' : o.note}</div>
                </button>
              );
            })}
          </div>
          <button onClick={() => { setCloset(false); toast('Your star cat is ready!'); }} className="mt-4 w-full rounded-2xl bg-sage-600 text-white font-extrabold py-4 btn3d">Wear it</button>
        </div>
      </Sheet>
      <Sheet open={deco} onClose={() => setDeco(false)}>
        <div className="px-5 pb-6 pt-2 overflow-y-auto">
          <h3 className="text-[18px] font-extrabold text-bark-700">Decorate</h3>
          <p className="text-[12.5px] text-bark-400 mt-0.5">Spend the coins you earn studying on your forest nook. Tap something you own to show or hide it.</p>
          <p className="text-[13px] font-extrabold text-bark-700 mt-4 mb-2">Forest mood</p>
          <div className="grid grid-cols-4 gap-2">
            {WALLS.map((w) => (
              <button key={w.id} onClick={() => setWall(w)} className={`rounded-2xl p-2 border-2 ${wall.id === w.id ? 'border-sage-500 bg-sage-100' : 'border-transparent bg-white'}`}>
                <div className="h-12 rounded-xl" style={{ background: w.wall }} />
                <div className="text-[11.5px] font-bold text-bark-500 mt-1.5">{w.name}</div>
              </button>
            ))}
          </div>
          <p className="text-[13px] font-extrabold text-bark-700 mt-5 mb-2">Decor</p>
          <div className="grid grid-cols-3 gap-2">
            {DECOR.map((d) => (
              <button key={d.id} onClick={() => toggleDecor(d)}
                className={`relative rounded-2xl p-3 border-2 text-center ${items[d.id] ? 'border-sage-500 bg-sage-100' : 'border-transparent bg-white'}`}>
                {items[d.id] && <Check size={14} className="absolute right-2 top-2 text-sage-600" />}
                <div className="h-[44px] grid place-items-center">{DECOR_ICON[d.id]}</div>
                <div className="text-[12px] font-bold text-bark-700 mt-1">{d.name}</div>
                <div className="text-[11px] font-bold text-bark-400 flex items-center justify-center gap-1">{st.decorOwned[d.id] || !d.price ? (items[d.id] ? 'On' : 'Owned') : <><CoinIcon s={12} />{d.price}</>}</div>
              </button>
            ))}
          </div>
          <button onClick={() => { setDeco(false); toast('Your forest nook has a new look'); }} className="mt-5 w-full rounded-2xl bg-sage-600 text-white font-extrabold py-4 btn3d">Apply</button>
        </div>
      </Sheet>
    </div>
  );
}

/* ---------------- Interview modal ---------------- */
const IV_Q = [
  "Hi Jiwoo, I'm Oliver. Thanks for joining today. Could you start by walking me through your background?",
  'Tell me about a time you had to resolve a conflict within your team.',
  'What was the measurable impact of the last project you led?',
  'Why do you want to join Northwind Labs, specifically?',
];
const IV_TRANS = [
  "Sure! I'm a product designer with four years of experience in fintech...",
  'In my last project, two engineers disagreed about the release scope, so I...',
  'Um, we improved the onboarding flow and many users liked it...',
  "I'm very passion about building tools that help people learn...",
];

function InterviewModal({ onClose, onDone, setDark }) {
  useAct('speak');
  const [phase, setPhase] = useState('connect');
  useEffect(() => { if (phase !== 'connect') return; const t = setTimeout(() => setPhase('call'), 1500); return () => clearTimeout(t); }, [phase]);
  const [qi, setQi] = useState(0);
  const [sec, setSec] = useState(0);
  const [mic, setMic] = useState(false);
  const [think, setThink] = useState(false);
  const [accent, setAccent] = useState('US');
  const [share, setShare] = useState(null);
  const [menu, setMenu] = useState(false);
  const [cc, setCc] = useState(true);
  const [answered, setAnswered] = useState(0);
  const micIn = useMic();
  const [real, setReal] = useState(false);
  const [said, setSaid] = useState([]);
  const [asked, setAsked] = useState([IV_Q[0]]);
  const [planned, setPlanned] = useState(0);
  const [follows, setFollows] = useState(0);
  const [react, setReact] = useState('');
  const [closing, setClosing] = useState(false);
  const curQ = asked[asked.length - 1];
  const simIdx = Math.min(asked.length - 1, IV_TRANS.length - 1);
  useEffect(() => { setDark && setDark(phase !== 'summary'); if (phase !== 'call') return; const t = setInterval(() => setSec((s) => s + 1), 1000); return () => clearInterval(t); }, [phase]);

  const ivLang = accent === 'US' ? 'en-US' : 'en-GB';
  useEffect(() => { if (phase === 'call' && !think && !share) speak(nm(`${react ? react + ' ' : ''}${curQ}`), { lang: ivLang, rate: 0.95 }); }, [phase, asked.length, think, accent]);
  useEffect(() => () => hush(), []);
  const toggleMic = () => {
    if (think || closing) return;
    if (!mic) { setReal(micIn.start(ivLang)); setMic(true); return; }
    setMic(false); setThink(true); setAnswered((a) => a + 1);
    const q = curQ, last = planned >= IV_Q.length - 1;
    const go = (reaction, next, isFollow, end) => {
      setReact(clip(reaction, 200)); setThink(false); setAsked((a) => [...a, clip(next, 300)]);
      if (end) setClosing(true); else if (isFollow) setFollows((f) => f + 1); else { setPlanned((p) => p + 1); setFollows(0); }
    };
    const scripted = () => (last ? go('Thank you, that was really helpful.', IV_CLOSING, false, true) : go('', IV_Q[planned + 1], false, false));
    if (!real) { speak('Great, thank you. Let me note that down.', { lang: ivLang }); setTimeout(scripted, 1400); return; }
    micIn.stop().then((t) => {
      if (t) setSaid((s) => [...s, { q, a: t }]);
      if (!t || !aiOn()) { setTimeout(scripted, 600); return; }
      askAI('interview', { accent, idx: planned, allowFollow: follows < 1 && !last }, [{ role: 'user', content: `Question: ${q}\nCandidate's answer: ${t}` }])
        .then((o) => { const fu = !!o.followup && follows < 1 && !last; go(o.reaction, o.next || (last ? IV_CLOSING : IV_Q[planned + 1]), fu, last && !fu); })
        .catch(scripted);
    });
  };

  if (phase === 'summary') return <InterviewSummary said={said} answered={Math.max(answered, 1)} dur={sec} onClose={onClose} onRetry={() => { setPhase('call'); setQi(0); setSec(0); setAnswered(0); setShare(null); setSaid([]); setAsked([IV_Q[0]]); setPlanned(0); setFollows(0); setReact(''); setClosing(false); }} />;

  if (phase === 'connect') return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center text-white zoom-in" style={{ background: 'radial-gradient(120% 80% at 50% 30%,#4A4440,#24201D)' }}>
      <div className="text-[12px] font-bold text-white/60 flex items-center gap-1.5"><Video size={14} />Northwind Labs interview room</div>
      <div className="mt-6 flex items-end gap-3">
        <div className="flex flex-col items-center"><div className="w-[118px] h-[118px] rounded-[30px] overflow-hidden" style={{ background: 'linear-gradient(180deg,#F3E6CF,#E5D3B3)' }}><Cat who="me" view="bust" size={118} /></div><span className="mt-2 text-[12.5px] font-bold">Me · {USER.name}</span></div>
        <span className="mb-16 text-[15px] font-black text-[#F2CC72]">VS</span>
        <div className="flex flex-col items-center"><div className="w-[118px] h-[118px] rounded-[30px] overflow-hidden" style={{ background: 'linear-gradient(180deg,#E9E2EF,#CFC6D9)' }}><Cat who="npc" view="bust" size={118} /></div><span className="mt-2 text-[12.5px] font-bold">Oliver Grey</span></div>
      </div>
      <div className="mt-8 flex items-center gap-2 text-[13px] font-bold text-white/80">Connecting to the interviewer<span className="dot">·</span><span className="dot" style={{ animationDelay: '150ms' }}>·</span><span className="dot" style={{ animationDelay: '300ms' }}>·</span></div>
      <button onClick={onClose} className="mt-6 rounded-full bg-white/10 px-4 py-2 text-[12px] font-bold">Cancel</button>
    </div>
  );
  return (
    <div className="absolute inset-0 z-50 bg-[#1C1A18] text-white flex flex-col fade-in">
      {/* top bar */}
      <div className="pt-[calc(var(--top)+2px)] px-4 pb-3 flex items-center justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-white/60"><Shield size={12} />End-to-end encrypted · Northwind Labs</div>
          <div className="text-[14.5px] font-extrabold truncate">Product Designer · Round 1 video interview</div>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1.5 text-[12px] font-bold">
          <span className="w-2 h-2 rounded-full bg-[#FF5A4E] ping-dot" />{fmt(sec)}
        </div>
      </div>

      {/* stage */}
      <div className="relative flex-1 mx-3 rounded-[26px] overflow-hidden" style={{ background: share ? '#2A2622' : 'linear-gradient(160deg,#4C5A50,#2C332E 60%,#22261F)' }}>
        {!share ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className={`relative w-[132px] h-[132px] rounded-full grid place-items-center ${think ? '' : 'speak-ring'}`} style={{ background: 'linear-gradient(135deg,#EFE6F3,#CFC6D9)' }}>
              <span className="w-[124px] h-[124px] rounded-full overflow-hidden" style={{ background: '#E9E2EF' }}><Cat who="npc" view="bust" size={124} /></span>
            </div>
            <div className="mt-4 text-[17px] font-extrabold">Oliver Grey</div>
            <div className="text-[12px] text-white/60 font-bold">Head of Design · AI Interviewer</div>
            <button onClick={() => setAccent((a) => (a === 'US' ? 'UK' : 'US'))} className="mt-3 flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-3 py-1.5 text-[12px] font-extrabold">
              {accent === 'US' ? '🇺🇸 American accent' : '🇬🇧 British accent'}<RotateCcw size={12} className="opacity-60" />
            </button>
            {!think && <div className="mt-3"><Wave n={14} color="bg-[#B9D3C2]" h="h-5" /></div>}
          </div>
        ) : (
          <div className="absolute inset-0 p-4 flex flex-col">
            <div className="flex items-center gap-2 text-[12px] font-bold text-[#B9D3C2]"><MonitorUp size={14} />You are sharing your screen</div>
            <div className="mt-3 flex-1 rounded-2xl bg-[#FBF7EF] text-bark-700 p-4 overflow-hidden">
              {share === 'resume' ? (
                <>
                  <div className="text-[16px] font-extrabold">{USER.name}</div>
                  <div className="text-[10.5px] text-bark-400 font-bold">Product Designer · Seoul · jiwoo.kim@mail.com</div>
                  <div className="mt-3 text-[10px] font-extrabold text-sage-600">EXPERIENCE</div>
                  <div className="text-[11.5px] font-bold mt-1">Toss-like Fintech Co. — Senior Product Designer</div>
                  <div className="text-[10.5px] text-bark-500 mt-1 leading-snug">• Redesigned onboarding, lifting activation by 23%<br />• Led a cross-functional squad of 8 across 3 time zones</div>
                  <div className="text-[11.5px] font-bold mt-2">EdTech Startup — Product Designer</div>
                  <div className="text-[10.5px] text-bark-500 mt-1 leading-snug">• Shipped a vocab app used by 120K learners</div>
                  <div className="mt-3 space-y-1.5">{[90, 75, 82, 60].map((w, i) => <div key={i} className="h-1.5 rounded-full bg-sand-200" style={{ width: `${w}%` }} />)}</div>
                </>
              ) : (
                <>
                  <div className="text-[10px] font-extrabold text-sage-600">CASE STUDY 01</div>
                  <div className="text-[15px] font-extrabold mt-0.5">Making onboarding feel human</div>
                  <div className="grid grid-cols-3 gap-1.5 mt-3">
                    {['#D7E6DA', '#F1E8D8', '#F3D9C4'].map((c, i) => (
                      <div key={i} className="aspect-[9/16] rounded-lg p-1.5" style={{ background: c }}>
                        <div className="h-1.5 w-2/3 rounded bg-white/80" /><div className="mt-1 h-8 rounded bg-white/60" /><div className="mt-1 h-1 w-1/2 rounded bg-white/80" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex gap-2">
                    <div className="flex-1 rounded-lg bg-sage-100 p-2"><div className="text-[16px] font-extrabold text-sage-700">+23%</div><div className="text-[9.5px] font-bold text-bark-400">Activation</div></div>
                    <div className="flex-1 rounded-lg bg-[#FBEFCF] p-2"><div className="text-[16px] font-extrabold text-[#A87A20]">-41%</div><div className="text-[9.5px] font-bold text-bark-400">Drop-off</div></div>
                  </div>
                </>
              )}
            </div>
            <div className="absolute left-6 top-14 w-[86px] h-[100px] rounded-xl border-2 border-white/30 grid place-items-center" style={{ background: 'linear-gradient(135deg,#F3D9C4,#D9A98A)' }}>
              <Cat who="npc" view="bust" size={80} /><span className="absolute bottom-1 left-1.5 text-[9px] font-bold text-bark-700">Oliver</span>
            </div>
            <button onClick={() => setShare(null)} className="mt-3 self-center rounded-full bg-[#FF5A4E] px-4 py-2 text-[12px] font-extrabold">Stop sharing</button>
          </div>
        )}

        {/* captions */}
        {cc && !share && (
          <div className="absolute left-3 right-[118px] bottom-3 rounded-2xl bg-black/55 backdrop-blur px-3 py-2.5">
            <div className="text-[10px] font-extrabold text-[#B9D3C2] mb-0.5">{think ? 'Thinking about your answer…' : closing ? 'Wrap-up · Oliver' : `Q${asked.length} · Oliver`} <AiBadge dark />{!think && <button onClick={() => speak(nm(`${react ? react + ' ' : ''}${curQ}`), { lang: ivLang })} className="ml-2 inline-flex items-center gap-0.5 rounded-full bg-white/15 px-1.5 py-0.5 text-white align-middle"><Volume2 size={10} />Replay</button>}</div>
            {react && !think && <div className="text-[11.5px] leading-snug text-[#D7E6DA] italic mb-0.5">{react}</div>}
            <div className="text-[12.5px] leading-snug font-semibold">{think ? 'Thank you. Let me think about that…' : nm(curQ)}</div>
            {mic && <div className="mt-1.5 text-[11.5px] text-white/70 italic">“{real ? (micIn.text || 'Listening…') : IV_TRANS[simIdx]}”</div>}
            {mic && <div className="mt-1"><MicNote real={real} blocked={micIn.blocked} dark /></div>}
          </div>
        )}

        {/* PiP */}
        <div className="absolute right-3 bottom-3 w-[100px] h-[136px] rounded-2xl overflow-hidden border-2 border-white/25 shadow-xl" style={{ background: 'linear-gradient(180deg,#F3E6CF 0 72%,#D9BC94 72%)' }}>
          <div className="absolute left-2 top-3 w-9 h-8 rounded-md border-[3px] border-white" style={{ background: 'linear-gradient(180deg,#BFDDEB,#EAF3E8)' }} />
          <div className="absolute right-2 top-5 w-10 h-1.5 rounded-full bg-[#B08A64]" />
          <div className="absolute right-3 top-[9px] flex gap-0.5 items-end"><span className="w-1.5 h-3 rounded-sm bg-[#E8764A]" /><span className="w-1.5 h-2.5 rounded-sm bg-[#7FA48E]" /><span className="w-1.5 h-3.5 rounded-sm bg-[#F2CC72]" /></div>
          <svg className="absolute right-1 bottom-6" width="28" height="34" viewBox="0 0 28 34"><path d="M8 22 h12 l-2 11 h-8Z" fill="#E8A07A" stroke="#5A4636" strokeWidth="1.6" strokeLinejoin="round" /><path d="M14 22 C 6 18, 3 9, 6 4 C 11 8, 14 14, 14 22 C 14 13, 18 5, 24 3 C 25 10, 21 18, 14 22Z" fill="#8DBF7A" stroke="#5A4636" strokeWidth="1.6" strokeLinejoin="round" /></svg>
          <div className="absolute left-1/2 -translate-x-1/2 bottom-[-6px]"><Critter who="me" view="bust" size={92} /></div>
          <div className="absolute left-1.5 bottom-1.5 flex items-center gap-1 rounded-full bg-black/45 px-1.5 py-0.5 text-[9.5px] font-bold">
            {mic ? <Mic size={10} className="text-[#7EE08A]" /> : <MicOff size={10} className="text-[#FF8A80]" />}Me
          </div>
          {mic && <div className="absolute inset-0 rounded-2xl ring-[3px] ring-[#7EE08A] ring-inset" />}
        </div>
      </div>

      {/* controls */}
      <div className="px-4 pt-4 pb-8">
        {mic && <div className="flex justify-center mb-3"><Wave n={26} color="bg-[#7EE08A]" h="h-6" /></div>}
        <div className="flex items-end justify-between">
          <button onClick={() => setCc((c) => !c)} className="flex flex-col items-center gap-1.5 w-[64px]">
            <span className={`w-12 h-12 rounded-full grid place-items-center ${cc ? 'bg-white text-[#1C1A18]' : 'bg-white/10'}`}><Captions size={20} /></span>
            <span className="text-[10.5px] font-bold text-white/70">Captions</span>
          </button>
          <button onClick={toggleMic} className="flex flex-col items-center gap-1.5">
            <span className={`w-[68px] h-[68px] rounded-full grid place-items-center transition ${mic ? 'bg-[#7EE08A] text-[#1C1A18] scale-105' : 'bg-white/15'}`}>
              {mic ? <Mic size={28} /> : <MicOff size={26} />}
            </span>
            <span className="text-[10.5px] font-bold text-white/70">{mic ? 'Done' : think ? 'Thinking' : closing ? 'Finished' : 'Answer'}</span>
          </button>
          <button onClick={() => setMenu(true)} className="flex flex-col items-center gap-1.5 w-[64px]">
            <span className={`w-12 h-12 rounded-full grid place-items-center ${share ? 'bg-[#B9D3C2] text-[#1C1A18]' : 'bg-white/10'}`}><MonitorUp size={20} /></span>
            <span className="text-[10.5px] font-bold text-white/70 leading-tight text-center">Share<br />files</span>
          </button>
          <button onClick={() => { setPhase('summary'); if (said.length) track('interview', { words: said.reduce((a, x) => a + wc(x.a), 0) }); onDone && onDone(); }} className="flex flex-col items-center gap-1.5 w-[64px]">
            <span className="w-12 h-12 rounded-full grid place-items-center bg-[#D9675A]"><PhoneOff size={20} /></span>
            <span className="text-[10.5px] font-bold text-white/70">End call</span>
          </button>
        </div>
      </div>

      {menu && (
        <div className="absolute inset-0 z-10 flex flex-col justify-end">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMenu(false)} />
          <div className="relative rounded-t-[28px] bg-[#2A2622] p-5 pb-8 slide-up">
            <div className="text-[16px] font-extrabold">What would you like to share?</div>
            <p className="text-[12px] text-white/55 mt-0.5">The interviewer will see your screen live.</p>
            {[{ id: 'resume', t: `Resume_${USER.name.replace(/\s+/g, '')}_2026.pdf`, s: 'Resume · 2 pages' }, { id: 'portfolio', t: 'Portfolio_CaseStudies.pdf', s: 'Portfolio · 14 pages' }].map((f) => (
              <button key={f.id} onClick={() => { setShare(f.id); setMenu(false); }} className="mt-3 w-full flex items-center gap-3 rounded-2xl bg-white/10 border border-white/10 p-3.5 text-left">
                <span className="w-10 h-10 rounded-xl bg-[#B9D3C2] text-[#1C1A18] grid place-items-center">{f.id === 'resume' ? <FileText size={18} /> : <Briefcase size={18} />}</span>
                <span className="flex-1"><span className="block text-[13.5px] font-bold">{f.t}</span><span className="block text-[11.5px] text-white/50">{f.s}</span></span>
                <ChevronRight size={18} className="text-white/40" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function InterviewSummary({ said = [], answered, dur, onClose, onRetry }) {
  const [ai, setAi] = useState(said.length && aiOn() ? 'loading' : null);
  useEffect(() => {
    if (ai !== 'loading') return;
    askAI('interviewReview', {}, [{ role: 'user', content: said.map((x, i) => `Q${i + 1}: ${x.q}\nA: ${x.a}`).join('\n\n') }])
      .then((o) => { const ok = o && typeof o === 'object' ? o : null; setAi(ok); if (ok && Array.isArray(ok.fixes)) ok.fixes.slice(0, 2).forEach((f) => f && f.a && addTip(`💡 ${clip(f.b, 60)} → ${clip(f.a, 90)}`, 'Job interview')); }).catch(() => setAi(null));
  }, []);
  const A = ai && ai !== 'loading' ? ai : null;
  const starBase = [
    { k: 'S', t: 'Situation', d: 'You explained the project background clearly', ok: true },
    { k: 'T', t: 'Task', d: 'Your role (lead designer) was clear', ok: true },
    { k: 'A', t: 'Action', d: 'You described three concrete actions in order', ok: true },
    { k: 'R', t: 'Result', d: 'No numbers in the result → try “activation went up 23%”', ok: false },
  ];
  const star = A && Array.isArray(A.star) && A.star.length ? A.star.slice(0, 4).map((x, i) => ({ k: clip(x.k, 1) || 'STAR'[i], t: clip(x.t, 20) || ['Situation', 'Task', 'Action', 'Result'][i], d: clip(x.d, 90), ok: !!x.ok })) : starBase;
  const fixesBase = [
    { b: "I'm very passion about building tools.", a: "I'm passionate about building tools.", n: 'passion (noun) → passionate (adjective)' },
    { b: 'We finished it fastly.', a: 'We delivered it ahead of schedule.', n: 'deliver / ahead of schedule sounds natural at work' },
    { b: 'I did many things for the project.', a: 'I led cross-functional initiatives that cut drop-off by 41%.', n: 'Swap vague words for your role + numbers' },
  ];
  const fixes = A && Array.isArray(A.fixes) ? A.fixes.slice(0, 3).map((f) => ({ b: clip(f.b, 120), a: clip(f.a, 160), n: clip(f.n, 70) })) : fixesBase;
  const score = A && Number.isFinite(+A.score) ? Math.max(0, Math.min(100, Math.round(+A.score))) : 78, C = 2 * Math.PI * 34;
  return (
    <div className="absolute inset-0 z-50 bg-cream flex flex-col fade-in">
      <div className="pt-[calc(var(--top)+2px)] px-5 pb-3 flex items-center justify-between">
        <button onClick={onClose} className="w-10 h-10 rounded-full bg-white grid place-items-center card3d"><ChevronLeft size={20} className="text-bark-700" /></button>
        <span className="text-[15px] font-extrabold text-bark-700">Interview report</span><span className="w-10" />
      </div>
      <div className="flex-1 overflow-y-auto px-5 pb-8">
        <div className="rounded-[26px] bg-sage-600 text-white p-5 flex items-center gap-4">
          <svg width="84" height="84" viewBox="0 0 84 84" className="shrink-0">
            <circle cx="42" cy="42" r="34" stroke="rgba(255,255,255,.2)" strokeWidth="9" fill="none" />
            <circle cx="42" cy="42" r="34" stroke="#F6D27A" strokeWidth="9" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - score / 100)} transform="rotate(-90 42 42)" />
            <text x="42" y="48" textAnchor="middle" fill="white" fontSize="20" fontWeight="800">{ai === 'loading' ? '…' : score}</text>
          </svg>
          <div>
            <div className="text-[12px] font-bold text-white/70">Northwind Labs · Product Designer</div>
            <div className="text-[18px] font-extrabold leading-snug mt-0.5">{ai === 'loading' ? 'AI is reviewing your answers…' : A ? clip(A.headline, 90) : <>Your structure is solid.<br />Now back it up with numbers!</>}</div>
            {A && <div className="mt-1"><AiBadge dark /></div>}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-3">
          {[['Answers', `${answered}`], ['Duration', fmt(dur)], ['Fillers', 'um ×7']].map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-white p-3 text-center card3d"><div className="text-[11px] font-bold text-bark-400">{k}</div><div className="text-[16px] font-extrabold text-bark-700 mt-0.5">{v}</div></div>
          ))}
        </div>

        {said.length > 0 && (<>
          <h3 className="mt-5 text-[15px] font-extrabold text-bark-700">What you said (speech to text)</h3>
          <div className="mt-2 space-y-2">{said.map((x, i) => (
            <div key={i} className="rounded-[22px] bg-white p-4 card3d">
              <div className="text-[11px] font-extrabold text-bark-400">Q{i + 1}. {x.q}</div>
              <div className="text-[13.5px] font-semibold text-bark-700 mt-1.5 leading-snug">“{x.a}”</div>
              <div className="text-[11px] font-bold text-sage-600 mt-1.5">{x.a.split(/\s+/).length} words{quickTip(x.a) ? ` · ${quickTip(x.a).replace('💡 ', '')}` : ''}</div>
            </div>))}</div>
        </>)}
        <h3 className="mt-5 text-[15px] font-extrabold text-bark-700">STAR checklist</h3>
        <div className="mt-2 rounded-[22px] bg-white p-2 card3d">
          {star.map((s) => (
            <div key={s.k} className="flex items-start gap-3 p-2.5">
              <span className={`w-9 h-9 shrink-0 rounded-xl grid place-items-center text-[15px] font-extrabold ${s.ok ? 'bg-sage-100 text-sage-600' : 'bg-[#FBE5DA] text-clay'}`}>{s.k}</span>
              <div className="flex-1">
                <div className="flex items-center gap-1.5 text-[13.5px] font-extrabold text-bark-700">{s.t}{s.ok ? <Check size={15} className="text-sage-500" /> : <AlertTriangle size={14} className="text-clay" />}</div>
                <div className="text-[12px] text-bark-500 leading-snug mt-0.5">{s.d}</div>
              </div>
            </div>
          ))}
        </div>

        <h3 className="mt-5 text-[15px] font-extrabold text-bark-700">Business English fixes</h3>
        <div className="mt-2 space-y-2.5">
          {fixes.map((f) => (
            <div key={f.b} className="rounded-[22px] bg-white p-4 card3d">
              <div className="text-[12.5px] text-clay line-through decoration-clay/60">{f.b}</div>
              <div className="text-[14px] font-extrabold text-sage-700 mt-1.5 flex gap-1.5"><Sparkles size={15} className="shrink-0 mt-0.5 text-honey" />{f.a}</div>
              <div className="text-[11.5px] text-bark-400 font-bold mt-2 rounded-xl bg-sand-50 px-2.5 py-1.5">{f.n}</div>
            </div>
          ))}
        </div>
        <div className="flex gap-2 mt-5">
          <button onClick={onRetry} className="flex-1 rounded-2xl bg-white text-bark-700 font-extrabold py-4 card3d flex items-center justify-center gap-1.5 btn3d"><RotateCcw size={16} />Practice again</button>
          <button onClick={onClose} className="flex-[1.4] rounded-2xl bg-sage-600 text-white font-extrabold py-4 btn3d">Back home</button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   2. VILLAGE
   ========================================================= */
const RESIDENTS = {
  mia: {
    name: 'Mia', role: 'Barista at Maple Café', e: '👩🏽‍🍳', accent: '🇬🇧 British', bg: 'linear-gradient(135deg,#F7E3D5,#E9C4AA)',
    hello: "Morning, love! The usual flat white, or fancy trying our new maple latte?",
    replies: [
      "Lovely choice! Would you like that to have in or to take away?",
      "Brilliant. By the way, how was your weekend? Get up to anything fun?",
      "Oh, that sounds proper relaxing. Your English is getting so natural, you know!",
    ],
    user: ["Hmm, I want a maple latte, please.", "To have in. It's so cozy here.", "I went hiking with my friends on Saturday."],
    tips: ["💡 I want → I'd like is more polite when ordering", null, "💡 went on a hike also sounds natural"],
  },
  leo: {
    name: 'Leo', role: 'Fisher on Willow River', e: '🧔🏻‍♂️', accent: '🇺🇸 American', bg: 'linear-gradient(135deg,#EDF3EA,#B9D3C2)',
    hello: "Hey there, neighbor! Fish are really biting today. Wanna hear about the one that got away?",
    replies: [
      "Ha! So I'm standing on the dock, right, and this huge trout just yanks my line.",
      "Exactly! I was like, no way. Have you ever been fishing?",
      "You should totally come by the river. I'll show you the ropes.",
    ],
    user: ["Of course! Tell me about it.", "Wow, that's crazy. What did you do?", "Not really, but I want to try someday."],
    tips: [null, "💡 Native speakers often say wild! too", "💡 show you the ropes = teach you the basics"],
  },
};

/* ---------- custom SVG art (no system emoji on the map) ---------- */
/* ---------- original cottagecore critters (custom SVG) ---------- */
/* ---------- storybook cats (custom SVG) ---------- */
/* ---------- original mochi residents (custom SVG) ---------- */
/* ---------- little black cats (custom SVG) ---------- */
const OL = { stroke: '#1F1B1A', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' };
const TH = { stroke: '#6D584B', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
const INK = '#1F1B1A';
const BLUSH = '#F6BFC0';
const CATBODY = 'M30 40 L27.5 21 Q28 18 31 20 L41 31 C 46 29.5, 54 29.5, 59 31 L69 20 Q72 18 72.5 21 L70 40 C 78 50, 82.5 66, 80.5 78 C 78.5 88.5, 66 90.5, 50 90.5 C 34 90.5, 21.5 88.5, 19.5 78 C 17.5 66, 22 50, 30 40 Z';
const OutfitCtx = React.createContext('sit');
const OUTFITS = [
  { id: 'sit', name: 'Classic', note: 'Default' },
  { id: 'moon', name: 'Moonlit', note: 'Owned' },
  { id: 'butterfly', name: 'Butterfly', note: 'Owned' },
  { id: 'box', name: 'In a box', note: 'Owned' },
];
function Eyes({ look = 1, stern }) {
  if (stern) return (<g>
    <path d="M34.5 53 a5.5 4 0 0 0 11 0 Z" fill="#fff" /><path d="M52.5 53 a5.5 4 0 0 0 11 0 Z" fill="#fff" />
    <circle cx="40.5" cy="54.6" r="1.9" fill={INK} /><circle cx="58.5" cy="54.6" r="1.9" fill={INK} />
  </g>);
  return (<g>
    <ellipse cx="40" cy="53" rx="5.4" ry="6.4" fill="#fff" /><ellipse cx="58" cy="53" rx="5.4" ry="6.4" fill="#fff" />
    <circle cx={40 + look * 1.4} cy="52" r="2.4" fill={INK} /><circle cx={58 + look * 1.4} cy="52" r="2.4" fill={INK} />
  </g>);
}
const Whiskers = () => (<path d="M74 58 L90 55.5 M74.5 62 L90 63 M26 58 L10 55.5 M25.5 62 L10 63" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />);
const Tail = () => (<path d="M76 84 C 92 83, 96 66, 87 61" fill="none" stroke={INK} strokeWidth="7.5" strokeLinecap="round" />);
const BaseCat = ({ look, stern }) => (<g><Tail /><path d={CATBODY} fill={INK} /><Whiskers /><Eyes look={look} stern={stern} /></g>);

function MochiArt({ who, kind, mood }) {
  if (who === 'mia') return (<g className="squish">
    <BaseCat look={-1} />
    <circle cx="43" cy="18" r="6.5" fill="#fff" {...OL} /><circle cx="51" cy="14" r="8" fill="#fff" {...OL} /><circle cx="59" cy="18" r="6.5" fill="#fff" {...OL} />
    <rect x="40" y="19" width="21" height="9" rx="3" fill="#fff" {...OL} />
    <path d="M38 72 h24 v12 q0 4 -4 4 h-16 q-4 0 -4 -4 Z" fill="#fff" {...OL} />
    <path d="M45 77 h10" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
  </g>);
  if (who === 'leo') return (<g className="squish">
    <BaseCat look={1} />
    <g className="float-svg"><path d="M84 40 C 88 33, 97 33, 99 40 C 97 47, 88 47, 84 40 Z" fill="#fff" {...OL} /><path d="M84 40 L79 35.5 L79 44.5 Z" fill="#fff" {...OL} /><circle cx="94" cy="39" r="1.2" fill={INK} /></g>
    <path d="M30 31 C 32 20, 68 20, 70 31 Q50 27 30 31 Z" fill="#fff" {...OL} />
    <path d="M24 32 Q50 25 76 32 Q50 36 24 32 Z" fill="#fff" {...OL} />
  </g>);
  if (who === 'npc') return (<g className="squish">
    <BaseCat look={0} stern={mood === 'stern'} />
    <g fill="none" stroke="#fff" strokeWidth="1.8"><circle cx="40" cy="53" r="8" /><circle cx="58" cy="53" r="8" /><path d="M48 52 q1 -1.6 2 0" /></g>
    <path d="M50 74 L40 68 L40 80 Z M50 74 L60 68 L60 80 Z" fill="#fff" {...OL} strokeWidth="1.8" />
    <circle cx="50" cy="74" r="2.6" fill="#fff" {...OL} strokeWidth="1.6" />
  </g>);
  /* me — four black-cat moods */
  if (kind === 'moon') return (<g className="squish">
    <BaseCat look={-1} />
    <path d="M27 6 a8 8 0 1 0 8 12 a6.5 6.5 0 1 1 -8 -12 Z" fill={INK} className="twinkle" />
    <path d="M42 6 l1.2 2.8 l2.8 1.2 l-2.8 1.2 l-1.2 2.8 l-1.2 -2.8 l-2.8 -1.2 l2.8 -1.2 Z" fill={INK} className="twinkle" style={{ animationDelay: '-1s' }} />
  </g>);
  if (kind === 'butterfly') return (<g className="squish">
    <BaseCat look={1} />
    <g className="flutter" style={{ transformOrigin: '66px 10px' }}>
      <path d="M66 10 C 60 2, 54 6, 58 11 C 54 15, 60 19, 66 12 C 72 19, 78 15, 74 11 C 78 6, 72 2, 66 10 Z" fill={INK} />
      <path d="M66 9 l-2 -4 M66 9 l2 -4" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
    </g>
  </g>);
  if (kind === 'box') return (<g className="squish">
    <BaseCat look={1} />
    <path d="M14 66 H86 V94 H14 Z" fill="#fff" {...OL} />
    <path d="M14 66 L6 78 M86 66 L94 78 M14 66 L28 74 M86 66 L72 74" fill="none" {...OL} />
    <path d="M50 66 V94" stroke={INK} strokeWidth="1.4" strokeDasharray="3 3" />
  </g>);
  return (<g className="squish"><BaseCat look={1} /></g>);
}

const VB = { full: '0 4 100 96', bust: '4 6 92 92', face: '12 14 76 76' };
function Cat({ who = 'me', outfit, mood, view = 'full', size = 100, className = '', style }) {
  const ctx = React.useContext(OutfitCtx);
  const h = view === 'full' ? size * 0.96 : size;
  return (
    <svg width={size} height={h} viewBox={VB[view]} className={`${view === 'full' ? 'overflow-visible' : 'overflow-hidden'} ${className}`} style={style} aria-hidden="true">
      {view === 'full' && <ellipse cx="50" cy="92" rx="32" ry="4" fill="rgba(31,27,26,0.14)" />}
      <MochiArt who={who} kind={outfit || ctx} mood={mood} />
    </svg>
  );
}
const Critter = ({ who, view, size, className, style }) => <Cat who={who} view={view} size={size} className={className} style={style} />;
const AV_BG = { me: '#FBF4E2', mia: '#F6E9DA', leo: '#E3EEE0', npc: '#ECE7F2' };
function Avatar({ id, size = 40 }) {
  return (
    <span className="relative inline-block rounded-full overflow-hidden shrink-0" style={{ width: size, height: size, background: AV_BG[id] || '#FBF4E2' }}>
      <Cat who={id} view="face" size={size} className="absolute inset-0" />
    </span>
  );
}

function Acorn({ size = 28, className = '', style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} style={style} aria-hidden="true">
      <path d="M8 18 C 8 30, 14 37, 20 37 C 26 37, 32 30, 32 18 Z" fill="#E6B98A" {...TH} />
      <path d="M5.5 18 C 6 9, 34 9, 34.5 18 Q20 21 5.5 18 Z" fill="#A9805F" {...TH} />
      <path d="M20 9.5 C 20 6, 22 4, 25 3.5" fill="none" stroke="#6D584B" strokeWidth="2" strokeLinecap="round" />
      <circle cx="15.5" cy="26" r="1.7" fill={INK} /><circle cx="24.5" cy="26" r="1.7" fill={INK} />
      <ellipse cx="12" cy="29.5" rx="2.4" ry="1.6" fill={BLUSH} /><ellipse cx="28" cy="29.5" rx="2.4" ry="1.6" fill={BLUSH} />
      <path d="M18.5 29 q1.5 1.6 3 0" fill="none" stroke="#6D584B" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
function Joy({ className = '' }) {
  const items = [['h', -34, 0], ['n', -12, .15], ['h', 10, .3], ['n', 30, .05], ['h', 0, .45], ['n', -26, .6]];
  return (
    <div className={`pointer-events-none absolute ${className}`}>
      {items.map(([k, x, d], i) => (
        <svg key={i} width="18" height="18" viewBox="0 0 20 20" className="absolute joy" style={{ left: x, animationDelay: `${d}s` }}>
          {k === 'h' ? <path d="M10 17 C 3 12, 1 8, 3.5 5 C 6 2.5, 9 4, 10 6 C 11 4, 14 2.5, 16.5 5 C 19 8, 17 12, 10 17 Z" fill="#F6BFC0" stroke="#6D584B" strokeWidth="1.5" strokeLinejoin="round" />
            : <g><path d="M8 4 L16 2 V12" fill="none" stroke="#6D584B" strokeWidth="1.6" strokeLinecap="round" /><ellipse cx="6" cy="15" rx="3.4" ry="2.6" fill="#B8D3EA" stroke="#6D584B" strokeWidth="1.4" /><ellipse cx="14" cy="13" rx="3.4" ry="2.6" fill="#B8D3EA" stroke="#6D584B" strokeWidth="1.4" /></g>}
        </svg>
      ))}
    </div>
  );
}

/* ---------- room props (same line & palette) ---------- */
const PropPlant = ({ s = 56 }) => (<svg width={s} height={s} viewBox="0 0 60 60" aria-hidden="true">
  <path d="M30 34 C 18 32, 10 22, 12 12 C 22 13, 29 22, 30 34 Z" fill="#B9D8A6" {...TH} />
  <path d="M30 34 C 40 30, 50 22, 48 10 C 38 12, 31 22, 30 34 Z" fill="#CBE3B9" {...TH} />
  <path d="M30 34 C 27 24, 28 14, 32 6 C 36 15, 34 26, 30 34 Z" fill="#A6CD93" {...TH} />
  <path d="M17 34 h26 l-3 21 h-20 Z" fill="#F0BFA6" {...TH} />
  <rect x="15" y="31" width="30" height="7" rx="3" fill="#F5CDB8" {...TH} />
  <circle cx="25" cy="46" r="1.6" fill="#fff" opacity=".7" />
</svg>);
const PropMug = ({ s = 30 }) => (<svg width={s} height={s} viewBox="0 0 34 34" aria-hidden="true">
  <path d="M11 9 q-2 -3 0 -6 M17 9 q-2 -3 0 -6" fill="none" stroke="#C8B7A8" strokeWidth="1.6" strokeLinecap="round" className="steam" />
  <path d="M24 16 h3 a4 4 0 0 1 0 8 h-3" fill="none" {...TH} />
  <path d="M6 12 h18 v14 a5 5 0 0 1 -5 5 h-8 a5 5 0 0 1 -5 -5 Z" fill="#FFF6E6" {...TH} />
  <path d="M15 24 C 11 21, 11 18.5, 13 18 C 14 17.6, 15 18.4, 15 19 C 15 18.4, 16 17.6, 17 18 C 19 18.5, 19 21, 15 24Z" fill="#F6BFC0" />
</svg>);
const PropLamp = ({ s = 70, on = true }) => (<svg width={s * 0.6} height={s} viewBox="0 0 42 70" className="overflow-visible" aria-hidden="true">
  {on && <ellipse cx="21" cy="22" rx="22" ry="16" fill="#FFF2C2" opacity=".55" />}
  <path d="M21 22 V64" {...TH} /><ellipse cx="21" cy="65" rx="10" ry="3.5" fill="#D9C3A9" {...TH} />
  <path d="M9 22 L13 6 H29 L33 22 Z" fill="#F8E3A3" {...TH} />
  <path d="M15 10 h12" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity=".7" />
</svg>);
const PropCushion = ({ s = 52 }) => (<svg width={s} height={s * 0.86} viewBox="0 0 60 52" aria-hidden="true">
  <ellipse cx="30" cy="49" rx="22" ry="3" fill="rgba(109,88,75,.15)" />
  <path d="M22 12 C 16 4, 24 0, 28 9 M38 12 C 44 4, 36 0, 32 9" fill="#F6C6CF" {...TH} />
  <path d="M30 10 C 48 10, 56 26, 54 38 C 52 47, 42 48, 30 48 C 18 48, 8 47, 6 38 C 4 26, 12 10, 30 10 Z" fill="#F6C6CF" {...TH} />
  <circle cx="30" cy="11" r="3.4" fill="#F6C6CF" {...TH} strokeWidth="1.6" />
  {[[18, 26], [36, 22], [44, 34], [24, 38], [32, 32], [12, 36]].map(([x, y]) => <circle key={x + '' + y} cx={x} cy={y} r="2.1" fill="#fff" />)}
</svg>);
const PropBooks = ({ s = 40 }) => (<svg width={s} height={s * 0.8} viewBox="0 0 40 32" aria-hidden="true">
  <rect x="3" y="22" width="32" height="7" rx="2" fill="#B8D3EA" {...TH} />
  <rect x="6" y="15" width="28" height="7" rx="2" fill="#F8E3A3" {...TH} />
  <rect x="4" y="8" width="26" height="7" rx="2" fill="#F6C6CF" {...TH} />
  <path d="M30 8 L33 2 L36 8" fill="#CBE3B9" {...TH} strokeWidth="1.6" />
</svg>);
const PropRug = () => <div className="absolute left-1/2 -translate-x-1/2 bottom-3 w-[230px] h-[46px] rounded-[50%] border-[2.5px] border-[#6D584B]" style={{ background: 'radial-gradient(closest-side,#FFF6E6 55%,#F3E3CB 56% 70%,#EBD5B6 71%)' }} />;
const DECOR_ICON = { plant: <PropPlant s={40} />, cat: <PropCushion s={40} />, lamp: <PropLamp s={44} />, rug: <svg width="44" height="30" viewBox="0 0 44 30"><ellipse cx="22" cy="16" rx="19" ry="10" fill="#F3E3CB" {...TH} /><ellipse cx="22" cy="16" rx="11" ry="5.5" fill="#FFF6E6" /></svg>, bear: <PropBooks s={42} />, frame: <PropMug s={36} /> };

const Conifer = ({ x, y, s = 1, c = '#5DBB8A', d = '#46A577' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="0" cy="1" rx="11" ry="3.5" fill="rgba(90,60,30,.16)" />
    <rect x="-2.6" y="-8" width="5.2" height="9" rx="1.5" fill="#9A6A44" />
    <path d="M0 -24 L15 -6 L-15 -6Z" fill={d} stroke={d} strokeWidth="3" strokeLinejoin="round" />
    <path d="M0 -36 L12 -18 L-12 -18Z" fill={c} stroke={c} strokeWidth="3" strokeLinejoin="round" />
    <path d="M0 -44 L8 -30 L-8 -30Z" fill={c} stroke={c} strokeWidth="3" strokeLinejoin="round" />
    <path d="M-3 -33 L-6 -27" stroke="#fff" strokeOpacity=".45" strokeWidth="2" strokeLinecap="round" />
  </g>
);
const Flower = ({ x, y, c = '#FF8FA3' }) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 3.2} cy={Math.sin((a * Math.PI) / 180) * 3.2} r="2.6" fill={c} />)}
    <circle r="2" fill="#F5DC8C" />
  </g>
);
const Bush = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="0" cy="3" rx="13" ry="3.5" fill="rgba(90,60,30,.14)" />
    <circle cx="-6" cy="-3" r="7" fill="#7FCB8E" /><circle cx="5" cy="-4" r="8" fill="#6DBF80" /><circle cx="0" cy="-8" r="6" fill="#8AD49A" />
  </g>
);
const Bridge = ({ x, y, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x="-36" y="-12" width="72" height="24" rx="5" fill="#C9935F" />
    {[-27, -18, -9, 0, 9, 18, 27].map((p) => <line key={p} x1={p} y1="-10" x2={p} y2="10" stroke="#A9764A" strokeWidth="1.5" />)}
    <rect x="-38" y="-15" width="76" height="5" rx="2.5" fill="#8E5E37" /><rect x="-38" y="10" width="76" height="5" rx="2.5" fill="#8E5E37" />
  </g>
);
function Cloud({ className = '', style }) {
  return (
    <svg width="96" height="46" viewBox="0 0 96 46" className={className} style={style} aria-hidden="true">
      <ellipse cx="50" cy="40" rx="36" ry="5" fill="rgba(90,60,30,.10)" />
      <path d="M18 30 a12 12 0 0 1 6 -22 a16 16 0 0 1 30 -2 a13 13 0 0 1 22 8 a10 10 0 0 1 4 16 Z" fill="#fff" />
      <path d="M18 30 h62" stroke="#E7F3F6" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- 2.5D island dioramas ---------- */
const ISLAND_ART = {
  cafe: (
    <g>
      <rect x="80" y="26" width="8" height="16" rx="2" fill="#B5583A" />
      <rect x="38" y="44" width="54" height="36" rx="5" fill="#FFF3DC" />
      <path d="M33 49 L65 22 L97 49 Z" fill="#E8764A" stroke="#E8764A" strokeWidth="5" strokeLinejoin="round" />
      <path d="M40 46 L65 26" stroke="#fff" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" />
      <circle cx="65" cy="39" r="6.5" fill="#fff" /><path d="M61.5 37.5 h6 v3 a3 3 0 0 1 -6 0Z M67.5 38.5 a1.6 1.6 0 1 1 0 2" fill="#9A6A44" stroke="#9A6A44" strokeWidth=".6" />
      <rect x="40" y="52" width="50" height="7" rx="2" fill="#E8907F" />
      {[44, 54, 64, 74, 84].map((x) => <rect key={x} x={x} y="52" width="5" height="7" fill="#fff" opacity=".9" />)}
      <rect x="58" y="62" width="14" height="18" rx="7" fill="#9A6A44" /><circle cx="68" cy="72" r="1.2" fill="#F2CC72" />
      <rect x="43" y="64" width="11" height="9" rx="2.5" fill="#A8D2CE" stroke="#fff" strokeWidth="1.5" />
      <rect x="76" y="64" width="11" height="9" rx="2.5" fill="#A8D2CE" stroke="#fff" strokeWidth="1.5" />
      <circle cx="28" cy="78" r="5" fill="#7FCB8E" /><circle cx="102" cy="79" r="5.5" fill="#6DBF80" />
      <circle cx="30" cy="74" r="1.8" fill="#FF8FA3" /><circle cx="100" cy="75" r="1.8" fill="#F5DC8C" />
    </g>
  ),
  river: (
    <g>
      <path d="M28 80 C28 52 42 30 62 30 C84 30 100 50 100 80Z" fill="#BCA68B" />
      <path d="M36 74 C38 54 48 40 60 38" stroke="#fff" strokeOpacity=".25" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="53" y="34" width="20" height="46" rx="7" fill="#A8D2CE" />
      <g className="fall"><rect x="57" y="36" width="3" height="10" rx="1.5" fill="#fff" opacity=".8" /><rect x="65" y="50" width="3" height="12" rx="1.5" fill="#fff" opacity=".8" /><rect x="60" y="64" width="3" height="9" rx="1.5" fill="#fff" opacity=".8" /></g>
      <ellipse cx="64" cy="82" rx="30" ry="8" fill="#A8D2CE" />
      <ellipse cx="64" cy="82" rx="20" ry="4.5" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="1.6" className="ripple-svg" />
      <Conifer x={92} y={50} s={0.7} />
      <rect x="90" y="76" width="22" height="5" rx="1.5" fill="#B9814F" /><line x1="110" y1="77" x2="118" y2="60" stroke="#6B4A30" strokeWidth="1.5" strokeLinecap="round" />
    </g>
  ),
  forest: (
    <g>
      <Conifer x={44} y={80} s={1.15} />
      <Conifer x={86} y={80} s={1.0} c="#6CC48F" d="#52AE7E" />
      <Conifer x={65} y={70} s={1.45} />
      <g transform="translate(30 80)"><rect x="-1.6" y="-6" width="3.2" height="6" rx="1" fill="#FFF3DC" /><path d="M-6 -5 a6 5 0 0 1 12 0Z" fill="#E8907F" /><circle cx="-2" cy="-7" r="1" fill="#fff" /><circle cx="2" cy="-8" r="0.9" fill="#fff" /></g>
      <circle cx="102" cy="79" r="1.8" fill="#F5DC8C" /><circle cx="98" cy="81" r="1.8" fill="#FF8FA3" />
    </g>
  ),
  theater: (
    <g>
      <rect x="36" y="50" width="58" height="30" rx="4" fill="#FFF3DC" />
      <path d="M50 80 V64 a15 13 0 0 1 30 0 V80Z" fill="#6B5B50" />
      <path d="M50 80 V64 a15 13 0 0 1 9 -12 C56 62 58 72 55 80Z" fill="#E8907F" />
      <path d="M80 80 V64 a15 13 0 0 0 -9 -12 C74 62 72 72 75 80Z" fill="#E8907F" />
      <path d="M30 53 Q65 10 100 53Z" fill="#F2CC72" stroke="#F2CC72" strokeWidth="3" strokeLinejoin="round" />
      <path d="M47 53 Q57 26 65 17 Q61 32 59 53Z M71 53 Q70 32 65 17 Q74 26 83 53Z" fill="#fff" opacity=".95" />
      <line x1="65" y1="17" x2="65" y2="4" stroke="#8E5E37" strokeWidth="1.6" /><path d="M65 4 L75 7 L65 10Z" fill="#E8907F" />
      {[40, 48, 82, 90].map((x) => <circle key={x} cx={x} cy="56" r="1.6" fill="#F2CC72" />)}
      <rect x="26" y="74" width="3" height="8" fill="#8E5E37" /><circle cx="27.5" cy="72" r="3.4" fill="#FFE08A" />
    </g>
  ),
};
function Ribbon({ c, d, children }) {
  return (
    <span className="relative -mt-4 inline-block">
      <span className="absolute -left-3 top-2 w-5 h-[calc(100%-4px)]" style={{ background: d, clipPath: 'polygon(0 0,100% 0,100% 100%,0 100%,38% 50%)' }} />
      <span className="absolute -right-3 top-2 w-5 h-[calc(100%-4px)]" style={{ background: d, clipPath: 'polygon(0 0,100% 0,62% 50%,100% 100%,0 100%)' }} />
      <span className="relative block rounded-lg px-3.5 py-[5px] text-[12.5px] text-white font-black whitespace-nowrap leading-none" style={{ background: c, boxShadow: `0 3px 0 ${d}` }}>{children}</span>
    </span>
  );
}
function Island({ id, x, y, label, c, d, top = '#A8DB8E', onClick, action }) {
  return (
    <div className="absolute z-[2]" style={{ left: x, top: y, transform: 'translate(-50%,-62%)' }}>
      {action && <button onClick={action.onClick} className="absolute left-1/2 -top-4 z-[4] tag-bob flex items-center gap-1 whitespace-nowrap rounded-full bg-white pl-1.5 pr-2.5 py-1 text-[11.5px] font-black text-bark-700 shadow-[0_3px_0_#E6D7BE,0_6px_12px_-6px_rgba(90,60,30,.5)] active:translate-y-0.5"><span className="w-5 h-5 rounded-full grid place-items-center text-white" style={{ background: c }}>{action.icon}</span>{action.label}</button>}
      <button onClick={onClick} className="flex flex-col items-center active:scale-95 transition-transform" aria-label={label}>
        <svg width="130" height="108" viewBox="0 0 130 108" className="overflow-visible">
          <ellipse cx="65" cy="98" rx="58" ry="10" fill="rgba(90,60,30,.18)" />
          <ellipse cx="65" cy="86" rx="56" ry="19" fill="#C99A64" />
          <path d="M9 80 Q20 96 40 94 Q54 99 70 96 Q90 99 104 92 Q118 90 121 80" fill="none" stroke="#A97A48" strokeWidth="2" opacity=".6" />
          <ellipse cx="65" cy="79" rx="56" ry="19" fill={top} />
          <ellipse cx="58" cy="74" rx="38" ry="10" fill="#fff" opacity=".18" />
          {ISLAND_ART[id]}
        </svg>
        <Ribbon c={c} d={d}>{label}</Ribbon>
      </button>
    </div>
  );
}
const SAY = { mia: 'Morning, love!', leo: 'Hey! Fish are biting!', npc: 'Bravo, bravo!' };
function IslandCat({ id, x, y, size = 44, bubble, onClick }) {
  return (
    <button onClick={onClick} className="absolute z-[7]" style={{ left: x, top: y, transform: 'translate(-50%,-100%)' }} aria-label={id === 'npc' ? 'Theater manager' : `Talk to ${RESIDENTS[id].name}`}>
      <span className="relative flex flex-col items-center">
        {bubble ? <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-2xl bg-white px-2.5 py-1 text-[11px] font-black text-bark-700 shadow-[0_2px_0_#E6D7BE] pop">{SAY[id]}<span className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 rotate-45 bg-white" /></span>
          : <span className="absolute -top-4 right-0 w-5 h-5 rounded-full bg-clay border-2 border-white grid place-items-center text-[10px] text-white font-black">!</span>}
        <span className="float block"><Cat who={id} size={size} /></span>
        <span className="-mt-1 rounded-full bg-[#6B5B50] text-white text-[10px] font-black px-2 py-[1px]">{id === 'npc' ? 'Dr. Bristle' : RESIDENTS[id].name}</span>
      </span>
    </button>
  );
}

function VillageMap({ onPlace, onResident, tod = 'day' }) {
  const W = 370, H = 754;
  const [say, setSay] = useState(null);
  const greet = (id, then) => { if (say) return; setSay(id); setTimeout(() => { setSay(null); then(); }, 750); };
  return (
    <div className="absolute inset-0 overflow-hidden paper" style={{ backgroundColor: '#F5E6C8' }}>
      <svg className="absolute inset-0 overflow-visible" width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <defs>
          <pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="#B88E57" strokeOpacity=".14" strokeWidth="1" /></pattern>
          <pattern id="wv" width="30" height="18" patternUnits="userSpaceOnUse"><path d="M3 11 Q8.5 5 14 11" stroke="#fff" strokeOpacity=".6" fill="none" strokeWidth="1.8" strokeLinecap="round" /><path d="M18 3 Q22 -1 26 3" stroke="#fff" strokeOpacity=".4" fill="none" strokeWidth="1.5" strokeLinecap="round" /></pattern>
        </defs>
        {/* soft grass meadows */}
        <path d="M-10 120 C 60 90, 120 140, 150 200 C 170 250, 120 330, 40 340 C 0 345, -10 300, -10 260Z" fill="#E6E2B0" opacity=".8" />
        <path d="M250 150 C 300 120, 380 140, 380 200 L 380 330 C 330 350, 270 320, 258 270 C 248 220, 240 180, 250 150Z" fill="#E6E2B0" opacity=".8" />
        <path d="M10 420 C 60 390, 170 410, 175 470 C 180 540, 90 560, 30 540 C -10 525, -10 450, 10 420Z" fill="#E6E2B0" opacity=".7" />
        <rect width="440" height="1400" fill="url(#grid)" />
        {/* sea */}
        <path d="M-10 652 C 50 630, 110 668, 180 646 S 300 628, 380 650 L 430 655 L 430 1400 L -10 1400Z" fill="#F0D9AE" transform="translate(0 -8)" />
        <path d="M-10 652 C 50 630, 110 668, 180 646 S 300 628, 380 650 L 430 655 L 430 1400 L -10 1400Z" fill="#A8D2CE" />
        <path d="M-10 652 C 50 630, 110 668, 180 646 S 300 628, 380 650 L 430 655 L 430 1400 L -10 1400Z" fill="url(#wv)" />
        <path d="M-10 652 C 50 630, 110 668, 180 646 S 300 628, 380 650 L 430 655" fill="none" stroke="#fff" strokeWidth="3" strokeOpacity=".75" strokeDasharray="14 10" className="shore" />
        {/* river */}
        <path id="riv" d="M215 -20 C 245 110, 150 230, 190 330 S 262 470, 222 590 L 208 690" fill="none" stroke="#EBD2A2" strokeWidth="70" strokeLinecap="round" />
        <path d="M215 -20 C 245 110, 150 230, 190 330 S 262 470, 222 590 L 208 690" fill="none" stroke="#A8D2CE" strokeWidth="54" strokeLinecap="round" />
        <path d="M215 -20 C 245 110, 150 230, 190 330 S 262 470, 222 590 L 208 690" fill="none" stroke="url(#wv)" strokeWidth="54" strokeLinecap="round" />
        <path d="M215 -20 C 245 110, 150 230, 190 330 S 262 470, 222 590" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2.5" strokeDasharray="10 22" className="flow" />
        {/* paths */}
        {['M92 305 C 40 370, 160 400, 96 500', 'M305 250 C 250 300, 160 280, 92 305', 'M96 500 C 160 560, 240 545, 302 506', 'M302 506 C 330 420, 330 330, 305 250'].map((d) => (
          <g key={d}><path d={d} fill="none" stroke="#E4C894" strokeWidth="20" strokeLinecap="round" /><path d={d} fill="none" stroke="#FFF3DC" strokeWidth="14" strokeLinecap="round" /><path d={d} fill="none" stroke="#E4C894" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" /></g>
        ))}
        <Bridge x={192} y={276} r={-8} />
        <Bridge x={240} y={534} r={-6} />
        {/* decorations */}
        {[[26, 150, .9], [60, 128, .75], [140, 120, .8], [330, 120, .85], [352, 160, .7], [24, 395, .8], [345, 380, .9], [150, 590, .8], [30, 610, .7], [345, 600, .75], [118, 368, .6]].map(([x, y, s], i) => <Conifer key={i} x={x} y={y} s={s} />)}
        {[[170, 160], [24, 470], [338, 420], [280, 600]].map(([x, y], i) => <Bush key={i} x={x} y={y} />)}
        {[[60, 350, '#FF8FA3'], [72, 362, '#F5DC8C'], [160, 455, '#FF8FA3'], [270, 330, '#FFB86B'], [282, 342, '#FF8FA3'], [118, 600, '#F5DC8C'], [330, 470, '#FF8FA3'], [140, 340, '#FFB86B']].map(([x, y, c], i) => <Flower key={i} x={x} y={y} c={c} />)}
        {/* sea critters */}
        <g transform="translate(70 700)" className="bob-svg"><ellipse cx="0" cy="4" rx="13" ry="4" fill="#fff" opacity=".5" /><ellipse cx="0" cy="0" rx="11" ry="7" fill="#fff" /><circle cx="8" cy="-6" r="5.5" fill="#fff" /><path d="M13 -6 L17 -5 L13 -4Z" fill="#FFB347" /><circle cx="9.5" cy="-7" r="1" fill="#3A2A1F" /></g>
        <g transform="translate(300 705)"><path d="M-18 0 H18 L12 8 H-12Z" fill="#C9935F" /><line x1="0" y1="0" x2="0" y2="-22" stroke="#8E5E37" strokeWidth="2" /><path d="M1 -21 L14 -4 H1Z" fill="#fff" /></g>
      </svg>

      <Island id="cafe" x={92} y={318} label="Maple Café" c="#F29A4A" d="#D0782C" onClick={() => onPlace('cafe')} />
      <Island id="forest" x={300} y={262} label="Whisper Woods" c="#A4744A" d="#80562F" top="#9BD488" onClick={() => onPlace('forest')} action={{ label: 'Forage', icon: <Sprout size={12} strokeWidth={2.6} />, onClick: () => onPlace('gather') }} />
      <Island id="theater" x={96} y={512} label="Plaza Theater" c="#E5804A" d="#BD5F2D" top="#B4DE98" onClick={() => onPlace('theater')} />
      <Island id="river" x={302} y={520} label="Willow River" c="#7FA48E" d="#5E7F6B" top="#A3D98F" onClick={() => onPlace('river')} action={{ label: 'Fish', icon: <Fish size={12} strokeWidth={2.6} />, onClick: () => onPlace('river') }} />

 <div className="absolute z-[7] pointer-events-none" style={{ left: 112, top: 452, transform: 'translate(-50%,-100%)' }}>
        <div className="relative flex flex-col items-center">
          <span className="mb-0.5 rounded-full bg-[#E8907F] text-white text-[10px] font-black px-2 py-[2px] shadow-[0_2px_0_#C9725F]">Me</span>
          <span className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 w-12 h-4 rounded-[50%] border-2 border-[#E8907F] here-ring" />
          <Critter who="me" size={40} />
        </div>
      </div>
      <IslandCat id="mia" x={42} y={338} size={46} bubble={say === 'mia'} onClick={() => greet('mia', () => onResident('mia'))} />
      <IslandCat id="leo" x={340} y={534} size={46} bubble={say === 'leo'} onClick={() => greet('leo', () => onResident('leo'))} />
      <IslandCat id="npc" x={150} y={526} size={46} bubble={say === 'npc'} onClick={() => greet('npc', () => onPlace('theater'))} />

      <Cloud className="absolute top-[150px] drift-slow opacity-95 z-[4] pointer-events-none" style={{ left: 150 }} />
      <Cloud className="absolute top-[372px] drift-slow opacity-90 z-[4] pointer-events-none scale-75" style={{ left: -10, animationDelay: '-6s' }} />

      {TOD[tod].tint && <div className="absolute inset-0 z-[5] pointer-events-none transition-colors duration-700" style={{ background: TOD[tod].tint, mixBlendMode: TOD[tod].blend }} />}
      {tod === 'night' && <div className="absolute inset-0 z-[5] pointer-events-none" style={{ background: 'radial-gradient(130% 90% at 50% 45%,transparent 55%,rgba(20,26,52,.45))' }} />}
      <MapLights tod={tod} />
      <div className="absolute inset-x-0 bottom-[96px] flex justify-center z-[8] pointer-events-none">
        <span className="rounded-full bg-[#6B5B50]/85 text-white text-[12px] font-bold px-3.5 py-1.5">{tod === 'night' ? 'Night in the village · fireflies are out' : 'Fish at the river · forage in the woods · chat with neighbors'}</span>
      </div>
    </div>
  );
}

function QuestList({ go, onInterview, onPick }) {
  useStore();
  const qs = questState();
  const open = (q) => { if (q.done) return; onPick && onPick(); if (q.id === 'iv' && onInterview) onInterview(); else if (q.id === 'iv') go && go('room'); else go && go(q.go); };
  return (
    <div className="space-y-2">
      {qs.map((q) => (
        <button key={q.id} onClick={() => open(q)} className="w-full text-left flex items-center gap-3 rounded-2xl bg-white px-4 py-3 card3d">
          {q.done ? <CheckCircle2 size={21} className="text-sage-500 shrink-0" fill="#EDF3EA" /> : <Circle size={21} className="text-sand-300 shrink-0" />}
          <span className={`flex-1 text-[13.5px] font-bold ${q.done ? 'text-bark-400 line-through' : 'text-bark-700'}`}>{q.t}{!q.done && q.n > 1 && <span className="ml-1.5 text-[11.5px] text-bark-400 no-underline">{q.have}/{q.n}</span>}</span>
          <Pill className="bg-[#FBEFCF] text-[#A87A20]"><CoinIcon s={12} />+{q.r}</Pill>
        </button>
      ))}
    </div>
  );
}
const CoinIcon = ({ s = 18 }) => (
  <svg width={s} height={s} viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="#F2CC72" /><circle cx="10" cy="10" r="6.3" fill="#F5DC8C" stroke="#D4A94C" strokeWidth="1.4" /><path d="M10 6.5 C12.5 8 12.5 12 10 13.5 C7.5 12 7.5 8 10 6.5Z" fill="#D4A94C" /></svg>
);
const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <rect key={a} x="9" y="0.5" width="2" height="4" rx="1" fill="#FFB347" transform={`rotate(${a} 10 10)`} />)}<circle cx="10" cy="10" r="5" fill="#F2CC72" /></svg>
);
const MailboxIcon = () => (
  <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><rect x="11.5" y="15" width="3" height="10" rx="1" fill="#9A6A44" /><path d="M4 11 a6 6 0 0 1 12 0 V17 H4Z" fill="#7FA48E" /><path d="M10 5 h8 a6 6 0 0 1 6 6 V17 H16 V11 a6 6 0 0 0 -6 -6Z" fill="#6A8E79" /><rect x="6.5" y="12" width="7" height="2.4" rx="1.2" fill="#fff" /><rect x="18.5" y="2" width="1.8" height="8" rx=".9" fill="#6B5B50" /><path d="M20.3 2 h4 v3.2 h-4Z" fill="#E8907F" /></svg>
);
const QuestIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3.5" width="16" height="19" rx="3" fill="#F29A4A" /><rect x="6.5" y="6" width="11" height="14" rx="1.5" fill="#FFF9EE" /><rect x="8.5" y="2" width="7" height="4" rx="1.5" fill="#A4744A" /><path d="M8.5 11 l1.5 1.5 l2.5 -3" stroke="#7FA48E" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /><rect x="13.5" y="10" width="2.5" height="1.8" rx=".9" fill="#D9BE8E" /><rect x="8.5" y="15" width="7.5" height="1.8" rx=".9" fill="#D9BE8E" /></svg>
);
const hudChip = 'inline-flex items-center gap-1.5 h-9 rounded-full bg-white pl-1.5 pr-3.5 text-[13px] font-black text-bark-700 shadow-[0_4px_0_#E6D7BE,0_8px_14px_-6px_rgba(90,60,30,.4)]';
const hudBtn = 'relative w-[52px] h-[52px] rounded-full bg-white grid place-items-center shadow-[0_4px_0_#E6D7BE,0_8px_14px_-6px_rgba(90,60,30,.4)] active:translate-y-0.5 active:shadow-[0_2px_0_#E6D7BE] transition';

function Village({ coins, addCoins, addVocab, toast, tod, todOverride, cycleTod, onEditName, go }) {
  const now = useClock();
  const st = useStore();
  const lv = level(st.earned).lv;
  const qs = questState(), qDone = qs.filter((q) => q.done).length;
  const unread = letterUnread();
  const [chat, setChat] = useState(null);
  const [place, setPlace] = useState(null);
  const [fish, setFish] = useState(false);
  const [gather, setGather] = useState(false);
  const [mail, setMail] = useState(false);
  const [quest, setQuest] = useState(false);
  const hh = now.getHours(), mm = String(now.getMinutes()).padStart(2, '0');
  const timeStr = `${((hh + 11) % 12) + 1}:${mm} ${hh < 12 ? 'AM' : 'PM'}`;
  const onPlace = (id) => (id === 'river' ? setFish(true) : id === 'gather' ? setGather(true) : setPlace(id));
  return (
    <div className="absolute inset-0">
      <VillageMap onPlace={onPlace} onResident={setChat} tod={tod} />
      {/* HUD */}
      <div className="absolute left-3 top-[calc(var(--top)+6px)] z-10 flex flex-col items-start gap-2.5">
        <div className="flex gap-2">
          <button onClick={onEditName} className={`${hudChip} active:translate-y-0.5`} aria-label="Change nickname"><span className="relative"><span className="block rounded-full ring-2 ring-[#F2CC72]"><Avatar id="me" size={30} /></span><span className="absolute -bottom-1 -right-1.5 rounded-full bg-[#E8907F] border-2 border-white text-white text-[8px] font-black px-1 leading-[11px]">Lv</span></span><span className="max-w-[92px] truncate">{USER.name}</span><span className="text-[11px] text-bark-400 font-extrabold">Lv{lv}</span></button>
          <span className={hudChip}><CoinIcon s={22} /><span className="tabular-nums">{coins.toLocaleString()}</span></span>
          <SoundToggle className="w-9 h-9 shadow-[0_4px_0_#E6D7BE,0_8px_14px_-6px_rgba(90,60,30,.4)]" />
        </div>
        <button onClick={cycleTod} className={`${hudChip} active:translate-y-0.5`} aria-label="Preview another time of day"><span className={`w-7 h-7 rounded-full grid place-items-center ${tod === 'night' ? 'bg-[#3E4A72]' : 'bg-[#FBEFCF]'}`}><TodIcon tod={tod} /></span>{TOD[tod].weather} · {todOverride ? <span className="rounded-full bg-[#EDE6F7] text-[#6B55A0] px-1.5 text-[10.5px]">Preview · {TOD[tod].label}</span> : timeStr}</button>
      </div>
      <div className="absolute right-3 top-[calc(var(--top)+6px)] z-10 flex flex-col gap-3">
        <button onClick={() => { setMail(true); markLetterRead(); }} className={hudBtn} aria-label="Mailbox">
          <MailboxIcon />
          {unread && <Acorn size={24} className="absolute -left-3 -bottom-1 bob" />}
          {unread && <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#E8907F] border-2 border-white text-white text-[10px] font-black grid place-items-center ping-dot">1</span>}
        </button>
        <button onClick={() => setQuest(true)} className={hudBtn} aria-label="Today’s quests">
          <QuestIcon />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-[#7FA48E] text-white text-[9px] font-black px-1.5 leading-[14px]">{qDone}/{qs.length}</span>
        </button>
      </div>

      {chat && <ChatSheet id={chat} onClose={() => setChat(null)} />}
      {fish && <FishingModal onClose={() => setFish(false)} addVocab={addVocab} addCoins={addCoins} toast={toast} />}
      {gather && <GatherModal onClose={() => setGather(false)} addVocab={addVocab} addCoins={addCoins} toast={toast} />}
      {mail && <LetterSheet onClose={() => setMail(false)} addCoins={addCoins} toast={toast} />}
      {quest && (
        <Sheet open onClose={() => setQuest(false)}>
          <div className="px-5 pt-1 pb-8">
            <h3 className="text-[19px] font-black text-bark-700">Today’s quests</h3>
            <p className="text-[12.5px] text-bark-400 font-bold mb-4">{qDone} / {qs.length} done · finish all for a {QUEST_BONUS}-coin bonus · tap one to go there</p>
            <QuestList go={go} onPick={() => setQuest(false)} />
          </div>
        </Sheet>
      )}
      {place && (
        <Sheet open onClose={() => setPlace(null)}>
          <div className="px-5 pt-1 pb-8">
            <div className="w-[130px] -ml-2"><svg width="130" height="100" viewBox="0 0 130 108"><ellipse cx="65" cy="86" rx="56" ry="19" fill="#C99A64" /><ellipse cx="65" cy="79" rx="56" ry="19" fill="#A8DB8E" />{ISLAND_ART[place]}</svg></div>
            <h3 className="text-[20px] font-black text-bark-700 mt-1">{PLACE_INFO[place].t}</h3>
            <p className="text-[13px] text-bark-500 leading-relaxed mt-1">{PLACE_INFO[place].d}</p>
            <div className="mt-3 rounded-2xl bg-sage-100 px-4 py-3 text-[12.5px] font-bold text-sage-700">{PLACE_INFO[place].scene}</div>
            <div className="mt-3 flex flex-wrap gap-1.5">{PLACE_INFO[place].ph.map((p) => <Pill key={p} className="bg-white text-bark-500 border border-sand-200">{p}</Pill>)}</div>
            {place === 'forest' && <button onClick={() => { setPlace(null); setGather(true); }} className="mt-5 w-full rounded-2xl bg-[#A4744A] text-white font-extrabold py-4 flex items-center justify-center gap-2 btn3d"><ShoppingBasket size={18} />Forage in the woods</button>}
            <button onClick={() => { const w = PLACE_INFO[place].who; setPlace(null); w ? setChat(w) : toast('You’re booked for tonight’s 8 PM show at the Plaza Theater'); }} className={`${place === 'forest' ? 'mt-2.5 bg-white text-bark-700 card3d' : 'mt-5 bg-sage-600 text-white'} w-full rounded-2xl font-extrabold py-4 btn3d`}>{PLACE_INFO[place].cta}</button>
          </div>
        </Sheet>
      )}
    </div>
  );
}

function ChatSheet({ id, onClose }) {
  const r = RESIDENTS[id];
  const [msgs, setMsgs] = useState([{ me: false, t: r.hello }]);
  const [mode, setMode] = useState('voice');
  const [rec, setRec] = useState(false);
  const [typing, setTyping] = useState(false);
  const [txt, setTxt] = useState('');
  const [turn, setTurn] = useState(0);
  const [live, setLive] = useState('');
  const micIn = useMic();
  const [real, setReal] = useState(false);
  const box = useRef(null);
  useAct('speak');
  useEffect(() => { box.current && (box.current.scrollTop = box.current.scrollHeight); }, [msgs, typing, live]);
  const rLang = id === 'mia' ? 'en-GB' : 'en-US';
  useEffect(() => { const last = msgs[msgs.length - 1]; if (last && !last.me) speak(last.t, { lang: rLang, rate: 0.97 }); }, [msgs.length]);
  useEffect(() => () => hush(), []);
  useEffect(() => {
    if (!rec || real) return;
    const full = r.user[turn % r.user.length]; let i = 0;
    const t = setInterval(() => { i += 2; setLive(full.slice(0, i)); if (i >= full.length) clearInterval(t); }, 70);
    return () => clearInterval(t);
  }, [rec]);

  const reply = (text, spoken, sample) => {
    if (!sample && wc(text)) track('chat', { who: id, words: wc(text) });
    const mine = { me: true, t: text, tip: null };
    const history = [...msgs, mine];
    setMsgs(history); setTyping(true);
    const scripted = () => {
      setTyping(false);
      setMsgs((m) => { const c = m.slice(); const li = c.length - 1; if (c[li] && c[li].me) c[li] = { ...c[li], tip: sample ? r.tips[turn % r.tips.length] : quickTip(text) }; return [...c, { me: false, t: r.replies[turn % r.replies.length] }]; });
      setTurn((x) => x + 1);
    };
    if (!aiOn()) { setTimeout(scripted, 1300); return; }
    const convo = [{ role: 'user', content: `(${USER.name} walks up and says hello.)` }, ...history.map((m) => ({ role: m.me ? 'user' : 'assistant', content: m.t }))];
    askAI('chat', { who: id }, convo).then((o) => {
      setTyping(false);
      setMsgs((m) => { const c = m.slice(); const li = c.length - 1; if (c[li] && c[li].me) c[li] = { ...c[li], tip: o.tip ? clip(o.tip, 80) : null }; return [...c, { me: false, t: clip(o.reply) || 'Sorry, could you say that again?' }]; });
      if (o.tip) addTip(clip(o.tip, 80), `Chat with ${r.name}`);
      setTurn((x) => x + 1);
    }).catch(scripted);
  };
  const toggleRec = () => {
    if (typing) return;
    if (!rec) { setLive(''); setReal(micIn.start(rLang)); setRec(true); return; }
    setRec(false); setLive('');
    if (real) micIn.stop().then((t) => (t ? reply(t, true) : reply('(I couldn’t catch that — could you say it again?)', true, true)));
    else reply(r.user[turn % r.user.length], false, true);
  };
  return (
    <Sheet open onClose={onClose} tall>
      <div className="px-5 pt-1 pb-3 flex items-center gap-3 border-b border-sand-100">
        <span className="w-12 h-12 rounded-full overflow-hidden shadow-[0_3px_0_#E6D7BE]"><Avatar id={id} size={48} /></span>
        <div className="flex-1">
          <div className="flex items-center gap-1.5"><span className="text-[16px] font-extrabold text-bark-700">{r.name}</span><Pill className="bg-sand-100 text-bark-500">{r.accent}</Pill><AiBadge /></div>
          <div className="text-[12px] text-bark-400 font-bold flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-[#5FBF6B]" />{r.role} · chatting</div>
        </div>
        <span className="w-9" />
      </div>
      <div ref={box} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {msgs.map((m, i) => (
          <div key={i} className={`flex flex-col ${m.me ? 'items-end' : 'items-start'} fade-in`}>
            <div className={`max-w-[80%] px-4 py-2.5 text-[13.5px] leading-snug font-semibold ${m.me ? 'bg-sage-600 text-white rounded-[20px] rounded-br-md' : 'bg-white text-bark-700 rounded-[20px] rounded-bl-md card3d'}`}>{m.t}</div>
            {!m.me && <button onClick={() => speak(m.t, { lang: rLang, rate: 0.9 })} className="mt-1 ml-1 flex items-center gap-1 text-[11px] font-bold text-bark-400"><Volume2 size={12} />Replay</button>}
            {m.tip && <div className="mt-1.5 max-w-[85%] text-[11.5px] font-bold text-[#8A6A1E] bg-[#FBEFCF] rounded-xl px-2.5 py-1.5">{m.tip}</div>}
          </div>
        ))}
        {typing && <div className="flex gap-1 bg-white rounded-[20px] rounded-bl-md px-4 py-3.5 w-fit card3d">{[0, 1, 2].map((i) => <span key={i} className="w-1.5 h-1.5 rounded-full bg-bark-400 dot" style={{ animationDelay: `${i * 150}ms` }} />)}</div>}
        {rec && real && <div className="flex justify-end"><div className="max-w-[80%] px-4 py-2.5 text-[13.5px] rounded-[20px] rounded-br-md border-2 border-dashed border-sage-400 text-sage-700 font-semibold">{micIn.text || 'Listening…'}<span className="caret">|</span></div></div>}
        {rec && !real && live && <div className="flex justify-end"><div className="max-w-[80%] px-4 py-2.5 text-[13.5px] rounded-[20px] rounded-br-md border-2 border-dashed border-sage-400 text-sage-700 font-semibold">{live}<span className="caret">|</span></div></div>}
      </div>
      <div className="px-4 pt-2 pb-7 border-t border-sand-100 bg-cream">
        <div className="flex justify-center mb-3">
          <div className="flex rounded-full bg-sand-100 p-1 text-[12px] font-extrabold">
            {[['voice', 'Voice', <Mic size={13} />], ['text', 'Text', <Keyboard size={13} />]].map(([k, l, ic]) => (
              <button key={k} onClick={() => setMode(k)} className={`flex items-center gap-1 rounded-full px-4 py-1.5 ${mode === k ? 'bg-white text-bark-700 card3d' : 'text-bark-400'}`}>{ic}{l}</button>
            ))}
          </div>
        </div>
        {mode === 'voice' ? (
          <div className="flex flex-col items-center">
            <div className="h-9 flex flex-col items-center justify-center">{rec ? <><Wave n={30} color="bg-sage-500" h="h-7" /><MicNote real={real} blocked={micIn.blocked} /></> : <span className="text-[12px] font-bold text-bark-400">{typing ? `${r.name} is talking…` : 'Tap the mic and just talk'}</span>}</div>
            <button onClick={toggleRec} className={`relative mt-2 w-[68px] h-[68px] rounded-full grid place-items-center text-white transition ${rec ? 'bg-clay rec-ring' : 'bg-sage-600'}`}>
              {rec ? <Square size={22} fill="white" /> : <Mic size={28} />}
            </button>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); if (txt.trim() && !typing) { reply(txt.trim()); setTxt(''); } }} className="flex items-center gap-2">
            <input value={txt} onChange={(e) => setTxt(e.target.value)} placeholder={`Reply to ${r.name} in English…`} className="flex-1 rounded-2xl bg-white px-4 py-3.5 text-[16px] text-bark-700 outline-none focus:ring-2 ring-sage-300" />
            <button className="w-12 h-12 rounded-2xl bg-sage-600 text-white grid place-items-center"><Send size={18} /></button>
          </form>
        )}
      </div>
    </Sheet>
  );
}

const FishArt = ({ kind }) => {
  const L = { stroke: '#6D584B', strokeWidth: 2.2, strokeLinejoin: 'round', strokeLinecap: 'round' };
  if (kind === 'crab') return (<svg width="72" height="56" viewBox="0 0 72 56" aria-hidden="true">
    <path d="M14 30 L6 22 M58 30 L66 22 M20 42 L12 50 M52 42 L60 50 M28 44 L24 52 M44 44 L48 52" stroke="#6D584B" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="10" cy="16" r="7" fill="#E8907F" {...L} /><circle cx="62" cy="16" r="7" fill="#E8907F" {...L} />
    <ellipse cx="36" cy="34" rx="22" ry="14" fill="#E8907F" {...L} />
    <path d="M28 22 V14 M44 22 V14" stroke="#6D584B" strokeWidth="2" /><circle cx="28" cy="12" r="3.2" fill="#fff" {...L} strokeWidth="1.6" /><circle cx="44" cy="12" r="3.2" fill="#fff" {...L} strokeWidth="1.6" />
    <path d="M30 38 q6 -4 12 0" fill="none" stroke="#6D584B" strokeWidth="1.8" strokeLinecap="round" /></svg>);
  if (kind === 'puffer') return (<svg width="72" height="60" viewBox="0 0 72 60" aria-hidden="true">
    {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => <path key={a} d="M34 30 L34 4" transform={`rotate(${a} 34 30)`} stroke="#6D584B" strokeWidth="2" strokeLinecap="round" />)}
    <path d="M58 30 L70 22 L70 38 Z" fill="#F5DC8C" {...L} />
    <circle cx="34" cy="30" r="22" fill="#F5DC8C" {...L} />
    <circle cx="42" cy="24" r="3" fill="#6D584B" /><ellipse cx="44" cy="34" rx="4" ry="2.4" fill="#F6BFC0" /><path d="M48 30 q3 1 0 3" fill="none" stroke="#6D584B" strokeWidth="1.8" strokeLinecap="round" /></svg>);
  const c = kind === 'trout' ? '#9DC3D9' : '#C9D3DA', st = kind === 'trout';
  return (<svg width="80" height="50" viewBox="0 0 80 50" aria-hidden="true">
    <path d="M60 25 L76 12 L76 38 Z" fill={c} {...L} />
    <path d="M6 25 C 16 6, 50 4, 62 25 C 50 46, 16 44, 6 25 Z" fill={c} {...L} />
    {st && <path d="M14 25 C 26 20, 42 20, 56 25" fill="none" stroke="#F2A0A0" strokeWidth="4" strokeLinecap="round" />}
    <path d="M30 14 q6 -6 14 -2" fill="none" stroke="#6D584B" strokeWidth="2" strokeLinecap="round" />
    <circle cx="18" cy="22" r="3" fill="#6D584B" /><circle cx="19" cy="21" r="1" fill="#fff" /></svg>);
};
const BottleArt = () => (<svg width="34" height="40" viewBox="0 0 34 40" aria-hidden="true">
  <rect x="12" y="2" width="10" height="7" rx="2" fill="#C9935F" stroke="#6D584B" strokeWidth="1.8" />
  <path d="M13 9 h8 v4 c6 2 9 7 9 13 v6 a6 6 0 0 1 -6 6 h-14 a6 6 0 0 1 -6 -6 v-6 c0 -6 3 -11 9 -13 Z" fill="#CFE6EE" fillOpacity=".85" stroke="#6D584B" strokeWidth="1.8" strokeLinejoin="round" />
  <rect x="10" y="20" width="14" height="12" rx="2" fill="#FFF6E6" stroke="#6D584B" strokeWidth="1.4" transform="rotate(-8 17 26)" />
  <path d="M13 24 h8 M13 27.5 h6" stroke="#C8B7A8" strokeWidth="1.3" strokeLinecap="round" transform="rotate(-8 17 26)" /></svg>);

function FishingModal({ onClose, addVocab, addCoins, toast }) {
  const [phase, setPhase] = useState('idle'); // idle waiting bite miss result
  const [pos, setPos] = useState(0);
  const [res, setRes] = useState(null);
  const [missMsg, setMissMsg] = useState('');
  const [saved, setSaved] = useState(false);
  const [log, setLog] = useState(0);
  const posRef = useRef(0); const timers = useRef([]);
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => clear, []);
  useEffect(() => {
    if (phase !== 'bite') return;
    let raf, t0 = performance.now();
    const loop = (t) => { const p = (Math.sin((t - t0) / 260 - Math.PI / 2) + 1) / 2 * 100; posRef.current = p; setPos(p); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const cast = () => {
    clear(); setRes(null); setSaved(false); setPhase('waiting'); sfx('splash');
    timers.current.push(setTimeout(() => {
      setPhase('bite'); sfx('bite');
      timers.current.push(setTimeout(() => { setMissMsg('The fish got away… tap a little faster!'); setPhase('miss'); sfx('fail'); }, 2600));
    }, 1600 + Math.random() * 2000));
  };
  const tap = () => {
    if (phase === 'waiting') { clear(); setMissMsg('Too early! Wait until the float dips.'); setPhase('miss'); sfx('fail'); return; }
    if (phase !== 'bite') return;
    clear();
    const p = posRef.current;
    if (p >= 36 && p <= 64) {
      const isBottle = Math.random() < 0.45;
      const r = isBottle ? { type: 'bottle', ...pick(BOTTLES) } : { type: 'fish', ...pick(FISHES) };
      setRes(r); setPhase('result'); setLog((l) => l + 1);
      if (!isBottle) addCoins(r.coin);
      track(isBottle ? 'bottle' : 'fish');
      sfx(isBottle ? 'win' : 'coin');
      if (isBottle) setTimeout(() => speak(`${r.slang}. ${r.ex}`, { lang: /UK|IE/.test(r.from) ? 'en-GB' : 'en-US', rate: 0.9 }), 500);
    } else { setMissMsg(p < 36 ? 'A bit early! Tap in the green zone.' : 'A bit late! Tap in the green zone.'); setPhase('miss'); sfx('fail'); }
  };

  return (<P>
    <div className="absolute inset-0 z-50 pointer-events-auto flex flex-col fade-in" style={{ background: 'linear-gradient(180deg,#FFF1D6 0%,#F8E2BC 36%,#A8D2CE 36%,#8CC1BB 100%)' }}>
      <div className="pt-[calc(var(--top)+2px)] px-4 flex items-center justify-between relative z-10">
        <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/85 grid place-items-center shadow"><X size={18} className="text-bark-700" /></button>
        <div className="rounded-full bg-white/85 px-3 py-1.5 text-[12.5px] font-extrabold text-bark-700 shadow flex items-center gap-1.5"><Fish size={14} className="text-sage-600" />Willow River · {log} caught today</div>
        <span className="w-10" />
      </div>
      {/* scene */}
      <div className="relative flex-1" onClick={tap}>
        <div className="absolute left-6 top-6 w-14 h-14 rounded-full bg-[#F6C87A] opacity-90" />
        <svg className="absolute right-4 top-2" width="110" height="90" viewBox="0 0 110 90"><Conifer x={80} y={86} s={1.6} /><Conifer x={40} y={86} s={1.1} c="#6CC48F" d="#52AE7E" /></svg><Cloud className="absolute left-24 top-6 drift-slow" />
        <div className="absolute inset-x-0 top-[calc(36%-60px)] h-24 opacity-60">
          {[0, 1, 2, 3].map((i) => <div key={i} className="absolute h-1 w-16 rounded-full bg-white/70 drift" style={{ left: `${10 + i * 22}%`, top: 70 + (i % 2) * 22, animationDelay: `${i * 0.7}s` }} />)}
        </div>
        {/* dock + angler */}
        <div className="absolute left-0 bottom-[104px] w-[46%] h-6 rounded-r-lg" style={{ background: "repeating-linear-gradient(90deg,#C9935F 0 16px,#A9764A 16px 18px)", boxShadow: "0 5px 0 #8E5E37" }} />
        <div className={`absolute left-3 bottom-[108px] ${phase === 'result' ? 'hop' : ''}`} key={phase === 'result' ? 'r' + log : 'n'}><Critter who="me" size={70} />{phase === 'result' && <Joy className="left-[34px] top-0" />}</div>
        {phase !== 'idle' && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <line x1="24%" y1="54%" x2="68%" y2={phase === 'bite' ? '57%' : '53%'} stroke="#4A3F35" strokeWidth="1.5" />
            <line x1="17%" y1="70%" x2="24%" y2="54%" stroke="#7E5536" strokeWidth="4" strokeLinecap="round" />
          </svg>
        )}
        {phase !== 'idle' && phase !== 'result' && (
          <div className={`absolute left-[68%] -translate-x-1/2 ${phase === 'bite' ? 'top-[55%] dip' : 'top-[51%] bob'}`}>
            <div className="w-5 h-7 rounded-full overflow-hidden border-2 border-white shadow"><div className="h-1/2 bg-[#D9675A]" /><div className="h-1/2 bg-white" /></div>
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-10 h-2 rounded-[50%] border-2 border-white/70 ripple" />
            {phase === 'bite' && <div className="absolute -top-9 left-1/2 -translate-x-1/2 text-[26px] font-black text-[#D9675A] pop">!</div>}
          </div>
        )}
        {phase === 'waiting' && <div className="absolute inset-x-0 top-[38%] text-center text-[13px] font-extrabold text-white drop-shadow">Waiting for a bite… <span className="dot inline-block">·</span><span className="dot inline-block" style={{ animationDelay: '150ms' }}>·</span><span className="dot inline-block" style={{ animationDelay: '300ms' }}>·</span></div>}
      </div>

      {/* bottom panel */}
      <div className="relative z-10 rounded-t-[30px] bg-cream px-5 pt-5 pb-8 min-h-[230px]">
        {phase === 'idle' && (
          <div className="text-center">
            <div className="text-[17px] font-extrabold text-bark-700">What will you catch today?</div>
            <p className="text-[12.5px] text-bark-400 mt-1">Fish give coins, <b className="text-sage-600">message bottles</b> give native slang.</p>
            <button onClick={cast} className="mt-5 w-full rounded-2xl bg-sage-600 text-white font-extrabold py-4 flex items-center justify-center gap-2 btn3d"><Waves size={18} />Cast</button>
          </div>
        )}
        {(phase === 'waiting' || phase === 'bite') && (
          <div className="text-center">
            <div className="text-[15px] font-extrabold text-bark-700">{phase === 'bite' ? 'Now! Tap when the marker is in the green!' : 'Tap when the float dips'}</div>
            <div className="relative mt-4 h-5 rounded-full bg-sand-200 overflow-hidden">
              <div className="absolute inset-y-0 left-[36%] w-[28%] bg-sage-400" />
              {phase === 'bite' && <div className="absolute -top-0.5 w-1.5 h-6 rounded-full bg-bark-700" style={{ left: `calc(${pos}% - 3px)` }} />}
            </div>
            <button onClick={tap} className={`mt-5 w-full rounded-2xl font-extrabold py-4 ${phase === 'bite' ? 'bg-clay text-white pop' : 'bg-sand-200 text-bark-500'} btn3d`}>{phase === 'bite' ? 'Reel in!' : 'Waiting…'}</button>
          </div>
        )}
        {phase === 'miss' && (
          <div className="text-center">
            <div className="grid place-items-center h-[44px]"><Waves size={34} className="text-sage-400" /></div>
            <div className="text-[15px] font-extrabold text-bark-700 mt-1">{missMsg}</div>
            <button onClick={cast} className="mt-5 w-full rounded-2xl bg-sage-600 text-white font-extrabold py-4 btn3d">Cast again</button>
          </div>
        )}
        {phase === 'result' && res && res.type === 'fish' && (
          <div className="relative text-center pop">
            <Acorn size={34} className="absolute left-2 top-0 bob" /><Acorn size={26} className="absolute right-4 top-6 bob" style={{ animationDelay: '-1s' }} />
            <div className="grid place-items-center h-[60px]"><FishArt kind={res.e} /></div>
            <div className="text-[19px] font-extrabold text-bark-700 mt-2">{res.en}</div>
            <div className="text-[12.5px] text-bark-400 font-bold">{res.ko} · {res.rare}</div>
            <Pill className="mt-2 bg-[#FBEFCF] text-[#A87A20]"><Coins size={12} />+{res.coin} coins</Pill>
            <button onClick={cast} className="mt-4 w-full rounded-2xl bg-sage-600 text-white font-extrabold py-4 btn3d">Cast again</button>
          </div>
        )}
        {phase === 'result' && res && res.type === 'bottle' && (
          <div className="pop">
            <div className="flex items-center gap-2"><BottleArt /><Acorn size={28} className="bob order-last ml-auto" /><div><div className="text-[12px] font-extrabold text-sage-600">You found a message in a bottle!</div><div className="text-[11px] text-bark-400 font-bold">From {res.from}</div></div></div>
            <div className="mt-3 rounded-[22px] p-4 border border-sand-200" style={{ background: 'repeating-linear-gradient(180deg,#FFFDF8 0 25px,#F1E8D8 25px 26px)' }}>
              <div className="flex items-baseline gap-2"><span className="text-[21px] font-extrabold text-bark-700">{res.slang}</span><SpeakBtn text={`${res.slang}. ${res.ex}`} lang={/UK|IE/.test(res.from) ? 'en-GB' : 'en-US'} className="self-center ml-auto order-last" /><span className="text-[11.5px] font-bold text-bark-400">{res.pos}</span></div>
              <div className="text-[13.5px] font-bold text-sage-700 mt-1">{res.mean}</div>
              <div className="text-[13px] italic text-bark-500 mt-2 leading-snug">“{res.ex}”</div>
            </div>
            <div className="flex gap-2 mt-3">
              <button onClick={cast} className="flex-1 rounded-2xl bg-white text-bark-700 font-extrabold py-3.5 card3d btn3d">Cast again</button>
              <button disabled={saved} onClick={() => { const n = addVocab({ word: res.slang, pos: res.pos, mean: res.mean, ex: res.ex, status: 'bottle', src: 'Bottle', stars: 3 }); setSaved(true); toast(n ? 'Saved to the Bottles shelf in the Word Museum' : 'That one is already in your museum'); }}
                className={`flex-[1.3] rounded-2xl font-extrabold py-3.5 flex items-center justify-center gap-1.5 ${saved ? 'bg-sage-100 text-sage-600' : 'bg-sage-600 text-white'} btn3d`}>
                {saved ? <><Check size={16} />Saved</> : <><Bookmark size={16} />Save word</>}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  </P>);
}

/* ---------------- Forest gathering mini-game ---------------- */
const WORD_FRUITS = [
  { word: 'forage', pos: 'v.', mean: 'to look for and gather food', ex: 'We foraged for mushrooms in the woods.' },
  { word: 'rustle', pos: 'v.', mean: 'to make a soft crackling sound', ex: 'Leaves rustled as the cat walked by.' },
  { word: 'mossy', pos: 'adj.', mean: 'covered with moss', ex: 'She sat on a mossy rock by the stream.' },
  { word: 'canopy', pos: 'n.', mean: 'the roof of leaves in a forest', ex: 'Sunlight broke through the forest canopy.' },
  { word: 'harvest', pos: 'n.', mean: 'crops gathered in', ex: 'The autumn harvest was bigger than usual.' },
  { word: 'sprout', pos: 'v.', mean: 'to start to grow', ex: 'New leaves sprout every spring.' },
  { word: 'wander', pos: 'v.', mean: 'to walk around slowly', ex: 'We wandered through the forest all afternoon.' },
  { word: 'bountiful', pos: 'adj.', mean: 'plentiful', ex: 'It was a bountiful season for berries.' },
];
const GATHER_KINDS = {
  acorn: { name: 'Acorn', coin: 5, rare: 'Common' },
  mushroom: { name: 'Glow mushroom', coin: 15, rare: 'Uncommon' },
  clover: { name: 'Four-leaf clover', coin: 30, rare: 'Rare' },
  word: { name: 'Word fruit', coin: 0, rare: 'Vocab' },
};
const ItemArt = ({ kind, size = 28 }) => {
  if (kind === 'acorn') return <Acorn size={size} />;
  if (kind === 'mushroom') return (<svg width={size} height={size} viewBox="0 0 30 30" aria-hidden="true">
    <path d="M11 17 h8 v7 a4 4 0 0 1 -8 0 Z" fill="#FFF3DC" {...TH} strokeWidth="1.6" />
    <path d="M3 17 C 3 8, 27 8, 27 17 Z" fill="#E8907F" {...TH} strokeWidth="1.6" />
    <circle cx="10" cy="12.5" r="1.8" fill="#fff" /><circle cx="17" cy="10.5" r="1.5" fill="#fff" /><circle cx="22" cy="14" r="1.4" fill="#fff" />
  </svg>);
  if (kind === 'clover') return (<svg width={size} height={size} viewBox="0 0 30 30" aria-hidden="true">
    <path d="M15 16 C 16 21, 18 25, 21 28" fill="none" stroke="#6D584B" strokeWidth="1.6" strokeLinecap="round" />
    {[[10, 10], [20, 10], [10, 20], [20, 20]].map(([x, y]) => <circle key={x + '' + y} cx={x} cy={y} r="5.4" fill="#9CC98A" {...TH} strokeWidth="1.5" />)}
    <circle cx="15" cy="15" r="2" fill="#F5DC8C" />
  </svg>);
  return (<svg width={size} height={size} viewBox="0 0 30 30" aria-hidden="true">
    <path d="M15 7 C 15 4, 17 2.5, 19 2" fill="none" stroke="#6D584B" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M17 4 C 20 1, 25 2, 26 4.5 C 22 7, 19 6.5, 17 4 Z" fill="#A8C98F" {...TH} strokeWidth="1.3" />
    <circle cx="15" cy="17" r="11" fill="#F4B26A" {...TH} strokeWidth="1.6" />
    <ellipse cx="11" cy="13" rx="3" ry="2" fill="#fff" opacity=".5" />
    <text x="15" y="21" textAnchor="middle" fontSize="9" fontWeight="900" fill="#6D584B" fontFamily="Nunito, sans-serif">Aa</text>
  </svg>);
};
function FallingItem({ d }) {
  const [down, setDown] = useState(false);
  useEffect(() => { const r = requestAnimationFrame(() => requestAnimationFrame(() => setDown(true))); return () => cancelAnimationFrame(r); }, []);
  return (
    <div className="absolute z-[3] pointer-events-none" style={{ left: down ? '64%' : `${d.x}%`, top: down ? 'calc(100% - 92px)' : '20%', transform: `translate(-50%,0) rotate(${down ? d.spin : 0}deg)`,
      transition: 'top .75s cubic-bezier(.55,0,.85,.55), left .75s ease-in, transform .75s ease-in' }}>
      <ItemArt kind={d.kind} size={30} />
    </div>
  );
}
function GatherModal({ onClose, addVocab, addCoins, toast }) {
  const SHAKES = 6;
  const [left, setLeft] = useState(SHAKES);
  const [shakeKey, setShakeKey] = useState(0);
  const [drops, setDrops] = useState([]);
  const [basket, setBasket] = useState([]);
  const [joy, setJoy] = useState(0);
  const [saved, setSaved] = useState(false);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const done = left === 0 && drops.length === 0;
  const pickKind = () => { const r = Math.random(); return r < 0.4 ? 'acorn' : r < 0.62 ? 'mushroom' : r < 0.72 ? 'clover' : 'word'; };
  const shake = () => {
    if (left <= 0) return;
    setLeft((l) => l - 1); setShakeKey((k) => k + 1); sfx('shake');
    const n = Math.random() < 0.3 ? 2 : 1;
    for (let i = 0; i < n; i++) {
      const kind = pickKind();
      const d = { id: Date.now() + Math.random(), kind, x: 30 + Math.random() * 40, spin: Math.random() < 0.5 ? -200 : 220, word: kind === 'word' ? pick(WORD_FRUITS) : null };
      timers.current.push(setTimeout(() => setDrops((ds) => [...ds, d]), i * 220));
      timers.current.push(setTimeout(() => {
        setDrops((ds) => ds.filter((x) => x.id !== d.id));
        setBasket((b) => [...b, d]);
        setJoy((j) => j + 1);
        sfx(GATHER_KINDS[kind].coin ? 'coin' : 'pop');
        if (d.word) speak(d.word.word, { lang: 'en-US', rate: 0.9 });
        if (GATHER_KINDS[kind].coin) addCoins(GATHER_KINDS[kind].coin);
      }, i * 220 + 800));
    }
  };
  const again = () => { setLeft(SHAKES); setBasket([]); setSaved(false); };
  const coins = basket.reduce((a, d) => a + GATHER_KINDS[d.kind].coin, 0);
  const words = [...new Map(basket.filter((d) => d.word).map((d) => [d.word.word, d.word])).values()];
  const counts = ['acorn', 'mushroom', 'clover', 'word'].map((k) => [k, basket.filter((d) => d.kind === k).length]).filter(([, n]) => n);
  return (<P>
    <div className="absolute inset-0 z-50 pointer-events-auto flex flex-col fade-in" style={{ background: 'linear-gradient(180deg,#EAF0DC 0%,#D6E6C0 55%,#BCD3A0 55%,#A9C48A 100%)' }}>
      <div className="pt-[calc(var(--top)+2px)] px-4 flex items-center justify-between relative z-10">
        <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/85 grid place-items-center shadow" aria-label="Close"><X size={18} className="text-bark-700" /></button>
        <div className="rounded-full bg-white/85 px-3 py-1.5 text-[12.5px] font-extrabold text-bark-700 shadow flex items-center gap-1.5"><ShoppingBasket size={14} className="text-[#A4744A]" />Whisper Woods · basket {basket.length}</div>
        <span className="w-10" />
      </div>

      <div className="relative flex-1">
        <svg className="absolute left-3 top-4" width="70" height="80" viewBox="0 0 70 80" aria-hidden="true"><Conifer x={22} y={76} s={1.1} /><Conifer x={50} y={78} s={0.8} c="#6CC48F" d="#52AE7E" /></svg>
        <svg className="absolute right-2 top-10" width="60" height="70" viewBox="0 0 60 70" aria-hidden="true"><Conifer x={30} y={66} s={1} /></svg>
        <Cloud className="absolute left-1/3 top-2 drift-slow opacity-90" />
        {/* the big tree */}
        <button onClick={shake} disabled={left <= 0} className="absolute left-1/2 -translate-x-1/2 top-[8%] disabled:cursor-default" aria-label="Shake the tree">
          <svg key={shakeKey} width="210" height="250" viewBox="0 0 210 250" className={shakeKey ? 'tree-shake' : ''} aria-hidden="true">
            <ellipse cx="105" cy="242" rx="62" ry="7" fill="rgba(90,60,30,.16)" />
            <path d="M92 240 C 95 200, 92 170, 86 150 L 124 150 C 118 170, 115 200, 118 240 Z" fill="#B9814F" {...TH} strokeWidth="2.4" />
            <path d="M100 205 q4 -8 2 -18 M110 228 q-3 -6 0 -12" fill="none" stroke="#8E5E37" strokeWidth="1.6" strokeLinecap="round" />
            {[[60, 110, 46], [150, 108, 46], [105, 70, 58], [70, 60, 38], [142, 58, 38], [105, 128, 44]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? '#8DC07E' : '#9CCB8A'} {...TH} strokeWidth="2.4" />)}
            <ellipse cx="86" cy="52" rx="16" ry="9" fill="#fff" opacity=".22" />
            {[[62, 96], [150, 92], [104, 52], [126, 122], [84, 128], [116, 84]].map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>{i % 3 === 0 ? <circle r="7" fill="#F4B26A" {...TH} strokeWidth="1.6" /> : i % 3 === 1 ? <g><path d="M-6 0 C -6 8, 6 8, 6 0 Z" fill="#D9A066" {...TH} strokeWidth="1.4" /><path d="M-7 0 C -6 -6, 6 -6, 7 0 Z" fill="#8E5E37" {...TH} strokeWidth="1.4" /></g> : <circle r="5.5" fill="#E8907F" {...TH} strokeWidth="1.4" />}</g>
            ))}
          </svg>
        </button>
        {drops.map((d) => <FallingItem key={d.id} d={d} />)}
        {/* my cat + basket */}
        <div className="absolute left-[8%] bottom-[18px] z-[2]" key={'c' + joy}>
          <div className={joy ? 'hop' : ''}><Critter who="me" size={74} /></div>
          {joy > 0 && <Joy className="left-[37px] top-0" />}
        </div>
        <svg className="absolute left-[64%] -translate-x-1/2 bottom-[16px] z-[2]" width="96" height="70" viewBox="0 0 96 70" aria-hidden="true">
          <path d="M18 26 C 18 2, 78 2, 78 26" fill="none" stroke="#8E5E37" strokeWidth="5" strokeLinecap="round" />
          <path d="M6 28 H90 L80 64 Q48 70 16 64 Z" fill="#D9A066" {...TH} strokeWidth="2.4" />
          <path d="M10 40 H86 M13 52 H83 M30 28 L28 66 M48 28 V68 M66 28 L68 66" stroke="#B9814F" strokeWidth="1.6" />
        </svg>
        <div className="absolute left-[64%] -translate-x-1/2 bottom-[62px] z-[3] flex -space-x-2">{basket.slice(-5).map((d) => <span key={d.id} className="pop"><ItemArt kind={d.kind} size={24} /></span>)}</div>
        {!done && left > 0 && <div className="absolute inset-x-0 top-[2%] text-center text-[12.5px] font-extrabold text-bark-700/80">Tap the tree to shake it</div>}
      </div>

      <div className="relative z-10 rounded-t-[30px] bg-cream px-5 pt-5 pb-[calc(var(--bot)+18px)] min-h-[220px]">
        {!done ? (
          <div className="text-center">
            <div className="text-[16px] font-extrabold text-bark-700">{left === SHAKES ? 'Today’s forage' : left > 0 ? 'Nice! Keep shaking' : 'The last fruit is falling…'}</div>
            <p className="text-[12.5px] text-bark-400 mt-1">Acorns, mushrooms and clovers give coins, <b className="text-[#A4744A]">Word fruit</b> give forest words.</p>
            <div className="mt-3 flex justify-center gap-1.5">{Array.from({ length: SHAKES }).map((_, i) => <span key={i} className={`w-3 h-3 rounded-full ${i < left ? 'bg-[#A4744A]' : 'bg-sand-200'}`} />)}</div>
            <button onClick={shake} disabled={left <= 0} className="mt-4 w-full rounded-2xl bg-[#A4744A] text-white font-extrabold py-4 flex items-center justify-center gap-2 disabled:opacity-50 btn3d"><Sprout size={18} />Shake the tree ({left} left)</button>
          </div>
        ) : (
          <div className="pop">
            <div className="flex items-center justify-between"><span className="text-[16px] font-extrabold text-bark-700">Today’s haul</span><Pill className="bg-[#FBEFCF] text-[#A87A20]"><CoinIcon s={12} />+{coins} coins</Pill></div>
            <div className="mt-3 grid grid-cols-4 gap-2">{counts.map(([k, n]) => (
              <div key={k} className="rounded-2xl bg-white py-2.5 text-center card3d"><div className="grid place-items-center h-8"><ItemArt kind={k} size={26} /></div><div className="text-[11px] font-bold text-bark-500 mt-1">{GATHER_KINDS[k].name}</div><div className="text-[13px] font-extrabold text-bark-700">×{n}</div></div>
            ))}</div>
            {words.length > 0 && (
              <div className="mt-3 rounded-2xl bg-white p-3 card3d">
                <div className="text-[11.5px] font-extrabold text-[#A4744A]">Word fruit {words.length}</div>
                <div className="mt-1.5 space-y-1">{words.map((w) => <div key={w.word} className="flex items-center gap-2 text-[13px]"><SpeakBtn text={`${w.word}. ${w.ex}`} className="!w-7 !h-7" /><b className="text-bark-700">{w.word}</b><span className="text-[11px] text-bark-400 font-bold">{w.pos}</span><span className="ml-auto text-sage-700 font-bold text-[12px]">{w.mean}</span></div>)}</div>
              </div>
            )}
            <div className="flex gap-2 mt-3">
              <button onClick={again} className="flex-1 rounded-2xl bg-white text-bark-700 font-extrabold py-3.5 card3d btn3d">Forage again</button>
              {words.length > 0 ? (
                <button disabled={saved} onClick={() => { const n = addWords(words.map((w) => ({ ...w, status: 'review', src: 'Forage', stars: 2 }))); track('forage'); setSaved(true); toast(n ? `Saved ${n} new word fruit${n > 1 ? 's' : ''} to the Word Museum` : 'You already have these words in your museum'); }}
                  className={`flex-[1.3] rounded-2xl font-extrabold py-3.5 flex items-center justify-center gap-1.5 btn3d ${saved ? 'bg-sage-100 text-sage-600' : 'bg-sage-600 text-white'}`}>{saved ? <><Check size={16} />Saved</> : <><Bookmark size={16} />Save word</>}</button>
              ) : <button onClick={onClose} className="flex-[1.3] rounded-2xl bg-sage-600 text-white font-extrabold py-3.5 btn3d">Back to the village</button>}
            </div>
          </div>
        )}
      </div>
    </div>
  </P>);
}

const LETTERS = [
  { from: 'Mia at Maple Café ☕', to: 'Mia', body: 'The maple trees outside the café have gone all golden! I spent Sunday baking cinnamon rolls. What did you get up to last weekend? Write back soon!', sign: '— Mia x' },
  { from: 'Leo by Willow River 🎣', to: 'Leo', body: 'Caught nothing but an old boot today, ha! Tell me about a hobby you love. How did you get into it?', sign: '— Leo' },
  { from: 'Mia at Maple Café ☕', to: 'Mia', body: 'We’re thinking of adding a new drink to the menu. What’s your favourite thing to eat or drink when the weather turns cold, and why?', sign: '— Mia x' },
  { from: 'Leo by Willow River 🎣', to: 'Leo', body: 'If you could live anywhere in the world for one year, where would you go? What would a normal day look like there?', sign: '— Leo' },
  { from: 'Mia at Maple Café ☕', to: 'Mia', body: 'A customer told me about their dream job today and it got me thinking. What did you want to be when you were little? Has it changed?', sign: '— Mia x' },
  { from: 'Leo by Willow River 🎣', to: 'Leo', body: 'Rainy day by the river. Perfect for a movie. What’s a film or show you’d recommend to me, and what makes it special?', sign: '— Leo' },
  { from: 'Mia at Maple Café ☕', to: 'Mia', body: 'Tell me about your week! What was the best part, and was there anything that stressed you out?', sign: '— Mia x' },
];
function LetterSheet({ onClose, addCoins, toast }) {
  useAct('write');
  const st = useStore();
  const L = LETTERS[Math.floor(new Date(dayKey() + 'T00:00').getTime() / 864e5) % LETTERS.length];
  const sentToday = st.letters.sentDay === dayKey();
  const [txt, setTxt] = useState('');
  const [checked, setChecked] = useState(false);
  const [fb, setFb] = useState(null);
  const check = () => {
    const t = txt.trim();
    if (wc(t) < 5) { toast('Write at least one or two sentences first'); return; }
    setChecked(true);
    if (!aiOn()) { setFb({ offline: true, tip: quickTip(t) }); return; }
    setFb('loading');
    askAI('letter', { to: L.to }, [{ role: 'user', content: `Letter from ${L.to}: ${L.body}\n\nMy reply: ${t}` }])
      .then((o) => { const r = { corrected: clip(o.corrected, 1200), fixes: Array.isArray(o.fixes) ? o.fixes.slice(0, 5).map((f) => ({ b: clip(f.b, 80), a: clip(f.a, 100) })) : [], tip: clip(o.tip, 140), reply: clip(o.reply, 240) }; setFb(r); if (r.tip) addTip(r.tip, 'Letter'); })
      .catch(() => setFb({ offline: true, tip: quickTip(t) }));
  };
  const send = () => { addCoins(20); letterSent(); track('letter', { words: wc(txt) }); toast(`Letter sent to ${L.to}! +20 coins`); onClose(); };
  return (
    <Sheet open onClose={onClose} tall>
      <div className="px-5 pt-1 pb-8 overflow-y-auto flex-1">
        <h3 className="text-[18px] font-extrabold text-bark-700 flex items-center gap-2"><Mail size={18} className="text-clay" />Mailbox</h3>
        <p className="text-[12px] text-bark-400 font-bold">{sentToday ? 'You already replied today · a new letter arrives tomorrow' : 'Today’s letter · reply to get writing feedback'}</p>
        <div className="mt-4 rounded-[22px] p-5 border border-sand-200 rotate-[-0.6deg]" style={{ background: 'repeating-linear-gradient(180deg,#FFFDF8 0 27px,#F1E8D8 27px 28px)' }}>
          <div className="flex items-center"><div className="text-[12px] font-extrabold text-clay flex-1">From. {L.from}</div><SpeakBtn text={L.body} lang={L.to === 'Mia' ? 'en-GB' : 'en-US'} className="!w-7 !h-7" /></div>
          <p className="text-[13.5px] text-bark-700 leading-[28px] mt-1 font-semibold">Dear {USER.name},<br />{L.body}<br />{L.sign}</p>
        </div>
        <textarea value={txt} onChange={(e) => { setTxt(e.target.value); setChecked(false); }} placeholder={`Dear ${L.to}, ...`} rows={5}
          className="mt-4 w-full rounded-2xl bg-white p-4 text-[16px] text-bark-700 outline-none focus:ring-2 ring-sage-300 resize-none" />
        <div className="flex gap-2 mt-2">
          <button onClick={check} disabled={fb === 'loading'} className="flex-1 rounded-2xl bg-bark-700 text-cream font-extrabold py-3 flex items-center justify-center gap-1.5 btn3d disabled:opacity-60"><Sparkles size={15} />Check my writing</button>
        </div>
        {checked && fb && (
          <div className="mt-4 rounded-[22px] bg-white p-4 card3d fade-in">
            {fb === 'loading' ? <div className="flex items-center gap-2 text-[12.5px] font-bold text-bark-400"><Sparkles size={14} className="text-[#6B55A0] animate-pulse" />Reading your letter…</div> : fb.offline ? <>
              <div className="text-[12px] font-extrabold text-sage-600">Quick check</div>
              <p className="text-[12.5px] text-bark-500 mt-1 leading-snug">Detailed corrections need the AI connection (see README). {fb.tip ? '' : 'Nothing obvious to fix — nice work!'}</p>
              {fb.tip && <div className="mt-2 text-[11.5px] font-bold text-[#8A6A1E] bg-[#FBEFCF] rounded-xl px-3 py-2">{fb.tip}</div>}
            </> : <>
              <div className="text-[12px] font-extrabold text-sage-600">Feedback · {fb.fixes.length ? `${fb.fixes.length} fix${fb.fixes.length > 1 ? 'es' : ''}` : 'looks great'}</div>
              {fb.fixes.length > 0 && <div className="mt-2 space-y-1.5">{fb.fixes.map((f, i) => <div key={i} className="text-[12.5px] leading-snug"><s className="text-clay">{f.b}</s> → <b className="text-sage-700 bg-sage-100 rounded px-0.5">{f.a}</b></div>)}</div>}
              {fb.corrected && <p className="mt-3 text-[13px] leading-relaxed text-bark-700 rounded-xl bg-sand-50 p-3">{fb.corrected}</p>}
              {fb.tip && <div className="mt-3 text-[11.5px] font-bold text-[#8A6A1E] bg-[#FBEFCF] rounded-xl px-3 py-2">{fb.tip}</div>}
              {fb.reply && <div className="mt-3 text-[12.5px] italic text-bark-500 leading-snug">{L.to} will write back: “{fb.reply}”</div>}
            </>}
            {fb !== 'loading' && <button onClick={send} disabled={sentToday} className="mt-3 w-full rounded-2xl bg-sage-600 text-white font-extrabold py-3.5 btn3d disabled:opacity-60">{sentToday ? 'Already sent today' : 'Send my reply (+20 coins)'}</button>}
          </div>
        )}
      </div>
    </Sheet>
  );
}

const PLACE_INFO = {
  cafe: { t: 'Maple Café', i: '☕', d: 'Mia’s cozy café. Practice ordering, small talk and chatting about the weather.', scene: 'Today: order a drink that isn’t on the menu', ph: ["I'd like a…", 'Could I get…', 'to have in / to take away'], cta: 'Order from Mia', who: 'mia' },
  forest: { t: 'Whisper Woods', i: '🌲', d: 'A listening trail with birdsong and native podcasts. Sum up what you heard for Leo.', scene: 'Today’s episode: “Why we love autumn walks” (4 min)', ph: ['The speaker said…', 'In a nutshell,', 'What struck me was…'], cta: 'Walk and summarize with Leo', who: 'leo' },
  theater: { t: 'Plaza Theater', i: '🎭', d: 'A shadowing stage for famous movie lines. Perform with your neighbors at 8 PM.', scene: 'Tonight’s show: a rom-com café scene (2 min)', ph: ['Copy the intonation', 'Linking sounds', 'Add emotion'], cta: 'Book a shadowing show', who: null },
};

/* =========================================================
   3. DOWNTOWN
   ========================================================= */
const OPIC_Q = [
  { n: 7, combo: 2, topic: 'Travel', text: 'You indicated in the survey that you enjoy traveling. Tell me about a memorable trip you took recently. Where did you go and what made it special?' },
  { n: 8, combo: 3, topic: 'Travel', text: 'Describe a problem you experienced while traveling and how you dealt with it, in as much detail as possible.' },
  { n: 9, combo: 1, topic: 'Cafés', text: 'Tell me about a café you often visit. What does it look like, and what do you usually do there?' },
  { n: 10, combo: 2, topic: 'Cafés', text: 'How has the café culture in your country changed over the years?' },
];

function Opic() {
  const [qi, setQi] = useState(0);
  const [left, setLeft] = useState(40 * 60);
  const [listens, setListens] = useState(2);
  const [playing, setPlaying] = useState(false);
  const [rec, setRec] = useState('idle');
  const micIn = useMic();
  const [real, setReal] = useState(false);
  const [answerText, setAnswerText] = useState('');
  const [fb, setFb] = useState(null);
  const [rsec, setRsec] = useState(0);
  const [showText, setShowText] = useState(false);
  const q = OPIC_Q[qi];
  useEffect(() => { const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000); return () => clearInterval(t); }, []);
  useEffect(() => { if (rec !== 'rec') return; const t = setInterval(() => setRsec((s) => s + 1), 1000); return () => clearInterval(t); }, [rec]);
  const listen = () => { if (!listens || playing) return; setListens((l) => l - 1); setPlaying(true); speak(q.text, { lang: 'en-US', rate: 0.92, onend: () => setPlaying(false) }); };
  useEffect(() => () => hush(), []);
  const next = () => { setQi((i) => (i + 1) % OPIC_Q.length); setListens(2); setRec('idle'); setRsec(0); setShowText(false); setAnswerText(''); setFb(null); };
  const recPress = () => {
    if (rec === 'idle') { setReal(micIn.start('en-US')); setRec('rec'); return; }
    if (rec === 'rec') {
      setRec('done');
      if (real) micIn.stop().then((t) => {
        setAnswerText(t);
        if (t) track('opic', { words: wc(t) });
        if (t && aiOn()) { setFb('loading'); askAI('opic', { question: q.text }, [{ role: 'user', content: `Answer: ${t}` }]).then((o) => { setFb(o); if (o && o.fix) addTip(`💡 ${clip(o.fix, 110)}`, 'OPIc'); }).catch(() => setFb(null)); }
      });
    }
  };
  return (
    <div className="mt-4">
      <div className="rounded-[24px] bg-white p-4 card3d">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2"><span className="w-9 h-9 rounded-xl bg-[#FBEFCF] grid place-items-center"><GraduationCap size={18} className="text-[#A87A20]" /></span>
            <div><div className="text-[13.5px] font-extrabold text-bark-700">OPIc mock test</div><div className="text-[11px] font-bold text-bark-400">Target IH · level 5-5</div></div></div>
          <div className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[14px] font-extrabold tabular-nums ${left < 600 ? 'bg-[#FBE5DA] text-clay' : 'bg-bark-700 text-cream'}`}><Timer size={15} />{fmt(left)}</div>
        </div>
        <div className="mt-3 flex items-center gap-2 text-[11.5px] font-bold text-bark-400">
          <span>Q{q.n} / 15</span>
          <div className="flex-1 h-1.5 rounded-full bg-sand-100 overflow-hidden"><div className="h-full rounded-full bg-sage-500 transition-all" style={{ width: `${(q.n / 15) * 100}%` }} /></div>
          <span className="flex items-center gap-1 text-sage-700">Combo {q.combo}/3 <span className="flex gap-0.5">{[1, 2, 3].map((i) => <span key={i} className={`w-1.5 h-1.5 rounded-full ${i <= q.combo ? 'bg-sage-500' : 'bg-sand-200'}`} />)}</span></span>
        </div>
      </div>

      <div className="mt-3 rounded-[24px] bg-white p-4 card3d">
        <div className="flex items-center gap-3">
          <div className={`relative w-14 h-14 rounded-full grid place-items-center text-[30px] ${playing ? 'speak-ring-light' : ''}`} style={{ background: '#E9E2EF' }}><span className="absolute inset-0 rounded-full overflow-hidden"><Cat who="npc" view="face" size={56} /></span></div>
          <div className="flex-1">
            <div className="text-[13px] font-extrabold text-bark-700">Dr. Bristle · Examiner</div>
            <div className="text-[11.5px] font-bold text-bark-400">Topic: {q.topic}</div>
          </div>
          {playing && <Wave n={10} color="bg-sage-500" h="h-5" />}
        </div>
        <div className="mt-3 relative rounded-2xl bg-sand-50 p-3.5">
          <p className={`text-[13px] leading-relaxed text-bark-700 font-semibold transition ${showText ? '' : 'blur-[5px] select-none'}`}>{q.text}</p>
          {!showText && <button onClick={() => setShowText(true)} className="absolute inset-0 grid place-items-center"><span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11.5px] font-extrabold text-bark-500 card3d"><Eye size={13} />Practice mode: show the question</span></button>}
        </div>
        <button onClick={listen} disabled={!listens && !playing} className={`mt-3 w-full rounded-2xl py-3 font-extrabold text-[13.5px] flex items-center justify-center gap-2 ${listens || playing ? 'bg-sage-100 text-sage-700' : 'bg-sand-100 text-bark-400'} btn3d`}>
          {playing ? <><Volume2 size={16} className="animate-pulse" />Playing the question…</> : <><Play size={15} fill="currentColor" />Listen to the question ({listens}/2 left)</>}
        </button>
      </div>

      <div className="mt-5 flex flex-col items-center">
        <div className="text-[12px] font-bold text-bark-400 mb-3">{rec === 'idle' ? 'Tap to start recording · aim for 1–2 min' : rec === 'rec' ? 'Recording · tap again to submit' : 'Answer saved'}</div>
        <button onClick={recPress}
          className={`relative w-[132px] h-[132px] rounded-full grid place-items-center text-white transition ${rec === 'rec' ? 'bg-clay rec-ring' : rec === 'done' ? 'bg-sage-500' : 'bg-bark-700 shadow-[0_14px_30px_-10px_rgba(74,63,53,.6)]'}`}>
          {rec === 'rec' ? <div className="flex flex-col items-center"><Square size={30} fill="white" /><span className="mt-1.5 text-[15px] font-extrabold tabular-nums">{fmt(rsec)}</span></div>
            : rec === 'done' ? <div className="flex flex-col items-center"><Check size={40} /><span className="text-[12px] font-extrabold mt-1">{fmt(rsec)} Answers</span></div>
              : <div className="flex flex-col items-center"><Mic size={42} /><span className="text-[12.5px] font-extrabold mt-1">Record</span></div>}
        </button>
        {rec === 'rec' && <div className="mt-4"><Wave n={28} color="bg-clay" h="h-7" /></div>}
        {rec === 'rec' && <div className="mt-2"><MicNote real={real} blocked={micIn.blocked} /></div>}
        {real && (rec === 'rec' ? micIn.text : answerText) && <div className="mt-3 w-full rounded-2xl bg-white p-3.5 card3d text-left">
          <div className="text-[11px] font-extrabold text-sage-600">{rec === 'rec' ? 'Live transcript' : `My answer · ${answerText.split(/\s+/).length} words`}</div>
          <div className="text-[13px] font-semibold text-bark-700 mt-1 leading-snug max-h-[120px] overflow-y-auto">{rec === 'rec' ? micIn.text : answerText}</div>
        </div>}
        {rec === 'done' && fb && <div className="mt-3 w-full rounded-2xl bg-white p-3.5 card3d text-left fade-in">
          {fb === 'loading' ? <div className="flex items-center gap-2 text-[12.5px] font-bold text-bark-400"><Sparkles size={14} className="text-[#6B55A0] animate-pulse" />The AI coach is listening to your answer…</div> : <>
            <div className="flex items-center justify-between"><span className="text-[11px] font-extrabold text-[#6B55A0] flex items-center gap-1"><Sparkles size={12} />AI coach feedback</span><span className="rounded-lg bg-bark-700 text-cream text-[12px] font-black px-2 py-0.5">Est. {clip(fb.level, 4)}</span></div>
            <div className="mt-2 text-[12.5px] text-bark-700 leading-snug"><b className="text-sage-700">Good</b> · {clip(fb.good, 90)}</div>
            <div className="mt-1 text-[12.5px] text-bark-700 leading-snug"><b className="text-clay">Improve</b> · {clip(fb.fix, 110)}</div>
            {fb.better && <div className="mt-2 flex items-start gap-2 rounded-xl bg-sand-50 p-2.5"><SpeakBtn text={clip(fb.better, 300)} className="!w-7 !h-7" /><span className="text-[12.5px] italic text-bark-500 leading-snug">“{clip(fb.better, 300)}”</span></div>}
          </>}
        </div>}
        {rec === 'rec' && <div className="mt-3 w-full h-1.5 rounded-full bg-sand-100 overflow-hidden"><div className="h-full bg-clay transition-all" style={{ width: `${Math.min(100, (rsec / 120) * 100)}%` }} /></div>}
        <button onClick={next} disabled={rec !== 'done'} className={`mt-5 w-full rounded-2xl py-4 font-extrabold flex items-center justify-center gap-1.5 ${rec === 'done' ? 'bg-sage-600 text-white' : 'bg-sand-100 text-bark-400'} btn3d`}>Next question <ChevronRight size={18} /></button>
      </div>
    </div>
  );
}

const EMB = {
  kind: ["Good morning! What brings you to the United States?", "Lovely. Which school will you be attending?", "And how will you be funding your studies?", "Great. What are your plans after you graduate?"],
  press: ["Purpose of your trip. Keep it brief.", "Why this school? There are plenty of programs in Korea.", "Prove you can actually afford this.", "What guarantees you'll return home?"],
};
const DOCS = [
  { id: 'inv', t: 'Invitation', en: 'Invitation Letter', i: <Mail size={18} />, c: '#F7E3D5', kind: 'Thank you. The host institution looks legitimate.', press: 'Hm. Anyone can get a letter. Moving on.' },
  { id: 'bank', t: 'Bank statement', en: 'Bank Statement', i: <Landmark size={18} />, c: '#EDF3EA', kind: 'I see—your funds look sufficient for the program.', press: 'Where did this large deposit come from last month?' },
  { id: 'adm', t: 'Admission', en: 'I-20 / Admission', i: <GraduationCap size={18} />, c: '#FBEFCF', kind: 'Perfect, your I-20 is all in order.', press: 'Fine. Your SEVIS fee is paid, I assume.' },
];

function Embassy({ onApprove, toast }) {
  const [mode, setMode] = useState('kind');
  const [qi, setQi] = useState(0);
  const [sub, setSub] = useState([]);
  const [line, setLine] = useState(null);
  const [rec, setRec] = useState(false);
  const [approved, setApproved] = useState(false);
  const answeredAll = qi >= EMB.kind.length;
  const press = mode === 'press';
  useEffect(() => {
    if (!approved && answeredAll && sub.length === 3) {
      const t = setTimeout(() => { setApproved(true); onApprove(press); }, 700); return () => clearTimeout(t);
    }
  }, [qi, sub, approved]);
  const micIn = useMic();
  const [real, setReal] = useState(false);
  const [mine, setMine] = useState('');
  const [wait, setWait] = useState(false);
  const [react, setReact] = useState('');
  const [qOver, setQOver] = useState({});
  useEffect(() => { setQOver({}); setReact(''); }, [mode]);
  const question = qOver[qi] || EMB[mode][Math.min(qi, EMB[mode].length - 1)];
  const answer = () => {
    if (answeredAll || wait) return;
    if (rec && real) {
      setWait(true);
      const asked = question, idx = qi;
      micIn.stop().then((t) => {
        setMine(t);
        if (t) track('embassy', { words: wc(t) });
        const advance = (reaction, next) => { setReact(clip(reaction, 200)); if (next) setQOver((m) => ({ ...m, [idx + 1]: clip(next, 300) })); setWait(false); setRec(false); setReal(false); setLine(null); setQi((q) => q + 1); };
        if (!t || !aiOn()) { advance('', null); return; }
        askAI('embassy', { tone: mode, idx }, [{ role: 'user', content: `Officer asked: ${asked}\nApplicant answered: ${t}` }])
          .then((o) => advance(o.reaction, idx < EMB.kind.length - 1 ? o.next : null)).catch(() => advance('', null));
      });
      return;
    }
    if (rec) return;
    setMine(''); setRec(true);
    if (micIn.start('en-US')) { setReal(true); return; }
    setTimeout(() => { setRec(false); setLine(null); setQi((q) => q + 1); }, 1800);
  };
  const submit = (d) => { if (sub.includes(d.id)) return; setSub((s) => [...s, d.id]); setLine(d[mode]); };
  const reset = () => { setQi(0); setSub([]); setLine(null); setApproved(false); setReact(''); setQOver({}); setMine(''); };
  const say = line || `${react ? react + ' ' : ''}${answeredAll ? (sub.length < 3 ? 'Please slide the remaining documents under the window.' : 'Alright, give me one moment…') : question}`;
  const spoke = useRef(false);
  useEffect(() => { if (!spoke.current) { spoke.current = true; return; } speak(say, { lang: 'en-US', rate: press ? 1.02 : 0.95, pitch: press ? 0.8 : 1.05 }); }, [say]);
  useEffect(() => { if (approved) sfx('win'); }, [approved]);
  useEffect(() => () => hush(), []);
  return (
    <div className="mt-4">
      <div className="flex items-center justify-between">
        <div className="flex rounded-full bg-white p-1 card3d text-[12.5px] font-extrabold">
          <button onClick={() => setMode('kind')} className={`flex items-center gap-1 rounded-full px-3.5 py-2 ${!press ? 'bg-sage-500 text-white' : 'text-bark-400'}`}><Heart size={13} />Friendly</button>
          <button onClick={() => setMode('press')} className={`flex items-center gap-1 rounded-full px-3.5 py-2 ${press ? 'bg-clay text-white' : 'text-bark-400'}`}><Zap size={13} />Tough</button>
        </div>
        <span className="text-[11.5px] font-bold text-bark-400">F-1 student visa · Q{Math.min(qi + 1, 4)}/4</span>
      </div>

      {/* booth */}
      <div className="relative mt-3 h-[336px] rounded-[26px] overflow-hidden" style={{ background: press ? 'linear-gradient(180deg,#E9D6CC,#D7BFB2)' : 'linear-gradient(180deg,#EDF3EA,#D7E6DA)' }}>
        <div className="absolute inset-x-0 top-0 h-9 bg-[#55705E] flex items-center justify-center gap-2 text-[11px] font-extrabold text-white/90 tracking-wide"><Landmark size={13} />CONSULAR SECTION · WINDOW 4</div>
        {/* consul behind glass */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[42px] flex flex-col items-center">
          <Cat who="npc" view="bust" size={132} mood={press ? 'stern' : undefined} />
        </div>
        {/* glass */}
        <div className="absolute left-4 right-4 top-[48px] bottom-[64px] rounded-t-[22px] border-[6px] border-[#B8A790] bg-white/15 backdrop-blur-[1.5px] overflow-hidden">
          <div className="absolute -left-10 top-0 w-24 h-[160%] bg-white/30 rotate-[24deg]" />
          <div className="absolute left-20 top-0 w-6 h-[160%] bg-white/25 rotate-[24deg]" />
          <div className="absolute right-3 top-3 rounded-lg bg-white/80 px-2 py-1 text-[9.5px] font-extrabold text-bark-700">Consul Bristle</div>
        </div>
        {/* bubble */}
        <div className="absolute left-6 right-6 top-[194px] rounded-2xl bg-white px-3.5 py-2.5 shadow-md fade-in" key={say}>
          <div className={`text-[10px] font-extrabold ${press ? 'text-clay' : 'text-sage-600'}`}>{press ? 'Officer · firm' : 'Officer · warm'} <AiBadge /></div>
          <div className="text-[13px] font-bold text-bark-700 leading-snug">{say}</div>
        </div>
        {/* counter */}
        <div className="absolute inset-x-0 bottom-0 h-[64px] bg-[#A88A68] flex items-center px-4 gap-2">
          <div className="h-3 w-24 rounded-full bg-[#7C6146] mx-auto absolute left-1/2 -translate-x-1/2 top-2" />
          <div className="flex -space-x-5 mt-2">
            {sub.map((id, i) => { const d = DOCS.find((x) => x.id === id); return <div key={id} className="w-12 h-9 rounded-md shadow border border-white/60 slide-in grid place-items-center text-bark-700" style={{ background: d.c, transform: `rotate(${(i - 1) * 7}deg)` }}>{d.i}</div>; })}
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="text-[10.5px] font-extrabold text-white/80">Tension</span>
            <div className="w-16 h-2 rounded-full bg-black/20 overflow-hidden"><div className={`h-full rounded-full ${press ? 'bg-[#FF8A6A] w-[78%]' : 'bg-[#B9D3C2] w-[28%]'}`} /></div>
          </div>
        </div>
        {approved && (
          <div className="absolute inset-0 bg-bark-900/35 grid place-items-center fade-in">
            <div className="stamp rounded-[50%] border-[5px] border-[#2F7D4F] text-[#2F7D4F] bg-white/90 w-[180px] h-[120px] flex flex-col items-center justify-center rotate-[-12deg]">
              <div className="text-[26px] font-black tracking-wider">APPROVED</div>
              <div className="text-[11px] font-extrabold">F-1 STUDENT · {press ? 'passed the tough one' : '2026.12.13'}</div>
            </div>
          </div>
        )}
      </div>

      {(rec || mine) && !approved && <div className="mt-3 rounded-2xl bg-white px-3.5 py-2.5 card3d">
        <div className="flex items-center justify-between"><span className="text-[10.5px] font-extrabold text-sage-600">Your answer</span>{rec && <MicNote real={real} blocked={micIn.blocked} />}</div>
        <div className="text-[13px] font-semibold text-bark-700 mt-0.5 leading-snug">{rec ? (real ? (micIn.text || 'Listening…') : '…') : `“${mine}”`}</div>
      </div>}
      <button onClick={approved ? reset : answer} disabled={!approved && answeredAll}
        className={`mt-3 w-full rounded-2xl py-3.5 font-extrabold flex items-center justify-center gap-2 ${approved ? 'bg-bark-700 text-cream' : answeredAll ? 'bg-sand-100 text-bark-400' : rec ? 'bg-clay text-white' : 'bg-sage-600 text-white'} btn3d`}>
        {approved ? <><RotateCcw size={16} />Practice with another officer</> : wait ? <><Sparkles size={16} className="animate-pulse" />The officer is considering your answer…</> : rec ? <><Wave n={12} color="bg-white" h="h-4" />{real ? 'Tap when you’re done' : 'Answering…'}</> : answeredAll ? 'All questions answered' : <><Mic size={17} />Answer in English</>}
      </button>

      <div className="mt-4 rounded-[24px] bg-white p-4 card3d">
        <div className="flex items-center justify-between"><span className="text-[14px] font-extrabold text-bark-700">Document tray</span><span className="text-[11.5px] font-bold text-bark-400">Tap to hand in · {sub.length}/3</span></div>
        <div className="grid grid-cols-3 gap-2 mt-3">
          {DOCS.map((d) => {
            const done = sub.includes(d.id);
            return (
              <button key={d.id} onClick={() => submit(d)} disabled={done} className={`relative rounded-2xl p-2.5 text-left transition ${done ? 'opacity-45' : 'hover:-translate-y-0.5 active:scale-95'}`} style={{ background: d.c }}>
                <div className="absolute right-2 top-2 w-5 h-5 rounded-full bg-white/70 grid place-items-center">{done ? <Check size={12} className="text-sage-600" /> : <Plus size={12} className="text-bark-500" />}</div>
                <div className="w-8 h-8 rounded-xl bg-white/70 grid place-items-center text-bark-700">{d.i}</div>
                <div className="text-[12.5px] font-extrabold text-bark-700 mt-2">{d.t}</div>
                <div className="text-[10px] font-bold text-bark-500 leading-tight">{done ? 'Handed in' : d.en}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Downtown({ onApprove, toast }) {
  const [seg, setSeg] = useState('opic');
  return (
    <div className="px-5 pt-2 pb-6">
      <p className="text-[12px] text-bark-400 font-bold">Downtown · real-life practice</p>
      <h1 className="text-[22px] font-extrabold text-bark-700 leading-tight mt-0.5">Calm and ready, like the real thing</h1>
      <div className="mt-4 grid grid-cols-2 rounded-2xl bg-sand-100 p-1">
        {[['opic', 'OPIc test', <GraduationCap size={15} />], ['emb', 'Visa interview', <Landmark size={15} />]].map(([k, l, i]) => (
          <button key={k} onClick={() => setSeg(k)} className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-[13px] font-extrabold transition ${seg === k ? 'bg-white text-bark-700 card3d' : 'text-bark-400'}`}>{i}{l}</button>
        ))}
      </div>
      {seg === 'opic' ? <Opic /> : <Embassy onApprove={onApprove} toast={toast} />}
    </div>
  );
}

/* =========================================================
   4. VOCAB MUSEUM
   ========================================================= */
const OCR_WORDS = [
  { word: 'resilient', pos: 'adj.', mean: 'able to recover quickly', ex: 'Small businesses proved remarkably resilient this year.' },
  { word: 'leverage', pos: 'v.', mean: 'to make good use of', ex: 'We can leverage AI to personalize lessons.' },
  { word: 'stakeholder', pos: 'n.', mean: 'a person with an interest in a project', ex: 'All stakeholders signed off on the new plan.' },
  { word: 'streamline', pos: 'v.', mean: 'to make simpler and faster', ex: 'The update streamlines the checkout process.' },
  { word: 'unprecedented', pos: 'adj.', mean: 'never seen before', ex: 'Demand reached unprecedented levels in Q3.' },
];
const POS_COLOR = { 'n.': '#D7E6DA', 'v.': '#F3D9C4', 'adj.': '#FBEFCF', 'adv.': '#DDF3F1', idiom: '#E6DDF0', slang: '#E6DDF0', 'phr.': '#F1E8D8' };

function OcrModal({ onClose, addMany, existing = [] }) {
  const [phase, setPhase] = useState('pick'); // pick · scan · result · error
  const [img, setImg] = useState(null);
  const [prog, setProg] = useState(0);
  const [words, setWords] = useState([]);
  const [sel, setSel] = useState([]);
  const [source, setSource] = useState('');
  const [demo, setDemo] = useState(false);
  const [errMsg, setErrMsg] = useState('');
  const timer = useRef(null);
  useEffect(() => () => clearInterval(timer.current), []);
  const have = new Set(existing.map((w) => String(w).toLowerCase()));
  const tick = (cap) => { clearInterval(timer.current); let p = 0; timer.current = setInterval(() => { p = Math.min(cap, p + (cap - p) * 0.07 + 0.5); setProg(Math.round(p)); }, 120); };
  const show = (ws, src) => { clearInterval(timer.current); setWords(ws); setSel(ws.map((w) => !have.has(w.word.toLowerCase()))); setSource(src || ''); setProg(100); setTimeout(() => setPhase('result'), 250); };
  const fail = (m) => { clearInterval(timer.current); setErrMsg(m); setPhase('error'); };
  const start = (file) => {
    if (!file) { setDemo(true); setImg(null); setPhase('scan'); setProg(0); tick(100); setTimeout(() => show(OCR_WORDS, 'Sample article'), 2300); return; }
    if (file.type && !/^image\//.test(file.type)) { fail('That file isn’t a photo. Pick a JPG, PNG or screenshot.'); return; }
    setDemo(false); setImg(URL.createObjectURL(file)); setPhase('scan'); setProg(0); tick(92);
    shrinkImage(file).then(({ blob, b64 }) => askVision(blob, b64)).then((o) => {
      const ws = cleanWords(o && o.words);
      if (!ws.length) fail((o && o.note && clip(o.note, 160)) || 'No English words could be read. Try a sharper, brighter photo taken straight on.');
      else show(ws, clip(o.source, 60));
    }).catch((e) => {
      const m = e && e.message;
      fail(m === 'no-ai' ? 'Reading photos needs the AI connection. In the Claude preview, allow it when asked. On your own site, add ANTHROPIC_API_KEY in Vercel.'
        : m === 'decode' ? 'This photo format couldn’t be opened. Try a JPG or PNG, or take a screenshot of it.'
          : m === 'timeout' ? 'That took too long. Check your connection and try again.' : 'Reading the photo failed. Please try again.');
    });
  };
  const again = () => { setPhase('pick'); setImg(null); setWords([]); setErrMsg(''); setProg(0); };
  const step = prog < 40 ? 'Finding the text…' : prog < 75 ? 'Picking out key words…' : 'Adding meanings and examples…';
  const n = sel.filter(Boolean).length;
  return (<P>
    <div className="absolute inset-0 z-50 pointer-events-auto bg-cream flex flex-col fade-in">
      <div className="pt-[calc(var(--top)+2px)] px-5 pb-3 flex items-center justify-between">
        <button onClick={onClose} className="w-10 h-10 rounded-full bg-white grid place-items-center card3d"><X size={18} className="text-bark-700" /></button>
        <span className="text-[15px] font-extrabold text-bark-700">Add words from a photo</span><span className="w-10" />
      </div>
      <div className="flex-1 overflow-y-auto px-5 pb-8">
        {phase === 'pick' && (
          <>
            <label onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files && e.dataTransfer.files[0]; if (f) start(f); }} className="mt-2 flex flex-col items-center justify-center h-[260px] rounded-[26px] border-2 border-dashed border-sage-300 bg-sage-100/60 cursor-pointer">
              <span className="w-16 h-16 rounded-2xl bg-white grid place-items-center card3d"><ImagePlus size={28} className="text-sage-600" /></span>
              <span className="mt-3 text-[15px] font-extrabold text-bark-700">Choose or drop a photo</span>
              <span className="mt-1 text-[12px] font-bold text-bark-400">Books, news, menus and signs all work</span>
              <input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) start(f); }} />
            </label>
            <button onClick={() => start(null)} className="mt-3 w-full rounded-2xl bg-white text-bark-700 font-extrabold py-4 card3d flex items-center justify-center gap-2 btn3d"><Camera size={17} />Try a sample photo</button>
            <div className="mt-5 rounded-2xl bg-white p-4 card3d">
              <div className="text-[13px] font-extrabold text-bark-700">Tips for better results</div>
              <ul className="mt-2 space-y-1.5 text-[12.5px] text-bark-500 font-semibold">
                <li className="flex gap-2"><Check size={15} className="text-sage-500 shrink-0" />Fill at least 70% of the frame with text</li>
                <li className="flex gap-2"><Check size={15} className="text-sage-500 shrink-0" />Use bright light without shadows</li>
                <li className="flex gap-2"><Check size={15} className="text-sage-500 shrink-0" />Highlighted words are picked first</li>
              </ul>
            </div>
          </>
        )}
        {phase !== 'pick' && (
          <div className="relative mt-2 h-[230px] rounded-[24px] overflow-hidden bg-white card3d">
            {img ? <img src={img} alt="Your photo" className="w-full h-full object-contain bg-sand-50" /> : (
              <div className="p-5 rotate-[-1.5deg]">
                <div className="text-[10px] font-extrabold text-bark-400">THE BUSINESS WEEKLY · DEC 2026</div>
                <div className="text-[17px] font-extrabold text-bark-700 leading-tight mt-1">Local cafés stay <mark className="bg-[#FBEFCF]">resilient</mark> amid <mark className="bg-[#FBEFCF]">unprecedented</mark> costs</div>
                <p className="text-[11.5px] text-bark-500 leading-relaxed mt-2">Owners <mark className="bg-[#FBEFCF]">leverage</mark> loyalty apps to <mark className="bg-[#FBEFCF]">streamline</mark> orders, while key <mark className="bg-[#FBEFCF]">stakeholders</mark> push for fair rent reforms across the district…</p>
              </div>
            )}
            {phase === 'scan' && <><div className="absolute inset-0 bg-sage-600/10" /><div className="absolute inset-x-0 h-14 scan" style={{ background: 'linear-gradient(180deg,transparent,rgba(111,140,106,.45),transparent)' }} /><div className="absolute inset-3 border-2 border-white/90 rounded-2xl" /></>}
          </div>
        )}
        {phase === 'scan' && (
          <div className="mt-5">
            <div className="flex items-center justify-between text-[13px] font-extrabold text-bark-700"><span className="flex items-center gap-1.5"><ScanLine size={16} className="text-sage-600" />{step}</span><span className="tabular-nums">{prog}%</span></div>
            <div className="mt-2 h-2 rounded-full bg-sand-100 overflow-hidden"><div className="h-full bg-sage-500 transition-all" style={{ width: `${prog}%` }} /></div>
          </div>
        )}
        {phase === 'error' && (
          <div className="mt-4 rounded-2xl bg-white p-4 card3d fade-in">
            <div className="flex items-center gap-2 text-[14px] font-extrabold text-clay"><AlertTriangle size={16} />Couldn’t read this photo</div>
            <p className="text-[12.5px] font-semibold text-bark-500 mt-1.5 leading-snug">{errMsg}</p>
            <div className="flex gap-2 mt-3">
              <button onClick={again} className="flex-1 rounded-2xl bg-sage-600 text-white font-extrabold py-3.5 btn3d">Try another photo</button>
              <button onClick={() => start(null)} className="flex-1 rounded-2xl bg-white text-bark-700 font-extrabold py-3.5 card3d btn3d">Use the sample</button>
            </div>
          </div>
        )}
        {phase === 'result' && (
          <>
            <div className="mt-4 flex items-center justify-between"><span className="text-[15px] font-extrabold text-bark-700">{words.length} words found</span><Pill className="bg-sage-100 text-sage-700"><Sparkles size={11} />{demo ? 'Sample' : 'AI read your photo'}</Pill></div>
            {source && <div className="text-[11.5px] font-bold text-bark-400 mt-0.5">{source}</div>}
            <div className="mt-2 space-y-2">
              {words.map((w, i) => (
                <button key={w.word} onClick={() => setSel((s) => s.map((v, j) => (j === i ? !v : v)))} className={`w-full text-left rounded-2xl bg-white p-3.5 card3d border-2 fade-in ${sel[i] ? 'border-sage-400' : 'border-transparent opacity-60'}`} style={{ animationDelay: `${i * 80}ms` }}>
                  <div className="flex items-center gap-2">
                    <span className={`w-5 h-5 rounded-md grid place-items-center ${sel[i] ? 'bg-sage-500 text-white' : 'bg-sand-100'}`}>{sel[i] && <Check size={13} />}</span>
                    <span className="text-[15.5px] font-extrabold text-bark-700">{w.word}</span>{have.has(w.word.toLowerCase()) && <span className="text-[9.5px] font-extrabold text-bark-400 bg-sand-100 rounded px-1">in museum</span>}
                    <span className="text-[10.5px] font-extrabold rounded-md px-1.5 py-0.5 text-bark-500" style={{ background: POS_COLOR[w.pos] }}>{w.pos}</span>
                    <span className="ml-auto text-[12px] font-bold text-sage-700 text-right max-w-[52%] leading-tight">{w.mean}</span>
                  </div>
                  <div className="text-[12px] italic text-bark-400 mt-1.5 pl-7">“{w.ex}”</div>
                </button>
              ))}
            </div>
            <button disabled={!n} onClick={() => { addMany(words.filter((_, i) => sel[i])); onClose(); }} className="mt-4 w-full rounded-2xl bg-sage-600 text-white font-extrabold py-4 disabled:opacity-50 btn3d">Add {n} selected to the museum</button>
            <button onClick={again} className="mt-2.5 w-full rounded-2xl bg-white text-bark-700 font-extrabold py-3.5 card3d btn3d">Try another photo</button>
          </>
        )}
      </div>
    </div>
  </P>);
}

function FlashModal({ deck, onClose, mark }) {
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const [known, setKnown] = useState(0);
  const done = i >= deck.length;
  useEffect(() => { setShow(false); if (done) { hush(); return; } speak(deck[i].word, { rate: 0.9 }); const t = setTimeout(() => setShow(true), 1500); return () => clearTimeout(t); }, [i]);
  useEffect(() => () => hush(), []);
  useAct('vocab');
  const go = (k) => { mark(deck[i].id, k ? 'done' : 'review'); track('review'); if (k) setKnown((n) => n + 1); setI((x) => x + 1); };
  const w = deck[i];
  return (<P>
    <div className="absolute inset-0 z-50 pointer-events-auto flex flex-col fade-in" style={{ background: 'linear-gradient(180deg,#55705E,#435A4B)' }}>
      <div className="pt-[calc(var(--top)+2px)] px-5 flex items-center justify-between text-white">
        <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/10 grid place-items-center"><X size={18} /></button>
        <span className="text-[14px] font-extrabold flex items-center gap-1.5"><Zap size={15} className="text-honey" />Flash review</span>
        <span className="text-[13px] font-extrabold tabular-nums w-10 text-right">{Math.min(i + 1, deck.length)}/{deck.length}</span>
      </div>
      <div className="mx-5 mt-4 h-1.5 rounded-full bg-white/15 overflow-hidden"><div className="h-full bg-honey transition-all" style={{ width: `${(i / deck.length) * 100}%` }} /></div>
      {!done ? (
        <div className="flex-1 flex flex-col px-5 pb-8">
          <div className="flex-1 grid place-items-center">
            <div key={i} className="w-full rounded-[30px] bg-cream p-7 text-center shadow-2xl pop">
              <div className="text-[11px] font-extrabold text-bark-400">No.{String(w.id).padStart(3, '0')} · {w.src}</div>
              <div className="flex items-center justify-center gap-2 mt-3"><div className="text-[34px] font-extrabold text-bark-700 leading-tight">{w.word}</div><SpeakBtn text={w.word} /></div>
              <div className="text-[12px] font-extrabold text-bark-400 mt-1">{w.pos}</div>
              <div className="h-[92px] mt-4">
                {show ? <div className="blink-in"><div className="text-[18px] font-extrabold text-sage-700">{w.mean}</div><div className="text-[12.5px] italic text-bark-500 mt-2 leading-snug">“{w.ex}”</div></div>
                  : <div className="flex items-center justify-center gap-1.5 text-[12.5px] font-bold text-bark-400 h-full"><Clock size={14} />Try to recall it… the meaning flashes soon</div>}
              </div>
            </div>
          </div>
          <div className="flex gap-2.5">
            <button onClick={() => go(false)} className="flex-1 rounded-2xl bg-white/10 text-white font-extrabold py-4 btn3d">Not sure</button>
            <button onClick={() => go(true)} className="flex-1 rounded-2xl bg-honey text-bark-900 font-extrabold py-4 btn3d">I know it!</button>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center text-white">
          <div className="text-[60px]">🌿</div>
          <div className="text-[22px] font-extrabold mt-2">You remembered {known} of {deck.length}!</div>
          <p className="text-[13px] text-white/70 mt-1">Words you weren’t sure about will flash again tomorrow morning.</p>
          <button onClick={onClose} className="mt-6 w-full rounded-2xl bg-honey text-bark-900 font-extrabold py-4 btn3d">Back to the museum</button>
        </div>
      )}
    </div>
  </P>);
}

function AddWordSheet({ onClose, toast }) {
  const [w, setW] = useState({ word: '', mean: '', ex: '', pos: 'n.' });
  const ok = w.word.trim() && w.mean.trim();
  const save = (e) => {
    e.preventDefault(); if (!ok) return;
    const n = addWords([{ word: w.word.trim().slice(0, 40), mean: w.mean.trim().slice(0, 80), ex: w.ex.trim().slice(0, 160) || '—', pos: w.pos, src: 'Typed', status: 'review', stars: 1 }]);
    toast(n ? `“${w.word.trim()}” is on display in the museum` : 'That word is already in your museum'); if (n) onClose();
  };
  const inp = 'w-full rounded-2xl bg-white px-4 py-3 text-[16px] text-bark-700 outline-none focus:ring-2 ring-sage-300 card3d';
  return (
    <Sheet open onClose={onClose}>
      <form onSubmit={save} className="px-5 pt-1 pb-8 space-y-2.5">
        <h3 className="text-[18px] font-extrabold text-bark-700">Add a word</h3>
        <input autoFocus value={w.word} onChange={(e) => setW({ ...w, word: e.target.value })} placeholder="Word or phrase" className={inp} aria-label="Word" />
        <div className="flex gap-1.5 flex-wrap">{['n.', 'v.', 'adj.', 'adv.', 'phr.', 'idiom'].map((p) => <button type="button" key={p} onClick={() => setW({ ...w, pos: p })} className={`rounded-full px-3 py-1.5 text-[12px] font-extrabold ${w.pos === p ? 'bg-bark-700 text-cream' : 'bg-white text-bark-500 card3d'}`}>{p}</button>)}</div>
        <input value={w.mean} onChange={(e) => setW({ ...w, mean: e.target.value })} placeholder="Meaning (English or Korean)" className={inp} aria-label="Meaning" />
        <input value={w.ex} onChange={(e) => setW({ ...w, ex: e.target.value })} placeholder="Example sentence (optional)" className={inp} aria-label="Example" />
        <button disabled={!ok} className="w-full rounded-2xl bg-sage-600 text-white font-extrabold py-4 btn3d disabled:opacity-50">Add to the museum</button>
      </form>
    </Sheet>
  );
}

function Vocab({ vocab, toast }) {
  const [f, setF] = useState('all');
  const [adding, setAdding] = useState(false);
  const [ocr, setOcr] = useState(false);
  const [flash, setFlash] = useState(null);
  const [detail, setDetail] = useState(null);
  const tabs = [['all', 'All'], ['review', 'Review'], ['done', 'Learned'], ['bottle', 'Bottles']];
  const list = vocab.filter((v) => f === 'all' || v.status === f);
  const mark = setWordStatus;
  const today = dayKey();
  const addMany = (ws) => {
    const n = addWords(ws.map((w) => ({ ...w, status: 'review', src: 'Photo', stars: 1 })));
    toast(n ? `${n} new word${n > 1 ? 's are' : ' is'} on display in the museum` : 'Those words are already in your museum'); setF('all');
  };
  const startFlash = () => {
    if (!vocab.length) { toast('Add a few words first'); return; }
    const r = vocab.filter((v) => v.status === 'review').sort(() => Math.random() - 0.5);
    const rest = vocab.filter((v) => v.status !== 'review').sort(() => Math.random() - 0.5);
    setFlash([...r, ...rest].slice(0, 10));
  };
  const cnt = (k) => (k === 'all' ? vocab.length : vocab.filter((v) => v.status === k).length);
  return (
    <div className="px-5 pt-2 pb-5">
      <div className="flex items-end justify-between">
        <div><p className="text-[12px] text-bark-400 font-bold">Your word collection</p><h1 className="text-[22px] font-extrabold text-bark-700 leading-tight mt-0.5">Word Museum</h1></div>
        <div className="text-right"><div className="text-[18px] font-extrabold text-bark-700 tabular-nums">{vocab.length}<span className="text-[12px] text-bark-400"> / {Math.max(50, Math.ceil((vocab.length + 1) / 50) * 50)}</span></div><div className="text-[11px] font-bold text-bark-400">words collected</div></div>
      </div>
      <button onClick={() => setOcr(true)} className="relative mt-4 w-full overflow-hidden rounded-[26px] p-5 text-left text-white shadow-[0_14px_30px_-14px_rgba(63,84,58,.7)]" style={{ background: 'linear-gradient(135deg,#7FA48E,#55705E)' }}>
        <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full bg-white/10" /><div className="absolute right-10 -bottom-10 w-24 h-24 rounded-full bg-white/10" />
        <div className="relative flex items-center gap-4">
          <span className="w-14 h-14 rounded-2xl bg-white/20 grid place-items-center"><Camera size={26} /></span>
          <div className="flex-1"><div className="text-[16px] font-extrabold">Add words from a photo</div><div className="text-[12px] font-bold text-white/75 mt-0.5">Snap a page to get meanings and examples</div></div>
          <ChevronRight size={20} className="text-white/70" />
        </div>
      </button>
      <button onClick={() => setAdding(true)} className="mt-2.5 w-full rounded-2xl bg-white py-3 text-[13px] font-extrabold text-bark-700 flex items-center justify-center gap-1.5 card3d"><Plus size={16} className="text-sage-600" />Type a word yourself</button>
      <div className="mt-4 -mx-5 px-5 flex gap-1.5 overflow-x-auto no-bar">
        {tabs.map(([k, l]) => (
          <button key={k} onClick={() => setF(k)} className={`shrink-0 rounded-full px-3.5 py-2 text-[12.5px] font-extrabold transition ${f === k ? 'bg-bark-700 text-cream' : 'bg-white text-bark-500 card3d'}`}>{l} <span className="opacity-60">{cnt(k)}</span></button>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        {list.map((v) => {
          const bottle = v.status === 'bottle';
          return (
            <button key={v.id} onClick={() => setDetail(v)} className={`relative rounded-[22px] p-3.5 text-left card3d overflow-hidden fade-in ${bottle ? '' : 'bg-white'}`} style={bottle ? { background: 'linear-gradient(160deg,#EAF3F6,#D2E6EE)' } : null}>
              <div className="absolute inset-x-0 top-0 h-1.5" style={{ background: POS_COLOR[v.pos] || '#F1E8D8' }} />
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold text-bark-400">No.{String(v.id).padStart(3, '0')}</span>
                {bottle ? <span className="-my-3 -mr-2 scale-[.6] origin-right"><BottleArt /></span> : v.added === today ? <Pill className="!px-1.5 !py-0.5 bg-honey text-bark-900 !text-[9.5px]">NEW</Pill> : <span className={`w-2 h-2 rounded-full ${v.status === 'done' ? 'bg-sage-500' : 'bg-clay'}`} />}
              </div>
              <div className="text-[16px] font-extrabold text-bark-700 mt-2 leading-tight break-words">{v.word}</div>
              <div className="text-[10.5px] font-extrabold text-bark-400 mt-0.5">{v.pos}</div>
              <div className="text-[12.5px] font-bold text-bark-500 mt-1.5 leading-snug line-clamp-2">{v.mean}</div>
              <div className="mt-2 flex items-center justify-between">
                <span className="flex gap-0.5">{[1, 2, 3].map((s) => <Star key={s} size={11} className={s <= v.stars ? 'text-honey' : 'text-sand-200'} fill="currentColor" />)}</span>
                <span className="text-[10px] font-bold text-bark-400">{v.src}</span>
              </div>
            </button>
          );
        })}
      </div>
      {!list.length && <div className="mt-8 text-center text-[13px] font-bold text-bark-400 leading-relaxed">No words on display yet.<br />Fish for bottles, forage in the woods, or add words from a photo.</div>}

      <div className="sticky bottom-4 z-20 mt-4 flex justify-end pointer-events-none"><button onClick={startFlash} className="pointer-events-auto flex items-center gap-2 rounded-full bg-honey pl-4 pr-5 py-3.5 font-extrabold text-bark-900 shadow-[0_12px_24px_-8px_rgba(168,122,32,.7)] active:scale-95 transition">
        <Zap size={18} fill="currentColor" />Flash review
      </button></div>

      {ocr && <OcrModal onClose={() => setOcr(false)} addMany={addMany} existing={vocab.map((v) => v.word)} />}
      {flash && <FlashModal deck={flash} onClose={() => setFlash(null)} mark={mark} />}
      {adding && <AddWordSheet onClose={() => setAdding(false)} toast={toast} />}
      {detail && (
        <Sheet open onClose={() => setDetail(null)}>
          <div className="px-5 pt-1 pb-8">
            <div className="text-[11px] font-extrabold text-bark-400">No.{String(detail.id).padStart(3, '0')} · Source: {detail.src}</div>
            <div className="flex items-baseline gap-2 mt-1"><span className="text-[28px] font-extrabold text-bark-700">{detail.word}</span><span className="text-[13px] font-extrabold text-bark-400">{detail.pos}</span>
              <button onClick={() => speak(`${detail.word}. ${detail.ex}`, { rate: 0.9 })} className="ml-auto w-10 h-10 rounded-full bg-sage-100 grid place-items-center text-sage-700"><Volume2 size={18} /></button></div>
            <div className="text-[16px] font-extrabold text-sage-700 mt-1">{detail.mean}</div>
            <div className="mt-3 rounded-2xl bg-white p-4 text-[13.5px] italic text-bark-500 leading-relaxed card3d">“{detail.ex}”</div>
            {detail.status !== 'bottle' ? (
              <div className="flex gap-2 mt-4">
                <button onClick={() => { mark(detail.id, 'review'); setDetail(null); }} className="flex-1 rounded-2xl bg-[#FBE5DA] text-clay font-extrabold py-3.5 btn3d">Review</button>
                <button onClick={() => { mark(detail.id, 'done'); setDetail(null); toast('Stamped as learned!'); }} className="flex-1 rounded-2xl bg-sage-600 text-white font-extrabold py-3.5 btn3d">Learned</button>
              </div>
            ) : <div className="mt-4 rounded-2xl bg-[#EAF3F6] p-3 text-[12.5px] font-bold text-[#3D6B80]">Native slang from a bottle at Willow River. Try it in your next chat!</div>}
            <button onClick={() => { removeWord(detail.id); setDetail(null); toast(`Removed “${detail.word}”`); }} className="mt-3 w-full py-2 text-[12.5px] font-bold text-bark-400 flex items-center justify-center gap-1.5"><Trash2 size={14} />Remove from the museum</button>
          </div>
        </Sheet>
      )}
    </div>
  );
}

/* =========================================================
   5. INSIGHTS
   ========================================================= */
function Insights({ stamps, vocab }) {
  const st = useStore();
  const week = lastNDays(7), prev = lastNDays(7, new Date(Date.now() - 7 * 864e5));
  const mins = week.map((d) => minutesOn(dayKey(d)));
  const total = mins.reduce((a, b) => a + b, 0), before = prev.reduce((a, d) => a + minutesOn(dayKey(d)), 0);
  const max = Math.max(10, ...mins);
  const change = before ? Math.round(((total - before) / before) * 100) : null;
  const fmtMin = (m) => (m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`);
  const cat = { speak: 0, vocab: 0, listen: 0, write: 0, play: 0 };
  const ev = {}; let words = 0;
  week.forEach((d) => { const x = st.days[dayKey(d)]; if (!x) return; Object.entries(x.t || {}).forEach(([k, v]) => { cat[k] = (cat[k] || 0) + v; }); Object.entries(x.ev || {}).forEach(([k, v]) => { ev[k] = (ev[k] || 0) + v; }); words += x.words || 0; });
  const catSum = Object.values(cat).reduce((a, b) => a + b, 0) || 1;
  const split = [['Speaking', cat.speak, '#7FA48E'], ['Words', cat.vocab, '#E8B04B'], ['Listening', cat.listen, '#A8D2CE'], ['Writing', cat.write, '#D98B6A'], ['Village', cat.play, '#C9B6A3']].map(([l, v, c]) => [l, Math.round((v / catSum) * 100), c]).filter((x) => x[1] > 0);
  const speakRows = [['Neighbor chats', ev.chat || 0], ['Job interviews', ev.interview || 0], ['OPIc answers', ev.opic || 0], ['Visa answers', ev.embassy || 0]];
  const speakMax = Math.max(1, ...speakRows.map((r) => r[1]));
  const T = st.totals, best = st.bestStreak, days = streak();
  const bottles = vocab.filter((v) => v.status === 'bottle').length;
  const badges = [
    { e: '🎓', t: 'OPIc regular', s: `${Math.min(T.opic || 0, 10)}/10 answers`, on: (T.opic || 0) >= 10 },
    { e: '💼', t: '5 interviews', s: `${Math.min(T.interview || 0, 5)}/5 done`, on: (T.interview || 0) >= 5 },
    { e: '🍾', t: 'Bottle collector', s: `${Math.min(bottles, BOTTLES.length)}/${BOTTLES.length} bottles`, on: bottles >= BOTTLES.length },
    { e: '🔥', t: '7-day streak', s: `Best: ${best} day${best === 1 ? '' : 's'}`, on: best >= 7 },
    { e: '📚', t: 'Word collector', s: `${Math.min(vocab.length, 50)}/50 words`, on: vocab.length >= 50 },
    { e: '✉️', t: 'Pen pal', s: `${Math.min(st.letters.sent, 5)}/5 letters`, on: st.letters.sent >= 5 },
  ];
  const range = `${mmdd(week[0])} – ${mmdd(week[6])}`;
  return (
    <div className="px-5 pt-2 pb-8">
      <p className="text-[12px] text-bark-400 font-bold">Last 7 days · {range}</p>
      <h1 className="text-[22px] font-extrabold text-bark-700 leading-tight mt-0.5">{total ? <>{fmtMin(total)} this week{change !== null && <><br /><span className="text-[17px]">{change >= 0 ? `${change}% more than last week` : `${-change}% less than last week`}</span></>}</> : <>Your week starts here<br /><span className="text-[16px] text-bark-500">Study time shows up as you use the app</span></>}</h1>

      <div className="mt-4 rounded-[24px] bg-white p-4 card3d">
        <div className="flex items-center justify-between"><span className="text-[14px] font-extrabold text-bark-700">Study time</span>{days > 0 && <Pill className="bg-sage-100 text-sage-700"><Flame size={12} />{days}-day streak</Pill>}</div>
        <div className="mt-4 flex items-end justify-between h-[130px] gap-2">
          {mins.map((m, i) => (
            <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-1.5">
              <span className={`text-[10.5px] font-extrabold tabular-nums ${i === 6 ? 'text-sage-700' : 'text-bark-400'}`}>{m}m</span>
              <div className={`w-full rounded-xl grow-up ${i === 6 ? 'bg-sage-500' : 'bg-sand-200'}`} style={{ height: `${Math.max(4, (m / max) * 90)}px`, animationDelay: `${i * 60}ms` }} />
              <span className={`text-[11.5px] font-extrabold ${i === 6 ? 'text-bark-700' : 'text-bark-400'}`}>{i === 6 ? 'Today' : WEEKDAYS[week[i].getDay()].slice(0, 3)}</span>
            </div>
          ))}
        </div>
        {split.length > 0 && <>
          <div className="mt-4 flex h-2.5 rounded-full overflow-hidden">{split.map(([l, p, c]) => <div key={l} style={{ width: `${p}%`, background: c }} />)}</div>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">{split.map(([l, p, c]) => <span key={l} className="flex items-center gap-1 text-[11.5px] font-bold text-bark-500"><span className="w-2 h-2 rounded-full" style={{ background: c }} />{l} {p}%</span>)}</div>
        </>}
      </div>

      <div className="mt-3 rounded-[24px] bg-white p-4 card3d">
        <div className="flex items-center justify-between"><span className="text-[14px] font-extrabold text-bark-700">Speaking this week</span><span className="text-[11.5px] font-bold text-bark-400">{words.toLocaleString()} words said</span></div>
        <div className="mt-3 space-y-3">
          {speakRows.map(([l, n]) => (
            <div key={l}>
              <div className="flex items-center justify-between text-[12.5px]"><span className="font-extrabold text-bark-700">{l}</span><span className="font-extrabold tabular-nums text-sage-700">{n}</span></div>
              <div className="mt-1.5 h-2 rounded-full bg-sand-100 overflow-hidden"><div className="h-full rounded-full bg-sage-500" style={{ width: `${(n / speakMax) * 100}%` }} /></div>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-2xl bg-sand-50 p-3 text-[12px] font-bold text-bark-500 leading-snug">🎯 Lifetime: {(T.spoken || 0).toLocaleString()} words spoken in {(T.chat || 0) + (T.opic || 0) + (T.embassy || 0)} answers and {T.interview || 0} interview{T.interview === 1 ? '' : 's'}.</div>
      </div>

      <div className="mt-3 rounded-[24px] bg-white p-4 card3d">
        <span className="text-[14px] font-extrabold text-bark-700">Coach notes</span>
        {st.tips.length ? <div className="mt-3 space-y-2">
          {st.tips.slice(0, 6).map((h, i) => (
            <div key={h.t} className="flex items-start gap-3 rounded-2xl bg-sand-50 p-3">
              <span className="w-7 h-7 shrink-0 rounded-lg bg-white grid place-items-center text-[12px] font-extrabold text-bark-500">{i + 1}</span>
              <div className="flex-1 min-w-0"><div className="text-[12.5px] font-bold text-bark-700 leading-snug">{h.t.replace(/^💡\s*/, '')}</div>
                <div className="text-[11px] text-bark-400 font-bold mt-0.5">{h.src} · {h.d}</div></div>
            </div>
          ))}
        </div> : <p className="mt-2 text-[12.5px] font-bold text-bark-400 leading-snug">Tips from your chats, letters, OPIc answers and interviews will be collected here.</p>}
      </div>

      <div className="mt-3 rounded-[24px] p-4 shadow-sm" style={{ background: 'linear-gradient(160deg,#738C54,#526B3D)' }}>
        <div className="flex items-center justify-between text-white"><span className="text-[14px] font-extrabold flex items-center gap-1.5"><Globe size={15} />My passport · visa stamps</span><span className="text-[11.5px] font-bold text-white/60">{stamps.filter((s) => s.on).length} earned</span></div>
        <div className="mt-3 rounded-[20px] bg-[#F5EEDD] p-4 grid grid-cols-3 gap-3" style={{ backgroundImage: 'radial-gradient(#E6D9C3 1px,transparent 1px)', backgroundSize: '12px 12px' }}>
          {stamps.map((s, i) => (
            <div key={s.t} className={`aspect-square rounded-full border-[3px] border-dashed grid place-items-center text-center ${s.on ? '' : 'opacity-40 grayscale'}`} style={{ borderColor: s.c, color: s.c, transform: `rotate(${[-10, 8, -4, 12, -8, 5][i % 6]}deg)` }}>
              <div className="px-1"><div className="text-[20px] leading-none">{s.on ? s.f : '🔒'}</div><div className="text-[9.5px] font-black mt-1 leading-tight">{s.t}</div><div className="text-[8.5px] font-bold leading-tight">{s.d}</div></div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 rounded-[24px] bg-white p-4 card3d">
        <span className="text-[14px] font-extrabold text-bark-700">Badges</span>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {badges.map((b) => (
            <div key={b.t} className={`rounded-2xl p-3 text-center ${b.on ? 'bg-[#FBF4E2]' : 'bg-sand-50 opacity-60'}`}>
              <div className={`text-[28px] ${b.on ? '' : 'grayscale'}`}>{b.on ? b.e : '🔒'}</div>
              <div className="text-[11.5px] font-extrabold text-bark-700 mt-1 leading-tight">{b.t}</div>
              <div className="text-[10px] font-bold text-bark-400 mt-0.5">{b.s}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- settings ---------------- */
function SettingsSheet({ onClose, toast, onEditName, onRestored }) {
  const [on, setOn] = useState(SOUND_ON);
  const [confirm, setConfirm] = useState(false);
  const file = useRef(null);
  const backup = () => {
    const blob = new Blob([exportData()], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `cozy-village-backup-${dayKey()}.json`; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast('Backup file saved');
  };
  const restore = (e) => {
    const f = e.target.files && e.target.files[0]; e.target.value = ''; if (!f) return;
    f.text().then((t) => { const n = importData(t); onRestored(n); toast('Your progress is back!'); onClose(); }).catch(() => toast('That file isn’t a Cozy Village backup'));
  };
  const row = 'w-full flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 text-left card3d';
  return (
    <Sheet open onClose={onClose}>
      <div className="px-5 pt-1 pb-8 space-y-2.5 overflow-y-auto">
        <h3 className="text-[18px] font-extrabold text-bark-700">Settings</h3>
        <button onClick={onEditName} className={row}><Pencil size={18} className="text-sage-600" /><span className="flex-1 text-[14px] font-extrabold text-bark-700">Nickname</span><span className="text-[13px] font-bold text-bark-400 truncate max-w-[120px]">{USER.name}</span></button>
        <button onClick={() => { setSound(!on); setOn(!on); }} className={row}>{on ? <Volume2 size={18} className="text-sage-600" /> : <VolumeX size={18} className="text-bark-400" />}<span className="flex-1 text-[14px] font-extrabold text-bark-700">Voices & sounds</span><span className={`w-11 h-6 rounded-full p-0.5 transition ${on ? 'bg-sage-500' : 'bg-sand-200'}`}><span className={`block w-5 h-5 rounded-full bg-white shadow transition ${on ? 'translate-x-5' : ''}`} /></span></button>
        <p className="pt-2 text-[12px] font-bold text-bark-400 leading-snug">Your progress is saved on this phone only. Make a backup to move it to another phone or keep it safe.</p>
        <button onClick={backup} className={row}><Download size={18} className="text-sage-600" /><span className="flex-1 text-[14px] font-extrabold text-bark-700">Save a backup file</span></button>
        <button onClick={() => file.current && file.current.click()} className={row}><Upload size={18} className="text-sage-600" /><span className="flex-1 text-[14px] font-extrabold text-bark-700">Restore from a backup</span></button>
        <input ref={file} type="file" accept="application/json,.json" className="hidden" onChange={restore} />
        {!confirm ? <button onClick={() => setConfirm(true)} className="w-full py-3 text-[13px] font-bold text-clay flex items-center justify-center gap-1.5"><Trash2 size={15} />Start over</button>
          : <div className="rounded-2xl bg-[#FBE5DA] p-4"><p className="text-[13px] font-extrabold text-clay">Erase all words, coins, stamps and study records on this phone?</p>
            <div className="flex gap-2 mt-3"><button onClick={() => setConfirm(false)} className="flex-1 rounded-xl bg-white py-2.5 text-[13px] font-extrabold text-bark-700">Keep</button><button onClick={() => { resetData(); toast('Fresh start!'); onClose(); }} className="flex-1 rounded-xl bg-clay py-2.5 text-[13px] font-extrabold text-white">Erase</button></div></div>}
      </div>
    </Sheet>
  );
}

/* =========================================================
   APP SHELL
   ========================================================= */
const TI = ({ children }) => <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">{children}</svg>;
const TABS = [
  { id: 'room', l: 'Home', I: () => <TI><path d="M3.2 10.6 L11 3.8 a1.5 1.5 0 0 1 2 0 L20.8 10.6 a1 1 0 0 1 -.7 1.8 H19 V19 a2 2 0 0 1 -2 2 H14.5 V15.5 a1.5 1.5 0 0 0 -1.5 -1.5 h-2 a1.5 1.5 0 0 0 -1.5 1.5 V21 H7 a2 2 0 0 1 -2 -2 V12.4 H3.9 a1 1 0 0 1 -.7 -1.8Z" /></TI> },
  { id: 'village', l: 'Village', I: () => <TI><circle cx="12" cy="9" r="6.5" /><circle cx="7.5" cy="12.5" r="4.5" /><circle cx="16.5" cy="12.5" r="4.5" /><rect x="10.6" y="13" width="2.8" height="8.5" rx="1.4" /><path d="M5 21.5 h14" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" /></TI> },
  { id: 'downtown', l: 'Downtown', I: () => <TI><path fillRule="evenodd" d="M4.5 21 V6.5 a2 2 0 0 1 2 -2 H13 a2 2 0 0 1 2 2 V9 h2.5 a2 2 0 0 1 2 2 V21Z M7.5 8 h2 v2 h-2Z M11 8 h2 v2 h-2Z M7.5 12 h2 v2 h-2Z M11 12 h2 v2 h-2Z M16 12.5 h1.7 v2 H16Z M16 16 h1.7 v2 H16Z M8.5 21 v-3.5 a1.5 1.5 0 0 1 3 0 V21Z" /><rect x="2.5" y="20" width="19" height="2" rx="1" /></TI> },
  { id: 'vocab', l: 'Word Museum', I: () => <TI><path d="M3 5.5 a1.5 1.5 0 0 1 1.7 -1.5 C7.5 4.4 9.6 5.2 11.2 6.6 V20.2 C9.6 18.9 7.3 18.1 4.4 17.8 A1.5 1.5 0 0 1 3 16.3Z" /><path d="M21 5.5 a1.5 1.5 0 0 0 -1.7 -1.5 C16.5 4.4 14.4 5.2 12.8 6.6 V20.2 C14.4 18.9 16.7 18.1 19.6 17.8 A1.5 1.5 0 0 0 21 16.3Z" /></TI> },
  { id: 'insights', l: 'Insights', I: () => <TI><rect x="3" y="12" width="4.6" height="9" rx="2" /><rect x="9.7" y="6" width="4.6" height="15" rx="2" /><rect x="16.4" y="9" width="4.6" height="12" rx="2" /><circle cx="19" cy="4.2" r="2.2" /></TI> },
];

function App() {
  const { s: scale, mobile, H } = useFit();
  const now = useClock();
  const [tab, setTab] = useState(() => { const h = location.hash.slice(1); return TABS.some((t) => t.id === h) ? h : 'village'; });
  const st = useStore();
  const { coins, vocab, outfit } = st;
  const stamps = STAMP_LIST.map((s) => ({ ...s, on: !!st.stamps[s.id], d: st.stamps[s.id] || s.how }));
  const setOutfit = (o) => setS({ outfit: o });
  const [iv, setIv] = useState(false);
  const [settings, setSettings] = useState(false);
  const [todOverride, setTodOverride] = useState(null);
  const [name, setName] = useState(() => cleanName(loadName()));
  const [nameOpen, setNameOpen] = useState(false);
  USER.name = name || 'Friend';
  const saveNick = (n) => { setName(n); saveName(n); setNameOpen(false); toast(`Nice to meet you, ${n}!`); };
  useEffect(() => { const f = () => { const h = location.hash.slice(1); if (TABS.some((x) => x.id === h)) setTab(h); }; window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); }, []);
  const [dark, setDark] = useState(false);
  const [t, setT] = useState(null);
  const scroller = useRef(null);
  const tRef = useRef();
  const toast = (m) => { setT(m); clearTimeout(tRef.current); tRef.current = setTimeout(() => setT(null), 2300); };
  const addCoins = storeCoins;
  const addVocab = (w) => addWords([w]);
  useEffect(() => onNotify(toast), []);
  useEffect(() => { setBaseAct({ village: 'play', room: 'play', downtown: 'speak', vocab: 'vocab', insights: null }[tab]); }, [tab]);
  const onApprove = (press) => {
    addCoins(press ? 100 : 60);
    toast(`Visa approved! (+${press ? 100 : 60} coins)`);
    track('embassy_pass');
  };
  const go = (id) => { setTab(id); try { history.replaceState(null, '', '#' + id); } catch (e) { } scroller.current && (scroller.current.scrollTop = 0); };
  const clock = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
  const tod = todOverride || todOf(now.getHours());
  const cycleTod = () => { const n = TOD_ORDER[(TOD_ORDER.indexOf(todOverride) + 1) % TOD_ORDER.length]; setTodOverride(n); toast(n ? `Preview: ${TOD[n].label}` : 'Back to your local time'); };

  return (
    <OutfitCtx.Provider value={outfit}>
    <GlobalStyle />
    <div className={mobile ? 'fixed inset-0 overflow-hidden bg-cream' : 'min-h-screen w-full flex flex-col items-center justify-center py-3'}>
      <div style={{ width: 390 * scale, height: H * scale }}>
        <div className="relative w-[390px] origin-top-left" style={{ height: H, transform: `scale(${scale})`,
          '--top': mobile ? `calc(env(safe-area-inset-top) / ${scale} + 8px)` : '46px',
          '--bot': mobile ? `calc(env(safe-area-inset-bottom) / ${scale} + 4px)` : '18px' }}>
          {!mobile && <div className="absolute inset-0 rounded-[56px] bg-[#2B2622] shadow-[0_40px_80px_-30px_rgba(46,38,32,.6)]" />}
          <div className={`absolute overflow-hidden bg-cream paper font-app ${mobile ? 'inset-0' : 'inset-[10px] rounded-[47px]'}`}>
            {/* status bar (desktop preview only — a phone shows its own) */}
            {!mobile && <div className="absolute inset-x-0 top-0 h-[46px] z-[60] flex items-center justify-between px-7 pointer-events-none">
              <span className={`text-[14px] font-extrabold ${dark ? 'text-white' : 'text-bark-900'}`}>{clock}</span>
              <span className="absolute left-1/2 -translate-x-1/2 top-[10px] w-[112px] h-[30px] rounded-full bg-black" />
              <span className={`flex items-center gap-1 ${dark ? 'text-white' : 'text-bark-900'}`}>
                <span className="flex items-end gap-[2px]">{[5, 7, 9, 11].map((h) => <span key={h} className="w-[3px] rounded-sm bg-current" style={{ height: h }} />)}</span>
                <span className="ml-1 w-[24px] h-[12px] rounded-[4px] border-[1.5px] border-current p-[1.5px]"><span className="block h-full w-[70%] rounded-[2px] bg-current" /></span>
              </span>
            </div>}

            {tab === 'village' && <div className="absolute inset-x-0 top-0 bottom-[calc(52px+var(--bot))]"><Village coins={coins} addCoins={addCoins} addVocab={addVocab} toast={toast} tod={tod} todOverride={todOverride} cycleTod={cycleTod} onEditName={() => setNameOpen(true)} go={go} /></div>}
            <div ref={scroller} className={`absolute inset-x-0 top-[var(--top)] bottom-[calc(70px+var(--bot))] overflow-y-auto no-bar ${tab === 'village' ? 'hidden' : ''}`}>
              {tab === 'room' && <MyRoom openInterview={() => setIv(true)} coins={coins} addCoins={addCoins} toast={toast} outfit={outfit} setOutfit={setOutfit} tod={tod} onEditName={() => setNameOpen(true)} openSettings={() => setSettings(true)} go={go} />}
              {tab === 'downtown' && <Downtown onApprove={onApprove} toast={toast} />}
              {tab === 'vocab' && <Vocab vocab={vocab} toast={toast} />}
              {tab === 'insights' && <Insights stamps={stamps} vocab={vocab} />}
            </div>

            {/* tab bar */}
            <nav className="absolute inset-x-0 bottom-0 h-[calc(70px+var(--bot))] z-30 rounded-t-[22px] bg-[#78945A] flex px-1 pt-1.5 shadow-[inset_0_3px_0_rgba(255,255,255,.22),0_-6px_18px_-8px_rgba(20,80,70,.55)]">
              {TABS.map(({ id, l, I }) => {
                const on = tab === id;
                return (
                  <button key={id} onClick={() => go(id)} className="flex-1 flex flex-col items-center" aria-current={on ? 'page' : undefined}>
                    <span className={`grid place-items-center rounded-full transition-all duration-200 ${on ? 'w-[50px] h-[50px] -mt-6 bg-[#E6C36E] border-[3px] border-white shadow-[0_4px_0_#B89142,0_8px_14px_-4px_rgba(0,0,0,.3)]' : 'w-[38px] h-[38px] opacity-85'}`}><I /></span>
                    <span className={`mt-1 text-[11px] font-black whitespace-nowrap leading-none ${on ? 'rounded-full bg-[#F1D88D] text-[#6B5B50] px-2 py-[3px] shadow-[0_2px_0_#D4A94C]' : 'text-white/90 py-[3px]'}`}>{l}</span>
                  </button>
                );
              })}
              {!mobile && <span className="absolute bottom-[6px] left-1/2 -translate-x-1/2 w-[120px] h-[4px] rounded-full bg-white/80" />}
            </nav>

            <div id="modal-root" className="absolute inset-0 z-50 pointer-events-none" />
            {iv && <InterviewModal onClose={() => { setIv(false); setDark(false); }} setDark={setDark} />}
            {settings && <SettingsSheet onClose={() => setSettings(false)} toast={toast} onEditName={() => { setSettings(false); setNameOpen(true); }} onRestored={(n) => { if (n) setName(cleanName(n)); }} />}
            {(!name || nameOpen) && <NameModal first={!name} current={name} onSave={saveNick} onClose={() => setNameOpen(false)} />}
            {t && <div className="absolute left-4 right-4 top-[calc(var(--top)+8px)] z-[70] rounded-2xl bg-bark-700/95 text-cream px-4 py-3 text-[13px] font-bold shadow-xl toast-in">{t}</div>}
          </div>
        </div>
      </div>
    </div>
    </OutfitCtx.Provider>
  );
}

export default App;
