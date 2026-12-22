import type { Ref } from 'react'

const WINDOWS = Array.from({ length: 11 }, (_, i) => i)

function Carriage({ name }: { name: string }) {
  return (
    <g>
      <path fill="#0e1824" stroke="#5093ab" d="M0 8L7 2H248L260 12V52H0Z" />
      <path fill="#962238" d="M0 35H260V45H0Z" />
      <path stroke="#ff5968" d="M0 36H260M4 7H252" />
      <path stroke="#35444e" strokeWidth="4" d="M3 49H259" />
      {WINDOWS.map((i) => (
        <g key={i}>
          <rect x={9 + i * 22} y="13" width="18" height="17" rx="1" fill="url(#ncart-glass)" opacity={i % 4 === 1 ? 0.52 : 1} />
          {i % 3 === 1 && <path d={`M${17 + i * 22} 31v-7q2-7 5 0l4 7Z`} fill="#1a2330" />}
        </g>
      ))}
      {[48, 195].map((x) => (
        <g key={x}>
          <path d={`M${x} 49v-39h35v39z`} stroke="#7c8790" fill="#151c29" />
          <path fill="url(#ncart-glass)" d={`M${x + 4} 13h11v16h-11zM${x + 20} 13h11v16h-11z`} />
        </g>
      ))}
      <path d="M4 52H245M36 55H70M185 55H223" stroke="#0b111a" strokeWidth="7" />
      <text x="130" y="43.5" textAnchor="middle" fill="#fff6c4" fontSize="9" fontWeight="700" fontStyle="italic">
        {name}
      </text>
    </g>
  )
}

export default function NcartTrain({ ref, name }: { ref?: Ref<SVGSVGElement>; name: string }) {
  return (
    <svg ref={ref} className="ncart" viewBox="0 0 1120 64" aria-hidden>
      <defs>
        <linearGradient id="ncart-glass" x2="0" y2="1">
          <stop stopColor="#eafffc" />
          <stop offset="1" stopColor="#5e8bad" />
        </linearGradient>
        <g id="ncart-car">
          <Carriage name={name} />
        </g>
      </defs>
      {[0, 1, 2, 3].map((i) => (
        <use key={i} href="#ncart-car" x={i * 264} />
      ))}
      <path d="M1051 3h22l39 36v14h-60" fill="#212c39" stroke="#54858f" />
      <path d="M1055 10h19l24 21h-43z" fill="url(#ncart-glass)" />
      <path d="M1052 36h55l5 10h-60Z" fill="#cd2449" />
      <circle cx="1108" cy="42" r="4" fill="#fff" />
    </svg>
  )
}
