import { Link } from 'react-router-dom'
import './Home.css'

const skills = [
  { name: 'Core Java', level: 75 },
  { name: 'C Language', level: 70 },
  { name: 'Power BI', level: 80 },
  { name: 'MySQL / DBMS', level: 65 },
  { name: 'MS Office Suite', level: 85 },
  { name: 'Project Management', level: 80 },
  { name: 'Financial Management', level: 75 },
]

const interests = [
  'Data-Driven Development',
  'Business Intelligence',
  'Machine Learning',
  'Financial Technology',
  'Software Engineering',
  'Club & Team Leadership',
]


const GITHUB_URL   = 'https://github.com/Aasish111'
const LINKEDIN_URL = 'https://www.linkedin.com/in/aasish-reddy-gorrepati-5a5583329?utm_source=share_via&utm_content=profile&utm_medium=member_android'

function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )
}

function Home() {
  return (
    <div className="home page-enter">

      {/* HERO */}
      <section className="hero">
        <div className="hero-grid-bg" />

        <div className="hero-content">
          <div className="hero-tag">
            <span className="blink-dot" />
            Open to Internships
          </div>
          <h1 className="hero-name">
            Aasish Reddy<br />
            <span className="accent-name">Gorrepati</span>
          </h1>
          <p className="hero-title">Computer Science Engineer · B.Tech @ Mahindra University</p>
          <p className="hero-desc">
            Building practical solutions through technology. Passionate about data-driven
            development, financial tech, and turning ideas into impact.
          </p>
          <div className="hero-actions">
            <Link to="/projects" className="btn-primary">View Projects →</Link>
            <a href="mailto:aashdeoriginal@gmail.com" className="btn-secondary">Get in Touch</a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer"
               className="hero-social-btn" title="GitHub">
              <GitHubIcon />
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"
               className="hero-social-btn linkedin" title="LinkedIn">
              <LinkedInIcon />
            </a>
          </div>
        </div>

        {/* PROFILE CARD */}
        <div className="hero-card">
          <div className="avatar-wrapper">
            {/*
              ╔══════════════════════════════════════════════╗
              ║  HOW TO ADD YOUR PHOTO                       ║
              ║  1. Put your photo in the /public folder     ║
              ║     (name it profile.jpg or profile.png)     ║
              ║  2. That's it! The image loads automatically ║
              ║  3. If not found, initials show as fallback  ║
              ╚══════════════════════════════════════════════╝
            */}
            <img
              src="/portfolio/profile.jpg"
              alt="Aasish Reddy"
              className="avatar-img"
              onError={e => {
                e.target.style.display = 'none'
                document.getElementById('avatar-fallback').style.display = 'flex'
              }}
            />
            <div className="avatar-placeholder" id="avatar-fallback" style={{ display: 'none' }}>
              <span>ARG</span>
            </div>
          </div>

          <div className="quick-info">
            <div className="info-item">
              <span className="info-label">University</span>
              <span className="info-val">Mahindra University, Hyd</span>
            </div>
            <div className="info-item">
              <span className="info-label">Degree</span>
              <span className="info-val">B.Tech CSE (2023–2027)</span>
            </div>
            <div className="info-item">
              <span className="info-label">GPA</span>
              <span className="info-val">6.5</span>
            </div>
            <div className="info-item">
              <span className="info-label">Role</span>
              <span className="info-val accent-val">Head of Finance, Student Council</span>
            </div>
          </div>

          <div className="card-social">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer"
               className="card-social-btn">
              <GitHubIcon /><span>GitHub</span>
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"
               className="card-social-btn linkedin">
              <LinkedInIcon /><span>LinkedIn</span>
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about-section">
        <div className="section-label">// about_me</div>
        <h2 className="section-title">Who I Am</h2>
        <p className="about-text">
          I'm a third-year B.Tech Computer Science student at Mahindra University, Hyderabad.
          I'm passionate about building practical solutions through technology — from ML models
          predicting employee retention to real-time refund trackers. Beyond code, I've led teams
          as Founder of The Innovators Club, Finance Head of The Chess Club, and currently as
          Head of Finance in the Student Council.
        </p>
        <div className="interests-grid">
          {interests.map(i => (
            <span className="interest-chip" key={i}>{i}</span>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className="section skills-section">
        <div className="section-label">// skills</div>
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-list">
          {skills.map(s => (
            <div className="skill-item" key={s.name}>
              <div className="skill-header">
                <span className="skill-name">{s.name}</span>
                <span className="skill-pct">{s.level}%</span>
              </div>
              <div className="skill-bar">
                <div className="skill-fill" style={{ '--w': s.level + '%' }} />
              </div>
            </div>
          ))}
        </div>
        <div className="langs-row">
          <div className="lang-chip"><span className="lang-dot" style={{ background: '#5b5eff' }} />English</div>
          <div className="lang-chip"><span className="lang-dot" style={{ background: '#ff5b8d' }} />Telugu</div>
          <div className="lang-chip"><span className="lang-dot" style={{ background: '#5bffcc' }} />Hindi</div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact-section">
        <div className="section-label">// contact</div>
        <h2 className="section-title">Personal Details</h2>
        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-icon">👤</div>
            <div><div className="contact-key">Name</div><div className="contact-val">Aasish Reddy Gorrepati</div></div>
          </div>
          <div className="contact-card">
            <div className="contact-icon">📱</div>
            <div><div className="contact-key">Phone</div><div className="contact-val">+91 8985559113</div></div>
          </div>
          <div className="contact-card">
            <div className="contact-icon">📧</div>
            <div><div className="contact-key">Personal Email</div><div className="contact-val">aashdeoriginal@gmail.com</div></div>
          </div>
          <div className="contact-card">
            <div className="contact-icon">🎓</div>
            <div><div className="contact-key">College Email</div><div className="contact-val">se23ucse070@mahindrauniversity.edu.in</div></div>
          </div>
          <div className="contact-card">
            <div className="contact-icon">📍</div>
            <div><div className="contact-key">Location</div><div className="contact-val">Hyderabad, Telangana, India</div></div>
          </div>
          <div className="contact-card">
            <div className="contact-icon">🏫</div>
            <div><div className="contact-key">University</div><div className="contact-val">Mahindra University, Hyderabad</div></div>
          </div>
          <div className="contact-card clickable" onClick={() => window.open(GITHUB_URL, '_blank')}>
            <div className="contact-icon github-contact-icon"><GitHubIcon /></div>
            <div><div className="contact-key">GitHub</div><div className="contact-val link-val">View Profile →</div></div>
          </div>
          <div className="contact-card clickable" onClick={() => window.open(LINKEDIN_URL, '_blank')}>
            <div className="contact-icon linkedin-contact-icon"><LinkedInIcon /></div>
            <div><div className="contact-key">LinkedIn</div><div className="contact-val link-val">View Profile →</div></div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Home
