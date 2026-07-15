const fs = require('fs');
const path = require('path');

const svgTemplate = (bgStart, bgEnd, iconMarkup) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:${bgStart};stop-opacity:1" />
        <stop offset="100%" style="stop-color:${bgEnd};stop-opacity:1" />
      </linearGradient>
      <filter id="dropShadow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#0f172a" flood-opacity="0.15" />
      </filter>
    </defs>
    <rect width="100%" height="100%" fill="url(#bgGrad)" />
    <g filter="url(#dropShadow)">
      ${iconMarkup}
    </g>
  </svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
};

const products = [
  {
    id: "prod-1",
    name: "Minimalist Leather Backpack",
    price: 120.00,
    category: "Travel",
    image: svgTemplate("#f3e8ff", "#e9d5ff", `
      <path d="M170 100 C170 65, 230 65, 230 100" stroke="#6b21a8" stroke-width="12" fill="none" stroke-linecap="round" />
      <rect x="130" y="100" width="140" height="130" rx="32" fill="#7e22ce" />
      <rect x="150" y="155" width="100" height="65" rx="16" fill="#a855f7" />
      <rect x="185" y="175" width="30" height="10" rx="5" fill="#6b21a8" />
    `),
    description: "Handcrafted from full-grain leather, featuring a padded laptop sleeve and weather-resistant closures."
  },
  {
    id: "prod-2",
    name: "Wireless Noise-Cancelling Headphones",
    price: 299.99,
    category: "Electronics",
    image: svgTemplate("#ecfeff", "#cffafe", `
      <path d="M130 160 C130 90, 270 90, 270 160" stroke="#0891b2" stroke-width="14" fill="none" stroke-linecap="round" />
      <rect x="105" y="140" width="32" height="60" rx="16" fill="#0e7490" />
      <rect x="263" y="140" width="32" height="60" rx="16" fill="#0e7490" />
      <rect x="113" y="150" width="16" height="40" rx="8" fill="#22d3ee" />
      <rect x="271" y="150" width="16" height="40" rx="8" fill="#22d3ee" />
    `),
    description: "Immersive sound quality with active noise cancellation and up to 30 hours of battery life."
  },
  {
    id: "prod-3",
    name: "Mechanical Tenkeyless Keyboard",
    price: 89.50,
    category: "Electronics",
    image: svgTemplate("#fdf2f8", "#fce7f3", `
      <rect x="90" y="105" width="220" height="90" rx="16" fill="#db2777" />
      <rect x="100" y="115" width="200" height="70" rx="10" fill="#be185d" />
      <!-- Key rows -->
      <rect x="110" y="125" width="20" height="15" rx="4" fill="#fbcfe8" />
      <rect x="135" y="125" width="20" height="15" rx="4" fill="#fbcfe8" />
      <rect x="160" y="125" width="20" height="15" rx="4" fill="#fbcfe8" />
      <rect x="185" y="125" width="20" height="15" rx="4" fill="#fbcfe8" />
      <rect x="210" y="125" width="20" height="15" rx="4" fill="#fbcfe8" />
      <rect x="235" y="125" width="20" height="15" rx="4" fill="#fbcfe8" />
      <rect x="260" y="125" width="30" height="15" rx="4" fill="#f472b6" />
      
      <rect x="110" y="145" width="25" height="15" rx="4" fill="#f472b6" />
      <rect x="140" y="145" width="20" height="15" rx="4" fill="#fbcfe8" />
      <rect x="165" y="145" width="20" height="15" rx="4" fill="#fbcfe8" />
      <rect x="190" y="145" width="20" height="15" rx="4" fill="#fbcfe8" />
      <rect x="215" y="145" width="20" height="15" rx="4" fill="#fbcfe8" />
      <rect x="240" y="145" width="45" height="15" rx="4" fill="#f472b6" />
      
      <rect x="110" y="165" width="35" height="10" rx="4" fill="#f472b6" />
      <rect x="150" y="165" width="90" height="10" rx="4" fill="#fbcfe8" />
      <rect x="245" y="165" width="45" height="10" rx="4" fill="#f472b6" />
    `),
    description: "Tactile blue switches, customizable RGB backlighting, and a durable aluminum top plate."
  },
  {
    id: "prod-4",
    name: "Double-Walled Insulated Flask",
    price: 34.00,
    category: "Lifestyle",
    image: svgTemplate("#f0fdf4", "#dcfce7", `
      <rect x="155" y="105" width="90" height="140" rx="24" fill="#059669" />
      <rect x="170" y="75" width="60" height="30" rx="8" fill="#047857" />
      <rect x="180" y="55" width="40" height="20" rx="4" fill="#10b981" />
      <rect x="155" y="140" width="90" height="15" fill="#10b981" opacity="0.4" />
      <path d="M230 75 C255 75, 255 120, 230 120" stroke="#10b981" stroke-width="8" fill="none" stroke-linecap="round" />
    `),
    description: "Keeps your drinks ice-cold for 24 hours or piping hot for 12. Durable stainless steel build."
  },
  {
    id: "prod-5",
    name: "Ergonomic Office Chair",
    price: 245.00,
    category: "Furniture",
    image: svgTemplate("#f1f5f9", "#e2e8f0", `
      <rect x="145" y="75" width="110" height="90" rx="16" fill="#475569" />
      <rect x="155" y="85" width="90" height="70" rx="8" fill="#64748b" />
      <rect x="135" y="165" width="130" height="16" rx="8" fill="#334155" />
      <line x1="200" y1="181" x2="200" y2="225" stroke="#334155" stroke-width="12" />
      <path d="M150 225 L250 225" stroke="#334155" stroke-width="12" stroke-linecap="round" />
      <circle cx="160" cy="235" r="8" fill="#1e293b" />
      <circle cx="240" cy="235" r="8" fill="#1e293b" />
    `),
    description: "Breathable mesh back with adjustable lumbar support and 3D armrests for maximum comfort."
  },
  {
    id: "prod-6",
    name: "Portable Smart Projector",
    price: 399.00,
    category: "Electronics",
    image: svgTemplate("#fffbeb", "#fef3c7", `
      <rect x="110" y="115" width="180" height="80" rx="20" fill="#d97706" />
      <circle cx="160" cy="155" r="24" fill="#92400e" />
      <circle cx="160" cy="155" r="16" fill="#f59e0b" />
      <circle cx="165" cy="150" r="6" fill="#ffffff" opacity="0.8" />
      <rect x="230" y="130" width="35" height="8" rx="4" fill="#f59e0b" />
      <rect x="230" y="145" width="20" height="8" rx="4" fill="#f59e0b" />
      <circle cx="125" cy="130" r="5" fill="#f59e0b" />
      <circle cx="140" cy="130" r="5" fill="#f59e0b" />
    `),
    description: "1080p resolution, built-in streaming apps, and autofocus to turn any wall into a home theater."
  },
  {
    id: "prod-7",
    name: "Ceramic Matte Coffee Mug Set",
    price: 28.00,
    category: "Kitchen",
    image: svgTemplate("#faf7f5", "#f5efe9", `
      <rect x="145" y="105" width="110" height="115" rx="28" fill="#78350f" />
      <path d="M255 130 C285 130, 285 190, 255 190" stroke="#78350f" stroke-width="12" fill="none" stroke-linecap="round" />
      <path d="M165 80 Q175 60 185 80 T205 80" stroke="#d97706" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.5" />
      <path d="M210 85 Q220 70 230 85 T250 85" stroke="#d97706" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.5" />
    `),
    description: "Set of 4 hand-thrown ceramic mugs with a matte black finish, perfect for your morning brew."
  },
  {
    id: "prod-8",
    name: "Minimalist Desk Pad (Large)",
    price: 45.00,
    category: "Office",
    image: svgTemplate("#f8fafc", "#f1f5f9", `
      <rect x="80" y="95" width="240" height="120" rx="12" fill="#475569" stroke="#cbd5e1" stroke-width="4" />
      <rect x="110" y="130" width="110" height="40" rx="6" fill="#1e293b" />
      <rect x="240" y="125" width="30" height="50" rx="15" fill="#f8fafc" />
      <line x1="255" y1="125" x2="255" y2="150" stroke="#cbd5e1" stroke-width="2" />
    `),
    description: "Premium vegan felt desk mat that protects your workspace and optimizes mouse tracking."
  },
  {
    id: "prod-9",
    name: "Analog Chronograph Watch",
    price: 185.00,
    category: "Lifestyle",
    image: svgTemplate("#fff7ed", "#ffedd5", `
      <rect x="182" y="65" width="36" height="170" rx="8" fill="#7c2d12" />
      <circle cx="200" cy="150" r="50" fill="#d97706" stroke="#b45309" stroke-width="6" />
      <circle cx="200" cy="150" r="40" fill="#fef3c7" />
      <line x1="200" y1="150" x2="200" y2="120" stroke="#7c2d12" stroke-width="5" stroke-linecap="round" />
      <line x1="200" y1="150" x2="228" y2="150" stroke="#7c2d12" stroke-width="4" stroke-linecap="round" />
      <circle cx="200" cy="150" r="4" fill="#7c2d12" />
    `),
    description: "Japanese quartz movement watch with a genuine brown leather strap and water resistance up to 50m."
  }
];

fs.writeFileSync(
  path.join(__dirname, 'public', 'products.json'),
  JSON.stringify(products, null, 2)
);
console.log('Successfully generated public/products.json with embedded SVG images!');
