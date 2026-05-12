import { useState } from 'react'
import { PinButton } from './components/PinButton'
import styles from './App.module.css'

type LogKind = 'pinned' | 'unpinned' | 'visible' | 'hidden'

interface LogEntry {
  id: number
  kind: LogKind
  source: string
  time: string
}

function App() {
  // Uncontrolled demo
  const [uncontrolledVisible, setUncontrolledVisible] = useState(true)

  // Controlled demo
  const [controlledPinned, setControlledPinned] = useState(false)
  const [controlledVisible, setControlledVisible] = useState(true)

  // Event log
  const [log, setLog] = useState<LogEntry[]>([])

  const pushLog = (kind: LogKind, source: string) => {
    setLog(prev => [
      {
        id: Date.now() + Math.random(),
        kind,
        source,
        time: new Date().toLocaleTimeString(),
      },
      ...prev,
    ].slice(0, 20))
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Pin Button — Challenge #1</h1>
        <p>
          Reusable component meeting 4 requirements: visibility, pin/unpin,
          hover, light/dark theme. Toggle your OS theme to see Req 4 in action.
        </p>
      </header>

      <div className={styles.grid}>
        {/* ───────────────── Uncontrolled ───────────────── */}
        <section className={styles.panel}>
          <h2 className={styles.panelTitle}>Uncontrolled</h2>
          <p className={styles.panelDesc}>
            <code>defaultPinned</code> seeds the initial state. The component
            owns it after that. Click the button to toggle.
          </p>

          <div className={styles.demo}>
            <PinButton
              visible={uncontrolledVisible}
              onPinned={() => pushLog('pinned', 'uncontrolled')}
              onUnpinned={() => pushLog('unpinned', 'uncontrolled')}
              onVisibilityChange={visible =>
                pushLog(visible ? 'visible' : 'hidden', 'uncontrolled')
              }
            />
          </div>

          <div className={styles.controls}>
            <button
              type="button"
              onClick={() => setUncontrolledVisible(v => !v)}
            >
              Toggle visible
            </button>
          </div>

          <div className={styles.statusRow}>
            <span>
              visible: <strong>{String(uncontrolledVisible)}</strong>
            </span>
          </div>
        </section>

        {/* ───────────────── Controlled ───────────────── */}
        <section className={styles.panel}>
          <h2 className={styles.panelTitle}>Controlled</h2>
          <p className={styles.panelDesc}>
            Parent owns <code>pinned</code>. Click fires the event; parent
            decides whether to update. Use the buttons below to set state
            programmatically (e.g. "restore saved session").
          </p>

          <div className={styles.demo}>
            <PinButton
              pinned={controlledPinned}
              visible={controlledVisible}
              onPinned={() => {
                pushLog('pinned', 'controlled')
                setControlledPinned(true)
              }}
              onUnpinned={() => {
                pushLog('unpinned', 'controlled')
                setControlledPinned(false)
              }}
              onVisibilityChange={visible =>
                pushLog(visible ? 'visible' : 'hidden', 'controlled')
              }
            />
          </div>

          <div className={styles.controls}>
            <button type="button" onClick={() => setControlledPinned(true)}>
              Force pin
            </button>
            <button type="button" onClick={() => setControlledPinned(false)}>
              Force unpin
            </button>
            <button
              type="button"
              onClick={() => setControlledVisible(v => !v)}
            >
              Toggle visible
            </button>
          </div>

          <div className={styles.statusRow}>
            <span>
              pinned: <strong>{String(controlledPinned)}</strong>
            </span>
            <span>
              visible: <strong>{String(controlledVisible)}</strong>
            </span>
          </div>
        </section>
      </div>

      {/* ───────────────── Event log ───────────────── */}
      <section className={`${styles.panel} ${styles.logPanel}`}>
        <h2 className={styles.panelTitle}>Event log</h2>
        <p className={styles.panelDesc}>
          Listeners attached: <code>onPinned</code>, <code>onUnpinned</code>,
          <code>onVisibilityChange</code>. Hover should NOT add entries.
        </p>
        <div className={styles.log}>
          {log.length === 0 ? (
            <span className={styles.logEmpty}>No events yet — try clicking the button.</span>
          ) : (
            log.map(entry => (
              <div key={entry.id} className={styles.logRow}>
                <span className={styles.logTime}>{entry.time}</span>
                <span
                  className={`${styles.logTag} ${
                    entry.kind === 'pinned'
                      ? styles.tagPinned
                      : entry.kind === 'unpinned'
                        ? styles.tagUnpinned
                        : entry.kind === 'visible'
                          ? styles.tagVisible
                          : styles.tagHidden
                  }`}
                >
                  {entry.kind}
                </span>
                <span>from {entry.source}</span>
              </div>
            ))
          )}
        </div>
      </section>

      <section className={styles.checklist}>
        <h2>Verify all 4 requirements</h2>
        <ol>
          <li>Req 1 — Toggle "visible": button disappears, no gap; log shows transition.</li>
          <li>Req 2 — Click uncontrolled button: icon swaps; log shows pinned/unpinned.</li>
          <li>Req 2 — Click "Force pin" / "Force unpin": programmatic change, event fires.</li>
          <li>Req 3 — Hover the pin button: border + shadow change, NO log entry.</li>
          <li>Req 4 — Switch OS to dark mode: both page and button restyle instantly.</li>
        </ol>
      </section>
    </div>
  )
}

export default App
