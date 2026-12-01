import { useMemo, useState } from 'react';
import { Menu, Wallet, Sparkles, Mic, Plane, Hotel, Palmtree, TrainFront, Car, Home as HomeIcon, Stamp, ShieldCheck, ArrowLeftRight, CalendarDays, Users, ChevronLeft, Pencil, ShieldPlus, Check } from 'lucide-react';

const D = `${import.meta.env.BASE_URL}images/design/`;
interface Flight { id: number; al: string; code: string; c: string; dep: string; arr: string; dur: number; stops: number; via?: string; price: number }
const FLIGHTS: Flight[] = [
  { id: 1, al: 'Coral Air', code: 'CA', c: '#ff6a3d', dep: '06:35', arr: '08:40', dur: 125, stops: 0, price: 10239 },
  { id: 2, al: 'Skylark', code: 'SK', c: '#3b6ef5', dep: '10:20', arr: '13:55', dur: 215, stops: 1, via: 'BLR · 1h', price: 9480 },
  { id: 3, al: 'Monsoon Jet', code: 'MJ', c: '#0aa37f', dep: '13:00', arr: '15:00', dur: 120, stops: 0, price: 12700 },
  { id: 4, al: 'Indus Wings', code: 'IW', c: '#8e44ad', dep: '19:20', arr: '23:15', dur: 235, stops: 1, via: 'MAA · 1h 20m', price: 8990 },
  { id: 5, al: 'Coral Air', code: 'CA', c: '#ff6a3d', dep: '21:10', arr: '23:20', dur: 130, stops: 0, price: 11050 },
];
const DAYS = [['Mon', 22, 9120], ['Tue', 23, 8640], ['Wed', 24, 8990], ['Thu', 25, 11400], ['Fri', 26, 12850], ['Sat', 27, 10320], ['Sun', 28, 9870]] as const;
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
const dur = (m: number) => `${Math.floor(m / 60)}h ${m % 60 ? `${m % 60}m` : ''}`.trim();

