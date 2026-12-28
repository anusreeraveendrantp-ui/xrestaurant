import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import HeroCarousel from '../components/HeroCarousel'
import './LandingPage.css'

const STATES_API = 'https://crudcrud.com/api/4cf5cb94553a4beba95c8f4221ac8b6a/states'

const FALLBACK_STATES = [
  { _id: 'AL', name: 'Alabama' },
  { _id: 'AK', name: 'Alaska' },
  { _id: 'AZ', name: 'Arizona' },
  { _id: 'AR', name: 'Arkansas' },
  { _id: 'CA', name: 'California' },
  { _id: 'CO', name: 'Colorado' },
  { _id: 'CT', name: 'Connecticut' },
  { _id: 'DE', name: 'Delaware' },
  { _id: 'FL', name: 'Florida' },
  { _id: 'GA', name: 'Georgia' },
  { _id: 'HI', name: 'Hawaii' },
  { _id: 'ID', name: 'Idaho' },
  { _id: 'IL', name: 'Illinois' },
  { _id: 'IN', name: 'Indiana' },
  { _id: 'IA', name: 'Iowa' },
  { _id: 'KS', name: 'Kansas' },
  { _id: 'KY', name: 'Kentucky' },
  { _id: 'LA', name: 'Louisiana' },
  { _id: 'ME', name: 'Maine' },
  { _id: 'MD', name: 'Maryland' },
  { _id: 'MA', name: 'Massachusetts' },
  { _id: 'MI', name: 'Michigan' },
  { _id: 'MN', name: 'Minnesota' },
  { _id: 'MS', name: 'Mississippi' },
  { _id: 'MO', name: 'Missouri' },
  { _id: 'MT', name: 'Montana' },
  { _id: 'NE', name: 'Nebraska' },
  { _id: 'NV', name: 'Nevada' },
  { _id: 'NH', name: 'New Hampshire' },
  { _id: 'NJ', name: 'New Jersey' },
  { _id: 'NM', name: 'New Mexico' },
  { _id: 'NY', name: 'New York' },
  { _id: 'NC', name: 'North Carolina' },
  { _id: 'ND', name: 'North Dakota' },
  { _id: 'OH', name: 'Ohio' },
  { _id: 'OK', name: 'Oklahoma' },
  { _id: 'OR', name: 'Oregon' },
  { _id: 'PA', name: 'Pennsylvania' },
  { _id: 'RI', name: 'Rhode Island' },
  { _id: 'SC', name: 'South Carolina' },
  { _id: 'SD', name: 'South Dakota' },
  { _id: 'TN', name: 'Tennessee' },
  { _id: 'TX', name: 'Texas' },
  { _id: 'UT', name: 'Utah' },
  { _id: 'VT', name: 'Vermont' },
  { _id: 'VA', name: 'Virginia' },
  { _id: 'WA', name: 'Washington' },
  { _id: 'WV', name: 'West Virginia' },
  { _id: 'WI', name: 'Wisconsin' },
  { _id: 'WY', name: 'Wyoming' },
]

