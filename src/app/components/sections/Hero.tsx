"use client";
import Icone from "../Icone";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-mc-fond)]">
      <div className="mc-conteneur py-16 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center">
          <div>
            <p className="mc-couverture-kicker">MEDEGNAN Â· plateforme pour cabinets</p>
            <h1 className="mt-4 mc-couverture-titre">12 fonctions, 1 plateforme, 0 code Ã  Ã©crire.</h1>
            <p className="mt-6 mc-couverture-lede">Du cabinet solo Ã  l&apos;enseigne rÃ©gionale, MPOS vous donne les outils, les protocoles et l&apos;intelligence artificielle d&apos;un cabinet de niveau international â sans en avoir les Ã©quipes.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#essai" className="mc-bouton-or">DÃ©marrer un essai de 14 jours<Icone nom="fleche-droite" taille={18} /></a>
              <a href="#comment" className="mc-bouton-navy-ligne"><Icone nom="jouer" taille={16} />Voir le fonctionnement</a>
            </div>
            <p className="mt-5 text-sm text-[var(--color-mc-texte-mute)]">14 jours gratuits Â· aucune carte requise Â· annulable Ã  tout moment.</p>
          </div>
          <VisuelPortail />
        </div>
      </div>
    </section>
  );
}

function VisuelPortail() {
  const F = ["F01","F02","F03","F04","F05","F06","F07","F08","F09","F10","F11","F12"];
  return (
    <div className="relative">
      <div className="rounded-[var(--radius-mc-xl)] p-6 md:p-7" style={{ background: "linear-gradient(145deg, var(--color-mc-navy) 0%, #142b48 100%)", boxShadow: "0 24px 80px rgba(13,33,55,0.25)" }}>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-mc-or)]" />
            <span className="text-[13px] font-semibold text-white/90 tracking-wide">Cabinet souscripteur Â· tableau de bord</span>
          </div>
          <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--color-mc-or-clair)]">MPOS</span>
        </div>
        <div className="grid grid-cols-4 gap-2.5">
          {F.map((c) => (
            <div key={c} className="aspect-square rounded-[var(--radius-mc-sm)] p-2 flex flex-col items-center justify-center text-white/90" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <Icone nom={c} taille={28} classe="text-[var(--color-mc-or)]" trait={1.6} />
              <span className="mt-1 text-[10px] font-semibold tracking-wide text-white/80">{c}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between text-[12px] text-white/70">
          <span>14 missions ouvertes</span>
          <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />Portail actif</span>
        </div>
      </div>
    </div>
  );
}
