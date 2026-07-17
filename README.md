# Cinematic Minimalist Luxury Portfolio — Mohamed Ashif

A premium, interactive, and futuristic digital portfolio built with **React**, **Next.js**, **TypeScript**, **Tailwind CSS (v4)**, **Framer Motion**, **GSAP**, **Three.js / React Three Fiber**, and **Lenis**.

This portfolio presents the professional work, internships, academic accomplishments, certifications, and activities of **Mohamed Ashif** in a highly immersive and dark-themed cinematic digital experience.

---

## 🛠️ Tech Stack & Features

- **Core & Framework:** [React 19](https://react.dev/) & [Next.js (App Router)](https://nextjs.org/)
- **Typography & Styling:** [Tailwind CSS (v4)](https://tailwindcss.com/) with customizable theme definitions, HSL palette grids, and full responsive support.
- **3D Interactive Space:** [Three.js](https://threejs.org/) & [React Three Fiber (R3F)](https://r3f.docs.pmnd.rs/) implementing an interactive particle swarm and drifting wireframe shapes reacting to mouse movements.
- **Scroll Rigging & Performance:** [Lenis Smooth Scroll](https://lenis.darkroom.engineering/) for natural deceleration scrolling physics.
- **Micro-Interactions & Reveals:** [Framer Motion](https://www.framer.com/motion/) for fluid page entries, hover-glow card lifts, typing role indicators, and case study modal expands.
- **Cinematic Grain:** A customized CSS noise/grain overlay SVG injected directly to create an organic analog atmosphere.

---

## 📂 Project Structure

```text
├── src/
│   ├── app/
│   │   ├── globals.css          # Tailwind configurations, themes, noise keyframes, & scrollbars
│   │   ├── layout.tsx           # Global wrap injecting CustomCursor, GrainOverlay & SmoothScroll
│   │   └── page.tsx             # Main page assembly loading all sections
│   ├── components/
│   │   ├── canvas/
│   │   │   └── FuturisticBackground.tsx   # 3D interactive Canvas using points and meshes
│   │   ├── layout/
│   │   │   └── Navbar.tsx       # Floating glassmorphic active-section tracking navigation
│   │   ├── sections/
│   │   │   ├── Hero.tsx         # Title reveals, cycling headers, and scroll down pointers
│   │   │   ├── About.tsx        # Interactive journey timeline replacing standard text
│   │   │   ├── Skills.tsx       # Floating groups (Programming, Front-end, UI/UX, Design, etc.)
│   │   │   ├── Projects.tsx     # Case studies modal overlays with scroll tracking
│   │   │   ├── Experience.tsx   # Vertically connected internship timeline
│   │   │   ├── Publication.tsx  # Scopus indexed EV booking system showcase card
│   │   │   ├── Certificates.tsx # Grid gallery showing AWS, Cisco, and Infosys credentials
│   │   │   ├── Activities.tsx   # Extracurricular milestones list cards
│   │   │   └── Contact.tsx      # Form validation, social portals, and location details
│   │   └── ui/
│   │       ├── CustomCursor.tsx     # Interactive lag-free client-side cursor springs
│   │       ├── GrainOverlay.tsx     # Cinematic grain overlay
│   │       └── LenisSmoothScroll.tsx # Lenis wrapper configuration
├── backup-old/                  # Old portfolio backups
├── package.json                 # Next.js workspace configurations
└── tsconfig.json                # TypeScript compilation parameters
```

---

## ⚡ Running Locally

Follow these steps to spin up the local development server:

1. **Install Dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Run Dev Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) inside your web browser.

3. **Verify Build Output:**
   ```bash
   npm run build
   ```

---

## 🚀 Deployment on Vercel

The project is fully compiled, type checked, and production-ready for deployment:

1. Push your repository code to GitHub, GitLab, or Bitbucket.
2. Visit [Vercel Dashboard](https://vercel.com/new) and import the repository.
3. Vercel will automatically detect the **Next.js** framework and configure the build command (`next build`) and output directory (`.next`).
4. Click **Deploy**.
