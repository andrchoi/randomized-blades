import { RollTableEntry } from "../chance";
import { flattenTable } from "../helpers";

const materialTable: RollTableEntry<string>[] = [
  "gray brick",
  "stone and timbers",
  "cut stone blocks",
  "wooden boards",
  "plasterboard and timbers",
  "metal sheeting"
]

const buildingDetailTable: RollTableEntry<string>[] = [
    "tile work",
    "iron work",
    "glass work",
    "stone work",
    "wood work",
    "landscaping"
]

const useCommon: RollTableEntry<string>[] = [
  ["bunk house", "inn", "tavern", "gambling hall", "drug den", "brothel"],
  ["market", "workshop", "bakery", "butchery", "forge", "tailory"],
  ["work house", "goat stable", "brewery", "watch post", "court or jail", "dock"],
  ["apartment building", "ruin", "row house", "tenement", "small house", "bath house"],
  ["shrine", "tattooist", "physicker", "fighting pit", "square or fountain", "grotto"],
  ["warehouse", "stockyard", "factory", "refinery", "eelery", "mushroom garden"]
]

const useRare: RollTableEntry<string>[] = [
    ["market house", "restaurant", "bar or lounge", "academy", "salon", "cafe"],
    ["florist shop", "tobacconist", "book shop", "jeweler", "clothier", "gallery"],
    ["apothecary", "horse stable", "distillery", "winery", "artisan workshop", "boat house"],
    ["theater", "opera house", "apartment building", "townhouse", "manor house", "villa"],
    ["clinic", "temple", "cistern", "watch post", "park", "monument"],
    ["archive", "spiritualist parlor", "bank", "alchemist laboratory", "power plant", "radiant energy garden"],
]

const otherDetailTable: RollTableEntry<string>[] = [
  [
    "dripping water",
    "creaking floorboards",
    "roaring fires",
    "smoky lamps",
    "buzzing electric lights",
    "ticking clockworks"
  ],
  [
    "plants and flowers",
    "wall hangings and artwork",
    "shuttered windows",
    "heavy curtains and thick carpet",
    "dust and detritus",
    "wear and damage"
  ],
  [
    "threadbare, tattered fabrics",
    "utilitarian furnishings",
    "elegant finery",
    "lush, comfortable furnishings",
    "rough-spun simplicity",
    "spartan austerity"
  ],
  [
    "circular stairs and ladders",
    "secret doors",
    "catwalks",
    "skylights",
    "a balcony",
    "a cellar"
  ],
  [
    "drafty, cold air",
    "stout, quiet construction",
    "cozy, warm air",
    "low, cramped quarters",
    "vaulted, spacious proportions",
    "a rickety, ramshackle structure"
  ],
  [
    "strange devices",
    "weird artifacts",
    "spirit wards and old runes",
    "a piled jumble of curios",
    "antique appointments",
    "a shrine or altar"
  ]
]

const itemTable: RollTableEntry<string>[] = [
  "a chalkboard, desks, and papers",
  "maps, charts, and diagrams",
  "books, scrolls, and bookcases",
  "a lamp, an inkwell, and a writing desk",
  "a clock, a cabinet, and shelves",
  "a table, chairs, and notebooks",
  "a bed, a bureau, and a vanity",
  "bunks, stools, and trunks",
  "a basin, a pitcher, and a mirror",
  "a sofa, a divan, and a music box",
  "couches, a table, and lamps",
  "drapery, pillows, and cushions",
  "a counter, a sink, and cabinets",
  "a cookfire, pots, pans, and utensils",
  "a dining table, chairs, and cutlery",
  "a game board, cards, and dice",
  "a larder, spices, and meat hooks",
  "wine, beer, and whiskey",
  "a pedestal, a statue, and paintings",
  "a bird cage, a quill, and a diary",
  "a bell, a book, and a candle",
  "a fireplace, a rug, and an armchair",
  "curtains, vases, and flowers",
  "instruments and music sheets",
  "an exam chair and medical tools",
  "a burner, vials, and beakers",
  "a workbench, tools, and rags",
  "weapons and ammunition"
]

export const materialData = {
    name: "Material",
    rollTable: materialTable,
    displayItems: flattenTable(materialTable)
}

export const buildingDetailData = {
    name: "Detail",
    rollTable: buildingDetailTable,
    displayItems: flattenTable(buildingDetailTable)
}

export const commonBuildingData = {
    name: "Use: Common",
    rollTable: useCommon,
    displayItems: flattenTable(useCommon)
}

export const rareBuildingData = {
    name: "Use: Rare",
    rollTable: useRare,
    displayItems: flattenTable(useRare)
}

export const otherDetailData = {
    name: "Other Detail",
    rollTable: otherDetailTable,
    displayItems: flattenTable(otherDetailTable)
}

export const itemData = {
    name: "item",
    rollTable: itemTable,
    displayItems: flattenTable(itemTable)
}