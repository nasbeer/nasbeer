import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { X, MessageCircle } from 'lucide-react';
import { EMAIL } from './data';
import { CASE_BY_SLUG } from './cases';
import { DESIGN_BY_SLUG } from './designs/meta';
import { navigate } from './router';
import './guide.css';

/* A cartoon "mini Nasbeer" (generated with Higgsfield from Nasbeer's photo) that greets visitors,
   gives a guided tour, reacts to what they browse, and answers a few pre-written questions. */

const REDUCED = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const HOVER = typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;
const G = `${import.meta.env.BASE_URL}images/guide/`;

type Pose = 'wave' | 'point' | 'think' | 'thumbs' | 'laptop' | 'celebrate' | 'present' | 'run';
type Side = 'left' | 'right';
// width / height of each still pose (all exported at 560px tall)
const ASPECT: Record<Pose, number> = { wave: 264 / 560, point: 316 / 560, think: 201 / 560, thumbs: 224 / 560, run: 328 / 560, laptop: 298 / 560, celebrate: 355 / 560, present: 322 / 560 };
const SPRITES = {
  wave: { src: `${G}wave-sprite.webp`, frames: 40, cols: 10, rows: 4, fps: 12, aspect: 209 / 320, alternate: false },
  run: { src: `${G}run-sprite.webp`, frames: 27, cols: 9, rows: 3, fps: 15, aspect: 189 / 320, alternate: false },
} as const;
// poses that face/point to the right in the artwork; mirrored when he stands on the right
const DIRECTIONAL: Pose[] = ['point', 'present', 'run'];

interface Step { sel: string; side: Side; pose: Pose; text: string }
const TOUR: Step[] = [
  { sel: '.about-grid', side: 'right', pose: 'laptop', text: "That's the real me! (Hover my photo 😉) I build end to end: React & Next on the front, Node & Python on the back, React Native for mobile." },
  { sel: '.pillars', side: 'left', pose: 'think', text: 'My three superpowers: AI/ML & data science, full-stack development, and cloud & DevOps.' },
  { sel: '.feat', side: 'left', pose: 'point', text: 'My featured work! Hover a card to bring it to life, and click it for the full case study — problem, approach and what shipped.' },
  { sel: '.more-work', side: 'right', pose: 'thumbs', text: 'More projects live here. Use the filters to see only AI, Mobile, Web or Cloud work.' },
  { sel: '.acc', side: 'left', pose: 'celebrate', text: 'Career highlights — including Best Performer at Core42 in December 2024! 🏆' },
  { sel: '.tl', side: 'right', pose: 'present', text: 'My journey: from full-stack work in India, to leading teams in Dubai, to AI platform engineering at Core42.' },
  { sel: '.certs', side: 'left', pose: 'thumbs', text: 'Certifications from IBM, PMI, Coursera, HackerRank and more.' },
  { sel: '.mail', side: 'right', pose: 'wave', text: "That's the tour! Got a project in mind? Email me — I reply within 24 hours. 👋" },
];

const SECTION_TIPS: Record<string, [Pose, string]> = {
  about: ['think', "That's my story — and the three things I'm best at. 👇"],
  projects: ['point', 'Hover a featured card to make it move. Click one for the full case study!'],
  designs: ['present', 'These are my UI/UX concepts — each one is a working prototype you can tap.'],
  experience: ['laptop', '10+ years, 5 companies, a lot of shipping. 🚀'],
  certifications: ['thumbs', "A few badges I've collected along the way."],
  contact: ['wave', 'Say hi! I reply within 24 hours.'],
};

interface QA { q: string; a: string; pose: Pose; action?: 'tour' | 'work' | 'email' }
const QAS: QA[] = [
  { q: 'What do you do?', pose: 'laptop', a: "I'm a Senior Full Stack Engineer & AI specialist. I build AI products, mobile apps with React Native, and scalable backends with Node.js and Python — from idea to production." },
  { q: 'Are you available for work?', pose: 'thumbs', action: 'email', a: "Yes! I'm open to new projects — freelance, contract or remote roles. Email me and I'll reply within 24 hours." },
  { q: 'Can you add AI to my product?', pose: 'present', a: 'Absolutely — LLM features, RAG over your documents, AI copilots and multi-agent pipelines. PromptForger and Swaylo are two products where I did exactly that.' },
  { q: "What's your tech stack?", pose: 'think', a: 'React, Next.js, React Native & Expo, Node.js, Python (FastAPI, Django), PostgreSQL, MongoDB, Supabase, AWS & Azure, Docker & Kubernetes, and LLMs with RAG.' },
  { q: 'Show me your best work', pose: 'point', action: 'work', a: 'Here are my featured projects — click any card for the case study!' },
  { q: 'Where are you based?', pose: 'wave', a: "India 🇮🇳 — and I work remotely with teams worldwide. I spent four years in Dubai leading web and mobile teams." },
  { q: 'Tour your work', pose: 'present', action: 'tour', a: '' },
];

