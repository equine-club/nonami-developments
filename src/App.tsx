import React, { useState, useEffect, useRef } from 'react'
import type { FormEvent, ChangeEvent } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import './App.css'
type ModalVideoType = 'teaser' | 'sports' | 'hospitality' | 'equine' | null
type SocialIconName = 'instagram' | 'facebook' | 'linkedin' | 'youtube'
function SocialIcon({ name }: { name: SocialIconName }) {
  if (name === 'instagram') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.5" cy="6.7" r="1.1" fill="currentColor" />
      </svg>
    )
  }

  if (name === 'facebook') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" />
      </svg>
    )
  }

  if (name === 'linkedin') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M5.2 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.5 9h3.4v11H3.5V9Zm5.5 0h3.3v1.5h.1c.5-.9 1.6-1.8 3.3-1.8 3.5 0 4.2 2.2 4.2 5V20h-3.4v-5.6c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V20H9V9Z" />
      </svg>
    )
  }

  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.8 15.5v-7l6 3.5-6 3.5Z" />
    </svg>
  )
}

const projects = [
  {
    id: 'equine',
    name: 'Equine',
    category: 'Equestrian Sports & Club Management',
    location: 'New Cairo & Amwaj, North Coast, Egypt',
    headline: 'WHERE HORSEMANSHIP BECOMES A WAY OF LIFE.',
    description:
      'Equine is an equestrian destination connecting horses, riders, and a community united by a shared passion. Through professional training, responsible horse care, and thoughtfully curated riding experiences, Equine creates an environment where horsemanship becomes part of everyday life.',
    video: true,
  },
  {
    id: 'platinum',
    name: 'Platinum Club',
    category: 'Sports, Wellness & Social Club',
    location: 'New Cairo, Egypt',
  },
  {
    id: 'benghazi',
    name: 'Al Ahly Benghazi',
    category: 'Sports Consultancy; Full Sports Study & Design',
    location: 'Benghazi, Libya',
  },
  {
    id: 'uhc',
    name: 'UHC / Under Study',
    category: 'Social, Cultural & Sports Club; Design, Development & Operations',
    location: 'Saudi Arabia',
    status: 'Under Study',
  },
  {
    id: 'midan',
    name: 'Midan Club',
    category: 'Social Sports & Multi-Sport Community',
    location: 'Saudi Arabia',
  },
  {
    id: 'kafd',
    name: 'KAFD Club',
    category: 'Club Operations & Management',
    location: 'Jeddah, Saudi Arabia',
  },
  {
    id: 'khobar',
    name: 'Al Khobar',
    category: 'Full Sports Study & Design; in collaboration with Sumou Holding',
    location: 'Al Khobar, Saudi Arabia',
  },
]

const collaborations = [
  {
    name: 'NONAMI x BXR LONDON / Under Study',
    tag: 'STRATEGIC PARTNERSHIP',
    logo: '/WhatsApp Image 2026-11-25 at 1.21.38 PM.jpeg',
    partnership: 'Bringing world-class performance and luxury wellness to Egypt.',
  },
  {
    name: 'SIF x NONAMI',
    tag: 'FROM PARTNERSHIP TO ACTION',
    logo: '/WhatsApp Image 2026-11-25 at 1.13.23 PM.jpeg',
    partnership: 'Strategic regional sports implementation supporting new sports-investment opportunities, beginning with equestrian schools and academies in Saudi Arabia.',
  },
  {
    name: 'SUMOU HOLDING x NONAMI',
    tag: 'AL KHOBAR COLLABORATION',
    logo: '/WhatsApp Image 2026-11-25 at 1.05.16 PM.jpeg',
    partnership: 'Full Sports Study & Design in Al Khobar, Saudi Arabia.',
  },
  {
    name: 'KYND HOSPITALITY PARTNERSHIP',
    tag: 'HOSPITALITY CONCEPT',
    logo: '/WhatsApp Image 2026-11-25 at 1.08.19 PM (1).jpeg',
    partnership: 'Creating distinctive boutique hospitality and serviced living experiences.',
  },
]

