import { BUSINESS } from '../data/business';

export function Footer() {
  return (
    <footer className="bg-[#0F1F33] text-white border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10 border-b border-white/10">
          <div>
            <p className="font-display text-xl font-bold tracking-tight text-white">
              {BUSINESS.name}
            </p>
            <p className="mt-2 text-sm text-white/70">{BUSINESS.fullAddress}</p>
            <p className="mt-1 text-xs font-mono tabular-nums text-white/60">
              {BUSINESS.licenseLabel}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:gap-14 gap-8 text-sm">
            <div>
              <p className="text-xs font-medium text-white/55 mb-3">Navigation</p>
              <ul className="space-y-2 text-white/80">
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#service-area" className="hover:text-white transition-colors">
                    Service Area
                  </a>
                </li>
                <li>
                  <a href="#process" className="hover:text-white transition-colors">
                    Process
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium text-white/55 mb-3">Direct Contact</p>
              <ul className="space-y-2 text-white/80">
                <li>
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-mono tabular-nums hover:text-white transition-colors"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS.emailHref}
                    className="hover:text-white transition-colors break-all"
                  >
                    {BUSINESS.email}
                  </a>
                </li>
                <li className="text-white/65 text-xs pt-1">Mon–Fri 8–5 · Sat 8–2 CT</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/55">
          <p>© 2026 {BUSINESS.name}. All rights reserved.</p>
          <p>Serving New Waverly, Willis, Conroe, Montgomery &amp; Huntsville, Texas</p>
        </div>
      </div>
    </footer>
  );
}
