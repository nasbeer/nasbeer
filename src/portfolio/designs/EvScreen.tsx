import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Menu, Bell, Lock, LockOpen, Fan, Lightbulb, Megaphone, MapPin, ChevronLeft, ChevronRight, Zap, Clock, Thermometer, Wrench, LifeBuoy, Receipt, CreditCard, Minus, Plus, Snowflake, Flame, Wind, Leaf, Car } from 'lucide-react';

const D = `${import.meta.env.BASE_URL}images/design/`;
type View = 'home' | 'charge' | 'climate';

/** Ring gauge for range / charge. */
function Ring({ pct, size = 172, stroke = 12, children }: { pct: number; size?: number; stroke?: number; children?: React.ReactNode }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  return (
    <div className="ev-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,.08)" strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke="url(#evg)" strokeWidth={stroke} fill="none" strokeLinecap="round"
          strokeDasharray={`${(pct / 100) * c} ${c}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} style={{ transition: 'stroke-dasharray .6s' }} />
        <defs><linearGradient id="evg" x1="0" x2="1"><stop offset="0" stopColor="#21d4a7" /><stop offset="1" stopColor="#7af0ff" /></linearGradient></defs>
      </svg>
      <div className="ev-ring-in">{children}</div>
    </div>
  );
}

/** Press and hold to confirm (avoids accidental unlocks). */
function HoldButton({ locked, onDone }: { locked: boolean; onDone: () => void }) {
  const [p, setP] = useState(0);
  const raf = useRef(0);
  const start = () => {
    const t0 = performance.now();
    const tick = (t: number) => {
      const v = Math.min(1, (t - t0) / 800);
      setP(v);
      if (v < 1) raf.current = requestAnimationFrame(tick);
      else { onDone(); setP(0); }
    };
    raf.current = requestAnimationFrame(tick);
  };
  const stop = () => { cancelAnimationFrame(raf.current); setP(0); };
  return (
    <button type="button" className={`ev-hold${locked ? '' : ' open'}`} onPointerDown={start} onPointerUp={stop} onPointerLeave={stop}
      style={{ '--p': `${p * 360}deg` } as CSSProperties} aria-label={locked ? 'Hold to unlock' : 'Hold to lock'}>
      <span>{locked ? <Lock size={22} /> : <LockOpen size={22} />}</span>
      <b>{locked ? 'Locked' : 'Unlocked'}</b><small>hold to {locked ? 'unlock' : 'lock'}</small>
    </button>
  );
}

export default function EvScreen({ start = 0 }: { start?: number }) {
  const [view, setView] = useState<View>((['home', 'charge', 'climate'] as View[])[start] ?? 'home');
  const [locked, setLocked] = useState(true);
  const [limit, setLimit] = useState(80);
  const [temp, setTemp] = useState(22);
  const [fan, setFan] = useState(2);
  const [ac, setAc] = useState(false);
  const [left, setLeft] = useState(600);
  const [seat, setSeat] = useState<'off' | 'cool' | 'heat'>('off');
  const [flash, setFlash] = useState('');
  const soc = 47;
  const range = Math.round(soc * 3.5);

  useEffect(() => {
    if (!ac) return;
    const t = window.setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => window.clearInterval(t);
  }, [ac]);
  const ping = (m: string) => { setFlash(m); window.setTimeout(() => setFlash(''), 1400); };

  return (
    <div className="dz-ev">
      {view === 'home' && (
        <div className="dz-view" key="home">
          <header className="ev-top">
            <button type="button" aria-label="Menu"><Menu size={20} /></button>
            <div><small>Good evening, Arjun</small><b>My EV · KL 07 EV 2026</b></div>
            <button type="button" aria-label="Notifications" className="dot"><Bell size={19} /></button>
          </header>

          <div className="ev-hero">
            <img src={`${D}ev-car.webp`} alt="Your electric SUV" />
            <div className="ev-pills">
              <span><i className="ok" /> Connected · synced 2 min ago</span>
              <span><MapPin size={12} /> Parked at Home</span>
            </div>
          </div>

          <button type="button" className="ev-range" onClick={() => setView('charge')}>
            <Ring pct={soc}><b>{range}<small>km</small></b><span>{soc}% · range</span></Ring>
            <div className="ev-range-side">
              <div><Zap size={15} /><span><b>Charge to {limit}%</b><small>Ready by 7:30 AM tomorrow</small></span></div>
              <div><Leaf size={15} /><span><b>142 Wh/km</b><small>Efficient driving this week</small></span></div>
              <span className="more">Charging details <ChevronRight size={14} /></span>
            </div>
          </button>

          <div className="ev-actions">
            <HoldButton locked={locked} onDone={() => { setLocked(!locked); ping(locked ? 'Car unlocked' : 'Car locked'); }} />
            <button type="button" className="ev-act" onClick={() => setView('climate')}><Fan size={20} /><b>{ac ? `${temp}°` : 'Climate'}</b><small>{ac ? 'cooling' : 'off'}</small></button>
            <button type="button" className="ev-act" onClick={() => ping('Horn & lights flashed')}><Megaphone size={20} /><b>Find</b><small>horn + lights</small></button>
            <button type="button" className="ev-act" onClick={() => ping('Approach lights on')}><Lightbulb size={20} /><b>Lights</b><small>approach</small></button>
          </div>

          <div className="ev-card ev-trip">
            <div><Car size={16} /><b>Last trip</b><small>Today · Kakkanad → Edappally</small></div>
            <div className="nums"><span><b>14.2</b> km</span><span><b>31</b> min</span><span><b>₹27</b> energy cost</span></div>
          </div>

          <h3 className="ev-h">Essentials</h3>
          <div className="ev-ess">
            {[[Zap, 'Chargers', '6 nearby'], [Wrench, 'Service', 'Due in 820 km'], [LifeBuoy, 'Roadside', '24×7 help'], [Receipt, 'Challans', 'None due'], [CreditCard, 'FASTag', '₹1,240']].map(([I, t, s]) => {
              const Icon = I as typeof Zap;
              return <button type="button" key={t as string}><Icon size={18} /><b>{t as string}</b><small>{s as string}</small></button>;
            })}
          </div>
        </div>
      )}

      {view === 'charge' && (
        <div className="dz-view" key="charge">
          <header className="ev-sub"><button type="button" onClick={() => setView('home')} aria-label="Back"><ChevronLeft size={20} /></button><b>Charging</b><span /></header>
          <div className="ev-batt">
            <div className="cell"><i style={{ width: `${soc}%` }} /><em style={{ left: `${limit}%` }} /></div>
            <div className="lbl"><b>{soc}%</b><span>{range} km now · {Math.round(limit * 3.5)} km at {limit}%</span></div>
          </div>
          <div className="ev-card">
            <div className="row"><b>Charge limit</b><span className="v">{limit}%</span></div>
            <input type="range" min={50} max={100} step={5} value={limit} onChange={(e) => setLimit(+e.target.value)} aria-label="Charge limit" />
            <div className="ticks"><span>50</span><span>Daily · 80</span><span>Trip · 100</span></div>
          </div>
          <div className="ev-card ev-sched">
            <Clock size={18} />
            <div><b>Ready by 7:30 AM</b><small>Starts 1:10 AM on off-peak tariff · saves ~₹38</small></div>
            <span className="tog on" />
          </div>
          <h3 className="ev-h">Chargers near you</h3>
          <ul className="ev-chargers">
            {[['VoltHub · Lulu Mall', '2.1 km', '60 kW', 3, '₹18/kWh'], ['GreenPlug · Infopark', '3.4 km', '30 kW', 1, '₹16/kWh'], ['City EV Point', '5.0 km', '120 kW', 0, '₹21/kWh']].map(([n, d, k, free, p]) => (
              <li key={n as string}>
                <span className="ic"><Zap size={16} /></span>
                <div><b>{n}</b><small>{d} · {k} · {p}</small></div>
                <span className={`av${free ? '' : ' none'}`}>{free ? `${free} free` : 'busy'}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {view === 'climate' && (
        <div className="dz-view" key="climate">
          <header className="ev-sub"><button type="button" onClick={() => setView('home')} aria-label="Back"><ChevronLeft size={20} /></button><b>Climate</b><span /></header>
          <div className="ev-dial" style={{ '--t': (temp - 16) / 12 } as CSSProperties}>
            <button type="button" aria-label="Cooler" onClick={() => setTemp((t) => Math.max(16, t - 1))}><Minus size={20} /></button>
            <div className="face"><Thermometer size={18} /><b>{temp}°</b><small>Cabin now 31°</small></div>
            <button type="button" aria-label="Warmer" onClick={() => setTemp((t) => Math.min(28, t + 1))}><Plus size={20} /></button>
          </div>
          <div className="ev-card">
            <div className="row"><b><Wind size={15} /> Fan</b><span className="v">{fan}</span></div>
            <div className="ev-fan">{[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} aria-pressed={n <= fan} onClick={() => setFan(n)} />)}</div>
          </div>
          <div className="ev-seats">
            {([['cool', Snowflake, 'Seat cooling'], ['heat', Flame, 'Seat warming']] as const).map(([k, I, l]) => (
              <button type="button" key={k} aria-pressed={seat === k} onClick={() => setSeat(seat === k ? 'off' : k)}><I size={18} /> {l}</button>
            ))}
          </div>
          <button type="button" className={`ev-go${ac ? ' on' : ''}`} onClick={() => { setAc(!ac); setLeft(600); }}>
            {ac ? <>Pre-cooling · {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')} left — tap to stop</> : <>Pre-cool for 10 min</>}
          </button>
          <p className="ev-note">Uses about 1% battery. Runs only while the car is parked.</p>
        </div>
      )}

      {flash && <div className="ev-toast">{flash}</div>}
    </div>
  );
}
