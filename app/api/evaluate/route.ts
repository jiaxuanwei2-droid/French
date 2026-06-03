import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // Secured in Vercel Environment Variables
});

export async function POST(req: Request) {
  try {
    const { introduction, developpement1, developpement2, conclusion } = await req.json();
    
    // Combine full text for comprehensive analysis
    const fullEssay = `
      [INTRODUCTION]
      ${introduction}
      
      [DÉVELOPPEMENT 1]
      ${developpement1}
      
      [DÉVELOPPEMENT 2]
      ${developpement2}
      
      [CONCLUSION]
      ${conclusion}
    `;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o', // Optimized for bilingual analytical marking
      messages: [
        {
          role: 'system',
          content: `You are an expert examiner for the Quebec CEGEP Épreuve uniforme de français (EUF). 
          Grade the following 900-word dissertation critique strictly based on Criteria A/B (Content/Argumentation), Critère C (Structure), and Critères D/E/F (Language/Syntax).
          Output the response in raw JSON format with the following keys: 
          { "criteriaAB": { "score": "A-E", "feedback": "..." }, "criteriaC": { "score": "A-E", "feedback": "..." }, "criteriaDEF": { "status": "PASS/FAIL", "errorsFound": 0, "feedback": "..." }, "overallVerdict": "SUCCÈS/ÉCHEC" }`
        },
        {
          role: 'user',
          content: fullEssay
        }
      ],
      response_format: { type: "json_object" }
    });

    return NextResponse.json(JSON.parse(response.choices[0].message.content || '{}'));
  } catch (error) {
    console.error('Evaluation error:', error);
    return NextResponse.json({ error: 'Failed to evaluate essay' }, { status: 500 });
  }
}
