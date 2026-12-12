import Icone, { Logo } from "./Icone";

export function ChromePublic() {
  return (
    <header className="mc-chrome-public">
      <div className="mc-conteneur flex items-center justify-between h-16">
        <a href="/" aria-label="MPOS" className="shrink-0"><Logo /></a>
        <nav className="hidden md:flex items-center gap-7 text-[15px] text-[var(--color-mc-texte-doux)]">
          <a href="/#fonctions" className="hover:text-[var(--color-mc-navy)] transition-colors">12 fonctions</a>
          <a href="/#formules" className="hover:text-[var(--color-mc-navy)] transition-colors">Formules</a>
          <a href="/#faq" className="hover:text-[var(--color-mc-navy)] transition-colors">Questions</a>
        </nav>
        <a href="/#essai" className="mc-bouton-or h-10 min-h-0 text-sm px-4 md:px-5">DÃ©marrer</a>
      </div>
    </header>
  );
}

export function PiedDePage() {
  return (
    <footer className="mc-bandeau-navy">
      <div className="mc-conteneur py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <svg width="32" height="32" viewBox="0 0 40 40" aria-hidden="true">
                <rect width="40" height="40" rx="8" fill="var(--color-mc-or)" />
                <path d="M10 28V12l10 10 10-10v16" stroke="var(--color-mc-navy)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
              <div className="flex flex-col leading-none">
                <span className="font-semibold text-[17px] text-white" style={{ fontFamily: "var(--font-mc-titre)" }}>MEDEGNAN</span>
                <span className="font-semibold tracking-[0.12em] text-[9px] uppercase text-[var(--color-mc-or-clair)] mt-0.5">MPOS</span>
              </div>
            </div>
            <p className="mt-5 text-[15px] leading-relaxed text-white/75 max-w-md">MEDEGNAN Professional Operating System â Ã©ditÃ© par MEDEGNAN CONSULTING, cabinet de stratÃ©gie, structuration, croissance et transformation. SiÃ¨ge : Cotonou, BÃ©nin.</p>
            <div className="mt-6 flex items-center gap-4">
              <a href="https://www.linkedin.com/company/medegnan-consulting" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white/70 hover:text-[var(--color-mc-or)] transition-colors"><Icone nom="linkedin" taille={22} /></a>
            </div>
          </div>
          <div>
            <div className="mc-trait-or mb-4" />
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--color-mc-or-clair)] mb-4">Produit</h3>
            <ul className="space-y-2.5 text-[15px] text-white/80">
              <li><a href="/#fonctions" className="hover:text-[var(--color-mc-or)] transition-colors">Les 12 fonctions</a></li>
              <li><a href="/#formules" className="hover:text-[var(--color-mc-or)] transition-colors">Formules</a></li>
              <li><a href="/#faq" className="hover:text-[var(--color-mc-or)] transition-colors">Questions</a></li>
              <li><a href="/#essai" className="hover:text-[var(--color-mc-or)] transition-colors">DÃ©marrer un essai</a></li>
            </ul>
          </div>
          <div>
            <div className="mc-trait-or mb-4" />
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--color-mc-or-clair)] mb-4">Cabinet</h3>
            <ul className="space-y-2.5 text-[15px] text-white/80">
              <li><a href="https://medegnan.com" className="hover:text-[var(--color-mc-or)] transition-colors">MEDEGNAN Consulting</a></li>
              <li><a href="mailto:contact@medegnan.com" className="hover:text-[var(--color-mc-or)] transition-colors">Nous contacter</a></li>
              <li><a href="/mentions-legales" className="hover:text-[var(--color-mc-or)] transition-colors">Mentions lÃ©gales</a></li>
              <li><a href="/cgu" className="hover:text-[var(--color-mc-or)] transition-colors">CGU</a></li>
              <li><a href="/confidentialite" className="hover:text-[var(--color-mc-or)] transition-colors">ConfidentialitÃ©</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[13px] text-white/60">
          <span>Â© {new Date().getFullYear()} MEDEGNAN CONSULTING. Tous droits rÃ©servÃ©s.</span>
          <span className="flex items-center gap-2"><Icone nom="monde" taille={14} />Afrique francophone Â· Cotonou, BÃ©nin</span>
        </div>
      </div>
    </footer>
  );
}
