// Screen print in side elevation. Shot centers follow the two ends of GLP-1 and Gs.
export const receptorPrint = <g>
    <rect width="960" height="540" fill="#201926" />
    {[16,926].map(x => <g key={x}>
      {Array.from({ length: 15 }, (_, i) => <rect key={i} x={x} y={7+i*36} width="18" height="22" rx="3" fill="#a68d9f" />)}
    </g>)}
    <g stroke="#ac8fae" fill="none">
      {[125,180,235].map(r => <circle key={r} cx="480" cy="270" r={r} opacity=".4" />)}
      {Array.from({ length: 17 }, (_, i) => <path key={i} strokeWidth="2" opacity=".55"
        d={`M55 ${218+i*8} Q250 ${185+i*8} 480 ${222+i*8} T905 ${218+i*8}`} />)}
    </g>
    <g strokeLinecap="round" fill="none">
      {Array.from({ length: 13 }, (_, i) => <g key={i} strokeWidth="2.5">
        <path stroke="#97ddd0" d={`M${479+i*3} 370 C240 393 320 ${536-i*4} 460 484 S690 ${412+i*6} 580 405 Q515 410 ${501+i*3} 343`} />
        <path stroke="#f2dcad" d={`M${366+i*3} 200 C215 30 410 ${5+i*4} 474 108 S644 ${147-i*5} 563 42 Q${534-i*5} 15 503 86`} />
      </g>)}
      {[0,6,1,5,2,4,3].map(i => <g key={i} transform={`translate(${331+i*48} ${177+i%3*12}) rotate(${i*5-15} 0 90)`}>
        <rect x="-20" width="40" height="182" rx="20" fill="#33253e" stroke="#cfabea" strokeWidth="3" />
        {Array.from({ length: 12 }, (_, j) => <path key={j} stroke="#cfabea" strokeWidth="5"
          d={`M-17 ${j*13+24} q18 2 34 -13`} />)}
      </g>)}
      <path d="M408 51 Q499 114 480 241" stroke="#291925" strokeWidth="37" />
      {Array.from({ length: 17 }, (_, i) => <path key={i} stroke="#ff927f" strokeWidth="9"
        d={`M${392+9*i-i*i*.29} ${57+i*11} l${28+i*.6} -18`} />)}
    </g>
  </g>;
