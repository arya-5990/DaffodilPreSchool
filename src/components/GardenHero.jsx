import './GardenHero.css'

const floatingIcons = [
  { emoji: '✏️', top: '10%', left: '5%', delay: '0s', size: '2.5rem' },
  { emoji: 'A', top: '20%', right: '8%', delay: '0.8s', size: '2.8rem', font: true },
  { emoji: '🎨', top: '60%', left: '3%', delay: '1.5s', size: '2.3rem' },
  { emoji: '⭐', top: '75%', right: '5%', delay: '0.4s', size: '2rem' },
  { emoji: 'B', top: '40%', right: '15%', delay: '2s', size: '2.4rem', font: true },
  { emoji: '🎵', top: '85%', left: '12%', delay: '1.2s', size: '2.1rem' },
  { emoji: '🌈', top: '5%', right: '25%', delay: '0.6s', size: '2.6rem' },
  { emoji: '2', top: '30%', left: '8%', delay: '1.8s', size: '2.5rem', font: true },
  { emoji: '🦋', top: '55%', right: '3%', delay: '2.5s', size: '2.2rem' },
  { emoji: '📚', top: '92%', right: '18%', delay: '1.0s', size: '2rem' },
]

export default function GardenHero() {
  return (
    <section className="garden-hero" id="home" aria-label="Hero section">
      {/* Background Split */}
      <div className="hero-bg-yellow" aria-hidden="true" />
      <div className="hero-bg-blue" aria-hidden="true" />

      {/* Torn Paper Wave Divider */}
      <div className="hero-wave-divider" aria-hidden="true">
        <svg viewBox="0 0 1440 120" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path
            d="M0,40 C80,80 160,10 240,50 C320,90 400,20 480,55 C560,90 640,15 720,50 C800,85 880,25 960,60 C1040,95 1120,20 1200,55 C1280,90 1360,30 1440,50 L1440,120 L0,120 Z"
            fill="#87CEEB" opacity="0.7"
          />
          <path
            d="M0,65 C90,30 180,85 270,55 C360,25 450,80 540,50 C630,20 720,75 810,48 C900,21 990,70 1080,48 C1170,26 1260,72 1350,50 L1440,40 L1440,120 L0,120 Z"
            fill="#FFFFFF" opacity="0.85"
          />
        </svg>
      </div>

      {/* Floating Background Icons */}
      <div className="hero-floating-icons" aria-hidden="true">
        {floatingIcons.map((icon, i) => (
          <span
            key={i}
            className="floating-icon animate-float"
            style={{
              top: icon.top,
              left: icon.left,
              right: icon.right,
              animationDelay: icon.delay,
              fontSize: icon.size,
              fontFamily: icon.font ? 'Fredoka One, cursive' : 'inherit',
              fontWeight: icon.font ? '400' : 'inherit',
            }}
          >
            {icon.emoji}
          </span>
        ))}
      </div>

      <div className="hero-content container">
        {/* Left — Headline */}
        <div className="hero-left animate-slide-up">
          <div className="hero-badge badge badge-yellow">🌼 Est. 2012 · A Happy Place to Grow</div>
          <h1 className="heading-xl hero-headline">
            Where Little<br />
            <span className="hero-headline-accent">Seeds</span> Bloom
          </h1>
          <p className="body-lg hero-tagline">
            A sun-drenched home for muddy knees, <span className="text-yellow">bright ideas</span>, and the first steps of a lifelong adventure. Come grow with us.
          </p>
          <div className="hero-actions">
            <a href="#playdate" className="btn btn-primary hero-btn-primary" id="hero-cta-btn">
              Join the Fun 🌸
            </a>
            <a href="#programs" className="btn btn-outline" id="hero-explore-btn">
              See Learning Paths →
            </a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-num">200+</span>
              <span className="hero-stat-label">Happy Graduates</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-num">10+</span>
              <span className="hero-stat-label">Years of Joy</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-num">4.9★</span>
              <span className="hero-stat-label">Parent Love</span>
            </div>
          </div>
        </div>

        {/* Right — Illustration */}
        <div className="hero-right">
          <div className="hero-illustration-blob animate-float-slow">
            <img
              src="/hero_illustration.png"
              alt="Happy children playing, learning ABCs and exploring the world at Daffodil Preschool"
              className="hero-illustration-img"
            />
          </div>
          {/* Floating badges */}
          <div className="hero-badge-float hero-badge-float-1 animate-float" style={{ animationDelay: '0.3s' }}>
            <span className="hero-badge-float-emoji">🎒</span>
            <span>Bags Packed,<br/><strong>Adventure Ahead!</strong></span>
          </div>
          <div className="hero-badge-float hero-badge-float-2 animate-float" style={{ animationDelay: '1.1s' }}>
            <span className="hero-badge-float-emoji">🌟</span>
            <span><strong>Certified</strong><br/>Educators</span>
          </div>
          <div className="hero-badge-float hero-badge-float-3 animate-float" style={{ animationDelay: '1.7s' }}>
            <span className="hero-badge-float-emoji">🎨</span>
            <span><strong>Art · Music</strong><br/>STEM · Play</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll-hint animate-float-reverse" aria-hidden="true">
        <span>Explore ↓</span>
      </div>
    </section>
  )
}
