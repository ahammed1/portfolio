import React, { useState } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Code2,
  Database,
  BarChart3,
  ShieldCheck,
  Terminal,
  Briefcase,
  GraduationCap,
  Award,
  Globe,
  Check,
  Copy,
  X,
  Layers,
  Sparkles,
  ExternalLink
} from 'lucide-react';

const PROFILE = {
  name: 'Ahammed Yaseen N',
  role: 'Full Stack Developer | React | Python & Django | Data Science',
  location: 'Bengaluru, India',
  email: 'yaseenahammed10@gmail.com',
  phone: '+91 9747637652',
  github: 'https://github.com/ahammed1',
  linkedin: 'https://linkedin.com',
  summary:
    'Computer Science graduate with hands-on experience across React front-end development, Python/Django backend development, and data science. Currently building responsive React interfaces integrated with backend APIs, with prior experience delivering full stack features across React, Django, and SQL as a Full Stack Developer and building ML models and Power BI dashboards as a Data Science Intern. Strong problem-solver who works well in code-review and version-controlled team environments, and who enjoys turning data and requirements into working software.'
};

const COMPETENCIES = [
  { title: 'Full Stack Web Development', category: 'Engineering' },
  { title: 'React, Tailwind CSS & JavaScript (ES6+)', category: 'Frontend' },
  { title: 'Python & Django', category: 'Backend' },
  { title: 'REST API Integration', category: 'Architecture' },
  { title: 'SQL & Database Management', category: 'Data' },
  { title: 'Data Analysis & Visualization', category: 'Analytics' },
  { title: 'Machine Learning & Predictive Modelling', category: 'AI / ML' },
  { title: 'Feature Engineering & Data Preprocessing', category: 'AI / ML' },
  { title: 'Power BI Dashboards', category: 'BI' },
  { title: 'Debugging, Code Review & Git', category: 'Workflow' }
];

const EXPERIENCE = [
  {
    role: 'React Developer',
    company: 'Lyfads',
    location: 'Madiwala, Bengaluru',
    period: 'Sep 2026 – Present',
    current: true,
    highlights: [
      'Build and maintain responsive user interfaces using React, JavaScript, HTML, and CSS.',
      'Develop reusable components and integrate front-end features with backend APIs to deliver complete, working features.',
      'Collaborate with the team on debugging, code reviews, and version-controlled feature delivery.'
    ],
    tags: ['React', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'REST APIs', 'Git']
  },
  {
    role: 'Full Stack Developer',
    company: 'Cervezy Innovations Pvt Ltd (Hire Kerala)',
    location: 'Kerala, India',
    period: 'Jun 2025 – Aug 2026',
    current: false,
    highlights: [
      'Developed and maintained full stack web application features using React on the front end and Python/Django on the back end.',
      'Built REST API integrations and wrote optimized SQL queries for data retrieval and application logic.',
      'Worked with the team on debugging, code reviews, and version-controlled feature delivery.'
    ],
    tags: ['React', 'Python', 'Django', 'SQL', 'REST API', 'Code Review']
  },
  {
    role: 'Data Science Intern',
    company: 'ExcelR',
    location: 'Bangalore, India',
    period: 'Jun 2024 – Mar 2025',
    current: false,
    highlights: [
      'Applied machine learning, data preprocessing, and predictive analytics to real-world business datasets.',
      'Built and evaluated ML models using Python, Pandas, and NumPy, including feature engineering, outlier handling, and missing-value imputation.',
      'Created dashboards and visual reports in Power BI and Matplotlib/Seaborn to communicate insights to stakeholders.'
    ],
    tags: ['Python', 'Pandas', 'NumPy', 'Machine Learning', 'Power BI', 'Seaborn']
  }
];

