import { useEffect, useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Car,
  Check,
  ChevronDown,
  Code2,
  Copy,
  FileCheck,
  Globe,
  GraduationCap,
  Menu,
  Plane,
  RotateCcw,
  TrendingUp,
  X,
} from 'lucide-react'
import '../App.css'
import '../multi-business.css'
import '../inner-pages.css'
import { Link } from 'react-router'
import VisaAssistant from '../components/VisaAssistant'
import PwaInstall from '../components/PwaInstall'
import Reveal from '../components/Reveal'
import { caseNotes, guides } from '../content/siteContent'
import { CONTACT_EMAIL, createGmailLink } from '../lib/contact'

const businesses = [
  {
    title: 'Visa Consultancy',
    number: '01',
    image: '/images/visa-students.webp',
    alt: 'International students together on a university campus',
    description: 'Visit, student and work visa guidance with honest advice and case-specific file preparation.',
    link: '/services/visa-consultancy',
    action: 'Explore visa services',
    className: 'business-wide',
  },
  {
    title: 'Real Estate',
    number: '02',
    image: '/images/real-estate.webp',
    alt: 'Contemporary residential property surrounded by landscaped gardens',
    description: 'Property sale and purchase support, buyer and seller coordination, and clear next steps.',
    link: '/services/real-estate',
    action: 'Explore real estate',
    className: '',
  },
  {
    title: 'Car Sales & Purchases',
    number: '03',
    image: '/images/car-sales.webp',
    alt: 'Premium vehicles displayed inside a modern showroom',
    description: 'Vehicle sourcing, sale and purchase assistance, and inspection and document coordination.',
    link: '/services/car-sales-purchases',
    action: 'Explore car sales',
    className: '',
  },
  {
    title: 'Commodity Trading',
    number: '04',
    image: '/images/commodities.webp',
    alt: 'Gold bullion bars representing commodity markets',
    description: 'Research-led commodity market activity with disciplined planning and a clear view of risk.',
    link: '/services/commodity-trading',
    action: 'Explore commodities',
    className: 'business-wide',
  },
  {
    title: 'IT & Software Services',
    number: '05',
    image: '/images/it-services.svg',
    alt: 'Website, mobile app and restaurant software interfaces illustrated on a dark green background',
    description: 'Business websites, app development, custom software and restaurant ordering or management systems.',
    link: '/services/it-software-services',
    action: 'Explore IT services',
    className: 'business-full',
  },
]

const services = [
  {
    title: 'Visit Visa Applications',
    short: 'Visit visa',
    description: 'Clear advice and organised file preparation for tourism, family visits and short-term travel, based on your actual purpose and circumstances.',
    points: ['Purpose-led document checklist', 'Cover letter, itinerary and file review'],
    className: 'service-visa',
    image: '/images/visa-travel.webp',
    alt: 'International travel concept with an aircraft, passport and world landmarks',
    rotate: -0.5,
    icon: Plane,
  },
  {
    title: 'Student Visa Applications',
    short: 'Student visa',
    description: 'Online guidance for students preparing a study visa file, from admission documents to financial evidence and a clear application narrative.',
    points: ['Admission and financial document review', 'Study-plan and supporting letter preparation'],
    className: 'service-travel',
    image: '/images/visa-students.webp',
    alt: 'International students sitting together outside a university building',
    rotate: 0.4,
    icon: GraduationCap,
  },
  {
    title: 'Work Visa Applications',
    short: 'Work visa',
    description: 'Practical support for organising employment documents, sponsor papers and the supporting evidence needed for a work visa application.',
    points: ['Employer and employment document checklist', 'Application file and supporting letter review'],
    className: 'service-business',
    image: '/images/visa-work.webp',
    alt: 'International professionals discussing documents in a business meeting',
    rotate: -0.4,
    icon: Briefcase,
  },
  {
    title: 'Online Advice & File Review',
    short: 'File review',
    description: 'A second look at your case and documents before you apply, with honest feedback about gaps, inconsistencies and next steps.',
    points: ['Online case and eligibility discussion', 'Document gap and consistency review'],
    className: 'service-finance',
    image: '/images/visa-review.webp',
    alt: 'Visa application documents, passport and laptop arranged for review',
    rotate: 0.4,
    icon: FileCheck,
  },
]

