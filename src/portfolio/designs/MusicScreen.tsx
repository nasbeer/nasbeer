import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { Disc3, Bell, Search, Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Heart, ChevronDown, MoreVertical, Home, Compass, Library, Sparkles, Cast } from 'lucide-react';

const D = `${import.meta.env.BASE_URL}images/design/`;
interface Track { t: string; a: string; art: number; d: number; hue: number }
const TRACKS: Track[] = [
  { t: 'Monsoon Letters', a: 'Kavya Rao', art: 1, d: 214, hue: 280 },
  { t: 'Neon Backwaters', a: 'The Lagoon Club', art: 2, d: 198, hue: 190 },
  { t: 'Paper Planes in June', a: 'Aria Sen', art: 3, d: 231, hue: 20 },
  { t: 'Midnight Chai', a: 'Lo & Co.', art: 4, d: 176, hue: 35 },
  { t: 'Blue Hour', a: 'Mira Vale', art: 5, d: 205, hue: 220 },
  { t: 'Static Hearts', a: 'NOVA', art: 6, d: 189, hue: 330 },
  { t: 'Gold Dust', a: 'Ishaan', art: 7, d: 222, hue: 45 },
  { t: 'Wild Coast', a: 'Seafolk', art: 8, d: 240, hue: 160 },
];
const MOODS = ['For you', 'Energize', 'Relax', 'Focus', 'Romance', 'Workout'];
const LYRICS = ['Rain on the window, ink on my hands', 'Writing you letters the sky understands', 'Every June I fold them into boats', 'Send them down the river with the notes', 'Monsoon letters, find your way home', 'Monsoon letters, I’m not alone'];
const art = (n: number) => `${D}art-${n}.webp`;
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export default function MusicScreen({ start = 0 }: { start?: number }) {
  const [view, setView] = useState<'home' | 'play'>(start === 1 ? 'play' : 'home');
  const [mood, setMood] = useState(0);
  const [cur, setCur] = useState(0);
  const [playing, setPlaying] = useState(start === 1);
  const [pos, setPos] = useState(52);
  const [liked, setLiked] = useState<number[]>([0]);
  const [tab, setTab] = useState<'next' | 'lyrics' | 'related'>('lyrics');
  const tr = TRACKS[cur];

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => setPos((p) => {
      if (p + 1 >= tr.d) { setCur((c) => (c + 1) % TRACKS.length); return 0; }
      return p + 1;
    }), 1000);
    return () => window.clearInterval(t);
  }, [playing, tr.d]);

  const playTrack = (i: number) => { setCur(i); setPos(0); setPlaying(true); };
  const line = Math.min(LYRICS.length - 1, Math.floor((pos / tr.d) * LYRICS.length * 1.6) % LYRICS.length);

  return (
    <div className="dz-music" style={{ '--hue': tr.hue } as CSSProperties}>
      {view === 'home' && (
        <div className="dz-view" key="home">
          <header className="mu-top">
            <span className="logo"><Disc3 size={22} /> Music</span>
            <span className="ics"><Cast size={19} /><span className="bell"><Bell size={19} /><b>4</b></span><Search size={19} /></span>
          </header>
          <div className="mu-moods">
            {MOODS.map((m, i) => <button type="button" key={m} aria-pressed={mood === i} onClick={() => setMood(i)}>{m}</button>)}
          </div>

          <button type="button" className="mu-hero" onClick={() => { playTrack(mood % TRACKS.length); setView('play'); }}>
            <img src={art((mood % 8) + 1)} alt="" />
            <div>
              <small><Sparkles size={12} /> {mood === 0 ? 'Right now, for you' : `${MOODS[mood]} mix`}</small>
              <b>{mood === 0 ? 'Rainy evening, slow songs' : `${MOODS[mood]} — 42 songs`}</b>
              <span>Kavya Rao, Mira Vale, Lo & Co. and more</span>
            </div>
            <i><Play size={20} fill="currentColor" /></i>
          </button>

          <div className="mu-sec"><h3>Quick picks</h3><button type="button" onClick={() => { playTrack(0); }}>Play all</button></div>
          <ul className="mu-list">
            {TRACKS.slice(0, 4).map((x, i) => (
              <li key={x.t} className={cur === i && playing ? 'on' : ''}>
                <button type="button" className="row" onClick={() => playTrack(i)}>
                  <img src={art(x.art)} alt="" />
                  <span><b>{x.t}</b><small>{x.a} · {(2.9 - i * 0.6).toFixed(1)}M plays</small></span>
                </button>
                <button type="button" aria-label="More"><MoreVertical size={17} /></button>
              </li>
            ))}
          </ul>

          <div className="mu-sec"><h3>Your mixes</h3></div>
          <div className="mu-mixes">
            {[['Replay Mix', 5], ['Discover', 6], ['Focus Flow', 7], ['Late Night', 8]].map(([n, a], i) => (
              <button type="button" key={n} onClick={() => { playTrack(4 + i); setView('play'); }}>
                <img src={art(a as number)} alt="" />
                <b>{n}</b><small>Updated today</small>
              </button>
            ))}
          </div>

          <div className="mu-mini" onClick={() => setView('play')} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') setView('play'); }}>
            <i style={{ width: `${(pos / tr.d) * 100}%` }} />
            <img src={art(tr.art)} alt="" />
            <span><b>{tr.t}</b><small>{tr.a}</small></span>
            <button type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={(e) => { e.stopPropagation(); setPlaying(!playing); }}>{playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}</button>
          </div>
          <nav className="mu-nav"><span className="on"><Home size={20} />Home</span><span><Compass size={20} />Explore</span><span><Library size={20} />Library</span></nav>
        </div>
      )}

      {view === 'play' && (
        <div className="dz-view mu-play" key="play">
          <header className="mu-ptop">
            <button type="button" aria-label="Close player" onClick={() => setView('home')}><ChevronDown size={22} /></button>
            <span><small>Playing from</small><b>Rainy evening, slow songs</b></span>
            <button type="button" aria-label="More"><MoreVertical size={19} /></button>
          </header>
          <div className={`mu-art${playing ? ' on' : ''}`}><img src={art(tr.art)} alt={`${tr.t} cover art`} /></div>
          <div className="mu-meta">
            <span><b>{tr.t}</b><small>{tr.a}</small></span>
            <button type="button" aria-pressed={liked.includes(cur)} aria-label="Like" onClick={() => setLiked((l) => (l.includes(cur) ? l.filter((x) => x !== cur) : [...l, cur]))}>
              <Heart size={22} fill={liked.includes(cur) ? 'currentColor' : 'none'} />
            </button>
          </div>
          <input className="mu-seek" type="range" min={0} max={tr.d} value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Seek" style={{ '--p': `${(pos / tr.d) * 100}%` } as CSSProperties} />
          <div className="mu-times"><span>{fmt(pos)}</span><span>-{fmt(tr.d - pos)}</span></div>
          <div className="mu-ctrl">
            <button type="button" aria-label="Shuffle"><Shuffle size={19} /></button>
            <button type="button" aria-label="Previous" onClick={() => playTrack((cur + TRACKS.length - 1) % TRACKS.length)}><SkipBack size={24} fill="currentColor" /></button>
            <button type="button" className="pp" aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" />}</button>
            <button type="button" aria-label="Next" onClick={() => playTrack((cur + 1) % TRACKS.length)}><SkipForward size={24} fill="currentColor" /></button>
            <button type="button" aria-label="Repeat"><Repeat size={19} /></button>
          </div>
          <nav className="mu-tabs" role="tablist">
            {([['next', 'Up next'], ['lyrics', 'Lyrics'], ['related', 'Related']] as const).map(([k, l]) => <button type="button" role="tab" key={k} aria-selected={tab === k} onClick={() => setTab(k)}>{l}</button>)}
          </nav>
          {tab === 'lyrics' && <div className="mu-lyrics">{LYRICS.map((l, i) => <p key={l} className={i === line ? 'on' : i < line ? 'past' : ''}>{l}</p>)}</div>}
          {tab === 'next' && (
            <ul className="mu-list q">
              {[1, 2, 3, 4].map((k) => { const i = (cur + k) % TRACKS.length; const x = TRACKS[i]; return (
                <li key={x.t}><button type="button" className="row" onClick={() => playTrack(i)}><img src={art(x.art)} alt="" /><span><b>{x.t}</b><small>{x.a} · {fmt(x.d)}</small></span></button></li>
              ); })}
            </ul>
          )}
          {tab === 'related' && <div className="mu-mixes rel">{[6, 7, 8].map((a) => <button type="button" key={a} onClick={() => playTrack(a - 1)}><img src={art(a)} alt="" /><b>{TRACKS[a - 1].a}</b><small>Artist radio</small></button>)}</div>}
        </div>
      )}
    </div>
  );
}
