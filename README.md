# AGRIVISION – Smart Farming Platform
> *"Smarter Farming. Better Harvests. Brighter Futures."*

AgriVision is an intelligent smart farming platform designed to empower farmers, agricultural cooperatives, and agronomists to make informed, scientific decisions. By integrating deterministic FAO agronomic modeling, real-time hyper-local meteorological forecasts, multimodal plant pathology diagnosis, and Gemini AI assistance, AgriVision unifies fragmented agricultural guidance into one intuitive, startup-grade web ecosystem.

---

## 🌟 Key Platform Modules & Capabilities

1. **Farmer Dashboard (Mission Control)**
   - Live meteorological telemetry (temperature, relative humidity, precipitation probability, NDVI canopy health index).
   - Interactive farm profile switcher (Punjab Alluvial, California Horticultural Estate, Maharashtra Black Soil).
   - Priority task reminders and seasonal farm alerts.
   - Micro-climate spray windows and soil moisture replenishment advisories.

2. **Smart Crop Recommendation Engine**
   - 9-variable agronomic evaluation: Soil Type, Soil pH (4.0–9.0), Nitrogen (N), Phosphorus (P), Potassium (K), Temperature (°C), Humidity (%), Seasonal Rainfall (mm), and Geographic Location.
   - Documented FAO ecological envelope scoring algorithm weighting soil affinity, pH buffers, NPK sufficiency, and temperature limits.
   - Comprehensive cultivation considerations, optimal seasons, water requirements, and advisory disclaimers.

3. **Hyper-Local Weather Forecast**
   - Real-time live Open-Meteo satellite API integration.
   - Global coordinate geocoding search for any city, village, or farm worldwide.
   - 7-day high/low forecasts, hourly precipitation sums, and wind velocity metrics.
   - Agricultural alerts for spray windows, frost risk, and crop heat stress.

4. **AgriBot AI Farming Assistant**
   - Server-side conversational agronomist powered by Google Gemini (`gemini-3.8-flash`).
   - Natural language guidance on soil fertility, organic composting, IPM, pest scouting, and fertilizer timing.
   - Browser speech synthesis read-aloud for accessible field use.
   - Clear legal and agronomic verification disclaimers.

5. **Crop Health & Multimodal Vision Pathology**
   - Computer-vision plant disease diagnosis for leaf photographs (Early Blight, Yellow Rust, Leaf Curl Virus, etc.).
   - Structured diagnostic output with pathogen type, confidence rating, organic bio-treatments, and chemical control measures.
   - Comprehensive reference catalog with symptom guides and prevention strategies.

6. **Farming Knowledge Centre**
   - Farmer-friendly guides covering Modern Techniques (Drip, Drones, Satellite NDVI), Organic Farming (Vermicompost, Green Manure), Soil Management, Fertilizer Management (NPK), Integrated Pest Management (IPM), and Climate-Resilient Agriculture.
   - Step-by-step practical field action checklists and takeaways.

7. **Market Information & Mandi Analytics**
   - Wholesale commodity spot prices from major APMC mandis.
   - Interactive 7-day and 30-day historical SVG price trend curves.
   - "Sell vs Hold" harvest timing advisory.
   - Multi-mandi regional price comparison.

8. **Shark Tank Investor Section**
   - 8-point investor pitch deck covering Problem, Solution, Product Demo, Target Market, Revenue Model, Competitive Advantage, and Strategic Roadmap.
   - **Interactive Valuation & Deal Structuring Calculator**: Dynamic sliders for Investment Amount Sought ($100k–$2M) and Equity Offered (2.5%–25%), generating implied post-money valuation, capital allocation breakdown, and exit multiple scenarios.

9. **About & Support**
   - Founding story, mission, and vision statements.
   - Functional contact form with Express backend route `/api/contact`.
   - Farmer helplines (US & Kisan Call Centre).
   - Interactive FAQ accordion and platform rating feedback form.

---

## 🛠️ Technical Architecture

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide React icons.
- **Backend**: Node.js, Express full-stack proxy running on port 3000.
- **AI Engine**: Google GenAI SDK (`@google/genai`) using `gemini-3.8-flash` on the server.
- **Weather Services**: Open-Meteo REST API & Geocoding API (no client API keys needed, live global coverage).
- **Styling**: Forest green theme (`#041a0f`, `#082819`, `#10b981`), glassmorphism, responsive mobile-first grid.

---

## 🚀 Deploy to Vercel

This project includes Vercel serverless API functions in `api/` for `/api/agribot`, `/api/crop-disease-analyze`, and `/api/contact`. Do not rely on `server.ts` as the production server on Vercel; it is retained for local development.

1. Push the project folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Keep the framework preset as **Vite**. Use `npm run build` as the build command and `dist` as the output directory (also configured in `vercel.json`).
4. Before deploying, open **Project → Settings → Environment Variables**. Add `GEMINI_API_KEY` with a valid key from [Google AI Studio](https://aistudio.google.com/app/apikey). Add it for Production (and Preview/Development if needed). Optionally add `GEMINI_MODEL=gemini-3.8-flash`.
5. Click **Deploy**. After changing environment variables, redeploy so the new values are applied.
6. Test the deployed app by sending a message in AgriBot. If it fails, check **Vercel → Project → Logs / Functions** for the `/api/agribot` function.

**Important:** Never put `GEMINI_API_KEY` in a `VITE_` variable or in frontend code. The key must stay server-side. Without it, AgriBot uses its built-in basic fallback answers; Gemini-powered replies require a valid key and API access. The contact endpoint currently acknowledges submissions but does not save them permanently or email them; connect a database or email provider if you need to retain contact messages.

## 🚀 Setup & Local Execution

### 1. Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### 2. Environment Variables
Create a `.env` file in the project root (see `.env.example`):
```bash
GEMINI_API_KEY=your_real_gemini_api_key
GEMINI_MODEL=gemini-3.8-flash
PORT=3000
```
*(Note: If `GEMINI_API_KEY` is not present, AgriVision automatically operates in a robust agronomic fallback mode with full functional interactive guidance).*

### 3. Installation
```bash
npm install
```

### 4. Running the Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

### 5. Production Build
```bash
npm run build
npm start
```

---

## ⚖️ Legal & Agricultural Advisory Notice
AgriVision provides analytical agronomic estimations, meteorological forecasts, and preliminary photographic pathogen classifications based on computational FAO models and Gemini artificial intelligence. Field weather micro-climates, soil biological variations, and unobserved abiotic stressors may affect real crop outcomes. Important capital, seed sowing, fertilizer rationing, and chemical pesticide decisions should always be verified with qualified regional agricultural extension officers and local soil testing laboratories.
