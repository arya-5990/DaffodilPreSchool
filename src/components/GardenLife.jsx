import './GardenLife.css'

const moments = [
  { emoji: '🎨', title: 'Art Morning', desc: 'Every Tuesday, the art room becomes a wonderland of paint, clay, and imagination.', accent: '#FFD700' },
  { emoji: '🌿', title: 'Nature Walks', desc: 'We head outside twice a week — to touch bark, collect leaves, and ask big questions.', accent: '#78C85A' },
  { emoji: '📖', title: 'Story Circle', desc: 'Cuddles, voices, and adventures. Every afternoon ends with a good story.', accent: '#87CEEB' },
  { emoji: '🎵', title: 'Music & Movement', desc: 'Drums, shakers, dancing — because joy is best expressed through the whole body.', accent: '#C084FC' },
  { emoji: '🧪', title: 'Discovery Lab', desc: 'Baking soda volcanoes, rainbow celery, and "why?" asked a hundred times a day.', accent: '#FF7B5A' },
  { emoji: '🌱', title: 'Our Garden', desc: 'Children grow tomatoes, sunflowers, and an understanding that good things take time.', accent: '#78C85A' },
]

const values = [
  { icon: '💛', label: 'Child-Led Learning', desc: "We follow the child's natural curiosity, not a rigid schedule." },
  { icon: '🤝', label: 'True Partnership', desc: 'Parents are our co-educators. Open doors, daily updates, and genuine conversations.' },
  { icon: '🌈', label: 'Inclusive & Joyful', desc: 'Every child, every background, every learning style — welcomed and celebrated.' },
  { icon: '🌳', label: 'Nature-Rooted', desc: "Frequent outdoor time isn't a privilege — it's a cornerstone of our curriculum." },
]

export default function GardenLife() {
  return (
    <section className="section garden-life" id="about" aria-labelledby="about-heading">
      <div className="container">
        {/* About Header */}
        <div className="gl-about">
          <div className="gl-about-left">
            <p className="section-label text-coral">🌻 Our Story</p>
            <h2 className="heading-lg" id="about-heading">
              Life Inside the<br />
              <span className="text-yellow">Daffodil Garden</span>
            </h2>
            <p className="body-lg gl-about-text">
              In 2012, a group of parents and educators shared a wild idea: what if school felt like the best day of a child's life, every single day? So they planted a seed. Today, Daffodil Preschool is that garden.
            </p>
            <p className="body-md gl-about-text-2">
              We believe the best learning happens through play, wonder, and genuine connection — not worksheets or testing. Our teachers are trained, passionate, and the kind of people who remember every child's favourite dinosaur.
            </p>
            <div className="gl-values">
              {values.map(v => (
                <div key={v.label} className="gl-value-item">
                  <span className="gl-value-icon">{v.icon}</span>
                  <div>
                    <p className="gl-value-title">{v.label}</p>
                    <p className="gl-value-desc">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <a href="#playdate" className="btn btn-primary" id="about-cta-btn">
              Come Say Hello 🌸
            </a>
          </div>
          <div className="gl-about-right">
            {/* Decorative stat blocks */}
            <div className="gl-stat-blob gl-stat-1 animate-float">
              <span className="gl-stat-num">12</span>
              <span className="gl-stat-word">Dedicated<br/>Educators</span>
            </div>
            <div className="gl-stat-blob gl-stat-2 animate-float-slow">
              <span className="gl-stat-num">6</span>
              <span className="gl-stat-word">Activity<br/>Zones</span>
            </div>
            <div className="gl-stat-blob gl-stat-3 animate-float-reverse">
              <span className="gl-stat-num">100%</span>
              <span className="gl-stat-word">Love &<br/>Intention</span>
            </div>
            <div className="gl-deco-ring animate-spin-slow" aria-hidden="true" />
            <div className="gl-deco-dots" aria-hidden="true">
              {Array.from({ length: 9 }).map((_, i) => <span key={i} className="gl-dot" />)}
            </div>
          </div>
        </div>

        {/* Moments Grid */}
        <div className="gl-moments-header text-center">
          <p className="section-label text-blue">✨ A Day in the Garden</p>
          <h3 className="heading-md">Moments that make it magic</h3>
        </div>
        <div className="gl-moments">
          {moments.map((m, i) => (
            <article
              key={m.title}
              className="gl-moment-card"
              style={{ '--accent': m.accent, animationDelay: `${i * 0.1}s` }}
            >
              <div className="gl-moment-emoji animate-float" style={{ animationDelay: `${i * 0.3}s` }}>
                {m.emoji}
              </div>
              <h4 className="gl-moment-title">{m.title}</h4>
              <p className="gl-moment-desc">{m.desc}</p>
              <div className="gl-moment-accent-line" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
