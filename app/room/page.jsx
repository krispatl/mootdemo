'use client';

import { useEffect, useRef, useState } from 'react';

export default function Room(){
  const [support, setSupport] = useState(true);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [feedback, setFeedback] = useState(null);
  const recogRef = useRef(null);

  useEffect(()=>{
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if(!SR){ setSupport(false); return; }
    const recog = new SR();
    recog.continuous = true;
    recog.interimResults = true;
    recog.lang = 'en-US';
    recog.onresult = (e)=>{
      let txt = '';
      for(let i = e.resultIndex; i < e.results.length; i++){
        txt += e.results[i][0].transcript;
        if(e.results[i].isFinal) txt += ' ';
      }
      setTranscript(prev => (prev + ' ' + txt).trim());
    };
    recog.onend = ()=> setListening(false);
    recogRef.current = recog;
    return ()=> recog.stop();
  }, []);

  async function start(){
    if(!recogRef.current) return;
    setTranscript('');
    setFeedback(null);
    try{
      recogRef.current.start();
      setListening(true);
    }catch(e){
      console.error(e);
    }
  }

  function stop(){
    recogRef.current?.stop();
    setListening(false);
  }

  async function score(){
    if(!transcript.trim()) return;
    setFeedback({ loading:true });
    try{
      const res = await fetch('/api/coach', {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({
          transcript,
          rubric: {
            clarity: 0.25,
            structure: 0.25,
            authority: 0.25,
            delivery: 0.25
          }
        })
      });
      const data = await res.json();
      setFeedback(data);
    }catch(e){
      console.error(e);
      setFeedback({ error:'Request failed. See console.' });
    }
  }

  const panel = {
    background:'#0c1222', border:'1px solid rgba(255,255,255,.08)', borderRadius:18, padding:16
  };

  return (
    <main style={{maxWidth:1080, margin:'0 auto', padding:'20px'}}>
      <h1>Moot AI — Prototype Room</h1>
      {!support && <p style={{color:'#fca5a5'}}>Your browser doesn’t support the Web Speech API. Try Chrome.</p>}

      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16}}>
        <section style={panel}>
          <h3>1) Capture your oral argument</h3>
          <p>Use your mic. Speak naturally. When done, click Stop.</p>
          <div style={{display:'flex', gap:12, flexWrap:'wrap'}}>
            <button onClick={start} disabled={!support || listening} style={{padding:'10px 14px', borderRadius:12, fontWeight:800}}>Start</button>
            <button onClick={stop} disabled={!listening} style={{padding:'10px 14px', borderRadius:12}}>Stop</button>
            <button onClick={()=>setTranscript('')} style={{padding:'10px 14px', borderRadius:12}}>Clear</button>
          </div>
          <textarea value={transcript} onChange={e=>setTranscript(e.target.value)} placeholder="Transcript will appear here..." rows={12} style={{width:'100%', marginTop:12, background:'transparent', color:'#f2f5fb', border:'1px solid rgba(255,255,255,.12)', borderRadius:12, padding:10}} />
        </section>

        <section style={panel}>
          <h3>2) Get AI coach feedback</h3>
          <p>Scores across clarity, structure, authority, delivery + targeted suggestions.</p>
          <div style={{display:'flex', gap:12, flexWrap:'wrap'}}>
            <button onClick={score} disabled={!transcript.trim()} style={{padding:'10px 14px', borderRadius:12, fontWeight:800}}>Score Transcript</button>
          </div>

          {feedback?.loading && <p style={{opacity:.7, marginTop:12}}>Scoring...</p>}
          {feedback?.error && <p style={{color:'#fca5a5', marginTop:12}}>{feedback.error}</p>}
          {feedback && !feedback.loading && !feedback.error && (
            <div style={{marginTop:12}}>
              <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10}}>
                {['clarity','structure','authority','delivery'].map(k=> (
                  <div key={k} style={{border:'1px dashed rgba(255,255,255,.12)', borderRadius:12, padding:10}}>
                    <div style={{fontSize:12, color:'#a8b1c7'}}>{k.toUpperCase()}</div>
                    <div style={{fontSize:22, fontWeight:900}}>{Math.round((feedback.scores?.[k] ?? 0)*100)}%</div>
                  </div>
                ))}
              </div>
              <div style={{marginTop:12, border:'1px solid rgba(255,255,255,.12)', borderRadius:12, padding:12}}>
                <h4 style={{margin:'4px 0 8px'}}>Suggestions</h4>
                <ul>
                  {feedback.suggestions?.map((s,i)=> <li key={i} style={{marginBottom:6}}>{s}</li>)}
                </ul>
              </div>
            </div>
          )}
        </section>
      </div>
      <p style={{opacity:.7, marginTop:12}}>Tip: If no API key is configured, the backend returns heuristic scores so the demo still works.</p>
    </main>
  );
}
