import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Bell, BusFront, Check, ChevronDown,
  CircleAlert, Clock3, Crosshair, Gauge, GraduationCap, LockKeyhole, MapPin,
  Menu, MessageCircle, Navigation, Play, Radio, Route, Shield, ShieldCheck,
  Sparkles, Users, X, Zap,
} from 'lucide-react'

const VIDEO_URL = '' // Add your licensed MP4 URL here. The poster + gradient fallback work without it.
const POSTER = 'https://images.unsplash.com/photo-1501706362039-c06b2d715385?auto=format&fit=crop&w=2200&q=85'

const featureItems = [
  { icon: Navigation, title: 'Live GPS visibility', text: 'A clear view of vehicle locations and trip progress in one connected workspace.' },
  { icon: Route, title: 'AI route intelligence', text: 'Plan efficient routes around school schedules, stops, and changing road conditions.' },
  { icon: Clock3, title: 'Predictive ETAs', text: 'Give families useful arrival estimates and reduce the guesswork around pickup.' },
  { icon: Crosshair, title: 'Smart pickup checks', text: 'Design safer handoffs with configurable student pickup and drop-off workflows.' },
  { icon: ShieldCheck, title: 'Driver verification', text: 'Keep driver credentials and assigned vehicle information organised and visible.' },
  { icon: Bell, title: 'Useful notifications', text: 'Send timely trip updates to the right people, without unnecessary noise.' },
  { icon: CircleAlert, title: 'Emergency workflows', text: 'Make escalation paths easier to find when a journey needs attention.' },
  { icon: Gauge, title: 'Fleet operations', text: 'Bring vehicles, schedules, routes, and operational context together.' },
]
const floatingCards = [
  { icon: Radio, title: 'Live Bus Tracking', sub: 'Fleet visibility', cls: 'float-one', top: '12%', left: '2%' },
  { icon: ShieldCheck, title: 'Student Safety', sub: 'Safety-first workflows', cls: 'float-two', top: '55%', left: '4%' },
  { icon: Clock3, title: 'Arrival Prediction', sub: 'Smarter ETAs', cls: 'float-three', top: '8%', right: '3%' },
  { icon: LockKeyhole, title: 'Driver Verification', sub: 'Trusted operations', cls: 'float-four', top: '52%', right: '2%' },
  { icon: Sparkles, title: 'AI Intelligence', sub: 'Decisions, made clearer', cls: 'float-five', bottom: '1%', left: '42%' },
]
const plans = [
  { name: 'Starter', desc: 'A clear starting point for smaller school fleets.', price: 'Illustrative', features: ['Core fleet overview', 'Route & stop organisation', 'Trip status workspace', 'Email support'] },
  { name: 'Growth', desc: 'More visibility for growing school operations.', price: 'Illustrative', featured: true, features: ['Everything in Starter', 'Advanced route planning', 'Configurable notifications', 'Family communication tools', 'Priority support'] },
  { name: 'Enterprise', desc: 'Flexible workflows for complex transport networks.', price: 'Let’s talk', features: ['Everything in Growth', 'Multi-campus operations', 'Custom integrations', 'Dedicated onboarding', 'Role-based administration'] },
]
const demoTestimonials = [
  { quote: 'A calmer way to coordinate the moving parts of school transport.', name: 'School Operations Lead', role: 'Demo testimonial · illustrative' },
  { quote: 'The experience makes trip information feel clear and accessible.', name: 'Parent Experience Team', role: 'Demo testimonial · illustrative' },
  { quote: 'One connected view helps teams spend less time chasing updates.', name: 'Transport Administrator', role: 'Demo testimonial · illustrative' },
]

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduce ? 0 : 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 24); window.addEventListener('scroll', onScroll); return () => window.removeEventListener('scroll', onScroll) }, [])
  const links = [['Home', '#home'], ['Features', '#features'], ['How It Works', '#how-it-works'], ['For Schools', '#schools'], ['Pricing', '#pricing']]
  return <header className={`nav-shell ${scrolled ? 'nav-scrolled' : ''}`}><nav className="nav-inner">
    <a href="#home" className="brand" aria-label="SMARTROUTE AI home"><span className="brand-mark"><Route size={19} /></span><span>SMARTROUTE<span className="brand-ai"> AI</span><small>SMART SCHOOL MOBILITY</small></span></a>
    <div className="nav-links">{links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</div>
    <div className="nav-actions"><a className="login-link" href="#footer">Login</a><a className="nav-cta" href="#contact">Get Started <ArrowUpRight size={15} /></a></div>
    <button className="mobile-menu" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
  </nav>{menuOpen && <div className="mobile-nav">{links.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<a href="#footer" onClick={() => setMenuOpen(false)}>Login</a><a href="#contact" className="mobile-nav-cta" onClick={() => setMenuOpen(false)}>Get Started <ArrowUpRight size={15}/></a></div>}</header>
}

function FloatingCard({ item, index }: { item: typeof floatingCards[number]; index: number }) {
  const Icon = item.icon
  return <motion.div className={`float-card ${item.cls}`} style={{ top: item.top, left: item.left, right: item.right, bottom: item.bottom }} initial={{ opacity: 0, scale: .86 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .45 + index * .12, duration: .7 }}>
    <span className="float-icon"><Icon size={17}/></span><span><strong>{item.title}</strong><small>{item.sub}</small></span><span className="float-dot" />
  </motion.div>
}

function Hero() {
  const reduce = useReducedMotion()
  return <section className="hero" id="home">
    <div className="hero-media" aria-hidden="true"><div className="hero-fallback" style={{ backgroundImage: `url(${POSTER})` }} />{VIDEO_URL && <video className="hero-video" autoPlay muted loop playsInline poster={POSTER} preload="none"><source src={VIDEO_URL} type="video/mp4" /></video>}<div className="hero-overlay" /></div>
    <div className="hero-grid" /><div className="hero-glow glow-a" /><div className="hero-glow glow-b" />
    <div className="hero-content">
      <motion.div className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}><span className="eyebrow-pulse"/><span>AI-POWERED SCHOOL MOBILITY</span><span className="eyebrow-line"/></motion.div>
      <motion.h1 initial={reduce ? false : { opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .25 }}>Every School Journey,<br/><span className="gradient-text">Smarter &amp; Safer.</span></motion.h1>
      <motion.p className="hero-copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .55 }}>A more connected way to move students. Bring routes, fleet visibility, and safety workflows together in one intelligent platform.</motion.p>
      <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .7 }}><a href="#features" className="button-primary">Explore Platform <ArrowUpRight size={17}/></a><a href="#demo" className="button-ghost"><span className="play-icon"><Play size={13} fill="currentColor"/></span> Watch Live Demo</a></motion.div>
      <motion.div className="hero-proof" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .95 }}><span className="proof-avatars"><i> S </i><i> P </i><i> T </i></span><span>Designed for schools, families &amp; transport teams</span><span className="proof-separator"/><span className="proof-status"><span/> Platform concept preview</span></motion.div>
    </div>
    <div className="float-layer" aria-hidden="true">{floatingCards.map((item, i) => <FloatingCard key={item.title} item={item} index={i}/>)}</div>
    <div className="hero-bottom"><span>BUILT AROUND EVERY JOURNEY</span><a href="#how-it-works">SCROLL TO EXPLORE <ArrowDownRight size={14}/></a></div>
  </section>
}

