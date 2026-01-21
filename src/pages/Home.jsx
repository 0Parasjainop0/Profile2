import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { fetchGitHubRepos, fetchGitHubProfile, getGitHubUsername } from '../services/github'
import { GlowingCard } from '../components/GlowingCard'
import './Home.css'

const Home = () => {
    const [profile, setProfile] = useState(null)
    const [recentProjects, setRecentProjects] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadData = async () => {
            try {
                const [profileData, repos] = await Promise.all([
                    fetchGitHubProfile(),
                    fetchGitHubRepos()
                ])
                setProfile(profileData)
                setRecentProjects(repos.slice(0, 3))
            } catch (err) {
                console.error('Failed to load GitHub data:', err)
            } finally {
                setLoading(false)
            }
        }
        loadData()
    }, [])

    const stats = [
        { value: profile?.public_repos || '50+', label: 'Repositories', kanji: '庫' },
        { value: profile?.followers || '100+', label: 'Followers', kanji: '人' },
        { value: profile?.following || '50+', label: 'Following', kanji: '繋' },
        { value: '99%', label: 'Satisfaction', kanji: '星' },
    ]

    const services = [
        {
            icon: '⚔️',
            title: 'Web Development',
            titleJp: 'ウェブ開発',
            desc: 'Modern, responsive web applications forged with precision',
        },
        {
            icon: '🤖',
            title: 'Discord Bots',
            titleJp: 'ボット開発',
            desc: 'Powerful bots with features sharp as any blade',
        },
        {
            icon: '⚡',
            title: 'API Development',
            titleJp: 'API開発',
            desc: 'RESTful APIs & microservices built for speed',
        },
        {
            icon: '🎨',
            title: 'UI/UX Design',
            titleJp: 'デザイン',
            desc: 'Beautiful interfaces that capture the essence',
        },
    ]

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero section">
                <div className="hero-bg">
                    <div className="hero-pattern"></div>
                    <div className="blood-orb blood-orb-1"></div>
                    <div className="blood-orb blood-orb-2"></div>
                </div>

                <div className="container">
                    <div className="hero-content">
                        {/* Japanese badge */}
                        <div className="hero-badge glass animate-fadeInUp">
                            <span className="badge-kanji">可</span>
                            <span className="badge-text">Available for Freelance</span>
                            <span className="badge-pulse"></span>
                        </div>

                        {/* Main title */}
                        <h1 className="hero-title animate-fadeInUp stagger-1">
                            <span className="title-jp">鬼滅の開発者</span>
                            <span className="title-en">
                                I am a <span className="gradient-text">Demon Slayer</span>
                            </span>
                            <span className="title-sub">Full Stack Developer</span>
                        </h1>

                        <p className="hero-subtitle animate-fadeInUp stagger-2">
                            Crafting digital experiences with the precision of a master swordsman.
                            Every line of code is a blade forged in dedication.
                            {profile?.bio && <span className="hero-bio"> {profile.bio}</span>}
                        </p>

                        <div className="hero-buttons animate-fadeInUp stagger-3">
                            <Link to="/projects" className="btn btn-primary btn-slash">
                                <span className="btn-kanji">見</span>
                                <span>View Projects</span>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </Link>
                            <Link to="/contact" className="btn btn-secondary">
                                <span className="btn-kanji">連</span>
                                <span>Get in Touch</span>
                            </Link>
                        </div>

                        {/* Social Links */}
                        <div className="hero-socials animate-fadeInUp stagger-4">
                            <a href={`https://github.com/${getGitHubUsername()}`} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                </svg>
                            </a>
                            <a href="#" className="social-link" aria-label="Discord">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286z" />
                                </svg>
                            </a>
                            <a href="#" className="social-link" aria-label="Twitter">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Hero Visual - Scroll/Code Window */}
                    <div className="hero-visual animate-fadeInUp stagger-4">
                        <div className="scroll-card glass">
                            <div className="scroll-header">
                                <div className="scroll-ornament left"></div>
                                <span className="scroll-title">開発者.js</span>
                                <div className="scroll-ornament right"></div>
                            </div>
                            <pre className="scroll-content">
                                <code>
                                    <span className="code-keyword">const</span> <span className="code-var">slayer</span> = {'{'}
                                    {'\n'}  <span className="code-prop">name</span>: <span className="code-string">"{profile?.name || 'Developer'}"</span>,
                                    {'\n'}  <span className="code-prop">path</span>: <span className="code-string">"水の呼吸"</span>,
                                    {'\n'}  <span className="code-prop">skills</span>: [
                                    {'\n'}    <span className="code-string">"React"</span>, <span className="code-string">"Node.js"</span>,
                                    {'\n'}    <span className="code-string">"Discord.js"</span>
                                    {'\n'}  ],
                                    {'\n'}  <span className="code-prop">resolve</span>: <span className="code-number">∞</span>,
                                    {'\n'}  <span className="code-prop">motto</span>: <span className="code-string">"心を燃やせ"</span>
                                    {'\n'}{'}'};
                                </code>
                            </pre>
                            <div className="scroll-footer">
                                <span className="scroll-seal">刀</span>
                            </div>
                        </div>

                        {/* Floating elements */}
                        <div className="floating-elements">
                            <div className="float-el el-1">⚔️</div>
                            <div className="float-el el-2">🔥</div>
                            <div className="float-el el-3">💀</div>
                            <div className="float-el el-4">⚡</div>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="scroll-indicator">
                    <div className="scroll-mouse">
                        <div className="scroll-wheel"></div>
                    </div>
                    <span>Scroll Down</span>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <GlowingCard
                                key={index}
                                className="stat-card glass-card"
                                theme="blood"
                                proximity={120}
                                spread={25}
                                borderWidth={2}
                            >
                                <span className="stat-kanji">{stat.kanji}</span>
                                <span className="stat-value gradient-text">{stat.value}</span>
                                <span className="stat-label">{stat.label}</span>
                            </GlowingCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="services-section section">
                <div className="container">
                    <div className="section-header text-center">
                        <span className="section-tag glass">
                            <span className="tag-kanji">技</span>
                            What I Do
                        </span>
                        <h2>
                            <span className="section-title-jp">呼吸法</span>
                            My <span className="gradient-text">Breathing Forms</span>
                        </h2>
                        <p>Techniques mastered through dedication and discipline</p>
                    </div>

                    <div className="services-grid grid grid-4">
                        {services.map((service, index) => (
                            <GlowingCard
                                key={index}
                                className="service-card glass-card"
                                theme="blood"
                                proximity={100}
                                spread={20}
                                borderWidth={2}
                            >
                                <div className="service-icon-wrapper">
                                    <span className="service-icon">{service.icon}</span>
                                </div>
                                <span className="service-title-jp">{service.titleJp}</span>
                                <h3>{service.title}</h3>
                                <p>{service.desc}</p>
                            </GlowingCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Projects */}
            <section className="featured-section section">
                <div className="container">
                    <div className="section-header">
                        <div>
                            <span className="section-tag glass">
                                <span className="tag-kanji">作</span>
                                Featured Work
                            </span>
                            <h2>Recent <span className="gradient-text">Conquests</span></h2>
                        </div>
                        <Link to="/projects" className="view-all-btn glass">
                            <span>View All</span>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>

                    <div className="featured-grid">
                        {loading ? (
                            [1, 2, 3].map(i => (
                                <div key={i} className="featured-skeleton glass">
                                    <div className="skeleton-img"></div>
                                    <div className="skeleton-info">
                                        <div className="skeleton-title"></div>
                                        <div className="skeleton-desc"></div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            recentProjects.map((project, index) => (
                                <a
                                    key={project.id}
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="featured-card glass"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    <div className="featured-image">
                                        <img src={project.image} alt={project.title} loading="lazy" />
                                        <div className="featured-overlay">
                                            <span className="featured-view">View Project →</span>
                                        </div>
                                    </div>
                                    <div className="featured-info">
                                        <h3>{formatRepoName(project.title)}</h3>
                                        <p>{project.description}</p>
                                        <div className="featured-meta">
                                            <span className="featured-lang">
                                                <span className="lang-dot" style={{ background: getLanguageColor(project.language) }}></span>
                                                {project.language || 'Code'}
                                            </span>
                                            <span className="featured-stats">
                                                ⭐ {project.stars} · 🔀 {project.forks}
                                            </span>
                                        </div>
                                    </div>
                                </a>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section section">
                <div className="container">
                    <div className="cta-card glass glass-card">
                        <div className="cta-pattern"></div>
                        <div className="cta-content">
                            <span className="cta-kanji">心を燃やせ</span>
                            <h2>Let's Build Something <span className="gradient-text">Legendary</span></h2>
                            <p>Have a project in mind? Let's forge your vision into reality.</p>
                            <div className="cta-buttons">
                                <Link to="/contact" className="btn btn-primary btn-slash">
                                    <span>Start a Project</span>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                                    </svg>
                                </Link>
                                <Link to="/about" className="btn btn-secondary">Learn More</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

// Helper functions
const formatRepoName = (name) => {
    return name
        .replace(/-/g, ' ')
        .replace(/_/g, ' ')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
}

const getLanguageColor = (language) => {
    const colors = {
        JavaScript: '#f1e05a',
        TypeScript: '#3178c6',
        Python: '#3572A5',
        HTML: '#e34c26',
        CSS: '#563d7c',
    }
    return colors[language] || '#B81C3A'
}

export default Home
