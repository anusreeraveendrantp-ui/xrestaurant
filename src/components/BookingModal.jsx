import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './BookingModal.css'

function getDateRange() {
  const dates = []
  const today = new Date()
  for (let i = 0; i <= 7; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    dates.push(d)
  }
  return dates
}

function formatDate(date) {
  return date.toISOString().split('T')[0]
}

function formatDisplay(date) {
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

const TIME_SLOTS = {
  Today: ['11:00 AM', '12:00 PM', '01:00 PM'],
  Morning: ['09:00 AM', '10:00 AM', '11:00 AM'],
  Afternoon: ['12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM'],
  Evening: ['06:00 PM', '07:00 PM', '08:00 PM', '09:00 PM'],
}

export default function BookingModal({ restaurant, onClose }) {
  const navigate = useNavigate()
  const dateRange = getDateRange()
  const [selectedDate, setSelectedDate] = useState(formatDate(dateRange[0]))
  const [selectedSlot, setSelectedSlot] = useState(null)
  const [error, setError] = useState('')

  const handleConfirm = () => {
    if (!selectedDate) {
      setError('Please select a date.')
      return
    }
    if (!selectedSlot) {
      setError('Please select a time slot.')
      return
    }

    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]')
    bookings.push({
      id: Date.now(),
      restaurant: restaurant.name,
      address: restaurant.address,
      city: restaurant.city,
      state: restaurant.state,
      rating: restaurant.rating,
      date: selectedDate,
      time: selectedSlot,
    })
    localStorage.setItem('bookings', JSON.stringify(bookings))
    onClose()
    navigate('/my-bookings')
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-header">
          <h2 className="modal-restaurant-name">{restaurant.name}</h2>
          <p className="modal-restaurant-info">
            {restaurant.address}, {restaurant.city}, {restaurant.state}
          </p>
          <p className="modal-rating">⭐ {restaurant.rating}</p>
        </div>

        <div className="modal-section">
          <h3 className="modal-section-title">Select Date</h3>
          <div className="date-grid">
            {dateRange.map((d, i) => (
              <button
                key={i}
                className={`date-btn ${selectedDate === formatDate(d) ? 'active' : ''}`}
                onClick={() => { setSelectedDate(formatDate(d)); setSelectedSlot(null) }}
              >
                <span className="date-day">{i === 0 ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                <span className="date-num">{d.getDate()}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="modal-section">
          <h3 className="modal-section-title">Select Time</h3>
          {Object.entries(TIME_SLOTS).map(([label, slots]) => (
            <div key={label} className="time-group">
              <p className="time-label">{label}</p>
              <div className="slot-grid">
                {slots.map((slot) => (
                  <button
                    key={slot}
                    className={`slot-btn ${selectedSlot === slot ? 'active' : ''}`}
                    onClick={() => setSelectedSlot(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {error && <p className="modal-error">{error}</p>}

        <button className="confirm-btn" onClick={handleConfirm}>
          Confirm Reservation
        </button>
      </div>
    </div>
  )
}
