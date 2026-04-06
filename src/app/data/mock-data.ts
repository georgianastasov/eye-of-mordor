// ===================== TYPES =====================

export type Race =
  | 'Orc'
  | 'Uruk-hai'
  | 'Mountain Troll'
  | 'Nazgul'
  | 'Man of the East'
  | 'Man of the South'
  | 'Warg Rider'
  | 'Cave Troll';

export type BattalionStatus = 'Combat-Ready' | 'Recovering' | 'Patrolling' | 'Reserve' | 'Besieging';

export type Territory =
  | 'Mordor'
  | 'Isengard'
  | 'Harad'
  | 'Rhun'
  | 'Dol Guldur'
  | 'Minas Morgul'
  | 'Gundabad';

export type FoodSupplierStatus = 'Operational' | 'Low Stock' | 'Critical' | 'Offline';
export type FoodType = 'Farmlands' | 'Hunting Grounds' | 'Fungal Caverns' | 'Trade Route' | 'Sea Harvest' | 'Livestock';

export type ArmoryType = 'Forge' | 'Workshop' | 'Mine' | 'Smelter' | 'Tannery';

export type Urgency = 'Low' | 'Medium' | 'High' | 'Critical';

export type ReportTerritory =
  | 'The Shire'
  | 'Gondor'
  | 'Rohan'
  | 'Rivendell'
  | 'Lothlorien'
  | 'Erebor'
  | 'Isengard'
  | 'Mirkwood'
  | 'Fangorn'
  | 'Edoras';

// ===================== MODELS =====================

export interface Battalion {
  id: string;
  name: string;
  general: string;
  territory: Territory;
  strength: number;
  morale: number;
  health: number;
  primaryRace: Race;
  status: BattalionStatus;
}

export interface OrgNode {
  id: string;
  name: string;
  title: string;
  territory?: string;
  children?: OrgNode[];
}

export interface FoodSupplier {
  id: string;
  name: string;
  location: string;
  type: FoodType;
  availability: number;
  monthlyProduction: number;
  workers: number;
  status: FoodSupplierStatus;
}

export interface ArmoryLocation {
  id: string;
  name: string;
  location: string;
  type: ArmoryType;
  monthlyOutput: number;
  productTypes: string[];
  utilization: number;
  workers: number;
}

export interface SpyReport {
  id: string;
  agent: string;
  location: ReportTerritory;
  date: string;
  summary: string;
  details: string;
  ringRelated: boolean;
  ringHighlights?: string[];
  urgency: Urgency;
}

// ===================== BATTALIONS =====================

