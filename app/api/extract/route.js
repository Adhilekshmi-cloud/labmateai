import Groq from 'groq-sdk';
import { NextResponse } from 'next/server';

const EXTRACTION_PROMPT = `You are an expert lab manual analyzer. Given the text from a lab manual PDF, extract ALL experiments found and return them as a JSON array.

For EACH experiment found, generate:
1. experimentNumber (integer)
2. title (string)
3. aim (string - the objective)
4. language (string - "c", "python", "java", "arduino", or other)
5. difficulty ("easy" or "medium")
6. code (string - the full program code, preserve formatting with \\n)
7. algorithm (array of strings - step by step algorithm)
8. memorySkeleton (array of strings - 5-7 compressed recall steps)
9. revisionSummary (string - one line summary)
10. commonMistakes (array of 3-4 common mistakes students make)
11. fillBlanks (array of objects with: id, template, answer, hint, difficulty)
    - Create 4-6 fill-in-the-blank exercises where important syntax is replaced with "____"
    - The template should show the code line with "____" replacing a keyword/value
    - The answer is the missing part
12. codeBlocks (array of objects with: id, code, correctOrder)
    - Split the program into 6-9 logical blocks for reconstruction
    - Each block should be a meaningful chunk (1-3 lines)
13. buggyCode (object with "code" string and "bugs" array)
    - Create a buggy version with 3-5 intentional errors
    - Each bug: { line (number), description (string), fix (string) }
14. vivaQuestions (array of objects with: q (question string), a (answer string))
    - Generate 4-5 likely viva questions with answers
15. hardwareComponents (array of strings - empty if software only)
16. connectionSteps (array of objects with: from, to, description - empty if software only)

CRITICAL RULES:
- Extract REAL experiments from the text, do NOT invent fake ones
- If code is present in the manual, use that EXACT code
- If code is not present, generate appropriate code matching the experiment
- Make fill-in-the-blank exercises from the ACTUAL code
- Generate bugs that are realistic exam mistakes
- Return ONLY valid JSON array, no markdown, no explanation

TEXT FROM LAB MANUAL:
`;

export async function POST(request) {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey || apiKey === 'your_groq_api_key_here') {
      return NextResponse.json(
        { error: 'GROQ_API_KEY not configured. Add your key to .env.local' },
        { status: 500 }
      );
    }

    const contentType = request.headers.get('content-type') || '';
    let text = '';

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      const file = formData.get('pdf');

      if (!file) {
        return NextResponse.json({ error: 'No PDF file provided' }, { status: 400 });
      }

      // Extract text from PDF server-side
      const arrayBuffer = await file.arrayBuffer();
      text = await extractTextFromPDF(arrayBuffer);
    } else {
      const body = await request.json();
      text = body.text;
    }

    if (!text) {
      return NextResponse.json({ error: 'No text could be extracted from PDF' }, { status: 400 });
    }

    // Call Groq AI
    const groq = new Groq({ apiKey });

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are a lab manual analyzer. You MUST respond with ONLY a valid JSON array. No markdown, no explanation, no code fences.'
        },
        {
          role: 'user',
          content: EXTRACTION_PROMPT + text.slice(0, 25000)
        }
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.3,
      max_tokens: 8000,
      response_format: { type: 'json_object' },
    });

    let responseText = chatCompletion.choices[0]?.message?.content || '';

    // Clean up response
    responseText = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

    let experiments;
    try {
      const parsed = JSON.parse(responseText);
      // Handle both { experiments: [...] } and direct array
      experiments = Array.isArray(parsed) ? parsed : (parsed.experiments || parsed.data || [parsed]);
    } catch {
      const match = responseText.match(/\[[\s\S]*\]/);
      if (match) {
        experiments = JSON.parse(match[0]);
      } else {
        throw new Error('Could not parse AI response as JSON');
      }
    }

    // Ensure proper structure
    experiments = experiments.map((exp, i) => ({
      ...exp,
      id: `exp-ai-${i + 1}`,
      experimentNumber: exp.experimentNumber || i + 1,
      fillBlanks: (exp.fillBlanks || []).map((fb, j) => ({ ...fb, id: fb.id || `fb-${i}-${j}` })),
      codeBlocks: (exp.codeBlocks || []).map((cb, j) => ({ ...cb, id: cb.id || `cb-${i}-${j}` })),
      buggyCode: exp.buggyCode || { code: exp.code || '', bugs: [] },
      vivaQuestions: exp.vivaQuestions || [],
      memorySkeleton: exp.memorySkeleton || [],
      algorithm: exp.algorithm || [],
      commonMistakes: exp.commonMistakes || [],
      hardwareComponents: exp.hardwareComponents || [],
      connectionSteps: exp.connectionSteps || [],
    }));

    const pageCount = (text.match(/--- Page/g) || []).length;
    return NextResponse.json({ experiments, pageCount });

  } catch (error) {
    console.error('Extraction error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to extract experiments' },
      { status: 500 }
    );
  }
}

async function extractTextFromPDF(arrayBuffer) {
  const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');

  const pdf = await pdfjsLib.getDocument({
    data: new Uint8Array(arrayBuffer),
    useSystemFonts: true,
  }).promise;

  let fullText = '';
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const pageText = content.items.map(item => item.str).join(' ');
    fullText += `\n--- Page ${i} ---\n${pageText}`;
  }
  return fullText;
}