// City data keyed by state _id — instant, no network required
const CITIES_BY_STATE = {
  AL: ['Birmingham', 'Montgomery', 'Huntsville', 'Mobile', 'Tuscaloosa'],
  AK: ['Anchorage', 'Fairbanks', 'Juneau', 'Sitka', 'Ketchikan'],
  AZ: ['Phoenix', 'Tucson', 'Mesa', 'Chandler', 'Scottsdale'],
  AR: ['Little Rock', 'Fort Smith', 'Fayetteville', 'Springdale', 'Jonesboro'],
  CA: ['Los Angeles', 'San Francisco', 'San Diego', 'Sacramento', 'San Jose'],
  CO: ['Denver', 'Colorado Springs', 'Aurora', 'Fort Collins', 'Lakewood'],
  CT: ['Bridgeport', 'New Haven', 'Hartford', 'Stamford', 'Waterbury'],
  DE: ['Wilmington', 'Dover', 'Newark', 'Middletown', 'Smyrna'],
  FL: ['Miami', 'Orlando', 'Tampa', 'Jacksonville', 'Fort Lauderdale'],
  GA: ['Atlanta', 'Augusta', 'Columbus', 'Savannah', 'Athens'],
  HI: ['Honolulu', 'Pearl City', 'Hilo', 'Kailua', 'Waipahu'],
  ID: ['Boise', 'Nampa', 'Meridian', 'Idaho Falls', 'Pocatello'],
  IL: ['Chicago', 'Aurora', 'Rockford', 'Joliet', 'Naperville'],
  IN: ['Indianapolis', 'Fort Wayne', 'Evansville', 'South Bend', 'Carmel'],
  IA: ['Des Moines', 'Cedar Rapids', 'Davenport', 'Sioux City', 'Iowa City'],
  KS: ['Wichita', 'Overland Park', 'Kansas City', 'Topeka', 'Olathe'],
  KY: ['Louisville', 'Lexington', 'Bowling Green', 'Owensboro', 'Covington'],
  LA: ['New Orleans', 'Baton Rouge', 'Shreveport', 'Metairie', 'Lafayette'],
  ME: ['Portland', 'Lewiston', 'Bangor', 'South Portland', 'Auburn'],
  MD: ['Baltimore', 'Columbia', 'Germantown', 'Silver Spring', 'Annapolis'],
  MA: ['Boston', 'Worcester', 'Springfield', 'Cambridge', 'Lowell'],
  MI: ['Detroit', 'Grand Rapids', 'Warren', 'Sterling Heights', 'Ann Arbor'],
  MN: ['Minneapolis', 'Saint Paul', 'Rochester', 'Duluth', 'Bloomington'],
  MS: ['Jackson', 'Gulfport', 'Southaven', 'Hattiesburg', 'Biloxi'],
  MO: ['Kansas City', 'Saint Louis', 'Springfield', 'Columbia', 'Independence'],
  MT: ['Billings', 'Missoula', 'Great Falls', 'Bozeman', 'Butte'],
  NE: ['Omaha', 'Lincoln', 'Bellevue', 'Grand Island', 'Kearney'],
  NV: ['Las Vegas', 'Henderson', 'Reno', 'North Las Vegas', 'Sparks'],
  NH: ['Manchester', 'Nashua', 'Concord', 'Derry', 'Dover'],
  NJ: ['Newark', 'Jersey City', 'Paterson', 'Elizabeth', 'Trenton'],
  NM: ['Albuquerque', 'Las Cruces', 'Rio Rancho', 'Santa Fe', 'Roswell'],
  NY: ['New York City', 'Buffalo', 'Rochester', 'Albany', 'Syracuse'],
  NC: ['Charlotte', 'Raleigh', 'Greensboro', 'Durham', 'Winston-Salem'],
  ND: ['Fargo', 'Bismarck', 'Grand Forks', 'Minot', 'West Fargo'],
  OH: ['Columbus', 'Cleveland', 'Cincinnati', 'Toledo', 'Akron'],
  OK: ['Oklahoma City', 'Tulsa', 'Norman', 'Broken Arrow', 'Lawton'],
  OR: ['Portland', 'Salem', 'Eugene', 'Gresham', 'Hillsboro'],
  PA: ['Philadelphia', 'Pittsburgh', 'Allentown', 'Erie', 'Reading'],
  RI: ['Providence', 'Cranston', 'Warwick', 'Pawtucket', 'East Providence'],
  SC: ['Columbia', 'Charleston', 'North Charleston', 'Mount Pleasant', 'Greenville'],
  SD: ['Sioux Falls', 'Rapid City', 'Aberdeen', 'Brookings', 'Watertown'],
  TN: ['Nashville', 'Memphis', 'Knoxville', 'Chattanooga', 'Clarksville'],
  TX: ['Houston', 'Dallas', 'Austin', 'San Antonio', 'Fort Worth'],
  UT: ['Salt Lake City', 'West Valley City', 'Provo', 'West Jordan', 'Orem'],
  VT: ['Burlington', 'South Burlington', 'Rutland', 'Barre', 'Montpelier'],
  VA: ['Virginia Beach', 'Norfolk', 'Chesapeake', 'Richmond', 'Newport News'],
  WA: ['Seattle', 'Spokane', 'Tacoma', 'Bellevue', 'Kirkland'],
  WV: ['Charleston', 'Huntington', 'Morgantown', 'Parkersburg', 'Wheeling'],
  WI: ['Milwaukee', 'Madison', 'Green Bay', 'Kenosha', 'Racine'],
  WY: ['Cheyenne', 'Casper', 'Laramie', 'Gillette', 'Rock Springs'],
}

