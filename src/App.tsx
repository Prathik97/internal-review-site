import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

type IndustryKey = 'pharma' | 'hospitals' | 'real-estate' | 'd2c'
type Stat = { number: string; label: string; sample?: boolean }
type UseCase = { title: string; description: string }
type Package = { name: string; tagline: string; forText: string; features: string[]; popular?: boolean }
type IndustryData = {
  key: IndustryKey
  title: string
  shortTitle: string
  subtitle: string
  eyebrow: string
  stats: Stat[]
  useCases: UseCase[]
  packages?: Package[]
  accent: string
}

const industryList = [
  { name: 'Pharma: Generic API businesses', path: '/industries/pharma', group: 'Pharma', description: 'A connected pipeline for API sales teams.' },
  { name: 'Pharma: CDMO businesses', path: '/industries/pharma', group: 'Pharma', description: 'Capture RFPs and move projects forward.' },
  { name: 'Pharma: Distributors', group: 'Pharma', description: 'Customer and channel visibility, in one place.' },
  { name: 'Hospitals', path: '/industries/hospitals', group: 'Healthcare', description: 'Turn referrals, events and enquiries into growth.' },
  { name: 'Clinics', group: 'Healthcare', description: 'Connected patient journeys for growing clinics.' },
  { name: 'Real Estate: Brokerage', path: '/industries/real-estate', group: 'Real estate', description: 'Convert more enquiries with a visible deal pipeline.' },
  { name: 'D2C & Consumer Brands', path: '/industries/d2c', group: 'Consumer', description: 'Resolve every customer conversation faster.' },
  { name: 'Insurance', group: 'Financial services', description: 'A clearer path from enquiry to policy.' },
]

const packages: Record<'pharma' | 'hospitals', Package[]> = {
  pharma: [
    {
      name: 'Connect',
      tagline: 'Bring all your enquiries, accounts and emails into one place.',
      forText: 'For API businesses moving off Excel and email.',
      features: ['Enquiry capture (commercial and new projects)', 'Account management', 'Product master setup', 'Agent and customer mapping', 'Email integration', 'Data migration from your existing files', 'Basic analytics'],
    },
    {
      name: 'Grow',
      tagline: 'Track every sample, meeting and opportunity to build your pipeline.',
      forText: 'Everything in Connect, plus:',
      popular: true,
      features: ['Sample management and tracking', 'Meeting management and planning for CPHI and other trade shows', 'Custom calendar for meetings, follow-ups and sample deadlines', 'Advanced dashboards and reports'],
    },
    {
      name: 'Accelerate',
      tagline: 'Use AI, analytics and ERP integration to close deals faster.',
      forText: 'Everything in Grow, plus:',
      features: ['3 Agentforce use cases, for example email enquiry capture, RFP capture or Agentforce Coworker for BD teams', 'Tableau analytics', 'ERP integration'],
    },
  ],
  hospitals: [
    {
      name: 'Connect',
      tagline: 'Plan, engage and track your referral network in one place.',
      forText: 'For hospitals starting to digitise field and marketing teams.',
      features: ['Visit management for field teams', 'Event management and planning (2 event types)', 'Marketing engagement with doctors and patients (Salesforce Marketing Cloud)', 'Basic analytics for events, visits and marketing'],
    },
    {
      name: 'Grow',
      tagline: 'Turn every patient call into a tracked, resolved enquiry.',
      forText: 'Everything in Connect, plus:',
      popular: true,
      features: ['Contact centre setup', 'Integration with your HIS and calling system', 'Contact centre dashboards and reports'],
    },
    {
      name: 'Accelerate',
      tagline: 'Use AI, advanced integrations and analytics to grow referrals and revenue.',
      forText: 'Everything in Grow, plus:',
      features: ['Agentforce use cases, for example WhatsApp patient enquiries or referral follow-ups', 'Advanced integrations, for example WhatsApp or other hospital systems', 'Advanced analytics for event ROI, doctor referrals and patient journeys in Tableau or Power BI', 'Other custom use cases'],
    },
  ],
}

const industries: Record<IndustryKey, IndustryData> = {
  pharma: {
    key: 'pharma',
    title: 'Pharma CRM built around how your BD team sells.',
    shortTitle: 'Pharma',
    subtitle: 'Salesforce CRM, accelerators and AI for generic API and CDMO businesses.',
    eyebrow: 'Pharma · API & CDMO',
    accent: 'Molecule',
    stats: [
      { number: 'Up to 50%', label: 'higher BD team productivity' },
      { number: '40%', label: 'faster resolution of customer queries' },
      { number: 'Up to 80%', label: 'better visibility across projects and pipeline' },
      { number: 'Up to 50%', label: 'faster decisions for leadership' },
    ],
    useCases: [
      { title: 'Sales Accelerator for Generic APIs', description: 'Go live 40% faster with a CRM pre-built for API sales teams.' },
      { title: 'Service Accelerator for Generic APIs', description: 'Track every customer query, from DMF requests to complaints, through to resolution.' },
      { title: 'Agentforce for Email', description: 'Turn customer enquiries in your inbox into Salesforce records automatically.' },
      { title: 'Meeting Management', description: 'Capture every BD meeting, follow-up and action item in one place.' },
      { title: 'RFP Capture for CDMOs', description: 'Use AI to pull RFP details straight into your pipeline, so no opportunity slips through.' },
      { title: 'Agentforce Coworker for BD Teams', description: 'Your AI teammate in Salesforce. Ask about any account, molecule or deal, and get a summary and next steps in seconds.' },
      { title: 'Self-Service Analytics', description: 'Track enquiries, projects and pipeline in Tableau or Power BI, with AI-driven insights.' },
    ],
    packages: packages.pharma,
  },
  hospitals: {
    key: 'hospitals',
    title: 'Turn every patient and referral journey into growth.',
    shortTitle: 'Hospitals',
    subtitle: 'Grow referrals and resolve patient queries faster.',
    eyebrow: 'Healthcare · Hospitals',
    accent: 'Referral',
    stats: [
      { number: 'Up to 50%', label: 'more doctor referrals' },
      { number: 'Up to 40%', label: 'higher ROI on events' },
      { number: '50%', label: 'more leads captured' },
      { number: 'Up to 60%', label: 'better visibility of leads and patient journeys' },
    ],
    useCases: [
      { title: 'Event Management & ROI', description: 'Plan events and see which ones bring in referrals and patients.' },
      { title: 'Field Visit Tracking', description: 'See where your field team goes, who they meet and what it leads to.' },
      { title: 'International Patient Journeys', description: 'Track every international patient from first enquiry to discharge.' },
      { title: 'Contact Centre Transformation', description: 'Bring your HIS, calls and WhatsApp into one view, so agents can resolve queries faster.' },
      { title: 'Referral & Event Analytics', description: 'Measure doctor referral programmes and event ROI on one dashboard.' },
    ],
    packages: packages.hospitals,
  },
  'real-estate': {
    key: 'real-estate',
    title: 'A clearer path from first enquiry to signed deal.',
    shortTitle: 'Real Estate',
    subtitle: 'Capture more leads and keep every deal moving.',
    eyebrow: 'Real Estate · Brokerage',
    accent: 'Deal',
    stats: [
      { number: '50%', label: 'more leads captured' },
      { number: '40%', label: 'shorter deal cycles' },
      { number: '75%', label: 'better visibility of the deal pipeline' },
      { number: '30%', label: 'faster site visit follow-ups', sample: true },
    ],
    useCases: [
      { title: 'Lead Capture & Routing', description: 'Capture every enquiry from portals and calls and send it to the right broker.' },
      { title: 'Site Visit Scheduling', description: 'Plan site visits and follow up automatically after each one.' },
      { title: 'Deal Pipeline Tracking', description: 'See every deal from first enquiry to signed agreement in one view.' },
      { title: 'Broker Performance Dashboard', description: 'Compare brokers, sources and conversion on one dashboard.' },
    ],
  },
  d2c: {
    key: 'd2c',
    title: 'Every customer conversation. One connected view.',
    shortTitle: 'D2C & Consumer Brands',
    subtitle: 'Contact centre CRM for D2C brands.',
    eyebrow: 'Consumer · D2C',
    accent: 'Conversation',
    stats: [
      { number: '50%', label: 'faster resolution of customer complaints' },
      { number: '50%', label: 'faster call logging by contact centre agents' },
      { number: '60%', label: 'more new customer leads captured from inbound calls' },
      { number: '35%', label: 'fewer repeat calls from the same customer', sample: true },
    ],
    useCases: [
      { title: 'Complaint Management', description: 'Log, assign and resolve every customer complaint with a clear owner.' },
      { title: 'One-Click Call Logging', description: 'Agents log a call in seconds, with the customer history already on screen.' },
      { title: 'Inbound Call to Lead', description: 'Turn first-time callers into tracked leads without extra typing.' },
      { title: 'WhatsApp and Call Together', description: 'See calls and WhatsApp chats for one customer in a single timeline.' },
    ],
  },
}

