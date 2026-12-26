import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import './HeroCarousel.css'

const slides = [
  {
    id: 1,
    title: 'Discover Amazing Restaurants',
    subtitle: 'Find the perfect dining experience near you',
    bg: 'linear-gradient(135deg, #d32f2f 0%, #b71c1c 100%)',
    emoji: '🍜',
  },
  {
    id: 2,
    title: 'Book a Table Instantly',
    subtitle: 'Reserve your spot in seconds — no waiting, no hassle',
    bg: 'linear-gradient(135deg, #1565c0 0%, #0d47a1 100%)',
    emoji: '🍷',
  },
  {
    id: 3,
    title: 'Explore Cuisines Across the Country',
    subtitle: 'From local gems to fine dining, we have it all',
    bg: 'linear-gradient(135deg, #2e7d32 0%, #1b5e20 100%)',
    emoji: '🥘',
  },
]

export default function HeroCarousel() {
  return (
    <div className="hero-carousel">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="hero-swiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="slide-content" style={{ background: slide.bg }}>
              <span className="slide-emoji">{slide.emoji}</span>
              <h2 className="slide-title">{slide.title}</h2>
              <p className="slide-subtitle">{slide.subtitle}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
