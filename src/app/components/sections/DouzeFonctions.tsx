"use client";
import Icone from "../Icone";

const FONCTIONS = [
  { code: "F01", titre: "UnitÃ© professionnelle", phrase: "StratÃ©gie, gouvernance, direction gÃ©nÃ©rale." },
  { code: "F02", titre: "Marketing et communication", phrase: "Positionnement, contenu, acquisition, marque." },
  { code: "F03", titre: "Commercial", phrase: "Prospection, conversion, fidÃ©lisation." },
  { code: "F04", titre: "Approvisionnement et achats", phrase: "Sourcing, nÃ©gociation, chasse aux fuites cash." },
  { code: "F05", titre: "Logistique et stock", phrase: "Flux, entrepÃ´t, STOCK FONDANT, dernier kilomÃ¨tre." },
  { code: "F06", titre: "Production", phrase: "ProcÃ©dÃ©, cadence, qualitÃ© en ligne." },
  { code: "F07", titre: "QualitÃ©", phrase: "Standards, conformitÃ©, audit." },
  { code: "F08", titre: "Finance et comptabilitÃ©", phrase: "Comptes, trÃ©sorerie, financement." },
  { code: "F09", titre: "Information et donnÃ©es", phrase: "SystÃ¨me d'information, rÃ©fÃ©rentiel, protection." },
  { code: "F10", titre: "Ressources humaines", phrase: "Recrutement, paie, dÃ©veloppement." },
  { code: "F11", titre: "Pilotage et contrÃ´le", phrase: "Indicateurs, tableaux de bord, contrÃ´le interne." },
  { code: "F12", titre: "Innovation et partenariats", phrase: "CANEVAS, ALCHIMIA CAPITALIS, alliances." }
];

export function DouzeFonctions() {
  return (
    <section id="fonctions" className="py-16 md:py-24 bg-[var(--color-mc-fond-grege)]">
      <div className="mc-conteneur">
        <div className="max-w-2xl">
          <div className="mc-trait-or mb-4" />
          <p className="mc-section-sous">Le cÅur</p>
          <h2 className="mt-3 mc-section-titre">Les 12 fonctions d&apos;une entreprise. Toutes outillÃ©es.</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-[var(--color-mc-texte-doux)]">Chaque fonction porte ses prestations, ses protocoles, ses livrables et son moteur d&apos;intelligence artificielle. Vous actionnez, vous dÃ©livrez.</p>
        </div>
        <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FONCTIONS.map((f) => (
            <div key={f.code} className="mc-tuile flex items-start gap-4" style={{ background: "var(--color-mc-fond-pur)" }}>
              <div className="shrink-0 w-12 h-12 rounded-[var(--radius-mc-sm)] flex items-center justify-center bg-[var(--color-mc-navy)]/5 text-[var(--color-mc-navy)]"><Icone nom={f.code} taille={26} /></div>
              <div>
                <span className="text-[11px] font-semibold tracking-[0.1em] text-[var(--color-mc-or-fonce)]">{f.code}</span>
                <h3 className="mt-0.5 font-semibold text-[1rem] text-[var(--color-mc-navy)]">{f.titre}</h3>
                <p className="mt-1 text-[14px] leading-snug text-[var(--color-mc-texte-doux)]">{f.phrase}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
