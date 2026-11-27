/* ============================================================
   MiIA · Estudio del Riñón
   Repetición espaciada tipo SM-2 + recuperación activa + test.
   Todo se guarda en localStorage: no necesita servidor.
   ============================================================ */

const STORE_KEY = "mia_rinyon_progress_v1";
const DAY = 24 * 60 * 60 * 1000;

const SOURCE_LABEL = { A: "Desarrollo del sistema urinario", B: "Inducción génica del riñón", AB: "Ambos PDFs" };

const PLAN = [
  { d: 1, title: "Base + pronefros", topics: ["generalidades", "pronefros"], desc: "18 tarjetas. Lee el esquema general y la línea de tiempo de la 4ª semana." },
  { d: 2, title: "Mesonefros", topics: ["mesonefros"], desc: "12 tarjetas. Túbulos funcionales, conducto de Wolff y WT-1." },
  { d: 3, title: "Metanefros", topics: ["metanefros"], desc: "16 tarjetas. Riñón definitivo, blastema y porción excretora." },
  { d: 4, title: "Vejiga y cloaca", topics: ["vejiga"], desc: "12 tarjetas. Tabique urorectal, seno urogenital y uretras." },
  { d: 5, title: "Genes y factores", topics: ["genes"], desc: "24 tarjetas. WT-1, GDNF, HGF/HNF, RET, MET, FGF-2, BMP-7, WNT-11, Wnt-4." },
  { d: 6, title: "Secuencia de inducción", topics: ["induccion"], desc: "18 tarjetas. Mini-test + esquema génico completo, sin mirar." },
  { d: 7, title: "Repaso total", topics: ["all"], desc: "100 tarjetas vencidas + mini-test final de 20. Duerme bien después." }
];

const SCHEME_DETAILS = {
  wt1: ["Paso 0 · El maestro", "WT-1 se expresa en el mesénquima o blastema metanéfrico. Es un factor de transcripción (supresor del tumor de Wilm) que hace competente al tejido y regula la secreción de GDNF y HGF/HNF. Ya desde el mesonéfrico regula mesénquima → epitelio."],
  blastema: ["Paso 1 · Quién llama", "El blastema metanéfrico es mesénquima condensado alrededor del brote ureteral. Bajo WT-1 secreta GDNF y HGF/HNF: las dos señales de 'ida' hacia el epitelio del brote."],
  brote: ["Paso 2 · Recepción", "Las células epiteliales del brote ureteral tienen RET (para GDNF) y MET (para HGF/HNF). Al recibir ambas señales, el brote crece y se ramifica."],
  excretora: ["Paso 3 · Resultado inmediato", "Esa ramificación dicotómica construye la porción excretora: túbulos colectores, cálices menores y mayores, pelvis renal y uréteres."],
  mesenquima: ["Paso 4 · La vuelta", "El túbulo ya inducido secreta FGF2, BMP-7 y WNT-11 que actúan sobre el blastema: proliferación, bloqueo de apoptosis, mantenimiento de WT-1 y diferenciación a epitelio neoformado."],
  nefrona: ["Paso 5 · Destino final", "Las células epiteliales neoformadas expresan Wnt-4 y Pax-2, que regulan la formación de las nefronas. Wnt-4 es la señal inductiva secuencial que convierte mesénquima en epitelio."]
};

const TIMELINE_DETAILS = {
  s4: ["4ª semana · Pronefros", "Mesodermo intermedio cervical → nefrotomos → conductos néfricos primarios. Inicia y termina en la 4ª semana; después queda como pronefros rudimentario en degeneración."],
  s4b: ["4ª semana en adelante · Mesonefros", "WT-1 induce los túbulos mesonéfricos y el conducto de Wolff. Parte cefálica segmentada, parte caudal maciza. Filtran plasma y reabsorben Na, pero no concentran orina."],
  s5: ["5ª semana · Metanefros", "El brote del conducto mesonéfrico de Wolff crece sobre el mesénquima metanéfrico y se divide dicotómicamente. El mesénquima se condensa formando la blastema."],
  s7: ["7ª semana · Vejiga", "El tabique urorectal (proliferación de mesodermo) divide la cloaca en seno urogenital y conducto anorrectal, y la membrana cloacal en urogenital y anal. La porción dilatada del seno da la vejiga; el alantoides da el uraco."],
  s8: ["8ª semana · Uretra", "Porción caudal del seno urogenital: en varón, uretra prostática y membranosa; en mujer, uretra completa. Aparecen los esbozos de genitales externos."],
  s13: ["13ª semana · Función", "La nefrona metanéfrica inicia su función. La orina se vierte al líquido amniótico, que el embrión deglute y recicla."]
};

