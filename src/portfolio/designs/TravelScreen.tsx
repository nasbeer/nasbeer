import { useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { Sparkles, Mic, Plane, BedDouble, Palmtree, TrainFront, CarTaxiFront, ArrowUpDown, Minus, Plus, TrendingDown, ChevronLeft, SlidersHorizontal, Luggage, Utensils, CalendarClock, Check, Home as HomeIcon, Ticket, Heart, User, Armchair } from 'lucide-react';

const D = `${import.meta.env.BASE_URL}images/design/`;
type View = 'home' | 'flights' | 'seats';
interface Flight { id: number; al: string; code: string; c: string; dep: string; arr: string; dur: number; stops: number; via?: string; price: number; left?: number }
const OUT: Flight[] = [
  { id: 1, al: 'Coral Air', code: 'CA', c: '#ff6a3d', dep: '06:35', arr: '08:40', dur: 125, stops: 0, price: 8990, left: 3 },
  { id: 2, al: 'Skylark', code: 'SK', c: '#3b6ef5', dep: '10:20', arr: '13:55', dur: 215, stops: 1, via: 'BLR', price: 8420 },
  { id: 3, al: 'Monsoon Jet', code: 'MJ', c: '#0aa37f', dep: '13:00', arr: '15:00', dur: 120, stops: 0, price: 10700 },
  { id: 4, al: 'Indus Wings', code: 'IW', c: '#8e44ad', dep: '19:20', arr: '23:15', dur: 235, stops: 1, via: 'MAA', price: 7990, left: 5 },
];
const RET: Flight[] = [
  { id: 11, al: 'Monsoon Jet', code: 'MJ', c: '#0aa37f', dep: '09:10', arr: '11:05', dur: 115, stops: 0, price: 9350 },
  { id: 12, al: 'Coral Air', code: 'CA', c: '#ff6a3d', dep: '17:45', arr: '19:50', dur: 125, stops: 0, price: 8760, left: 2 },
  { id: 13, al: 'Skylark', code: 'SK', c: '#3b6ef5', dep: '20:30', arr: '00:40', dur: 250, stops: 1, via: 'BLR', price: 7480 },
];
const CAL = [['Sun', 21, 9300], ['Mon', 22, 9120], ['Tue', 23, 8420], ['Wed', 24, 7990], ['Thu', 25, 11400], ['Fri', 26, 12850], ['Sat', 27, 10320], ['Sun', 28, 9870]] as const;
const FARES = [
  { k: 'lite', n: 'Lite', add: 0, f: ['7 kg cabin bag', 'No changes'] },
  { k: 'classic', n: 'Classic', add: 950, f: ['15 kg check-in', 'Meal included', '₹2,500 change fee'] },
  { k: 'flex', n: 'Flex', add: 1900, f: ['25 kg check-in', 'Meal + seat', 'Free date change'] },
] as const;
const SERVICES = [[Plane, 'Flights'], [BedDouble, 'Stays'], [Palmtree, 'Holidays'], [TrainFront, 'Trains'], [CarTaxiFront, 'Cabs']] as const;
const CABINS = ['Economy', 'Premium', 'Business'];
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
const hm = (m: number) => `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ''}`;
// seat map: rows 10–19, ABC · DEF; some taken, row 12 = extra legroom
const TAKEN = new Set(['10A', '10B', '11C', '11D', '13A', '13F', '14B', '14C', '14D', '15E', '16A', '16B', '17D', '17E', '17F', '18C', '19A']);

function FlightTicket({ f, from, to, on, onPick }: { f: Flight; from: string; to: string; on: boolean; onPick: () => void }) {
  return (
    <button type="button" className={`tp-tk${on ? ' on' : ''}`} onClick={onPick} aria-pressed={on} style={{ '--al': f.c } as CSSProperties}>
      <span className="stub"><i>{f.code}</i><small>{f.al}</small></span>
      <span className="body">
        <span className="times"><b>{f.dep}</b><span className="path"><small>{hm(f.dur)}</small><em>{f.stops ? <u /> : null}<Plane size={12} /></em><small>{f.stops ? `via ${f.via}` : 'Non-stop'}</small></span><b>{f.arr}</b></span>
        <span className="codes"><small>{from}</small>{f.left && <small className="left">{f.left} seats left</small>}<small>{to}</small></span>
      </span>
      <span className="price"><b>{inr(f.price)}</b><small>per adult</small></span>
    </button>
  );
}

export default function TravelScreen({ start = 0 }: { start?: number }) {
  const [view, setView] = useState<View>((['home', 'flights', 'seats'] as View[])[start] ?? 'home');
  const [svc, setSvc] = useState(0);
  const [swap, setSwap] = useState(false);
  const [pax, setPax] = useState(3);
  const [cabin, setCabin] = useState(0);
  const [day, setDay] = useState(3);
  const [leg, setLeg] = useState<'out' | 'ret'>('out');
  const [outSel, setOutSel] = useState<number | null>(start >= 1 ? 1 : null);
  const [retSel, setRetSel] = useState<number | null>(start === 2 ? 12 : null);
  const [fare, setFare] = useState<'lite' | 'classic' | 'flex'>('classic');
  const [chips, setChips] = useState<string[]>([]);
  const [seats, setSeats] = useState<string[]>(start === 2 ? ['12C', '12D'] : []);
  const A = swap ? ['HYD', 'Hyderabad'] : ['COK', 'Kochi'];
  const B = swap ? ['COK', 'Kochi'] : ['HYD', 'Hyderabad'];

  const list = useMemo(() => {
    const src = leg === 'out' ? OUT : RET;
    return src.filter((f) => (!chips.includes('Non-stop') || !f.stops) && (!chips.includes('Morning') || +f.dep.slice(0, 2) < 12) && (!chips.includes('Under ₹9k') || f.price < 9000));
  }, [leg, chips]);
  const o = OUT.find((f) => f.id === outSel);
  const r = RET.find((f) => f.id === retSel);
  const fareAdd = FARES.find((x) => x.k === fare)!.add;
  const seatCost = seats.filter((s) => s.startsWith('12')).length * 450;
  const total = ((o?.price ?? 0) + (r?.price ?? 0) + (o && r ? fareAdd * 2 : 0)) * pax + seatCost;
  const maxP = Math.max(...CAL.map((c) => c[2])), minP = Math.min(...CAL.map((c) => c[2]));
  const toggleChip = (c: string) => setChips((x) => (x.includes(c) ? x.filter((y) => y !== c) : [...x, c]));
  const pickSeat = (s: string) => setSeats((x) => (x.includes(s) ? x.filter((y) => y !== s) : x.length < pax ? [...x, s] : [...x.slice(1), s]));

  return (
    <div className="dz-trip">
      {view === 'home' && (
        <div className="dz-view" key="home">
          <div className="tp-hero">
            <img src={`${D}trip-hyd.webp`} alt="Hyderabad old city at dusk" />
            <div className="tp-hi"><small>Good evening, Arjun</small><h1>Where to<br />next?</h1></div>
            <div className="tp-ai"><Sparkles size={16} /><span>Try “3 days in Hyderabad under ₹30k”</span><Mic size={16} /></div>
          </div>

          <nav className="tp-svc" aria-label="Services">
            {SERVICES.map(([I, l], i) => <button type="button" key={l} aria-pressed={svc === i} onClick={() => setSvc(i)}><I size={18} /><span>{l}</span></button>)}
          </nav>

          <section className="tp-pass" aria-label="Flight search">
            <div className="top">
              <div><small>From</small><b>{A[0]}</b><span>{A[1]}</span></div>
              <div className="arc"><svg viewBox="0 0 120 40" aria-hidden="true"><path d="M4 34 Q60 -6 116 34" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" /></svg><Plane size={16} /></div>
              <div className="r"><small>To</small><b>{B[0]}</b><span>{B[1]}</span></div>
              <button type="button" className={`swap${swap ? ' spun' : ''}`} aria-label="Swap cities" onClick={() => setSwap(!swap)}><ArrowUpDown size={15} /></button>
            </div>
            <div className="tear" aria-hidden="true" />
            <div className="bot">
              <div className="cell"><small>Depart</small><b>Wed, 24 Dec</b></div>
              <div className="cell"><small>Return</small><b>Sat, 27 Dec</b></div>
              <div className="cell"><small>Travellers</small>
                <span className="step"><button type="button" aria-label="Fewer travellers" onClick={() => setPax((p) => Math.max(1, p - 1))}><Minus size={13} /></button><b>{pax}</b><button type="button" aria-label="More travellers" onClick={() => setPax((p) => Math.min(6, p + 1))}><Plus size={13} /></button></span>
              </div>
              <div className="cell"><small>Cabin</small>
                <span className="cab">{CABINS.map((c, i) => <button type="button" key={c} aria-pressed={cabin === i} onClick={() => setCabin(i)}>{c.slice(0, i === 1 ? 4 : 3)}</button>)}</span>
              </div>
            </div>
            <button type="button" className="go" onClick={() => { setLeg('out'); setView('flights'); }}>Find flights <span>40+ options</span></button>
          </section>

          <div className="tp-insight"><TrendingDown size={18} /><span><b>Fares are 18% below usual</b> for these dates. Prices for 24 Dec rose twice last week.</span></div>

          <div className="tp-h"><h3>Weekend escapes</h3><small>from Kochi</small></div>
          <div className="tp-esc">
            {[['trip-beach', 'Goa', '3N · flights + stay', 14800], ['trip-hills', 'Munnar', '2N · cab + homestay', 7900], ['trip-hyd', 'Hyderabad', '3N · flights + hotel', 18600]].map(([img, t, s, p]) => (
              <div key={t as string}><img src={`${D}${img}.webp`} alt="" loading="lazy" /><span><b>{t}</b><small>{s}</small><em>{inr(p as number)}</em></span></div>
            ))}
          </div>
          <nav className="tp-tab"><span className="on"><HomeIcon size={19} />Home</span><span><Ticket size={19} />Trips</span><span><Heart size={19} />Saved</span><span><User size={19} />Me</span></nav>
        </div>
      )}

      {view === 'flights' && (
        <div className="dz-view" key="flights">
          <header className="tp-fh">
            <div className="row">
              <button type="button" aria-label="Back" onClick={() => setView('home')}><ChevronLeft size={20} /></button>
              <div className="route"><b>{A[0]}</b><Plane size={14} /><b>{B[0]}</b></div>
              <button type="button" aria-label="Filters"><SlidersHorizontal size={17} /></button>
            </div>
            <small>24 – 27 Dec · {pax} traveller{pax > 1 ? 's' : ''} · {CABINS[cabin]}</small>
            <div className="tp-chart" role="group" aria-label="Fares by date">
              {CAL.map(([w, d, p], i) => (
                <button type="button" key={d} aria-pressed={day === i} onClick={() => setDay(i)} className={p === minP ? 'low' : ''}>
                  <em>{(p / 1000).toFixed(1)}k</em>
                  <i style={{ height: `${28 + ((p - minP) / (maxP - minP)) * 46}px` }} />
                  <small>{w}</small><b>{d}</b>
                </button>
              ))}
            </div>
          </header>

          <div className="tp-legs" role="tablist">
            <button type="button" role="tab" aria-selected={leg === 'out'} onClick={() => setLeg('out')}><small>Depart · Wed 24</small><b>{A[0]} → {B[0]}</b>{o && <Check size={14} />}</button>
            <button type="button" role="tab" aria-selected={leg === 'ret'} onClick={() => setLeg('ret')}><small>Return · Sat 27</small><b>{B[0]} → {A[0]}</b>{r && <Check size={14} />}</button>
          </div>
          <div className="tp-chips">
            {['Non-stop', 'Morning', 'Under ₹9k'].map((c) => <button type="button" key={c} aria-pressed={chips.includes(c)} onClick={() => toggleChip(c)}>{c}</button>)}
          </div>

          <div className="tp-list">
            {list.map((f) => {
              const on = (leg === 'out' ? outSel : retSel) === f.id;
              return (
                <div key={f.id}>
                  <FlightTicket f={f} from={leg === 'out' ? A[0] : B[0]} to={leg === 'out' ? B[0] : A[0]} on={on}
                    onPick={() => { if (leg === 'out') { setOutSel(f.id); window.setTimeout(() => setLeg('ret'), 350); } else setRetSel(f.id); }} />
                </div>
              );
            })}
            {!list.length && <p className="tp-none">No flights match these filters.</p>}
          </div>

          {o && r && (
            <>
              <div className="tp-h"><h3>Choose your fare</h3><small>applies to both flights</small></div>
              <div className="tp-fares">
                {FARES.map((x) => (
                  <button type="button" key={x.k} aria-pressed={fare === x.k} onClick={() => setFare(x.k)}>
                    <b>{x.n}</b><span>{x.add ? `+${inr(x.add)}` : 'Included'}</span>
                    <ul>{x.f.map((t, i) => <li key={t}>{[<Luggage key="a" size={13} />, <Utensils key="b" size={13} />, <CalendarClock key="c" size={13} />][i]}{t}</li>)}</ul>
                  </button>
                ))}
              </div>
            </>
          )}

          <div className="tp-bar">
            <div className="stubs">
              <span className={o ? 'ok' : ''}>{o ? `${o.dep} ${o.al}` : 'Pick departure'}</span>
              <span className={r ? 'ok' : ''}>{r ? `${r.dep} ${r.al}` : 'Pick return'}</span>
            </div>
            <div className="sum"><b>{total ? inr(total) : '—'}</b><small>{pax} travellers · round trip</small></div>
            <button type="button" disabled={!(o && r)} onClick={() => setView('seats')}>Seats</button>
          </div>
        </div>
      )}

      {view === 'seats' && (
        <div className="dz-view" key="seats">
          <header className="tp-sh">
            <button type="button" aria-label="Back" onClick={() => setView('flights')}><ChevronLeft size={20} /></button>
            <div><b>Choose seats</b><small>{o?.al ?? 'Coral Air'} · {A[0]} → {B[0]} · {o?.dep ?? '06:35'}</small></div>
          </header>
          <div className="tp-pax">
            {Array.from({ length: pax }, (_, i) => <span key={i} className={seats[i] ? 'set' : ''}><User size={13} /> Traveller {i + 1}<b>{seats[i] ?? '—'}</b></span>)}
          </div>
          <div className="tp-legend"><span><i className="free" /> Free</span><span><i className="xl" /> Extra legroom ₹450</span><span><i className="taken" /> Taken</span></div>
          <div className="tp-cabin">
            <div className="nose" aria-hidden="true"><Plane size={18} /></div>
            <div className="cols" aria-hidden="true"><span>A</span><span>B</span><span>C</span><span /><span>D</span><span>E</span><span>F</span></div>
            {Array.from({ length: 10 }, (_, k) => 10 + k).map((row) => (
              <div className="seatrow" key={row}>
                {['A', 'B', 'C', '', 'D', 'E', 'F'].map((c) => {
                  if (!c) return <span key="aisle" className="aisle">{row}</span>;
                  const id = `${row}${c}`;
                  const taken = TAKEN.has(id);
                  return <button type="button" key={id} disabled={taken} aria-pressed={seats.includes(id)} aria-label={`Seat ${id}${row === 12 ? ', extra legroom' : ''}`}
                    className={`${taken ? 'taken' : ''}${row === 12 ? ' xl' : ''}`} onClick={() => pickSeat(id)}><Armchair size={14} /></button>;
                })}
              </div>
            ))}
          </div>
          <div className="tp-bar">
            <div className="sum"><b>{inr(total || 54990)}</b><small>{seats.length}/{pax} seats{seatCost ? ` · seats ${inr(seatCost)}` : ''}</small></div>
            <button type="button" disabled={seats.length < pax}>{seats.length < pax ? `Pick ${pax - seats.length} more` : 'Pay now'}</button>
          </div>
        </div>
      )}
    </div>
  );
}
