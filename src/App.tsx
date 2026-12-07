import { useEffect, useRef, useState, type DragEvent } from 'react';
import {
  Award,
  Briefcase,
  Calendar,
  Code2,
  Github,
  Globe,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Palette,
  Phone,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { BottomScrollbar } from './components/BottomScrollbar';
import { CharacterScene } from './components/CharacterScene';
import {
  PORTFOLIO_DATA,
  type ProjectItem,
  type SocialLink,
  type WinItem,
} from './data/portfolioData';

const SCROLL_SECTIONS = [
  { id: 'hero', label: 'Hero' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'wins', label: 'Wins' },
  { id: 'contact', label: 'Contact' },
];

function renderSocialIcon(iconKey: SocialLink['iconKey']) {
  switch (iconKey) {
    case 'linkedin':
      return <Linkedin size={18} />;
    case 'instagram':
      return <Instagram size={18} />;
    case 'github':
      return <Github size={18} />;
    case 'globe':
      return <Globe size={18} />;
    case 'mail':
      return <Mail size={18} />;
    case 'phone':
      return <Phone size={18} />;
  }
}

function SocialCard({ social, alignRight = false }: { social: SocialLink; alignRight?: boolean }) {
  const isExternal = social.url.startsWith('http');
  return (
    <a
      href={social.url}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={alignRight ? 'sky-card sky-card-right' : 'sky-card'}
      style={{
        textDecoration: 'none',
        color: 'inherit',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.75rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 10,
            display: 'grid',
            placeItems: 'center',
            background: 'rgba(14, 165, 233, 0.18)',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            color: '#7dd3fc',
            flexShrink: 0,
          }}
        >
          {renderSocialIcon(social.iconKey)}
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{social.label}</div>
          <div
            className="font-mono-tech"
            style={{
              fontSize: '0.75rem',
              color: '#94a3b8',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {social.handle}
          </div>
        </div>
      </div>
    </a>
  );
}

function ProjectCard({ proj, alignRight = false }: { proj: ProjectItem; alignRight?: boolean }) {
  return (
    <article className={alignRight ? 'sky-card sky-card-right' : 'sky-card'}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          marginBottom: '0.45rem',
          flexWrap: 'wrap',
        }}
      >
        <span className="font-mono-tech" style={{ fontSize: '0.72rem', color: '#38bdf8', fontWeight: 700 }}>
          {proj.code} • {proj.category}
        </span>
        <span className="font-mono-tech" style={{ fontSize: '0.72rem', color: '#bae6fd', fontWeight: 700 }}>
          {proj.status}
        </span>
      </div>
      <h3 style={{ margin: '0 0 0.2rem', fontSize: '1.06rem' }}>{proj.title}</h3>
      {proj.subtitle && (
        <div
          className="font-mono-tech"
          style={{ fontSize: '0.73rem', color: '#7dd3fc', marginBottom: '0.45rem' }}
        >
          {proj.subtitle}
        </div>
      )}
      {proj.summary && (
        <p style={{ margin: '0 0 0.6rem', fontSize: '0.83rem', color: '#cbd5e1', lineHeight: 1.55 }}>
          {proj.summary}
        </p>
      )}
      {proj.highlights && proj.highlights.length > 0 && (
        <ul
          style={{
            margin: '0 0 0.55rem',
            paddingLeft: '1.1rem',
            fontSize: '0.8rem',
            color: '#cbd5e1',
            lineHeight: 1.52,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.38rem',
          }}
        >
          {proj.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {(proj.date || (proj.tags && proj.tags.length > 0)) && (
        <div
          className="font-mono-tech"
          style={{ fontSize: '0.71rem', color: '#7dd3fc', letterSpacing: '0.03em' }}
        >
          {[proj.date, ...(proj.tags ?? [])].filter(Boolean).join(' · ')}
        </div>
      )}
    </article>
  );
}

function WinCard({ win, alignRight = false }: { win: WinItem; alignRight?: boolean }) {
  return (
    <article className={alignRight ? 'sky-card sky-card-right' : 'sky-card'}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          marginBottom: '0.45rem',
          flexWrap: 'wrap',
        }}
      >
        <span className="font-mono-tech" style={{ fontSize: '0.72rem', color: '#38bdf8', fontWeight: 700 }}>
          {win.code}
        </span>
        <span className="font-mono-tech" style={{ fontSize: '0.72rem', color: '#bae6fd', fontWeight: 700 }}>
          {win.placement}
        </span>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.45rem',
          marginBottom: '0.25rem',
        }}
      >
        <Trophy size={16} style={{ color: '#38bdf8', flexShrink: 0 }} />
        <h3 style={{ margin: 0, fontSize: '1.02rem' }}>{win.title}</h3>
      </div>
      <div
        className="font-mono-tech"
        style={{ fontSize: '0.72rem', color: '#7dd3fc', marginBottom: '0.45rem' }}
      >
        {win.organizer}
      </div>
      <p style={{ margin: '0 0 0.65rem', fontSize: '0.83rem', color: '#cbd5e1', lineHeight: 1.5 }}>
        {win.summary}
      </p>
      <div
        className="font-mono-tech"
        style={{ fontSize: '0.71rem', color: '#7dd3fc', letterSpacing: '0.03em' }}
      >
        {[win.date, ...(win.tags ?? [])].filter(Boolean).join(' · ')}
      </div>
    </article>
  );
}