const STEPS = [
  {
    week: "Mesodermo intermedio",
    title: "El origen de todo",
    body: "El sistema urinario nace del mesodermo intermedio, también llamado gononefrotomo. De ahí aparecen tres sistemas renales consecutivos: pronefros (craneal), mesonefros (medio) y metanefros (caudal). Todos intentan formar túbulos que filtren la orina.",
    keys: ["Mesodermo intermedio = gononefrotomo", "3 sistemas renales", "Craneal → medio → caudal"],
    cards: [2, 3, 4, 18]
  },
  {
    week: "4ª semana",
    title: "Pronefros: el primer intento",
    body: "El mesodermo intermedio cervical se divide en cúmulos llamados nefrotomos. Esos cúmulos se ahuecan y forman los conductos néfricos primarios o pronefricos. Empieza y termina en la 4ª semana: luego queda como pronefros rudimentario en degeneración.",
    keys: ["Nefrotomos → conductos pronefricos", "Solo dura la 4ª semana", "Después degenera"],
    cards: [11, 12, 13, 14, 15, 16]
  },
  {
    week: "4ª semana en adelante",
    title: "Mesonefros: el sistema que filtra",
    body: "Inducido por WT-1, aparece el conducto mesonéfrico de Wolff y los túbulos mesonefricos. La parte cefálica se segmenta y la caudal es maciza. Son funcionales: filtran plasma y reabsorben Na y otras moléculas, pero aún no concentran orina.",
    keys: ["WT-1 induce el mesonefros", "Conducto de Wolff", "Filtran, pero no concentran"],
    cards: [19, 20, 21, 22, 25]
  },
  {
    week: "Mesonefros",
    title: "Glomérulos y desembocadura",
    body: "El extremo medial de cada túbulo mesonéfrico se ensancha alrededor de un glomérulo, con cápsula glomerular y vasos aferentes y eferentes. El extremo lateral desemboca en el conducto de Wolff, que a su vez llega a la pared lateral del seno urogenital.",
    keys: ["Medial → glomérulo", "Lateral → conducto de Wolff", "Cápsula de Bowman + vena cardinal posterior"],
    cards: [23, 24, 26, 27, 28, 29, 30]
  },
  {
    week: "Metanefros",
    title: "El riñón definitivo",
    body: "El metanefros da origen al riñón definitivo. Crece por detrás del epitelio celómico y por eso los riñones son retroperitoneales. La regla de oro: del mesénquima metanéfrico salen las nefronas; del brote del conducto mesonéfrico sale la porción excretora.",
    keys: ["Retroperitoneal", "Mesénquima → nefronas", "Brote ureteral → porción excretora"],
    cards: [31, 32, 33, 34]
  },
  {
    week: "5ª semana",
    title: "El brote ureteral se ramifica",
    body: "El brote del conducto mesonéfrico de Wolff crece sobre el mesénquima metanéfrico y se divide dicotómicamente. Así se construye la porción excretora: túbulos colectores, cálices menores y mayores, pelvis renal y uréteres. También aparece el divertículo metanéfrico o yema uretral.",
    keys: ["5ª semana", "División dicotómica", "Cálices + pelvis + uréteres"],
    cards: [35, 36, 37, 43]
  },
  {
    week: "5ª semana",
    title: "La blastema se condensa",
    body: "El mesénquima metanéfrico se condensa alrededor de los brotes ureterales formando la blastema. WT-1 se expresa ahí y vuelve competente al tejido: regula la secreción de las proteínas inductoras. Después se forman vesículas renales que se conectan con el túbulo colector.",
    keys: ["Blastema = mesénquima condensado", "WT-1 vuelve competente al tejido", "Vesícula renal + túbulo colector"],
    cards: [38, 39, 44, 45, 46, 60]
  },
  {
    week: "Inducción · señales de ida",
    title: "El blastema llama al brote",
    body: "Bajo WT-1, el blastema secreta GDNF y HGF/HNF. GDNF se une a RET y HGF/HNF se une a MET, ambos receptores de membrana en las células epiteliales del brote ureteral. Esa unión es la señal inductiva: crecimiento y ramificación de túbulos.",
    keys: ["GDNF → RET", "HGF/HNF → MET", "WT-1 regula ambas señales"],
    cards: [59, 62, 63, 64, 65, 66, 67, 68, 69]
  },
  {
    week: "Respuesta del brote",
    title: "Crece y se ramifica",
    body: "Al recibir GDNF y HGF/HNF, el epitelio del brote ureteral prolifera y se ramifica. Cada nueva rama será un túbulo colector, y arrastrará consigo la formación de la porción excretora del riñón: cálices, pelvis renal y uréter.",
    keys: ["Crecimiento + ramificación", "Porción excretora", "El brote ya está inducido"],
    cards: [84, 85, 86, 87]
  },
  {
    week: "Inducción · señales de vuelta",
    title: "El brote le devuelve la señal",
    body: "Las células del túbulo ya inducido secretan FGF2, BMP-7 y WNT-11, que actúan sobre el blastema. FGF2 provoca proliferación, bloquea la apoptosis, mantiene WT-1 y permite la diferenciación a epitelio neoformado. BMP-7 y WNT-11 refuerzan proliferación y diferenciación.",
    keys: ["FGF2: proliferar, no apoptosis, mantener WT-1", "BMP-7 y WNT-11: diferenciación", "Bucle de retroalimentación"],
    cards: [70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 88, 89, 97, 98]
  },
  {
    week: "Formación de la nefrona",
    title: "Mesénquima → epitelio → nefrona",
    body: "Las vesículas del blastema coalescen y forman la cápsula de Bowman, el túbulo contorneado proximal, el asa de Henle, el túbulo contorneado distal y el túbulo conector. Wnt-4 y Pax-2, expresados por las células epiteliales, regulan la formación de las nefronas.",
    keys: ["Vesículas → túbulos renales", "Wnt-4 + Pax-2", "Nefrona conectada al colector"],
    cards: [40, 81, 82, 90, 91, 99]
  },
  {
    week: "7ª–8ª semana",
    title: "Cloaca, vejiga y uretras",
    body: "El tabique urorectal, una proliferación del mesodermo, divide la cloaca en seno urogenital y conducto anorrectal, y la membrana cloacal en urogenital y anal. La porción dilatada del seno urogenital origina la vejiga; el alantoides origina el uraco. En el varón se forman las uretras prostática y membranosa; en la mujer, la uretra completa.",
    keys: ["Tabique urorectal", "Seno urogenital → vejiga", "Alantoides → uraco"],
    cards: [47, 48, 49, 50, 51, 52, 53, 54, 55]
  },
  {
    week: "13ª semana",
    title: "¡La nefrona ya orina!",
    body: "La nefrona metanéfrica inicia su función en la semana 13. La orina se vierte en el líquido amniótico, que el embrión deglute y recicla. El aparato urinario ya está montado: riñones definitivos, uréteres, vejiga y uretras en su sitio.",
    keys: ["Semana 13", "Orina → líquido amniótico", "Degluye y recicla"],
    cards: [41, 42]
  }
];

