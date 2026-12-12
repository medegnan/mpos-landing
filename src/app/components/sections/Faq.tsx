"use client";
import { useState } from "react";
import Icone from "../Icone";

export function Faq() {
  const questions = [
    { q: "Puis-je annuler Ã  tout moment ?", r: "Oui. PrÃ©avis de 30 jours pour les parcours payants. L'essai 14 jours s'arrÃªte sans prÃ©avis." },
    { q: "Mes donnÃ©es m'appartiennent-elles ?", r: "Oui. Export JSON et CSV Ã  tout moment, en toute autonomie." },
    { q: "Puis-je utiliser MPOS sous ma marque ?", r: "Oui, en parcours B (abonnement SaaS). En parcours A, c'est la marque MEDEGNAN qui est portÃ©e, par choix." },
    { q: "Dois-je mentionner MEDEGNAN Ã  mes clients ?", r: "Non, en parcours B. Une mention Â« Produit avec MEDEGNAN CORE Â» en mentions lÃ©gales suffit." },
    { q: "L'essai 14 jours me permet-il de facturer un client ?", r: "Non. Pendant les 14 jours, vous testez MPOS sur vos propres cas. Pour facturer un vrai client, vous passez Ã  l'abonnement. L'Audit Flash (250 000 FCFA) n'est pas un coÃ»t pour vous : c'est le premier produit que vous vendez Ã  votre prospect via MPOS. Vous encaissez, la plateforme prÃ©lÃ¨ve sa quote-part." },
    { q: "Qui s'occupe de l'hÃ©bergement et de la sÃ©curitÃ© ?", r: "L'Ãditeur (MEDEGNAN CONSULTING), via Vercel et Supabase. Sauvegardes quotidiennes, chiffrement en transit et au repos, conformitÃ© APDP BÃ©nin + UEMOA." },
    { q: "Que se passe-t-il si je rÃ©silie ?", r: "Vos donnÃ©es restent accessibles 90 jours en lecture et en export. AprÃ¨s 90 jours, elles sont effacÃ©es." },
    { q: "Comment je paie ?", r: "Mobile Money (CinetPay : Wave, Orange Money, MTN MoMo, Moov Money) en zone UEMOA/CEMAC. Carte bancaire (Stripe) hors zone." },
    { q: "Y a-t-il un engagement de durÃ©e ?", r: "12 mois reconductibles, rÃ©siliable Ã  tout moment avec 30 jours de prÃ©avis." },
    { q: "Puis-je essayer avant de signer ?", r: "Oui. 14 jours gratuits, sans carte bancaire, sans engagement." },
    { q: "Comment je commence ?", r: "Un clic sur Â« DÃ©marrer un essai Â» en bas de cette page. CrÃ©ation de votre tenant en moins d'une minute." }
  ];
  const [ouverte, setOuverte] = useState<number | null>(0);
  return (
    <section id="faq" className="py-16 md:py-24 bg-[var(--color-mc-fond-pur)]">
      <div className="mc-conteneur max-w-4xl">
        <div className="max-w-2xl">
          <div className="mc-trait-or mb-4" />
          <p className="mc-section-sous">Questions</p>
          <h2 className="mt-3 mc-section-titre">Ce qu&apos;on nous demande avant de signer.</h2>
        </div>
        <div className="mt-10 md:mt-14 divide-y divide-[var(--color-mc-ligne)] border-y border-[var(--color-mc-ligne)]">
          {questions.map((item, i) => {
            const open = ouverte === i;
            return (
              <div key={i}>
                <button onClick={() => setOuverte(open ? null : i)} className="w-full flex items-start justify-between gap-4 py-5 text-left" aria-expanded={open}>
                  <span className="text-[16.5px] font-semibold text-[var(--color-mc-navy)]">{item.q}</span>
                  <span className={`shrink-0 mt-1 text-[var(--color-mc-or-fonce)] transition-transform ${open ? "rotate-180" : ""}`}><Icone nom="fleche-bas" taille={20} trait={2} /></span>
                </button>
                {open && (<div className="pb-5 pr-10 text-[15px] leading-relaxed text-[var(--color-mc-texte-doux)]">{item.r}</div>)}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
