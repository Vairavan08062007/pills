const LABEL_MAP = {
    1: ['Morning'],
    2: ['Morning', 'Evening'],
    3: ['Morning', 'Afternoon', 'Evening'],
}

function formatDate(dateStr) {
    if (!dateStr) return ''
    const [y, m, d] = dateStr.split('-')
    return `${d}/${m}/${y}`
}

export default function ReminderList({ reminders, onDelete }) {
    return (
        <div className="card">
            <h2 className="card-title">
                📋 My Reminders
                <span style={{ marginLeft: 'auto', fontSize: '0.85rem', fontWeight: 600, color: '#6b7280' }}>
                    {reminders.length} total
                </span>
            </h2>

            {reminders.length === 0 ? (
                <div className="list-empty">
                    <span className="empty-icon">🔔</span>
                    No reminders yet. Add your first pill reminder above!
                </div>
            ) : (
                reminders.map(reminder => {
                    const isLowStock = reminder.stock <= 5
                    const labels = LABEL_MAP[reminder.pillsPerDay] || []

                    return (
                        <div className="reminder-item" key={reminder.id}>
                            <div className="reminder-info">
                                <div className="reminder-name">
                                    💊 {reminder.pillName}
                                    {isLowStock && (
                                        <span className="low-stock-badge">⚠ LOW STOCK</span>
                                    )}
                                </div>

                                <div className="reminder-details">
                                    <span className="detail-chip">
                                        📅 {formatDate(reminder.date)}
                                    </span>
                                    <span className={`detail-chip stock-chip ${isLowStock ? 'low' : ''}`}>
                                        💊 Stock: {reminder.stock}
                                    </span>
                                    <span className="detail-chip">
                                        🔄 {reminder.pillsPerDay}× per day
                                    </span>
                                </div>

                                <div className="reminder-times">
                                    {reminder.times.map((t, i) => (
                                        <span className="time-badge" key={i}>
                                            ⏰ {labels[i] || `Dose ${i + 1}`}: {t}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <button
                                className="btn btn-danger"
                                onClick={() => onDelete(reminder.id)}
                                title="Delete reminder"
                            >
                                🗑 Delete
                            </button>
                        </div>
                    )
                })
            )}
        </div>
    )
}
