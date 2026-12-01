import { useState } from 'react';
import { MapPin, ChevronDown, Search, Mic, Sparkles, Star, Clock, ChevronLeft, Heart, Share2, BadgePercent, Plus, Minus, ShoppingBag, ChevronRight, Flame, Award } from 'lucide-react';

const D = `${import.meta.env.BASE_URL}images/design/`;
interface Item { id: string; n: string; p: number; veg: boolean; img: string; d: string; r: number; best?: boolean; spicy?: boolean }
const MENU: Item[] = [
  { id: 'biryani', n: 'Malabar Chicken Biryani', p: 249, veg: false, img: 'food-biryani', d: 'Kaima rice, slow-cooked chicken, fried onions, raita & pickle.', r: 4.6, best: true },
  { id: 'fry', n: 'Kerala Chicken Fry (5 pcs)', p: 220, veg: false, img: 'food-fry', d: 'Crisp, peppery, curry-leaf tempered.', r: 4.5, best: true, spicy: true },
  { id: 'parotta', n: 'Parotta & Chicken Curry', p: 180, veg: false, img: 'food-parotta', d: 'Two flaky parottas with homestyle curry.', r: 4.4 },
  { id: 'dosa', n: 'Ghee Masala Dosa', p: 120, veg: true, img: 'food-dosa', d: 'Crispy dosa, potato masala, chutney & sambar.', r: 4.5 },
  { id: 'butter', n: 'Butter Chicken', p: 260, veg: false, img: 'food-butter', d: 'Creamy tomato gravy, smoky tandoori chicken.', r: 4.3 },
  { id: 'lava', n: 'Chocolate Lava Cake', p: 140, veg: true, img: 'food-dessert', d: 'Warm molten centre, vanilla scoop.', r: 4.7, best: true },
];
const FREE_AT = 499;

function Veg({ veg }: { veg: boolean }) { return <i className={`fd-veg${veg ? '' : ' non'}`} aria-label={veg ? 'Veg' : 'Non-veg'} />; }

