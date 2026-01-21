// GitHub API Service
const GITHUB_USERNAME = import.meta.env.VITE_GITHUB_USERNAME || 'octocat'

export const fetchGitHubRepos = async () => {
    try {
        const response = await fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30&type=public`
        )

        if (!response.ok) {
            throw new Error('Failed to fetch repos')
        }

        const repos = await response.json()

        // Transform repos to match our project card format
        return repos.map(repo => ({
            id: repo.id,
            title: repo.name,
            description: repo.description || 'No description provided',
            category: detectCategory(repo),
            tags: [
                repo.language,
                ...repo.topics?.slice(0, 3) || []
            ].filter(Boolean),
            image: getProjectImage(repo),
            github: repo.html_url,
            live: repo.homepage || null,
            stars: repo.stargazers_count,
            forks: repo.forks_count,
            language: repo.language,
            updatedAt: new Date(repo.updated_at).toLocaleDateString(),
        }))
    } catch (error) {
        console.error('Error fetching GitHub repos:', error)
        return []
    }
}

export const fetchGitHubProfile = async () => {
    try {
        const response = await fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}`
        )

        if (!response.ok) {
            throw new Error('Failed to fetch profile')
        }

        return await response.json()
    } catch (error) {
        console.error('Error fetching GitHub profile:', error)
        return null
    }
}

// Detect project category based on language and topics
const detectCategory = (repo) => {
    const lang = (repo.language || '').toLowerCase()
    const topics = (repo.topics || []).map(t => t.toLowerCase())
    const name = repo.name.toLowerCase()
    const desc = (repo.description || '').toLowerCase()

    // Check for Discord bot
    if (
        topics.includes('discord') ||
        topics.includes('discord-bot') ||
        name.includes('discord') ||
        name.includes('bot') ||
        desc.includes('discord')
    ) {
        return 'discord'
    }

    // Check for API
    if (
        topics.includes('api') ||
        topics.includes('rest-api') ||
        name.includes('api') ||
        desc.includes('api')
    ) {
        return 'api'
    }

    // Default to web for most projects
    return 'web'
}

// Get a themed image based on project type
const getProjectImage = (repo) => {
    const category = detectCategory(repo)
    const lang = (repo.language || '').toLowerCase()

    // Project images based on category/language
    const images = {
        discord: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=600&h=400&fit=crop',
        api: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop',
        web: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
    }

    // Language-specific images
    const langImages = {
        javascript: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600&h=400&fit=crop',
        typescript: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=600&h=400&fit=crop',
        python: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600&h=400&fit=crop',
        html: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600&h=400&fit=crop',
        css: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=600&h=400&fit=crop',
    }

    return langImages[lang] || images[category] || images.web
}

export const getGitHubUsername = () => GITHUB_USERNAME
