
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        dancing: ['Dancing Script', 'cursive'],
        seriThinFont: ['Playfair Display', 'serif'],
        latoText: ['Lato', 'sans-serif'],
      },
      backgroundColor:{
        background: "#fbfdf7",
        hoverBack: "#EDEEE9",
        delivery: "#c0a669",
        shopTitle: "#29473d",
        backColor: "#b8d0c7",
        bookEColor: "#f4f1f0",
        deleveryBack: '#f0e1dd',
        orange: "#ffa000",
        colorBox: "#c7d6c4",
        colorAdd: "#29473d",
        backToHome: "#3a7e77",
        childColor: "#EDF2EC",
        childColorb: "#c7d6c4",
        footerBack: "#0f0d0c",
        footerBorderColor: "#aec4bc",
        footerSignUp: "#aec4bc",
        socialIconsBack: "#b8d0c7",
        belended: "#759577",
        navbar: "#f3f1f0"
      },
      textColor: {
        textp: "#526c8b",
        texts: "#0e5b9b",
        delivery:"#c0a669",
        childColor: "#225a0d",
        texta: "#807670",
        textb: "#1a374c",
        textc: "#cf9f72",
        textd: "#753c1d",
        texte: "#ba6a26",
        footerTextColor: "#aec4bc",
        checkBoxText: "#33443d"

      },
      colors: {
        borderBoxAround: "#c9b6b8",
        footertext: "#aec4bc",
        footerBorder: "#33443d",
        contactLink: "#a2843c"
      },
      backgroundImage: {
        'custom-gradient': 'linear-gradient(to bottom left, #f1efe1, #d8bd8a, #fbf0ee, #fdfdf9)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.3s ease-out forwards',
      },
    },
  },
  plugins: [],
    corePlugins: {              
    preflight: true,
  },
}
