import { RollTableEntry } from "../chance";
import { flattenTable } from "../helpers";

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
    "a man",
    "a man",
    "a woman",
    "a woman",
    ["an ambiguous", "a concealed"]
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
        ["bespectacled", "monocled"],
        ["prosthetic-limbed", "crippled"],
        ["long-haired", "bearded", "wigged"],
        ["shorn", "bald"],
        "tattooed"
    ],
];

export const heritageData = {
    name: "Heritage",
    rollTable: heritageTable,
    displayItmes: flattenTable(heritageTable)
};

export const genderData = {
    name: "Gender",
    rollTable: genderTable,
    displayItmes: flattenTable(genderTable)
};

export const lookData = {
    name: "Look",
    rollTable: looksTable,
    displayItmes: flattenTable(looksTable)
};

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

export const firstNameData = {
    name: "Name",
    rollTable: fNames,
    displayItmes: flattenTable(fNames)
};

export const lastNameData = {
    name: "Family Name",
    rollTable: lNames,
    displayItmes: flattenTable(lNames)
};

export const heritagesList: RollTableEntry<string>[] = flattenTable(heritageTable);

export const gendersList: RollTableEntry<string>[] = flattenTable(genderTable);

export const looksList: RollTableEntry<string>[] = flattenTable(looksTable);

export const styleTable: RollTableEntry<string>[] = [
    "a tricorn hat",
    "a long coat",
    "hood & veil",
    "a short cloak",
    "a knit cap",
    "a slim jacket",
    "a hooded coat",
    "tall boots",
    "work boots",
    "mask & robes",
    "suit & vest",
    "a collared shirt",
    "suspenders",
    "a rough tunic",
    "skirt & blouse",
    "a wide belt",
    "a fitted dress",
    "a heavy cloak",
    "a thick greatcoat",
    "soft boots",
    "loose silks",
    "sharp trousers",
    "a waxed coat",
    "a long scarf",
    "leathers",
    "an eelskin bodysuit",
    "hide & furs",
    "a uniform",
    "tatters",
    "fitted leggings",
    "an apron",
    "heavy gloves",
    "a face mask",
    "a tool belt",
    "crutches",
    "a cane",
    "a wheelchair"
]

export const styleData = {
    name: "Style",
    rollTable: styleTable,
    displayItmes: flattenTable(styleTable)
};

export const goalsTable: RollTableEntry<string>[] = [
  ["wealth", "power", "authority", ["prestige", "fame"], "control", "knowledge"],
  ["pleasure", "revenge", "freedom", "achievement", "happiness", ["infamy", "fear"]],
  ["respect", "love", "change", ["chaos", "destruction"], "justice", "cooperation"]
];

export const goalsList: string[] = flattenTable(goalsTable);

export const goalsData = {
    name: "Goal",
    rollTable: goalsTable,
    displayItmes: goalsList
};

export const strangeTraits: RollTableEntry<string>[] = [
  "weird eyes (cat, shark, ...)",
  "scales",
  "razor-sharp claws",
  "bony protrusions",
  "a lashing tail",
  "leathery wings",
  "spines",
  "dripping ichor",
  "markings",
  "fur",
  "feathers",
  "multiple arms",
  "tentacles",
  "a hard shell",
  "metallic plates",
  "lights dimming or flaring",
  "plants withering or growing"
];

export const strangeTraitsData = {
    name: "Demonic Trait",
    rollTable: strangeTraits,
    displayItmes: flattenTable(strangeTraits)
};

export const professionCommon: RollTableEntry<string>[] = [
  ["baker", "barber", "blacksmith", "brewer", "butcher", "carpenter"],
  ["cartwright", "chandler", "clerk", "cobbler", "cooper", "cultivator"],
  ["driver", "dyer", "embroiderer", "fishmonger", "gondolier", "guard"],
  ["leatherworker", "mason", "merchant", "roofer", "ropemaker", "rug maker"],
  ["servant", "shipwright", "criminal", "tailor", "tanner", "tinkerer"],
  ["vendor", "weaver", "woodworker", "goat herd", "messenger", "sailor"]
];

export const professionRare: RollTableEntry<string>[] = [
  ["an advocate", "an architect", "an artist", "an author", "a bailiff", "an apiarist"],
  ["a banker", "a bounty hunter", "a clockmaker", "a courtesan", "a furrier", "a glass blower"],
  ["a diplomat", "a jailer", "a jeweler", "a leech", "a locksmith", "a magistrate"],
  ["a musician", "a physicker", "a plumber", "a printer", "a scholar", "a scribe"],
  ["a sparkwright", "a tax collector", "a treasurer", "a whisper", "a composer", "a steward"],
  ["a captain", "a spirit warden", "a journalist", "an explorer", "a rail jack", "a soldier"]
];

export const professionsList: string[] = flattenTable(professionCommon.concat(professionRare));

