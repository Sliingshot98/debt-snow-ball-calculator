import { fmtCurrency, orderDebtsByBalance } from '../lib/snowball.js'

export default function DebtsTable({ debts, onRemove }) {
    const ordered = orderDebtsByBalance(debts)
    return (
        <div className="card">
            <h2 className="h">Debts</h2>
            <table className="table">
                <thead>
                    <tr><th>#</th><th>Name</th><th>Balance</th><th>APR</th><th>Min</th><th></th></tr>
                </thead>
                <tbody>
                    {ordered.map((d, i) => (
                        <tr key={d.id}>
                            <td>{i + 1}</td>
                            <td>{d.name}</td>
                            <td>{fmtCurrency(d.balance)}</td>
                            <td>{d.rate}%</td>
                            <td>{fmtCurrency(d.min)}</td>
                            <td><button onClick={() => onRemove(d.id)}>Remove</button></td>
                        </tr>
                    ))}
                    {ordered.length === 0 && (
                        <tr><td colSpan="6" className="small">No debts yet — add one on the left.</td></tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}
