/** @type {import('prettier').Config} */
export default {
  // The plugin of Tailwind has to be the last one.
  plugins: ['prettier-plugin-astro', 'prettier-plugin-tailwindcss'],
  tailwindStylesheet: './src/styles/global.css',
  singleQuote: true,
};
