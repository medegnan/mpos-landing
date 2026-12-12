"use client";

type Cas = {
  secteur: string;
  zone: string;
  dossierInterne: string;
  titreContraste: string;
  chiffreValeur: string;
  chiffreLegende: string;
  probleme: string;
  moteur: string;
  resultat: string;
  cloture: string;
};

const CAS: Cas[] = [
  {
    secteur: "Santé · officine pharmaceutique",
    zone: "Afrique de l'Ouest francophone",
    dossierInterne: "MC-DOSSIER-PHARMACIE-CRYSTAL-2026",
    titreContraste: "Une officine viable, à 2,2 mois de la rupture bancaire.",
    chiffreValeur: "2,2",
    chiffreLegende: "mois de trésorerie restants",
    probleme:
      "Chiffre d'affaires d'environ 500 millions, capitaux propres positifs (63 M), résultat de l'exercice positif (3,3 M). Au premier regard, une entreprise qui tient. Au second regard : la capacité d'autofinancement couvre 309 545 par mois quand le service de la dette appelle 2 060 315 — couverture de 15 %. La valeur existe mais elle est sortie de la société : environ 79 millions de créances sur le dirigeant et des tiers. Point de rupture daté : deux obligations du contrat bancaire non à jour autorisent la banque à rendre le solde du concours — 33 millions — immédiatement exigible.",
    moteur:
      "Dix-sept pièces du dossier ingérées en trois vagues. Diagnostic sorti en une pièce unique articulée en trois lectures : viabilité, trésorerie, point de rupture daté. Chiffrage des trois leviers de redressement, décomposé selon la doctrine MEDEGNAN — ce qui est sorti de la caisse, ce qui est dû et non payé, ce qui n'a pas été gagné.",
    resultat:
      "La régularisation du point de rupture tient en 358 471 à engager sous 15 jours, pour éviter une exigibilité immédiate de 33 millions. Plan de redressement à 12 mois présenté à la dirigeante avec trois décisions immédiates et le calendrier du retour de la valeur sortie.",
    cloture:
      "Sans MPOS : une semaine d'entretiens, trois semaines d'analyse Excel, une présentation que le client lit une fois. Avec MPOS : trois vagues d'ingestion, un diagnostic qui dit où l'argent se trouve et où il échappe, chiffré pièce par pièce, livré en une pièce unique dans l'espace du client.",
  },
  {
    secteur: "Santé · centre de soins gériatriques",
    zone: "Afrique centrale francophone",
    dossierInterne: "MC-CONT-CSMG-2026",
    titreContraste: "Une dirigeante qui finance sa propre entreprise de sa poche.",
    chiffreValeur: "91 400",
    chiffreLegende: "écart mensuel financé en silence",
    probleme:
      "Six personnes travaillent sur engagement verbal, sans fiche de poste ni contrat écrit. La masse salariale passe par les fonds personnels de la dirigeante et par un compte qui n'est pas celui de l'entreprise. Aucun compte de résultat mensuel, aucun état des dettes, aucune prévision de trésorerie. Quatre packs de services à 175 000 à 450 000 par mois, sans formule d'entrée accessible. Le registre compte 46 patients sur huit mois, sans suivi individuel. Un calcul suffit : masse salariale 265 000, charges fixes additionnelles 51 400, recette d'une résidente au tarif plein 225 000. Écart mensuel minimum financé par la poche de la dirigeante : 91 400, soit au moins 548 400 sur six mois, avant loyer et achats.",
    moteur:
      "Audit Flash en une passe. Cinq chantiers posés dans leur ordre d'exécution, chacun répondant à une préoccupation nommée par la dirigeante lors de la restitution : l'équipe, l'argent, l'offre et les prix, la reprise de contact des familles, la régularité et les stocks. Chaque chantier adossé à un livrable que le centre garde et dont le personnel peut se servir sans le cabinet.",
    resultat:
      "Proposition de structuration opérationnelle sur huit semaines, puis partenariat d'exploitation sur six mois. La dirigeante paie 901 000 pour la structuration, 100 000 par mois ensuite, et sait précisément ce qu'elle a en main à la fin de chaque semaine. Le raisonnement financier porté par le moteur : une seule résidente supplémentaire au tarif de la grille couvre l'écart mensuel que la dirigeante finance aujourd'hui de sa poche.",
    cloture:
      "Le moteur n'a pas vendu un audit. Il a vendu la place et l'apport du cabinet pendant huit semaines, puis six mois d'accompagnement mensuel, pour un total qui est inférieur sur l'année à ce que la dirigeante perdait déjà en silence. Le consultant qui conduit ce dossier avec MPOS ne rédige pas un rapport : il livre chaque semaine une pièce qui tient toute seule, et il voit sur son cockpit la part qui l'attend sur chaque étape.",
  },
];

