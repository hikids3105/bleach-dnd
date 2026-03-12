import React, { useState } from "react";

// ═══════════════════════════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════════════════════════

const FACTIONS = [
  { id:"arrancar",   name:"Arrancar",   subtitle:"Espada & Fracción",       color:"#8B1A1A", accent:"#d4904a", icon:"☽",
    releaseTerms:{ full:"Resurrección", partial:"Partial Release", attack:"Cero" } },
  { id:"quincy",     name:"Quincy",     subtitle:"Sternritter & Wandenreich",color:"#1A3A6B", accent:"#80b0e8", icon:"✦",
    releaseTerms:{ full:"Vollständig",  partial:"Letzt Stil",       attack:"Heilig Pfeil" } },
  { id:"fullbringer",name:"Fullbringer",subtitle:"Xcution & Rogue",          color:"#1A4A2A", accent:"#68c880", icon:"◈",
    releaseTerms:{ full:"Fullbring: Complete", partial:"Partial Fullbring", attack:"Soul Burst" } },
  { id:"bount",      name:"Bount",      subtitle:"Doll Masters",             color:"#3A1A5A", accent:"#a070d0", icon:"⬡",
    releaseTerms:{ full:"Doll: True Form", partial:"Doll Summon",   attack:"Doll Beam" } },
];

const DND_CLASSES = [
  { id:"fighter",   name:"Fighter",   icon:"⚔️" },
  { id:"barbarian", name:"Barbarian", icon:"🪓" },
  { id:"wizard",    name:"Wizard",    icon:"📖" },
  { id:"sorcerer",  name:"Sorcerer",  icon:"🌀" },
  { id:"rogue",     name:"Rogue",     icon:"🗡️" },
  { id:"ranger",    name:"Ranger",    icon:"🏹" },
  { id:"paladin",   name:"Paladin",   icon:"🛡️" },
  { id:"cleric",    name:"Cleric",    icon:"✝️" },
  { id:"druid",     name:"Druid",     icon:"🌿" },
  { id:"bard",      name:"Bard",      icon:"🎵" },
  { id:"monk",      name:"Monk",      icon:"👊" },
  { id:"warlock",   name:"Warlock",   icon:"👁️" },
];

const HOLLOW_TIERS = ["Vasto Lorde","Adjuchas","Gillian"];
const RELEASE_TYPES = ["both","full","partial"];

// Random name parts
const NAME_PREFIXES = ["Val","Zar","Kor","Nyr","Sel","Bra","Tyr","Esh","Myr","Dor","Xal","Qua","Vel","Nar","Pho","Ren","Sha","Ult","Cir","Fen"];
const NAME_MIDS =    ["era","ien","oth","aur","iso","ven","eld","arn","ira","oss","une","ael","imo","ux","eal","err","ath","ion","or","ain"];
const NAME_SUFFS =   ["ax","el","os","ra","us","en","iel","ar","ix","on","ath","ia","or","an","ez","ius","yx","ain","eth","ul"];

function randName() {
  const p = NAME_PREFIXES[Math.floor(Math.random()*NAME_PREFIXES.length)];
  const m = NAME_MIDS[Math.floor(Math.random()*NAME_MIDS.length)];
  const s = NAME_SUFFS[Math.floor(Math.random()*NAME_SUFFS.length)];
  return p + m + s;
}

// ── Faction-class specific metadata ──────────────────────────
const CLASS_META = {
  arrancar: {
    fighter:   { aspect:"Destruction",   tier:"Adjuchas",    lore:"Pure martial dominance through endless battle and hollow instinct." },
    barbarian: { aspect:"Rage",          tier:"Vasto Lorde", lore:"A hollow who never shed its bestial nature — power through pure savagery." },
    wizard:    { aspect:"Madness",       tier:"Adjuchas",    lore:"Scholar of spiritual pressure, bending Cero into calculated ruin." },
    sorcerer:  { aspect:"Nihilism",      tier:"Vasto Lorde", lore:"Born with reiatsu too vast to contain. Destruction without thought." },
    rogue:     { aspect:"Greed",         tier:"Adjuchas",    lore:"Hunts from shadows, stealing reiatsu and striking vital points." },
    ranger:    { aspect:"Instinct",      tier:"Adjuchas",    lore:"Tireless hunter of Hueco Mundo. Marks prey and never stops." },
    paladin:   { aspect:"Sacrifice",     tier:"Vasto Lorde", lore:"Bound by an Espada's oath. Power fueled by loyalty and death." },
    cleric:    { aspect:"Old Age",       tier:"Adjuchas",    lore:"Servant of Hueco Mundo's deepest laws. Wields entropy as a divine tool." },
    druid:     { aspect:"Loneliness",    tier:"Adjuchas",    lore:"Became hollow by merging with the endless desert of Hueco Mundo." },
    bard:      { aspect:"Intoxication",  tier:"Adjuchas",    lore:"Reiatsu that vibrates at frequencies that charm, terrify, or shatter." },
    monk:      { aspect:"Despair",       tier:"Vasto Lorde", lore:"Hardened their body beyond reason. Every strike teaches futility." },
    warlock:   { aspect:"Betrayal",      tier:"Gillian",     lore:"Empowered by Aizen. Gifts are enormous — chains are invisible." },
  },
  quincy: {
    fighter:   { schrift:"W – The War",        theme:"Spirit Weapon Mastery" },
    barbarian: { schrift:"B – The Berserker",   theme:"Reishi Fury" },
    wizard:    { schrift:"S – The Spell",       theme:"Reishi Formulae" },
    sorcerer:  { schrift:"O – The Origin",      theme:"Reishi Overflow" },
    rogue:     { schrift:"T – The Thief",       theme:"Shadow & Theft" },
    ranger:    { schrift:"J – The Hunt",        theme:"Tracking & Pursuit" },
    paladin:   { schrift:"H – The Holy",        theme:"Divine Reishi Oath" },
    cleric:    { schrift:"M – The Miracle",     theme:"Reishi Restoration" },
    druid:     { schrift:"N – The Nature",      theme:"Environmental Reishi" },
    bard:      { schrift:"V – The Voice",       theme:"Resonance & Song" },
    monk:      { schrift:"I – The Iron",        theme:"Body Infusion" },
    warlock:   { schrift:"A – The Almighty",    theme:"Yhwach's Chosen" },
  },
  fullbringer: {
    fighter:   { object:"Blade",    fullbring:"Edge of Eternity",  theme:"Weapon Soul Combat" },
    barbarian: { object:"Armor",    fullbring:"Iron Tide",          theme:"Body & Object Fusion" },
    wizard:    { object:"Book",     fullbring:"The Codex",          theme:"Soul Inscription" },
    sorcerer:  { object:"Ring",     fullbring:"Ouroboros",          theme:"Soul Overflow" },
    rogue:     { object:"Coin",     fullbring:"Fate's Edge",        theme:"Probability & Strike" },
    ranger:    { object:"Compass",  fullbring:"True North",         theme:"Tracking & Navigation" },
    paladin:   { object:"Shield",   fullbring:"Oathbreaker",        theme:"Protection & Retribution" },
    cleric:    { object:"Pendant",  fullbring:"Soulchime",          theme:"Soul Binding" },
    druid:     { object:"Stone",    fullbring:"Earthpulse",         theme:"Environmental Soul" },
    bard:      { object:"Violin",   fullbring:"Requiem",            theme:"Soul Resonance" },
    monk:      { object:"Bracelet", fullbring:"Chain of Samsara",   theme:"Body & Soul Discipline" },
    warlock:   { object:"Mirror",   fullbring:"The Abyss",          theme:"Soul Reflection & Theft" },
  },
  bount: {
    fighter:   { doll:"Kriegsgeist",   dollType:"Warrior",  theme:"Combat Familiar" },
    barbarian: { doll:"Urwut",         dollType:"Beast",    theme:"Feral Familiar" },
    wizard:    { doll:"Geometrix",     dollType:"Elemental",theme:"Elemental Control" },
    sorcerer:  { doll:"Schattenseele", dollType:"Phantom",  theme:"Shadow & Illusion" },
    rogue:     { doll:"Stachel",       dollType:"Parasite", theme:"Infection & Ambush" },
    ranger:    { doll:"Spürhund",      dollType:"Hunter",   theme:"Tracking & Pursuit" },
    paladin:   { doll:"Schildwacht",   dollType:"Guardian", theme:"Protection & Warding" },
    cleric:    { doll:"Lebensstrom",   dollType:"Healer",   theme:"Soul Drain & Restore" },
    druid:     { doll:"Wurzelgeist",   dollType:"Nature",   theme:"Plant & Earth" },
    bard:      { doll:"Klangseele",    dollType:"Singer",   theme:"Soul Song & Charm" },
    monk:      { doll:"Doppelgänger",  dollType:"Mirror",   theme:"Copy & Counter" },
    warlock:   { doll:"Seelenfresser", dollType:"Devourer", theme:"Soul Consumption" },
  },
};