const reviews = [
  { quote: '“Our BD team finally sees every enquiry in one place.”', title: 'Head of Business Development', company: 'Sample API Company', industry: 'Pharma' },
  { quote: '“Patient calls are tracked and resolved without chasing.”', title: 'Head of Marketing', company: 'Sample Hospital', industry: 'Hospitals' },
  { quote: '“We know which events actually bring in referrals.”', title: 'Director', company: 'Sample Hospital Group', industry: 'Hospitals' },
]

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    down: <path d="m6 9 6 6 6-6"/>,
    close: <><path d="m6 6 12 12"/><path d="m18 6-12 12"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    spark: <><path d="m12 3 1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3Z"/><path d="m19 16 .7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7L19 16Z"/></>,
    external: <><path d="M15 4h5v5"/><path d="m10 14 10-10"/><path d="M20 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h6"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7A2 2 0 0 1 22 16.9Z"/>,
    location: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    linkedin: <><rect x="4" y="9" width="4" height="11"/><path d="M6 6v.01M12 20v-6a4 4 0 0 1 8 0v6M12 10v10"/></>,
    layers: <><path d="m3 8 9-5 9 5-9 5-9-5Zm0 5 9 5 9-5M3 18l9 5 9-5"/></>,
    chat: <path d="M21 11a8 8 0 0 1-8 8H4l2-4a8 8 0 1 1 15-4Z"/>,
    connect: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/><path d="M10 7h4a3 3 0 0 1 3 3v4M7 10v4a3 3 0 0 0 3 3h4"/></>,
    home: <><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></>,
    services: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/></>,
    industries: <><path d="M3 21h18M5 21V8l7-5 7 5v13"/><path d="M9 12h2m2 0h2M9 16h2m2 0h2"/></>,
    about: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    trend: <><path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>,
    users: <><circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a7 7 0 0 1 4 6"/></>,
    image: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m3 17 5-4 4 3 4-5 5 5"/></>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function Logo({ light = false }: { light?: boolean }) {
  return <div className={`logo ${light ? 'logo-light' : ''}`}><span className="logo-mark"><i/><i/><i/></span><span>Schrander<span>Solutions</span></span></div>
}

function useRoute() {
  const [path, setPath] = useState(() => window.location.pathname || '/')
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  const navigate = (to: string) => {
    if (to === path) window.scrollTo({ top: 0, behavior: 'smooth' })
    else {
      window.history.pushState({}, '', to)
      setPath(window.location.pathname)
      requestAnimationFrame(() => {
        const target = window.location.hash.slice(1)
        if (target) document.getElementById(target)?.scrollIntoView()
        else window.scrollTo({ top: 0, behavior: 'instant' })
      })
    }
  }
  return { path, navigate }
}

function Link({ to, navigate, children, className = '', onClick }: { to: string; navigate: (to: string) => void; children: ReactNode; className?: string; onClick?: () => void }) {
  return <a href={to} aria-current={className === 'active' ? 'page' : undefined} className={className} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); onClick?.(); navigate(to) }}>{children}</a>
}

const sectors = [
  { title: 'Pharma', icon: 'layers', indexes: [0, 1, 2] },
  { title: 'Healthcare', icon: 'chat', indexes: [3, 4] },
  { title: 'Real Estate', icon: 'connect', indexes: [5] },
  { title: 'Consumer and finance', icon: 'spark', indexes: [6, 7] },
]