const store = {
  get(k: string) { try { return window.localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { window.localStorage.setItem(k, v); } catch { /* private mode */ } },
};


/* ---------- character renderer ---------- */
function Sprite({ kind, h }: { kind: keyof typeof SPRITES; h: number }) {
  const s = SPRITES[kind];
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0, last = 0, i = 0;
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (t - last < 1000 / s.fps) return;
      last = t;
      i = (i + 1) % s.frames;
      const el = ref.current;
      if (el) el.style.backgroundPosition = `${((i % s.cols) / (s.cols - 1)) * 100}% ${(Math.floor(i / s.cols) / (s.rows - 1)) * 100}%`;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [s]);
  return <div ref={ref} className="gd-sprite" style={{ width: h * s.aspect, height: h, backgroundImage: `url(${s.src})`, backgroundSize: `${s.cols * 100}% ${s.rows * 100}%` }} />;
}

function Character({ pose, h, flip, animated }: { pose: Pose; h: number; flip: boolean; animated: boolean }) {
  const useSprite = !REDUCED && (pose === 'run' || (pose === 'wave' && animated));
  return (
    <div className={`gd-body pose-${pose}`} style={{ transform: flip ? 'scaleX(-1)' : undefined }}>
      {useSprite
        ? <Sprite kind={pose as 'wave' | 'run'} h={h} />
        : <img src={`${G}${pose}.webp`} alt="" width={Math.round(h * ASPECT[pose])} height={h} draggable={false} />}
    </div>
  );
}

/* ---------- main guide ---------- */
type Mode = 'off' | 'intro' | 'idle' | 'say' | 'menu' | 'tour' | 'min';