const PROJECTS = [
  {
    id: 'job-portal',
    title: 'Job Portal',
    category: 'Full Stack',
    period: '2025',
    stack: ['React', 'Django', 'SQL', 'REST API'],
    summary:
      'End-to-end recruitment platform connecting job seekers with employers across structured job listings and application workflows.',
    details: [
      'Architected full-stack job listing, candidate profile, and application tracking flows using React and Django.',
      'Designed normalized SQL database schemas for employers, openings, and candidate applications.',
      'Implemented RESTful endpoints for search filtering, status updates, and role-based workflows.'
    ],
    repo: 'https://github.com/ahammed1'
  },
  {
    id: 'hospital-management',
    title: 'Hospital Management System',
    category: 'Full Stack',
    period: '2025',
    stack: ['Django', 'Python', 'SQL'],
    summary:
      'Relational clinical operations system built to organize patient records, doctor schedules, and appointment bookings.',
    details: [
      'Built structured modules to manage patient histories, physician availability, and appointment scheduling.',
      'Leveraged Django ORM and relational SQL constraints to ensure accurate medical record integrity.',
      'Streamlined administrative lookup and booking workflows with clean server-rendered interfaces.'
    ],
    repo: 'https://github.com/ahammed1'
  },
  {
    id: 'bankruptcy-prediction',
    title: 'Bankruptcy Prediction',
    category: 'Data Science & ML',
    period: 'Nov 2024',
    stack: ['Python', 'Machine Learning', 'Pandas', 'Power BI', 'Seaborn'],
    summary:
      'Predictive financial risk modeling pipeline evaluating corporate bankruptcy likelihood from historical financial ratios.',
    details: [
      'Built a machine learning classification model to predict corporate bankruptcy risk from multi-year financial ratios.',
      'Applied outlier detection, missing-value imputation, and feature normalization to boost model accuracy and generalization.',
      'Visualized key insolvency risk drivers and trends using Matplotlib, Seaborn, and interactive Power BI dashboards.'
    ],
    repo: 'https://github.com/ahammed1'
  },
  {
    id: 'fake-product-detection',
    title: 'Fake Product Detection',
    category: 'Blockchain',
    period: 'May 2024',
    stack: ['Blockchain', 'Smart Contracts', 'Supply Chain'],
    summary:
      'Decentralized provenance verification solution designed to authenticate goods and prevent supply-chain counterfeiting.',
    details: [
      'Developed a blockchain-based solution to authenticate product provenance and combat counterfeit goods with end-to-end traceability.',
      'Designed smart contracts to immutably record and verify product ownership history at every stage of the supply chain.'
    ],
    repo: 'https://github.com/ahammed1'
  },
  {
    id: 'kbfc-showcase',
    title: 'KBFC Interactive Web Showcase',
    category: 'Frontend',
    period: '2025',
    stack: ['HTML', 'CSS', 'JavaScript'],
    summary:
      'Responsive user-facing web experience crafted with clean semantic markup, custom styling, and interactive JavaScript.',
    details: [
      'Developed a responsive, user-facing web project using core front-end web technologies.',
      'Focused on fluid layout responsiveness, visual polish, and smooth DOM interactivity.'
    ],
    repo: 'https://github.com/ahammed1/jersey_design'
  }
];

