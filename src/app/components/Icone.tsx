type IconeProps = { nom: string; taille?: number; trait?: number; classe?: string };

const UI: Record<string, React.ReactNode> = {
  "fleche-droite": <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />,
  "fleche-bas": <path d="M12 5v14M6 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />,
  "coche": <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />,
  "coche-cercle": <><circle cx="12" cy="12" r="10" /><path d="M8 12l3 3 5-6" strokeLinecap="round" strokeLinejoin="round" /></>,
  "jouer": <path d="M7 5v14l12-7z" strokeLinejoin="round" />,
  "linkedin": <path d="M4.98 3.5a2.5 2.5 0 11-.02 5.02A2.5 2.5 0 014.98 3.5zM3 9h4v12H3V9zm7 0h3.8v1.75h.05c.53-1 1.84-2.05 3.78-2.05 4.04 0 4.79 2.66 4.79 6.12V21h-4v-5.52c0-1.32-.03-3.02-1.84-3.02-1.85 0-2.13 1.44-2.13 2.93V21h-4V9z" fill="currentColor" stroke="none" />,
  "monde": <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" /></>
};

const FN: Record<string, React.ReactNode> = {
  F01: <path d="M24 12l12 6v12l-12 6-12-6V18l12-6z" />,
  F02: <path d="M12 14h24v16H14l-2 6V14z" strokeLinejoin="round" />,
  F03: <><circle cx="18" cy="18" r="6" /><path d="M24 24l10 10M30 34h4v-4" strokeLinecap="round" /></>,
  F04: <><path d="M10 18h28l-3 16H13l-3-16z" strokeLinejoin="round" /><path d="M17 18v-4a7 7 0 0114 0v4" strokeLinejoin="round" /></>,
  F05: <><rect x="10" y="14" width="28" height="20" rx="2" /><path d="M10 22h28M18 14v20" /></>,
  F06: <><path d="M12 36V14l9 7 6-7 9 7v15" strokeLinejoin="round" /><path d="M12 36h24" /></>,
  F07: <><circle cx="24" cy="24" r="12" /><path d="M18 24l5 5 8-10" strokeLinecap="round" strokeLinejoin="round" /></>,
  F08: <path d="M24 10v28M18 16c0-3 2-5 6-5s6 2 6 5-3 4-6 5-6 2-6 5 2 5 6 5 6-2 6-5" strokeLinecap="round" />,
  F09: <><path d="M12 16h24M12 24h24M12 32h24" strokeLinecap="round" /><circle cx="14" cy="16" r="1.5" fill="currentColor" stroke="none" /><circle cx="18" cy="24" r="1.5" fill="currentColor" stroke="none" /><circle cx="22" cy="32" r="1.5" fill="currentColor" stroke="none" /></>,
  F10: <><circle cx="18" cy="16" r="4" /><circle cx="30" cy="16" r="4" /><path d="M11 32c0-4 3-8 7-8s7 4 7 8M24 32c0-4 3-8 7-8s7 4 7 8" strokeLinecap="round" /></>,
  F11: <><circle cx="24" cy="24" r="12" /><path d="M24 14v10l6 4" strokeLinecap="round" /></>,
  F12: <path d="M24 10l3 9 10 1-7 7 2 10-8-5-8 5 2-10-7-7 10-1 3-9z" strokeLinejoin="round" />
};

export default function Icone({ nom, taille = 24, trait = 1.5, classe }: IconeProps) {
  const estFn = /^F\d{2}$/.test(nom);
  const viewBox = estFn ? "0 0 48 48" : "0 0 24 24";
  const contenu = estFn ? FN[nom] : UI[nom];
  if (!contenu) return null;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={taille} height={taille} viewBox={viewBox} fill="none" stroke="currentColor" strokeWidth={trait} className={classe} aria-hidden="true">{contenu}</svg>
  );
}

export function Logo({ taille = 32 }: { taille?: number }) {
  return (
    <div className="flex items-center gap-2.5">
      <svg width={taille} height={taille} viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
        <rect width="40" height="40" rx="8" fill="var(--color-mc-navy)" />
        <path d="M10 28V12l10 10 10-10v16" stroke="var(--color-mc-or)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="mc-logo text-[17px]">MEDEGNAN</span>
        <span className="font-semibold tracking-[0.12em] text-[9px] uppercase text-[var(--color-mc-or-fonce)] mt-0.5">MPOS</span>
      </div>
    </div>
  );
}