// ── Power pools ──────────────────────────────────────────────
const MAIN_POWERS = {
  arrancar: {
    fighter:["Ira Absoluta – body becomes living steel; all attacks deal +3d6 force and ignore resistances for 1 minute.","Cien Garras – sprout blade protrusions; creatures within 5ft take 2d8 slashing at start of their turn.","Conquista – declare one creature as target; you cannot miss them and they cannot flee your reach."],
    barbarian:["Bestia Desnuda – revert to menos form (Large size), double STR modifier, gain 50 temp HP.","Furia del Hueco – while raging, Cero fires automatically as a reaction whenever you take damage.","Rugido del Rey – 30ft shockwave on transformation; STR DC 18 or knocked prone and Frightened."],
    wizard:["Fornicarás Arcano – absorb one spell used against you this turn; use it yourself before your next turn.","El Laboratorio – 30ft zone of warped reiatsu; all rolls inside require a reroll (your choice of result).","Gemelos Sonído – three perfect afterimages; attackers have 33% miss chance for 1 minute."],
    sorcerer:["Murciélago Oscuro – demon-winged true form; Cero damage doubles, fire two Ceros per action.","Segunda Etapa – transcend Resurrección; immunity to all damage except force for 1 round.","Lanza del Relámpago – 12d10 necrotic javelin; obliterates everything in its path (DEX DC 20 half)."],
    rogue:["Sonído Sombra – become incorporeal during Sonído movement; pass through walls and creatures freely.","Veneno de Alma – strikes inject hollow reiatsu; target loses 1d6 max HP per hit.","Robar Poder – on sneak attack, steal one active buff or ability from the target."],
    ranger:["Depredador – mark prey; always know their location, +3d6 damage against them.","Manada del Desierto – summon 1d4 hollow wolves (Dire Wolf stats, fire damage).","Instinto Puro – cannot be surprised; take two full turns on first round of combat."],
    paladin:["Juramento Oscuro – allies within 60ft gain +2 AC and immunity to Frightened for 1 minute.","Escudo de Sacrificio – absorb all damage to a chosen ally within 30ft; you gain damage resistance.","Espada Sagrada – weapon becomes condensed reiatsu pillar; +4d8 radiant, acts as Negación."],
    cleric:["Arrogante Divino – 30ft decay aura; creatures age 1d10 years (CON DC 18 or -2 STR/CON).","Resurrección Negada – once per use, an ally at 0 HP drops to 1 HP instead.","Entropía Sagrada – touch target; CON DC 20 or maximum HP halved until long rest."],
    druid:["El Desierto Viviente – merge with sands; tremorsense 120ft, immunity to prone, sand-whip 3d10/60ft.","Soledad Encarnada – pocket white desert 30ft radius; teleportation and flight disabled inside.","Ciclo del Vacío – when a creature dies within 60ft, absorb reiatsu and heal 3d8+WIS."],
    bard:["Resonancia Fatal – 30ft reiatsu pulse; 3d6 psychic damage at start of each of your turns.","Amor Cantado – WIS DC 18 or Charmed, compelled to protect you for 1 minute.","Grito del Vacío – 60ft hollow scream; WIS DC 17 or Frightened and Stunned for 1 round."],
    monk:["Hierro Perfecto – AC becomes 22, immune to critical hits for 1 minute.","Santa Teresa del Vacío – four extra arms, each attacking separately; five simultaneous targets.","Cuerpo Sin Fin – cannot be reduced below 1 HP for 3 rounds (once per Resurrección)."],
    warlock:["Don de Aizen – true power revealed; Cero as free action, 14d10 force, no save (once/day).","Traición – steal reiatsu from all within 30ft, heal for half damage dealt.","Kumonosu – bind target in spiritual webs; Restrained, abilities cost double until STR DC 20 break."],
  },
  quincy: {
    fighter:["Vollständig: Kriegerin – reishi zweihänder (3d10 force); enemy attacks against you made with disadvantage.","Blut Vene Anhaben – Blut Vene covers entire body; reduce all damage by half for 3 rounds.","Heilige Feuer – rain 8 Heilig Pfeil as single action, each seeking a different target (2d8 each)."],
    barbarian:["Vollständig: Raserei – below half HP, Reishi output doubles; attacks deal +3d10 radiant.","Blut Arterie Overdrive – push past limits; next attack deals 8d10+STR radiant damage.","Sturmreiter – charge 60ft in a line; everything in path makes STR DC 18 or is knocked aside."],
    wizard:["Vollständig: Gelehrter – 10ft reishi formula circle; all attacks fired within it are maximized.","Pfeil Matrix – 20 arrows fill a 30ft cube; DEX DC 17 or 6d8 radiant.","Rune Zerstörer – inscribe rune on target; when triggered, 10d10 radiant burst."],
    sorcerer:["Vollständig: Ursprung – air crackles with reishi density; creatures within 30ft take 2d6 radiant per turn.","Overflow – Heilig Pfeil explodes on impact in 10ft radius (DEX DC 16 half).","Seele Schneider Surge – arrow cuts through reishi barriers, dispelling all magical effects in path."],
    rogue:["Vollständig: Schatten – shadow-form; invisible until attack, reishi theft restores HP.","Ransōtengai Puppet – animate a fallen ally as puppet using stolen reishi for 1 minute.","Geisterschritt – Hirenkyaku breaks causality; take your action before initiative on first round."],
    ranger:["Vollständig: Jäger – hunting arrow marks target; all attacks deal +2d8 radiant against it.","Lichtturm – homing arrow tracks marked target through walls (unlimited range, 6d10 radiant).","Wolfsrudel – three simultaneous arrows at three targets as one action (each 4d8 radiant)."],
    paladin:["Vollständig: Heilig – radiant wings manifest; you and allies within 30ft have advantage on saves.","Kaiser Gesang – holy decree; CHA DC 19 or Paralyzed for 1 round.","Blut Opfer – sacrifice HP to empower allies; spend HP, allies gain equal amount as temp HP."],
    cleric:["Vollständig: Heiler – absorb ambient reishi; cure 4d8+WIS to all allies within 30ft.","Reishi Transfusion – drain 3d10 from enemy; transfer half as healing to an ally.","Seelenschild – barrier of compressed reishi (50 HP); blocks all reiatsu-based attacks."],
    druid:["Vollständig: Natur – draw reishi from terrain; double Heilig Pfeil damage and range.","Reishi Wald – dense reishi forest in 30ft; difficult terrain, blocks sight, 2d6 on entry.","Erdpfeil – Heilig Pfeil infused with ground reishi; target is Restrained (STR DC 17 break)."],
    bard:["Vollständig: Stimme – voice carries reishi; song deals 3d6 psychic to all within earshot.","Frequenz – tune reishi to target's frequency; Stunned 1 round (CON DC 18 negates).","Harmonie – two allies within 60ft can fire Heilig Pfeil as reaction when you fire."],
    monk:["Vollständig: Körper – reishi infuses skeleton; unarmed strikes deal 2d8 radiant, ignore armor.","Blut Arterie Faust – punch deals 8d10 radiant; target knocked back 30ft.","Eiserne Rüstung – skin hardens to iron-reishi; AC 20, immunity to non-magical bludgeoning."],
    warlock:["Vollständig: Der Allmächtige – access The Almighty briefly; see 1 round ahead, cannot be surprised.","Schrift Entfesselt – letter's power overflows; Schrift effect activates on every attack.","Blut der Könige – royal blood burns through veins; all damage ignores resistances and immunities."],
  },
  fullbringer: {
    fighter:["Edge of Eternity: Complete – blade grows to 10ft, 4d10+STR slashing, strikes all in its arc.","Soul Sharpening – sharpen weapon's soul; next hit is a guaranteed critical strike.","Blade Spirit – weapon acts independently as bonus action (1d8+STR slashing)."],
    barbarian:["Iron Tide: Complete – fuse with armor; immunity to bludgeoning, gain 30 temp HP.","Tidal Surge – charge 40ft in a line; everything hit takes 3d10 and is knocked prone.","Primal Mantle – armor soul envelops body; +4 AC and advantage on STR saves."],
    wizard:["The Codex: Complete – rewrite a page to alter terrain in 30ft area (wall, pit, fire).","Soul Script – inscribe rune on target; detonates for 6d8 force damage on command.","Living Index – Codex flies as familiar with 10ft fly speed and your INT modifier."],
    sorcerer:["Ouroboros: Complete – ring expands into soul-serpent (Giant Constrictor + force damage).","Overflow – ring emits burst of accumulated energy; DEX DC 16 or 6d10 force in 15ft.","Ancestral Power – channel generations of stored soul energy; double Fullbring damage 1 minute."],
    rogue:["Fate's Edge: Complete – flip coin; heads = auto-crit, tails = target auto-fails next save.","Probability Field – coin spins; reroll any single die roll per round for 3 rounds.","Pocket Change – produce 6 coin copies; each triggers one probability effect."],
    ranger:["True North: Complete – compass always shows prey's exact location and HP threshold.","Magnetic Arrow – bolt magnetizes target; all subsequent attacks home in automatically.","Cartographer's Eye – map all souls within 300ft; know positions through walls."],
    paladin:["Oathbreaker: Complete – shield releases stored damage (1d6 per hit taken since last rest).","Soul Barrier – shield soul expands; +3 AC to all allies within 15ft.","Retribution – ally takes damage within 30ft; reflect 1d10 force back at attacker."],
    cleric:["Soulchime: Complete – pendant sings; all souls revealed, enemies WIS DC 17 or flee.","Binding Chord – bind creature's soul; no reactions or legendary actions for 1 minute.","Soul Mend – restore 4d8+WIS HP by soothing target's soul directly."],
    druid:["Earthpulse: Complete – stone expands to 40ft earth-shaping zone; control terrain as bonus action.","Root Network – roots trap all in 20ft area (STR DC 16 or Restrained).","Stone Sentinel – stone animates as Large earth elemental (uses your spell save DC)."],
    bard:["Requiem: Complete – 1-minute performance; all who hear must WIS DC 18 or be Charmed.","Soul Pizzicato – pluck string to deal 4d10 psychic to one target.","Dirge of Ending – death-melody; target at ≤25% HP makes CON DC 19 or drops to 0 HP."],
    monk:["Chain of Samsara: Complete – chains extend 30ft, binding target (STR DC 17 or Restrained).","Resonant Strike – charged bracelet releases; 5d10 force in 5ft radius on unarmed hit.","Endless Cycle – when reduced to 0 HP, chains snap back with 15 temp HP (1/short rest)."],
    warlock:["The Abyss: Complete – creature that sees reflection in mirror; WIS DC 19 or loses 3d6 INT.","Soul Capture – trap slain creature's soul in mirror; fuel one ability without expending a slot.","Void Reflection – step into mirror and emerge from any reflective surface within 120ft."],
  },
  bount: {
    fighter:["Kriegsgeist Release – warrior Doll manifests (CR 8 Fighter); acts on your initiative.","Doll Fusion: Armor – fuse with Kriegsgeist; gain its AC, attacks, and HP pool for 1 minute.","Synchronized Strike – you and Doll strike simultaneously; one creature takes 4d10+STR twice."],
    barbarian:["Urwut Release – beast Doll manifests (CR 9, 15ft reach, pounce attack).","Wild Fusion – fuse with Urwut completely; become Large, gain its attacks and berserk.","Feeding Frenzy – direct Urwut to consume a fallen creature's soul; it grows to Huge temporarily."],
    wizard:["Geometrix Release – elemental Doll as animated 10ft construct of your chosen element.","Elemental Formula – Geometrix creates 20ft area of elemental devastation (4d8 chosen type).","Doll Alchemy – Geometrix converts ambient matter into any simple object or material."],
    sorcerer:["Schattenseele Release – shadow Doll manifests; incorporeal, immune to all physical damage.","Illusion Field – Schattenseele generates 30ft illusion zone; WIS DC 17 or Confused.","Phase Step – Schattenseele merges with your shadow; teleport to any shadow within 120ft."],
    rogue:["Stachel Release – parasite Doll attaches to target; you receive all their sensory information.","Soul Tap – through Stachel, drain 2d8 HP from target per round (no action required).","Multiply – Stachel splits into 1d4+1 copies; each afflicts a different target."],
    ranger:["Spürhund Release – hound Doll manifests (CR 6, scent tracking, pack tactics).","Soul Scent – Doll marks target's soul; you and Doll have advantage on all attacks against it.","Phantom Pack – Spürhund howls; summon 1d4 spectral hound copies for 1 minute."],
    paladin:["Schildwacht Release – towering guardian Doll (CR 7, AC 20, Interpose ability).","Interpose – Schildwacht absorbs all damage dealt to you or one ally per round.","Unbreakable Oath – when Schildwacht reaches 0 HP, 6d8 force explosion within 15ft."],
    cleric:["Lebensstrom Release – healer Doll manifests as flowing stream of soul energy.","Soul Drain – drains 3d8 from one enemy, channels it as healing to one ally.","River of Life – Lebensstrom heals all allies within 20ft for 2d8 at start of each of your turns."],
    druid:["Wurzelgeist Release – nature Doll as walking tree (CR 7 Treant-equivalent).","Entangle Field – roots spread across 30ft; STR DC 15 or Restrained.","Forest Walk – Wurzelgeist teleports you between any two plants within 120ft."],
    bard:["Klangseele Release – sound Doll as invisible singing presence filling 60ft.","Hypnotic Aria – all in 30ft make WIS DC 18 or Incapacitated by the song.","Death Knell – lethal frequency at one target; CON DC 19 or 8d10 thunder damage."],
    monk:["Doppelgänger Release – mirror Doll copies your exact statistics and acts independently.","Perfect Counter – Doppelgänger retaliates whenever you are hit.","Soul Mirror – Doppelgänger reflects one ability or attack back at its source (1/short rest)."],
    warlock:["Seelenfresser Release – devour-Doll as maw of void energy (CR 9, soul drain attack).","Soul Feast – Seelenfresser devours a slain creature; gain 3d10 temp HP and +2 attack for 1 minute.","Hunger Incarnate – after devouring 3+ souls, Seelenfresser grows to Huge, double damage."],
  },
};

