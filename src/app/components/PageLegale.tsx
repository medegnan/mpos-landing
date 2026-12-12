import Link from "next/link";
import { ChromePublic, PiedDePage } from "./Chrome";

export function PageLegale({ titre, kicker, miseAJour, children }: { titre: string; kicker: string; miseAJour: string; children: React.ReactNode }) {
  return (
    <>
      <ChromePublic />
      <main>
        <section className="bg-[var(--color-mc-fond)] py-12 md:py-20">
          <div className="mc-conteneur max-w-3xl">
            <Link href="/" className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[var(--color-mc-or-fonce)] hover:text-[var(--color-mc-navy)] transition-colors mb-6">â Retour Ã  mpos.medegnan.com</Link>
            <div className="mc-trait-or mb-4" />
            <p className="mc-couverture-kicker">{kicker}</p>
            <h1 className="mt-3 mc-couverture-titre">{titre}</h1>
            <p className="mt-4 text-[14px] text-[var(--color-mc-texte-mute)]">DerniÃ¨re mise Ã  jour : {miseAJour}</p>
          </div>
        </section>
        <section className="bg-[var(--color-mc-fond-pur)] py-12 md:py-16">
          <div className="mc-conteneur max-w-3xl">
            <article className="mc-texte-legal space-y-5 text-[15.5px] leading-[1.7] text-[var(--color-mc-texte)]">{children}</article>
            <div className="mt-14 pt-8 border-t border-[var(--color-mc-ligne)] flex flex-col sm:flex-row gap-4 text-[14px] text-[var(--color-mc-texte-doux)]">
              <span>Questions ?</span>
              <a href="mailto:contact@medegnan.com" className="text-[var(--color-mc-navy)] font-medium hover:text-[var(--color-mc-or-fonce)] transition-colors">contact@medegnan.com</a>
            </div>
          </div>
        </section>
      </main>
      <PiedDePage />
    </>
  );
}
