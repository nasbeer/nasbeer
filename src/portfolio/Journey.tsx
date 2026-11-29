import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { ArrowDown, ArrowRight, PhoneCall } from 'lucide-react';
import { EMAIL, FEATURED } from './data';
import { linkTo } from './router';
import './journey.css';

/* Scroll-driven story: a chain of AI-generated scenes (Higgsfield: Grok Imagine keyframes,
   Kling 3.0 clips) showing how Nasbeer works, from the first client call to launch.
   Scenes are joined by transition clips whose first/last frames match the neighbouring
   scenes, and scrolling scrubs through them like one continuous camera move. */

const REDUCED = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const W = `${import.meta.env.BASE_URL}images/world/`;

interface Scene { id: string; step: string; eyebrow: string; title: ReactNode; body: ReactNode; extra?: ReactNode }
type Seg = { id: string; kind: 'scene' | 'conn'; len: number; scene?: number };

const SCENE_LEN = 1.3; // screens of scroll per scene
const CONN_LEN = 0.6; // screens of scroll per transition
const SCENE_IDS = ['s1-hello', 's2-client', 's3-requirements', 's4-plan', 's5-design', 's6-dev', 's7-demo', 's8-launch'];
// scene, transition, scene, ... (transition cN joins scene N to scene N+1)
const SEGS: Seg[] = SCENE_IDS.flatMap((id, i) => {
  const out: Seg[] = [{ id, kind: 'scene', len: SCENE_LEN, scene: i }];
  if (i < SCENE_IDS.length - 1) out.push({ id: `c${i + 1}`, kind: 'conn', len: CONN_LEN });
  return out;
});
const TOTAL = SEGS.reduce((a, s) => a + s.len, 0);
const MOBILE = typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches;

function Chips({ items }: { items: string[] }) {
  return <div className="j-chips">{items.map((t) => <span key={t}>{t}</span>)}</div>;
}

function greet() {
  const h = new Date().getHours();
  return h < 5 ? 'Hey night owl' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}

