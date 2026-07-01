import { useRef, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Sidebar } from 'primereact/sidebar'
import { Menu } from 'primereact/menu'
import { OverlayPanel } from 'primereact/overlaypanel'
import applications from '../data/applications'

const navLinkClass = ({ isActive }) =>
  `nav-link ${isActive ? 'nav-link-active' : ''}`

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const appsPanelRef = useRef(null)
  const userMenuRef = useRef(null)
  const navigate = useNavigate()

  const goToApp = (id) => {
    appsPanelRef.current.hide()
    navigate(`/app-${id}`)
  }

  const userMenuItems = [
    { label: 'Sign in with Google', icon: 'pi pi-google' },
    { separator: true },
    { label: 'Logout', icon: 'pi pi-sign-out', className: 'logout-menu-item' },
  ]

  return (
    <header className="site-header">
      <div className="container header-inner flex align-items-center justify-content-between">
        <NavLink to="/" className="brand no-underline">
          <img src="/freyr-logo-transparent.png" alt="Freyr" className="brand-logo" />
        </NavLink>

        <nav className="nav-desktop hidden md:flex align-items-center gap-4">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <button
            type="button"
            className="nav-link nav-link-button"
            onClick={(e) => appsPanelRef.current.toggle(e)}
          >
            Applications
            <i className="pi pi-chevron-down nav-caret"></i>
          </button>
          <OverlayPanel ref={appsPanelRef} className="apps-mega-menu">
            <div className="mega-menu-grid">
              {applications.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  className="mega-menu-item"
                  onClick={() => goToApp(app.id)}
                >
                  <span className="mega-menu-icon" style={{ background: `${app.color}1a`, color: app.color }}>
                    <i className={`pi ${app.icon}`}></i>
                  </span>
                  <span className="mega-menu-text">
                    <span className="mega-menu-title">{app.title}</span>
                    <span className="mega-menu-tagline">{app.tagline}</span>
                  </span>
                </button>
              ))}
            </div>
          </OverlayPanel>

          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
        </nav>

        <div className="hidden md:flex">
          <button
            type="button"
            className="user-menu-trigger"
            onClick={(e) => userMenuRef.current.toggle(e)}
          >
            <i className="pi pi-user"></i>
            <i className="pi pi-angle-down"></i>
          </button>
          <Menu model={userMenuItems} popup ref={userMenuRef} className="user-overlay-menu" />
        </div>

        <button
          className="hamburger md:hidden"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
        >
          <i className="pi pi-bars"></i>
        </button>
      </div>

      <Sidebar
        visible={mobileOpen}
        onHide={() => setMobileOpen(false)}
        position="right"
        className="mobile-sidebar"
      >
        <div className="brand mb-4">
          <img src="/freyr-logo-transparent.png" alt="Freyr" className="brand-logo" />
        </div>

        <nav className="flex flex-column gap-2">
          <NavLink to="/" end className={navLinkClass} onClick={() => setMobileOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass} onClick={() => setMobileOpen(false)}>
            About
          </NavLink>

          <div className="mobile-apps-title">Applications</div>
          {applications.map((app) => (
            <NavLink
              key={app.id}
              to={`/app-${app.id}`}
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              <i className={`pi ${app.icon} mr-2`}></i>
              {app.title}
            </NavLink>
          ))}

          <div className="mobile-apps-title">Account</div>
          <button type="button" className="nav-link" onClick={() => setMobileOpen(false)}>
            <i className="pi pi-google mr-2"></i>
            Sign in with Google
          </button>
          <button type="button" className="logout-btn logout-btn-block" onClick={() => setMobileOpen(false)}>
            <i className="pi pi-sign-out"></i>
            Logout
          </button>
        </nav>
      </Sidebar>
    </header>
  )
}

export default Header
