const posters = [
  { x: 30, bg: '#0F766E', fill: '#FFEEDE', line: '#FFEEDE' },
  { x: 150, bg: '#F59E0B', fill: '#472A00', line: '#472A00' },
  { x: 270, bg: '#1E293B', fill: '#FAF9F6', line: '#FAF9F6' },
]

const gridIcons = Array.from({ length: 12 }, (_, index) => index)

function BrandingArt() {
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="400" height="260" fill="#F4EBDC" />
      <circle cx="356" cy="46" r="26" fill="#F59E0B" />
      <rect x="46" y="54" width="132" height="152" rx="10" fill="#6B4423" />
      <rect x="46" y="54" width="132" height="34" fill="#59361D" />
      <circle cx="112" cy="146" r="32" fill="#F4EBDC" />
      <path d="M94 158c6-15 30-15 36 0Z" fill="#0F766E" />
      <ellipse cx="112" cy="136" rx="13" ry="10" fill="#6B4423" />
      <path d="M112 127c3 6 3 13 0 19" stroke="#F4EBDC" strokeWidth="2.2" fill="none" />
      <path d="M226 100h74l-9 106h-56z" fill="#FFFFFF" stroke="#E3D5BE" strokeWidth="3" />
      <rect x="220" y="88" width="86" height="18" rx="9" fill="#0F766E" />
      <rect x="242" y="132" width="42" height="32" rx="6" fill="#F4EBDC" />
      <circle cx="263" cy="148" r="11" fill="#6B4423" />
      <rect x="308" y="176" width="66" height="46" rx="8" fill="#0F766E" />
      <rect x="320" y="192" width="42" height="6" rx="3" fill="#FFEEDE" />
      <rect x="320" y="204" width="28" height="6" rx="3" fill="#FFEEDE" opacity="0.7" />
      <rect x="46" y="220" width="120" height="10" rx="5" fill="#6B4423" opacity="0.35" />
    </svg>
  )
}

function PosterArt() {
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="400" height="260" fill="#FFEEDE" />
      {posters.map((poster) => (
        <g key={poster.x} transform={`translate(${poster.x} 34)`}>
          <rect width="100" height="192" rx="8" fill={poster.bg} />
          <circle cx="50" cy="62" r="17" fill={poster.fill} />
          <rect
            x="30"
            y="88"
            width="13"
            height="34"
            rx="6.5"
            fill={poster.fill}
            transform="rotate(-16 36 105)"
          />
          <rect
            x="57"
            y="88"
            width="13"
            height="34"
            rx="6.5"
            fill={poster.fill}
            transform="rotate(16 63 105)"
          />
          <rect x="24" y="146" width="52" height="8" rx="4" fill={poster.line} />
          <rect x="34" y="162" width="32" height="8" rx="4" fill={poster.line} opacity="0.75" />
        </g>
      ))}
    </svg>
  )
}

function InterfaceArt() {
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="400" height="260" fill="#FAF9F6" />
      <rect x="248" y="30" width="112" height="200" rx="16" fill="#FFFFFF" stroke="#D9E5E2" strokeWidth="3" />
      <rect x="262" y="50" width="84" height="14" rx="7" fill="#0F766E" />
      {[0, 1, 2, 3].map((row) => (
        <rect key={row} x="262" y={78 + row * 32} width="84" height="22" rx="6" fill="#E8F3F0" />
      ))}
      {gridIcons.map((icon) => {
        const x = 40 + (icon % 4) * 46
        const y = 46 + Math.floor(icon / 4) * 46
        return (
          <g key={icon}>
            <rect x={x} y={y} width="36" height="36" rx="10" fill="#FFFFFF" stroke="#D9E5E2" strokeWidth="2" />
            <circle cx={x + 18} cy={y + 18} r="7" fill="none" stroke="#0F766E" strokeWidth="2.5" />
          </g>
        )
      })}
      <rect x="40" y="196" width="150" height="10" rx="5" fill="#FFEEDE" />
      <rect x="40" y="214" width="104" height="10" rx="5" fill="#E8F3F0" />
    </svg>
  )
}

const variants = {
  branding: BrandingArt,
  poster: PosterArt,
  interface: InterfaceArt,
}

export default function WorkArt({ variant }) {
  const Art = variants[variant] ?? BrandingArt
  return <Art />
}
