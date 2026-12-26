import { useEffect, useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Check,
  ChevronDown,
  Copy,
  FileCheck,
  Globe,
  Menu,
  Plane,
  RotateCcw,
  X,
} from 'lucide-react'
import '../App.css'
import VisaAssistant from '../components/VisaAssistant'
import { CONTACT_EMAIL, createGmailLink } from '../lib/contact'

const services = [
  {
    title: 'Visit Visa Applications',
    short: 'Visit visa',
    description:
      'Clear advice and organised file preparation for tourism, family visits and short-term travel, based on your actual purpose and circumstances.',
    points: ['Purpose-led document checklist', 'Cover letter, itinerary and file review'],
    className: 'service-visa',
    rotate: -0.7,
    icon: Plane,
  },
  {
    title: 'Student Visa Applications',
    short: 'Student visa',
    description:
      'Online guidance for students preparing a study visa file, from admission documents to financial evidence and a clear application narrative.',
    points: ['Admission and financial document review', 'Study-plan and supporting letter preparation'],
    className: 'service-travel',
    rotate: 0.6,
    icon: GraduationCap,
  },
  {
    title: 'Work Visa Applications',
    short: 'Work visa',
    description:
      'Practical support for organising employment documents, sponsor papers and the supporting evidence needed for a work visa application.',
    points: ['Employer and employment document checklist', 'Application file and supporting letter review'],
    className: 'service-business',
    rotate: -0.5,
    icon: Briefcase,
  },
  {
    title: 'Online Advice & File Review',
    short: 'File review',
    description:
      'A second look at your case and documents before you apply, with honest feedback about gaps, inconsistencies and next steps.',
    points: ['Online case and eligibility discussion', 'Document gap and consistency review'],
    className: 'service-finance',
    rotate: 0.7,
    icon: FileCheck,
  },
]

const processSteps = [
  {
    title: 'Share your goal online',
    text: 'Tell us your destination, visa type, timeline and current situation through the online enquiry.',
  },
  {
    title: 'Get an honest case view',
    text: 'We review the information you share and identify the likely requirements, gaps and questions to resolve.',
  },
  {
    title: 'Prepare your file remotely',
    text: 'Documents, letters and supporting evidence are organised online around your actual case—not a generic template.',
  },
  {
    title: 'Review before submission',
    text: 'You see what is ready, what still needs attention and what happens next before you submit.',
  },
]