export const battalions: Battalion[] = [
  {
    id: 'b1', name: 'Morannon Orc Vanguard', general: 'The Witch-king',
    territory: 'Mordor', strength: 10000, morale: 75, health: 82,
    primaryRace: 'Orc', status: 'Combat-Ready',
  },
  {
    id: 'b2', name: 'Morgul Legion', general: 'Gothmog',
    territory: 'Minas Morgul', strength: 8000, morale: 68, health: 77,
    primaryRace: 'Orc', status: 'Patrolling',
  },
  {
    id: 'b3', name: 'Uruk-hai Assault Pikes', general: 'Lurtz',
    territory: 'Isengard', strength: 5000, morale: 88, health: 92,
    primaryRace: 'Uruk-hai', status: 'Combat-Ready',
  },
  {
    id: 'b4', name: 'Uruk-hai Crossbowmen', general: 'Lurtz',
    territory: 'Isengard', strength: 3000, morale: 85, health: 90,
    primaryRace: 'Uruk-hai', status: 'Patrolling',
  },
  {
    id: 'b5', name: 'Easterling Warriors', general: 'Khamul',
    territory: 'Rhun', strength: 12000, morale: 72, health: 80,
    primaryRace: 'Man of the East', status: 'Reserve',
  },
  {
    id: 'b6', name: 'Haradrim Spearmen', general: 'The Witch-king',
    territory: 'Harad', strength: 15000, morale: 65, health: 70,
    primaryRace: 'Man of the South', status: 'Reserve',
  },
  {
    id: 'b7', name: 'Mountain Troll Corps', general: 'Gothmog',
    territory: 'Mordor', strength: 500, morale: 55, health: 90,
    primaryRace: 'Mountain Troll', status: 'Combat-Ready',
  },
  {
    id: 'b8', name: 'Warg Rider Scouts', general: 'Azog',
    territory: 'Dol Guldur', strength: 2000, morale: 80, health: 85,
    primaryRace: 'Warg Rider', status: 'Patrolling',
  },
  {
    id: 'b9', name: 'Black Guard of Barad-dur', general: 'The Witch-king',
    territory: 'Mordor', strength: 1000, morale: 95, health: 98,
    primaryRace: 'Man of the East', status: 'Combat-Ready',
  },
  {
    id: 'b10', name: 'Cirith Ungol Garrison', general: 'Shagrat',
    territory: 'Mordor', strength: 2000, morale: 60, health: 72,
    primaryRace: 'Orc', status: 'Patrolling',
  },
  {
    id: 'b11', name: 'Gundabad Orc Horde', general: 'Bolg',
    territory: 'Gundabad', strength: 4000, morale: 70, health: 75,
    primaryRace: 'Orc', status: 'Recovering',
  },
  {
    id: 'b12', name: 'Haradrim Mumakil Corps', general: 'The Witch-king',
    territory: 'Harad', strength: 300, morale: 78, health: 85,
    primaryRace: 'Man of the South', status: 'Reserve',
  },
];

// ===================== ORG CHART =====================

