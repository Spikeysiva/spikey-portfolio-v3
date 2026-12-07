export default function QuoteFooter() {
  return (
    <footer style={{ marginTop:'clamp(1.5rem,4vw,3rem)' }}>
      {/* Quote strip */}
      <div style={{
        background: '#F3ECDA', color: '#101218',
        borderRadius: 'clamp(14px,2vw,20px)',
        padding: 'clamp(14px,2.5vw,22px) clamp(16px,3vw,32px)',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', gap: 'clamp(10px,2vw,20px)',
        flexWrap: 'wrap',
        boxShadow: '0 18px 40px rgba(0,0,0,.5)',
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:'clamp(8px,1.5vw,16px)', flex:1 }}>
          <span style={{
            fontFamily:'Georgia,serif', fontSize:'clamp(1.8rem,4vw,2.8rem)',
            lineHeight:.7, fontWeight:900, color:'#101218', flexShrink:0,
          }}>"</span>
          <span style={{ fontSize:'clamp(.75rem,1.5vw,.88rem)', fontStyle:'italic', fontWeight:600, color:'rgba(16,18,24,.82)' }}>
            "Every design has a story, even if not all of it can be read."
          </span>
        </div>
        <div style={{
          display:'flex', alignItems:'center', gap:12,
          fontFamily:"'Alex Brush', cursive",
          fontSize:'clamp(1.2rem,2.5vw,1.6rem)', fontWeight:400, color:'#101218',
          flexShrink:0,
        }}>
          <span style={{ display:'inline-block', width:40, height:2, background:'#FF6B1A', borderRadius:2 }}/>
          SPIKEY®
        </div>
      </div>

      <p style={{
        textAlign:'center', marginTop:14,
        fontFamily:"'JetBrains Mono',monospace",
        fontSize:'clamp(.55rem,.8vw,.65rem)', letterSpacing:'.08em', color:'#8A95A8',
      }}>
        © {new Date().getFullYear()} SPIKEY® — CHENNAI, INDIA — ALL PIXELS RESERVED
      </p>
    </footer>
  );
}
