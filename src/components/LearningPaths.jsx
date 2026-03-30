import { useState } from 'react'
import './LearningPaths.css'

const programs = [
  {
    id: 'seedlings',
    emoji: '🌿',
    badge: 'Ages 1.5–2.5',
    badgeClass: 'badge-green',
    title: 'Tiny Seedlings',
    subtitle: 'First steps, big discoveries',
    description: 'Half-day sessions built around sensory play, music, and warm routines. Our smallest explorers feel completely at home from day one — because we make sure of it.',
    features: ['Sensory Play Studio', 'Lullaby Circle Time', 'Parent-Child Bonding', 'Daily Nap Schedule'],
    color: '#78C85A',
    bgColor: '#D4F0C5',
    days: 'Mon · Wed · Fri',
    hours: '8:30 AM – 12:00 PM',
  },
  {
    id: 'blossoms',
    emoji: '🌼',
    badge: 'Ages 2.5–4',
    badgeClass: 'badge-yellow',
    title: 'Blossoms',
    subtitle: 'Curiosity in full bloom',
    description: 'Full-day immersive learning through art, storytelling, movement, and outdoor discovery. Children develop independence, friendships, and a genuine love for learning.',
    features: ['Art & Craft Studio', 'Nature Walks', 'Pre-Literacy Play', 'Social Skills Circles'],
    color: '#F0C000',
    bgColor: '#FFF3B0',
    days: 'Mon – Fri',
    hours: '8:00 AM – 2:00 PM',
    featured: true,
  },
  {
    id: 'explorers',
    emoji: '🚀',
    badge: 'Ages 4–6',
    badgeClass: 'badge-blue',
    title: 'Little Explorers',
    subtitle: 'Ready for the big world',
    description: 'School-readiness with a soul. We blend phonics, early maths, science experiments, and coding-without-screens to give children the confidence and skills they need to thrive.',
    features: ['Phonics & Early Reading', 'STEM Discovery Lab', 'Digital Literacy Play', 'School Readiness Kit'],
    color: '#5BB8E8',
    bgColor: '#D6EFFA',
    days: 'Mon – Fri',
    hours: '8:00 AM – 3:00 PM',
  },
]

export default function LearningPaths() {
  const [active, setActive] = useState('blossoms')

  return (
    <section className="section learning-paths" id="programs" aria-labelledby="programs-heading">
      <div className="container">
        <div className="section-header text-center">
          <p className="section-label text-green">🌱 Our Programs</p>
          <h2 className="heading-lg" id="programs-heading">Choose Your Learning Path</h2>
          <p className="body-md lp-subtitle">
            Every child is a different flower — so every path is uniquely theirs. Three carefully crafted journeys, one incredible destination.
          </p>
        </div>

        {/* Tab Selectors */}
        <div className="lp-tabs" role="tablist" aria-label="Learning programs">
          {programs.map(p => (
            <button
              key={p.id}
              className={`lp-tab ${active === p.id ? 'active' : ''}`}
              style={{ '--tab-color': p.color }}
              role="tab"
              aria-selected={active === p.id}
              aria-controls={`panel-${p.id}`}
              id={`tab-${p.id}`}
              onClick={() => setActive(p.id)}
            >
              <span className="lp-tab-emoji">{p.emoji}</span>
              <span>{p.title}</span>
              {p.featured && <span className="lp-tab-popular">Popular</span>}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="lp-cards">
          {programs.map(p => (
            <article
              key={p.id}
              className={`lp-card card ${active === p.id ? 'lp-card-active' : ''} ${p.featured ? 'lp-card-featured' : ''}`}
              style={{ '--card-color': p.color, '--card-bg': p.bgColor }}
              id={`panel-${p.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${p.id}`}
              onClick={() => setActive(p.id)}
            >
              {p.featured && (
                <div className="lp-card-featured-tag">
                  ⭐ Most Popular
                </div>
              )}
              <div className="lp-card-emoji animate-float" style={{ animationDelay: `${programs.indexOf(p) * 0.4}s` }}>
                {p.emoji}
              </div>
              <span className={`badge ${p.badgeClass} lp-card-badge`}>{p.badge}</span>
              <h3 className="heading-md lp-card-title">{p.title}</h3>
              <p className="lp-card-subtitle">{p.subtitle}</p>
              <p className="body-md lp-card-desc">{p.description}</p>
              <ul className="lp-card-features">
                {p.features.map(f => (
                  <li key={f} className="lp-card-feature">
                    <span className="lp-feature-dot" style={{ background: p.color }} />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="lp-card-schedule">
                <div className="lp-schedule-item">
                  <span className="lp-schedule-icon">📅</span>
                  <span>{p.days}</span>
                </div>
                <div className="lp-schedule-item">
                  <span className="lp-schedule-icon">🕐</span>
                  <span>{p.hours}</span>
                </div>
              </div>
              <a href="#playdate" className="btn lp-card-btn" style={{ background: p.color }}>
                Book a Visit →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
