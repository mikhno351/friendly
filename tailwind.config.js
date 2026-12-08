/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx,scss}'],
    theme: {
        extend: {
            colors: {
                material: {
                    primary: {
                        DEFAULT: 'var(--mtrl-sys-color-primary)',
                        foreground: 'var(--mtrl-sys-color-on-primary)',
                        container: 'var(--mtrl-sys-color-primary-container)',
                        'on-container': 'var(--mtrl-sys-color-on-primary-container)',
                    },
                    secondary: {
                        DEFAULT: 'var(--mtrl-sys-color-secondary)',
                        foreground: 'var(--mtrl-sys-color-on-secondary)',
                        container: 'var(--mtrl-sys-color-secondary-container)',
                        'on-container': 'var(--mtrl-sys-color-on-secondary-container)',
                    },
                    tertiary: {
                        DEFAULT: 'var(--mtrl-sys-color-tertiary)',
                        foreground: 'var(--mtrl-sys-color-on-tertiary)',
                        container: 'var(--mtrl-sys-color-tertiary-container)',
                        'on-container': 'var(--mtrl-sys-color-on-tertiary-container)',
                    },
                    error: {
                        DEFAULT: 'var(--mtrl-sys-color-error)',
                        foreground: 'var(--mtrl-sys-color-on-error)',
                        container: 'var(--mtrl-sys-color-error-container)',
                        'on-container': 'var(--mtrl-sys-color-on-error-container)',
                    },
                    background: {
                        DEFAULT: 'var(--mtrl-sys-color-background)',
                        foreground: 'var(--mtrl-sys-color-on-background)',
                    },
                    surface: {
                        DEFAULT: 'var(--mtrl-sys-color-surface)',
                        foreground: 'var(--mtrl-sys-color-on-surface)',
                        variant: 'var(--mtrl-sys-color-surface-variant)',
                        'on-variant': 'var(--mtrl-sys-color-on-surface-variant)',
                        dim: 'var(--mtrl-sys-color-surface-dim)',
                        bright: 'var(--mtrl-sys-color-surface-bright)',
                        container: 'var(--mtrl-sys-color-surface-container)',
                        'container-low': 'var(--mtrl-sys-color-surface-container-low)',
                        'container-lowest': 'var(--mtrl-sys-color-surface-container-lowest)',
                        'container-high': 'var(--mtrl-sys-color-surface-container-high)',
                        'container-highest': 'var(--mtrl-sys-color-surface-container-highest)',
                    },
                    outline: {
                        DEFAULT: 'var(--mtrl-sys-color-outline)',
                        variant: 'var(--mtrl-sys-color-outline-variant)',
                    },
                    inverse: {
                        surface: 'var(--mtrl-sys-color-inverse-surface)',
                        foreground: 'var(--mtrl-sys-color-inverse-on-surface)',
                        primary: 'var(--mtrl-sys-color-inverse-primary)',
                    }
                }
            },
            borderRadius: {
                '4xl': '28px',
            },
            fontFamily: {
                heading: ['"Google Sans"', 'sans-serif'],
            }
        }
    }
};
