import { useRef, useState } from 'react';
import type { PointerEvent as RPointerEvent } from 'react';
import { Search, ChevronDown, Sparkles, Star, Package, CalendarPlus, ShieldAlert, Paperclip, Check, PenLine, Reply } from 'lucide-react';

const D = `${import.meta.env.BASE_URL}images/design/`;
type Tag = 'reply' | 'security' | 'delivery' | null;
interface Mail { id: number; from: string; color: string; subject: string; snippet: string; time: string; tag: Tag; chip?: { icon: 'pkg' | 'cal' | 'sec' | 'reply'; text: string }; photo?: boolean; unread?: boolean; lane: 'priority' | 'others' }

const MAILS: Mail[] = [
  { id: 1, from: 'Sam Rivera', color: '#1e8e5a', subject: 'Photos from the lagoon trip!', snippet: 'Finally sorted them — the boat one is my favourite…', time: '6:11 PM', tag: 'reply', photo: true, unread: true, lane: 'priority', chip: { icon: 'reply', text: 'Suggested: "These are amazing! 😍"' } },
  { id: 2, from: 'Northwind Bank', color: '#c0392b', subject: 'New sign-in from Chrome on Mac', snippet: 'We noticed a new sign-in to your account near Kochi…', time: '5:43 PM', tag: 'security', unread: true, lane: 'priority', chip: { icon: 'sec', text: 'Review sign-in' } },
  { id: 3, from: 'Priya Nair', color: '#8e44ad', subject: 'Design review — Thursday?', snippet: 'Could we move the review to Thu 3 PM? I’ll share the deck…', time: '4:02 PM', tag: 'reply', unread: true, lane: 'priority', chip: { icon: 'cal', text: 'Add Thu, 3:00 PM' } },
  { id: 4, from: 'Parcelly', color: '#d68910', subject: 'Your order is out for delivery', snippet: 'Aurel Pebble speaker · arriving today by 8 PM', time: '1:23 PM', tag: 'delivery', lane: 'priority', chip: { icon: 'pkg', text: 'Track · 3 stops away' } },
  { id: 5, from: 'Kite Air', color: '#2471a3', subject: 'Check-in is open for BLR → DXB', snippet: 'Your flight KA 512 departs Fri 09:40. Choose your seat…', time: '11:05 AM', tag: 'delivery', lane: 'priority', chip: { icon: 'cal', text: 'Add Fri, 9:40 AM' } },
  { id: 6, from: 'Loop Studio', color: '#16a085', subject: 'December product update', snippet: 'Faster builds, cheaper preview deploys and a new dashboard…', time: '9:53 AM', tag: null, lane: 'others' },
  { id: 7, from: 'Cloudsafe', color: '#7d3c98', subject: 'You’ve used 82% of your storage', snippet: 'Free up space or upgrade to keep backing up photos…', time: '9:01 AM', tag: null, lane: 'others' },
];
const ICON = { pkg: Package, cal: CalendarPlus, sec: ShieldAlert, reply: Reply };

function Row({ m, onDone, star, onStar }: { m: Mail; onDone: () => void; star: boolean; onStar: () => void }) {
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const start = useRef<number | null>(null);
  const down = (e: RPointerEvent) => { start.current = e.clientX; setDragging(true); (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); };
  const move = (e: RPointerEvent) => { if (start.current !== null) setDx(Math.min(0, e.clientX - start.current)); };
  const up = () => { if (dx < -110) onDone(); setDx(0); start.current = null; setDragging(false); };
  const Chip = m.chip ? ICON[m.chip.icon] : null;
  return (
    <div className="ml-row-wrap">
      <div className="ml-done-bg" style={{ opacity: Math.min(1, -dx / 110) }}><Check size={18} /> Done</div>
      <article className={`ml-row${m.unread ? ' unread' : ''}`} style={{ transform: `translateX(${dx}px)`, transition: dragging ? 'none' : 'transform .25s' }}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <span className="av" style={{ background: m.color }}>{m.from[0]}</span>
        <div className="main">
          <div className="l1"><b>{m.from}</b><time>{m.time}</time></div>
          <div className="subj">{m.subject}</div>
          <div className="snip">{m.snippet}</div>
          {(m.chip || m.photo) && (
            <div className="extras">
              {m.photo && <img src={`${D}mail-photo.webp`} alt="Lagoon photo attachment" />}
              {m.chip && Chip && <span className={`chip ${m.chip.icon}`}><Chip size={13} /> {m.chip.text}</span>}
            </div>
          )}
        </div>
        <button type="button" className={`star${star ? ' on' : ''}`} aria-label="Star" aria-pressed={star} onClick={(e) => { e.stopPropagation(); onStar(); }} onPointerDown={(e) => e.stopPropagation()}>
          <Star size={16} fill={star ? 'currentColor' : 'none'} />
        </button>
      </article>
    </div>
  );
}

