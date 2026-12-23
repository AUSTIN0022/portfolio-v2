import { STACK } from '@/content/lab'
import { LiquidText } from './LiquidText'

/** The tools, set as plain lines of type: nothing here dates when a logo changes. */
export function Toolkit() {
  return (
    <section className="screen stack" aria-labelledby="stack-h">
      <header className="screen-head">
        <LiquidText text="The toolkit" as="h2" className="lab-h2" />
      </header>
      <dl className="tools">
        {STACK.map(([group, items]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>{items}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
