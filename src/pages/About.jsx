import { useNavigate } from 'react-router-dom'
import { Button } from 'primereact/button'
import PlaceholderSection from '../components/PlaceholderSection'

const values = [
  {
    icon: 'pi-globe',
    title: 'Global Reach',
    text: 'Placeholder copy describing regulatory support delivered across major markets worldwide.',
  },
  {
    icon: 'pi-verified',
    title: 'Regulatory Expertise',
    text: 'Placeholder copy describing deep domain expertise across life sciences and regulated industries.',
  },
  {
    icon: 'pi-sitemap',
    title: 'End-to-End Solutions',
    text: 'Placeholder copy describing services spanning submissions, labeling and lifecycle management.',
  },
  {
    icon: 'pi-users',
    title: 'Trusted Partner',
    text: 'Placeholder copy describing long-term partnerships with companies across regulated industries.',
  },
]

const stats = [
  { value: '20+', label: 'Years of Experience' },
  { value: '150+', label: 'Countries Served' },
  { value: '4000+', label: 'Regulatory Experts' },
  { value: '8', label: 'Industries Covered' },
]

function About() {
  const navigate = useNavigate()

  return (
    <div className="app-page">
      <section className="app-page-hero">
        <div className="container">
          <nav className="breadcrumb">
            <span>Home</span>
            <i className="pi pi-angle-right"></i>
            <span>About</span>
          </nav>

          <div className="app-page-hero-inner">
            <div>
              <span className="eyebrow">About Freyr</span>
              <h1>Global Regulatory Solutions & Services</h1>
              <p>
                Freyr is a global regulatory solutions and services company, helping
                life sciences and regulated businesses navigate compliance across
                markets worldwide. This page is placeholder content for the UI demo.
              </p>
            </div>
          </div>

          <div className="hero-stats mt-4">
            {stats.map((s) => (
              <div key={s.label} className="hero-stat">
                <span className="hero-stat-value">{s.value}</span>
                <span className="hero-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section app-page-content">
        <div className="container">
          <div className="content-block content-block-center">
            <p>
              Freyr partners with pharmaceutical, medical device, cosmetics, food and
              chemical companies to manage end-to-end regulatory affairs — from product
              registration and labeling to lifecycle compliance across global markets.
            </p>
            <p>
              This section is placeholder text only, written to demonstrate how an About
              page would sit inside the same shared header, footer and layout used across
              the rest of the site.
            </p>
          </div>

          <div className="grid mt-4">
            {values.map((block) => (
              <div className="col-12 sm:col-6 lg:col-3" key={block.title}>
                <PlaceholderSection {...block} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-banner">
        <div className="container cta-banner-inner">
          <div>
            <h2>Want to see who we work with?</h2>
            <p>Explore the applications Freyr covers.</p>
          </div>
          <Button
            label="View Applications"
            icon="pi pi-arrow-right"
            iconPos="right"
            className="p-button-rounded p-button-lg"
            onClick={() => navigate('/app-1')}
          />
        </div>
      </section>
    </div>
  )
}

export default About