function SectionHeading({ kicker, title, text, center = false }: { kicker: string; title: React.ReactNode; text: string; center?: boolean }) {
  return <div className={`section-heading ${center ? 'text-center' : ''}`}><div className="section-kicker"><span/>{kicker}</div><h2>{title}</h2><p>{text}</p></div>
}

function HowItWorks() {
  const steps = [{ n: '01', icon: BusFront, title: 'Connect', text: 'Bring your school, fleet, routes, and people into one organised mobility workspace.' }, { n: '02', icon: MapPin, title: 'Track', text: 'Follow trip progress and surface useful journey context for your transport team.' }, { n: '03', icon: Shield, title: 'Protect', text: 'Support safer handoffs with verification, notifications, and clear escalation workflows.' }]
  return <section className="section how-section" id="how-it-works"><div className="section-wrap"><Reveal><SectionHeading kicker="HOW IT WORKS" title={<>Three steps. <span className="gradient-text">One smarter journey.</span></>} text="A connected experience that helps every stakeholder know what is happening, and what comes next." center/></Reveal><div className="steps-grid">{steps.map((s, i) => { const Icon = s.icon; return <Reveal key={s.n} delay={i * .12}><article className="step-card"><div className="step-top"><span>{s.n} / 03</span><span className="step-icon"><Icon size={20}/></span></div><h3>{s.title}</h3><p>{s.text}</p><div className="step-line"><span/></div></article></Reveal> })}</div></div></section>
}

