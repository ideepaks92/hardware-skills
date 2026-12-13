const ink = '#1b2433'
const teal = '#1f6278'
const copper = '#c4622d'
const green = '#1d6b45'
const red = '#8d3a2c'
const mute = '#9a9186'
const blue = '#2f6b8a'
const gold = '#b0893e'

function bg(): string {
  return `<rect width="320" height="180" fill="#fbf8f2"/>`
}

const scenes: Record<string, string> = {
  'pcb-design-review-release': `
    ${bg()}
    <rect x="36" y="28" width="200" height="124" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <circle cx="52" cy="44" r="4" fill="none" stroke="${mute}"/>
    <circle cx="220" cy="44" r="4" fill="none" stroke="${mute}"/>
    <circle cx="52" cy="136" r="4" fill="none" stroke="${mute}"/>
    <circle cx="220" cy="136" r="4" fill="none" stroke="${mute}"/>
    <path class="anim sv-draw" pathLength="100" d="M58 58 H150 V96 H210" fill="none" stroke="${teal}" stroke-width="2"/>
    <path class="anim sv-draw d1" pathLength="100" d="M58 78 H120 V120 H190" fill="none" stroke="${teal}" stroke-width="2"/>
    <path d="M168 70 H198" fill="none" stroke="${copper}" stroke-width="2"/>
    <path d="M168 78 H198" fill="none" stroke="${copper}" stroke-width="2"/>
    <g class="anim sv-pop">
      <path d="M196 62 l14 24 h-28 z" fill="${red}"/>
      <text x="196" y="80" text-anchor="middle" fill="#fbf8f2" font-size="11" font-family="IBM Plex Mono, monospace">!</text>
    </g>
    <text x="248" y="48" fill="${mute}" font-size="10" font-family="IBM Plex Mono, monospace">DRC</text>`,

  fea: `
    ${bg()}
    <path d="M70 130 H250 V108 H150 V52 H110 V108 H70 Z" fill="#efe6d8" stroke="${ink}" stroke-width="1.4"/>
    <path class="anim sv-wash" d="M110 108 H150 V70 H128 V108 Z" fill="${gold}"/>
    <path class="anim sv-wash d2" d="M128 90 H150 V70 H140 V90 Z" fill="${copper}"/>
    <path d="M40 130 H280" stroke="${mute}" stroke-width="1"/>
    <path d="M96 40 V28 H164" fill="none" stroke="${ink}" stroke-width="1"/>
    <path d="M124 28 v8" stroke="${ink}" stroke-width="1"/>
    <text x="168" y="32" fill="${ink}" font-size="10" font-family="IBM Plex Mono, monospace">σ</text>`,

  'kicad-design-review': `
    ${bg()}
    <rect x="28" y="24" width="264" height="132" fill="none" stroke="${mute}" stroke-width="1"/>
    <circle cx="70" cy="70" r="16" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <path d="M54 70 H86 M70 54 V86" stroke="${ink}" stroke-width="1"/>
    <rect x="150" y="54" width="36" height="32" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <path d="M186 70 H230" stroke="${ink}" stroke-width="1.4"/>
    <path class="anim sv-draw" pathLength="100" d="M86 70 H150" fill="none" stroke="${copper}" stroke-width="2.2"/>
    <circle class="anim sv-pop" cx="230" cy="70" r="5" fill="${red}"/>
    <text x="40" y="140" fill="${mute}" font-size="10" font-family="IBM Plex Mono, monospace">NET GND</text>`,

  'datasheet-reader': `
    ${bg()}
    <rect x="36" y="22" width="140" height="136" fill="#fff" stroke="${ink}" stroke-width="1.2"/>
    <path d="M48 40 H160 M48 52 H148 M48 64 H156" stroke="${mute}" stroke-width="1"/>
    <rect x="48" y="78" width="112" height="64" fill="none" stroke="${teal}" stroke-width="1"/>
    <path d="M48 94 H160 M48 110 H160 M48 126 H160 M76 78 V142 M112 78 V142" stroke="${teal}" stroke-width="0.8"/>
    <rect class="anim sv-scan" x="48" y="94" width="112" height="16" fill="${copper}" opacity="0.35"/>
    <rect x="190" y="78" width="96" height="36" fill="#fbf8f2" stroke="${copper}" stroke-width="1.2"/>
    <text x="198" y="100" fill="${ink}" font-size="10" font-family="IBM Plex Mono, monospace">Vmax 3.6</text>`,

  'spice-simulation': `
    ${bg()}
    <path d="M40 90 H90 L110 50 L130 130 L150 90 H190" fill="none" stroke="${teal}" stroke-width="1.6"/>
    <path d="M150 60 L190 90 L150 120 Z" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <path class="anim sv-draw" pathLength="100" d="M200 90 H250 L270 40 L290 140" fill="none" stroke="${copper}" stroke-width="1.8"/>
    <text x="40" y="40" fill="${mute}" font-size="10" font-family="IBM Plex Mono, monospace">VIN</text>
    <text x="230" y="40" fill="${mute}" font-size="10" font-family="IBM Plex Mono, monospace">VOUT</text>`,

  'emc-precompliance': `
    ${bg()}
    <path d="M40 140 H290" stroke="${ink}" stroke-width="1"/>
    <path d="M48 40 C90 50 110 120 140 90 C180 50 200 70 240 110 C260 130 275 80 290 60" fill="none" stroke="${red}" stroke-width="1.4" stroke-dasharray="4 3"/>
    <rect class="anim sv-rise" x="60" y="100" width="14" height="40" fill="${teal}"/>
    <rect class="anim sv-rise d1" x="90" y="80" width="14" height="60" fill="${teal}"/>
    <rect class="anim sv-rise d2" x="120" y="60" width="14" height="80" fill="${copper}"/>
    <rect class="anim sv-rise d3" x="160" y="96" width="14" height="44" fill="${teal}"/>
    <rect class="anim sv-rise d4" x="200" y="110" width="14" height="30" fill="${teal}"/>
    <text x="44" y="32" fill="${mute}" font-size="10" font-family="IBM Plex Mono, monospace">dBµV</text>`,

  'jlcpcb-fab': `
    ${bg()}
    <rect x="40" y="36" width="150" height="108" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <rect x="56" y="52" width="52" height="34" fill="none" stroke="${teal}" stroke-width="1.2"/>
    <rect x="118" y="52" width="52" height="34" fill="none" stroke="${teal}" stroke-width="1.2"/>
    <rect x="56" y="96" width="52" height="34" fill="none" stroke="${teal}" stroke-width="1.2"/>
    <rect x="118" y="96" width="52" height="34" fill="none" stroke="${teal}" stroke-width="1.2"/>
    <g class="anim sv-pop">
      <circle cx="70" cy="64" r="3" fill="${copper}"/>
      <circle cx="96" cy="74" r="3" fill="${copper}"/>
      <circle cx="136" cy="62" r="3" fill="${copper}"/>
      <circle cx="156" cy="78" r="3" fill="${copper}"/>
    </g>
    <text x="210" y="70" fill="${ink}" font-size="11" font-family="IBM Plex Mono, monospace">BOM</text>
    <path class="anim sv-draw" pathLength="100" d="M208 84 l16 16 l28 -32" fill="none" stroke="${green}" stroke-width="2"/>`,

  'kicad-pcb-layout': `
    ${bg()}
    <rect x="48" y="30" width="224" height="120" fill="#e7f2ef" stroke="${ink}" stroke-width="1.4"/>
    <circle cx="78" cy="58" r="5" fill="none" stroke="${mute}"/>
    <circle cx="78" cy="122" r="5" fill="none" stroke="${mute}"/>
    <circle cx="242" cy="58" r="5" fill="none" stroke="${mute}"/>
    <circle cx="242" cy="122" r="5" fill="none" stroke="${mute}"/>
    <path class="anim sv-draw" pathLength="100" d="M90 58 H140 V100 H210 V70 H236" fill="none" stroke="${copper}" stroke-width="2.2"/>
    <path class="anim sv-draw d2" pathLength="100" d="M90 122 H160 V86 H230" fill="none" stroke="${teal}" stroke-width="2.2"/>`,

  'build123d-cad': `
    ${bg()}
    <path d="M70 120 L150 80 L230 120 L150 160 Z" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <path class="anim sv-draw" pathLength="100" d="M70 120 L70 70 L150 30 L150 80" fill="none" stroke="${teal}" stroke-width="1.6"/>
    <path class="anim sv-draw d1" pathLength="100" d="M150 30 L230 70 L230 120" fill="none" stroke="${teal}" stroke-width="1.6"/>
    <path class="anim sv-draw d2" pathLength="100" d="M150 80 L150 30" fill="none" stroke="${copper}" stroke-width="1.4"/>
    <text x="40" y="36" fill="${mute}" font-size="10" font-family="IBM Plex Mono, monospace">extrude</text>`,

  'engineering-drawing': `
    ${bg()}
    <rect x="36" y="28" width="248" height="124" fill="#fff" stroke="${ink}" stroke-width="1"/>
    <rect x="56" y="48" width="70" height="46" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <rect x="150" y="48" width="46" height="70" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <path class="anim sv-draw" pathLength="100" d="M56 112 H126" fill="none" stroke="${copper}" stroke-width="1"/>
    <path d="M56 108 v8 M126 108 v8" stroke="${copper}" stroke-width="1"/>
    <text x="78" y="126" fill="${ink}" font-size="10" font-family="IBM Plex Mono, monospace">42</text>
    <path class="anim sv-draw d2" pathLength="100" d="M206 48 V118" fill="none" stroke="${teal}" stroke-width="1"/>
    <path d="M202 48 h8 M202 118 h8" stroke="${teal}" stroke-width="1"/>`,

  'text-to-cad-fea': `
    ${bg()}
    <path d="M50 70 H270 V96 H50 Z" fill="#efe6d8" stroke="${ink}" stroke-width="1.4"/>
    <path class="anim sv-wash" d="M150 70 H210 V96 H150 Z" fill="${gold}"/>
    <path class="anim sv-wash d2" d="M180 70 H200 V96 H180 Z" fill="${copper}"/>
    <path d="M160 48 V70" stroke="${ink}" stroke-width="1.4"/>
    <path d="M152 56 l8 -10 l8 10" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <path class="anim sv-draw" pathLength="100" d="M50 110 Q160 150 270 122" fill="none" stroke="${teal}" stroke-width="1.6"/>
    <text x="40" y="36" fill="${mute}" font-size="10" font-family="IBM Plex Mono, monospace">δ</text>`,

  'print3d-prep': `
    ${bg()}
    <path d="M110 150 H210 L196 40 H124 Z" fill="none" stroke="${mute}" stroke-width="1"/>
    <path class="anim sv-layer" d="M124 132 H196" stroke="${teal}" stroke-width="2"/>
    <path class="anim sv-layer d1" d="M128 116 H192" stroke="${teal}" stroke-width="2"/>
    <path class="anim sv-layer d2" d="M132 100 H188" stroke="${copper}" stroke-width="2"/>
    <path class="anim sv-layer d3" d="M136 84 H184" stroke="${teal}" stroke-width="2"/>
    <path class="anim sv-layer d4" d="M140 68 H180" stroke="${teal}" stroke-width="2"/>
    <path class="anim sv-layer d5" d="M146 52 H174" stroke="${ink}" stroke-width="2"/>`,

  cadquery: `
    ${bg()}
    <path d="M48 120 H140 V70 H48 Z" fill="none" stroke="${mute}" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="48" y="48" fill="${mute}" font-size="10" font-family="IBM Plex Mono, monospace">workplane</text>
    <circle class="anim sv-pop" cx="94" cy="95" r="16" fill="none" stroke="${teal}" stroke-width="1.6"/>
    <path class="anim sv-draw d2" pathLength="100" d="M150 140 L210 110 L270 140 L210 170 Z" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <path class="anim sv-draw d3" pathLength="100" d="M150 140 V90 L210 60 V110" fill="none" stroke="${copper}" stroke-width="1.4"/>
    <circle cx="210" cy="115" r="8" fill="none" stroke="${teal}" stroke-width="1.4"/>`,

  'structural-analysis': `
    ${bg()}
    <path d="M80 130 H240 L220 50 H100 Z" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <path d="M100 70 H220 M100 90 H220 M100 110 H220" stroke="${mute}" stroke-width="1"/>
    <path class="anim sv-wash" d="M140 50 H180 L172 130 H148 Z" fill="${copper}" opacity="0.8"/>
    <text x="40" y="40" fill="${ink}" font-size="12" font-family="IBM Plex Mono, monospace">SF</text>
    <text class="anim sv-pop" x="70" y="42" fill="${green}" font-size="14" font-family="IBM Plex Mono, monospace">2.4</text>`,

  'quick-fea': `
    ${bg()}
    <path d="M60 130 L120 40 H220 L260 130 Z" fill="none" stroke="${ink}" stroke-width="1.2"/>
    <path d="M120 40 L160 130 M180 40 L150 130 M200 70 L120 100 M220 90 L160 130" stroke="${mute}" stroke-width="0.8"/>
    <path class="anim sv-wash" d="M150 70 L190 60 L180 110 L140 100 Z" fill="${gold}"/>
    <path class="anim sv-wash d2" d="M165 78 L182 72 L176 96 L160 92 Z" fill="${copper}"/>`,

  'dfm-review': `
    ${bg()}
    <path d="M70 50 H200 V130 H70 Z" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <path d="M200 80 H230 V110 H200" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <path class="anim sv-draw" pathLength="100" d="M250 70 H210" fill="none" stroke="${copper}" stroke-width="1.6"/>
    <path d="M218 64 l-10 6 l10 6" fill="none" stroke="${copper}" stroke-width="1.6"/>
    <g class="anim sv-pop">
      <circle cx="230" cy="95" r="10" fill="none" stroke="${red}" stroke-width="1.6"/>
      <path d="M224 89 l12 12 M236 89 l-12 12" stroke="${red}" stroke-width="1.4"/>
    </g>
    <text x="70" y="160" fill="${mute}" font-size="10" font-family="IBM Plex Mono, monospace">undercut</text>`,

  'drawing-gdt-review': `
    ${bg()}
    <rect x="30" y="24" width="260" height="132" fill="#fff" stroke="${ink}" stroke-width="1"/>
    <circle cx="110" cy="86" r="28" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <path d="M110 50 V122 M82 86 H138" stroke="${mute}" stroke-width="0.8"/>
    <rect x="150" y="48" width="120" height="22" fill="none" stroke="${ink}" stroke-width="1.2"/>
    <path d="M174 48 V70" stroke="${ink}" stroke-width="1"/>
    <text x="156" y="64" fill="${ink}" font-size="12" font-family="IBM Plex Mono, monospace">⌖</text>
    <text class="anim sv-pop" x="186" y="64" fill="${copper}" font-size="11" font-family="IBM Plex Mono, monospace">Ø0.1 A</text>`,

  'tolerance-stackup': `
    ${bg()}
    <rect x="40" y="70" width="50" height="36" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <rect x="96" y="70" width="40" height="36" fill="none" stroke="${teal}" stroke-width="1.4"/>
    <rect x="142" y="70" width="46" height="36" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <path d="M194 88 H230" stroke="${mute}" stroke-width="1"/>
    <text x="48" y="64" fill="${ink}" font-size="11" font-family="IBM Plex Mono, monospace">12</text>
    <text x="104" y="64" fill="${teal}" font-size="11" font-family="IBM Plex Mono, monospace">+8</text>
    <text x="148" y="64" fill="${ink}" font-size="11" font-family="IBM Plex Mono, monospace">−5</text>
    <text class="anim sv-pop" x="200" y="64" fill="${copper}" font-size="13" font-family="IBM Plex Mono, monospace">15</text>
    <path class="anim sv-draw" pathLength="100" d="M40 120 H230" fill="none" stroke="${copper}" stroke-width="1.2"/>`,

  'material-selection': `
    ${bg()}
    <path d="M48 150 V30 M48 150 H290" stroke="${ink}" stroke-width="1.2"/>
    <path d="M48 40 L250 140" stroke="${mute}" stroke-width="1" stroke-dasharray="3 3"/>
    <circle cx="90" cy="120" r="7" fill="none" stroke="${teal}" stroke-width="1.4"/>
    <circle cx="140" cy="90" r="9" fill="none" stroke="${teal}" stroke-width="1.4"/>
    <circle class="anim sv-pop" cx="200" cy="70" r="8" fill="${copper}"/>
    <text x="56" y="28" fill="${mute}" font-size="10" font-family="IBM Plex Mono, monospace">E</text>
    <text x="262" y="166" fill="${mute}" font-size="10" font-family="IBM Plex Mono, monospace">ρ</text>`,

  'cfd-simulation-setup': `
    ${bg()}
    <path d="M40 90 H110 C140 90 150 50 180 50 C210 50 220 90 250 90 H290" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <path d="M40 110 H120 C145 110 155 140 185 140 C215 140 225 110 255 110 H290" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <path class="anim sv-flow" d="M36 70 H290" fill="none" stroke="${teal}" stroke-width="1.3"/>
    <path class="anim sv-flow d1" d="M36 100 H120" fill="none" stroke="${teal}" stroke-width="1.3"/>
    <path class="anim sv-flow d2" d="M36 128 H290" fill="none" stroke="${copper}" stroke-width="1.3"/>`,

  'freecad-user': `
    ${bg()}
    <rect x="50" y="80" width="90" height="60" fill="none" stroke="${mute}" stroke-width="1" stroke-dasharray="3 3"/>
    <path class="anim sv-draw" pathLength="100" d="M70 130 L70 60 L160 40 L160 110 Z" fill="none" stroke="${teal}" stroke-width="1.6"/>
    <path class="anim sv-draw d2" pathLength="100" d="M160 40 L230 70 L230 140 L160 110" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <circle class="anim sv-pop" cx="190" cy="96" r="10" fill="#fbf8f2" stroke="${copper}" stroke-width="1.6"/>`,

  openscad: `
    ${bg()}
    <path d="M50 120 L110 90 L170 120 L110 150 Z" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <path d="M50 120 V70 L110 40 V90" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <path d="M110 40 L170 70 V120" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <circle class="anim sv-pop" cx="210" cy="90" r="28" fill="none" stroke="${copper}" stroke-width="1.6"/>
    <text x="40" y="36" fill="${mute}" font-size="10" font-family="IBM Plex Mono, monospace">difference</text>`,

  'low-power-iot': `
    ${bg()}
    <rect x="36" y="60" width="36" height="60" rx="3" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <rect x="48" y="52" width="12" height="8" fill="${ink}"/>
    <rect class="anim sv-rise" x="100" y="70" width="22" height="70" fill="${copper}"/>
    <rect class="anim sv-rise d2" x="140" y="110" width="22" height="30" fill="${teal}"/>
    <rect class="anim sv-rise d4" x="180" y="128" width="22" height="12" fill="${green}"/>
    <text x="96" y="48" fill="${mute}" font-size="10" font-family="IBM Plex Mono, monospace">TX</text>
    <text x="132" y="48" fill="${mute}" font-size="10" font-family="IBM Plex Mono, monospace">idle</text>
    <text x="172" y="48" fill="${mute}" font-size="10" font-family="IBM Plex Mono, monospace">sleep</text>`,

  'mujoco-spec-editing': `
    ${bg()}
    <circle cx="70" cy="120" r="8" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <path d="M70 120 L130 70" stroke="${ink}" stroke-width="3"/>
    <circle cx="130" cy="70" r="6" fill="${copper}"/>
    <g class="anim sv-swing">
      <path d="M130 70 L200 96" stroke="${teal}" stroke-width="3"/>
      <circle cx="200" cy="96" r="7" fill="none" stroke="${ink}" stroke-width="1.4"/>
    </g>
    <path d="M40 140 H260" stroke="${mute}" stroke-width="1"/>
    <text x="40" y="36" fill="${mute}" font-size="10" font-family="IBM Plex Mono, monospace">hinge</text>`,

  ros2: `
    ${bg()}
    <circle cx="70" cy="90" r="22" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <circle cx="170" cy="50" r="22" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <circle cx="250" cy="120" r="22" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <text x="58" y="94" fill="${ink}" font-size="9" font-family="IBM Plex Mono, monospace">cam</text>
    <text x="156" y="54" fill="${ink}" font-size="9" font-family="IBM Plex Mono, monospace">nav</text>
    <text x="236" y="124" fill="${ink}" font-size="9" font-family="IBM Plex Mono, monospace">cmd</text>
    <path class="anim sv-flow" d="M92 82 L148 58" fill="none" stroke="${teal}" stroke-width="1.6"/>
    <path class="anim sv-flow d2" d="M190 66 L232 104" fill="none" stroke="${copper}" stroke-width="1.6"/>`,

  lerobot: `
    ${bg()}
    <path d="M40 130 H120" stroke="${mute}" stroke-width="1"/>
    <path d="M60 130 V90 L100 60" stroke="${ink}" stroke-width="2.4"/>
    <circle cx="100" cy="60" r="5" fill="${ink}"/>
    <g class="anim sv-swing">
      <path d="M180 130 V96 L230 78" stroke="${teal}" stroke-width="2.4"/>
      <circle cx="230" cy="78" r="5" fill="${copper}"/>
    </g>
    <path d="M160 140 H280" stroke="${mute}" stroke-width="1"/>
    <text x="40" y="40" fill="${mute}" font-size="10" font-family="IBM Plex Mono, monospace">leader</text>
    <text x="180" y="40" fill="${teal}" font-size="10" font-family="IBM Plex Mono, monospace">follower</text>`,

  'isaaclab-environments': `
    ${bg()}
    <g fill="none" stroke="${ink}" stroke-width="1">
      <rect x="40" y="36" width="52" height="40"/>
      <rect x="100" y="36" width="52" height="40"/>
      <rect x="160" y="36" width="52" height="40"/>
      <rect x="220" y="36" width="52" height="40"/>
      <rect x="40" y="88" width="52" height="40"/>
      <rect x="100" y="88" width="52" height="40"/>
      <rect x="160" y="88" width="52" height="40"/>
      <rect x="220" y="88" width="52" height="40"/>
    </g>
    <rect class="anim sv-tile" x="102" y="38" width="48" height="36" fill="${teal}" opacity="0.35"/>
    <rect class="anim sv-tile d2" x="162" y="90" width="48" height="36" fill="${copper}" opacity="0.4"/>
    <rect class="anim sv-tile d4" x="42" y="90" width="48" height="36" fill="${green}" opacity="0.35"/>`,

  'isaaclab-sensors-actuators': `
    ${bg()}
    <path d="M60 140 V90 L120 70" stroke="${ink}" stroke-width="3"/>
    <circle cx="120" cy="70" r="5" fill="${ink}"/>
    <rect x="112" y="48" width="28" height="16" fill="none" stroke="${teal}" stroke-width="1.4"/>
    <path class="anim sv-draw" pathLength="100" d="M140 56 L210 30 L210 90 L140 64" fill="none" stroke="${teal}" stroke-width="1"/>
    <circle class="anim sv-pop" cx="120" cy="110" r="6" fill="${copper}"/>
    <text x="160" y="150" fill="${mute}" font-size="10" font-family="IBM Plex Mono, monospace">contact</text>`,

  'isaaclab-manipulation': `
    ${bg()}
    <path d="M40 140 H200" stroke="${mute}" stroke-width="1.2"/>
    <rect x="150" y="112" width="28" height="28" fill="#efe6d8" stroke="${ink}" stroke-width="1.2"/>
    <path d="M50 140 V80 L110 60" stroke="${ink}" stroke-width="2.6"/>
    <g class="anim sv-reach">
      <path d="M110 60 L150 100" stroke="${teal}" stroke-width="2.6"/>
      <path d="M146 92 v16 M162 92 v16" stroke="${copper}" stroke-width="2"/>
    </g>`,

  'isaaclab-train-rl': `
    ${bg()}
    <path d="M40 150 H290 M40 150 V30" stroke="${ink}" stroke-width="1.2"/>
    <path class="anim sv-draw" pathLength="100" d="M50 130 C80 128 90 110 120 100 C160 84 170 70 210 58 C240 48 260 40 280 36" fill="none" stroke="${copper}" stroke-width="2"/>
    <circle class="anim sv-pop" cx="280" cy="36" r="4" fill="${teal}"/>
    <text x="48" y="28" fill="${mute}" font-size="10" font-family="IBM Plex Mono, monospace">reward</text>`,
}

export function sceneInner(slug: string): string {
  const scene = scenes[slug]
  if (scene === undefined) {
    throw new Error(`No visual for skill ${slug}`)
  }
  return scene
}

export function sceneSlugs(): string[] {
  return Object.keys(scenes)
}
