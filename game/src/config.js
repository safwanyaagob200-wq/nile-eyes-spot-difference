// Nile Eyes — level catalogue: six hand-drawn Sudanese scenes, each with
// 6–7 subtle hidden differences. Coordinates live in panel space (580×500);
// scenes.js paints the left panel plain and the right panel with every
// listed difference applied, so a difference is a change of drawing,
// never a pasted sticker. Differences are deliberately subtle and get
// finer as levels progress; the boss hunt is the hardest.

export const PANEL = { w: 580, h: 500 };

export const LEVELS = [
  {
    id: "market",
    name: "Omdurman Market",
    arabic: "سوق أم درمان",
    place: "Golden hour over the stalls",
    time: 100,
    diffs: [
      { id: "sun", x: 455, y: 102, r: 43, label: "the sun is a touch smaller" },
      { id: "flag", x: 74, y: 52, r: 30, label: "the minaret flag is shorter and greener" },
      { id: "bird", x: 196, y: 76, r: 30, label: "one bird drifted lower" },
      { id: "lantern", x: 302, y: 208, r: 31, label: "one lantern hangs smaller" },
      { id: "awning", x: 292, y: 318, r: 58, label: "the middle awning stripes warmed" },
      { id: "cat", x: 118, y: 424, r: 36, label: "the market cat's coat lightened" },
      { id: "pot", x: 472, y: 452, r: 34, label: "the big pot warmed in colour" },
    ],
  },
  {
    id: "nile",
    name: "Feluccas on the Nile",
    arabic: "مراكب النيل",
    place: "Late light on the river",
    time: 95,
    diffs: [
      { id: "sailpatch", x: 318, y: 196, r: 43, label: "a small patch appeared on the sail" },
      { id: "boatflag", x: 356, y: 74, r: 30, label: "the mast flag shortened and warmed" },
      { id: "coconuts", x: 84, y: 168, r: 34, label: "the palm lost two dates" },
      { id: "buoy", x: 492, y: 402, r: 33, label: "the buoy warmed in colour" },
      { id: "fish", x: 150, y: 392, r: 36, label: "the fish leaps lower" },
      { id: "heron", x: 512, y: 120, r: 33, label: "the heron stepped aside" },
      { id: "lanternboat", x: 452, y: 300, r: 33, label: "the small boat's lantern shrank" },
    ],
  },
  {
    id: "jabana",
    name: "Jabana Corner",
    arabic: "ركن الجبنة",
    place: "Coffee, incense and slow talk",
    time: 90,
    diffs: [
      { id: "jebena", x: 292, y: 330, r: 56, label: "the jebena darkened to brown" },
      { id: "cup", x: 150, y: 428, r: 33, label: "one cup changed its glaze" },
      { id: "lantern", x: 470, y: 120, r: 36, label: "the hanging lantern shrank" },
      { id: "rug", x: 292, y: 462, r: 57, label: "the rug diamond shifted hue" },
      { id: "plant", x: 92, y: 250, r: 46, label: "the plant lost one leaf" },
      { id: "beans", x: 470, y: 420, r: 38, label: "fewer beans show in the sack" },
      { id: "window", x: 150, y: 118, r: 43, label: "the window lost a crossbar" },
    ],
  },
  {
    id: "oasis",
    name: "Golden Oasis",
    arabic: "واحة ذهبية",
    place: "Golden Round — double points",
    time: 85,
    golden: true,
    diffs: [
      { id: "camel", x: 428, y: 330, r: 51, label: "the saddle stripe deepened" },
      { id: "tent", x: 128, y: 322, r: 48, label: "the tent flap lightened" },
      { id: "jar", x: 250, y: 440, r: 33, label: "one jar shifted hue" },
      { id: "palm", x: 512, y: 150, r: 43, label: "the tall palm lost a frond" },
      { id: "sun", x: 292, y: 96, r: 41, label: "the sun shrank a little" },
      { id: "bird", x: 140, y: 92, r: 31, label: "the hoopoe lost crest feathers" },
      { id: "reflection", x: 330, y: 452, r: 43, label: "the pool ripples cooled" },
    ],
  },
  {
    id: "workshop",
    name: "The Electrician's Workshop",
    arabic: "ورشة الكهربائي",
    place: "Wires, bulbs and careful hands",
    time: 80,
    diffs: [
      { id: "bulb", x: 150, y: 92, r: 33, label: "one bulb dimmed and shrank" },
      { id: "fan", x: 470, y: 140, r: 44, label: "the fan lost a blade" },
      { id: "meter", x: 292, y: 170, r: 39, label: "the meter needle crept up" },
      { id: "toolbox", x: 140, y: 430, r: 46, label: "the toolbox warmed in colour" },
      { id: "wire", x: 430, y: 330, r: 43, label: "the coiled wire darkened" },
      { id: "lamp", x: 300, y: 360, r: 43, label: "the desk lamp shade deepened" },
      { id: "poster", x: 96, y: 230, r: 38, label: "the poster's bolt browned" },
    ],
  },
  {
    id: "boss",
    name: "Where the Two Niles Meet",
    arabic: "ملتقى النيلين",
    place: "Boss level — night at the confluence",
    time: 75,
    boss: true,
    diffs: [
      { id: "moon", x: 472, y: 84, r: 39, label: "the crescent thickened" },
      { id: "bridge", x: 292, y: 252, r: 54, label: "one bridge light dimmed" },
      { id: "falcon", x: 193, y: 113, r: 38, label: "the night falcon moved", moving: true },
      { id: "fireflies", x: 110, y: 392, r: 41, label: "fireflies gather here", appearing: true },
      { id: "boat", x: 420, y: 392, r: 46, label: "the sail stripe thinned" },
      { id: "tower", x: 96, y: 210, r: 41, label: "a tower window dimmed" },
      { id: "star", x: 330, y: 70, r: 31, label: "the brightest star shrank" },
    ],
  },
];

export const ACHIEVEMENTS = [
  { id: "falcon-eye", icon: "🏆", name: "Falcon Eye", arabic: "عين الصقر", how: "Find every difference with no mistake" },
  { id: "speed", icon: "⚡", name: "Master of Speed", arabic: "سيد السرعة", how: "Finish a level in record time" },
  { id: "legend", icon: "💎", name: "Legendary Seeker", arabic: "الباحث الأسطوري", how: "Find every difference with no hints" },
  { id: "nile-lord", icon: "👑", name: "Lord of the Nile", arabic: "سيد النيل", how: "Complete the boss level" },
  { id: "stars", icon: "⭐", name: "Star Collector", arabic: "جامع النجوم", how: "Earn three stars on every level" },
  { id: "streak", icon: "🔥", name: "Unbroken Streak", arabic: "سلسلة لا تنكسر", how: "Seven finds in a row without a mistake" },
  { id: "combo", icon: "🌪", name: "Combo Storm", arabic: "عاصفة الكومبو", how: "Reach a ×3 combo in one hunt" },
  { id: "veteran", icon: "🎖", name: "Nile Veteran", arabic: "مخضرم النيل", how: "Reach player level 5" },
];

export const TAGLINE = "هل تعتقد أن ملاحظتك لا تُهزم؟ حان وقت الاختبار.";
export const TITLE = "عيون النيل";
export const TITLE_EN = "NILE EYES";
