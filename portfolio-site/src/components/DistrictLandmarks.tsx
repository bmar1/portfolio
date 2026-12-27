import type { ReactNode } from 'react'
import './districtLandmarks.css'

const aqua = '#64f4ff'
const pink = '#ff50c6'
const yellow = '#fcee0a'
const blue = '#417eff'
const ink = '#07112b'

interface BlockProps {
  x: number
  y: number
  w: number
  h: number
  d: number
  trim?: string
  children?: ReactNode
}

/** Anchor a building at its left foot. Signs and windows share the front wall's projection. */
function Block({ x, y, w, h, d, trim = blue, children }: BlockProps) {
  return (
    <g transform={`translate(${x} ${y - h})`} strokeWidth="1">
      <path transform={`translate(0 ${h}) skewY(14.036)`} d={`M0 0h${w}l${d} ${-d * .827}l-10 ${d * .827 + 6}h${-w}Z`} fill="#020a28" opacity=".7" />
      <g transform={`translate(${w} ${w / 4}) skewY(-30)`}>
        <rect width={d} height={h} fill="#16366d" stroke={ink} />
        <rect width={d} height={h} fill="url(#nc-office)" opacity=".55" />
        <path d={`M${d} 0V${h}`} stroke={trim} />
      </g>
      <g transform="skewY(14.036)">
        <rect width={w} height={h} fill={ink} stroke="#010718" strokeWidth="2" />
        <rect width={w} height={h} fill="url(#nc-office)" />
        {children}
        <path d={`M0 0V${h}M${w} 0V${h}`} stroke={trim} />
        <path d={`M0 0l${d} ${-d * .827}h${w}L${w} 0Z`} fill="#22468c" stroke={trim} />
        <path d={`M0 0H${w}`} stroke={aqua} />
      </g>
    </g>
  )
}

function CityCenter() {
  return (
    <g>
      {/* The Memorial Park terrace fits between the two existing circular roads. */}
      <g transform="translate(354 337)">
        <circle r="56" stroke={ink} strokeWidth="12" />
        <circle r="56" stroke="#285697" strokeWidth="8" strokeDasharray="6 1" />
        <circle r="59" stroke={aqua} strokeWidth="2" strokeDasharray="51 5 7 3 4 23" />
        <circle r="52" stroke={pink} strokeWidth="2" strokeDasharray="6 3 36 19" />
        <circle r="44" fill="#0a2153" stroke={blue} />
        <circle r="39" stroke="#378eff" strokeWidth="6" strokeDasharray="1 2" />
      </g>
      <g className="district-towers">
        <Block x={310} y={272} w={15} h={38} d={9} />
        <Block x={366} y={262} w={11} h={47} d={6} />
        <Block x={392} y={278} w={20} h={65} d={10}>
          <path d="M5 0v52L15 41V0" fill="#0c2153" stroke={aqua} />
          <path d="M10 4v25" stroke={blue} strokeWidth="4" />
        </Block>
        <Block x={265} y={284} w={19} h={47} d={10} trim={pink} />
        {/* Split crown, black glass and a bank of aerials. */}
        <path d="M301 223v-28m10 29v-36m-4 32v-19m12 22v-23" stroke={blue} strokeWidth="1.5" />
        <path d="M311 191v-4m8 15v-3" stroke={pink} strokeWidth="2" />
        <Block x={288} y={299} w={25} h={83} d={12} trim={aqua}>
          <path d="M3 0v30l5 7V0h11v34l-5 9v37H7V43L1 34V0" fill="#071026" />
          <path d="M1 0v33l9 13 10-16V0M10 46v33" stroke={aqua} strokeWidth="2" />
          <path d="M5 3v19M16 3v19" stroke={blue} strokeWidth="3" />
          <path d="M8 4h5M8 7h5M8 10h5" stroke={pink} />
        </Block>
        <Block x={275} y={317} w={19} h={48} d={8}>
          <path d="M3 4h12v23H3Z" fill="#2834b7" stroke={pink} />
          <path d="M5 17l8-9-4 8h5L5 25l4-8Z" fill={pink} />
        </Block>
        <Block x={436} y={313} w={19} h={45} d={10} />
        <Block x={417} y={316} w={18} h={76} d={11} trim={pink}>
          <path d="M2 4h14v44H2Z" fill="#b724bb" />
          <circle cx="9" cy="15" r="5" stroke="#feeafe" strokeWidth="2" />
          <path d="M4 26h10m-10 4h10m-10 4h7m-7 4h10m-10 4h4" stroke={pink} strokeWidth="2" />
          <path d="M2 52h14v13H2Z" fill={aqua} />
          <path d="M4 63l5-9m0 9 5-9" stroke={ink} strokeWidth="3" />
        </Block>
        <Block x={444} y={320} w={18} h={18} d={8} />
        <Block x={246} y={339} w={18} h={28} d={9} />
      </g>
      {/* A holographic koi above the garden. */}
      <g transform="translate(367 299) rotate(-16)" stroke={aqua}>
        <path d="M15-3Q0 0 0-15Q4-11 10-14Q7-8 14-7M13 4Q4 8 9 12Q15 11 18 5" fill={blue} />
        <path d="M2-1Q14-8 22-5Q33-2 32 2Q30 8 18 5Q10 3 2-1L-6 2Q-3-3-9-11Q-1-9 2-1Z" fill="#3980f4" />
        <path d="M2-1Q15-3 23 2L15 3M22-5Q19-1 21 5" />
        <circle cx="27" cy="0" r="1.5" fill="#fff" />
      </g>
    </g>
  )
}

