export default function QuoteFooter() {
  return (
    <footer style={{ marginTop: 'clamp(1rem,2.5vw,2rem)' }}>
      <p style={{
        textAlign: 'center',
        fontFamily: "'JetBrains Mono',monospace",
        fontSize: 'clamp(.55rem,.8vw,.65rem)',
        letterSpacing: '.08em',
        color: '#8A95A8',
      }}>
        © {new Date().getFullYear()} SPIKEY® — CHENNAI, INDIA — ALL PIXELS RESERVED
      </p>
    </footer>
  );
}
