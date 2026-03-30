import { useState } from 'react'
import './PlaydateForm.css'

const programs = [
  'Tiny Seedlings (Ages 1.5–2.5)',
  'Blossoms (Ages 2.5–4)',
  'Little Explorers (Ages 4–6)',
  "I'm not sure yet",
]

const scheduleOptions = ['Morning Drop-In Visit', 'Virtual Tour (Online)', 'Weekend Open Day']

export default function PlaydateForm() {
  const [form, setForm] = useState({
    parentName: '', childName: '', childAge: '', email: '', phone: '',
    program: '', schedule: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="section playdate-section" id="playdate" aria-labelledby="playdate-heading">
      <div className="playdate-bg-blob-1 animate-float-slow" aria-hidden="true" />
      <div className="playdate-bg-blob-2 animate-float" aria-hidden="true" />

      <div className="container">
        <div className="playdate-inner">
          {/* Left — Info */}
          <div className="playdate-info">
            <p className="section-label text-yellow">🌸 Let's Meet!</p>
            <h2 className="heading-lg" id="playdate-heading">
              Book a<br /><span className="text-yellow">Playdate</span>
            </h2>
            <p className="body-lg playdate-intro">
              The best way to know if Daffodil is the right fit? Come and see. We'll put the kettle on, show you around, and let your little one get muddy in the garden.
            </p>

            <div className="playdate-features">
              {[
                ['🌿', 'Campus tour with our head teacher'],
                ['🎨', 'Free 30-minute play session for your child'],
                ['☕', 'Coffee & honest conversation for you'],
                ['📋', 'Take home our full curriculum guide'],
              ].map(([emoji, text]) => (
                <div key={text} className="playdate-feature">
                  <span className="playdate-feature-emoji">{emoji}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>

            <div className="playdate-contact">
              <a href="tel:+919876543210" className="playdate-contact-link" id="playdate-phone-link">
                📞 +91 98765 43210
              </a>
              <a href="mailto:hello@daffodilpreschool.in" className="playdate-contact-link" id="playdate-email-link">
                ✉️ hello@daffodilpreschool.in
              </a>
              <p className="playdate-address">
                🌍 14 Garden Lane, Koramangala, Bangalore — 560034
              </p>
            </div>
          </div>

          {/* Right — Form */}
          <div className="playdate-form-wrapper">
            {submitted ? (
              <div className="playdate-success animate-bounce-in">
                <span className="playdate-success-emoji">🌼</span>
                <h3 className="heading-md">Yay! We got your note!</h3>
                <p className="body-md">
                  Our team will be in touch within one school day. In the meantime, why not check out our <a href="#programs" className="success-link">Learning Paths</a>?
                </p>
                <button className="btn btn-primary" id="playdate-reset-btn" onClick={() => setSubmitted(false)}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="playdate-form" onSubmit={handleSubmit} noValidate aria-label="Playdate booking form">
                <h3 className="heading-md playdate-form-title">Say Hello 👋</h3>
                <p className="playdate-form-subtitle body-md">No long forms. No commitment. Just a friendly first step.</p>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="parentName" className="form-label">Your Name</label>
                    <input
                      id="parentName" name="parentName" type="text"
                      className="form-input" placeholder="Priya Kapoor"
                      value={form.parentName} onChange={handleChange} required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="childName" className="form-label">Child's Name</label>
                    <input
                      id="childName" name="childName" type="text"
                      className="form-input" placeholder="Aarav"
                      value={form.childName} onChange={handleChange} required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="childAge" className="form-label">Child's Age</label>
                    <input
                      id="childAge" name="childAge" type="text"
                      className="form-input" placeholder="e.g. 3 years old"
                      value={form.childAge} onChange={handleChange} required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input
                      id="email" name="email" type="email"
                      className="form-input" placeholder="you@email.com"
                      value={form.email} onChange={handleChange} required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">Phone Number</label>
                  <input
                    id="phone" name="phone" type="tel"
                    className="form-input" placeholder="+91 98765 43210"
                    value={form.phone} onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="program" className="form-label">Interested Program</label>
                  <select
                    id="program" name="program"
                    className="form-input form-select"
                    value={form.program} onChange={handleChange}
                  >
                    <option value="">Choose a learning path…</option>
                    {programs.map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Preferred Visit Type</label>
                  <div className="form-schedule-options">
                    {scheduleOptions.map(s => (
                      <label
                        key={s}
                        className={`schedule-option ${form.schedule === s ? 'selected' : ''}`}
                        htmlFor={`schedule-${s.replace(/\s/g, '-')}`}
                      >
                        <input
                          type="radio" id={`schedule-${s.replace(/\s/g, '-')}`}
                          name="schedule" value={s}
                          checked={form.schedule === s}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        {s}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Anything to share? <span className="form-optional">(optional)</span></label>
                  <textarea
                    id="message" name="message"
                    className="form-input form-textarea"
                    placeholder="Tell us a little about your child — their favourite things, any questions you have, or if they have any special needs we should know about."
                    rows={3}
                    value={form.message} onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn btn-primary form-submit-btn" id="playdate-submit-btn">
                  Book Our Playdate 🌸
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