function Watson() {
  return (
    <g>
      {/* Northside freight yards. The lattice boom projects over the docks. */}
      <g transform="translate(185 103)">
        <path d="M-24 45L-3-2H7l15 44M-16 28H16L-8 9H10L-16 28" stroke={ink} strokeWidth="7" />
        <path d="M-24 45L-3-2H7l15 44M-16 28H16L-8 9H10L-16 28" stroke={blue} strokeWidth="3" />
        <path d="M-48-8L5-32 30-1M-2-6l7-26 4 27M-41-4v35m5-35v35" stroke={aqua} />
        <path d="M-55-12L33-3V3L-55-5Z" fill={ink} stroke={aqua} strokeWidth="2" />
        <path d="M-54-11l7 6 6-5 6 6 7-5 7 7 7-5 6 6 7-5 6 6 6-5 7 6" stroke={aqua} />
        <path d="M-48 27l7-3 16 4v10l-7 4-16-4Z" fill={pink} stroke={ink} />
        <path d="M-32 42v-11l7-3v10Zm-15-15 15 4" fill="#52219e" stroke={ink} />
        <path d="M15-7l18 2v13L15 6Z" fill={yellow} stroke={ink} />
      </g>
      <Block x={158} y={157} w={30} h={20} d={11} />
      <Block x={207} y={114} w={20} h={31} d={12} trim={pink} />
      <Block x={330} y={105} w={21} h={27} d={10} />
      <Block x={431} y={120} w={26} h={53} d={14}>
        <path d="M3 22h20M3 27h20" stroke={yellow} strokeWidth="3" />
      </Block>
      {/* Banding on refinery stacks, exposed pipe runs and a sawtooth roof. */}
      {[369, 387, 405].map((x, i) => (
        <g key={x} transform={`translate(${x} ${48 + i * 5})`}>
          <path d="M-4 0H4L7 61H-7Z" fill={ink} stroke={blue} />
          <path d="M-3 0L-4 60" stroke={aqua} strokeWidth="2" />
          <path d="M-5 3H5M-5 12H5M-5 21H5" stroke={pink} strokeWidth="4" />
          <ellipse rx="5" ry="2" stroke={aqua} fill={ink} />
        </g>
      ))}
      <Block x={354} y={130} w={56} h={23} d={13}>
        {[0, 14, 28, 42].map(x => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path d="M0 0l11-9 13-11v9L14 0Z" fill={blue} stroke={ink} />
            <path d="M0 0l11-9V0Z" fill={ink} stroke={aqua} />
          </g>
        ))}
        <path d="M0 6h15l4 6h29l5-5h14" stroke={ink} strokeWidth="6" />
        <path d="M0 6h15l4 6h29l5-5h14" stroke={yellow} strokeWidth="2" />
      </Block>
      <Block x={463} y={142} w={14} h={24} d={10} />
      <Block x={401} y={170} w={29} h={17} d={9} />
      <g transform="translate(444 137)">
        <path d="M-12 0v17a12 5 0 0 0 24 0V0" fill="#0b2452" stroke={aqua} />
        <path d="M-12 8a12 5 0 0 0 24 0" stroke={pink} strokeWidth="4" />
        <ellipse rx="12" ry="5" fill="#2653b8" stroke={aqua} />
        <ellipse rx="6" ry="2" fill={ink} />
      </g>
    </g>
  )
}

