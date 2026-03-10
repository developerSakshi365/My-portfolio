import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import './Home.css'

// ─── Import project screenshots (add your files to src/assets/projects/) ───
import voiceAssistant from '../assets/projects/voiceAssistant.png'
import chatbot from '../assets/projects/chatbot.png'
import AutomatedResumeParser from '../assets/projects/AutomatedResumeParser.png'
import AirlineReservation from '../assets/projects/AirlineReservation.png'

// ─── Import certificate images (add your files to src/assets/certificates/) ───
import codecTechnology from '../assets/certificates/codecTechnology.png'
import fullStackDevelopement   from '../assets/certificates/fullStackDevelopement.png'
import ethicalHacking    from '../assets/certificates/ethicalHacking.png'
import TataQuiz    from '../assets/certificates/TataQuiz.jpg'
import ocOfTheItechnothon    from '../assets/certificates/ocOfTheItechnothon.png'

// ─── DATA ───────────────────────────────────────────────
const EDUCATION = [
  {
    id: '01', years: '2023 – 2026',
    degree: 'BSc Information Technology',
    school: 'Sophia College for Women · University of Mumbai',
    grade: '9.36 CGPA', current: true,
  },
  {
    id: '02', years: '2021 – 2023',
    degree: 'Higher Secondary Certificate (HSC) — Science',
    school: 'Mother Mary Junior College',
  },
  {
    id: '03', years: '2021',
    degree: 'Secondary School Certificate (SSC)',
    school: 'Om Swami Vivekanand High School',
  },
]

const PROJECTS = [
  {
    id: '01', featured: true,
    title: 'Voice-controlled Desktop Assistant',
    desc: 'Voice-controlled AI desktop assistant that allows users to operate their system using spoken commands. It uses real-time speech recognition, NLP, and intelligent automation to open apps, search information, manage files, and respond via voice and GUI—similar to Siri or Alexa.',
    tech: ['Python 3.10', 'PyQt', 'SpeechRecognition', 'Custom NLP'],
    github: 'https://github.com/developerSakshi365/AURA---Voice-Controlled-Assistant',
    img: voiceAssistant,
  },
  {
    id: '02', featured: false,
    title: 'Chatbot',
    desc: 'This project is an AI-powered Customer Support Chatbot developed to assist users with their queries in real-time. Users can ask questions, and the chatbot responds intelligently using Natural Language Processing techniques.',
    tech: ['React.js','Python', 'FastAPI ', 'SQLite'],
    github: 'https://github.com/developerSakshi365/Chatbot',
    Deploy_Link: 'https://chatbot-woad-one.vercel.app/',
    img: chatbot, // replace with: portfolioImg
  },
  {
    id: '03', featured: false,
    title: 'Automated Resume Parser',
    desc: 'An Automated Resume Parser is a full-stack web application that extracts structured information from uploaded resumes (PDF files) such as Name, Email, Phone Number, Skills, and Education using Natural Language Processing (NLP). The parsed data is stored in a PostgreSQL database and displayed in a web dashboard.',
    tech: ['React.js','Python', 'PDFPlumber ','PostgreSQL'],
    github: 'https://github.com/developerSakshi365/automated-resume-parser',
    Deploy_Link: 'https://automated-resume-parser.vercel.app/',
    img: AutomatedResumeParser, 
  },
  {
    id: '04', featured: false,
    title: 'Flight Reservation and Management System',
    desc: 'The Flight Reservation and Management System is a Java-based web application designed to simplify flight booking and management.It enables users to register, log in, search and book flights, while admins can manage flight details and view user messages.The application also integrates the Jakarta Mail API to send email notifications after flight bookings or cancellations.',
    tech: ['Java (NetBeans IDE)','Java Servlets', 'JSP ','MySQL','Email & Google Sign-up'],
    github: 'https://github.com/developerSakshi365/Airline-reservation-and-management-system',
    YT_video:'https://youtu.be/mlba8WPLlZE?si=tMO0gR74BrWrX9cw',
    img: AirlineReservation, 
  },
  
]

