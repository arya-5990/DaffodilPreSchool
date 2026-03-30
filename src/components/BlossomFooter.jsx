import './BlossomFooter.css'

const links = {
  'Our Garden': ['About Us', 'Our Story', 'Meet the Team', 'Our Campus'],
  'Learning Paths': ['Tiny Seedlings', 'Blossoms', 'Little Explorers', 'Summer Camp'],
  'Families': ['Book a Playdate', 'Parent Portal', 'FAQs', 'Policies'],
}

const socials = [
  { label: 'Instagram', icon: '📸', href: '#' },
  { label: 'Facebook', icon: '💙', href: '#' },
  { label: 'WhatsApp', icon: '💬', href: '#' },
  { label: 'YouTube', icon: '▶️', href: '#' },
]

export default function BlossomFooter() {
  return (
    <footer className="blossom-footer" role="contentinfo" id="footer">
      {/* Wave top */}
      <div className="footer-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path
            d="M0,30 C240,80 480,0 720,40 C960,80 1200,10 1440,45 L1440,0 L0,0 Z"
            fill="var(--color-cream)"
          />
        </svg>
      </div>

      <div className="container footer-inner">
        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            <img src="/daffodil_mascot.png" alt="Daffodil Preschool" className="footer-logo-img animate-wiggle" />
            <div>
              <p className="footer-brand-name">Daffodil</p>
              <p className="footer-brand-tag">Preschool</p>
            </div>
          </div>
          <p className="footer-brand-desc">
            A sun-drenched home for muddy knees, bright ideas, and the first steps of a lifelong adventure.
          </p>
          <div className="footer-socials">
            {socials.map(s => (
              <a key={s.label} href={s.href} aria-label={s.label} className="footer-social-btn" id={`footer-social-${s.label.toLowerCase()}`}>
                <span role="img" aria-hidden="true">{s.icon}</span>
              </a>
            ))}
          </div>
          <div className="footer-accreditation">
            <span className="footer-acc-badge">✓ Montessori Certified</span>
            <span className="footer-acc-badge">✓ NAEYC Aligned</span>
          </div>
        </div>

        {/* Links */}
        {Object.entries(links).map(([section, items]) => (
          <div key={section} className="footer-col">
            <h4 className="footer-col-heading">{section}</h4>
            <ul className="footer-col-list">
              {items.map(item => (
                <li key={item}>
                  <a href="#" className="footer-link" id={`footer-link-${item.replace(/\s/g, '-').toLowerCase()}`}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact */}
        <div className="footer-col">
          <h4 className="footer-col-heading">Say Hello</h4>
          <address className="footer-contact">
            <p className="footer-contact-item">
              <span>📍</span>
              <span>14 Garden Lane,<br />Koramangala, Bangalore 560034</span>
            </p>
            <p className="footer-contact-item">
              <span>📞</span>
              <a href="tel:+919876543210" id="footer-phone">+91 98765 43210</a>
            </p>
            <p className="footer-contact-item">
              <span>✉️</span>
              <a href="mailto:hello@daffodilpreschool.in" id="footer-email">hello@daffodilpreschool.in</a>
            </p>
            <p className="footer-contact-item">
              <span>🕐</span>
              <span>Mon–Fri: 8:00 AM – 4:00 PM</span>
            </p>
          </address>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="footer-copy">
            © {new Date().getFullYear()} Daffodil Preschool. Made with 💛 in Bangalore.
          </p>
          <div className="footer-bottom-links">
            <a href="#" className="footer-bottom-link" id="footer-privacy">Privacy Policy</a>
            <a href="#" className="footer-bottom-link" id="footer-terms">Terms of Use</a>
            <a href="#" className="footer-bottom-link" id="footer-accessibility">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
