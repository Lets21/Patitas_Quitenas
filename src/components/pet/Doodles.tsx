/**
 * Ilustraciones y adornos del mundo de los animales de compañía.
 * Todos usan `currentColor`, así que se colorean con clases de texto.
 */
type P = { className?: string };

export function Paw({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden>
      <ellipse cx="16" cy="21.5" rx="7.5" ry="6.5" />
      <ellipse cx="7" cy="13.5" rx="3" ry="3.8" transform="rotate(-18 7 13.5)" />
      <ellipse cx="12.5" cy="7.5" rx="3" ry="3.8" transform="rotate(-6 12.5 7.5)" />
      <ellipse cx="19.5" cy="7.5" rx="3" ry="3.8" transform="rotate(6 19.5 7.5)" />
      <ellipse cx="25" cy="13.5" rx="3" ry="3.8" transform="rotate(18 25 13.5)" />
    </svg>
  );
}

export function Bone({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 48 24" className={className} fill="currentColor" aria-hidden>
      <path d="M9 3.5a5 5 0 0 1 4.8 3.6h20.4A5 5 0 1 1 39 13a5 5 0 1 1-4.8 4H13.8A5 5 0 1 1 9 11a5 5 0 1 1 0-7.5Z" />
    </svg>
  );
}

export function Ball({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <circle cx="16" cy="16" r="14" fill="currentColor" />
      <path d="M4 10c6 2 9 7 9 12s-2 7-4 8M28 22c-6-2-9-7-9-12s2-7 4-8" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" opacity=".85" />
    </svg>
  );
}

/** Rastro de huellas (separador horizontal) */
export function PawTrail({ className = "h-8 w-full", count = 7 }: P & { count?: number }) {
  return (
    <svg viewBox={`0 0 ${count * 40} 40`} className={className} fill="currentColor" preserveAspectRatio="xMidYMid meet" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <g key={i} transform={`translate(${i * 40 + 4} ${i % 2 ? 12 : 0}) rotate(90 14 14) scale(.9)`}>
          <ellipse cx="16" cy="21.5" rx="7.5" ry="6.5" />
          <ellipse cx="7" cy="13.5" rx="3" ry="3.8" />
          <ellipse cx="12.5" cy="7.5" rx="3" ry="3.8" />
          <ellipse cx="19.5" cy="7.5" rx="3" ry="3.8" />
          <ellipse cx="25" cy="13.5" rx="3" ry="3.8" />
        </g>
      ))}
    </svg>
  );
}

/** Silueta de perrito sentado (trazo) */
export function DogDoodle({ className = "h-24 w-24" }: P) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M38 44c-10-2-16 8-14 20 1 7 6 9 10 6" />
      <path d="M82 44c10-2 16 8 14 20-1 7-6 9-10 6" />
      <path d="M38 46c2-14 12-20 22-20s20 6 22 20c2 14-6 26-22 26S36 60 38 46Z" />
      <circle cx="51" cy="48" r="2.5" fill="currentColor" />
      <circle cx="69" cy="48" r="2.5" fill="currentColor" />
      <path d="M56 58c2 2 6 2 8 0M60 58v-3" />
      <ellipse cx="60" cy="55" rx="4" ry="2.6" fill="currentColor" />
      <path d="M44 70c-6 10-8 22-6 34h44c2-12 0-24-6-34" />
      <path d="M50 104v-10M70 104v-10" />
      <path d="M82 96c10 0 16-6 16-14" />
    </svg>
  );
}

/** Silueta de gatito (trazo) */
export function CatDoodle({ className = "h-24 w-24" }: P) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M40 50 36 26l16 12h16l16-12-4 24" />
      <path d="M40 50c-2 14 6 24 20 24s22-10 20-24" />
      <circle cx="51" cy="52" r="2.5" fill="currentColor" />
      <circle cx="69" cy="52" r="2.5" fill="currentColor" />
      <path d="M57 60l3 2 3-2M60 62v3M44 60l-10-2M44 64l-10 2M76 60l10-2M76 64l10 2" />
      <path d="M46 72c-6 10-6 22-4 32h36c2-10 2-22-4-32" />
      <path d="M78 100c14 4 22-6 18-16" />
    </svg>
  );
}

/** Flecha dibujada a mano */
export function HandArrow({ className = "h-12 w-16" }: P) {
  return (
    <svg viewBox="0 0 80 50" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 8c20-6 44 0 56 22" />
      <path d="M50 28l10 4 2-12" />
    </svg>
  );
}

/** Corazón con huella */
export function PawHeart({ className = "h-6 w-6" }: P) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M16 28S3 20 3 11a6.5 6.5 0 0 1 13-1 6.5 6.5 0 0 1 13 1c0 9-13 17-13 17Z" fill="currentColor" />
      <g fill="#fff" opacity=".95">
        <ellipse cx="16" cy="17" rx="3.4" ry="2.9" />
        <circle cx="12" cy="13" r="1.4" />
        <circle cx="14.7" cy="10.8" r="1.4" />
        <circle cx="17.3" cy="10.8" r="1.4" />
        <circle cx="20" cy="13" r="1.4" />
      </g>
    </svg>
  );
}
