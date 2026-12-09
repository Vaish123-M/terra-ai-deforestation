# TERRA / AI — Automated ML Pipeline for Satellite Imagery Analysis
### Satellite-Based Deforestation Detection Using Sentinel-2 and U-Net
**Study Location:** Joda, Odisha, India

A landing page engineered for our academic research project exploring remote sensing observations, Sentinel-2 multispectral data processing, and convolutional U-Net semantic segmentation for tracking forest-cover dynamics in Joda, Keonjhar district, Odisha.

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (version 18+ recommended)
- npm or yarn or pnpm

### 2. Installation
```bash
npm install
```

### 3. Local Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000` (or `http://localhost:5173`).

### 4. Production Build & Static Self-Hosting
```bash
npm run build
```
The compiled, optimized production distribution will be in `dist/`. You can deploy this directory to any static hosting provider (Vercel, Netlify, GitHub Pages, Cloudflare Pages, Firebase Hosting, AWS S3, or Nginx).

---

## 🎨 Visual Design System & Palette

- **Primary Background:** `#080F0B` (Near-black forest canvas)
- **Secondary Background:** `#101A13` (Structural deep green)
- **Card Background:** `#162119` (Elevated dark card surface)
- **Deep Forest Green:** `#183B28` (Primary brand container)
- **Primary Lime Accent:** `#B6F36B` (Tactile indicators, buttons, highlights)
- **Lime Hover:** `#D1FF99`
- **Primary Text:** `#F4F4EA` (Off-white editorial typography)
- **Secondary Text:** `#A0ABA0` (Muted technical metadata)
- **Hairline Borders:** `#2B382E`

**Typography Pairing:**
- Display & Headlines: `Cormorant Garamond` (SemiBold & Italic)
- Interface & Body: `Inter`
- Coordinates & Telemetry: `JetBrains Mono`

---

## 📂 Project Structure

```
├── index.html                   # HTML entry point with fonts & metadata
├── package.json                 # Project dependencies & scripts
├── vite.config.ts               # Vite configuration with Tailwind CSS v4
├── src/
│   ├── main.tsx                 # React entry point
│   ├── App.tsx                  # Root layout aggregating all sections
│   ├── index.css                # Global CSS tokens, grid patterns & theme
│   ├── assets/
│   │   ├── images.ts            # High-resolution image asset exports
│   │   └── images/              # Aerial canopy, satellite & terrain photography
│   ├── data/
│   │   └── siteContent.ts       # Central editable file for all text, team & coords
│   ├── utils/
│   │   └── sourceBundle.ts      # Client-side JSZip exporter for one-click code download
│   └── components/
│       ├── Navbar.tsx           # Sticky header with 3-zone contract & mobile menu
│       ├── Hero.tsx             # Cinematic aerial hero with Cormorant Garamond type
│       ├── SpectralPreview.tsx  # Interactive Sentinel-2 band composite inspector
│       ├── About.tsx            # Asymmetrical editorial research premise & focus areas
│       ├── Objectives.tsx       # 4 dark cards: Acquisition, Preprocessing, U-Net, Change
│       ├── ImageStory.tsx       # Asymmetric "Earth from Above" photography gallery
│       ├── Workflow.tsx         # 5-stage connected methodology pipeline & mobile timeline
│       ├── StudyArea.tsx        # Joda, Odisha geographic context & coordinates
│       ├── Technologies.tsx     # Earth Engine, Sentinel-2, Python, U-Net, GIS
│       ├── ProjectStatus.tsx    # Truthful in-progress research disclosure
│       ├── Team.tsx             # 5 abstract green monogram member cards
│       ├── FinalCTA.tsx         # Closing editorial section with Back-to-Top
│       ├── Footer.tsx           # Clean dark footer with metadata & links
│       └── DownloadModal.tsx    # Source code download modal & local setup guide
```

---

## 🛠️ Customization Guide

### Editing Site Text & Research Information
Open `src/data/siteContent.ts`. All textual content, study location parameters, workflow stages, and project objectives are defined there in typed structures.

### Updating Team Members
In `src/data/siteContent.ts`, locate the `team` array:
```ts
{
  id: 'member-1',
  name: 'Your Name',
  role: 'Your Role (e.g., Computer Vision Researcher)',
  initials: 'YN',
  bio: 'Your personal contribution or focus area...',
  avatarUrl: '/path/to/custom-photo.jpg' // Optional real photograph
}
```

### Replacing Images
Add your own images into `src/assets/images/` and update `src/assets/images.ts`.

---

## 🔒 Scientific Disclosure
This landing page represents an academic research project currently in active development. In adherence with research transparency and scientific integrity guidelines, no simulated or fabricated classification metrics, deforestation statistics, or premature performance claims are published.
