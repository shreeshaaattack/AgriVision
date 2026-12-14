import { GoogleGenAI } from '@google/genai';

const MODEL = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
const SYSTEM_INSTRUCTION = `You are AgriBot, the expert AI agricultural agronomist for AgriVision. Give clear, practical, scientifically grounded advice to farmers and agricultural students. Cover crop selection, soil fertility, composting, NPK, irrigation, pests, diseases, IPM, sustainable farming, harvest and post-harvest handling. Ask for the crop, location, season, soil type and symptoms when those details materially affect advice. Prefer preventive, cultural and biological controls before chemical products. Never invent pesticide approvals or universal dosages; advise checking the local product label and wearing required PPE. Use short paragraphs and bullets. End important commercial recommendations with a reminder to verify them with local agricultural extension officers and soil-test results. Be honest about uncertainty and do not claim to diagnose a field without sufficient information.`;

type ChatItem = { role?: 'user' | 'assistant' | 'model'; text?: string };
type RequestLike = { method?: string; body?: { message?: string; conversationHistory?: ChatItem[] } };
type ResponseLike = { status: (code: number) => ResponseLike; json: (data: unknown) => void; setHeader?: (name: string, value: string) => void };

function fallback(message: string) {
  const q = message.toLowerCase();
  if (q.includes('soil')) return `**Improving soil health**\n- Test soil pH and N-P-K before adding inputs.\n- Add well-decomposed compost or farmyard manure.\n- Rotate cereals with legumes and use suitable cover crops.\n- Mulch to reduce evaporation and protect soil structure.\n- Apply fertilizers only according to the soil test and crop need.\n\nShare your crop, soil type, pH and location for more specific guidance.`;
  if (q.includes('irrigat') || q.includes('water')) return `**Irrigation guidance**\n- Check root-zone moisture before watering.\n- Prefer drip or other efficient methods where suitable.\n- Irrigate around crop-critical growth stages; schedules differ by crop and soil.\n- Avoid prolonged waterlogging and unnecessary overhead irrigation.\n\nTell me your crop, growth stage, soil type and location to suggest a better schedule.`;
  if (q.includes('pest') || q.includes('disease') || q.includes('leaf') || q.includes('fung')) return `**Pest and disease first steps**\n- Inspect both sides of leaves and check several plants across the field.\n- Note the crop, plant age, weather, affected area and how symptoms spread.\n- Remove heavily affected material where appropriate and avoid moving it between fields.\n- Use crop-specific integrated pest management; confirm the cause before spraying.\n\nYou can share the crop name and symptoms (or use the Crop Health tool for a photo assessment). Confirm treatment with a local agricultural expert.`;
  if (q.includes('crop') || q.includes('plant') || q.includes('seed')) return `**Choosing a crop**\nThe best crop depends on your location, season, soil texture and pH, water availability, and market access.\n\nPlease share your district/state, season, soil type, available irrigation and the crops you are considering. I can then help compare suitable options.`;
  return `I can help with crop selection, soil health, irrigation, pests, diseases and sustainable farming.\n\nTo give a useful recommendation, tell me your crop, location, current growth stage, soil type and the problem you are seeing. The built-in guidance is a general fallback; an AI answer is available when GEMINI_API_KEY is configured.`;
}

export default async function handler(req: RequestLike, res: ResponseLike) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  const message = req.body?.message?.trim();
  if (!message) return res.status(400).json({ error: 'Please enter a message.' });
  if (message.length > 6000) return res.status(400).json({ error: 'Message is too long. Please keep it under 6,000 characters.' });

  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    try {
      const history = Array.isArray(req.body?.conversationHistory) ? req.body!.conversationHistory!.slice(-10) : [];
      const contents = history
        .filter((item) => item && typeof item.text === 'string' && item.text.trim())
        .map((item) => ({ role: (item.role === 'assistant' || item.role === 'model' ? 'model' : 'user') as 'user' | 'model', parts: [{ text: item.text!.slice(0, 6000) }] }));
      contents.push({ role: 'user', parts: [{ text: message }] });
      const ai = new GoogleGenAI({ apiKey });
      const result = await ai.models.generateContent({
        model: MODEL,
        contents,
        config: { systemInstruction: SYSTEM_INSTRUCTION },
      });
      const reply = result.text?.trim();
      if (!reply) throw new Error('Gemini returned an empty response.');
      return res.status(200).json({ reply, source: MODEL });
    } catch (error) {
      console.error('AgriBot Gemini request failed:', error);
      // Return a useful fallback instead of leaving the chat without a reply.
    }
  }
  return res.status(200).json({ reply: fallback(message), source: 'agrivision-agronomy-fallback', aiEnabled: Boolean(apiKey) });
}
