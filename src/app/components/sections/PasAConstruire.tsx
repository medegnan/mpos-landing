"use client";
import Icone from "../Icone";

export function PasAConstruire() {
  const items = [
    { titre: "Pas de SaaS Ã  dÃ©velopper.", phrase: "Le logiciel existe. Il tourne. Il se met Ã  jour tout seul." },
    { titre: "Pas de mÃ©thodologie Ã  Ã©crire.", phrase: "Les 12 fonctions, leurs protocoles, leurs livrables sont dÃ©jÃ  rÃ©digÃ©s." },
    { titre: "Pas de contrats Ã  rÃ©diger.", phrase: "Vous gardez votre marque, vos clients, vos honoraires. Vos contrats aussi." },
    { titre: "Pas de maintenance.", phrase: "HÃ©bergement, sauvegardes, sÃ©curitÃ©, mises Ã  jour â Ã  notre charge." }
  ];
  return (
    <section className="py-16 md:py-24 bg-[var(--color-mc-fond-pur)]">
      <div className="mc-conteneur">
        <div className="max-w-2xl">
          <div className="mc-trait-or mb-4" />
          <p className="mc-section-sous">Ce que vous n&apos;avez pas Ã  construire</p>
          <h2 className="mt-3 mc-section-titre">Quatre chantiers que vous ne faites plus.</h2>
        </div>
        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((it) => (
            <div key={it.titre} className="flex items-start gap-4 p-5 rounded-[var(--radius-mc-md)] bg-[var(--color-mc-fond-grege)]">
              <div className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-[var(--color-mc-or)] text-[var(--color-mc-navy)]"><Icone nom="coche" taille={20} trait={2.5} /></div>
              <div>
                <h3 className="font-semibold text-[1.0625rem] text-[var(--color-mc-navy)]">{it.titre}</h3>
                <p className="mt-1 text-[14.5px] leading-relaxed text-[var(--color-mc-texte-doux)]">{it.phrase}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
