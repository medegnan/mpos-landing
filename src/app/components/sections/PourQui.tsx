"use client";
import Icone from "../Icone";

export function PourQui() {
  const profils = [
    { titre: "Cabinet de conseil", phrase: "Vous vendez du conseil. Vous voulez passer Ã  l'Ã©chelle sans monter une armÃ©e de consultants.", icone: "F01" },
    { titre: "Professions rÃ©glementÃ©es", phrase: "Expert-comptable, avocat, notaire, architecte : vous ajoutez des produits Ã  votre offre, sans sortir de votre dÃ©ontologie.", icone: "F07" },
    { titre: "Consultant indÃ©pendant", phrase: "Vous travaillez seul. Vous voulez l'arsenal d'un grand cabinet, pour un prix de solo.", icone: "F10" }
  ];
  return (
    <section className="py-16 md:py-24 bg-[var(--color-mc-fond-pur)]">
      <div className="mc-conteneur">
        <div className="max-w-2xl">
          <div className="mc-trait-or mb-4" />
          <p className="mc-section-sous">Pour qui</p>
          <h2 className="mt-3 mc-section-titre">Trois mÃ©tiers, une plateforme.</h2>
        </div>
        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          {profils.map((p) => (
            <div key={p.titre} className="mc-tuile flex flex-col">
              <div className="w-14 h-14 rounded-[var(--radius-mc-md)] flex items-center justify-center bg-[var(--color-mc-fond-grege)] text-[var(--color-mc-navy)]"><Icone nom={p.icone} taille={32} /></div>
              <h3 className="mt-5 font-semibold text-[1.125rem] text-[var(--color-mc-navy)]">{p.titre}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-mc-texte-doux)]">{p.phrase}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
