import './Projects.css'

const projects = [
  {
    id: 1,
    title: 'Employee Future Predictor',
    date: 'April 2025',
    type: 'Machine Learning',
    desc: 'Built a supervised ML model using the IBM HR Analytics dataset to predict whether an employee will stay or leave a company. Extended the model to estimate financial loss if the employee leaves, and predict post-hike salary if they stay.',
    tech: ['Python', 'scikit-learn', 'pandas', 'IBM Dataset', 'ML Classification'],
    highlights: [
      'Trained on IBM HR Analytics employee dataset',
      'Predicts attrition with classification model',
      'Estimates financial loss on employee exit',
      'Calculates projected salary after annual hike',
    ],
    github: 'https://github.com/Aasish111/employee-future-predictor/tree/main',
    accent: '#5b5eff',
  },
  {
    id: 2,
    title: 'Real-Time Refund Tracker',
    date: 'July 2025',
    type: 'Full Stack · Walmart Sparkathon',
    desc: 'Built during the Walmart Sparkathon, this app helps users track their refund status step-by-step in real time — from initiation of the refund all the way to the money being credited back to their account.',
    tech: ['React', 'Node.js', 'REST API', 'Real-time Updates'],
    highlights: [
      'Submitted for Walmart Sparkathon 2025',
      'Real-time refund status tracking',
      'Step-by-step progress from initiation to credit',
      'Team collaboration project',
    ],
    github: 'https://github.com/Aasish111/refund-tracker',
    accent: '#ff5b8d',
  },
  {
    id: 3,
    title: 'Personal Finance Assistant',
    date: 'July 2025',
    type: 'Ideation · Google Hackathon',
    desc: 'Ideated an AI-powered personal finance assistant for the Google Hackathon. The concept: a customized financial advisor that adapts to each individual\'s unique financial goals, spending habits, and savings targets.',
    tech: ['AI/ML', 'Financial APIs', 'Personalization Engine', 'React'],
    highlights: [
      'Submitted concept for Google Hackathon 2025',
      'Personalized financial goal tracking',
      'Custom advisor per user profile',
      'AI-driven recommendations engine',
    ],
    accent: '#5bffcc',
  },
]

function Projects() {
  return (
    <div className="projects-page page-enter">
      <div className="projects-header">
        <div className="section-label">// projects</div>
        <h1 className="projects-title">What I've Built</h1>
        <p className="projects-subtitle">
          A collection of projects from university assignments, hackathons, and personal explorations.
        </p>
      </div>

      <div className="projects-list">
        {projects.map((p, i) => (
          <article className="project-card" key={p.id} style={{ '--accent-color': p.accent, animationDelay: `${i * 0.1}s` }}>
            <div className="project-top">
              <div className="project-meta">
                <span className="project-type">{p.type}</span>
                <span className="project-date">{p.date}</span>
              </div>
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="github-link"
                title="View on GitHub"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
                GitHub
              </a>
            </div>

            <h2 className="project-name">{p.title}</h2>
            <p className="project-desc">{p.desc}</p>

            <ul className="project-highlights">
              {p.highlights.map(h => (
                <li key={h}>
                  <span className="highlight-bullet">▸</span>
                  {h}
                </li>
              ))}
            </ul>

            <div className="project-tech">
              {p.tech.map(t => (
                <span className="tech-badge" key={t}>{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Projects
