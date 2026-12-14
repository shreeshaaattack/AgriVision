type RequestLike = { method?: string; body?: { name?: string; email?: string; phone?: string; category?: string; message?: string } };
type ResponseLike = { status: (code: number) => ResponseLike; json: (data: unknown) => void };

export default function handler(req: RequestLike, res: ResponseLike) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  const { name, email, phone = '', category = 'General Inquiry', message = '' } = req.body || {};
  if (!name?.trim() || !email?.trim() || !message?.trim()) return res.status(400).json({ error: 'Name, email and message are required.' });
  // Serverless memory is ephemeral. A database/email integration is required for durable storage.
  console.info('AgriVision contact submission received', { name, email, phone, category, message });
  return res.status(200).json({ success: true, message: 'Thank you! Your message has been received.' });
}
