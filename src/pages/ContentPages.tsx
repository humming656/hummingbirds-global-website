import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ExternalLink, FileText, MapPin } from 'lucide-react'
import { Link, useParams } from 'react-router'
import InnerLayout, { GmailCta } from '../components/InnerLayout'
import Reveal from '../components/Reveal'
import { caseNotes, destinationPages, guides, servicePages } from '../content/siteContent'

function Hero({ eyebrow, title, summary, image, alt }: { eyebrow: string; title: string; summary: string; image?: string; alt?: string }) {
  return (
    <section className={`inner-hero ${image ? 'inner-hero-with-image' : ''}`}>
      <div className="inner-hero-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display-heading inner-hero-title">{title}</h1>
        <p>{summary}</p>
      </div>
      {image && <div className="inner-hero-image"><img src={image} alt={alt ?? ''} /></div>}
    </section>
  )
}

function BottomCta({ title, text, subject, body }: { title: string; text: string; subject: string; body: string }) {
  return (
    <Reveal className="inner-bottom-cta">
      <p className="eyebrow">Your next move</p>
      <h2>{title}</h2>
      <p>{text}</p>
      <GmailCta subject={subject} body={body} />
    </Reveal>
  )
}

function ExploreLinks({ current }: { current?: string }) {
  return (
    <nav className="explore-links" aria-label="Explore other business services">
      <span>Explore our businesses</span>
      <div>{servicePages.filter((service) => service.slug !== current).map((service) => <Link key={service.slug} to={`/services/${service.slug}`}>{service.shortTitle}<ArrowUpRight size={15} /></Link>)}</div>
    </nav>
  )
}

export function ServicePage() {
  const { slug } = useParams()
  const service = servicePages.find((item) => item.slug === slug)
  if (!service) return <NotFoundPage />

  return (
    <InnerLayout title={service.title} description={service.summary}>
      <Hero eyebrow={service.eyebrow} title={service.title} summary={service.summary} image={service.image} alt={service.alt} />
      <section className="inner-content-grid">
        <Reveal className="inner-main-column">
          <p className="eyebrow">What we can coordinate</p>
          <h2>Practical support.<br />Clear next steps.</h2>
          <div className="deliverable-grid">{service.deliverables.map((item, index) => <div key={item}><span>0{index + 1}</span><p>{item}</p></div>)}</div>
        </Reveal>
        <Reveal className="inner-side-note" delay={100}><FileText size={27} /><p>{service.note}</p></Reveal>
      </section>
      <section className="inner-process">
        <p className="eyebrow">How it works</p>
        <div className="inner-step-grid">{service.steps.map((step, index) => <Reveal key={step.title} delay={index * 80} className="inner-step"><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></Reveal>)}</div>
      </section>
      <section className="inner-faq">
        <p className="eyebrow">Before you enquire</p>
        {service.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<ArrowUpRight size={18} /></summary><p>{faq.answer}</p></details>)}
      </section>
      <BottomCta title={`Discuss ${service.shortTitle.toLowerCase()} with us.`} text="Share your requirement and we will review the next step with you." subject={service.emailSubject} body={service.emailBody} />
      <ExploreLinks current={service.slug} />
    </InnerLayout>
  )
}

export function DestinationPage() {
  const { slug } = useParams()
  const destination = destinationPages.find((item) => item.slug === slug)
  if (!destination) return <NotFoundPage />

  return (
    <InnerLayout title={`${destination.country} visa guide`} description={destination.summary}>
      <Hero eyebrow={`${destination.city} · ${destination.code} · Planning guide`} title={`${destination.country}.`} summary={destination.summary} image={destination.image} alt={destination.alt} />
      <section className="destination-focus">
        <Reveal><p className="eyebrow">Build the case around</p><h2>Purpose first.<br />Evidence second.</h2></Reveal>
        <div className="focus-list">{destination.focus.map((item, index) => <Reveal key={item} delay={index * 60}><MapPin size={19} /><span>{item}</span></Reveal>)}</div>
      </section>
      <section className="destination-document-grid">
        <Reveal className="document-column">
          <p className="eyebrow">Evidence to organise</p>
          <h2>A coherent file.</h2>
          <ul>{destination.documents.map((item) => <li key={item}><Check size={18} />{item}</li>)}</ul>
        </Reveal>
        <Reveal className="mistake-column" delay={100}>
          <p className="eyebrow">Avoidable problems</p>
          <h2>Check twice.</h2>
          <ul>{destination.mistakes.map((item) => <li key={item}><span>×</span>{item}</li>)}</ul>
        </Reveal>
      </section>
      <Reveal className="official-guidance">
        <div><p className="eyebrow">Current requirements</p><h2>Always verify the official route.</h2><p>This is general planning information, not immigration advice. Requirements, forms and eligibility can change.</p></div>
        <a className="button button-dark" href={destination.officialUrl} target="_blank" rel="noreferrer">{destination.officialLabel}<ExternalLink size={18} /></a>
      </Reveal>
      <BottomCta title={`Planning ${destination.country}?`} text="Tell us your visa type, timeline and current situation so we can review your file structure." subject={`${destination.country} visa enquiry — website`} body={`Name:\n\nDestination: ${destination.country}\n\nVisa type: Visit / Student / Work / File review\n\nTimeline:\n\nCurrent situation:\n`} />
      <nav className="destination-switcher" aria-label="Other destination guides"><span>Other destinations</span><div>{destinationPages.filter((item) => item.slug !== destination.slug).map((item) => <Link key={item.slug} to={`/destinations/${item.slug}`}>{item.country}<ArrowUpRight size={14} /></Link>)}</div></nav>
    </InnerLayout>
  )
}

