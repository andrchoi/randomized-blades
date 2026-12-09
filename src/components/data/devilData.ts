import { RollTableEntry } from "../chance";
import { flattenTable } from "../helpers";

const names: RollTableEntry<string>[] = [
  "Korvaeth",
  "Sevraxis",
  "Argaz",
  "Zalvroxos",
  "Kethtera",
  "Arkeveron",
  "Ixis",
  "Kyronax",
  "Voldranai",
  "Esketra",
  "Ardranax",
  "Kylastra",
  "Oryxus",
  "Ahazu",
  "Tyraxis",
  "Azarax",
  "Vaskari"
]

const traits: RollTableEntry<string>[] = [
  [
    "jealous",
    "desperate",
    "violent",
    "hysterical",
    "skittish",
    "fleeting"
  ],
  [
    "curious",
    "deceptive",
    "clever",
    "probing",
    "knowledgeable",
    "charming"
  ],
  [
    "prophetic",
    "insightful",
    "true",
    "revelatory",
    "guiding",
    "instructive"
  ],
  [
    "reactive",
    "territorial",
    "dominant",
    "insistent",
    "bold",
    "demanding"
  ],
  [
    "angry",
    "volatile",
    "aggressive",
    "wild",
    "savage",
    "vengeful"
  ],
  [
    "mad",
    "chaotic",
    "bizarre",
    "destructive",
    "insane",
    "vile"
  ]
]

const features: RollTableEntry<string>[] = [
  "black shark eyes",
  "scales (onyx, iridescent, crystalline, metallic, etc.)",
  "razor-sharp claws",
  "bony protrusions",
  "multiple eyes",
  "lashing tail",
  "leathery wings",
  "spines",
  "dripping ichor",
  "glowing eyes or markings",
  "hair or fur (drifting as if underwater, burning with a cool fire, etc.)",
  "feathers",
  "multiple arms",
  "tentacles",
  "hard shell, metallic plates",
  "lights dim or flare",
  "plants wither or grow wildly",
  "mechanisms grind to a halt",
  "liquid freezes, boils, turns to blood or ashes"
]

const effects1: RollTableEntry<string>[] = [
    "frost, chills",
    "cold winds",
    "faint visions of the local past",
    "electrical discharge",
    "weird shadows",
    "faint echoes"
];

const effects2: RollTableEntry<string>[] = [
    "mist, fog",
    "rushing wind",
    "intense visual echoes",
    "intense magnetism",
    "disturbing shadows",
    "thunderous sounds"
];

const effects3: RollTableEntry<string>[] = [
    "freezing fog",
    "storm winds",
    "pitch darkness",
    "lightning",
    "clutching shadows",
    "voices in your head"
];

const effects: RollTableEntry<string>[] = [
  effects1,
  effects1,
  effects1,
  effects2,
  effects2,
  effects3
]

const aspects: RollTableEntry<string>[] = [
    "a humanoid with bestial or elemental features",
    "a humanoid with bestial or elemental features",
    "a humanoid with bestial or elemental features",
    "an animalistic creature",
    "a monstrous being",
    "an amorphous entity"
]

const affinities: RollTableEntry<string>[] = [
    "sea or water",
    "darkness",
    "earth or metal",
    "fire or smoke",
    "sky or stars",
    "storm or wind"
]

const desires: RollTableEntry<string>[] = [
  [
    "mayhem",
    "murder",
    "justice",
    "corruption",
    "power",
    "control"
  ],
  [
    "knowledge",
    "pleasure",
    "suffering",
    "war",
    "revenge",
    "chaos"
  ],
  [
    "freedom",
    "savagery",
    "manipulation",
    "deception",
    "fear",
    "achievement"
  ]
]

const summons: RollTableEntry<string>[] = [
  [
    "reeking tar",
    "writhing mass",
    "radiant being",
    "crystalline shards",
    "creeping growth",
    "animated stone"
  ],
  [
    "cloud of burning ash",
    "shadow being",
    "swarm of insects",
    "toxic cloud",
    "fiery being",
    "liquid being"
  ],
  [
    "flayed being",
    "shambling rags",
    "freezing fire",
    "impossible geometry",
    "monstrous animal",
    "shimmering spheres"
  ],
  [
    "twisting machinery",
    "psychic mist",
    "throbbing viscera",
    "metallic being",
    "coil of thorns",
    "hypnotic lights"
  ],
  [
    "oozing slug",
    "tremulous vibrations",
    "lashing hooks",
    "skeleton of black glass",
    "flowing quicksilver",
    "clutching darkness"
  ],
  [
    "floating octopoid",
    "cloying vapors",
    "swirling mucus",
    "serpent being",
    "insectoid being",
    "consuming orb"
  ]
]

export const nameData = {
  name: "Name",
  displayItems: flattenTable(names),
  rollTable: names
};

export const traitData = {
  name: "Trait",
  displayItems: flattenTable(traits),
  rollTable: traits
};

export const featureData = {
  name: "Feature",
  displayItems: flattenTable(features),
  rollTable: features
};

export const effectData = {
  name: "Effect",
  displayItems: flattenTable(effects),
  rollTable: effects
};

export const aspectData = {
  name: "Aspect",
  displayItems: flattenTable(aspects),
  rollTable: aspects
};

export const affinityData = {
  name: "Affinity",
  displayItems: flattenTable(affinities),
  rollTable: affinities
};

export const desireData = {
  name: "Desire",
  displayItems: flattenTable(desires),
  rollTable: desires
};

export const summonData = {
  name: "Summon",
  displayItems: flattenTable(summons),
  rollTable: summons
};