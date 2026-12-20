import { useState, useEffect, useRef } from 'react'
import type { FormEvent, ChangeEvent } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  Hotel,
  Building2,
  House,
  Coffee,
  Compass,
  DraftingCompass,
  FileCheck,
  TrendingUp,
  GraduationCap,
  HeartPulse,
  Trophy,
  CalendarDays,
  MapPin,
  Play,
  Pause,
  Users,
  Dumbbell,
  Handshake
} from 'lucide-react'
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
    id: 'platinum',
    name: 'Platinum Club',
    category: 'Sports, Wellness & Social Club',
    location: 'New Cairo, Egypt',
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
    id: 'uhc',
    name: 'UHC',
    category: 'Social, Cultural & Sports Club',
    location: 'Saudi Arabia',
    status: 'Under Study',
    headline: 'UNDER STUDY',
    description: 'A social, cultural, and sports club concept currently under study, covering design, development, and operations.',
  },
]
const collaborations = [
  {
    name: 'TSC (The Sports Consultancy) x NONAMI',
    tag: 'AL KHOBAR COLLABORATION',
    logo: '/WhatsApp Image 2026-11-25 at 1.05.16 PM.jpeg',
    partnership: 'Full Sports Study & Design in Al Khobar, Saudi Arabia.',
  },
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
    name: 'KYND HOSPITALITY PARTNERSHIP',
    tag: 'HOSPITALITY CONCEPT',
    logo: '/WhatsApp Image 2026-11-25 at 1.08.19 PM (1).jpeg',
    partnership: 'Creating distinctive boutique hospitality and serviced living experiences.',
  },
]
function App() {
  const appRef = useRef<HTMLDivElement | null>(null)
  const shouldReduceMotion = useReducedMotion()
  const equineVideoRef = useRef<HTMLVideoElement | null>(null)
const [equineVideoPlaying, setEquineVideoPlaying] = useState(false)

const toggleEquineVideo = () => {
  const video = equineVideoRef.current

  if (!video) return

  if (video.paused) {
    video.play().catch(() => {
      setEquineVideoPlaying(false)
    })
  } else {
    video.pause()
  }
}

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
  const [aboutMenuOpen, setAboutMenuOpen] = useState(false)
  const [activeModal, setActiveModal] = useState<ModalVideoType>(null)
  const [activeProject, setActiveProject] = useState<string | null>('platinum')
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
  { label: 'Expertise', id: 'expertise' },
  { label: 'Portfolio', id: 'projects' },
  { label: 'Global Reach', id: 'regional' },
  { label: 'Partnerships', id: 'collaborations' },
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
            src="/NONAMI_logo_white_HD_4800x1600.png"
            alt="NONAMI Logo"
          />
        </motion.a>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => {
            setMenuOpen((prev) => !prev)
            setAboutMenuOpen(false)
          }}
        >
          <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
          <span className="menu-toggle-icon">
            {menuOpen ? '✕' : '☰'}
          </span>
        </button>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`}>

  <div className={`nav-dropdown ${aboutMenuOpen ? 'is-open' : ''}`}>
  <button
    type="button"
    className="nav-about-trigger"
    aria-expanded={aboutMenuOpen}
    onClick={() => setAboutMenuOpen((prev) => !prev)}
  >
    <span>ABOUT NONAMI</span>
    <span className="dropdown-caret">⌄</span>
  </button>

  <div className="dropdown-panel">
    <a href="#about" onClick={(e) => {
      e.preventDefault()
      scrollTo('about')
      setAboutMenuOpen(false)
      setMenuOpen(false)
    }}>
      About NONAMI
    </a>

    <a href="#purpose" onClick={(e) => {
      e.preventDefault()
      scrollTo('purpose')
      setAboutMenuOpen(false)
      setMenuOpen(false)
    }}>
      Vision, Mission & Core Values
    </a>

    <a href="#people-behind-success" onClick={(e) => {
      e.preventDefault()
      scrollTo('people-behind-success')
      setAboutMenuOpen(false)
      setMenuOpen(false)
    }}>
      People Behind Success
    </a>

    <a href="#company-profile" onClick={(e) => {
      e.preventDefault()
      scrollTo('company-profile')
      setAboutMenuOpen(false)
      setMenuOpen(false)
    }}>
      Company Profile 2026
    </a>
  </div>
</div>
 {navItems.map((item) => (
  <a
    key={item.id}
    href={`#${item.id}`}
    className="nav-text-link"
    onClick={(e) => {
      e.preventDefault()
      scrollTo(item.id)
      setAboutMenuOpen(false)
      setMenuOpen(false)
    }}
  >
    <span className="nav-label">{item.label}</span>
  </a>
))}
  <div className="header-social-links">
    <a href="https://www.instagram.com/thisisnonami/" target="_blank" rel="noreferrer" aria-label="Instagram" className="social-icon-link">
      <SocialIcon name="instagram" />
    </a>
    <a href="https://www.facebook.com/share/19mcTUhbzh/" target="_blank" rel="noreferrer" aria-label="Facebook" className="social-icon-link">
      <SocialIcon name="facebook" />
    </a>
    <a href="https://www.linkedin.com/company/thisisnonami/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-icon-link">
      <SocialIcon name="linkedin" />
    </a>
    <a href="https://www.youtube.com/@thisisnonami" target="_blank" rel="noreferrer" aria-label="YouTube" className="social-icon-link">
      <SocialIcon name="youtube" />
    </a>
  </div>

  <a
    href="#contact"
    className="nav-contact"
    onClick={(e) => {
      e.preventDefault()
      scrollTo('contact')
      setAboutMenuOpen(false)
      setMenuOpen(false)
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
 <h1 className="hero-title-refined">
  <span>NURTURING PLACES.</span>
  <span>CONNECTING</span>
  <span className="hero-accent">PEOPLE</span>
</h1>

  <p className="hero-statement">
    We don't just develop places — we create communities around them.
  </p>

  <p className="hero-subtext">
  01 SPORTS MANAGEMENT · 02 HOSPITALITY · 03 REAL ESTATE DEVELOPMENT
</p>

  <div className="hero-actions">
    <button
      type="button"
      className="button button-outline-light"
      onClick={() => scrollTo('projects')}
    >
      EXPLORE OUR COMMUNITIES <span>↓</span>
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
    <p className="eyebrow">ABOUT NONAMI</p>
    <h2>
      WELCOME TO
      <br />
      <em>OUR COMMUNITIES.</em>
    </h2>
  </div>

  <p className="about-lead">
    NONAMI brings together Sports Management, Hospitality and Real Estate Development to create places people value.

    <br />
    <br />

    From initial strategy and feasibility through design, development and operations, we connect specialist expertise with the way people live, move and belong.

    <br />
    <br />

    Our work combines thoughtful planning, strong partnerships and a focus on lasting community value. Across Egypt and the MENA region.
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
            
            {/* Our Purpose Section */}
           <div
  className="purpose-section-block"
  id="purpose"
  style={{ marginTop: '5rem' }}
>
              <div className="section-topline" style={{ marginBottom: '2rem' }}>
                <span>02 / OUR PURPOSE</span>
                <span>DESIGNED TO CONNECT. BUILT FOR LONG-TERM VALUE.</span>
              </div>
              
              <div className="vision-mission-grid">
                <div className="vm-card">
                  <span className="eyebrow">OUR VISION</span>
                  <h3 style={{ margin: '0.8rem 0 1rem 0', fontSize: '1.4rem' }}>
                    To create destinations that connect people, performance, and place.
                  </h3>
                  <p className="vm-highlight" style={{ fontSize: '1rem', opacity: 0.85, fontWeight: 'normal' }}>
To nurture places through integrated Sports Management,
distinctive Hospitality experiences, and Real Estate Development —
creating destinations that connect people, strengthen communities,
and generate long-term value.                  </p>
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
    <h2>Our Pillars of Success</h2>
  </div>
</div>

<div className="values-grid">

  {/* 01 - COMMUNITY */}
  <div className="value-card">
    <svg
      className="value-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>

    <h3>Community-Centered Development</h3>
    <p>
      Creating active destinations that encourage participation,
      connection, wellbeing, and belonging.
    </p>
  </div>

  {/* 02 - GROWTH */}
  <div className="value-card">
    <svg
      className="value-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M3 17l6-6 4 4 8-9" />
      <path d="M15 6h6v6" />
    </svg>

    <h3>Strategic & Sustainable Growth</h3>
    <p>
      Building long-term value through thoughtful planning,
      responsible growth, and strong partnerships.
    </p>
  </div>

  {/* 03 - DESIGN */}
  <div className="value-card">
    <svg
      className="value-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="m15 5 4 4M4 20l4.5-1 10-10a2.12 2.12 0 0 0-3-3l-10 10L4 20Z" />
      <path d="m14 6 4 4" />
    </svg>

    <h3>Design with Purpose</h3>
    <p>
      Connecting vision, design, and operational thinking
      to create viable, well-planned destinations.
    </p>
  </div>

  {/* 04 - EXPERIENCE */}
  <div className="value-card">
    <svg
      className="value-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
      <path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" />
    </svg>

    <h3>Experience-Led Placemaking</h3>
    <p>
      Bringing hospitality, lifestyle, and human connection
      into places people want to return to.
    </p>
  </div>

</div>
            {/* Our Leadership Section */}
<div
  className="founders-heading"
  id="people-behind-success"
  style={{ marginTop: '5rem' }}
>
  <span className="section-topline" style={{ display: 'block', marginBottom: '0.8rem' }}>
    <span>03 / OUR LEADERSHIP</span>
  </span>

  <p className="eyebrow">SHARED VISION. COMPLEMENTARY EXPERTISE.</p>

  <h2>
    PEOPLE BEHIND <em>SUCCESS.</em>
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
<div
  className="sports-focus-block"
  style={{
    marginBottom: '4rem',
    padding: '2.5rem',
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(2, 196, 206, 0.2)',
  }}
>
  <span className="eyebrow">
    01 / EXPERTISE / SPORTS MANAGEMENT
  </span>

  <h3 style={{ fontSize: '1.8rem', margin: '0.8rem 0 1.2rem 0' }}>
    CONNECTING PEOPLE <em>THROUGH SPORT.</em>
  </h3>

  <p
    className="about-lead"
    style={{
      fontSize: '1.05rem',
      lineHeight: '1.7',
      marginBottom: '2rem',
    }}
  >
    At NONAMI, sport is a catalyst for community, wellbeing, experience, and long-term value.
    <br /><br />
    We develop and manage integrated sports destinations that connect strategy, planning, design, development, and operations with the way people live, move, meet, and belong.
    <br /><br />
    From everyday participation to specialised sports environments, our approach creates destinations that are active, inclusive, sustainable, and built around people.
  </p>

  <div style={{ marginTop: '1.5rem' }}>
    <p className="eyebrow" style={{ marginBottom: '1rem' }}>
      FOCUS AREAS
    </p>

    <div className="sports-focus-grid">

      <div className="sports-focus-item">
        <Users className="sports-focus-icon" />
        <span>Social Sports Clubs</span>
      </div>

      <div className="sports-focus-item">
        <Trophy className="sports-focus-icon" />
        <span>Equestrian Communities</span>
      </div>

      <div className="sports-focus-item">
        <Dumbbell className="sports-focus-icon" />
        <span>Fitness & Wellness</span>
      </div>

      <div className="sports-focus-item">
        <Handshake className="sports-focus-icon" />
        <span>Sports Investment & Partnerships</span>
      </div>

    </div>
  </div>
</div>
            {/* Sports Consultancy / Selected Work */}
<div
  className="sports-consultancy-highlight"
  style={{
    marginTop: '2.5rem',
    marginBottom: '4rem',
    padding: '2rem',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderLeft: '3px solid #02C4CE',
  }}
>
  <p className="eyebrow" style={{ marginBottom: '0.8rem' }}>
    SPORTS CONSULTANCY / SELECTED WORK
  </p>

  <h4 style={{ fontSize: '1.4rem', margin: '0 0 0.6rem 0' }}>
    AL AHLY BENGHAZI
  </h4>

  <p style={{ fontSize: '0.9rem', opacity: 0.65, margin: '0 0 1rem 0' }}>
    BENGHAZI, LIBYA
  </p>

  <p style={{ fontSize: '1rem', lineHeight: '1.7', margin: 0, opacity: 0.85 }}>
    Full Sports Study & Design, supporting the development of an integrated
    sports destination.
  </p>
</div>
            {/* From Strategy to Operation Block */}
<div
  className="strategy-to-operation-block"
  style={{
    marginBottom: '4rem',
    padding: '2.5rem',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  }}
>
  <span className="eyebrow">05 / FROM STRATEGY TO OPERATION</span>

  <h3 style={{ fontSize: '1.8rem', margin: '0.8rem 0 1.2rem 0' }}>
    ONE CONNECTED <em>APPROACH.</em>
  </h3>

  <p
    className="about-lead"
    style={{
      fontSize: '1.05rem',
      lineHeight: '1.7',
      marginBottom: '2rem',
      maxWidth: '850px',
    }}
  >
    We develop integrated sports and social destinations through a complete
    process that connects feasibility, market insight, planning, design,
    development, and operations.
  </p>

  <div style={{ maxWidth: '850px', marginTop: '2rem' }}>
  <p className="eyebrow" style={{ marginBottom: '1rem' }}>
    Our Services
  </p>

  <ul
    className="expertise-col-list"
    style={{ listStyle: 'none', padding: 0, margin: 0 }}
  >
    <li>Feasibility & Market Studies</li>
    <li>Sports Planning & Programming</li>
    <li>Concept & Facility Design</li>
    <li>Development Management</li>
    <li>Operational Planning</li>
    <li>Club & Venue Operations</li>
    <li>Sports Project Management</li>
  </ul>
</div>
</div>
           {/* Detailed Hospitality Focus Block */}
<section className="hospitality-focus-block">

  <div className="hospitality-content">

    <span className="eyebrow">02 / HOSPITALITY</span>

    <h3 className="hospitality-title">
      EXPERIENCES SHAPED
      <em> AROUND PEOPLE.</em>
    </h3>

    <div className="hospitality-services">

      <div className="hospitality-service">
        <Hotel className="hospitality-icon" />
        <h4>Boutique Hotels</h4>
      </div>

      <div className="hospitality-service">
        <Building2 className="hospitality-icon" />
        <h4>Branded Residences</h4>
      </div>

      <div className="hospitality-service">
        <House className="hospitality-icon" />
        <h4>Serviced Living</h4>
      </div>

      <div className="hospitality-service">
        <Coffee className="hospitality-icon" />
        <h4>Lifestyle Experiences</h4>
      </div>

    </div>

    <details className="hospitality-expander">
      <summary>
        Explore Hospitality
        <span>+</span>
      </summary>

      <div className="hospitality-details">
        <p>
          We create distinctive hospitality concepts where design,
          service, lifestyle, and sense of place come together to
          shape memorable experiences.
        </p>

        <p>
          Every hospitality concept begins with a clear understanding
          of who it serves, how people live, and how the place should feel.
        </p>

        <p>
          NONAMI develops hospitality experiences that connect
          thoughtful design with comfort, service, and a distinctive identity.
        </p>
      </div>
    </details>

  </div>

  <div className="hospitality-loop">
    <video
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
    >
      <source
        src="/WhatsApp%20Video%202026-11-08%20at%2012.12.45%20PM.mp4"
        type="video/mp4"
      />
    </video>
  </div>

</section>
            {/* Real Estate Development Focus Block */}

<section className="real-estate-focus-block">

  <div className="real-estate-content">

    <span className="eyebrow">03 / REAL ESTATE DEVELOPMENT</span>

    <h3 className="real-estate-title">
      DEVELOP WITH
      <em> PURPOSE.</em>
    </h3>

    <div className="real-estate-services">

      <div className="real-estate-service">
        <Compass className="real-estate-icon" />
        <h4>Strategic Planning</h4>
        <p>Feasibility Analysis · Business Planning · Project Visioning</p>
      </div>

      <div className="real-estate-service">
        <DraftingCompass className="real-estate-icon" />
        <h4>Design Coordination</h4>
        <p>Concept Design · Design Development · Consultant Coordination</p>
      </div>

      <div className="real-estate-service">
        <FileCheck className="real-estate-icon" />
        <h4>Approvals & Readiness</h4>
        <p>Planning Strategy · Regulatory Requirements · Permits & Approvals</p>
      </div>

      <div className="real-estate-service">
        <TrendingUp className="real-estate-icon" />
        <h4>Sales Support</h4>
        <p>Pricing · Positioning · Marketing Materials · Client Engagement</p>
      </div>

    </div>

    <details className="real-estate-expander">
      <summary>
        Explore Development Services
        <span>+</span>
      </summary>

      <div className="real-estate-details">
        <p>
          We manage the development journey from initial vision
          and feasibility through design coordination, approvals,
          and delivery.
        </p>

        <p>
          Our approach connects strategic planning, design management,
          regulatory coordination, and commercial support to transform
          opportunities into viable, well-planned destinations.
        </p>
      </div>
    </details>

  </div>

</section>

            <div className="expertise-three-columns">

  {/* 01 - SPORTS MANAGEMENT */}
  <div className="expertise-col">
    <span className="eyebrow">01 / SPORTS MANAGEMENT</span>

    <h3 className="expertise-col-title">
      Sports Management
    </h3>

<div className="expertise-col-image">
  <img
    src="/WhatsApp Image 2026-11-03 at 1.07.06 PM.jpeg"
    alt="Sports Management"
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

  {/* 02 - HOSPITALITY */}
  <div className="expertise-col">
    <span className="eyebrow">02 / HOSPITALITY</span>

    <h3 className="expertise-col-title">
      Hospitality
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

  {/* 03 - REAL ESTATE DEVELOPMENT */}
  <div className="expertise-col">
    <span className="eyebrow">03 / REAL ESTATE DEVELOPMENT</span>

    <h3 className="expertise-col-title">
      Real Estate Development
    </h3>

    <div className="expertise-col-image">
      <img
        src="/WhatsApp Image 2026-11-03 at 1.27.11 PM.jpeg"
        alt="Real Estate Development"
        loading="lazy"
      />
    </div>

    <p className="expertise-col-desc">
      We guide the development journey from strategic vision and planning through design coordination, approvals, and sales support.
    </p>

    <ul className="expertise-col-list">
      <li>Strategic Planning & Visioning</li>
      <li>Team & Design Coordination</li>
      <li>Regulatory Preparation & Approvals</li>
      <li>Sales Support</li>
    </ul>
  </div>

</div>
          </section>

          {/* EQUINE — COMMUNITY SECTION */}

<section
  className="equine-community-section equine-details-section"
  id="equine"
>

  <div className="section-topline">
    <span>08 / OUR COMMUNITIES</span>
    <span>EQUINE DESTINATION</span>
  </div>

  {/* INTRODUCTION */}

  <div className="equine-intro">

    <p className="eyebrow">
      NEW CAIRO & AMWAJ, NORTH COAST, EGYPT
    </p>

    <h2>
      WHERE HORSEMANSHIP
      <br />
      <em>BECOMES A WAY OF LIFE.</em>
    </h2>

    <p className="equine-intro-text">
      Equine brings horses, riders, and a passionate community
      together through professional training, responsible horse
      care, sport, and memorable riding experiences.
    </p>

  </div>

  {/* EQUINE VIDEO */}

  <div className="equine-media-section">

    <div className="equine-video-wrapper">

      <video
        ref={equineVideoRef}
        className="equine-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/WhatsApp Image 2026-11-03 at 1.07.05 PM.jpeg"
        onPlay={() => setEquineVideoPlaying(true)}
        onPause={() => setEquineVideoPlaying(false)}
      >
        <source
          src="/WhatsApp Video 2026-11-08 at 11.56.17 AM.mp4"
          type="video/mp4"
        />

        Your browser does not support the video element.
      </video>

      <button
        type="button"
        className="equine-video-control"
        onClick={toggleEquineVideo}
        aria-label={equineVideoPlaying ? 'Pause video' : 'Play video'}
      >
        {equineVideoPlaying ? (
          <>
            <Pause size={17} />
            <span>PAUSE</span>
          </>
        ) : (
          <>
            <Play size={17} />
            <span>PLAY</span>
          </>
        )}
      </button>

    </div>

  </div>

  {/* SERVICES */}

  <div className="equine-services-section">

    <div className="equine-section-heading">
      <p className="eyebrow">WHAT WE OFFER</p>
      <h3>THE EQUINE EXPERIENCE.</h3>
    </div>

    <div className="equine-services-grid">

      <div className="equine-service-card">
        <GraduationCap className="equine-service-icon" />

        <h4>Riding & Training</h4>

        <p>
          Progressive coaching for beginners, juniors,
          and experienced riders.
        </p>
      </div>

      <div className="equine-service-card">
        <HeartPulse className="equine-service-icon" />

        <h4>Horse Care</h4>

        <p>
          Boarding, grooming, veterinary and farrier
          services, with daily welfare standards.
        </p>
      </div>

      <div className="equine-service-card">
        <Trophy className="equine-service-icon" />

        <h4>Sport & Performance</h4>

        <p>
          Show jumping, dressage, and endurance
          for horse and rider.
        </p>
      </div>

      <div className="equine-service-card">
        <CalendarDays className="equine-service-icon" />

        <h4>Events & Experiences</h4>

        <p>
          Equestrian competitions, private gatherings,
          and community experiences.
        </p>
      </div>

    </div>

  </div>

  {/* DESTINATIONS */}

  <div className="equine-destinations-section">

    <div className="equine-section-heading">
      <p className="eyebrow">WHERE TO FIND US</p>
      <h3>OUR DESTINATIONS.</h3>
    </div>

    <div className="equine-destinations-grid">

      <div className="equine-destination-card">

        <MapPin className="equine-location-icon" />

        <span className="eyebrow">NEW CAIRO · EGYPT</span>

        <h4>Platinum Club</h4>

        <p>
          Everyday riding, professional training,
          and equestrian competitions for riders
          at different levels.
        </p>

      </div>

      <div className="equine-destination-card">

        <MapPin className="equine-location-icon" />

        <span className="eyebrow">NORTH COAST · EGYPT</span>

        <h4>Amwaj</h4>

        <p>
          Beach riding, beachside competitions,
          and relaxed coastal experiences for
          riders and guests.
        </p>

      </div>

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

            <div className="regional-map-graphic">
  <img
    src="/WhatsApp Image 2026-11-08 at 11.13.52 AM.jpeg"
    alt="NONAMI Regional Presence Map"
    loading="lazy"
    style={{
      display: 'block',
      width: '100%',
      height: 'auto',
      maxHeight: 'none',
      objectFit: 'contain',
      borderRadius: '4px'
    }}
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
<div className="projects-group-heading">
  <span className="eyebrow">01 / PROJECT SUBMISSIONS</span>
  <h3>SUBMITTED PROJECTS</h3>
  <p>
    Selected projects submitted across sports, clubs, and
    community development.
  </p>
</div>

            <div className="projects-accordion-list">
              {projects
  .filter((project) =>
    ['platinum', 'midan', 'kafd', 'uhc'].includes(project.id)
  )
  .map((project) => (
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

            <p className="project-submission-note">
              Submitted projects do not imply that a project has
              been awarded or completed.
            </p>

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
              <p className="eyebrow">
  NONAMI / SPORTS MANAGEMENT · HOSPITALITY · REAL ESTATE DEVELOPMENT
</p>
              <h2>
                Nurturing places.
                <br />
                Connecting <em>People</em>
              </h2>
              <p className="about-lead" style={{ maxWidth: '700px', marginTop: '1rem' }}>
  We don't just develop places — we create communities around them.
  Explore our integrated expertise across Sports Management,
  Hospitality, and Real Estate Development.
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
  <option value="Sports Management">Sports Management</option>
  <option value="Hospitality">Hospitality</option>
  <option value="Real Estate Development">Real Estate Development</option>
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