export default function App() {
  const [stageIndex, setStageIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [customModelUrl, setCustomModelUrl] = useState<string | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  const loadGlbFile = (file: File) => {
    if (!file.name.toLowerCase().endsWith('.glb') && !file.name.toLowerCase().endsWith('.gltf')) {
      return;
    }
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }
    const nextUrl = URL.createObjectURL(file);
    objectUrlRef.current = nextUrl;
    setCustomModelUrl(nextUrl);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      loadGlbFile(file);
    }
  };

  return (
    <div onDragOver={(e) => e.preventDefault()} onDrop={handleDrop}>
      {/* Single Persistent Centered 3D Stage (Scroll-Choreographed) */}
      <CharacterScene
        modelUrl={customModelUrl}
        onScrollStageChange={setStageIndex}
      />

      {/* Top Glassmorphic Navbar (disappears on scroll) */}
      <nav className={isScrolled ? 'sky-nav sky-nav-hidden' : 'sky-nav'}>
        <div className="sky-nav-inner">
          <a href="#hero" className="sky-brand">
            <span className="sky-emblem" aria-hidden="true">
              KL
            </span>
            <div>
              <div className="font-display" style={{ fontSize: '1.08rem', lineHeight: 1 }}>
                {PORTFOLIO_DATA.name}
              </div>
            </div>
          </a>

          <div className="sky-nav-links">
            <a href="#about" style={{ color: stageIndex === 1 ? '#38bdf8' : undefined }}>
              01. About
            </a>
            <a href="#skills" style={{ color: stageIndex === 2 ? '#38bdf8' : undefined }}>
              02. Skills
            </a>
            <a href="#projects" style={{ color: stageIndex === 3 ? '#38bdf8' : undefined }}>
              03. Projects
            </a>
            <a href="#wins" style={{ color: stageIndex === 4 ? '#38bdf8' : undefined }}>
              04. Wins
            </a>
            <a href="#contact" style={{ color: stageIndex === 5 ? '#38bdf8' : undefined }}>
              05. Contact
            </a>
          </div>

          <a href="#contact" className="sky-btn sky-btn-primary" style={{ padding: '0.45rem 0.9rem' }}>
            <Mail size={14} />
            <span>Connect</span>
          </a>
        </div>
      </nav>

      {/* Scrollable Content Overlay Surrounding Centered 3D Model */}
      <div className="sky-overlay">
        {/* CHAPTER 0: HERO — Full Name on Top + 3D Character in Center */}
        <header id="hero" className="sky-hero">
          <div className="sky-hero-header">
            <h1 className="sky-hero-name font-display">
              {PORTFOLIO_DATA.firstName} {PORTFOLIO_DATA.middleName} <span>{PORTFOLIO_DATA.lastName}</span>
            </h1>
          </div>
        </header>

        {/* CHAPTERS 1–5: Left & Right Content Around Centered 3D Character */}
        <main className="sky-chapters">
          {/* CHAPTER 1: ABOUT & EDUCATION */}
          <section id="about" className="sky-chapter">
            <div className="sky-wing">
              <div>
                <div className="sky-chapter-tag">01 // ABOUT</div>
                <h2 className="sky-chapter-title font-display">BACKGROUND</h2>
              </div>

              <article className="sky-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    color: '#7dd3fc',
                    marginBottom: '0.75rem',
                  }}
                >
                  <GraduationCap size={20} />
                  <h3 style={{ margin: 0, fontSize: '1.02rem', textTransform: 'uppercase' }}>
                    Dual Academic Track
                  </h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                  {PORTFOLIO_DATA.education.map((edu) => (
                    <div
                      key={edu.id}
                      style={{
                        paddingBottom: '0.75rem',
                        borderBottom: '1px solid rgba(186, 230, 253, 0.1)',
                      }}
                    >
                      <div
                        className="font-mono-tech"
                        style={{ fontSize: '0.68rem', color: '#38bdf8', marginBottom: '0.2rem' }}
                      >
                        {edu.trackLabel}
                      </div>
                      <p style={{ margin: '0 0 0.25rem', fontWeight: 700, fontSize: '0.98rem' }}>
                        {edu.institution}
                      </p>
                      <p style={{ margin: '0 0 0.45rem', color: '#cbd5e1', fontSize: '0.83rem', lineHeight: 1.45 }}>
                        {edu.degree}
                      </p>
                      <div className="font-mono-tech" style={{ fontSize: '0.73rem', color: '#7dd3fc' }}>
                        {edu.duration} · {edu.location}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </div>

            <div className="sky-center-spacer" />

            <div className="sky-wing">
              <article className="sky-card sky-card-right">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    color: '#7dd3fc',
                    marginBottom: '0.65rem',
                  }}
                >
                  <Sparkles size={20} />
                  <h3 style={{ margin: 0, fontSize: '1.02rem', textTransform: 'uppercase' }}>
                    Profile
                  </h3>
                </div>
                <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.84rem', lineHeight: 1.58 }}>
                  {PORTFOLIO_DATA.bio}
                </p>
              </article>

              <article className="sky-card sky-card-right">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    color: '#7dd3fc',
                    marginBottom: '0.7rem',
                  }}
                >
                  <Briefcase size={19} />
                  <h3 style={{ margin: 0, fontSize: '0.98rem', textTransform: 'uppercase' }}>
                    Professional Experience
                  </h3>
                </div>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.65rem',
                  }}
                >
                  {PORTFOLIO_DATA.experiences.map((exp) => (
                    <li
                      key={exp.id}
                      style={{
                        paddingBottom: '0.55rem',
                        borderBottom: '1px solid rgba(186, 230, 253, 0.08)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'baseline',
                          gap: '0.5rem',
                          fontSize: '0.84rem',
                        }}
                      >
                        <strong>{exp.org}</strong>
                        <span className="font-mono-tech" style={{ fontSize: '0.69rem', color: '#7dd3fc', flexShrink: 0 }}>
                          {exp.period}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#cbd5e1', marginTop: '0.18rem' }}>
                        {exp.role}
                        {exp.location ? ` · ${exp.location}` : ''}
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </section>

          {/* CHAPTER 2: SKILLS & CERTIFICATIONS */}
          <section id="skills" className="sky-chapter">
            <div className="sky-wing">
              <div>
                <div className="sky-chapter-tag">02 // CAPABILITIES</div>
                <h2 className="sky-chapter-title font-display">SKILLS & STACK</h2>
              </div>

              {PORTFOLIO_DATA.skillGroups.map((group, idx) => (
                <article key={group.id} className="sky-card">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      color: '#38bdf8',
                      marginBottom: '0.35rem',
                    }}
                  >
                    {idx === 0 ? <Code2 size={18} /> : <Palette size={18} />}
                    <h3 style={{ margin: 0, fontSize: '0.96rem', letterSpacing: '0.04em' }}>
                      {group.title}
                    </h3>
                  </div>
                  <p style={{ margin: '0 0 0.75rem', fontSize: '0.78rem', color: '#94a3b8' }}>
                    {group.subtitle}
                  </p>
                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.45rem',
                    }}
                  >
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          fontSize: '0.82rem',
                          paddingBottom: '0.35rem',
                          borderBottom: '1px solid rgba(186, 230, 253, 0.08)',
                        }}
                      >
                        <span>{item.name}</span>
                        <span className="font-mono-tech" style={{ fontSize: '0.7rem', color: '#7dd3fc' }}>
                          {item.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="sky-center-spacer" />

            <div className="sky-wing">
              <article className="sky-card sky-card-right">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: '#38bdf8',
                    marginBottom: '0.35rem',
                  }}
                >
                  <Award size={18} />
                  <h3 style={{ margin: 0, fontSize: '0.96rem', letterSpacing: '0.04em' }}>
                    CERTIFICATIONS & COURSES
                  </h3>
                </div>
                <p style={{ margin: '0 0 0.75rem', fontSize: '0.78rem', color: '#94a3b8' }}>
                  Verified Bootcamps, AI Programs & Creative Honors
                </p>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.55rem',
                  }}
                >
                  {PORTFOLIO_DATA.courses.map((course) => (
                    <li
                      key={course.id}
                      style={{
                        paddingBottom: '0.45rem',
                        borderBottom: '1px solid rgba(186, 230, 253, 0.08)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          fontSize: '0.81rem',
                          fontWeight: 600,
                        }}
                      >
                        <span>{course.title}</span>
                        <span
                          className="font-mono-tech"
                          style={{ fontSize: '0.68rem', color: '#7dd3fc', flexShrink: 0 }}
                        >
                          {course.period}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.73rem', color: '#94a3b8', marginTop: '0.15rem' }}>
                        {course.issuer}
                        {course.credentialId ? ` • ID: ${course.credentialId}` : ''}
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </section>

          {/* CHAPTER 3: PROJECTS (Dedicated Section) */}
          <section id="projects" className="sky-chapter">
            <div className="sky-wing">
              <div>
                <div className="sky-chapter-tag">03 // ENGINEERING</div>
                <h2 className="sky-chapter-title font-display">PROJECTS</h2>
              </div>

              {PORTFOLIO_DATA.projects.slice(0, 3).map((proj) => (
                <ProjectCard key={proj.id} proj={proj} />
              ))}
            </div>

            <div className="sky-center-spacer" />

            <div className="sky-wing">
              {PORTFOLIO_DATA.projects.slice(3).map((proj) => (
                <ProjectCard key={proj.id} proj={proj} alignRight />
              ))}
            </div>
          </section>

          {/* CHAPTER 4: WINS & ACHIEVEMENTS (Separate Section) */}
          <section id="wins" className="sky-chapter">
            <div className="sky-wing">
              <div>
                <div className="sky-chapter-tag">04 // ACHIEVEMENTS</div>
                <h2 className="sky-chapter-title font-display">WINS & HONORS</h2>
              </div>

              {PORTFOLIO_DATA.wins.slice(0, 3).map((win) => (
                <WinCard key={win.id} win={win} />
              ))}
            </div>

            <div className="sky-center-spacer" />

            <div className="sky-wing">
              {PORTFOLIO_DATA.wins.slice(3).map((win) => (
                <WinCard key={win.id} win={win} alignRight />
              ))}
            </div>
          </section>

          {/* CHAPTER 5: CONTACT & LINKS */}
          <section id="contact" className="sky-chapter">
            <div className="sky-wing">
              <div>
                <div className="sky-chapter-tag">05 // CONNECT</div>
                <h2 className="sky-chapter-title font-display">GET IN TOUCH</h2>
              </div>

              {PORTFOLIO_DATA.socials.slice(0, 3).map((social) => (
                <SocialCard key={social.id} social={social} />
              ))}
            </div>

            <div className="sky-center-spacer" />

            <div className="sky-wing">
              {PORTFOLIO_DATA.socials.slice(3).map((social) => (
                <SocialCard key={social.id} social={social} alignRight />
              ))}

              <div
                className="sky-card sky-card-right"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 10,
                      display: 'grid',
                      placeItems: 'center',
                      background: 'rgba(14, 165, 233, 0.18)',
                      border: '1px solid rgba(56, 189, 248, 0.3)',
                      color: '#7dd3fc',
                      flexShrink: 0,
                    }}
                  >
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{PORTFOLIO_DATA.location}</div>
                    <div
                      className="font-mono-tech"
                      style={{
                        fontSize: '0.74rem',
                        color: '#94a3b8',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                      }}
                    >
                      <Calendar size={12} />
                      <span>DOB: {PORTFOLIO_DATA.dateOfBirth}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <footer className="sky-footer font-mono-tech">
        © 2026 {PORTFOLIO_DATA.name} • {PORTFOLIO_DATA.location}
      </footer>

      <BottomScrollbar sections={SCROLL_SECTIONS} activeStage={stageIndex} />
    </div>
  );
}
