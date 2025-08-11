'use client';

import Link from 'next/link';

const styles = {
  wrap: {maxWidth:1080, margin:'0 auto', padding:'0 20px'},
  header: {position:'sticky',top:0, backdropFilter:'saturate(120%) blur(8px)', borderBottom:'1px solid rgba(255,255,255,.08)', background:'rgba(7,11,20,.6)'},
  nav: {display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 0'},
  btn: {display:'inline-flex', alignItems:'center', gap:10, padding:'12px 16px', borderRadius:999, border:'1px solid rgba(255,255,255,.1)', background:'linear-gradient(135deg,#7dd3fc,#a78bfa)', color:'#061018', fontWeight:800},
  alt: {background:'transparent', color:'#f2f5fb'},
  hero: {display:'grid', gridTemplateColumns:'1.1fr .9fr', gap:20, padding:'64px 0 24px'},
  pill: {display:'inline-flex', alignItems:'center', gap:8, padding:'6px 10px', color:'#a8b1c7', border:'1px solid rgba(255,255,255,.08)', borderRadius:999, fontWeight:700},
  panel: {background:'#0c1222', border:'1px solid rgba(255,255,255,.08)', borderRadius:18, padding:16},
  grid2: {display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginTop:24},
  grid3: {display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:16, marginTop:16}
};

export default function Home(){
  return (
    <main id="top">
      <header style={styles.header}>
        <div style={styles.wrap} className="wrap">
          <div style={styles.nav}>
            <div style={{fontWeight:900, letterSpacing:.3}}>Moot <span style={{background:'linear-gradient(90deg,#7dd3fc,#a78bfa)', WebkitBackgroundClip:'text', color:'transparent'}}>AI</span></div>
            <nav style={{display:'flex', gap:12, alignItems:'center'}}>
              <a href="#why" style={{padding:'6px 10px', borderRadius:10}}>Why</a>
              <a href="#demo" style={{padding:'6px 10px', borderRadius:10}}>Demo</a>
              <Link href="/room" style={{...styles.btn}}>Open Prototype</Link>
            </nav>
          </div>
        </div>
      </header>
      <section style={{position:'relative', overflow:'hidden'}}>
        <div style={{position:'absolute', inset:'-30% -10% auto -10%', height:'80vh', filter:'blur(60px)', opacity:.35, pointerEvents:'none',
          background:'radial-gradient(700px 350px at 20% 30%, rgba(125,211,252,.28), transparent 60%), radial-gradient(640px 340px at 80% 20%, rgba(167,139,250,.25), transparent 60%), radial-gradient(860px 460px at 50% 80%, rgba(56,189,248,.22), transparent 60%)'}}></div>
        <div style={styles.wrap}>
          <div style={styles.hero}>
            <div>
              <span style={styles.pill}>AI coach • Real-time feedback • In the browser</span>
              <h1 style={{fontSize:'clamp(2rem,5vw,3.4rem)', lineHeight:1.08, margin:'8px 0 12px'}}>The AI coach for moot court.</h1>
              <p style={{color:'#a8b1c7', fontSize:18}}>Click “Open Prototype” to try a simple round: capture your speech with the browser, then get rubric-aligned feedback from the AI coach.</p>
              <div style={{display:'flex', gap:12, marginTop:16, flexWrap:'wrap'}}>
                <Link href="/room" style={styles.btn}>Open Prototype</Link>
                <a href="#demo" style={{...styles.btn, ...styles.alt, borderColor:'rgba(255,255,255,.12)'}}>Watch a 60-sec demo</a>
              </div>
              <div style={{display:'flex', gap:10, marginTop:16, flexWrap:'wrap'}}>
                <span style={styles.pill}>Instant transcripts</span>
                <span style={styles.pill}>Rubric scoring</span>
                <span style={styles.pill}>Argument maps</span>
                <span style={styles.pill}>Privacy-first</span>
              </div>
            </div>
            <div style={styles.panel} aria-label="AI feedback preview">
              <div style={{...styles.panel, background:'rgba(0,0,0,.1)'}}>
                <p style={{margin:0}}><strong>Clarity</strong> • “Opening establishes standing, but the relief sought is vague. State the injunctive standard early.”</p>
              </div>
              <div style={{...styles.panel, marginTop:8, background:'rgba(0,0,0,.1)'}}>
                <p style={{margin:0}}><strong>Authority</strong> • “Cite the controlling case for intermediate scrutiny to pre-empt bench concerns.”</p>
              </div>
              <div style={{...styles.panel, marginTop:8, background:'rgba(0,0,0,.1)'}}>
                <p style={{margin:0}}><strong>Delivery</strong> • “Answer first, then bridge. ‘Yes, Your Honor—under Turner…’”</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="why" style={{padding:'48px 0'}}>
        <div style={styles.wrap}>
          <h2>Why programs choose Moot AI</h2>
          <div style={styles.grid3}>
            <div style={styles.panel}><h3>Real-time coaching</h3><p>Nudges during/after rounds—grounded in your rubric.</p></div>
            <div style={styles.panel}><h3>From talk to takeaways</h3><p>Transcripts with highlights and a one-page brief.</p></div>
            <div style={styles.panel}><h3>Fair, repeatable scoring</h3><p>Consistent rubric scoring with clear criteria.</p></div>
          </div>
        </div>
      </section>
      <footer style={{borderTop:'1px solid rgba(255,255,255,.08)', padding:'24px 0', color:'#a8b1c7'}}>
        <div style={styles.wrap}>© {new Date().getFullYear()} Moot AI</div>
      </footer>
    </main>
  );
}
