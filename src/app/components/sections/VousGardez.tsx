"use client";

export function VousGardez() {
  const items = [
    { titre: "Votre marque (ou MEDEGNAN, au choix).", phrase: "Parcours B : votre marque. Parcours A : la marque MEDEGNAN, explicitement portée, par choix." },
    { titre: "Vos clients.", phrase: "Contrat direct Client ↔ Cabinet. MEDEGNAN n'est jamais partie à votre contrat." },
    { titre: "Vos honoraires.", phrase: "Zéro commission MEDEGNAN sur ce que vous facturez à vos clients." },
    { titre: "Votre responsabilité professionnelle.", phrase: "Notamment pour les professions réglementées : votre déontologie reste la vôtre." }
  ];
  return (
    <section className="py-16 md:py-24 bg-[var(--color-mc-fond-grege)]">
      <div className="mc-conteneur">
        <div className="max-w-2xl">
          <div className="mc-trait-or mb-4" />
          <p className="mc-section-sous">Ce que vous gardez ?</p>
          <h2 className="mt-3 mc-section-titre">La plateforme vous équipe. Elle ne vous absorbe pas.</h2>
        </div>
        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((it) => (
            <div key={it.titre} className="mc-tuile" style={{ background: "var(--color-mc-fond-pur)" }}>
              <h3 className="font-semibold text-[1.0625rem] text-[var(--color-mc-navy)]">{it.titre}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-[var(--color-mc-texte-doux)]">{it.phrase}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
