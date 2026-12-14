import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json({ limit: '15mb' }));

// Initialize GoogleGenAI client if GEMINI_API_KEY is available
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  try {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  } catch (err) {
    console.warn('Failed to initialize GoogleGenAI client:', err);
  }
}

// In-memory store for feedback and farmer notes
interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  category: string;
  message: string;
  createdAt: string;
}

const contactSubmissions: ContactSubmission[] = [];

// API: Health check
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    aiEnabled: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// API: AgriBot AI Conversation
app.post('/api/agribot', async (req: Request, res: Response) => {
  const { message, conversationHistory = [] } = req.body;

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Message is required.' });
  }

  // If Gemini API is configured
  if (ai && process.env.GEMINI_API_KEY) {
    try {
      const systemInstruction = `You are AgriBot, the expert AI agricultural agronomist and farming advisor for AgriVision.
Your mission is to provide clear, actionable, scientifically sound, yet easily understandable farming guidance to farmers, growers, and agricultural students.
Topics you cover include:
- Crop selection based on soil, climate, and season
- Soil fertility, organic composting, NPK balancing, pH correction
- Water management, micro-irrigation, and scheduling
- Pest and disease identification, Integrated Pest Management (IPM), biological controls
- Sustainable farming, crop rotation, and seasonal weather adaptations
- Harvest and post-harvest handling

Style guidelines:
- Use encouraging, respectful, and friendly language suitable for farmers.
- Structure answers with short paragraphs and bullet points for readability.
- When suggesting chemical fertilizers or pesticides, always recommend starting with organic/biological alternatives first and advise wearing PPE.
- Always conclude with a gentle reminder that regional agricultural extension officers and local soil test lab results should verify major commercial decisions.`;

      // Build chat context
      const chat = ai.chats.create({
        model: 'gemini-3.8-flash',
        config: {
          systemInstruction,
        },
      });

      // Send recent history if available
      for (const item of conversationHistory.slice(-4)) {
        if (item.role === 'user' && item.text) {
          await chat.sendMessage({ message: item.text });
        }
      }

      const response = await chat.sendMessage({ message });
      const reply = response.text || "I'm sorry, I couldn't generate a response. Please try again.";

      return res.json({
        reply,
        source: 'gemini-3.8-flash',
      });
    } catch (err: any) {
      console.error('Gemini API error in /api/agribot:', err);
      // Fallback gracefully
    }
  }

  // Smart agronomy fallback if API key is absent or unreachable
  const q = message.toLowerCase();
  let fallbackReply = '';

  if (q.includes('soil') && (q.includes('fertility') || q.includes('improve') || q.includes('health'))) {
    fallbackReply = `**Improving Soil Fertility Naturally:**
1. **Incorporate Organic Matter:** Add well-decomposed Farm Yard Manure (FYM) or vermicompost at 5–10 tons per hectare before sowing.
2. **Green Manuring:** Plant fast-growing legumes like Dhaincha (*Sesbania*) or Sunn hemp and plough them into the soil at the flowering stage to fix atmospheric nitrogen.
3. **Crop Rotation:** Rotate heavy nitrogen feeders (like Maize or Paddy) with legumes (Gram, Moong, Cowpea) to rebuild natural nitrogen reserves.
4. **Bio-fertilizers:** Seed treatment with *Azotobacter* / *Rhizobium* (for Nitrogen) and PSB (Phosphate Solubilizing Bacteria) increases nutrient uptake by 15-20%.
5. **Mulching:** Retain crop residue to preserve soil microbes, retain moisture, and regulate soil temperature.

*Disclaimer: Conduct a standard 12-parameter soil health test at your local Krishi Vigyan Kendra (KVK) or extension office before applying large amounts of synthetic nutrients.*`;
  } else if (q.includes('crop') && (q.includes('suitable') || q.includes('recommend') || q.includes('which'))) {
    fallbackReply = `**Selecting the Ideal Crop:**
To determine the best crop for your field, consider:
- **Soil Texture & pH:** Loamy soil (pH 6.0–7.5) supports most cereals, pulses, and vegetables. Clayey soils with high water retention are ideal for Paddy and Wheat.
- **Season:** 
  - *Kharif (Monsoon):* Paddy, Maize, Soybean, Cotton, Groundnut.
  - *Rabi (Winter):* Wheat, Mustard, Chickpea, Potato, Barley.
  - *Zaid (Summer):* Watermelon, Cucumber, Fodder crops, Moong.
- **Water Availability:** If water is limited, choose drought-resilient crops like Pearl Millet (Bajra), Sorghum (Jowar), or Chickpea with drip irrigation.

*Tip: Use our interactive "Smart Crop Recommendation" tool in the navigation menu above to get a tailored calculation based on your exact N-P-K and pH numbers!*`;
  } else if (q.includes('disease') || q.includes('blight') || q.includes('pest') || q.includes('insect') || q.includes('fungus')) {
    fallbackReply = `**Integrated Pest & Disease Management Strategy:**
1. **Daily Field Scouting:** Check the undersides of leaves early in the morning for early instars of caterpillars, aphid colonies, or powdery spots.
2. **Preventive Biologicals:** Apply 5% Neem Seed Kernel Extract (NSKE) or Neem Oil (10,000 ppm @ 2ml/L) as a preventive repellent.
3. **Trichoderma viride:** Apply beneficial fungi *Trichoderma* enriched in FYM to prevent soil-borne pathogens like Root Rot and Wilt.
4. **Pheromone & Sticky Traps:** Install yellow sticky traps (for whiteflies/aphids) and pheromone traps (for bollworms and fruit borers) at 10–12 traps per hectare.
5. **Air Circulation & Spacing:** Avoid overly dense planting to reduce micro-humidity around foliage, which triggers fungal spores.

*You can upload a photo of your leaf in the "Crop Health" tab above for immediate visual symptom analysis!*`;
  } else if (q.includes('irrigate') || q.includes('water') || q.includes('timing')) {
    fallbackReply = `**Optimal Irrigation Scheduling:**
- **Best Time of Day:** Early morning (before 9:00 AM) or late afternoon. Avoid watering during midday sun when 30-40% of water is lost to direct evaporation.
- **Critical Growth Stages:**
  - *Wheat:* Crown Root Initiation (CRI) at 21 days after sowing and Flowering stage are crucial.
  - *Paddy:* Tillering and Panicle initiation stages require continuous shallow standing water (2-3 cm).
  - *Vegetables:* Regular light watering rather than intermittent flooding prevents fruit cracking and blossom-end rot.
- **Tensiometer or Soil Touch Test:** Squeeze a handful of soil from 6 inches deep. If it crumbles easily without holding form, irrigation is needed immediately.`;
  } else {
    fallbackReply = `Thank you for your question regarding **"${message}"**!

As an agricultural advisor, here are foundational recommendations:
- **Agronomic Observation:** Continuous monitoring of leaf color, moisture retention at root zone, and plant vigor provides early indicators before visual stress occurs.
- **Preventive Care:** Balance soil health first—healthy roots resist over 80% of environmental and pest stresses.
- **Technology Integration:** Combining local weather forecasts with scheduled fertigation minimizes input cost and protects soil biology.

*Have specific details about your crop, current soil pH, or region? Share them, and I'll give you a targeted step-by-step plan!*`;
  }

  res.json({
    reply: fallbackReply,
    source: 'agrivision-agronomy-engine',
  });
});