const ATTACKS = {
  arrancar:[
    {name:"Gran Rey Cero",    dmg:"8d10",  type:"Force",    range:"300ft",save:"DEX 18"},
    {name:"Cero Oscuras",     dmg:"12d10", type:"Necrotic", range:"500ft",save:"DEX 20"},
    {name:"Cero Metralleta",  dmg:"2d6×12",type:"Force",    range:"150ft",save:"DEX 16"},
    {name:"Cero Cornea",      dmg:"6d10",  type:"Radiant",  range:"200ft",save:"DEX 17"},
    {name:"Cero Tenebris",    dmg:"9d10",  type:"Psychic",  range:"250ft",save:"WIS 18"},
    {name:"Cero Doble",       dmg:"7d10",  type:"Force",    range:"300ft",save:"DEX 17"},
    {name:"Bala Ráfaga",      dmg:"2d8×6", type:"Force",    range:"120ft",save:"DEX 14"},
    {name:"Cero Básico",      dmg:"5d10",  type:"Force",    range:"150ft",save:"DEX 15"},
  ],
  quincy:[
    {name:"Licht Regen",             dmg:"12d6",  type:"Radiant",range:"300ft",save:"DEX 19"},
    {name:"Heilig Pfeil: Sturm",     dmg:"8d8",   type:"Radiant",range:"400ft",save:"DEX 18"},
    {name:"Seele Schneider Throw",   dmg:"6d10",  type:"Force",  range:"200ft",save:"CON 17"},
    {name:"Heilig Pfeil: Penetrant", dmg:"7d8",   type:"Radiant",range:"500ft",save:"DEX 18"},
    {name:"Blut Feuer Pfeil",        dmg:"5d10",  type:"Radiant",range:"150ft",save:"DEX 16"},
    {name:"Standard Pfeil",          dmg:"3d8",   type:"Radiant",range:"120ft",save:"DEX 14"},
  ],
  fullbringer:[
    {name:"Soul Expulsion",  dmg:"8d10",type:"Force",  range:"60ft", save:"CON 18"},
    {name:"Object Cascade",  dmg:"6d8", type:"Force",  range:"90ft", save:"DEX 17"},
    {name:"Soul Spike",      dmg:"5d8", type:"Psychic",range:"120ft",save:"WIS 16"},
    {name:"Fullbring Burst", dmg:"4d10",type:"Force",  range:"30ft", save:"DEX 15"},
  ],
  bount:[
    {name:"Doll Beam: Concentrated",dmg:"8d10",type:"Force",   range:"200ft",save:"DEX 18"},
    {name:"Soul Drain: Channeled",   dmg:"6d8", type:"Necrotic",range:"60ft", save:"CON 17"},
    {name:"Soul Leech",              dmg:"4d8", type:"Necrotic",range:"30ft", save:"CON 16"},
    {name:"Puppet Strike",           dmg:"5d8", type:"Force",   range:"60ft", save:"DEX 15"},
  ],
};

