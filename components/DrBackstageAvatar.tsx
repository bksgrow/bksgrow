export default function DrBackstageAvatar({ size = 320 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size * 1.35}
      viewBox="0 0 240 324"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Ground shadow */}
      <ellipse cx="120" cy="318" rx="80" ry="10" fill="rgba(22,201,106,0.08)" />

      {/* White coat body */}
      <path
        d="M48 178 L28 322 L212 322 L192 178 Q158 155 120 159 Q82 155 48 178Z"
        fill="white"
      />

      {/* White coat inner shadow / lapels */}
      <path
        d="M100 162 L92 230 L120 208 L148 230 L140 162 Q120 150 100 162Z"
        fill="#EEEEEE"
      />

      {/* Green shirt */}
      <path
        d="M107 160 L120 200 L133 160 Q120 148 107 160Z"
        fill="#16C96A"
      />

      {/* Left arm */}
      <path d="M48 192 L22 288 L44 295 L66 202Z" fill="white" />
      {/* Left hand */}
      <ellipse
        cx="33"
        cy="298"
        rx="14"
        ry="9"
        fill="#F5C4A8"
        transform="rotate(-20 33 298)"
      />

      {/* Right arm */}
      <path d="M192 192 L218 278 L198 286 L174 202Z" fill="white" />

      {/* Clipboard */}
      <rect x="194" y="240" width="40" height="55" rx="4" fill="#F0F0F0" stroke="#DDDDDD" strokeWidth="1" />
      <rect x="202" y="233" width="24" height="10" rx="3" fill="#BBBBBB" />
      <line x1="200" y1="260" x2="228" y2="260" stroke="#CCCCCC" strokeWidth="1.5" />
      <line x1="200" y1="272" x2="228" y2="272" stroke="#CCCCCC" strokeWidth="1.5" />
      <line x1="200" y1="284" x2="222" y2="284" stroke="#CCCCCC" strokeWidth="1.5" />
      {/* Green checkmark */}
      <path
        d="M202 292 L208 298 L220 284"
        stroke="#16C96A"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Neck */}
      <rect x="106" y="150" width="28" height="22" rx="6" fill="#F5C4A8" />

      {/* Head */}
      <ellipse cx="120" cy="97" rx="51" ry="57" fill="#F5C4A8" />

      {/* Hair */}
      <path
        d="M69 90 C69 46 88 20 120 18 C152 20 171 46 171 90 C171 68 165 16 120 14 C75 16 69 68 69 90Z"
        fill="#1A1A1A"
      />
      {/* Side hair left */}
      <path d="M69 90 L69 108 C70 100 73 95 78 92 C73 90 69 92 69 90Z" fill="#1A1A1A" />
      {/* Side hair right */}
      <path d="M171 90 L171 108 C170 100 167 95 162 92 C167 90 171 92 171 90Z" fill="#1A1A1A" />

      {/* Ears */}
      <ellipse cx="69" cy="101" rx="9" ry="13" fill="#F5C4A8" />
      <ellipse cx="171" cy="101" rx="9" ry="13" fill="#F5C4A8" />

      {/* Glasses frame left */}
      <rect x="77" y="88" width="35" height="26" rx="11" fill="rgba(255,255,255,0.95)" stroke="#2A2A2A" strokeWidth="2.5" />
      {/* Glasses frame right */}
      <rect x="118" y="88" width="35" height="26" rx="11" fill="rgba(255,255,255,0.95)" stroke="#2A2A2A" strokeWidth="2.5" />
      {/* Bridge */}
      <line x1="112" y1="101" x2="118" y2="101" stroke="#2A2A2A" strokeWidth="2" />
      {/* Left temple */}
      <line x1="77" y1="101" x2="69" y2="100" stroke="#2A2A2A" strokeWidth="2" />
      {/* Right temple */}
      <line x1="153" y1="101" x2="162" y2="100" stroke="#2A2A2A" strokeWidth="2" />

      {/* Left pupil */}
      <circle cx="94" cy="101" r="8" fill="#1A1A1A" />
      {/* Right pupil */}
      <circle cx="135" cy="101" r="8" fill="#1A1A1A" />
      {/* Eye highlights */}
      <circle cx="97" cy="98" r="2.5" fill="white" />
      <circle cx="138" cy="98" r="2.5" fill="white" />

      {/* Eyebrows */}
      <path d="M80 83 Q94 77 108 83" stroke="#1A1A1A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M122 83 Q136 77 150 83" stroke="#1A1A1A" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* Nose */}
      <path d="M114 116 Q120 125 126 116" stroke="#DDA090" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Smile */}
      <path d="M103 134 Q120 148 137 134" stroke="#CC8877" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Teeth */}
      <path d="M107 135 Q120 147 133 135 Q120 150 107 135Z" fill="white" opacity="0.4" />

      {/* Cheeks */}
      <ellipse cx="86" cy="120" rx="14" ry="9" fill="#FFB6B6" opacity="0.2" />
      <ellipse cx="154" cy="120" rx="14" ry="9" fill="#FFB6B6" opacity="0.2" />

      {/* Stethoscope left tube */}
      <path
        d="M90 152 C78 164 72 180 70 196 C68 212 73 226 83 231 C93 236 107 230 110 218"
        stroke="#1A1A1A"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      {/* Stethoscope right tube */}
      <path
        d="M150 152 C162 164 168 180 170 196 C172 212 167 226 157 231 C147 236 133 230 130 218"
        stroke="#1A1A1A"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      {/* Earpieces */}
      <circle cx="90" cy="150" r="5" fill="#1A1A1A" />
      <circle cx="150" cy="150" r="5" fill="#1A1A1A" />
      {/* Diaphragm */}
      <circle cx="120" cy="220" r="14" fill="#16C96A" stroke="#0D9449" strokeWidth="2.5" />
      <circle cx="120" cy="220" r="6" fill="#0D9449" />

      {/* Name badge */}
      <rect x="91" y="248" width="58" height="32" rx="5" fill="#16C96A" />
      <text
        x="120"
        y="261"
        textAnchor="middle"
        fill="white"
        fontSize="7.5"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        DR. BACKSTAGE
      </text>
      <text
        x="120"
        y="273"
        textAnchor="middle"
        fill="rgba(255,255,255,0.75)"
        fontSize="6"
        fontFamily="Arial, sans-serif"
      >
        CRM-EMP 0001
      </text>
    </svg>
  )
}
