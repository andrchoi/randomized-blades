import { RollTableEntry } from "../chance";
import { flattenTable } from "../helpers";

const moodTable: RollTableEntry<string>[] = [
    ["dark", "cold"],
    ["bright", "lively"],
    ["quiet", "refined"],
    ["abandoned", "decrepit"],
    ["cramped", "noisy"],
    ["cozy", "warm"],
]

const sightsTable: RollTableEntry<string>[] = [
    "rain slick and oil slick",
    "dancing shadows and flickering lights",
    "mist, fog, and frost",
    "fleeting shapes and echoes in the ghost field",
    "soot, ash clouds, and grime",
    "crackling wires, electricity, and mechanisms"
]

const soundsTable: RollTableEntry<string>[] = [
    "machinery, workers",
    "fluttering cloth, howling wind",
    "laughter, song, music",
    "whispers, echoes, strang voices",
    "thunder, driving rain",
    "bells, clock chimes, harmor horns"
]

const smellsTable: RollTableEntry<string>[] = [
    "cook fires, furnaces",
    "damp wood, decay, refuse",
    "animals, hides, blood",
    "chemicals, distillates, fumes",
    "rain water, ocean",
    "ozone, electromagnetic discharges"
]

const usages1: RollTableEntry<string>[] = [
  "residences",
  "crafts",
  "labor",
  "shops",
  "trade",
  "hospitality"
];

const usages2: RollTableEntry<string>[] = [
    "law and government",
    "public space",
    "power",
    "manufacturing",
    "transportation",
    "leisure"
];

const usageTable: RollTableEntry<string>[] = [
    usages1,
    usages1,
    usages2,
    usages2,
    [
        "vice",
        "entertainment",
        "storage",
        "cultivation",
        "academics",
        "artistry"
    ]
]

const typeTable: RollTableEntry<string>[] = [
    ["narrow lane", "tight alley", "twisting street", "rough road", "bridge", "waterway"],
    ["closed court", "spacious plaza", "paved avenue", "tunnel", "wide boulevard", "roundabout"],
    ["elevated street", "flooded road", "suspended walkway", "subterranean tunnel", "floating bridge", "gated private road"]
]

const detailTable: RollTableEntry<string>[] = [
    [
        "metal supports",
        "ironwork gates and fences",
        "belching chimneys",
        "metal grates, hatches, and doors",
        "clockwork mechanisms",
        "rigging and cables"
    ],
    [
        "stairs, ramps, and terraces",
        "wooden scaffolds",
        "skyways",
        "rooftop spaces",
        "rails and train cars",
        "hidden passages"
    ],
    [
        "banners and pennants",
        "festival decorations",
        "a crowd, a parade, or a riot",
        "street performers",
        "makeshift stalls and shelters",
        "crisscrossing routes"
    ],
    [
        "gang markings",
        "patrol posts",
        "lookouts",
        "stocks and public punishment",
        "a street crier or a visionary",
        "a news stand and public notices"
    ],
    [
        "stray animals",
        "landscaping",
        "muck and mire",
        "construction and demolition",
        "foul runoff, fumes, and smoke",
        "orphans and beggars"
    ],
    [
        "an ancient ruin",
        "leering gargoyles",
        "spirit chimes and wards",
        "an eerie emptiness",
        "a quarantine or lockdown",
        "shrine offerings"
    ]
]

const propsTable: RollTableEntry<string>[] = [
    "nets, ropes",
    "crates, boxes",
    "cables, chains",
    "drain pipes",
    "water pump",
    "oil drums",
    "brick pile",
    "iron bars",
    "wooden boards",
    "cut stones",
    "loose rocks",
    "cement buckets",
    "sewer grate",
    "rotting refuse",
    "mud puddles",
    "discarded junk",
    "carrion & crows",
    "sodden trash",
    "carriages",
    "push carts",
    "moored boats",
    "cargo barge",
    "gondolas",
    "wagons",
    "crane & pulleys",
    "cargo bales",
    "metal ingots",
    "industrial forge",
    "coal / fuel",
    "waste bins",
    "street lamps",
    "electric wires",
    "spotlight junction tower",
    "boxes",
    "clock tower",
    "messenger post",
    "withered trees",
    "monument",
    "fountain",
    "mossy ruin",
    "collapsed bldg.",
    "flimsy hovel",
    "barricade",
    "gate",
    "checkpoint",
    "piled rubble",
    "canal lock",
    "lightning barrier",
    "food stall",
    "vendor stall",
    "barrels, casks",
    "makeshift shrine",
    "news stand",
    "stockade"
]

export const moodData = {
    name: "Mood",
    rollTable: moodTable,
    displayItems: flattenTable(moodTable)
};

export const sightsData = {
    name: "Sights",
    rollTable: sightsTable,
    displayItems: flattenTable(sightsTable)
};

export const soundsData = {
    name: "Sounds",
    rollTable: soundsTable,
    displayItems: flattenTable(soundsTable)
}

export const smellsData = {
    name: "Smells",
    rollTable: smellsTable,
    displayItems: flattenTable(smellsTable)
}

export const usageData = {
    name: "Usage",
    rollTable: usageTable,
    displayItems: flattenTable(usageTable)
}

export const typeData = {
    name: "Type",
    rollTable: typeTable,
    displayItems: flattenTable(typeTable)
}

export const detailData = {
    name: "Details",
    rollTable: detailTable,
    displayItems: flattenTable(detailTable)
}

export const propsData = {
    name: "Props",
    rollTable: propsTable,
    displayItems: flattenTable(propsTable)
}