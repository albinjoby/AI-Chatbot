import express, { text } from 'express';
import type { Request, Response } from 'express';
import dotenv, { parse } from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import z from 'zod';

dotenv.config();

const client = new GoogleGenAI({
   apiKey: process.env.API_KEY,
});

const app = express();
app.use(express.json());
const port = process.env.port || 3000;

app.get('/', (req: Request, res: Response) => {
   res.send('hello there');
});

app.get('/api/hello', (req: Request, res: Response) => {
   res.json({ message: 'hello world' });
});

const conversations = new Map<string, any[]>();

const chatSchema = z.object({
   prompt: z
      .string()
      .trim()
      .min(1, 'Prompt is required')
      .max(1000, 'Prompt is too long max 1000 charactes'),
   conversationId: z.string().uuid(),
});

app.post('/api/chat', async (req: Request, res: Response) => {
   try {
      const parseResult = chatSchema.safeParse(req.body);
      if (!parseResult.success) {
         res.status(400).json(parseResult.error.format());
         return;
      }

      const { prompt, conversationId } = req.body;

      const chatHistory = conversations.get(conversationId) || [];
      chatHistory.push({ type: 'text', text: prompt });

      const response = await client.models.generateContent({
         model: 'gemini-2.5-flash',
         contents: chatHistory,
      });

      console.log(response);
      const text = response.text;
      res.json({ message: text });
      console.log(text);
      chatHistory.push({ type: 'text', text });
      conversations.set(conversationId, chatHistory);
   } catch (err) {
      res.status(500).json({ error: 'failed to generate a respons' });
   }
});

app.listen(port, () => {
   console.log(`listening on http://localhost:${port}`);
});
