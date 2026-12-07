import React, { useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Instagram, Mail, Phone, MapPin, ExternalLink, Download } from 'lucide-react';

const PROFILE = {
  name: 'Ahammed Yaseen N',
  role: 'Full Stack Developer',
  location: 'Bengaluru, India',
  email: 'yaseenahammed10@gmail.com',
  phone: '+91 9747637652',
  github: 'https://github.com/ahammed1',
  linkedin: 'https://www.linkedin.com/in/yaseen-ahammed-532957318'
};

const SKILLS = [
  { group: '01 / Frontend', items: 'React, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS' },
  { group: '02 / Backend', items: 'Python, Django, Node.js, Express.js, REST API' },
  { group: '03 / Database', items: 'SQL, MySQL, MongoDB, Database Design' },
  { group: '04 / Data & AI', items: 'Python, Pandas, NumPy, Matplotlib, Seaborn, Machine Learning' },
  { group: '05 / Tools', items: 'Git, GitHub, Power BI, Postman, VS Code' }
];

const EXPERIENCE = [
  {
    period: 'SEP 2026 — PRESENT',
    role: 'React Developer',
    company: 'Lyfads · Madiwala, Bengaluru',
    description: 'Building responsive interfaces with React, JavaScript, HTML and CSS. Creating reusable components, integrating backend APIs, and collaborating through debugging, code reviews and version-controlled delivery.'
  },
  {
    period: 'JUN 2025 — AUG 2026',
    role: 'Full Stack Developer',
    company: 'Cervezy Innovations Pvt Ltd · Hire Kerala',
    description: 'Developed full-stack application features using React and Python/Django. Built REST API integrations, optimized SQL queries, and worked with the team on application logic, debugging and feature delivery.'
  },
  {
    period: 'JUN 2024 — MAR 2025',
    role: 'Data Science Intern',
    company: 'ExcelR · Bengaluru',
    description: 'Applied machine learning, data preprocessing and predictive analytics to business datasets. Built Python models and created Power BI and Matplotlib/Seaborn visualizations to communicate insights.'
  }
];

const PROJECTS = [
  {
    number: '01',
    title: 'KBFC Interactive Showcase',
    category: 'HTML · CSS · JAVASCRIPT',
    description: 'A responsive, user-focused showcase for Kerala Blasters FC jerseys, featuring an interactive collection and detailed jersey views.',
    repo: 'https://github.com/ahammed1/jersey_design'
  },
  {
    number: '02',
    title: 'Job Portal',
    category: 'REACT · NODE.JS · EXPRESS · MONGODB',
    description: 'A full-stack recruitment platform connecting job seekers and employers, with job listings, authentication and application workflows.',
    repo: 'https://github.com/ahammed1/Job_portal'
  },
  {
    number: '03',
    title: 'Hospital Management System',
    category: 'REACT · EXPRESS · MONGODB',
    description: 'MediCore, a role-based hospital management application for organizing patient records, doctor workflows and appointments.',
    repo: 'https://github.com/ahammed1/hospital_management'
  },
  {
    number: '04',
    title: 'Fake Product Detection',
    category: 'BLOCKCHAIN · SMART CONTRACTS · MACHINE LEARNING',
    description: 'A product authenticity solution combining blockchain-based provenance verification with image-based logo detection.',
    repo: ''
  },
  {
    number: '05',
    title: 'Bankruptcy Prediction',
    category: 'DATA SCIENCE · MACHINE LEARNING · NOV 2024',
    description: 'Built a model to predict corporate bankruptcy risk from financial ratios and historical data. Applied outlier detection, missing-value imputation and normalization, then visualized risk factors with Matplotlib, Seaborn and Power BI.',
    repo: ''
  }
];

const EDUCATION = [
  { period: '2020 — 2024', degree: 'Bachelor of Technology in Computer Science', institution: 'MES College of Engineering', score: 'CGPA 6.1' },
  { period: '2018 — 2020', degree: 'Higher Secondary', institution: 'MSMHSS Kayamkulam', score: '84%' },
  { period: '2018', degree: 'High School', institution: 'Holy Mary Central School', score: 'COMPLETED' }
];

