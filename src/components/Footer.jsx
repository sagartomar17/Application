import { Link } from 'react-router-dom'
import applications from '../data/applications'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="footer" className="site-footer">
      <div className="container footer-grid">
        <div className="footer-col footer-brand">
          <div className="brand mb-3">
            <img src="/freyr-logo-transparent.png" alt="Freyr" className="brand-logo brand-logo-footer" />
          </div>
          <p className="footer-text">
            Freyr is a global regulatory solutions and services company. We help
            life sciences and regulated businesses navigate compliance worldwide.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul className="footer-quick-links">
            <li><Link to="/">Home</Link></li>
            {applications.map((app) => (
              <li key={app.id}>
                <Link to={`/app-${app.id}`}>{app.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container flex flex-column md:flex-row align-items-center justify-content-between gap-2">
          <span>© {year} Freyr. All rights reserved.</span>
          <span className="footer-note">Built as a UI-only demo — no real data.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
