import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AlertTriangle, Menu, X, Activity } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const isDashboard = location.pathname === '/dashboard'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { label: 'Problem', href: '#problem' },
    { label: 'Solution', href: '#solution' },
    { label: 'Architecture', href: '#architecture' },
    { label: 'Workflow', href: '#workflow' },
    { label: 'Technology', href: '#technology' },
  ]

  const scrollTo = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    if (location.pathname !== '/') {
      window.location.href = '/' + href
      return
    }
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(10,10,15,0.95)' : 'rgba(10,10,15,0.7)',
        backdropFilter: 'blur(16px)',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-primary-600/20 border border-primary-500/40 group-hover:bg-primary-600/30 transition-colors">
              <AlertTriangle className="w-5 h-5 text-primary-400" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-primary-500 rounded-full animate-pulse"></span>
            </div>
            <div>
              <span className="text-xl font-bold font-display tracking-tight text-white">ResQ</span>
              <span className="text-xl font-bold font-display tracking-tight text-primary-400">AI</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                className="nav-link"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/dashboard"
              className="flex items-center gap-2 btn-primary text-sm py-2"
            >
              <Activity className="w-4 h-4" />
              Live Dashboard
            </Link>
          </div>

          {/* Mobile menu btn */}
          <button
            className="md:hidden p-2 text-gray-400 hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="md:hidden border-t"
          style={{ backgroundColor: '#0a0a0f', borderColor: 'rgba(255,255,255,0.07)' }}
        >
          <div className="px-4 py-4 flex flex-col gap-3">
            {navLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                className="text-gray-300 hover:text-white py-2 text-sm font-medium border-b border-white/5"
              >
                {link.label}
              </a>
            ))}
            <Link
              to="/dashboard"
              className="btn-primary text-sm py-2.5 text-center mt-2"
              onClick={() => setMobileOpen(false)}
            >
              Live Dashboard
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
