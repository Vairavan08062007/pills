import { useState, useEffect, useRef } from 'react'
import ReminderForm from './components/ReminderForm'
import ReminderList from './components/ReminderList'

const ALARM_URL = 'https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3'

function getStoredReminders() {
  try {
    const data = localStorage.getItem('pillReminders')
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export default function App() {
  const [reminders, setReminders] = useState(getStoredReminders)
  const [notifGranted, setNotifGranted] = useState(false)
  const audioRef = useRef(null)
  // Track which reminder+time combos have already triggered today
  const triggeredRef = useRef(new Set())

  // Persist reminders to localStorage
  useEffect(() => {
    localStorage.setItem('pillReminders', JSON.stringify(reminders))
  }, [reminders])

  // Request notification permission once
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'granted') {
      setNotifGranted(true)
    }
  }, [])

  const requestNotifPermission = async () => {
    if ('Notification' in window) {
      const perm = await Notification.requestPermission()
      setNotifGranted(perm === 'granted')
    }
  }

  // Alarm check every second
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date()
      const hh = String(now.getHours()).padStart(2, '0')
      const mm = String(now.getMinutes()).padStart(2, '0')
      const currentTime = `${hh}:${mm}`
      const todayDate = now.toISOString().split('T')[0]

      setReminders(prev =>
        prev.map(reminder => {
          let updated = { ...reminder }
          reminder.times.forEach((t, idx) => {
            const key = `${reminder.id}-${t}-${todayDate}`
            if (t === currentTime && !triggeredRef.current.has(key)) {
              triggeredRef.current.add(key)
              // Play sound
              playAlarm()
              // Alert popup
              window.alert(`⏰ Time to take: ${reminder.pillName}\nDate: ${reminder.date}`)
              // Browser notification
              if (notifGranted && 'Notification' in window) {
                new Notification('💊 Pill Reminder', {
                  body: `Time to take ${reminder.pillName}`,
                  icon: 'https://cdn-icons-png.flaticon.com/512/822/822082.png',
                })
              }
              // Reduce stock
              updated = { ...updated, stock: Math.max(0, updated.stock - 1) }
            }
          })
          return updated
        })
      )
    }, 1000)

    return () => clearInterval(interval)
  }, [notifGranted])

  const playAlarm = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(ALARM_URL)
    }
    audioRef.current.currentTime = 0
    audioRef.current.play().catch(() => { })
  }

  const addReminder = (reminder) => {
    const newReminder = { ...reminder, id: Date.now() }
    setReminders(prev => [newReminder, ...prev])
    // Request notification permission on first add
    if (!notifGranted) requestNotifPermission()
  }

  const deleteReminder = (id) => {
    setReminders(prev => prev.filter(r => r.id !== id))
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-icon">💊</div>
        <h1>Smart Pills Reminder</h1>
        <p className="header-subtitle">Never miss a dose again</p>
      </header>

      <main className="main-content">
        <ReminderForm onAdd={addReminder} />
        <ReminderList reminders={reminders} onDelete={deleteReminder} />
      </main>
    </div>
  )
}
