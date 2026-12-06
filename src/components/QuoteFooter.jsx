export default function QuoteFooter() {
  return (
    <footer className="mt-6">
      {/* Quote strip */}
      <div
        className="flex items-center justify-between gap-4 flex-wrap rounded-[18px] px-7 py-4"
        style={{
          background: '#EFE8C8', color: '#111209',
          boxShadow: '0 18px 40px rgba(0,0,0,.4),inset 0 2px 0 rgba(255,255,255,.5)',
        }}
      >
        <div className="flex items-center gap-3.5">
          <span
            className="font-serif font-black shrink-0"
            style={{ fontSize: '2.8rem', lineHeight: 0.7 }}
          >"</span>
          <span className="font-sans font-semibold italic text-[0.84rem]" style={{ maxWidth: '60ch' }}>
            "Every design has a story, even if not all of it can be read."
          </span>
        </div>
        <div className="flex items-center gap-3 font-pixel text-[0.92rem] font-bold">
          <span style={{ display: 'inline-block', width: 48, height: 1.5, background: '#111209' }} />
          SPIKEY®
        </div>
      </div>

      {/* Copyright */}
      <p className="text-center font-mono text-[0.6rem] tracking-widest mt-4" style={{ color: '#B4B88E' }}>
        © {new Date().getFullYear()} SPIKEY® — CHENNAI, INDIA — ALL PIXELS RESERVED
      </p>
    </footer>
  );
}
