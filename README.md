# Nidhin Portfolio

A personal 3D portfolio website built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Three.js.

## About

This website showcases:

- About and academics
- Projects
- Achievements
- Certifications (with click-to-preview)
- Contact form and direct contact links

## Tech Stack

- React 18
- TypeScript
- Vite 5
- Tailwind CSS
- Framer Motion
- Three.js (`@react-three/fiber`, `@react-three/drei`)
- EmailJS

## Project Structure

- `src/components/sections` - main page sections
- `src/components/canvas` - 3D canvas components
- `src/constants` - site content and configuration
- `src/assets` - images and icons
- `public/planet` - Earth model assets

## Setup

### 1. Install

```bash
npm install
```

### 2. Create environment file

Create `.env` in the project root:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_ACCESS_TOKEN=your_access_token
```

### 3. Run in development

```bash
npm run dev
```

### 4. Build

```bash
npm run build
```

### 5. Preview build

```bash
npm run preview
```

## Scripts

- `npm run dev` - start dev server
- `npm run build` - type-check and build production app
- `npm run preview` - preview production build locally
- `npm run lint` - run ESLint
- `npm run ts:check` - run TypeScript check

## Contact

- Name: Nidhin
- Email: nidhins1807@gmail.com
- Phone: 9361776167
- GitHub: https://github.com/nk1337x
- LinkedIn: https://www.linkedin.com/in/nidhin1805/

## Notes

- Contact form delivery depends on valid EmailJS credentials in `.env`.
- If anything looks slow in development, test with a production build (`npm run build` + `npm run preview`).
