import { PageLegale } from "../components/PageLegale";

export const metadata = {
  title: "Conditions GÃ©nÃ©rales d'Utilisation",
  description: "CGU du site mpos.medegnan.com et des parcours de souscription MPOS."
};

export default function CGU() {
  return (
    <PageLegale kicker="Cadre contractuel" titre="Conditions GÃ©nÃ©rales d'Utilisation" miseAJour="22 novembre 2026">
      <p className="italic text-[var(--color-mc-texte-doux)]">Les prÃ©sentes CGU rÃ©gissent la visite du site mpos.medegnan.com. Elles sont distinctes du Contrat d&apos;Abonnement MPOS signÃ© lors de la souscription effective.</p>
      <h2>1. Ãditeur et portÃ©e</h2>
      <p>Le site mpos.medegnan.com est Ã©ditÃ© par MEDEGNAN CONSULTING SARL (ci-aprÃ¨s Â« l&apos;Ãditeur Â»), siÃ¨ge Ã  Cotonou, RÃ©publique du BÃ©nin. La connexion au site vaut acceptation des prÃ©sentes.</p>
      <h2>2. Objet du site</h2>
      <p>mpos.medegnan.com est la vitrine commerciale de MPOS (MEDEGNAN Professional Operating System), plateforme SaaS d&apos;exÃ©cution destinÃ©e aux cabinets de conseil, aux professions rÃ©glementÃ©es et aux consultants indÃ©pendants.</p>
      <h2>3. AccÃ¨s au site</h2>
      <p>L&apos;accÃ¨s est libre et gratuit. L&apos;Ãditeur met tout en Åuvre pour maintenir la disponibilitÃ© du site, sans pouvoir garantir une disponibilitÃ© ininterrompue.</p>
      <h2>4. Essai 14 jours et souscription</h2>
      <p>Le visiteur peut dÃ©poser une demande d&apos;essai gratuit de 14 jours via le formulaire. Cette demande vaut sollicitation et non engagement contractuel. L&apos;Ãditeur se rÃ©serve le droit de prÃ©-qualifier toute demande.</p>
      <p>La souscription effective est rÃ©gie par le Contrat d&apos;Abonnement MPOS, les Conditions GÃ©nÃ©rales du service et, le cas Ã©chÃ©ant, le Data Processing Agreement, signÃ©s sÃ©parÃ©ment.</p>
      <h2>5. Deux parcours commerciaux</h2>
      <ul className="list-disc pl-6 space-y-1.5 text-[15px]">
        <li><strong>Parcours A â Licence RÃ©seau MEDEGNAN</strong> : SpÃ©cialiste 350 000 FCFA Ã  l&apos;entrÃ©e + 50 000 Ã  90 000 FCFA/mois ; Expert Global 750 000 FCFA + 150 000 FCFA/mois.</li>
        <li><strong>Parcours B â Abonnement MPOS externe</strong> : MPOS Enterprise 300 000 FCFA + 150 000 FCFA/mois.</li>
      </ul>
      <h2>6. Obligations de l&apos;utilisateur</h2>
      <p>L&apos;utilisateur s&apos;engage Ã  ne pas tenter d&apos;altÃ©rer le site, Ã  ne pas extraire de donnÃ©es massivement, Ã  fournir des informations exactes et Ã  ne pas usurper l&apos;identitÃ© d&apos;un tiers.</p>
      <h2>7. PropriÃ©tÃ© intellectuelle</h2>
      <p>La doctrine MEDEGNAN (12 fonctions, protocoles, formats de livrable) est publiÃ©e sous licence Apache 2.0. Le code de la plateforme MPOS, les moteurs d&apos;intelligence artificielle et la base de donnÃ©es du cabinet restent la propriÃ©tÃ© exclusive de l&apos;Ãditeur.</p>
      <h2>8. DonnÃ©es personnelles</h2>
      <p>Les donnÃ©es recueillies sont traitÃ©es conformÃ©ment Ã  la <a href="/confidentialite" className="text-[var(--color-mc-navy)] font-medium">Politique de confidentialitÃ©</a>. Le traitement est conforme Ã  la loi 2017-20 du BÃ©nin, au RÃ¨glement 05/2014/CM/UEMOA et aux principes du RGPD.</p>
      <h2>9. ResponsabilitÃ©</h2>
      <p>Les informations publiÃ©es sur le site n&apos;ont qu&apos;une valeur informative et ne sauraient engager l&apos;Ãditeur en l&apos;absence de contrat signÃ©.</p>
      <h2>10. Loi applicable et juridiction</h2>
      <p>Les prÃ©sentes CGU sont rÃ©gies par le droit bÃ©ninois et les Actes uniformes OHADA. Tout litige relÃ¨ve, Ã  dÃ©faut de rÃ¨glement amiable sous 30 jours, du Tribunal de commerce de Cotonou.</p>
      <h2>11. Modification</h2>
      <p>L&apos;Ãditeur peut modifier les prÃ©sentes CGU Ã  tout moment. Les modifications prennent effet Ã  compter de leur publication en ligne.</p>
    </PageLegale>
  );
}
