/** abaki brand colours and fonts. */
export default {
  content: ['./dist/**/*.html', './src/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        forest: '#1B452D', pine: '#2F6647', moss: '#5B7563', fog: '#8DA796',
        terra: '#A9492A', clay: '#C77A5F',
        mint: '#EEF4E6', leaf: '#D5E4D2', sage: '#BFD8C0', 'sage-md': '#8DB594',
        peach: '#F4C3A3', blush: '#FCEDE2', cream: '#FFF9F2', peg: '#B98A63',
      },
      fontFamily: {
        display: ['Sniglet', 'Nunito', 'system-ui', 'sans-serif'],
        sans: ['Nunito', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1440px' },
    },
  },
  plugins: [],
};
