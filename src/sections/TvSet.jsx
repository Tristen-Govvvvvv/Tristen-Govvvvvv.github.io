import { pad } from '../data/projects.js'

// The vintage television. The cabinet is a drawn SVG (decorative), and the screen
// is a real HTML box laid exactly over the SVG's screen opening, so screenshots stay
// sharp and the text inside them is real.

function Phone({ shot }) {
    return (
        <div className="phone">
            {shot.src ? (
                <img src={shot.src} alt={shot.alt} width="540" height="1170" />
            ) : (
                <div className="shot-slot" role="img" aria-label={shot.alt}>
                    <span>Phone screenshot</span>
                </div>
            )}
        </div>
    )
}

function Picture({ project, shotIndex }) {
    if (project.platform === 'mobile') {
        return (
            <div className="tv__phones">
                {project.screens.slice(0, 3).map((shot) => (
                    <Phone shot={shot} key={shot.alt} />
                ))}
            </div>
        )
    }

    const shot = project.screens[shotIndex] ?? project.screens[0]
    return shot.src ? (
        <img className="tv__shot" src={shot.src} alt={shot.alt} width="1600" height="1000" />
    ) : (
        <div className="shot-slot tv__shot" role="img" aria-label={shot.alt}>
            <span>Screenshot placeholder · 1600 × 1000</span>
        </div>
    )
}

// ---- Hand-drawn helpers -------------------------------------------------------
// Perfect circles read as "vector icon". These make slightly lumpy, repeatable
// shapes (same every render, so nothing jumps around between visits).
function seeded(seed) {
    let s = seed * 9301 + 49297
    return () => {
        s = (s * 9301 + 49297) % 233280
        return s / 233280
    }
}

