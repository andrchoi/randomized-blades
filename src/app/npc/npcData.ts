import { RollTableEntry } from "../data/chance";
import { flattenTable } from "../data/helpers";

export enum HERITAGES {
    "Akorosi" = "Akorosi",
    "Skovlander" = "Skovlander",
    "Iruvian" = "Iruvian",
    "Dagger" = "Dagger Islander",
    "Severosi" = "Severosi",
    "Tycherosi" = "Tycherosi"
}

export const heritageTable: RollTableEntry<string>[] = [
    HERITAGES.Akorosi,
    [
        HERITAGES.Skovlander,
        HERITAGES.Skovlander,
        HERITAGES.Iruvian,
        HERITAGES.Dagger,
        HERITAGES.Severosi,
        HERITAGES.Tycherosi
    ]
]

export const genderTable: RollTableEntry<string>[] = [
    "man",
    "man",
    "woman",
    "woman",
    ["ambiguous", "concealed"]
    // on this list of 5 items, a reroll occurs if a 6 is rolled on a d6
]

export const looksTable: RollTableEntry<string>[] = [
    ["large", "lovely", "weathered", "chiseled", "handsome", "athletic"],
    ["slim", "dark", "fair", "stout", "delicate", "scarred"],
    ["bony", "worn", "rough", "plump", "wiry", "striking"],
    ["short", "tall", "sexy", "wild", "elegant", "stooped"],
    ["cute", "plain", "old", "young", "stylish", "strange"],
    [
        ["disfigured", "maimed"],
        ["glasses", "a monacle"],
        ["prosthetic","crippled"],
        ["long hair","a beard","a wig"],
        ["shorn","bald"],
        "tattooed"
    ],
];

export const fNames: RollTableEntry<string>[] = [
    "Adric",
    "Aldo",
    "Amosen",
    "Andrel",
    "Arden",
    "Arlyn",
    "Arquo",
    "Arvus",
    "Ashlyn",
    "Branon",
    "Brace",
    "Brance",
    "Brena",
    "Bricks",
    "Candra",
    "Carissa",
    "Carro",
    "Casslyn",
    "Cavelle",
    "Clave",
    "Corille",
    "Cross",
    "Crowl",
    "Cyrene",
    "Daphnia",
    "Drav",
    "Edlun",
    "Emeline",
    "Grine",
    "Helles",
    "Hix",
    "Holtz",
    "Kamelin",
    "Kelyr",
    "Kobb",
    "Kristov",
    "Laudius",
    "Lauria",
    "Lenia",
    "Lizete",
    "Lorette",
    "Lucella",
    "Lynthia",
    "Mara",
    "Milos",
    "Morlan",
    "Myre",
    "Narcus",
    "Naria",
    "Noggs",
    "Odrienne",
    "Orlan",
    "Phin",
    "Polonia",
    "Quess",
    "Remira",
    "Ring",
    "Roethe",
    "Sesereth",
    "Sethla",
    "Skannon",
    "Stavrul",
    "Stev",
    "Syra",
    "Talitha",
    "Tesslyn",
    "Thena",
    "Timoth",
    "Tocker",
    "Una",
    "Vaurin",
    "Veleris",
    "Veretta",
    "Vestine",
    "Vey",
    "Volette",
    "Vond",
    "Weaver",
    "Wester",
    "Zamira",
]

export const lNames: RollTableEntry<string>[] = [
    "Ankhayat",
    "Arran",
    "Athanoch",
    "Basran",
    "Boden",
    "Booker",
    "Bowman",
    "Breakiron",
    "Brogan",
    "Clelland",
    "Clermont",
    "Coleburn",
    "Comber",
    "Daava",
    "Dalmore",
    "Danfield",
    "Dunvil",
    "Farros",
    "Grine",
    "Haig",
    "Helker",
    "Helles",
    "Hellyers",
    "Jayan",
    "Jeduin",
    "Kardera",
    "Karstas",
    "Keel",
    "Kessarin",
    "Kinclaith",
    "Lomond",
    "Maroden",
    "Michter",
    "Morriston",
    "Penderyn",
    "Prichard",
    "Rowan",
    "Sevoy",
    "Skelkallan",
    "Skora",
    "Slane",
    "Strangford",
    "Strathmill",
    "Templeton",
    "Tyrconnell",
    "Vale",
    "Walund",
    "Welker",
]

