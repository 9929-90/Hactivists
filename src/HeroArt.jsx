import React from 'react';
const S='M130 8C165 32 205 44 248 46C250 160 218 250 130 296C42 250 10 160 12 46C55 44 95 32 130 8Z';
export default function HeroArt(){return <svg className="hx-shield" viewBox="0 0 260 304" aria-hidden="true">
<defs><linearGradient id="hx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#06304d"/><stop offset=".55" stopColor="#0078b8"/><stop offset="1" stopColor="#9fe3ff"/></linearGradient></defs>
<path d={S} fill="url(#hx)" stroke="#dff5ff" strokeWidth="1.5"/><circle cx="130" cy="130" r="27" fill="#0A0E17"/><path d="M118 148h24l9 56h-42z" fill="#0A0E17"/></svg>}
