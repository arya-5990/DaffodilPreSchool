import { useState } from 'react'
import './Testimonials.css'

const testimonials = [
  {
    id: 1,
    quote: "Dropping Maya off used to be a battle of tears — hers AND mine. Two weeks in, she was dragging us to school early. Daffodil didn't just teach her ABCs. They gave her the courage to be herself.",
    author: "Priya Shankar",
    role: "Mum of Maya, age 4",
    emoji: "🌸",
    accentColor: "#FFD700",
  },
  {
    id: 2,
    quote: "I visited seven preschools before Daffodil. The moment I walked in and saw the nature corner, the art wall filled with actual children's work (not templates), and a teacher who knew every child by their favourite story — I knew. This was it.",
    author: "Arjun & Meena Kapoor",
    role: "Parents of twins, Rohan & Riya",
    emoji: "⭐",
    accentColor: "#87CEEB",
  },
  {
    id: 3,
    quote: "Our son Liam has sensory sensitivities. The Daffodil team didn't just 'accommodate' him — they celebrated him. Watching him proudly lead the garden tour for parents was one of the most beautiful moments of our lives.",
    author: "Tom & Sarah Williams",
    role: "Parents of Liam, age 5",
    emoji: "🌿",
    accentColor: "#78C85A",
  },
  {
    id: 4,
    quote: "Ananya came home one day and said, 'Mama, I love learning.' She's three. I cried. Daffodil does something very special — they make children fall in love with becoming.",
    author: "Deepika Nair",
    role: "Mum of Ananya, age 3",
    emoji: "💛",
    accentColor: "#C084FC",
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)

  return (
    <section className="section testimonials-section" id="testimonials" aria-labelledby="testimonials-heading">
      <div className="container">
        <div className="text-center testi-header">
          <p className="section-label text-purple">💬 Family Stories</p>
          <h2 className="heading-lg" id="testimonials-heading">Heard from the Garden Gate</h2>
          <p className="body-md testi-subtitle">
            The best proof of what we do is what our families say when they think no one's listening.
          </p>
        </div>

        <div className="testi-layout">
          {/* Featured Quote */}
          <div className="testi-featured" key={testimonials[active].id}>
            <div
              className="testi-quote-card"
              style={{ '--t-accent': testimonials[active].accentColor }}
            >
              <span className="testi-quote-mark">"</span>
              <p className="testi-quote-text">{testimonials[active].quote}</p>
              <div className="testi-author">
                <span className="testi-author-emoji">{testimonials[active].emoji}</span>
                <div>
                  <p className="testi-author-name">{testimonials[active].author}</p>
                  <p className="testi-author-role">{testimonials[active].role}</p>
                </div>
              </div>
              <div className="testi-stars" aria-label="5 star rating">
                {'★★★★★'.split('').map((s, i) => <span key={i}>{s}</span>)}
              </div>
            </div>
          </div>

          {/* Selector List */}
          <div className="testi-list">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                className={`testi-selector ${i === active ? 'active' : ''}`}
                style={{ '--t-color': t.accentColor }}
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                id={`testimonial-btn-${t.id}`}
              >
                <span className="testi-sel-emoji">{t.emoji}</span>
                <div className="testi-sel-info">
                  <p className="testi-sel-name">{t.author}</p>
                  <p className="testi-sel-role">{t.role}</p>
                </div>
                <div className="testi-sel-arrow">→</div>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="testi-cta-banner">
          <div className="testi-cta-text">
            <span className="testi-cta-emoji animate-wiggle">🌼</span>
            <div>
              <p className="heading-md">Ready to write your own story?</p>
              <p className="body-md">Applications for the 2025–26 academic year are now open. Spots are limited and they go fast.</p>
            </div>
          </div>
          <a href="#playdate" className="btn btn-primary testi-cta-btn" id="stories-cta-btn">
            Book a Playdate 🌸
          </a>
        </div>
      </div>
    </section>
  )
}
