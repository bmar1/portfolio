import { useId } from 'react'

const WINDOWS = Array.from({ length: 11 }, (_, i) => i)
// Window centers, with pairs of riders sharing some of the wider panes.
const RIDERS = [[16, 103, 132, 169], [37, 120, 129, 194, 237], [19, 105, 152], [40, 96, 108, 169, 236, 245]]

function Carriage({ name, glass }: { name: string; glass: string }) {
  return (
    <g>
      <path fill="#101326" stroke="#6e99ad" d="M0 8L7 2H248L260 12V52H0Z" />
      <path d="M25 1h36l5-4h36l4 4h16m38 0 8-5h42l5 5" stroke="#324457" strokeWidth="1.5" fill="#091221" />
      <path fill="#962238" d="M0 35H260V45H0Z" />
      <path stroke="#ff5968" d="M0 36H260M4 7H252" />
      <path stroke="#35444e" strokeWidth="4" d="M3 49H259" />
      {WINDOWS.map((i) => (
        <g key={i}>
          <rect x={9 + i * 22} y="13" width="18" height="17" rx="1" fill={glass} opacity={i % 4 === 1 ? 0.52 : 1} />
          <path d={`M${9 + i * 22} 14h18`} stroke="#fbfeff" strokeWidth=".9" />
          <path d={`M${12 + i * 22} 37l-4 6m8-6-4 6`} stroke="#ec5472" opacity=".55" />
        </g>
      ))}
      {[48, 195].map((x) => (
        <g key={x}>
          <path d={`M${x} 49v-39h35v39z`} stroke="#7c8790" fill="#151c29" />
          <path fill={glass} d={`M${x + 4} 13h11v16h-11zM${x + 20} 13h11v16h-11z`} />
          <path d={`M${x + 17} 11v37m-3-17v6m7-6v6`} stroke="#6f8493" />
          <path d={`M${x + 3} 47h29`} stroke="#efbe69" strokeDasharray="2 2" />
        </g>
      ))}
      <path d="M4 52H245M36 55H70M185 55H223" stroke="#0b111a" strokeWidth="7" />
      <path d="M9 51h35m42 0h80m67 0h24M38 58h28m119 0h39" stroke="#3a515d" />
      <path d="M105 35h50v10h-50Z" fill="#190f1c" />
      <text x="130" y="43.5" textAnchor="middle" fill="#ffcf74" fontFamily="monospace" fontSize="8" fontWeight="700">
        {name}
      </text>
    </g>
  )
}

export default function NcartTrain({ name, streetcar }: { name: string; streetcar: boolean }) {
  const id = useId()
  const glass = `url(#${id}-glass)`
  return (
    <svg className={streetcar ? 'ncart streetcar' : 'ncart'} viewBox="0 0 1120 64" aria-hidden>
      <defs>
        <linearGradient id={`${id}-glass`} x2="0" y2="1">
          <stop stopColor="#eafffc" />
          <stop offset=".3" stopColor="#a3edff" />
          <stop offset="1" stopColor="#4573a1" />
        </linearGradient>
        <linearGradient id={`${id}-reflections`}>
          <stop stopColor="#fd3189" stopOpacity=".14" />
          <stop offset=".19" stopColor="#4bc5fe" stopOpacity=".04" />
          <stop offset=".42" stopColor="#4bc5fe" stopOpacity=".26" />
          <stop offset=".68" stopColor="#811040" stopOpacity=".06" />
          <stop offset=".93" stopColor="#ff298a" stopOpacity=".17" />
          <stop offset="1" stopColor="#29ffe5" stopOpacity=".07" />
        </linearGradient>
        <path id={`${id}-rider`} d="M-5 0v-5q0-3 3-3c-3-8 8-8 5 0q4 1 4 8Z" fill="#101326" />
        {!streetcar && <g id={`${id}-car`}><Carriage name={name} glass={glass} /></g>}
      </defs>
      {streetcar ? (
        <g transform="translate(412 -10) scale(1.25)">
          <path d="M162 2l38-19-55-14h65" fill="none" stroke="#92a0aa" strokeWidth="3" />
          <rect x="0" y="1" width="518" height="50" rx="13" fill="#d93b42" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${i * 128} 0)`}>
              <path d="M5 2h116v42H5Z" fill="#ebede8" />
              <path d="M5 9h116v25H5Z" fill="#0a131d" />
              <path d="M9 12h38v17H9zm46 0h22v17H55zm27 0h33v17H82Z" fill={glass} />
              {i !== 3 && <use href={`#${id}-rider`} x={i === 0 ? 38 : 25} y={29} />}
              <use href={`#${id}-rider`} x={i % 2 ? 90 : 102} y={29} />
              <path d="M42 13v16m24-16v16m29-16v16m-89 9h113" stroke="#182c43" strokeWidth="1" />
              <path d="M51 5h29v43H51Z" stroke="#172632" fill="none" strokeWidth="3" />
              <path d="M120 3h10v45h-10Z" fill="#38434a" />
              <path d="M16 52h27m50 0h22" stroke="#11161d" strokeWidth="6" />
            </g>
          ))}
          <path d="M505 0h19q19 1 28 39v10h-47Z" fill="#e33440" />
          <path d="M509 7h18l16 25h-34Z" fill="#192b3c" />
          <path d="M511 10h12l15 19h-5l-11-12h-11Z" fill="#6baec8" />
          <path d="M3 3h510v41H3Z" fill={`url(#${id}-reflections)`} />
          <rect x="395" y="11" width="42" height="18" fill="#101820" />
          <text x="397" y="23" fontSize="7" fill="#ffdc60">501 QUEEN</text>
          <circle cx="546" cy="41" r="4" fill="white" />
        </g>
      ) : (
        <g>
          {RIDERS.map((riders, i) => (
            <g key={i} transform={`translate(${i * 264} 0)`}>
              <use href={`#${id}-car`} />
              {riders.map((x) => <use key={x} href={`#${id}-rider`}
                transform={`translate(${x} 30) scale(.8 ${.7 + x % 4 * .1})`} />)}
            </g>
          ))}
          <path d="M2 10h1044v37H2Z" fill={`url(#${id}-reflections)`} />
          <path d="M0 37H5v6H0Z" fill="#ff839c" />
          <path d="M1051 3h22l39 36v14h-60" fill="#212c39" stroke="#54858f" />
          <path d="M1055 10h19l24 21h-43z" fill={glass} />
          <path d="M1052 36h55l5 10h-60Z" fill="#cd2449" />
          <circle cx="1108" cy="42" r="4" fill="#fff" />
        </g>
      )}
    </svg>
  )
}
