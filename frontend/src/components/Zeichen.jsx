import React from 'react';

/*
 * Gezeichnete Bilder für Zeitnest (handgemachtes SVG, keine Fotos).
 * Leitmotiv: das Nest aus Fäden aller Generationen, die Uhr als warme Sonne, drei Menschen darin.
 * Farben kommen aus der Marke (Logo: Oma in Bernstein, Elternteil in Grün, Kind in Blau, Nest gewebt).
 */

const C = {
  nacht: '#0e2a2f',
  nacht3: '#1c4a51',
  elfenbein: '#f6efe4',
  gold: '#f2b544',
  koralle: '#e8836a',
  petrol: '#6fb3b5',
  ast: '#4a3524',
  nestHell: '#b98552',
  nestDunkel: '#6e4a2c',
  blatt: '#6f9c52',
  blattHell: '#93bf6c',
};

const STUNDEN = Array.from({ length: 12 }, (_, i) => i);

/* Der Kopf der Startseite: Uhr wie eine warme Sonne, davor drei Generationen in einem gewebten Nest auf einem Ast. */
export function NestSzene({ className = '' }) {
  const cx = 280;
  const cy = 214;
  return (
    <svg viewBox="0 0 560 540" className={`zn-szene ${className}`} role="img"
      aria-label="Gezeichnetes Nest auf einem Ast: Eine Großmutter, ein Elternteil und ein Kind halten sich, hinter ihnen leuchtet eine Uhr wie eine Sonne.">
      <defs>
        <radialGradient id="zn-schein" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={C.gold} stopOpacity=".42" />
          <stop offset=".55" stopColor={C.gold} stopOpacity=".12" />
          <stop offset="1" stopColor={C.gold} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="zn-blatt" cx="0.42" cy="0.38" r="0.75">
          <stop offset="0" stopColor="#fff8e8" />
          <stop offset=".62" stopColor="#fbe5b8" />
          <stop offset="1" stopColor="#f1c578" />
        </radialGradient>
        <linearGradient id="zn-nest" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.nestHell} />
          <stop offset="1" stopColor={C.nestDunkel} />
        </linearGradient>
        <clipPath id="zn-schale">
          <path d="M112 376 C120 462 204 500 280 500 C356 500 440 462 448 376 Z" />
        </clipPath>
      </defs>

      {/* Schein der Uhr */}
      <circle cx={cx} cy={cy} r="262" fill="url(#zn-schein)" />

      {/* Minutenpunkte rund um die Uhr */}
      <circle cx={cx} cy={cy} r="186" fill="none" stroke={C.elfenbein} strokeOpacity=".28" strokeWidth="2.4"
        strokeLinecap="round" strokeDasharray="0 19.478" pathLength="1168.7" />

      {/* Zifferblatt */}
      <circle cx={cx} cy={cy} r="166" fill="url(#zn-blatt)" />
      <circle cx={cx} cy={cy} r="166" fill="none" stroke={C.gold} strokeWidth="3" />
      {STUNDEN.map((i) => (
        <line key={i} x1={cx} y1={cy - 150} x2={cx} y2={cy - (i % 3 === 0 ? 128 : 138)}
          stroke={C.nacht3} strokeOpacity=".55" strokeWidth={i % 3 === 0 ? 5 : 3} strokeLinecap="round"
          transform={`rotate(${i * 30} ${cx} ${cy})`} />
      ))}

      {/* Zeiger: drehen sich sehr langsam (bei reduzierter Bewegung stehen sie) */}
      <g className="zn-zeiger zn-zeiger-std">
        <line x1={cx} y1={cy} x2={cx} y2={cy - 78} stroke={C.nacht} strokeWidth="8" strokeLinecap="round"
          transform={`rotate(-58 ${cx} ${cy})`} />
      </g>
      <g className="zn-zeiger zn-zeiger-min">
        <line x1={cx} y1={cy + 14} x2={cx} y2={cy - 118} stroke={C.nacht} strokeWidth="5" strokeLinecap="round"
          transform={`rotate(52 ${cx} ${cy})`} />
      </g>
      <circle cx={cx} cy={cy} r="9" fill={C.nacht} />
      <circle cx={cx} cy={cy} r="3.4" fill={C.gold} />

      {/* Großmutter (links): Bernstein, weißes Haar mit Dutt, runde Brille */}
      <g>
        <path d="M152 434 C150 378 160 322 196 306 C230 322 242 378 240 434 Z" fill="#eea43c" />
        <path d="M232 340 C252 352 262 360 272 372" stroke="#eea43c" strokeWidth="17" strokeLinecap="round" fill="none" />
        <circle cx="275" cy="374" r="9" fill="#f0c49f" />
        <circle cx="196" cy="270" r="29" fill="#f0c49f" />
        <path d="M167 266 C166 240 182 228 197 228 C214 228 228 240 226 264 C216 250 204 246 196 247 C186 247 174 252 167 266 Z" fill="#ebe6de" />
        <circle cx="197" cy="226" r="12" fill="#ebe6de" />
        <circle cx="186" cy="272" r="7" fill="none" stroke={C.nacht} strokeWidth="2.2" />
        <circle cx="206" cy="272" r="7" fill="none" stroke={C.nacht} strokeWidth="2.2" />
        <path d="M193 272 L199 272" stroke={C.nacht} strokeWidth="2.2" />
        <path d="M188 287 Q196 293 204 287" stroke="#b5694a" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      </g>

      {/* Elternteil (rechts): Grün, rotbraunes Haar */}
      <g>
        <path d="M326 432 C323 366 332 304 374 288 C414 304 422 366 420 432 Z" fill="#7aab55" />
        <path d="M330 326 C314 342 306 354 298 368" stroke="#7aab55" strokeWidth="17" strokeLinecap="round" fill="none" />
        <circle cx="295" cy="372" r="9" fill="#e2ad86" />
        <path d="M342 262 C338 226 356 210 376 210 C398 210 412 228 410 256 C412 276 416 292 404 300 L348 298 C338 290 342 276 342 262 Z" fill="#c4583c" />
        <circle cx="376" cy="252" r="29" fill="#e2ad86" />
        <path d="M347 250 C348 226 364 216 378 216 C396 216 406 230 405 248 C392 236 372 232 347 250 Z" fill="#c4583c" />
        <circle cx="367" cy="254" r="2.8" fill={C.nacht} />
        <circle cx="386" cy="254" r="2.8" fill={C.nacht} />
        <path d="M368 266 Q376 272 384 266" stroke="#a65a3f" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      </g>

      {/* Kind (Mitte): Blau, wird von beiden gehalten */}
      <g transform="translate(0 -10)">
        <path d="M246 476 C244 400 256 356 284 348 C312 356 324 400 322 476 Z" fill="#5c9fd0" />
        <circle cx="284" cy="318" r="25" fill="#f3cdac" />
        <path d="M259 316 C258 296 270 287 285 287 C300 287 311 297 309 314 C300 304 290 302 284 303 C276 303 266 306 259 316 Z" fill="#6b4a32" />
        <circle cx="276" cy="321" r="2.6" fill={C.nacht} />
        <circle cx="292" cy="321" r="2.6" fill={C.nacht} />
        <path d="M277 331 Q284 337 291 331" stroke="#b5694a" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </g>

      {/* Ast mit Blättern */}
      <path d="M-10 508 C90 496 170 500 270 500 C380 500 470 490 570 462" stroke={C.ast} strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d="M470 488 C492 468 512 462 536 462" stroke={C.ast} strokeWidth="6" strokeLinecap="round" fill="none" />
      <ellipse cx="62" cy="488" rx="20" ry="8" fill={C.blatt} transform="rotate(-24 62 492)" />
      <ellipse cx="96" cy="516" rx="18" ry="7" fill={C.blattHell} transform="rotate(18 96 522)" />
      <ellipse cx="512" cy="448" rx="19" ry="7.5" fill={C.blattHell} transform="rotate(-38 512 456)" />
      <ellipse cx="540" cy="480" rx="17" ry="7" fill={C.blatt} transform="rotate(22 540 488)" />

      {/* Nest: Schale, darüber gewebte Fäden in den Farben der Generationen */}
      <path d="M112 376 C120 462 204 500 280 500 C356 500 440 462 448 376 Z" fill="url(#zn-nest)" />
      <g clipPath="url(#zn-schale)" fill="none" strokeLinecap="round">
        {[
          ['M100 396 C190 436 370 436 460 396', C.gold, 0],
          ['M100 420 C190 462 370 462 460 420', C.koralle, 120],
          ['M100 446 C200 486 360 486 460 446', C.petrol, 240],
          ['M100 470 C200 504 360 504 460 470', C.gold, 360],
          ['M150 372 C162 420 190 462 232 500', '#d9a66b', 180],
          ['M206 372 C212 418 232 462 270 504', C.koralle, 300],
          ['M272 372 C276 420 292 462 318 504', '#d9a66b', 420],
          ['M410 372 C398 420 370 462 328 500', C.petrol, 260],
          ['M352 372 C346 418 330 462 292 504', '#d9a66b', 380],
        ].map(([d, farbe, verz], i) => (
          <path key={i} d={d} stroke={farbe} strokeWidth={i < 4 ? 5 : 4} pathLength="1"
            className="zn-faden" style={{ animationDelay: `${300 + verz}ms` }} />
        ))}
      </g>
      <path d="M108 376 C190 398 370 398 452 376" stroke="#c99560" strokeWidth="12" strokeLinecap="round" fill="none" />
      <path d="M112 372 L84 360 M118 380 L92 386 M446 374 L474 360 M440 384 L468 392" stroke="#a9774a" strokeWidth="4" strokeLinecap="round" />

      {/* kleine Funken der Zeit */}
      {[[118, 120, 0], [456, 96, 1.2], [480, 236, 2.1], [86, 238, 2.8], [420, 40, 3.4]].map(([x, y, v], i) => (
        <circle key={i} cx={x} cy={y} r={i % 2 ? 3 : 4} fill={C.gold} className="zn-funke" style={{ animationDelay: `${v}s` }} />
      ))}
    </svg>
  );
}