function App() {
  const appRef = useRef<HTMLDivElement | null>(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const root = appRef.current

    if (!root || shouldReduceMotion) return

    const elements = root.querySelectorAll<HTMLElement>(
      [
        'main > section',
        '.about-intro',
        '.about-image-wrap',
        '.profile-index-box',
        '.vision-mission-grid > *',
        '.values-grid > *',
        '.founders-heading',
        '.founders-grid > *',
        '.sports-focus-block',
        '.strategy-to-operation-block',
        '.hospitality-focus-block',
        '.dev-management-focus-block',
        '.expertise-three-columns > *',
        '.equine-details-section > div',
        '.projects-overview-section > div',
        '.regional-projects-section > div',
        '.regional-presence-section > div',
        '.project-item',
        '.collaboration-item',
        '.lets-connect-section > *',
        '.contact-layout > *',
      ].join(',')
    )

    elements.forEach((element, index) => {
      element.classList.add('scroll-reveal')
      element.style.setProperty(
        '--reveal-delay',
        `${(index % 4) * 100}ms`
      )
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px',
      }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [shouldReduceMotion])
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeModal, setActiveModal] = useState<ModalVideoType>(null)
  const [activeProject, setActiveProject] = useState<string | null>('equine')
  const [formNotice, setFormNotice] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    interest: '',
    message: '',
  })

  useEffect(() => {
    document.body.style.overflow = activeModal ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [activeModal])

  const closeMenu = () => setMenuOpen(false)

  const scrollTo = (sectionId: string) => {
    closeMenu()
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  const toggleProject = (id: string) => {
    setActiveProject((current) => (current === id ? null : id))
  }

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setFormNotice('')
  }

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormNotice(
      'Thank you for contacting NONAMI. We have received your enquiry and will be in touch.'
    )
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      interest: '',
      message: '',
    })
  }

  const getVideoSource = (type: ModalVideoType) => {
    switch (type) {
      case 'teaser':
        return '/WhatsApp Video 2026-11-08 at 12.12.44 PM.mp4'
      case 'sports':
      case 'equine':
        return '/WhatsApp Video 2026-11-08 at 11.56.17 AM.mp4'
      case 'hospitality':
        return '/WhatsApp Video 2026-11-08 at 12.12.45 PM.mp4'
      default:
        return ''
    }
  }

  const navItems = [
    { label: 'About NONAMI', id: 'about' },
    { label: 'Our Expertise', id: 'expertise' },
    { label: 'Our Projects', id: 'projects' },
    { label: 'Regional Presence', id: 'regional' },
    { label: 'Our Collaborations', id: 'collaborations' },
    { label: 'Company Profile 2026', id: 'company-profile' },
  ]

  return (
    <div className="app" ref={appRef}>
      <motion.header
        className="site-header"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.a
          href="#home"
          className="brand-logo"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={(e) => {
            e.preventDefault()
            scrollTo('home')
          }}
        >
          <img
            src="/WhatsApp Image 2026-11-08 at 11.36.08 AM.jpeg"
            alt="NONAMI Logo"
          />
        </motion.a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? 'CLOSE −' : 'MENU +'}
        </button>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault()
                scrollTo(item.id)
              }}
            >
              {item.label}
            </a>
          ))}

          <div className="header-social-links">
            <a href="https://www.instagram.com/thisisnonami/" target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram" className="social-icon-link" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', color: 'inherit', textDecoration: 'none' }}>
              <SocialIcon name="instagram" />
            </a>
            <a href="https://www.facebook.com/share/19mcTUhbzh/" target="_blank" rel="noreferrer" aria-label="Facebook" title="Facebook" className="social-icon-link" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', color: 'inherit', textDecoration: 'none' }}>
              <SocialIcon name="facebook" />
            </a>
            <a href="https://www.linkedin.com/company/thisisnonami/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn" className="social-icon-link">
  <SocialIcon name="linkedin" />
</a>

<a href="https://www.youtube.com/@thisisnonami" target="_blank" rel="noreferrer" aria-label="YouTube" title="YouTube" className="social-icon-link">
  <SocialIcon name="youtube" />
