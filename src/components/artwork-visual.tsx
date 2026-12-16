const scenes = [
  <g key="jeepney">
    <path d="M92 310V190l72-54h402l54 54v120H92Z" fill="#171717" stroke="#f4f1ec" strokeWidth="7" />
    <path d="M173 155h104v83H173zm128 0h131v83H301zm154 0h120v83H455z" fill="#0a0a0a" stroke="#8b0a14" strokeWidth="5" />
    <path d="M73 253h558v44H73z" fill="#8b0a14" /><path d="M118 310a38 38 0 1 0 76 0m329 0a38 38 0 1 0 76 0" fill="#0a0a0a" stroke="#f4f1ec" strokeWidth="7" />
    <path d="M53 350h594M102 95h64M524 74h50M230 74h34" stroke="#f4f1ec" strokeWidth="4" opacity=".62" />
    <circle cx="468" cy="111" r="18" fill="#8b0a14" />
  </g>,
  <g key="stairs">
    <path d="M90 350h116v-50h94v-52h97v-53h93v-49h89" fill="none" stroke="#f4f1ec" strokeWidth="10" />
    <path d="M91 350h116v-50h94v-52h97v-53h93v-49h89v205H91Z" fill="#171717" />
    <path d="M147 349V90m108 208V121m106 125V95m107 3V70m107 77V68" stroke="#8b0a14" strokeWidth="5" />
    <path d="M70 370h560M90 402h532" stroke="#f4f1ec" strokeWidth="3" opacity=".52" />
  </g>,
  <g key="thread">
    <path d="M85 85h470v300H85z" fill="#151515" stroke="#f4f1ec" strokeWidth="5" />
    <path d="m138 320 92-170 92 170 92-170 92 170" fill="none" stroke="#f4f1ec" strokeWidth="5" />
    <path d="M144 106c170 25 190 260 360 275" fill="none" stroke="#8b0a14" strokeWidth="12" />
    <circle cx="230" cy="151" r="14" fill="#8b0a14" /><circle cx="322" cy="320" r="14" fill="#8b0a14" /><circle cx="507" cy="378" r="14" fill="#8b0a14" />
  </g>,
  <g key="crossing">
    <path d="M80 105h520v280H80z" fill="#151515" />
    <path d="M95 335h500M127 379h52m45 0h52m45 0h52m45 0h52m45 0h52" stroke="#f4f1ec" strokeWidth="7" />
    <path d="M320 341V172m-25 34 25-35 25 35" fill="none" stroke="#8b0a14" strokeWidth="8" />
    <path d="M191 330v-97h52v97m91-1v-119h52v119m92 0v-83h52v83" fill="#0a0a0a" stroke="#f4f1ec" strokeWidth="5" />
    <circle cx="217" cy="215" r="17" fill="#8b0a14" /><circle cx="360" cy="190" r="16" fill="#8b0a14" />
  </g>,
  <g key="window">
    <path d="M98 65h480v320H98z" fill="#111" stroke="#f4f1ec" strokeWidth="7" />
    <path d="M337 69v314M103 220h470" stroke="#8b0a14" strokeWidth="7" />
    <path d="M118 202 220 92h95v110zm243 0 94-112h101v112z" fill="#f4f1ec" opacity=".13" />
    <path d="m119 374 204-148m46 151 204-148" stroke="#f4f1ec" strokeWidth="3" opacity=".6" />
  </g>,
  <g key="room">
    <path d="M95 360V80h470v280H95Z" fill="#161616" stroke="#f4f1ec" strokeWidth="5" />
    <path d="M320 80v280M95 222h470" stroke="#8b0a14" strokeWidth="5" />
    <path d="M194 356v-53h44v53m165 0v-74h46v74" fill="#0a0a0a" stroke="#f4f1ec" strokeWidth="4" />
    <path d="M320 121v57m-44-44 44-13 44 13" fill="none" stroke="#f4f1ec" strokeWidth="5" />
  </g>,
];

export function ArtworkVisual({ palette = 0, title, className = "" }: { palette?: number; title: string; className?: string }) {
  return (
    <div className={`art-visual palette-${palette % 6} ${className}`} role="img" aria-label={`Illustration placeholder for ${title}`}>
      <svg viewBox="0 0 700 460" aria-hidden="true" focusable="false">
        <defs>
          <pattern id={`grain-${palette}`} width="7" height="7" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="2" r=".7" fill="#f4f1ec" opacity=".25" />
            <circle cx="5" cy="6" r=".5" fill="#f4f1ec" opacity=".18" />
          </pattern>
        </defs>
        <rect width="700" height="460" fill="#0a0a0a" />
        <path d={`M${30 + palette * 4} 438 165 28h20L50 438z`} fill="#8b0a14" opacity=".38" />
        <g transform={`translate(${(palette % 3) * 9}, 0)`}>{scenes[palette % scenes.length]}</g>
        <rect width="700" height="460" fill={`url(#grain-${palette})`} />
        <path d="M24 24h32M24 24v32M676 436h-32m32 0v-32" stroke="#f4f1ec" strokeWidth="2" opacity=".55" />
      </svg>
      <span className="visual-index">TS—{String(palette + 1).padStart(2, "0")}</span>
    </div>
  );
}
