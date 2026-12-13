/*
 * Cozy English Village — 인터랙티브 프로토타입 원본 소스 (React + Tailwind CSS + lucide-react, 단일 파일)
 *
 * ▸ Tailwind 커스텀 색상 (tailwind.config.js 의 theme.extend.colors) — 이 값이 있어야 bg-cream, text-bark-700, bg-sage-600 등이 동작합니다.
 *   module.exports={content:['./app.jsx'],theme:{extend:{colors:{
 *   cream:'#FBF6EC',
 *   sand:{50:'#F7EFE0',100:'#F1E5CF',200:'#E6D7BE',300:'#D5C0A0'},
 *   sage:{100:'#EDF3EA',200:'#D7E6DA',300:'#B9D3C2',400:'#98BBA5',500:'#7FA48E',600:'#6A8E79',700:'#55705E'},
 *   bark:{400:'#9C8B7E',500:'#7D6C60',700:'#5E4E43',900:'#3F332B'},
 *   honey:'#F2CC72',clay:'#E8907F'}}}}
 *
 * ▸ 커스텀 CSS 클래스(card3d, btn3d, paper, squish, float, wave, pop, joy, hop, zoom-in, stamp …)와
 *   애니메이션 keyframes 는 아래 GLOBAL_CSS 문자열에 있고, <GlobalStyle /> 가 App 안에서 주입합니다.
 * ▸ 폰트: Google Fonts 'Nunito' + 'Jua'
 */
import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
const P = ({ children }) => createPortal(children, document.getElementById('modal-root'));
import {
  Home, Map as MapIcon, Building2, Library, BarChart3, Sparkles, Laptop, Palette, Coins, Sun, Mail,
  Mic, MicOff, FileText, PhoneOff, X, Check, ChevronRight, Camera, Upload, Zap, Volume2, Timer,
  Send, Keyboard, Fish, Trees, Coffee, Drama, Waves, Stamp, Award, Flame, TrendingUp, Clock,
  Video, MonitorUp, Play, RotateCcw, Shield, Heart, ScanLine, ImagePlus, Star, Captions,
  ChevronLeft, Bell, Plus, Globe, Square, AlertTriangle, Bookmark, Eye, EyeOff, Gift, Wind,
  CheckCircle2, Circle, Briefcase, GraduationCap, Landmark, MessageCircle, Lock, Target,
} from 'lucide-react';

const GLOBAL_CSS = `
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
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
`;
const GlobalStyle = () => <style>{GLOBAL_CSS}</style>;


/* ---------------- Cats & Soup visual assets ----------------
   Official artwork is loaded from the image CDN used by catsnsoup.com.
   Replace these URLs with licensed/local copies before public or commercial deployment.
*/
const CATSOUP_ART = {
  village: 'https://framerusercontent.com/images/BsTI9KVVWItflLneBdT4GhNL9Y.png?height=1780&width=2560',
  forestStrip: 'https://framerusercontent.com/images/SlqWURW611wl7ePWyfZsCy8lE.png?height=921&width=1080',
  cooking: 'https://framerusercontent.com/images/1M44Sj5M5hG7TnBEr9qhNePOJhw.png?height=958&width=1576',
  kiki: 'https://framerusercontent.com/images/Zq6gCpIlUjo7C8djbXG4LKZ14E.png?height=904&width=990',
  tree: 'https://framerusercontent.com/images/8yIUfFE7j70kMNTLU6rN5SVkbaY.png?height=532&width=434',
  foliage: 'https://framerusercontent.com/images/YiNN7jLUuVAL51d2GoTilc6FG4.png?height=819&width=456',
  avatars: {
    me: 'https://framerusercontent.com/images/oQ4qKvuPxoFoqyo9Vz7cPea1JM.png?height=117&width=116',
    mia: 'https://framerusercontent.com/images/O6mK2aHI8iOXLp4GOXmIC7yeybY.png?height=94&width=94',
    leo: 'https://framerusercontent.com/images/BLdydhWZ8KrCwqrvcloRXciI.png?height=94&width=94',
    npc: 'https://framerusercontent.com/images/MZhxf72NCQeTIeOuY68gA8PoWM.png?height=94&width=94',
  },
};

/* ---------------- shared helpers ---------------- */
const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
const pick = (a) => a[Math.floor(Math.random() * a.length)];

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 15000); return () => clearInterval(t); }, []);
  return now;
}
function useFit() {
  const [s, setS] = useState(1);
  useEffect(() => {
    const f = () => setS(Math.min(1, (window.innerHeight - 24) / 844, (window.innerWidth - 16) / 390));
    f(); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f);
  }, []);
  return s;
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
        <button onClick={onClose} className="absolute right-4 top-3 w-9 h-9 rounded-full bg-sand-100 grid place-items-center text-bark-500 z-10" aria-label="닫기"><X size={18} /></button>
        {children}
      </div>
    </div>
  </P>);
}

