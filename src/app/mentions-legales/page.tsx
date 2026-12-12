import { PageLegale } from "../components/PageLegale";

export const metadata = {
  title: "Mentions lÃ©gales",
  description: "Mentions lÃ©gales de MPOS et de son Ã©diteur MEDEGNAN CONSULTING SARL."
};

export default function MentionsLegales() {
  return (
    <PageLegale kicker="Information lÃ©gale" titre="Mentions lÃ©gales" miseAJour="22 novembre 2026">
      <h2>Ãditeur du site</h2>
      <p><strong>MEDEGNAN CONSULTING</strong> â SociÃ©tÃ© Ã  ResponsabilitÃ© LimitÃ©e unipersonnelle constituÃ©e sous le droit bÃ©ninois et le droit OHADA.</p>
      <ul className="list-disc pl-6 space-y-1.5 text-[15px]">
        <li>SiÃ¨ge social : Cotonou, RÃ©publique du BÃ©nin.</li>
        <li>GÃ©rant statutaire et reprÃ©sentant lÃ©gal : Monsieur Chieck JABOU.</li>
        <li>ActivitÃ© : cabinet de stratÃ©gie, structuration, croissance et transformation d&apos;entreprises africaines.</li>
        <li>Directrice de la publication : la direction de MEDEGNAN CONSULTING.</li>
      </ul>
      <h2>Contact</h2>
      <p>Courriel : <a href="mailto:contact@medegnan.com" className="text-[var(--color-mc-navy)] font-medium">contact@medegnan.com</a>.</p>
      <h2>HÃ©bergement</h2>
      <p>Le site mpos.medegnan.com est hÃ©bergÃ© par Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, Ãtats-Unis. Les donnÃ©es opÃ©rationnelles du produit MPOS sont hÃ©bergÃ©es par Supabase Inc.</p>
      <h2>PropriÃ©tÃ© intellectuelle</h2>
      <p>L&apos;ensemble des contenus du site est la propriÃ©tÃ© de MEDEGNAN CONSULTING, Ã  l&apos;exception des Ã©lÃ©ments publiÃ©s sous licence libre et nominativement signalÃ©s comme tels (doctrine MEDEGNAN sous licence Apache 2.0). Toute reproduction, reprÃ©sentation ou adaptation, totale ou partielle, est strictement interdite sans autorisation expresse prÃ©alable.</p>
      <h2>Loi applicable</h2>
      <p>Les prÃ©sentes mentions lÃ©gales sont rÃ©gies par le droit bÃ©ninois et les Actes uniformes de l&apos;OHADA applicables. Tout litige relÃ¨ve, Ã  dÃ©faut de rÃ¨glement amiable, du Tribunal de commerce de Cotonou.</p>
      <h2>CrÃ©dits</h2>
      <p>Charte graphique et conception : direction du design, MEDEGNAN CONSULTING. Typographie : Source Serif 4 (SIL Open Font License).</p>
    </PageLegale>
  );
}