/* Unterer Rand des dunklen Kopfs: drei Fäden laufen über die Kante ins Helle. */
export function FaedenKante({ className = '', farbe = 'var(--papier)' }) {
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className={`zn-kante ${className}`} aria-hidden="true" focusable="false">
      <path d="M0 84 C240 52 430 112 720 88 C1010 64 1200 40 1440 74 L1440 120 L0 120 Z" fill={farbe} />
      <path d="M0 70 C250 30 460 104 730 76 C1000 48 1210 30 1440 60" stroke={C.gold} strokeWidth="2" fill="none"
        vectorEffect="non-scaling-stroke" pathLength="1" className="zn-faden zn-faden-lang" style={{ animationDelay: '700ms' }} />
      <path d="M0 78 C230 50 470 116 740 84 C1010 54 1190 46 1440 68" stroke={C.koralle} strokeWidth="2" fill="none"
        vectorEffect="non-scaling-stroke" pathLength="1" className="zn-faden zn-faden-lang" style={{ animationDelay: '900ms' }} />
      <path d="M0 62 C270 40 450 96 720 70 C990 44 1220 50 1440 52" stroke={C.petrol} strokeWidth="2" fill="none"
        vectorEffect="non-scaling-stroke" pathLength="1" className="zn-faden zn-faden-lang" style={{ animationDelay: '1100ms' }} />
    </svg>
  );
}