function blob(cx, cy, r, seed = 1, amp = 0.045, n = 10) {
    const rnd = seeded(seed)
    const pts = Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2
        const rr = r * (1 + (rnd() - 0.5) * 2 * amp)
        return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]
    })
    const f = (v) => v.toFixed(1)
    let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
    for (let i = 0; i < n; i++) {
        const p0 = pts[(i - 1 + n) % n]
        const p1 = pts[i]
        const p2 = pts[(i + 1) % n]
        const p3 = pts[(i + 2) % n]
        d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`
    }
    return d + 'Z'
}

// Tick marks around a dial, with uneven lengths and slightly uneven spacing
function ticks(cx, cy, r, count, fromDeg, toDeg, seed) {
    const rnd = seeded(seed)
    let d = ''
    for (let i = 0; i < count; i++) {
        const t = count === 1 ? 0 : i / (count - 1)
        const a = ((fromDeg + (toDeg - fromDeg) * t + (rnd() - 0.5) * 5) * Math.PI) / 180
        const len = 7 + rnd() * 9
        const r1 = r + 6 + rnd() * 3
        d += `M${(cx + Math.cos(a) * r1).toFixed(1)} ${(cy + Math.sin(a) * r1).toFixed(1)}L${(cx + Math.cos(a) * (r1 + len)).toFixed(1)} ${(cy + Math.sin(a) * (r1 + len)).toFixed(1)}`
    }
    return d
}

const INK = '#171717'
const PAPER = '#e6ddd0'
const PARCH = '#c5b8a5'
const IVORY = '#f4efe6'
const CRIMSON = '#a83232'
const DUSTY = '#858078'

const BIG_DIAL = blob(860, 212, 56, 3)
const BIG_DIAL_RING = blob(860, 212, 33, 7, 0.06)
const SMALL_DIAL = blob(860, 338, 40, 11)
const BIG_TICKS = ticks(860, 212, 56, 9, 195, 345, 5)
const SMALL_TICKS = ticks(860, 338, 40, 5, 200, 340, 9)

function TvSet({ project, shotIndex, tuning }) {
    return (
        <div className="tv">
            <svg className="tv__body" viewBox="0 0 1000 640" aria-hidden="true" focusable="false">
                <defs>
                    {/* Wobble: nudges every line a few pixels so nothing is ruler-straight */}
                    <filter id="tv-wobble" x="-3%" y="-3%" width="106%" height="106%">
                        <feTurbulence type="fractalNoise" baseFrequency="0.013" numOctaves="1" seed="6" result="warp" />
                        <feDisplacementMap in="SourceGraphic" in2="warp" scale="6" xChannelSelector="R" yChannelSelector="G" />
                    </filter>

                    {/* Paper grain, drawn as ink-coloured speckle */}
                    <filter id="tv-grain" x="0" y="0" width="100%" height="100%">
                        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="12" result="n" />
                        <feColorMatrix
                            in="n"
                            values="0 0 0 0 0.09  0 0 0 0 0.09  0 0 0 0 0.09  2.4 0 0 0 -1.15"
                        />
                    </filter>

                    <pattern id="tv-dots" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                        <circle cx="7" cy="7" r="1.8" fill={PARCH} />
                    </pattern>
                    <pattern id="tv-halftone" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                        <circle cx="4.5" cy="4.5" r="2.1" fill={INK} />
                    </pattern>

                    {/* Shading fades in from the middle towards the lower right */}
                    <linearGradient id="tv-shade-grad" x1="0.38" y1="0.25" x2="0.95" y2="1">
                        <stop offset="0" stopColor="#000" />
                        <stop offset="1" stopColor="#fff" />
                    </linearGradient>
                    <mask id="tv-shade-mask">
                        <rect x="0" y="0" width="1000" height="640" fill="url(#tv-shade-grad)" />
                    </mask>

                    <clipPath id="tv-cab-clip">
                        <rect x="26" y="76" width="948" height="513" rx="52" />
                    </clipPath>
                    <clipPath id="tv-bigdial-clip">
                        <path d={BIG_DIAL} />
                    </clipPath>
                    <clipPath id="tv-smalldial-clip">
                        <path d={SMALL_DIAL} />
                    </clipPath>
                </defs>

                {/* Floor shadow */}
                <ellipse cx="500" cy="628" rx="430" ry="9" fill="#2a2a2a" />

                <g filter="url(#tv-wobble)">
                    {/* Rabbit-ear antenna: double-stroked so the weight varies */}
                    <g strokeLinecap="round" fill="none">
                        <path d="M500 80 L350 16" stroke={PARCH} strokeWidth="9" />
                        <path d="M502 78 L353 20" stroke={INK} strokeWidth="2" opacity="0.5" />
                        <path d="M500 80 Q580 56 650 10" stroke={PARCH} strokeWidth="9" />
                        <path d="M502 78 Q580 60 647 14" stroke={INK} strokeWidth="2" opacity="0.5" />
                    </g>
                    <path d={blob(353, 19, 11, 21, 0.1, 8)} fill={CRIMSON} />
                    <path d={blob(350, 16, 11, 22, 0.08, 8)} fill="none" stroke={IVORY} strokeWidth="4" />
                    <path d={blob(653, 13, 11, 23, 0.1, 8)} fill={CRIMSON} />
                    <path d={blob(650, 10, 11, 24, 0.08, 8)} fill="none" stroke={IVORY} strokeWidth="4" />
                    <path d="M452 86 a48 32 0 0 1 96 0 z" fill={DUSTY} stroke={INK} strokeWidth="4" />

                    {/* Feet: fill sits a little off the outline, like a misaligned print */}
                    <path d="M110 589 L205 589 L189 634 L126 634 Z" fill={DUSTY} />
                    <path d="M105 585 L200 585 L184 630 L121 630 Z" fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
                    <path d="M805 589 L900 589 L884 634 L821 634 Z" fill={DUSTY} />
                    <path d="M800 585 L895 585 L879 630 L816 630 Z" fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" />

                    {/* Cabinet: colour shifted right and down from the ink outline */}
                    <rect x="27" y="76" width="960" height="525" rx="56" fill={PAPER} />
                    <rect x="27" y="76" width="960" height="525" rx="56" fill="url(#tv-dots)" opacity="0.55" />
                    <rect x="20" y="70" width="960" height="525" rx="56" fill="none" stroke={INK} strokeWidth="9" />
                    <rect x="23" y="72" width="954" height="520" rx="54" fill="none" stroke={INK} strokeWidth="2.5" opacity="0.65" />
                    <rect x="34" y="84" width="932" height="497" rx="44" fill="none" stroke={IVORY} strokeWidth="3" strokeDasharray="210 14 90 9" />

                    {/* Screen bezel */}
                    <rect x="50" y="100" width="700" height="460" rx="48" fill={INK} />
                    <rect x="62" y="112" width="676" height="436" rx="40" fill="none" stroke={DUSTY} strokeWidth="3" strokeDasharray="320 10 180 7" />

                    {/* Control panel */}
                    <rect x="777" y="104" width="176" height="460" rx="28" fill={PARCH} />
                    <rect x="772" y="100" width="176" height="460" rx="28" fill="none" stroke={INK} strokeWidth="6" />
                    <rect x="774" y="102" width="172" height="456" rx="26" fill="none" stroke={INK} strokeWidth="2" opacity="0.55" />
                    <path d={blob(860, 128, 9, 31, 0.1, 8)} fill={CRIMSON} stroke={INK} strokeWidth="4" />

                    {/* Big dial */}
                    <path d={BIG_TICKS} stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" />
                    <path d={BIG_DIAL} fill={IVORY} transform="translate(4 4)" />
                    <g clipPath="url(#tv-bigdial-clip)">
                        {/* halftone dots everywhere, then a paper-coloured disc moved up-left leaves a dotted shadow crescent */}
                        <path d={BIG_DIAL} fill="url(#tv-halftone)" />
                        <path d={BIG_DIAL} fill={IVORY} transform="translate(-10 -10)" />
                    </g>
                    <path d={BIG_DIAL} fill="none" stroke={INK} strokeWidth="6" />
                    <path d={BIG_DIAL_RING} fill="none" stroke={INK} strokeWidth="4" />
                    <path d="M860 213 Q872 198 885 178" stroke={CRIMSON} strokeWidth="8" strokeLinecap="round" fill="none" />
                    <path d="M826 190 Q834 176 848 170" stroke={IVORY} strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.9" />

                    {/* Small dial */}
                    <path d={SMALL_TICKS} stroke={INK} strokeWidth="3.5" strokeLinecap="round" fill="none" />
                    <path d={SMALL_DIAL} fill={IVORY} transform="translate(3 4)" />
                    <g clipPath="url(#tv-smalldial-clip)">
                        <path d={SMALL_DIAL} fill="url(#tv-halftone)" />
                        <path d={SMALL_DIAL} fill={IVORY} transform="translate(-8 -8)" />
                    </g>
                    <path d={SMALL_DIAL} fill="none" stroke={INK} strokeWidth="6" />
                    <path d="M861 339 L841 319" stroke={INK} strokeWidth="7" strokeLinecap="round" />
                    <path d="M838 322 L846 314" stroke={INK} strokeWidth="3" strokeLinecap="round" />
                    <path d="M834 326 Q838 318 846 316" stroke={IVORY} strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.9" />

                    {/* Speaker grille: uneven lengths, uneven weights */}
                    <g stroke={INK} strokeLinecap="round" fill="none">
                        <path d="M802 408 Q860 405 918 409" strokeWidth="6" />
                        <path d="M804 428 Q858 431 916 427" strokeWidth="5" />
                        <path d="M802 448 Q862 446 919 449" strokeWidth="7" />
                        <path d="M806 468 Q856 470 914 467" strokeWidth="5" />
                        <path d="M802 488 Q864 485 918 489" strokeWidth="6.5" />
                        <path d="M805 508 Q858 511 912 507" strokeWidth="5" />
                    </g>
                </g>

                {/* Everything below sits on top of the wobbling linework */}
                <g clipPath="url(#tv-cab-clip)">
                    {/* Halftone shadow side: the darker undertone */}
                    <rect x="0" y="0" width="1000" height="640" fill="url(#tv-halftone)" opacity="0.5" mask="url(#tv-shade-mask)" />
                    {/* Paper grain */}
                    <rect x="0" y="0" width="1000" height="640" filter="url(#tv-grain)" opacity="0.55" />
                </g>

                {/* Wear: a catch of light, a few scratches */}
                <g fill="none" strokeLinecap="round">
                    <path d="M84 92 Q150 82 232 88" stroke={IVORY} strokeWidth="3.5" opacity="0.6" />
                    <path d="M70 148 Q70 116 108 108" stroke={IVORY} strokeWidth="3" opacity="0.35" />
                    <path d="M962 140 L960 196" stroke={IVORY} strokeWidth="3" opacity="0.5" />
                    <path d="M258 575 L296 572" stroke={INK} strokeWidth="2.5" opacity="0.55" />
                    <path d="M304 581 L322 580" stroke={INK} strokeWidth="2.5" opacity="0.45" />
                    <path d="M620 571 L650 574 L664 570" stroke={INK} strokeWidth="2.5" opacity="0.4" />
                </g>
            </svg>

            <div className={tuning ? 'tv__screen is-tuning' : 'tv__screen'}>
                <div className="tv__picture">
                    <Picture project={project} shotIndex={shotIndex} />
                </div>
                <div className="tv__static" aria-hidden="true" />
                <span className="tv__osd" key={project.id} aria-hidden="true">
                    CH {pad(project.channel)}
                </span>
                <div className="tv__glass" aria-hidden="true" />
            </div>
        </div>
    )
}

export default TvSet