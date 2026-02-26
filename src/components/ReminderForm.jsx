import { useState } from 'react'

const TIMES_PER_DAY = {
    1: ['Morning'],
    2: ['Morning', 'Evening'],
    3: ['Morning', 'Afternoon', 'Evening'],
}

function getDefaultTimes(count) {
    return Array(count).fill('')
}

export default function ReminderForm({ onAdd }) {
    const [pillName, setPillName] = useState('')
    const [stock, setStock] = useState('')
    const [pillsPerDay, setPillsPerDay] = useState(1)
    const [times, setTimes] = useState(getDefaultTimes(1))
    const [date, setDate] = useState('')
    const [error, setError] = useState('')

    const handlePillsPerDayChange = (e) => {
        const val = Number(e.target.value)
        setPillsPerDay(val)
        setTimes(getDefaultTimes(val))
    }

    const handleTimeChange = (index, value) => {
        setTimes(prev => {
            const updated = [...prev]
            updated[index] = value
            return updated
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')

        if (!pillName.trim()) {
            setError('Please enter a pill name.')
            return
        }
        if (!stock || Number(stock) < 0) {
            setError('Please enter a valid stock count.')
            return
        }
        if (!date) {
            setError('Please select a date.')
            return
        }
        if (times.some(t => !t)) {
            setError(`Please fill in all ${pillsPerDay} time(s).`)
            return
        }

        onAdd({
            pillName: pillName.trim(),
            stock: Number(stock),
            pillsPerDay,
            times,
            date,
        })

        // Reset form
        setPillName('')
        setStock('')
        setPillsPerDay(1)
        setTimes(getDefaultTimes(1))
        setDate('')
        setError('')
    }

    const labels = TIMES_PER_DAY[pillsPerDay]

    return (
        <div className="card">
            <h2 className="card-title">
                ➕ Add Pill Reminder
            </h2>
            <form onSubmit={handleSubmit}>
                <div className="form-grid">
                    {/* Pill Name */}
                    <div className="form-group">
                        <label htmlFor="pillName">Pill Name</label>
                        <input
                            type="text"
                            id="pillName"
                            placeholder="e.g. Aspirin"
                            value={pillName}
                            onChange={e => setPillName(e.target.value)}
                        />
                    </div>

                    {/* Pill Stock */}
                    <div className="form-group">
                        <label htmlFor="stock">Pill Stock</label>
                        <input
                            type="number"
                            id="stock"
                            placeholder="e.g. 30"
                            min="0"
                            value={stock}
                            onChange={e => setStock(e.target.value)}
                        />
                    </div>

                    {/* Pills Per Day */}
                    <div className="form-group">
                        <label htmlFor="pillsPerDay">Pills Per Day</label>
                        <select
                            id="pillsPerDay"
                            value={pillsPerDay}
                            onChange={handlePillsPerDayChange}
                        >
                            <option value={1}>1 – Once daily</option>
                            <option value={2}>2 – Twice daily</option>
                            <option value={3}>3 – Three times daily</option>
                        </select>
                    </div>

                    {/* Date */}
                    <div className="form-group">
                        <label htmlFor="date">Start Date</label>
                        <input
                            type="date"
                            id="date"
                            value={date}
                            onChange={e => setDate(e.target.value)}
                        />
                    </div>

                    {/* Dynamic Time Inputs */}
                    <div className="form-group full-width">
                        <label>Reminder Time{pillsPerDay > 1 ? 's' : ''}</label>
                        <div className="times-grid">
                            {times.map((t, i) => (
                                <div className="time-input-group" key={i}>
                                    <label>{labels[i]}</label>
                                    <input
                                        type="time"
                                        value={t}
                                        onChange={e => handleTimeChange(i, e.target.value)}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {error && (
                    <p style={{
                        color: '#ef4444',
                        fontSize: '0.85rem',
                        marginTop: '10px',
                        background: '#fff0f0',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        border: '1px solid #fecaca'
                    }}>
                        ⚠️ {error}
                    </p>
                )}

                <button type="submit" className="btn btn-primary">
                    💊 Add Reminder
                </button>
            </form>
        </div>
    )
}
