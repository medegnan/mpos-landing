import { ChromePublic, PiedDePage } from "./components/Chrome";
import { Hero, PourQui, DouzeFonctions, CommentCaMarche, Preuve, Formules, PasAConstruire, VousGardez, CoreOpenSource, Faq, CtaFinal } from "./components/sections";

export default function Page() {
  return (<>
    <ChromePublic />
    <main>
      <Hero /><PourQui /><DouzeFonctions /><CommentCaMarche /><Preuve /><Formules />
      <PasAConstruire /><VousGardez /><CoreOpenSource /><Faq /><CtaFinal />
    </main>
    <PiedDePage />
  </>);
}