export default function FoodScreen({ start = 0 }: { start?: number }) {
  const [view, setView] = useState<'home' | 'menu'>(start === 1 ? 'menu' : 'home');
  const [mode, setMode] = useState(0);
  const [vegOnly, setVegOnly] = useState(false);
  const [filter, setFilter] = useState<'all' | 'best' | 'spicy'>('all');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [fav, setFav] = useState(false);
  const add = (id: string, d: number) => setCart((c) => { const n = { ...c, [id]: Math.max(0, (c[id] ?? 0) + d) }; if (!n[id]) delete n[id]; return n; });
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = Object.entries(cart).reduce((a, [id, q]) => a + (MENU.find((m) => m.id === id)?.p ?? 0) * q, 0);
  const items = MENU.filter((m) => (!vegOnly || m.veg) && (filter === 'all' || (filter === 'best' ? m.best : m.spicy)));

  return (
    <div className="dz-food">
      {view === 'home' && (
        <div className="dz-view" key="home">
          <header className="fd-top">
            <div><b><MapPin size={16} /> Home <ChevronDown size={15} /></b><small>Kakkanad, Kochi</small></div>
            <span className="me">A</span>
          </header>
          <div className="fd-modes">
            {[['Food', '30 min'], ['Instamart', '14 min'], ['Dineout', 'Book a table']].map(([m, s], i) => (
              <button type="button" key={m} aria-pressed={mode === i} onClick={() => setMode(i)}><b>{m}</b><small>{s}</small></button>
            ))}
          </div>
          <div className="fd-search">
            <div><Search size={17} /> Search “biryani”, “dosa”…<Mic size={17} /></div>
            <button type="button" aria-pressed={vegOnly} onClick={() => setVegOnly(!vegOnly)}><Veg veg /> Veg</button>
          </div>

          <button type="button" className="fd-ai" onClick={() => setView('menu')}>
            <img src={`${D}food-biryani.webp`} alt="" />
            <div>
              <small><Sparkles size={12} /> It’s dinner time</small>
              <b>Craving last Friday’s biryani?</b>
              <span>Malabar House · 25 min · ₹249</span>
            </div>
            <i>Reorder</i>
          </button>

          <div className="fd-cats">
            {[['Biryani', 'food-biryani'], ['Dosa', 'food-dosa'], ['Chicken', 'food-fry'], ['Curries', 'food-butter'], ['Desserts', 'food-dessert']].map(([n, img]) => (
              <button type="button" key={n}><img src={`${D}${img}.webp`} alt="" /><span>{n}</span></button>
            ))}
          </div>

          <div className="fd-h"><h3>Fastest near you</h3><small>under 25 min</small></div>
          {[['Malabar House', 'food-parotta', 4.5, '20–25', 'Kerala · Biryani', '50% off up to ₹100'], ['Dosa Republic', 'food-dosa', 4.4, '15–20', 'South Indian', 'Free delivery'], ['The Butter Co.', 'food-butter', 4.2, '25–30', 'North Indian', '₹125 off above ₹399']].map(([n, img, r, eta, c, off]) => (
            <button type="button" key={n as string} className="fd-rest" onClick={() => setView('menu')}>
              <div className="img"><img src={`${D}${img}.webp`} alt="" /><span className="off"><BadgePercent size={13} /> {off}</span></div>
              <div className="info"><b>{n}</b><span><i className="rt"><Star size={11} fill="currentColor" /> {r}</i> · <Clock size={12} /> {eta} min</span><small>{c}</small></div>
            </button>
          ))}
        </div>
      )}

      {view === 'menu' && (
        <div className="dz-view" key="menu">
          <div className="fd-hero">
            <img src={`${D}rest-hero.webp`} alt="Inside Malabar House" />
            <div className="btns">
              <button type="button" aria-label="Back" onClick={() => setView('home')}><ChevronLeft size={20} /></button>
              <span><button type="button" aria-label="Favourite" aria-pressed={fav} onClick={() => setFav(!fav)}><Heart size={18} fill={fav ? 'currentColor' : 'none'} /></button><button type="button" aria-label="Share"><Share2 size={17} /></button></span>
            </div>
          </div>
          <div className="fd-info">
            <div className="l1"><div><b>Malabar House</b><small>Kerala · Biryani · Kakkanad</small></div><span className="rate"><Star size={13} fill="currentColor" /> 4.5<small>3.7k</small></span></div>
            <div className="l2"><span><Clock size={14} /> 20–25 min</span><span><Award size={14} /> On-time guarantee</span></div>
            <div className="fd-offers"><span><BadgePercent size={15} /> <b>50% off</b> up to ₹100 · WELCOME50</span><span><BadgePercent size={15} /> Free delivery above ₹{FREE_AT}</span></div>
          </div>
          <div className="fd-filters">
            <button type="button" aria-pressed={vegOnly} onClick={() => setVegOnly(!vegOnly)}><Veg veg /> Veg only</button>
            <button type="button" aria-pressed={filter === 'best'} onClick={() => setFilter(filter === 'best' ? 'all' : 'best')}><Award size={14} /> Bestseller</button>
            <button type="button" aria-pressed={filter === 'spicy'} onClick={() => setFilter(filter === 'spicy' ? 'all' : 'spicy')}><Flame size={14} /> Spicy</button>
          </div>
          <h3 className="fd-sec">Recommended <small>{items.length}</small></h3>
          <ul className="fd-menu">
            {items.map((m) => (
              <li key={m.id}>
                <div className="t">
                  <Veg veg={m.veg} />{m.best && <span className="best">Bestseller</span>}
                  <b>{m.n}</b>
                  <span className="p">₹{m.p} <i><Star size={10} fill="currentColor" /> {m.r}</i></span>
                  <small>{m.d}</small>
                </div>
                <div className="img">
                  <img src={`${D}${m.img}.webp`} alt="" loading="lazy" />
                  {cart[m.id]
                    ? <span className="step"><button type="button" aria-label={`Remove ${m.n}`} onClick={() => add(m.id, -1)}><Minus size={14} /></button><b>{cart[m.id]}</b><button type="button" aria-label={`Add another ${m.n}`} onClick={() => add(m.id, 1)}><Plus size={14} /></button></span>
                    : <button type="button" className="addb" onClick={() => add(m.id, 1)}>ADD</button>}
                </div>
              </li>
            ))}
            {!items.length && <li className="none">No dishes match these filters.</li>}
          </ul>
          {count > 0 && (
            <div className="fd-cart">
              <small>{total >= FREE_AT ? '🎉 You’ve unlocked free delivery' : `Add ₹${FREE_AT - total} more for free delivery`}<i style={{ width: `${Math.min(100, (total / FREE_AT) * 100)}%` }} /></small>
              <button type="button"><span><ShoppingBag size={17} /> {count} item{count > 1 ? 's' : ''} · ₹{total}</span><span>View cart <ChevronRight size={16} /></span></button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