function Features() {
  return <section className="section features-section" id="features"><div className="section-wrap"><div className="features-intro"><Reveal><SectionHeading kicker="THE PLATFORM" title={<>Everything in sync.<br/><span className="gradient-text">Nothing left to guess.</span></>} text="Purposeful tools for the everyday complexity of school transportation."/></Reveal><Reveal delay={.12}><div className="feature-note"><Sparkles size={18}/><span><b>One intelligent workspace</b><small>Designed to connect the people, vehicles, and decisions behind every school trip.</small></span></div></Reveal></div><div className="feature-grid">{featureItems.map((f, i) => { const Icon = f.icon; return <Reveal key={f.title} delay={(i % 4) * .06}><article className="feature-card"><div className="feature-icon"><Icon size={19}/></div><h3>{f.title}</h3><p>{f.text}</p><span className="feature-arrow"><ArrowUpRight size={16}/></span></article></Reveal> })}</div></div></section>
}

function Safety() {
  return <section className="section safety-section" id="schools"><div className="safety-orb orb-one"/><div className="safety-orb orb-two"/><div className="section-wrap safety-layout"><Reveal><div className="safety-visual"><div className="safety-ring ring-one"/><div className="safety-ring ring-two"/><div className="safety-core"><ShieldCheck size={49}/><span>SAFETY<br/>BY DESIGN</span></div><div className="safety-chip chip-top"><Check size={13}/> Verified workflow</div><div className="safety-chip chip-left"><LockKeyhole size={13}/> Access controls</div><div className="safety-chip chip-right"><Bell size={13}/> Timely alerts</div><div className="safety-caption">A connected safety experience</div></div></Reveal><Reveal delay={.12}><div className="safety-copy"><div className="section-kicker"><span/> SAFETY FIRST, ALWAYS</div><h2>Safety Isn't an Option.<br/><span className="gradient-text">It's Our Priority.</span></h2><p>School mobility deserves more than a map. SMARTROUTE AI is designed around thoughtful verification, clear communication, and workflows that help teams respond with confidence.</p><ul className="safety-list"><li><span><Check size={14}/></span> Clear pickup and drop-off workflows</li><li><span><Check size={14}/></span> Driver and vehicle information in context</li><li><span><Check size={14}/></span> Configurable alerts and escalation paths</li></ul><a href="#contact" className="text-link">Explore safety workflows <ArrowRight size={16}/></a><small className="disclaimer">Concept preview only. No live student, vehicle, or GPS data is connected.</small></div></Reveal></div></section>
}

function Pricing() {
  return <section className="section pricing-section" id="pricing"><div className="section-wrap"><Reveal><SectionHeading kicker="SIMPLE, FLEXIBLE PLANS" title={<>The right fit for <span className="gradient-text">your fleet.</span></>} text="A preview of how plans could scale with your school transport operations." center/></Reveal><div className="pricing-grid">{plans.map((p, i) => <Reveal key={p.name} delay={i * .1}><article className={`price-card ${p.featured ? 'price-featured' : ''}`}>{p.featured && <div className="popular-label">MOST FLEXIBLE</div>}<div className="price-head"><span>{p.name}</span><span className="price-icon"><ArrowUpRight size={17}/></span></div><p>{p.desc}</p><div className="price-value">{p.price}</div><div className="price-sub">Illustrative placeholder · not a live offer</div><a href="#contact" className={p.featured ? 'button-primary price-button' : 'button-outline price-button'}>Talk to our team <ArrowRight size={15}/></a><div className="price-divider"/><ul>{p.features.map(f => <li key={f}><Check size={15}/>{f}</li>)}</ul></article></Reveal>)}</div><p className="pricing-disclaimer">All plan names and pricing labels are illustrative placeholders for product design purposes only.</p></div></section>
}

function Testimonials() {
  return <section className="section testimonial-section" id="demo"><div className="section-wrap"><Reveal><div className="testimonial-top"><SectionHeading kicker="A BETTER EVERYDAY" title={<>Designed for the people<br/>behind <span className="gradient-text">every journey.</span></>} text="A glimpse of the experience SMARTROUTE AI aims to create."/><span className="demo-tag">DEMO CONTENT · NOT REAL CUSTOMER REVIEWS</span></div></Reveal><div className="testimonial-grid">{demoTestimonials.map((t, i) => <Reveal key={t.name} delay={i * .1}><article className="quote-card"><div className="quote-mark">“</div><p>{t.quote}</p><div className="quote-person"><span className="quote-avatar">{t.name.charAt(0)}</span><span><b>{t.name}</b><small>{t.role}</small></span></div></article></Reveal>)}</div></div></section>
}

