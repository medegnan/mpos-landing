"use client";

export function CommentCaMarche() {
  const etapes = [
    { n: "1", titre: "Vous souscrivez.", phrase: "Choisissez votre formule, signez en ligne, payez en Mobile Money (CinetPay) ou carte bancaire." },
    { n: "2", titre: "Vous êtes paramétré.", phrase: "Votre cabinet est installé sur MPOS en moins de 48 heures — utilisateurs, modèles, protocoles." },
    { n: "3", titre: "Vous délivrez.", phrase: "Dès le premier client, MPOS vous donne les outils, les protocoles, l'intelligence artificielle du cabinet." }
  ];
  return (
    <section id="comment" className="py-16 md:py-24 bg-[var(--color-mc-fond-pur)]">
      <div className="mc-conteneur">
        <div className="max-w-2xl">
          <div className="mc-trait-or mb-4" />
          <p className="mc-section-sous">Comment ça marche</p>
          <h2 className="mt-3 mc-section-titre">Trois pas. Deux jours. Un cabinet opérationnel.</h2>
        </div>
        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {etapes.map((e) => (
            <div key={e.n} className="relative">
              <span className="mc-chiffre-valeur-md block">{e.n}</span>
              <h3 className="mt-3 font-semibold text-[1.25rem] text-[var(--color-mc-navy)]">{e.titre}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-[var(--color-mc-texte-doux)]">{e.phrase}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