function Header({ path, navigate, openConsult }: { path: string; navigate: (to: string) => void; openConsult: () => void }) {
  const [menu, setMenu] = useState(false)
  const [drop, setDrop] = useState(false)
  const active = (item: string) => item === '/' ? path === '/' : path === item || (item === '/industries' && path.startsWith('/industries/'))
  return <header className="site-header">
    <div className="header-inner">
      <Link to="/" navigate={navigate} className="logo-link" onClick={() => setMenu(false)}><Logo /></Link>
      <button className="mobile-menu" aria-label="Toggle navigation" aria-expanded={menu} onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'} size={22}/></button>
      <nav className={menu ? 'nav-open' : ''} aria-label="Main navigation">
        <Link to="/" navigate={navigate} className={active('/') ? 'active' : ''} onClick={() => setMenu(false)}><Icon name="home" size={16}/> Home</Link>
        <Link to="/services" navigate={navigate} className={active('/services') ? 'active' : ''} onClick={() => setMenu(false)}><Icon name="services" size={16}/> Services</Link>
        <div className={`nav-dropdown ${active('/industries') ? 'active' : ''}`} onMouseEnter={() => { if (matchMedia('(hover: hover) and (min-width: 1001px)').matches) setDrop(true) }} onMouseLeave={() => { if (matchMedia('(hover: hover) and (min-width: 1001px)').matches) setDrop(false) }} onKeyDown={(e) => { if (e.key === 'Escape') { setDrop(false); e.currentTarget.querySelector('button')?.focus() } }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setDrop(false) }}>
          <button onClick={(e) => setDrop(e.detail && matchMedia('(hover: hover) and (min-width: 1001px)').matches ? true : !drop)} aria-expanded={drop} aria-controls="industry-menu" aria-current={active('/industries') ? 'true' : undefined}><Icon name="industries" size={16}/> Industries <Icon name="down" size={15}/></button>
          {drop && <div className="mega-panel" id="industry-menu">
            <div className="grid gap-5 min-[1001px]:grid-cols-4">{sectors.map((sector, index) => <div className="mega-column" style={{ animationDelay: `${index * 45}ms` }} key={sector.title}><div className="mb-2 flex items-center gap-2 font-semibold"><Icon name={sector.icon} size={17}/>{sector.title}</div>{sector.indexes.map((i) => {
              const item = industryList[i]
              const name = item.name.split(': ').at(-1)
              return item.path ? <Link key={item.name} to={item.path} navigate={navigate} onClick={() => { setDrop(false); setMenu(false) }}>{name}</Link> : <div className="dropdown-disabled" key={item.name}>{name}<span className="sample-tag">Soon</span></div>
            })}</div>)}</div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-3"><span className="text-sm text-[var(--muted)]">Results, use cases and clients for each industry.</span><Link to="/industries" navigate={navigate} className="text-link" onClick={() => { setDrop(false); setMenu(false) }}>See all industries <Icon name="arrow" size={17}/></Link></div>
          </div>}
        </div>
        <Link to="/about" navigate={navigate} className={active('/about') ? 'active' : ''} onClick={() => setMenu(false)}><Icon name="about" size={16}/> About us</Link>
        <Link to="/contact" navigate={navigate} className={active('/contact') ? 'active' : ''} onClick={() => setMenu(false)}><Icon name="mail" size={16}/> Contact us</Link>
        <button className="button primary nav-cta" onClick={() => { openConsult(); setMenu(false) }}>Book a free consultation <Icon name="arrow" size={17}/></button>
      </nav>
    </div>
    <ReadingProgress path={path}/>
  </header>
}

function ReadingProgress({ path }: { path: string }) {
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const update = () => { if (bar.current) bar.current.style.transform = `scaleX(${window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight)})` }
    update()
    window.addEventListener('scroll', update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    return () => { window.removeEventListener('scroll', update); observer.disconnect() }
  }, [path])
  return <div ref={bar} aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[var(--teal)] [transform:scaleX(0)]"/>
}

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { node.classList.add('revealed'); observer.disconnect() }
    }, { threshold: .12 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}

function AnimatedNumber({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(value)
  useEffect(() => {
    const node = ref.current
    if (!node || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const match = value.match(/\d+/)
    if (!match) return
    const target = Number(match[0])
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 550, 1)
        const current = Math.round(target * (1 - Math.pow(1 - progress, 3)))
        setShown(value.replace(match[0], String(current)))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
      observer.disconnect()
    }, { threshold: .5 })
    observer.observe(node)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [value])
  return <span ref={ref} aria-hidden="true">{shown}</span>
}