export const orgChart: OrgNode = {
  id: 'sauron',
  name: 'Sauron',
  title: 'The Dark Lord',
  territory: 'Barad-dur, Mordor',
  children: [
    {
      id: 'witch-king',
      name: 'The Witch-king of Angmar',
      title: 'Supreme Commander of Mordor',
      territory: 'Minas Morgul',
      children: [
        {
          id: 'gothmog',
          name: 'Gothmog',
          title: 'Lieutenant of Morgul',
          territory: 'Minas Morgul',
          children: [
            { id: 'shagrat', name: 'Shagrat', title: 'Captain of Cirith Ungol', territory: 'Cirith Ungol' },
            { id: 'gorbag', name: 'Gorbag', title: 'Captain of Morgul Garrison', territory: 'Minas Morgul' },
            { id: 'ugluk', name: 'Ugluk', title: 'Captain of the Orc Legion', territory: 'Mordor' },
          ],
        },
        {
          id: 'khamul',
          name: 'Khamul the Easterling',
          title: 'Commander of Eastern Forces',
          territory: 'Rhun',
          children: [
            {
              id: 'azog',
              name: 'Azog the Defiler',
              title: 'Commander of Northern Assault',
              territory: 'Dol Guldur',
              children: [
                { id: 'bolg', name: 'Bolg', title: 'Captain of Gundabad', territory: 'Gundabad' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'saruman',
      name: 'Saruman the White',
      title: 'Puppet Commander of Isengard',
      territory: 'Isengard',
      children: [
        { id: 'lurtz', name: 'Lurtz', title: 'Uruk-hai Captain', territory: 'Isengard' },
        { id: 'grima', name: 'Grima Wormtongue', title: 'Intelligence Operative', territory: 'Edoras / Isengard' },
        { id: 'ugluk2', name: 'Ugluk', title: 'Uruk-hai Field Commander', territory: 'Isengard' },
      ],
    },
  ],
};

// ===================== FOOD SUPPLIERS =====================

export const foodSuppliers: FoodSupplier[] = [
  {
    id: 'f1', name: 'Nurn Slave Farms', location: 'Sea of Nurn, Mordor',
    type: 'Farmlands', availability: 82, monthlyProduction: 5000,
    workers: 2000, status: 'Operational',
  },
  {
    id: 'f2', name: 'Misty Mountain Fungal Caves', location: 'Misty Mountains',
    type: 'Fungal Caverns', availability: 65, monthlyProduction: 800,
    workers: 300, status: 'Low Stock',
  },
  {
    id: 'f3', name: 'Rhun Grain Tribute', location: 'Eastern Rhun',
    type: 'Trade Route', availability: 75, monthlyProduction: 3000,
    workers: 0, status: 'Operational',
  },
  {
    id: 'f4', name: 'Haradrim Livestock Pens', location: 'Near Harad',
    type: 'Livestock', availability: 70, monthlyProduction: 2000,
    workers: 500, status: 'Operational',
  },
  {
    id: 'f5', name: 'Isengard Hunting Grounds', location: 'Fangorn Border',
    type: 'Hunting Grounds', availability: 45, monthlyProduction: 400,
    workers: 150, status: 'Low Stock',
  },
  {
    id: 'f6', name: 'Dol Guldur Forest Game', location: 'Southern Mirkwood',
    type: 'Hunting Grounds', availability: 60, monthlyProduction: 250,
    workers: 100, status: 'Operational',
  },
  {
    id: 'f7', name: 'Sea of Rhun Fishing Fleet', location: 'Sea of Rhun',
    type: 'Sea Harvest', availability: 30, monthlyProduction: 150,
    workers: 80, status: 'Critical',
  },
  {
    id: 'f8', name: 'Morgul Vale Fungal Farms', location: 'Minas Morgul',
    type: 'Fungal Caverns', availability: 0, monthlyProduction: 0,
    workers: 0, status: 'Offline',
  },
];

// ===================== ARMORY =====================

export const armoryLocations: ArmoryLocation[] = [
  {
    id: 'a1', name: 'Mount Doom Forges', location: 'Orodruin, Mordor',
    type: 'Forge', monthlyOutput: 2000, workers: 1500,
    productTypes: ['Swords', 'Shields', 'Black Steel Armor'],
    utilization: 95,
  },
  {
    id: 'a2', name: 'Isengard Smithy', location: 'Isengard, Nan Curunir',
    type: 'Forge', monthlyOutput: 1800, workers: 1200,
    productTypes: ['Uruk-hai Scimitars', 'Spiked Shields', 'Crossbows'],
    utilization: 88,
  },
  {
    id: 'a3', name: 'Moria Iron Mines', location: 'Khazad-dum',
    type: 'Mine', monthlyOutput: 5000, workers: 800,
    productTypes: ['Iron Ore', 'Mithril (trace)', 'Coal'],
    utilization: 72,
  },
  {
    id: 'a4', name: 'Gorgoroth Ore Smelter', location: 'Gorgoroth, Mordor',
    type: 'Smelter', monthlyOutput: 3500, workers: 600,
    productTypes: ['Steel Ingots', 'Cast Iron', 'Slag'],
    utilization: 80,
  },
  {
    id: 'a5', name: 'Near Harad Tannery', location: 'Near Harad',
    type: 'Tannery', monthlyOutput: 1200, workers: 400,
    productTypes: ['Orc Leather Armor', 'War Harness', 'Mumakil Saddles'],
    utilization: 65,
  },
  {
    id: 'a6', name: 'Dol Guldur Arrowsmith', location: 'Dol Guldur, Mirkwood',
    type: 'Workshop', monthlyOutput: 15000, workers: 350,
    productTypes: ['Arrowheads', 'Spear Tips', 'Crossbow Bolts'],
    utilization: 90,
  },
  {
    id: 'a7', name: 'Rhun Weapon Workshop', location: 'Western Rhun',
    type: 'Workshop', monthlyOutput: 900, workers: 300,
    productTypes: ['Easterling Curved Swords', 'Scale Armor', 'War Chariots'],
    utilization: 55,
  },
];

// ===================== SPY REPORTS =====================

export const spyReports: SpyReport[] = [
  {
    id: 'r1',
    agent: 'Wormtongue',
    location: 'Edoras',
    date: '2026-03-15',
    urgency: 'Medium',
    ringRelated: false,
    summary: 'King Theoden shows continued weakness. Rohan cavalry mobilization delayed.',
    details: 'Horse-master Hama has been replaced with a compliant officer. Inner council now under influence. Grain reserves at 40% capacity. No Ring-related discussions detected. Recommend continuing current strategy of undermining leadership.',
  },
  {
    id: 'r2',
    agent: 'Shadow-6',
    location: 'The Shire',
    date: '2026-03-28',
    urgency: 'Critical',
    ringRelated: true,
    ringHighlights: [
      'Frodo Baggins of Bag End observed departing with three companions, heading east',
      'GOLDEN RING SIGHTED on chain around subject\'s neck - likely the One Ring',
      'Grey wizard (Gandalf) previously observed at same address',
      'Subject appeared aware of surveillance - counter-intelligence possible',
    ],
    summary: 'A hobbit matching Baggins description departed Bag End. The One Ring may be in motion.',
    details: 'Frodo Baggins was observed departing with three companions east of Hobbiton. Carried a small pack. An elderly wizard in grey robes was detected at the same address in prior weeks. A small golden ring was briefly visible on a chain around the subject\'s neck. Subject appeared unusually alert. IMMEDIATE NAZGUL DISPATCH RECOMMENDED.',
  },
  {
    id: 'r3',
    agent: 'Morgul-9',
    location: 'Rivendell',
    date: '2026-03-30',
    urgency: 'Critical',
    ringRelated: true,
    ringHighlights: [
      'One Ring confirmed present at Council of Elrond - displayed openly',
      'Fellowship of Nine formed with stated purpose of destroying the Ring in Mount Doom',
      'Frodo Baggins confirmed as Ring-bearer by council members',
      'Fellowship heading south from Rivendell toward Caradhras or Moria',
      'Boromir of Gondor showed interest in using Ring for Gondor\'s defense',
    ],
    summary: 'Council of Elrond convened. Fellowship formed to destroy the Ring.',
    details: 'A great council was held at Rivendell with representatives from Elves, Dwarves, Men, and Hobbits. The One Ring was brought before the council. A fellowship of nine was formed with the explicit aim to destroy the Ring in the fires of Mount Doom. Members include the Ring-bearer Frodo Baggins, Gandalf the Grey, the Ranger Aragorn son of Arathorn (heir of Isildur - EXTREME THREAT), Legolas of the Woodland Realm, Gimli son of Gloin, Boromir of Gondor, and three hobbit companions.',
  },
  {
    id: 'r4',
    agent: 'Crow-Watch',
    location: 'Rohan',
    date: '2026-04-01',
    urgency: 'High',
    ringRelated: false,
    summary: 'Rohan cavalry unit mobilizing near Edoras. Contradicts Wormtongue report.',
    details: 'Eomer Eomundsson leading an eored of approximately 500 riders patrolling the eastern plains. This directly contradicts intelligence from Wormtongue suggesting mobilization was hampered. Possible internal power faction within Rohan court breaking through Wormtongue\'s influence. Intelligence asset may be compromised. Recommend verification.',
  },
  {
    id: 'r5',
    agent: 'Shadow-6',
    location: 'The Shire',
    date: '2026-04-02',
    urgency: 'High',
    ringRelated: true,
    ringHighlights: [
      'Ring-bearer Frodo Baggins has left The Shire - location now unknown',
      'Samwise Gamgee also missing - likely traveling with Ring-bearer',
      'Bag End fully vacated with no forwarding contacts',
    ],
    summary: 'Bag End vacated. Ring-bearer location unknown. Pursuit recommended.',
    details: 'Bag End is now fully vacated. Samwise Gamgee also missing from his residence. No forwarding information from local contacts. A large celebratory gathering was held recently - likely used as cover for departure. The Ring has left The Shire. All Nazgul should be redirected to the last known route heading east.',
  },
  {
    id: 'r6',
    agent: 'Nazgul-3',
    location: 'Gondor',
    date: '2026-04-03',
    urgency: 'High',
    ringRelated: true,
    ringHighlights: [
      'Palantir communications with Steward Denethor ongoing - leverage opportunity',
      'Boromir showed interest in Ring at Rivendell - potential agent of opportunity',
      'Gondor not yet on full military alert',
    ],
    summary: 'Steward Denethor under Palantir influence. Gondor defenses partially undermined.',
    details: 'Boromir son of Denethor returned briefly from Rivendell before departing with the Fellowship. Steward Denethor was informed of the Ring council and is showing signs of resistance to the Ring destruction plan. Palantir communications ongoing. Denethor appears increasingly desperate - susceptible to manipulation. Recommended: escalate Palantir pressure to drive Gondor toward despair rather than resistance.',
  },
  {
    id: 'r7',
    agent: 'Ungol-2',
    location: 'Mirkwood',
    date: '2026-03-20',
    urgency: 'High',
    ringRelated: true,
    ringHighlights: [
      'Gollum has escaped Mirkwood - Ring-tracking asset LOST',
      'Gollum\'s obsession with the Ring makes him dangerous as an uncontrolled variable',
      'Last known coordinates: eastern edge of Mirkwood',
    ],
    summary: 'Gollum escaped from Thranduil\'s prison. Ring-tracker asset lost.',
    details: 'The creature Gollum was held by Elves of King Thranduil in Mirkwood. He exploited an Orc attack as a distraction to escape. Gollum\'s former possession of the Ring and fixation on it made him invaluable for tracking it. Current whereabouts unknown. As he may seek the Ring independently, he is both a potential asset and a dangerous uncontrolled variable. Advise immediate search.',
  },
  {
    id: 'r8',
    agent: 'Fangorn-Watch',
    location: 'Fangorn',
    date: '2026-04-04',
    urgency: 'Critical',
    ringRelated: false,
    summary: 'Mass Ent gathering near Fangorn. Imminent threat to Isengard.',
    details: 'Tree-herders (Ents) are gathering in unusually large numbers near the Entmoot location. Multiple days of council observed. Saruman\'s extensive deforestation of Fangorn fragments has provoked what appears to be an organized military response. Isengard defenses are primarily designed against Men and Orcs - not against ancient tree-beings of enormous physical strength. IMMEDIATE WARNING TO ISENGARD RECOMMENDED. Failure to act could result in total loss of Isengard puppet state and all Uruk-hai production capacity.',
  },
  {
    id: 'r9',
    agent: 'Erebor-Informant',
    location: 'Erebor',
    date: '2026-03-10',
    urgency: 'Medium',
    ringRelated: true,
    ringHighlights: [
      'Dwarf King Dain II refused to cooperate with inquiries about the Ring-bearer',
      'Dain aware that Sauron is actively seeking the One Ring',
      'Erebor gates now closed to Mordor nationals',
    ],
    summary: 'Dwarf King Dain refuses inquiry about Ring-bearer and golden ring.',
    details: 'Sauron\'s ambassadors approached King Dain II Ironfoot requesting information about hobbits named Baggins and any sightings of a small golden ring. Dain refused to cooperate, called emissaries servants of the Enemy, and dismissed them. Gates of Erebor now shut to Mordor nationals. Dain has sent word to both Rivendell and Minas Tirith about the inquiry, potentially alerting enemies to our search. Diplomatic channel lost.',
  },
];

// ===================== COMPUTED STATS =====================

export const totalForces = battalions.reduce((sum, b) => sum + b.strength, 0);
export const territoriesControlled = [...new Set(battalions.map(b => b.territory))].length;
export const criticalAlerts = spyReports.filter(r => r.urgency === 'Critical').length;
export const ringSightings = spyReports.filter(r => r.ringRelated).length;
export const totalFoodProduction = foodSuppliers.reduce((sum, f) => sum + f.monthlyProduction, 0);
export const avgFoodAvailability = Math.round(
  foodSuppliers.reduce((sum, f) => sum + f.availability, 0) / foodSuppliers.length
);