const ABILITIES = {
  arrancar:[
    {name:"Hierro Superior",   type:"Defense", effect:"+4 AC. Resistance to slashing/piercing from non-magical weapons."},
    {name:"Hierro Perfecto",   type:"Defense", effect:"+6 AC. Full immunity to non-magical weapon damage."},
    {name:"Sonído Avanzado",   type:"Speed",   effect:"Teleport 60ft as bonus action. Pass through occupied spaces. Disadvantage on OAs."},
    {name:"Sonído del Rey",    type:"Speed",   effect:"Teleport 120ft. Create 1d3 decoy afterimages. Disengage free."},
    {name:"Pesquisa",          type:"Sense",   effect:"Detect all reiatsu within 1 mile. Know exact power level of each."},
    {name:"Negación Personal", type:"Defense", effect:"Once per long rest, fully negate one targeting effect against you."},
    {name:"Reiatsu Supresión", type:"Stealth", effect:"Completely hide spiritual pressure. Undetectable by Pesquisa."},
    {name:"Cero Pasivo",       type:"Offense", effect:"Unarmed strikes carry residual Cero energy (+1d6 force damage)."},
    {name:"Garganta",          type:"Utility", effect:"Open a Garganta to Hueco Mundo or any visited location as an action."},
    {name:"Hierro Reflejo",    type:"Defense", effect:"Once per round, reflect melee damage back at the attacker."},
  ],
  quincy:[
    {name:"Blut Vene",           type:"Defense", effect:"+4 AC against all ranged attacks. Reishi reinforces veins."},
    {name:"Blut Arterie",        type:"Offense", effect:"+3 to all attack and damage rolls while active."},
    {name:"Hirenkyaku",          type:"Speed",   effect:"Step on a platform of reishi; fly/move 60ft as bonus action."},
    {name:"Reishi Absorption",   type:"Utility", effect:"In reishi-rich environments, regain 2d8 HP per round."},
    {name:"Ransōtengai",         type:"Defense", effect:"Puppet your own body with reishi strings; immune to Paralyzed/Restrained."},
    {name:"Quincy Cross Burst",  type:"Offense", effect:"Transform Quincy Cross into a 5d10 force burst (30ft radius, 1/day)."},
    {name:"Geisterschritt",      type:"Speed",   effect:"Move without triggering reactions or opportunity attacks for one turn."},
    {name:"Spirit Weapon Form",  type:"Utility", effect:"Shape Reishi weapon into any simple or martial weapon as free action."},
    {name:"Wolkenkörper",        type:"Defense", effect:"Partially dissolve into reishi; become invisible when not attacking."},
  ],
  fullbringer:[
    {name:"Soul Armor",          type:"Defense", effect:"The soul of your clothing grants +3 AC while in Fullbring state."},
    {name:"Object Sense",        type:"Sense",   effect:"Feel the soul of every object within 60ft. Know their history."},
    {name:"Bringer Light",       type:"Speed",   effect:"Step on the soul of the ground; move 60ft without triggering reactions."},
    {name:"Soul Reinforcement",  type:"Defense", effect:"Harden souls of objects around you; create improvised cover anywhere."},
    {name:"Residual Memory",     type:"Utility", effect:"Touch an object and learn the last three events involving it."},
    {name:"Soul Overwrite",      type:"Offense", effect:"Rewrite the soul of ground under a target; they sink into difficult terrain."},
    {name:"Fullbring Enhance",   type:"Offense", effect:"Briefly amplify your Fullbring; next attack deals +3d6 force damage."},
  ],
  bount:[
    {name:"Soul Absorption",       type:"Utility", effect:"After defeating a creature, absorb their soul; gain 1d10 temp HP."},
    {name:"Immortal Constitution", type:"Defense", effect:"Natural aging halted. Immune to disease and Poisoned condition."},
    {name:"Doll Bond",             type:"Sense",   effect:"Share senses with your Doll at any distance as bonus action."},
    {name:"Soul Empathy",          type:"Sense",   effect:"Read emotional soul-state of any creature within 30ft (no save)."},
    {name:"Doll Recall",           type:"Utility", effect:"If your Doll is destroyed, resummon it after a short rest."},
    {name:"Blood Ritual",          type:"Utility", effect:"Spend 10 minutes absorbing ambient souls to restore one ability use."},
    {name:"Ancient Blood",         type:"Defense", effect:"Centuries of soul absorption grant +2 to all saving throws."},
  ],
};

