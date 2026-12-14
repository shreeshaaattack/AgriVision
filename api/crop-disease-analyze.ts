import { GoogleGenAI } from '@google/genai';

type RequestLike = { method?: string; body?: { imageBase64?: string; mimeType?: string; cropName?: string; symptoms?: string } };
type ResponseLike = { status: (code: number) => ResponseLike; json: (data: unknown) => void };

export default async function handler(req: RequestLike, res: ResponseLike) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  const { imageBase64, mimeType = 'image/jpeg', cropName = 'Unknown', symptoms = '' } = req.body || {};
  if (!imageBase64 || typeof imageBase64 !== 'string') return res.status(400).json({ error: 'Image data is required.' });
  if (imageBase64.length > 4_000_000) return res.status(413).json({ error: 'Image is too large. Please upload a smaller image.' });
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(mimeType)) return res.status(400).json({ error: 'Please upload a JPG, PNG or WebP image.' });

  if (process.env.GEMINI_API_KEY) {
    try {
      const cleanBase64 = imageBase64.replace(/^data:image\/(?:jpeg|png|webp);base64,/i, '');
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const result = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL || 'gemini-3.8-flash',
        contents: { parts: [
          { inlineData: { mimeType, data: cleanBase64 } },
          { text: `Assess this plant photo. Crop: ${cropName}. Farmer symptoms: ${symptoms}. Return JSON with keys detectedCondition, pathogenType, confidenceScore, confidenceLevel, identifiedSymptoms (array), underlyingCauses (array), organicTreatment (array), chemicalTreatment (array), preventiveMeasures (array), urgency, advisoryDisclaimer. Do not overstate certainty. If the photo is unclear, say so. Do not invent universal pesticide dosages; recommend local label guidance and PPE.` },
        ] },
        config: { responseMimeType: 'application/json' },
      });
      const diagnosis = JSON.parse(result.text || '{}');
      return res.status(200).json({ diagnosis, source: 'gemini-vision' });
    } catch (error) {
      console.error('Crop image analysis failed:', error);
      return res.status(502).json({ error: 'AI image analysis is temporarily unavailable. Please try again later.' });
    }
  }
  return res.status(503).json({ error: 'Image AI is not configured. Add GEMINI_API_KEY in Vercel project settings to enable this feature.' });
}
