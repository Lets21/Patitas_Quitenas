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

/** Perrito sentado, ilustrado a color (collar con placa) */
export function DogDoodle({ className = "h-24 w-24" }: P) {
  const ink = "#2B211B";
  return (
    <svg viewBox="0 0 120 120" className={className} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {/* cola */}
      <path d="M86 100c12 1 19-8 17-19" fill="none" stroke={ink} strokeWidth="9" />
      <path d="M86 100c12 1 19-8 17-19" fill="none" stroke="#D9894B" strokeWidth="4.5" />
      {/* cuerpo */}
      <path d="M40 66c-6 10-8 28-5 42h50c3-14 1-32-5-42Z" fill="#F0C48F" stroke={ink} strokeWidth="3" />
      <path d="M60 80c-7 0-11 6-11 14v14h22V94c0-8-4-14-11-14Z" fill="#FFF4E0" stroke={ink} strokeWidth="2.5" />
      {/* patitas */}
      <path d="M49 108v-8M60 108v-10M71 108v-8" stroke={ink} strokeWidth="2.5" fill="none" />
      {/* orejas */}
      <path d="M36 40c-12-4-20 6-17 22 2 10 10 12 15 6 4-6 4-18 2-28Z" fill="#A8643B" stroke={ink} strokeWidth="3" />
      <path d="M84 40c12-4 20 6 17 22-2 10-10 12-15 6-4-6-4-18-2-28Z" fill="#A8643B" stroke={ink} strokeWidth="3" />
      {/* cabeza */}
      <path d="M33 50c0-16 12-26 27-26s27 10 27 26c0 17-11 28-27 28S33 67 33 50Z" fill="#F0C48F" stroke={ink} strokeWidth="3" />
      {/* mancha en el ojo */}
      <path d="M66 38c6-3 14 0 14 8 0 7-8 9-12 5-4-4-5-10-2-13Z" fill="#A8643B" />
      {/* hocico */}
      <ellipse cx="60" cy="61" rx="15" ry="11" fill="#FFF4E0" stroke={ink} strokeWidth="2.5" />
      {/* ojos */}
      <circle cx="49" cy="49" r="5" fill={ink} />
      <circle cx="71" cy="49" r="5" fill={ink} />
      <circle cx="50.6" cy="47.2" r="1.7" fill="#fff" />
      <circle cx="72.6" cy="47.2" r="1.7" fill="#fff" />
      {/* cejitas */}
      <path d="M43 40c3-2 6-2 9 0M68 40c3-2 6-2 9 0" fill="none" stroke={ink} strokeWidth="2" />
      {/* nariz y boca */}
      <path d="M53 56c0-3 3-4.5 7-4.5s7 1.5 7 4.5c0 3-3 5-7 5s-7-2-7-5Z" fill={ink} />
      <path d="M60 61v3M54 66c3 3 9 3 12 0" fill="none" stroke={ink} strokeWidth="2.2" />
      <path d="M57 67c1 6 5 6 6 0" fill="#F27C8E" stroke={ink} strokeWidth="1.8" />
      {/* mejillas */}
      <ellipse cx="42" cy="61" rx="4" ry="2.6" fill="#F7A0A0" opacity=".7" />
      <ellipse cx="78" cy="61" rx="4" ry="2.6" fill="#F7A0A0" opacity=".7" />
      {/* collar */}
      <path d="M40 76c12 7 28 7 40 0" fill="none" stroke={ink} strokeWidth="9" />
      <path d="M40 76c12 7 28 7 40 0" fill="none" stroke="#D95D39" strokeWidth="5" />
      <circle cx="60" cy="85" r="5" fill="#F7C13A" stroke={ink} strokeWidth="2.2" />
    </svg>
  );
}

