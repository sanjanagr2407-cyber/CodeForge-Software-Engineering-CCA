import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

function getAiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/ai/review', async (req, res) => {
    try {
      const { language, challengeTitle, challengePrompt, userCode, testSummary, experienceLevel } =
        req.body ?? {};

      if (!userCode || typeof userCode !== 'string') {
        return res.status(400).json({ error: 'Code input is required for AI review.' });
      }

      const ai = getAiClient();
      const prompt = [
        `You are a senior software engineer reviewing a student's code on CodeForge.`,
        `Language: ${language || 'Unknown'}`,
        `Target Career Level: ${experienceLevel || 'Mid-Level'}`,
        `Challenge: ${challengeTitle || 'Coding Exercise'}`,
        `Specification: ${challengePrompt || ''}`,
        `Automated Test Summary: ${testSummary || 'Not run yet'}`,
        ``,
        `Student Code:`,
        '```',
        userCode,
        '```',
        ``,
        `Identify any syntax errors, logic bugs, edge-case failures, or idiomatic improvements.`,
        `Tailor your explanation to a ${experienceLevel || 'Mid-Level'} engineer.`,
        `Provide actionable feedback and a subtle next hint without dumping the entire final solution unless the code is already passing.`,
      ].join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'Be concise, constructive, and technically accurate. Return structured JSON matching the schema.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: {
                type: Type.STRING,
                description: '2-3 sentence personalized evaluation of the code.',
              },
              bugs: {
                type: Type.ARRAY,
                description: 'List of identified bugs, edge cases, or anti-patterns.',
                items: {
                  type: Type.OBJECT,
                  properties: {
                    lineHint: { type: Type.STRING, description: 'Line number or snippet reference.' },
                    severity: {
                      type: Type.STRING,
                      description: 'One of: critical, warning, style',
                    },
                    issue: { type: Type.STRING, description: 'Clear description of the bug or issue.' },
                    fixSuggestion: {
                      type: Type.STRING,
                      description: 'How to fix this issue cleanly.',
                    },
                  },
                },
              },
              complexity: {
                type: Type.OBJECT,
                properties: {
                  time: { type: Type.STRING, description: 'Estimated Big-O time complexity.' },
                  space: { type: Type.STRING, description: 'Estimated Big-O space complexity.' },
                  note: { type: Type.STRING, description: 'Short optimization note.' },
                },
              },
              strengths: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '1-3 positive things the student did well.',
              },
              nextHint: {
                type: Type.STRING,
                description: 'One focused next step to pass all tests or level up the solution.',
              },
            },
          },
        },
      });

      const raw = (response.text ?? '{}').trim();
      const parsed = JSON.parse(raw);
      return res.json(parsed);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to generate AI code review.';
      console.error('AI Review error:', error);
      return res.status(500).json({ error: message });
    }
  });

  app.post('/api/ai/career-path', async (req, res) => {
    try {
      const { targetRole, currentLevel, primaryLanguages, weeklyHours, focusPillar } = req.body ?? {};
      const ai = getAiClient();

      const prompt = [
        `Create a personalized software engineering career path recommendation.`,
        `Current Level: ${currentLevel || 'Junior'}`,
        `Target Role: ${targetRole || 'Senior Backend Engineer'}`,
        `Preferred Languages: ${(Array.isArray(primaryLanguages) ? primaryLanguages : []).join(', ') || 'TypeScript, Python'}`,
        `Weekly Study Availability: ${weeklyHours || 8} hours/week`,
        `Skill Improvement Priority: ${focusPillar || 'Systems & Concurrency'}`,
      ].join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'Provide practical, concrete engineering milestones with specific technical topics and realistic timelines. Return JSON matching the schema.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              recommendedTrack: { type: Type.STRING },
              estimatedWeeks: { type: Type.INTEGER },
              focusLanguage: { type: Type.STRING },
              mentorAdvice: { type: Type.STRING },
              milestones: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    phase: { type: Type.STRING },
                    title: { type: Type.STRING },
                    outcome: { type: Type.STRING },
                    practiceDrill: { type: Type.STRING },
                  },
                },
              },
            },
          },
        },
      });

      const raw = (response.text ?? '{}').trim();
      const parsed = JSON.parse(raw);
      return res.json(parsed);
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Failed to generate career path roadmap.';
      console.error('AI Career Path error:', error);
      return res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CodeForge server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
