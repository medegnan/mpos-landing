"use client";
import Icone from "../Icone";

export function Formules() {
  const formules = [
    { parcours: "Parcours A Â· Licence RÃ©seau MEDEGNAN", nom: "SpÃ©cialiste", prix: "350 000", recurrent: "50 000 Ã  90 000 FCFA / mois", pour: "Pour qui veut porter la marque MEDEGNAN sur une fonction spÃ©cialisÃ©e.", inclus: ["AccÃ¨s MPOS complet", "Marque MEDEGNAN Ã  porter", "Certification AcadÃ©mie", "Dispatcher qui amÃ¨ne des clients", "Label MEDEGNAN VERIFIED"], recommande: false, ctaLabel: "Candidater Ã  la licence" },
    { parcours: "Parcours A Â· Licence RÃ©seau MEDEGNAN", nom: "Expert Global", prix: "750 000", recurrent: "150 000 FCFA / mois", pour: "Pour qui veut toutes les fonctions sous la marque MEDEGNAN.", inclus: ["Les 12 fonctions ouvertes", "Marque MEDEGNAN Ã  porter", "Certification AcadÃ©mie complÃ¨te", "Dispatcher prioritÃ© haute", "Label MEDEGNAN VERIFIED"], recommande: true, ctaLabel: "Candidater Ã  la licence" },
    { parcours: "Parcours B Â· Abonnement MPOS externe", nom: "MPOS Enterprise", prix: "300 000", recurrent: "150 000 FCFA / mois", pour: "Pour cabinet qui conserve sa propre marque.", inclus: ["10 utilisateurs inclus (+20 000 / 5 suivants)", "2 500 crÃ©dits IA / mois", "Support prioritaire", "Votre marque, vos clients, vos honoraires", "Â« Produit avec MEDEGNAN CORE Â» en mention lÃ©gale"], recommande: false, ctaLabel: "DÃ©marrer l'essai 14 jours" }
  ];
  return (
    <section id="formules" className="py-16 md:py-24 bg-[var(--color-mc-fond-grege)]">
      <div className="mc-conteneur">
        <div className="max-w-2xl">
          <div className="mc-trait-or mb-4" />
          <p className="mc-section-sous">Deux parcours, trois formules</p>
          <h2 className="mt-3 mc-section-titre">Vous portez la marque MEDEGNAN, ou vous gardez la vÃ´tre.</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-[var(--color-mc-texte-doux)]">Deux Ã©conomies diffÃ©rentes. Vous choisissez celle qui correspond Ã  votre cabinet, Ã  vos clients, Ã  votre ambition.</p>
        </div>
        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {formules.map((f) => (
            <div key={f.nom} className={`mc-tuile flex flex-col ${f.recommande ? "mc-tuile-recommande" : ""}`} style={{ background: "var(--color-mc-fond-pur)" }}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-mc-or-fonce)]">{f.parcours}</p>
              <h3 className="mt-2 text-[1.5rem] font-semibold text-[var(--color-mc-navy)]" style={{ fontFamily: "var(--font-mc-titre)" }}>{f.nom}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--color-mc-texte-doux)]">{f.pour}</p>
              <div className="mt-5 pb-5 border-b border-[var(--color-mc-ligne)]">
                <div className="flex items-baseline gap-1.5"><span className="mc-chiffre-valeur-sm">{f.prix}</span><span className="text-[13px] font-medium text-[var(--color-mc-texte-doux)]">FCFA</span></div>
                <p className="mt-1 text-[12.5px] text-[var(--color-mc-texte-mute)]">Ã  l&apos;entrÃ©e</p>
                <p className="mt-3 text-[14px] font-medium text-[var(--color-mc-navy)]">puis {f.recurrent}</p>
              </div>
              <ul className="mt-5 space-y-2.5 flex-1">
                {f.inclus.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[14px] text-[var(--color-mc-texte)]"><span className="shrink-0 mt-1 text-[var(--color-mc-or-fonce)]"><Icone nom="coche" taille={16} trait={2} /></span><span>{item}</span></li>
                ))}
              </ul>
              <a href="#essai" className={`mt-7 ${f.recommande ? "mc-bouton-or" : "mc-bouton-navy-ligne"} w-full`}>{f.ctaLabel}</a>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center text-[13.5px] text-[var(--color-mc-texte-mute)]">Prix hors taxes, en francs CFA Â· Paiement Mobile Money (CinetPay) en UEMOA/CEMAC, carte bancaire (Stripe) hors zone.</div>
      </div>
    </section>
  );
}
