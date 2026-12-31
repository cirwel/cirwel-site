/**
 * The print and the plate. Light is oxblood ink on cream; dark is the
 * patinated copper plate that printed it, with copper as its one accent.
 * See src/styles/global.css.
 *
 * The hex literals below are load-bearing beyond documentation:
 * cirwel.github.io/scripts/check-index.py leg E parses THIS FILE for
 * `name: '#hex'` pairs and asserts each one appears in that page's CSS. Adding
 * a token here therefore requires mirroring it there. Keep the literal form.
 */
const light = {
  cream:   '#F5F1E8',
  ink:     '#1A1612',
  oxblood: '#7A1F1F',
  ochre:   '#B8862F',
  stone:   '#5C544A',
  sepia:   '#C9C0AE',
};

const dark = {
  creamDark:   '#102F2B',
  inkDark:     '#E8DEC8',
  oxbloodDark: '#E8A074',
  stoneDark:   '#ABC0B3',
  sepiaDark:   '#426B61',
};

/* The six names stay ROLES — `text-stone` means "secondary voice", not "grey".
   Each resolves through a custom property so one media query re-inks the whole
   page without touching a single utility class in the markup. */
const role = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

export { light as palette, dark as paletteDark };

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        cream:   role('cream'),
        ink:     role('ink'),
        oxblood: role('oxblood'),
        ochre:   role('ochre'),
        stone:   role('stone'),
        sepia:   role('sepia'),
      },
      fontFamily: {
        // Two roles, two faces. `serif` is the reading face applied to <body>;
        // the didone is reached through the .display class, never as a default.
        serif:   ['"EB Garamond Variable"', 'Garamond Fallback', 'ui-serif', 'Georgia', 'serif'],
        display: ['"Bodoni Moda Variable"', 'Bodoni Fallback', 'Didot', 'Georgia', 'serif'],
        mono:    ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        prose: '40rem',
      },
    },
  },
  plugins: [],
};
