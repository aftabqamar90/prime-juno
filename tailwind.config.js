/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{html,ts}",
    ],
    theme: {
        extend: {
            backgroundColor: {
                primary: 'var(--bg-primary)',
                secondary: 'var(--bg-secondary)',
                glass: 'var(--glass-bg)',
                'glass-input': 'var(--glass-input-bg)',
            },
            textColor: {
                primary: 'var(--text-primary)',
                secondary: 'var(--text-secondary)',
                'accent-primary': 'var(--accent-primary)',
            },
            borderColor: {
                glass: 'var(--glass-border)',
                'accent-primary': 'var(--accent-primary)',
            },
            colors: {
                // Keep accents here as they might be used for bg or text or border
                'accent-primary': 'var(--accent-primary)',
                'accent-glow': 'var(--accent-glow)',
            }
        },
    },
    plugins: [],
}
