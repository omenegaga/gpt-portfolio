import { useEffect, useState, type FormEvent } from 'react'
import { ArrowDown, ArrowUpRight, Check, Menu, X, Plus, Minus } from 'lucide-react'
import { faqs, projects, services, steps } from './data'

const email = 'omeneowen@gmail.com'
const whatsapp = 'https://wa.me/2348132877302'
const navItems = [['Home', '#home'], ['Work', '#work'], ['How It Works', '#process'], ['Services', '#services'], ['About', '#about'], ['Contact', '#contact']]

function CTA({ children = 'Get My Website Sample', href = '#contact', kind = 'solid' }: { children?: string; href?: string; kind?: 'solid' | 'outline' | 'quiet' }) {
  return <a className={`button button-${kind}`} href={href}>{children}<ArrowUpRight size={16} aria-hidden="true" /></a>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [sending, setSending] = useState(false)
  const [formStatus, setFormStatus] = useState('')

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 18)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    const items = document.querySelectorAll('.section-intro, .project-card, .benefit, .process-step, .service-item, .about-grid, .why-item, .faq-item, .form-shell')
    items.forEach((item) => item.classList.add('rise'))
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
    }), { threshold: 0.08 })
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (sending) return
    const form = new FormData(event.currentTarget)
    const subject = `Website sample request — ${String(form.get('businessName') || form.get('name'))}`
    const body = [
      `Name: ${form.get('name')}`,
      `Email: ${form.get('email')}`,
      `WhatsApp: ${form.get('phone')}`,
      `Business: ${form.get('businessName') || 'Not provided'}`,
      `Website type: ${form.get('websiteType')}`,
      '',
      'About the business and project:',
      String(form.get('projectDetails')),
    ].join('\n')
    setSending(true)
    setFormStatus('Your email app should open with your project details ready. The message is not sent automatically.')
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.setTimeout(() => setSending(false), 2500)
  }

  return <>
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header-inner">
        <a className="brand" href="#home" aria-label="Owen Omene home">OWEN<span>.</span></a>
        <button className="menu-toggle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">{navItems.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}<CTA kind="outline">Get a Sample</CTA></nav>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-glow" />
        <div className="hero-inner page-width">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span className="live-dot" /> HELLO, I’M OWEN OMENE.</p>
            <h1>See your website<br />before you <span>pay for it.</span></h1>
            <p className="hero-description">I build a sample of the website you want, based on your business and requirements. See the design firsthand. If you love it, hire me to complete the project.</p>
            <div className="hero-actions"><CTA /> <a className="text-cta" href="#work">Explore my work <ArrowDown size={15} /></a></div>
            <p className="hero-reassurance"><Check size={15} /> No initial deposit to view your sample <span /> No obligation to proceed</p>
          </div>
          <div className="hero-portrait" aria-label="Monochrome portrait of Owen Omene">
            <div className="portrait-light" />
            <img src="/owen-hero.jpg" alt="Owen Omene in a monochrome studio portrait" fetchPriority="high" />
            <div className="portrait-shade" />
            <div className="portrait-caption"><span>OWEN OMENE</span><span>WEB DEVELOPER · WEBSITE DESIGNER</span></div>
          </div>
          <div className="hero-note"><span>01 / 06</span><span>A MORE CONFIDENT WAY TO GET YOUR WEBSITE BUILT</span></div>
        </div>
      </section>

      <section className="credibility-strip" aria-label="Website types"><div className="page-width cred-inner"><span className="cred-label">WHAT I BUILD</span>{['Business websites', 'E-commerce stores', 'Landing pages', 'Custom digital experiences'].map((item, i) => <span className="cred-item" key={item}><i>{String(i + 1).padStart(2, '0')}</i>{item}</span>)}</div></section>

      <section className="work-section section-light section-space" id="work">
        <div className="page-width">
          <div className="section-intro"><div><p className="eyebrow"><span className="eyebrow-mark">/</span> A LOOK AT WHAT I CAN BUILD</p><h2>Don’t just take<br />my <span>word for it.</span></h2></div><div className="intro-aside"><p>Explore websites I’ve designed and developed for different businesses and industries. Each one shows how thoughtful design and useful functionality can make a business feel at home online.</p><span className="aside-index">SELECTED WORK · 2026</span></div></div>
          <div className="projects-grid">{projects.map((project) => <article className="project-card" key={project.number}>
            <a className="project-visual" href={project.url} target="_blank" rel="noreferrer" aria-label={`View ${project.name} website in a new tab`}><img src={project.image} alt={`${project.name} website preview`} loading="lazy" /><span className="project-number">{project.number} / 06</span><span className="project-view">View website <ArrowUpRight size={17} /></span></a>
            <div className="project-meta"><div><p className="project-category">{project.category}</p><h3>{project.name}</h3></div><a className="icon-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} website in a new tab`}><ArrowUpRight size={18} /></a></div>
            <p className="project-description">{project.description}</p>
          </article>)}</div>
          <div className="work-cta"><p>Have something similar in mind?</p><CTA kind="quiet">Let’s build yours</CTA></div>
        </div>
      </section>

      <section className="sample-section section-space" id="sample">
        <div className="page-width sample-wrap"><div className="sample-heading"><p className="eyebrow"><span className="eyebrow-mark">/</span> EXPERIENCE IT BEFORE YOU COMMIT</p><h2>Why pay for a website<br />you <span>haven’t seen?</span></h2></div><div className="sample-content"><p className="sample-lead">Hiring a developer can feel like a gamble. You explain your idea, make an initial payment and hope the final result matches what you imagined.</p><div className="sample-explain"><p>I think there’s a better way. Instead of asking you to commit based on promises, I’ll create a sample based on your business and requirements. You can see the design, explore the experience and decide whether it’s what you’re looking for.</p><p className="sample-close">If you love the sample, we can agree on scope, pricing and next steps to complete your website.</p><CTA kind="outline">Let’s create your sample</CTA></div></div><div className="benefit-grid">{[
          ['01', 'See the design first', 'Get a real visual preview of how your website could look and feel.'],
          ['02', 'Built around your business', 'Your sample is informed by your business, industry, audience and requirements.'],
          ['03', 'Make a confident decision', 'Evaluate the direction before deciding whether you want to move forward.'],
          ['04', 'No initial deposit to view it', 'You don’t need to make an initial deposit just to see the sample.'],
        ].map(([num, title, text]) => <article className="benefit" key={num}><span>{num}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight size={17} /></article>)}</div></div>
      </section>

      <section className="process-section section-space" id="process"><div className="page-width"><div className="section-intro process-intro"><div><p className="eyebrow"><span className="eyebrow-mark">/</span> SIMPLE. TRANSPARENT. NO PRESSURE.</p><h2>From your idea to a website<br />you can <span>actually see.</span></h2></div><div className="intro-aside"><p>Getting started is straightforward. You don’t need technical knowledge or a perfectly defined plan.</p><CTA kind="quiet">Start with your sample</CTA></div></div><div className="process-grid">{steps.map(([title, text], i) => <article className="process-step" key={title}><div className="step-top"><span>{String(i + 1).padStart(2, '0')}</span><span className="step-line" /></div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="services-section section-space section-light" id="services"><div className="page-width"><div className="section-intro"><div><p className="eyebrow"><span className="eyebrow-mark">/</span> WHAT I CAN BUILD FOR YOU</p><h2>Websites designed<br />to <span>do more.</span></h2></div><div className="intro-aside"><p>Whether you need a professional online presence, an online store or a focused landing page, I can help bring your idea to life.</p></div></div><div className="services-grid">{services.map(([title, text], i) => <article className="service-item" key={title}><span className="service-number">{String(i + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="service-close"><p>Not sure which type of website you need? Tell me about your business and I’ll help you figure it out.</p><CTA kind="quiet">Discuss your website</CTA></div></div></section>

      <section className="about-section section-space" id="about"><div className="page-width about-grid"><div className="about-image"><img src="/owen-original.jpg" alt="Owen Omene, web developer and website designer" loading="lazy" /><span className="about-photo-label">THE PERSON BEHIND THE PROJECTS</span></div><div className="about-copy"><p className="eyebrow"><span className="eyebrow-mark">/</span> THE PERSON BEHIND THE PROJECTS</p><h2>I’m Owen. I turn business ideas into <span>digital experiences.</span></h2><p>I’m a web developer with an interest in the intersection of design, technology and business. I enjoy taking ideas and turning them into functional websites that help businesses present themselves professionally, reach more people and serve their customers online.</p><p>Hiring someone to build your website involves trust. That’s why I let you see a sample of what I can create for your business first. My goal is to make getting a professional website built more transparent, collaborative and reassuring.</p><CTA kind="quiet">Let’s work together</CTA></div></div></section>

      <section className="why-section section-space"><div className="page-width"><div className="section-intro"><div><p className="eyebrow"><span className="eyebrow-mark">/</span> MORE THAN JUST A WEBSITE</p><h2>A process built<br />around <span>your confidence.</span></h2></div><p className="why-aside">A clear, personal process gives you room to understand the direction before the full project begins.</p></div><div className="why-grid">{[
        ['You see before you commit.', 'You don’t have to rely on descriptions or generic mockups. You can review a sample based on your business requirements.'],
        ['Your business comes first.', 'The design and functionality should reflect what you do and who you’re trying to reach.'],
        ['Design meets functionality.', 'A website should look professional, be easy to navigate and help visitors take action.'],
        ['Direct communication.', 'You work directly with the person building your website. Your ideas and feedback stay part of the process.'],
        ['A clear path to launch.', 'From the initial sample to the completed website, you’ll understand what we’re building and what happens next.'],
      ].map(([title, text], i) => <article className="why-item" key={title}><span>{String(i + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="faq-section section-space section-light" id="faq"><div className="page-width faq-layout"><div className="faq-heading"><p className="eyebrow"><span className="eyebrow-mark">/</span> GOT QUESTIONS?</p><h2>Everything you need to know before <span>getting started.</span></h2><p>Still wondering if starting with a sample is right for you?</p><CTA kind="quiet">Ask me directly</CTA></div><div className="faq-list">{faqs.map(([question, answer], i) => <article className={`faq-item ${openFaq === i ? 'faq-open' : ''}`} key={question}><h3><button className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700" type="button" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{question}</span>{openFaq === i ? <Minus size={18} /> : <Plus size={18} />}</button></h3><div className="faq-answer" hidden={openFaq !== i}><p>{answer}</p></div></article>)}</div></div></section>

      <section className="contact-section section-space" id="contact"><div className="page-width contact-layout"><div className="contact-intro"><p className="eyebrow"><span className="eyebrow-mark">/</span> YOUR NEXT WEBSITE STARTS HERE</p><h2>Let’s build something <span>worth seeing.</span></h2><p>You already have an idea of what your business needs. Let me show you what it could look like. Tell me about your business and the website you have in mind.</p><div className="contact-promises"><Check size={16} /><span>No initial deposit. No pressure.<br />Just an opportunity to see what’s possible.</span></div><a className="contact-direct" href={whatsapp} target="_blank" rel="noreferrer">Or message me directly on WhatsApp <ArrowUpRight size={15} /></a></div><div className="form-shell"><div className="form-heading"><span>LET’S GET TO KNOW YOUR PROJECT</span><h3>Tell me about your business.</h3></div><form className="contact-form" onSubmit={submit}>
        <div className="form-row"><label>Your name<input name="name" autoComplete="name" required /></label><label>Email address<input name="email" type="email" autoComplete="email" required /></label></div>
        <div className="form-row"><label>WhatsApp number<input name="phone" type="tel" autoComplete="tel" placeholder="+234 …" required /></label><label>Business name <small>Optional</small><input name="businessName" autoComplete="organization" /></label></div>
        <label>What type of website do you need?<select name="websiteType" required defaultValue=""><option value="" disabled>Select the closest fit</option><option>Business Website</option><option>E-commerce Website</option><option>Landing Page</option><option>Website Redesign</option><option>WordPress Website</option><option>Not Sure Yet</option></select></label>
        <label>Tell me about your business and what you have in mind<textarea name="projectDetails" rows={4} required /></label>
        <button className="button button-solid form-submit" type="submit" disabled={sending}>{sending ? 'Opening email…' : 'Request my website sample'}<ArrowUpRight size={16} /></button>
        <p className="form-status" aria-live="polite">{formStatus || 'Your information will only be used to understand your project and get in touch with you.'} <span>The form prepares an email draft; it does not send automatically.</span></p>
      </form></div></div></section>
    </main>

    <footer className="site-footer"><div className="page-width"><div className="footer-main"><div className="footer-brand"><a className="brand" href="#home">OWEN<span>.</span></a><p>Web Developer · Website Designer</p><p>I help businesses turn their ideas into professional digital experiences — starting with a website sample you can see before you commit.</p></div><div className="footer-nav-wrap"><p className="footer-label">EXPLORE</p><nav aria-label="Footer navigation">{navItems.map(([label, href]) => <a href={href} key={label}>{label}</a>)}<a href="#services">Services</a></nav></div><div className="footer-contact"><p className="footer-label">LET’S TALK</p><a href={`mailto:${email}`}>{email}<ArrowUpRight size={14} /></a><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={14} /></a><CTA kind="outline">Get your free website sample</CTA></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Owen Omene. All rights reserved.</span><a href="#home">Back to top ↑</a></div></div></footer>
  </>
}

export default App
