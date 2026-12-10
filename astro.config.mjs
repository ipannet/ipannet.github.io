// @ts-check
import { defineConfig } from 'astro/config';

// Static site served at the root of https://ipannet.github.io
export default defineConfig({
  site: 'https://ipannet.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  image: {
    // Responsive images by default; sharp strips EXIF (incl. GPS) when it re-encodes.
    layout: 'constrained',
    responsiveStyles: true,
  },
});