const faqs = [
  {
    question: 'Which visa service should I choose?',
    answer:
      'Choose visit, student or work visa according to your main purpose. If you already have a file or are unsure where to begin, choose the online file review.',
  },
  {
    question: 'Do you guarantee visa approval?',
    answer:
      'No. Visa decisions rest with the relevant embassy, immigration authority or decision-maker. Our role is honest advice, organised documents and careful file preparation.',
  },
  {
    question: 'What documents will I need?',
    answer:
      'Requirements depend on the destination, visa type and your circumstances. Your purpose, timeline and current documents are the starting point for a case-specific checklist.',
  },
  {
    question: 'Do I need to visit a physical office?',
    answer:
      'No. The consultancy is online by design, so enquiries, case discussions and document reviews can take place remotely without an office visit.',
  },
  {
    question: 'What happens after I prepare an enquiry?',
    answer:
      'The website assistant can answer general questions and prepare an email-ready case summary. You can then send it to sales@hummingbirdsglobal.org for review.',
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

function RouteGlobe() {
  return (
    <div className="route-globe" aria-hidden="true">
      <svg viewBox="0 0 480 480" role="presentation">
        <circle className="globe-outline" cx="240" cy="240" r="176" />
        <ellipse className="globe-line" cx="240" cy="240" rx="176" ry="70" />
        <ellipse className="globe-line" cx="240" cy="240" rx="176" ry="126" />
        <ellipse className="globe-line" cx="240" cy="240" rx="72" ry="176" />
        <ellipse className="globe-line" cx="240" cy="240" rx="126" ry="176" />
        <path className="globe-line" d="M64 240h352" />
        <path className="route-path" d="M108 306C132 126 302 94 388 194" />
        <circle className="route-start" cx="108" cy="306" r="8" />
        <circle className="route-end" cx="388" cy="194" r="10" />
        <circle className="route-end-ring" cx="388" cy="194" r="20" />
      </svg>
      <span className="route-label route-label-start">START HERE</span>
      <span className="route-label route-label-end">GO GLOBAL</span>
      <span className="route-plane"><Plane size={28} strokeWidth={1.6} /></span>
      <img className="globe-crest" src="/brand/hummingbirds-shield.png" alt="" />
    </div>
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
      'HUMMINGBIRDS GLOBAL SERVICES — ENQUIRY',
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
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#about">About</a>
            <a href="#faq">FAQs</a>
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
              {['services', 'process', 'about', 'faq'].map((id) => (
                <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                  {id === 'faq' ? 'FAQs' : id.charAt(0).toUpperCase() + id.slice(1)}
                </a>
              ))}
              <a href="#enquiry" onClick={() => setMenuOpen(false)}>Start an enquiry <ArrowUpRight size={18} /></a>
            </nav>
          )}
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grid page-grid">
            <div className="hero-heading-wrap">
              <p className="eyebrow hero-eyebrow">Fully online visa consultancy</p>
              <h1 id="hero-title" className="hero-title">
                <span className="hero-line hero-line-one">Your next</span>
                <span className="hero-line hero-line-two">move, made</span>
                <span className="hero-line hero-line-three">global.</span>
              </h1>
            </div>
            <div className="hero-side">
              <p className="hero-intro">
                Honest online advice and careful file preparation for visit, student and work visas—without office visits or exaggerated promises.
              </p>
              <a className="button button-primary" href="#enquiry">
                <span>Start your visa enquiry</span><ArrowRight size={20} />
              </a>
              <a className="underlined-link" href="#services">Explore visa services</a>
              <RouteGlobe />
            </div>
          </div>
          <div className="hero-footer page-grid">
            <span>Honest advice</span><span>Visit visas</span><span>Student visas</span><span>Work visas</span>
          </div>
        </section>

        <div className="marquee" aria-label="Hummingbirds Global Services areas of expertise">
          <div className="marquee-track">
            {[0, 1].map((group) => (
              <div className="marquee-group" key={group} aria-hidden={group === 1}>
                <span>VISIT VISA FILES</span><i>✦</i><span>STUDENT VISA FILES</span><i>✦</i>
                <span>WORK VISA FILES</span><i>✦</i><span>100% ONLINE CONSULTANCY</span><i>✦</i>
              </div>
            ))}
          </div>
        </div>

        <section id="services" className="services-section section-pad" aria-labelledby="services-title">
          <div className="section-heading page-grid">
            <p className="eyebrow">Three visa pathways. One online process.</p>
            <h2 id="services-title" className="display-heading section-title">What visa are<br />you planning?</h2>
            <p className="section-intro">Choose your visa type or request an online file review. Every case starts with your purpose, documents and timeline.</p>
          </div>
          <div className="service-stack">
            {services.map((service, index) => (
              <article
                className={`service-card ${service.className}`}
                key={service.title}
                style={{ '--card-rotate': `${service.rotate}deg`, zIndex: index + 1 } as CSSProperties}
              >
                <div className="service-number">0{index + 1}</div>
                <div className="service-main">
                  <service.icon className="service-icon" size={34} strokeWidth={1.5} aria-hidden="true" />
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

        <section id="process" className="process-section section-pad" aria-labelledby="process-title">
          <div className="process-layout page-grid">
            <div className="process-heading">
              <p className="eyebrow">How online consultancy works</p>
              <h2 id="process-title" className="display-heading">Fully online.<br />Clearly prepared.</h2>
              <p>From first question to final file review, everything is designed to happen remotely.</p>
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
              <h2 id="about-title" className="display-heading">Honest advice.<br />Proper preparation.</h2>
            </div>
            <div className="about-copy">
              <p className="about-lead">
                Hummingbirds is a fully online visa consultancy built around clear advice and carefully prepared application files.
              </p>
              <p>
                No physical office is needed. We work remotely, keep the process document-led and focus on visit, student and work visas—without presenting approval as guaranteed.
              </p>
            </div>
            <div className="values-row">
              <div><span>01</span><h3>Honest case advice</h3><p>Straight feedback about your purpose, documents, gaps and the questions that need attention.</p></div>
              <div><span>02</span><h3>Case-specific files</h3><p>Preparation shaped around your actual circumstances, not a copy-paste checklist.</p></div>
              <div><span>03</span><h3>Online by design</h3><p>Enquiries, consultations and document reviews handled remotely, without an office visit.</p></div>
            </div>
          </div>
        </section>

        <section id="enquiry" className="enquiry-section section-pad" aria-labelledby="enquiry-title">
          <div className="enquiry-grid page-grid">
            <div className="enquiry-heading">
              <p className="eyebrow">Your next step starts here</p>
              <h2 id="enquiry-title" className="display-heading">Build your<br />enquiry brief.</h2>
              <p>Answer four quick questions. You’ll get a structured brief to copy and share for an online case review.</p>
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
                      href={createGmailLink(`Online visa enquiry — ${formData.name}`, summary)}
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
          <p className="eyebrow">Your visa file starts here</p>
          <h2 id="final-cta-title" className="display-heading">Let’s prepare<br />your visa file.</h2>
          <a className="button button-dark" href="#enquiry"><span>Start your brief</span><ArrowUpRight size={21} /></a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main page-grid">
          <Brand />
          <nav aria-label="Footer navigation">
            <a href="#services">Services</a><a href="#process">Process</a><a href="#about">About</a><a href="#faq">FAQs</a>
          </nav>
          <a className="underlined-link" href="#top">Back to top ↑</a>
        </div>
        <div className="footer-bottom page-grid">
          <p>© 2026 Hummingbirds Global Services (Pvt) Ltd</p>
          <p>Fully online consultancy · <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        </div>
      </footer>
      <VisaAssistant />
    </div>
  )
}
