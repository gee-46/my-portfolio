# Gautam N Chipkar

**AI engineering & backend development** · Belagavi, India · Graduating June 2027

[**View portfolio**](https://gautamnc-portfolio.vercel.app/) · [**Download résumé (PDF)**](https://gautamnc-portfolio.vercel.app/gautam-n-chipkar-resume.pdf) · [LinkedIn](https://www.linkedin.com/in/gautam-n-chipkar/) · [gautamchipkar46@gmail.com](mailto:gautamchipkar46@gmail.com)

I'm looking for **AI engineering and backend roles**. I build Python APIs and machine learning applications that let people inspect how a model reached an answer. In my document assistant, readers can open the source passage. In AeroSense, engineers can see which parts of an audio recording influenced a fault prediction.

I'm studying Artificial Intelligence & Data Science at S.G. Balekundri Institute of Technology in Belagavi.

## Selected projects

| Project and source code | What I built | Technologies |
| --- | --- | --- |
| [Production RAG AI Assistant](https://github.com/gee-46/production-rag-ai-assistant) | Combined keyword and semantic search using reciprocal rank fusion. A background worker indexes uploads, and a dashboard shows the passages behind each answer. | Python, FastAPI, PostgreSQL, pgvector |
| [AeroSense](https://github.com/gee-46/AeroSense) | Built a system that detects drone propeller faults from audio. A classifier identifies known faults, while an autoencoder flags unfamiliar sounds for review. | PyTorch, FastAPI, React, TypeScript |
| [SlumSafe AI](https://github.com/gee-46/SlumSafe-AI) | Built the data pipeline and risk model for a map of anonymous incident reports. Our team placed **4th at InnovateX 4.0** after building the prototype in 24 hours. | Python, Random Forest, Folium, Streamlit |

For the **Google Solution Challenge 2026**, I led the team that built [SME Resilience Agent](https://github.com/gee-46/sme-resilience-agent). It compares invoices with purchase orders and flags discrepancies for review.

[Explore all 12 projects](https://gautamnc-portfolio.vercel.app/#work)

## Selected internship experience

- **Samruddhi Organics · AI Intern and Project Lead** — I lead development of NutriPalm AI, which combines satellite imagery, soil reports and weather data so farmers can identify crop stress and plan fertilizer use.
- **Sofzenix IT Solutions · AI / Automation Intern** — I build Python and FastAPI services for CRM and electronic signing workflows, including text extraction from scanned documents and semantic search across contract clauses.
- **Infosys Springboard 6.0 · Python Developer Intern** — I built a webcam-based volume controller with OpenCV and MediaPipe. It tracks the distance between two fingers and adjusts system audio through Pycaw.

[View all five internships](https://gautamnc-portfolio.vercel.app/#recognition) · [Discuss a role by email](mailto:gautamchipkar46@gmail.com?subject=Engineering%20role%20for%20Gautam)

## About this repository

This repository contains the [portfolio website](https://gautamnc-portfolio.vercel.app/) and [Career Adventure](https://gautamnc-portfolio.vercel.app/game), a playable 3D tour of my work. I built the site with Next.js, TypeScript and GSAP, and the game with Three.js.

<details>
<summary>Run, test and deploy the portfolio</summary>

Use Node.js 24 and npm from the repository root. No environment variables are required.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Stop the development server before running the production checks. The browser tests use Chrome.

```sh
npm test
npm run build
npm run test:browser
npm start
```

Edit the [portfolio data](src/data) and [homepage](src/app/page.tsx). After changing project or experience records, run `node --experimental-strip-types scripts/game-data.mjs` to regenerate `public/game/profile.js`.

Vercel builds from `main` using the Next.js preset, the repository root and the default output directory. Keep the game assets and third-party licenses in `public/game`. The launcher uses `public/adventure-preview.mp4`.

</details>
