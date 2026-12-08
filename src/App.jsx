import { useState, useEffect } from 'react'
import './App.css'

const skills = [
  { name: 'Python', icon: '🐍', category: 'Programming' },
  { name: 'JavaScript', icon: '🟨', category: 'Programming' },
  { name: 'HTML5', icon: '🌐', category: 'Frontend' },
  { name: 'CSS3', icon: '🎨', category: 'Frontend' },
  { name: 'React', icon: '⚛️', category: 'Frontend' },
  { name: 'Flask', icon: '🍶', category: 'Backend' },
  { name: 'FastAPI', icon: '⚡', category: 'Backend' },
  { name: 'SQLite', icon: '🗄️', category: 'Database' },
  { name: 'PostgreSQL', icon: '🐘', category: 'Database' },
  { name: 'Machine Learning', icon: '🤖', category: 'AI / ML' },
  { name: 'Pandas', icon: '🐼', category: 'AI / ML' },
  { name: 'Git & GitHub', icon: '🔗', category: 'Tools' },
]

const projects = [
  {
    id: '01',
    title: 'AI-SOC',
    subtitle: 'Explainable AI Cybersecurity Threat Detection Platform',
    description:
      'An AI-powered security platform designed to analyse network events, identify suspicious activity and provide explainable threat insights through an interactive dashboard.',
    tech: ['Python', 'FastAPI', 'React', 'Machine Learning'],
    status: 'Prototype',
    icon: '🛡️',
    color: 'purple',
  },
  {
    id: '02',
    title: 'QuickFix',
    subtitle: 'Local Service Marketplace',
    description:
      'A Flask-based marketplace connecting customers with local service professionals. Includes authentication, service listings, booking management and provider dashboards.',
    tech: ['Python', 'Flask', 'SQLite', 'JavaScript'],
    status: 'Working Project',
    icon: '🔧',
    color: 'blue',
  },
  {
    id: '03',
    title: 'Women Safety Analytics',
    subtitle: 'Location-Based Safety Insights',
    description:
      'A concept focused on anonymous micro-reporting and location-based pattern analysis to identify recurring safety concerns and support preventive action.',
    tech: ['Flutter', 'FastAPI', 'PostgreSQL', 'Machine Learning'],
    status: 'Prototype',
    icon: '📍',
    color: 'pink',
  },
  {
    id: '04',
    title: 'MAILSCOPE-X',
    subtitle: 'Email Cryptographic Security Assessment',
    description:
      'A passive network traffic analysis platform designed to assess the cryptographic security posture of email communication protocols without decrypting email content.',
    tech: ['Python', 'FastAPI', 'TShark', 'Docker'],
    status: 'In Development',
    icon: '📡',
    color: 'orange',
  },
  {
  title: "FoodFlex",
  icon: '🍽️',
  subtitle: "Catering Management Application",
  description:
    "An Android-based catering management application designed to simplify catering operations, including booking management, food item management, and customer services.",
  tech: ["Java", "Android Studio", "Firebase", "Figma"],
  status: "Completed"
},
]