function SectionHead({ eyebrow, title, copy, align = 'left' }: { eyebrow: string; title: string; copy?: string; align?: 'left' | 'center' }) {
  return <div className={`section-head ${align === 'center' ? 'center' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>
}

function Breadcrumb({ items, navigate }: { items: { label: string; to?: string }[]; navigate: (to: string) => void }) {
  return <div className="breadcrumbs">{items.map((item, i) => <span key={item.label}>{i > 0 && <b>/</b>}{item.to ? <Link to={item.to} navigate={navigate}>{item.label}</Link> : item.label}</span>)}</div>
}

function statIcon(label: string) {
  const l = label.toLowerCase()
  if (/faster|quicker|shorter|fewer|resolution|cycles/.test(l)) return 'clock'
  if (/visibility/.test(l)) return 'eye'
  if (/lead|referral|customer|consultant|callers/.test(l)) return 'users'
  if (/implementation|integration|industr/.test(l)) return 'layers'
  return 'trend'
}

function StatValue({ stat }: { stat: Stat }) {
  const number = stat.number.replace(/^Up to /, '')
  const percent = number.endsWith('%')
  return <div className="stat min-w-0"><span className="line-icon mb-3" aria-hidden="true"><Icon name={statIcon(stat.label)} size={18}/></span><span className="sr-only">{percent ? 'Up to ' : ''}{number}</span><span aria-hidden="true" className="stat-prefix">{percent ? 'Up to' : '\u00a0'}</span><div className="stat-number"><AnimatedNumber value={number} key={number}/></div><div className="stat-label">{stat.label}</div>{stat.sample && <span className="sample-tag">Sample</span>}</div>
}

function Stats({ items, variant = 'open' }: { items: Stat[]; variant?: 'open' | 'cards' | 'compact' }) {
  return <div className={`stats-grid stats-${variant} stats-count-${items.length}`}>{items.map((stat) => <StatValue stat={stat} key={stat.label}/>)}</div>
}

function UseCaseGrid({ items, sample = false }: { items: UseCase[]; sample?: boolean }) {
  return <div className="use-grid">{items.map((item, i) => <Reveal key={item.title}><article className="use-card h-full"><div className="use-card-top"><span className="line-icon"><Icon name={['layers', 'chat', 'spark', 'connect'][i % 4]}/></span>{sample && <span className="sample-tag">Sample</span>}</div><h3>{item.title}</h3><p>{item.description}</p></article></Reveal>)}</div>
}

function Packages({ items, openConsult }: { items: Package[]; openConsult: () => void }) {
  return <div className="package-grid">{items.map((item) => <article className={`package-card ${item.popular ? 'popular' : ''}`} key={item.name}>
    {item.popular && <span className="popular-badge">Most Popular</span>}
    <div><span className="package-name">{item.name}</span><h3>{item.tagline}</h3><p className="for-text">{item.forText}</p></div>
    <ul>{item.features.map((feature) => <li key={feature}><span><Icon name="check" size={15}/></span>{feature}</li>)}</ul>
    <button className={`button ${item.popular ? 'primary' : 'secondary'} full`} onClick={openConsult}>Talk to us <Icon name="arrow" size={17}/></button>
  </article>)}</div>
}

const clientLogos: { name: string; src?: string }[] = [
  { name: 'Apollo Hospitals' },
  { name: 'Aurobindo Pharma', src: '/logos/aurobindo.webp' },
  { name: 'DocTutorials', src: '/logos/doctutorials.webp' },
  { name: "Sid's Farm", src: '/logos/sidsfarm.png' },
  { name: 'Matrix Pharma' },
  { name: 'Nueland' },
]

function LogoWall({ marquee = false }: { marquee?: boolean }) {
  const logos = (duplicate = false) => clientLogos.map(({ name, src }, i) => <div className="client-logo" key={`${duplicate}-${name}`} aria-hidden={duplicate || undefined}>{src ? <img src={src} alt={duplicate ? '' : name} height={32} loading="lazy" decoding="async" className="h-8 w-auto max-w-[120px] object-contain"/> : <><Icon name={['layers', 'connect', 'spark'][i % 3]} size={19}/><span>{name}</span></>}</div>)
  return <div className={marquee ? 'marquee-shell' : ''}>{marquee && <p className="mb-4 text-sm font-medium text-[var(--muted)]">Trusted by teams in pharma, hospitals, real estate and D2C</p>}<div className={marquee ? 'marquee-track' : 'grid grid-cols-2 gap-3 lg:grid-cols-3'}>{logos()}{marquee && logos(true)}</div></div>
}

function ReviewCards() {
  return <div className="review-grid">{reviews.map((review) => <Reveal key={review.quote}><article className="review-card h-full">
    <div className="review-top"><span className="sample-tag">Sample</span><span className="text-sm font-semibold text-[var(--muted)]">{review.industry}</span></div>
    <blockquote>{review.quote}</blockquote>
    <div className="review-person"><div className="avatar">SN</div><div><strong>Sample Name</strong><span>{review.title}, {review.company}</span></div></div>
    <a href="https://example.com" aria-label={`Verify sample review from ${review.company} (placeholder, new tab)`} target="_blank" rel="noreferrer">Verify <Icon name="external" size={15}/></a>
  </article></Reveal>)}</div>
}

function ClosingCTA({ navigate }: { navigate: (to: string) => void }) {
  return <section className="closing-cta"><div className="container text-center"><span className="eyebrow light">Your next step</span><h2 className="mx-auto">Let us show you what this looks like for your team.</h2><p className="mx-auto mt-5 max-w-[54ch] text-blue-100">A free 30 minute call. We listen first, then show you what is possible.</p><div className="mx-auto mt-8 flex max-sm:flex-col justify-center gap-3"><Link to="/contact" navigate={navigate} className="button mint"><Icon name="phone" size={18}/> Book a free consultation <Icon name="arrow" size={18}/></Link><Link to="/services" navigate={navigate} className="button ghost"><Icon name="layers" size={18}/> View our work and services</Link></div></div></section>
}

function Placeholder({ label, className = '' }: { label: string; className?: string }) {
  return <div className={`photo-panel ${className}`} role="img" aria-label={`${label}, sample`}><Icon name="image" size={26}/><span>{label}</span><span className="sample-tag">Sample</span></div>
}

const storyQuotes: Record<IndustryKey, string> = {
  pharma: reviews[0].quote,
  hospitals: reviews[1].quote,
  'real-estate': '“Every enquiry now reaches the right broker in minutes.”',
  d2c: '“Complaints now close faster and every caller becomes a lead.”',
}

function Customers({ data = industries.pharma, home = false, navigate }: { data?: IndustryData; home?: boolean; navigate: (to: string) => void }) {
  return <section className="section bg-[var(--cream)]"><div className="container"><Reveal><SectionHead eyebrow="Customers" title={home ? 'Trusted by teams you know' : `${data.shortTitle} customers`}/></Reveal><div className="grid items-center gap-8 md:grid-cols-2 lg:gap-14"><LogoWall/><article className="story-panel"><div className="flex flex-wrap items-center gap-3"><span className="eyebrow !mb-0">Featured story · {data.shortTitle}</span><span className="sample-tag">Sample</span></div><blockquote>{storyQuotes[data.key]}</blockquote><StatValue stat={data.stats[data.key === 'd2c' ? 2 : 0]}/><Link to={home ? '/industries/pharma' : '/services'} navigate={navigate} className="text-link mt-4">Read more results <Icon name="arrow" size={18}/></Link></article></div></div></section>
}

function ReviewsSection() {
  return <section className="section"><div className="container"><Reveal><SectionHead eyebrow="Client reviews" title="What our clients say" copy="Every review links to its original source so you can check it is genuine."/></Reveal><p className="mb-6 text-sm text-[var(--muted)]">Sample reviews and verification links for this preview.</p><ReviewCards/></div></section>
}

function Home({ navigate }: { navigate: (to: string) => void }) {
  return <main>
    <section className="type-hero"><div className="container">
      <div className="type-hero-copy"><span className="eyebrow"><i/> Salesforce implementation partner</span>
      <h1>CRM and AI your team<br className="hidden md:block"/> will <em>actually use.</em></h1>
      <p>We implement Salesforce for pharma, hospitals, real estate and D2C brands, and we measure the results.</p>
      <div className="flex flex-wrap justify-center gap-3 max-sm:flex-col"><Link to="/services" navigate={navigate} className="button primary">View our work and services <Icon name="arrow" size={18}/></Link><Link to="/contact" navigate={navigate} className="button secondary"><Icon name="phone" size={18}/> Book a free consultation</Link></div></div>
      <LogoWall marquee/>
    </div></section>
    <section className="section stats-section text-center"><div className="container"><h2 className="sr-only">Results that show up in the numbers</h2><Reveal><Stats items={[
      { number: '50+', label: 'CRM implementations' }, { number: '40%', label: 'faster deal closures' }, { number: '40%', label: 'quicker customer resolution' }, { number: '4+', label: 'industries transformed' },
    ]}/></Reveal><Link to="/industries" navigate={navigate} className="text-link mt-7">See our work <Icon name="arrow" size={18}/></Link></div></section>
    <section className="vision-section text-center"><div className="container"><Reveal><div className="flex items-center justify-center gap-3"><h2 className="eyebrow !mb-0">Our vision</h2><span className="sample-tag">Sample</span></div><p>To make every growing business run on <em>connected, intelligent</em> customer systems.</p><Link to="/about" navigate={navigate} className="text-link mt-7">Read our story <Icon name="arrow" size={18}/></Link></Reveal></div></section>
    <section className="section"><div className="container grid items-center gap-10 md:grid-cols-2 lg:gap-20"><div><SectionHead eyebrow="Company numbers" title="A team built for the long haul" copy="We stay with you from first workshop to go live and beyond. These numbers show the depth behind every project."/><Link to="/about#team" navigate={navigate} className="button secondary">Meet the team <Icon name="arrow" size={18}/></Link></div><Stats variant="cards" items={[
      { number: '7', label: 'industries we serve', sample: true }, { number: '30+', label: 'certified consultants', sample: true }, { number: '12+', label: 'years of combined Salesforce experience', sample: true }, { number: '10+', label: 'integrations delivered', sample: true },
    ]}/></div></section>
    <Customers home navigate={navigate}/>
    <ReviewsSection/>
    <ClosingCTA navigate={navigate}/>
  </main>
}

function PageHero({ eyebrow, title, subtitle, navigate, crumbs }: { eyebrow: string; title: string; subtitle: string; navigate: (to: string) => void; crumbs: { label: string; to?: string }[] }) {
  return <section className="page-hero"><div className="container"><Breadcrumb items={crumbs} navigate={navigate}/><Reveal><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{subtitle}</p></Reveal></div></section>
}

function IndustriesPage({ navigate, openConsult }: { navigate: (to: string) => void; openConsult: () => void }) {
  const live = [[0, industries.pharma.stats[0]], [1, industries.pharma.stats[2]], [3, industries.hospitals.stats[0]], [5, industries['real-estate'].stats[0]], [6, industries.d2c.stats[2]]] as const
  return <main>
    <PageHero eyebrow="Industry expertise" title="Industries we serve" subtitle="Pick your industry to see the results, use cases and clients behind it. Tiles marked coming soon have no page yet." navigate={navigate} crumbs={[{ label: 'Home', to: '/' }, { label: 'Industries' }]}/>
    <section className="section"><div className="container">
      <div className="industry-mosaic">{live.map(([i, stat]) => { const item = industryList[i]; return <Link key={item.name} to={item.path!} navigate={navigate} className="mosaic-tile"><Placeholder label={`${item.name} photo`} className={`photo-tone-${i}`}/><div className="p-6"><div className="mb-5 flex items-center gap-3"><span className="line-icon"><Icon name={sectors.find(s => s.indexes.includes(i))!.icon}/></span><h2 className="text-xl font-semibold">{item.name}</h2></div><StatValue stat={stat}/><span className="text-link mt-5">Explore industry <Icon name="arrow" size={18}/></span></div></Link> })}</div>
      <div className="mt-6 grid gap-3 md:grid-cols-3">{industryList.filter(item => !item.path).map(item => <article className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[var(--cream)] p-5" key={item.name}><h2 className="font-semibold">{item.name}</h2><span className="coming-tag">Coming soon</span></article>)}</div>
    </div></section>
    <section className="next-step"><div className="container"><h2>Not sure where you fit?</h2><button className="button primary" onClick={openConsult}><Icon name="phone" size={18}/> Book a free consultation <Icon name="arrow" size={18}/></button></div></section>
    <ClosingCTA navigate={navigate}/>
  </main>
}

function IndustryPage({ data, navigate, openConsult }: { data: IndustryData; navigate: (to: string) => void; openConsult: () => void }) {
  const isSampleCases = data.key === 'real-estate' || data.key === 'd2c'
  return <main>
    <PageHero eyebrow={data.eyebrow} title={data.key === 'pharma' ? 'Pharma (API and CDMO)' : data.key === 'real-estate' ? 'Real Estate: Brokerage' : data.shortTitle} subtitle={data.subtitle} navigate={navigate} crumbs={[{ label: 'Home', to: '/' }, { label: 'Industries', to: '/industries' }, { label: data.shortTitle }]}/>
    <section className="industry-results text-center"><div className="container"><h2 className="eyebrow">Results you can measure</h2><Stats items={data.stats} variant="cards"/><Link to="/services" navigate={navigate} className="text-link mt-6">See our work <Icon name="arrow" size={18}/></Link></div></section>
    <section className="section"><div className="container">
      <Reveal><SectionHead eyebrow="Use cases" title="What Salesforce can do for your team" copy={isSampleCases ? 'Three results are from the founder. The fourth result and all use cases are sample.' : undefined}/></Reveal>
      <UseCaseGrid items={data.useCases} sample={isSampleCases}/>
    </div></section>
    {data.packages && <section className="section package-section"><div className="container">
      <Reveal><SectionHead eyebrow="A clear path forward" title={`Implementation packages for ${data.key === 'pharma' ? 'Generic API businesses' : 'Hospitals'}`} copy="Three clear starting points. No prices shown, every package starts with a conversation."/></Reveal>
      <Packages items={data.packages} openConsult={openConsult}/>
    </div></section>}
    <Customers data={data} navigate={navigate}/>
    <ReviewsSection/>
    <ClosingCTA navigate={navigate}/>
  </main>
}

const offerings = [
  { id: 'accelerators', title: 'Accelerators', icon: 'layers', copy: 'Pre-built CRM for your industry, so you go live faster.' },
  { id: 'contact-centre', title: 'Contact centre', icon: 'chat', copy: 'Calls, WhatsApp and systems in one view for agents.' },
  { id: 'ai-projects', title: 'AI projects', icon: 'spark', copy: 'Agentforce use cases with real, measured results.' },
  { id: 'integrations', title: 'Integrations', icon: 'connect', copy: 'Connect calling, chat, ERP and analytics tools.' },
]

const accelerators = [
  { ...industries.pharma.useCases[0], industry: 'Pharma', features: ['Enquiry capture for commercial and new projects', 'Account management and product master setup', 'Agent and customer mapping'] },
  { ...industries.pharma.useCases[1], industry: 'Pharma', features: ['DMF request tracking', 'Query ownership and follow-up', 'Complaint resolution'] },
  { ...industries.hospitals.useCases[0], title: 'Event Management and ROI', industry: 'Hospitals', features: ['Event planning', 'Doctor referral tracking', 'Event ROI reporting'] },
  { title: 'Contact centre CRM for D2C', description: 'Bring customer conversations and complaints into one view.', industry: 'D2C', features: ['Complaint management', 'Call logging', 'Inbound lead capture'] },
]

const projects = [
  { title: 'Agentforce for Email', messages: ['A buyer emailed asking for a quote on a generic API.', 'I created an enquiry, linked the account and product, and assigned it to the BD owner.', 'Draft a reply asking for their target volume.', 'The draft is ready for your review.'], story: ['Enquiries sit in shared inboxes.', 'Agentforce reads the email and fills the record.', 'No enquiry slips through.'] },
  { title: 'RFP Capture for CDMOs', messages: ['Add this new RFP to our pipeline.', 'I prepared an opportunity draft with the project scope and response deadline.', 'What still needs checking?', 'The target volume is missing. I flagged it for your review.'], story: ['RFP details are spread across documents.', 'Agentforce extracts the details into a draft opportunity.', 'Your team can review the RFP and follow up from one record.'] },
  { title: 'Agentforce Coworker for BD Teams', messages: ['What needs my attention on this account?', 'There is an open quote and a sample request waiting for confirmation.', 'What should I do next?', 'Confirm the sample deadline and follow up on the quote.'], story: ['BD teams look across records for context.', 'Agentforce brings related activity into one summary.', 'Your team sees what to follow up on next.'] },
]

const integrationGroups = [
  ['Calling', 'Calling platform', 'Cloud telephony'],
  ['Chat and messaging', 'WhatsApp Business', 'Website chatbot', 'Salesforce Marketing Cloud', 'SMS gateway'],
  ['Email', 'Email and calendar', 'Shared inbox'],
  ['Business systems', 'ERP', 'Hospital information system (HIS)', 'Product and sample master'],
  ['Analytics', 'Tableau', 'Power BI'],
]

function Tabs({ id, options, value, onChange, vertical = false }: { id: string; options: string[]; value: number; onChange: (n: number) => void; vertical?: boolean }) {
  return <div className={`editorial-tabs ${vertical ? 'editorial-vertical' : ''}`} role="tablist" aria-label={vertical ? 'Accelerators' : 'Agentforce projects'}>{options.map((name, index) => <button key={name} id={`${id}-${index}`} role="tab" aria-selected={value === index} aria-controls={`${id}-panel`} tabIndex={value === index ? 0 : -1} onClick={() => onChange(index)} onKeyDown={(e) => {
    const delta = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!delta && e.key !== 'Home' && e.key !== 'End') return
    e.preventDefault()
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? options.length - 1 : (index + delta + options.length) % options.length
    onChange(next)
    document.getElementById(`${id}-${next}`)?.focus()
  }}><span>{name}</span><Icon name="arrow" size={17}/></button>)}</div>
}

function IntegrationDirectory() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const rows = integrationGroups.flatMap(([group, ...names]) => names.map(name => ({ group, name }))).filter(({ group, name }) => (category === 'All' || category === group) && `${name} ${group}`.toLowerCase().includes(query.trim().toLowerCase()))
  return <section id="integrations" className="section jump-section"><div className="container">
    <SectionHead eyebrow="04 / Integrations" title="Works with the tools you already use" copy="This directory is sample until the founder confirms the integrations."/>
    <label className="mb-4 grid max-w-md gap-2 font-semibold">Search integrations<input type="search" className="field" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by tool or category"/></label>
    <div className="mb-6 flex flex-wrap gap-2" aria-label="Filter by category">{['All', ...integrationGroups.map(([group]) => group)].map(group => <button key={group} className={`button ${category === group ? 'primary' : 'secondary'}`} aria-pressed={category === group} onClick={() => setCategory(group)}>{group}</button>)}</div>
    <p className="mb-3 text-sm text-[var(--muted)]" role="status">{rows.length ? `${rows.length} ${rows.length === 1 ? 'integration' : 'integrations'}` : 'No match yet. Ask us, we may be able to connect it.'}</p>
    <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">{rows.map(({ name, group }) => <li className="grid grid-cols-[auto_1fr_auto] items-center gap-3 py-3 sm:grid-cols-[auto_1fr_1fr_auto]" key={name}><span className="line-icon" aria-hidden="true"><Icon name="connect" size={18}/></span><strong>{name}</strong><span className="col-start-2 row-start-2 text-sm text-[var(--muted)] sm:col-start-auto sm:row-start-auto">{group}</span><span className="sample-tag col-start-3 row-start-1 sm:col-start-auto sm:row-start-auto">Integrated · Sample</span></li>)}</ul>
  </div></section>
}

function ServicesPage({ navigate }: { navigate: (to: string) => void }) {
  const [accelerator, setAccelerator] = useState(0)
  const [project, setProject] = useState(0)
  const active = accelerators[accelerator]
  return <main>
    <PageHero eyebrow="What we do" title="Services and solutions" subtitle="Accelerators, contact centre, AI projects and the integrations that tie them together." navigate={navigate} crumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}/>
    <section className="section"><div className="container grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{offerings.map(item => <a key={item.id} href={`#${item.id}`} className="mosaic-tile flex flex-col gap-4 p-6"><span className="line-icon"><Icon name={item.icon}/></span><h2 className="text-xl font-semibold">{item.title}</h2><p className="text-[var(--muted)]">{item.copy}</p><span className="text-link mt-auto">Explore <Icon name="arrow" size={17}/></span></a>)}</div></section>
    <section id="accelerators" className="section jump-section bg-[var(--cream)]"><div className="container">
      <SectionHead eyebrow="01 / Accelerators" title="Start ahead with a CRM built for your industry" copy="Pick an accelerator to see what is inside."/>
      <div className="grid gap-5 lg:grid-cols-[1fr_2fr]"><Tabs id="accelerator" options={accelerators.map(x => x.title)} value={accelerator} onChange={setAccelerator} vertical/><div role="tabpanel" id="accelerator-panel" aria-labelledby={`accelerator-${accelerator}`} tabIndex={0} className="panel-card">
        <div className="panel-enter" key={active.title}><Placeholder label="Product screenshot placeholder" className="!min-h-36"/><div className="p-6 md:p-8"><span className="eyebrow">{active.industry}</span>{accelerator !== 0 && <span className="sample-tag ml-3">Sample features</span>}<h3 className="mb-3 text-2xl font-semibold">{active.title}</h3><p className="mb-5 text-[var(--muted)]">{active.description}</p><ul className="grid gap-2">{active.features.map(feature => <li className="flex items-start gap-2" key={feature}><span className="mt-1 shrink-0 text-[var(--teal)]"><Icon name="check" size={17}/></span>{feature}</li>)}</ul></div></div>
      </div></div>
    </div></section>
    <section id="contact-centre" className="section jump-section"><div className="container"><SectionHead eyebrow="02 / Contact centre" title="One screen for every customer conversation"/><div className="grid items-start gap-6 lg:grid-cols-2"><div className="panel-card p-6 md:p-8"><div className="mb-5 flex flex-wrap items-center justify-between gap-2"><h3 className="text-lg font-semibold">Contact centre overview</h3><span className="sample-tag">Illustrative</span></div><Stats variant="compact" items={industries.d2c.stats.slice(0, 3)}/><svg aria-hidden="true" viewBox="0 0 460 100" className="mt-7 w-full rounded-lg bg-blue-50" fill="none"><path d="M0 25H460M0 50H460M0 75H460" stroke="#dbeafe"/><path d="m0 78 57-13 58 4 57-21 58 7 57-21 58 4 57-18 58-7" stroke="#2563eb" strokeWidth="3"/></svg><p className="mt-3 text-sm text-[var(--muted)]">Figures from D2C results. Chart is illustrative.</p></div><div className="[&_.use-grid]:!grid-cols-1 sm:[&_.use-grid]:!grid-cols-2"><UseCaseGrid items={[
      { title: 'One view for calls, HIS and WhatsApp', description: 'See customer history without switching screens.' },
      { title: 'Contact centre setup', description: 'Give agents a clear place to log and resolve enquiries.' },
      { title: 'Integration with HIS and calling system', description: 'Connect your hospital records and calls to Salesforce.' },
      { title: 'Dashboards and reports', description: 'See what is open, resolved or waiting for a follow-up.' },
    ]}/></div></div></div></section>
    <section id="ai-projects" className="section jump-section bg-[var(--cream)]"><div className="container"><SectionHead eyebrow="03 / AI projects" title="See Agentforce at work" copy="Pick a project to watch a sample conversation. Chats are illustrative."/><Tabs id="agentforce" options={projects.map(x => x.title)} value={project} onChange={setProject}/><div id="agentforce-panel" role="tabpanel" aria-labelledby={`agentforce-${project}`} tabIndex={0} className="mt-5"><div className="panel-enter grid gap-5 lg:grid-cols-[1.65fr_1fr]" key={project}><div className="panel-card p-5 md:p-8"><div className="mb-5 flex flex-wrap items-center gap-3 border-b border-[var(--line)] pb-4"><span className="line-icon"><Icon name="spark"/></span><strong>{projects[project].title}</strong><span className="sample-tag">Sample</span></div><div className="grid gap-3">{projects[project].messages.map((message, index) => <div className={`chat-message ${index % 2 ? 'agent' : 'person'}`} style={{ animationDelay: `${index * 180}ms` }} key={message}><span className="block text-sm font-semibold">{index % 2 ? 'Agentforce' : 'Your team'}</span>{message}</div>)}</div></div><div className="grid gap-3">{projects[project].story.map((text, i) => <article className="panel-card p-5" key={text}><h3 className="mb-2 font-semibold">{['Problem', 'AI', 'Result'][i]}</h3><p className="text-[var(--muted)]">{text}</p></article>)}</div></div></div></div></section>
    <section className="next-step"><div className="container"><div><h2>Looking for your industry?</h2><p className="mt-2 text-[var(--muted)]">See results and use cases for pharma, hospitals, real estate and D2C.</p></div><Link to="/industries" navigate={navigate} className="button primary">View industries <Icon name="arrow" size={18}/></Link></div></section>
    <IntegrationDirectory/>
    <ClosingCTA navigate={navigate}/>
  </main>
}

function AboutPage({ navigate }: { navigate: (to: string) => void }) {
  const milestones = [
    ['Founded', 'Bharath starts Schrander to help teams get more from Salesforce.'],
    ['First Salesforce project', 'A client moves its daily work into one CRM.'],
    ['First industry accelerator', 'Repeatable workflows become a ready-to-use starting point.'],
    ['First Agentforce project', 'The team brings AI into a live Salesforce workflow.'],
  ]
  return <main>
    <PageHero eyebrow="About us · Sample" title="About Schrander" subtitle="Meet the people behind the work. This page uses sample content until the founder provides his own words." navigate={navigate} crumbs={[{ label: 'Home', to: '/' }, { label: 'About us' }]}/>
    <section className="section"><div className="container grid gap-4 md:grid-cols-2">
      {[['Vision', 'To make every growing business run on connected, intelligent customer systems.'], ['Mission', 'We implement Salesforce so teams spend less time on admin and more time with customers. We measure every project by the results it moves.']].map(([title, text]) => <article key={title} className="panel-card bg-[var(--cream)] p-7 md:p-10"><div className="mb-5 flex items-center gap-3"><h2 className="eyebrow !mb-0">{title}</h2><span className="sample-tag">Sample</span></div><p className="max-w-[42ch] text-xl leading-relaxed md:text-2xl">{text}</p></article>)}
    </div></section>
    <section className="section timeline-section"><div className="container"><SectionHead eyebrow="Company story · Sample" title="Our journey"/><Reveal className="timeline-reveal"><div className="timeline">{milestones.map(([title, text], i) => <div className="milestone" key={title}><span>0{i + 1}</span><i/><div><h3>{title}</h3><p className="mt-2 text-sm text-[var(--muted)]">{text}</p></div></div>)}</div></Reveal></div></section>
    <section id="team" className="section jump-section"><div className="container"><SectionHead eyebrow="People" title="Meet the team"/><article className="panel-card mb-8 grid overflow-hidden md:grid-cols-[1fr_1.2fr]"><Placeholder label="Bharath’s portrait" className="!min-h-64"/><div className="p-7 md:p-10"><span className="sample-tag mb-4">Sample note</span><h3 className="mb-2 text-4xl font-semibold">Bharath</h3><p className="font-semibold text-[var(--teal)]">Founder and Salesforce architect.</p><p className="mt-5 max-w-[60ch] text-[var(--muted)]">I started Schrander to give teams systems they want to use. We start with how your people work, then build around the result you want to improve.</p></div></article><div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">{[['Asha', 'Salesforce architect'], ['Rohan', 'Delivery lead'], ['Meera', 'AI practice lead'], ['Nikhil', 'Solution consultant'], ['Anika', 'Customer success']].map(([name, role]) => <article className="panel-card overflow-hidden" key={name}><Placeholder label="Team portrait" className="!min-h-32"/><div className="p-4"><h3 className="font-semibold">{name}</h3><p className="mt-1 text-sm text-[var(--muted)]">{role}</p></div></article>)}</div></div></section>
    <section className="section bg-[var(--cream)]"><div className="container"><SectionHead eyebrow="Culture · Sample" title="How we work"/><div className="grid gap-4 md:grid-cols-3">{[['Customer results first', 'We judge every project by what changes for the client.'], ['Plain talk', 'Clear words, honest timelines, no jargon.'], ['Always learning', 'We share what we learn about new clouds and AI features.']].map(([title, text]) => <article className="panel-card overflow-hidden" key={title}><Placeholder label={`${title} culture photo`} className="!min-h-40"/><div className="p-6"><h3 className="mb-3 text-xl font-semibold">{title}</h3><p className="text-[var(--muted)]">{text}</p></div></article>)}</div></div></section>
    <section className="section"><div className="container"><SectionHead eyebrow="Careers · Sample" title="Build your career with us"/><div className="grid gap-5 md:grid-cols-2"><ul className="grid gap-3"><li>Work on Salesforce, Agentforce and analytics projects across four industries.</li><li>Join a small team with direct access to the founder.</li><li>Use a learning budget for certifications.</li></ul><div className="panel-card p-6"><p className="mb-4">No open roles right now? Send your profile and we will reach out when one opens.</p><Link to="/contact?topic=careers" navigate={navigate} className="button secondary">Send your profile <Icon name="arrow" size={18}/></Link></div></div></div></section>
    <ClosingCTA navigate={navigate}/>
  </main>
}

function ContactPage({ navigate }: { navigate: (to: string) => void }) {
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const careers = new URLSearchParams(window.location.search).get('topic') === 'careers'
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const values = new FormData(form)
    const next: Record<string, string> = {}
    for (const [name, message] of Object.entries({ name: 'Enter your name.', email: 'Enter a valid work email.', company: 'Enter your company.', industry: 'Choose your industry.', message: 'Enter a message.' })) {
      const value = String(values.get(name) ?? '').trim()
      if (!value || (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) next[name] = message
    }
    setErrors(next)
    const first = Object.keys(next)[0]
    if (first) { (form.elements.namedItem(first) as HTMLElement)?.focus(); return }
    setSent(true)
  }
  const fieldProps = (name: string) => ({ name, required: true, 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `${name}-error` : undefined })
  const error = (name: string) => errors[name] && <span id={`${name}-error`} className="text-sm text-red-700">{errors[name]}</span>
  return <main>
    <PageHero eyebrow="Contact us" title="Talk to us" subtitle="Tell us about your team and we will point you to the right starting point." navigate={navigate} crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact us' }]}/>
    <section className="section contact-section"><div className="container contact-grid">
      <div className="contact-form-wrap panel-card p-6 md:p-9"><span className="sample-tag">Sample form</span><h2>{careers ? 'Share your profile' : 'Request a call'}</h2>{sent ? <div className="success-message" role="status"><span><Icon name="check"/></span><h3>Form complete.</h3><p>This was a sample submission. No message was sent or stored.</p><button className="button secondary mt-4" onClick={() => setSent(false)}>Start again</button></div> : <form className="contact-form" noValidate onSubmit={submit}>
        <div className="form-row"><label>Name<input {...fieldProps('name')} autoComplete="name" placeholder="Your name"/>{error('name')}</label><label>Work email<input {...fieldProps('email')} type="email" autoComplete="email" placeholder="you@company.com"/>{error('email')}</label></div>
        <label>Company<input {...fieldProps('company')} autoComplete="organization" placeholder="Company name"/>{error('company')}</label>
        <label>Industry<select {...fieldProps('industry')} defaultValue=""><option value="" disabled>Select your industry</option>{['Pharma', 'Hospitals', 'Real Estate', 'D2C', 'Other'].map(name => <option key={name}>{name}</option>)}</select>{error('industry')}</label>
        <label>Message<textarea {...fieldProps('message')} rows={5} placeholder={careers ? 'Tell us about your experience and include a link to your profile.' : 'What would you like to improve?'}/>{error('message')}</label>
        <button className="button primary" type="submit">{careers ? 'Send your profile' : 'Request a call'} <Icon name="arrow" size={18}/></button>
        <p className="text-sm text-[var(--muted)]">This preview doesn’t send or store your details.</p>
      </form>}</div>
      <aside className="contact-side">
        <div className="panel-card bg-[var(--cream)] p-6 md:p-8"><h2 className="mb-6 text-2xl font-semibold">What happens next</h2><ol className="grid gap-5">{[['We reply within one working day', 'A real person reads every message.'], ['A free 30 minute call', 'We listen to your goals and your current setup.'], ['A clear plan', 'You get scope, timeline and next steps, no pressure.']].map(([title, copy], i) => <li className="flex gap-4" key={title}><span className="line-icon shrink-0">{i + 1}</span><div><h3 className="mb-1 font-semibold">{title}</h3><p className="text-sm text-[var(--muted)]">{copy}</p></div></li>)}</ol></div>
        <div className="contact-details"><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold">Contact details</h3><span className="sample-tag">Sample</span></div><a href="mailto:hello@schrander.example"><Icon name="mail"/> hello@schrander.example</a><p><Icon name="phone"/> +91 00000 00000</p><p><Icon name="location"/> Sample office address, Mumbai, India</p></div>
      </aside>
    </div></section>
  </main>
}

function Footer({ navigate }: { navigate: (to: string) => void }) {
  return <footer className="slim-footer"><div className="container flex flex-wrap items-center justify-between gap-x-6 gap-y-3"><Link to="/" navigate={navigate}><Logo/></Link><div className="flex flex-wrap gap-x-4 text-sm font-medium" aria-label="Footer links">{[['/', 'Home'], ['/services', 'Services'], ['/industries', 'Industries'], ['/about', 'About us'], ['/contact', 'Contact us']].map(([to, name]) => <Link key={to} to={to} navigate={navigate} className="inline-flex min-h-11 items-center hover:underline">{name}</Link>)}</div><div className="flex flex-wrap items-center gap-2"><a className="inline-flex min-h-11 items-center text-sm hover:underline" href="mailto:hello@schrander.example"><Icon name="mail" size={17}/>&nbsp;hello@schrander.example</a><span className="sample-tag">Sample</span></div></div></footer>
}

export default function App() {
  const { path, navigate } = useRoute()
  const openConsult = () => navigate('/contact')
  useEffect(() => {
    const titles: Record<string, string> = { '/': 'Schrander Solutions — Salesforce CRM & AI', '/services': 'Services — Schrander Solutions', '/industries': 'Industries — Schrander Solutions', '/about': 'About us — Schrander Solutions', '/contact': 'Contact us — Schrander Solutions' }
    document.title = titles[path] || `${industries[path.split('/').pop() as IndustryKey]?.shortTitle || 'Schrander Solutions'} — Schrander Solutions`
  }, [path])
  let page: ReactNode
  if (path === '/') page = <Home navigate={navigate}/>
  else if (path === '/services') page = <ServicesPage navigate={navigate}/>
  else if (path === '/industries') page = <IndustriesPage navigate={navigate} openConsult={openConsult}/>
  else if (path.startsWith('/industries/') && industries[path.split('/').pop() as IndustryKey]) page = <IndustryPage data={industries[path.split('/').pop() as IndustryKey]} navigate={navigate} openConsult={openConsult}/>
  else if (path === '/about') page = <AboutPage navigate={navigate}/>
  else if (path === '/contact') page = <ContactPage navigate={navigate}/>
  else page = <main><PageHero eyebrow="404" title="That page isn’t here." subtitle="Let’s get you back to the work that matters." navigate={navigate} crumbs={[{ label: 'Home', to: '/' }, { label: 'Page not found' }]}/></main>
  return <><a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:p-3">Skip to content</a><Header path={path} navigate={navigate} openConsult={openConsult}/><div id="main-content" key={path}>{page}</div><Footer navigate={navigate}/></>
}
