#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

// Read .env file
const envPath = path.join(__dirname, '.env');
const envConfig = {};

if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    const lines = envContent.split('\n');

    lines.forEach(line => {
        const [key, ...valueParts] = line.split('=');
        if (key && valueParts.length > 0) {
            envConfig[key.trim()] = valueParts.join('=').trim();
        }
    });
}

// Generate config.js file
const configContent = `// Auto-generated configuration file
// DO NOT EDIT MANUALLY - This file is generated from .env
const CONFIG = {
    GEMINI_API_KEY: '${envConfig.GEMINI_API_KEY || ''}',
    TMDB_BEARER_TOKEN: '${envConfig.TMDB_BEARER_TOKEN || ''}'
};

// Make available globally
if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
}
`;

// Write to dist directory
const distPath = path.join(__dirname, 'dist');
if (!fs.existsSync(distPath)) {
    fs.mkdirSync(distPath, { recursive: true });
}

fs.writeFileSync(path.join(distPath, 'config.js'), configContent);
console.log('✅ Configuration file generated successfully!');
