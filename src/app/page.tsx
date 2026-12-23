'use client'

import { ViewTransition } from 'react'
import Link from 'next/link'
import { LiquidText, settleNext } from '@/components/LiquidText'
import { ScaleFigure } from '@/components/anatomy/scale/Scale'
import { GateFigure } from '@/components/anatomy/gate/Gate'
import { ReviewFigure } from '@/components/anatomy/review/Review'
import { Receipt } from '@/components/Receipt'
import { Cover } from '@/components/Cover'
import { VoxelCard } from '@/components/VoxelCard'
import { LabBar, LabFooter } from '@/components/Chrome'
import { EDUCATION, EXPERIENCE, IMPACT, LINKS, PRINCIPLES, PROJECTS, TONE, type LabProject } from '@/content/lab'
import { Toolkit } from '@/components/Toolkit'
import { CopyEmail } from '@/components/CopyEmail'
import { Odometer } from '@/components/Odometer'
import { ScrollWords } from '@/components/ScrollWords'
import { nowData } from '@/content/now'

/* Each project has its own bench: the rack, the review gantry, the lockbox. */
const FIGURES: Record<LabProject['id'], { fig: React.ReactNode; cap: string }> = {
  quizbuzz: { fig: <ScaleFigure still={0.6} bare />, cap: 'Four servers, at the 10,000 load test' },
  prsentinel: { fig: <ReviewFigure still={0.3} bare />, cap: 'The first wave of agents' },
  smartformflow: { fig: <GateFigure still={0.5} bare />, cap: 'One payment, recorded once' },
}

/** A two-page spread: the coloured page carries the figure, the other the story. */
function Spread({ p }: { p: LabProject }) {
  return (
    <li>
      <Link href={p.href!} className="spread" onClick={() => settleNext(p.id)}>
        <figure aria-hidden className={`spread-plate tone-${TONE[p.id]}`}>
          <div className="spread-fig">{FIGURES[p.id].fig}</div>
          <figcaption>{FIGURES[p.id].cap}</figcaption>
        </figure>
        <div className="spread-text">
          {/* Morphs into the case-study cover title on navigation. */}
          <ViewTransition name={`title-${p.id}`} share="morph">
            <h3>{p.name}</h3>
          </ViewTransition>
          <p>{p.summary}</p>
          <dl className="work-outcomes">
            {p.outcomes.map((o) => (
              <div key={o.label}>
                <dt>{o.n}</dt>
                <dd>{o.label}</dd>
              </div>
            ))}
          </dl>
          <span className="work-cta">
            {p.cta} <span aria-hidden>→</span>
          </span>
        </div>
      </Link>
    </li>
  )
}

export default function Home() {
  return (
    <main className="lab">
      <LabBar tone="signal" />

      <Cover />

      {/* ── The short version ─────────────────────────────────── */}
      <section className="impact tone-dark" data-tone="dark" aria-label="Impact in numbers">
        <dl>
          {IMPACT.map((m) => (
            <div key={m.label}>
              <dt>
                <Odometer value={m.n} />
              </dt>
              <dd>{m.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ── Selected work: one spread each ────────────────────── */}
      <section id="work" className="work" aria-label="Selected work">
        <LiquidText text="What I’ve shipped" as="h2" className="lab-h2" />
        <ol>
          {PROJECTS.map((p) => (
            <Spread key={p.id} p={p} />
          ))}
        </ol>
      </section>

      {/* ── About: who I am, and how I build ──────────────────── */}
      <section id="about" className="screen about" aria-label="About">
        <ScrollWords
          className="about-quote"
          text="I’d rather a system be boring and correct than clever and fragile."
        />
        <div className="about-grid">
          <VoxelCard />
          <div className="about-copy">
            <LiquidText text="Building things that don’t break." as="h2" className="lab-h2" />
            <p className="about-body lab-dropcap">
              My degrees are an MSc and a BSc in Computer Science. My work is production
              systems: job queues that never lose a job, real-time APIs, and infrastructure that scales itself and holds
              at 3am.
            </p>
            <dl className="profile-facts">
              <dt>Building</dt>
              <dd>{nowData.building}</dd>
              <dt>Reading</dt>
              <dd>{nowData.learning}</dd>
            </dl>
          </div>
          <ul className="principles">
            {PRINCIPLES.map((p) => (
              <li key={p.t}>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Experience & education ────────────────────────────── */}
      <section id="experience" className="screen exp" aria-label="Experience">
        <div className="exp-grid">
          <div className="exp-side">
            <LiquidText text="Where I work" as="h2" className="lab-h2" />
            <div className="exp-edu">
              <span className="lab-kicker">Education</span>
              {EDUCATION.map((ed) => (
                <div key={ed.what} className="exp-edu-row">
                  <strong>{ed.what}</strong>
                  <span>
                    {ed.where} · {ed.when}
                  </span>
                  <span className="exp-note">{ed.note}</span>
                </div>
              ))}
            </div>
          </div>
          {EXPERIENCE.map((e) => (
            <article key={e.org} className="exp-job">
              <header>
                <h3>{e.role}</h3>
                <span className="exp-when">{e.when}</span>
                <p>
                  <strong>{e.org}</strong> — {e.where}
                </p>
              </header>
              <ul>
                {e.points.map((pt) => (
                  <li key={pt.k}>
                    <span className="exp-k">{pt.k}</span>
                    <span>{pt.t}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ── Capabilities ──────────────────────────────────────── */}
      <Toolkit />

      {/* ── Contact ───────────────────────────────────────────── */}
      <section id="contact" className="screen contact">
        <Receipt
          head={
            <>
              <LiquidText text="Send a request." as="h2" className="lab-h2" />
              <p className="lab-dek">Hiring or building something? Pick a message, add your name and email, press the key.</p>
            </>
          }
          foot={
            <>
              <ul className="contact-inline">
                <li>
                  <CopyEmail />
                </li>
                <li>
                  <a href={LINKS.cal} target="_blank" rel="noopener noreferrer">
                    Book a call <span aria-hidden>↗</span>
                  </a>
                </li>
                <li>
                  <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn <span aria-hidden>↗</span>
                  </a>
                </li>
                <li>
                  <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
                    GitHub <span aria-hidden>↗</span>
                  </a>
                </li>
                {LINKS.twitter && (
                  <li>
                    <a href={LINKS.twitter} target="_blank" rel="noopener noreferrer">
                      X <span aria-hidden>↗</span>
                    </a>
                  </li>
                )}
                <li>
                  <a href={LINKS.resume} target="_blank" rel="noopener noreferrer">
                    Résumé <span aria-hidden>↗</span>
                  </a>
                </li>
              </ul>
              <p className="contact-note">
                <span className="cover-dot" /> Replies within a day · IST (UTC+5:30) · open to remote
              </p>
            </>
          }
        />
      </section>

      <LabFooter />
    </main>
  )
}
