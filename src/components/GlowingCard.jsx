import { useRef, useEffect, useState } from 'react'
import './GlowingEffect.css'

export const GlowingCard = ({
    children,
    className = '',
    theme = 'blood', // 'blood' for red theme
    proximity = 100,
    spread = 30,
    borderWidth = 2,
}) => {
    const cardRef = useRef(null)
    const [position, setPosition] = useState({ x: 0, y: 0 })
    const [isHovered, setIsHovered] = useState(false)

    useEffect(() => {
        const card = cardRef.current
        if (!card) return

        const handleMouseMove = (e) => {
            const rect = card.getBoundingClientRect()
            const x = e.clientX - rect.left
            const y = e.clientY - rect.top

            // Check if mouse is within proximity
            const isNear =
                x > -proximity &&
                x < rect.width + proximity &&
                y > -proximity &&
                y < rect.height + proximity

            if (isNear) {
                setPosition({ x, y })
                setIsHovered(true)
            } else {
                setIsHovered(false)
            }
        }

        const handleMouseLeave = () => {
            setIsHovered(false)
        }

        window.addEventListener('mousemove', handleMouseMove)
        card.addEventListener('mouseleave', handleMouseLeave)

        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            card.removeEventListener('mouseleave', handleMouseLeave)
        }
    }, [proximity])

    const themeColors = {
        blood: {
            primary: '184, 28, 58',    // Blood red #B81C3A
            secondary: '220, 38, 38',   // Lighter red
            glow: 'rgba(184, 28, 58, 0.4)',
        },
        white: {
            primary: '255, 255, 255',
            secondary: '200, 200, 200',
            glow: 'rgba(255, 255, 255, 0.3)',
        }
    }

    const colors = themeColors[theme] || themeColors.blood

    const glowStyle = isHovered ? {
        '--glow-x': `${position.x}px`,
        '--glow-y': `${position.y}px`,
        '--glow-spread': `${spread}px`,
        '--glow-color-primary': colors.primary,
        '--glow-color-secondary': colors.secondary,
        '--glow-opacity': '1',
        '--border-width': `${borderWidth}px`,
    } : {
        '--glow-opacity': '0',
    }

    return (
        <div
            ref={cardRef}
            className={`glowing-card ${className} ${isHovered ? 'is-glowing' : ''}`}
            style={glowStyle}
        >
            <div className="glow-effect-container">
                <div className="glow-border"></div>
                <div className="glow-bg"></div>
            </div>
            <div className="glowing-card-content">
                {children}
            </div>
            {/* Katana slash effect on hover */}
            <div className="card-slash"></div>
        </div>
    )
}

export default GlowingCard
