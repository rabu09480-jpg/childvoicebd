const blue = "#0aa5df";

function VoiceMark() {
  return (
    <g fill={blue}>
      <path d="M57 9C48 2 35 2 24 6 9 11 1 24 1 38c0 17 13 29 30 30 12 1 23-1 28-7 5-7-2-13-10-12-4 0-8 3-12 6-3 0-5 1-8 0l2-6c-8-2-13-8-13-15l-2 1 2-4-3 1c1-3 3-5 6-6-2-1-2-3-1-5l1 3c2-8 9-13 17-13 6 0 9 2 13 4 8 5 16-1 6-6Z" />
      <path d="M39 21c3 0 6 2 6 5 2 1 2 3 2 5l2 2c2 2-1 3-2 3 1 1 0 2-2 2l-2-1 3 3c1 3-4 3-6 5l-2 6-3 1 2-9c1-2 5-3 7-4l-3-3c2 0 4 0 5-2l-2-3c0-3-2-4-5-5 2 0 4 0 4-2Z" />
      <g fill="none" stroke={blue} strokeWidth="2.5" strokeLinecap="round">
        <path d="m54 33 6-4m-6 9 8-1m-8 5 6 3" />
      </g>
    </g>
  );
}

/** Scalable version of the supplied cyan-and-navy organisation identity. */
export default function BrandWordmark({
  name,
  light,
  compact,
}: {
  name: string;
  light: boolean;
  compact: boolean;
}) {
  const navy = light ? "#fff" : "#073d70";
  if (compact)
    return (
      <svg viewBox="0 0 65 72" role="img" aria-label={name} className="h-11 w-11">
        <VoiceMark />
      </svg>
    );
  return (
    <svg viewBox="0 0 298 91" role="img" aria-label={name} className="brand-wordmark">
      <VoiceMark />
      <g fill="none" stroke={blue} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M73 22v35m0-17c3-11 19-11 19 2v15m11-22v22m13-34-1 5v29" />
        <ellipse cx="136" cy="44.5" rx="12.2" ry="12.6" />
        <path d="M150 22v35" />
      </g>
      <circle cx="103" cy="23" r="6" fill={blue} />
      <g stroke={blue} strokeWidth="5.2" strokeLinecap="round">
        <path d="M103 2.8v9m-14-3.5 5.5 6.2m23-6.2-5.4 6.2" />
      </g>
      <g fill="none" stroke={navy} strokeWidth="9.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="m163.8 21.4 16 35.6 16.4-35.6M235 35v22m26-23c-17-9-22 23-6 23 3 0 6-1 8-3" />
        <path d="M291 53c-13 10-27-1-22-14 5-13 25-12 24 4h-24" strokeWidth="8.2" />
      </g>
      <ellipse cx="213" cy="44" rx="16.3" ry="16.1" fill={navy} />
      <path
        d="M213 52c-4-2.5-10-6.7-9-11 1-4 6-5 9-.7 3-4.3 8-3.3 9 .7 1 4.3-5 8.5-9 11Z"
        fill={light ? "#11344f" : "white"}
      />
      <circle cx="235" cy="22" r="5.3" fill={navy} />
      <path d="M2 80h49m195 0h49" fill="none" stroke={blue} strokeWidth="2.2" strokeLinecap="round" />
      <text
        x="61"
        y="87"
        textLength="176"
        lengthAdjust="spacing"
        fontFamily="Manrope, sans-serif"
        fontWeight="700"
        fontSize="19"
        fill={navy}
      >
        Bangladesh
      </text>
    </svg>
  );
}
