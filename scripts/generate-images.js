const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Color palette
const colors = {
  primary: '#131211',
  primaryCard: '#1E1D1C',
  accent: '#F55D0A',
  accentLight: '#FF6B1A',
  accentDark: '#D44E08',
  textPrimary: '#F5F4F3',
  textSecondary: '#B8B5B3',
  textMuted: '#7A7876',
  border: '#3A3836',
  blue: '#3B82F6',
  green: '#22C55E',
  purple: '#A855F7',
  amber: '#F59E0B',
  cyan: '#06B6D4',
  pink: '#EC4899',
};

// Ensure directories exist
const dirs = [
  'public/images/backgrounds',
  'public/projects',
  'public/icons/ai',
];

dirs.forEach(dir => {
  const fullPath = path.join(__dirname, '..', dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
  }
});

// Helper: Create rounded rect path for SVG
function roundedRect(x, y, width, height, radius) {
  return `M${x + radius},${y} h${width - 2 * radius} a${radius},${radius} 0 0 1 ${radius},${radius} v${height - 2 * radius} a${radius},${radius} 0 0 1 -${radius},${radius} h${-(width - 2 * radius)} a${radius},${radius} 0 0 1 -${radius},-${radius} v${-(height - 2 * radius)} a${radius},${radius} 0 0 1 ${radius},-${radius} Z`;
}

