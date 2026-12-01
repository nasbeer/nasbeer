import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { ChevronLeft, Search, ShoppingBag, Star, Sparkles, Truck, RotateCcw, Check, Minus, Plus, Box, Heart, ShieldCheck } from 'lucide-react';

const D = `${import.meta.env.BASE_URL}images/design/`;
const COLORS = [
  { id: 'sand', name: 'Sand', swatch: '#d9c6a5', bg: '#f3ebdd', ink: '#3b2f22', img: `${D}prod-sand.webp` },
  { id: 'midnight', name: 'Midnight', swatch: '#1f2a44', bg: '#dfe4ef', ink: '#18213a', img: `${D}prod-midnight.webp` },
  { id: 'sage', name: 'Sage', swatch: '#a9b8a0', bg: '#e6ece1', ink: '#27321f', img: `${D}prod-sage.webp` },
];
const PROS: [string, number][] = [['Rich, warm bass', 92], ['24h battery', 88], ['Waterproof', 81]];
const CONS: [string, number][] = [['A bit heavy', 34], ['App pairing', 18]];

function useCountdown(seconds: number) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    const t = window.setInterval(() => setLeft((s) => (s > 0 ? s - 1 : seconds)), 1000);
    return () => window.clearInterval(t);
  }, [seconds]);
  const h = Math.floor(left / 3600), m = Math.floor((left % 3600) / 60), s = left % 60;
  return [h, m, s].map((n) => String(n).padStart(2, '0')).join(':');
}

export default function ProductScreen() {
  const [c, setC] = useState(COLORS[0]);
  const [qty, setQty] = useState(1);
  const [cart, setCart] = useState(2);
  const [added, setAdded] = useState(false);
  const [fav, setFav] = useState(false);
  const deal = useCountdown(4 * 3600 + 12 * 60 + 9);

  const add = () => {
    setCart((n) => n + qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="dz-shop" style={{ '--bg': c.bg, '--ink': c.ink, '--sw': c.swatch } as CSSProperties}>
      <header className="sh-top">
        <button type="button" aria-label="Back"><ChevronLeft size={20} /></button>
        <div className="sh-search"><Search size={15} /> Search Aurel, speakers…</div>
        <button type="button" aria-label={`Cart, ${cart} items`} className={`sh-cart${added ? ' bump' : ''}`}><ShoppingBag size={19} /><b>{cart}</b></button>
      </header>

      <div className="sh-hero">
        {COLORS.map((x) => <img key={x.id} src={x.img} alt={x.id === c.id ? `Aurel Pebble speaker in ${x.name}` : ''} className={x.id === c.id ? 'on' : ''} />)}
        <span className="sh-badge">#1 in Portable Speakers</span>
        <button type="button" className="sh-fav" aria-pressed={fav} aria-label="Save" onClick={() => setFav(!fav)}><Heart size={17} fill={fav ? 'currentColor' : 'none'} /></button>
        <button type="button" className="sh-ar"><Box size={14} /> View in your room</button>
      </div>

      <section className="sh-body">
        <div className="sh-brand mt-6">Aurel · Visit the store</div>
        <h1>Aurel Pebble Portable Bluetooth Speaker</h1>
        <div className="sh-rating">
          <span className="stars">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={13} fill={i < 4 ? 'currentColor' : 'none'} />)}</span>
          <b>4.6</b><span>2,184 ratings</span>
        </div>

        <div className="sh-price">
          <div>
            <span className="off">-25%</span>
            <b>$149</b><s>$199</s>
          </div>
          <div className="deal">Deal ends in <b>{deal}</b></div>
        </div>

        <div className="sh-colors">
          <span>Colour: <b>{c.name}</b></span>
          <div>
            {COLORS.map((x) => (
              <button type="button" key={x.id} aria-label={x.name} aria-pressed={x.id === c.id} onClick={() => setC(x)} style={{ background: x.swatch }} />
            ))}
          </div>
        </div>

        <div className="sh-card sh-delivery">
          <div className="row"><Truck size={18} /><div><b>Arrives Thu, Dec 4</b><small>Order within 3h 20m · Free delivery</small></div></div>
          <ol className="tl"><li className="done">Today</li><li>Ships Tue</li><li>Thu</li></ol>
          <div className="row small"><RotateCcw size={15} /> Free 30-day returns <ShieldCheck size={15} /> 2-year warranty</div>
        </div>

        <div className="sh-card sh-ai">
          <div className="head " style={{ marginBottom: '-0.05rem' }}><Sparkles size={16} /> <b>What buyers say</b><small>from 2,184 reviews</small></div>
          <p>Loved for its <mark>warm sound</mark> and <mark>battery life</mark>; a few find it a little heavy to carry.</p>
          <div className="bars">
            {PROS.map(([t, v]) => <div key={t} className="bar pro"><span>{t}</span><i style={{ width: `${v}%` }} /><em>{v}%</em></div>)}
            {CONS.map(([t, v]) => <div key={t} className="bar con"><span>{t}</span><i style={{ width: `${v}%` }} /><em>{v}%</em></div>)}
          </div>
          <button type="button" className="sh-link">Read reviews →</button>
        </div>

        <div className="sh-specs">
          {[['24h', 'battery'], ['IP67', 'waterproof'], ['540g', 'weight'], ['USB-C', 'fast charge']].map(([a, b]) => <div key={b}><b>{a}</b><small>{b}</small></div>)}
        </div>
      </section>

      <footer className="sh-bar">
        <div className="qty">
          <button type="button" aria-label="Fewer" onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus size={14} /></button>
          <b>{qty}</b>
          <button type="button" aria-label="More" onClick={() => setQty((q) => Math.min(9, q + 1))}><Plus size={14} /></button>
        </div>
        <button type="button" className={`add${added ? ' ok' : ''}`} onClick={add}>{added ? <><Check size={16} /> Added</> : 'Add to cart'}</button>
        <button type="button" className="buy">Buy now</button>
      </footer>
    </div>
  );
}
