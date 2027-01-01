import { pair, positions } from "@/lib/peptide-pair";
import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { screeningPages } from "@/lib/cinema";
import { Poster } from "../Poster";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function FilmCard({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const film = screeningPages.find(entry => entry.slug === slug);
  if (!film) notFound();
  const [label, accent, background, width, fontSize] = ({
    photon: ["Series finale", "#ffc371", "#06070c", 540, 90],
    wave: ["Axonemal dynein", "#65f3db", "#031b2b", 540, 88],
    force: ["Actin and myosin", "#ff9c9c", "#210f19", 540, 82],
    rotor: ["ATP synthase", "#ffce62", "#07152e", 540, 88],
    motor: ["Kinesin", "#68ebe6", "#101d21", 540, 88],
    frame: ["Evidence Lens", "#ffcd80", "#091321", 540, 90],
    fade: ["Vasopressin", "#c6abff", "#061427", 540, 96],
    silence: ["Signal decay", "#ccdce9", "#061427", 540, 94],
    relay: ["Cyclic AMP", "#ffbd56", "#071930", 540, 86],
    letters: ["Oxytocin and vasopressin", "#70e1cc", "#08182f", 535, 90],
    conversation: ["Vasopressin", "#ffad78", "#08182f", 540, 80],
    translation: ["Protein synthesis", "#efbc79", "#181c19", 500, 94],
    folding: ["Protein folding", "#82dbd6", "#101f29", 500, 94],
    recognition: ["GLP-1", "#ff927f", "#201926", 540, 86],
    defense: ["LL-37", "#ff9299", "#280e19", 540, 80],
    clock: ["GH pulses", "#bdd7fa", "#07152e", 540, 80],
    insulin: ["Insulin", "#f7bf63", "#092c29", 540, 92],
  } as const)[film.study];
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background, color: "#fcf6e7" }}>
      <div style={{ display: "flex", width: 620, height: 630, padding: "56px 0 56px 60px", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ fontSize: 25, letterSpacing: 4 }}>PROTEIN PEPTIDE</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 25, color: accent, letterSpacing: 3, marginBottom: 24 }}>
            {"MOLECULAR CINEMA  /  " + film.number}
          </div>
          <div style={{ display: "flex", width, fontSize, lineHeight: 1.03, letterSpacing: -4 }}>{film.title}</div>
        </div>
        <div style={{ display: "flex", fontSize: 32, color: accent }}>
          {label + "   /   " + film.yearLabel + " " + film.year}
        </div>
      </div>
      <div style={{ display: "flex", width: 580, height: 630, alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div style={{ display: "flex", width: 960, height: 540, flexShrink: 0 }}>
          {/* The social renderer only accepts native SVG elements inside the artwork. */}
          {film.study === "photon" ?
            <svg width="960" height="540" viewBox="0 0 960 540">
              <circle cx="480" cy="270" r="231" fill="#392b24" stroke="#405966" strokeWidth="9" />
              {Array.from({length:348},(_,i) => <path key={i} transform={`rotate(${360*i/348} 480 270)`}
                d={`M480 197Q${472+i%17} 130 480 ${54+i*29%35}`} fill="none"
                stroke={["#ffc371","#765740","#d78a45","#8dc8cd"][i%4]} strokeWidth={1+i%3} />)}
              <circle cx="480" cy="270" r="88" fill="#030408" />
              <rect x="395" y="199" width="67" height="37" fill="#fff0d5" />
            </svg> :
          film.study === "wave" ?
            <svg width="960" height="540" viewBox="0 0 960 540">
              <path d="M68 270C235 -105 376 645 558 270S800 215 911 270" fill="none" stroke="#276079" strokeWidth="88" />
              <path d="M68 270C235 -105 376 645 558 270S800 215 911 270" fill="none" stroke="#e1f4ff" strokeWidth="58" />
              <path d="M68 270C235 -105 376 645 558 270S800 215 911 270" fill="none" stroke="#031b2b" strokeWidth="36" />
              <path d="M68 270C235 -105 376 645 558 270S800 215 911 270" fill="none" stroke="#65f3db" strokeWidth="16" strokeDasharray="12 14" />
              <circle cx="68" cy="270" r="43" fill="#031b2b" stroke="#65f3db" strokeWidth="10" />
            </svg> :
          film.study === "force" ?
            <svg width="960" height="540" viewBox="0 0 960 540">
              <path d="M140 438H820" stroke="#93634c" strokeWidth="39" />
              <path d="M400 438L512 239" stroke="#fff0cd" strokeWidth="38" />
              <ellipse cx="512" cy="221" rx="96" ry="66" fill="#fff0cd" />
              <circle cx="512" cy="239" r="19" fill="#210f19" />
              {Array.from({length:14},(_,i) => <g key={i}>
                <circle cx={120+i*54} cy={138+24*Math.cos(i*.59)} r="34" fill="#a42c4b" />
                <circle cx={136+i*54} cy={138-24*Math.cos(i*.59)} r="33" fill="#f24962" stroke="#5b152b" strokeWidth="3" />
                <circle cx={125+i*54} cy={125-24*Math.cos(i*.59)} r="9" fill="#ff9c9c" />
              </g>)}
            </svg> :
          film.study === "rotor" ?
            <svg width="960" height="540" viewBox="0 0 960 540">
              <circle cx="480" cy="270" r="232" stroke="#7594b7" strokeWidth="3" fill="none" />
              {[[480,135],[597,202],[597,338],[480,405],[363,338],[363,202]].map(([x,y],i) =>
                <g key={i}><circle cx={x} cy={y} r="65" fill={i%2 ? "#476482" : "#b0c3db"} />
                  {i%2===0 && <circle cx={x} cy={y} r="29" fill="#ffce62" stroke="#07152e" strokeWidth="10" />}</g>)}
              <path d="M480 182Q388 320 480 320Q572 320 480 182" fill="#ffce62" />
              <circle cx="480" cy="270" r="16" fill="#07152e" />
            </svg> :
          film.study === "motor" ?
            <svg width="960" height="540" viewBox="0 0 960 540">
              {Array.from({length:12},(_,i) => <rect key={i} x={i*80} y="399" width="76" height="78" rx="24" fill={i%2 ? "#235359" : "#367579"} />)}
              <path d="M360 336L440 225L520 336M440 225L395 122" stroke="#fff2d6" strokeWidth="14" fill="none" />
              <circle cx="360" cy="336" r="60" fill="#68ebe6" /><circle cx="520" cy="336" r="60" fill="#f9a574" />
              <circle cx="395" cy="114" r="100" fill="#99593e" stroke="#f9a574" strokeWidth="10" />
              <circle cx="364" cy="84" r="40" fill="#f9a574" />
            </svg> :
          film.study === "frame" ?
            <svg width="960" height="540" viewBox="0 0 960 540">
              <rect y="82" width="960" height="376" fill="#172639" />
              {[99,421].map(y => <g key={y} fill="#fff1d6">
                {Array.from({length:24}, (_,i) => <rect key={i} x={10+40*i} y={y} width="20" height="18" rx="3" />)}
              </g>)}
              <rect x="298" y="136" width="364" height="268" fill="#091321" />
              <path d="M150 350Q480 35 810 350" fill="none" stroke="#85ddcf" strokeWidth="5" strokeDasharray="9 9" />
              {[89,55,26].map(r => <circle key={r} cx="480" cy="193" r={r} fill={accent} opacity={r===26 ? 1 : .14} />)}
            </svg> : film.study === "fade" ?
            <svg width="960" height="540" viewBox="0 0 960 540">
              {[88,120,152,168].map(r => <circle key={r} cx="480" cy="205" r={r} fill="none"
                stroke={r > 130 ? "#77e1d7" : "#254665"} strokeWidth="4" />)}
              {Array.from({length:7}, (_,i) => <rect key={i} x={416+i*19} y={318+i%2*8} width="14" height="82" rx="7" fill="#77e1d7" />)}
              {[66,49,31,15].map(r => <circle key={r} cx="480" cy="452" r={r} fill={r===15 ? "#ffbd56" : "none"} stroke="#ffbd56" opacity={1-r/85} strokeWidth="4" />)}
            </svg> : film.study === "silence" ?
            <svg width="960" height="540" viewBox="0 0 960 540">
              {Array.from({ length: 16 }, (_, i) =>
                <circle key={i} cx="480" cy="270" r={65+12*i} fill="none"
                  stroke={i < 4 ? "#ffbd56" : accent} opacity={1-i*.05} strokeWidth={i===0 ? 9 : 3}
                  strokeDasharray={5*(65+12*i) + " 2000"} transform={"rotate(" + (i*5-87) + " 480 270)"} />)}
            </svg> : film.study === "relay" ?
            <svg width="960" height="540" viewBox="0 0 960 540">
              {[78,120,160,200,240].map(r => <circle key={r} cx="480" cy="270" r={r} fill="none" stroke="#284761" strokeWidth="2" />)}
              {Array.from({ length: 23 }, (_, i) => {
                const a = i * 2.4;
                const r = 48 * Math.sqrt(i);
                const cx = 480 + r * Math.cos(a), cy = 270 + r * Math.sin(a);
                return <g key={i}>
                  <circle cx={cx} cy={cy} r="32" fill={accent} opacity=".12" />
                  <circle cx={cx} cy={cy} r="14" fill={accent} stroke="#ffe7ba" strokeWidth="3" />
                </g>;
              })}
            </svg> : film.study === "letters" ?
            <svg width="960" height="540" viewBox="0 0 960 540">
              {pair.map(({color}, row) => <g key={color} transform={"translate(" + (row ? 587 : 351) + " 198)"}>
                {[105,119,132].map(r => <circle key={r} r={r} fill="none" stroke={color} strokeOpacity=".35" strokeWidth="2" />)}
                <path d="M-74 40L-74 -40L0 -83L74 -40L74 40L0 83L0 152L-34 210L0 268" stroke={color} strokeWidth="6" fill="none" />
                <path d="M-74 40L0 83" stroke="#f7d37e" strokeWidth="6" />
                {[[-74,40],[-74,-40],[0,-83],[74,-40],[74,40],[0,83],[0,152],[-34,210],[0,268]].map(([x,y],i) =>
                  <circle key={i} cx={x} cy={y} r="24" stroke={color} strokeWidth="4" fill={positions[i].different ? color : background} />)}
              </g>)}
            </svg> : <Poster study={film.study} />}
        </div>
      </div>
    </div>, size);
}
