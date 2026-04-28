import { useEffect, useState } from 'react'
import './App.css'

type ChatMsg = { from: 'bot' | 'user'; text: string }

export default function App() {
  const [chatOpen, setChatOpen] = useState(false)
  const [chatBubbleVisible, setChatBubbleVisible] = useState(true)
  const [chatOptionsVisible, setChatOptionsVisible] = useState(true)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      from: 'bot',
      text: "Hi gorgeous! I'm Bella, your Flash & Frame assistant. I'd love to help make your special day even more magical. What can I help you with?",
    },
  ])

  useEffect(() => {
    const t = window.setTimeout(() => setChatBubbleVisible(false), 6000)
    return () => window.clearTimeout(t)
  }, [])

  function addUserMsg(text: string) {
    setMessages((prev) => [...prev, { from: 'user', text }])
  }

  function addBotMsg(text: string) {
    setMessages((prev) => [...prev, { from: 'bot', text }])
  }

  function sendOption(text: string) {
    addUserMsg(text)
    setChatOptionsVisible(false)
    window.setTimeout(() => {
      if (text.includes('date')) {
        addBotMsg(
          "I'd love to check that for you! What's your event date and type — wedding, graduation, birthday? We'll get back to you within a few hours!",
        )
      } else if (text.includes('packages')) {
        addBotMsg(
          'We have 3 beautiful packages from $449! The most popular for weddings is our Celebration package at $799 — 4 hours, any booth, custom branding & 2 attendants. Want all details?',
        )
      } else {
        addBotMsg(
          "Of course! To give you an accurate quote I just need: your event date, event type, and guest count. What's the occasion?",
        )
      }
    }, 700)
  }

  function sendMessage() {
    const text = input.trim()
    if (!text) return
    addUserMsg(text)
    setInput('')
    window.setTimeout(() => {
      addBotMsg(
        "Thank you so much! For the fastest response, fill out our booking form below or call (714) 555-0192. We usually respond within 2 hours — we can't wait to be part of your special day!",
      )
    }, 800)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    window.alert(
      "Thank you! We'll confirm your availability within a few hours. Can't wait to be part of your celebration!",
    )
  }

  return (
    <>
      <nav>
        <div className="logo">
          Flash <span>&amp;</span> Frame
        </div>
        <ul className="nav-links">
          <li>
            <a href="#booths">Booths</a>
          </li>
          <li>
            <a href="#gallery">Gallery</a>
          </li>
          <li>
            <a href="#packages">Packages</a>
          </li>
          <li>
            <a href="#contact">Book Now</a>
          </li>
        </ul>
        <button
          className="nav-cta"
          onClick={() =>
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
          }
        >
          Check Availability
        </button>
      </nav>

      <section id="hero">
        <div className="hero-bg" />
        <div className="petal" />
        <div className="petal" />
        <div className="petal" />
        <div className="petal" />
        <div className="petal" />

        <div className="hero-content">
          <div className="hero-tag">Premium Photo Booth Experiences</div>
          <h1>
            Create Memories
            <br />
            Worth <em>Cherishing</em>
            <br />
            Forever.
          </h1>
          <p className="hero-sub">
            From dream weddings to milestone celebrations - we bring joy, laughter, and
            picture-perfect moments to your most important day.
          </p>
          <div className="hero-btns">
            <a href="#packages" className="btn-primary">
              View Packages
            </a>
            <a href="#contact" className="btn-outline">
              Check Availability
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div style={{ position: 'relative', width: 380, height: 300 }}>
            <div className="photo-frame frame-1">
              <div className="inner">
                <div className="frame-emoji">💍</div>
                <span>Wedding</span>
              </div>
            </div>
            <div className="photo-frame frame-2">
              <div className="inner">
                <div className="frame-emoji">🎓</div>
                <span>Graduation</span>
              </div>
            </div>
            <div className="photo-frame frame-3">
              <div className="inner">
                <div className="frame-emoji">🥂</div>
                <span>Celebration</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <div className="stat-num">500+</div>
            <div className="stat-label">Events</div>
          </div>
          <div className="stat">
            <div className="stat-num">98%</div>
            <div className="stat-label">5-Star Reviews</div>
          </div>
          <div className="stat">
            <div className="stat-num">8+</div>
            <div className="stat-label">Years of Joy</div>
          </div>
        </div>
      </section>

      <section id="booths">
        <div className="booths-header">
          <div>
            <div className="section-tag">Our Booths</div>
            <h2>
              Choose Your <em>Experience</em>
            </h2>
          </div>
          <p className="section-sub">
            Three magical booth styles designed to delight every guest and capture every smile.
          </p>
        </div>

        <div className="booths-grid">
          <div className="booth-card">
            <div className="booth-icon">🪞</div>
            <div className="booth-name">Magic Mirror</div>
            <div className="booth-desc">
              A stunning floor-to-ceiling mirror that transforms into an interactive photo
              experience - animated frames, custom overlays, and instant prints that feel truly
              magical.
            </div>
            <div className="booth-price">Starting at $599</div>
          </div>

          <div className="booth-card">
            <div className="booth-icon">🎞️</div>
            <div className="booth-name">360° Spinner</div>
            <div className="booth-desc">
              The most talked-about booth at every event. A slow-motion rotating arm captures every
              angle, creating cinematic video content your guests will treasure and share forever.
            </div>
            <div className="booth-price">Starting at $799</div>
          </div>

          <div className="booth-card">
            <div className="booth-icon">📸</div>
            <div className="booth-name">Glam Booth</div>
            <div className="booth-desc">
              Timeless, elegant, and endlessly fun. Studio-quality lighting, a curated prop
              collection, and instant printed keepsakes that guests love to take home from your
              celebration.
            </div>
            <div className="booth-price">Starting at $449</div>
          </div>
        </div>
      </section>

      <section id="gallery">
        <div className="gallery-header">
          <div className="section-tag">Gallery</div>
          <h2>
            Moments We&apos;ve <em>Captured</em>
          </h2>
          <p className="section-sub">
            A glimpse of the joy and laughter we bring to weddings, graduations, galas &
            celebrations.
          </p>
        </div>

        <div className="gallery-grid">
          <div className="gallery-item">
            <div className="gallery-placeholder">
              <div className="gallery-emoji">💍</div>
              <div className="gallery-label">Wedding Reception</div>
            </div>
            <div className="gallery-overlay">
              <span>The Martinez Wedding - Newport Beach</span>
            </div>
          </div>

          <div className="gallery-item">
            <div className="gallery-placeholder">
              <div className="gallery-emoji">🎓</div>
              <div className="gallery-label">Graduation Party</div>
            </div>
            <div className="gallery-overlay">
              <span>Class of 2024 Celebration</span>
            </div>
          </div>

          <div className="gallery-item">
            <div className="gallery-placeholder">
              <div className="gallery-emoji">🥂</div>
              <div className="gallery-label">Corporate Gala</div>
            </div>
            <div className="gallery-overlay">
              <span>Annual Awards Night</span>
            </div>
          </div>

          <div className="gallery-item">
            <div className="gallery-placeholder">
              <div className="gallery-emoji">🎂</div>
              <div className="gallery-label">Birthday Bash</div>
            </div>
            <div className="gallery-overlay">
              <span>Sweet 16 - Laguna Beach</span>
            </div>
          </div>

          <div className="gallery-item">
            <div className="gallery-placeholder">
              <div className="gallery-emoji">🌸</div>
              <div className="gallery-label">Bridal Shower</div>
            </div>
            <div className="gallery-overlay">
              <span>Garden Bridal Shower</span>
            </div>
          </div>
        </div>
      </section>

      <section id="packages">
        <div className="packages-header">
          <div className="section-tag">Packages</div>
          <h2>
            Simple, <em>Transparent</em> Pricing
          </h2>
          <p className="section-sub">
            All packages include professional setup, a dedicated on-site attendant, and unlimited
            photo sessions for your guests.
          </p>
        </div>

        <div className="packages-grid">
          <div className="pkg-card">
            <div className="pkg-name">The Essential</div>
            <div className="pkg-desc">Perfect for intimate celebrations</div>
            <div className="pkg-price">$449</div>
            <div className="pkg-duration">2-hour rental</div>
            <div className="pkg-divider" />
            <ul className="pkg-features">
              <li>Classic Glam Booth</li>
              <li>Unlimited photo sessions</li>
              <li>Custom photo template</li>
              <li>Instant prints for guests</li>
              <li>Digital gallery delivery</li>
              <li>1 dedicated attendant</li>
            </ul>
            <button
              className="pkg-btn pkg-btn-outline"
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Book This Package
            </button>
          </div>

          <div className="pkg-card featured">
            <div className="pkg-featured-tag">✿ Most Loved</div>
            <div className="pkg-name">The Celebration</div>
            <div className="pkg-desc">Ideal for weddings &amp; big events</div>
            <div className="pkg-price">$799</div>
            <div className="pkg-duration">4-hour rental</div>
            <div className="pkg-divider" />
            <ul className="pkg-features">
              <li>Choose any booth style</li>
              <li>Unlimited photo sessions</li>
              <li>Fully custom branding</li>
              <li>Prints + digital copies</li>
              <li>Online shareable gallery</li>
              <li>Curated prop collection</li>
              <li>2 attendants on-site</li>
            </ul>
            <button
              className="pkg-btn pkg-btn-fill"
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Book This Package
            </button>
          </div>

          <div className="pkg-card">
            <div className="pkg-name">The Grand</div>
            <div className="pkg-desc">For unforgettable premium events</div>
            <div className="pkg-price">$1,299</div>
            <div className="pkg-duration">6-hour rental</div>
            <div className="pkg-divider" />
            <ul className="pkg-features">
              <li>360° Spinner + Magic Mirror</li>
              <li>Unlimited sessions all night</li>
              <li>Full custom branding suite</li>
              <li>Prints, GIFs &amp; Boomerangs</li>
              <li>Social sharing station</li>
              <li>Dedicated event coordinator</li>
              <li>Priority setup &amp; teardown</li>
            </ul>
            <button
              className="pkg-btn pkg-btn-outline"
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Book This Package
            </button>
          </div>
        </div>
      </section>

      <section id="why">
        <div className="why-inner">
          <div>
            <div className="section-tag">Why Flash &amp; Frame</div>
            <h2>
              We Make Your
              <br />
              <em>Big Day</em> Shine
            </h2>
            <p className="section-sub">
              We show up with more than a booth - we bring warmth, professionalism, and a genuine
              love for making your celebration unforgettable.
            </p>
            <div className="why-quote">
              &quot;The photo booth was the highlight of our entire wedding. Every single guest had
              the most amazing time!&quot;
            </div>
          </div>

          <div className="why-features">
            <div className="why-item">
              <div className="why-icon">⚡</div>
              <div className="why-title">Early Setup</div>
              <div className="why-desc">
                We arrive 1 hour early, fully ready before your first guest walks in.
              </div>
            </div>
            <div className="why-item">
              <div className="why-icon">🎨</div>
              <div className="why-title">Custom Branding</div>
              <div className="why-desc">
                Every print perfectly matches your event colors, theme &amp; style.
              </div>
            </div>
            <div className="why-item">
              <div className="why-icon">📱</div>
              <div className="why-title">Online Gallery</div>
              <div className="why-desc">
                All photos delivered digitally within 24 hours after your event.
              </div>
            </div>
            <div className="why-item">
              <div className="why-icon">💛</div>
              <div className="why-title">Always There</div>
              <div className="why-desc">
                A friendly pro is with your booth all night - you never worry.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials">
        <div className="test-header">
          <div className="section-tag">Love Notes</div>
          <h2>
            What Our <em>Couples</em> Say
          </h2>
          <p className="section-sub">
            Real words from real celebrations - because nothing speaks louder than a happy bride.
          </p>
        </div>
        <div className="test-grid">
          <div className="test-card">
            <div className="test-stars">★★★★★</div>
            <div className="test-text">
              &quot;The Magic Mirror was absolutely stunning. Our guests couldn&apos;t stop talking
              about it - it made the entire reception feel so glamorous and special.&quot;
            </div>
            <div className="test-author">Sarah &amp; Michael</div>
            <div className="test-event">Wedding · June 2024</div>
          </div>
          <div className="test-card">
            <div className="test-stars">★★★★★</div>
            <div className="test-text">
              &quot;I booked the 360° spinner for my daughter&apos;s quinceanera and it was the
              best decision we made. Every video was cinematic. We still watch them all the
              time!&quot;
            </div>
            <div className="test-author">Maria Rodriguez</div>
            <div className="test-event">Quinceanera · March 2024</div>
          </div>
          <div className="test-card">
            <div className="test-stars">★★★★★</div>
            <div className="test-text">
              &quot;Professional, on time, and genuinely so fun. The prints were gorgeous and the
              digital gallery arrived the very next morning. Absolutely 10/10!&quot;
            </div>
            <div className="test-author">Jennifer &amp; David</div>
            <div className="test-event">Wedding · September 2024</div>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="contact-inner">
          <div className="contact-info">
            <div className="section-tag">Book Your Date</div>
            <h3>
              Let&apos;s Make It{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--rose-gold)' }}>Happen</em>
            </h3>
            <p>
              Wedding and graduation dates fill up fast. Tell us about your event and we&apos;ll
              confirm availability within just a few hours - no pressure, no commitment.
            </p>
            <div className="contact-details">
              <div className="contact-detail">
                <div className="contact-icon">📍</div>
                <div className="contact-text">Serving Orange County &amp; Los Angeles Area</div>
              </div>
              <div className="contact-detail">
                <div className="contact-icon">📞</div>
                <div className="contact-text">(714) 555-0192</div>
              </div>
              <div className="contact-detail">
                <div className="contact-icon">✉️</div>
                <div className="contact-text">hello@flashandframe.com</div>
              </div>
              <div className="contact-detail">
                <div className="contact-icon">⚡</div>
                <div className="contact-text">Usually responds within 2 hours</div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-field">
                <label className="form-label">First Name</label>
                <input type="text" className="form-input" placeholder="Jessica" />
              </div>
              <div className="form-field">
                <label className="form-label">Last Name</label>
                <input type="text" className="form-input" placeholder="Loreto" />
              </div>
            </div>
            <div className="form-field">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-input" placeholder="jessica@email.com" />
            </div>
            <div className="form-row">
              <div className="form-field">
                <label className="form-label">Event Date</label>
                <input type="date" className="form-input" />
              </div>
              <div className="form-field">
                <label className="form-label">Event Type</label>
                <select className="form-select" defaultValue="">
                  <option value="">Select type...</option>
                  <option>Wedding</option>
                  <option>Graduation</option>
                  <option>Quinceanera</option>
                  <option>Birthday Party</option>
                  <option>Bridal Shower</option>
                  <option>Corporate Event</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <div className="form-field">
              <label className="form-label">Tell us about your celebration</label>
              <textarea
                className="form-textarea"
                placeholder="Guest count, venue, any special requests..."
              />
            </div>
            <button type="submit" className="submit-btn">
              Check Availability →
            </button>
          </form>
        </div>
      </section>

      <footer>
        <div className="footer-logo">
          Flash <span>&amp;</span> Frame
        </div>
        <div className="footer-text">© 2025 Flash &amp; Frame Photo Booths · Orange County, CA</div>
        <div className="footer-text">Website by Pro Fast AI</div>
      </footer>

      <div className="chat-widget">
        {chatBubbleVisible && (
          <div className="chat-bubble">
            💕 <strong>Hi love!</strong> Questions about your big day? I&apos;m here to help!
          </div>
        )}
        <button className="chat-btn" onClick={() => setChatOpen((v) => !v)}>
          {chatOpen ? '✕' : '💬'}
        </button>
      </div>

      <div className={`chat-window${chatOpen ? ' open' : ''}`}>
        <div className="chat-header">
          <div className="chat-header-info">
            <div className="chat-avatar">🌸</div>
            <div>
              <div className="chat-header-name">Bella - Flash &amp; Frame</div>
              <div className="chat-header-status">● Online · Here to help!</div>
            </div>
          </div>
          <button className="chat-close" onClick={() => setChatOpen(false)}>
            ✕
          </button>
        </div>

        <div className="chat-messages">
          {messages.map((m, i) => (
            <div key={i} className={`msg ${m.from === 'bot' ? 'msg-bot' : 'msg-user'}`}>
              {m.text}
            </div>
          ))}
        </div>

        {chatOptionsVisible && (
          <div className="chat-options">
            <button className="chat-opt" onClick={() => sendOption('Check my event date')}>
              💍 Check my date
            </button>
            <button className="chat-opt" onClick={() => sendOption('Tell me about packages')}>
              💰 Packages
            </button>
            <button className="chat-opt" onClick={() => sendOption('Get a quick quote')}>
              ✨ Quick quote
            </button>
          </div>
        )}

        <div className="chat-input-row">
          <input
            type="text"
            className="chat-input"
            placeholder="Ask me anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') sendMessage()
            }}
          />
          <button className="chat-send" onClick={sendMessage}>
            ➤
          </button>
        </div>
      </div>
    </>
  )
}
