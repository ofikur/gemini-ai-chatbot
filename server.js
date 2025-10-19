import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenAI(process.env.GEMINI_API_KEY);
const modelName = "gemini-2.5-flash";

app.post('/chat', async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const response = await genAI.models.generateContent({
      model: modelName,
      contents: prompt,
    });

    res.json({ response: response.text });
  } catch (error) {
    console.error('Error processing chat:', error);
    res.status(500).json({ message: 'Failed to generate response from AI' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});