export default function Journey({ hero }: { hero: ReactNode }) {
  const featured = FEATURED.filter((p) => p.slug).slice(0, 4);
  const SCENES: Scene[] = useMemo(() => [
    { id: 's1-hello', step: 'Hello', eyebrow: `${greet()} 👋 · Open to new projects`, title: hero, body: null },
    { id: 's2-client', step: 'Listen', eyebrow: '01 · Discovery', title: <>It starts with a <em>conversation.</em></>, body: <>Before any code, I listen: who your users are, what success looks like, and what's in the way. You get a clear scope, not guesswork.</>, extra: <Chips items={['Discovery calls', 'Stakeholder interviews', 'Goals & KPIs']} /> },
    { id: 's3-requirements', step: 'Analyze', eyebrow: '02 · Requirements & analysis', title: <>Your idea, <em>decoded.</em></>, body: <>Notes become user flows, data models and priorities. I dig into the data, map the risks early, and find the simplest thing that works.</>, extra: <Chips items={['User flows', 'Data analysis', 'Risk mapping', 'Prioritisation']} /> },
    { id: 's4-plan', step: 'Plan', eyebrow: '03 · Architecture & planning', title: <>A plan you can <em>see.</em></>, body: <>System architecture, milestones and sprints with real dates — so you always know what's shipping next and why.</>, extra: <Chips items={['System design', 'Roadmap', 'Agile sprints', 'Cost estimates']} /> },
    { id: 's5-design', step: 'Design', eyebrow: '04 · UX/UI design', title: <>Designed <em>before</em> it's built.</>, body: <>Wireframes to polished, accessible UI for web and mobile, with clickable prototypes you can try on your phone.</>, extra: <Chips items={['UX research', 'UI design', 'Design systems', 'Prototypes']} /> },
    { id: 's6-dev', step: 'Build', eyebrow: '05 · Development', title: <>Then I build it — <em>all of it.</em></>, body: <>Web, mobile, backend, AI and cloud — one engineer who owns the whole stack end to end.</>, extra: <Chips items={['React · Next.js', 'React Native · Expo', 'Node.js · Python', 'LLMs · RAG · Agents', 'PostgreSQL · MongoDB', 'Docker · Kubernetes', 'AWS · Azure']} /> },
    {
      id: 's7-demo', step: 'Demo', eyebrow: '06 · Demo & feedback', title: <>Working software, <em>early.</em></>,
      body: <>You see real progress every sprint and your feedback goes straight into the next one. A few products I've shipped:</>,
      extra: (
        <div className="j-work">
          {featured.map((p) => (
            <a key={p.slug} href={`/work/${p.slug}`} onClick={linkTo(`/work/${p.slug}`)} style={{ '--h': p.h } as CSSProperties}>
              <img src={p.img} alt="" loading="lazy" />
              <span>{p.n}</span>
            </a>
          ))}
        </div>
      ),
    },
    {
      id: 's8-launch', step: 'Launch', eyebrow: '07 · Launch & beyond', title: <>Launch day. <em>Then we grow.</em></>,
      body: <>Monitoring, analytics and iteration after go-live — I stay to make it better.</>,
      extra: (
        <>
          <div className="j-stats">
            <div><b>10+</b><small>years</small></div>
            <div><b>50+</b><small>projects</small></div>
            <div><b>12+</b><small>mobile apps</small></div>
          </div>
          <div className="j-cta">
            <a className="btn primary" href={`mailto:${EMAIL}?subject=${encodeURIComponent("Let's build something")}`}><PhoneCall size={16} /> Start a project</a>
            <a className="btn ghost" href="#projects">See all my work <ArrowRight size={16} /></a>
          </div>
        </>
      ),
    },
  ], [hero, featured]);

  const segs = SEGS;
  const total = TOTAL;

  const root = useRef<HTMLDivElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const bar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0); // segment index
  const [ready, setReady] = useState<boolean[]>(() => segs.map(() => false));
  const primed = useRef<boolean[]>(segs.map(() => false));
  /** Play a tick then pause; only when that works do we swap the still poster for the video. */
  const prime = (i: number) => {
    const v = vids.current[i];
    if (!v || primed.current[i]) return;
    const p = v.play();
    if (!p) return;
    p.then(() => {
      v.pause();
      primed.current[i] = true;
      const show = () => setReady((r) => { if (r[i]) return r; const n = [...r]; n[i] = true; return n; });
      if (v.readyState >= 2) show(); else v.addEventListener('loadeddata', show, { once: true });
    }).catch(() => { /* not allowed yet: keep the poster, retry on the next tap */ });
  };

  // Load clips as blobs (instant seeking), the first segments first.
  useEffect(() => {
    if (REDUCED) return;
    let cancelled = false;
    const urls: string[] = [];
    (async () => {
      for (let i = 0; i < segs.length; i++) {
        if (cancelled) return;
        try {
          const res = await fetch(`${W}${segs[i].id}${MOBILE ? '-m' : ''}.mp4`);
          if (!res.ok || !(res.headers.get('content-type') ?? '').includes('video')) continue;
          const blob = await res.blob();
          if (cancelled) return;
          const url = URL.createObjectURL(blob);
          urls.push(url);
          const v = vids.current[i];
          if (v) {
            v.muted = true;
            v.setAttribute('muted', '');
            v.setAttribute('playsinline', '');
            v.setAttribute('webkit-playsinline', '');
            v.src = url;
            v.load();
            // iOS/WebKit only paints a frame once the video has really played. If the browser
            // refuses (Low Power Mode, data saver), keep the still poster instead of a black frame.
            prime(i);
          }
        } catch { /* keep the poster */ }
      }
    })();
    // a tap is a user gesture, which lets WebKit play videos it refused earlier
    const retry = () => vids.current.forEach((v, i) => { if (v?.src) prime(i); });
    window.addEventListener('touchend', retry, { passive: true });
    window.addEventListener('click', retry);
    return () => {
      cancelled = true;
      urls.forEach((u) => URL.revokeObjectURL(u));
      window.removeEventListener('touchend', retry);
      window.removeEventListener('click', retry);
    };
  }, [segs]);

  // Scroll → segment + local progress → video time and text state.
  useEffect(() => {
    if (REDUCED) return;
    let raf = 0;
    let cur = -1;
    const smooth = segs.map(() => 0);
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const el = root.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = el.offsetHeight - window.innerHeight;
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const p = Math.min(1, Math.max(0, -r.top / span)) * total;
      let acc = 0, idx = 0, local = 0;
      for (let i = 0; i < segs.length; i++) {
        if (p <= acc + segs[i].len || i === segs.length - 1) { idx = i; local = Math.min(1, Math.max(0, (p - acc) / segs[i].len)); break; }
        acc += segs[i].len;
      }
      if (idx !== cur) { cur = idx; setActive(idx); }
      if (bar.current) bar.current.style.transform = `scaleX(${p / total})`;

      // ease video time toward the scroll position
      smooth[idx] += (local - smooth[idx]) * 0.18;
      const v = vids.current[idx];
      if (v && primed.current[idx] && v.readyState >= 2 && v.duration) {
        const t = Math.min(v.duration - 0.05, smooth[idx] * v.duration);
        if (!v.seeking && Math.abs(v.currentTime - t) > 0.02) v.currentTime = t;
      }
      // text card of the scene
      const seg = segs[idx];
      cards.current.forEach((c, i) => {
        if (!c) return;
        let o = 0, y = 30;
        if (seg.kind === 'scene' && seg.scene === i) {
          const inn = i === 0 ? 1 : Math.min(1, local / 0.18);
          const out = i === SCENES.length - 1 ? 1 : Math.min(1, (1 - local) / 0.18);
          o = Math.min(inn, out);
          y = (1 - o) * 30;
        }
        c.style.opacity = o.toFixed(3);
        c.style.transform = `translateY(${y.toFixed(1)}px)`;
        c.style.pointerEvents = o > 0.5 ? 'auto' : 'none';
      });
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [segs, total, SCENES.length]);

  const sceneOf = (segIdx: number) => {
    const s = segs[segIdx];
    if (s.kind === 'scene') return s.scene!;
    return segs[segIdx - 1].scene!; // transition belongs to the scene it leaves
  };

  const jump = (sceneIdx: number) => {
    const el = root.current;
    if (!el) return;
    let acc = 0;
    for (const s of segs) { if (s.kind === 'scene' && s.scene === sceneIdx) break; acc += s.len; }
    const span = el.offsetHeight - window.innerHeight;
    const y = window.scrollY + el.getBoundingClientRect().top + ((acc + SCENE_LEN * 0.45) / total) * span;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  if (REDUCED) {
    return (
      <section className="j-static" id="home" aria-label="How I work">
        {SCENES.map((s) => (
          <div className="j-static-scene" key={s.id}>
            <img src={`${W}${s.id}.webp`} alt="" />
            <div className="j-card static">
              <div className="eyebrow">{s.eyebrow}</div>
              {typeof s.title === 'object' && s.id === 's1-hello' ? s.title : <h2 className="j-title">{s.title}</h2>}
              {s.body && <p className="j-body">{s.body}</p>}
              {s.extra}
            </div>
          </div>
        ))}
      </section>
    );
  }

  const activeScene = sceneOf(active);
  return (
    <section className="journey" id="home" ref={root} style={{ height: `${(total + 1) * 100}svh` }} aria-label="How I work: from first call to launch">
      <div className="j-stage">
        {segs.map((s, i) => (
          <div key={s.id} className={`j-layer${i === active ? ' on' : ''}`} aria-hidden="true">
            <img className="j-poster" src={`${W}${s.id}.webp`} alt="" style={{ opacity: ready[i] ? 0 : 1 }} />
            <video ref={(el) => { vids.current[i] = el; }} muted playsInline preload="auto" />
          </div>
        ))}
        <div className="j-shade" aria-hidden="true" />

        {SCENES.map((s, i) => (
          <div key={s.id} className={`j-card${i === 0 ? ' first' : ''}`} ref={(el) => { cards.current[i] = el; }} style={{ opacity: i === 0 ? 1 : 0 }}>
            <div className="eyebrow">{s.eyebrow}</div>
            {i === 0 ? s.title : <h2 className="j-title">{s.title}</h2>}
            {s.body && <p className="j-body">{s.body}</p>}
            {s.extra}
            {i === 0 && <div className="j-hint"><ArrowDown size={14} /> Scroll to see how I work</div>}
          </div>
        ))}

        <nav className="j-steps" aria-label="Story steps">
          {SCENES.map((s, i) => (
            <button type="button" key={s.id} className={i === activeScene ? 'on' : ''} onClick={() => jump(i)}>
              <i>{String(i).padStart(2, '0')}</i>{s.step}
            </button>
          ))}
        </nav>
        <div className="j-bar"><div ref={bar} /></div>
      </div>
    </section>
  );
}
