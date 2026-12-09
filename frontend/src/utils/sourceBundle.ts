import JSZip from 'jszip';

export async function generateProjectZip(): Promise<Blob> {
  const zip = new JSZip();

  // Root configuration files
  zip.file(
    'package.json',
    JSON.stringify(
      {
        name: 'satellite-deforestation-landing',
        private: true,
        version: '1.0.0',
        type: 'module',
        scripts: {
          dev: 'vite --port=3000 --host',
          build: 'vite build',
          preview: 'vite preview',
          lint: 'tsc --noEmit',
        },
        dependencies: {
          'lucide-react': '^0.546.0',
          react: '^19.0.1',
          'react-dom': '^19.0.1',
          jszip: '^3.10.1',
        },
        devDependencies: {
          '@tailwindcss/vite': '^4.3.3',
          '@types/node': '^22.14.0',
          '@types/react': '^19.3.0',
          '@types/react-dom': '^19.3.0',
          '@vitejs/plugin-react': '^6.1.1',
          tailwindcss: '^4.3.3',
          typescript: '^7.0.2',
          vite: '^8.3.0',
        },
      },
      null,
      2
    )
  );

  zip.file(
    'index.html',
    `<!doctype html>
<html lang="en" class="scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>TERRA / AI — Automated ML Pipeline for Satellite Imagery Analysis</title>
    <meta name="description" content="Satellite-Based Deforestation Detection Using Sentinel-2 and U-Net in Joda, Odisha, India." />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
  </head>
  <body class="bg-[#080F0B] text-[#F4F4EA] antialiased overflow-x-hidden min-h-screen">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`
  );

  zip.file(
    'vite.config.ts',
    `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});`
  );

  zip.file(
    'tsconfig.json',
    JSON.stringify(
      {
        compilerOptions: {
          target: 'ES2022',
          module: 'ESNext',
          lib: ['ES2022', 'DOM', 'DOM.Iterable'],
          moduleResolution: 'bundler',
          jsx: 'react-jsx',
          skipLibCheck: true,
          noEmit: true,
        },
      },
      null,
      2
    )
  );

  zip.file(
    'README.md',
    `# TERRA / AI — Automated ML Pipeline for Satellite Imagery Analysis
### Satellite-Based Deforestation Detection Using Sentinel-2 and U-Net
**Study Location:** Joda, Odisha, India

---

## 🌲 Quick Start (Local Deployment)

### 1. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 2. Start Development Server
\`\`\`bash
npm run dev
\`\`\`
The application will be live at \`http://localhost:3000\`.

### 3. Production Build & Self-Hosting
\`\`\`bash
npm run build
\`\`\`
The optimized production bundle will be generated in \`dist/\`. You can host it on Vercel, Netlify, Cloudflare Pages, GitHub Pages, or Docker/Nginx.

---

## ✏️ How to Customize Content

1. **Text & Project Data:** Edit \`src/data/siteContent.ts\` to modify titles, descriptions, study area coordinates, and research milestones.
2. **Team Members:** Edit the \`team\` array in \`src/data/siteContent.ts\` to update member names, roles, bios, or custom photo URLs.
3. **Images:** Replace imagery files in \`src/assets/images/\` or update image links in \`src/assets/images.ts\`.
4. **Colors & Styling:** Color tokens and custom grid styles are configured in \`src/index.css\` and Tailwind CSS theme.

---

## 🔬 Scientific Disclosure
This landing page showcases an academic remote sensing research project currently under development. In accordance with scientific integrity standards, model training and validation are in progress without simulated or fabricated accuracy metrics.
`
  );

  // Src entry files
  const src = zip.folder('src');
  if (src) {
    src.file(
      'main.tsx',
      `import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);`
    );

    src.file(
      'index.css',
      `@import "tailwindcss";

@theme {
  --font-serif: "Cormorant Garamond", Georgia, Cambria, "Times New Roman", Times, serif;
  --font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, monospace;

  --color-forest-bg: #080f0b;
  --color-forest-subtle: #101a13;
  --color-forest-card: #162119;
  --color-forest-deep: #183b28;
  --color-lime-accent: #b6f36b;
  --color-lime-hover: #d1ff99;
  --color-forest-text: #f4f4ea;
  --color-forest-muted: #a0aba0;
  --color-forest-border: #2b382e;
}

.bg-grid-pattern {
  background-size: 40px 40px;
  background-image: 
    linear-gradient(to right, rgba(43, 56, 46, 0.25) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(43, 56, 46, 0.25) 1px, transparent 1px);
}

.bg-radial-vignette {
  background: radial-gradient(circle at 50% 30%, rgba(24, 59, 40, 0.25) 0%, transparent 70%);
}

::selection {
  background-color: rgba(182, 243, 107, 0.25);
  color: #b6f36b;
}`
    );
  }

  return await zip.generateAsync({ type: 'blob' });
}
