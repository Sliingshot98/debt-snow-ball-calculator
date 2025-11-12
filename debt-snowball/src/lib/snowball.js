// src/lib/snowball.js

export function orderDebtsByBalance(debts) {
    return [...debts].sort((a, b) => a.balance - b.balance)
}

function monthlyInterest(balance, apr) {
    return balance * (apr / 100) / 12
}

/**
 * debts: [{ id, name, balance, rate (APR%), min }]
 * extra: number (extra amount user adds to the snowball)
 * options: { maxMonths?: number }
 */
export function computeSnowball(debts, extra = 0, options = {}) {
    const maxMonths = options.maxMonths ?? 600
    const items = orderDebtsByBalance(debts).map(d => ({
        id: d.id,
        name: d.name,
        rate: d.rate ?? 0,
        min: d.min ?? 0,
        balance: Math.max(0, d.balance || 0),
        paidOffMonth: null,
        totalInterest: 0,
    }))

    const negativeAmort = items.some(d => d.min < monthlyInterest(d.balance, d.rate))

    let snowballExtra = extra
    let month = 0
    const history = [] // {month, totalBalance, payments, interest}
    const isAllPaid = () => items.every(d => d.balance <= 0.0001)

    while (!isAllPaid() && month < maxMonths) {
        month += 1

        // 1) Accrue interest
        let interestThisMonth = 0
        for (const d of items) {
            if (d.balance <= 0) continue
            const interest = monthlyInterest(d.balance, d.rate)
            d.balance += interest
            d.totalInterest += interest
            interestThisMonth += interest
        }

        // 2) Apply minimums
        const payments = []
        let totalPaymentThisMonth = 0
        for (const d of items) {
            if (d.balance <= 0) { payments.push({ id: d.id, name: d.name, amount: 0 }); continue }
            const pay = Math.min(d.min, d.balance)
            d.balance -= pay
            totalPaymentThisMonth += pay
            payments.push({ id: d.id, name: d.name, amount: pay })
        }

        // 3) Apply snowball extra to smallest open debt
        let remainingExtra = snowballExtra
        for (const d of items) {
            if (remainingExtra <= 0) break
            if (d.balance <= 0) continue
            const pay = Math.min(remainingExtra, d.balance)
            d.balance -= pay
            remainingExtra -= pay
            totalPaymentThisMonth += pay
            const row = payments.find(p => p.id === d.id)
            row.amount += pay
        }

        // 4) Roll paid-off mins into next month’s snowball
        let rolled = 0
        for (const d of items) {
            if (d.balance <= 0 && d.paidOffMonth === null) {
                d.paidOffMonth = month
                rolled += d.min
            }
        }
        snowballExtra += rolled

        history.push({
            month,
            totalBalance: items.reduce((s, d) => s + Math.max(0, d.balance), 0),
            interest: interestThisMonth,
            totalPayment: totalPaymentThisMonth,
            payments
        })
    }

    const summary = {
        months: month,
        totalInterest: items.reduce((s, d) => s + d.totalInterest, 0),
        totalPaid:
            items.reduce((s, d) => s + d.totalInterest, 0) +
            debts.reduce((s, d) => s + Math.max(0, d.balance || 0), 0),
        payoffOrder: items
            .map(d => ({ id: d.id, name: d.name, month: d.paidOffMonth }))
            .filter(x => x.month != null),
        negativeAmort
    }

    return { items, history, summary }
}

export function monthsToDateString(months) {
    const now = new Date()
    const future = new Date(now.getFullYear(), now.getMonth() + months, 1)
    return future.toLocaleString(undefined, { month: 'short', year: 'numeric' })
}

export function fmtCurrency(n) {
    return `$${Math.round(n).toLocaleString()}`
}
