import { useEffect } from 'react';
import type { CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Check, X as XIcon, Mail } from 'lucide-react';
import { CASES, CASE_BY_SLUG } from './cases';
import { EMAIL } from './data';
import { linkTo } from './router';
import './case.css';

const REDUCED = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setMeta(title: string, desc: string) {
  document.title = title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', desc);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', desc);
}

export default function CaseStudy({ slug }: { slug: string }) {
  const c = CASE_BY_SLUG[slug];
  const idx = CASES.findIndex((x) => x.slug === slug);
  const next = CASES[(idx + 1) % CASES.length];

  useEffect(() => {
    if (!c) return;
    const prevTitle = document.title;
    const prevDesc = document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
    setMeta(`${c.name} — Case study · Nasbeer Ahammed`, `${c.tagline} ${c.problem.slice(0, 120)}…`);
    return () => setMeta(prevTitle, prevDesc);
  }, [c]);

  if (!c) {
    return (
      <main className="cs-missing wrap">
        <h1 className="h2">Case study not found</h1>
        <p className="sub">That page doesn't exist (yet).</p>
        <a className="btn primary" href="/#projects" onClick={linkTo('/#projects')}><ArrowLeft size={16} /> Back to projects</a>
      </main>
    );
  }

  return (
    <main className="cs" style={{ '--h': c.hue } as CSSProperties}>
      <header className="cs-hero">
        <div className="cs-media" aria-hidden="true">
          {c.video && !REDUCED
            ? <video src={c.video} poster={c.img} autoPlay muted loop playsInline />
            : <img src={c.img} alt="" />}
        </div>
        <div className="wrap cs-hero-in">
          <a className="cs-back" href="/#projects" onClick={linkTo('/#projects')}><ArrowLeft size={16} /> All projects</a>
          <div className="eyebrow">case-study · {c.kicker}</div>
          <h1 className="cs-title">{c.name}</h1>
          <p className="cs-tag">{c.tagline}</p>
          <div className="cs-meta">
            <div><small>Role</small><span>{c.role}</span></div>
            <div><small>Platforms</small><span>{c.platforms.join(' · ')}</span></div>
            {c.url && <div><small>Live</small><a href={c.url} target="_blank" rel="noopener noreferrer">{c.urlLabel} <ExternalLink size={13} /></a></div>}
          </div>
        </div>
      </header>

      <section className="cs-sec wrap">
        <div className="cs-grid">
          <div className="cs-label">01 · The problem</div>
          <p className="cs-lead">{c.problem}</p>
        </div>
        {c.before && c.after && (
          <div className="cs-ba">
            <div className="cs-col before">
              <h3>Before</h3>
              <ul>{c.before.map((b) => <li key={b}><XIcon size={15} />{b}</li>)}</ul>
            </div>
            <div className="cs-col after">
              <h3>With {c.name.split(' ')[0]}</h3>
              <ul>{c.after.map((b) => <li key={b}><Check size={15} />{b}</li>)}</ul>
            </div>
          </div>
        )}
      </section>

      <section className="cs-sec wrap">
        <div className="cs-grid">
          <div className="cs-label">02 · How I built it</div>
          <ol className="cs-steps">
            {c.approach.map((a, i) => <li key={i} className="rise"><span>{String(i + 1).padStart(2, '0')}</span><p>{a}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="cs-sec wrap">
        <div className="cs-label">03 · Key features</div>
        <div className="cs-feats">
          {c.features.map((f) => (
            <div className="cs-feat rise" key={f.t}>
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cs-sec wrap">
        <div className="cs-split">
          <div>
            <div className="cs-label">04 · What shipped</div>
            <ul className="cs-shipped">{c.shipped.map((s) => <li key={s}><Check size={16} />{s}</li>)}</ul>
            {c.numbers && (
              <div className="cs-numbers">{c.numbers.map(([n, l]) => <div key={l}><b>{n}</b><small>{l}</small></div>)}</div>
            )}
          </div>
          <div>
            <div className="cs-label">05 · Tech stack</div>
            <div className="cs-stack">{c.stack.map((s) => <span key={s}>{s}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="cs-cta wrap">
        <div className="cs-cta-card">
          <div>
            <h2>Want something like {c.name.split(' ')[0]} built?</h2>
            <p>I take products from idea to production — web, mobile and AI. I reply within 24 hours.</p>
          </div>
          <div className="cs-cta-acts">
            <a className="btn primary" href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Project enquiry (via ${c.name} case study)`)}`}><Mail size={16} /> Start a project</a>
            {c.url && <a className="btn ghost" href={c.url} target="_blank" rel="noopener noreferrer">Visit {c.urlLabel} <ExternalLink size={15} /></a>}
          </div>
        </div>
        <a className="cs-next" href={`/work/${next.slug}`} onClick={linkTo(`/work/${next.slug}`)} style={{ '--h': next.hue } as CSSProperties}>
          <img src={next.img} alt="" loading="lazy" />
          <span><small>Next case study</small><b>{next.name}</b></span>
          <ArrowRight />
        </a>
      </section>
    </main>
  );
}
