import { GoogleGenerativeAI } from '@google/generative-ai';

// Call Gemini API for dream interpretation
export async function getDreamInterpretation(dreamText) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Server misconfigured: GEMINI_API_KEY is missing');
  }

  const gemini = new GoogleGenerativeAI(apiKey);
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  
  try {
    const generativeModel = gemini.getGenerativeModel({
      model: model,
      systemInstruction: 'You are a thoughtful dream interpreter. Be insightful but gentle, and consider common dream symbolism. Keep your interpretation to 2-3 paragraphs.'
    });

    const result = await generativeModel.generateContent(`Dream: ${dreamText}`);
    const response = result.response;
    return response.text().trim();
  } catch (error) {
    console.error('Gemini API error:', error);
    throw new Error(`API error: ${error.message}`);
  }
}
