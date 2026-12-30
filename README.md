# Nandini Gayakwad — 3D AI Portfolio

An interactive dark-mode portfolio built with **React, TypeScript, Three.js, Tailwind CSS, and Framer Motion**, ready for 1-click deployment to **Vercel** (or static hosting on **Surge**).

## Features
- **3D Morphing Particle Hero** (*HorizonX / Sorvine* inspired): Interactive mouse-reactive Three.js particle field with 3 morphing states (*Core*, *Dual Arc*, *Signal*).
- **3D Project Rotunda** (*Scrolltide / The Rotunda* inspired): Curved 3D wall of 8 project screens surrounding a central **3D figure** (toggle between **Swivel Chair** and **Standing**). Click any screen and the character smoothly turns, extends a hand toward it with a glowing beam, pulls the screen forward, and opens the **"Step Inside"** case study modal.
- **Floating Navigation Dock** (*Kokonut UI Toolbar* inspired): Spring-animated active pill & quick section navigation.
- **`⌘K` Action Search Bar** (*Kokonut UI Pro* inspired): Instant search across all projects, domains, and actions.
- **Live Canvas Telemetry Chart** (*Benji Liveline* inspired): Lightweight 60fps `<canvas>` streaming spline chart.
- **Availability Banner** (*Appica UI Alert* inspired): Crisp status callout banner.

## Included Projects
1. **A Una Milla / BookMyFlight** *(2nd Prize — Becoming 10X Developers Hackathon)*
2. **AI Chatbots** *(GPT, LangChain, FastAPI, Pydantic)*
3. **RAG Knowledge Systems** *(Pinecone, FAISS, ChromaDB, Embeddings)*
4. **AI Voice Agents** *(Vapi, Retell AI, Deepgram, Whisper, Voximplant)*
5. **Meta & WhatsApp Business Automation** *(Meta Business API, WhatsApp, n8n, Make)*
6. **Workflow Automation** *(n8n, Make, Zapier, Python, Webhooks)*
7. **AI Document Processing & OCR** *(OCR, PDF extraction, Pydantic validation)*
8. **AI/ML Agents & Tooling** *(DeepSeek, Llama, Fine-tuning, Playwright, Docker, GCP)*

## Local Development
```bash
npm install
npm run dev
```

## Customize Your Details
Edit `src/data/portfolio.ts` to update your email, LinkedIn, GitHub, real project links/metrics, and case studies.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Click **Deploy** (`vercel.json` is already configured).

## Deploy Static Preview to Surge
```bash
npm run build
npx surge ./dist your-portfolio-name.surge.sh
```
