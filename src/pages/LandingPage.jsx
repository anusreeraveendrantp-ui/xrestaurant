import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import HeroCarousel from '../components/HeroCarousel'
import './LandingPage.css'

const STATES_API = 'https://crudcrud.com/api/4cf5cb94553a4beba95c8f4221ac8b6a/states'
const CITIES_API = (stateId) =>
  `https://crudcrud.com/api/4cf5cb94553a4beba95c8f4221ac8b6a/cities?stateId=${stateId}`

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

const FALLBACK_CITIES = {
  CA: ['Los Angeles', 'San Francisco', 'San Diego', 'Sacramento', 'San Jose'],
  NY: ['New York City', 'Buffalo', 'Rochester', 'Albany', 'Syracuse'],
  TX: ['Houston', 'Dallas', 'Austin', 'San Antonio', 'Fort Worth'],
  FL: ['Miami', 'Orlando', 'Tampa', 'Jacksonville', 'Fort Lauderdale'],
  IL: ['Chicago', 'Aurora', 'Rockford', 'Joliet', 'Naperville'],
  PA: ['Philadelphia', 'Pittsburgh', 'Allentown', 'Erie', 'Reading'],
  OH: ['Columbus', 'Cleveland', 'Cincinnati', 'Toledo', 'Akron'],
  GA: ['Atlanta', 'Augusta', 'Columbus', 'Savannah', 'Athens'],
  NC: ['Charlotte', 'Raleigh', 'Greensboro', 'Durham', 'Winston-Salem'],
  WA: ['Seattle', 'Spokane', 'Tacoma', 'Bellevue', 'Kirkland'],
}

export default function LandingPage() {
  const navigate = useNavigate()

  const [states, setStates] = useState([])
  const [cities, setCities] = useState([])
  const [selectedState, setSelectedState] = useState('')
  const [selectedStateId, setSelectedStateId] = useState('')
  const [selectedCity, setSelectedCity] = useState('')
  const [loadingStates, setLoadingStates] = useState(true)
  const [loadingCities, setLoadingCities] = useState(false)
  const [stateOpen, setStateOpen] = useState(false)
  const [cityOpen, setCityOpen] = useState(false)
  const [stateSearch, setStateSearch] = useState('')
  const [citySearch, setCitySearch] = useState('')

  const stateRef = useRef(null)
  const cityRef = useRef(null)

  useEffect(() => {
    setLoadingStates(true)
    fetch(STATES_API)
      .then((r) => r.json())
      .then((data) => {
        const list = Array.isArray(data) && data.length > 0 ? data : FALLBACK_STATES
        setStates(list)
      })
      .catch(() => setStates(FALLBACK_STATES))
      .finally(() => setLoadingStates(false))
  }, [])

  useEffect(() => {
    if (!selectedStateId) {
      setCities([])
      setSelectedCity('')
      return
    }
    setLoadingCities(true)
    setSelectedCity('')
    fetch(CITIES_API(selectedStateId))
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setCities(data)
        } else {
          const fb = FALLBACK_CITIES[selectedStateId]
          setCities(fb ? fb.map((c) => ({ _id: c, name: c })) : [])
        }
      })
      .catch(() => {
        const fb = FALLBACK_CITIES[selectedStateId]
        setCities(fb ? fb.map((c) => ({ _id: c, name: c })) : [])
      })
      .finally(() => setLoadingCities(false))
  }, [selectedStateId])

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (stateRef.current && !stateRef.current.contains(e.target)) setStateOpen(false)
      if (cityRef.current && !cityRef.current.contains(e.target)) setCityOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleStateSelect = (s) => {
    setSelectedState(s.name)
    setSelectedStateId(s._id)
    setStateOpen(false)
    setStateSearch('')
    setCityOpen(false)
    setSelectedCity('')
  }

  const handleCitySelect = (cityName) => {
    setSelectedCity(cityName)
    setCityOpen(false)
    setCitySearch('')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (!selectedState || !selectedCity) return
    navigate(`/search?state=${encodeURIComponent(selectedState)}&city=${encodeURIComponent(selectedCity)}`)
  }

  const filteredStates = states.filter((s) =>
    s.name.toLowerCase().includes(stateSearch.toLowerCase())
  )

  const filteredCities = cities.filter((c) =>
    (c.name || c._id).toLowerCase().includes(citySearch.toLowerCase())
  )

  return (
    <div className="landing">
      <HeroCarousel />

      <section id="locations" className="search-section">
        <div className="search-card">
          <h1 className="search-title">Find Your Perfect Restaurant</h1>
          <p className="search-sub">Search by state and city to discover the best dining near you</p>

          <form className="search-form" onSubmit={handleSearch}>
            <div className="form-row">
              {/* State dropdown */}
              <div className="form-group" ref={stateRef}>
                <label htmlFor="state-input">State</label>
                <div id="state" className="custom-dropdown">
                  <input
                    id="state-input"
                    className="dropdown-input"
                    type="text"
                    placeholder={loadingStates ? 'Loading states…' : '— Select State —'}
                    value={stateOpen ? stateSearch : selectedState}
                    readOnly={!stateOpen}
                    onChange={(e) => setStateSearch(e.target.value)}
                    onClick={() => {
                      if (!loadingStates) {
                        setStateOpen((o) => !o)
                        setStateSearch('')
                      }
                    }}
                    autoComplete="off"
                  />
                  {stateOpen && (
                    <ul className="dropdown-list" id="state-list">
                      {filteredStates.map((s) => (
                        <li
                          key={s._id}
                          className={`dropdown-item ${selectedStateId === s._id ? 'selected' : ''}`}
                          onClick={() => handleStateSelect(s)}
                        >
                          {s.name}
                        </li>
                      ))}
                      {filteredStates.length === 0 && (
                        <li className="dropdown-item no-results">No states found</li>
                      )}
                    </ul>
                  )}
                </div>
              </div>

              {/* City dropdown */}
              <div className="form-group" ref={cityRef}>
                <label htmlFor="city-input">City</label>
                <div id="city" className="custom-dropdown">
                  <input
                    id="city-input"
                    className="dropdown-input"
                    type="text"
                    placeholder={
                      !selectedStateId
                        ? '— Select a state first —'
                        : loadingCities
                        ? 'Loading cities…'
                        : '— Select City —'
                    }
                    value={cityOpen ? citySearch : selectedCity}
                    readOnly={!cityOpen}
                    onChange={(e) => setCitySearch(e.target.value)}
                    onClick={() => {
                      if (selectedStateId && !loadingCities) {
                        setCityOpen((o) => !o)
                        setCitySearch('')
                      }
                    }}
                    disabled={!selectedStateId || loadingCities}
                    autoComplete="off"
                  />
                  {cityOpen && (
                    <ul className="dropdown-list" id="city-list">
                      {filteredCities.map((c) => {
                        const name = c.name || c._id
                        return (
                          <li
                            key={c._id}
                            className={`dropdown-item ${selectedCity === name ? 'selected' : ''}`}
                            onClick={() => handleCitySelect(name)}
                          >
                            {name}
                          </li>
                        )
                      })}
                      {filteredCities.length === 0 && (
                        <li className="dropdown-item no-results">No cities found</li>
                      )}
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
