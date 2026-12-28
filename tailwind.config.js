import plugin from 'tailwindcss/plugin';

/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx,scss}'],
    theme: {
        extend: {
            colors: {
                material: {
                    primary: {
                        DEFAULT: 'color-mix(in srgb, var(--mtrl-sys-color-primary) calc(<alpha-value> * 100%), transparent)',
                        foreground: 'color-mix(in srgb, var(--mtrl-sys-color-on-primary) calc(<alpha-value> * 100%), transparent)',
                        container: 'color-mix(in srgb, var(--mtrl-sys-color-primary-container) calc(<alpha-value> * 100%), transparent)',
                        'on-container': 'color-mix(in srgb, var(--mtrl-sys-color-on-primary-container) calc(<alpha-value> * 100%), transparent)',
                    },
                    secondary: {
                        DEFAULT: 'color-mix(in srgb, var(--mtrl-sys-color-secondary) calc(<alpha-value> * 100%), transparent)',
                        foreground: 'color-mix(in srgb, var(--mtrl-sys-color-on-secondary) calc(<alpha-value> * 100%), transparent)',
                        container: 'color-mix(in srgb, var(--mtrl-sys-color-secondary-container) calc(<alpha-value> * 100%), transparent)',
                        'on-container': 'color-mix(in srgb, var(--mtrl-sys-color-on-secondary-container) calc(<alpha-value> * 100%), transparent)',
                    },
                    tertiary: {
                        DEFAULT: 'color-mix(in srgb, var(--mtrl-sys-color-tertiary) calc(<alpha-value> * 100%), transparent)',
                        foreground: 'color-mix(in srgb, var(--mtrl-sys-color-on-tertiary) calc(<alpha-value> * 100%), transparent)',
                        container: 'color-mix(in srgb, var(--mtrl-sys-color-tertiary-container) calc(<alpha-value> * 100%), transparent)',
                        'on-container': 'color-mix(in srgb, var(--mtrl-sys-color-on-tertiary-container) calc(<alpha-value> * 100%), transparent)',
                    },
                    error: {
                        DEFAULT: 'color-mix(in srgb, var(--mtrl-sys-color-error) calc(<alpha-value> * 100%), transparent)',
                        foreground: 'color-mix(in srgb, var(--mtrl-sys-color-on-error) calc(<alpha-value> * 100%), transparent)',
                        container: 'color-mix(in srgb, var(--mtrl-sys-color-error-container) calc(<alpha-value> * 100%), transparent)',
                        'on-container': 'color-mix(in srgb, var(--mtrl-sys-color-on-error-container) calc(<alpha-value> * 100%), transparent)',
                    },
                    background: {
                        DEFAULT: 'color-mix(in srgb, var(--mtrl-sys-color-background) calc(<alpha-value> * 100%), transparent)',
                        foreground: 'color-mix(in srgb, var(--mtrl-sys-color-on-background) calc(<alpha-value> * 100%), transparent)',
                    },
                    surface: {
                        DEFAULT: 'color-mix(in srgb, var(--mtrl-sys-color-surface) calc(<alpha-value> * 100%), transparent)',
                        foreground: 'color-mix(in srgb, var(--mtrl-sys-color-on-surface) calc(<alpha-value> * 100%), transparent)',
                        variant: 'color-mix(in srgb, var(--mtrl-sys-color-surface-variant) calc(<alpha-value> * 100%), transparent)',
                        'on-variant': 'color-mix(in srgb, var(--mtrl-sys-color-on-surface-variant) calc(<alpha-value> * 100%), transparent)',
                        dim: 'color-mix(in srgb, var(--mtrl-sys-color-surface-dim) calc(<alpha-value> * 100%), transparent)',
                        bright: 'color-mix(in srgb, var(--mtrl-sys-color-surface-bright) calc(<alpha-value> * 100%), transparent)',
                        container: 'color-mix(in srgb, var(--mtrl-sys-color-surface-container) calc(<alpha-value> * 100%), transparent)',
                        'container-low': 'color-mix(in srgb, var(--mtrl-sys-color-surface-container-low) calc(<alpha-value> * 100%), transparent)',
                        'container-lowest': 'color-mix(in srgb, var(--mtrl-sys-color-surface-container-lowest) calc(<alpha-value> * 100%), transparent)',
                        'container-high': 'color-mix(in srgb, var(--mtrl-sys-color-surface-container-high) calc(<alpha-value> * 100%), transparent)',
                        'container-highest': 'color-mix(in srgb, var(--mtrl-sys-color-surface-container-highest) calc(<alpha-value> * 100%), transparent)',
                    },
                    outline: {
                        DEFAULT: 'color-mix(in srgb, var(--mtrl-sys-color-outline) calc(<alpha-value> * 100%), transparent)',
                        variant: 'color-mix(in srgb, var(--mtrl-sys-color-outline-variant) calc(<alpha-value> * 100%), transparent)',
                    },
                    inverse: {
                        surface: 'color-mix(in srgb, var(--mtrl-sys-color-inverse-surface) calc(<alpha-value> * 100%), transparent)',
                        foreground: 'color-mix(in srgb, var(--mtrl-sys-color-inverse-on-surface) calc(<alpha-value> * 100%), transparent)',
                        primary: 'color-mix(in srgb, var(--mtrl-sys-color-inverse-primary) calc(<alpha-value> * 100%), transparent)',
                    },
                },
            },
            borderRadius: {
                '4xl': '28px',
            },
            fontFamily: {
                heading: ['"Google Sans"', 'sans-serif'],
                sans: ['"Roboto"', 'sans-serif']
            }
        }
    },
    plugins: [
        plugin(({addVariant, matchUtilities, theme}) => {
            matchUtilities(
                {
                    'fixed-h': (value) => ({
                        height: value,
                        minHeight: value,
                        maxHeight: value
                    })
                }, {values: theme('height')}
            );
            matchUtilities(
                {
                    'fixed-w': (value) => ({
                        width: value,
                        minWidth: value,
                        maxWidth: value
                    })
                }, {values: theme('width')}
            );
            matchUtilities(
                {
                    'fixed-size': (value) => ({
                        width: value,
                        minWidth: value,
                        maxWidth: value,
                        height: value,
                        minHeight: value,
                        maxHeight: value
                    }),
                }, {values: theme('width')}
            );
        })
    ]
};
