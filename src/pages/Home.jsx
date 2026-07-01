import { useNavigate } from 'react-router-dom'
import { Button } from 'primereact/button'
import applications from '../data/applications'
import AppCard from '../components/AppCard'
import PlaceholderSection from '../components/PlaceholderSection'

const infoBlocks = [
  {
    icon: 'pi-shield',
    title: 'Secure by Design',
    text: 'Placeholder copy describing the security posture shared across every connected application.',
  },
  {
    icon: 'pi-bolt',
    title: 'Fast & Responsive',
    text: 'Placeholder copy describing performance and responsiveness across devices and screen sizes.',
  },
  {
    icon: 'pi-sitemap',
    title: 'One Consistent Shell',
    text: 'Placeholder copy describing the shared layout, navigation and footer used across all pages.',
  },
  {
    icon: 'pi-refresh',
    title: 'Always in Sync',
    text: 'Placeholder copy describing how the ten applications stay connected through one experience.',
  },
]

const stats = [
  { value: '10', label: 'Connected Apps' },
  { value: '1', label: 'Unified Shell' },
  { value: '100%', label: 'Responsive UI' },
  { value: '24/7', label: 'Available' },
]

function Home() {
  const navigate = useNavigate()

  const scrollToApps = () => {
    document.getElementById('applications')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <span className="hero-tag">Welcome to Home Page</span>
          <h1 className="hero-title">
            One Hub. <span className="text-gradient">Ten Applications.</span>
          </h1>
          <p className="hero-subtitle">
            Manage all 10 applications from one place with a clean, modern and
            responsive interface. Built for smooth navigation and a better user
            experience.
          </p>
          <div className="hero-actions">
            <Button
              label="Explore Applications"
              icon="pi pi-th-large"
              className="p-button-rounded p-button-lg"
              onClick={scrollToApps}
            />
            <Button
              label="Learn More"
              icon="pi pi-arrow-right"
              iconPos="right"
              className="p-button-rounded p-button-lg p-button-outlined"
              onClick={() =>
                document
                  .getElementById("information")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            />
          </div>

          <div className="hero-stats">
            {stats.map((s) => (
              <div key={s.label} className="hero-stat">
                <span className="hero-stat-value">{s.value}</span>
                <span className="hero-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="applications" className="section applications-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Applications</span>
            <h2>Everything you need, in one place</h2>
            <p>
              Browse the ten connected applications below. Every card links to a
              shared page layout rendered dynamically from a single component.
            </p>
          </div>

          <div className="grid apps-grid">
            {applications.map((app) => (
              <div className="col-12 sm:col-6 lg:col-4 xl:col-3" key={app.id}>
                <AppCard {...app} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="information" className="section info-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Why Freyr</span>
            <h2>A consistent experience, everywhere</h2>
            <p>
              These are placeholder highlight blocks describing the shared
              design system used across the home page and every application
              page.
            </p>
          </div>

          <div className="grid">
            {infoBlocks.map((block) => (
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
            <h2>Ready to look around?</h2>
            <p>Jump straight into any of the ten industries Freyr covers.</p>
          </div>
          <Button
            label="Open App Page 1"
            icon="pi pi-arrow-right"
            iconPos="right"
            className="p-button-rounded p-button-lg"
            onClick={() => navigate("/app-1")}
          />
        </div>
      </section>
    </>
  );
}

export default Home
