import { useRef, useState } from 'react';
import type { PointerEvent as RPointerEvent } from 'react';
import { Car, TramFront, Footprints, Bike, Navigation, Bookmark, Share2, Phone as PhoneIcon, Star, Accessibility, Coffee, Dog, Ticket, Sparkles, ChevronLeft, Search } from 'lucide-react';

const D = `${import.meta.env.BASE_URL}images/design/`;
const MODES = [
  { id: 'drive', icon: Car, label: 'Drive', eta: '12 min', km: '5.8 km', color: '#1a73e8', dash: '' },
  { id: 'transit', icon: TramFront, label: 'Transit', eta: '24 min', km: 'Line 3', color: '#0b8043', dash: '10 6' },
  { id: 'walk', icon: Footprints, label: 'Walk', eta: '41 min', km: '3.1 km', color: '#7b61ff', dash: '2 7' },
  { id: 'bike', icon: Bike, label: 'Bike', eta: '18 min', km: '3.6 km', color: '#e8710a', dash: '14 5' },
];
// relative crowd level per hour, 8 AM – 7 PM
const BUSY = [12, 18, 30, 46, 58, 70, 74, 62, 44, 30, 34, 22];
const NOW = 7; // 3 PM

export default function PlaceScreen() {
  const [mode, setMode] = useState(MODES[0]);
  const [saved, setSaved] = useState(false);
  const [open, setOpen] = useState(false); // sheet expanded
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const y0 = useRef<number | null>(null);

  const down = (e: RPointerEvent) => { y0.current = e.clientY; setDragging(true); (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); };
  const move = (e: RPointerEvent) => { if (y0.current !== null) setDrag(e.clientY - y0.current); };
  const up = () => {
    if (drag < -40) setOpen(true);
    else if (drag > 40) setOpen(false);
    else if (Math.abs(drag) < 4) setOpen((o) => !o);
    setDrag(0); y0.current = null; setDragging(false);
  };
  const sheetTop = (open ? 96 : 330) + drag;

  return (
    <div className="dz-place">
      <div className="pl-map" aria-label="Map showing the route to Lakeside Botanical Garden">
        <svg viewBox="0 0 390 420" preserveAspectRatio="xMidYMid slice">
          <rect width="390" height="420" fill="#eef1ea" />
          <path d="M-10 300 C 80 270, 140 330, 230 300 S 360 250, 410 280 L410 430 L-10 430Z" fill="#cde7f5" />
          <path d="M150 40 h150 v120 h-150z" fill="#cfe8c9" rx="18" />
          <circle cx="240" cy="110" r="26" fill="#b6dcf0" />
          <g stroke="#ffffff" strokeWidth="11" fill="none" strokeLinecap="round">
            <path d="M-10 190 H410" /><path d="M110 -10 V430" /><path d="M-10 70 L 390 250" /><path d="M320 -10 V 300" />
          </g>
          <g stroke="#f7d774" strokeWidth="6" fill="none"><path d="M-10 190 H410" /></g>
          <path d="M60 360 C 90 300, 110 240, 112 190 S 180 150, 236 128" fill="none" stroke={mode.color} strokeWidth="6" strokeLinecap="round" strokeDasharray={mode.dash} className="pl-route" />
          <circle cx="60" cy="360" r="9" fill="#fff" /><circle cx="60" cy="360" r="6" fill="#1a73e8" />
        </svg>
        <div className="pl-pin" style={{ left: 236, top: 128 }}><span /></div>
        <div className="pl-eta" style={{ background: mode.color }}><mode.icon size={13} /> {mode.eta}</div>
        <div className="pl-top">
          <button type="button" aria-label="Back"><ChevronLeft size={18} /></button>
          <div className="q"><Search size={14} /> Lakeside Botanical Garden</div>
        </div>
      </div>

      <section className={`pl-sheet${dragging ? '' : ' anim'}`} style={{ top: sheetTop }}>
        <div className="pl-handle" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} role="button" aria-label={open ? 'Collapse details' : 'Expand details'} tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setOpen(!open); }}><i /></div>
        <div className="pl-inner">
          <h1>Lakeside Botanical Garden</h1>
          <div className="pl-meta"><b>4.8</b><Star size={12} fill="currentColor" /><span>(9,214)</span> · Garden · <span className="open">Open</span> · closes 6 PM</div>

          <div className="pl-modes" role="radiogroup" aria-label="Travel mode">
            {MODES.map((m) => (
              <button type="button" role="radio" aria-checked={m.id === mode.id} key={m.id} onClick={() => setMode(m)} style={{ '--c': m.color } as React.CSSProperties}>
                <m.icon size={16} /><b>{m.eta}</b><small>{m.km}</small>
              </button>
            ))}
          </div>

          <div className="pl-actions">
            <button type="button" className="go" style={{ background: mode.color }}><Navigation size={16} /> {mode.label} · Start</button>
            <button type="button" aria-pressed={saved} onClick={() => setSaved(!saved)}><Bookmark size={16} fill={saved ? 'currentColor' : 'none'} /></button>
            <button type="button" aria-label="Share"><Share2 size={16} /></button>
            <button type="button" aria-label="Call"><PhoneIcon size={16} /></button>
          </div>

          <div className="pl-photos">
            {['place-1', 'place-2', 'place-3'].map((p, i) => <img key={p} src={`${D}${p}.webp`} alt={['Glasshouse by the lake', 'Inside the palm house', 'Japanese garden bridge'][i]} />)}
          </div>

          <div className="pl-card">
            <div className="pl-busy-h"><b>Live: not too busy</b><small>Usually busy at 2 PM</small></div>
            <div className="pl-busy">
              {BUSY.map((v, i) => <i key={i} className={i === NOW ? 'now' : ''} style={{ height: `${v}%` }} />)}
            </div>
            <div className="pl-axis"><span>8a</span><span>11a</span><span>2p</span><span>5p</span></div>
            <div className="pl-tip"><Sparkles size={14} /> Best time today: <b>4–5 PM</b> — quieter, and golden light on the glasshouse.</div>
          </div>

          <h2>Good to know</h2>
          <div className="pl-chips">
            <span><Accessibility size={14} /> Step-free paths</span><span><Coffee size={14} /> Café</span><span><Dog size={14} /> Dogs on leads</span><span><Ticket size={14} /> Free on Wednesdays</span>
          </div>

          <h2>People mention</h2>
          <div className="pl-mentions">
            <span>glasshouse <b>1.2k</b></span><span>koi pond <b>860</b></span><span>sunset <b>640</b></span><span>picnic <b>410</b></span>
          </div>
          <blockquote>“Go late afternoon — the palm house glows and the boardwalk is quiet.”<cite>— Meera, Local Guide</cite></blockquote>
        </div>
      </section>
    </div>
  );
}
