// Riserva lo stesso spazio di una foto vera, così quando arriverà non
// farà "saltare" il bigliettino: un segnaposto disegnato, non un vuoto.
export default function PhotoPlaceholder() {
  return (
    <div className="photo-placeholder" role="img" aria-label="Una foto arriverà qui">
      <svg viewBox="0 0 64 64" width="40" height="40" aria-hidden="true">
        <path
          d="M32 46c8 0 14-6 14-14S40 18 32 18s-14 6-14 14 6 14 14 14Z"
          fill="none"
          stroke="var(--ink-stamp)"
          strokeWidth="2"
          opacity="0.55"
        />
        <circle cx="32" cy="32" r="5" fill="var(--ink-stamp)" opacity="0.4" />
      </svg>
      <span>una foto per questo mese, presto</span>
    </div>
  );
}
