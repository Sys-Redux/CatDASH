// Environment configuration
// This file loads environment variables for the application
const ENV = {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY || 'GEMINI_API_KEY_NOT_SET',
    TMDB_BEARER_TOKEN: process.env.TMDB_BEARER_TOKEN || 'TMDB_BEARER_TOKEN_NOT_SET'
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ENV;
}

// Make available globally in browser
if (typeof window !== 'undefined') {
    window.ENV = ENV;
}
