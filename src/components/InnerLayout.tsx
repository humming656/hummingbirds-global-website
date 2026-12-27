import { useEffect, useState, type ReactNode } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { CONTACT_EMAIL, createGmailLink } from '../lib/contact'
import PwaInstall from './PwaInstall'
import '../App.css'
import '../inner-pages.css'

export function GmailCta({ subject, body, label = 'Start a general enquiry', dark = false }: { subject: string; body: string; label?: string; dark?: boolean }) {
  return (
    <a className={`button ${dark ? 'button-dark' : 'button-primary'}`} href={createGmailLink(subject, body)} target="_blank" rel="noreferrer">
      <span>{label}</span><ArrowUpRight size={20} />
    </a>
  )
}

export default function InnerLayout({ children, title, description }: { children: ReactNode; title: string; description: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const fullTitle = `${title} | Hummingbirds Global Services`
    const canonical = `https://www.hummingbirdsglobal.org${location.pathname}`
    document.title = fullTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', fullTitle)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonical)
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', fullTitle)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description)
  }, [title, description, location.pathname])

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])

  return (
    <div className="inner-page">
      <a className="skip-link" href="#inner-main">Skip to content</a>
      <header className="inner-header">
        <div className="nav-shell">
          <Link className="brand" to="/" aria-label="Hummingbirds Global Services home">
            <img className="brand-mark brand-crest" src="/brand/hummingbirds-crest.webp" alt="" />
            <span className="brand-copy"><strong>Hummingbirds</strong><span>Global Services (Pvt) Ltd</span></span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link to="/case-studies">Case notes</Link>
            <Link to="/guides">Guides</Link>
            <a href="/#businesses">Businesses</a>
            <a href="/#services">Visa services</a>
          </nav>
          <a className="nav-cta" href="/#enquiry">Start an enquiry <ArrowUpRight size={17} /></a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="inner-mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
          {menuOpen && (
            <nav id="inner-mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
              <Link to="/case-studies" onClick={() => setMenuOpen(false)}>Case notes</Link>
              <Link to="/guides" onClick={() => setMenuOpen(false)}>Guides</Link>
              <a href="/#businesses" onClick={() => setMenuOpen(false)}>Businesses</a>
              <a href="/#services" onClick={() => setMenuOpen(false)}>Visa services</a>
              <a href="/#enquiry" onClick={() => setMenuOpen(false)}>Start an enquiry <ArrowUpRight size={18} /></a>
              <PwaInstall />
            </nav>
          )}
        </div>
      </header>
      <main id="inner-main">{children}</main>
      <footer className="site-footer inner-footer">
        <div className="footer-main page-grid">
          <Link className="brand" to="/" aria-label="Hummingbirds Global Services home">
            <img className="brand-mark brand-crest" src="/brand/hummingbirds-crest.webp" alt="" />
            <span className="brand-copy"><strong>Hummingbirds</strong><span>Global Services (Pvt) Ltd</span></span>
          </Link>
          <nav aria-label="Footer navigation">
            <a href="/#businesses">Businesses</a><Link to="/case-studies">Case notes</Link><Link to="/guides">Guides</Link><a href="/#faq">FAQs</a>
          </nav>
          <Link className="underlined-link" to="/">Back to home ↑</Link>
        </div>
        <div className="footer-bottom page-grid">
          <p>© 2026 Hummingbirds Global Services (Pvt) Ltd</p>
          <p>Multi-business services · <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        </div>
      </footer>
    </div>
  )
}
