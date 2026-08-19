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
import rawProfile from './data/generatedProfile';
import type { GeneratedProfile } from './data/profileTypes';

const profile = rawProfile as GeneratedProfile;

const resumeFileName = 'Mohamed-Jiyath-Resume.pdf';
const resumePath = profile.resume;
const aboutParagraphs = profile.about
  .split(/\n+/)
  .map((paragraph) => paragraph.trim())
  .filter(Boolean);

const journeyItems = [
  ...profile.education.map((item) => ({
    year: item.period,
    title: item.degree,
    subtitle: item.specialization,
    place: item.institution,
    icon: pickTimelineIcon(item.degree, item.specialization, 'education'),
    active: item.active,
  })),
  ...profile.experience.map((item) => ({
    year: item.period,
    title: item.title,
    subtitle: item.organization,
    place: item.summary,
    icon: pickTimelineIcon(item.title, item.organization, 'experience'),
    active: /Present/i.test(item.period),
  })),
  ...profile.internships.map((item) => ({
    year: item.period,
    title: item.title,
    subtitle: item.organization,
    place: item.summary,
    icon: pickTimelineIcon(item.title, item.organization, 'internship'),
    active: /Present/i.test(item.period),
  })),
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
        <a className="brand" href="#top" onClick={closeMenu} aria-label={`${profile.name} home`}>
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
            <p className="hero-lede">{profile.about || profile.headline}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects" onClick={scrollToProjects}>View projects <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href={resumePath} download={resumeFileName}>Download resume <Download size={16} /></a>
            </div>
            <div className="hero-meta">
              <span><MapPin size={15} /> {profile.location}</span>
              <span className="meta-separator" />
              <span>Available for opportunities</span>
            </div>
          </div>
          <div className="hero-visual reveal">
            <div className="scene-label scene-label-top"><span className="pulse-dot" /> LIVE SYSTEMS VIEW</div>
            <div className="scene-grid" />
            <div className="route route-one"><i /><i /><i /><i /></div>
            <div className="route route-two"><i /><i /><i /></div>
            <div className="port-orbit orbit-a" />
            <div className="port-orbit orbit-b" />
            <div className="hero-ship">
              <div className="ship-body">
                <div className="ship-cabin" />
                <div className="ship-deck"><span /><span /><span /><span /><span /><span /></div>
              </div>
              <div className="ship-base" />
            </div>
            <div className="container-stack stack-a"><span /><span /><span /></div>
            <div className="container-stack stack-b"><span /><span /></div>
            <div className="scene-card card-coordinates"><CircleDot size={13} /><span>ROUTE 08</span><strong>Port - Warehouse</strong></div>
            <div className="scene-card card-status"><span className="status-tag">OPERATIONAL</span><strong>Supply chain<br />in motion</strong><div className="mini-bars"><i /><i /><i /><i /><i /></div></div>
            <div className="scene-footer"><span>COORDINATES 09 17'N 78 52'E</span><span>01 - 04</span></div>
          </div>
        </section>

        <section className="statement section-pad reveal" id="about">
          <div className="section-kicker">01 / PROFILE</div>
          <div className="statement-content">
            <h2>From digital systems<br />to <em>physical flow.</em></h2>
            <div className="statement-text">
              {aboutParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a>
              <div className="profile-card">
                <div className="profile-photo-wrap"><img src="/assets/jiyath_passport_white_bg.jpeg" alt={`${profile.name} in formal professional attire`} loading="lazy" /></div>
                <div className="profile-card-copy">
                  <span>PROFILE / 01</span>
                  <strong>{profile.name}</strong>
                  <small>{profile.headline}</small>
                </div>
                <CircleDot size={14} className="profile-card-mark" />
              </div>
            </div>
          </div>
        </section>

        <section className="dark-section section-pad" id="interests">
          <div className="section-kicker light">02 / CAREER DIRECTION</div>
          <div className="interest-head">
            <h2>Where I want to<br /><em>make an impact.</em></h2>
            <p>Focused on the operational backbone of trade - where planning, documentation, and precision create dependable movement.</p>
          </div>
          <div className="interest-grid">
            {profile.interests.map((interest, index) => (
              <div className="interest-item reveal" key={interest}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{interest}</strong>
                <ArrowUpRight size={18} />
              </div>
            ))}
          </div>
        </section>

        <section className="skills-section section-pad" id="skills">
          <div className="section-kicker">03 / CAPABILITIES</div>
          <div className="skills-head">
            <h2>Practical skills for<br /><em>real operations.</em></h2>
            <p>My technical toolkit supports the work - helping me document clearly, understand inventory, and communicate across teams.</p>
          </div>
          <div className="skill-columns">
            <SkillGroup icon={<Boxes />} title="Logistics skills" items={profile.skills.logistics} accent="blue" />
            <SkillGroup icon={<BarChart3 />} title="Supporting technical skills" items={profile.skills.technical} accent="gold" />
            <SkillGroup icon={<Network />} title="Professional skills" items={profile.skills.professional} accent="green" />
          </div>
        </section>

        <section className="journey-section section-pad" id="journey">
          <div className="section-kicker">04 / THE JOURNEY</div>
          <div className="journey-head">
            <h2>Learning the<br /><em>full picture.</em></h2>
            <p>Each step adds a different lens to the way I understand modern logistics and shipping.</p>
          </div>
          <div className="timeline">
            {journeyItems.map((item) => (
              <TimelineItem
                key={`${item.year}-${item.title}-${item.subtitle}`}
                year={item.year}
                title={item.title}
                subtitle={item.subtitle}
                place={item.place}
                icon={item.icon}
                active={item.active}
              />
            ))}
          </div>
        </section>

        <section className="projects-section section-pad" id="projects">
          <div className="section-kicker light">05 / SELECTED WORK</div>
          <div className="projects-head">
            <div><h2>Projects built<br /><em>for movement.</em></h2></div>
            <p>Two Excel-based systems that translate logistics thinking into practical, trackable workflows.</p>
          </div>
          <div className="project-list">
            {profile.projects.map((project, index) => (
              <ProjectCard
                key={project.number + project.title}
                number={project.number}
                type={project.type}
                title={project.title}
                description={project.description}
                icon={pickProjectIcon(project.title, index)}
                tags={project.tags}
                points={project.points}
              />
            ))}
          </div>
        </section>

        <section className="details-section section-pad">
          <div className="details-grid">
            <div className="detail-panel reveal">
              <div className="section-kicker">06 / CERTIFICATIONS</div>
              <h2>Always staying<br /><em>in motion.</em></h2>
              <div className="cert-list">
                {profile.certifications.map((certification) => (
                  <div className="cert-row" key={certification.name}>
                    <Award size={16} />
                    <span>{certification.name}</span>
                    <small>{formatCertificationMeta(certification.issuer, certification.date)}</small>
                  </div>
                ))}
              </div>
            </div>
            <div className="detail-panel reveal">
              <div className="section-kicker">07 / ACHIEVEMENTS</div>
              <h2>Grounded in<br /><em>progress.</em></h2>
              <ul className="achievement-list">
                {profile.achievements.map((achievement) => (
                  <li key={achievement}><Check size={16} />{achievement}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="contact-orb" />
          <div className="section-kicker light">08 / CONTACT</div>
          <div className="contact-content">
            <h2>Let&apos;s move<br /><em>forward.</em></h2>
            <p>Open to conversations about logistics operations, shipping, supply chain, import and export, and warehouse opportunities.</p>
            <div className="contact-actions">
              <a className="button button-light" href={`mailto:${profile.email}`}><Mail size={17} /> Email me</a>
              <a className="button button-outline-light" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17} /> LinkedIn</a>
            </div>
          </div>
          <div className="contact-info">
            <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}><Phone size={16} /> {profile.phone}</a>
            <a href={`mailto:${profile.email}`}><Mail size={16} /> {profile.email}</a>
            <span><MapPin size={16} /> {profile.location}</span>
          </div>
        </section>
      </main>
      <footer className="footer"><span>{profile.name.toUpperCase()} <b>.</b> LOGISTICS &amp; SHIPPING</span><span>&copy; 2026</span><a href="#top">Back to top <ChevronDown size={14} /></a></footer>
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

function pickTimelineIcon(title: string, subtitle: string, kind: 'education' | 'experience' | 'internship') {
  if (kind !== 'education') {
    return <BriefcaseBusiness />;
  }

  const combined = `${title} ${subtitle}`.toLowerCase();

  if (combined.includes('logistics') || combined.includes('shipping') || combined.includes('mba')) {
    return <Ship />;
  }

  if (combined.includes('bachelor') || combined.includes('computer')) {
    return <Sparkles />;
  }

  return <GraduationCap />;
}

function pickProjectIcon(title: string, index: number) {
  const normalized = title.toLowerCase();

  if (normalized.includes('inventory') || normalized.includes('warehouse')) {
    return <Warehouse />;
  }

  if (normalized.includes('shipment') || normalized.includes('document')) {
    return <FileCheck2 />;
  }

  return index % 2 === 0 ? <Warehouse /> : <FileCheck2 />;
}

function formatCertificationMeta(issuer: string, date: string) {
  if (issuer && date) {
    return `${issuer} | ${date}`;
  }

  return issuer || date;
}

export default App;
