// main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import KoreaRealEstate from './index.jsx'; // index.jsx 불러오기
import './index.css'; // index.css (Tailwind) 불러오기

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <KoreaRealEstate />
  </React.StrictMode>,
);