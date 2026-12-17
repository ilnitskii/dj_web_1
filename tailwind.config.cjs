// Rebuild: npx tailwindcss@3.4.17 -o styles/landing.css --minify
module.exports = {
    content: ['./index.html'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Montserrat', 'sans-serif'],
            },
            colors: {
                'neon-blue': '#00f3ff',
                'neon-purple': '#bc13fe',
                'dark-bg': '#0f172a',
                'dark-surface': '#1e293b',
            },
            animation: {
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
        },
    },
};
