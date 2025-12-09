// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      // index.jsx와 다른 .js, .jsx 파일들을 모두 포함
      "./src/**/*.{js,ts,jsx,tsx}",
      "./index.jsx", // 컴포넌트 파일 경로 포함
    ],
    theme: {
      extend: {},
    },
    plugins: [],
  }