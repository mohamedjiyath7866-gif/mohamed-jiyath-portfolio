import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import {
  ArrowUpRight,
  Award,
  BarChart3,
  Boxes,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CircleDot,
  Container,
  Download,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Network,
  Phone,
  Ship,
  Sparkles,
  Warehouse,
  X,
} from 'lucide-react';

const resumeFileName = 'Mohamed-Jiyath-Resume.pdf';
const resumePath = `/assets/${resumeFileName}`;
const linkedinUrl = 'https://www.linkedin.com/in/mohamed-jiyath/';

const interests = [
  'Logistics Operations',
  'Shipping Operations',
  'Supply Chain Management',
  'Import & Export Operations',
  'Warehouse Management',
  'Inventory Management',
  'Shipping Documentation',
  'Transportation Operations',
];

const logisticsSkills = [
  'Shipping Documentation',
  'Import & Export Procedures',
  'Warehouse Operations',
  'Inventory Management',
  'Transportation Planning',
];
const technicalSkills = ['Microsoft Excel', 'Microsoft Word', 'Microsoft PowerPoint'];
const professionalSkills = ['Communication', 'Teamwork', 'Leadership', 'Problem Solving', 'Analytical Thinking', 'Adaptability'];

const certifications = [
  ['Introduction to International Transport and Logistics', 'SME Trade Academy · Aug 2026'],
  ['AI Tools & Claude Workshop', 'be10x · Aug 2026'],
  ['Data Analytics Internship', 'NoviTech R&D Pvt. Ltd. · 2025'],
  ['Artificial Intelligence Internship', 'NoviTech R&D Pvt. Ltd. · 2025'],
  ['MongoDB Basics for Students', 'MongoDB University · 2025'],
  ['Object Oriented Programming using Python', 'Infosys Springboard · Sept 2024'],
];

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.reveal');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  useReveal();

  const closeMenu = () => setMenuOpen(false);
  const scrollToProjects = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById('projects')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Mohamed Jiyath home">
          <span className="brand-mark"><Container size={19} strokeWidth={1.8} /></span>
          <span>MJ<span className="brand-dot">.</span></span>
        </a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {['About', 'Interests', 'Skills', 'Journey', 'Projects', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
        </nav>
        <a className="header-cta" href={resumePath} download={resumeFileName}>
          <Download size={15} /> Resume
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main id="top">
        <section className="hero section-pad">
          <div className="hero-copy reveal">
            <div className="eyebrow"><span className="eyebrow-line" /> FUTURE OPERATIONS PROFESSIONAL</div>
            <h1>Moving the world<br /><em>with purpose.</em></h1>
            <p className="hero-lede">MBA Logistics &amp; Shipping Management candidate with a BCA background, building a career in the systems that keep global commerce moving.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects" onClick={scrollToProjects}>View projects <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href={resumePath} download={resumeFileName}>Download resume <Download size={16} /></a>
            </div>
            <div className="hero-meta"><span><MapPin size={15} /> Chennai, Tamil Nadu, India</span><span className="meta-separator" /><span>Available for opportunities</span></div>
          </div>
          <div className="hero-visual reveal">
            <div className="scene-label scene-label-top"><span className="pulse-dot" /> LIVE SYSTEMS VIEW</div>
            <div className="scene-grid" />
            <div className="route route-one"><i /><i /><i /><i /></div>
            <div className="route route-two"><i /><i /><i /></div>
            <div className="port-orbit orbit-a" /><div className="port-orbit orbit-b" />
            <div className="hero-ship"><div className="ship-body"><div className="ship-cabin" /><div className="ship-deck"><span /><span /><span /><span /><span /><span /></div></div><div className="ship-base" /></div>
            <div className="container-stack stack-a"><span /><span /><span /></div>
            <div className="container-stack stack-b"><span /><span /></div>
            <div className="scene-card card-coordinates"><CircleDot size={13} /><span>ROUTE 08</span><strong>Port → Warehouse</strong></div>
            <div className="scene-card card-status"><span className="status-tag">OPERATIONAL</span><strong>Supply chain<br />in motion</strong><div className="mini-bars"><i /><i /><i /><i /><i /></div></div>
            <div className="scene-footer"><span>COORDINATES 09°17'N 78°52'E</span><span>01 — 04</span></div>
          </div>
        </section>

        <section className="statement section-pad reveal" id="about">
          <div className="section-kicker">01 / PROFILE</div>
          <div className="statement-content"><h2>From digital systems<br />to <em>physical flow.</em></h2><div className="statement-text"><p>My MBA in Logistics &amp; Shipping Management is shaping my understanding of how goods, documents, and decisions move together. My BCA background adds a practical technology foundation to that operational perspective.</p><p>I am interested in making logistics more organized, visible, and reliable — from the warehouse floor to the shipping desk.</p><a className="text-link" href={linkedinUrl} target="_blank" rel="noopener noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a><div className="profile-card"><div className="profile-photo-wrap"><img src="/assets/jiyath_passport_white_bg.jpeg" alt="Mohamed Jiyath in formal professional attire" loading="lazy" /></div><div className="profile-card-copy"><span>PROFILE / 01</span><strong>Mohamed Jiyath</strong><small>MBA Logistics &amp; Shipping Management Candidate</small></div><CircleDot size={14} className="profile-card-mark" /></div></div></div>
        </section>

        <section className="dark-section section-pad" id="interests">
          <div className="section-kicker light">02 / CAREER DIRECTION</div>
          <div className="interest-head"><h2>Where I want to<br /><em>make an impact.</em></h2><p>Focused on the operational backbone of trade — where planning, documentation, and precision create dependable movement.</p></div>
          <div className="interest-grid">{interests.map((interest, index) => <div className="interest-item reveal" key={interest}><span>0{index + 1}</span><strong>{interest}</strong><ArrowUpRight size={18} /></div>)}</div>
        </section>

        <section className="skills-section section-pad" id="skills">
          <div className="section-kicker">03 / CAPABILITIES</div>
          <div className="skills-head"><h2>Practical skills for<br /><em>real operations.</em></h2><p>My technical toolkit supports the work — helping me document clearly, understand inventory, and communicate across teams.</p></div>
          <div className="skill-columns">
            <SkillGroup icon={<Boxes />} title="Logistics skills" items={logisticsSkills} accent="blue" />
            <SkillGroup icon={<BarChart3 />} title="Supporting technical skills" items={technicalSkills} accent="gold" />
            <SkillGroup icon={<Network />} title="Professional skills" items={professionalSkills} accent="green" />
          </div>
        </section>

        <section className="journey-section section-pad" id="journey">
          <div className="section-kicker">04 / THE JOURNEY</div><div className="journey-head"><h2>Learning the<br /><em>full picture.</em></h2><p>Each step adds a different lens to the way I understand modern logistics and shipping.</p></div>
          <div className="timeline">
            <TimelineItem year="2026 — Present" title="Master of Business Administration (MBA)" subtitle="Logistics & Shipping Management" place="ASET Institutions Group, Chennai" icon={<Ship />} active />
            <TimelineItem year="2023 — 2026" title="Bachelor of Computer Applications (BCA)" subtitle="" place="Syed Hameed Arts & Science College, Kilakarai · Affiliated to Alagappa University" icon={<Sparkles />} />
            <TimelineItem year="2021 — 2023" title="Higher Secondary School" subtitle="" place="Khizrathul Jannah Hr. Sec. School, Kilakarai — Tamil Nadu State Board" icon={<GraduationCap />} />
            <TimelineItem year="June 2025 — July 2025" title="Cyber Security Intern" subtitle="Nexzon Enterprises" place="Academic internship experience in cyber security, assigned tasks, and team collaboration." icon={<BriefcaseBusiness />} />
          </div>
        </section>

        <section className="projects-section section-pad" id="projects">
          <div className="section-kicker light">05 / SELECTED WORK</div><div className="projects-head"><div><h2>Projects built<br /><em>for movement.</em></h2></div><p>Two Excel-based systems that translate logistics thinking into practical, trackable workflows.</p></div>
          <div className="project-list"><ProjectCard number="01" type="INVENTORY OPERATIONS" title="Warehouse Inventory Management & Optimization" description="An Excel-based warehouse inventory management system built to keep SKU-level stock, purchasing, issues, valuation, and reorder decisions visible." icon={<Warehouse />} tags={['SKU tracking', 'Reorder analysis', 'Inventory dashboard']} points={['Purchases, sales/issues & closing stock', 'Inventory valuation, reorder level & quantity', 'Stock-out risk and stock status']} /><ProjectCard number="02" type="SHIPPING DOCUMENTATION" title="Import Shipment Documentation & Tracking System" description="An Excel-based import shipment tracking system for keeping container information, shipment status, customs, and the document trail together." icon={<FileCheck2 />} tags={['Shipment tracking', 'Document tracker', 'Shipment dashboard']} points={['ETD/ETA, arrival & customs status', 'Commercial Invoice, Packing List, Bill of Lading, Certificate of Origin, Insurance Document, Bill of Entry & Delivery Order', 'Delayed, pending, port-wise & supplier-wise views']} /></div>
        </section>

        <section className="details-section section-pad">
          <div className="details-grid">
            <div className="detail-panel reveal"><div className="section-kicker">06 / CERTIFICATIONS</div><h2>Always staying<br /><em>in motion.</em></h2><div className="cert-list">{certifications.map(([name, issuer]) => <div className="cert-row" key={name}><Award size={16} /><span>{name}</span><small>{issuer}</small></div>)}</div></div>
            <div className="detail-panel reveal"><div className="section-kicker">07 / ACHIEVEMENTS</div><h2>Grounded in<br /><em>progress.</em></h2><ul className="achievement-list"><li><Check size={16} />Successfully completed the International Transport and Logistics course.</li><li><Check size={16} />Successfully passed the final course assessment and earned a Certificate of Achievement.</li><li><Check size={16} />Completed professional certifications and internships in Data Analytics and Artificial Intelligence.</li><li><Check size={16} />Completed additional certifications in Python Programming and MongoDB.</li><li><Check size={16} />Participated in Logistics Management and Supply Chain Management learning activities and seminars.</li></ul></div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact"><div className="contact-orb" /><div className="section-kicker light">08 / CONTACT</div><div className="contact-content"><h2>Let’s move<br /><em>forward.</em></h2><p>Open to conversations about logistics operations, shipping, supply chain, import &amp; export, and warehouse opportunities.</p><div className="contact-actions"><a className="button button-light" href="mailto:mohamedjiyath7866@gmail.com"><Mail size={17} /> Email me</a><a className="button button-outline-light" href={linkedinUrl} target="_blank" rel="noopener noreferrer"><Linkedin size={17} /> LinkedIn</a></div></div><div className="contact-info"><a href="tel:+919500698589"><Phone size={16} /> +91 9500698589</a><a href="mailto:mohamedjiyath7866@gmail.com"><Mail size={16} /> mohamedjiyath7866@gmail.com</a><span><MapPin size={16} /> Chennai, Tamil Nadu, India</span></div></section>
      </main>
      <footer className="footer"><span>MOHAMED JIYATH <b>·</b> LOGISTICS &amp; SHIPPING</span><span>© 2026</span><a href="#top">Back to top <ChevronDown size={14} /></a></footer>
    </div>
  );
}