const TRAITS = {
  arrancar:[
    {name:"Cicatriz del Hueco",   type:"Passive",  effect:"Hollow hole grants immunity to necrotic, resistance to psychic."},
    {name:"Instinto Depredador",  type:"Active",   effect:"Designate prey: always know their location, advantage on attacks against them."},
    {name:"Forma Fragmentada",    type:"Transform",effect:"1/day: partially revert to menos form. +4 STR, +2 CON for 1 minute."},
    {name:"Voluntad de Acero",    type:"Passive",  effect:"Immune to charm/fear from creatures with fewer HD than you."},
    {name:"Ira Sellada",          type:"Passive",  effect:"Sealed weapon deals +1d6 of your aspect type on every hit."},
    {name:"Presión de Reiatsu",   type:"Aura",     effect:"Creatures within 10ft make CON DC 15 each turn or be Restrained."},
    {name:"Espíritu del Hueco",   type:"Passive",  effect:"No need to breathe or eat. Immune to Poisoned condition."},
  ],
  quincy:[
    {name:"Schrift Power",       type:"Passive",  effect:"Your letter's effect passively activates once per round in combat."},
    {name:"Medallion: Stolen",   type:"Active",   effect:"1/day: absorb and store a Bankai or Resurrección used within 30ft."},
    {name:"Reishi Dominance",    type:"Passive",  effect:"In any environment, form weapons, armor, or platforms from ambient Reishi."},
    {name:"Kaiser Gesang Seed",  type:"Passive",  effect:"+1 to all d20 rolls for each Quincy ally within 30ft (max +5)."},
    {name:"Iron Blood",          type:"Passive",  effect:"When you would drop to 0 HP, CON DC 15; on success, drop to 1 HP instead."},
    {name:"Blut Synergy",        type:"Passive",  effect:"You may have both Blut Vene and Blut Arterie active simultaneously."},
  ],
  fullbringer:[
    {name:"Object Soul Bond",    type:"Passive",  effect:"Your Fullbring object cannot be disarmed, dispelled, or destroyed by non-Fullbringers."},
    {name:"Reiatsu Sensitivity", type:"Passive",  effect:"Sense Shinigami, Hollow, and Quincy reiatsu within 500ft."},
    {name:"Stolen Power",        type:"Active",   effect:"Touch a restrained Shinigami or Hollow; copy one ability for 24 hours."},
    {name:"Soul Catalyst",       type:"Passive",  effect:"Near strong spiritual energy, your Fullbring damage increases by 1d6."},
    {name:"Living Object",       type:"Passive",  effect:"Your Fullbring object can move and act on your command up to 30ft away."},
  ],
  bount:[
    {name:"Eternal Hunger",     type:"Passive",  effect:"Absorbing a soul of CR 5+ restores one expended ability use."},
    {name:"Doll Synchrony",     type:"Passive",  effect:"While fused with your Doll, share its immunities and resistances."},
    {name:"Soul Reader",        type:"Active",   effect:"Read a creature's soul; learn alignment, HP threshold, and greatest fear."},
    {name:"Seelenschlüssel",    type:"Utility",  effect:"Open any locked door, seal, or barrier by consuming one absorbed soul."},
    {name:"Undying Pact",       type:"Passive",  effect:"When your Doll is active, you have advantage on all death saving throws."},
  ],
};

// Random character name generators per faction
const QUINCY_TITLES = ["von","der","die","des","zu","van","le","de"];
const RANDOM_WORDS = {
  arrancar: {pre:["Val","Zar","Kor","Nyr","Sel","Bra","Tyr","Myr","Dor","Xal","Vel","Nar","Ren","Ult"],mid:["era","ien","oth","aur","iso","ven","eld","ira","oss","ael"],suf:["ax","el","os","ra","us","en","iel","ar","ix","on"]},
  quincy:   {pre:["Uryu","Ryuken","Royd","Loyd","Gremmy","Bambietta","Candice","Liltotto","Meninas","NaNaNa","Robert","Mask","BG9","PePe","Askin"],mid:[""],suf:[""]},
  fullbringer:{pre:["Chad","Xcution","Riruka","Moe","Tsukishima","Giriko","Shishi"],mid:[""],suf:[""]},
  bount:    {pre:["Jin","Yoshino","Gō","Ryō","Maki","Ho","Ugaki","Sawatari"],mid:[""],suf:[""]},
};

