import { useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Button } from 'primereact/button'
import applications from '../data/applications'

function AppPageContent({ id }) {const navigate = useNavigate()

  useEffect(() => {window.scrollTo({ top: 0, behavior: 'smooth' })}, [id])

  const index = applications.findIndex((item) => String(item.id) === String(id))
  const app = applications[index]

  if (!app) {return null}

  // Chain each page to the next industry (App Page 1 -> 2 -> 3 ... -> 10),
  // and loop the last page back to Home since there is no App Page 11.
  const nextApp = applications[index + 1]

  return (
    <div className="app-page">
      <section className="app-page-hero" style={{ '--accent': app.color }}>
        <div className="container">
          <nav className="breadcrumb">
            <Link to="/">Home</Link>
            <i className="pi pi-angle-right"></i>
            <span>{app.title}</span>
          </nav>

          <div className="app-page-hero-inner">
            <div className="app-page-icon" style={{ background: `${app.color}1a`, color: app.color }}>
              <i className={`pi ${app.icon}`}></i>
            </div>
            <div>
              <span className="eyebrow">{app.tagline}</span>
              <h1>{app.title}</h1>
              <p>{app.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section app-page-content">
        <div className="container">
          <div className="content-block content-block-center">
            <p>{app.details}</p>
          </div>

          <div className="section-heading mt-5">
            <span className="eyebrow">Focus Areas</span>
            <h2>What {app.title} Focuses On</h2>
          </div>

          <div className="focus-list">
            {app.focusAreas.map((item) => (
              <div className="focus-item" key={item}>
                <i className="pi pi-check-circle"></i>
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="back-home back-home-middle">
            <Button
              label="Back to Home"
              icon="pi pi-arrow-left"
              className="p-button-rounded p-button-outlined"
              onClick={() => navigate('/')}
            />
          </div>
        </div>
      </section>

      <section className="section cta-banner">
        <div className="container cta-banner-inner">
          <div>
            <h2>Continue exploring Freyr's industries</h2>
            <p>
              {nextApp
                ? `Next up: ${nextApp.title}.`
                : "You've reached the last industry — head back to explore the hub."}
            </p>
          </div>
          <Button
            label={nextApp ? `Explore ${nextApp.title}` : 'Back to Home'}
            icon="pi pi-arrow-right"
            iconPos="right"
            className="p-button-rounded p-button-lg"
            onClick={() => navigate(nextApp ? `/app-${nextApp.id}` : '/')}
          />
        </div>
      </section>
    </div>
  )
}

export default AppPageContent
