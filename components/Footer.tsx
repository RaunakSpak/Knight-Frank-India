export function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-obsidian py-16">
      <div className="luxury-shell">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div>
            <div className="inline-grid h-11 w-11 place-items-center border border-champagne/70 text-[12px] font-semibold tracking-[0.32em] text-champagne">
              KF
            </div>
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/56">
              A premium reimagining of Knight Frank India for discreet advisory, curated search, research-led confidence, and property storytelling.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.28em] text-white">Contact</h3>
            <div className="mt-5 space-y-3 text-sm text-white/56">
              <p>+91 22 0000 0000</p>
              <p>india@knightfrank.example</p>
              <p>Mumbai, Delhi NCR, Bengaluru</p>
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.28em] text-white">Social</h3>
            <div className="mt-5 space-y-3 text-sm text-white/56">
              <a href="#" className="block transition hover:text-champagne">Instagram</a>
              <a href="#" className="block transition hover:text-champagne">LinkedIn</a>
              <a href="#" className="block transition hover:text-champagne">YouTube</a>
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.28em] text-white">My Knight Frank</h3>
            <p className="mt-5 text-sm leading-7 text-white/56">Receive private residential, commercial, and research updates before the wider market.</p>
            <a
              href="#recommend"
              className="mt-6 inline-flex h-12 items-center border border-champagne/70 px-5 text-xs uppercase tracking-[0.24em] text-champagne transition hover:bg-champagne hover:text-obsidian"
            >
              Get Exclusive Listings
            </a>
          </div>
        </div>
        <div className="mt-14 h-px w-full bg-white/10" />
        <p className="mt-7 text-xs uppercase tracking-[0.22em] text-white/34">Copyright 2026 Knight Frank India demo. Built for premium property conversion.</p>
      </div>
    </footer>
  );
}