// Generate og-image.png (1200x630)
async function generateOgImage() {
  const width = 1200;
  const height = 630;

  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <!-- Background -->
      <rect width="${width}" height="${height}" fill="${colors.primary}"/>

      <!-- Subtle grid pattern -->
      <defs>
        <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M 60 0 L 0 0 0 60" fill="none" stroke="${colors.accent}" stroke-width="0.5" opacity="0.05"/>
        </pattern>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#grid)"/>

      <!-- Glow orbs -->
      <defs>
        <radialGradient id="orb1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${colors.accent}" stop-opacity="0.15"/>
          <stop offset="100%" stop-color="${colors.accent}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="orb2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${colors.blue}" stop-opacity="0.1"/>
          <stop offset="100%" stop-color="${colors.blue}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="200" fill="url(#orb1)"/>
      <circle cx="1100" cy="530" r="180" fill="url(#orb2)"/>

      <!-- Accent bar top -->
      <rect x="0" y="0" width="${width}" height="6" fill="${colors.accent}"/>

      <!-- Main content container -->
      <g transform="translate(80, 100)">
        <!-- Badge -->
        <rect x="0" y="0" width="280" height="48" rx="24" fill="${colors.primaryCard}" stroke="${colors.border}" stroke-width="1"/>
        <circle cx="20" cy="24" r="4" fill="${colors.accent}"/>
        <text x="36" y="31" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="${colors.accent}" letter-spacing="0.1em">AVAILABLE FOR PROJECTS</text>

        <!-- Headline -->
        <text x="0" y="120" font-family="system-ui, sans-serif" font-size="52" font-weight="800" fill="${colors.textPrimary}" line-height="1.1">
          <tspan x="0" dy="0">YOUR BUSINESS DESERVES</tspan>
          <tspan x="0" dy="62">MORE THAN</tspan>
          <tspan x="0" dy="62" fill="${colors.accent}"> JUST SUPPORT.</tspan>
        </text>

        <!-- Subheadline -->
        <text x="0" y="320" font-family="system-ui, sans-serif" font-size="24" font-weight="500" fill="${colors.textSecondary}" line-height="1.4" width="550">
          OPERATIONS. DIGITAL SYSTEMS. AI-POWERED SOLUTIONS. CREATIVE EXECUTION.
        </text>

        <!-- Highlights -->
        <g transform="translate(0, 420)">
          <g transform="translate(0, 0)">
            <rect x="0" y="0" width="160" height="80" rx="12" fill="${colors.primaryCard}" stroke="${colors.border}" stroke-width="1"/>
            <text x="80" y="30" font-family="system-ui, sans-serif" font-size="24" font-weight="800" fill="${colors.accent}" text-anchor="middle">10+</text>
            <text x="80" y="58" font-family="system-ui, sans-serif" font-size="12" fill="${colors.textMuted}" text-anchor="middle">YEARS EXP</text>
          </g>
          <g transform="translate(180, 0)">
            <rect x="0" y="0" width="160" height="80" rx="12" fill="${colors.primaryCard}" stroke="${colors.border}" stroke-width="1"/>
            <text x="80" y="30" font-family="system-ui, sans-serif" font-size="24" font-weight="800" fill="${colors.accent}" text-anchor="middle">150+</text>
            <text x="80" y="58" font-family="system-ui, sans-serif" font-size="12" fill="${colors.textMuted}" text-anchor="middle">PROJECTS</text>
          </g>
          <g transform="translate(360, 0)">
            <rect x="0" y="0" width="160" height="80" rx="12" fill="${colors.primaryCard}" stroke="${colors.border}" stroke-width="1"/>
            <text x="80" y="30" font-family="system-ui, sans-serif" font-size="24" font-weight="800" fill="${colors.accent}" text-anchor="middle">50+</text>
            <text x="80" y="58" font-family="system-ui, sans-serif" font-size="12" fill="${colors.textMuted}" text-anchor="middle">CLIENTS</text>
          </g>
        </g>
      </g>

      <!-- Right side - Profile indicator -->
      <g transform="translate(820, 140)">
        <circle cx="160" cy="160" r="150" fill="none" stroke="${colors.accent}" stroke-width="2" opacity="0.3"/>
        <circle cx="160" cy="160" r="130" fill="none" stroke="${colors.accent}" stroke-width="1" opacity="0.15"/>
        <circle cx="160" cy="160" r="110" fill="${colors.primaryCard}" stroke="${colors.border}" stroke-width="1"/>
        <text x="160" y="150" font-family="system-ui, sans-serif" font-size="14" fill="${colors.textMuted}" text-anchor="middle">REY PULGO</text>
        <text x="160" y="170" font-family="system-ui, sans-serif" font-size="11" fill="${colors.textMuted}" text-anchor="middle" opacity="0.7">PROFILE PHOTO</text>
      </g>

      <!-- Bottom accent line -->
      <rect x="80" y="${height - 40}" width="200" height="4" rx="2" fill="${colors.accent}"/>

      <!-- Brand -->
      <text x="${width - 80}" y="${height - 60}" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="${colors.textPrimary}" text-anchor="end">REY PULGO</text>
      <text x="${width - 80}" y="${height - 38}" font-family="system-ui, sans-serif" font-size="11" font-weight="500" fill="${colors.accent}" text-anchor="end" letter-spacing="0.15em">BUSINESS OPERATIONS &amp; AI SOLUTIONS</text>
    </svg>
  `;

  await sharp(Buffer.from(svg))
    .png({ quality: 90 })
    .toFile(path.join(__dirname, '..', 'public', 'og-image.png'));

  console.log('✓ Generated og-image.png');
}

// Generate hero-bg.jpg (1920x1080)
async function generateHeroBg() {
  const width = 1920;
  const height = 1080;

  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <!-- Base background -->
      <rect width="${width}" height="${height}" fill="${colors.primary}"/>

      <!-- Grid pattern -->
      <defs>
        <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M 80 0 L 0 0 0 80" fill="none" stroke="${colors.accent}" stroke-width="0.5" opacity="0.03"/>
        </pattern>
        <radialGradient id="glow1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${colors.accent}" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="${colors.accent}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="glow2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${colors.blue}" stop-opacity="0.05"/>
          <stop offset="100%" stop-color="${colors.blue}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="glow3" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${colors.green}" stop-opacity="0.04"/>
          <stop offset="100%" stop-color="${colors.green}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#grid)"/>

      <!-- Glow orbs -->
      <circle cx="-100" cy="-100" r="500" fill="url(#glow1)"/>
      <circle cx="${width + 100}" cy="${height + 100}" r="500" fill="url(#glow2)"/>
      <circle cx="${width / 2}" cy="${height / 2}" r="400" fill="url(#glow3)"/>

      <!-- Noise texture simulation -->
      <defs>
        <filter id="noise" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch" result="noise"/>
          <feColorMatrix type="saturate" values="0"/>
          <feComponentTransfer>
            <feFuncA type="table" tableValues="0 0.02"/>
          </feComponentTransfer>
        </filter>
      </defs>
      <rect width="${width}" height="${height}" filter="url(#noise)" opacity="0.03"/>

      <!-- Top accent line -->
      <rect x="0" y="0" width="${width}" height="4" fill="${colors.accent}"/>
    </svg>
  `;

  await sharp(Buffer.from(svg))
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(path.join(__dirname, '..', 'public', 'hero-bg.jpg'));

  console.log('✓ Generated hero-bg.jpg');
}

// Generate project thumbnails
const projects = [
  { id: 'ai-content-pipeline', title: 'AI Content Pipeline', category: 'AI Automation', color: colors.accent, bgColor: '#F55D0A20' },
  { id: 'operations-framework', title: 'Operations Framework', category: 'Operations Design', color: colors.blue, bgColor: '#3B82F620' },
  { id: 'ghl-migration', title: 'GHL CRM Setup', category: 'CRM MarTech', color: colors.green, bgColor: '#22C55E20' },
  { id: 'clinical-admin-support', title: 'Clinical Admin', category: 'Operations Design', color: colors.purple, bgColor: '#A855F720' },
  { id: 'video-content-system', title: 'Video Production', category: 'Creative Production', color: colors.pink, bgColor: '#EC489920' },
  { id: 'digital-marketing-campaigns', title: 'Digital Marketing', category: 'Digital Marketing', color: colors.amber, bgColor: '#F59E0B20' },
];

async function generateProjectThumbnails() {
  const width = 600;
  const height = 338; // 16:9 aspect ratio

  for (const project of projects) {
    const svg = `
      <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <!-- Background -->
        <rect width="${width}" height="${height}" fill="${colors.primaryCard}"/>

        <!-- Gradient overlay -->
        <defs>
          <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${project.bgColor}"/>
            <stop offset="100%" stop-color="${colors.primaryCard}"/>
          </linearGradient>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${project.color}" stop-opacity="0.15"/>
            <stop offset="100%" stop-color="${project.color}" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${width}" height="${height}" fill="url(#bgGrad)"/>
        <circle cx="${width / 2}" cy="${height / 2}" r="${Math.max(width, height)}" fill="url(#glow)"/>

        <!-- Grid pattern -->
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="${colors.border}" stroke-width="0.5" opacity="0.3"/>
          </pattern>
        </defs>
        <rect width="${width}" height="${height}" fill="url(#grid)"/>

        <!-- Category badge -->
        <rect x="24" y="24" width="160" height="32" rx="16" fill="${project.color}" opacity="0.2" stroke="${project.color}" stroke-width="1"/>
        <text x="104" y="45" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="${project.color}" text-anchor="middle" letter-spacing="0.05em">${project.category.toUpperCase()}</text>

        <!-- Featured badge -->
        <rect x="${width - 124}" y="24" width="100" height="32" rx="16" fill="${colors.accent}" opacity="0.2" stroke="${colors.accent}" stroke-width="1"/>
        <text x="${width - 74}" y="45" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="${colors.accent}" text-anchor="middle" letter-spacing="0.05em">FEATURED</text>

        <!-- Title -->
        <text x="${width / 2}" y="${height / 2 - 20}" font-family="system-ui, sans-serif" font-size="28" font-weight="800" fill="${colors.textPrimary}" text-anchor="middle" width="${width - 48}">${project.title}</text>

        <!-- Decorative line -->
        <line x1="${width / 2 - 60}" y1="${height / 2 + 20}" x2="${width / 2 + 60}" y2="${height / 2 + 20}" stroke="${project.color}" stroke-width="3" stroke-linecap="round"/>

        <!-- Tech icons placeholder -->
        <g transform="translate(${width / 2 - 60}, ${height / 2 + 40})">
          <circle cx="0" cy="0" r="20" fill="${project.color}" opacity="0.15" stroke="${project.color}" stroke-width="1"/>
          <text x="0" y="6" font-family="system-ui, sans-serif" font-size="14" font-weight="bold" fill="${project.color}" text-anchor="middle">AI</text>

          <circle cx="50" cy="0" r="20" fill="${project.color}" opacity="0.15" stroke="${project.color}" stroke-width="1"/>
          <text x="50" y="6" font-family="system-ui, sans-serif" font-size="14" font-weight="bold" fill="${project.color}" text-anchor="middle">#</text>

          <circle cx="100" cy="0" r="20" fill="${project.color}" opacity="0.15" stroke="${project.color}" stroke-width="1"/>
          <text x="100" y="6" font-family="system-ui, sans-serif" font-size="14" font-weight="bold" fill="${project.color}" text-anchor="middle">$</text>

          <circle cx="150" cy="0" r="20" fill="${project.color}" opacity="0.15" stroke="${project.color}" stroke-width="1"/>
          <text x="150" y="6" font-family="system-ui, sans-serif" font-size="14" font-weight="bold" fill="${project.color}" text-anchor="middle">@</text>
        </g>

        <!-- View project indicator -->
        <g transform="translate(${width - 60}, ${height - 60})">
          <circle cx="0" cy="0" r="24" fill="${colors.primaryCard}" stroke="${colors.border}" stroke-width="1"/>
          <text x="0" y="5" font-family="system-ui, sans-serif" font-size="14" fill="${colors.textMuted}" text-anchor="middle">→</text>
        </g>

        <!-- Bottom brand -->
        <text x="${width - 20}" y="${height - 20}" font-family="system-ui, sans-serif" font-size="10" font-weight="600" fill="${colors.textMuted}" text-anchor="end" opacity="0.5">REY PULGO</text>
      </svg>
    `;

    await sharp(Buffer.from(svg))
      .png({ quality: 90 })
      .toFile(path.join(__dirname, '..', 'public', 'projects', `${project.id}.png`));

    console.log(`✓ Generated ${project.id}.png`);
  }
}

// Generate Apple touch icon
async function generateAppleTouchIcon() {
  const size = 180;
  const svg = `
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${size}" height="${size}" rx="36" fill="${colors.primary}"/>
      <circle cx="${size / 2}" cy="${size / 2 - 10}" r="50" fill="${colors.accent}" opacity="0.15"/>
      <text x="${size / 2}" y="${size / 2 + 15}" font-family="system-ui, sans-serif" font-size="48" font-weight="800" fill="${colors.accent}" text-anchor="middle">RP</text>
    </svg>
  `;

  await sharp(Buffer.from(svg))
    .png({ quality: 90 })
    .toFile(path.join(__dirname, '..', 'public', 'apple-touch-icon.png'));

  console.log('✓ Generated apple-touch-icon.png');
}

// Generate favicon.ico (multiple sizes)
async function generateFavicon() {
  const sizes = [16, 32, 48];
  const buffers = [];

  for (const size of sizes) {
    const svg = `
      <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${size}" height="${size}" rx="${size * 0.2}" fill="${colors.primary}"/>
        <text x="${size / 2}" y="${size / 2 + size * 0.12}" font-family="system-ui, sans-serif" font-size="${size * 0.6}" font-weight="800" fill="${colors.accent}" text-anchor="middle">R</text>
      </svg>
    `;
    const buffer = await sharp(Buffer.from(svg)).png().toBuffer();
    buffers.push(buffer);
  }

  // For simplicity, just save the 32x32 as favicon.png and let browser handle
  await sharp(buffers[1])
    .png()
    .toFile(path.join(__dirname, '..', 'public', 'favicon.png'));

  console.log('✓ Generated favicon.png');
}

// Generate site.webmanifest
function generateWebManifest() {
  const manifest = {
    name: 'REY PULGO | Business Operations & AI-Enabled Digital Solutions',
    short_name: 'REY PULGO',
    description: "I don't just complete tasks. I help businesses organize, operate, and grow through reliable support, efficient processes, intelligent technology, and practical digital solutions.",
    start_url: '/',
    display: 'standalone',
    background_color: colors.primary,
    theme_color: colors.accent,
    orientation: 'portrait-primary',
    icons: [
      {
        src: '/favicon.png',
        sizes: '32x32',
        type: 'image/png',
        purpose: 'any maskable'
      },
      {
        src: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
        purpose: 'any maskable'
      },
      {
        src: '/og-image.png',
        sizes: '1200x630',
        type: 'image/png',
        purpose: 'any'
      }
    ],
    categories: ['business', 'productivity', 'technology'],
    screenshots: [],
    shortcuts: [
      {
        name: 'Contact',
        short_name: 'Contact',
        description: 'Get in touch for a project',
        url: '/#contact',
        icons: [{ src: '/favicon.png', sizes: '32x32' }]
      },
      {
        name: 'Services',
        short_name: 'Services',
        description: 'View available services',
        url: '/#services',
        icons: [{ src: '/favicon.png', sizes: '32x32' }]
      }
    ]
  };

  fs.writeFileSync(
    path.join(__dirname, '..', 'public', 'site.webmanifest'),
    JSON.stringify(manifest, null, 2)
  );

  console.log('✓ Generated site.webmanifest');
}

// Generate Google site verification file
function generateGoogleVerification() {
  fs.writeFileSync(
    path.join(__dirname, '..', 'public', 'google-site-verification.html'),
    'google-site-verification: google-site-verification-code'
  );

  console.log('✓ Generated google-site-verification.html');
}

// Generate profile.jpg (400x400)
async function generateProfileImage() {
  const size = 400;

  const svg = `
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${size}" height="${size}" fill="${colors.primary}"/>

      <!-- Grid pattern -->
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="${colors.accent}" stroke-width="0.5" opacity="0.05"/>
        </pattern>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${colors.accent}" stop-opacity="0.15"/>
          <stop offset="100%" stop-color="${colors.accent}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="${size}" height="${size}" fill="url(#grid)"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${size * 0.6}" fill="url(#glow)"/>

      <!-- Initials -->
      <text x="${size / 2}" y="${size / 2 + 20}" font-family="system-ui, sans-serif" font-size="80" font-weight="800" fill="${colors.accent}" text-anchor="middle">RP</text>

      <!-- Accent ring -->
      <circle cx="${size / 2}" cy="${size / 2}" r="${size * 0.4}" fill="none" stroke="${colors.accent}" stroke-width="3" opacity="0.5"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${size * 0.42}" fill="none" stroke="${colors.accent}" stroke-width="1" opacity="0.2"/>
    </svg>
  `;

  await sharp(Buffer.from(svg))
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(path.join(__dirname, '..', 'public', 'profile.jpg'));

  console.log('✓ Generated profile.jpg');
}

// Main execution
async function main() {
  console.log('🎨 Generating portfolio assets...\n');

  await generateOgImage();
  await generateHeroBg();
  await generateProjectThumbnails();
  await generateAppleTouchIcon();
  await generateFavicon();
  await generateProfileImage();
  generateWebManifest();
  generateGoogleVerification();

  console.log('\n✅ All assets generated successfully!');
}

main().catch(console.error);