import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base palette derived from your reference images
        background: "#FFFFFF",      // The main body background from Screenshot 1 & 2
        "dark-bg": "#121212",      // The background for the 'PRO' banner in Screenshot 3
        "brand-black": "#000000",   // Absolute black for buttons and headers
        
        // Card and Border styling
        card: "#FFFFFF",           // Profile and Listing card base
        "card-dark": "#1A1A1A",    // The dark 'PRO' card style
        border: "#E5E7EB",         // Light gray border for white cards (Screenshot 1)
        "border-dark": "#2D2D2D",  // Dark border for the PRO banner
        
        // Typography and Accents
        muted: "#9CA3AF",          // Gray text for @handles and subtitles
        accent: "#000000",         // Replacing Superteam Blue with High-Contrast Black
        "pro-gray": "#4B5563",     // Subtle gray for the PRO progress bar background
      },
      borderRadius: {
        '2xl': '1.5rem',           // 24px - matching the smooth rounded corners in Screenshot 2
        '3xl': '2.5rem',           // 40px - for the large Hero/PRO banners
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)', // Subtle lift for the profile card
      }
    },
  },
  plugins: [],
};
export default config;