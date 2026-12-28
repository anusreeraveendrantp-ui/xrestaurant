import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './MyBookings.css'

export default function MyBookings() {
  const navigate = useNavigate()
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('bookings') || '[]')
    setBookings(stored)
  }, [])

  const handleDelete = (id) => {
    const updated = bookings.filter((b) => b.id !== id)
    setBookings(updated)
    localStorage.setItem('bookings', JSON.stringify(updated))
  }

  const formatDate = (dateStr) => {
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
          <p className="bookings-count">{bookings.length} reservation{bookings.length !== 1 ? 's' : ''}</p>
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
          {bookings.map((booking) => (
            <div key={booking.id} className="booking-card">
              <div className="booking-left">
                <span className="booking-icon">🍽️</span>
              </div>
              <div className="booking-info">
                <h3 className="booking-restaurant">{booking.restaurant || booking.name}</h3>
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
                  onClick={() => handleDelete(booking.id)}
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
