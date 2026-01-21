import { Link } from 'react-router-dom'
import './About.css'

const About = () => {
    const timeline = [
        {
            year: '2020',
            title: 'First Breath',
            titleJp: '初呼吸',
            desc: 'Began the journey into web development, learning the fundamentals.',
        },
        {
            year: '2021',
            title: 'Water Breathing Mastery',
            titleJp: '水の呼吸',
            desc: 'Mastered React and Node.js, built first major projects.',
        },
        {
            year: '2022',
            title: 'Thunder Breathing',
            titleJp: '雷の呼吸',
            desc: 'Expanded into Discord bot development and API creation.',
        },
        {
            year: '2023',
            title: 'Hashira Level',
            titleJp: '柱',
            desc: 'Reached professional level, working with clients worldwide.',
        },
        {
            year: '2024',
            title: 'Demon Slayer Corps',
            titleJp: '鬼殺隊',
            desc: 'Leading projects and mentoring new developers.',
        },
    ]

    const values = [
        {
            icon: '⚔️',
            title: 'Precision',
            titleJp: '精密',
            desc: 'Every line of code is crafted with purpose and accuracy.',
        },
        {
            icon: '🔥',
            title: 'Dedication',
            titleJp: '献身',
            desc: 'Unwavering commitment to delivering exceptional results.',
        },
        {
            icon: '💎',
            title: 'Quality',
            titleJp: '品質',
            desc: 'Only the finest craftsmanship in every project.',
        },
        {
            icon: '⚡',
            title: 'Speed',
            titleJp: '速度',
            desc: 'Swift execution without compromising excellence.',
        },
    ]

    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero section">
                <div className="container">
                    <div className="about-hero-content">
                        <span className="page-tag glass">
                            <span className="tag-kanji">私</span>
                            About Me
                        </span>
                        <h1>
                            <span className="title-jp">開発者紹介</span>
                            The <span className="gradient-text">Demon Slayer</span> Developer
                        </h1>
                        <p className="about-intro">
                            A dedicated full-stack developer with a passion for creating
                            exceptional digital experiences. Like a trained slayer, I approach
                            every project with discipline, precision, and an unwavering
                            commitment to excellence.
                        </p>
                    </div>
                </div>

                {/* Decorative elements */}
                <div className="about-hero-decoration">
                    <div className="deco-kanji left">刀</div>
                    <div className="deco-kanji right">魂</div>
                </div>
            </section>

            {/* Story Section */}
            <section className="story-section section">
                <div className="container">
                    <div className="story-grid">
                        <div className="story-content">
                            <span className="section-tag glass">
                                <span className="tag-kanji">物</span>
                                My Story
                            </span>
                            <h2>The Path of the <span className="gradient-text">Developer</span></h2>
                            <p>
                                My journey into the world of development began with curiosity
                                and a desire to create. What started as simple experiments
                                evolved into a passionate pursuit of mastery.
                            </p>
                            <p>
                                Like the demon slayers who train relentlessly to perfect their
                                breathing techniques, I have dedicated countless hours to
                                honing my craft, learning new technologies, and pushing the
                                boundaries of what's possible.
                            </p>
                            <p>
                                Today, I wield the tools of modern web development with the
                                precision of a master swordsman, cutting through complexity
                                to deliver clean, efficient, and beautiful solutions.
                            </p>
                            <blockquote className="quote-block">
                                <span className="quote-kanji">"心を燃やせ"</span>
                                <span className="quote-text">"Set your heart ablaze"</span>
                            </blockquote>
                        </div>
                        <div className="story-visual">
                            <div className="visual-card glass">
                                <div className="visual-pattern"></div>
                                <div className="visual-content">
                                    <span className="visual-kanji">鬼滅</span>
                                    <span className="visual-text">Developer</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="values-section section">
                <div className="container">
                    <div className="section-header text-center">
                        <span className="section-tag glass">
                            <span className="tag-kanji">道</span>
                            My Values
                        </span>
                        <h2>
                            <span className="section-title-jp">信条</span>
                            Guiding <span className="gradient-text">Principles</span>
                        </h2>
                    </div>
                    <div className="values-grid">
                        {values.map((value, index) => (
                            <div key={index} className="value-card glass">
                                <span className="value-icon">{value.icon}</span>
                                <span className="value-title-jp">{value.titleJp}</span>
                                <h3>{value.title}</h3>
                                <p>{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="timeline-section section">
                <div className="container">
                    <div className="section-header text-center">
                        <span className="section-tag glass">
                            <span className="tag-kanji">歴</span>
                            Journey
                        </span>
                        <h2>
                            <span className="section-title-jp">成長の道</span>
                            My <span className="gradient-text">Timeline</span>
                        </h2>
                    </div>
                    <div className="timeline">
                        {timeline.map((item, index) => (
                            <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                                <div className="timeline-content glass">
                                    <span className="timeline-year">{item.year}</span>
                                    <span className="timeline-title-jp">{item.titleJp}</span>
                                    <h3>{item.title}</h3>
                                    <p>{item.desc}</p>
                                </div>
                                <div className="timeline-marker">
                                    <span className="marker-dot"></span>
                                </div>
                            </div>
                        ))}
                        <div className="timeline-line"></div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="about-cta section">
                <div className="container">
                    <div className="cta-content glass">
                        <span className="cta-kanji">共に戦おう</span>
                        <h2>Let's Work <span className="gradient-text">Together</span></h2>
                        <p>Ready to embark on your next project? Let's forge something extraordinary.</p>
                        <Link to="/contact" className="btn btn-primary btn-slash">
                            <span>Get in Touch</span>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default About