const education = [
  {
    year: '2025 – Present',
    degree: 'Bachelor of Engineering',
    field: 'Information Technology',
    institute: 'Rajiv Gandhi Institute of Technology, Mumbai',
    score: 'Current CGPA: 9.5 (Second Year)',
  },
  {
    year: '2022-2025',
    degree: 'Diploma',
    field: 'Computer Engineering',
    institute: 'Bhausaheb Vartak Polytechnic, Vasai',
    score: '90.34%',
  },
  {
    year: '2022',
    degree: 'SSC',
    institute: 'Narsinh Govindrao Vartak English Medium High School & Junior College',
    score: '91%',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All')
  const [typedText, setTypedText] = useState('')

  const roles = [
    'IT Engineering Student',
    'Aspiring Developer',
    'Technology Explorer',
    'Problem Solver',
  ]

  useEffect(() => {
    let roleIndex = 0
    let characterIndex = 0
    let deleting = false

    const timer = setInterval(() => {
      const currentRole = roles[roleIndex]

      if (!deleting) {
        characterIndex++
        setTypedText(currentRole.substring(0, characterIndex))

        if (characterIndex === currentRole.length) {
          deleting = true
          clearTimeout(window.roleTimeout)
          window.roleTimeout = setTimeout(() => {}, 1000)
        }
      } else {
        characterIndex--
        setTypedText(currentRole.substring(0, characterIndex))

        if (characterIndex === 0) {
          deleting = false
          roleIndex = (roleIndex + 1) % roles.length
        }
      }
    }, deleting ? 55 : 100)

    return () => clearInterval(timer)
  }, [])

  const filters = ['All', 'AI / ML', 'Web Development', 'Cybersecurity']

  const filteredProjects = projects.filter(project => {
    if (activeFilter === 'All') return true
    if (activeFilter === 'AI / ML') return project.id === '01'
    if (activeFilter === 'Web Development') return project.id === '02'
    if (activeFilter === 'Cybersecurity') return project.id === '01' || project.id === '04'
    return true
  })

  return (
    <div className="portfolio">

      {/* NAVIGATION */}

      <header className="navbar">
        <a href="#home" className="logo">
          P<span>K</span>.
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={menuOpen ? 'nav-menu open' : 'nav-menu'}>
          {['Home', 'About', 'Education', 'Skills', 'Projects', 'Contact'].map(item => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>
<div className="contact-actions">
  <a
    href="https://mail.google.com/mail/?view=cm&fs=1&to=piyushakore@gmail.com&su=Portfolio%20Enquiry"
    target="_blank"
    rel="noopener noreferrer"
    className="contact-btn"
  >
    Say Hello ↗
  </a>

  <a
    href="mailto:piyushakore@gmail.com"
    className="contact-email"
  >
    ✉️ piyushakore@gmail.com
  </a>
</div>
      </header>


      {/* HERO */}

      <section className="hero" id="home">

        <div className="hero-left">

          <div className="available">
            <span className="available-dot"></span>
            OPEN TO LEARNING & OPPORTUNITIES
          </div>

          <p className="hero-greeting">HELLO, I'M</p>

          <h1>
            Piyusha
            <br />
            <span>Kore</span>
          </h1>

          <div className="role-line">
            <span className="role-prefix">I'm an</span>
            <span className="typed-role">{typedText}</span>
            <span className="typing-cursor">|</span>
          </div>

          <p className="hero-description">
            I am an Information Technology engineering student passionate
            about building meaningful digital experiences, exploring
            emerging technologies and solving real-world problems.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore Projects <span>↗</span>
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="#about">About Me ↓</a>
          </div>

        </div>


        {/* PROFILE VISUAL */}

        <div className="hero-right">

          <div className="profile-glow"></div>

          <div className="profile-card">

            <div className="profile-card-top">
              <span>✦ MY DIGITAL SPACE</span>
              <span>2026</span>
            </div>

            <div className="profile-avatar">
              <span>PK</span>
              <div className="avatar-orbit orbit-one"></div>
              <div className="avatar-orbit orbit-two"></div>
            </div>

            <div className="profile-info">
              <h2>Piyusha Kore</h2>
              <p>Information Technology</p>
            </div>

            <div className="profile-tags">
              <span>Developer</span>
              <span>AI Enthusiast</span>
              <span>Tech Explorer</span>
            </div>

            <div className="profile-card-bottom">
              <span>LEARN. CREATE. INNOVATE.</span>
              <span>✦</span>
            </div>

          </div>

          <div className="floating-tech tech-one">⚛️ React</div>
          <div className="floating-tech tech-two">🐍 Python</div>
          <div className="floating-tech tech-three">🤖 AI / ML</div>

        </div>

      </section>


      {/* ABOUT */}

      <section className="section about-section" id="about">

        <div className="section-heading">
          <span className="section-number">01 / ABOUT</span>
          <h2>Get to know <span>me.</span></h2>
        </div>

        <div className="about-grid">

          <div className="about-main">
            <span className="small-label">WHO AM I?</span>

            <h3>
              A curious mind with
              <span> a passion for technology.</span>
            </h3>

            <p>
              I'm Piyusha Kore, an Information Technology engineering
              student who enjoys exploring how technology can solve
              practical problems.
            </p>

            <p>
              My interests include full-stack development, Artificial
              Intelligence, Machine Learning and cybersecurity. I enjoy
              learning by building projects and experimenting with new ideas.
            </p>

            <p>
              My goal is to continuously improve my technical skills,
              become a confident developer and create solutions that
              make a difference.
            </p>
          </div>

          <div className="about-facts">

            <div className="fact-card">
              <span>🎓</span>
              <div>
                <strong>Education</strong>
                <p>B.E. Information Technology</p>
              </div>
            </div>

            <div className="fact-card">
              <span>💻</span>
              <div>
                <strong>Interests</strong>
                <p>Development, AI & Cybersecurity</p>
              </div>
            </div>

            <div className="fact-card">
              <span>🚀</span>
              <div>
                <strong>Mindset</strong>
                <p>Learning through practical projects</p>
              </div>
            </div>

          </div>

        </div>

      </section>


      {/* EDUCATION */}

      <section className="section education-section" id="education">

        <div className="section-heading">
          <span className="section-number">02 / EDUCATION</span>
          <h2>My learning <span>journey.</span></h2>
        </div>

        <div className="timeline">

          {education.map((item, index) => (
            <div className="timeline-item" key={index}>

              <div className="timeline-marker"></div>

              <div className="timeline-content">
                <span className="timeline-year">{item.year}</span>
                <h3>{item.degree}</h3>
                <h4>{item.field}</h4>
                <p>{item.institute}</p>
                <span className="education-score">{item.score}</span>
              </div>

            </div>
          ))}

        </div>

      </section>


      {/* SKILLS */}

      <section className="section skills-section" id="skills">

        <div className="section-heading">
          <span className="section-number">03 / SKILLS</span>
          <h2>My technical <span>toolkit.</span></h2>
        </div>

        <p className="section-subtitle">
          Technologies and tools I've explored through learning and projects.
        </p>

        <div className="skills-grid">

          {skills.map((skill, index) => (
            <div className="skill-card" key={skill.name}>
              <span className="skill-icon">{skill.icon}</span>
              <h3>{skill.name}</h3>
              <p>{skill.category}</p>
              <span className="skill-index">0{index + 1}</span>
            </div>
          ))}

        </div>

      </section>


      {/* PROJECTS */}

      <section className="section projects-section" id="projects">

        <div className="section-heading">
          <span className="section-number">04 / PROJECTS</span>
          <h2>Things I've <span>built.</span></h2>
        </div>

        <p className="section-subtitle">
          A selection of projects reflecting my interests and learning journey.
        </p>

        <div className="project-filters">
          {filters.map(filter => (
            <button
              key={filter}
              className={activeFilter === filter ? 'filter active' : 'filter'}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="projects-grid">

          {filteredProjects.map(project => (

            <article className={`project-card ${project.color}`} key={project.id}>

              <div className="project-preview">
                <span className="project-number">PROJECT {project.id}</span>
                <span className="project-big-icon">{project.icon}</span>
                <span className="project-preview-label">PIYUSHA / PROJECTS</span>
              </div>

              <div className="project-content">

                <span className="project-status">{project.status}</span>

                <h3>{project.title}</h3>
                <h4>{project.subtitle}</h4>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.tech.map(tech => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

              </div>

            </article>

          ))}

        </div>

      </section>


      {/* CONTACT */}

      <section className="section contact-section" id="contact">

        <span className="section-number">05 / CONTACT</span>

        <p className="contact-eyebrow">HAVE A PROJECT OR IDEA?</p>

        <h2>
          Let's create
          <br />
          something <span>great.</span>
        </h2>

        <p className="contact-description">
          I'm always interested in learning, collaborating and exploring
          new opportunities.
        </p>

        <a href="mailto:your.email@example.com" className="primary-button">
          Say Hello ↗
        </a>

      </section>


      {/* FOOTER */}

      <footer className="footer">

        <a href="#home" className="logo">P<span>K</span>.</a>

        <p>Designed & developed by Piyusha Kore © 2026</p>

        <a href="#home">BACK TO TOP ↑</a>

      </footer>

    </div>
  )
}

export default App