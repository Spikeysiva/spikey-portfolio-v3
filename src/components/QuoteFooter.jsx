export default function QuoteFooter() {
  return (
    <footer style={{ marginTop: 24 }}>
      {/* Quote strip — #F3ECDA cream */}
      <div style={{
        background: '#F3ECDA', color: '#101218',
        borderRadius: 18, padding: '18px 28px',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', gap: 16, flexWrap: 'wrap',
        boxShadow: '0 18px 40px rgba(0,0,0,.5),inset 0 2px 0 rgba(255,255,255,.6)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{
            fontFamily: 'Georgia,serif', fontSize: '2.8rem',
            lineHeight: .7, fontWeight: 900, color: '#101218', flexShrink: 0,
          }}>"</span>
          <span style={{ fontSize: '.84rem', fontStyle: 'italic', fontWeight: 600, color: 'rgba(16,18,24,.82)' }}>
            "Every design has a story, even if not all of it can be read."
          </span>
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          fontFamily: "'Silkscreen',monospace",
          fontSize: '.92rem', fontWeight: 700, color: '#101218',
        }}>
          {/* Orange rule line */}
          <span style={{ display: 'inline-block', width: 48, height: 2, background: '#FF6B1A', borderRadius: 2 }} />
          SPIKEY®
        </div>
      </div>

      {/* Copyright */}
      <p style={{
        textAlign: 'center', marginTop: 16,
        fontFamily: "'JetBrains Mono',monospace",
        fontSize: '.6rem', letterSpacing: '.08em', color: '#8A95A8',
      }}>
        © {new Date().getFullYear()} SPIKEY® — CHENNAI, INDIA — ALL PIXELS RESERVED
      </p>
    </footer>
  );
}