const SKILL_GROUPS = [
  { label: 'Web',        skills: ['HTML5', 'CSS3', 'JavaScript', 'React','Bootstrap','Angular'] },
  { label: 'Languages',  skills: ['Python','C', 'C++', 'Java','JEE'] },
  { label: 'Database',   skills: ['MySQL', 'MongoDB', 'SQL','SQLite','PostgreSQL'] },
  { label: 'Tools',      skills: ['Git', 'GitHub', 'VS Code', 'Pycharm','cursor'] },
]

const CERTIFICATIONS = [
  { id: '01', title: 'Python developer Internship completion Certificate',  issuer: 'Codec Technology', date: 'January 2026',    img: codecTechnology },
  { id: '02', title: 'Full stack developemt with React and Node.js',    issuer: 'Sophia college for women', date: 'July 2025',     img: fullStackDevelopement },
  { id: '03', title: 'Ethical Hacking',     issuer: 'Sophia college for women', date: 'August 2024', img: ethicalHacking },
  { id: '04', title: 'Tata Quiz Participation Certificate',     issuer: 'Tata Crucible', date: ' 2025', img: TataQuiz },
  { id: '04', title: 'Marketing OC Member',     issuer: 'Tech fest (ITECHNOTHON25)', date: 'January 2025', img: ocOfTheItechnothon },
]

const ACHIEVEMENTS = [
  { id: '01', title: 'Coding Competition',  detail: 'Inter-college · Participated' },
  { id: '02', title: 'Hackathon',           detail: '24hrs · Working Prototype Built' },
  { id: '03', title: 'Technical Workshop',  detail: 'Cybersecurity Fundamentals' },
  { id: '04', title: 'College Tech Fest',   detail: 'Event Volunteer' },
]

const INTERESTS = ['Software Development', 'Web Development', 'Problem Solving']

// ─── HOOK: scroll reveal ────────────────────────────────
function useReveal() {
  const refs = useRef([])
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    refs.current.forEach(el => el && obs.observe(el))
    return () => obs.disconnect()
  }, [])
  const addRef = (el) => { if (el && !refs.current.includes(el)) refs.current.push(el) }
  return addRef
}

