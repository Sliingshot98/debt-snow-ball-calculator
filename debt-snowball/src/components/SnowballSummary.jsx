import { monthsToDateString, fmtCurrency } from '../lib/snowball.js'

export default function SnowballSummary({ result }) {
    const { summary } = result
    const debtFreeDate = monthsToDateString(summary.months)
    return (
        <div className="card">
            <h2 className="h">Plan Summary</h2>
            <div className="kpis">
                <div className="kpi"><div className="label">Months to Debt‑Free</div><div className="value">{summary.months}</div></div>
                <div className="kpi"><div className="label">Estimated Debt‑Free Date</div><div className="value">{debtFreeDate}</div></div>
                <div className="kpi"><div className="label">Total Interest</div><div className="value">{fmtCurrency(summary.totalInterest)}</div></div>
            </div>
            {summary.negativeAmort && (
                <p className="small" style={{ marginTop: 10 }}>⚠️ Warning: One or more minimum payments are lower than monthly interest — balances may grow. Increase mins or extra payment.</p>
            )}
            <h3 style={{ marginTop: 16 }}>Payoff Order</h3>
            <table className="table">
                <thead><tr><th>#</th><th>Debt</th><th>Month</th></tr></thead>
                <tbody>
                    {summary.payoffOrder.map((p, i) => (
                        <tr key={p.id}><td>{i + 1}</td><td>{p.name}</td><td>{p.month}</td></tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