const SKILLS_GROUPS = [
  {
    title: 'Programming Languages',
    icon: Terminal,
    items: ['Python', 'JavaScript (ES6+)', 'Java', 'C']
  },
  {
    title: 'Web Technologies',
    icon: Code2,
    items: ['React', 'Django', 'Tailwind CSS', 'HTML5', 'CSS3', 'REST APIs']
  },
  {
    title: 'Database & BI',
    icon: Database,
    items: ['SQL', 'Database Management', 'Power BI']
  },
  {
    title: 'Data Science & ML',
    icon: BarChart3,
    items: ['Machine Learning', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Feature Engineering']
  },
  {
    title: 'Core Concepts & Tools',
    icon: ShieldCheck,
    items: ['Object-Oriented Programming (OOP)', 'Networking', 'Git & GitHub', 'Code Review']
  }
];

const EDUCATION = [
  {
    degree: 'Bachelor of Technology in Computer Science',
    institution: 'MES College of Engineering',
    period: '2020 – 2024',
    score: 'CGPA: 6.1'
  },
  {
    degree: 'Higher Secondary Education',
    institution: 'MSMHSS Kayamkulam',
    period: '2018 – 2020',
    score: '84%'
  },
  {
    degree: 'High School Education',
    institution: 'Holy Mary Central School',
    period: '2018',
    score: 'Completed'
  }
];

const CERTIFICATIONS = [
  {
    title: 'Data Science Certification',
    issuer: 'ExcelR, Bangalore',
    period: 'Aug 2024 – Feb 2025',
    description:
      'Machine Learning, data preprocessing, and predictive analytics; real-world projects using Python, SQL, and Power BI.'
  },
  {
    title: 'Cyber Security and Ethical Hacking',
    issuer: 'Techbyheart',
    period: 'Sep 2023',
    description:
      'Foundational security assessment, network vulnerability concepts, and ethical hacking methodologies.'
  }
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [copied, setCopied] = useState(false);

  const categories = ['All', 'Full Stack', 'Frontend', 'Data Science & ML', 'Blockchain'];

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-zinc-800 selection:text-white">
      {/* Subtle Top Grid Glow */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-96 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(161, 161, 170, 0.18), transparent)'
        }}
      />

      {/* Sticky Minimalist Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#09090b]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 font-mono text-xs text-zinc-200">
              AY
            </span>
            <span>Ahammed Yaseen</span>
          </a>

          <nav className="hidden items-center gap-7 text-xs font-medium text-zinc-400 md:flex">
            <a href="#about" className="transition hover:text-white">
              About
            </a>
            <a href="#experience" className="transition hover:text-white">
              Experience
            </a>
            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>
            <a href="#skills" className="transition hover:text-white">
              Skills
            </a>
            <a href="#education" className="transition hover:text-white">
              Education
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-2 text-zinc-400 transition hover:border-zinc-700 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-2 text-zinc-400 transition hover:border-zinc-700 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="ml-1 rounded-lg bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-950 transition hover:bg-zinc-200"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="relative mx-auto max-w-5xl px-6 pb-24">
        {/* Hero Section */}
        <section className="pt-20 pb-16 md:pt-28 md:pb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1 text-xs text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            <span>React Developer @ Lyfads · Bengaluru, India</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
            {PROFILE.name}
          </h1>

          <p className="mt-4 font-mono text-sm text-zinc-400 sm:text-base">
            Full Stack Developer <span className="text-zinc-600">/</span> React{' '}
            <span className="text-zinc-600">/</span> Python &amp; Django{' '}
            <span className="text-zinc-600">/</span> Data Science
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400">
            Building responsive React interfaces, scalable Django &amp; SQL backends, and
            data-driven machine learning solutions that turn complex requirements into clean,
            reliable software.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-900"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-zinc-400" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-transparent px-4 py-2.5 text-sm font-medium text-zinc-400 transition hover:border-zinc-700 hover:text-white"
            >
              <Github className="h-4 w-4" />
              <span>github.com/ahammed1</span>
            </a>
          </div>

          {/* Bento Highlight Strip */}
          <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-4">
              <div className="font-mono text-xs text-zinc-500">CURRENT ROLE</div>
              <div className="mt-1.5 text-sm font-medium text-zinc-100">React Developer</div>
              <div className="mt-0.5 text-xs text-zinc-400">Lyfads, Bengaluru</div>
            </div>
            <div className="rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-4">
              <div className="font-mono text-xs text-zinc-500">CORE STACK</div>
              <div className="mt-1.5 text-sm font-medium text-zinc-100">React &amp; Django</div>
              <div className="mt-0.5 text-xs text-zinc-400">Full Stack + SQL</div>
            </div>
            <div className="rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-4">
              <div className="font-mono text-xs text-zinc-500">ANALYTICS &amp; ML</div>
              <div className="mt-1.5 text-sm font-medium text-zinc-100">Python &amp; Power BI</div>
              <div className="mt-0.5 text-xs text-zinc-400">Predictive Modeling</div>
            </div>
            <div className="rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-4">
              <div className="font-mono text-xs text-zinc-500">DEGREE</div>
              <div className="mt-1.5 text-sm font-medium text-zinc-100">B.Tech in CS</div>
              <div className="mt-0.5 text-xs text-zinc-400">MES College of Engg.</div>
            </div>
          </div>
        </section>

        <hr className="border-zinc-800/80" />

        {/* About & Core Competencies */}
        <section id="about" className="py-16">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500">
                <Sparkles className="h-3.5 w-3.5" />
                <span>01 / Summary</span>
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                Engineering meets Data Science.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">{PROFILE.summary}</p>
            </div>

            <div className="md:col-span-7">
              <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/30 p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-zinc-200">Core Competencies</h3>
                  <span className="font-mono text-xs text-zinc-500">10 Areas</span>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {COMPETENCIES.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between rounded-lg border border-zinc-800/80 bg-zinc-950/70 px-3.5 py-2.5 transition hover:border-zinc-700"
                    >
                      <span className="text-xs font-medium text-zinc-200">{item.title}</span>
                      <span className="ml-2 shrink-0 rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
                        {item.category}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <hr className="border-zinc-800/80" />

        {/* Work Experience */}
        <section id="experience" className="py-16">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500">
            <Briefcase className="h-3.5 w-3.5" />
            <span>02 / Experience</span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">Work History</h2>

          <div className="mt-8 space-y-6">
            {EXPERIENCE.map((job) => (
              <div
                key={`${job.company}-${job.period}`}
                className="group relative rounded-2xl border border-zinc-800/90 bg-zinc-900/30 p-6 transition hover:border-zinc-700/90 hover:bg-zinc-900/50"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-base font-semibold text-white">{job.role}</h3>
                      {job.current && (
                        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-400">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm text-zinc-400">
                      {job.company} · <span className="text-zinc-500">{job.location}</span>
                    </p>
                  </div>

                  <span className="font-mono text-xs text-zinc-400">{job.period}</span>
                </div>

                <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                  {job.highlights.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-zinc-800/80" />

        {/* Projects Showcase */}
        <section id="projects" className="py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500">
                <Layers className="h-3.5 w-3.5" />
                <span>03 / Selected Work</span>
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">Key Projects</h2>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-1.5">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    selectedCategory === category
                      ? 'bg-white text-zinc-950'
                      : 'border border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setActiveProject(project)}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-900/30 p-6 transition hover:border-zinc-700 hover:bg-zinc-900/60"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
                      {project.category}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-xs text-zinc-500 group-hover:text-zinc-300">
                      <span>{project.period}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-white group-hover:text-zinc-100">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.summary}</p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-zinc-800/70 pt-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-zinc-800/80" />

        {/* Technical Skills */}
        <section id="skills" className="py-16">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500">
            <Code2 className="h-3.5 w-3.5" />
            <span>04 / Stack</span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">
            Technical Skills
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS_GROUPS.map((group) => {
              const IconComponent = group.icon;
              return (
                <div
                  key={group.title}
                  className="rounded-2xl border border-zinc-800/90 bg-zinc-900/30 p-5"
                >
                  <div className="flex items-center gap-2.5 text-zinc-200">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950">
                      <IconComponent className="h-4 w-4 text-zinc-400" />
                    </div>
                    <h3 className="text-sm font-medium">{group.title}</h3>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-zinc-800/90 bg-zinc-950/90 px-2.5 py-1 text-xs text-zinc-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <hr className="border-zinc-800/80" />

        {/* Education, Certifications & Languages */}
        <section id="education" className="py-16">
          <div className="grid gap-10 md:grid-cols-2">
            {/* Education */}
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>05 / Academics</span>
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">Education</h2>

              <div className="mt-6 space-y-4">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-xl border border-zinc-800/90 bg-zinc-900/30 p-5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-white">{edu.degree}</h3>
                      <span className="shrink-0 font-mono text-xs text-zinc-500">{edu.period}</span>
                    </div>
                    <p className="mt-1 text-sm text-zinc-400">{edu.institution}</p>
                    <div className="mt-3 inline-block rounded border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                      {edu.score}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications & Languages */}
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500">
                <Award className="h-3.5 w-3.5" />
                <span>06 / Credentials</span>
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                Certifications &amp; Languages
              </h2>

              <div className="mt-6 space-y-4">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-xl border border-zinc-800/90 bg-zinc-900/30 p-5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-white">{cert.title}</h3>
                      <span className="shrink-0 font-mono text-xs text-zinc-500">{cert.period}</span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-zinc-400">{cert.issuer}</p>
                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                      {cert.description}
                    </p>
                  </div>
                ))}

                {/* Languages Card */}
                <div className="rounded-xl border border-zinc-800/90 bg-zinc-900/30 p-5">
                  <div className="flex items-center gap-2 text-sm font-medium text-white">
                    <Globe className="h-4 w-4 text-zinc-400" />
                    <span>Languages</span>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <span className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1 text-xs text-zinc-300">
                      English (Professional)
                    </span>
                    <span className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1 text-xs text-zinc-300">
                      Malayalam (Native)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <hr className="border-zinc-800/80" />

        {/* Contact Section */}
        <section id="contact" className="pt-16">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8 md:p-10">
            <div className="max-w-xl">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                07 / Contact
              </span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Let&apos;s build something together.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Open to discussing full-stack engineering roles, React &amp; Django architecture,
                or data science collaborations.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/90 p-4 transition hover:border-zinc-700"
              >
                <Mail className="h-4 w-4 shrink-0 text-zinc-400" />
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase text-zinc-500">Email</div>
                  <div className="truncate text-xs font-medium text-zinc-200">{PROFILE.email}</div>
                </div>
              </a>

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/90 p-4 transition hover:border-zinc-700"
              >
                <Phone className="h-4 w-4 shrink-0 text-zinc-400" />
                <div>
                  <div className="font-mono text-[10px] uppercase text-zinc-500">Phone</div>
                  <div className="text-xs font-medium text-zinc-200">{PROFILE.phone}</div>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/90 p-4">
                <MapPin className="h-4 w-4 shrink-0 text-zinc-400" />
                <div>
                  <div className="font-mono text-[10px] uppercase text-zinc-500">Location</div>
                  <div className="text-xs font-medium text-zinc-200">{PROFILE.location}</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800/80 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Ahammed Yaseen N. Built with React &amp; Tailwind CSS.</p>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-zinc-300"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-zinc-300"
            >
              LinkedIn
            </a>
            <a href={`mailto:${PROFILE.email}`} className="transition hover:text-zinc-300">
              Email
            </a>
          </div>
        </div>
      </footer>

      {/* Project Case Study Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-zinc-800 bg-[#0c0c0e] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                  {activeProject.category} · {activeProject.period}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-white">{activeProject.title}</h3>
              </div>

              <button
                onClick={() => setActiveProject(null)}
                className="rounded-lg border border-zinc-800 bg-zinc-900 p-1.5 text-zinc-400 transition hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{activeProject.summary}</p>

            <div className="mt-5">
              <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Key Highlights
              </div>
              <ul className="mt-2.5 space-y-2 text-sm text-zinc-300">
                {activeProject.details.map((detail, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {activeProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-zinc-800 pt-4">
              <button
                onClick={() => setActiveProject(null)}
                className="rounded-lg border border-zinc-800 px-3.5 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-900"
              >
                Close
              </button>
              <a
                href={activeProject.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-medium text-zinc-950 hover:bg-zinc-200"
              >
                <span>View on GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
