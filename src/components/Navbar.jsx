import { Link, useNavigate } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const navigate = useNavigate()

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => navigate('/')}>
        <span className="brand-icon">🍽️</span>
        <span className="brand-name">TableQuest</span>
      </div>
      <ul className="navbar-links">
        <li><Link to="/">Find Restaurants</Link></li>
        <li><a href="#locations">Locations</a></li>
        <li><Link to="/my-bookings">Reservations</Link></li>
      </ul>
    </nav>
  )
}