// ─── COMPONENT ──────────────────────────────────────────
export default function Home() {
  const navigate = useNavigate()
  const ref = useReveal()

  // Parallax hero ghost text
  useEffect(() => {
    const ghost = document.querySelector('.hero__ghost')
    const onScroll = () => {
      if (ghost) ghost.style.transform = `translateX(-50%) translateY(calc(-50% + ${window.scrollY * 0.25}px))`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="home-page">

      {/* ════════════════════════════════════════
          HERO
      ════════════════════════════════════════ */}
      <section id="hero" className="hero">
        <div className="hero__grid" />
        <div className="hero__glow" />
        {/* <span className="hero__ghost" aria-hidden="true">SAKSHI</span> */}

        {/* Top-right stats */}
        <div className="hero__stats">
          <div className="stat">
            <div className="stat__num">9.36</div>
            <div className="stat__label">CGPA</div>
          </div>
          <div className="stat">
            <div className="stat__num">5+</div>
            <div className="stat__label">Projects</div>
          </div>
          <div className="stat">
            <div className="stat__num">2026</div>
            <div className="stat__label">Graduate</div>
          </div>
        </div>

        <div className="hero__content">
          <p className="hero__tag">
            {/* <span className="hero__tag-line" /> */}
            Available for Work · Mumbai, IN
          </p>

          <h1 className="hero__title">
            SAKSHI<br />
            <em>Vishwakarma</em><br />
            {/* BUILDS. */}
          </h1>

          <div className="hero__bottom">
            <p className="hero__desc">
              BSc Information Technology · Sophia College for Women<br />
              <strong>Software Developer</strong> passionate about crafting
              bold digital products and clean, intentional code.
            </p>
            <div className="hero__ctas">
              <button
                className="btn-fill"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                See My Work →
              </button>
              <button
                className="btn-ghost"
                onClick={() => navigate('/contact')}
              >
                Reach Out
              </button>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="hero__scroll-hint">
          <div className="hero__scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ════════════════════════════════════════
          ABOUT
      ════════════════════════════════════════ */}
      <section id="about" className="section about-section">
        {/* <span className="ghost-text about-section__ghost">ABOUT</span> */}
        <div className="section-label reveal" ref={ref}>01 — About Me</div>

        <div className="about-inner">
          {/* Left: bio */}
          <div className="about-left reveal" ref={ref}>
            {/* <h2 className="about-heading">
              Learning <em>and</em><br />
              Improving as<br />
              software developer
            </h2> */}
            <p className="about-body">
              Hello, I’m <strong>Sakshi Vishwakarma, </strong>a BSc IT student at Sophia College for Women, located in Mumbai.
            </p>
            <p className="about-body">
             I have experience in web development and software development, with knowledge of 
             technologies such as Python, Java, HTML, CSS, JavaScript, and React. </p>
            <p className="about-body">
             I enjoy developing interactive and responsive web applications and 
             working on both frontend and backend development.</p>
            <p className="about-body">
             I am passionate about building innovative digital solutions and
              continuously learning new technologies to grow as a software developer. </p>

            <div className="about-tags">
              {INTERESTS.map(i => (
                <span className="about-tag hover-target" key={i}>{i}</span>
              ))}
            </div>

            {/* <div className="about-extras">
              <div className="about-extra-card">🏏 Cricket Team</div>
              <div className="about-extra-card">⚽ Football</div>
              <div className="about-extra-card">🤝 Event Volunteer</div>
              <div className="about-extra-card">💡 Tech Fest</div>
            </div> */}
          </div>

          {/* Right: education timeline */}
          <div className="about-right reveal" ref={ref} style={{ transitionDelay: '0.15s' }}>
            <div className="edu-label">Education</div>
            <div className="edu-timeline">
              {EDUCATION.map((ed, i) => (
                <div className="edu-item" key={ed.id}>
                  <div className="edu-item__left">
                    <div className="edu-item__dot" />
                    {i < EDUCATION.length - 1 && <div className="edu-item__vert" />}
                  </div>
                  <div className="edu-item__right">
                    <div className="edu-item__year">{ed.years}</div>
                    {ed.current && <span className="edu-item__badge">Current</span>}
                    <div className="edu-item__degree">{ed.degree}</div>
                    <div className="edu-item__school">{ed.school}</div>
                    {ed.grade && <div className="edu-item__grade">{ed.grade}</div>}
                  </div>
                </div>
              ))}
            </div>

            {/* Career goal */}
            {/* <blockquote className="about-goal">
              "My goal is to become a skilled software developer and work on
              real-world applications that solve practical problems."
            </blockquote> */}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          PROJECTS
      ════════════════════════════════════════ */}
      <section id="projects" className="section projects-section">
        {/* <span className="ghost-text projects-section__ghost">WORK</span> */}
        <div className="section-label reveal" ref={ref}>02 — Projects</div>

        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <article
              key={p.id}
              className={`project-card hover-target reveal ${p.featured ? 'project-card--featured' : ''}`}
              ref={ref}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Screenshot or placeholder */}
              <div className="project-card__visual">
                {p.img ? (
                  <img src={p.img} alt={p.title} className="project-card__img" />
                ) : (
                  <div className="project-card__placeholder">
                    <span className="project-card__placeholder-num">{p.id}</span>
                    <p className="project-card__placeholder-hint">
                      Drop your screenshot in<br />
                      <code>src/assets/projects/</code>
                    </p>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="project-card__info">
                <div className="project-card__num">{p.id} {p.featured ? '· FEATURED' : ''}</div>
                <h3 className="project-card__title">{p.title}</h3>
                <p className="project-card__desc">{p.desc}</p>
                <div className="project-card__tech">
                  {p.tech.map(t => <span className="project-card__tech-pill" key={t}>{t}</span>)}
                </div>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-card__link hover-target"
                >
                  View on GitHub →
                </a>

                {p.Deploy_Link && (
                  <a
                    href={p.Deploy_Link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-card__link hover-target"
                  >
                    Live Site →
                  </a>
                )}

                {p.YT_video && (
                  <a
                    href={p.YT_video}
                    target="_blank"
                    rel="noreferrer"
                    className="project-card__link hover-target"
                  >
                    Watch Demo →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════
          SKILLS
      ════════════════════════════════════════ */}
      <section id="skills" className="section skills-section">
        <div className="section-label reveal" ref={ref}>03 — Technical Skills</div>

        <div className="skills-layout">
          {SKILL_GROUPS.map((g, i) => (
            <div
              key={g.label}
              className="skill-group reveal"
              ref={ref}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="skill-group__label">{g.label}</div>
              <div className="skill-group__pills">
                {g.skills.map(s => (
                  <span className="skill-pill hover-target" key={s}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════
          CERTIFICATIONS
      ════════════════════════════════════════ */}
      <section id="certifications" className="section certs-section">
        {/* <span className="ghost-text certs-section__ghost">CERTS</span> */}
        <div className="section-label reveal" ref={ref}>04 — Certificate</div>

        {/* Cert cards */}
        <div className="certs-grid">
          {CERTIFICATIONS.map((cert, i) => (
            <div
              key={cert.id}
              className="cert-card hover-target reveal"
              ref={ref}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Image or placeholder */}
              <div className="cert-card__visual">
                {cert.img ? (
                  <img src={cert.img} alt={cert.title} className="cert-card__img" />
                ) : (
                  <div className="cert-card__placeholder">
                    <span className="cert-card__icon">✦</span>
                    <p className="cert-card__hint">
                      Add image to<br /><code>src/assets/certificates/</code>
                    </p>
                  </div>
                )}
              </div>
              <div className="cert-card__info">
                <div className="cert-card__date">{cert.date}</div>
                <h3 className="cert-card__title">{cert.title}</h3>
                <p className="cert-card__issuer">{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        {/* <div className="achievements reveal" ref={ref} style={{ transitionDelay: '0.15s' }}>
          <div className="achievements__label">— Achievements</div>
          {ACHIEVEMENTS.map((a, i) => (
            <div
              key={a.id}
              className="achievement-row hover-target reveal"
              ref={ref}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <span className="achievement-row__num">{a.id}</span>
              <span className="achievement-row__title">{a.title}</span>
              <span className="achievement-row__detail">{a.detail}</span>
            </div>
          ))}
        </div> */}
      </section>

      {/* ════════════════════════════════════════
          CTA BANNER → Contact
      ════════════════════════════════════════ */}
      <section className="cta-banner reveal" ref={ref}>
        <div className="cta-banner__inner">
          <h2 className="cta-banner__heading">
            Let's build<br /><em>something great</em>
          </h2>
          <button
            className="btn-fill cta-banner__btn hover-target"
            onClick={() => navigate('/contact')}
          >
            GET IN TOUCH ↗
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="home-footer">
        <div className="home-footer__name">SAKSHI<span>.</span></div>
        <div className="home-footer__copy">© 2025 Sakshi Vishwakarma · BSc IT · Mumbai</div>
        <div className="home-footer__links">
          <a href="https://github.com/developerSakshi365" target="_blank" rel="noreferrer" className="hover-target">GitHub</a>
          <a href="https://www.linkedin.com/in/sakshi-vishwakarma-21098b27b" target="_blank" rel="noreferrer" className="hover-target">LinkedIn</a>
        </div>
      </footer>

    </div>
  )
}
