import type { Config } from "tailwindcss";

// all in fixtures is set to tailwind v3 as interims solutions

const config: Config = {
    darkMode: ["class"],
    // No safelist: every class in the codebase is a literal string the scanner finds.
    // (The old /^text-/ /^border-/ /^(from|via|to)-/ safelist produced a 7.9 MB stylesheet.)
    content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./contexts/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
  	extend: {
  		fontFamily: {
  			sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
  			mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
  			// portfolio only: Bricolage Grotesque for headings, Hanken Grotesk for text
  			display: ['var(--font-display)', 'system-ui', 'sans-serif'],
  			body: ['var(--font-body)', 'system-ui', 'sans-serif']
  		},
  		colors: {
  			// single accent hue: cyan on /gpw, bottle green inside .theme-sand (portfolio)
  			brand: {
  				DEFAULT: 'hsl(var(--brand) / <alpha-value>)',
  				foreground: 'hsl(var(--brand-foreground) / <alpha-value>)'
  			},
  			// portfolio palette, defined only inside .theme-sand (app/globals.css)
  			paper: 'hsl(var(--paper) / <alpha-value>)',
  			linen: 'hsl(var(--linen) / <alpha-value>)',
  			oat: 'hsl(var(--oat) / <alpha-value>)',
  			sand: 'hsl(var(--sand) / <alpha-value>)',
  			clay: 'hsl(var(--clay) / <alpha-value>)',
  			line: 'hsl(var(--line) / <alpha-value>)',
  			ink: {
  				DEFAULT: 'hsl(var(--ink) / <alpha-value>)',
  				soft: 'hsl(var(--ink-soft) / <alpha-value>)'
  			},
  			forest: {
  				DEFAULT: 'hsl(var(--forest) / <alpha-value>)',
  				foreground: 'hsl(var(--forest-foreground) / <alpha-value>)'
  			},
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
			'quiz-game-primary': {
				DEFAULT: 'hsl(var(--quiz-game-primary))',
				foreground: 'hsl(var(--quiz-game-primary-foreground))'
			},
        'quiz-game-secondary': {
          DEFAULT: 'hsl(var(--quiz-game-secondary))',
          foreground: 'hsl(var(--quiz-game-secondary-foreground))'
        },
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			'quiz-accent': {
  				DEFAULT: 'hsl(var(--quiz-accent))',
  				foreground: 'hsl(var(--quiz-accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			},
  			sidebar: {
  				DEFAULT: 'hsl(var(--sidebar-background))',
  				foreground: 'hsl(var(--sidebar-foreground))',
  				primary: 'hsl(var(--sidebar-primary))',
  				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
  				accent: 'hsl(var(--sidebar-accent))',
  				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
  				border: 'hsl(var(--sidebar-border))',
  				ring: 'hsl(var(--sidebar-ring))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			},
  			'fade-up': {
  				from: {
  					opacity: '0',
  					transform: 'translateY(14px)'
  				},
  				to: {
  					opacity: '1',
  					transform: 'translateY(0)'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out',
  			'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
