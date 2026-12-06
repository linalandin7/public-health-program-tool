/** Small, consistent SVG illustrations: no generated photos or external image calls. */
export function CharacterPortrait({
  portrait,
  name,
  small = false,
}: {
  portrait?: string;
  name: string;
  small?: boolean;
}) {
  const profiles: Record<
    string,
    {
      style: string;
      skin: string;
      hair: string;
      coat: string;
      hat?: boolean;
      glasses?: boolean;
      eyes?: "almond";
      faceWidth?: number;
    }
  > = {
    morgan: {
      style: "morgan",
      skin: "#955f46",
      hair: "#302a2d",
      coat: "#3e536e",
    },
    jordan: {
      style: "jordan",
      skin: "#f4d7c2",
      hair: "#ad8353",
      coat: "#6e7d66",
      faceWidth: 21,
    },
    alex: {
      style: "alex",
      skin: "#ecc39f",
      hair: "#302b29",
      coat: "#536d7c",
      eyes: "almond",
      faceWidth: 23,
    },
    maya: {
      style: "maya",
      skin: "#c8906c",
      hair: "#292c36",
      coat: "#98735e",
      faceWidth: 21,
    },
    asha: {
      style: "morgan",
      skin: "#c18d68",
      hair: "#302a27",
      coat: "#6d637d",
    },
    harjit: {
      style: "jordan",
      skin: "#e4ba90",
      hair: "#c8c1b6",
      coat: "#697b74",
      glasses: true,
    },
    simran: {
      style: "maya",
      skin: "#f0ceac",
      hair: "#302c2b",
      coat: "#59807f",
    },
    ravi: { style: "alex", skin: "#996340", hair: "#332b28", coat: "#af805b" },
    elena: {
      style: "morgan",
      skin: "#d6a181",
      hair: "#302625",
      coat: "#54756f",
    },
    luis: {
      style: "alex",
      skin: "#a46d49",
      hair: "#302a27",
      coat: "#a38055",
      hat: true,
    },
    camila: {
      style: "maya",
      skin: "#f2d8c7",
      hair: "#a17856",
      coat: "#f8f8f4",
    },
    mateo: {
      style: "jordan",
      skin: "#e4bc99",
      hair: "#48413c",
      coat: "#b38458",
      hat: true,
    },
  };
  const profile = profiles[portrait ?? ""];
  const id = profile?.style ?? portrait ?? "generic";
  const skin = profile?.skin ?? "#dfb899";
  const hair = profile?.hair ?? "#40352e";
  return (
    <svg
      className={`story-portrait ${small ? "story-portrait-small" : ""}`}
      viewBox="0 0 96 96"
      role="img"
      aria-label={`Portrait of ${name}`}
    >
      <rect width="96" height="96" rx="20" fill="#edf1f4" />
      {id === "maya" && (
        <path d="M26 46c-5-32 50-35 47 0l3 40H22z" fill={hair} />
      )}
      {id === "alex" && <circle cx="66" cy="25" r="12" fill={hair} />}
      <path
        d="M17 98v-9c0-17 14-26 31-26s31 9 31 26v9"
        fill={
          profile?.coat ??
          (id === "morgan"
            ? "#3e536e"
            : id === "jordan"
              ? "#6e7d66"
              : id === "alex"
                ? "#536d7c"
                : "#98735e")
        }
      />
      <path d="M40 58v15c0 8 16 8 16 0V58" fill={skin} />
      <ellipse
        cx="48"
        cy="42"
        rx={profile?.faceWidth ?? 22}
        ry="26"
        fill={skin}
      />
      {id === "morgan" ? (
        <>
          <path
            d="M25 41c-6-19 5-29 24-29 20 0 29 11 23 31l-7-16c-12 9-23 5-31 2z"
            fill={hair}
          />
          <circle cx="28" cy="26" r="8" fill={hair} />
          <circle cx="41" cy="16" r="9" fill={hair} />
          <circle cx="58" cy="17" r="10" fill={hair} />
          <circle cx="70" cy="28" r="8" fill={hair} />
        </>
      ) : id === "jordan" ? (
        <path
          d="M25 41c-5-24 12-31 29-26 15-3 23 14 17 27l-8-16c-10 11-23 7-29 5z"
          fill={hair}
        />
      ) : id === "alex" ? (
        <path
          d="M25 39c-2-22 15-28 28-24 15 0 23 13 18 28l-8-18c-9 6-19 9-31 7z"
          fill={hair}
        />
      ) : (
        <path
          d="M25 43c-3-26 12-33 28-29 14 0 22 12 18 31l-8-17c-11 2-21 10-30 10z"
          fill={hair}
        />
      )}
      {profile?.hat && (
        <g>
          <path
            d="M24 31q1-24 24-24t24 24"
            fill="#e3d1ab"
            stroke="#9e865e"
            strokeWidth="2"
          />
          <path
            d="M14 32q34-9 68 0"
            stroke="#9e865e"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      )}
      {portrait === "camila" && (
        <path d="M30 80v18m36-18v18" stroke="#4d7b91" strokeWidth="3" />
      )}
      <path
        d="M34 42h8m12 0h8"
        stroke="#4b3530"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {profile?.eyes === "almond" ? (
        <g stroke="#302d30" strokeWidth="1.4" fill="none" strokeLinecap="round">
          <path d="M35 45q4-4 8 0m11 0q4-4 8 0" />
          <circle cx="39" cy="44" r="1" fill="#302d30" />
          <circle cx="58" cy="44" r="1" fill="#302d30" />
        </g>
      ) : (
        <>
          <circle cx="39" cy="45" r="1.7" fill="#302d30" />
          <circle cx="58" cy="45" r="1.7" fill="#302d30" />
        </>
      )}
      <path
        d="m48 45-2 8h4M41 59q7 5 14 0"
        stroke="#704d42"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      {(id === "morgan" || id === "maya" || profile?.glasses) && (
        <g stroke="#374451" strokeWidth="1.6" fill="none">
          <rect x="30" y="39" width="16" height="12" rx="4" />
          <rect x="51" y="39" width="16" height="12" rx="4" />
          <path d="M46 43h5" />
        </g>
      )}
      {id === "morgan" && (
        <>
          <path d="M36 71 48 85l12-14-2 27H38z" fill="#f7f4ee" />
          <path
            d="m35 69 13 16-14 7-7-13m34-10L48 85l14 7 7-13"
            fill="#4f6780"
          />
          <circle cx="48" cy="76" r="2" fill="#bf9a66" />
        </>
      )}
      {id === "jordan" && (
        <>
          <path d="M34 70q14 13 28 0l5 28H29z" fill="#f1eadb" />
          <path d="m33 69-5 29m35-29 5 29" stroke="#e0d5bd" strokeWidth="3" />
          <path d="M36 84h24v14H36z" fill="#6e7d66" />
        </>
      )}
      {id === "alex" && (
        <>
          <path d="m36 69 12 11 12-11-4 16-8-5-8 5z" fill="#d6e4e8" />
          <path d="M48 80v18" stroke="#d6e4e8" strokeWidth="2" />
          <rect x="61" y="84" width="9" height="7" rx="2" fill="#f6f3e8" />
        </>
      )}
      {id === "maya" && (
        <>
          <path d="M37 72q11 9 22 0v26H37z" fill="#f7f1e8" />
          <path d="m28 75-3 23m43-23 4 23" stroke="#5a6870" strokeWidth="5" />
        </>
      )}
    </svg>
  );
}

