import { useState } from 'react'
import './Contact.css'

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1500))

        setIsSubmitting(false)
        setSubmitted(true)
        setFormData({ name: '', email: '', subject: '', message: '' })
    }

    const contactMethods = [
        {
            icon: '📧',
            title: 'Email',
            titleJp: 'メール',
            value: 'contact@example.com',
            href: 'mailto:contact@example.com'
        },
        {
            icon: '💬',
            title: 'Discord',
            titleJp: 'ディスコード',
            value: 'DemonSlayer#0000',
            href: '#'
        },
        {
            icon: '🐙',
            title: 'GitHub',
            titleJp: 'ギットハブ',
            value: 'github.com/example',
            href: 'https://github.com'
        }
    ]

    return (
        <div className="contact-page">
            {/* Hero Section */}
            <section className="contact-hero section">
                <div className="container">
                    <div className="hero-content text-center">
                        <span className="page-tag glass">
                            <span className="tag-kanji">連</span>
                            Contact
                        </span>
                        <h1>
                            <span className="title-jp">連絡先</span>
                            Get in <span className="gradient-text">Touch</span>
                        </h1>
                        <p className="hero-desc">
                            Ready to discuss your next project? Send me a message and let's
                            forge something extraordinary together.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Methods */}
            <section className="methods-section">
                <div className="container">
                    <div className="methods-grid">
                        {contactMethods.map((method, index) => (
                            <a key={index} href={method.href} className="method-card glass">
                                <span className="method-icon">{method.icon}</span>
                                <div className="method-info">
                                    <span className="method-title-jp">{method.titleJp}</span>
                                    <h3>{method.title}</h3>
                                    <span className="method-value">{method.value}</span>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section className="form-section section">
                <div className="container">
                    <div className="form-container">
                        <div className="form-header text-center">
                            <span className="form-kanji">伝</span>
                            <h2>Send a <span className="gradient-text">Message</span></h2>
                            <p>Fill out the form below and I'll respond as soon as possible.</p>
                        </div>

                        {submitted ? (
                            <div className="success-message glass text-center">
                                <span className="success-kanji">✓</span>
                                <h3>Message Sent!</h3>
                                <p>Thank you for reaching out. I'll get back to you soon.</p>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setSubmitted(false)}
                                >
                                    Send Another
                                </button>
                            </div>
                        ) : (
                            <form className="contact-form glass" onSubmit={handleSubmit}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="name">
                                            <span className="label-kanji">名</span>
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Your name"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="email">
                                            <span className="label-kanji">電</span>
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="your@email.com"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="subject">
                                        <span className="label-kanji">題</span>
                                        Subject
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        placeholder="Project inquiry..."
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message">
                                        <span className="label-kanji">文</span>
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Tell me about your project..."
                                        rows="6"
                                        required
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className={`btn btn-primary btn-slash submit-btn ${isSubmitting ? 'submitting' : ''}`}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <span className="spinner"></span>
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <span className="btn-kanji">送</span>
                                            Send Message
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                                            </svg>
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Contact
