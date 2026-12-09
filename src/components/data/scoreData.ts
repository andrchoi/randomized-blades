import { RollTableEntry } from "../chance";
import { flattenTable } from "../helpers";

const goalTypes: RollTableEntry<string>[] = [
    "client",
    "target"
]

export const GHOST_PROVIDER="ghost of";

const goalProvidersGhosts: RollTableEntry<string>[] = [
    "an academic or scholar",
    "a laborer or tradesman",
    "a courier or sailor",
    "a merchant or shopkeeper",
    "an artist or writer",
    "a doctor or alchemist",
    "a drug dealer or supplier",
    "a mercenary or thug",
    "a fence or gambler",
    "a spy or informant",
    "a smuggler or thief",
    "a crime boss",
    "a noble or official",
    "a banker or captain",
    "a revolutionary or refugee",
    "a clergy or cultist",
    "a constable or inspector",
    "a magistrate or ward boss",
    "an occult collector",
    "a vampire or other undead",
    "a demon (disguised)",
    "a possessed or hollow",
    "a whisper or cultist"
]

const goalProviders: RollTableEntry<string>[] = [
    ...goalProvidersGhosts,
    GHOST_PROVIDER
]

const workTypes: RollTableEntry<string>[] = [
    "stalking or surveillance",
    "sabotage or arson",
    "lifting or planting an item",
    "poisoning or arranging an accident",
    "burglary or a heist",
    "impersonation or misdirection",
    "assassination",
    "a disappearance or ransom",
    "terrorizing or extortion",
    "destruction or defacing",
    "a raid or defence",
    "robbing or strong-arming",
    "an escort or security",
    "smuggling or a courier",
    "blackmail or discrediting",
    "a con or espionage",
    "locating or hiding",
    "negotiation or threats",
    "cursing or sanctifying",
    "banishing or summoning",
    "extracting essence",
    "placing or removing runes",
    "performing or stopping a ritual",
    "hollowing or revivifying"
]

const connection: RollTableEntry<string>[] = [
    "a PC's friend",
    "a PC's rival",
    "a PC's vice purveyor",
    "a crew member or contact",
    "a city notable",
    "something weird, a ghost, demon, or god"
]

const twist: RollTableEntry<string>[] = [
    [
        "an element is a cover for heretic spirit cult practices",
        "an occultist has foreseen this job and warned the parties involved",
        "rogue spirits possess some/most/all of the people involved",
        "rogue spirits haunt the location",
        "the job furthers a demon's secret agenda",
        "the job furthers a vampire's secret agenda"
    ],
    [
        "an element is a front for a criminal enterprise",
        "a dangerous gang uses the location",
        "the job is a trap laid by your enemies",
        "the job is a test for another job",
        "the job furthers a merchant lord's secret agenda",
        "the job furthers a crime boss's secret agenda"
    ],
    [
        "the job requires travel by electro-rail",
        "must visit the deathlands to do the job",
        "the job requires sea travel",
        "the location moves around (site changes, it's on a vehicle, etc.)",
        "the job furthers a revolutionary's secret agenda",
        "the job furthers a city official's secret agenda"
    ]
]

const factions: RollTableEntry<string>[] = [
  [
    "The Unseen",
    "Lord Scurlock",
    "The Circle of Flame",
    "The Lampblacks",
    "The Dimmer Sisters",
    "The Billhooks"
  ],
  [
    "The Gray Cloaks",
    "The Fog Hounds",
    "City Council or The Foundation",
    "Spirit Wardens",
    "the Imperial Military",
    "Sparkwrights"
  ],
  [
    "A Consulate",
    "Leviathan Hunters",
    "Gondoliers or Cabbies",
    "The Church of Ecstasy",
    "The Forgotten Gods",
    "Skovlander Refugees"
  ],
  [
    "The Silver Nails",
    "The Hive",
    "The Crows",
    "The Red Sashes",
    "The Grinders",
    "The Wraiths"
  ],
  [
    "Ulf Ironborn",
    "The Lost",
    "Ironhook Prison",
    "Bluecoats or Inspectors",
    "Laborers or Servants",
    "Cyphers or Ink Rakes"
  ],
  [
    "the Ministry of Preservation",
    "Sailors or Dockers",
    "Rail Jacks or The Brigade",
    "The Weeping Lady",
    "the Path of Echoes or Reconciled",
    "Deathlands Scavengers"
  ]
]

export const goalTypesData = {
    name: "Type",
    rollTable: goalTypes,
    displayItems: flattenTable(goalTypes)
}

export const goalProvidersData = {
    name: "Provider",
    rollTable: goalProviders,
    displayItems: flattenTable(goalProviders)
}

export const goalProvidersGhostsData = {
    name: "Provider (Ghosts)",
    rollTable: goalProvidersGhosts,
    displayItems: flattenTable(goalProvidersGhosts)
}

export const workTypesData = {
    name: "Work",
    rollTable: workTypes,
    displayItems: flattenTable(workTypes)
}

export const connectionData = {
    name: "Connection",
    rollTable: connection,
    displayItems: flattenTable(connection)
}

export const twistData = {
    name: "Twist",
    rollTable: twist,
    displayItems: flattenTable(twist)
}

export const factionsData = {
    name: "Faction",
    rollTable: factions,
    displayItems: flattenTable(factions)
}