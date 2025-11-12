import { describe, it, expect } from 'vitest'
import { computeSnowball } from './snowball.js'

describe('debt snowball', () => {
    it('pays smallest balance first and finishes in finite months', () => {
        const debts = [
            { id: 'a', name: 'Card A', balance: 1000, rate: 18, min: 50 },
            { id: 'b', name: 'Card B', balance: 3000, rate: 6, min: 60 },
        ]
        const { summary } = computeSnowball(debts, 200)
        expect(summary.months).toBeGreaterThan(0)
        expect(summary.payoffOrder[0].name).toBe('Card A')
    })
})