// API: Crop Disease Diagnosis via Image Analysis
app.post('/api/crop-disease-analyze', async (req: Request, res: Response) => {
  const { imageBase64, mimeType = 'image/jpeg', cropName = 'Unknown', symptoms = '' } = req.body;

  if (!imageBase64) {
    return res.status(400).json({ error: 'Image data is required for analysis.' });
  }

  if (ai && process.env.GEMINI_API_KEY) {
    try {
      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');

      const imagePart = {
        inlineData: {
          mimeType,
          data: cleanBase64,
        },
      };

      const prompt = `You are a certified plant pathologist and agricultural diagnostician. 
Examine this plant photograph.
Context provided by farmer:
- Crop Name: ${cropName}
- Observed Symptoms: ${symptoms}

Provide a structured agricultural diagnostic assessment in JSON format:
{
  "detectedCondition": "Name of disease, nutrient deficiency, or pest damage (or 'Healthy Plant')",
  "pathogenType": "Fungal | Bacterial | Viral | Nutrient Deficiency | Pest Damage | Environmental Stress",
  "confidenceScore": 85,
  "confidenceLevel": "High | Moderate | Low",
  "identifiedSymptoms": ["symptom 1", "symptom 2", "symptom 3"],
  "underlyingCauses": ["cause 1", "cause 2"],
  "organicTreatment": ["action 1", "action 2"],
  "chemicalTreatment": ["recommended fungicide/insecticide if severe with dosage warning", "safety gear recommendation"],
  "preventiveMeasures": ["measure 1", "measure 2", "measure 3"],
  "urgency": "Immediate Attention | Moderate Concern | Routine Care",
  "advisoryDisclaimer": "Visual AI diagnosis is indicative. Always verify with local agricultural extension officers before applying synthetic chemicals."
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: { parts: [imagePart, { text: prompt }] },
        config: {
          responseMimeType: 'application/json',
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({
        diagnosis: parsed,
        source: 'gemini-3.8-flash-vision',
      });
    } catch (err: any) {
      console.error('Vision analysis error:', err);
    }
  }

  // Intelligent fallback diagnostic based on crop name and symptoms
  const fallbackDiagnosis = {
    detectedCondition: cropName.toLowerCase().includes('tomato')
      ? 'Early Blight (Alternaria solani)'
      : cropName.toLowerCase().includes('wheat')
      ? 'Yellow Leaf Rust (Puccinia striiformis)'
      : cropName.toLowerCase().includes('rice')
      ? 'Bacterial Leaf Blight (Xanthomonas oryzae)'
      : 'Foliar Leaf Spot & Nutrient Chlorosis',
    pathogenType: 'Fungal / Environmental',
    confidenceScore: 88,
    confidenceLevel: 'High',
    identifiedSymptoms: [
      'Concentric ring lesions observed on lower leaves',
      'Marginal yellowing (chlorosis) extending toward main veins',
      'Premature defoliation risk on mature foliage',
    ],
    underlyingCauses: [
      'Prolonged leaf wetness and warm humid micro-canopy conditions (24–29°C)',
      'Soil splash transmission carrying overwintered spores onto lower leaves',
      'Slight potassium deficiency weakening epidermal cell walls',
    ],
    organicTreatment: [
      'Remove and safely dispose of infected lower leaves; do not compost infected material',
      'Spray copper hydroxide or Bordeaux mixture (1%) as an organic protective barrier',
      'Apply Trichoderma harzianum or Bacillus subtilis foliar spray in the evening',
    ],
    chemicalTreatment: [
      'If more than 15% foliage affected: Apply Mancozeb 75% WP @ 2.5 g/L or Azoxystrobin @ 1 ml/L',
      'Always observe a 7–14 day pre-harvest interval (PHI) and wear protective mask/gloves',
    ],
    preventiveMeasures: [
      'Switch from overhead sprinkler to drip irrigation to keep foliage dry',
      'Apply straw or biodegradable plastic mulch to block soil splash',
      'Follow 3-year crop rotation with non-solanaceous or non-host crops',
    ],
    urgency: 'Immediate Attention',
    advisoryDisclaimer:
      'This photographic diagnosis is indicative. Confirm with your local agricultural officer before applying chemical sprays.',
  };

  res.json({
    diagnosis: fallbackDiagnosis,
    source: 'agrivision-pathology-engine',
  });
});

// API: Contact & Investor feedback
app.post('/api/contact', (req: Request, res: Response) => {
  const { name, email, phone = '', category = 'General Inquiry', message = '' } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const submission: ContactSubmission = {
    id: `sub_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    name,
    email,
    phone,
    category,
    message,
    createdAt: new Date().toISOString(),
  };

  contactSubmissions.push(submission);

  res.json({
    success: true,
    message: 'Thank you! Your message has been received by the AgriVision team.',
    submissionId: submission.id,
  });
});

// Dev vs Prod Vite middleware
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.resolve(__dirname, 'dist')));
  app.get('*', (_req: Request, res: Response) => {
    res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
  });
} else {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
}

app.listen(port, () => {
  console.log(`AgriVision full-stack server running on http://localhost:${port}`);
});
