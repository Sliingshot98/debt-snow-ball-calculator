// src/components/ScheduleChart.jsx
import { Line } from 'react-chartjs-2'
import {
    Chart as ChartJS,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend,
} from 'chart.js'

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend)

export default function ScheduleChart({ history }) {
    const labels = history.map(h => `M${h.month}`)
    const totals = history.map(h => Math.round(h.totalBalance))

    const data = {
        labels,
        datasets: [
            {
                label: 'Total Balance',
                data: totals,
                borderWidth: 2,
                pointRadius: 0,
                tension: 0.2,
            },
        ],
    }

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom' } },
        scales: {
            y: { ticks: { callback: (v) => `$${Number(v).toLocaleString()}` } },
            x: { ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 12 } },
        },
    }

    return (
        <div className="card">
            <h2 className="h">Balance Over Time</h2>
            <div style={{ height: 360 }}>
                <Line data={data} options={options} />
            </div>
        </div>
    )
}