const VISUALS = [
  {
    title: "Los tres sistemas renales",
    week: "Mesodermo intermedio",
    text: "Del mesodermo intermedio (gononefrotomo) salen tres sistemas consecutivos: pronefros craneal, mesonefros medio y metanefros caudal. Todos intentan formar túbulos que filtren orina.",
    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tres bandas: pronefros, mesonefros y metanefros">
      <rect width="320" height="200" rx="14" fill="#0b1526"/>
      <g fill="#e8f1ff" font-family="Segoe UI, sans-serif" font-size="12" text-anchor="middle">
        <text x="160" y="22">Mesodermo intermedio · gononefrotomo</text>
        <rect x="25" y="48" width="270" height="34" rx="9" fill="#211b46" stroke="#a78bfa"/>
        <text x="160" y="70">Craneal · PRONEFROS</text>
        <rect x="25" y="92" width="270" height="34" rx="9" fill="#3d1b38" stroke="#f472b6"/>
        <text x="160" y="114">Medio · MESONEFROS</text>
        <rect x="25" y="136" width="270" height="34" rx="9" fill="#123b34" stroke="#34d399"/>
        <text x="160" y="158">Caudal · METANEFROS</text>
        <text x="160" y="188" fill="#92a7c4">4ª semana → 5ª semana → riñón definitivo</text>
      </g>
      <path d="M160 27 L160 43" stroke="#22d3ee" stroke-width="2"/>
      <polygon points="160,47 155,40 165,40" fill="#22d3ee"/>
    </svg>`
  },
  {
    title: "Pronefros: nefrotomos a túbulos",
    week: "4ª semana",
    text: "El mesodermo intermedio cervical se divide en nefrotomos; estos se ahuecan y forman los conductos néfricos primarios. Empieza y termina en la 4ª semana y después degenera.",
    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nefrotomos que se ahuecan y forman conductos pronefricos">
      <rect width="320" height="200" rx="14" fill="#0b1526"/>
      <g fill="#e8f1ff" font-family="Segoe UI, sans-serif" font-size="11" text-anchor="middle">
        <text x="160" y="22" font-size="12">4ª semana · mesodermo intermedio cervical</text>
        <text x="72" y="120">nefrotomos</text>
        <text x="240" y="120">conductos pronefricos</text>
        <text x="160" y="180" fill="#fb7185">rudimentario → degenera</text>
      </g>
      <circle cx="45" cy="75" r="15" fill="none" stroke="#a78bfa" stroke-width="2"/>
      <circle cx="72" cy="75" r="15" fill="none" stroke="#a78bfa" stroke-width="2"/>
      <circle cx="99" cy="75" r="15" fill="none" stroke="#a78bfa" stroke-width="2"/>
      <path d="M120 75 H180" stroke="#22d3ee" stroke-width="2"/>
      <polygon points="185,75 177,70 177,80" fill="#22d3ee"/>
      <rect x="195" y="48" width="80" height="14" rx="7" fill="none" stroke="#34d399" stroke-width="2" stroke-dasharray="4 3"/>
      <rect x="195" y="70" width="80" height="14" rx="7" fill="none" stroke="#34d399" stroke-width="2" stroke-dasharray="4 3"/>
      <rect x="195" y="92" width="80" height="14" rx="7" fill="none" stroke="#34d399" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M210 145 L250 165 M250 145 L210 165" stroke="#fb7185" stroke-width="2"/>
    </svg>`
  },
  {
    title: "Mesonefros: par cefálica y caudal",
    week: "4ª semana en adelante",
    text: "Inducido por WT‑1. La parte cefálica se segmenta y la caudal es maciza. Filtran plasma y reabsorben Na, pero no concentran orina.",
    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mesonefros segmentado y macizo inducido por WT-1">
      <rect width="320" height="200" rx="14" fill="#0b1526"/>
      <g fill="#e8f1ff" font-family="Segoe UI, sans-serif" font-size="11" text-anchor="middle">
        <text x="160" y="22" font-size="12">Mesonefros · inducido por WT-1</text>
        <text x="110" y="125">cefálica segmentada</text>
        <text x="245" y="125">caudal maciza</text>
        <text x="160" y="170">filtra plasma · reabsorbe Na · NO concentra orina</text>
        <text x="160" y="190" fill="#fbbf24">WT-1</text>
      </g>
      <rect x="22" y="70" width="42" height="26" rx="7" fill="#3d1b38" stroke="#f472b6"/>
      <rect x="72" y="70" width="42" height="26" rx="7" fill="#3d1b38" stroke="#f472b6"/>
      <rect x="122" y="70" width="42" height="26" rx="7" fill="#3d1b38" stroke="#f472b6"/>
      <rect x="172" y="70" width="42" height="26" rx="7" fill="#3d1b38" stroke="#f472b6"/>
      <rect x="224" y="70" width="74" height="26" rx="7" fill="#f472b6" opacity="0.7"/>
      <path d="M160 185 L160 105" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>
      <polygon points="160,100 155,110 165,110" fill="#fbbf24"/>
    </svg>`
  },
  {
    title: "Glomérulo y conducto de Wolff",
    week: "Mesonefros",
    text: "El extremo medial se ensancha alrededor del glomérulo y su cápsula; el extremo lateral desemboca en el conducto mesonéfrico de Wolff, que llega al seno urogenital.",
    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Glomérulo con cápsula y túbulo que desemboca en el conducto de Wolff">
      <rect width="320" height="200" rx="14" fill="#0b1526"/>
      <circle cx="80" cy="88" r="42" fill="none" stroke="#34d399" stroke-width="2"/>
      <path d="M64 88 Q72 70 80 88 T96 88 M70 100 Q80 84 90 100" fill="none" stroke="#a78bfa" stroke-width="2"/>
      <path d="M122 88 H248" stroke="#f472b6" stroke-width="4" stroke-linecap="round"/>
      <rect x="246" y="35" width="18" height="130" rx="9" fill="#f472b6" opacity="0.8"/>
      <g fill="#e8f1ff" font-family="Segoe UI, sans-serif" font-size="11" text-anchor="middle">
        <text x="160" y="22" font-size="12">Extremo medial → glomérulo · Extremo lateral → Wolff</text>
        <text x="80" y="150">cápsula de Bowman</text>
        <text x="200" y="75">túbulo mesonéfrico</text>
        <text x="275" y="180">seno urogenital</text>
      </g>
      <path d="M255 170 L255 178" stroke="#f472b6" stroke-width="2"/>
    </svg>`
  },
  {
    title: "Metanefros: riñón definitivo",
    week: "Metanefros",
    text: "Crece por detrás del epitelio celómico, por eso es retroperitoneal. Del mesénquima salen las nefronas; del brote ureteral sale la porción excretora.",
    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Riñón metanéfrico detrás del epitelio celómico">
      <rect width="320" height="200" rx="14" fill="#0b1526"/>
      <path d="M105 28 Q160 14 215 28 L205 178 Q160 192 115 178 Z" fill="none" stroke="#92a7c4" stroke-width="2"/>
      <path d="M92 96 H228" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 4"/>
      <ellipse cx="160" cy="112" rx="28" ry="36" fill="#a78bfa" opacity="0.35" stroke="#a78bfa" stroke-width="2"/>
      <g fill="#e8f1ff" font-family="Segoe UI, sans-serif" font-size="11" text-anchor="middle">
        <text x="160" y="22" font-size="12">Metanefros · riñón definitivo</text>
        <text x="160" y="86" fill="#fbbf24">epitelio celómico</text>
        <text x="160" y="118">riñón</text>
        <text x="160" y="165" fill="#a78bfa">por detrás → retroperitoneal</text>
        <text x="72" y="190" fill="#34d399">mesénquima → nefronas</text>
        <text x="250" y="190" fill="#22d3ee">brote → excretora</text>
      </g>
    </svg>`
  },
  {
    title: "Brote ureteral en la 5ª semana",
    week: "5ª semana",
    text: "El brote del conducto de Wolff crece sobre el mesénquima y se divide dicotómicamente: túbulos colectores, cálices, pelvis renal y uréteres.",
    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Brote ureteral que se ramifica en la porción excretora">
      <rect width="320" height="200" rx="14" fill="#0b1526"/>
      <rect x="35" y="35" width="16" height="130" rx="8" fill="#f472b6" opacity="0.8"/>
      <path d="M51 100 C100 100 115 70 165 70 C200 70 215 45 255 45 M165 70 C205 70 215 95 255 95 M165 70 C205 70 215 120 255 120 M165 70 C205 70 215 150 255 150" fill="none" stroke="#22d3ee" stroke-width="3"/>
      <ellipse cx="140" cy="100" rx="22" ry="16" fill="#34d399" opacity="0.25" stroke="#34d399" stroke-width="2"/>
      <g fill="#e8f1ff" font-family="Segoe UI, sans-serif" font-size="11" text-anchor="middle">
        <text x="160" y="22" font-size="12">5ª semana · división dicotómica</text>
        <text x="43" y="180" fill="#f472b6">Wolff</text>
        <text x="140" y="105">pelvis</text>
        <text x="270" y="48">cáliz mayor</text>
        <text x="270" y="98">cáliz menor</text>
        <text x="270" y="155">túbulos colectores</text>
        <text x="160" y="192" fill="#34d399">uréter desde la pelvis renal</text>
      </g>
    </svg>`
  },
  {
    title: "Blastema y WT‑1",
    week: "5ª semana",
    text: "El mesénquima se condensa alrededor del brote formando la blastema. WT‑1 la vuelve competente y aparecen vesículas renales que se unen al túbulo colector.",
    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Blastema metanéfrica around the ureteral bud with WT-1 and vesicles">
      <rect width="320" height="200" rx="14" fill="#0b1526"/>
      <g fill="#a78bfa">
        <circle cx="70" cy="70" r="5"/><circle cx="100" cy="60" r="5"/><circle cx="130" cy="72" r="5"/>
        <circle cx="60" cy="105" r="5"/><circle cx="95" cy="100" r="5"/><circle cx="125" cy="115" r="5"/>
        <circle cx="75" cy="140" r="5"/><circle cx="110" cy="145" r="5"/>
      </g>
      <circle cx="185" cy="95" r="14" fill="none" stroke="#34d399" stroke-width="2"/>
      <circle cx="205" cy="120" r="12" fill="none" stroke="#34d399" stroke-width="2"/>
      <rect x="245" y="78" width="50" height="42" rx="12" fill="#22d3ee" opacity="0.3" stroke="#22d3ee" stroke-width="2"/>
      <path d="M215 100 H242" stroke="#22d3ee" stroke-width="2"/>
      <polygon points="245,100 237,95 237,105" fill="#22d3ee"/>
      <g fill="#e8f1ff" font-family="Segoe UI, sans-serif" font-size="11" text-anchor="middle">
        <text x="160" y="22" font-size="12">Mesénquima condensado = blastema</text>
        <text x="90" y="180" fill="#a78bfa">blastema metanéfrica</text>
        <text x="190" y="75">vesículas</text>
        <text x="270" y="140" fill="#22d3ee">brote ureteral</text>
        <text x="160" y="195" fill="#fbbf24">WT-1 vuelve competente al tejido</text>
      </g>
    </svg>`
  },
  {
    title: "Señales de ida: GDNF y HGF/HNF",
    week: "Inducción génica",
    text: "Bajo WT‑1, el blastema secreta GDNF y HGF/HNF. Se unen a RET y MET en el epitelio del brote ureteral y disparan crecimiento y ramificación.",
    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GDNF y HGF/HNF del blastema hacia los receptores RET y MET del brote">
      <rect width="320" height="200" rx="14" fill="#0b1526"/>
      <ellipse cx="70" cy="100" rx="48" ry="60" fill="#a78bfa" opacity="0.22" stroke="#a78bfa" stroke-width="2"/>
      <rect x="210" y="62" width="88" height="76" rx="16" fill="#22d3ee" opacity="0.2" stroke="#22d3ee" stroke-width="2"/>
      <path d="M118 82 H205 M118 122 H205" stroke="#34d399" stroke-width="2"/>
      <polygon points="210,82 202,77 202,87" fill="#34d399"/>
      <polygon points="210,122 202,117 202,127" fill="#34d399"/>
      <g fill="#e8f1ff" font-family="Segoe UI, sans-serif" font-size="11" text-anchor="middle">
        <text x="160" y="22" font-size="12">Señales de ida</text>
        <text x="70" y="92">BLASTEMA</text>
        <text x="70" y="112" fill="#a78bfa">WT-1</text>
        <text x="160" y="74" fill="#34d399">GDNF</text>
        <text x="160" y="114" fill="#fbbf24">HGF / HNF</text>
        <text x="254" y="92">BROTE</text>
        <text x="254" y="115" fill="#22d3ee">RET · MET</text>
        <text x="160" y="180">crecimiento + ramificación de túbulos</text>
      </g>
    </svg>`
  },
  {
    title: "La porción excretora",
    week: "Respuesta del brote",
    text: "El brote inducido se ramifica y construye túbulos colectores, cálices menores y mayores, pelvis renal y uréteres.",
    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ramificación del brote y formación de porción excretora">
      <rect width="320" height="200" rx="14" fill="#0b1526"/>
      <path d="M160 175 V120 M160 120 C130 120 120 100 95 100 M160 120 C190 120 200 100 225 100 M95 100 C75 100 65 80 50 80 M95 100 C75 100 65 120 50 120 M225 100 C245 100 255 80 270 80 M225 100 C245 100 255 120 270 120" fill="none" stroke="#22d3ee" stroke-width="3"/>
      <g fill="#e8f1ff" font-family="Segoe UI, sans-serif" font-size="11" text-anchor="middle">
        <text x="160" y="22" font-size="12">Porción excretora</text>
        <text x="160" y="145">pelvis renal</text>
        <text x="160" y="192">uréter</text>
        <text x="55" y="70">cáliz mayor</text>
        <text x="265" y="70">cáliz mayor</text>
        <text x="55" y="140">túbulos colectores</text>
        <text x="265" y="140">túbulos colectores</text>
      </g>
    </svg>`
  },
  {
    title: "Señales de vuelta al blastema",
    week: "Inducción génica",
    text: "El túbulo inducido secreta FGF2, BMP‑7 y WNT‑11. Proliferación, bloqueo de apoptosis, mantenimiento de WT‑1 y diferenciación a epitelio neoformado.",
    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="FGF2 BMP7 y WNT11 vuelven del brote al blastema">
      <rect width="320" height="200" rx="14" fill="#0b1526"/>
      <ellipse cx="72" cy="100" rx="46" ry="58" fill="#a78bfa" opacity="0.22" stroke="#a78bfa" stroke-width="2"/>
      <rect x="218" y="70" width="74" height="60" rx="14" fill="#22d3ee" opacity="0.25" stroke="#22d3ee" stroke-width="2"/>
      <path d="M212 82 H124 M212 105 H124 M212 128 H124" stroke="#fbbf24" stroke-width="2"/>
      <polygon points="120,82 128,77 128,87" fill="#fbbf24"/>
      <polygon points="120,105 128,100 128,110" fill="#fbbf24"/>
      <polygon points="120,128 128,123 128,133" fill="#fbbf24"/>
      <g fill="#e8f1ff" font-family="Segoe UI, sans-serif" font-size="11" text-anchor="middle">
        <text x="160" y="22" font-size="12">Señales de vuelta</text>
        <text x="70" y="96">BLASTEMA</text>
        <text x="70" y="118" fill="#34d399"> proliferación</text>
        <text x="168" y="74" fill="#fbbf24">FGF2</text>
        <text x="168" y="97" fill="#fbbf24">BMP-7</text>
        <text x="168" y="120" fill="#fbbf24">WNT-11</text>
        <text x="255" y="103">BROTE</text>
        <text x="160" y="165" fill="#34d399">+ WT-1 · + epitelio neoformado</text>
        <text x="160" y="188" fill="#fb7185">apoptosis bloqueada</text>
      </g>
    </svg>`
  },
  {
    title: "Del mesénquima a la nefrona",
    week: "Formación de la nefrona",
    text: "Las vesículas coalescen: cápsula de Bowman, túbulo contorneado proximal, asa de Henle, túbulo contorneado distal y conector. Wnt‑4 y Pax‑2 regulan el proceso.",
    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de una nefrona conectada al túbulo colector">
      <rect width="320" height="200" rx="14" fill="#0b1526"/>
      <circle cx="58" cy="72" r="22" fill="none" stroke="#34d399" stroke-width="2"/>
      <circle cx="58" cy="72" r="10" fill="#a78bfa" opacity="0.7"/>
      <path d="M80 72 H115 Q130 72 130 90 V132 Q130 148 146 148 H180 Q196 148 196 130 V90 H245" fill="none" stroke="#22d3ee" stroke-width="3" stroke-linecap="round"/>
      <rect x="245" y="45" width="16" height="125" rx="8" fill="#f472b6" opacity="0.75"/>
      <g fill="#e8f1ff" font-family="Segoe UI, sans-serif" font-size="10" text-anchor="middle">
        <text x="160" y="22" font-size="12">Mesénquima → epitelio → nefrona</text>
        <text x="58" y="112">Bowman</text>
        <text x="110" y="62">TCP</text>
        <text x="160" y="170">asa de Henle</text>
        <text x="190" y="82">TCD</text>
        <text x="272" y="115">colector</text>
        <text x="160" y="192" fill="#fbbf24">Wnt-4 · Pax-2</text>
      </g>
    </svg>`
  },
  {
    title: "Cloaca, vejiga y uretras",
    week: "7ª–8ª semana",
    text: "El tabique urorectal divide la cloaca en seno urogenital y conducto anorrectal. La porción dilatada del seno da la vejiga; el alantoides, el uraco. Después se forman las uretras.",
    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cloaca dividida por el tabique urorectal con vejiga y uraco">
      <rect width="320" height="200" rx="14" fill="#0b1526"/>
      <path d="M120 45 Q160 30 200 45 L190 178 Q160 190 130 178 Z" fill="#22d3ee" opacity="0.12" stroke="#22d3ee" stroke-width="2"/>
      <path d="M160 45 V178" stroke="#fbbf24" stroke-width="3" stroke-dasharray="5 4"/>
      <ellipse cx="140" cy="80" rx="24" ry="18" fill="#34d399" opacity="0.35" stroke="#34d399" stroke-width="2"/>
      <path d="M140 62 V22" stroke="#a78bfa" stroke-width="3"/>
      <g fill="#e8f1ff" font-family="Segoe UI, sans-serif" font-size="10" text-anchor="middle">
        <text x="160" y="18" font-size="12">7ª semana · tabique urorectal</text>
        <text x="135" y="85">vejiga</text>
        <text x="140" y="35" fill="#a78bfa">uraco</text>
        <text x="112" y="125">seno urogenital</text>
        <text x="218" y="125">conducto anorrectal</text>
        <text x="160" y="165" fill="#fbbf24">tabique</text>
        <text x="160" y="195">8ª: uretra prostática / membranosa · mujer: uretra completa</text>
      </g>
    </svg>`
  },
  {
    title: "La nefrona ya funciona",
    week: "13ª semana",
    text: "La nefrona metanéfrica inicia su función. La orina se vierte en el líquido amniótico, que el embrión deglute y recicla.",
    svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Orina al líquido amniótico que el embrión deglute y recicla">
      <rect width="320" height="200" rx="14" fill="#0b1526"/>
      <ellipse cx="170" cy="100" rx="105" ry="70" fill="#22d3ee" opacity="0.12" stroke="#22d3ee" stroke-width="2"/>
      <circle cx="175" cy="105" r="30" fill="#a78bfa" opacity="0.35" stroke="#a78bfa" stroke-width="2"/>
      <path d="M60 70 C95 70 100 85 120 90" fill="none" stroke="#34d399" stroke-width="3"/>
      <polygon points="126,91 117,85 118,96" fill="#34d399"/>
      <path d="M205 80 C235 65 255 80 245 110" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>
      <polygon points="243,116 238,105 249,108" fill="#fbbf24"/>
      <g fill="#e8f1ff" font-family="Segoe UI, sans-serif" font-size="11" text-anchor="middle">
        <text x="160" y="22" font-size="12">13ª semana · nefrona funcional</text>
        <text x="70" y="58">orina</text>
        <text x="175" y="110">embrión</text>
        <text x="160" y="165">líquido amniótico</text>
        <text x="160" y="190" fill="#fbbf24">deglute y recicla</text>
      </g>
    </svg>`
  }
];

/* ---------------------- Estado ---------------------- */
function defaultState() {
  return { progress: {}, streak: [], plan: Array(7).fill(false) };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return {
      progress: parsed.progress && typeof parsed.progress === "object" ? parsed.progress : {},
      streak: Array.isArray(parsed.streak) ? parsed.streak : [],
      plan: Array.isArray(parsed.plan) && parsed.plan.length === 7 ? parsed.plan : Array(7).fill(false)
    };
  } catch (err) {
    console.warn("No se pudo leer el progreso, empezamos de cero.", err);
    return defaultState();
  }
}

let state = loadState();
function saveState() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
  catch (err) { console.warn("No se pudo guardar el progreso.", err); }
}

function progressOf(id) {
  if (!state.progress[id]) {
    state.progress[id] = { ease: 2.5, interval: 0, due: 0, reps: 0, lapses: 0, last: 0, seen: false };
  }
  return state.progress[id];
}

function isDue(id) {
  const p = state.progress[id];
  return !p || !p.seen || p.due <= Date.now();
}

/* ---------------------- Algoritmo SM-2 simplificado ---------------------- */
function computeNext(p, grade) {
  const next = { ...p };
  if (grade === 0) {
    next.lapses += 1;
    next.reps = 0;
    next.interval = 0;
    next.ease = Math.max(1.3, next.ease - 0.2);
    next.due = Date.now() + 60 * 1000; // vuelve a aparecer en esta sesión
    return next;
  }
  const delta = [0, -0.1, 0, 0.12][grade];
  next.ease = Math.max(1.3, Math.min(3.2, next.ease + delta));

  if (next.reps === 0) next.interval = 1;
  else if (next.reps === 1) next.interval = 6;
  else next.interval = Math.max(1, Math.round(next.interval * next.ease));

  if (grade === 1) next.interval = Math.max(1, Math.round(next.interval * 0.8));
  if (grade === 3) next.interval = Math.round(next.interval * 1.3);

  next.reps += 1;
  next.due = Date.now() + next.interval * DAY;
  return next;
}

function registerGrade(card, grade) {
  const p = progressOf(card.id);
  const next = computeNext(p, grade);
  Object.assign(p, next, { seen: true, last: Date.now() });
  markToday();
  saveState();
  updateStats();
}

function intervalLabel(ms) {
  if (ms <= 0) return "—";
  const days = ms / DAY;
  if (days < 1) return Math.max(1, Math.round(ms / 60000)) + " min";
  return Math.round(days) + " d";
}

function markToday() {
  const key = new Date().toISOString().slice(0, 10);
  if (!state.streak.includes(key)) state.streak.push(key);
}

function currentStreak() {
  const days = [...new Set(state.streak)].sort().reverse();
  if (!days.length) return 0;
  const today = new Date();
  let cursor = new Date(today);
  if (days[0] !== cursor.toISOString().slice(0, 10)) {
    cursor.setDate(cursor.getDate() - 1);
    if (days[0] !== cursor.toISOString().slice(0, 10)) return 0;
  }
  let n = 0;
  while (days.includes(cursor.toISOString().slice(0, 10))) {
    n += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return n;
}

/* ---------------------- Utilidades ---------------------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const byId = (id) => FLASHCARDS.find((c) => c.id === id);

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function rng(seed) {
  let t = seed >>> 0;
  return function () {
    t += 0x6D2B79F5;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffle(arr, rand = Math.random) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function shorten(text, max = 105) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}
function hintFrom(answer) {
  const words = answer.split(" ").slice(0, 7).join(" ");
  return words.length < answer.length ? words + "…" : words;
}

/* ---------------------- Sesión ---------------------- */
let session = {
  mode: "espaciado",
  topic: "all",
  queue: [],
  idx: 0,
  flipped: false,
  answeredTest: false,
  wrongOptions: [],
  results: [],
  reinserts: {},
  shuffled: false
};

function roundRobin(cards) {
  const groups = {};
  cards.forEach((c) => { (groups[c.topic] ||= []).push(c); });
  const keys = shuffle(Object.keys(groups));
  const out = [];
  let added = true;
  while (added) {
    added = false;
    keys.forEach((k) => {
      if (groups[k].length) { out.push(groups[k].shift()); added = true; }
    });
  }
  return out;
}

function buildQueue() {
  let pool = FLASHCARDS.filter((c) => session.topic === "all" || c.topic === session.topic);
  if (session.mode !== "explorar") {
    const duePool = pool.filter((c) => isDue(c.id));
    if (duePool.length) pool = duePool;
  }
  if (session.mode === "intercalado" || session.mode === "test") pool = roundRobin(pool);
  else if (session.mode === "espaciado" || session.shuffled) pool = shuffle(pool);
  return pool.map((c) => c.id);
}

function prepareSession(keepShuffle = false) {
  if (!keepShuffle) { session.shuffled = session.mode === "intercalado" || session.mode === "test"; }
  session.queue = buildQueue();
  session.idx = 0;
  session.flipped = false;
  session.answeredTest = false;
  session.results = [];
  session.reinserts = {};
  $("#sessionSummary").hidden = true;
  $("#flashcard").hidden = false;
  $("#gradeRow").hidden = false;
  $("#testOptions").hidden = session.mode !== "test";
  $("#sessionMode").textContent = {
    espaciado: "Repetición espaciada",
    intercalado: "Práctica intercalada",
    test: "Mini-test de recuperación",
    explorar: "Explorar todas las tarjetas"
  }[session.mode];
  showCurrent();
}

function showCurrent() {
  if (session.idx >= session.queue.length) { finishSession(); return; }
  const card = byId(session.queue[session.idx]);
  if (!card) { session.idx++; showCurrent(); return; }

  const topic = TOPICS[card.topic];
  $("#cardTopic").textContent = topic.icon + " " + topic.label;
  $("#cardTopic").style.background = topic.color + "22";
  $("#cardTopic").style.color = topic.color;
  $("#cardId").textContent = "#" + String(card.id).padStart(3, "0") + " / 100";
  $("#cardQuestion").textContent = card.q;
  $("#cardQuestion").style.color = "";
  $("#answerText").textContent = card.a;
  $("#answerMeta").textContent = "Fuente: " + SOURCE_LABEL[card.src || "A"] + " · Programada en " + intervalLabel(progressOf(card.id).due - Date.now());
  $("#cardAnswer").hidden = true;
  $("#hintText").textContent = "";
  session.flipped = false;
  session.answeredTest = false;

  const isTest = session.mode === "test";
  $("#revealBtn").hidden = isTest;
  $("#testOptions").hidden = !isTest;
  $("#gradeRow").hidden = isTest;
  $("#testOptions").innerHTML = "";

  if (isTest) {
    const rand = rng(hash("test" + card.id));
    const distractors = shuffle(
      FLASHCARDS.filter((c) => c.id !== card.id && c.topic === card.topic).map((c) => ({ text: c.a, correct: false })),
      rand
    ).slice(0, 3);
    const options = shuffle([{ text: card.a, correct: true }, ...distractors], rand);
    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "test-option";
      btn.textContent = shorten(opt.text);
      btn.dataset.correct = String(opt.correct);
      btn.addEventListener("click", () => answerTest(btn, opt.correct, card));
      $("#testOptions").appendChild(btn);
    });
    $("#nextBtn").textContent = "Elige una respuesta";
    $("#nextBtn").disabled = true;
  } else {
    const p = progressOf(card.id);
    $("#g1Label").textContent = intervalLabel(computeNext(p, 1).due - Date.now());
    $("#g2Label").textContent = intervalLabel(computeNext(p, 2).due - Date.now());
    $("#g3Label").textContent = intervalLabel(computeNext(p, 3).due - Date.now());
    $$("#gradeRow .grade").forEach((b) => { b.disabled = true; });
    $("#nextBtn").textContent = "Ver respuesta →";
    $("#nextBtn").disabled = false;
  }

  $("#sessionCount").textContent = "· tarjeta " + (session.idx + 1) + " de " + session.queue.length;
  $("#sessionFill").style.width = ((session.idx / session.queue.length) * 100) + "%";
  $("#prevBtn").disabled = session.idx === 0;
}

function revealAnswer() {
  if (session.mode === "test") return;
  session.flipped = true;
  $("#cardAnswer").hidden = false;
  $("#revealBtn").hidden = true;
  $$("#gradeRow .grade").forEach((b) => { b.disabled = false; });
  $("#nextBtn").textContent = "Siguiente tarjeta →";
}

function showHint() {
  if (!session.flipped && $("#hintText").textContent === "") {
    const card = byId(session.queue[session.idx]);
    if (card) $("#hintText").textContent = hintFrom(card.a);
  }
}

function answerTest(btn, correct, card) {
  if (session.answeredTest) return;
  session.answeredTest = true;
  $$("#testOptions .test-option").forEach((b) => {
    b.disabled = true;
    if (b.dataset.correct === "true") b.classList.add("correct");
  });
  if (!correct) btn.classList.add("wrong");
  $("#cardAnswer").hidden = false;
  $("#cardQuestion").style.color = correct ? "var(--teal)" : "var(--red)";
  registerGrade(card, correct ? 2 : 0);
  session.results.push({ id: card.id, grade: correct ? 2 : 0 });
  if (!correct) requeue(card);
  $("#nextBtn").textContent = "Siguiente tarjeta →";
  $("#nextBtn").disabled = false;
  $("#sessionCount").textContent = "· " + (correct ? "correcto" : "a repasar") + " · tarjeta " + (session.idx + 1) + " de " + session.queue.length;
}

function gradeCard(grade) {
  if (!session.flipped || session.mode === "test") return;
  const card = byId(session.queue[session.idx]);
  if (!card) return;
  registerGrade(card, grade);
  session.results.push({ id: card.id, grade });
  if (grade === 0) requeue(card);
  nextCard();
}

function requeue(card) {
  const count = session.reinserts[card.id] || 0;
  if (count < 2) {
    session.reinserts[card.id] = count + 1;
    session.queue.push(card.id);
  }
}

function nextCard() {
  $("#cardQuestion").style.color = "";
  session.idx += 1;
  showCurrent();
}

function finishSession() {
  $("#flashcard").hidden = true;
  $("#gradeRow").hidden = true;
  $("#testOptions").hidden = true;
  $("#nextBtn").disabled = true;
  $("#sessionFill").style.width = "100%";
  $("#sessionCount").textContent = "· sesión completa";
  const results = session.results;
  const good = results.filter((r) => r.grade >= 2).length;
  const hard = results.filter((r) => r.grade === 1).length;
  const again = results.filter((r) => r.grade === 0).length;
  $("#summaryText").textContent = results.length
    ? `Repasaste ${results.length} respuestas: ${good} bien, ${hard} difíciles y ${again} para volver a ver. ${again ? "Las fallidas vuelven mañana y en tu próxima sesión." : "¡Bonito trabajo! Vuelve mañana para consolidar."}`
    : "Esta vez no hubo respuestas calificadas. Prueba otro modo o quita algún filtro.";
  $("#sessionSummary").hidden = false;
}

/* ---------------------- Estadísticas ---------------------- */
function updateStats() {
  const total = FLASHCARDS.length;
  const seen = FLASHCARDS.filter((c) => state.progress[c.id]?.seen).length;
  const mastered = FLASHCARDS.filter((c) => (state.progress[c.id]?.interval || 0) >= 7).length;
  const due = FLASHCARDS.filter((c) => isDue(c.id)).length;
  $("#statTotal").textContent = total;
  $("#statSeen").textContent = seen;
  $("#statMastered").textContent = mastered;
  $("#statDue").textContent = due;
  $("#topMastered").textContent = mastered;
  $("#topDue").textContent = due;
  $("#topStreak").textContent = currentStreak();
  $("#progressFill").style.width = (mastered / total * 100) + "%";
  $("#progressCaption").textContent = mastered + " de " + total + " con intervalo ≥ 7 días";
}

/* ---------------------- Filtros y pestañas ---------------------- */
function renderTopicFilter() {
  const box = $("#topicFilter");
  box.innerHTML = "";
  const entries = [["all", "Todos los temas", "#e8f1ff"], ...Object.entries(TOPICS).map(([k, v]) => [k, v.label, v.color])];
  entries.forEach(([key, label, color]) => {
    const btn = document.createElement("button");
    btn.className = "topic-chip" + (session.topic === key ? " active" : "");
    btn.textContent = label + " · " + (key === "all" ? FLASHCARDS.length : FLASHCARDS.filter((c) => c.topic === key).length);
    btn.style.background = session.topic === key ? color : "var(--panel)";
    btn.style.color = session.topic === key ? "#06121e" : "var(--muted)";
    btn.addEventListener("click", () => {
      session.topic = key;
      renderTopicFilter();
      prepareSession();
    });
    box.appendChild(btn);
  });
}

$$(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    $$(".tab").forEach((t) => t.classList.toggle("active", t === tab));
    $$(".panel").forEach((p) => p.classList.toggle("active", p.id === tab.dataset.tab));
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

$$("#modeButtons .seg").forEach((btn) => {
  btn.addEventListener("click", () => {
    $$("#modeButtons .seg").forEach((b) => b.classList.toggle("active", b === btn));
    session.mode = btn.dataset.mode;
    prepareSession();
  });
});

/* ---------------------- Esquema y línea de tiempo ---------------------- */
$$("#scheme .node").forEach((node) => {
  node.addEventListener("click", () => {
    $$("#scheme .node").forEach((n) => n.classList.toggle("selected", n === node));
    const [tag, body] = SCHEME_DETAILS[node.dataset.node];
    $("#schemeDetail").innerHTML = `<span class="detail-tag">${tag}</span><p>${body}</p>`;
  });
});
$$(".event").forEach((ev) => {
  ev.addEventListener("click", () => {
    $$(".event").forEach((e) => e.classList.toggle("selected", e === ev));
    const [tag, body] = TIMELINE_DETAILS[ev.dataset.event];
    $("#timelineDetail").innerHTML = `<strong>${tag}:</strong> ${body}`;
  });
});

/* ---------------------- Con imágenes ---------------------- */
function renderVisuals() {
  const grid = $("#visualGrid");
  grid.innerHTML = "";
  VISUALS.forEach((v, i) => {
    const card = document.createElement("article");
    card.className = "visual-card";
    card.innerHTML = `
      <div class="visual-image" title="Toca para ampliar">${v.svg}</div>
      <div class="visual-info">
        <span class="visual-week">${v.week}</span>
        <h3>${i + 1}. ${v.title}</h3>
        <p>${v.text}</p>
      </div>`;
    card.querySelector(".visual-image").addEventListener("click", () => openVisual(i));
    grid.appendChild(card);
  });
}

function openVisual(i) {
  const v = VISUALS[i];
  $("#visualModalBody").innerHTML = `
    <div class="visual-image big">${v.svg}</div>
    <div class="visual-modal-info">
      <span class="visual-week">${v.week}</span>
      <h3>${i + 1}. ${v.title}</h3>
      <p>${v.text}</p>
    </div>`;
  $("#visualModal").hidden = false;
}

function closeVisual() { $("#visualModal").hidden = true; }

$("#visualClose").addEventListener("click", closeVisual);
$("#visualModal").addEventListener("click", (e) => { if (e.target === $("#visualModal")) closeVisual(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeVisual(); });

/* ---------------------- Paso a paso ---------------------- */
let stepIndex = 0;

function goToCard(id) {
  const card = byId(id);
  if (!card) return;
  session.mode = "explorar";
  session.topic = card.topic;
  $$("#modeButtons .seg").forEach((b) => b.classList.toggle("active", b.dataset.mode === "explorar"));
  renderTopicFilter();
  prepareSession();
  const pos = session.queue.indexOf(id);
  if (pos >= 0) { session.idx = pos; showCurrent(); }
  $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === "cards"));
  $$(".panel").forEach((p) => p.classList.toggle("active", p.id === "cards"));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setStep(i) {
  stepIndex = (i + STEPS.length) % STEPS.length;
  renderStep();
}

function renderStep() {
  const s = STEPS[stepIndex];
  $("#stepCounter").textContent = "Paso " + (stepIndex + 1) + " de " + STEPS.length;
  $("#stepWeek").textContent = s.week;
  $("#stepTrackFill").style.width = ((stepIndex + 1) / STEPS.length * 100) + "%";
  $("#stepNumber").textContent = String(stepIndex + 1).padStart(2, "0");
  $("#stepTitle").textContent = s.title;
  $("#stepBody").textContent = s.body;
  $("#stepKeys").innerHTML = s.keys.map((k) => `<span class="step-key">${k}</span>`).join("");

  const box = $("#stepCards");
  box.innerHTML = "";
  s.cards.slice(0, 6).forEach((id) => {
    const c = byId(id);
    const btn = document.createElement("button");
    btn.className = "step-card-link";
    btn.textContent = "#" + String(id).padStart(3, "0") + " " + shorten(c.q, 46);
    btn.title = c.q;
    btn.addEventListener("click", () => goToCard(id));
    box.appendChild(btn);
  });
  if (s.cards.length > 6) {
    const more = document.createElement("span");
    more.className = "step-more";
    more.textContent = "+" + (s.cards.length - 6) + " más";
    box.appendChild(more);
  }

  $$(".step-dot").forEach((d, i) => {
    d.classList.toggle("active", i === stepIndex);
    d.classList.toggle("done", i < stepIndex);
  });
  $("#stepPrev").disabled = stepIndex === 0;
  $("#stepNext").textContent = stepIndex === STEPS.length - 1 ? "↺ Volver al paso 1" : "Paso siguiente →";
}

function initSteps() {
  const dots = $("#stepDots");
  STEPS.forEach((s, i) => {
    const b = document.createElement("button");
    b.className = "step-dot";
    b.textContent = i + 1;
    b.title = s.title;
    b.addEventListener("click", () => setStep(i));
    dots.appendChild(b);
  });
  $("#stepPrev").addEventListener("click", () => setStep(stepIndex - 1));
  $("#stepNext").addEventListener("click", () => setStep(stepIndex + 1));
  $("#stepScheme").addEventListener("click", () => {
    $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === "esquema"));
    $$(".panel").forEach((p) => p.classList.toggle("active", p.id === "esquema"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  renderStep();
}

/* ---------------------- Ruta de estudio ---------------------- */
function renderPlan() {
  const box = $("#plan");
  box.innerHTML = "";
  PLAN.forEach((item, i) => {
    const count = item.topics[0] === "all" ? FLASHCARDS.length : FLASHCARDS.filter((c) => item.topics.includes(c.topic)).length;
    const div = document.createElement("div");
    div.className = "plan-day" + (state.plan[i] ? " done" : "");
    div.innerHTML = `
      <div class="day-num">D${item.d}</div>
      <div><div class="day-title">${item.title} <span class="muted">· ${count} tarjetas</span></div>
      <div class="day-desc">${item.desc}</div></div>
      <div class="day-check">${state.plan[i] ? "✅" : "⬜"}</div>`;
    div.addEventListener("click", () => {
      state.plan[i] = !state.plan[i];
      saveState();
      renderPlan();
    });
    box.appendChild(div);
  });
}

/* ---------------------- Pomodoro ---------------------- */
let pomo = { mode: "focus", remaining: 25 * 60, timer: null };
function renderPomo() {
  const m = String(Math.floor(pomo.remaining / 60)).padStart(2, "0");
  const s = String(pomo.remaining % 60).padStart(2, "0");
  $("#pomoTime").textContent = m + ":" + s;
  $("#pomoLabel").textContent = pomo.mode === "focus" ? "Enfoque · 25 min" : "Pausa · 5 min";
  $("#pomoToggle").textContent = pomo.timer ? "⏸ Pausar" : "▶ Iniciar";
}
function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.frequency.value = 660; gain.gain.value = .08;
    osc.start(); osc.stop(ctx.currentTime + .25);
  } catch (_) { /* sin sonido, no pasa nada */ }
}
$("#pomoToggle").addEventListener("click", () => {
  if (pomo.timer) {
    clearInterval(pomo.timer); pomo.timer = null;
  } else {
    pomo.timer = setInterval(() => {
      pomo.remaining -= 1;
      if (pomo.remaining <= 0) {
        clearInterval(pomo.timer); pomo.timer = null;
        pomo.mode = pomo.mode === "focus" ? "break" : "focus";
        pomo.remaining = pomo.mode === "focus" ? 25 * 60 : 5 * 60;
        beep();
      }
      renderPomo();
    }, 1000);
  }
  renderPomo();
});
$("#pomoReset").addEventListener("click", () => {
  clearInterval(pomo.timer); pomo.timer = null;
  pomo.mode = "focus"; pomo.remaining = 25 * 60;
  renderPomo();
});

/* ---------------------- Botones principales ---------------------- */
$("#revealBtn").addEventListener("click", revealAnswer);
$("#hintBtn").addEventListener("click", showHint);
$("#nextBtn").addEventListener("click", () => {
  if (session.mode === "test") { if (session.answeredTest) nextCard(); }
  else if (!session.flipped) revealAnswer();
  else nextCard();
});
$("#prevBtn").addEventListener("click", () => {
  if (session.idx > 0) { session.idx -= 1; showCurrent(); }
});
$$("#gradeRow .grade").forEach((b) => {
  b.addEventListener("click", () => gradeCard(Number(b.dataset.grade)));
});
$("#shuffleBtn").addEventListener("click", () => {
  session.shuffled = true;
  session.queue = shuffle(session.queue);
  session.idx = 0; session.results = []; session.reinserts = {};
  showCurrent();
});
$("#repeatMissed").addEventListener("click", () => {
  const missed = session.results.filter((r) => r.grade === 0).map((r) => r.id);
  if (!missed.length) { prepareSession(); return; }
  session.queue = shuffle(missed);
  session.idx = 0; session.results = []; session.reinserts = {};
  $("#sessionSummary").hidden = true;
  $("#flashcard").hidden = false;
  $("#gradeRow").hidden = session.mode === "test";
  showCurrent();
});
$("#newSession").addEventListener("click", () => prepareSession());
$("#resetPlan").addEventListener("click", () => {
  if (confirm("¿Reiniciar las marcas de la ruta de 7 días?")) {
    state.plan = Array(7).fill(false); saveState(); renderPlan();
  }
});

/* ---------------------- Importar / exportar ---------------------- */
$("#exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "mia_rinyon_progreso.json";
  a.click();
  URL.revokeObjectURL(url);
});
$("#importBtn").addEventListener("click", () => {
  const input = document.createElement("input");
  input.type = "file"; input.accept = "application/json";
  input.addEventListener("change", () => {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        state = {
          progress: data.progress || {},
          streak: Array.isArray(data.streak) ? data.streak : [],
          plan: Array.isArray(data.plan) && data.plan.length === 7 ? data.plan : state.plan
        };
        saveState(); updateStats(); renderPlan(); prepareSession();
        alert("Progreso importado correctamente 😊");
      } catch (err) { alert("No se pudo importar: el archivo no es válido."); }
    };
    reader.readAsText(file);
  });
  input.click();
});

/* ---------------------- Teclado ---------------------- */
document.addEventListener("keydown", (e) => {
  if (["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;
  if ($("#pasos").classList.contains("active")) {
    if (e.key === "ArrowRight") { e.preventDefault(); setStep(stepIndex + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); setStep(stepIndex - 1); }
    return;
  }
  if (!$("#cards").classList.contains("active")) return;
  if (e.code === "Space") {
    e.preventDefault();
    if (session.mode !== "test") revealAnswer();
  } else if (["1", "2", "3", "4"].includes(e.key)) {
    gradeCard(Number(e.key) - 1);
  } else if (e.key === "ArrowRight") {
    if (session.mode === "test" ? session.answeredTest : session.flipped) nextCard();
  } else if (e.key.toLowerCase() === "h") {
    showHint();
  }
});

/* ---------------------- Arranque ---------------------- */
renderTopicFilter();
renderPlan();
renderPomo();
initSteps();
renderVisuals();
updateStats();
prepareSession();
