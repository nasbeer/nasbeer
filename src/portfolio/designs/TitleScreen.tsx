import { useState } from 'react';
import { X, Cast, Send, Play, Plus, Check, ThumbsUp, Download, CircleCheck, Sparkles } from 'lucide-react';

const D = `${import.meta.env.BASE_URL}images/design/`;
const EPS: Record<number, { t: string; d: string; m: number; p: number; img: string }[]> = {
  1: [
    { t: 'Low Water', d: 'A tide gauge stops working, and Mira finds the city was never meant to stay dry.', m: 52, p: 100, img: 'ep-1' },
    { t: 'Rooftops', d: 'A chase across the drowned district leads to an impossible signal.', m: 48, p: 100, img: 'ep-2' },
    { t: 'The Gauge Room', d: 'Inside the Tidal Authority, the maps don’t match the sea.', m: 55, p: 100, img: 'ep-3' },
  ],
  2: [
    { t: 'Breakwater', d: 'Six months later, the walls are rising — and so is the water.', m: 51, p: 100, img: 'ep-4' },
    { t: 'Glass Tunnel', d: 'Mira follows the signal under the harbour.', m: 47, p: 100, img: 'ep-1' },
    { t: 'Signal Fire', d: 'The lighthouse keeper knows more than he says.', m: 54, p: 58, img: 'ep-2' },
    { t: 'High Tide', d: 'Everything the city buried comes back up.', m: 58, p: 0, img: 'ep-3' },
  ],
};

export default function TitleScreen() {
  const [season, setSeason] = useState(2);
  const [tab, setTab] = useState<'eps' | 'why' | 'extras'>('eps');
  const [listed, setListed] = useState(false);
  const [liked, setLiked] = useState(false);
  const [dl, setDl] = useState<string[]>([]);

  return (
    <div className="dz-title">
      <div className="tt-hero">
        <img src={`${D}show-key.webp`} alt="Neon Tide key art" />
        <div className="tt-top">
          <button type="button" aria-label="Close"><X size={18} /></button>
          <span>
            <button type="button" aria-label="Cast"><Cast size={17} /></button>
            <button type="button" aria-label="Share"><Send size={16} /></button>
          </span>
        </div>
        <div className="tt-head">
          <span className="tt-series">ORIGINAL SERIES</span>
          <h1>NEON<br />TIDE</h1>
          <div className="tt-meta"><b>Top 10 today</b><span>2026</span><span className="pill">16+</span><span>2 Seasons</span><span className="pill">HDR</span></div>
        </div>
      </div>

      <section className="tt-body">
        <button type="button" className="tt-play">
          <Play size={18} fill="currentColor" />
          <span><b>Resume S2:E3</b><small>“Signal Fire” · 23 min left</small></span>
          <i style={{ width: '58%' }} />
        </button>
        <div className="tt-acts">
          <button type="button" aria-pressed={listed} onClick={() => setListed(!listed)}>{listed ? <Check size={20} /> : <Plus size={20} />}<small>My List</small></button>
          <button type="button" aria-pressed={liked} onClick={() => setLiked(!liked)}><ThumbsUp size={19} fill={liked ? 'currentColor' : 'none'} /><small>Rate</small></button>
          <button type="button"><Download size={19} /><small>Season</small></button>
        </div>

        <p className="tt-syn">In a city that floods every night, a tide engineer chases a signal from under the sea — and the people who want it silenced.</p>
        <p className="tt-cast"><span>Starring</span> Ava Marin, Theo Lund, Kemi Ade · <span>Created by</span> J. Okafor</p>

        <nav className="tt-tabs" role="tablist">
          {([['eps', 'Episodes'], ['why', 'Why you’ll like it'], ['extras', 'Extras']] as const).map(([k, l]) => (
            <button type="button" role="tab" key={k} aria-selected={tab === k} onClick={() => setTab(k)}>{l}</button>
          ))}
        </nav>

        {tab === 'eps' && (
          <>
            <div className="tt-seasons">
              {[1, 2].map((s) => <button type="button" key={s} aria-pressed={season === s} onClick={() => setSeason(s)}>Season {s}</button>)}
              <small>{EPS[season].length} episodes</small>
            </div>
            <ol className="tt-eps">
              {EPS[season].map((e, i) => {
                const id = `${season}-${i}`;
                const got = dl.includes(id);
                return (
                  <li key={id}>
                    <div className="still">
                      <img src={`${D}${e.img}.webp`} alt="" loading="lazy" />
                      <Play size={18} fill="currentColor" />
                      {e.p > 0 && <i style={{ width: `${e.p}%` }} />}
                    </div>
                    <div className="txt">
                      <b>{i + 1}. {e.t}</b>
                      <small>{e.m}m{e.p === 100 ? ' · Watched' : e.p > 0 ? ' · In progress' : ''}</small>
                      <p>{e.d}</p>
                    </div>
                    <button type="button" className={`dl${got ? ' on' : ''}`} aria-label={got ? 'Downloaded' : 'Download'} onClick={() => setDl((d) => (got ? d.filter((x) => x !== id) : [...d, id]))}>
                      {got ? <CircleCheck size={19} /> : <Download size={18} />}
                    </button>
                  </li>
                );
              })}
            </ol>
          </>
        )}
        {tab === 'why' && (
          <ul className="tt-why">
            <li><Sparkles size={15} /><span>You finished <b>Deep Static</b> — same slow-burn mystery.</span></li>
            <li><Sparkles size={15} /><span>You often watch <b>sci-fi thrillers</b> late at night.</span></li>
            <li><Sparkles size={15} /><span>Moody, rain-soaked visuals like <b>The Harbour</b>, which you rated 👍.</span></li>
          </ul>
        )}
        {tab === 'extras' && (
          <div className="tt-extras">
            <div><img src={`${D}show-wide.webp`} alt="" loading="lazy" /><b>Season 2 trailer</b><small>2m 14s</small></div>
            <div><img src={`${D}ep-4.webp`} alt="" loading="lazy" /><b>Building the drowned city</b><small>Behind the scenes · 8m</small></div>
          </div>
        )}
      </section>
    </div>
  );
}