export function Preuve() {
  return (
    <section id="preuve" className="py-16 md:py-24 bg-[var(--color-mc-fond-pur)]">
      <div className="mc-conteneur">
        <div className="max-w-2xl">
          <div className="mc-trait-or mb-4" />
          <p className="mc-section-sous">Preuve</p>
          <h2 className="mt-3 mc-section-titre">
            Deux dossiers réels, conduits par le cabinet, sortis en pièce unique.
          </h2>
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-[var(--color-mc-texte-doux)] max-w-xl">
            Ni noms ni villes. Les chiffres viennent des dossiers du cabinet,
            à l&apos;unité du franc CFA, parce que la précision est ce qui rend le cas crédible.
          </p>
        </div>

        <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {CAS.map((c) => (
            <article
              key={c.dossierInterne}
              className="relative rounded-[var(--radius-mc-xl)] p-8 md:p-10 mc-bandeau-navy"
            >
              <div className="flex flex-wrap items-center gap-3 text-[12.5px] uppercase tracking-[0.08em] text-[var(--color-mc-or-clair)]">
                <span>{c.secteur}</span>
                <span className="opacity-40">·</span>
                <span>{c.zone}</span>
              </div>

              <h3 className="mt-4 font-serif text-[1.625rem] md:text-[1.875rem] leading-[1.15] text-white">
                {c.titreContraste}
              </h3>

              <div className="mt-8 mb-8 flex items-baseline gap-4 border-y border-white/15 py-6">
                <span
                  className="mc-chiffre-valeur-md text-[var(--color-mc-or)]"
                  style={{
                    fontSize: "clamp(2.75rem, 7vw, 4.25rem)",
                    lineHeight: 1,
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {c.chiffreValeur}
                </span>
                <span className="text-[14px] leading-snug text-white/70 max-w-[220px]">
                  {c.chiffreLegende}
                </span>
              </div>

              <div className="space-y-5 text-[15px] leading-[1.65] text-white/85">
                <div>
                  <p className="text-[12.5px] uppercase tracking-[0.08em] text-[var(--color-mc-or-clair)] mb-2">
                    Le problème
                  </p>
                  <p>{c.probleme}</p>
                </div>
                <div>
                  <p className="text-[12.5px] uppercase tracking-[0.08em] text-[var(--color-mc-or-clair)] mb-2">
                    Ce que le moteur MPOS a fait
                  </p>
                  <p>{c.moteur}</p>
                </div>
                <div>
                  <p className="text-[12.5px] uppercase tracking-[0.08em] text-[var(--color-mc-or-clair)] mb-2">
                    Le résultat
                  </p>
                  <p>{c.resultat}</p>
                </div>
              </div>

              <p className="mt-6 pt-5 border-t border-white/15 text-[14px] leading-relaxed italic text-white/70">
                {c.cloture}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-[13.5px] text-[var(--color-mc-texte-mute)]">
          Dossiers internes anonymisés. Aucune promesse de résultat garanti : chaque cas décrit ce qui a été diagnostiqué et proposé.
        </p>
      </div>
    </section>
  );
}