const CERTIFICATIONS = [
  { title: 'Data Science Internship', issuer: 'PiVariant', period: 'OCT 2024 — JAN 2025', image: '/Screenshot%202026-12-07%20155158.png' },
  { title: 'Data Science Certification', issuer: 'ExcelR · Bangalore', period: 'DEC 2024', image: '/Screenshot%202026-12-07%20155239.png' },
  { title: 'Bachelor of Technology', issuer: 'APJ Abdul Kalam Technological University', period: 'SEP 2024', image: '/photo_2026-12-07_19-01-59.jpg' },
  { title: 'Full Stack Developer Experience', issuer: 'Cervezy Innovations Pvt Ltd · Hire Kerala', period: 'JUN 2025 — AUG 2026', image: '/photo_2026-12-07_15-53-15.jpg' }
];

function Photo({ src, alt, className = '', label = 'ADD YOUR PHOTO' }) {
  return (
    <div className={'photo-frame ' + className}>
      <div className="photo-placeholder"><span>{label}</span><small>Image from public folder</small></div>
      <img src={src} alt={alt} onError={(event) => { event.currentTarget.style.display = 'none'; }} />
    </div>
  );
}

function SectionTitle({ number, first, accent }) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <h2>{first} <em>{accent}</em></h2>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <header className="site-header">
        <a className="wordmark" href="#top" onClick={closeMenu}>Ahammed Yaseen N<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          <span></span><span></span>
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="header-contact" href="#contact">LET'S TALK <ArrowUpRight size={14} /></a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-kicker"><span></span> PORTFOLIO · 2026</div>
          <div className="hero-title-wrap">
            <h1>SOFTWARE<br /><em>ENGINEER</em></h1>
            <p className="hero-subtitle">REACT · PYTHON · DJANGO · DATA SCIENCE</p>
          </div>
          <div className="hero-portrait">
            <div className="portrait-red left"></div>
            <Photo src="/photo_2_2026-12-07_15-51-27.jpg" alt="Ahammed Yaseen portrait" className="hero-photo" label="YOUR PORTRAIT" />
            <div className="portrait-red right"></div>
          </div>
          <div className="hero-bottom">
            <p>I build thoughtful digital experiences — from responsive interfaces and reliable backend systems to data-driven insights. Turning ideas into useful, working software.</p>
            <a href="#projects" className="text-link">EXPLORE MY WORK <ArrowUpRight size={15} /></a>
          </div>
          <div className="hero-index">01 — 07</div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="about-photo-column">
            <Photo src="/photo_5_2026-12-07_15-51-27.jpg" alt="Ahammed Yaseen" className="about-photo" label="ABOUT PHOTO" />
            <span className="photo-caption">AHAMMED YASEEN N · BENGALURU, INDIA</span>
          </div>
          <div className="about-copy">
            <span className="eyebrow">01 / A LITTLE ABOUT ME</span>
            <h2>ABOUT <em>EDUCATION</em></h2>
            <p className="about-intro">Computer Science graduate and developer focused on building clean, useful digital products.</p>
            <p className="body-copy">I work across frontend and backend development, with experience in React, Python, Django and databases. I also enjoy exploring data science and machine learning — bringing technology and problem-solving together to build practical solutions.</p>
            <div className="education-list">
              {EDUCATION.map((item) => (
                <div className="education-item" key={item.degree}>
                  <span className="red-meta">{item.period}</span>
                  <h3>{item.degree}</h3>
                  <p>{item.institution}</p>
                  <span className="education-score">{item.score}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="skills-section section-pad" id="skills">
          <div className="skills-heading">
            <span className="eyebrow">02 / WHAT I WORK WITH</span>
            <h2>PERSONAL <em>SKILLS</em></h2>
            <p className="body-copy">A practical toolkit for building, connecting and improving digital products.</p>
          </div>
          <div className="skills-list">
            {SKILLS.map((item) => (
              <div className="skill-row" key={item.group}>
                <span className="red-meta">{item.group}</span>
                <p>{item.items}</p>
              </div>
            ))}
          </div>
          <a className="resume-card" href="/Yaseen_resume_updated.pdf" download="Ahammed-Yaseen-N-CV.pdf">
            <span className="resume-card-badge"><span></span> CV · PDF</span>
            <span className="resume-card-copy">
              <strong>Download my CV</strong>
              <small>Ahammed Yaseen N · Software Engineer</small>
            </span>
            <span className="resume-card-action">GET PDF <Download size={20} /></span>
          </a>
          <div className="location-map">
            <iframe
              title="Map of Kayamkulam, Kerala, India"
              src="https://maps.google.com/maps?q=Kayamkulam%2C%20Alappuzha%2C%20Kerala%2C%20India&z=13&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <span className="location-map-label"><MapPin size={14} /> KAYAMKULAM, KERALA, INDIA</span>
            <a className="location-map-link" href="https://www.google.com/maps/search/?api=1&query=Kayamkulam%2C%20Alappuzha%2C%20Kerala%2C%20India" target="_blank" rel="noreferrer">OPEN IN MAPS <ExternalLink size={14} /></a>
          </div>
        </section>

        <section className="experience-section section-pad" id="experience">
          <SectionTitle number="03" first="WORK" accent="EXPERIENCE" />
          <div className="experience-list">
            {EXPERIENCE.map((job) => (
              <article className="experience-row" key={job.role}>
                <span className="red-meta experience-period">{job.period}</span>
                <div className="experience-content">
                  <h3>{job.role}</h3>
                  <span className="experience-company">{job.company}</span>
                  <p>{job.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section section-pad" id="projects">
          <SectionTitle number="04" first="SELECTED" accent="PROJECTS" />
          <div className="project-list">
            {PROJECTS.map((project) => (
              <article className="project-row" key={project.number}>
                <span className="project-number">{project.number}</span>
                <div className="project-main">
                  <h3>{project.title}</h3>
                  <span className="red-meta">{project.category}</span>
                  <p>{project.description}</p>
                </div>
                {project.repo ? (
                  <a className="project-link" href={project.repo} target="_blank" rel="noreferrer" aria-label={'Open ' + project.title + ' repository'}>
                    <ArrowUpRight size={22} />
                  </a>
                ) : <span className="project-link muted"><ArrowUpRight size={22} /></span>}
              </article>
            ))}
          </div>
          <a className="all-work-link" href="https://github.com/ahammed1" target="_blank" rel="noreferrer">MORE ON GITHUB <ArrowUpRight size={15} /></a>
        </section>

        <section className="certifications-section section-pad" id="certifications">
          <SectionTitle number="05" first="CERTIFICATIONS" accent="& TRAINING" />
          <p className="cert-intro">From technical training to hands-on experience — milestones in a continuing learning journey.</p>
          <div className="certificate-grid">
            {CERTIFICATIONS.map((cert) => (
              <article className="certificate-card" key={cert.title}>
                <div className="certificate-image">
                  <div className="certificate-placeholder">CERTIFICATE IMAGE</div>
                  <img src={cert.image} alt={cert.title} onError={(event) => { event.currentTarget.style.display = 'none'; }} />
                </div>
                <span className="red-meta">{cert.period}</span>
                <h3>{cert.title}</h3>
                <p>{cert.issuer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="contact-copy">
            <span className="eyebrow">06 / HAVE A PROJECT IN MIND?</span>
            <h2>GET IN <em>TOUCH</em></h2>
            <p className="contact-lead">Have an idea worth building? Let's talk about your next project.</p>
            <div className="contact-links">
              <a href={'mailto:' + PROFILE.email}>{PROFILE.email} <ArrowUpRight size={14} /></a>
              <a href={'tel:' + PROFILE.phone.replace(/\s+/g, '')}>{PROFILE.phone} <ArrowUpRight size={14} /></a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub / ahammed1 <ArrowUpRight size={14} /></a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn / Yaseen Ahammed <ArrowUpRight size={14} /></a>
            </div>
            <div className="contact-meta">
              <span>{PROFILE.location.toUpperCase()}</span>
              <span>LANGUAGES / MALAYALAM · ENGLISH</span>
            </div>
          </div>
          <Photo src="/photo_4_2026-12-07_15-51-27.jpg" alt="Ahammed Yaseen" className="contact-photo" label="CONTACT PHOTO" />
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-connect">
          <a className="footer-email" href={'mailto:' + PROFILE.email}><Mail size={24} />{PROFILE.email}</a>
          <div className="footer-socials">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={23} /></a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={23} /></a>
            <a href="https://www.instagram.com/yaseen_ahmmd/" target="_blank" rel="noreferrer" aria-label="Instagram profile"><Instagram size={23} /></a>
            <a href={'tel:' + PROFILE.phone.replace(/\s+/g, '')} aria-label="Call Ahammed"><Phone size={22} /></a>
          </div>
        </div>
        <div className="site-footer-bottom">
          <span>© 2026 AHAMMED YASEEN N</span>
          <span>BUILT WITH CURIOSITY <span className="red-dot">·</span></span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </div>
  );
}
