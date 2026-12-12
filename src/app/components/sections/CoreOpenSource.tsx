"use client";

export function CoreOpenSource() {
  return (
    <section className="py-16 md:py-24 mc-bandeau-navy">
      <div className="mc-conteneur">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-center">
          <div>
            <div className="w-12 h-[2px] bg-[var(--color-mc-or)] mb-4" />
            <p className="mc-section-sous">Doctrine Â· Anti-enfermement</p>
            <h2 className="mt-3 mc-section-titre">La mÃ©thodologie est publique. La plateforme, elle, s&apos;abonne.</h2>
            <p className="mt-5 text-[16.5px] leading-relaxed text-white/80 max-w-xl">La doctrine MEDEGNAN â les 12 fonctions d&apos;entreprise, leurs protocoles, leurs formats de livrable â est rendue publique sous licence libre. MPOS est le socle d&apos;exÃ©cution qui la met en Åuvre : les outils, les moteurs d&apos;intelligence artificielle, le support, les mises Ã  jour.</p>
            <p className="mt-4 text-[16.5px] leading-relaxed text-white/80 max-w-xl"><span className="text-[var(--color-mc-or-clair)] font-medium">Notre position :</span> le cabinet ne vit pas de l&apos;enfermement de ses clients. Il vit de l&apos;excellence de ses outils.</p>
            <div className="mt-7 inline-flex items-center gap-2 px-4 h-[44px] rounded-full text-[13.5px] font-medium text-white/85 border border-white/20">Licence Apache 2.0 Â· libre pour tout usage</div>
          </div>
          <div className="rounded-[var(--radius-mc-xl)] p-6 text-[13px] leading-relaxed text-white/90" style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.08)" }} aria-hidden="true">
            <div className="flex items-center gap-1.5 mb-4 opacity-70">
              <span className="w-3 h-3 rounded-full bg-red-400/70" />
              <span className="w-3 h-3 rounded-full bg-amber-400/70" />
              <span className="w-3 h-3 rounded-full bg-emerald-400/70" />
              <span className="ml-3 text-[11px] text-white/70">doctrine publique MEDEGNAN</span>
            </div>
            <div className="space-y-1 font-mono">
              <div><span className="text-[var(--color-mc-or-clair)]">medegnan â doctrine CORE</span></div>
              <div className="pl-4"><span className="text-white/60">ââ </span>12 fonctions outillÃ©es</div>
              <div className="pl-4"><span className="text-white/60">ââ </span>Protocoles par mÃ©tier</div>
              <div className="pl-4"><span className="text-white/60">ââ </span>Formats de livrable</div>
              <div className="pl-4"><span className="text-white/60">ââ </span>Typologies des missions</div>
              <div className="pl-4"><span className="text-white/60">ââ </span>Licence Apache 2.0</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
