import { useEffect, useMemo, useState } from 'react'
import DebtForm from './components/DebtForm.jsx'
import DebtsTable from './components/DebtsTable.jsx'
import SnowballSummary from './components/SnowballSummary.jsx'
import ScheduleChart from './components/ScheduleChart.jsx'
import { computeSnowball } from './lib/snowball.js'

const LS_KEY = 'debt-snowball:data:v1'

export default function App() {
  const [debts, setDebts] = useState(() => {
    try { return JSON.parse(localStorage.getItem(LS_KEY))?.debts || [] } catch { return [] }
  })
  const [extra, setExtra] = useState(() => {
    try { return JSON.parse(localStorage.getItem(LS_KEY))?.extra || 0 } catch { return 0 }
  })

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify({ debts, extra }))
  }, [debts, extra])

  function addDebt(d) { setDebts(prev => [...prev, d]) }
  function removeDebt(id) { setDebts(prev => prev.filter(d => d.id !== id)) }

  const result = useMemo(() => computeSnowball(debts, Number(extra || 0)), [debts, extra])

  return (
    <div className="container">
      <h1 style={{ marginBottom: 12 }}>Debt Snowball Calculator</h1>
      <div className="grid">
        <div>
          <DebtForm onAdd={addDebt} />
          <div className="card">
            <div className="row"><label>Extra payment per month ($)</label><input inputMode="decimal" value={extra} onChange={e => setExtra(e.target.value)} placeholder="0" /></div>
          </div>
        </div>
        <div>
          <DebtsTable debts={debts} onRemove={removeDebt} />
          {debts.length > 0 && <SnowballSummary result={result} />}
          {debts.length > 0 && <ScheduleChart history={result.history} />}
        </div>
      </div>
    </div>
  )
}

