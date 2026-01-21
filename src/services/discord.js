// Discord Presence Service using Lanyard API
// Lanyard provides real-time Discord presence data
// User must join https://discord.gg/lanyard for this to work

const DISCORD_USER_ID = import.meta.env.VITE_DISCORD_USER_ID || ''

// Status colors
export const STATUS_COLORS = {
    online: '#22c55e',      // Green
    idle: '#f59e0b',        // Yellow/Orange
    dnd: '#ef4444',         // Red
    offline: '#6b7280',     // Gray
    streaming: '#9333ea',   // Purple
}

// Status labels
export const STATUS_LABELS = {
    online: 'Online',
    idle: 'Idle',
    dnd: 'Do Not Disturb',
    offline: 'Offline',
    streaming: 'Streaming',
}

// Fetch Discord presence from Lanyard API
export const fetchDiscordPresence = async () => {
    if (!DISCORD_USER_ID || DISCORD_USER_ID === 'YOUR_DISCORD_USER_ID_HERE') {
        console.warn('Discord User ID not configured in .env')
        return null
    }

    try {
        const response = await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_USER_ID}`)

        if (!response.ok) {
            throw new Error('Failed to fetch Discord presence')
        }

        const data = await response.json()

        if (!data.success) {
            throw new Error(data.error?.message || 'Unknown error')
        }

        return transformPresenceData(data.data)
    } catch (error) {
        console.error('Error fetching Discord presence:', error)
        return null
    }
}

// Transform Lanyard data to our format
const transformPresenceData = (data) => {
    const { discord_user, discord_status, activities, listening_to_spotify, spotify } = data

    // Get avatar URL
    const avatarUrl = discord_user.avatar
        ? `https://cdn.discordapp.com/avatars/${discord_user.id}/${discord_user.avatar}.${discord_user.avatar.startsWith('a_') ? 'gif' : 'png'}?size=256`
        : `https://cdn.discordapp.com/embed/avatars/${parseInt(discord_user.discriminator) % 5}.png`

    // Get banner URL if available
    const bannerUrl = discord_user.banner
        ? `https://cdn.discordapp.com/banners/${discord_user.id}/${discord_user.banner}.${discord_user.banner.startsWith('a_') ? 'gif' : 'png'}?size=480`
        : null

    // Check if streaming
    const isStreaming = activities?.some(a => a.type === 1)
    const streamingActivity = activities?.find(a => a.type === 1)

    // Get current activity (game, etc.)
    const currentActivity = activities?.find(a => a.type === 0) // Playing
    const customStatus = activities?.find(a => a.type === 4) // Custom status

    return {
        id: discord_user.id,
        username: discord_user.username,
        displayName: discord_user.global_name || discord_user.username,
        discriminator: discord_user.discriminator,
        avatar: avatarUrl,
        banner: bannerUrl,
        status: isStreaming ? 'streaming' : discord_status,
        statusColor: STATUS_COLORS[isStreaming ? 'streaming' : discord_status] || STATUS_COLORS.offline,
        statusLabel: STATUS_LABELS[isStreaming ? 'streaming' : discord_status] || 'Unknown',

        // Spotify
        isListeningToSpotify: listening_to_spotify,
        spotify: spotify ? {
            song: spotify.song,
            artist: spotify.artist,
            album: spotify.album,
            albumArt: spotify.album_art_url,
            trackId: spotify.track_id,
        } : null,

        // Streaming
        isStreaming,
        streaming: streamingActivity ? {
            name: streamingActivity.name,
            details: streamingActivity.details,
            state: streamingActivity.state,
            url: streamingActivity.url,
        } : null,

        // Current game/activity
        activity: currentActivity ? {
            name: currentActivity.name,
            details: currentActivity.details,
            state: currentActivity.state,
            largeImage: currentActivity.assets?.large_image,
            smallImage: currentActivity.assets?.small_image,
        } : null,

        // Custom status
        customStatus: customStatus ? {
            text: customStatus.state,
            emoji: customStatus.emoji ? {
                name: customStatus.emoji.name,
                id: customStatus.emoji.id,
                animated: customStatus.emoji.animated,
            } : null,
        } : null,
    }
}

// WebSocket connection for real-time updates
export const connectDiscordWebSocket = (onUpdate) => {
    if (!DISCORD_USER_ID || DISCORD_USER_ID === 'YOUR_DISCORD_USER_ID_HERE') {
        return null
    }

    const ws = new WebSocket('wss://api.lanyard.rest/socket')

    ws.onopen = () => {
        // Send initial handshake
        ws.send(JSON.stringify({
            op: 2,
            d: {
                subscribe_to_id: DISCORD_USER_ID
            }
        }))
    }

    ws.onmessage = (event) => {
        const data = JSON.parse(event.data)

        switch (data.op) {
            case 0: // Event
                if (data.t === 'INIT_STATE' || data.t === 'PRESENCE_UPDATE') {
                    onUpdate(transformPresenceData(data.d))
                }
                break
            case 1: // Hello - start heartbeat
                setInterval(() => {
                    if (ws.readyState === WebSocket.OPEN) {
                        ws.send(JSON.stringify({ op: 3 }))
                    }
                }, data.d.heartbeat_interval)
                break
        }
    }

    ws.onerror = (error) => {
        console.error('Discord WebSocket error:', error)
    }

    return ws
}

export const getDiscordUserId = () => DISCORD_USER_ID