function Pill({ children, className = '' }) {
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${className}`}>{children}</span>;
}

/* ---------------- data ---------------- */
const INIT_VOCAB = [
  { id: 1, word: 'serendipity', pos: 'n.', mean: '뜻밖의 행운', ex: 'Meeting my mentor at that café was pure serendipity.', status: 'done', src: '대화', stars: 3 },
  { id: 2, word: 'cross-functional', pos: 'adj.', mean: '여러 부서가 협업하는', ex: 'I led a cross-functional team of eight.', status: 'review', src: '면접', stars: 2 },
  { id: 3, word: 'spill the tea', pos: 'idiom', mean: '소문·비밀을 털어놓다', ex: 'Come on, spill the tea! What happened?', status: 'bottle', src: '유리병', stars: 3 },
  { id: 4, word: 'itinerary', pos: 'n.', mean: '여행 일정표', ex: 'Could you email me the itinerary?', status: 'done', src: 'OCR', stars: 1 },
  { id: 5, word: 'ahead of schedule', pos: 'phr.', mean: '예정보다 일찍', ex: 'We delivered the launch ahead of schedule.', status: 'review', src: '면접', stars: 2 },
  { id: 6, word: 'knackered', pos: 'adj.', mean: '완전히 지친 (영국)', ex: "I'm absolutely knackered after that hike.", status: 'bottle', src: '유리병', stars: 3 },
  { id: 7, word: 'sufficient', pos: 'adj.', mean: '충분한', ex: 'Your funds appear sufficient for the program.', status: 'review', src: '대사관', stars: 1 },
  { id: 8, word: 'brew', pos: 'v.', mean: '(커피·차를) 우려내다', ex: 'We brew our coffee fresh every morning.', status: 'done', src: '대화', stars: 1 },
  { id: 9, word: 'no cap', pos: 'slang', mean: '진짜로, 거짓말 아니고', ex: 'That was the best burger ever, no cap.', status: 'bottle', src: '유리병', stars: 2 },
  { id: 10, word: 'tie', pos: 'n.', mean: '(본국과의) 유대 관계', ex: 'I have strong ties to Korea, including my job.', status: 'review', src: '대사관', stars: 2 },
  { id: 11, word: 'drizzle', pos: 'n.', mean: '이슬비', ex: "It's only a light drizzle—let's walk.", status: 'done', src: '대화', stars: 1 },
  { id: 12, word: 'quantify', pos: 'v.', mean: '수치화하다', ex: 'Try to quantify the results of your work.', status: 'review', src: '면접', stars: 2 },
];

const BOTTLES = [
  { slang: 'spill the tea', mean: '소문·비밀 이야기를 털어놓다', pos: 'idiom', ex: 'Come on, spill the tea! What happened at the party?', from: 'Brooklyn, NY 🇺🇸' },
  { slang: 'hit the hay', mean: '잠자리에 들다', pos: 'idiom', ex: "It's getting late—I'm gonna hit the hay.", from: 'Austin, TX 🇺🇸' },
  { slang: 'lowkey', mean: '은근히, 살짝', pos: 'adv.', ex: 'I lowkey want to skip the gym today.', from: 'Seattle, WA 🇺🇸' },
  { slang: 'chuffed', mean: '엄청 기쁜, 뿌듯한 (영국)', pos: 'adj.', ex: "I'm well chuffed with my exam results!", from: 'Leeds, UK 🇬🇧' },
  { slang: 'a piece of cake', mean: '식은 죽 먹기', pos: 'idiom', ex: "Don't worry, the quiz was a piece of cake.", from: 'Dublin, IE 🇮🇪' },
];
const FISHES = [
  { e: '🐟', en: 'Silver Minnow', ko: '은빛 피라미', coin: 10, rare: '흔함' },
  { e: '🐠', en: 'Rainbow Trout', ko: '무지개송어', coin: 30, rare: '희귀' },
  { e: '🐡', en: 'Puffy Pufferfish', ko: '뽀글 복어', coin: 50, rare: '아주 희귀' },
  { e: '🦀', en: 'Grumpy Crab', ko: '심술 꽃게', coin: 20, rare: '보통' },
];

/* =========================================================
   1. MY ROOM
   ========================================================= */
const WALLS = [
  { id: 'oat', name: '햇살 초원', wall: 'linear-gradient(180deg,#F3E9D7,#EADBC1)', sw: '#EEDFC8' },
  { id: 'sage', name: '초록 숲', wall: 'linear-gradient(180deg,#EDF3EA,#C9D8C0)', sw: '#D3DFCB' },
  { id: 'peach', name: '노을 숲', wall: 'linear-gradient(180deg,#F7E3D5,#EDCDB8)', sw: '#F1D6C4' },
  { id: 'night', name: '별빛 숲', wall: 'linear-gradient(180deg,#46546A,#2F3949)', sw: '#3B475A' },
];
const DECOR = [
  { id: 'plant', name: '작은 화분', price: 0 },
  { id: 'cat', name: '보자기 쿠션', price: 0 },
  { id: 'lamp', name: '스탠드 조명', price: 120 },
  { id: 'rug', name: '라운드 러그', price: 80 },
  { id: 'bear', name: '그림책 더미', price: 150 },
  { id: 'frame', name: '머그컵', price: 60 },
];

function MyRoom({ openInterview, coins, addCoins, toast, outfit, setOutfit }) {
  const [closet, setCloset] = useState(false);
  const [owned, setOwned] = useState({ hamster: 1, bee: 1, sheep: 1, peach: 1 });
  const [chirp, setChirp] = useState(0);
  const wear = (o) => {
    if (owned[o.id]) { setOutfit(o.id); return; }
    if (coins < o.price) { toast(`코인이 ${o.price - coins}개 부족해요 · 오늘의 퀘스트로 모아 봐요`); return; }
    addCoins(-o.price); setOwned((s) => ({ ...s, [o.id]: 1 })); setOutfit(o.id); toast(`${o.name} 해금! 코인 -${o.price}`);
  };
  const [wall, setWall] = useState(WALLS[0]);
  const [items, setItems] = useState({ plant: true, cat: true, lamp: true, rug: true, bear: true, frame: true });
  const [deco, setDeco] = useState(false);
  const night = wall.id === 'night';
  const quests = [
    { t: '주민 Mia와 5분 대화하기', d: true, r: 20 },
    { t: '오픽 콤보 1세트 완료', d: true, r: 30 },
    { t: '해외 기업 화상 면접 1회', d: false, r: 50 },
    { t: '깜빡이 복습 10단어', d: false, r: 20 },
  ];
  return (
    <div className="px-5 pt-2 pb-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[12px] text-bark-400 font-bold">일요일 오후 · Lv.14 Star Cat</p>
          <h1 className="text-[22px] font-extrabold text-bark-700 leading-tight mt-0.5">좋은 오후예요, 지우님</h1>
        </div>
        <div className="flex items-center gap-1.5 bg-white rounded-full pl-2 pr-3 py-1.5 card3d">
          <Flame size={16} className="text-clay" fill="#F3C7B3" /><span className="text-[13px] font-extrabold text-bark-700">12일</span>
        </div>
      </div>

      {/* Cats & Soup-inspired forest scene */}
      <div className="relative mt-4 h-[330px] rounded-[28px] overflow-hidden shadow-[0_10px_30px_-12px_rgba(74,63,53,.35)]" style={{ background: wall.wall }}>
        <img
          src={CATSOUP_ART.village}
          alt="고요한 숲속 고양이 마을"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: '50% 48%', filter: night ? 'brightness(.58) saturate(.8)' : wall.id === 'peach' ? 'sepia(.13) saturate(1.12)' : wall.id === 'sage' ? 'hue-rotate(5deg) saturate(.92)' : 'saturate(.9)' }}
        />
        <div className="absolute inset-0" style={{ background: night ? 'linear-gradient(180deg,rgba(42,51,65,.18),rgba(30,38,43,.48))' : 'linear-gradient(180deg,rgba(238,244,218,.08),rgba(80,104,56,.18))' }} />
        <div className="absolute left-0 right-0 bottom-0 h-[72px]" style={{ background: 'linear-gradient(180deg,rgba(138,164,91,0),rgba(103,132,67,.5))' }} />
        {items.plant && <img src={CATSOUP_ART.tree} alt="" className="absolute left-[-22px] bottom-[14px] w-[138px] opacity-95 pointer-events-none" />}
        {items.bear && <img src={CATSOUP_ART.foliage} alt="" className="absolute right-[-42px] bottom-[7px] w-[150px] opacity-90 pointer-events-none" />}
        {items.rug && <div className="absolute left-[70px] bottom-[7px] w-[175px] h-[32px] rounded-[50%] border-2 border-[#7B654E]/70" style={{ background: 'radial-gradient(closest-side,#EADCB6 55%,#C9B98F 56% 75%,#A8B67C 76%)' }} />}
        {items.lamp && <span className="absolute left-[12px] bottom-[46px] opacity-90"><PropLamp s={72} on /></span>}
        {items.cat && <span className="absolute right-[18px] bottom-[52px]"><PropCushion s={48} /></span>}
        {items.frame && <span className="absolute right-[28px] top-[88px] rotate-[-5deg]"><PropMug s={31} /></span>}

        <button onClick={() => setChirp((n) => n + 1)} className="absolute left-[76px] bottom-[4px] z-[3]" aria-label="키키와 대화하기">
          {chirp > 0 && <span key={chirp} className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-2xl bg-white px-2.5 py-1 text-[11px] font-bold text-bark-700 shadow-[0_2px_0_#E8DCC6] pop">{['Hi! Ready to study?', "Let's explore the forest!", 'One more word… please?'][chirp % 3]}</span>}
          {chirp > 0 && <Joy key={'j' + chirp} className="left-1/2 top-2" />}
          <Cat who="me" size={112} />
        </button>

        {/* laptop study station */}
        <div className="absolute right-4 bottom-[42px] w-[154px] z-[2]">
          <button onClick={openInterview} className="group relative mx-auto block w-[118px]" aria-label="해외 기업 화상 면접 시작">
            <span className="absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-bark-700 text-cream text-[11px] font-bold px-3 py-1.5 shadow-lg bob">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#7EE08A] mr-1.5 align-middle ping-dot" />화상 면접 시작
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
          <div className="flex justify-between px-4"><div className="w-3 h-[31px] bg-[#D9B88C] border-x-[2.5px] border-b-[2.5px] border-[#6D584B] rounded-b" /><div className="w-3 h-[31px] bg-[#D9B88C] border-x-[2.5px] border-b-[2.5px] border-[#6D584B] rounded-b" /></div>
        </div>

        <div className="absolute right-3 top-3 flex flex-col items-end gap-2 z-[5]">
          <button onClick={() => setCloset(true)} className="flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur pl-1 pr-3 py-1 text-[12px] font-extrabold text-bark-700 shadow-[0_3px_0_rgba(107,91,80,.18)] active:translate-y-0.5"><Avatar id="me" size={26} />캐릭터 옷장</button>
          <button onClick={() => setDeco(true)} className="flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur px-3 py-2 text-[12px] font-extrabold text-bark-700 shadow">
            <Palette size={15} className="text-sage-600" />숲 꾸미기
          </button>
        </div>
        {items.frame && <span className="absolute left-[176px] top-[22px] rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-black tracking-wide text-[#657D4E] shadow-sm">STAR CAT FOREST</span>}
      </div>

      {/* quick stats */}
      <div className="grid grid-cols-3 gap-2.5 mt-4">
        {[{ k: '보유 코인', v: coins.toLocaleString(), i: <Coins size={15} className="text-honey" /> },
          { k: '오늘 학습', v: '46분', i: <Clock size={15} className="text-sage-500" /> },
          { k: '복습 대기', v: '5개', i: <Library size={15} className="text-clay" /> }].map((s) => (
          <div key={s.k} className="rounded-2xl bg-white p-3 card3d">
            <div className="flex items-center gap-1 text-[11px] font-bold text-bark-400">{s.i}{s.k}</div>
            <div className="text-[18px] font-extrabold text-bark-700 mt-1">{s.v}</div>
          </div>
        ))}
      </div>

      {/* quests */}
      <div className="mt-5 flex items-center justify-between"><h2 className="text-[16px] font-extrabold text-bark-700">오늘의 퀘스트</h2><span className="text-[12px] font-bold text-sage-600">2 / 4 완료</span></div>
      <div className="mt-2.5"><QuestList /></div>

      <Sheet open={closet} onClose={() => setCloset(false)}>
        <div className="px-5 pb-7 pt-2 overflow-y-auto">
          <h3 className="text-[18px] font-extrabold text-bark-700">옷장</h3>
          <p className="text-[12.5px] text-bark-400 mt-0.5">오늘은 어떤 별고양이의 모습으로 마을을 누벼 볼까요? 학습과 탐험을 함께해요.</p>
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
                  <div className="text-[10.5px] font-bold text-bark-400">{on ? '착용 중' : o.note}</div>
                </button>
              );
            })}
          </div>
          <button onClick={() => { setCloset(false); toast('오늘의 별고양이로 준비 완료!'); }} className="mt-4 w-full rounded-2xl bg-sage-600 text-white font-extrabold py-4 btn3d">입고 나가기</button>
        </div>
      </Sheet>
      <Sheet open={deco} onClose={() => setDeco(false)}>
        <div className="px-5 pb-6 pt-2 overflow-y-auto">
          <h3 className="text-[18px] font-extrabold text-bark-700">숲 꾸미기</h3>
          <p className="text-[12.5px] text-bark-400 mt-0.5">학습으로 모은 코인으로 나만의 숲속 쉼터를 꾸며 보세요.</p>
          <p className="text-[13px] font-extrabold text-bark-700 mt-4 mb-2">숲의 분위기</p>
          <div className="grid grid-cols-4 gap-2">
            {WALLS.map((w) => (
              <button key={w.id} onClick={() => setWall(w)} className={`rounded-2xl p-2 border-2 ${wall.id === w.id ? 'border-sage-500 bg-sage-100' : 'border-transparent bg-white'}`}>
                <div className="h-12 rounded-xl" style={{ background: w.wall }} />
                <div className="text-[11.5px] font-bold text-bark-500 mt-1.5">{w.name}</div>
              </button>
            ))}
          </div>
          <p className="text-[13px] font-extrabold text-bark-700 mt-5 mb-2">소품</p>
          <div className="grid grid-cols-3 gap-2">
            {DECOR.map((d) => (
              <button key={d.id} onClick={() => setItems((s) => ({ ...s, [d.id]: !s[d.id] }))}
                className={`relative rounded-2xl p-3 border-2 text-center ${items[d.id] ? 'border-sage-500 bg-sage-100' : 'border-transparent bg-white'}`}>
                {items[d.id] && <Check size={14} className="absolute right-2 top-2 text-sage-600" />}
                <div className="h-[44px] grid place-items-center">{DECOR_ICON[d.id]}</div>
                <div className="text-[12px] font-bold text-bark-700 mt-1">{d.name}</div>
                <div className="text-[11px] font-bold text-bark-400 flex items-center justify-center gap-1">{d.price ? <><CoinIcon s={12} />{d.price}</> : '보유 중'}</div>
              </button>
            ))}
          </div>
          <button onClick={() => { setDeco(false); toast('숲속 쉼터가 새롭게 꾸며졌어요'); }} className="mt-5 w-full rounded-2xl bg-sage-600 text-white font-extrabold py-4 btn3d">적용하기</button>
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
  useEffect(() => { setDark && setDark(phase !== 'summary'); if (phase !== 'call') return; const t = setInterval(() => setSec((s) => s + 1), 1000); return () => clearInterval(t); }, [phase]);

  const toggleMic = () => {
    if (think) return;
    if (!mic) { setMic(true); return; }
    setMic(false); setThink(true); setAnswered((a) => a + 1);
    setTimeout(() => { setThink(false); setQi((q) => Math.min(q + 1, IV_Q.length - 1)); }, 1400);
  };

  if (phase === 'summary') return <InterviewSummary answered={Math.max(answered, 1)} dur={sec} onClose={onClose} onRetry={() => { setPhase('call'); setQi(0); setSec(0); setAnswered(0); setShare(null); }} />;

  if (phase === 'connect') return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center text-white zoom-in" style={{ background: 'radial-gradient(120% 80% at 50% 30%,#4A4440,#24201D)' }}>
      <div className="text-[12px] font-bold text-white/60 flex items-center gap-1.5"><Video size={14} />Northwind Labs 면접실</div>
      <div className="mt-6 flex items-end gap-3">
        <div className="flex flex-col items-center"><div className="w-[118px] h-[118px] rounded-[30px] overflow-hidden" style={{ background: 'linear-gradient(180deg,#F3E6CF,#E5D3B3)' }}><Cat who="me" view="bust" size={118} /></div><span className="mt-2 text-[12.5px] font-bold">나 · 지우</span></div>
        <span className="mb-16 text-[15px] font-black text-[#F2CC72]">VS</span>
        <div className="flex flex-col items-center"><div className="w-[118px] h-[118px] rounded-[30px] overflow-hidden" style={{ background: 'linear-gradient(180deg,#E9E2EF,#CFC6D9)' }}><Cat who="npc" view="bust" size={118} /></div><span className="mt-2 text-[12.5px] font-bold">Oliver Grey</span></div>
      </div>
      <div className="mt-8 flex items-center gap-2 text-[13px] font-bold text-white/80">면접관을 연결하는 중<span className="dot">·</span><span className="dot" style={{ animationDelay: '150ms' }}>·</span><span className="dot" style={{ animationDelay: '300ms' }}>·</span></div>
      <button onClick={onClose} className="mt-6 rounded-full bg-white/10 px-4 py-2 text-[12px] font-bold">취소</button>
    </div>
  );
  return (
    <div className="absolute inset-0 z-50 bg-[#1C1A18] text-white flex flex-col fade-in">
      {/* top bar */}
      <div className="pt-12 px-4 pb-3 flex items-center justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-white/60"><Shield size={12} />종단간 암호화 · Northwind Labs</div>
          <div className="text-[14.5px] font-extrabold truncate">Product Designer · 1차 화상 면접</div>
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
              {accent === 'US' ? '🇺🇸 미국 억양 (General American)' : '🇬🇧 영국 억양 (Received Pronunciation)'}<RotateCcw size={12} className="opacity-60" />
            </button>
            {!think && <div className="mt-3"><Wave n={14} color="bg-[#B9D3C2]" h="h-5" /></div>}
          </div>
        ) : (
          <div className="absolute inset-0 p-4 flex flex-col">
            <div className="flex items-center gap-2 text-[12px] font-bold text-[#B9D3C2]"><MonitorUp size={14} />지우님이 화면을 공유하고 있어요</div>
            <div className="mt-3 flex-1 rounded-2xl bg-[#FBF7EF] text-bark-700 p-4 overflow-hidden">
              {share === 'resume' ? (
                <>
                  <div className="text-[16px] font-extrabold">Jiwoo Kim</div>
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
            <button onClick={() => setShare(null)} className="mt-3 self-center rounded-full bg-[#FF5A4E] px-4 py-2 text-[12px] font-extrabold">공유 중지</button>
          </div>
        )}

        {/* captions */}
        {cc && !share && (
          <div className="absolute left-3 right-[118px] bottom-3 rounded-2xl bg-black/55 backdrop-blur px-3 py-2.5">
            <div className="text-[10px] font-extrabold text-[#B9D3C2] mb-0.5">{think ? '답변 분석 중…' : `Q${qi + 1} · Oliver`}</div>
            <div className="text-[12.5px] leading-snug font-semibold">{think ? 'Great, thank you. Let me note that down…' : IV_Q[qi]}</div>
            {mic && <div className="mt-1.5 text-[11.5px] text-white/70 italic">“{IV_TRANS[qi]}”</div>}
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
            {mic ? <Mic size={10} className="text-[#7EE08A]" /> : <MicOff size={10} className="text-[#FF8A80]" />}나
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
            <span className="text-[10.5px] font-bold text-white/70">자막</span>
          </button>
          <button onClick={toggleMic} className="flex flex-col items-center gap-1.5">
            <span className={`w-[68px] h-[68px] rounded-full grid place-items-center transition ${mic ? 'bg-[#7EE08A] text-[#1C1A18] scale-105' : 'bg-white/15'}`}>
              {mic ? <Mic size={28} /> : <MicOff size={26} />}
            </span>
            <span className="text-[10.5px] font-bold text-white/70">{mic ? '답변 완료' : think ? '분석 중' : '답변하기'}</span>
          </button>
          <button onClick={() => setMenu(true)} className="flex flex-col items-center gap-1.5 w-[64px]">
            <span className={`w-12 h-12 rounded-full grid place-items-center ${share ? 'bg-[#B9D3C2] text-[#1C1A18]' : 'bg-white/10'}`}><MonitorUp size={20} /></span>
            <span className="text-[10.5px] font-bold text-white/70 leading-tight text-center">이력서·포폴<br />공유</span>
          </button>
          <button onClick={() => { setPhase('summary'); onDone && onDone(); }} className="flex flex-col items-center gap-1.5 w-[64px]">
            <span className="w-12 h-12 rounded-full grid place-items-center bg-[#D9675A]"><PhoneOff size={20} /></span>
            <span className="text-[10.5px] font-bold text-white/70">면접 종료</span>
          </button>
        </div>
      </div>

      {menu && (
        <div className="absolute inset-0 z-10 flex flex-col justify-end">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMenu(false)} />
          <div className="relative rounded-t-[28px] bg-[#2A2622] p-5 pb-8 slide-up">
            <div className="text-[16px] font-extrabold">무엇을 공유할까요?</div>
            <p className="text-[12px] text-white/55 mt-0.5">면접관에게 화면이 실시간으로 표시돼요.</p>
            {[{ id: 'resume', t: 'Resume_JiwooKim_2026.pdf', s: '이력서 · 2페이지' }, { id: 'portfolio', t: 'Portfolio_CaseStudies.pdf', s: '포트폴리오 · 14페이지' }].map((f) => (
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

function InterviewSummary({ answered, dur, onClose, onRetry }) {
  const star = [
    { k: 'S', t: 'Situation', d: '프로젝트 배경을 명확히 설명했어요', ok: true },
    { k: 'T', t: 'Task', d: '본인의 역할(리드 디자이너)이 분명했어요', ok: true },
    { k: 'A', t: 'Action', d: '구체적인 행동 3가지를 순서대로 말했어요', ok: true },
    { k: 'R', t: 'Result', d: '수치 결과가 빠졌어요 → “activation 23% 상승”처럼 말해 보세요', ok: false },
  ];
  const fixes = [
    { b: "I'm very passion about building tools.", a: "I'm passionate about building tools.", n: 'passion(명사) → passionate(형용사)' },
    { b: 'We finished it fastly.', a: 'We delivered it ahead of schedule.', n: '비즈니스에선 deliver / ahead of schedule이 자연스러워요' },
    { b: 'I did many things for the project.', a: 'I led cross-functional initiatives that cut drop-off by 41%.', n: '모호한 표현 대신 역할 + 수치' },
  ];
  const score = 78, C = 2 * Math.PI * 34;
  return (
    <div className="absolute inset-0 z-50 bg-cream flex flex-col fade-in">
      <div className="pt-12 px-5 pb-3 flex items-center justify-between">
        <button onClick={onClose} className="w-10 h-10 rounded-full bg-white grid place-items-center card3d"><ChevronLeft size={20} className="text-bark-700" /></button>
        <span className="text-[15px] font-extrabold text-bark-700">면접 리포트</span><span className="w-10" />
      </div>
      <div className="flex-1 overflow-y-auto px-5 pb-8">
        <div className="rounded-[26px] bg-sage-600 text-white p-5 flex items-center gap-4">
          <svg width="84" height="84" viewBox="0 0 84 84" className="shrink-0">
            <circle cx="42" cy="42" r="34" stroke="rgba(255,255,255,.2)" strokeWidth="9" fill="none" />
            <circle cx="42" cy="42" r="34" stroke="#F6D27A" strokeWidth="9" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - score / 100)} transform="rotate(-90 42 42)" />
            <text x="42" y="48" textAnchor="middle" fill="white" fontSize="20" fontWeight="800">{score}</text>
          </svg>
          <div>
            <div className="text-[12px] font-bold text-white/70">Northwind Labs · Product Designer</div>
            <div className="text-[18px] font-extrabold leading-snug mt-0.5">논리 구조는 탄탄해요.<br />결과를 수치로 말해 보세요!</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-3">
          {[['답변', `${answered}개`], ['면접 시간', fmt(dur)], ['필러워드', 'um ×7']].map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-white p-3 text-center card3d"><div className="text-[11px] font-bold text-bark-400">{k}</div><div className="text-[16px] font-extrabold text-bark-700 mt-0.5">{v}</div></div>
          ))}
        </div>

        <h3 className="mt-5 text-[15px] font-extrabold text-bark-700">STAR 기법 체크리스트</h3>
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

        <h3 className="mt-5 text-[15px] font-extrabold text-bark-700">비즈니스 표현 교정</h3>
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
          <button onClick={onRetry} className="flex-1 rounded-2xl bg-white text-bark-700 font-extrabold py-4 card3d flex items-center justify-center gap-1.5 btn3d"><RotateCcw size={16} />다시 연습</button>
          <button onClick={onClose} className="flex-[1.4] rounded-2xl bg-sage-600 text-white font-extrabold py-4 btn3d">내 방으로</button>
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
    name: 'Mia', role: 'Maple Café 바리스타', e: '👩🏽‍🍳', accent: '🇬🇧 British', bg: 'linear-gradient(135deg,#F7E3D5,#E9C4AA)',
    hello: "Morning, love! The usual flat white, or fancy trying our new maple latte?",
    replies: [
      "Lovely choice! Would you like that to have in or to take away?",
      "Brilliant. By the way, how was your weekend? Get up to anything fun?",
      "Oh, that sounds proper relaxing. Your English is getting so natural, you know!",
    ],
    user: ["Hmm, I want a maple latte, please.", "To have in. It's so cozy here.", "I went hiking with my friends on Saturday."],
    tips: ["💡 I want → I'd like 가 주문할 때 더 공손해요", null, "💡 hiking 대신 went on a hike 도 자연스러워요"],
  },
  leo: {
    name: 'Leo', role: '윌로우 강의 낚시꾼', e: '🧔🏻‍♂️', accent: '🇺🇸 American', bg: 'linear-gradient(135deg,#EDF3EA,#B9D3C2)',
    hello: "Hey there, neighbor! Fish are really biting today. Wanna hear about the one that got away?",
    replies: [
      "Ha! So I'm standing on the dock, right, and this huge trout just yanks my line.",
      "Exactly! I was like, no way. Have you ever been fishing?",
      "You should totally come by the river. I'll show you the ropes.",
    ],
    user: ["Of course! Tell me about it.", "Wow, that's crazy. What did you do?", "Not really, but I want to try someday."],
    tips: [null, "💡 crazy 대신 wild! 도 원어민이 자주 써요", "💡 show you the ropes = 요령을 알려주다"],
  },
};

/* ---------- custom SVG art (no system emoji on the map) ---------- */
/* ---------- original cottagecore critters (custom SVG) ---------- */
/* ---------- storybook cats (custom SVG) ---------- */
/* ---------- original mochi residents (custom SVG) ---------- */
const OL = { stroke: '#6D584B', strokeWidth: 2.8, strokeLinecap: 'round', strokeLinejoin: 'round' };
const TH = { stroke: '#6D584B', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
const INK = '#5E4A3E';
const BLUSH = '#F6BFC0';
const MOCHI = 'M50 22 C 74 22, 87 42, 88.5 63 C 90 81, 76 90, 50 90 C 24 90, 10 81, 11.5 63 C 13 42, 26 22, 50 22 Z';
const OutfitCtx = React.createContext('hamster');
const OUTFITS = [
  { id: 'hamster', name: '햄찌떡', note: '기본' },
  { id: 'bee', name: '꿀벌떡', note: '보유' },
  { id: 'sheep', name: '양털떡', note: '보유' },
  { id: 'peach', name: '복숭아떡', note: '보유' },
];

function MFace({ y = 58, beak, stern, glasses, big }) {
  const ex = big ? 9 : 8;
  return (<g>
    <ellipse cx={50 - ex - 7} cy={y + 4} rx="5" ry="3.2" fill={BLUSH} opacity=".75" />
    <ellipse cx={50 + ex + 7} cy={y + 4} rx="5" ry="3.2" fill={BLUSH} opacity=".75" />
    {stern ? <><path d={`M${50 - ex - 2.5} ${y} h5 M${50 + ex - 2.5} ${y} h5`} stroke={INK} strokeWidth="2.2" strokeLinecap="round" /></>
      : <><circle cx={50 - ex} cy={y} r="2" fill={INK} /><circle cx={50 + ex} cy={y} r="2" fill={INK} /></>}
    {beak ? <path d={`M47.5 ${y + 1} L52.5 ${y + 1} L50 ${y + 4.2} Z`} fill="#F2C46D" {...TH} strokeWidth="1.5" />
      : <path d={`M48 ${y + 1.6} q2 2.4 4 0`} fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />}
    {glasses && <g fill="#fff" fillOpacity=".3" stroke="#6D584B" strokeWidth="1.7"><path d={`M${50 - ex - 5.5} ${y + 1.5} a5.5 4.5 0 0 0 11 0Z`} /><path d={`M${50 + ex - 5.5} ${y + 1.5} a5.5 4.5 0 0 0 11 0Z`} /><path d={`M${50 - ex + 5.5} ${y + 1.5} h${2 * ex - 11}`} fill="none" /></g>}
  </g>);
}
const Nubs = ({ f }) => (<g><path d="M14 66 q-5 2 -4 7" fill="none" {...TH} /><path d="M86 66 q5 2 4 7" fill="none" {...TH} /></g>);

function MochiArt({ who, kind, mood }) {
  if (who === 'mia') return (<g className="squish">
    <path d="M80 78 C 98 76, 100 50, 86 42 C 78 38, 72 46, 78 52 C 84 58, 80 66, 76 70 Z" fill="#E2C29C" {...OL} />
    <path d="M84 47 C 90 50, 92 60, 87 68" fill="none" stroke="#F1DDC2" strokeWidth="3" strokeLinecap="round" />
    <path d="M27 33 C 22 22, 30 15, 38 24" fill="#EBD3B3" {...OL} /><path d="M62 24 C 70 15, 78 22, 73 33" fill="#EBD3B3" {...OL} />
    <path d={MOCHI} fill="#EBD3B3" {...OL} />
    <path d="M30 74 Q50 68 70 74 L 72 86 Q50 92 28 86 Z" fill="#B9D3C2" {...TH} />
    <path d="M45 77 h10" stroke="#6D584B" strokeWidth="1.6" strokeLinecap="round" />
    <ellipse cx="50" cy="63" rx="15" ry="11" fill="#F8EBDA" />
    <MFace y={57} />
    <g transform="rotate(-14 36 30)"><path d="M24 31 C 24 22, 46 20, 48 29 Z" fill="#9C7A5F" {...TH} /><circle cx="36" cy="21" r="2.4" fill="#9C7A5F" {...TH} strokeWidth="1.5" /></g>
    <ellipse cx="66" cy="34" rx="3.6" ry="2.6" fill="#8E6A4F" {...TH} strokeWidth="1.4" transform="rotate(-25 66 34)" />
    <Nubs />
  </g>);
  if (who === 'leo') return (<g className="squish">
    <circle cx="35" cy="28" r="9.5" fill="#CFE6C2" {...OL} /><circle cx="65" cy="28" r="9.5" fill="#CFE6C2" {...OL} />
    <path d={MOCHI} fill="#CFE6C2" {...OL} />
    <circle cx="35" cy="28" r="4.6" fill="#fff" /><circle cx="65" cy="28" r="4.6" fill="#fff" />
    <circle cx="35.5" cy="28.6" r="2" fill={INK} /><circle cx="65.5" cy="28.6" r="2" fill={INK} />
    <path d="M28 70 Q50 82 72 70 L 69 77 Q50 88 31 77 Z" fill="#A9C7E3" {...TH} />
    <path d="M60 76 l6 9 l-9 -2 Z" fill="#A9C7E3" {...TH} strokeWidth="1.6" />
    {[[30, 46], [70, 47], [26, 56]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.6" fill="#B2D3A2" />)}
    <MFace y={56} big />
    <path d="M44 58 q6 5 12 0" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
    <Nubs />
  </g>);
  if (who === 'npc') return (<g className="squish">
    <path d="M14 58 L 9 50 L 18 47 L 15 37 L 25 37 L 25 27 L 35 30 L 38 20 L 46 26 L 51 17 L 57 25 L 64 19 L 67 29 L 76 26 L 76 36 L 86 38 L 82 47 L 91 51 L 86 58 Z" fill="#C9B6A3" {...OL} />
    <path d={MOCHI} fill="#C9B6A3" {...OL} />
    <path d="M22 62 C 22 44, 34 38, 50 38 C 66 38, 78 44, 78 62 C 78 78, 66 86, 50 86 C 34 86, 22 78, 22 62 Z" fill="#F7EBDB" />
    <path d="M30 36 l3 4 M42 31 l1 4 M58 31 l-1 4 M70 36 l-3 4" stroke="#A8927D" strokeWidth="1.6" strokeLinecap="round" />
    <MFace y={56} stern={mood === 'stern'} glasses />
    <ellipse cx="50" cy="51" rx="2.6" ry="2" fill={INK} />
    <path d="M41 76 L50 73 L59 76 L50 79 Z" fill="#fff" {...TH} strokeWidth="1.5" />
    <path d="M48 77 h4 l1.4 2.4 -3.4 8 -3.4 -8 Z" fill="#7F9CC0" {...TH} strokeWidth="1.5" />
    <Nubs />
  </g>);
  /* 나 — four switchable mochi */
  if (kind === 'bee') return (<g className="squish">
    <ellipse cx="22" cy="40" rx="10" ry="7" fill="#fff" fillOpacity=".85" {...TH} transform="rotate(-30 22 40)" />
    <ellipse cx="78" cy="40" rx="10" ry="7" fill="#fff" fillOpacity=".85" {...TH} transform="rotate(30 78 40)" />
    <path d="M42 24 C 40 16, 36 13, 32 12" fill="none" {...TH} /><circle cx="31" cy="12" r="2.8" fill="#6D584B" />
    <path d="M58 24 C 60 16, 64 13, 68 12" fill="none" {...TH} /><circle cx="69" cy="12" r="2.8" fill="#6D584B" />
    <path d={MOCHI} fill="#FBE7A1" {...OL} />
    <defs><clipPath id="mochiClip"><path d={MOCHI} /></clipPath></defs>
    <g clipPath="url(#mochiClip)"><path d="M0 69 Q50 78 100 69 V77 Q50 86 0 77 Z" fill="#D8B88C" /><path d="M0 83 Q50 92 100 83 V100 H0 Z" fill="#D8B88C" /></g>
    <path d={MOCHI} fill="none" {...OL} />
    <MFace y={56} />
    <Nubs />
  </g>);
  if (kind === 'sheep') return (<g className="squish">
    <ellipse cx="13" cy="54" rx="8" ry="4.5" fill="#E9DDD6" {...TH} transform="rotate(-18 13 54)" />
    <ellipse cx="87" cy="54" rx="8" ry="4.5" fill="#E9DDD6" {...TH} transform="rotate(18 87 54)" />
    <path d={MOCHI} fill="#ECE5F4" {...OL} />
    {[[30, 30, 8], [40, 24, 9], [52, 22, 9], [63, 25, 8.5], [72, 32, 7.5], [24, 40, 6.5], [77, 42, 6]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#F6F2FA" {...TH} />)}
    <path d="M26 44 C 30 36, 70 36, 75 45" fill="#F6F2FA" />
    <MFace y={58} />
    <Nubs />
  </g>);
  if (kind === 'peach') return (<g className="squish">
    <path d="M50 22 C 50 14, 56 9, 63 9 C 62 16, 57 20, 50 22 Z" fill="#B9D8A6" {...TH} />
    <path d="M50 24 C 44 15, 35 14, 31 17 C 34 23, 43 25, 50 24 Z" fill="#CBE3B9" {...TH} />
    <path d="M50 24 C 76 22, 88 42, 88.5 63 C 90 81, 76 90, 50 90 C 24 90, 10 81, 11.5 63 C 13 42, 24 22, 50 24 Z" fill="#FBD9CF" {...OL} />
    <path d="M50 26 C 44 34, 44 42, 47 48" fill="none" stroke="#EDB7A8" strokeWidth="2.2" strokeLinecap="round" />
    <ellipse cx="68" cy="40" rx="7" ry="4" fill="#fff" opacity=".45" transform="rotate(-30 68 40)" />
    <MFace y={60} />
    <Nubs />
  </g>);
  /* hamster (default) */
  return (<g className="squish">
    <circle cx="29" cy="30" r="7" fill="#F5CDAE" {...OL} /><circle cx="71" cy="30" r="7" fill="#F5CDAE" {...OL} />
    <circle cx="29" cy="30" r="3" fill={BLUSH} /><circle cx="71" cy="30" r="3" fill={BLUSH} />
    <path d={MOCHI} fill="#FFFDF8" {...OL} />
    <path d="M28 30 C 36 24, 64 24, 72 30 C 66 42, 58 44, 50 44 C 42 44, 34 42, 28 30 Z" fill="#F5CDAE" />
    <path d={MOCHI} fill="none" {...OL} />
    <MFace y={58} />
    <path d="M48.6 61.6 h2.8 v2.2 h-2.8 Z" fill="#fff" stroke="#6D584B" strokeWidth="1" />
    <Nubs />
  </g>);
}

const VB = { full: '0 4 100 96', bust: '4 6 92 92', face: '10 12 80 80' };
function Cat({ who = 'me', outfit, mood, view = 'full', size = 100, className = '', style }) {
  const ctx = React.useContext(OutfitCtx);
  const usePortrait = view !== 'full' || who !== 'me';
  const src = usePortrait
    ? (CATSOUP_ART.avatars[who] || CATSOUP_ART.avatars.me)
    : CATSOUP_ART.kiki;

  if (usePortrait) {
    return (
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className={`inline-block shrink-0 object-contain ${className}`}
        style={{ width: size, height: size, ...style }}
      />
    );
  }

  const h = size * 0.96;
  return (
    <span className={`relative inline-block shrink-0 ${className}`} style={{ width: size, height: h, ...style }} aria-hidden="true">
      <img
        src={CATSOUP_ART.kiki}
        alt=""
        loading="lazy"
        className="absolute max-w-none object-contain"
        style={{ width: size * 2.2, height: 'auto', left: '50%', top: '32%', transform: 'translate(-50%,-50%)' }}
      />
      {((outfit || ctx) === 'bee') && <span className="absolute -top-1 right-0 text-[18px] drop-shadow">🐝</span>}
      {((outfit || ctx) === 'sheep') && <span className="absolute -top-1 right-0 text-[18px] drop-shadow">☁️</span>}
      {((outfit || ctx) === 'peach') && <span className="absolute -top-1 right-0 text-[18px] drop-shadow">🍑</span>}
    </span>
  );
}
const Critter = ({ who, view, size, className, style }) => <Cat who={who} view={view} size={size} className={className} style={style} />;
const AV_BG = { me: '#FFF4E3', mia: '#F6E9DA', leo: '#E9F2E2', npc: '#EAE6F1' };
function Avatar({ id, size = 40 }) {
  return (
    <span className="relative inline-block rounded-full overflow-hidden shrink-0" style={{ width: size, height: size, background: AV_BG[id] || '#FFF4E3' }}>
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
function Island({ id, x, y, label, c, d, top = '#A8DB8E', onClick }) {
  return (
    <div className="absolute z-[2]" style={{ left: x, top: y, transform: 'translate(-50%,-62%)' }}>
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
    <button onClick={onClick} className="absolute z-[3]" style={{ left: x, top: y, transform: 'translate(-50%,-100%)' }} aria-label={id === 'npc' ? '광장 극장 지배인' : `${RESIDENTS[id].name}와 대화하기`}>
      <span className="relative flex flex-col items-center">
        {bubble ? <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-2xl bg-white px-2.5 py-1 text-[11px] font-black text-bark-700 shadow-[0_2px_0_#E6D7BE] pop">{SAY[id]}<span className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 rotate-45 bg-white" /></span>
          : <span className="absolute -top-4 right-0 w-5 h-5 rounded-full bg-clay border-2 border-white grid place-items-center text-[10px] text-white font-black">!</span>}
        <span className="float block"><Cat who={id} size={size} /></span>
        <span className="-mt-1 rounded-full bg-[#6B5B50] text-white text-[10px] font-black px-2 py-[1px]">{id === 'npc' ? 'Dr. Bristle' : RESIDENTS[id].name}</span>
      </span>
    </button>
  );
}

function VillageMap({ onPlace, onResident }) {
  const W = 370, H = 754;
  const [say, setSay] = useState(null);
  const greet = (id, then) => { if (say) return; setSay(id); setTimeout(() => { setSay(null); then(); }, 750); };
  return (
    <div className="absolute inset-0 overflow-hidden paper" style={{ backgroundColor: '#F5E6C8' }}>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,#D9E5C5 0%,#A9C17F 48%,#8DA96B 100%)' }}>
        <img
          src={CATSOUP_ART.village}
          alt="고양이와 스프의 숲속 마을 배경"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: '50% 49%', filter: 'saturate(.9) brightness(1.02)' }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(225,239,207,.20),rgba(133,166,93,.12) 48%,rgba(91,123,65,.25))' }} />
        <img src={CATSOUP_ART.forestStrip} alt="" className="absolute top-[-18px] left-0 w-full h-[180px] object-cover object-top opacity-85 pointer-events-none" />
        <img src={CATSOUP_ART.tree} alt="" className="absolute left-[-42px] bottom-[84px] w-[150px] opacity-90 pointer-events-none" />
        <img src={CATSOUP_ART.foliage} alt="" className="absolute right-[-66px] bottom-[78px] w-[165px] opacity-90 pointer-events-none" />
        <div className="absolute left-0 right-0 bottom-0 h-[108px]" style={{ background: 'linear-gradient(180deg,rgba(137,164,90,0),rgba(111,143,70,.38))' }} />
      </div>

      <Island id="cafe" x={92} y={318} label="Maple Café" c="#F29A4A" d="#D0782C" onClick={() => onPlace('cafe')} />
      <Island id="forest" x={300} y={262} label="속삭이는 숲" c="#A4744A" d="#80562F" top="#9BD488" onClick={() => onPlace('forest')} />
      <Island id="theater" x={96} y={512} label="광장 극장" c="#E5804A" d="#BD5F2D" top="#B4DE98" onClick={() => onPlace('theater')} />
      <Island id="river" x={302} y={520} label="윌로우 강가" c="#7FA48E" d="#5E7F6B" top="#A3D98F" onClick={() => onPlace('river')} />

 <div className="absolute z-[3] pointer-events-none" style={{ left: 112, top: 452, transform: 'translate(-50%,-100%)' }}>
        <div className="relative flex flex-col items-center">
          <span className="mb-0.5 rounded-full bg-[#E8907F] text-white text-[10px] font-black px-2 py-[2px] shadow-[0_2px_0_#C9725F]">나</span>
          <span className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 w-12 h-4 rounded-[50%] border-2 border-[#E8907F] here-ring" />
          <Critter who="me" size={40} />
        </div>
      </div>
      <IslandCat id="mia" x={42} y={338} size={46} bubble={say === 'mia'} onClick={() => greet('mia', () => onResident('mia'))} />
      <IslandCat id="leo" x={340} y={534} size={46} bubble={say === 'leo'} onClick={() => greet('leo', () => onResident('leo'))} />
      <IslandCat id="npc" x={150} y={526} size={46} bubble={say === 'npc'} onClick={() => greet('npc', () => onPlace('theater'))} />

      <Cloud className="absolute top-[150px] drift-slow opacity-95 z-[4] pointer-events-none" style={{ left: 150 }} />
      <Cloud className="absolute top-[372px] drift-slow opacity-90 z-[4] pointer-events-none scale-75" style={{ left: -10, animationDelay: '-6s' }} />

      <div className="absolute inset-x-0 bottom-[96px] flex justify-center z-[4] pointer-events-none">
        <span className="rounded-full bg-[#6B5B50]/85 text-white text-[12px] font-bold px-3.5 py-1.5">섬이나 주민을 톡 눌러 보세요</span>
      </div>
    </div>
  );
}

const QUESTS = [
  { t: '주민 Mia와 5분 대화하기', d: true, r: 20 },
  { t: '오픽 콤보 1세트 완료', d: true, r: 30 },
  { t: '해외 기업 화상 면접 1회', d: false, r: 50 },
  { t: '깜빡이 복습 10단어', d: false, r: 20 },
];
function QuestList() {
  return (
    <div className="space-y-2">
      {QUESTS.map((q) => (
        <div key={q.t} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 card3d">
          {q.d ? <CheckCircle2 size={21} className="text-sage-500 shrink-0" fill="#EDF3EA" /> : <Circle size={21} className="text-sand-300 shrink-0" />}
          <span className={`flex-1 text-[13.5px] font-bold ${q.d ? 'text-bark-400 line-through' : 'text-bark-700'}`}>{q.t}</span>
          <Pill className="bg-[#FBEFCF] text-[#A87A20]"><CoinIcon s={12} />+{q.r}</Pill>
        </div>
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

function Village({ coins, addCoins, addVocab, toast }) {
  const now = useClock();
  const [chat, setChat] = useState(null);
  const [place, setPlace] = useState(null);
  const [fish, setFish] = useState(false);
  const [mail, setMail] = useState(false);
  const [quest, setQuest] = useState(false);
  const [unread, setUnread] = useState(true);
  const hh = now.getHours(), mm = String(now.getMinutes()).padStart(2, '0');
  const timeStr = `${hh < 12 ? '오전' : '오후'} ${((hh + 11) % 12) + 1}:${mm}`;
  const onPlace = (id) => (id === 'river' ? setFish(true) : setPlace(id));
  return (
    <div className="absolute inset-0">
      <VillageMap onPlace={onPlace} onResident={setChat} />
      {/* HUD */}
      <div className="absolute left-3 top-[52px] z-10 flex flex-col items-start gap-2.5">
        <div className="flex gap-2">
          <span className={hudChip}><span className="relative"><span className="block rounded-full ring-2 ring-[#F2CC72]"><Avatar id="me" size={30} /></span><span className="absolute -bottom-1 -right-1.5 rounded-full bg-[#E8907F] border-2 border-white text-white text-[8px] font-black px-1 leading-[11px]">Lv</span></span>14</span>
          <span className={hudChip}><CoinIcon s={22} /><span className="tabular-nums">{coins.toLocaleString()}</span></span>
        </div>
        <span className={hudChip}><span className="w-7 h-7 rounded-full bg-[#FBEFCF] grid place-items-center"><SunIcon /></span>맑음 18° · {timeStr}</span>
      </div>
      <div className="absolute right-3 top-[52px] z-10 flex flex-col gap-3">
        <button onClick={() => { setMail(true); setUnread(false); }} className={hudBtn} aria-label="우체통">
          <MailboxIcon />
          {unread && <Acorn size={24} className="absolute -left-3 -bottom-1 bob" />}
          {unread && <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#E8907F] border-2 border-white text-white text-[10px] font-black grid place-items-center ping-dot">1</span>}
        </button>
        <button onClick={() => setQuest(true)} className={hudBtn} aria-label="오늘의 퀘스트">
          <QuestIcon />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-[#7FA48E] text-white text-[9px] font-black px-1.5 leading-[14px]">2/4</span>
        </button>
      </div>

      {chat && <ChatSheet id={chat} onClose={() => setChat(null)} />}
      {fish && <FishingModal onClose={() => setFish(false)} addVocab={addVocab} addCoins={addCoins} toast={toast} />}
      {mail && <LetterSheet onClose={() => setMail(false)} addCoins={addCoins} toast={toast} />}
      {quest && (
        <Sheet open onClose={() => setQuest(false)}>
          <div className="px-5 pt-1 pb-8">
            <h3 className="text-[19px] font-black text-bark-700">오늘의 퀘스트</h3>
            <p className="text-[12.5px] text-bark-400 font-bold mb-4">2 / 4 완료 · 모두 끝내면 보너스 50 코인</p>
            <QuestList />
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
            <button onClick={() => { const w = PLACE_INFO[place].who; setPlace(null); w ? setChat(w) : toast('오늘 밤 8시 광장 극장 공연이 예약됐어요'); }} className="mt-5 w-full rounded-2xl bg-sage-600 text-white font-extrabold py-4 btn3d">{PLACE_INFO[place].cta}</button>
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
  const box = useRef(null);
  useEffect(() => { box.current && (box.current.scrollTop = box.current.scrollHeight); }, [msgs, typing, live]);
  useEffect(() => {
    if (!rec) return;
    const full = r.user[turn % r.user.length]; let i = 0;
    const t = setInterval(() => { i += 2; setLive(full.slice(0, i)); if (i >= full.length) clearInterval(t); }, 70);
    return () => clearInterval(t);
  }, [rec]);

  const reply = (text) => {
    const tip = r.tips[turn % r.tips.length];
    setMsgs((m) => [...m, { me: true, t: text, tip }]);
    setTyping(true);
    setTimeout(() => { setTyping(false); setMsgs((m) => [...m, { me: false, t: r.replies[turn % r.replies.length] }]); setTurn((x) => x + 1); }, 1300);
  };
  const toggleRec = () => {
    if (typing) return;
    if (!rec) { setLive(''); setRec(true); return; }
    setRec(false); reply(r.user[turn % r.user.length]); setLive('');
  };
  return (
    <Sheet open onClose={onClose} tall>
      <div className="px-5 pt-1 pb-3 flex items-center gap-3 border-b border-sand-100">
        <span className="w-12 h-12 rounded-full overflow-hidden shadow-[0_3px_0_#E6D7BE]"><Avatar id={id} size={48} /></span>
        <div className="flex-1">
          <div className="flex items-center gap-1.5"><span className="text-[16px] font-extrabold text-bark-700">{r.name}</span><Pill className="bg-sand-100 text-bark-500">{r.accent}</Pill></div>
          <div className="text-[12px] text-bark-400 font-bold flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-[#5FBF6B]" />{r.role} · 대화 중</div>
        </div>
        <span className="w-9" />
      </div>
      <div ref={box} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {msgs.map((m, i) => (
          <div key={i} className={`flex flex-col ${m.me ? 'items-end' : 'items-start'} fade-in`}>
            <div className={`max-w-[80%] px-4 py-2.5 text-[13.5px] leading-snug font-semibold ${m.me ? 'bg-sage-600 text-white rounded-[20px] rounded-br-md' : 'bg-white text-bark-700 rounded-[20px] rounded-bl-md card3d'}`}>{m.t}</div>
            {!m.me && <button className="mt-1 ml-1 flex items-center gap-1 text-[11px] font-bold text-bark-400"><Volume2 size={12} />다시 듣기 · 해석</button>}
            {m.tip && <div className="mt-1.5 max-w-[85%] text-[11.5px] font-bold text-[#8A6A1E] bg-[#FBEFCF] rounded-xl px-2.5 py-1.5">{m.tip}</div>}
          </div>
        ))}
        {typing && <div className="flex gap-1 bg-white rounded-[20px] rounded-bl-md px-4 py-3.5 w-fit card3d">{[0, 1, 2].map((i) => <span key={i} className="w-1.5 h-1.5 rounded-full bg-bark-400 dot" style={{ animationDelay: `${i * 150}ms` }} />)}</div>}
        {rec && live && <div className="flex justify-end"><div className="max-w-[80%] px-4 py-2.5 text-[13.5px] rounded-[20px] rounded-br-md border-2 border-dashed border-sage-400 text-sage-700 font-semibold">{live}<span className="caret">|</span></div></div>}
      </div>
      <div className="px-4 pt-2 pb-7 border-t border-sand-100 bg-cream">
        <div className="flex justify-center mb-3">
          <div className="flex rounded-full bg-sand-100 p-1 text-[12px] font-extrabold">
            {[['voice', '음성', <Mic size={13} />], ['text', '텍스트', <Keyboard size={13} />]].map(([k, l, ic]) => (
              <button key={k} onClick={() => setMode(k)} className={`flex items-center gap-1 rounded-full px-4 py-1.5 ${mode === k ? 'bg-white text-bark-700 card3d' : 'text-bark-400'}`}>{ic}{l}</button>
            ))}
          </div>
        </div>
        {mode === 'voice' ? (
          <div className="flex flex-col items-center">
            <div className="h-9 flex items-center">{rec ? <Wave n={30} color="bg-sage-500" h="h-9" /> : <span className="text-[12px] font-bold text-bark-400">{typing ? `${r.name}가 말하는 중…` : '마이크를 눌러 자유롭게 말해 보세요'}</span>}</div>
            <button onClick={toggleRec} className={`relative mt-2 w-[68px] h-[68px] rounded-full grid place-items-center text-white transition ${rec ? 'bg-clay rec-ring' : 'bg-sage-600'}`}>
              {rec ? <Square size={22} fill="white" /> : <Mic size={28} />}
            </button>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); if (txt.trim() && !typing) { reply(txt.trim()); setTxt(''); } }} className="flex items-center gap-2">
            <input value={txt} onChange={(e) => setTxt(e.target.value)} placeholder={`${r.name}에게 영어로 답장…`} className="flex-1 rounded-2xl bg-white px-4 py-3.5 text-[16px] text-bark-700 outline-none focus:ring-2 ring-sage-300" />
            <button className="w-12 h-12 rounded-2xl bg-sage-600 text-white grid place-items-center"><Send size={18} /></button>
          </form>
        )}
      </div>
    </Sheet>
  );
}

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
    clear(); setRes(null); setSaved(false); setPhase('waiting');
    timers.current.push(setTimeout(() => {
      setPhase('bite');
      timers.current.push(setTimeout(() => { setMissMsg('물고기가 도망갔어요… 조금 더 빨리 탭해 보세요!'); setPhase('miss'); }, 2600));
    }, 1600 + Math.random() * 2000));
  };
  const tap = () => {
    if (phase === 'waiting') { clear(); setMissMsg('너무 일찍 당겼어요! 찌가 쑥 들어갈 때까지 기다려요.'); setPhase('miss'); return; }
    if (phase !== 'bite') return;
    clear();
    const p = posRef.current;
    if (p >= 36 && p <= 64) {
      const isBottle = Math.random() < 0.45;
      const r = isBottle ? { type: 'bottle', ...pick(BOTTLES) } : { type: 'fish', ...pick(FISHES) };
      setRes(r); setPhase('result'); setLog((l) => l + 1);
      if (!isBottle) addCoins(r.coin);
    } else { setMissMsg(p < 36 ? '살짝 빨랐어요! 초록 구간에서 탭하세요.' : '살짝 늦었어요! 초록 구간에서 탭하세요.'); setPhase('miss'); }
  };

  return (<P>
    <div className="absolute inset-0 z-50 pointer-events-auto flex flex-col fade-in" style={{ background: 'linear-gradient(180deg,#FFF1D6 0%,#F8E2BC 36%,#A8D2CE 36%,#8CC1BB 100%)' }}>
      <div className="pt-12 px-4 flex items-center justify-between relative z-10">
        <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/85 grid place-items-center shadow"><X size={18} className="text-bark-700" /></button>
        <div className="rounded-full bg-white/85 px-3 py-1.5 text-[12.5px] font-extrabold text-bark-700 shadow">🎣 윌로우 강가 · 오늘 {log}마리</div>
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
        {phase === 'waiting' && <div className="absolute inset-x-0 top-[38%] text-center text-[13px] font-extrabold text-white drop-shadow">입질을 기다리는 중… <span className="dot inline-block">·</span><span className="dot inline-block" style={{ animationDelay: '150ms' }}>·</span><span className="dot inline-block" style={{ animationDelay: '300ms' }}>·</span></div>}
      </div>

      {/* bottom panel */}
      <div className="relative z-10 rounded-t-[30px] bg-cream px-5 pt-5 pb-8 min-h-[230px]">
        {phase === 'idle' && (
          <div className="text-center">
            <div className="text-[17px] font-extrabold text-bark-700">오늘은 뭐가 낚일까요?</div>
            <p className="text-[12.5px] text-bark-400 mt-1">물고기는 코인을, <b className="text-sage-600">유리병 편지</b>는 원어민 슬랭을 줘요.</p>
            <button onClick={cast} className="mt-5 w-full rounded-2xl bg-sage-600 text-white font-extrabold py-4 flex items-center justify-center gap-2 btn3d"><Waves size={18} />찌 던지기</button>
          </div>
        )}
        {(phase === 'waiting' || phase === 'bite') && (
          <div className="text-center">
            <div className="text-[15px] font-extrabold text-bark-700">{phase === 'bite' ? '지금! 마커가 초록 구간일 때 탭!' : '찌가 쑥 들어가면 탭하세요'}</div>
            <div className="relative mt-4 h-5 rounded-full bg-sand-200 overflow-hidden">
              <div className="absolute inset-y-0 left-[36%] w-[28%] bg-sage-400" />
              {phase === 'bite' && <div className="absolute -top-0.5 w-1.5 h-6 rounded-full bg-bark-700" style={{ left: `calc(${pos}% - 3px)` }} />}
            </div>
            <button onClick={tap} className={`mt-5 w-full rounded-2xl font-extrabold py-4 ${phase === 'bite' ? 'bg-clay text-white pop' : 'bg-sand-200 text-bark-500'} btn3d`}>{phase === 'bite' ? '지금 당겨!' : '기다리는 중…'}</button>
          </div>
        )}
        {phase === 'miss' && (
          <div className="text-center">
            <div className="text-[36px]">💨</div>
            <div className="text-[15px] font-extrabold text-bark-700 mt-1">{missMsg}</div>
            <button onClick={cast} className="mt-5 w-full rounded-2xl bg-sage-600 text-white font-extrabold py-4 btn3d">다시 던지기</button>
          </div>
        )}
        {phase === 'result' && res && res.type === 'fish' && (
          <div className="relative text-center pop">
            <Acorn size={34} className="absolute left-2 top-0 bob" /><Acorn size={26} className="absolute right-4 top-6 bob" style={{ animationDelay: '-1s' }} />
            <div className="text-[56px] leading-none">{res.e}</div>
            <div className="text-[19px] font-extrabold text-bark-700 mt-2">{res.en}</div>
            <div className="text-[12.5px] text-bark-400 font-bold">{res.ko} · {res.rare}</div>
            <Pill className="mt-2 bg-[#FBEFCF] text-[#A87A20]"><Coins size={12} />+{res.coin} 코인</Pill>
            <button onClick={cast} className="mt-4 w-full rounded-2xl bg-sage-600 text-white font-extrabold py-4 btn3d">한 번 더 던지기</button>
          </div>
        )}
        {phase === 'result' && res && res.type === 'bottle' && (
          <div className="pop">
            <div className="flex items-center gap-2"><span className="text-[30px]">🍾</span><Acorn size={28} className="bob order-last ml-auto" /><div><div className="text-[12px] font-extrabold text-sage-600">유리병 편지를 건졌어요!</div><div className="text-[11px] text-bark-400 font-bold">From {res.from}</div></div></div>
            <div className="mt-3 rounded-[22px] p-4 border border-sand-200" style={{ background: 'repeating-linear-gradient(180deg,#FFFDF8 0 25px,#F1E8D8 25px 26px)' }}>
              <div className="flex items-baseline gap-2"><span className="text-[21px] font-extrabold text-bark-700">{res.slang}</span><span className="text-[11.5px] font-bold text-bark-400">{res.pos}</span></div>
              <div className="text-[13.5px] font-bold text-sage-700 mt-1">{res.mean}</div>
              <div className="text-[13px] italic text-bark-500 mt-2 leading-snug">“{res.ex}”</div>
            </div>
            <div className="flex gap-2 mt-3">
              <button onClick={cast} className="flex-1 rounded-2xl bg-white text-bark-700 font-extrabold py-3.5 card3d btn3d">다시 던지기</button>
              <button disabled={saved} onClick={() => { addVocab({ word: res.slang, pos: res.pos, mean: res.mean, ex: res.ex, status: 'bottle', src: '유리병', stars: 3 }); setSaved(true); toast('단어 박물관 「유리병 수집」에 저장했어요 🍾'); }}
                className={`flex-[1.3] rounded-2xl font-extrabold py-3.5 flex items-center justify-center gap-1.5 ${saved ? 'bg-sage-100 text-sage-600' : 'bg-sage-600 text-white'} btn3d`}>
                {saved ? <><Check size={16} />저장됨</> : <><Bookmark size={16} />단어장 저장</>}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  </P>);
}

function LetterSheet({ onClose, addCoins, toast }) {
  const [txt, setTxt] = useState('');
  const [checked, setChecked] = useState(false);
  const sample = 'Dear Mia, Last weekend I go to the Han river with my friend. We eat chicken and watched the sunset. It was so relax.';
  return (
    <Sheet open onClose={onClose} tall>
      <div className="px-5 pt-1 pb-8 overflow-y-auto flex-1">
        <h3 className="text-[18px] font-extrabold text-bark-700 flex items-center gap-2"><Mail size={18} className="text-clay" />우체통</h3>
        <p className="text-[12px] text-bark-400 font-bold">새 편지 1통 · 답장하면 영작 첨삭을 받아요</p>
        <div className="mt-4 rounded-[22px] p-5 border border-sand-200 rotate-[-0.6deg]" style={{ background: 'repeating-linear-gradient(180deg,#FFFDF8 0 27px,#F1E8D8 27px 28px)' }}>
          <div className="text-[12px] font-extrabold text-clay">From. Mia at Maple Café ☕</div>
          <p className="text-[13.5px] text-bark-700 leading-[28px] mt-1 font-semibold">Dear Jiwoo,<br />The maple trees outside the café have gone all golden! I spent Sunday baking cinnamon rolls. What did <i>you</i> get up to last weekend? Write back soon!<br />— Mia x</p>
        </div>
        <textarea value={txt} onChange={(e) => { setTxt(e.target.value); setChecked(false); }} placeholder="Dear Mia, ..." rows={4}
          className="mt-4 w-full rounded-2xl bg-white p-4 text-[16px] text-bark-700 outline-none focus:ring-2 ring-sage-300 resize-none" />
        <div className="flex gap-2 mt-2">
          <button onClick={() => setTxt(sample)} className="rounded-2xl bg-sand-100 text-bark-500 font-bold text-[12.5px] px-3 py-3">예시 넣기</button>
          <button onClick={() => { if (!txt.trim()) setTxt(sample); setChecked(true); }} className="flex-1 rounded-2xl bg-bark-700 text-cream font-extrabold py-3 flex items-center justify-center gap-1.5 btn3d"><Sparkles size={15} />AI 첨삭 받기</button>
        </div>
        {checked && (
          <div className="mt-4 rounded-[22px] bg-white p-4 card3d fade-in">
            <div className="text-[12px] font-extrabold text-sage-600">첨삭 결과 · 3곳 수정</div>
            <p className="text-[13.5px] leading-relaxed text-bark-700 mt-2">
              Dear Mia, Last weekend I <s className="text-clay">go</s> <b className="text-sage-700 bg-sage-100 rounded px-0.5">went</b> to the Han River with my friend. We <s className="text-clay">eat</s> <b className="text-sage-700 bg-sage-100 rounded px-0.5">had</b> chicken and watched the sunset. It was so <s className="text-clay">relax</s> <b className="text-sage-700 bg-sage-100 rounded px-0.5">relaxing</b>.
            </p>
            <div className="mt-3 text-[11.5px] font-bold text-[#8A6A1E] bg-[#FBEFCF] rounded-xl px-3 py-2">💡 과거 이야기는 시제를 맞춰요. 음식은 eat보다 have가 자연스러워요.</div>
            <button onClick={() => { addCoins(20); toast('편지를 보냈어요! +20 코인 💌'); onClose(); }} className="mt-3 w-full rounded-2xl bg-sage-600 text-white font-extrabold py-3.5 btn3d">고친 문장으로 답장 보내기</button>
          </div>
        )}
      </div>
    </Sheet>
  );
}

const PLACE_INFO = {
  cafe: { t: 'Maple Café', i: '☕', d: '바리스타 Mia가 운영하는 아늑한 카페. 주문, 스몰토크, 날씨 이야기를 연습해요.', scene: '오늘의 상황: 메뉴에 없는 음료 주문하기', ph: ["I'd like a…", 'Could I get…', 'to have in / to take away'], cta: 'Mia에게 주문하기', who: 'mia' },
  forest: { t: '속삭이는 숲', i: '🌲', d: '새소리와 함께 원어민 팟캐스트를 듣는 리스닝 산책로. 들은 내용을 Leo에게 요약해요.', scene: '오늘의 에피소드: “Why we love autumn walks” (4분)', ph: ['The speaker said…', 'In a nutshell,', 'What struck me was…'], cta: 'Leo와 산책하며 요약하기', who: 'leo' },
  theater: { t: '광장 극장', i: '🎭', d: '영화 명장면을 따라 말하는 섀도잉 무대. 밤 8시엔 주민들과 함께 공연해요.', scene: '오늘 밤 공연: 로맨틱 코미디 카페 장면 (2분)', ph: ['억양 따라하기', '연음 연습', '감정 살리기'], cta: '섀도잉 공연 예약', who: null },
};

/* =========================================================
   3. DOWNTOWN
   ========================================================= */
const OPIC_Q = [
  { n: 7, combo: 2, topic: '여행 (Travel)', text: 'You indicated in the survey that you enjoy traveling. Tell me about a memorable trip you took recently. Where did you go and what made it special?' },
  { n: 8, combo: 3, topic: '여행 (Travel)', text: 'Describe a problem you experienced while traveling and how you dealt with it, in as much detail as possible.' },
  { n: 9, combo: 1, topic: '카페 (Cafés)', text: 'Tell me about a café you often visit. What does it look like, and what do you usually do there?' },
  { n: 10, combo: 2, topic: '카페 (Cafés)', text: 'How has the café culture in your country changed over the years?' },
];

function Opic() {
  const [qi, setQi] = useState(0);
  const [left, setLeft] = useState(38 * 60 + 42);
  const [listens, setListens] = useState(2);
  const [playing, setPlaying] = useState(false);
  const [rec, setRec] = useState('idle');
  const [rsec, setRsec] = useState(0);
  const [showText, setShowText] = useState(false);
  const q = OPIC_Q[qi];
  useEffect(() => { const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000); return () => clearInterval(t); }, []);
  useEffect(() => { if (rec !== 'rec') return; const t = setInterval(() => setRsec((s) => s + 1), 1000); return () => clearInterval(t); }, [rec]);
  const listen = () => { if (!listens || playing) return; setListens((l) => l - 1); setPlaying(true); setTimeout(() => setPlaying(false), 3200); };
  const next = () => { setQi((i) => (i + 1) % OPIC_Q.length); setListens(2); setRec('idle'); setRsec(0); setShowText(false); };
  return (
    <div className="mt-4">
      <div className="rounded-[24px] bg-white p-4 card3d">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2"><span className="w-9 h-9 rounded-xl bg-[#FBEFCF] grid place-items-center"><GraduationCap size={18} className="text-[#A87A20]" /></span>
            <div><div className="text-[13.5px] font-extrabold text-bark-700">OPIc 실전 모의고사</div><div className="text-[11px] font-bold text-bark-400">목표 등급 IH · 난이도 5-5</div></div></div>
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
            <div className="text-[13px] font-extrabold text-bark-700">Dr. Bristle · 질문 출제자</div>
            <div className="text-[11.5px] font-bold text-bark-400">주제: {q.topic}</div>
          </div>
          {playing && <Wave n={10} color="bg-sage-500" h="h-5" />}
        </div>
        <div className="mt-3 relative rounded-2xl bg-sand-50 p-3.5">
          <p className={`text-[13px] leading-relaxed text-bark-700 font-semibold transition ${showText ? '' : 'blur-[5px] select-none'}`}>{q.text}</p>
          {!showText && <button onClick={() => setShowText(true)} className="absolute inset-0 grid place-items-center"><span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11.5px] font-extrabold text-bark-500 card3d"><Eye size={13} />연습 모드: 질문 텍스트 보기</span></button>}
        </div>
        <button onClick={listen} disabled={!listens && !playing} className={`mt-3 w-full rounded-2xl py-3 font-extrabold text-[13.5px] flex items-center justify-center gap-2 ${listens || playing ? 'bg-sage-100 text-sage-700' : 'bg-sand-100 text-bark-400'} btn3d`}>
          {playing ? <><Volume2 size={16} className="animate-pulse" />질문 재생 중…</> : <><Play size={15} fill="currentColor" />질문 듣기 ({listens}/2회 남음)</>}
        </button>
      </div>

      <div className="mt-5 flex flex-col items-center">
        <div className="text-[12px] font-bold text-bark-400 mb-3">{rec === 'idle' ? '버튼을 눌러 답변 녹음을 시작하세요 · 권장 1–2분' : rec === 'rec' ? '녹음 중 · 다시 누르면 답변이 제출돼요' : '답변이 저장됐어요'}</div>
        <button onClick={() => (rec === 'idle' ? setRec('rec') : rec === 'rec' ? setRec('done') : null)}
          className={`relative w-[132px] h-[132px] rounded-full grid place-items-center text-white transition ${rec === 'rec' ? 'bg-clay rec-ring' : rec === 'done' ? 'bg-sage-500' : 'bg-bark-700 shadow-[0_14px_30px_-10px_rgba(74,63,53,.6)]'}`}>
          {rec === 'rec' ? <div className="flex flex-col items-center"><Square size={30} fill="white" /><span className="mt-1.5 text-[15px] font-extrabold tabular-nums">{fmt(rsec)}</span></div>
            : rec === 'done' ? <div className="flex flex-col items-center"><Check size={40} /><span className="text-[12px] font-extrabold mt-1">{fmt(rsec)} 답변</span></div>
              : <div className="flex flex-col items-center"><Mic size={42} /><span className="text-[12.5px] font-extrabold mt-1">녹음 시작</span></div>}
        </button>
        {rec === 'rec' && <div className="mt-4"><Wave n={28} color="bg-clay" h="h-7" /></div>}
        {rec === 'rec' && <div className="mt-3 w-full h-1.5 rounded-full bg-sand-100 overflow-hidden"><div className="h-full bg-clay transition-all" style={{ width: `${Math.min(100, (rsec / 120) * 100)}%` }} /></div>}
        <button onClick={next} disabled={rec !== 'done'} className={`mt-5 w-full rounded-2xl py-4 font-extrabold flex items-center justify-center gap-1.5 ${rec === 'done' ? 'bg-sage-600 text-white' : 'bg-sand-100 text-bark-400'} btn3d`}>다음 문제 <ChevronRight size={18} /></button>
      </div>
    </div>
  );
}

const EMB = {
  kind: ["Good morning! What brings you to the United States?", "Lovely. Which school will you be attending?", "And how will you be funding your studies?", "Great. What are your plans after you graduate?"],
  press: ["Purpose of your trip. Keep it brief.", "Why this school? There are plenty of programs in Korea.", "Prove you can actually afford this.", "What guarantees you'll return home?"],
};
const DOCS = [
  { id: 'inv', t: '초청장', en: 'Invitation Letter', i: <Mail size={18} />, c: '#F7E3D5', kind: 'Thank you. The host institution looks legitimate.', press: 'Hm. Anyone can get a letter. Moving on.' },
  { id: 'bank', t: '재정증명서', en: 'Bank Statement', i: <Landmark size={18} />, c: '#EDF3EA', kind: 'I see—your funds look sufficient for the program.', press: 'Where did this large deposit come from last month?' },
  { id: 'adm', t: '입학허가서', en: 'I-20 / Admission', i: <GraduationCap size={18} />, c: '#FBEFCF', kind: 'Perfect, your I-20 is all in order.', press: 'Fine. Your SEVIS fee is paid, I assume.' },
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
  const answer = () => {
    if (rec || answeredAll) return;
    setRec(true);
    setTimeout(() => { setRec(false); setLine(null); setQi((q) => q + 1); }, 1800);
  };
  const submit = (d) => { if (sub.includes(d.id)) return; setSub((s) => [...s, d.id]); setLine(d[mode]); };
  const reset = () => { setQi(0); setSub([]); setLine(null); setApproved(false); };
  const say = line || (answeredAll ? (sub.length < 3 ? 'Please slide the remaining documents under the window.' : 'Alright, give me one moment…') : EMB[mode][qi]);
  return (
    <div className="mt-4">
      <div className="flex items-center justify-between">
        <div className="flex rounded-full bg-white p-1 card3d text-[12.5px] font-extrabold">
          <button onClick={() => setMode('kind')} className={`flex items-center gap-1 rounded-full px-3.5 py-2 ${!press ? 'bg-sage-500 text-white' : 'text-bark-400'}`}><Heart size={13} />친절 모드</button>
          <button onClick={() => setMode('press')} className={`flex items-center gap-1 rounded-full px-3.5 py-2 ${press ? 'bg-clay text-white' : 'text-bark-400'}`}><Zap size={13} />압박 모드</button>
        </div>
        <span className="text-[11.5px] font-bold text-bark-400">F-1 학생비자 · 질문 {Math.min(qi + 1, 4)}/4</span>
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
          <div className={`text-[10px] font-extrabold ${press ? 'text-clay' : 'text-sage-600'}`}>{press ? 'Officer · 단호한 톤' : 'Officer · 따뜻한 톤'}</div>
          <div className="text-[13px] font-bold text-bark-700 leading-snug">{say}</div>
        </div>
        {/* counter */}
        <div className="absolute inset-x-0 bottom-0 h-[64px] bg-[#A88A68] flex items-center px-4 gap-2">
          <div className="h-3 w-24 rounded-full bg-[#7C6146] mx-auto absolute left-1/2 -translate-x-1/2 top-2" />
          <div className="flex -space-x-5 mt-2">
            {sub.map((id, i) => { const d = DOCS.find((x) => x.id === id); return <div key={id} className="w-12 h-9 rounded-md shadow border border-white/60 slide-in grid place-items-center text-bark-700" style={{ background: d.c, transform: `rotate(${(i - 1) * 7}deg)` }}>{d.i}</div>; })}
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="text-[10.5px] font-extrabold text-white/80">긴장도</span>
            <div className="w-16 h-2 rounded-full bg-black/20 overflow-hidden"><div className={`h-full rounded-full ${press ? 'bg-[#FF8A6A] w-[78%]' : 'bg-[#B9D3C2] w-[28%]'}`} /></div>
          </div>
        </div>
        {approved && (
          <div className="absolute inset-0 bg-bark-900/35 grid place-items-center fade-in">
            <div className="stamp rounded-[50%] border-[5px] border-[#2F7D4F] text-[#2F7D4F] bg-white/90 w-[180px] h-[120px] flex flex-col items-center justify-center rotate-[-12deg]">
              <div className="text-[26px] font-black tracking-wider">APPROVED</div>
              <div className="text-[11px] font-extrabold">F-1 STUDENT · {press ? '압박 면접 통과' : '2026.12.13'}</div>
            </div>
          </div>
        )}
      </div>

      <button onClick={approved ? reset : answer} disabled={!approved && answeredAll}
        className={`mt-3 w-full rounded-2xl py-3.5 font-extrabold flex items-center justify-center gap-2 ${approved ? 'bg-bark-700 text-cream' : answeredAll ? 'bg-sand-100 text-bark-400' : rec ? 'bg-clay text-white' : 'bg-sage-600 text-white'} btn3d`}>
        {approved ? <><RotateCcw size={16} />다른 영사와 다시 연습</> : rec ? <><Wave n={12} color="bg-white" h="h-4" />답변 중…</> : answeredAll ? '모든 질문에 답했어요' : <><Mic size={17} />영어로 답변하기</>}
      </button>

      <div className="mt-4 rounded-[24px] bg-white p-4 card3d">
        <div className="flex items-center justify-between"><span className="text-[14px] font-extrabold text-bark-700">서류 트레이</span><span className="text-[11.5px] font-bold text-bark-400">눌러서 창구로 제출 · {sub.length}/3</span></div>
        <div className="grid grid-cols-3 gap-2 mt-3">
          {DOCS.map((d) => {
            const done = sub.includes(d.id);
            return (
              <button key={d.id} onClick={() => submit(d)} disabled={done} className={`relative rounded-2xl p-2.5 text-left transition ${done ? 'opacity-45' : 'hover:-translate-y-0.5 active:scale-95'}`} style={{ background: d.c }}>
                <div className="absolute right-2 top-2 w-5 h-5 rounded-full bg-white/70 grid place-items-center">{done ? <Check size={12} className="text-sage-600" /> : <Plus size={12} className="text-bark-500" />}</div>
                <div className="w-8 h-8 rounded-xl bg-white/70 grid place-items-center text-bark-700">{d.i}</div>
                <div className="text-[12.5px] font-extrabold text-bark-700 mt-2">{d.t}</div>
                <div className="text-[10px] font-bold text-bark-500 leading-tight">{done ? '제출됨' : d.en}</div>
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
      <p className="text-[12px] text-bark-400 font-bold">다운타운 · 실전 시뮬레이션 존</p>
      <h1 className="text-[22px] font-extrabold text-bark-700 leading-tight mt-0.5">오늘도 실전처럼, 차분하게</h1>
      <div className="mt-4 grid grid-cols-2 rounded-2xl bg-sand-100 p-1">
        {[['opic', 'OPIc 시험장', <GraduationCap size={15} />], ['emb', '대사관 인터뷰', <Landmark size={15} />]].map(([k, l, i]) => (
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
  { word: 'resilient', pos: 'adj.', mean: '회복력 있는, 탄력적인', ex: 'Small businesses proved remarkably resilient this year.' },
  { word: 'leverage', pos: 'v.', mean: '(자원을) 활용하다', ex: 'We can leverage AI to personalize lessons.' },
  { word: 'stakeholder', pos: 'n.', mean: '이해관계자', ex: 'All stakeholders signed off on the new plan.' },
  { word: 'streamline', pos: 'v.', mean: '간소화하다, 효율화하다', ex: 'The update streamlines the checkout process.' },
  { word: 'unprecedented', pos: 'adj.', mean: '전례 없는', ex: 'Demand reached unprecedented levels in Q3.' },
];
const POS_COLOR = { 'n.': '#D7E6DA', 'v.': '#F3D9C4', 'adj.': '#FBEFCF', 'adv.': '#DDF3F1', idiom: '#E6DDF0', slang: '#E6DDF0', 'phr.': '#F1E8D8' };

function OcrModal({ onClose, addMany }) {
  const [phase, setPhase] = useState('pick');
  const [img, setImg] = useState(null);
  const [prog, setProg] = useState(0);
  const [sel, setSel] = useState(OCR_WORDS.map(() => true));
  const start = (url) => {
    setImg(url); setPhase('scan'); setProg(0);
    let p = 0; const t = setInterval(() => { p += 4; setProg(p); if (p >= 100) { clearInterval(t); setTimeout(() => setPhase('result'), 300); } }, 90);
  };
  const step = prog < 40 ? '텍스트 영역 인식 중…' : prog < 75 ? '핵심 단어 추출 중…' : '품사·뜻·예문 생성 중…';
  const n = sel.filter(Boolean).length;
  return (<P>
    <div className="absolute inset-0 z-50 pointer-events-auto bg-cream flex flex-col fade-in">
      <div className="pt-12 px-5 pb-3 flex items-center justify-between">
        <button onClick={onClose} className="w-10 h-10 rounded-full bg-white grid place-items-center card3d"><X size={18} className="text-bark-700" /></button>
        <span className="text-[15px] font-extrabold text-bark-700">사진으로 단어 등록</span><span className="w-10" />
      </div>
      <div className="flex-1 overflow-y-auto px-5 pb-8">
        {phase === 'pick' && (
          <>
            <label className="mt-2 flex flex-col items-center justify-center h-[260px] rounded-[26px] border-2 border-dashed border-sage-300 bg-sage-100/60 cursor-pointer">
              <span className="w-16 h-16 rounded-2xl bg-white grid place-items-center card3d"><ImagePlus size={28} className="text-sage-600" /></span>
              <span className="mt-3 text-[15px] font-extrabold text-bark-700">사진을 선택하거나 끌어다 놓기</span>
              <span className="mt-1 text-[12px] font-bold text-bark-400">책, 신문, 메뉴판, 표지판 모두 OK</span>
              <input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files && e.target.files[0]; if (f) start(URL.createObjectURL(f)); }} />
            </label>
            <button onClick={() => start(null)} className="mt-3 w-full rounded-2xl bg-white text-bark-700 font-extrabold py-4 card3d flex items-center justify-center gap-2 btn3d"><Camera size={17} />샘플 사진으로 체험하기</button>
            <div className="mt-5 rounded-2xl bg-white p-4 card3d">
              <div className="text-[13px] font-extrabold text-bark-700">이렇게 찍으면 더 정확해요</div>
              <ul className="mt-2 space-y-1.5 text-[12.5px] text-bark-500 font-semibold">
                <li className="flex gap-2"><Check size={15} className="text-sage-500 shrink-0" />글자가 화면의 70% 이상 차도록</li>
                <li className="flex gap-2"><Check size={15} className="text-sage-500 shrink-0" />그림자 없이 밝은 곳에서</li>
                <li className="flex gap-2"><Check size={15} className="text-sage-500 shrink-0" />모르는 단어에 형광펜을 칠하면 우선 추출</li>
              </ul>
            </div>
          </>
        )}
        {phase !== 'pick' && (
          <div className="relative mt-2 h-[230px] rounded-[24px] overflow-hidden bg-white card3d">
            {img ? <img src={img} alt="업로드한 사진" className="w-full h-full object-cover" /> : (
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
        {phase === 'result' && (
          <>
            <div className="mt-4 flex items-center justify-between"><span className="text-[15px] font-extrabold text-bark-700">추출된 단어 {OCR_WORDS.length}개</span><Pill className="bg-sage-100 text-sage-700"><Sparkles size={11} />AI 자동 생성</Pill></div>
            <div className="mt-2 space-y-2">
              {OCR_WORDS.map((w, i) => (
                <button key={w.word} onClick={() => setSel((s) => s.map((v, j) => (j === i ? !v : v)))} className={`w-full text-left rounded-2xl bg-white p-3.5 card3d border-2 fade-in ${sel[i] ? 'border-sage-400' : 'border-transparent opacity-60'}`} style={{ animationDelay: `${i * 80}ms` }}>
                  <div className="flex items-center gap-2">
                    <span className={`w-5 h-5 rounded-md grid place-items-center ${sel[i] ? 'bg-sage-500 text-white' : 'bg-sand-100'}`}>{sel[i] && <Check size={13} />}</span>
                    <span className="text-[15.5px] font-extrabold text-bark-700">{w.word}</span>
                    <span className="text-[10.5px] font-extrabold rounded-md px-1.5 py-0.5 text-bark-500" style={{ background: POS_COLOR[w.pos] }}>{w.pos}</span>
                    <span className="ml-auto text-[12.5px] font-bold text-sage-700">{w.mean}</span>
                  </div>
                  <div className="text-[12px] italic text-bark-400 mt-1.5 pl-7">“{w.ex}”</div>
                </button>
              ))}
            </div>
            <button disabled={!n} onClick={() => { addMany(OCR_WORDS.filter((_, i) => sel[i])); onClose(); }} className="mt-4 w-full rounded-2xl bg-sage-600 text-white font-extrabold py-4 disabled:opacity-50 btn3d">선택한 {n}개 박물관에 등록</button>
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
  useEffect(() => { setShow(false); if (done) return; const t = setTimeout(() => setShow(true), 1500); return () => clearTimeout(t); }, [i]);
  const go = (k) => { mark(deck[i].id, k ? 'done' : 'review'); if (k) setKnown((n) => n + 1); setI((x) => x + 1); };
  const w = deck[i];
  return (<P>
    <div className="absolute inset-0 z-50 pointer-events-auto flex flex-col fade-in" style={{ background: 'linear-gradient(180deg,#55705E,#435A4B)' }}>
      <div className="pt-12 px-5 flex items-center justify-between text-white">
        <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/10 grid place-items-center"><X size={18} /></button>
        <span className="text-[14px] font-extrabold flex items-center gap-1.5"><Zap size={15} className="text-honey" />깜빡이 복습</span>
        <span className="text-[13px] font-extrabold tabular-nums w-10 text-right">{Math.min(i + 1, deck.length)}/{deck.length}</span>
      </div>
      <div className="mx-5 mt-4 h-1.5 rounded-full bg-white/15 overflow-hidden"><div className="h-full bg-honey transition-all" style={{ width: `${(i / deck.length) * 100}%` }} /></div>
      {!done ? (
        <div className="flex-1 flex flex-col px-5 pb-8">
          <div className="flex-1 grid place-items-center">
            <div key={i} className="w-full rounded-[30px] bg-cream p-7 text-center shadow-2xl pop">
              <div className="text-[11px] font-extrabold text-bark-400">No.{String(w.id).padStart(3, '0')} · {w.src}</div>
              <div className="text-[34px] font-extrabold text-bark-700 mt-3 leading-tight">{w.word}</div>
              <div className="text-[12px] font-extrabold text-bark-400 mt-1">{w.pos}</div>
              <div className="h-[92px] mt-4">
                {show ? <div className="blink-in"><div className="text-[18px] font-extrabold text-sage-700">{w.mean}</div><div className="text-[12.5px] italic text-bark-500 mt-2 leading-snug">“{w.ex}”</div></div>
                  : <div className="flex items-center justify-center gap-1.5 text-[12.5px] font-bold text-bark-400 h-full"><Clock size={14} />떠올려 보세요… 곧 뜻이 깜빡여요</div>}
              </div>
            </div>
          </div>
          <div className="flex gap-2.5">
            <button onClick={() => go(false)} className="flex-1 rounded-2xl bg-white/10 text-white font-extrabold py-4 btn3d">헷갈려요</button>
            <button onClick={() => go(true)} className="flex-1 rounded-2xl bg-honey text-bark-900 font-extrabold py-4 btn3d">알아요!</button>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center text-white">
          <div className="text-[60px]">🌿</div>
          <div className="text-[22px] font-extrabold mt-2">{deck.length}개 중 {known}개 기억!</div>
          <p className="text-[13px] text-white/70 mt-1">헷갈린 단어는 내일 아침에 다시 깜빡여 드릴게요.</p>
          <button onClick={onClose} className="mt-6 w-full rounded-2xl bg-honey text-bark-900 font-extrabold py-4 btn3d">박물관으로 돌아가기</button>
        </div>
      )}
    </div>
  </P>);
}

function Vocab({ vocab, setVocab, toast }) {
  const [f, setF] = useState('all');
  const [ocr, setOcr] = useState(false);
  const [flash, setFlash] = useState(null);
  const [detail, setDetail] = useState(null);
  const tabs = [['all', '전체'], ['review', '복습 필요'], ['done', '암기 완료'], ['bottle', '유리병 수집']];
  const list = vocab.filter((v) => f === 'all' || v.status === f);
  const mark = (id, status) => setVocab((vs) => vs.map((v) => (v.id === id && v.status !== 'bottle' ? { ...v, status } : v)));
  const addMany = (ws) => {
    setVocab((vs) => { let id = Math.max(...vs.map((v) => v.id)) + 1; return [...ws.map((w) => ({ ...w, id: id++, status: 'review', src: 'OCR', stars: 1, fresh: true })), ...vs]; });
    toast(`${ws.length}개 단어가 박물관에 전시됐어요 🏛️`); setF('all');
  };
  const startFlash = () => { const r = vocab.filter((v) => v.status === 'review'); setFlash((r.length >= 3 ? r : vocab).slice(0, 10)); };
  const cnt = (k) => (k === 'all' ? vocab.length : vocab.filter((v) => v.status === k).length);
  return (
    <div className="px-5 pt-2 pb-5">
      <div className="flex items-end justify-between">
        <div><p className="text-[12px] text-bark-400 font-bold">나만의 단어 도감</p><h1 className="text-[22px] font-extrabold text-bark-700 leading-tight mt-0.5">단어 박물관</h1></div>
        <div className="text-right"><div className="text-[18px] font-extrabold text-bark-700 tabular-nums">{vocab.length + 116}<span className="text-[12px] text-bark-400"> / 500</span></div><div className="text-[11px] font-bold text-bark-400">수집한 단어</div></div>
      </div>
      <button onClick={() => setOcr(true)} className="relative mt-4 w-full overflow-hidden rounded-[26px] p-5 text-left text-white shadow-[0_14px_30px_-14px_rgba(63,84,58,.7)]" style={{ background: 'linear-gradient(135deg,#7FA48E,#55705E)' }}>
        <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full bg-white/10" /><div className="absolute right-10 -bottom-10 w-24 h-24 rounded-full bg-white/10" />
        <div className="relative flex items-center gap-4">
          <span className="w-14 h-14 rounded-2xl bg-white/20 grid place-items-center"><Camera size={26} /></span>
          <div className="flex-1"><div className="text-[16px] font-extrabold">사진으로 단어 자동 등록</div><div className="text-[12px] font-bold text-white/75 mt-0.5">찍기만 하면 뜻·품사·예문까지 OCR로 정리</div></div>
          <ChevronRight size={20} className="text-white/70" />
        </div>
      </button>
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
                {bottle ? <span className="text-[14px]">🍾</span> : v.fresh ? <Pill className="!px-1.5 !py-0.5 bg-honey text-bark-900 !text-[9.5px]">NEW</Pill> : <span className={`w-2 h-2 rounded-full ${v.status === 'done' ? 'bg-sage-500' : 'bg-clay'}`} />}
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
      {!list.length && <div className="mt-8 text-center text-[13px] font-bold text-bark-400">아직 전시된 단어가 없어요</div>}

      <div className="sticky bottom-4 z-20 mt-4 flex justify-end pointer-events-none"><button onClick={startFlash} className="pointer-events-auto flex items-center gap-2 rounded-full bg-honey pl-4 pr-5 py-3.5 font-extrabold text-bark-900 shadow-[0_12px_24px_-8px_rgba(168,122,32,.7)] active:scale-95 transition">
        <Zap size={18} fill="currentColor" />깜빡이 복습
      </button></div>

      {ocr && <OcrModal onClose={() => setOcr(false)} addMany={addMany} />}
      {flash && <FlashModal deck={flash} onClose={() => setFlash(null)} mark={mark} />}
      {detail && (
        <Sheet open onClose={() => setDetail(null)}>
          <div className="px-5 pt-1 pb-8">
            <div className="text-[11px] font-extrabold text-bark-400">No.{String(detail.id).padStart(3, '0')} · 출처: {detail.src}</div>
            <div className="flex items-baseline gap-2 mt-1"><span className="text-[28px] font-extrabold text-bark-700">{detail.word}</span><span className="text-[13px] font-extrabold text-bark-400">{detail.pos}</span>
              <button onClick={() => toast(`🔊 "${detail.word}"`)} className="ml-auto w-10 h-10 rounded-full bg-sage-100 grid place-items-center text-sage-700"><Volume2 size={18} /></button></div>
            <div className="text-[16px] font-extrabold text-sage-700 mt-1">{detail.mean}</div>
            <div className="mt-3 rounded-2xl bg-white p-4 text-[13.5px] italic text-bark-500 leading-relaxed card3d">“{detail.ex}”</div>
            {detail.status !== 'bottle' ? (
              <div className="flex gap-2 mt-4">
                <button onClick={() => { mark(detail.id, 'review'); setDetail(null); }} className="flex-1 rounded-2xl bg-[#FBE5DA] text-clay font-extrabold py-3.5 btn3d">복습 필요</button>
                <button onClick={() => { mark(detail.id, 'done'); setDetail(null); toast('암기 완료 도장 쾅! ✅'); }} className="flex-1 rounded-2xl bg-sage-600 text-white font-extrabold py-3.5 btn3d">암기 완료</button>
              </div>
            ) : <div className="mt-4 rounded-2xl bg-[#EAF3F6] p-3 text-[12.5px] font-bold text-[#3D6B80]">🍾 윌로우 강가에서 건진 원어민 슬랭이에요. 주민과의 대화에서 써 보세요!</div>}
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
  const days = ['월', '화', '수', '목', '금', '토', '일'];
  const mins = [42, 58, 35, 71, 64, 88, 46];
  const max = Math.max(...mins);
  const split = [['말하기', 52, '#7FA48E'], ['단어', 23, '#E8B04B'], ['듣기', 15, '#A8D2CE'], ['쓰기', 10, '#D98B6A']];
  const pron = [
    { s: '/r/ vs /l/', w: 'really · lately', v: 72 }, { s: '/θ/ · /ð/', w: 'think · though', v: 64 },
    { s: '/v/ vs /b/', w: 'very · berry', v: 81 }, { s: '단어 강세', w: 'deVElop · PHOtograph', v: 69 },
  ];
  const habits = [
    { t: '관사 누락 (a / the)', n: 23, ex: 'I went to ~~cafe~~ → I went to **a** café' },
    { t: '과거 시제 혼동', n: 14, ex: 'Yesterday I ~~go~~ → Yesterday I **went**' },
    { t: '콩글리시', n: 9, ex: '“Fighting!” → “You got this!”' },
    { t: '필러워드 과다', n: 31, ex: 'um, like → “Let me think…”로 대체' },
  ];
  const bottles = vocab.filter((v) => v.status === 'bottle').length;
  const badges = [
    { e: '🎓', t: 'OPIc 모의 IH', s: '12.08 완료', on: true }, { e: '💼', t: '화상 면접 5회', s: 'Northwind 외', on: true },
    { e: '🍾', t: '유리병 수집가', s: `${bottles}/10병`, on: bottles >= 3 }, { e: '🔥', t: '12일 연속', s: '최고 기록 갱신', on: true },
    { e: '🎭', t: '섀도잉 스타', s: '공연 3회 필요', on: false }, { e: '🏆', t: 'TOEIC Speaking', s: '잠김', on: false },
  ];
  const Md = ({ s }) => <span dangerouslySetInnerHTML={{ __html: s.replace(/~~(.+?)~~/g, '<s style="color:#D98B6A">$1</s>').replace(/\*\*(.+?)\*\*/g, '<b style="color:#55705E">$1</b>') }} />;
  return (
    <div className="px-5 pt-2 pb-8">
      <p className="text-[12px] text-bark-400 font-bold">12월 2주차 · 12.07 – 12.13</p>
      <h1 className="text-[22px] font-extrabold text-bark-700 leading-tight mt-0.5">이번 주 6시간 44분,<br />지난주보다 18% 더 말했어요</h1>

      <div className="mt-4 rounded-[24px] bg-white p-4 card3d">
        <div className="flex items-center justify-between"><span className="text-[14px] font-extrabold text-bark-700">주간 학습량</span><Pill className="bg-sage-100 text-sage-700"><TrendingUp size={12} />+18%</Pill></div>
        <div className="mt-4 flex items-end justify-between h-[130px] gap-2">
          {mins.map((m, i) => (
            <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-1.5">
              <span className={`text-[10.5px] font-extrabold tabular-nums ${i === 6 ? 'text-sage-700' : 'text-bark-400'}`}>{m}분</span>
              <div className={`w-full rounded-xl grow-up ${i === 6 ? 'bg-sage-500' : 'bg-sand-200'}`} style={{ height: `${(m / max) * 90}px`, animationDelay: `${i * 60}ms` }} />
              <span className={`text-[11.5px] font-extrabold ${i === 6 ? 'text-bark-700' : 'text-bark-400'}`}>{days[i]}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex h-2.5 rounded-full overflow-hidden">{split.map(([l, p, c]) => <div key={l} style={{ width: `${p}%`, background: c }} />)}</div>
        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">{split.map(([l, p, c]) => <span key={l} className="flex items-center gap-1 text-[11.5px] font-bold text-bark-500"><span className="w-2 h-2 rounded-full" style={{ background: c }} />{l} {p}%</span>)}</div>
      </div>

      <div className="mt-3 rounded-[24px] bg-white p-4 card3d">
        <div className="flex items-center justify-between"><span className="text-[14px] font-extrabold text-bark-700">발음 교정 리포트</span><span className="text-[11.5px] font-bold text-bark-400">평균 정확도 72%</span></div>
        <div className="mt-3 space-y-3">
          {pron.map((p) => (
            <div key={p.s}>
              <div className="flex items-center justify-between text-[12.5px]"><span className="font-extrabold text-bark-700">{p.s} <span className="font-bold text-bark-400 ml-1">{p.w}</span></span><span className={`font-extrabold tabular-nums ${p.v < 70 ? 'text-clay' : 'text-sage-700'}`}>{p.v}%</span></div>
              <div className="mt-1.5 h-2 rounded-full bg-sand-100 overflow-hidden"><div className={`h-full rounded-full ${p.v < 70 ? 'bg-clay' : 'bg-sage-500'}`} style={{ width: `${p.v}%` }} /></div>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-2xl bg-sand-50 p-3 text-[12px] font-bold text-bark-500 leading-snug">🎯 이번 주 집중 포인트: <b className="text-bark-700">th 발음</b> — 혀끝을 윗니에 살짝 대고 바람을 내보내요.</div>
      </div>

      <div className="mt-3 rounded-[24px] bg-white p-4 card3d">
        <span className="text-[14px] font-extrabold text-bark-700">자주 틀리는 영어 습관</span>
        <div className="mt-3 space-y-2">
          {habits.map((h, i) => (
            <div key={h.t} className="flex items-start gap-3 rounded-2xl bg-sand-50 p-3">
              <span className="w-7 h-7 shrink-0 rounded-lg bg-white grid place-items-center text-[12px] font-extrabold text-bark-500">{i + 1}</span>
              <div className="flex-1 min-w-0"><div className="flex items-center justify-between"><span className="text-[13px] font-extrabold text-bark-700">{h.t}</span><span className="text-[11.5px] font-extrabold text-clay tabular-nums">{h.n}회</span></div>
                <div className="text-[12px] text-bark-500 mt-0.5"><Md s={h.ex} /></div></div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 rounded-[24px] p-4 shadow-sm" style={{ background: 'linear-gradient(160deg,#738C54,#526B3D)' }}>
        <div className="flex items-center justify-between text-white"><span className="text-[14px] font-extrabold flex items-center gap-1.5"><Globe size={15} />내 여권 · 비자 스탬프</span><span className="text-[11.5px] font-bold text-white/60">{stamps.filter((s) => s.on).length}개 획득</span></div>
        <div className="mt-3 rounded-[20px] bg-[#F5EEDD] p-4 grid grid-cols-3 gap-3" style={{ backgroundImage: 'radial-gradient(#E6D9C3 1px,transparent 1px)', backgroundSize: '12px 12px' }}>
          {stamps.map((s, i) => (
            <div key={s.t} className={`aspect-square rounded-full border-[3px] border-dashed grid place-items-center text-center ${s.on ? '' : 'opacity-35 grayscale'} ${s.fresh ? 'stamp' : ''}`} style={{ borderColor: s.c, color: s.c, transform: `rotate(${[-10, 8, -4, 12, -8, 5][i % 6]}deg)` }}>
              <div><div className="text-[20px] leading-none">{s.on ? s.f : '🔒'}</div><div className="text-[9.5px] font-black mt-1 leading-tight">{s.t}</div><div className="text-[8.5px] font-bold">{s.d}</div></div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 rounded-[24px] bg-white p-4 card3d">
        <span className="text-[14px] font-extrabold text-bark-700">시험 · 도전 뱃지</span>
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

/* =========================================================
   APP SHELL
   ========================================================= */
const TI = ({ children }) => <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">{children}</svg>;
const TABS = [
  { id: 'room', l: '쉼터', I: () => <TI><path d="M3.2 10.6 L11 3.8 a1.5 1.5 0 0 1 2 0 L20.8 10.6 a1 1 0 0 1 -.7 1.8 H19 V19 a2 2 0 0 1 -2 2 H14.5 V15.5 a1.5 1.5 0 0 0 -1.5 -1.5 h-2 a1.5 1.5 0 0 0 -1.5 1.5 V21 H7 a2 2 0 0 1 -2 -2 V12.4 H3.9 a1 1 0 0 1 -.7 -1.8Z" /></TI> },
  { id: 'village', l: '마을', I: () => <TI><circle cx="12" cy="9" r="6.5" /><circle cx="7.5" cy="12.5" r="4.5" /><circle cx="16.5" cy="12.5" r="4.5" /><rect x="10.6" y="13" width="2.8" height="8.5" rx="1.4" /><path d="M5 21.5 h14" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" /></TI> },
  { id: 'downtown', l: '다운타운', I: () => <TI><path fillRule="evenodd" d="M4.5 21 V6.5 a2 2 0 0 1 2 -2 H13 a2 2 0 0 1 2 2 V9 h2.5 a2 2 0 0 1 2 2 V21Z M7.5 8 h2 v2 h-2Z M11 8 h2 v2 h-2Z M7.5 12 h2 v2 h-2Z M11 12 h2 v2 h-2Z M16 12.5 h1.7 v2 H16Z M16 16 h1.7 v2 H16Z M8.5 21 v-3.5 a1.5 1.5 0 0 1 3 0 V21Z" /><rect x="2.5" y="20" width="19" height="2" rx="1" /></TI> },
  { id: 'vocab', l: '단어 박물관', I: () => <TI><path d="M3 5.5 a1.5 1.5 0 0 1 1.7 -1.5 C7.5 4.4 9.6 5.2 11.2 6.6 V20.2 C9.6 18.9 7.3 18.1 4.4 17.8 A1.5 1.5 0 0 1 3 16.3Z" /><path d="M21 5.5 a1.5 1.5 0 0 0 -1.7 -1.5 C16.5 4.4 14.4 5.2 12.8 6.6 V20.2 C14.4 18.9 16.7 18.1 19.6 17.8 A1.5 1.5 0 0 0 21 16.3Z" /></TI> },
  { id: 'insights', l: '리포트', I: () => <TI><rect x="3" y="12" width="4.6" height="9" rx="2" /><rect x="9.7" y="6" width="4.6" height="15" rx="2" /><rect x="16.4" y="9" width="4.6" height="12" rx="2" /><circle cx="19" cy="4.2" r="2.2" /></TI> },
];
const INIT_STAMPS = [
  { f: '🇬🇧', t: 'UK VISITOR', d: '11.02', c: '#B4413C', on: true },
  { f: '🇨🇦', t: 'CANADA eTA', d: '11.20', c: '#2F6E9E', on: true },
  { f: '🇮🇪', t: 'IRELAND', d: '12.01', c: '#2F7D4F', on: true },
  { f: '🇺🇸', t: 'USA F-1', d: '대사관 통과 시', c: '#3D4F8A', on: false },
  { f: '🇦🇺', t: 'AUS WHV', d: '잠김', c: '#A87A20', on: false },
  { f: '🇳🇿', t: 'NZ WHV', d: '잠김', c: '#6B5D50', on: false },
];

function App() {
  const scale = useFit();
  const now = useClock();
  const [tab, setTab] = useState(() => { const h = location.hash.slice(1); return TABS.some((t) => t.id === h) ? h : 'village'; });
  const [coins, setCoins] = useState(1240);
  const [vocab, setVocab] = useState(INIT_VOCAB);
  const [stamps, setStamps] = useState(INIT_STAMPS);
  const [iv, setIv] = useState(false);
  const [outfit, setOutfit] = useState('hamster');
  const [dark, setDark] = useState(false);
  const [t, setT] = useState(null);
  const scroller = useRef(null);
  const tRef = useRef();
  const toast = (m) => { setT(m); clearTimeout(tRef.current); tRef.current = setTimeout(() => setT(null), 2300); };
  const addCoins = (n) => setCoins((c) => c + n);
  const addVocab = (w) => setVocab((vs) => [{ ...w, id: Math.max(...vs.map((v) => v.id)) + 1 }, ...vs]);
  const onApprove = (press) => {
    setStamps((ss) => ss.map((s) => (s.t === 'USA F-1' ? { ...s, on: true, d: '12.13', fresh: true } : s)));
    addCoins(press ? 100 : 60);
    toast(`비자 승인! 여권에 🇺🇸 스탬프가 찍혔어요 (+${press ? 100 : 60} 코인)`);
  };
  const go = (id) => { setTab(id); try { history.replaceState(null, '', '#' + id); } catch (e) { } scroller.current && (scroller.current.scrollTop = 0); };
  const clock = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;

  return (
    <OutfitCtx.Provider value={outfit}>
    <GlobalStyle />
    <div className="min-h-screen w-full flex flex-col items-center justify-center py-3" >
      <div style={{ width: 390 * scale, height: 844 * scale }}>
        <div className="relative w-[390px] h-[844px] origin-top-left" style={{ transform: `scale(${scale})` }}>
          <div className="absolute inset-0 rounded-[56px] bg-[#2B2622] shadow-[0_40px_80px_-30px_rgba(46,38,32,.6)]" />
          <div className="absolute inset-[10px] rounded-[47px] overflow-hidden bg-cream paper font-app">
            {/* status bar */}
            <div className="absolute inset-x-0 top-0 h-[46px] z-[60] flex items-center justify-between px-7 pointer-events-none">
              <span className={`text-[14px] font-extrabold ${dark ? 'text-white' : 'text-bark-900'}`}>{clock}</span>
              <span className="absolute left-1/2 -translate-x-1/2 top-[10px] w-[112px] h-[30px] rounded-full bg-black" />
              <span className={`flex items-center gap-1 ${dark ? 'text-white' : 'text-bark-900'}`}>
                <span className="flex items-end gap-[2px]">{[5, 7, 9, 11].map((h) => <span key={h} className="w-[3px] rounded-sm bg-current" style={{ height: h }} />)}</span>
                <span className="ml-1 w-[24px] h-[12px] rounded-[4px] border-[1.5px] border-current p-[1.5px]"><span className="block h-full w-[70%] rounded-[2px] bg-current" /></span>
              </span>
            </div>

            {tab === 'village' && <div className="absolute inset-x-0 top-0 bottom-[70px]"><Village coins={coins} addCoins={addCoins} addVocab={addVocab} toast={toast} /></div>}
            <div ref={scroller} className={`absolute inset-x-0 top-[46px] bottom-[88px] overflow-y-auto no-bar ${tab === 'village' ? 'hidden' : ''}`}>
              {tab === 'room' && <MyRoom openInterview={() => setIv(true)} coins={coins} addCoins={addCoins} toast={toast} outfit={outfit} setOutfit={setOutfit} />}
              {tab === 'downtown' && <Downtown onApprove={onApprove} toast={toast} />}
              {tab === 'vocab' && <Vocab vocab={vocab} setVocab={setVocab} toast={toast} />}
              {tab === 'insights' && <Insights stamps={stamps} vocab={vocab} />}
            </div>

            {/* tab bar */}
            <nav className="absolute inset-x-0 bottom-0 h-[88px] z-30 rounded-t-[22px] bg-[#78945A] flex px-1 pt-1.5 shadow-[inset_0_3px_0_rgba(255,255,255,.22),0_-6px_18px_-8px_rgba(20,80,70,.55)]">
              {TABS.map(({ id, l, I }) => {
                const on = tab === id;
                return (
                  <button key={id} onClick={() => go(id)} className="flex-1 flex flex-col items-center" aria-current={on ? 'page' : undefined}>
                    <span className={`grid place-items-center rounded-full transition-all duration-200 ${on ? 'w-[50px] h-[50px] -mt-6 bg-[#E6C36E] border-[3px] border-white shadow-[0_4px_0_#B89142,0_8px_14px_-4px_rgba(0,0,0,.3)]' : 'w-[38px] h-[38px] opacity-85'}`}><I /></span>
                    <span className={`mt-1 text-[11px] font-black whitespace-nowrap leading-none ${on ? 'rounded-full bg-[#F1D88D] text-[#6B5B50] px-2 py-[3px] shadow-[0_2px_0_#D4A94C]' : 'text-white/90 py-[3px]'}`}>{l}</span>
                  </button>
                );
              })}
              <span className="absolute bottom-[6px] left-1/2 -translate-x-1/2 w-[120px] h-[4px] rounded-full bg-white/80" />
            </nav>

            <div id="modal-root" className="absolute inset-0 z-50 pointer-events-none" />
            {iv && <InterviewModal onClose={() => { setIv(false); setDark(false); }} setDark={setDark} />}
            {t && <div className="absolute left-4 right-4 top-[54px] z-[70] rounded-2xl bg-bark-700/95 text-cream px-4 py-3 text-[13px] font-bold shadow-xl toast-in">{t}</div>}
          </div>
        </div>
      </div>
    </div>
    </OutfitCtx.Provider>
  );
}

export default App;
// 독립 실행 시: createRoot(document.getElementById('root')).render(<App />);