function CampusBuilding() {
  return (
    <g>
      <path
        d="M73 96V44h154v52"
        fill="#e7edf2"
        stroke="#70899d"
        strokeWidth="2"
      />
      <path
        d="m65 44 85-27 85 27"
        fill="#d5e2ec"
        stroke="#70899d"
        strokeWidth="2"
      />
      <path d="M84 50h132" stroke="#70899d" strokeWidth="2" />
      {[90, 116, 169, 195].map((x) => (
        <rect
          key={x}
          x={x}
          y="58"
          width="14"
          height="18"
          rx="2"
          fill="#fff"
          stroke="#8da2b3"
          strokeWidth="1.5"
        />
      ))}
      <path
        d="M135 96V62h30v34"
        fill="#f9fbfc"
        stroke="#70899d"
        strokeWidth="2"
      />
      <path d="M150 63v33" stroke="#b2c2ce" strokeWidth="1.5" />
    </g>
  );
}
function Person({
  x,
  y,
  color = "#7e99b1",
}: {
  x: number;
  y: number;
  color?: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cy="-13" r="6" fill="#c3987b" />
      <path d="M-8-4q8-6 16 0l3 21h-22z" fill={color} />
      <path
        d="m-5 17-2 18m12-18 2 18"
        stroke="#52697d"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  );
}
export const sceneLabels: Record<string, string> = {
  "food-table": "A shared table with varied foods and community members",
  "cane-field": "A sugarcane field with shaded rest space and water supplies",
  campus: "A college campus",
  listening: "Students sharing perspectives around a table",
  design: "A program design board",
  outreach: "Campus communication materials",
  evaluation: "An evaluation notebook",
  "peer-team": "A student peer team",
  "activity-challenge": "An activity planning device",
  workshop: "A group activity session",
  digital: "A digital communication screen",
  resources: "Time and resources for a program",
  access: "An accessible campus route",
  reporting: "Reviewing program findings",
  sustainability: "A growing campus initiative",
  "ending-promising": "A campus initiative with continuing support",
  "ending-learning": "A pathway with room for further growth",
  "ending-reflection": "A paused initiative and a new page for reflection",
};
export function StoryIllustration({
  scene = "campus",
  ending = false,
}: {
  scene?: string;
  ending?: boolean;
}) {
  return (
    <svg
      className={`story-illustration ${ending ? "story-illustration-ending" : ""}`}
      viewBox="0 0 300 150"
      role="img"
      aria-label={sceneLabels[scene] ?? "Campus initiative illustration"}
      fill="none"
    >
      <ellipse cx="150" cy="128" rx="126" ry="8" fill="#eaf0f4" />
      {scene === "food-table" ? (
        <>
          <Person x={65} y={72} color="#8b7c94" />
          <Person x={235} y={72} color="#a78361" />
          <ellipse
            cx="150"
            cy="100"
            rx="100"
            ry="24"
            fill="#eee4d5"
            stroke="#b39a7f"
            strokeWidth="2"
          />
          <path d="M80 111v25m140-25v25" stroke="#b39a7f" strokeWidth="5" />
          {[105, 150, 195].map((x) => (
            <g key={x}>
              <ellipse
                cx={x}
                cy="96"
                rx="18"
                ry="10"
                fill="#fff"
                stroke="#b8c8bf"
              />
              <circle cx={x - 5} cy="94" r="5" fill="#8eaa7d" />
              <circle cx={x + 5} cy="98" r="4" fill="#d99c67" />
            </g>
          ))}
          <path d="M132 54h36l-4 25h-28z" fill="#c7b28f" />
          <path
            d="m139 54-4-17m13 17 5-21m7 21 10-14"
            stroke="#7c9d76"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </>
      ) : scene === "cane-field" ? (
        <>
          <circle cx="246" cy="29" r="16" fill="#ecd2a1" />
          {[35, 52, 69, 86].map((x) => (
            <g key={x}>
              <path d={`M${x} 123V40`} stroke="#789776" strokeWidth="4" />
              <path
                d={`m${x} 65-13-17m13 34 15-21m-15 43-13-19`}
                stroke="#9cb38f"
                strokeWidth="3"
              />
            </g>
          ))}
          <path
            d="M115 65h115l-18-27h-79z"
            fill="#c8d8cf"
            stroke="#87a395"
            strokeWidth="2"
          />
          <path d="M126 65v60m93-60v60" stroke="#87a395" strokeWidth="4" />
          <path
            d="M136 104h65m-58 0v19m51-19v19"
            stroke="#ab9274"
            strokeWidth="5"
          />
          <rect
            x="239"
            y="83"
            width="28"
            height="37"
            rx="5"
            fill="#d5e6ee"
            stroke="#7b9eaf"
            strokeWidth="2"
          />
          <path
            d="M247 83v-7h12v7m-20 20h-6"
            stroke="#7b9eaf"
            strokeWidth="3"
          />
          <Person x={170} y={76} color="#b99a73" />
        </>
      ) : ["campus", "sustainability", "ending-promising"].includes(scene) ? (
        <>
          <circle cx="250" cy="31" r="14" fill="#f1dec5" />
          <CampusBuilding />
          <path
            d="m135 97-28 33m58-33 28 33"
            stroke="#cad6df"
            strokeWidth="7"
          />
          <path d="M40 100V68m220 32V68" stroke="#8f9e8b" strokeWidth="4" />
          <circle cx="40" cy="60" r="18" fill="#cddccf" />
          <circle cx="260" cy="60" r="18" fill="#cddccf" />
          <Person x={100} y={99} />
          <Person x={205} y={97} color="#bda183" />
          {scene === "ending-promising" && (
            <path d="M93 28h114v12H93z" fill="#b8cec3" />
          )}
        </>
      ) : ["listening", "peer-team", "workshop"].includes(scene) ? (
        <>
          <Person x={65} y={72} color="#aa94b3" />
          <Person x={150} y={58} />
          <Person x={235} y={72} color="#bda183" />
          <ellipse
            cx="150"
            cy="107"
            rx="94"
            ry="18"
            fill="#e5ebef"
            stroke="#a6b8c6"
            strokeWidth="2"
          />
          <rect
            x="120"
            y="94"
            width="44"
            height="20"
            rx="3"
            fill="#fff"
            stroke="#a6b8c6"
            strokeWidth="1.5"
          />
          <path
            d="M95 29h44v18h-12l-7 7v-7H95zm79-7h42v19h-16l-6 7v-7h-20z"
            fill="#f1f5f8"
            stroke="#a6b8c6"
            strokeWidth="1.5"
          />
          {scene === "workshop" && (
            <>
              <rect
                x="40"
                y="114"
                width="60"
                height="8"
                rx="4"
                fill="#d8c7b8"
              />
              <rect
                x="204"
                y="114"
                width="60"
                height="8"
                rx="4"
                fill="#d8c7b8"
              />
            </>
          )}
        </>
      ) : ["design", "outreach"].includes(scene) ? (
        <>
          <rect
            x="67"
            y="22"
            width="166"
            height="91"
            rx="5"
            fill="#fff"
            stroke="#8da2b3"
            strokeWidth="2"
          />
          <path d="m93 113-9 17m123-17 9 17" stroke="#8da2b3" strokeWidth="3" />
          <rect x="83" y="38" width="56" height="54" rx="3" fill="#e5edf4" />
          <rect x="154" y="38" width="62" height="24" rx="3" fill="#f1e7dc" />
          <rect x="154" y="72" width="62" height="20" rx="3" fill="#e9e2f0" />
          <path
            d="M93 49h34m-34 9h27m-27 9h31m39-16h42m-42 30h42"
            stroke="#8da2b3"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {scene === "outreach" && (
            <>
              <path
                d="m35 89 30-15v39L35 98z"
                fill="#b9cddd"
                stroke="#70899d"
                strokeWidth="2"
              />
              <path
                d="m39 100 6 22h10l-4-18"
                stroke="#70899d"
                strokeWidth="2"
              />
              <path
                d="m244 65 12-6m-12 16h15m-16 9 12 6"
                stroke="#bda183"
                strokeWidth="2.5"
              />
            </>
          )}
        </>
      ) : ["digital", "activity-challenge"].includes(scene) ? (
        <>
          <rect x="94" y="20" width="112" height="95" rx="8" fill="#6c8193" />
          <rect x="101" y="27" width="98" height="76" rx="3" fill="#f5f8fa" />
          <path
            d="M143 109h14"
            stroke="#d8e2e9"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect x="115" y="41" width="69" height="23" rx="4" fill="#e4ebf2" />
          <path
            d="M122 50h50m-50 7h36m-6 17h30m-30 11h23"
            stroke="#8da2b3"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="129" cy="80" r="9" stroke="#bda183" strokeWidth="3" />
          <path d="m77 118-12 8h170l-12-8" fill="#cbd7df" />
        </>
      ) : ["evaluation", "reporting"].includes(scene) ? (
        <>
          <rect
            x="99"
            y="26"
            width="103"
            height="102"
            rx="5"
            fill="#fff"
            stroke="#8da2b3"
            strokeWidth="2"
          />
          <rect x="126" y="19" width="49" height="14" rx="4" fill="#d1dde6" />
          {[48, 72, 96].map((y) => (
            <g key={y}>
              <rect
                x="113"
                y={y}
                width="10"
                height="10"
                rx="2"
                fill="#e1eaf1"
              />
              <path
                d={`M134 ${y + 5}h48`}
                stroke="#a4b5c2"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          ))}
          <circle
            cx="209"
            cy="89"
            r="22"
            fill="#f0ecef"
            fillOpacity=".7"
            stroke="#9d8aa8"
            strokeWidth="3"
          />
          <path
            d="m225 106 20 19"
            stroke="#9d8aa8"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </>
      ) : scene === "resources" ? (
        <>
          <circle
            cx="104"
            cy="69"
            r="39"
            fill="#fff"
            stroke="#8da2b3"
            strokeWidth="2"
          />
          <path
            d="M104 42v29l18 12"
            stroke="#70899d"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect
            x="165"
            y="55"
            width="63"
            height="65"
            rx="5"
            fill="#e5edf4"
            stroke="#8da2b3"
            strokeWidth="2"
          />
          <path
            d="M177 72h39m-39 12h39m-39 12h25"
            stroke="#8da2b3"
            strokeWidth="2"
          />
          <ellipse cx="161" cy="118" rx="18" ry="6" fill="#e1ceb6" />
          <ellipse cx="161" cy="110" rx="18" ry="6" fill="#eadcc9" />
        </>
      ) : scene === "access" ? (
        <>
          <path
            d="M45 100h86l48-30h77"
            stroke="#cad8e3"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M46 122h94l49-30h66"
            stroke="#e4ebf0"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <Person x={90} y={65} />
          <Person x={223} y={35} color="#aa94b3" />
          <path
            d="M170 38v28m-8-20h16"
            stroke="#91a593"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect
            x="42"
            y="20"
            width="31"
            height="36"
            rx="4"
            fill="#f5f8fa"
            stroke="#8da2b3"
            strokeWidth="2"
          />
          <path d="M57 56v22" stroke="#8da2b3" strokeWidth="3" />
        </>
      ) : scene === "ending-learning" ? (
        <>
          <path
            d="M64 122c0-46 171 11 171-45 0-24-37-21-37-45"
            stroke="#d6e0e8"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M104 88v-30m0 17c-23 1-25-20-25-20 22 0 25 14 25 20m0-9c0-20 24-28 24-28 0 26-24 28-24 28"
            stroke="#91a593"
            strokeWidth="3"
            fill="#dbe6dc"
          />
          <Person x={179} y={86} />
        </>
      ) : (
        <>
          <rect
            x="99"
            y="32"
            width="104"
            height="93"
            rx="5"
            fill="#fff"
            stroke="#8da2b3"
            strokeWidth="2"
          />
          <path
            d="M115 51h58m-58 13h68m-68 13h39"
            stroke="#b2c2ce"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="m197 60 12 7-29 45-14 7 2-15z"
            fill="#d9cce2"
            stroke="#9d8aa8"
            strokeWidth="2"
          />
          <path
            d="M66 117V90m0 9c-14 0-17-14-17-14 16 0 17 14 17 14"
            stroke="#91a593"
            strokeWidth="3"
            fill="#dbe6dc"
          />
        </>
      )}
    </svg>
  );
}
