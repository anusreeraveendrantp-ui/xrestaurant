import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './MyBookings.css'

function readBookings() {
  try {
    return JSON.parse(localStorage.getItem('bookings') || '[]')
  } catch {
    return []
  }
}

export default function MyBookings() {
  const navigate = useNavigate()
  const [bookings, setBookings] = useState(() => readBookings())

  // Re-read on mount and whenever storage changes (covers page refresh)
  useEffect(() => {
    setBookings(readBookings())

    function onStorage(e) {
      if (e.key === 'bookings' || e.key === null) {
        setBookings(readBookings())
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const handleDelete = (index) => {
    const updated = bookings.filter((_, i) => i !== index)
    setBookings(updated)
    localStorage.setItem('bookings', JSON.stringify(updated))
  }

  const getRestaurantName = (booking) =>
    booking.restaurant || booking.name || booking.restaurantName || ''

  const formatDate = (dateStr) => {
    if (!dateStr) return ''
    const d = new Date(dateStr + 'T00:00:00')
    return d.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <div className="bookings-page">
      <div className="bookings-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          ← Back to Search
        </button>
        <h1 className="bookings-title">My Bookings</h1>
        {bookings.length > 0 && (
          <p className="bookings-count">
            {bookings.length} reservation{bookings.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      {bookings.length === 0 ? (
        <div className="empty-bookings">
          <span className="empty-icon">📋</span>
          <p>You have no reservations yet.</p>
          <button className="find-btn" onClick={() => navigate('/')}>
            Find a Restaurant
          </button>
        </div>
      ) : (
        <div className="bookings-list">
          {bookings.map((booking, i) => (
            <div key={booking.id || i} className="booking-card">
              <div className="booking-left">
                <span className="booking-icon">🍽️</span>
              </div>
              <div className="booking-info">
                <h3 className="booking-restaurant">{getRestaurantName(booking)}</h3>
                <p className="booking-address">
                  📍 {booking.address}, {booking.city}, {booking.state}
                </p>
                <div className="booking-datetime">
                  <span className="booking-date">📅 {formatDate(booking.date)}</span>
                  <span className="booking-time">🕐 {booking.time}</span>
                </div>
                {booking.rating && (
                  <span className="booking-rating">⭐ {booking.rating}</span>
                )}
              </div>
              <div className="booking-actions">
                <span className="booking-badge">Confirmed</span>
                <button
                  className="cancel-btn"
                  onClick={() => handleDelete(i)}
                >
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