function Palm({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-3 0Q4-17 0-27" stroke={ink} strokeWidth="5" />
      <path d="M-4 0Q3-17-1-27" stroke={blue} strokeWidth="2" />
      <path transform="translate(0 -27)" fill="#135394" stroke={aqua}
        d="M0 0Q-9-8-16 2Q-6-1 0 0Q-11 0-8 10L0 0Q7 1 9 7Q11 0 0 0Q10-4 15-2Q9-10 0 0L5-10Q0-9 0 0Q-1-8-9-9Z" />
    </g>
  )
}

function Heywood() {
  return (
    <g className="district-heywood">
      {/* The Glen's civic terraces, colonnade and open lawn. */}
      <path d="M395 486l38-29 100-17 14 31-39 45Z" fill="#0c3055" stroke={blue} />
      <path d="M399 489l34-23 98-18M421 494l20-15 70 17" stroke="#127494" strokeWidth="5" />
      <Block x={473} y={453} w={27} h={57} d={11} />
      <Block x={442} y={441} w={32} h={39} d={14} trim={aqua}>
        <path d="M4 2v35M8 2v35M24 2v35M28 2v35" stroke={blue} strokeWidth="2" />
        <path d="M16 3v30" stroke={yellow} strokeWidth="3" />
      </Block>
      <Block x={433} y={453} w={49} h={20} d={19} />
      <Block x={421} y={476} w={71} h={27} d={22} trim={aqua}>
        <path d="M3 6h65v19H3Z" fill={ink} />
        <path d="M4 16H67" stroke={blue} strokeWidth="17" strokeDasharray="3 4" />
        <path d="M4 8H67" stroke={aqua} strokeWidth="2" />
        <path d="M30 24V13h12v11" fill={yellow} />
        <path d="M30 25h13m-16 3h19m-22 3h25m-28 3h31" stroke={aqua} />
      </Block>
      <Palm x={409} y={490} />
      <Palm x={514} y={495} />
      <Palm x={535} y={479} />
      {/* Dense Vista del Rey rooftops and a gold rose painted across a side wall. */}
      <Block x={219} y={479} w={23} h={33} d={8} />
      <Block x={270} y={488} w={22} h={56} d={14} />
      <Block x={236} y={499} w={32} h={60} d={12} trim={pink}>
        <path d="M2 8h28v42H2Z" fill="#261447" />
        <path d="M9 34L5 23l4-10 12-2 6 9-2 9-9 5-6-11 3-6h7l3 6-7 4-1-5 4-1M16 34v13m0-7-9-4 3 5 6 2 10-9-2 6-8 4"
          stroke={yellow} strokeWidth="1.8" />
      </Block>
      <Block x={276} y={506} w={26} h={42} d={11} trim={pink} />
      <Block x={307} y={499} w={16} h={19} d={7} />
      <Block x={219} y={515} w={23} h={18} d={9} />
      <Palm x={265} y={522} />
    </g>
  )
}

