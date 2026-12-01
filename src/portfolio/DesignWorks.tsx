import { useEffect, useState } from 'react';
import type { ComponentType, CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, Hand, Info } from 'lucide-react';
import { DESIGNS, DESIGN_BY_SLUG } from './designs/meta';
import Phone from './designs/Phone';
import ProductScreen from './designs/ProductScreen';
import MailScreen from './designs/MailScreen';
import PlaceScreen from './designs/PlaceScreen';
import TitleScreen from './designs/TitleScreen';
import EvScreen from './designs/EvScreen';
import MusicScreen from './designs/MusicScreen';
import FoodScreen from './designs/FoodScreen';
import TravelScreen from './designs/TravelScreen';
import { linkTo } from './router';
import './designs/designs.css';
import './design-works.css';

const SCREENS: Record<string, ComponentType<{ start?: number }>> = {
  'shop-product': ProductScreen,
  'mail-inbox': MailScreen,
  'maps-place': PlaceScreen,
  'stream-title': TitleScreen,
  'ev-companion': EvScreen,
  'music-home': MusicScreen,
  'food-delivery': FoodScreen,
  'travel-flights': TravelScreen,
};
const TRY: Record<string, string> = {
  'shop-product': 'Pick a colour, change the quantity, then Add to cart.',
  'mail-inbox': 'Tap the brief chips to filter, star an email, or drag a row to the left.',
  'maps-place': 'Switch travel modes and drag the sheet handle up and down.',
  'stream-title': 'Switch seasons, download an episode, or open "Why you’ll like it".',
  'ev-companion': 'Press and hold the lock, tap the range ring for Charging (drag the limit), or Climate to set the dial and pre-cool.',
  'music-home': 'Change the mood, play a quick pick, then open the player for synced lyrics and the queue.',
  'food-delivery': 'Tap the AI reorder card or a restaurant, filter the menu, and add dishes to watch the cart.',
  'travel-flights': 'Swap the cities, change travellers or cabin, then Find flights: pick a date bar, a departure and a return, a fare, and seats for everyone.',
};

/** Home-page section: one card per concept. */
export function DesignSection() {
  return (
    <section id="designs" className="dw">
      <div className="wrap">
        <div className="head">
          <div className="eyebrow">open ./design · UI/UX concepts</div>
          <h2 className="h2">Apps you use, <em>reimagined.</em></h2>
          <p className="sub">Concept redesigns of everyday apps — each one starts from a real frustration and is built as a working, tappable prototype.</p>
        </div>
        <div className="dw-grid">
          {DESIGNS.map((d) => (
            <a key={d.slug} className="dw-card rise" href={`/design/${d.slug}`} onClick={linkTo(`/design/${d.slug}`)} style={{ '--h': d.hue } as CSSProperties}
              data-guide={d.guide}>
              <div className="dw-shot"><img src={d.cover} alt={`${d.app} concept screen`} loading="lazy" /></div>
              <div className="dw-txt">
                <small>{d.app} · concept</small>
                <h3>{d.title}</h3>
                <p>{d.problem.split('. ')[0].replace(/\.$/, '')}.</p>
                <span className="dw-go">Try the prototype <ArrowRight size={15} /></span>
              </div>
            </a>
          ))}
        </div>
        <p className="dw-note"><Info size={13} /> Unofficial concept work, not affiliated with or endorsed by the companies named. Product, place, show and people names are fictional.</p>
      </div>
    </section>
  );
}

function usePhoneScale() {
  const calc = () => Math.min(1, (window.innerHeight - 130) / 868, (window.innerWidth - 32) / 414);
  const [s, setS] = useState(calc);
  useEffect(() => {
    const on = () => setS(calc());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return Math.max(0.55, s);
}

/** /design/<slug>: the live prototype next to the design notes. */
export function DesignPage({ slug }: { slug: string }) {
  const d = DESIGN_BY_SLUG[slug];
  const scale = usePhoneScale();
  const [screen, setScreen] = useState(0);
  const i = DESIGNS.findIndex((x) => x.slug === slug);
  const next = DESIGNS[(i + 1) % DESIGNS.length];

  useEffect(() => {
    if (!d) return;
    const prev = document.title;
    document.title = `${d.app} concept — ${d.title} · Nasbeer Ahammed`;
    return () => { document.title = prev; };
  }, [d]);

  if (!d) {
    return (
      <main className="dw-page wrap">
        <h1 className="h2">Concept not found</h1>
        <a className="btn primary" href="/#designs" onClick={linkTo('/#designs')}><ArrowLeft size={16} /> All concepts</a>
      </main>
    );
  }
  const Screen = SCREENS[slug];
  return (
    <main className="dw-page" style={{ '--h': d.hue } as CSSProperties}>
      <div className="wrap dw-layout">
        <div className="dw-stage">
          <Phone dark={d.dark} scale={scale} label={`${d.app} concept prototype`}><Screen key={screen} start={screen} /></Phone>
          {d.screens && (
            <div className="dw-screens" role="group" aria-label="Jump to screen">
              {d.screens.map((n, k) => <button type="button" key={n} aria-pressed={screen === k} onClick={() => setScreen(k)}>{n}</button>)}
            </div>
          )}
        </div>
        <div className="dw-notes">
          <a className="cs-back" href="/#designs" onClick={linkTo('/#designs')}><ArrowLeft size={16} /> All concepts</a>
          <div className="eyebrow">concept · {d.kicker}</div>
          <h1 className="dw-title">{d.app}: <em>{d.title}</em></h1>
          <p className="dw-problem">{d.problem}</p>
          <div className="dw-try"><Hand size={16} /> <span><b>Try it:</b> {TRY[slug]}</span></div>
          <h2>What I changed</h2>
          <ol className="dw-moves">
            {d.moves.map(([t, b], k) => <li key={t}><span>{String(k + 1).padStart(2, '0')}</span><div><b>{t}</b><p>{b}</p></div></li>)}
          </ol>
          <p className="dw-note"><Info size={13} /> Unofficial concept, not affiliated with {d.app}. Names, products and imagery are fictional (imagery generated with Higgsfield).</p>
          <a className="cs-next" href={`/design/${next.slug}`} onClick={linkTo(`/design/${next.slug}`)} style={{ '--h': next.hue } as CSSProperties}>
            <img src={next.cover} alt="" loading="lazy" />
            <span><small>Next concept</small><b>{next.app}: {next.title}</b></span>
            <ArrowRight />
          </a>
        </div>
      </div>
    </main>
  );
}
