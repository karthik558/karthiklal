/** The artwork is decorative. Track, date, and status are printed separately. */
export function RecordArt({ track }: { track: "work" | "education" }) {
  return (
    <svg className="record-art" viewBox="0 0 180 142" fill="none" stroke="#101225" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {track === "work" ? (
        <g transform="rotate(-9 90 72)">
          <path d="M67 39V23q0-9 10-9h32q10 0 10 9v16h-10V24H77v15Z" fill="#ffdb56" />
          <rect x="29" y="34" width="130" height="92" rx="14" fill="#912c25" />
          <rect x="19" y="30" width="130" height="92" rx="14" fill="#f45638" />
          <path d="M26 78v26q0 11 11 11h96" stroke="#be3829" strokeWidth="7" />
          <path d="M20 48q0-18 15-18h98q16 0 16 16v17l-65 17-65-17Z" fill="#ff864b" />
          <path d="M28 52v-8q0-7 9-7h67" stroke="white" strokeWidth="5" />
          <path d="M42 31h13v90H42zm72 0h13v90h-13z" fill="#793f42" />
          <rect x="38" y="63" width="21" height="23" rx="4" fill="#ffdc52" />
          <rect x="110" y="63" width="21" height="23" rx="4" fill="#ffdc52" />
          <path d="M45 74h7m65 0h7" />
          <path d="m129 75 13-12 23 12-13 26-25-13Z" fill="#fff3d6" />
          <path d="m136 83 15 8m-9-12 12 6M142 70q11-21-14-21" strokeWidth="2.5" />
          <g transform="rotate(16 84 87)">
            <circle cx="84" cy="87" r="25" fill="white" />
            <circle cx="84" cy="87" r="20" fill="#65cef2" strokeWidth="2" />
            <path d="M69 89l31-14-11 26-6-10Z" fill="white" strokeWidth="2.5" />
            <path d="m83 91 17-16" strokeWidth="2" />
          </g>
        </g>
      ) : (
        <g transform="rotate(7 90 72)">
          <path d="m32 85 78-18 36 20v22l-78 20-36-20Q23 100 32 85Z" fill="#de4734" />
          <path d="m69 108 73-18q-5 8 0 16l-73 18q-7-6 0-16Z" fill="#fff3d6" />
          <path d="m29 84 78-19 40 21-81 21Z" fill="#ff7359" />
          <path d="m43 63 80-14 25 20v16l-78 17-29-15q-10-10 2-24Z" fill="#16b7b1" />
          <path d="m71 84 74-15q-5 7 0 13L71 98q-6-6 0-14Z" fill="white" />
          <path d="m43 63 77-16 28 20-79 17Z" fill="#66d7e6" />
          <path d="M51 39v25q35 26 79-4V35Z" fill="#384778" />
          <path d="m13 37 82-26 74 21-80 25Z" fill="#264071" />
          <path d="m34 36 59-18 47 13" stroke="#677fc3" />
          <path d="M91 33 34 49v21" strokeWidth="7" />
          <path d="M91 33 34 49v21" stroke="#ffcf40" strokeWidth="3.5" />
          <path d="M31 70q-8 10-6 22l16 1q2-12-5-23Z" fill="#ffcc3a" />
          <circle cx="34" cy="69" r="5" fill="#ffe480" />
          <ellipse cx="91" cy="32" rx="7" ry="4" fill="#ffcf40" />
          <path d="m109 97 12-3v22l-6-4-6 8Z" fill="#ffd040" strokeWidth="2.5" />
        </g>
      )}
    </svg>
  )
}

export function CredentialSeal() {
  return (
    <svg className="credential-seal" viewBox="0 0 84 102" stroke="#101225" strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
      <path d="m23 48-12 47 15-8 9 11 9-48m17-2 12 47-15-8-9 11-9-48" fill="#ed5337" />
      <path d="m42 3 8 6 10-1 5 9 10 4v11l6 8-6 9v10l-10 4-5 10-10-1-8 6-8-6-10 1-5-10-10-4V49l-6-9 6-8V21l10-4 5-9 10 1Z" fill="#ffcb39" />
      <circle cx="42" cy="40" r="25" fill="#ffed97" />
      <path d="m29 40 9 9 17-19" strokeWidth="7" strokeLinecap="round" fill="none" />
    </svg>
  )
}
