export default {
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            colors: {
                bunker: '#07110d',
                command: '#0d1c16',
                olive: '#7a9b62',
                ash: '#b9c5b1',
                ember: '#ff6b57',
                sand: '#dcc99c',
            },
            boxShadow: {
                glow: '0 0 40px rgba(122, 155, 98, 0.28)',
                panel: '0 18px 60px rgba(0, 0, 0, 0.45)',
            },
            backgroundImage: {
                grid: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
            },
            fontFamily: {
                display: ['"Chakra Petch"', 'sans-serif'],
                body: ['"Manrope"', 'sans-serif'],
            },
        },
    },
    plugins: [],
};
