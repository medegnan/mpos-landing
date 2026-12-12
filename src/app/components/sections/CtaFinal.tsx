"use client";
import { useState } from "react";
import Icone from "../Icone";

const EDGE_URL = "https://eilxamgccxqqhffaqfyo.supabase.co/functions/v1/mpos-landing-prospect";
const ANON_KEY = "sb_publishable_pP1RUSoP8tA03XTOnbJ6Ng_hO-k6KcG";

const PROFESSION_MAP: Record<string, string> = {
  "Consultant indÃ©pendant": "consultant_independant",
  "Cabinet de conseil": "cabinet_conseil",
  "Expert-comptable": "expert_comptable",
  "Avocat": "avocat",
  "Notaire": "notaire",
  "Architecte": "architecte",
  "Autre profession rÃ©glementÃ©e": "autre_reglementee"
};

const PARCOURS_MAP: Record<string, string> = {
  "B Â· Abonnement MPOS externe (ma marque)": "B_abonnement",
  "A Â· Licence RÃ©seau MEDEGNAN (marque MEDEGNAN)": "A_licence",
  "Je veux comparer avant de choisir": "indecis"
};

type Statut = "idle" | "envoi" | "ok" | "erreur";

export function CtaFinal() {
  const [statut, setStatut] = useState<Statut>("idle");
  const [erreur, setErreur] = useState<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatut("envoi");
    setErreur("");
    const form = e.currentTarget;
    const data = new FormData(form);
    const telephone = String(data.get("telephone") || "").trim();
    const payload = {
      cabinet: String(data.get("cabinet") || "").trim(),
      pays: String(data.get("pays") || "").trim(),
      prenom: String(data.get("prenom") || "").trim(),
      nom: String(data.get("nom") || "").trim(),
      courriel: String(data.get("courriel") || "").trim(),
      telephone: telephone || null,
      profession: PROFESSION_MAP[String(data.get("profession") || "")] || "",
      parcours: PARCOURS_MAP[String(data.get("parcours") || "")] || "",
      meta_navigateur: typeof window !== "undefined" ? { ua: navigator.userAgent, locale: navigator.language, ts: new Date().toISOString() } : null
    };
    try {
      const res = await fetch(EDGE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "apikey": ANON_KEY, "Authorization": `Bearer ${ANON_KEY}` },
        body: JSON.stringify(payload)
      });
      let body: { ok?: boolean; erreur?: string } = {};
      try { body = await res.json(); } catch { body = {}; }
      if (res.ok && body.ok) { setStatut("ok"); }
      else { setStatut("erreur"); setErreur(body?.erreur || "Un incident est survenu. Merci de rÃ©essayer dans un instant."); }
    } catch {
      setStatut("erreur");
      setErreur("Pas de rÃ©seau. Merci de rÃ©essayer dans un instant.");
    }
  }

  return (
    <section id="essai" className="py-20 md:py-28 mc-bandeau-navy">
      <div className="mc-conteneur">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-start">
          <div>
            <div className="w-12 h-[2px] bg-[var(--color-mc-or)] mb-4" />
            <p className="mc-section-sous">DÃ©marrer</p>
            <h2 className="mt-3 mc-section-titre">14 jours gratuits.<br />Sans carte.<br />Sans engagement.</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-white/80 max-w-md">Dites-nous qui vous Ãªtes. AprÃ¨s qualification par la Direction MEDEGNAN sous 4h ouvrÃ©es, vous recevez vos accÃ¨s au Portail MPOS par courriel.</p>
            <div className="mt-8 space-y-3 text-[14.5px] text-white/80">
              <div className="flex items-center gap-2.5"><Icone nom="coche-cercle" taille={18} classe="text-[var(--color-mc-or)]" /><span>AccÃ¨s immÃ©diat aux 12 fonctions une fois qualifiÃ©</span></div>
              <div className="flex items-center gap-2.5"><Icone nom="coche-cercle" taille={18} classe="text-[var(--color-mc-or)]" /><span>10 crÃ©dits IA pour tester les moteurs</span></div>
              <div className="flex items-center gap-2.5"><Icone nom="coche-cercle" taille={18} classe="text-[var(--color-mc-or)]" /><span>Aucune carte bancaire requise</span></div>
            </div>
          </div>
          <div className="rounded-[var(--radius-mc-xl)] p-7 md:p-9" style={{ background: "var(--color-mc-fond-pur)" }}>
            {statut === "ok" ? (
              <div className="py-10 text-center">
                <div className="mx-auto w-16 h-16 rounded-full flex items-center justify-center bg-[var(--color-mc-or)] text-[var(--color-mc-navy)]"><Icone nom="coche" taille={28} trait={3} /></div>
                <h3 className="mt-6 text-[1.5rem] font-semibold text-[var(--color-mc-navy)]" style={{ fontFamily: "var(--font-mc-titre)" }}>Demande reÃ§ue.</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-mc-texte-doux)] max-w-sm mx-auto">La Direction MEDEGNAN qualifie votre dossier sous 4 heures ouvrÃ©es. Vous recevez vos accÃ¨s au Portail MPOS par courriel juste aprÃ¨s.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><Champ nom="cabinet" label="Nom du cabinet" obligatoire /><Champ nom="pays" label="Pays d'exercice" obligatoire /></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><Champ nom="prenom" label="PrÃ©nom" obligatoire /><Champ nom="nom" label="Nom" obligatoire /></div>
                <Champ nom="courriel" label="Courriel professionnel" type="email" obligatoire />
                <Champ nom="telephone" label="TÃ©lÃ©phone (optionnel)" type="tel" />
                <Select nom="profession" label="Votre profession" options={Object.keys(PROFESSION_MAP)} obligatoire />
                <Select nom="parcours" label="Parcours souhaitÃ©" options={Object.keys(PARCOURS_MAP)} obligatoire />
                <button type="submit" disabled={statut === "envoi"} className="mc-bouton-or w-full mt-2 disabled:opacity-60 disabled:cursor-wait">{statut === "envoi" ? "Envoi en coursâ¦" : (<>DÃ©poser ma demande d&apos;essai<Icone nom="fleche-droite" taille={18} /></>)}</button>
                {statut === "erreur" && (<div className="rounded-[var(--radius-mc-sm)] bg-red-50 border border-red-200 px-3 py-2.5 text-[13px] text-red-800">{erreur}</div>)}
                <p className="text-[12px] text-center text-[var(--color-mc-texte-mute)]">En continuant, vous acceptez les <a href="/cgu" className="underline">CGU</a> et la <a href="/confidentialite" className="underline">Politique de confidentialitÃ©</a>.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Champ({ nom, label, type = "text", obligatoire }: { nom: string; label: string; type?: string; obligatoire?: boolean }) {
  return (
    <label className="block">
      <span className="block text-[13px] font-semibold text-[var(--color-mc-navy)] mb-1.5">{label}{obligatoire && <span className="text-[var(--color-mc-or-fonce)] ml-0.5">*</span>}</span>
      <input name={nom} type={type} required={obligatoire} className="w-full h-11 px-4 rounded-[var(--radius-mc-md)] border border-[var(--color-mc-ligne)] bg-[var(--color-mc-fond)] text-[15px] text-[var(--color-mc-texte)] focus:outline-none focus:border-[var(--color-mc-or)]" />
    </label>
  );
}

function Select({ nom, label, options, obligatoire }: { nom: string; label: string; options: string[]; obligatoire?: boolean }) {
  return (
    <label className="block">
      <span className="block text-[13px] font-semibold text-[var(--color-mc-navy)] mb-1.5">{label}{obligatoire && <span className="text-[var(--color-mc-or-fonce)] ml-0.5">*</span>}</span>
      <select name={nom} required={obligatoire} defaultValue="" className="w-full h-11 px-4 rounded-[var(--radius-mc-md)] border border-[var(--color-mc-ligne)] bg-[var(--color-mc-fond)] text-[15px] text-[var(--color-mc-texte)] focus:outline-none focus:border-[var(--color-mc-or)]">
        <option value="" disabled>Choisirâ¦</option>
        {options.map((o) => (<option key={o} value={o}>{o}</option>))}
      </select>
    </label>
  );
}