/** Gatito sentado, ilustrado a color (collar con cascabel) */
export function CatDoodle({ className = "h-24 w-24" }: P) {
  const ink = "#2B211B";
  return (
    <svg viewBox="0 0 120 120" className={className} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {/* cola rayada */}
      <path d="M84 100c16 3 24-8 19-22" fill="none" stroke={ink} strokeWidth="10" />
      <path d="M84 100c16 3 24-8 19-22" fill="none" stroke="#F29A4B" strokeWidth="5.5" />
      <path d="M98 94l4-3M102 86l5-2" stroke="#B8651F" strokeWidth="2.2" fill="none" />
      {/* cuerpo */}
      <path d="M41 70c-7 10-8 26-5 38h48c3-12 2-28-5-38Z" fill="#F29A4B" stroke={ink} strokeWidth="3" />
      <path d="M60 84c-6 0-10 5-10 12v12h20V96c0-7-4-12-10-12Z" fill="#FFF1DD" stroke={ink} strokeWidth="2.5" />
      <path d="M44 84l7 2M43 94l7 1M76 84l-7 2M77 94l-7 1" stroke="#B8651F" strokeWidth="2.2" fill="none" />
      <path d="M50 108v-6M70 108v-6" stroke={ink} strokeWidth="2.5" fill="none" />
      {/* orejas */}
      <path d="M33 50 31 20l22 14Z" fill="#F29A4B" stroke={ink} strokeWidth="3" />
      <path d="M87 50l2-30-22 14Z" fill="#F29A4B" stroke={ink} strokeWidth="3" />
      <path d="M37 41l-1-12 11 7ZM83 41l1-12-11 7Z" fill="#F7A0A0" />
      {/* cabeza */}
      <path d="M31 54c0-14 13-22 29-22s29 8 29 22c0 15-12 24-29 24S31 69 31 54Z" fill="#F29A4B" stroke={ink} strokeWidth="3" />
      {/* rayas */}
      <path d="M60 33v9M52 34l2 7M68 34l-2 7M33 52l8 1M34 60l8-1M87 52l-8 1M86 60l-8-1" stroke="#B8651F" strokeWidth="2.6" fill="none" />
      {/* hocico */}
      <ellipse cx="60" cy="63" rx="12" ry="9" fill="#FFF1DD" />
      {/* ojos */}
      <ellipse cx="47" cy="53" rx="5.5" ry="6.5" fill="#8FD14F" stroke={ink} strokeWidth="2.2" />
      <ellipse cx="73" cy="53" rx="5.5" ry="6.5" fill="#8FD14F" stroke={ink} strokeWidth="2.2" />
      <ellipse cx="47" cy="53" rx="1.9" ry="5" fill={ink} />
      <ellipse cx="73" cy="53" rx="1.9" ry="5" fill={ink} />
      <circle cx="48.4" cy="50.5" r="1.4" fill="#fff" />
      <circle cx="74.4" cy="50.5" r="1.4" fill="#fff" />
      {/* nariz y boca */}
      <path d="M56.5 59h7l-3.5 4Z" fill="#F27C8E" stroke={ink} strokeWidth="2" />
      <path d="M60 63c0 3-4 4-6 2M60 63c0 3 4 4 6 2" fill="none" stroke={ink} strokeWidth="2" />
      {/* bigotes */}
      <path d="M44 64l-14-3M44 68l-13 3M76 64l14-3M76 68l13 3" stroke={ink} strokeWidth="1.8" fill="none" />
      {/* mejillas */}
      <ellipse cx="40" cy="64" rx="3.6" ry="2.4" fill="#F7A0A0" opacity=".75" />
      <ellipse cx="80" cy="64" rx="3.6" ry="2.4" fill="#F7A0A0" opacity=".75" />
      {/* collar */}
      <path d="M42 77c11 6 25 6 36 0" fill="none" stroke={ink} strokeWidth="8" />
      <path d="M42 77c11 6 25 6 36 0" fill="none" stroke="#2F9C95" strokeWidth="4.5" />
      <circle cx="60" cy="84" r="4.6" fill="#F7C13A" stroke={ink} strokeWidth="2.2" />
      <path d="M60 82v4" stroke={ink} strokeWidth="1.5" />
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