export const professionsTable: RollTableEntry<string>[] = [
    professionCommon,
    professionCommon,
    professionRare
]

export const professionData = {
    name: "Profession",
    rollTable: professionsTable,
    displayItmes: professionsList
};

export const methodsTable: RollTableEntry<string>[] = [
  ["violence", "making threats", "negotiation", "study", "manipulation", "strategy"],
  ["theft", "the arcane", "commerce", "hard work", ["law", "politics"], "sabotage"],
  ["subterfuge", "alchemy", "blackmail", "teamwork", "espionage", "chaos"],
];

export const methodsList: string[] = flattenTable(methodsTable);

export const methodsData = {
    name: "Method",
    rollTable: methodsTable,
    displayItmes: methodsList
};

export const traitsTable: RollTableEntry<string>[] = [
  ["charming", "cold", "cavalier", "brash", "suspicious", "obsessive"],
  ["shrewd", "quiet", "moody", "fierce", "careless", "secretive"],
  ["ruthless", "calculating", "defiant", "gracious", "insightful", "dishonest"],
  ["patient", "vicious", "sophisticated", "paranoid", "enthusiastic", "elitist"],
  ["savage", "cooperative", "arrogant", "confident", "vain", "daring"],
  ["volatile", "candid", "subtle", "melancholic", "enigmatic", "calm"]
];

export const traitsList: string[] = flattenTable(traitsTable);

export const traitsData = {
    name: "Trait",
    rollTable: traitsTable,
    displayItmes: traitsList
};

export const interestsTable: RollTableEntry<string>[] = [
  ["fine whiskey, wine, beer", "fine food, restaurants", "fine clothes, jewelry, furs", "fine arts, opera, theater", "painting, drawing, sculpture", "history, legends"],
  ["architecture, furnishings", "poetry, novels, writing", "pit-fighting, duels", "forgotten gods", "the Church of Ecstasy", "the Path of Echoes"],
  ["the Weeping Lady, charity", "antiques, artifacts, curios", "horses, riding", "gadgets, new technology", "collecting weapons", "music, instruments, dance"],
  ["hunting, shooting", "cooking, gardening", "gambling, cards, dice", "natural philosophy", "drugs, essences, tobacco", "lovers, romance, trysts"],
  ["parties, social events", "exploration, adventure", "pets (birds, dogs, cats)", "crafting (leatherwork, etc.)", "ships, boating", "politics, journalism"],
  ["arcane books, rituals", "spectrology, electroplasm", "alchemy, medicine", "essences, alchemy", "demon lore, legends", "pre-cataclysm legends"]
];

export const interestsList: string[] = flattenTable(interestsTable);

export const interestsData = {
    name: "Interest",
    rollTable: interestsTable,
    displayItmes: interestsList
};

export const quirksTable: RollTableEntry<string>[] = [
  [
    "is superstitious, believing in signs and magic numbers.",
    "is devoted to their family.",
    "married into an important or powerful family.",
    "holds their position to spy for another faction.",
    "is reclusive, preferring to interact via messengers.",
    "has massive debts (to banks, criminals, or family)."
  ],
  [
    "is blind to flaws in friends, allies, and family.",
    "was once hollowed, then restored, making them immune to spirits.",
    "has a chronic illness that requires frequent care.",
    "is secretly (or openly?) controlled by a possessing spirit.",
    "serves a demon’s agenda (knowingly or not).",
    "is proud of their heritage, traditions, and native language."
  ],
  [
    "is concerned with appearances, gossip, and peers.",
    "is a drug or alcohol abuser, often impaired by their vice.",
    "holds their position due to blackmail.",
    "relies on a council to make decisions.",
    "was involved with war crimes from the Unity War.",
    "leads a double life using a cover identity."
  ],
  [
    "is the black sheep or an outcast from their family or organization.",
    "is in prison or under a noble’s house arrest.",
    "is well-traveled, with connections outside Doskvol.",
    "is a revolutionary who plots against the Imperium.",
    "inherited their position, though they may not deserve or want it.",
    "is a celebrity, popularized in print, song, or theater."
  ],
  [
    "has a scandalous reputation (deserved or not).",
    "is surrounded by sycophants, supplicants, and toadies.",
    "has a spotless reputation and is highly regarded.",
    "is bigoted against a certain culture, belief, or social class.",
    "is a visionary who holds radical views for the future.",
    "is cursed, haunted, or harassed by spirits or a demon."
  ],
  [
    "has an intense, unreasonable phobia or loathing.",
    "has an extensive education on every scholarly subject.",
    "keeps detailed journals, notes, records, and ledgers.",
    "is blindly faithful to an ideal, group, or tradition.",
    "is deeply traditional and opposed to new ideas.",
    "is a fraud, with some important aspect of their life fabricated."
  ]
];

export const quirksList: string[] = flattenTable(quirksTable);

export const quirksData = {
    name: "Quirk",
    rollTable: quirksTable,
    displayItmes: quirksList
};