export const heritagesList: RollTableEntry<string>[] = flattenTable(heritageTable);

export const gendersList: RollTableEntry<string>[] = flattenTable(genderTable);

export const looksList: RollTableEntry<string>[] = flattenTable(looksTable);

export const styleTable: RollTableEntry<string>[] = [
    "tricorn hat",
    "long coat",
    "hood & veil",
    "short cloak",
    "knit cap",
    "slim jacket",
    "hooded coat",
    "tall boots",
    "work boots",
    "mask & robes",
    "suit & vest",
    "collared shirt",
    "suspenders",
    "rough tunic",
    "skirt & blouse",
    "wide belt",
    "fitted dress",
    "heavy cloak",
    "thick greatcoat",
    "soft boots",
    "loose silks",
    "sharp trousers",
    "waxed coat",
    "long scarf",
    "leathers",
    "eelskin bodysuit",
    "hide & furs",
    "uniform",
    "tatters",
    "fitted leggings",
    "apron",
    "heavy gloves",
    "face mask",
    "tool belt",
    "crutches",
    "cane",
    "wheelchair",
]

export const goalsTable: RollTableEntry<string>[] = [
  ["wealth", "power", "authority", ["prestige", "fame"], "control", "knowledge"],
  ["pleasure", "revenge", "freedom", "achievement", "happiness", ["infamy", "fear"]],
  ["respect", "love", "change", ["chaos", "destruction"], "justice", "cooperation"]
];

export const goalsList: string[] = flattenTable(goalsTable);

export const strangeTraits: RollTableEntry<string>[] = [
  "eyes (cat, shark, ...)",
  "scales",
  "razor-sharp claws",
  "bony protrusions",
  "lashing tail",
  "leathery wings",
  "spines",
  "dripping ichor",
  "markings",
  "fur",
  "feathers",
  "multiple arms",
  "tentacles",
  "hard shell",
  "metallic plates",
  "lights dim/flare",
  "plants wither/grow",
];

export const professionCommon: RollTableEntry<string>[] = [
  ["baker", "barber", "blacksmith", "brewer", "butcher", "carpenter"],
  ["cartwright", "chandler", "clerk", "cobbler", "cooper", "cultivator"],
  ["driver", "dyer", "embroiderer", "fishmonger", "gondolier", "guard"],
  ["leatherworker", "mason", "merchant", "roofer", "ropemaker", "rug maker"],
  ["servant", "shipwright", "criminal", "tailor", "tanner", "tinkerer"],
  ["vendor", "weaver", "woodworker", "goat herd", "messenger", "sailor"]
];

export const professionRare: RollTableEntry<string>[] = [
  ["advocate", "architect", "artist", "author", "bailiff", "apiarist"],
  ["banker", "bounty hunter", "clockmaker", "courtesan", "furrier", "glass blower"],
  ["diplomat", "jailer", "jeweler", "leech", "locksmith", "magistrate"],
  ["musician", "physicker", "plumber", "printer", "scholar", "scribe"],
  ["sparkwright", "tax collector", "treasurer", "whisper composer", "steward"],
  ["captain", "spirit warden", "journalist", "explorer", "rail jack", "soldier"]
];

export const professionsList: string[] = flattenTable(professionCommon.concat(professionRare));

export const professionsTable: RollTableEntry<string>[] = [
    professionCommon,
    professionCommon,
    professionRare
]

