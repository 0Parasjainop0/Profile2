import { useState, useEffect } from 'react'
import { fetchDiscordPresence, connectDiscordWebSocket, STATUS_COLORS } from '../services/discord'
import './DiscordStatus.css'

const DiscordStatus = ({ compact = false }) => {
    const [presence, setPresence] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Initial fetch
        const loadPresence = async () => {
            const data = await fetchDiscordPresence()
            setPresence(data)
            setLoading(false)
        }

        loadPresence()

        // Connect WebSocket for real-time updates
        const ws = connectDiscordWebSocket((data) => {
            setPresence(data)
        })

        // Cleanup
        return () => {
            if (ws) ws.close()
        }
    }, [])

    if (loading) {
        return (
            <div className={`discord-status-card glass ${compact ? 'compact' : ''}`}>
                <div className="discord-skeleton">
                    <div className="skeleton-avatar"></div>
                    <div className="skeleton-info">
                        <div className="skeleton-name"></div>
                        <div className="skeleton-status"></div>
                    </div>
                </div>
            </div>
        )
    }

    if (!presence) {
        return (
            <div className={`discord-status-card glass ${compact ? 'compact' : ''}`}>
                <div className="discord-placeholder">
                    <span className="placeholder-icon">🎮</span>
                    <span>Discord not configured</span>
                </div>
            </div>
        )
    }

    return (
        <div className={`discord-status-card glass ${compact ? 'compact' : ''}`}>
            {/* Banner */}
            {!compact && presence.banner && (
                <div className="discord-banner">
                    <img src={presence.banner} alt="Banner" />
                </div>
            )}

            {/* Main Content */}
            <div className="discord-content">
                {/* Avatar */}
                <div className="discord-avatar-wrapper">
                    <div className="discord-avatar">
                        <img src={presence.avatar} alt={presence.displayName} />
                        <span
                            className={`status-indicator status-${presence.status}`}
                            style={{ backgroundColor: presence.statusColor }}
                            title={presence.statusLabel}
                        >
                            {presence.status === 'dnd' && (
                                <span className="dnd-line"></span>
                            )}
                        </span>
                    </div>
                </div>

                {/* User Info */}
                <div className="discord-info">
                    <h4 className="discord-name">{presence.displayName}</h4>
                    <span className="discord-username">@{presence.username}</span>

                    {/* Status Badge */}
                    <div className="discord-status-badge" style={{ backgroundColor: `${presence.statusColor}20` }}>
                        <span className="status-dot" style={{ backgroundColor: presence.statusColor }}></span>
                        <span style={{ color: presence.statusColor }}>{presence.statusLabel}</span>
                    </div>

                    {/* Custom Status */}
                    {presence.customStatus && (
                        <div className="discord-custom-status">
                            {presence.customStatus.emoji && (
                                <span className="custom-emoji">
                                    {presence.customStatus.emoji.id
                                        ? <img src={`https://cdn.discordapp.com/emojis/${presence.customStatus.emoji.id}.${presence.customStatus.emoji.animated ? 'gif' : 'png'}`} alt="" />
                                        : presence.customStatus.emoji.name
                                    }
                                </span>
                            )}
                            <span>{presence.customStatus.text}</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Activity Section */}
            {(presence.activity || presence.isListeningToSpotify || presence.isStreaming) && (
                <div className="discord-activity">
                    {/* Spotify */}
                    {presence.isListeningToSpotify && presence.spotify && (
                        <div className="activity-item spotify">
                            <div className="activity-icon">
                                <img src={presence.spotify.albumArt} alt={presence.spotify.album} />
                                <span className="spotify-badge">
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                                    </svg>
                                </span>
                            </div>
                            <div className="activity-info">
                                <span className="activity-type">Listening to Spotify</span>
                                <span className="activity-name">{presence.spotify.song}</span>
                                <span className="activity-details">by {presence.spotify.artist}</span>
                            </div>
                        </div>
                    )}

                    {/* Streaming */}
                    {presence.isStreaming && presence.streaming && (
                        <div className="activity-item streaming">
                            <div className="activity-icon streaming-icon">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z" />
                                </svg>
                            </div>
                            <div className="activity-info">
                                <span className="activity-type">Streaming</span>
                                <span className="activity-name">{presence.streaming.name}</span>
                                {presence.streaming.details && (
                                    <span className="activity-details">{presence.streaming.details}</span>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Game/Activity */}
                    {presence.activity && !presence.isListeningToSpotify && (
                        <div className="activity-item game">
                            <div className="activity-icon game-icon">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M21.58 16.09l-1.09-7.66C20.21 6.46 18.52 5 16.53 5H7.47C5.48 5 3.79 6.46 3.51 8.43l-1.09 7.66C2.2 17.63 3.39 19 4.94 19h0c.68 0 1.32-.27 1.8-.75L9 16h6l2.25 2.25c.48.48 1.13.75 1.8.75h0C20.61 19 21.8 17.63 21.58 16.09zM11 11H9v2H8v-2H6v-1h2V8h1v2h2V11zm4-1c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1S15.55 10 15 10zm2 3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1S17.55 13 17 13z" />
                                </svg>
                            </div>
                            <div className="activity-info">
                                <span className="activity-type">Playing</span>
                                <span className="activity-name">{presence.activity.name}</span>
                                {presence.activity.details && (
                                    <span className="activity-details">{presence.activity.details}</span>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

export default DiscordStatus