const processSteps = [
  { title: 'Share your goal online', text: 'Tell us your destination, visa type, timeline and current situation through the online enquiry.' },
  { title: 'Get an honest case view', text: 'We review the information you share and identify the likely requirements, gaps and questions to resolve.' },
  { title: 'Prepare your file remotely', text: 'Documents, letters and supporting evidence are organised online around your actual case—not a generic template.' },
  { title: 'Review before submission', text: 'You see what is ready, what still needs attention and what happens next before you submit.' },
]

const destinations = [
  { city: 'London', code: 'UK', slug: 'united-kingdom' },
  { city: 'Toronto', code: 'CA', slug: 'canada' },
  { city: 'Sydney', code: 'AU', slug: 'australia' },
  { city: 'Berlin', code: 'DE', slug: 'germany' },
  { city: 'Dubai', code: 'AE', slug: 'united-arab-emirates' },
]

const faqs = [
  {
    question: 'Is Hummingbirds only a visa consultancy?',
    answer: 'No. Hummingbirds Global Services brings together visa consultancy, real estate, car sales and purchases, commodity trading, and IT and software services. Each enquiry is handled according to its own business area.',
  },
  {
    question: 'Which visa service should I choose?',
    answer: 'Choose visit, student or work visa according to your main purpose. If you already have a file or are unsure where to begin, choose the online file review.',
  },
  {
    question: 'Do you guarantee visa approval?',
    answer: 'No. Visa decisions rest with the relevant embassy, immigration authority or decision-maker. Our role is honest advice, organised documents and careful file preparation.',
  },
  {
    question: 'Do you have a showroom or office I can visit?',
    answer: 'Our physical premises are in progress. Current enquiries are handled online, and no public office or showroom address is listed yet.',
  },
  {
    question: 'Do you mention guaranteed trading returns?',
    answer: 'No. Commodity markets involve risk. We do not present fixed profits, guaranteed returns or risk-free trading claims.',
  },
  {
    question: 'What IT and software services do you offer?',
    answer: 'We develop business websites, apps and custom software, including restaurant ordering and management systems. Share your current process and what you want to improve, and we can discuss a practical project scope.',
  },
  {
    question: 'What happens after I prepare an enquiry?',
    answer: 'The website assistant can answer general visa questions and prepare an email-ready case summary. You can then send it to sales@hummingbirdsglobal.org for review.',
  },
]

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Hummingbirds Global Services home">
      <img className="brand-mark brand-crest" src="/brand/hummingbirds-crest.webp" alt="" />
      <span className="brand-copy">
        <strong>Hummingbirds</strong>
        <span>Global Services (Pvt) Ltd</span>
      </span>
    </a>
  )
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedService, setSelectedService] = useState(services[0].title)
  const [formData, setFormData] = useState({ name: '', destination: '', timeline: '', details: '' })
  const [summary, setSummary] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const title = 'Hummingbirds Global Services | Multi-Business & IT Services'
    const description = 'Visa consultancy, real estate, car sales and purchases, commodity trading, and IT and software services.'
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://www.hummingbirdsglobal.org/')
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', 'Clear advice and careful coordination across visa consultancy, real estate, car sales and purchases, commodity trading, and IT and software services.')
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', 'https://www.hummingbirdsglobal.org/')
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', 'Clear advice and careful coordination across visa consultancy, real estate, car sales and purchases, commodity trading, and IT and software services.')
  }, [])

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  const chooseService = (title: string) => {
    setSelectedService(title)
    setSubmitted(false)
    setSummary('')
    setCopied(false)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.setTimeout(() => {
      document.getElementById('enquiry')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
    }, 0)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const brief = [
      'HUMMINGBIRDS GLOBAL SERVICES — GENERAL ENQUIRY',
      '',
      `Name: ${formData.name.trim()}`,
      `Service: ${selectedService}`,
      `Destination country: ${formData.destination.trim()}`,
      `Preferred timeline: ${formData.timeline}`,
      `Details: ${formData.details.trim() || 'Not provided'}`,
    ].join('\n')
    setSummary(brief)
    setSubmitted(true)
    setCopied(false)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.setTimeout(() => {
      document.querySelector('.enquiry-panel')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
    }, 0)
  }

  const copySummary = async () => {
    let success = false
    try {
      await navigator.clipboard.writeText(summary)
      success = true
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = summary
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      success = document.execCommand('copy')
      textarea.remove()
    }
    if (success) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    }
  }

  const resetEnquiry = () => {
    setFormData({ name: '', destination: '', timeline: '', details: '' })
    setSubmitted(false)
    setSummary('')
    setCopied(false)
  }

  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="nav-shell">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#businesses">Businesses</a>
            <a href="#services">Visa services</a>
            <Link to="/case-studies">Case notes</Link>
            <Link to="/guides">Guides</Link>
          </nav>
          <a className="nav-cta" href="#enquiry">Start an enquiry <ArrowUpRight size={17} /></a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
          {menuOpen && (
            <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
              <a href="#businesses" onClick={() => setMenuOpen(false)}>Businesses</a>
              <a href="#services" onClick={() => setMenuOpen(false)}>Visa services</a>
              <Link to="/case-studies" onClick={() => setMenuOpen(false)}>Case notes</Link>
              <Link to="/guides" onClick={() => setMenuOpen(false)}>Guides</Link>
              <a href="#enquiry" onClick={() => setMenuOpen(false)}>Start an enquiry <ArrowUpRight size={18} /></a>
              <PwaInstall />
            </nav>
          )}
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grid page-grid">
            <div className="hero-heading-wrap">
              <p className="eyebrow hero-eyebrow">One name. Five ways forward.</p>
              <h1 id="hero-title" className="hero-title">
                <span className="hero-line hero-line-one">Built for</span>
                <span className="hero-line hero-line-two">your next</span>
                <span className="hero-line hero-line-three">move.</span>
              </h1>
              <p className="hero-intro">
                Visa consultancy, real estate, car sales and purchases, commodity trading, websites, apps and business software—guided by clear advice and careful decisions.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#businesses"><span>Explore our businesses</span><ArrowRight size={20} /></a>
                <a className="underlined-link" href="#enquiry">General enquiry</a>
              </div>
            </div>
            <div className="hero-collage" aria-label="Hummingbirds business areas">
              {businesses.map((business, index) => (
                <figure key={business.title} className={`hero-tile hero-tile-${index + 1}`}>
                  <img src={business.image} alt={business.alt} loading={index < 2 ? 'eager' : 'lazy'} />
                  <figcaption>{business.title}</figcaption>
                </figure>
              ))}
              <img className="hero-crest" src="/brand/hummingbirds-shield.png" alt="" aria-hidden="true" />
            </div>
          </div>
          <div className="hero-footer page-grid">
            <span><Plane size={16} /> Visa consultancy</span>
            <span><Building2 size={16} /> Real estate</span>
            <span><Car size={16} /> Cars</span>
            <span><TrendingUp size={16} /> Commodities</span>
            <span><Code2 size={16} /> IT & software</span>
          </div>
        </section>

        <div className="marquee" aria-label="Hummingbirds Global Services business areas">
          <div className="marquee-track">
            {[0, 1].map((group) => (
              <div className="marquee-group" key={group} aria-hidden={group === 1}>
                <span>VISA CONSULTANCY</span><i>✦</i><span>REAL ESTATE</span><i>✦</i>
                <span>CAR SALES & PURCHASES</span><i>✦</i><span>COMMODITY TRADING</span><i>✦</i>
                <span>WEBSITES · APPS · BUSINESS SOFTWARE</span><i>✦</i>
              </div>
            ))}
          </div>
        </div>

        <section id="businesses" className="businesses-section section-pad" aria-labelledby="businesses-title">
          <div className="section-heading page-grid">
            <p className="eyebrow">A multi-business company</p>
            <h2 id="businesses-title" className="display-heading section-title">Five businesses.<br />One standard.</h2>
            <p className="section-intro">Different fields, the same approach: understand the requirement, explain the options clearly and handle every detail with care.</p>
          </div>
          <div className="business-grid page-grid">
            {businesses.map((business) => (
              <article className={`business-card ${business.className}`} key={business.title}>
                <img src={business.image} alt={business.alt} loading="lazy" />
                <div className="business-shade" />
                <div className="business-content">
                  <span className="business-number">{business.number}</span>
                  <h3>{business.title}</h3>
                  <p>{business.description}</p>
                  <Link to={business.link}>
                    {business.action}<ArrowUpRight size={20} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="services" className="services-section section-pad" aria-labelledby="services-title">
          <div className="section-heading page-grid">
            <p className="eyebrow">Visa consultancy · Fully online</p>
            <h2 id="services-title" className="display-heading section-title">What visa are<br />you planning?</h2>
            <p className="section-intro">Choose your visa type or request an online file review. Every case starts with your purpose, documents and timeline.</p>
          </div>
          <div className="destination-rail page-grid" aria-label="Example world destinations">
            <span className="destination-label">World destinations, case by case</span>
            <div className="destination-list">
              {destinations.map((destination) => (
                <Link className="destination" key={destination.city} to={`/destinations/${destination.slug}`}>
                  <b>{destination.code}</b>{destination.city}<ArrowUpRight size={14} />
                </Link>
              ))}
            </div>
          </div>
          <div className="service-stack">
            {services.map((service, index) => (
              <article
                className={`service-card ${service.className}`}
                key={service.title}
                style={{ '--card-rotate': `${service.rotate}deg`, zIndex: index + 1 } as CSSProperties}
              >
                <div className="service-image-wrap">
                  <img src={service.image} alt={service.alt} loading="lazy" />
                  <span>0{index + 1}</span>
                </div>
                <div className="service-main">
                  <service.icon className="service-icon" size={32} strokeWidth={1.5} aria-hidden="true" />
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <div className="service-details">
                  <ul>
                    {service.points.map((point) => <li key={point}><Check size={18} />{point}</li>)}
                  </ul>
                  <button type="button" className="service-link" onClick={() => chooseService(service.title)}>
                    Start with {service.short} <ArrowUpRight size={22} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="business-notes section-pad" aria-labelledby="business-notes-title">
          <div className="business-notes-grid page-grid">
            <div className="business-notes-heading">
              <p className="eyebrow">Beyond visa services</p>
              <h2 id="business-notes-title" className="display-heading">Practical support.<br />Clear decisions.</h2>
            </div>
            <div className="business-note">
              <Building2 size={28} strokeWidth={1.5} />
              <h3>Real Estate</h3>
              <p>Support for property sales and purchases, requirement matching, viewing coordination and document readiness.</p>
            </div>
            <div className="business-note">
              <Car size={28} strokeWidth={1.5} />
              <h3>Car Sales & Purchases</h3>
              <p>Vehicle sourcing and sale assistance with attention to condition, inspection, ownership documents and a clear transaction process.</p>
            </div>
            <div className="business-note">
              <TrendingUp size={28} strokeWidth={1.5} />
              <h3>Commodity Trading</h3>
              <p>Research-led participation in commodity markets with disciplined planning. Market activity involves risk; no fixed return is promised.</p>
            </div>
            <div className="business-note">
              <Code2 size={28} strokeWidth={1.5} />
              <h3>IT & Software Services</h3>
              <p>Business websites, apps, custom software and restaurant systems shaped around your actual workflow and customers.</p>
            </div>
          </div>
        </section>

        <section className="process-section section-pad" aria-labelledby="process-title">
          <div className="process-layout page-grid">
            <div className="process-heading">
              <p className="eyebrow">How online visa consultancy works</p>
              <h2 id="process-title" className="display-heading">Fully online.<br />Clearly prepared.</h2>
              <p>From first question to final file review, every visa case is designed to move forward remotely.</p>
            </div>
            <ol className="process-list">
              {processSteps.map((step, index) => (
                <li key={step.title}>
                  <span className="process-number">0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="about" className="about-section section-pad" aria-labelledby="about-title">
          <div className="about-grid page-grid">
            <div className="about-statement">
              <p className="eyebrow">About Hummingbirds</p>
              <h2 id="about-title" className="display-heading">One company.<br />Long-term trust.</h2>
            </div>
            <div className="about-copy">
              <p className="about-lead">
                Hummingbirds Global Services is a multi-business company bringing together visa consultancy, real estate, vehicles, commodity trading, and IT and software services.
              </p>
              <p>
                Our visa process is fully online. Showroom and office plans are in progress, so no public physical address is listed yet. We do not promise visa approval, guaranteed trading returns or outcomes we cannot control.
              </p>
            </div>
            <div className="values-row">
              <div><span>01</span><h3>Clear advice</h3><p>Straight explanations about requirements, options, risks and the questions that need attention.</p></div>
              <div><span>02</span><h3>Careful coordination</h3><p>Documents, details and next steps handled around the actual case or transaction.</p></div>
              <div><span>03</span><h3>Honest progress</h3><p>No exaggerated claims, invented locations or promises of guaranteed outcomes.</p></div>
            </div>
          </div>
        </section>

        <section id="case-notes" className="home-content-section" aria-labelledby="case-notes-title">
          <div className="home-section-heading">
            <div><p className="eyebrow">Real work · Honest outcomes</p><h2 id="case-notes-title" className="display-heading">Case notes.<br />Not promises.</h2></div>
            <Link className="underlined-link" to="/case-studies">View all case notes<ArrowUpRight size={17} /></Link>
          </div>
          <div className="guide-library">
            {caseNotes.map((note, index) => (
              <Reveal key={note.title} className="library-card" delay={index * 80}>
                <p className="eyebrow">{note.tag}</p>
                <h2>{note.title}</h2>
                <p>{note.context}</p>
                <Link to="/case-studies">Read the case note<ArrowRight size={18} /></Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="guides" className="home-content-section home-guides-section" aria-labelledby="guides-title">
          <div className="home-section-heading">
            <div><p className="eyebrow">Prepare with more confidence</p><h2 id="guides-title" className="display-heading">Useful guides.<br />Clearer files.</h2></div>
            <Link className="underlined-link" to="/guides">Browse all guides<ArrowUpRight size={17} /></Link>
          </div>
          <div className="guide-library">
            {guides.map((guide, index) => (
              <Reveal key={guide.slug} className="library-card" delay={index * 80}>
                <p className="eyebrow">{guide.category} · {guide.readTime}</p>
                <h2>{guide.title}</h2>
                <p>{guide.summary}</p>
                <Link to={`/guides/${guide.slug}`}>Read the guide<ArrowRight size={18} /></Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="enquiry" className="enquiry-section section-pad" aria-labelledby="enquiry-title">
          <div className="enquiry-grid page-grid">
            <div className="enquiry-heading">
              <p className="eyebrow">Your next step starts here</p>
              <h2 id="enquiry-title" className="display-heading">Build your<br />enquiry brief.</h2>
              <p>Answer four quick questions. You’ll get a structured enquiry brief to copy and share for an online case review.</p>
              <div className="enquiry-note">
                <Globe size={22} aria-hidden="true" />
                <p><strong>Gmail handoff:</strong> this form opens a pre-addressed draft in Gmail. Review it and press Send; nothing is sent or stored by this website.</p>
              </div>
            </div>
            <div className="enquiry-panel">
              {!submitted ? (
                <form onSubmit={handleSubmit}>
                  <fieldset className="service-picker">
                    <legend>1. What can we help with?</legend>
                    <div className="radio-grid">
                      {services.map((service) => (
                        <label key={service.title} className={selectedService === service.title ? 'radio-pill selected' : 'radio-pill'}>
                          <input
                            type="radio"
                            name="service"
                            value={service.title}
                            checked={selectedService === service.title}
                            onChange={() => setSelectedService(service.title)}
                          />
                          {service.short}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <div className="field-row">
                    <label htmlFor="name">2. Your name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      maxLength={80}
                      required
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                    />
                  </div>
                  <div className="field-row">
                    <label htmlFor="destination">3. Destination country</label>
                    <input
                      id="destination"
                      name="destination"
                      type="text"
                      maxLength={100}
                      required
                      placeholder="For example: Canada, UK or Germany"
                      value={formData.destination}
                      onChange={(event) => setFormData({ ...formData, destination: event.target.value })}
                    />
                  </div>
                  <div className="field-row">
                    <label htmlFor="timeline">4. Preferred timeline</label>
                    <select
                      id="timeline"
                      name="timeline"
                      required
                      value={formData.timeline}
                      onChange={(event) => setFormData({ ...formData, timeline: event.target.value })}
                    >
                      <option value="" disabled>Select a timeline</option>
                      <option>As soon as possible</option>
                      <option>Within 1–3 months</option>
                      <option>Within 3–6 months</option>
                      <option>Just exploring</option>
                    </select>
                  </div>
                  <div className="field-row">
                    <label htmlFor="details">Anything else? <span>Optional</span></label>
                    <textarea
                      id="details"
                      name="details"
                      rows={4}
                      maxLength={600}
                      placeholder="Tell us your visa purpose, current documents and any previous refusals or concerns."
                      value={formData.details}
                      onChange={(event) => setFormData({ ...formData, details: event.target.value })}
                    />
                  </div>
                  <button className="button button-primary form-submit" type="submit">
                    <span>Create my enquiry brief</span><ArrowRight size={20} />
                  </button>
                </form>
              ) : (
                <div className="enquiry-result" role="status" aria-live="polite">
                  <div className="result-check"><Check size={30} /></div>
                  <p className="eyebrow">Your brief is ready</p>
                  <h3>One clear summary.<br />Ready to share.</h3>
                  <div className="summary-box">{summary}</div>
                  <div className="result-actions">
                    <a
                      className="button button-primary"
                      href={createGmailLink(`General enquiry — ${formData.name}`, summary)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>Send with Gmail</span><ArrowUpRight size={20} />
                    </a>
                    <button className="button button-secondary" type="button" onClick={copySummary}>
                      {copied ? <Check size={20} /> : <Copy size={20} />}
                      <span>{copied ? 'Copied' : 'Copy brief'}</span>
                    </button>
                  </div>
                  <button className="reset-button" type="button" onClick={resetEnquiry}>
                    <RotateCcw size={17} /> Start another enquiry
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <section id="faq" className="faq-section section-pad" aria-labelledby="faq-title">
          <div className="faq-grid page-grid">
            <div>
              <p className="eyebrow">Before you begin</p>
              <h2 id="faq-title" className="display-heading">Good questions.<br />Clear answers.</h2>
            </div>
            <div className="faq-list">
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}<ChevronDown size={22} aria-hidden="true" /></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta" aria-labelledby="final-cta-title">
          <p className="eyebrow">Your next move starts here</p>
          <h2 id="final-cta-title" className="display-heading">Let’s move it<br />forward.</h2>
          <a className="button button-dark" href="#enquiry"><span>General enquiry</span><ArrowUpRight size={21} /></a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main page-grid">
          <Brand />
          <nav aria-label="Footer navigation">
            <a href="#businesses">Businesses</a><a href="#services">Visa services</a><Link to="/case-studies">Case notes</Link><Link to="/guides">Guides</Link><a href="#faq">FAQs</a>
          </nav>
          <a className="underlined-link" href="#top">Back to top ↑</a>
        </div>
        <div className="footer-bottom page-grid">
          <p>© 2026 Hummingbirds Global Services (Pvt) Ltd</p>
          <p>Multi-business services · <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        </div>
      </footer>
      <VisaAssistant />
    </div>
  )
}
