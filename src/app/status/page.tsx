import type { Metadata } from 'next'
import { LabBar, LabFooter } from '@/components/Chrome'
import { LiquidText } from '@/components/LiquidText'
import { StatusLive } from '@/components/StatusLive'
import { BUILD } from '@/content/site'

export const metadata: Metadata = {
  title: 'Status',
  description: 'The build running this site, and how fast it answers you right now.',
}

/** The site's own status page — observability by default, applied to the portfolio. */
export default function Status() {
  return (
    <main className="lab">
      <LabBar />
      <section className="screen doc">
        <span className="lab-kicker">Status</span>
        <LiquidText text="How this site is doing." as="h1" trigger="load" className="lab-h2 doc-title" />
        <p className="lab-dek">
          I write about observability, so the portfolio reports on itself. Everything here is live
          or stamped by the build; nothing is typed in by hand.
        </p>

        <div className="doc-grid">
          <StatusLive />

          <section className="doc-block" aria-labelledby="build-h">
            <header className="doc-block-head">
              <h2 id="build-h">Build — baked in at deploy</h2>
            </header>
            <dl className="doc-kv">
              <dt>Version</dt>
              <dd>v{BUILD.version}</dd>
              <dt>Commit</dt>
              <dd>{BUILD.commit}</dd>
              <dt>Built</dt>
              <dd>{BUILD.builtAt ? BUILD.builtAt.replace('T', ' ').slice(0, 16) + ' UTC' : 'unknown'}</dd>
              <dt>Machine-readable</dt>
              <dd>
                <a href="/api/status">/api/status</a> · or <code>curl</code> the home page
              </dd>
            </dl>
          </section>
        </div>
      </section>
      <LabFooter />
    </main>
  )
}
