import { NextResponse } from 'next/server';

export const runtime = 'edge';

function heuristicScore(text){
  const len = (text||'').split(/\s+/).length;
  const hasCase = /(v\.|vs\.|v\s)/i.test(text);
  const hasSignals = /(therefore|however|thus|because|under|pursuant)/i.test(text);
  const clarity = Math.min(1, Math.max(0.2, len/200));
  const structure = hasSignals ? 0.7 : 0.45;
  const authority = hasCase ? 0.7 : 0.4;
  const delivery = Math.min(0.9, 0.3 + (len>80?0.3:0) + (hasSignals?0.2:0));
  return { clarity, structure, authority, delivery };
}

export async function POST(req){
  const body = await req.json();
  const { transcript = '', rubric } = body || {};
  const key = process.env.OPENAI_API_KEY;

  if(!key){
    // Heuristic fallback so demo works without API key
    const scores = heuristicScore(transcript);
    const suggestions = [
      'State the relief and standard up front.',
      'Bridge answers back to your theme in one sentence.',
      'Anchor each claim with an authority (case or statute).',
      'Use transitions: “Because… therefore… under…”'
    ];
    return NextResponse.json({ mode:'heuristic', scores, suggestions });
  }

  // With API key: ask for scores 0..1 and 3 actionable suggestions
  try{
    const prompt = `You are an experienced moot court coach. Score the following transcript on clarity, structure, authority, and delivery as numbers between 0 and 1, and return 3 short suggestions. Respond as strict JSON with fields: scores{{clarity,structure,authority,delivery}}, suggestions[string[3]]. Transcript:\n\n${transcript}`;
    const r = await fetch('https://api.openai.com/v1/responses', {
      method:'POST',
      headers:{
        'Authorization': `Bearer ${key}`,
        'Content-Type':'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        input: prompt,
        response_format: { type: 'json_object' }
      })
    });
    const data = await r.json();
    let parsed;
    try{
      parsed = JSON.parse(data.output[0].content[0].text);
    }catch(e){
      // fallback if not strict
      parsed = { scores: heuristicScore(transcript), suggestions: ['Be more concise.','Cite controlling authority.','Answer then bridge.'] };
    }
    return NextResponse.json({ mode:'openai', ...parsed });
  }catch(e){
    return NextResponse.json({ error: 'OpenAI request failed', detail: String(e) }, { status: 500 });
  }
}
