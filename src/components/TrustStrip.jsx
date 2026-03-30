import './TrustStrip.css'

const items = [
  { emoji: '🎓', label: 'Certified Montessori Educators' },
  { emoji: '🌱', label: 'Holistic Play-Based Learning' },
  { emoji: '🍎', label: 'Organic Snack Program' },
  { emoji: '🔒', label: 'Safe & Nurturing Campus' },
  { emoji: '🎵', label: 'Music & Arts Every Day' },
  { emoji: '🌍', label: 'Nature Outdoor Curriculum' },
  { emoji: '📖', label: 'Bilingual Story Time' },
  { emoji: '💛', label: '10+ Years of Happy Families' },
]

export default function TrustStrip() {
  return (
    <div className="trust-strip" aria-label="Our commitments">
      <div className="trust-track">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="trust-item">
            <span className="trust-emoji">{item.emoji}</span>
            <span className="trust-label">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
