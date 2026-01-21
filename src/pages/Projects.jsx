import { useState, useEffect } from 'react'
import { fetchGitHubRepos } from '../services/github'
import './Projects.css'

const Projects = () => {
    const [projects, setProjects] = useState([])
    const [loading, setLoading] = useState(true)
    const [filter, setFilter] = useState('all')

    useEffect(() => {
        const loadProjects = async () => {
            try {
                const repos = await fetchGitHubRepos()
                setProjects(repos)
            } catch (err) {
                console.error('Failed to load projects:', err)
            } finally {
                setLoading(false)
            }
        }
        loadProjects()
    }, [])

    const filters = [
        { id: 'all', label: 'All', kanji: '全' },
        { id: 'JavaScript', label: 'JavaScript', kanji: 'JS' },
        { id: 'TypeScript', label: 'TypeScript', kanji: 'TS' },
        { id: 'Python', label: 'Python', kanji: 'PY' },
    ]

    const filteredProjects = filter === 'all'
        ? projects
        : projects.filter(p => p.language === filter)

    return (
        <div className="projects-page">
            {/* Hero Section */}
            <section className="projects-hero section">
                <div className="container">
                    <div className="hero-content text-center">
                        <span className="page-tag glass">
                            <span className="tag-kanji">作</span>
                            My Work
                        </span>
                        <h1>
                            <span className="title-jp">制作物</span>
                            Battle <span className="gradient-text">Conquests</span>
                        </h1>
                        <p className="hero-desc">
                            Each project represents a demon vanquished, a challenge overcome.
                            Here are the victories from my journey.
                        </p>
                    </div>
                </div>
            </section>

            {/* Filter Section */}
            <section className="filter-section">
                <div className="container">
                    <div className="filter-bar glass">
                        {filters.map(f => (
                            <button
                                key={f.id}
                                className={`filter-btn ${filter === f.id ? 'active' : ''}`}
                                onClick={() => setFilter(f.id)}
                            >
                                <span className="filter-kanji">{f.kanji}</span>
                                <span>{f.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="projects-grid-section section">
                <div className="container">
                    {loading ? (
                        <div className="projects-grid">
                            {[1, 2, 3, 4, 5, 6].map(i => (
                                <div key={i} className="project-skeleton glass">
                                    <div className="skeleton-img"></div>
                                    <div className="skeleton-info">
                                        <div className="skeleton-title"></div>
                                        <div className="skeleton-desc"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="projects-grid">
                            {filteredProjects.map((project, index) => (
                                <a
                                    key={project.id}
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-card glass"
                                    style={{ animationDelay: `${index * 0.05}s` }}
                                >
                                    <div className="project-image">
                                        <img src={project.image} alt={project.title} loading="lazy" />
                                        <div className="project-overlay">
                                            <span className="project-view">
                                                <span className="view-kanji">見</span>
                                                View Project
                                            </span>
                                        </div>
                                    </div>
                                    <div className="project-info">
                                        <div className="project-header">
                                            <h3>{formatRepoName(project.title)}</h3>
                                            <span className="project-lang" style={{ background: getLanguageColor(project.language) }}>
                                                {project.language || 'Other'}
                                            </span>
                                        </div>
                                        <p>{project.description || 'A project forged with dedication.'}</p>
                                        <div className="project-meta">
                                            <span className="meta-item">
                                                <span>⭐</span> {project.stars}
                                            </span>
                                            <span className="meta-item">
                                                <span>🔀</span> {project.forks}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="project-slash"></div>
                                </a>
                            ))}
                        </div>
                    )}

                    {!loading && filteredProjects.length === 0 && (
                        <div className="no-projects text-center">
                            <span className="no-projects-kanji">無</span>
                            <p>No projects found for this filter.</p>
                        </div>
                    )}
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

export default Projects