export default function TravelScreen({ start = 0 }: { start?: number }) {
  const [view, setView] = useState<'home' | 'results'>(start === 1 ? 'results' : 'home');
  const [swap, setSwap] = useState(false);
  const [day, setDay] = useState(2);
  const [sort, setSort] = useState<'best' | 'cheap' | 'fast' | 'nonstop'>('best');
  const [sel, setSel] = useState(1);
  const [fare, setFare] = useState<'saver' | 'flex'>('saver');
  const [protect, setProtect] = useState(true);
  const from = swap ? ['Hyderabad', 'HYD'] : ['Kochi', 'COK'];
  const to = swap ? ['Kochi', 'COK'] : ['Hyderabad', 'HYD'];

  const list = useMemo(() => {
    const score = (f: Flight) => f.price / 1000 + f.dur / 30 + f.stops * 3;
    const l = FLIGHTS.filter((f) => sort !== 'nonstop' || f.stops === 0);
    return [...l].sort((a, b) => (sort === 'cheap' ? a.price - b.price : sort === 'fast' ? a.dur - b.dur : score(a) - score(b)));
  }, [sort]);
  const cheapest = Math.min(...FLIGHTS.map((f) => f.price));
  const fastest = Math.min(...FLIGHTS.map((f) => f.dur));
  const chosen = FLIGHTS.find((f) => f.id === sel) ?? FLIGHTS[0];
  const per = chosen.price + (fare === 'flex' ? 1450 : 0) + 3990 + (protect ? 199 : 0);

  return (
    <div className="dz-travel">
      {view === 'home' && (
        <div className="dz-view" key="home">
          <header className="tr-top">
            <button type="button" aria-label="Menu"><Menu size={20} /></button>
            <div><small>Hi Arjun</small><b>Where to next?</b></div>
            <span className="cash"><Wallet size={15} /> ₹1,250</span>
          </header>
          <div className="tr-ask"><Sparkles size={17} /><span>“A beach weekend under ₹15k for 3”</span><Mic size={17} /></div>

          <div className="tr-tiles">
            {[[Plane, 'Flights'], [Hotel, 'Hotels'], [Palmtree, 'Holidays'], [TrainFront, 'Trains & Bus']].map(([I, l], i) => {
              const Icon = I as typeof Plane;
              return <button type="button" key={l as string} className={i === 0 ? 'on' : ''}><Icon size={22} /><b>{l as string}</b></button>;
            })}
          </div>
          <div className="tr-more">
            {[[Car, 'Cabs'], [HomeIcon, 'Villas'], [Stamp, 'Visa'], [ShieldCheck, 'Insurance']].map(([I, l]) => { const Icon = I as typeof Car; return <span key={l as string}><Icon size={15} /> {l as string}</span>; })}
          </div>

          <div className="tr-search">
            <div className="route">
              <div><small>From</small><b>{from[0]}</b><span>{from[1]}</span></div>
              <button type="button" aria-label="Swap" className={swap ? 'spun' : ''} onClick={() => setSwap(!swap)}><ArrowLeftRight size={17} /></button>
              <div className="r"><small>To</small><b>{to[0]}</b><span>{to[1]}</span></div>
            </div>
            <div className="opts">
              <span><CalendarDays size={15} /><b>24 Dec – 27 Dec</b></span>
              <span><Users size={15} /><b>3 · Premium Eco</b></span>
            </div>
            <button type="button" className="go" onClick={() => setView('results')}>Search flights</button>
          </div>

          <div className="tr-h"><h3>Trips for you</h3><small>Ideas from your searches</small></div>
          <div className="tr-ideas">
            {[['trip-hyd', 'Old-city Hyderabad', 'Flights from ₹8,990'], ['trip-beach', 'Goa by the sea', '3N stay + flights ₹14,800'], ['trip-hills', 'Munnar mornings', 'Cabs from ₹2,400']].map(([img, t, s]) => (
              <div key={t}><img src={`${D}${img}.webp`} alt="" loading="lazy" /><b>{t}</b><small>{s}</small></div>
            ))}
          </div>
        </div>
      )}

      {view === 'results' && (
        <div className="dz-view" key="results">
          <header className="tr-rh">
            <button type="button" aria-label="Back" onClick={() => setView('home')}><ChevronLeft size={20} /></button>
            <div><b>{from[0]} → {to[0]}</b><small>24–27 Dec · 3 travellers · Premium Eco</small></div>
            <button type="button" aria-label="Edit search"><Pencil size={16} /></button>
          </header>
          <div className="tr-cal">
            {DAYS.map(([w, d, p], i) => {
              const low = p === Math.min(...DAYS.map((x) => x[2]));
              return <button type="button" key={d} aria-pressed={day === i} onClick={() => setDay(i)} className={low ? 'low' : ''}><small>{w}</small><b>{d}</b><span>{inr(p)}</span></button>;
            })}
          </div>
          <div className="tr-sort">
            {([['best', 'Best'], ['cheap', 'Cheapest'], ['fast', 'Fastest'], ['nonstop', 'Non-stop']] as const).map(([k, l]) => <button type="button" key={k} aria-pressed={sort === k} onClick={() => setSort(k)}>{l}</button>)}
          </div>
          <ul className="tr-list">
            {list.map((f) => {
              const on = sel === f.id;
              return (
                <li key={f.id} className={on ? 'on' : ''}>
                  <button type="button" className="card" onClick={() => setSel(f.id)} aria-pressed={on}>
                    <div className="al"><i style={{ background: f.c }}>{f.code}</i><b>{f.al}</b>
                      {f.price === cheapest && <em className="tag g">Cheapest</em>}{f.dur === fastest && <em className="tag b">Fastest</em>}
                    </div>
                    <div className="tr-tl">
                      <span><b>{f.dep}</b><small>{from[1]}</small></span>
                      <span className="line"><small>{dur(f.dur)}</small><i>{f.stops ? <u /> : null}</i><small>{f.stops ? `1 stop · ${f.via}` : 'Non-stop'}</small></span>
                      <span className="r"><b>{f.arr}</b><small>{to[1]}</small></span>
                      <span className="pr"><b>{inr(f.price)}</b><small>/adult</small></span>
                    </div>
                  </button>
                  {on && (
                    <div className="fares">
                      {([['saver', 'Saver', 0, '15 kg · No changes'], ['flex', 'Flex', 1450, '25 kg · Free date change']] as const).map(([k, n, add, s]) => (
                        <button type="button" key={k} aria-pressed={fare === k} onClick={() => setFare(k)}><b>{n} {add ? `+${inr(add)}` : ''}</b><small>{s}</small>{fare === k && <Check size={14} />}</button>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <label className="tr-protect"><input type="checkbox" checked={protect} onChange={() => setProtect(!protect)} /><ShieldPlus size={18} /><span><b>Price-drop protection</b><small>If the fare drops, we refund the difference · ₹199</small></span></label>
          <div className="tr-bar">
            <div><b>{inr(per * 3)}</b><small>3 travellers · round trip est.</small></div>
            <button type="button">Book</button>
          </div>
        </div>
      )}
    </div>
  );
}