</a>
            
          </div>

          <a
            href="#contact"
            className="nav-contact"
            onClick={(e) => {
              e.preventDefault()
              scrollTo('contact')
            }}
          >
            Contact
          </a>
        </nav>
      </motion.header>

      <main>
        <section className="hero" id="home">
            <div
              className="hero-image"
              style={{
                backgroundImage: `linear-gradient(90deg, rgba(28, 28, 28, 0.88) 0%, rgba(28, 28, 28, 0.48) 55%, rgba(28, 28, 28, 0.18) 100%), url('/WhatsApp Image 2026-11-03 at 1.07.05 PM (2).jpeg')`,
              }}
            />

            <div className="hero-content">
              <p className="hero-kicker">Nurturing places. Connecting People</p>
              <h1>
                Nurturing places.
                <br />
                Connecting <em>People</em>
              </h1>
              <p className="hero-statement">
                We don't just develop places — we create communities around them.
              </p>
              <p className="hero-subtext">
                Sports Management · Development · Hospitality
              </p>

              <div className="hero-actions">
                <button type="button" className="button button-light" onClick={() => setActiveModal('sports')}>
                  <span>▶</span> Watch Sports Film
                </button>
                <button type="button" className="button button-outline-light" onClick={() => setActiveModal('hospitality')}>
                  <span>▶</span> Watch Hospitality Film
                </button>
                <button type="button" className="button button-outline-light" onClick={() => setActiveModal('teaser')}>
                  <span>▶</span> Watch Teaser
                </button>
                <button type="button" className="button button-outline-light" onClick={() => scrollTo('projects')}>
                  Explore Our Communities <span>↓</span>
                </button>
              </div>
            </div>

            <div className="hero-bottom">
              <span>Egypt · Saudi Arabia · UAE · Libya</span>
              <span>Review Edition / 9 November 2026</span>
            </div>
          </section>

          <section className="about-section section-padding" id="about">
            <div className="section-topline">
              <span>01 / WHO WE ARE</span>
              <span>ABOUT NONAMI</span>
            </div>

            <div className="about-container">
              <div className="about-intro">
                <div>
                  <p className="eyebrow">WELCOME TO OUR COMMUNITIES</p>
                  <h2>
                    WELCOME TO
                    <br />
                    <em>OUR COMMUNITIES.</em>
                  </h2>
                </div>
                <p className="about-lead">
                  NONAMI is a multidisciplinary platform bringing together sports management, development, and hospitality across Egypt, Saudi Arabia, the UAE, and Libya.
                  <br />
                  <br />
                  We create and manage destinations where sport, place, experience, and community come together - from early-stage strategy and feasibility to design, development, operations, and long-term value creation.
                  <br />
                  <br />
                  Our approach is rooted in thoughtful planning, strong partnerships, and people-centered experiences, creating places designed to perform, connect, and grow over time.
                </p>
              </div>

              <div className="about-image-wrap">
                <img
                  src="/WhatsApp Image 2026-11-03 at 1.07.05 PM.jpeg"
                  alt="NONAMI community"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Profile Index / Contents Overview */}
            <div className="profile-index-box" style={{ marginTop: '4rem', padding: '2.5rem', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <p className="eyebrow">COMPANY PROFILE 2026 / INDEX</p>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontFamily: 'inherit' }}>IN THIS PROFILE</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                <div onClick={() => scrollTo('about')} style={{ cursor: 'pointer' }}><strong>03</strong> Purpose & values</div>
                <div onClick={() => scrollTo('about')} style={{ cursor: 'pointer' }}><strong>04</strong> Our leadership</div>
                <div onClick={() => scrollTo('expertise')} style={{ cursor: 'pointer' }}><strong>04</strong> Our expertise</div>
                <div onClick={() => scrollTo('projects')} style={{ cursor: 'pointer' }}><strong>04</strong> Our communities</div>
                <div onClick={() => scrollTo('regional')} style={{ cursor: 'pointer' }}><strong>03</strong> Regional work</div>
                <div onClick={() => scrollTo('collaborations')} style={{ cursor: 'pointer' }}><strong>4</strong> Collaborations</div>
              </div>
            </div>

            {/* Our Purpose Section */}
            <div className="purpose-section-block" style={{ marginTop: '5rem' }}>
              <div className="section-topline" style={{ marginBottom: '2rem' }}>
              s  <span>02 / OUR PURPOSE</span>
                <span>DESIGNED TO CONNECT. BUILT FOR LONG-TERM VALUE.</span>
              </div>
              
              <div className="vision-mission-grid">
                <div className="vm-card">
                  <span className="eyebrow">OUR VISION</span>
                  <h3 style={{ margin: '0.8rem 0 1rem 0', fontSize: '1.4rem' }}>
                    To create destinations that connect people, performance, and place.
                  </h3>
                  <p className="vm-highlight" style={{ fontSize: '1rem', opacity: 0.85, fontWeight: 'normal' }}>
                    To become a leading regional platform for sports management, development, and hospitality - creating integrated destinations that bring together community, experience, and long-term value.
                  </p>
                </div>
                <div className="vm-card">
                  <span className="eyebrow">OUR MISSION</span>
                  <h3 style={{ margin: '0.8rem 0 1rem 0', fontSize: '1.4rem' }}>
                    To turn opportunities into places people value.
                  </h3>
                  <p className="vm-highlight" style={{ fontSize: '1rem', opacity: 0.85, fontWeight: 'normal' }}>
                    To nurture places through integrated sports management, development, and distinctive hospitality experiences - creating destinations that connect people, strengthen communities, and generate long-term value.
                  </p>
                </div>
              </div>
            </div>

            <div className="values-heading" style={{ marginTop: '4rem' }}>
              <div>
                <p className="eyebrow">WHAT GUIDES US</p>
                <h2>Core Principles</h2>
              </div>
            </div>

            <div className="values-grid">
              <div className="value-card">
                <span className="value-number">01</span>
                <h3>Community-Centered Development</h3>
                <p>
                  Creating active destinations that encourage participation, connection, wellbeing, and belonging.
                </p>
              </div>
              <div className="value-card">
                <span className="value-number">02</span>
                <h3>Strategic & Sustainable Growth</h3>
                <p>
                  Building long-term value through thoughtful planning, responsible growth, and strong partnerships.
                </p>
              </div>
              <div className="value-card">
                <span className="value-number">03</span>
                <h3>Design with Purpose</h3>
                <p>
                  Connecting vision, design, and operational thinking to create viable, well-planned destinations.
                </p>
              </div>
            </div>

            {/* Our Leadership Section */}
            <div className="founders-heading" style={{ marginTop: '5rem' }}>
              <span className="section-topline" style={{ display: 'block', marginBottom: '0.8rem' }}>
                <span>03 / OUR LEADERSHIP</span>
              </span>
              <p className="eyebrow">SHARED VISION. COMPLEMENTARY EXPERTISE.</p>
              <h2>
                SHARED VISION. COMPLEMENTARY <em>EXPERTISE.</em>
              </h2>
            </div>

            <div className="founders-grid">
              <div className="founder-card">
                <div className="founder-photo">
                  <img
                    src="/WhatsApp Image 2026-11-09 at 11.37.41 AM.jpeg"
                    alt="Gasser Bahgat"
                    loading="lazy"
                  />
                </div>
                <div className="founder-info">
                  <div>
                    <h3>GASSER BAHGAT</h3>
                    <span>Board Member</span>
                  </div>
                </div>
                <p className="founder-bio">
                  Gasser Bahgat's career in real estate development began at Al Ahly Sabbour in 1995. His experience spans residential development, hospitality, leisure, branded residences, and sports, with leadership roles at Orientals for Urban Development, Madaar Development, and Melee.
                  <br /><br />
                  His expertise includes business planning, marketing, sales, and negotiation. He joined the Board of Platinum Club in 2021 and the Board of the Chamber of Real Estate Development in 2022, bringing a broad understanding of real estate and sports destinations to NONAMI.
                </p>
              </div>

              <div className="founder-card">
                <div className="founder-photo">
                  <img
                    src="/WhatsApp Image 2026-11-02 at 2.34.51 PM.jpeg"
                    alt="Hala Gomaa"
                    loading="lazy"
                  />
                </div>
                <div className="founder-info">
                  <div>
                    <h3>HALA GOMAA</h3>
                    <span>Chief Development Officer</span>
                  </div>
                </div>
                <p className="founder-bio">
                  Hala Gomaa began her career as an architect in 2004, building multidisciplinary experience in architecture, project management, and real estate development. Her professional background includes Al Ahly Sabbour and development leadership at Melee, spanning residential, commercial, and other non-residential projects across Egypt's urban and coastal markets.
                  <br /><br />
                  Her work also covers feasibility studies, development consultancy, and strategic project advisory in Egypt and Saudi Arabia. An MBA complements her architectural background, connecting technical expertise with business planning and strategic decision-making across the development lifecycle.
                </p>
              </div>
            </div>
          </section>

          <section className="expertise-section section-padding" id="expertise">
            <div className="section-topline">
              <span>04 / OUR EXPERTISE</span>
              <span>FROM VISION TO OPERATION</span>
            </div>

            <div className="expertise-intro-heading">
              <h2>
                FROM VISION TO OPERATION. <em>FROM PLACE TO COMMUNITY.</em>
              </h2>
            </div>

            {/* Detailed Sports Management & Development Focus Block */}
            <div className="sports-focus-block" style={{ marginBottom: '4rem', padding: '2.5rem', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
              <span className="eyebrow">04 / OUR EXPERTISE / SPORTS MANAGEMENT & DEVELOPMENT</span>
              <h3 style={{ fontSize: '1.8rem', margin: '0.8rem 0 1.2rem 0' }}>
                CONNECTING PEOPLE <em>THROUGH SPORT.</em>
              </h3>
              <p className="about-lead" style={{ fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '2rem' }}>
                At NONAMI, sport is a catalyst for community, wellbeing, experience, and long-term value.<br /><br />
                We develop and manage integrated sports destinations that connect strategy, planning, design, development, and operations with the way people live, move, meet, and belong.<br /><br />
                From everyday participation to specialised sports environments, our approach creates destinations that are active, inclusive, sustainable, and built around people.
              </p>
              <div style={{ marginTop: '1.5rem' }}>
                <p className="eyebrow" style={{ marginBottom: '1rem' }}>OUR FOCUS</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                  <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderLeft: '2px solid rgba(255,255,255,0.2)' }}>Social Sports Clubs</div>
                  <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderLeft: '2px solid rgba(255,255,255,0.2)' }}>Equestrian Communities</div>
                  <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderLeft: '2px solid rgba(255,255,255,0.2)' }}>Fitness & Wellness</div>
                  <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderLeft: '2px solid rgba(255,255,255,0.2)' }}>Sports Investment & Partnerships</div>
                </div>
              </div>
            </div>

            {/* From Strategy to Operation Block */}
            <div className="strategy-to-operation-block" style={{ marginBottom: '4rem', padding: '2.5rem', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <span className="eyebrow">05 / FROM STRATEGY TO OPERATION</span>
              <h3 style={{ fontSize: '1.8rem', margin: '0.8rem 0 1.2rem 0' }}>
                ONE CONNECTED <em>APPROACH.</em>
              </h3>
              <p className="about-lead" style={{ fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '2rem' }}>
                We develop integrated sports and social destinations through a complete process that connects feasibility, market insight, planning, design, development, and operations.
              </p>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
                <div>
                  <p className="eyebrow" style={{ marginBottom: '1rem' }}>OUR SCOPE</p>
                  <ul className="expertise-col-list" style={{ listStyle: 'none', padding: 0 }}>
                    <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Feasibility & Market Studies</li>
                    <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Sports Planning & Programming</li>
                    <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Concept & Facility Design</li>
                    <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Development Management</li>
                    <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Operational Planning</li>
                    <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Club & Venue Operations</li>
                    <li style={{ padding: '0.5rem 0' }}>Sports Project Management</li>
                  </ul>
                </div>

                <div>
                  <p className="eyebrow" style={{ marginBottom: '1rem' }}>WHAT GUIDES US</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <strong style={{ display: 'block', marginBottom: '0.2rem' }}>Community-Centered Development</strong>
                      <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>Creating active destinations that encourage participation, connection, wellbeing, and belonging.</span>
                    </div>
                    <div>
                      <strong style={{ display: 'block', marginBottom: '0.2rem' }}>Strategic & Sustainable Growth</strong>
                      <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>Building long-term value through thoughtful planning, responsible growth, and strong partnerships.</span>
                    </div>
                    <div>
                      <strong style={{ display: 'block', marginBottom: '0.2rem' }}>Design with Purpose</strong>
                      <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>Connecting vision, design, and operational thinking to create viable, well-planned destinations.</span>
                    </div>
                    <div>
                      <strong style={{ display: 'block', marginBottom: '0.2rem' }}>Experience-Led Placemaking</strong>
                      <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>Bringing hospitality, lifestyle, and human connection into places people want to return to.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Hospitality Focus Block */}
            <div className="hospitality-focus-block" style={{ marginBottom: '4rem', padding: '2.5rem', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
              <span className="eyebrow">06 / OUR EXPERTISE / HOSPITALITY</span>
              <h3 style={{ fontSize: '1.8rem', margin: '0.8rem 0 1.2rem 0' }}>
                EXPERIENCES SHAPED <em>AROUND PEOPLE.</em>
              </h3>
              <p className="about-lead" style={{ fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '2rem' }}>
                We create distinctive hospitality concepts where design, service, lifestyle, and sense of place come together to shape memorable experiences.<br /><br />
                Every hospitality concept begins with a clear understanding of who it serves, how people live, and how the place should feel.<br /><br />
                NONAMI develops hospitality experiences that connect thoughtful design with comfort, service, and a distinctive identity.
              </p>
              <div style={{ marginTop: '1.5rem' }}>
                <p className="eyebrow" style={{ marginBottom: '1rem' }}>OUR FOCUS</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                  <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderLeft: '2px solid rgba(255,255,255,0.2)' }}>Boutique Hotels</div>
                  <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderLeft: '2px solid rgba(255,255,255,0.2)' }}>Branded Residences</div>
                  <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderLeft: '2px solid rgba(255,255,255,0.2)' }}>Serviced Living</div>
                  <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderLeft: '2px solid rgba(255,255,255,0.2)' }}>Lifestyle Experiences</div>
                </div>
              </div>
            </div>

            {/* Detailed Development Management Focus Block */}
            <div className="dev-management-focus-block" style={{ marginBottom: '5rem', padding: '2.5rem', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <span className="eyebrow">07 / OUR EXPERTISE / DEVELOPMENT MANAGEMENT</span>
              <h3 style={{ fontSize: '1.8rem', margin: '0.8rem 0 1.2rem 0' }}>
                DEVELOP WITH <em>PURPOSE.</em>
              </h3>
              <p className="about-lead" style={{ fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '2rem' }}>
                We manage the full development journey from vision and feasibility through design coordination, approvals, development, and delivery.<br /><br />
                Our approach connects strategic planning, design management, and project coordination to transform opportunities into viable, well-planned destinations.
              </p>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
                <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <strong style={{ display: 'block', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Strategic Planning & Visioning</strong>
                  <span style={{ fontSize: '0.9rem', opacity: 0.8, lineHeight: '1.5' }}>Feasibility Analysis · Business Planning · Innovation & Visioning · Project Brief</span>
                </div>
                <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <strong style={{ display: 'block', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Team & Design Coordination</strong>
                  <span style={{ fontSize: '0.9rem', opacity: 0.8, lineHeight: '1.5' }}>Concept Design Management · Design Development Oversight · Landscape, MEP & Specialist Consultant Coordination</span>
                </div>
                <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <strong style={{ display: 'block', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Regulatory & Pre-Construction</strong>
                  <span style={{ fontSize: '0.9rem', opacity: 0.8, lineHeight: '1.5' }}>Planning & Regulatory Strategy · Permits & Approvals · Pre-Construction Readiness</span>
                </div>
                <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <strong style={{ display: 'block', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Sales & Marketing</strong>
                  <span style={{ fontSize: '0.9rem', opacity: 0.8, lineHeight: '1.5' }}>Pricing & Positioning · Branding & Brochures · Launch Events · Client Engagement</span>
                </div>
              </div>
            </div>

            <div className="expertise-three-columns">

  {/* 01 - SPORTS */}
  <div className="expertise-col">
    <span className="eyebrow">01 / SPORTS</span>

    <h3 className="expertise-col-title">
      Sports Management & Development
    </h3>

    <div className="expertise-col-image">
      <img
        src="/WhatsApp Image 2026-11-03 at 1.07.06 PM.jpeg"
        alt="Sports"
        loading="lazy"
      />
    </div>

    <p className="expertise-col-desc">
      Sport is a catalyst for community, wellbeing, experience, and long-term value.
    </p>

    <ul className="expertise-col-list">
      <li>Social Sports Clubs</li>
      <li>Equestrian Communities</li>
      <li>Fitness & Wellness</li>
      <li>Sports Investment & Partnerships</li>
    </ul>
  </div>


  {/* 02 - DEVELOPMENT */}
  <div className="expertise-col">
    <span className="eyebrow">02 / DEVELOPMENT</span>

    <h3 className="expertise-col-title">
      Development
    </h3>

    <div className="expertise-col-image">
      <img
        src="/WhatsApp Image 2026-11-03 at 1.27.11 PM.jpeg"
        alt="Development"
        loading="lazy"
      />
    </div>

    <p className="expertise-col-desc">
      We manage the full development journey from vision and feasibility through design coordination and delivery.
    </p>

    <ul className="expertise-col-list">
      <li>Strategic Planning & Visioning</li>
      <li>Team & Design Coordination</li>
      <li>Regulatory Preparation</li>
      <li>Sales & Marketing</li>
    </ul>
  </div>


  {/* 03 - HOSPITALITY */}
  <div className="expertise-col">
    <span className="eyebrow">03 / HOSPITALITY</span>

    <h3 className="expertise-col-title">
      Hospitality Concepts
    </h3>

    <div className="expertise-col-image">
      <img
        src="/WhatsApp Image 2026-11-03 at 1.07.05 PM (3).jpeg"
        alt="Hospitality"
        loading="lazy"
      />
    </div>

    <p className="expertise-col-desc">
      We create distinctive hospitality concepts where design, service, lifestyle, and sense of place come together.
    </p>

    <ul className="expertise-col-list">
      <li>Boutique Hotels</li>
      <li>Branded Residences</li>
      <li>Serviced Living</li>
      <li>Lifestyle Experiences</li>
    </ul>
  </div>

</div>
          </section>

          {/* Detailed Equine Community Focus Block */}
          <section className="equine-community-section section-padding" style={{ padding: '4rem 2rem', background: 'rgba(255, 255, 255, 0.02)', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <div className="section-topline">
              <span>08 / OUR COMMUNITIES</span>
              <span>EQUINE DESTINATION</span>
            </div>
            <div style={{ maxWidth: '800px', marginTop: '1.5rem' }}>
              <p className="eyebrow">NEW CAIRO & AMWAJ, NORTH COAST, EGYPT · EQUESTRIAN SPORTS & CLUB MANAGEMENT</p>
              <h2 style={{ fontSize: '2.2rem', margin: '1rem 0 1.5rem 0' }}>
                WHERE HORSEMANSHIP <br /><em>BECOMES A WAY OF LIFE.</em>
              </h2>
              <p className="about-lead" style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>
                Equine is an equestrian destination connecting horses, riders, and a community united by a shared passion.<br /><br />
                Through professional training, responsible horse care, and thoughtfully curated riding experiences, Equine creates an environment where horsemanship becomes part of everyday life.
              </p>
              <button
                type="button"
                className="button button-light"
                onClick={() => setActiveModal('equine')}
              >
                <span>▶</span> Watch Equine Film
              </button>
            </div>
          </section>

          {/* Equine Riding, Care & Community Block */}
          <section className="equine-details-section section-padding" style={{ padding: '4rem 2rem', background: 'rgba(255, 255, 255, 0.03)', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div className="section-topline">
              <span>09 / EQUINE / RIDING, CARE & COMMUNITY</span>
              <span>A PLACE TO RIDE, CONNECT, AND BELONG.</span>
            </div>
            
            <h2 style={{ fontSize: '2rem', margin: '1rem 0 2rem 0' }}>
              A PLACE TO RIDE, <em>CONNECT, AND BELONG.</em>
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
              <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <strong style={{ display: 'block', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Riding & Training</strong>
                <span style={{ fontSize: '0.9rem', opacity: 0.8, lineHeight: '1.5' }}>Programmes supporting beginners, juniors, and experienced riders, with personalised coaching and progressive development.</span>
              </div>
              <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <strong style={{ display: 'block', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Horse Care</strong>
                <span style={{ fontSize: '0.9rem', opacity: 0.8, lineHeight: '1.5' }}>Boarding, grooming, veterinary, and farrier services, supported by daily welfare standards.</span>
              </div>
              <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <strong style={{ display: 'block', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Sport & Performance</strong>
                <span style={{ fontSize: '0.9rem', opacity: 0.8, lineHeight: '1.5' }}>Preparation for show jumping, dressage, and endurance, developing the partnership between horse and rider.</span>
              </div>
              <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <strong style={{ display: 'block', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Events & Experiences</strong>
                <span style={{ fontSize: '0.9rem', opacity: 0.8, lineHeight: '1.5' }}>Equestrian competitions, private gatherings, and community experiences.</span>
              </div>
            </div>

            <div style={{ marginTop: '3rem' }}>
              <p className="eyebrow" style={{ marginBottom: '1.5rem' }}>EQUINE DESTINATIONS</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <div style={{ padding: '2rem', background: 'rgba(255,255,255,0.02)', borderLeft: '3px solid rgba(255,255,255,0.3)' }}>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '0.8rem' }}>New Cairo · Platinum Club</h3>
                  <p style={{ opacity: 0.85, fontSize: '0.95rem', lineHeight: '1.6' }}>Everyday riding, professional training, and competitions, with facilities for riders at different levels.</p>
                </div>
                <div style={{ padding: '2rem', background: 'rgba(255,255,255,0.02)', borderLeft: '3px solid rgba(255,255,255,0.3)' }}>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '0.8rem' }}>Amwaj · North Coast</h3>
                  <p style={{ opacity: 0.85, fontSize: '0.95rem', lineHeight: '1.6' }}>Beach riding, beachside competitions, and a relaxed coastal setting for riders and guests.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Our Projects & Communities Overview Block */}
          <section className="projects-overview-section section-padding" style={{ padding: '4rem 2rem', background: 'rgba(255, 255, 255, 0.02)', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <div className="section-topline">
              <span>10 / OUR PROJECTS & COMMUNITIES</span>
              <span>PLACES TO PARTICIPATE. CONNECT. BELONG.</span>
            </div>
            
            <h2 style={{ fontSize: '2rem', margin: '1rem 0 1.5rem 0' }}>
              PLACES TO PARTICIPATE. <br /><em>CONNECT. BELONG.</em>
            </h2>
            <p className="about-lead" style={{ fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '3rem', maxWidth: '800px' }}>
              Through thoughtfully planned social sports clubs, equestrian spaces, and wellness facilities, we bring together movement, hospitality, and meaningful connections.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
              <div style={{ padding: '2rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <span className="eyebrow" style={{ marginBottom: '0.5rem', display: 'block' }}>01</span>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>MIDAN CLUB</h3>
                <span style={{ fontSize: '0.9rem', opacity: 0.7, display: 'block', marginBottom: '1rem' }}>Saudi Arabia</span>
                <p style={{ fontSize: '0.95rem', opacity: 0.85 }}>Social Sports & Multi-Sport Community</p>
              </div>

              <div style={{ padding: '2rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <span className="eyebrow" style={{ marginBottom: '0.5rem', display: 'block' }}>02</span>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>PLATINUM CLUB</h3>
                <span style={{ fontSize: '0.9rem', opacity: 0.7, display: 'block', marginBottom: '1rem' }}>New Cairo, Egypt</span>
                <p style={{ fontSize: '0.95rem', opacity: 0.85 }}>Sports, Wellness & Social Club</p>
              </div>
            </div>
          </section>

          {/* Selected Regional Sports & Club Projects Block */}
          <section className="regional-projects-section section-padding" style={{ padding: '4rem 2rem', background: 'rgba(255, 255, 255, 0.03)', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div className="section-topline">
              <span>11 / SELECTED REGIONAL SPORTS & CLUB PROJECTS</span>
              <span>REGIONAL INSIGHT. LOCAL PURPOSE.</span>
            </div>

            <h2 style={{ fontSize: '2rem', margin: '1rem 0 1.5rem 0' }}>
              REGIONAL INSIGHT. <br /><em>LOCAL PURPOSE.</em>
            </h2>
            <p className="about-lead" style={{ fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '3rem', maxWidth: '800px' }}>
              Across the region, NONAMI contributes to sports and social destinations through consultancy, planning, design, development, and operational mandates.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
              <div style={{ padding: '2rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>KAFD CLUB</h3>
                <span style={{ fontSize: '0.9rem', opacity: 0.7, display: 'block', marginBottom: '1rem' }}>Jeddah, Saudi Arabia</span>
                <p style={{ fontSize: '0.95rem', opacity: 0.85 }}>Club Operations & Management</p>
              </div>

              <div style={{ padding: '2rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>AL AHLY BENGHAZI</h3>
                <span style={{ fontSize: '0.9rem', opacity: 0.7, display: 'block', marginBottom: '1rem' }}>Benghazi, Libya</span>
                <p style={{ fontSize: '0.95rem', opacity: 0.85 }}>Sports Consultancy · Full Sports Study & Design</p>
              </div>

              <div style={{ padding: '2rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>AL KHOBAR</h3>
                <span style={{ fontSize: '0.9rem', opacity: 0.7, display: 'block', marginBottom: '1rem' }}>Al Khobar, Saudi Arabia</span>
                <p style={{ fontSize: '0.95rem', opacity: 0.85, marginBottom: '0.5rem' }}>Full Sports Study & Design</p>
                <span style={{ fontSize: '0.85rem', opacity: 0.6, fontStyle: 'italic' }}>In collaboration with Sumou Holding.</span>
              </div>

              <div style={{ padding: '2rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>UHC / UNDER STUDY</h3>
                <span style={{ fontSize: '0.9rem', opacity: 0.7, display: 'block', marginBottom: '1rem' }}>Saudi Arabia</span>
                <p style={{ fontSize: '0.95rem', opacity: 0.85 }}>Social, Cultural & Sports Club <br />Design · Development · Operations</p>
              </div>
            </div>
          </section>

          {/* Regional Presence Block */}
          <section className="regional-presence-section section-padding" style={{ padding: '4rem 2rem', background: 'rgba(255, 255, 255, 0.02)', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }} id="regional">
            <div className="section-topline">
              <span>12 / REGIONAL PRESENCE</span>
              <span>CONNECTING PEOPLE. ACROSS THE REGION.</span>
            </div>

            <h2 style={{ fontSize: '2rem', margin: '1rem 0 1.5rem 0' }}>
              CONNECTING PEOPLE. <br /><em>ACROSS THE REGION.</em>
            </h2>
            <p className="about-lead" style={{ fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '3rem', maxWidth: '800px' }}>
              NONAMI brings together sports management, development, and hospitality expertise across Egypt, Saudi Arabia, the UAE, and Libya.<br /><br />
              Our regional work connects thoughtful planning, strong partnerships, and people-centered experiences with the ambitions of each destination.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
              <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderLeft: '2px solid rgba(255,255,255,0.3)' }}>
                <h3 style={{ fontSize: '1.2rem', margin: 0 }}>EGYPT</h3>
              </div>
              <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderLeft: '2px solid rgba(255,255,255,0.3)' }}>
                <h3 style={{ fontSize: '1.2rem', margin: 0 }}>SAUDI ARABIA</h3>
              </div>
              <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderLeft: '2px solid rgba(255,255,255,0.3)' }}>
                <h3 style={{ fontSize: '1.2rem', margin: 0 }}>UNITED ARAB EMIRATES</h3>
              </div>
              <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderLeft: '2px solid rgba(255,255,255,0.3)' }}>
                <h3 style={{ fontSize: '1.2rem', margin: 0 }}>LIBYA</h3>
              </div>
            </div>

            <div className="regional-map-graphic" style={{ marginTop: '2rem' }}>
              <img
                src="/WhatsApp Image 2026-11-08 at 11.13.52 AM.jpeg"
                alt="NONAMI Regional Presence Map"
                loading="lazy"
                style={{ width: '100%', maxHeight: '450px', objectFit: 'cover', borderRadius: '4px' }}
              />
            </div>
          </section>

          <section className="projects-section section-padding" id="projects">
            <div className="section-topline">
              <span>13 / OUR PROJECTS & COMMUNITIES</span>
              <span>PORTFOLIO</span>
            </div>

            <div className="projects-heading">
              <h2>
                PLACES TO PARTICIPATE. CONNECT. <em>BELONG.</em>
              </h2>
            </div>

            <div className="projects-accordion-list">
              {projects.map((project) => (
                <div className="project-item" key={project.id}>
                  <button
                    type="button"
                    className="project-trigger"
                    aria-expanded={activeProject === project.id}
                    onClick={() => toggleProject(project.id)}
                  >
                    <span className="project-name-wrap">
                      <span className="project-category-tag">{project.category}</span>
                      <span className="project-title">{project.name}</span>
                      <span className="project-loc">{project.location}</span>
                    </span>
                    <span className="project-action-symbol">
                      {activeProject === project.id ? '−' : '+'}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {activeProject === project.id && (
                      <motion.div
                        className="project-expanded-body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35 }}
                      >
                        {project.status && (
                          <span className="project-status">{project.status}</span>
                        )}
                        {project.headline && <h3>{project.headline}</h3>}
                        {project.description && (
                          <p className="proj-desc">{project.description}</p>
                        )}
                        {project.video && (
                          <button
                            type="button"
                            className="button button-light"
                            onClick={() => setActiveModal('equine')}
                          >
                            <span>▶</span> Watch Video
                          </button>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>

          {/* Partners & Collaborations Block */}
          <section className="collaborations-main-section section-padding" style={{ padding: '4rem 2rem', background: 'rgba(255, 255, 255, 0.03)', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }} id="collaborations">
            <div className="section-topline">
              <span>14 / PARTNERS & COLLABORATIONS</span>
              <span>FROM PARTNERSHIP TO ACTION.</span>
            </div>

            <h2 style={{ fontSize: '2rem', margin: '1rem 0 1.5rem 0' }}>
              FROM PARTNERSHIP <br /><em>TO ACTION.</em>
            </h2>
            <p className="about-lead" style={{ fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '3rem', maxWidth: '800px' }}>
              NONAMI's strategic partnership with the Sports Investment Forum supports new sports-investment opportunities, beginning with equestrian schools and academies in Saudi Arabia.<br /><br />
              It connects investment assessment, planning, design, delivery and operational expertise to help owners of stables and equestrian facilities make better use of their assets and develop viable training businesses.
            </p>

            <div className="collaborations-list" style={{ marginTop: '2rem' }}>
              {collaborations.map((item, index) => (
                <motion.div
                  className="collaboration-item"
                  key={item.name}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  <span className="collaboration-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  {item.logo && (
                    <div className="collaboration-logo">
                      <img src={item.logo} alt={`${item.name} logo`} loading="lazy" />
                    </div>
                  )}

                  <div className="collaboration-info">
                    <h3>{item.name}</h3>
                    <span className="collab-tag">{item.tag}</span>
                    <p className="collab-desc">{item.partnership}</p>
                  </div>

                  <span className="collaboration-arrow">↗</span>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Let's Connect Block Added (15 / LET'S CONNECT) */}
          <section className="lets-connect-section section-padding" style={{ padding: '4rem 2rem', background: 'rgba(255, 255, 255, 0.02)', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <div className="section-topline">
              <span>15 / LET'S CONNECT</span>
              <span>LET'S CREATE PLACES PEOPLE VALUE.</span>
            </div>

            <h2 style={{ fontSize: '2.2rem', margin: '1rem 0 1.5rem 0' }}>
              LET'S CREATE PLACES <br /><em>PEOPLE VALUE.</em>
            </h2>
            <p className="about-lead" style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2.5rem', maxWidth: '800px' }}>
              Planning a sports community, developing a hospitality concept, or looking for development management expertise?<br /><br />
              Connect with NONAMI to discuss your vision.
            </p>

            <div style={{ marginBottom: '3rem' }}>
              <a href="mailto:info@thisisnonami.com" className="contact-email" style={{ fontSize: '1.5rem', fontWeight: 'bold', textDecoration: 'underline' }}>
                info@thisisnonami.com
              </a>
            </div>

            <div className="company-profile-content" style={{ marginTop: '2rem', padding: '2rem 0', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <p className="footer-tagline" style={{ fontSize: '1.2rem', fontStyle: 'italic', marginBottom: '1.5rem' }}>Nurturing places. Connecting People</p>
              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                <a href="https://www.instagram.com/thisisnonami/" target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram" className="social-icon-link" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '34px', height: '34px', color: 'inherit', textDecoration: 'none' }}>
                  <SocialIcon name="instagram" />
                </a>
                <a href="https://www.facebook.com/share/19mcTUhbzh/" target="_blank" rel="noreferrer" aria-label="Facebook" title="Facebook" className="social-icon-link" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '34px', height: '34px', color: 'inherit', textDecoration: 'none' }}>
                  <SocialIcon name="facebook" />
                </a>
                <a href="https://www.linkedin.com/company/thisisnonami/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn" className="social-icon-link">
  <SocialIcon name="linkedin" />
</a>

<a href="https://www.youtube.com/@thisisnonami" target="_blank" rel="noreferrer" aria-label="YouTube" title="YouTube" className="social-icon-link">
  <SocialIcon name="youtube" />
</a>
                
              </div>
            </div>
          </section>

          <section
            className="company-profile-section section-padding"
            id="company-profile"
          >
            <div className="section-topline">
              <span>OFFICIAL DOCUMENT</span>
              <span>COMPANY PROFILE 2026</span>
            </div>
            <div className="company-profile-content" style={{ marginBottom: '2rem' }}>
              <p className="eyebrow">NONAMI / SPORTS MANAGEMENT · DEVELOPMENT · HOSPITALITY</p>
              <h2>
                Nurturing places.
                <br />
                Connecting <em>People</em>
              </h2>
              <p className="about-lead" style={{ maxWidth: '700px', marginTop: '1rem' }}>
                We don't just develop places — we create communities around them. Explore our integrated vision across Sports Management, Development, and Hospitality supported by conceptual brand imagery.
              </p>
            </div>
            <a
              href="/Downloads/NONAMI-Company-Profile.pdf"
              download
              className="button button-light"
            >
              Download Company Profile 2026 <span>↓</span>
            </a>
          </section>

          <section className="contact-section section-padding" id="contact">
            <div className="section-topline">
              <span>CONTACT</span>
              <span>GET IN TOUCH</span>
            </div>

            <div className="contact-layout">
              <div className="contact-heading">
                <p className="eyebrow">START A CONVERSATION</p>
                <h2>
                  LET’S CREATE PLACES <em>PEOPLE VALUE.</em>
                </h2>
                <p>
                  Planning a sports community, developing a hospitality concept, or looking for development management expertise?
                  <br />
                  <br />
                  <a href="mailto:info@thisisnonami.com" className="contact-email">
                    info@thisisnonami.com
                  </a>
                </p>
              </div>

              <form className="contact-form" onSubmit={handleContactSubmit}>
                <div className="form-row">
                  <label>
                    <span>FULL NAME *</span>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      autoComplete="name"
                      required
                    />
                  </label>
                  <label>
                    <span>COMPANY</span>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Company name"
                      autoComplete="organization"
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label>
                    <span>EMAIL ADDRESS *</span>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your email"
                      autoComplete="email"
                      required
                    />
                  </label>
                  <label>
                    <span>PHONE NUMBER</span>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Your phone number"
                      autoComplete="tel"
                    />
                  </label>
                </div>

                <label>
                  <span>AREA OF INTEREST *</span>
                  <select
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>Select an area</option>
                    <option value="Sports Management & Development">Sports Management & Development</option>
                    <option value="Hospitality">Hospitality</option>
                    <option value="Development Management">Development Management</option>
                    <option value="Partnerships & Collaborations">Partnerships & Collaborations</option>
                    <option value="General Enquiry">General Enquiry</option>
                  </select>
                </label>

                <label>
                  <span>TELL US ABOUT YOUR PROJECT *</span>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    rows={5}
                    required
                  />
                </label>

                <button type="submit" className="button button-light">
                  Send Enquiry <span>↗</span>
                </button>

                {formNotice && (
                  <p className="form-notice" role="status">
                    {formNotice}
                  </p>
                )}
              </form>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="footer-main">
            <div className="footer-brand">
              <img
                src="/WhatsApp Image 2026-11-08 at 11.36.08 AM.jpeg"
                alt="NONAMI Logo"
              />
              <p className="footer-tagline">Nurturing places. Connecting People</p>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© NONAMI. All rights reserved.</span>
            <button type="button" onClick={() => scrollTo('home')}>
              BACK TO TOP ↑
            </button>
          </div>
        </footer>

        <AnimatePresence>
          {activeModal && (
            <motion.div
              className="film-modal"
              role="dialog"
              aria-modal="true"
              aria-label={`NONAMI ${activeModal} presentation`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
            >
              <motion.div
                className="film-modal-content"
                initial={{ scale: 0.94, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.96, y: 10 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="film-close"
                  aria-label="Close video"
                  onClick={() => setActiveModal(null)}
                >
                  ×
                </button>

                <video
                  key={activeModal}
                  className="film-video"
                  controls
                  autoPlay
                  playsInline
                  src={getVideoSource(activeModal)}
                >
                  Your browser does not support the video element.
                </video>

                <p className="film-caption">
                  NONAMI {activeModal} Presentation
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
}

export default App