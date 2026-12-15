// Nile Eyes — level catalogue: six hand-drawn Sudanese scenes, each with
// 6–7 hidden differences. Coordinates live in panel space (580×500);
// scenes.js paints the left panel plain and the right panel with every
// listed difference applied, so a difference is a change of drawing,
// never a pasted sticker.

export const PANEL = { w: 580, h: 500 };

export const LEVELS = [
  {
    id: "market",
    name: "Omdurman Market",
    arabic: "سوق أم درمان",
    place: "Golden hour over the stalls",
    time: 100,
    diffs: [
      { id: "sun", x: 455, y: 102, r: 52, label: "the sun shrank" },
      { id: "flag", x: 74, y: 52, r: 34, label: "the minaret flag changed colour" },
      { id: "bird", x: 196, y: 76, r: 36, label: "a bird vanished" },
      { id: "lantern", x: 302, y: 208, r: 38, label: "a lantern is missing" },
      { id: "awning", x: 292, y: 318, r: 62, label: "the middle awning changed stripes" },
      { id: "cat", x: 118, y: 424, r: 44, label: "the market cat slipped away" },
      { id: "pot", x: 472, y: 452, r: 42, label: "the big pot changed colour" },
    ],
  },
  {
    id: "nile",
    name: "Feluccas on the Nile",
    arabic: "مراكب النيل",
    place: "Late light on the river",
    time: 95,
    diffs: [
      { id: "sailpatch", x: 318, y: 196, r: 52, label: "a patch appeared on the sail" },
      { id: "boatflag", x: 356, y: 74, r: 36, label: "the mast flag changed colour" },
      { id: "coconuts", x: 84, y: 168, r: 42, label: "the palm lost its dates" },
      { id: "buoy", x: 492, y: 402, r: 40, label: "the buoy changed colour" },
      { id: "fish", x: 150, y: 392, r: 44, label: "the leaping fish is gone" },
      { id: "heron", x: 512, y: 120, r: 40, label: "the heron flew off" },
      { id: "lanternboat", x: 452, y: 300, r: 40, label: "the small boat lost its lantern" },
    ],
  },
  {
    id: "jabana",
    name: "Jabana Corner",
    arabic: "ركن الجبنة",
    place: "Coffee, incense and slow talk",
    time: 90,
    diffs: [
      { id: "jebena", x: 292, y: 330, r: 58, label: "the jebena changed colour" },
      { id: "cup", x: 150, y: 428, r: 40, label: "a cup is missing from the tray" },
      { id: "lantern", x: 470, y: 120, r: 44, label: "the hanging lantern went out" },
      { id: "rug", x: 292, y: 462, r: 70, label: "the rug lost its diamond" },
      { id: "plant", x: 92, y: 250, r: 46, label: "the plant lost a leaf" },
      { id: "beans", x: 470, y: 420, r: 46, label: "the bean sack is tied shut" },
      { id: "window", x: 150, y: 118, r: 52, label: "the window arch changed" },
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
      { id: "camel", x: 428, y: 330, r: 62, label: "the camel lost its saddle blanket" },
      { id: "tent", x: 128, y: 322, r: 58, label: "the tent flap changed colour" },
      { id: "jar", x: 250, y: 440, r: 40, label: "a water jar vanished" },
      { id: "palm", x: 512, y: 150, r: 52, label: "the tall palm lost a frond" },
      { id: "sun", x: 292, y: 96, r: 50, label: "the sun turned pale" },
      { id: "bird", x: 140, y: 92, r: 38, label: "a hoopoe appeared" },
      { id: "reflection", x: 330, y: 452, r: 52, label: "the pool reflection changed" },
    ],
  },
  {
    id: "workshop",
    name: "The Electrician's Workshop",
    arabic: "ورشة الكهربائي",
    place: "Wires, bulbs and careful hands",
    time: 80,
    diffs: [
      { id: "bulb", x: 150, y: 92, r: 40, label: "a bulb on the string went dark" },
      { id: "fan", x: 470, y: 140, r: 54, label: "the fan lost a blade" },
      { id: "meter", x: 292, y: 170, r: 48, label: "the meter needle moved" },
      { id: "toolbox", x: 140, y: 430, r: 56, label: "the toolbox changed colour" },
      { id: "wire", x: 430, y: 330, r: 52, label: "the coiled wire changed colour" },
      { id: "lamp", x: 300, y: 360, r: 52, label: "the desk lamp turned off" },
      { id: "poster", x: 96, y: 230, r: 46, label: "the safety poster changed" },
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
      { id: "moon", x: 472, y: 84, r: 48, label: "the moon lost its crescent shadow" },
      { id: "bridge", x: 292, y: 252, r: 66, label: "a bridge light went out" },
      { id: "falcon", x: 180, y: 120, r: 46, label: "the night falcon moved", moving: true },
      { id: "fireflies", x: 110, y: 392, r: 50, label: "fireflies gather here", appearing: true },
      { id: "boat", x: 420, y: 392, r: 56, label: "the night boat lost its sail stripe" },
      { id: "tower", x: 96, y: 210, r: 50, label: "a tower window went dark" },
      { id: "star", x: 330, y: 70, r: 38, label: "the brightest star vanished" },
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
];

export const TAGLINE = "هل تعتقد أن ملاحظتك لا تُهزم؟ حان وقت الاختبار.";
export const TITLE = "عيون النيل";
export const TITLE_EN = "NILE EYES";