function SkillGroup({ icon, title, items, accent }: { icon: ReactNode; title: string; items: string[]; accent: string }) {
  return <div className={`skill-group ${accent}`}><div className="skill-icon">{icon}</div><h3>{title}</h3><ul>{items.map((item) => <li key={item}><span /><b>{item}</b></li>)}</ul></div>;
}

function TimelineItem({ year, title, subtitle, place, icon, active = false }: { year: string; title: string; subtitle: string; place: string; icon: ReactNode; active?: boolean }) {
  return <div className={`timeline-item ${active ? 'active' : ''}`}><div className="timeline-marker">{icon}</div><div className="timeline-year">{year}</div><div className="timeline-copy"><h3>{title}</h3>{subtitle && <h4>{subtitle}</h4>}<p>{place}</p></div></div>;
}

function ProjectCard({ number, type, title, description, icon, tags, points }: { number: string; type: string; title: string; description: string; icon: ReactNode; tags: string[]; points: string[] }) {
  return <article className="project-card reveal"><div className="project-visual"><div className="project-number">{number}</div><div className="project-icon">{icon}</div><div className="project-lines"><span /><span /><span /><span /></div><div className="project-orbit" /><div className="project-label">{type}</div></div><div className="project-copy"><div className="project-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div><h3>{title}</h3><p>{description}</p><ul>{points.map((point) => <li key={point}><Check size={14} />{point}</li>)}</ul><a className="text-link" href="#contact">Discuss this project <ArrowUpRight size={15} /></a></div></article>;
}

export default App;
