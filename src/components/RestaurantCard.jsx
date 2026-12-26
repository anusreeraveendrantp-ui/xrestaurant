import './RestaurantCard.css'

export default function RestaurantCard({ restaurant, onBook }) {
  return (
    <div className="restaurant-card">
      <div className="card-header">
        <span className="card-icon">🍽️</span>
        <div className="card-rating">⭐ {restaurant.rating || 'N/A'}</div>
      </div>
      <div className="card-body">
        <h3 className="card-name">{restaurant.name}</h3>
        <p className="card-address">
          <span className="card-label">📍</span> {restaurant.address}
        </p>
        <p className="card-location">
          <span className="card-label">🏙️</span> {restaurant.city}, {restaurant.state}
        </p>
      </div>
      <button className="book-btn" onClick={() => onBook(restaurant)}>
        Book FREE Reservation
      </button>
    </div>
  )
}
