import { PageLegale } from "../components/PageLegale";

export const metadata = {
  title: "Politique de confidentialitÃ©",
  description: "Comment MEDEGNAN CONSULTING traite les donnÃ©es personnelles collectÃ©es sur mpos.medegnan.com."
};

export default function Confidentialite() {
  return (
    <PageLegale kicker="Protection des donnÃ©es" titre="Politique de confidentialitÃ©" miseAJour="22 novembre 2026">
      <p className="italic text-[var(--color-mc-texte-doux)]">Cette Politique dÃ©crit comment MEDEGNAN CONSULTING traite les donnÃ©es personnelles collectÃ©es via mpos.medegnan.com.</p>
      <h2>1. Responsable de traitement</h2>
      <p>MEDEGNAN CONSULTING SARL, siÃ¨ge Cotonou (BÃ©nin), reprÃ©sentÃ©e par son GÃ©rant statutaire Monsieur Chieck JABOU. Contact : <a href="mailto:contact@medegnan.com" className="text-[var(--color-mc-navy)] font-medium">contact@medegnan.com</a>.</p>
      <h2>2. Cadre rÃ©glementaire</h2>
      <ul className="list-disc pl-6 space-y-1.5 text-[15px]">
        <li>Loi nÂ° 2017-20 du 20 avril 2018 portant Code du numÃ©rique en RÃ©publique du BÃ©nin ;</li>
        <li>RÃ¨glement nÂ° 05/2014/CM/UEMOA relatif Ã  la protection des donnÃ©es Ã  caractÃ¨re personnel ;</li>
        <li>Principes du RGPD (UE 2016/679) appliquÃ©s par Ã©quivalence pour les ressortissants europÃ©ens.</li>
      </ul>
      <h2>3. DonnÃ©es collectÃ©es</h2>
      <p>Via le formulaire d&apos;essai : nom du cabinet, pays, prÃ©nom, nom, courriel professionnel, tÃ©lÃ©phone (facultatif), profession dÃ©clarÃ©e, parcours souhaitÃ©.</p>
      <p>Via la navigation : donnÃ©es techniques agrÃ©gÃ©es et anonymisÃ©es via Vercel Analytics. Pas de cookies publicitaires, pas de traceurs tiers, pas de revente.</p>
      <h2>4. FinalitÃ©s du traitement</h2>
      <ul className="list-disc pl-6 space-y-1.5 text-[15px]">
        <li>Traiter la demande d&apos;essai et envoyer les identifiants MPOS.</li>
        <li>PrÃ©-qualifier la candidature commerciale.</li>
        <li>Mesurer l&apos;audience du site de faÃ§on agrÃ©gÃ©e.</li>
        <li>PrÃ©venir la fraude et les abus techniques.</li>
      </ul>
      <h2>5. Destinataires</h2>
      <p>Les donnÃ©es ne sont transmises qu&apos;aux Ã©quipes internes de MEDEGNAN CONSULTING et aux sous-traitants techniques (Vercel pour l&apos;hÃ©bergement, Supabase pour la base de donnÃ©es, Anthropic pour l&apos;assistance IA), sous clauses contractuelles Ã©quivalentes. <strong>Aucune donnÃ©e n&apos;est revendue, louÃ©e ou transmise Ã  des tiers commerciaux.</strong></p>
      <h2>6. DurÃ©e de conservation</h2>
      <ul className="list-disc pl-6 space-y-1.5 text-[15px]">
        <li>DonnÃ©es de formulaire non converties : 24 mois aprÃ¨s dÃ©pÃ´t.</li>
        <li>DonnÃ©es de formulaire converties : durÃ©e de la relation contractuelle plus obligations lÃ©gales.</li>
        <li>Journaux techniques : 12 mois.</li>
      </ul>
      <h2>7. Vos droits</h2>
      <p>Vous disposez d&apos;un droit d&apos;accÃ¨s, de rectification, d&apos;effacement, de limitation, d&apos;opposition et de portabilitÃ©. Ãcrire Ã  <a href="mailto:contact@medegnan.com" className="text-[var(--color-mc-navy)] font-medium">contact@medegnan.com</a>. Recours possible auprÃ¨s de l&apos;APDP de la RÃ©publique du BÃ©nin.</p>
      <h2>8. SÃ©curitÃ©</h2>
      <p>DonnÃ©es chiffrÃ©es en transit (TLS 1.3) et au repos. AccÃ¨s restreint au personnel habilitÃ© et journalisÃ©. Sauvegardes quotidiennes. Toute violation est notifiÃ©e dans les dÃ©lais lÃ©gaux.</p>
      <h2>9. Cookies</h2>
      <p>Uniquement des cookies techniques strictement nÃ©cessaires. Aucun cookie publicitaire ni de suivi inter-sites.</p>
      <h2>10. Modification</h2>
      <p>La prÃ©sente Politique peut Ã©voluer. La date de derniÃ¨re mise Ã  jour figure en tÃªte de page.</p>
    </PageLegale>
  );
}