/* Kleine Strichzeichen (24×24), Farbe über currentColor */
function Zeichen({ children, className = '', groesse = 24 }) {
  return (
    <svg viewBox="0 0 24 24" width={groesse} height={groesse} className={className} fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

export const ZeichenTasse = (p) => (
  <Zeichen {...p}><path d="M5 10h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-4Z" /><path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16" /><path d="M8.5 3.5c-.8 1 .8 2-.1 3M12 3.5c-.8 1 .8 2-.1 3" /><path d="M4 21h14" /></Zeichen>
);
export const ZeichenHerz = (p) => (
  <Zeichen {...p}><path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.4 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" /><path d="M12 3v1.5M5.5 4.5l1 1M18.5 4.5l-1 1" /></Zeichen>
);
export const ZeichenSchild = (p) => (
  <Zeichen {...p}><path d="M12 3 5 6v5.5c0 4.3 2.9 7.7 7 9.5 4.1-1.8 7-5.2 7-9.5V6l-7-3Z" /><path d="m8.8 12 2.2 2.2 4.4-4.6" /></Zeichen>
);
export const ZeichenNest = (p) => (
  <Zeichen {...p}><path d="M3 12h18a9 6.5 0 0 1-18 0Z" /><path d="M5 15.5c4 1.6 10 1.6 14 0M7.5 18.5c3 .9 6 .9 9 0" /><path d="M12 9.6s-3-1.8-3-3.7A1.7 1.7 0 0 1 12 5a1.7 1.7 0 0 1 3 .9c0 1.9-3 3.7-3 3.7Z" /></Zeichen>
);
export const ZeichenBuch = (p) => (
  <Zeichen {...p}><path d="M12 6.5C10 5 7 4.6 3.5 5v13c3.5-.4 6.5 0 8.5 1.5 2-1.5 5-1.9 8.5-1.5V5C17 4.6 14 5 12 6.5Z" /><path d="M12 6.5v13" /></Zeichen>
);
export const ZeichenHaus = (p) => (
  <Zeichen {...p}><path d="M4 11 12 4l8 7" /><path d="M6 9.5V20h12V9.5" /><path d="M10 20v-5h4v5" /></Zeichen>
);
export const ZeichenHaeuser = (p) => (
  <Zeichen {...p}><path d="M2.5 12 7.5 7.5 12 11.5" /><path d="M4 11v8h7" /><path d="M10 10.5 15.5 5.5l6 5.5" /><path d="M12 9.5V19h8V10" /><path d="M15 19v-3.5h2V19" /></Zeichen>
);
export const ZeichenTandem = (p) => (
  <Zeichen {...p}><path d="M4.5 9.5A7.5 7.5 0 0 1 18 6.8" /><path d="m18.5 3.5-.3 3.5-3.4-.6" /><path d="M19.5 14.5A7.5 7.5 0 0 1 6 17.2" /><path d="m5.5 20.5.3-3.5 3.4.6" /><circle cx="9" cy="12" r="1.6" /><circle cx="15" cy="12" r="1.6" /></Zeichen>
);
export const ZeichenStern = (p) => (
  <Zeichen {...p}><path d="M12 3.5c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7Z" /><path d="M19 3.5v3M17.5 5h3M5 17.5v3M3.5 19h3" /></Zeichen>
);
export const ZeichenDrachen = (p) => (
  <Zeichen {...p}><path d="M13 3 20 10l-7 7-4-11 4-3Z" /><path d="M9 6l11 4M13 3v14" /><path d="M13 17c-1 2-3 2-4 1s-3-1-4 1" /></Zeichen>
);
export const ZeichenBrille = (p) => (
  <Zeichen {...p}><circle cx="7" cy="14" r="3.5" /><circle cx="17" cy="14" r="3.5" /><path d="M10.5 13.5c1-.8 2-.8 3 0" /><path d="M3.5 13.5 5 7.5M20.5 13.5 19 7.5" /></Zeichen>
);
export const ZeichenHausHerz = (p) => (
  <Zeichen {...p}><path d="M4 11 12 4l8 7" /><path d="M6 9.5V20h12V9.5" /><path d="M12 17s-3-1.8-3-3.8A1.6 1.6 0 0 1 12 12.4a1.6 1.6 0 0 1 3 .8c0 2-3 3.8-3 3.8Z" /></Zeichen>
);
export const ZeichenSanduhr = (p) => (
  <Zeichen {...p}><path d="M6.5 3h11M6.5 21h11" /><path d="M7.5 3c0 4.5 4.5 5.5 4.5 9s-4.5 4.5-4.5 9M16.5 3c0 4.5-4.5 5.5-4.5 9s4.5 4.5 4.5 9" /><path d="M9.5 18.5c1.2-1 3.8-1 5 0" /></Zeichen>
);
export const ZeichenPfeil = (p) => (
  <Zeichen {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Zeichen>
);
export const ZeichenHaken = (p) => (
  <Zeichen {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></Zeichen>
);
