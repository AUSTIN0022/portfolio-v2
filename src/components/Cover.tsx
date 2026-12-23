'use client'

import { nowData } from '@/content/now'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { LINKS } from '@/content/lab'
import { LiquidText, settleNext } from './LiquidText'

const LINES = [
  { id: 'quizbuzz', name: 'Qaselo', t: 'Load-tested for ten thousand at once' },
  { id: 'prsentinel', name: 'PR Sentinel', t: 'Eleven agents read your pull request' },
  { id: 'smartformflow', name: 'SmartFormFlow', t: 'A payment, recorded exactly once' },
]

/**
 * The front page as a magazine cover: name behind the portrait, surname in
 * front of it, cover lines that open the case studies. The three layers drift
 * apart slightly with the pointer, and with scroll (site.css → .cover).
 */
export function Cover() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current!
    if (!matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0
    const loop = () => {
      x += (tx - x) * 0.08
      y += (ty - y) * 0.08
      el.querySelectorAll<HTMLElement>('[data-depth]').forEach((l) => {
        const d = Number(l.dataset.depth)
        l.style.transform = `translate3d(${(x * d).toFixed(2)}px, ${(y * d * 0.6).toFixed(2)}px, 0)`
      })
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(loop) : 0
    }
    const to = (nx: number, ny: number) => {
      tx = nx
      ty = ny
      if (!raf) raf = requestAnimationFrame(loop)
    }
    const move = (e: PointerEvent) => to(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5)
    const leave = () => to(0, 0)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <section ref={ref} className="cover tone-signal" data-tone="signal">
      <h1 className="sr-only">Austin Makasare</h1>
      <div className="cover-mast" aria-hidden>
        <div data-depth="-14">
          <LiquidText text="AUSTIN" trigger="load" delay={60} stagger={45} duration={1100} />
        </div>
      </div>
      <div className="cover-face">
        <div data-depth="16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cover-portrait.webp" width={640} height={961} fetchPriority="high" alt="Voxel portrait of Austin in a navy hoodie and clear glasses" />
        </div>
      </div>
      <div className="cover-sur" aria-hidden>
        <div data-depth="34">Makasare</div>
      </div>

      <ol className="cover-lines">
        {LINES.map((l) => (
          <li key={l.id}>
            <Link href={`/${l.id}`} onClick={() => settleNext(l.id)}>
              <strong>{l.t}</strong>
              <span>{l.name}</span>
            </Link>
          </li>
        ))}
      </ol>

      <div className="cover-who">
        <p>Backend-focused full-stack engineer. I ship complete products, and the systems underneath them.</p>
        <div className="cover-ctas">
          <a href="#work" className="cover-cta">
            See the work <span aria-hidden>↓</span>
          </a>
          <a href={LINKS.resume} target="_blank" rel="noopener noreferrer" className="cover-cta cover-cta--ghost">
            Résumé
          </a>
        </div>
        <p className="cover-open">{nowData.open}. India, remote-ready.</p>
      </div>
    </section>
  )
}
