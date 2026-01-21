import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const location = useLocation()

    useEffect(() => {
        // Set dark theme by default for Demon Slayer aesthetic
        document.documentElement.setAttribute('data-theme', 'dark')
    }, [])

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        setIsMobileMenuOpen(false)
    }, [location])

    const navLinks = [
        { path: '/', label: 'Home', kanji: '家' },
        { path: '/projects', label: 'Projects', kanji: '作' },
        { path: '/about', label: 'About', kanji: '私' },
        { path: '/skills', label: 'Skills', kanji: '技' },
        { path: '/contact', label: 'Contact', kanji: '連' },
    ]

    return (
        <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="navbar-blood-line"></div>
            <nav className="navbar-inner container">
                {/* Logo */}
                <Link to="/" className="nav-logo">
                    <div className="logo-icon-wrapper">
                        <div className="logo-icon">
                            <span className="logo-kanji">刀</span>
                        </div>
                        <div className="logo-ring"></div>
                    </div>
                    <div className="logo-text-wrapper">
                        <span className="logo-text">Demon</span>
                        <span className="logo-text accent">Slayer</span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="nav-links">
                    {navLinks.map(link => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                        >
                            <span className="nav-link-kanji">{link.kanji}</span>
                            <span className="nav-link-text">{link.label}</span>
                            <div className="nav-link-slash"></div>
                        </Link>
                    ))}
                </div>

                {/* Right Actions */}
                <div className="nav-actions">
                    {/* CTA Button */}
                    <Link to="/contact" className="nav-cta">
                        <span className="cta-kanji">連絡</span>
                        <span className="cta-text">Contact</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                        </svg>
                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        className={`mobile-menu-btn ${isMobileMenuOpen ? 'open' : ''}`}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
                <div className="mobile-menu-pattern"></div>
                <div className="mobile-menu-content">
                    {navLinks.map((link, index) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`mobile-nav-link ${location.pathname === link.path ? 'active' : ''}`}
                            style={{ animationDelay: `${index * 0.05}s` }}
                        >
                            <span className="mobile-link-kanji">{link.kanji}</span>
                            <span className="mobile-link-text">{link.label}</span>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>
                    ))}
                    <div className="mobile-menu-footer">
                        <Link to="/contact" className="mobile-cta btn btn-primary">
                            <span className="cta-kanji">始</span>
                            Start a Project
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Navbar
