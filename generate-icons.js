const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Female figure SVG icon (stylized silhouette)
const femaleFigureSVG = `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#9333EA"/>
      <stop offset="100%" style="stop-color:#7C3AED"/>
    </linearGradient>
  </defs>
  <!-- Background circle -->
  <circle cx="256" cy="256" r="256" fill="url(#bg)"/>
  
  <!-- Female silhouette -->
  <g fill="white">
    <!-- Head -->
    <circle cx="256" cy="140" r="60"/>
    
    <!-- Hair -->
    <ellipse cx="256" cy="120" rx="70" ry="50"/>
    <path d="M186 120 Q186 200 206 240 L196 240 Q176 180 186 120" />
    <path d="M326 120 Q326 200 306 240 L316 240 Q336 180 326 120" />
    
    <!-- Neck -->
    <rect x="236" y="195" width="40" height="30" rx="5"/>
    
    <!-- Body/Dress -->
    <path d="M180 225 
             Q180 250 200 280 
             Q210 340 190 420 
             L322 420 
             Q302 340 312 280 
             Q332 250 332 225 
             Q300 220 256 220 
             Q212 220 180 225 Z" />
    
    <!-- Arms -->
    <ellipse cx="170" cy="290" rx="20" ry="50" transform="rotate(-15, 170, 290)"/>
    <ellipse cx="342" cy="290" rx="20" ry="50" transform="rotate(15, 342, 290)"/>
  </g>
</svg>
`;

// Avatar SVG (woman profile for chat)
const avatarSVG = `
<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="avatarBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#67E8F9"/>
      <stop offset="100%" style="stop-color:#06B6D4"/>
    </linearGradient>
    <linearGradient id="skinTone" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#FECDA4"/>
      <stop offset="100%" style="stop-color:#F5B888"/>
    </linearGradient>
    <linearGradient id="hairColor" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#8B5A2B"/>
      <stop offset="100%" style="stop-color:#5D3A1A"/>
    </linearGradient>
  </defs>
  
  <!-- Background -->
  <circle cx="100" cy="100" r="100" fill="url(#avatarBg)"/>
  
  <!-- Hair back -->
  <ellipse cx="100" cy="85" rx="55" ry="50" fill="url(#hairColor)"/>
  <path d="M45 85 Q40 150 60 180 L55 180 Q35 140 45 85" fill="url(#hairColor)"/>
  <path d="M155 85 Q160 150 140 180 L145 180 Q165 140 155 85" fill="url(#hairColor)"/>
  
  <!-- Neck -->
  <rect x="80" y="140" width="40" height="30" fill="url(#skinTone)"/>
  
  <!-- Face -->
  <ellipse cx="100" cy="105" rx="42" ry="48" fill="url(#skinTone)"/>
  
  <!-- Hair front/bangs -->
  <path d="M58 80 Q70 60 100 55 Q130 60 142 80 Q130 75 100 72 Q70 75 58 80" fill="url(#hairColor)"/>
  
  <!-- Eyes -->
  <ellipse cx="82" cy="105" rx="8" ry="5" fill="#3D2314"/>
  <ellipse cx="118" cy="105" rx="8" ry="5" fill="#3D2314"/>
  <circle cx="84" cy="104" r="2" fill="white"/>
  <circle cx="120" cy="104" r="2" fill="white"/>
  
  <!-- Eyebrows -->
  <path d="M72 95 Q82 92 92 95" stroke="#5D3A1A" stroke-width="2" fill="none"/>
  <path d="M108 95 Q118 92 128 95" stroke="#5D3A1A" stroke-width="2" fill="none"/>
  
  <!-- Nose -->
  <path d="M100 108 Q102 118 100 122 Q98 118 100 108" stroke="#D4A574" stroke-width="1.5" fill="none"/>
  
  <!-- Mouth -->
  <path d="M88 132 Q100 140 112 132" stroke="#E57373" stroke-width="3" fill="none" stroke-linecap="round"/>
  
  <!-- Blush -->
  <ellipse cx="70" cy="120" rx="10" ry="6" fill="#FFB6C1" opacity="0.4"/>
  <ellipse cx="130" cy="120" rx="10" ry="6" fill="#FFB6C1" opacity="0.4"/>
  
  <!-- Body hint -->
  <path d="M60 170 Q80 160 100 158 Q120 160 140 170 L150 200 L50 200 Z" fill="#E879F9"/>
</svg>
`;

const iconSizes = [72, 96, 128, 144, 152, 192, 384, 512];

async function generateIcons() {
  const iconsDir = path.join(__dirname, 'public', 'icons');
  
  // Ensure icons directory exists
  if (!fs.existsSync(iconsDir)) {
    fs.mkdirSync(iconsDir, { recursive: true });
  }
  
  // Generate PWA icons
  for (const size of iconSizes) {
    const outputPath = path.join(iconsDir, `icon-${size}.png`);
    await sharp(Buffer.from(femaleFigureSVG))
      .resize(size, size)
      .png()
      .toFile(outputPath);
    console.log(`Generated: icon-${size}.png`);
  }
  
  // Generate avatar
  const avatarPath = path.join(__dirname, 'public', 'avatar.png');
  await sharp(Buffer.from(avatarSVG))
    .resize(200, 200)
    .png()
    .toFile(avatarPath);
  console.log('Generated: avatar.png');
  
  console.log('All icons generated successfully!');
}

generateIcons().catch(console.error);