export default function Guide({ page }: { page: string }) {
  const [mode, setMode] = useState<Mode>(() => (store.get('nx-guide') === 'min' ? 'min' : 'off'));
  const [pose, setPose] = useState<Pose>('wave');
  const [side, setSide] = useState<Side>('right');
  const [moving, setMoving] = useState(false);
  const [msg, setMsg] = useState<ReactNode>(null);
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState<QA | null>(null);
  const [vw, setVw] = useState(() => window.innerWidth);
  const [spot, setSpot] = useState<DOMRect | null>(null);
  const sayTimer = useRef<number>(0);
  // On the home page the scroll story already stars Nasbeer, so the floating guide waits until it ends.
  const [past, setPast] = useState(page !== 'home');
  useEffect(() => {
    if (page !== 'home') return;
    const on = () => {
      const story = document.getElementById('home');
      setPast(!story || story.getBoundingClientRect().bottom < window.innerHeight * 0.6);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [page]);
  const armed = page !== 'home' || past;
  const tipsShown = useRef(new Set<string>());
  const modeRef = useRef(mode);
  useEffect(() => { modeRef.current = mode; }, [mode]);

  const mobile = vw < 760;
  const H = mobile ? 100 : 168;
  const slot = H * 0.62; // horizontal space reserved for the widest pose
  const cx = side === 'right' ? vw - 16 - slot / 2 : 16 + slot / 2;
  const flip = side === 'right' ? DIRECTIONAL.includes(pose) && pose !== 'run' : false;

  useEffect(() => {
    const on = () => setVw(window.innerWidth);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);

  /** run to a side, then strike a pose */
  const moveTo = useCallback((to: Side, then: Pose) => {
    setSide((cur) => {
      if (cur === to || REDUCED) { setPose(then); return to; }
      setMoving(true);
      setPose('run');
      window.setTimeout(() => { setMoving(false); setPose(then); }, 1100);
      return to;
    });
  }, []);

  const say = useCallback((p: Pose, text: ReactNode, ms = 6500) => {
    window.clearTimeout(sayTimer.current);
    setPose(p);
    setMsg(text);
    setMode('say');
    if (ms) sayTimer.current = window.setTimeout(() => { if (modeRef.current === 'say') { setMode('idle'); setPose('wave'); } }, ms);
  }, []);

  /* ----- arrival ----- */
  useEffect(() => {
    // preload sprites so the first wave/run is smooth
    const pre = window.setTimeout(() => [SPRITES.wave.src, SPRITES.run.src].forEach((s) => { const i = new Image(); i.src = s; }), 600);
    const state = store.get('nx-guide');
    if (state === 'min' || !armed || modeRef.current !== 'off') return () => window.clearTimeout(pre);
    const t = window.setTimeout(() => {
      setSide('right');
      if (page !== 'home') {
        const dz = page.startsWith('design:') ? DESIGN_BY_SLUG[page.slice(7)] : undefined;
        if (dz) { say('present', <>{dz.guide}</>, 8000); return; }
        const c = CASE_BY_SLUG[page];
        if (c) say('present', <>Welcome to the <b>{c.name.split(' —')[0]}</b> case study! Scroll down to see the problem, how I built it and what shipped. 👇</>, 8000);
        else setMode('idle');
        return;
      }
      setPose('wave');
      setMode(state === 'seen' ? 'say' : 'intro');
      if (state === 'seen') {
        setMsg(<>That's how I work! 👋 Click me anytime if you have a question.</>);
        sayTimer.current = window.setTimeout(() => { if (modeRef.current === 'say') setMode('idle'); }, 5000);
      }
      store.set('nx-guide', 'seen');
    }, page === 'home' ? 500 : 900);
    return () => { window.clearTimeout(t); window.clearTimeout(pre); };
  }, [page, say, armed]);

  /* ----- tour ----- */
  const showStep = useCallback((i: number) => {
    const s = TOUR[i];
    const el = document.querySelector(s.sel) as HTMLElement | null;
    setStep(i);
    setMode('tour');
    moveTo(mobile ? 'right' : s.side, s.pose);
    if (el) {
      const r = el.getBoundingClientRect();
      const block = r.height > window.innerHeight * 0.7 ? 'start' : 'center';
      el.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block });
    }
  }, [mobile, moveTo]);

  const startTour = useCallback(() => {
    if (page !== 'home') { navigate('/'); window.setTimeout(() => showStep(0), 600); return; }
    showStep(0);
  }, [page, showStep]);

  const endTour = useCallback(() => {
    setSpot(null);
    moveTo('right', 'thumbs');
    say('thumbs', <>Enjoy exploring! Click me if you need anything.</>, 4000);
  }, [moveTo, say]);

  // spotlight follows the current step's element while scrolling
  useEffect(() => {
    if (mode !== 'tour') return;
    const el = document.querySelector(TOUR[step].sel) as HTMLElement | null;
    if (!el) return;
    let raf = 0;
    const tick = () => { setSpot(el.getBoundingClientRect()); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mode, step]);

  // keyboard: Esc closes, arrows move through the tour
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (modeRef.current === 'tour') {
        if (e.key === 'Escape') endTour();
        if (e.key === 'ArrowRight' && step < TOUR.length - 1) showStep(step + 1);
        if (e.key === 'ArrowLeft' && step > 0) showStep(step - 1);
      } else if (e.key === 'Escape' && (modeRef.current === 'menu' || modeRef.current === 'say')) setMode('idle');
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [step, endTour, showStep]);

  /* ----- explore mode: react to sections and hovered projects ----- */
  useEffect(() => {
    if (page !== 'home') return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const id = (e.target as HTMLElement).id;
        if (!e.isIntersecting || tipsShown.current.has(id) || modeRef.current !== 'idle') return;
        tipsShown.current.add(id);
        const [p, t] = SECTION_TIPS[id];
        say(p, t, 5000);
      });
    }, { threshold: 0.3 });
    Object.keys(SECTION_TIPS).forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [page, say]);

  useEffect(() => {
    if (!HOVER) return;
    let t = 0;
    let last: Element | null = null;
    const seen = new Set<Element>(); // comment on each card once per visit
    const over = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest?.('[data-guide]');
      if (card === last) return;
      last = card;
      window.clearTimeout(t);
      if (!card || seen.has(card)) return;
      t = window.setTimeout(() => {
        if (modeRef.current !== 'idle' && modeRef.current !== 'say') return;
        seen.add(card);
        say('present', card.getAttribute('data-guide'), 5500);
      }, 700);
    };
    document.addEventListener('pointerover', over);
    return () => { document.removeEventListener('pointerover', over); window.clearTimeout(t); };
  }, [say]);

  if (mode === 'off' || (!armed && mode !== 'min')) return null;
  // on phones, a concept page's prototype needs the whole width; the floating guide would cover its buttons
  if (mobile && page.startsWith('design:')) return null;

  if (mode === 'min') {
    return (
      <button type="button" className="gd-mini" aria-label="Open Nasbeer's guide" onClick={() => { store.set('nx-guide', 'seen'); setMode('idle'); setPose('wave'); }}>
        <span className="gd-face" style={{ backgroundImage: `url(${G}wave.webp)` }} />
        <span className="gd-mini-dot" />
      </button>
    );
  }

  const open = mode === 'intro' || mode === 'say' || mode === 'menu' || mode === 'tour';
  const bubbleStyle: CSSProperties = mobile
    ? { left: 12, right: 12, bottom: H + 22 }
    : side === 'right'
      ? { right: vw - cx + slot * 0.32, bottom: H * 0.5 }
      : { left: cx + slot * 0.32, bottom: H * 0.5 };

  const pad = 10;
  return (
    <div className={`gd${mobile ? ' gd-m' : ''}`}>
      {spot && mode === 'tour' && (
        <div className="gd-spot" style={{
          left: spot.left - pad, top: Math.max(spot.top - pad, 8),
          width: spot.width + pad * 2, height: Math.min(spot.bottom + pad, window.innerHeight - 8) - Math.max(spot.top - pad, 8),
        }} />
      )}

      <button
        type="button"
        className={`gd-char${moving ? ' moving' : ''}${mode === 'idle' ? ' idle' : ''}`}
        style={{ left: cx, height: H }}
        aria-label="Ask Nasbeer a question"
        onClick={() => { if (mode === 'tour') return; setAnswer(null); setMode(mode === 'menu' ? 'idle' : 'menu'); setPose('think'); }}
      >
        <Character pose={pose} h={H} flip={flip} animated={mode === 'intro' || mode === 'idle' || (mode === 'say' && pose === 'wave')} />
        <span className="gd-shadow" />
      </button>

      {open && (
        <div className={`gd-bubble side-${side}`} style={bubbleStyle} role="dialog" aria-live="polite" aria-label="Message from Nasbeer">
          {mode !== 'tour' && (
            <button type="button" className="gd-x" aria-label="Close" onClick={() => setMode('idle')}><X size={14} /></button>
          )}

          {mode === 'intro' && (
            <>
              <p><b>That's how I work!</b> 👋<br />Want a quick tour of my projects and experience, or ask me anything?</p>
              <div className="gd-acts">
                <button type="button" className="gd-btn primary" onClick={startTour}>Tour my work</button>
                <button type="button" className="gd-btn" onClick={() => { setAnswer(null); setMode('menu'); setPose('think'); }}>Ask a question</button>
              </div>
            </>
          )}

          {mode === 'say' && <p>{msg}</p>}

          {mode === 'menu' && (
            answer ? (
              <>
                <p>{answer.a}</p>
                <div className="gd-acts">
                  {answer.action === 'email' && <a className="gd-btn primary" href={`mailto:${EMAIL}?subject=${encodeURIComponent("Let's work together")}`}>Email me</a>}
                  <button type="button" className="gd-btn" onClick={() => { setAnswer(null); setPose('think'); }}>← More questions</button>
                </div>
              </>
            ) : (
              <>
                <p><b>Ask me anything</b> 🙂</p>
                <div className="gd-qs">
                  {QAS.map((qa) => (
                    <button type="button" key={qa.q} onClick={() => {
                      if (qa.action === 'tour') { startTour(); return; }
                      if (qa.action === 'work') {
                        if (page !== 'home') navigate('/#projects'); else document.getElementById('projects')?.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' });
                      }
                      setAnswer(qa); setPose(qa.pose);
                    }}>{qa.q}</button>
                  ))}
                </div>
                <button type="button" className="gd-hide" onClick={() => { store.set('nx-guide', 'min'); setMode('min'); }}>Hide the guide</button>
              </>
            )
          )}

          {mode === 'tour' && (
            <>
              <p>{TOUR[step].text}</p>
              <div className="gd-acts tour">
                <span className="gd-count">{step + 1}/{TOUR.length}</span>
                {step > 0 && <button type="button" className="gd-btn" onClick={() => showStep(step - 1)}>Back</button>}
                {step < TOUR.length - 1
                  ? <button type="button" className="gd-btn primary" onClick={() => showStep(step + 1)}>Next</button>
                  : <button type="button" className="gd-btn primary" onClick={endTour}>Finish</button>}
                <button type="button" className="gd-btn ghost" onClick={endTour}>Skip</button>
              </div>
            </>
          )}
        </div>
      )}

      {mode === 'idle' && (
        <button type="button" className="gd-ask" style={side === 'right' ? { right: 16 + slot * 0.7 } : { left: 16 + slot * 0.7 }} onClick={() => { setAnswer(null); setMode('menu'); setPose('think'); }}>
          <MessageCircle size={14} /> Ask me
        </button>
      )}
    </div>
  );
}