function randCharName(factionId) {
  if (factionId === "quincy") {
    const names = RANDOM_WORDS.quincy.pre;
    const last = ["Ishida","Sternritter","Wolke","Himmel","Sturm","Blitz","Schatten","Feuer","Eis","Donner"];
    return `${names[Math.floor(Math.random()*names.length)]} ${QUINCY_TITLES[Math.floor(Math.random()*QUINCY_TITLES.length)]} ${last[Math.floor(Math.random()*last.length)]}`;
  }
  if (factionId === "fullbringer") {
    const first = ["Chad","Orihime","Riruka","Moe","Giriko","Tsuki","Shishi","Kugo","Yukio","Jackie"];
    const last = ["Sado","Dokugamine","Nihashi","Tsukishima","Xcution","Fullbring","Hazard","Banks"];
    return `${first[Math.floor(Math.random()*first.length)]} ${last[Math.floor(Math.random()*last.length)]}`;
  }
  if (factionId === "bount") {
    const first = ["Jin","Yoshino","Gō","Ryō","Maki","Ho","Ugaki","Sawatari","Bount","Kariya"];
    const last = ["Kariya","Tōda","Birdy","Ichinose","Ran","Sode","Dalk","Guhl","Goethe"];
    return `${first[Math.floor(Math.random()*first.length)]} ${last[Math.floor(Math.random()*last.length)]}`;
  }
  // arrancar style
  const p = ["Val","Zar","Kor","Nyr","Sel","Bra","Tyr","Myr","Dor","Xal","Vel","Nar","Esh","Qua","Pho"];
  const m = ["era","ien","oth","aur","iso","ven","eld","ira","oss","ael","une","imó","ux","or","ain"];
  const s = ["ax","el","os","ra","us","en","iel","ar","ix","on","ath","ia","ius","yx","ul"];
  return p[Math.floor(Math.random()*p.length)] + m[Math.floor(Math.random()*m.length)] + s[Math.floor(Math.random()*s.length)];
}

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function pickN(arr, n) { return [...arr].sort(() => Math.random() - 0.5).slice(0, n); }

function generateAll(classId) {
  const faction = pick(FACTIONS);
  const fid = faction.id;
  const tier = pick(HOLLOW_TIERS);
  const releaseType = pick(RELEASE_TYPES);
  const charName = randCharName(fid);
  const meta = CLASS_META[fid][classId];

  const mainPowers = MAIN_POWERS[fid][classId];
  const mainPower = pick(mainPowers);
  const partial = `${faction.releaseTerms.partial}: ${meta.aspect || meta.schrift || meta.fullbring || meta.doll} – gain +3 to AC, +2d6 ${faction.releaseTerms.attack} damage on all attacks, and fire one ${faction.releaseTerms.attack} as a bonus action. Duration: 1 minute.`;

  const attackPool = ATTACKS[fid];
  const attack = pick(attackPool);

  const abilities = pickN(ABILITIES[fid], 3);
  const traits = pickN(TRAITS[fid], 2);

  const stats = {
    hp: 55 + Math.floor(Math.random()*50) + (tier === "Vasto Lorde" ? 30 : tier === "Adjuchas" ? 15 : 0),
    ac: 13 + Math.floor(Math.random()*5),
    speed: pick([30,40,50,60]),
    dc: 13 + Math.floor(Math.random()*5),
    attackUses: 2 + Math.floor(Math.random()*4),
    releaseUses: tier === "Vasto Lorde" ? pick([1,2]) : 1,
  };

  return { faction, tier, releaseType, charName, meta, mainPower, partial, attack, abilities, traits, stats };
}

// ═══════════════════════════════════════════════════════════════
// TAG COMPONENT
// ═══════════════════════════════════════════════════════════════
const TAG_S = {
  Defense: {bg:"rgba(0,60,120,0.3)",  c:"#60a0ff"},
  Offense: {bg:"rgba(100,40,0,0.3)",  c:"#ffa060"},
  Speed:   {bg:"rgba(0,80,40,0.3)",   c:"#60d0a0"},
  Stealth: {bg:"rgba(20,40,20,0.4)",  c:"#80c080"},
  Utility: {bg:"rgba(60,60,0,0.3)",   c:"#d0d060"},
  Sense:   {bg:"rgba(0,80,80,0.3)",   c:"#60d0d0"},
  Passive: {bg:"rgba(200,168,112,0.15)",c:"#c8a870"},
  Active:  {bg:"rgba(200,100,0,0.2)", c:"#e09050"},
  Aura:    {bg:"rgba(80,0,80,0.3)",   c:"#d070d0"},
  Transform:{bg:"rgba(80,40,0,0.3)",  c:"#c08040"},
};
function Tag({label}) {
  const s = TAG_S[label] || {bg:"rgba(255,255,255,0.08)",c:"#aaa"};
  return <span style={{fontSize:"0.6rem",letterSpacing:"0.15em",textTransform:"uppercase",padding:"0.15rem 0.5rem",background:s.bg,color:s.c,border:`1px solid ${s.c}44`,whiteSpace:"nowrap"}}>{label}</span>;
}

