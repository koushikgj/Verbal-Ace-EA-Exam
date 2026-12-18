import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';

dotenv.config();

const app = express();
const port = 3000;

app.use(express.json());

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// API: Deconstruct & Coach any EA Verbal question
app.post('/api/gemini/explain', async (req, res) => {
  try {
    const { question, options, selectedAnswer, correctAnswer, category, userPrompt } = req.body;

    const prompt = `
You are an elite Executive Assessment (EA) Verbal Master Instructor.
The user is asking for assistance or deep analysis on an EA verbal question.

Context:
- Category: ${category || 'General EA Verbal'}
- Question / Passage:
"""
${question}
"""
- Options:
${options ? options.map((opt: string, i: number) => `${String.fromCharCode(65 + i)}: ${opt}`).join('\n') : 'N/A'}
- Correct Answer: ${correctAnswer || 'Unknown'}
- User Selected: ${selectedAnswer || 'Not selected'}
- Specific Student Query: "${userPrompt || 'Provide complete tactical breakdown, argument core/splits, and why wrong options are traps.'}"

Provide an executive, concise, and razor-sharp breakdown formatted in clear markdown:
1. **Core Diagnostic**: What fundamental rule or reasoning leap does this question test?
2. **The Executive Shortcut**: The 60-second split or structural pattern that unlocks this question.
3. **Trap Analysis**: Why the seductive wrong answer (especially option ${selectedAnswer || 'distractors'}) fails (e.g., False comparison, Dangling modifier, Extreme qualifier, Out of scope, Reverse causality).
4. **Pacing Recommendation**: How an executive should manage time here (Target: SC 60-75s, CR 90-120s, RC 150-180s).
Keep the tone encouraging, incisive, and high-yield. Do not use generic filler words.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
    });

    res.json({ analysis: response.text });
  } catch (error: any) {
    console.error('Gemini explanation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate AI explanation.', 
      details: error.message || 'Unknown error' 
    });
  }
});

// API: Generate targeted practice drill questions
app.post('/api/gemini/generate-drill', async (req, res) => {
  try {
    const { category, subtopic, difficulty } = req.body;

    const systemPrompt = `You are a test-maker for the Executive Assessment (EA) Verbal section.
Generate exactly 1 high-fidelity Executive Assessment Verbal question in valid JSON matching the exact schema below.

Category requested: ${category} (SC = Sentence Correction, CR = Critical Reasoning, RC = Reading Comprehension)
Subtopic requested: ${subtopic || 'Mixed'}
Difficulty: ${difficulty || 'Medium'}

Requirements:
- For Sentence Correction: Sentence with an underlined portion (wrapped in <u>...</u>), option A must be identical to the underlined portion, and options B-E offer distinct grammatical variations. Focus on real EA concepts (Subject-Verb agreement, Parallelism, Modifiers, Comparisons, Pronoun ambiguity).
- For Critical Reasoning: A crisp 2-4 sentence business/policy/science argument prompt, followed by a stem (e.g., Which of the following, if true, most seriously weakens the argument?), followed by 5 choices (A-E).
- For Reading Comprehension: A concise 120-180 word scholarly or business passage, followed by an inferential, primary purpose, or detail question with 5 choices (A-E).
- Provide detailed rationale for the correct answer, and explain the specific trap in each wrong choice.
- Output ONLY pure JSON.`;

    const prompt = `Generate an authentic EA Verbal question for category: ${category}, subtopic: ${subtopic}, difficulty: ${difficulty}. Return strictly valid JSON:
{
  "category": "${category}",
  "subtopic": "${subtopic}",
  "difficulty": "${difficulty}",
  "passage": "Passage text if RC, or empty string if SC/CR",
  "prompt": "Question text or sentence with <u>underlined</u> portion",
  "options": [
    "Option A",
    "Option B",
    "Option C",
    "Option D",
    "Option E"
  ],
  "correctIndex": 0,
  "explanation": "Clear executive explanation of why the correct answer is right and the underlying rule.",
  "trapAnalysis": {
    "A": "Why A is right or wrong trap type",
    "B": "Why B is right or wrong trap type",
    "C": "Why C is right or wrong trap type",
    "D": "Why D is right or wrong trap type",
    "E": "Why E is right or wrong trap type"
  },
  "tacticalTip": "Key 1-sentence executive takeaway"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json(parsed);
  } catch (error: any) {
    console.error('Gemini drill generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate custom drill.', 
      details: error.message || 'Unknown error' 
    });
  }
});

// Setup Vite or static serving
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.resolve(distPath, 'index.html'));
      });
    }
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on port ${port}`);
  });
}

startServer();
