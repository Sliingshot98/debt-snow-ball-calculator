import { useState } from 'react'

export default function DebtForm({ onAdd }) {
    const [form, setForm] = useState({ name: 'Card A', balance: '5000', rate: '18', min: '150' })
    const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

    function add() {
        const debt = {
            id: crypto.randomUUID?.() || String(Date.now() + Math.random()),
            name: String(form.name || 'Debt'),
            balance: Number(form.balance || 0),
            rate: Number(form.rate || 0),
            min: Number(form.min || 0)
        }
        onAdd(debt)
    }

    return (
        <div className="card">
            <h2 className="h">Add Debt</h2>
            <div className="row"><label>Name</label><input value={form.name} onChange={set('name')} placeholder="e.g., Visa" /></div>
            <div className="row"><label>Balance ($)</label><input inputMode="decimal" value={form.balance} onChange={set('balance')} placeholder="5000" /></div>
            <div className="row"><label>APR (%)</label><input inputMode="decimal" value={form.rate} onChange={set('rate')} placeholder="18" /></div>
            <div className="row"><label>Min payment ($)</label><input inputMode="decimal" value={form.min} onChange={set('min')} placeholder="150" /></div>
            <div className="row"><button onClick={add}>Add debt</button></div>
            <div className="small">Snowball pays the **smallest balance first**.</div>
        </div>
    )
}