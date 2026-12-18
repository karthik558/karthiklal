import Image from "next/image"
import type { CSSProperties } from "react"

// A shared print frame keeps the six drawings legible from thumbnails to article covers.
const covers = {
  "clario-ai-document-intelligence-workbench": {
    paper: "#70d3f7",
    drawing: (
      <>
        <path d="m387 36-22 31h16l-5 23 30-37h-17Z" fill="var(--sun)" strokeWidth="4" />
        <g transform="rotate(-9 230 140)">
          <path fill="#ec853b" d="M115 200V77q0-12 12-12h66l20 20h110q12 0 12 12v103Z" />
          <rect x="143" y="45" width="158" height="155" rx="8" fill="#b5ebfc" transform="rotate(-6 222 122)" />
          <path fill="white" d="M162 185V32h118l30 31v122Z" />
          <path fill="#d5e9fa" d="M280 32v31h30Z" />
          <path d="M182 58h45m-45 20h98m-98 18h72" strokeWidth="7" />
          <path fill="var(--sun)" d="m115 122 219-1q12 0 9 12l-14 80q-1 9-12 9H132q-11 0-12-10l-14-80q-2-10 9-10Z" />
          <path d="M126 154l-2-16h70" stroke="white" strokeWidth="7" />
          <path fill="#ffac33" stroke="none" d="M124 202q92 10 205-57l-9 67H132q-6 0-8-10Z" />
        </g>
        <g transform="rotate(-42 303 150)">
          <rect x="291" y="186" width="24" height="76" rx="10" fill="var(--tomato)" />
          <path d="M299 216v30" stroke="#ff9365" />
          <rect x="287" y="190" width="32" height="21" rx="4" fill="white" />
          <circle cx="303" cy="150" r="51" fill="var(--sun)" />
          <circle cx="303" cy="150" r="39" fill="#70dbfa" />
          <path d="M278 142q7-23 34-17m11 6 3 4" stroke="white" strokeWidth="9" />
        </g>
      </>
    ),
  },
  "rustping-network-monitoring": {
    paper: "#ff9976",
    drawing: (
      <g transform="rotate(5 240 140)">
        <path fill="#bdd8f3" d="M197 173h88l7 46h18q12 0 12 13v4H160v-6q0-11 13-11h16Z" />
        <rect x="99" y="41" width="285" height="155" rx="19" fill="#456898" />
        <rect x="106" y="35" width="285" height="155" rx="19" fill="white" />
        <rect x="120" y="49" width="257" height="111" rx="9" fill="#1e3157" />
        <path stroke="#345279" strokeWidth="2" d="M121 85h254m-254 37h254M161 51v107m43-107v107m43-107v107m43-107v107m43-107v107" />
        <path d="M135 115h33l18-21 24 35 24-65 29 82 24-48 12 17h54" stroke="#77f1c3" strokeWidth="8" />
        <path d="M231 175h30" />
        <circle cx="350" cy="179" r="50" fill="#ee5e39" />
        <circle cx="354" cy="174" r="47" fill="var(--sun)" />
        <path d="M316 179a38 38 0 0 1 76 0" fill="#fff6de" />
        <path d="m354 181 21-27" strokeWidth="8" />
        <circle cx="354" cy="181" r="9" fill="var(--tomato)" />
      </g>
    ),
  },
  "morphagent-browser-privacy": {
    paper: "#b8a7f7",
    drawing: (
      <>
        <g transform="rotate(-6 227 135)">
          <rect x="99" y="52" width="258" height="165" rx="15" fill="#526897" />
          <rect x="106" y="46" width="258" height="165" rx="15" fill="white" />
          <path fill="var(--aqua)" d="M106 86V61q0-15 15-15h228q15 0 15 15v25Z" />
          <path d="M126 66h1m16 0h1m16 0h1" strokeWidth="10" />
          <path d="M201 66h134" stroke="white" strokeWidth="12" />
          <path fill="#243357" d="m139 119 63 13 62-13-10 38q-8 23-31 12l-21-13-21 13q-25 11-32-12Z" />
          <path fill="white" stroke="none" d="m159 140 30 6q-24 19-30-6Zm85 0-30 6q24 19 30-6Z" />
        </g>
        <g transform="rotate(10 320 162)">
          <path fill="var(--sun)" d="M319 82q35 23 72 26-3 99-72 133-69-34-72-133 37-3 72-26Z" />
          <path fill="#4ac7bb" d="M319 101q24 15 55 20-7 72-55 101-48-29-55-101 31-5 55-20Z" />
          <path d="m292 157 19 20 35-41" strokeWidth="19" />
          <path d="m292 157 19 20 35-41" stroke="white" strokeWidth="10" />
        </g>
      </>
    ),
  },
  "building-sams-asset-management": {
    paper: "#73d8bf",
    drawing: (
      <>
        <g transform="rotate(-10 202 140)">
          <rect x="126" y="42" width="160" height="191" rx="13" fill="var(--icon-coral)" />
          <rect x="141" y="58" width="130" height="158" rx="6" fill="white" />
          <path fill="var(--sun)" d="M171 66V42h19a16 16 0 1 1 32 0h19v24Z" />
          {[96, 134, 172].map(y => <g key={y} transform={`translate(160 ${y})`}>
            <path d="m0 0 7 8 15-18" stroke="#138368" strokeWidth="7" />
            <path d="M36 0h48" />
          </g>)}
        </g>
        <path fill="var(--sun)" d="m227 130 80-32 79 31v77l-78 34-81-33Z" />
        <path fill="#ff9d35" d="m308 163 78-34v77l-78 34Z" />
        <path fill="#ffe3a1" d="m227 130 80-32 79 31-78 34Z" />
        <path fill="white" d="m258 117 78 34v25l20-9v-25l-78-33Z" />
        <path d="m244 184 39 16m-39-5 17 7" />
      </>
    ),
  },
  "kernel-development-for-developers": {
    paper: "#ffbe57",
    drawing: (
      <g transform="rotate(-8 240 140)">
        {[0, 1, 2, 3].map(i => <path key={i} transform={`rotate(${90*i} 240 140)`} strokeWidth="12" d="M182 62V32m29 30V32m29 30V32m29 30V32m29 30V32" />)}
        <rect x="153" y="59" width="166" height="166" rx="18" fill="#0c867e" />
        <rect x="158" y="54" width="166" height="166" rx="18" fill="#50d5bb" />
        <path d="M172 92V76q0-8 8-8h26" stroke="white" strokeWidth="7" />
        <rect x="181" y="80" width="119" height="114" rx="12" fill="#243357" />
        <path d="m210 115 23 22-23 22m37 0h24" stroke="#9dffda" strokeWidth="10" />
        <path fill="var(--sun)" d="m345 99-63 74h38l-19 63 74-89h-43Z" />
      </g>
    ),
  },
  "virtualization-tools-comparison": {
    paper: "#f8a5bc",
    drawing: (
      <g transform="rotate(6 240 140)">
        {["#ff7348", "#ffd040", "#5fcafa"].map((fill, i) => (
          <g key={fill} transform={`translate(0 ${86 - 45*i})`}>
            <path fill={fill} d="m109 97 131-49 131 49v15l-131 50-131-50Z" />
            <path fill={fill} d="m109 97 131-50 131 50-131 50Z" />
            <path d="M240 147v15m90-40 19-8" />
            <path d="m148 97 92-34 54 21" stroke="white" strokeWidth="7" />
          </g>
        ))}
        <rect x="189" y="26" width="111" height="81" rx="10" fill="white" />
        <path fill="var(--sun)" d="M189 49V36q0-10 10-10h91q10 0 10 10v13Z" />
        <path d="M202 38h1m11 0h1m11 0h1" />
        <path d="M237 63v29l22-15Z" fill="var(--icon-coral)" />
      </g>
    ),
  },
}

type CoverPost = { id: string; image: string; category: string }

export default function JournalCover({ post, ribbon = false }: { post: CoverPost; ribbon?: boolean }) {
  const cover = covers[post.id as keyof typeof covers]
  return (
    <span className="journal-cover" style={{ "--paper": cover?.paper } as CSSProperties}>
      {cover ? (
        <svg viewBox="0 0 480 280" fill="none" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="240" cy="255" rx="111" ry="9" fill="var(--ink)" opacity=".14" stroke="none" />
          <path d="M78 102 55 87m20 32-34-3m373 70 24 14m-21-30 30 1" />
          <g className="cover-drawing">{cover.drawing}</g>
        </svg>
      ) : <Image src={post.image} fill alt="" className="object-cover" sizes="(max-width: 700px) 100vw, 60vw" />}
      {ribbon && <span className="cover-ribbon">{post.category}</span>}
    </span>
  )
}
