import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { buildTrainingScenarioPrompt } from './prompt';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));

const port = process.env.PORT ? Number(process.env.PORT) : 4000;

function getAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY is not defined');
  return new GoogleGenAI({ apiKey });
}

app.post('/api/generate-scenario', async (req, res) => {
  try {
    const { incidentEmbedding, employeeEmbedding, policies } = req.body;
    const prompt = buildTrainingScenarioPrompt(incidentEmbedding || '', employeeEmbedding || '', policies || {});
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    res.json({ text: response.text });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: String(err.message || err) });
  }
});

// Simple health endpoint
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`cy-ware-server listening on http://localhost:${port}`);
});