export const methodsTable: RollTableEntry<string>[] = [
  ["violence", "threats", "negotiation", "study", "manipulation", "strategy"],
  ["theft", "arcane", "commerce", "hard work", ["law", "politics"], "sabotage"],
  ["subterfuge", "alchemy", "blackmail", "teamwork", "espionage", "chaos"],
];

export const methodsList: string[] = flattenTable(methodsTable);

export const traitsTable: RollTableEntry<string>[] = [
  ["charming", "cold", "cavalier", "brash", "suspicious", "obsessive"],
  ["shrewd", "quiet", "moody", "fierce", "careless", "secretive"],
  ["ruthless", "calculating", "defiant", "gracious", "insightful", "dishonest"],
  ["patient", "vicious", "sophisticated", "paranoid", "enthusiastic", "elitist"],
  ["savage", "cooperative", "arrogant", "confident", "vain", "daring"],
  ["volatile", "candid", "subtle", "melancholy", "enigmatic", "calm"]
];

export const traitsList: string[] = flattenTable(traitsTable);

export const interestsTable: RollTableEntry<string>[] = [
  ["fine whiskey, wine, beer", "fine food, restaurants", "fine clothes, jewelry, furs", "fine arts, opera, theater", "painting, drawing, sculpture", "history, legends"],
  ["architecture, furnishings", "poetry, novels, writing", "pit-fighting, duels", "forgotten gods", "Church of Ecstasy", "Path of Echoes"],
  ["Weeping Lady, charity", "antiques, artifacts, curios", "horses, riding", "gadgets, new technology", "weapons collector", "music, instruments, dance"],
  ["hunting, shooting", "cooking, gardening", "gambling, cards, dice", "natural philosophy", "drugs, essences, tobacco", "lovers, romance, trysts"],
  ["parties, social events", "exploration, adventure", "pets (birds, dogs, cats)", "craft (leatherwork, etc.)", "ships, boating", "politics, journalism"],
  ["arcane books, rituals", "spectrology, electroplasm", "alchemy, medicine", "essences, alchemy", "demon lore, legends", "pre-cataclysm legends"],
];

export const interestsList: string[] = flattenTable(interestsTable);

export const quirksTable: RollTableEntry<string>[] = [
  [
    "superstitious. believes in signs, magic numbers.",
    "devoted to their family.",
    "married into important / powerful family.",
    "holds their position to spy for another faction.",
    "reclusive. prefers to interact via messengers.",
    "massive debts (to banks / criminals / family)."
  ],
  [
    "blind to flaws in friends, allies, family, etc.",
    "once hollowed, then restored. immune to spirits.",
    "has chronic illness that requires frequent care.",
    "secretly (openly?) controlled by possessing spirit.",
    "serves a demon’s agenda (knowingly or not).",
    "proud of heritage, traditions, native language."
  ],
  [
    "concerned with appearances, gossip, peers.",
    "drug / alcohol abuser. often impaired by their vice",
    "holds their position due to blackmail.",
    "relies on council to make decisions.",
    "involved with war crimes from the unity war.",
    "leads a double life using cover identity."
  ],
  [
    "black sheep / outcast from family or organization.",
    "in prison or under noble’s house arrest.",
    "well-traveled. connections outside doskvol.",
    "revolutionary. plots against the imperium.",
    "inherited their position. may not deserve / want it.",
    "celebrity. popularized in print / song / theater."
  ],
  [
    "scandalous reputation (deserved or not).",
    "surrounded by sycophants, supplicants, toadies.",
    "spotless reputation. highly regarded.",
    "bigoted against culture / belief / social class.",
    "visionary. holds radical views for future.",
    "cursed, haunted, harassed by spirits or demon."
  ],
  [
    "intense, unreasonable phobia or loathing.",
    "extensive education on every scholarly subject.",
    "keeps detailed journals, notes, records, ledgers.",
    "is blindly faithful to an ideal, group, or tradition.",
    "deeply traditional. opposed to new ideas.",
    "a fraud. some important aspect is fabricated."
  ]
];

export const quirksList: string[] = flattenTable(quirksTable);