function CTA() {
  return <section className="cta-section" id="contact"><div className="cta-grid"/><div className="cta-glow"/><div className="cta-inner"><Reveal><div className="section-kicker"><span/> THE ROAD AHEAD STARTS HERE</div><h2>Make every journey<br/><span className="gradient-text">count.</span></h2><p>See how a more connected approach to school mobility could work for your community.</p><a className="button-primary" href="mailto:hello@smartroute.example?subject=SMARTROUTE%20AI%20demo%20enquiry">Request a product walkthrough <ArrowUpRight size={17}/></a><small>Concept enquiry link · replace with your official contact address</small></Reveal></div></section>
}

function Footer() {
  return <footer className="footer" id="footer"><div className="footer-main"><div className="footer-brand"><a href="#home" className="brand"><span className="brand-mark"><Route size={19}/></span><span>SMARTROUTE<span className="brand-ai"> AI</span><small>SMART SCHOOL MOBILITY</small></span></a><p>Every School Journey,<br/>Smarter &amp; Safer.</p></div><div className="footer-col"><b>Platform</b><a href="#features">Features</a><a href="#how-it-works">How it works</a><a href="#schools">For schools</a><a href="#pricing">Pricing</a></div><div className="footer-col"><b>Explore</b><a href="#demo">Demo experience</a><a href="#contact">Contact</a><a href="#home">Back to top ↑</a></div><div className="footer-contact"><span className="footer-status"><i/> PRODUCT CONCEPT</span><h4>School mobility,<br/>moving forward.</h4><a href="mailto:hello@smartroute.example">hello@smartroute.example <ArrowUpRight size={14}/></a></div></div><div className="footer-bottom"><span>© 2026 SMARTROUTE AI. Concept landing page.</span><span>Designed for safer, smarter school journeys.</span><span>Privacy&nbsp;&nbsp; · &nbsp;&nbsp;Terms</span></div></footer>
}

function Assistant() {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState<string[]>([])
  const suggestions = ['How does it work?', 'What safety tools are included?', 'Can I book a demo?']
  const reply = (value: string) => { if (!value.trim()) return; setSent(v => [...v, value.trim()]); setMessage('') }
  return <><button className="assistant-launch" onClick={() => setOpen(v => !v)} aria-label={open ? 'Close AI assistant' : 'Open AI assistant'}>{open ? <X size={21}/> : <><span className="assistant-pulse"/><Sparkles size={21}/></>}</button><AnimatePresence>{open && <motion.aside className="chat-panel" initial={{ opacity: 0, y: 18, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .97 }} transition={{ duration: .22 }}><div className="chat-head"><span className="chat-avatar"><Sparkles size={17}/></span><span><b>Route AI Assistant</b><small><i/> Sample assistant · simulated</small></span><button onClick={() => setOpen(false)} aria-label="Close chat"><X size={17}/></button></div><div className="chat-body"><div className="chat-date">SAMPLE CONVERSATION</div><div className="chat-bubble bot">Hey there! 👋 I'm the SMARTROUTE AI demo assistant. What would you like to explore?</div>{sent.map((s, i) => <div key={`${s}-${i}`}><div className="chat-bubble user">{s}</div><div className="chat-bubble bot">Thanks for asking! This is a sample response. SMARTROUTE AI is a concept platform, so live product capabilities and integrations would be confirmed during a walkthrough.</div></div>)}<div className="suggestions">{suggestions.map(s => <button key={s} onClick={() => reply(s)}>{s} <ArrowUpRight size={12}/></button>)}</div></div><form className="chat-input" onSubmit={e => { e.preventDefault(); reply(message) }}><input value={message} onChange={e => setMessage(e.target.value)} placeholder="Ask a sample question…"/><button type="submit" aria-label="Send message"><ArrowUpRight size={17}/></button></form></motion.aside>}</AnimatePresence></>
}

export default function App() {
  return <div className="app-shell"><Navbar/><main><Hero/><HowItWorks/><Features/><Safety/><Pricing/><Testimonials/><CTA/></main><Footer/><Assistant/></div>
}
