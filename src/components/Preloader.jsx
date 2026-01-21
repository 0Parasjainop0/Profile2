import { useState, useEffect } from 'react'
import './Preloader.css'

const Preloader = () => {
    const [progress, setProgress] = useState(0)
    const [phase, setPhase] = useState('loading')

    useEffect(() => {
        // Simulate loading progress
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval)
                    setTimeout(() => setPhase('slash'), 200)
                    return 100
                }
                return prev + Math.random() * 15
            })
        }, 100)

        return () => clearInterval(interval)
    }, [])

    return (
        <div className={`preloader ${phase}`}>
            {/* Background pattern */}
            <div className="preloader-pattern"></div>
            
            {/* Blood mist effect */}
            <div className="blood-mist"></div>

            {/* Katana slashes */}
            <div className="katana-slashes">
                <div className="slash slash-1"></div>
                <div className="slash slash-2"></div>
                <div className="slash slash-3"></div>
            </div>

            {/* Main content */}
            <div className="preloader-content">
                {/* Japanese kanji decoration */}
                <div className="kanji-decoration">
                    <span className="kanji kanji-top">鬼</span>
                    <span className="kanji kanji-bottom">滅</span>
                </div>

                {/* Logo area */}
                <div className="preloader-logo">
                    <div className="logo-circle">
                        <div className="logo-inner">
                            <span className="logo-kanji">刀</span>
                        </div>
                        <div className="logo-ring"></div>
                        <div className="logo-ring ring-2"></div>
                    </div>
                </div>

                {/* Title */}
                <h1 className="preloader-title">
                    <span className="title-line">DEMON</span>
                    <span className="title-line accent">SLAYER</span>
                </h1>

                {/* Loading bar */}
                <div className="loading-section">
                    <div className="loading-bar">
                        <div 
                            className="loading-fill" 
                            style={{ width: `${Math.min(progress, 100)}%` }}
                        >
                            <div className="loading-glow"></div>
                        </div>
                    </div>
                    <div className="loading-text">
                        <span className="loading-kanji">読み込み中</span>
                        <span className="loading-percent">{Math.floor(Math.min(progress, 100))}%</span>
                    </div>
                </div>

                {/* Breathing technique text */}
                <p className="breathing-text">
                    <span className="dot"></span>
                    Water Breathing: Loading Form
                    <span className="dot"></span>
                </p>
            </div>

            {/* Corner decorations */}
            <div className="corner-deco top-left"></div>
            <div className="corner-deco top-right"></div>
            <div className="corner-deco bottom-left"></div>
            <div className="corner-deco bottom-right"></div>

            {/* Final slash reveal */}
            <div className="final-slash"></div>
        </div>
    )
}

export default Preloader