// ═══════════════════════════════════════════════════════════════
// STAT BOX
// ═══════════════════════════════════════════════════════════════
function Stat({label, value, accent}) {
  return (
    <div style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.07)",padding:"0.38rem 0.55rem",textAlign:"center",minWidth:52}}>
      <div style={{fontSize:"0.55rem",letterSpacing:"0.15em",color:"#555",textTransform:"uppercase",marginBottom:2}}>{label}</div>
      <div style={{fontSize:"0.95rem",fontWeight:700,lineHeight:1,color:accent||"#c8a870"}}>{value}</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════
export default function App() {
  const [selectedClass, setSelectedClass] = useState(null);
  const [result, setResult] = useState(null);
  const [rolling, setRolling] = useState(false);
  const [tab, setTab] = useState("main");

  const handleGenerate = (cls) => {
    setRolling(true);
    setResult(null);
    setTimeout(() => {
      setResult(generateAll(cls.id));
      setTab("main");
      setRolling(false);
    }, 700);
  };

  const handleReroll = () => {
    if (!selectedClass) return;
    handleGenerate(selectedClass);
  };

  const r = result;
  const faction = r?.faction;
  const terms = faction?.releaseTerms;

  const tabs = r ? [
    {key:"main",    label: terms.full.split(":")[0]},
    {key:"attack",  label: terms.attack},
    {key:"abilities",label:"Abilities"},
    {key:"traits",  label:"Traits"},
  ] : [];

  return (
    <div style={{minHeight:"100vh",background:"#050507",color:"#ddd5c5",fontFamily:"'Palatino Linotype','Book Antiqua',Palatino,serif",position:"relative",overflowX:"hidden"}}>
      <style>{`
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse{0%,100%{opacity:0.6}50%{opacity:1}}
        @keyframes classIn{from{opacity:0;transform:scale(0.95)}to{opacity:1;transform:scale(1)}}
        ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:#333}
      `}</style>

      {/* Dynamic ambient bg based on faction */}
      <div style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",transition:"background 0.6s",
        background: r ? `radial-gradient(ellipse 60% 50% at 20% 60%, ${r.faction.color}18 0%, transparent 60%),
          radial-gradient(ellipse 50% 40% at 80% 20%, ${r.faction.color}10 0%, transparent 60%)` :
          "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(40,10,10,0.15) 0%, transparent 70%)"
      }} />
      <div style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",opacity:0.02,
        backgroundImage:"repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 48px),repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 48px)"}} />

      <div style={{position:"relative",zIndex:1,maxWidth:1020,margin:"0 auto",padding:"2rem 1rem 5rem"}}>

        {/* Header */}
        <header style={{textAlign:"center",marginBottom:"2.5rem"}}>
          <p style={{margin:"0 0 0.3rem",fontSize:"0.6rem",letterSpacing:"0.55em",color:"#3a3a3a",textTransform:"uppercase"}}>Soul Society · Hueco Mundo · Wandenreich</p>
          <h1 style={{margin:0,fontWeight:400,fontSize:"clamp(1.9rem,5vw,3.4rem)",letterSpacing:"0.07em",
            background: r ? `linear-gradient(160deg, ${r.faction.color} 0%, ${r.faction.accent} 50%, ${r.faction.color} 100%)`
              : "linear-gradient(160deg,#5a1a1a 0%,#c8a050 50%,#5a1a1a 100%)",
            WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",transition:"background 0.6s"}}>
            Bleach Power Codex
          </h1>
          <div style={{width:80,height:1,background: r ? `linear-gradient(90deg,transparent,${r.faction.accent},transparent)` : "linear-gradient(90deg,transparent,#555,transparent)",margin:"0.7rem auto",transition:"background 0.6s"}} />
          <p style={{margin:0,color:"#444",fontSize:"0.8rem",fontStyle:"italic"}}>DnD 5e Homebrew · Pick your class · Everything else is fate</p>
        </header>

        {/* Class Grid */}
        <div style={{marginBottom:"2.5rem"}}>
          <p style={{textAlign:"center",fontSize:"0.65rem",letterSpacing:"0.35em",color:"#444",textTransform:"uppercase",marginBottom:"1.2rem"}}>
            Choose your DnD class — faction, tier, and powers will be chosen by fate
          </p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:"0.5rem"}}>
            {DND_CLASSES.map(cls => {
              const isSelected = selectedClass?.id === cls.id;
              const accent = r && isSelected ? r.faction.accent : "#666";
              return (
                <button key={cls.id}
                  onClick={() => { setSelectedClass(cls); handleGenerate(cls); }}
                  style={{
                    padding:"0.8rem 0.3rem",cursor:"pointer",fontFamily:"inherit",textAlign:"center",
                    background: isSelected ? (r ? `${r.faction.color}22` : "rgba(255,255,255,0.05)") : "rgba(255,255,255,0.02)",
                    border:`1px solid ${isSelected ? (r ? r.faction.accent+"88" : "#888") : "rgba(255,255,255,0.07)"}`,
                    color: isSelected ? (r ? r.faction.accent : "#ddd") : "#555",
                    transition:"all 0.2s",
                    boxShadow: isSelected && r ? `0 0 15px ${r.faction.color}33` : "none",
                    animation: isSelected ? "classIn 0.25s ease" : "none",
                  }}>
                  <div style={{fontSize:"1.4rem",marginBottom:"0.3rem"}}>{cls.icon}</div>
                  <div style={{fontSize:"0.72rem",fontWeight: isSelected ? 600 : 400}}>{cls.name}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading spinner */}
        {rolling && (
          <div style={{textAlign:"center",padding:"3rem 0",display:"flex",flexDirection:"column",alignItems:"center",gap:"1.2rem"}}>
            <div style={{display:"flex",gap:"0.5rem",justifyContent:"center"}}>
              {FACTIONS.map((f,i) => (
                <div key={f.id} style={{width:8,height:8,borderRadius:"50%",background:f.accent,
                  animation:`pulse 0.8s ease ${i*0.15}s infinite`}} />
              ))}
            </div>
            <p style={{color:"#444",fontSize:"0.82rem",fontStyle:"italic",margin:0}}>
              The Soul King decides your fate...
            </p>
          </div>
        )}

        {/* Result Card */}
        {r && !rolling && (
          <div style={{animation:"fadeUp 0.4s ease"}}>

            {/* Faction Banner */}
            <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1rem",padding:"0.75rem 1.2rem",
              background:`${r.faction.color}18`,border:`1px solid ${r.faction.color}44`,
              justifyContent:"space-between",flexWrap:"wrap"}}>
              <div style={{display:"flex",alignItems:"center",gap:"0.75rem"}}>
                <span style={{fontSize:"1.5rem",color:r.faction.accent}}>{r.faction.icon}</span>
                <div>
                  <div style={{fontSize:"0.6rem",letterSpacing:"0.3em",color:"#555",textTransform:"uppercase"}}>Randomly Assigned Faction</div>
                  <div style={{fontSize:"1.1rem",color:r.faction.accent,fontWeight:600}}>{r.faction.name} · {r.faction.subtitle}</div>
                </div>
              </div>
              <div style={{display:"flex",gap:"0.5rem",alignItems:"center",flexWrap:"wrap"}}>
                <span style={{fontSize:"0.68rem",padding:"0.2rem 0.65rem",background:`${r.faction.color}22`,color:r.faction.accent,border:`1px solid ${r.faction.color}44`}}>
                  {r.tier}
                </span>
                <span style={{fontSize:"0.68rem",padding:"0.2rem 0.65rem",background:"rgba(255,255,255,0.04)",color:"#888",border:"1px solid rgba(255,255,255,0.08)"}}>
                  {r.releaseType === "both" ? "Full & Partial" : r.releaseType === "full" ? "Full Release" : "Partial Only"}
                </span>
                <button onClick={handleReroll}
                  style={{fontSize:"0.68rem",padding:"0.25rem 0.9rem",background:"transparent",
                    border:`1px solid ${r.faction.color}55`,color:r.faction.accent+"99",
                    cursor:"pointer",fontFamily:"inherit",letterSpacing:"0.15em",textTransform:"uppercase",transition:"all 0.2s"}}
                  onMouseEnter={e=>e.target.style.background=`${r.faction.color}22`}
                  onMouseLeave={e=>e.target.style.background="transparent"}>
                  Re-roll All
                </button>
              </div>
            </div>

            {/* Main Card */}
            <div style={{border:`1px solid ${r.faction.color}55`,background:"rgba(5,5,7,0.98)",
              boxShadow:`0 0 50px ${r.faction.color}18`}}>

              {/* Card Header */}
              <div style={{padding:"1.4rem 1.6rem",background:`linear-gradient(135deg,${r.faction.color}20 0%,transparent 55%)`,
                borderBottom:`1px solid ${r.faction.color}33`}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:"0.75rem"}}>
                  <div>
                    <div style={{fontSize:"0.57rem",letterSpacing:"0.35em",color:"#444",textTransform:"uppercase",marginBottom:"0.2rem"}}>
                      {r.faction.name} · {selectedClass?.name} · {r.meta.aspect || r.meta.schrift || r.meta.fullbring || r.meta.doll}
                    </div>
                    <h2 style={{margin:0,fontSize:"1.8rem",fontWeight:400,color:"#ddd5c5"}}>{r.charName}</h2>
                    <p style={{margin:"0.25rem 0 0",fontSize:"0.78rem",color:"#555",fontStyle:"italic"}}>
                      {r.meta.tier ? `${r.tier} · ${r.meta.theme || r.meta.aspect}` : r.meta.theme}
                    </p>
                  </div>
                  <div style={{display:"flex",flexWrap:"wrap",gap:"0.4rem"}}>
                    {[["HP",r.stats.hp],["AC",r.stats.ac],["Speed",`${r.stats.speed}ft`],["DC",r.stats.dc],[`${terms.attack}/day`,r.stats.attackUses],["Release/day",r.stats.releaseUses]].map(([l,v])=>(
                      <Stat key={l} label={l} value={v} accent={r.faction.accent} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div style={{display:"flex",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
                {tabs.map(({key,label})=>(
                  <button key={key} onClick={()=>setTab(key)}
                    style={{flex:1,padding:"0.65rem 0.25rem",border:"none",
                      borderBottom: tab===key ? `2px solid ${r.faction.accent}` : "2px solid transparent",
                      background: tab===key ? `${r.faction.color}18` : "transparent",
                      color: tab===key ? r.faction.accent : "#444",
                      cursor:"pointer",fontFamily:"inherit",fontSize:"0.68rem",
                      letterSpacing:"0.12em",textTransform:"uppercase",transition:"all 0.18s"}}>
                    {label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div style={{padding:"1.4rem 1.6rem"}}>

                {/* Main release */}
                {tab === "main" && (
                  <div style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
                    {(r.releaseType==="full"||r.releaseType==="both") && (
                      <div>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.55rem"}}>
                          <span style={{fontSize:"0.58rem",letterSpacing:"0.3em",color:"#555",textTransform:"uppercase"}}>
                            {terms.full} · {r.stats.releaseUses}×/day
                          </span>
                          <Tag label="Transform" />
                        </div>
                        <div style={{background:`${r.faction.color}12`,border:`1px solid ${r.faction.color}40`,padding:"1rem 1.2rem"}}>
                          <p style={{margin:0,fontSize:"0.97rem",lineHeight:1.8,color:"#d8d0c0"}}>{r.mainPower}</p>
                        </div>
                      </div>
                    )}
                    {(r.releaseType==="partial"||r.releaseType==="both") && (
                      <div>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.55rem"}}>
                          <span style={{fontSize:"0.58rem",letterSpacing:"0.3em",color:"#555",textTransform:"uppercase"}}>{terms.partial}</span>
                          <Tag label="Active" />
                        </div>
                        <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.07)",padding:"1rem 1.2rem"}}>
                          <p style={{margin:0,fontSize:"0.9rem",lineHeight:1.8,color:"#b0a898"}}>{r.partial}</p>
                        </div>
                      </div>
                    )}
                    <p style={{margin:"0.1rem 0 0",fontSize:"0.7rem",color:"#3a3a3a",fontStyle:"italic"}}>
                      Bonus action to release. Duration: 1 minute. Concentration not required.
                    </p>
                  </div>
                )}

                {/* Attack */}
                {tab === "attack" && (
                  <div>
                    <div style={{fontSize:"0.58rem",letterSpacing:"0.3em",color:"#555",textTransform:"uppercase",marginBottom:"0.7rem"}}>
                      {terms.attack} · {r.stats.attackUses}×/day
                    </div>
                    <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.07)",padding:"1.1rem 1.3rem"}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"0.5rem",marginBottom:"0.65rem"}}>
                        <h3 style={{margin:0,fontSize:"1.2rem",fontWeight:400,color:r.faction.accent}}>{r.attack.name}</h3>
                        <div style={{display:"flex",gap:"0.4rem",flexWrap:"wrap"}}>
                          {[`${r.attack.dmg} ${r.attack.type}`,`Range ${r.attack.range}`,`Save ${r.attack.save}`].map(t=>(
                            <span key={t} style={{fontSize:"0.66rem",background:"rgba(255,255,255,0.04)",
                              padding:"0.15rem 0.5rem",color:"#777",border:"1px solid rgba(255,255,255,0.07)"}}>{t}</span>
                          ))}
                        </div>
                      </div>
                      <p style={{margin:0,color:"#888",lineHeight:1.65,fontSize:"0.88rem"}}>
                        Action to fire. Targets make {r.attack.save} or take full damage (half on save).
                      </p>
                    </div>
                  </div>
                )}

                {/* Abilities */}
                {tab === "abilities" && (
                  <div style={{display:"flex",flexDirection:"column",gap:"0.7rem"}}>
                    <div style={{fontSize:"0.58rem",letterSpacing:"0.3em",color:"#555",textTransform:"uppercase",marginBottom:"0.1rem"}}>Passive & Active Abilities</div>
                    {r.abilities.map((ab,i)=>(
                      <div key={i} style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.06)",padding:"0.8rem 1rem"}}>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.3rem",gap:"0.5rem",flexWrap:"wrap"}}>
                          <h4 style={{margin:0,fontSize:"0.92rem",color:"#d0c8b8",fontWeight:600}}>{ab.name}</h4>
                          <Tag label={ab.type} />
                        </div>
                        <p style={{margin:0,fontSize:"0.84rem",color:"#777",lineHeight:1.6}}>{ab.effect}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Traits */}
                {tab === "traits" && (
                  <div style={{display:"flex",flexDirection:"column",gap:"0.7rem"}}>
                    <div style={{fontSize:"0.58rem",letterSpacing:"0.3em",color:"#555",textTransform:"uppercase",marginBottom:"0.1rem"}}>Unique Traits</div>
                    {r.traits.map((tr,i)=>(
                      <div key={i} style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.06)",padding:"0.8rem 1rem"}}>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.3rem",gap:"0.5rem",flexWrap:"wrap"}}>
                          <h4 style={{margin:0,fontSize:"0.92rem",color:"#d0c8b8",fontWeight:600}}>{tr.name}</h4>
                          <Tag label={tr.type} />
                        </div>
                        <p style={{margin:0,fontSize:"0.84rem",color:"#777",lineHeight:1.6}}>{tr.effect}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Bottom reroll hint */}
            <p style={{textAlign:"center",marginTop:"1.25rem",fontSize:"0.7rem",color:"#333",fontStyle:"italic"}}>
              Click any class again to generate a new fate · Each roll may give a different faction, tier, and powers
            </p>
          </div>
        )}

        {!r && !rolling && (
          <p style={{textAlign:"center",color:"#2a2a2a",fontSize:"0.82rem",fontStyle:"italic",marginTop:"1rem"}}>
            Select a class above to begin
          </p>
        )}

        <p style={{textAlign:"center",marginTop:"3rem",fontSize:"0.62rem",color:"#1e1e1e",letterSpacing:"0.2em"}}>
          BLEACH · POWER CODEX · DND 5E HOMEBREW · ALL FACTIONS
        </p>
      </div>
    </div>
  );
}