export default function LandingPage() {
  const navigate = useNavigate()

  const [states, setStates] = useState(FALLBACK_STATES)
  const [cities, setCities] = useState([])
  const [selectedState, setSelectedState] = useState(null)
  const [selectedCity, setSelectedCity] = useState(null)
  const [loadingStates, setLoadingStates] = useState(false)

  // Try to fetch states from API; fall back to static data
  useEffect(() => {
    setLoadingStates(true)
    fetch(STATES_API)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setStates(data)
      })
      .catch(() => {/* keep fallback */})
      .finally(() => setLoadingStates(false))
  }, [])

  // Set cities immediately from local data when state changes
  useEffect(() => {
    if (!selectedState) {
      setCities([])
      setSelectedCity(null)
      return
    }
    const list = CITIES_BY_STATE[selectedState._id] || []
    setCities(list)
    setSelectedCity(null)
  }, [selectedState])

  const handleSearch = (e) => {
    e.preventDefault()
    if (!selectedState || !selectedCity) return
    navigate(
      `/search?state=${encodeURIComponent(selectedState.name)}&city=${encodeURIComponent(selectedCity)}`
    )
  }

  return (
    <div className="landing">
      <HeroCarousel />

      <section id="locations" className="search-section">
        <div className="search-card">
          <h1 className="search-title">Find Your Perfect Restaurant</h1>
          <p className="search-sub">Search by state and city to discover the best dining near you</p>

          <form className="search-form" onSubmit={handleSearch}>
            <div className="form-row">
              {/* State list — always visible */}
              <div className="form-group">
                <label>State</label>
                <div id="state" className="list-select-wrapper">
                  {loadingStates && states.length === 0 ? (
                    <p className="list-loading">Loading states…</p>
                  ) : (
                    <ul className="list-select">
                      {states.map((s) => (
                        <li
                          key={s._id}
                          className={`list-select-item${selectedState?._id === s._id ? ' active' : ''}`}
                          onClick={() => setSelectedState(s)}
                        >
                          {s.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* City list — always visible once state selected */}
              <div className="form-group">
                <label>City</label>
                <div id="city" className="list-select-wrapper">
                  {!selectedState ? (
                    <p className="list-placeholder">Select a state first</p>
                  ) : (
                    <ul className="list-select">
                      {cities.map((city) => (
                        <li
                          key={city}
                          className={`list-select-item${selectedCity === city ? ' active' : ''}`}
                          onClick={() => setSelectedCity(city)}
                        >
                          {city}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>

            <button
              type="submit"
              id="searchBtn"
              className="search-btn"
              disabled={!selectedState || !selectedCity}
            >
              Search
            </button>
          </form>
        </div>
      </section>

      <section className="features-section">
        <h2 className="features-title">Why TableQuest?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-icon">🔍</span>
            <h3>Smart Search</h3>
            <p>Find restaurants by state and city with real-time results</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">📅</span>
            <h3>Easy Booking</h3>
            <p>Reserve a table in seconds with our simple booking flow</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">⭐</span>
            <h3>Rated & Reviewed</h3>
            <p>Discover top-rated restaurants chosen by real diners</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🆓</span>
            <h3>Always Free</h3>
            <p>Book your table with zero fees, every time</p>
          </div>
        </div>
      </section>
    </div>
  )
}
