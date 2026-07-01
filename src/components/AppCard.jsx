import { Link } from 'react-router-dom'

function AppCard({ id, title, tagline, description, icon, color }) {
  return (
    <Link to={`/app-${id}`} className="app-card no-underline block" style={{ '--accent': color }}>
      <span className="app-card-bar"></span>
      <div className="app-card-icon" style={{ background: `${color}1a`, color }}>
        <i className={`pi ${icon}`}></i>
      </div>
      <span className="app-card-index">{String(id).padStart(2, '0')}</span>
      <h3 className="app-card-title">{title}</h3>
      <p className="app-card-tagline">{tagline}</p>
      <p className="app-card-desc">{description}</p>
      <span className="app-card-cta">
        Explore Industry
        <i className="pi pi-arrow-right"></i>
      </span>
    </Link>
  )
}

export default AppCard