function Westbrook() {
  return (
    <g className="district-westbrook">
      {/* Japantown: a shopping street suspended between neon high rises. */}
      <Block x={608} y={161} w={24} h={36} d={8} />
      <Block x={628} y={174} w={22} h={78} d={10} trim={pink}>
        <path d="M2 3h18v37H2Z" fill="#09194a" />
        <circle cx="11" cy="13" r="7" fill={pink} />
        <path d="M4 26h14M4 30h14M4 34h9" stroke={aqua} strokeWidth="2" />
      </Block>
      <Block x={685} y={202} w={21} h={77} d={10} trim={aqua}>
        <path d="M0 5h21v43H0Z" fill="#c024af" />
        <path d="M4 11h13l-6 5v10M5 32h11M5 43l11-9" stroke="#fff" strokeWidth="2.5" />
      </Block>
      <Block x={659} y={189} w={17} h={45} d={7} />
      <path d="M572 222Q623 223 714 173" stroke={ink} strokeWidth="15" />
      <path d="M572 222Q623 223 714 173" stroke={blue} strokeWidth="9" />
      <path d="M572 219Q623 220 714 170M572 227Q623 228 714 178" stroke={aqua} strokeWidth="1.5" />
      <Block x={583} y={208} w={23} h={45} d={10} trim={pink}>
        <path d="M3 3h17v33H3Z" fill="#271448" />
        <path d="M5 10h13l-7 8-6-8Zm6 8v6m-5 1h11" stroke={pink} strokeWidth="2" />
        <path d="M5 31h13" stroke={yellow} strokeWidth="3" />
      </Block>
      {/* A layered gateway with lanterns under the eaves. */}
      <g transform="translate(642 206) skewY(-19)">
        <path d="M-20 1v-35M20 1v-35M-30-22H30M-37-37Q0-30 37-37" stroke={ink} strokeWidth="9" />
        <path d="M-20 1v-35M20 1v-35M-30-22H30M-37-37Q0-30 37-37" stroke={pink} strokeWidth="5" />
        <path d="M-37-40Q0-33 37-40M-30-24h60" stroke="#ffc8fb" strokeWidth="2" />
        <path d="M-12-16H12" stroke={yellow} strokeWidth="7" strokeDasharray="5 4" />
        <path d="M-5-35H5v15H-5Z" fill={ink} stroke={yellow} />
      </g>
      <Block x={672} y={247} w={23} h={48} d={9} trim={pink}>
        <path d="M4 4h15v34H4Z" fill={blue} />
        <path d="M6 10h11m-11 5h11l-9 10m-2 6h11" stroke={aqua} strokeWidth="2" />
      </Block>
      <Block x={646} y={250} w={15} h={21} d={9} />
      <Block x={698} y={274} w={22} h={34} d={8} />
    </g>
  )
}

const DISTRICTS = [CityCenter, Watson, Heywood, Westbrook]

/** One decorative layer in the route SVG, below the train and every stop. */
export default function DistrictLandmarks({ parcel, still }: { parcel: number; still: boolean }) {
  const District = DISTRICTS[parcel]
  return (
    <g pointerEvents="none" className={still ? undefined : 'district-landmarks'}>
      <defs>
        <pattern id="nc-office" width="12" height="11" patternUnits="userSpaceOnUse">
          <path d="M0 2h12M0 6h12M0 9h12" stroke="#2d568a" />
          <path d="M0 2h5m2 0h1M4 6h6M1 9h2" stroke="#87dbff" />
          <path d="M9 9h2" stroke={pink} />
        </pattern>
      </defs>
      <District />
    </g>
  )
}
