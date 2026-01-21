import './Skills.css'

const Skills = () => {
    const breathingForms = [
        {
            name: 'Water Breathing',
            nameJp: '水の呼吸',
            icon: '💧',
            skills: [
                { name: 'React', level: 95 },
                { name: 'Next.js', level: 90 },
                { name: 'Vue.js', level: 75 },
            ]
        },
        {
            name: 'Thunder Breathing',
            nameJp: '雷の呼吸',
            icon: '⚡',
            skills: [
                { name: 'Node.js', level: 92 },
                { name: 'Express', level: 88 },
                { name: 'Discord.js', level: 95 },
            ]
        },
        {
            name: 'Flame Breathing',
            nameJp: '炎の呼吸',
            icon: '🔥',
            skills: [
                { name: 'Python', level: 85 },
                { name: 'Django', level: 70 },
                { name: 'FastAPI', level: 75 },
            ]
        },
        {
            name: 'Stone Breathing',
            nameJp: '岩の呼吸',
            icon: '🪨',
            skills: [
                { name: 'PostgreSQL', level: 85 },
                { name: 'MongoDB', level: 88 },
                { name: 'Redis', level: 75 },
            ]
        },
        {
            name: 'Wind Breathing',
            nameJp: '風の呼吸',
            icon: '🌪️',
            skills: [
                { name: 'TypeScript', level: 90 },
                { name: 'JavaScript', level: 95 },
                { name: 'HTML/CSS', level: 92 },
            ]
        },
        {
            name: 'Mist Breathing',
            nameJp: '霞の呼吸',
            icon: '🌫️',
            skills: [
                { name: 'Docker', level: 80 },
                { name: 'AWS', level: 70 },
                { name: 'Git', level: 90 },
            ]
        },
    ]

    const tools = [
        { name: 'VS Code', icon: '💻' },
        { name: 'GitHub', icon: '🐙' },
        { name: 'Figma', icon: '🎨' },
        { name: 'Postman', icon: '📬' },
        { name: 'Linux', icon: '🐧' },
        { name: 'Vercel', icon: '▲' },
    ]

    return (
        <div className="skills-page">
            {/* Hero Section */}
            <section className="skills-hero section">
                <div className="container">
                    <div className="hero-content text-center">
                        <span className="page-tag glass">
                            <span className="tag-kanji">技</span>
                            My Skills
                        </span>
                        <h1>
                            <span className="title-jp">呼吸法</span>
                            Breathing <span className="gradient-text">Techniques</span>
                        </h1>
                        <p className="hero-desc">
                            Like a Demon Slayer master, I have trained in multiple breathing
                            styles, each representing a different area of expertise.
                        </p>
                    </div>
                </div>
            </section>

            {/* Breathing Forms Grid */}
            <section className="forms-section section">
                <div className="container">
                    <div className="forms-grid">
                        {breathingForms.map((form, index) => (
                            <div key={index} className="form-card glass">
                                <div className="form-header">
                                    <span className="form-icon">{form.icon}</span>
                                    <div className="form-titles">
                                        <span className="form-name-jp">{form.nameJp}</span>
                                        <h3>{form.name}</h3>
                                    </div>
                                </div>
                                <div className="form-skills">
                                    {form.skills.map((skill, idx) => (
                                        <div key={idx} className="skill-item">
                                            <div className="skill-header">
                                                <span className="skill-name">{skill.name}</span>
                                                <span className="skill-level">{skill.level}%</span>
                                            </div>
                                            <div className="skill-bar">
                                                <div
                                                    className="skill-fill"
                                                    style={{ width: `${skill.level}%` }}
                                                >
                                                    <div className="skill-glow"></div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tools Section */}
            <section className="tools-section section">
                <div className="container">
                    <div className="section-header text-center">
                        <span className="section-tag glass">
                            <span className="tag-kanji">具</span>
                            Arsenal
                        </span>
                        <h2>
                            <span className="section-title-jp">武器</span>
                            My <span className="gradient-text">Weapons</span>
                        </h2>
                    </div>
                    <div className="tools-grid">
                        {tools.map((tool, index) => (
                            <div key={index} className="tool-card glass">
                                <span className="tool-icon">{tool.icon}</span>
                                <span className="tool-name">{tool.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quote Section */}
            <section className="quote-section section">
                <div className="container">
                    <div className="quote-card glass text-center">
                        <span className="quote-kanji">"全集中"</span>
                        <p className="quote-translation">"Total Concentration"</p>
                        <p className="quote-desc">
                            The key to mastering any skill is unwavering focus and
                            endless practice. Every day is an opportunity to grow stronger.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Skills
