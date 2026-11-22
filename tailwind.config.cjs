// Builds assets/tailwind.css from the classes the app uses (replaces the Tailwind CDN script).
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './assets/app.js', './*.js'],
  theme: { extend: { fontFamily: { serif: ['EB Garamond', 'serif'] } } },
};
