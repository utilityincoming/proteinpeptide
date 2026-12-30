export function TranslationPlate() {
  return <figure className="my-8">
    <svg viewBox="0 0 560 310" role="img" aria-label="Two tRNAs bridge a strand of messenger RNA and the growing chain. The P-site adapter holds the chain and the A-site adapter carries the next amino acid." className="w-full">
      <path fill="#d4d6b9" d="M126 164C60 92 175 16 260 47C385 0 485 117 410 164Q270 132 126 164"/>
      <path fill="#c1c8a1" d="M128 196Q242 171 413 196C435 284 153 298 128 196"/>
      <path d="M24 211H528M510 201L528 211L510 221" fill="none" stroke="#232d22" strokeWidth="4"/>
      {Array.from({length: 18},(_,i) => <path key={i} d={"M"+(67+i*24)+" 210v-14"} stroke={Math.floor(i/3)%2 ? "#984214" : "#485426"} strokeWidth="12"/>)}
      {[0,1].map(i => <g key={i} transform={i ? "translate(526 0) scale(-1 1)" : undefined}>
        <path d="M205 184H249M227 184V117H247V99" fill="none" stroke="#225c56" strokeWidth="10" strokeLinejoin="round"/>
        <circle cx="247" cy="89" r="9" fill="#aa4416"/>
      </g>)}
      {[[231,76],[216,63],[199,51],[181,42],[160,39],[140,33],[122,23]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="9" fill="#aa4416"/>)}
      <g fill="#20291e" fontSize="19" fontWeight="600">
        <text x="18" y="26">Chain</text><text x="303" y="92">Amino acid</text>
        <text x="151" y="144">tRNA</text><text x="217" y="244">P</text><text x="292" y="244">A</text>
        <text x="17" y="244">mRNA</text><text x="223" y="299">Ribosome</text>
      </g>
    </svg>
    <figcaption>Before transfer · Read left to right along the message. The chain on the P-site adapter will move to the amino acid on the A-site adapter. Schematic, inspired by <a href="#model-1VY4">1VY4</a>. Distances are illustrative.</figcaption>
  </figure>;
}
