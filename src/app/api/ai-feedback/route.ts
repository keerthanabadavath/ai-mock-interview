import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: NextRequest) {
  try {
    const { code, problem, result, language } = await request.json();

    if (!code || !problem) {
      return NextResponse.json({ error: 'Code and problem are required' }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({
        feedback: 'AI feedback is not configured. Please set the GEMINI_API_KEY environment variable.',
      });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `Act as a technical interviewer and evaluate the following solution.

**Problem:** ${problem}

**Language:** ${language || 'Unknown'}

**Code:**
\`\`\`
${code}
\`\`\`

**Execution Result:** ${result || 'Not executed yet'}

Please provide a structured evaluation with the following sections:

## ✅ Strengths
- List what the candidate did well

## ⚠️ Weaknesses
- List areas of concern

## 💡 Optimization Suggestions
- Suggest improvements (time/space complexity, code style)

## 📚 Recommended Topics to Study
- Topics the candidate should review

## 🎯 Overall Assessment
- Brief overall assessment and score out of 10

Be specific, constructive, and concise.`;

    const genResult = await model.generateContent(prompt);
    const response = genResult.response;
    const text = response.text();

    return NextResponse.json({ feedback: text });
  } catch (error) {
    console.error('AI Feedback error:', error);

    // If Gemini is rate-limited / quota-limited, don't mask it as a generic 500.
    // The SDK error often contains `status` and/or message text with 429.
    const anyErr = error as any;
    const status = typeof anyErr?.status === 'number' ? anyErr.status : undefined;
    const message = typeof anyErr?.message === 'string' ? anyErr.message : '';

    const isRateLimited =
      status === 429 ||
      message.includes('429') ||
      message.toLowerCase().includes('quota') ||
      message.toLowerCase().includes('rate limit');

    if (isRateLimited) {
      return NextResponse.json(
        {
          error: 'Rate limited',
          feedback:
            'AI feedback is temporarily unavailable due to Gemini API quota/rate limits. Please try again later, or switch to a different key/project with available quota.',
        },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to generate AI feedback', feedback: 'Error generating feedback. Please try again.' },
      { status: 500 }
    );
  }
}