export function GuidesPage() {
  return (
    <InnerLayout title="Visa guides" description="Practical guides for visit, student and work visa file preparation from Hummingbirds Global Services.">
      <Hero eyebrow="Practical visa guidance" title="Read before you prepare." summary="Straightforward guides to help you organise a clearer, more consistent application file." />
      <section className="guide-library">
        {guides.map((guide, index) => (
          <Reveal key={guide.slug} delay={index * 80} className="library-card">
            <p className="eyebrow">{guide.category} · {guide.readTime}</p>
            <h2>{guide.title}</h2>
            <p>{guide.summary}</p>
            <Link to={`/guides/${guide.slug}`}>Read the guide<ArrowRight size={19} /></Link>
          </Reveal>
        ))}
      </section>
      <BottomCta title="Prefer a case-specific review?" text="A guide can help you prepare, but your documents and circumstances still need individual attention." subject="Visa guide follow-up — website" body="Name:\n\nGuide or visa type:\n\nDestination:\n\nMy question:\n" />
    </InnerLayout>
  )
}

export function GuidePage() {
  const { slug } = useParams()
  const guide = guides.find((item) => item.slug === slug)
  if (!guide) return <NotFoundPage />

  return (
    <InnerLayout title={guide.title} description={guide.summary}>
      <article className="guide-article">
        <Link className="back-link" to="/guides"><ArrowLeft size={16} /> All guides</Link>
        <Hero eyebrow={`${guide.category} · ${guide.readTime}`} title={guide.title} summary={guide.summary} />
        <div className="guide-body">
          {guide.sections.map((section, index) => (
            <Reveal key={section.heading} className="guide-section" delay={index * 60}>
              <span className="guide-section-number">0{index + 1}</span>
              <h2>{section.heading}</h2>
              {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}><Check size={18} />{bullet}</li>)}</ul>}
            </Reveal>
          ))}
        </div>
      </article>
      <BottomCta title="Have questions about your own file?" text="Share your destination and current documents for an online case review." subject="Visa file review — website" body="Name:\n\nDestination:\n\nVisa type:\n\nCurrent documents and concerns:\n" />
    </InnerLayout>
  )
}

export function CaseStudiesPage() {
  return (
    <InnerLayout title="Case notes" description="Anonymised case notes showing real visa coordination and digital project work by Hummingbirds Global Services.">
      <Hero eyebrow="Real work · No exaggerated outcomes" title="Proof, without the promises." summary="Selected case notes describing the work performed and the actual step completed. Client identities and file numbers are kept private." />
      <section className="case-note-list">
        {caseNotes.map((note, index) => (
          <Reveal key={note.title} className="case-note" delay={index * 80}>
            <div className="case-note-heading"><p className="eyebrow">{note.tag}</p><h2>{note.title}</h2><p>{note.context}</p></div>
            <div className="case-note-work"><p className="eyebrow">Work completed</p><ul>{note.work.map((item) => <li key={item}><Check size={18} />{item}</li>)}</ul></div>
            <div className="case-note-result"><p className="eyebrow">Actual outcome</p><p>{note.result}</p></div>
          </Reveal>
        ))}
      </section>
      <BottomCta title="Bring us the real requirement." text="Every case starts with the actual documents, constraints and next useful step—not a promised result." subject="General enquiry — website" body="Name:\n\nBusiness area:\n\nDestination or project:\n\nWhat I would like to discuss:\n" />
    </InnerLayout>
  )
}

export function NotFoundPage() {
  return (
    <InnerLayout title="Page not found" description="The requested page could not be found.">
      <section className="not-found-inner"><p className="eyebrow">404 · Wrong turn</p><h1 className="display-heading">This page<br />moved on.</h1><p>Return to the website or explore our current guides.</p><div><Link className="button button-primary" to="/">Back to home<ArrowRight size={19} /></Link><Link className="underlined-link" to="/guides">Browse guides</Link></div></section>
    </InnerLayout>
  )
}