export default function MailScreen() {
  const [lane, setLane] = useState<'priority' | 'others' | 'done'>('priority');
  const [filter, setFilter] = useState<Tag>(null);
  const [done, setDone] = useState<number[]>([]);
  const [stars, setStars] = useState<number[]>([3]);
  const [toast, setToast] = useState('');

  const list = MAILS.filter((m) => (lane === 'done' ? done.includes(m.id) : !done.includes(m.id) && m.lane === lane)).filter((m) => !filter || m.tag === filter);
  const count = (t: Tag) => MAILS.filter((m) => m.tag === t && !done.includes(m.id)).length;
  const markDone = (id: number) => { setDone((d) => [...d, id]); setToast('Marked as done'); window.setTimeout(() => setToast(''), 1500); };

  return (
    <div className="dz-mail">
      <header className="ml-top">
        <span className="me">A</span>
        <button type="button" className="box">Inbox <ChevronDown size={15} /></button>
        <button type="button" aria-label="Search" className="ic"><Search size={18} /></button>
      </header>

      <section className="ml-brief">
        <div className="hd"><Sparkles size={15} /> Your evening brief</div>
        <p>Hi Alex — <b>{count('reply')} people</b> are waiting on you, there’s <b>1 sign-in</b> to check and <b>{count('delivery')} things</b> on the way.</p>
        <div className="chips">
          {([['reply', 'Needs reply'], ['security', 'Security'], ['delivery', 'Travel & deliveries']] as [Tag, string][]).map(([t, l]) => (
            <button type="button" key={l} aria-pressed={filter === t} onClick={() => { setLane('priority'); setFilter(filter === t ? null : t); }}>{l} <b>{count(t)}</b></button>
          ))}
        </div>
      </section>

      <nav className="ml-lanes" aria-label="Inbox lanes">
        {(['priority', 'others', 'done'] as const).map((l) => (
          <button type="button" key={l} aria-pressed={lane === l} onClick={() => { setLane(l); setFilter(null); }}>
            {l === 'priority' ? 'Priority' : l === 'others' ? 'Others' : 'Done'}
            {l === 'done' && done.length > 0 && <b>{done.length}</b>}
          </button>
        ))}
      </nav>

      <div className="ml-list">
        {list.map((m) => <Row key={m.id} m={m} onDone={() => markDone(m.id)} star={stars.includes(m.id)} onStar={() => setStars((s) => (s.includes(m.id) ? s.filter((x) => x !== m.id) : [...s, m.id]))} />)}
        {!list.length && <div className="ml-empty"><Check size={22} /><b>All clear</b><small>{lane === 'done' ? 'Swipe an email left to mark it done.' : 'Nothing here right now.'}</small></div>}
        {lane !== 'done' && list.length > 0 && <div className="ml-hint"><Paperclip size={12} /> Tip: swipe an email left to mark it done</div>}
      </div>

      <div className="ml-float">
      {toast && <div className="ml-toast">{toast} · <button type="button" onClick={() => setDone((d) => d.slice(0, -1))}>Undo</button></div>}
      <button type="button" className="ml-write"><PenLine size={17} /> Write <Sparkles size={13} /></button>
      </div>
    </div>
  );
}
