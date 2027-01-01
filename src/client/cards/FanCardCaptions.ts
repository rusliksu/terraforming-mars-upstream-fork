import {CardName} from '@/common/cards/CardName';
import {GameModule} from '@/common/cards/GameModule';

type Captions = {
  /** Omit only requirements or rules already printed elsewhere on the face. */
  description?: string;
  repeatedRequirement?: string;
  action?: string;
  effect?: string;
  points?: string;
  /** Separate captions for cards with multiple abilities or inline explanations. */
  notes?: Readonly<Record<string, string>>;
  /** The long description includes the entire ability in different words. */
  completeDescription?: true;
};

// Name and edition must both match. Unspecified text keeps the card's original wording.
export const fanCardCaptions: Partial<Record<GameModule, Partial<Record<CardName, Captions>>>> = {
  community: {
    [CardName.VALUABLE_GASES]: {description: 'Gain 6 M€. Play a Venus card from hand and put 4 floaters on it.'},
    [CardName.EXECUTIVE_ORDER]: {
      description: 'Draw 4 global events. Make 1 current and discard the rest. Place 2 delegates in any party and gain 10 M€.',
    },
    [CardName.STAKEHOLDERS]: {description: 'Gain 14 M€. Reveal until you find 2 events. Keep both and discard the rest.'},
    [CardName.ENERGY_BEAM]: {description: 'Lower M€ production 1 step and raise energy and heat production 2 steps each.'},
    [CardName.ABANDONED_STEEL_FORGE]: {description: 'Gain 9 steel. Reveal until you find 2 Building cards. Keep both and discard the rest.'},
    [CardName.THARSIS_PROTOTYPE_CITY]: {description: 'Place a city without placement bonuses. Raise M€ and energy production 1 step each.'},
    [CardName.GROUNDWATER_MOHOLE]: {description: 'Place an ocean on a steel bonus. Raise steel production 1 step and gain 3 heat.'},
    [CardName.NEW_MARS_RESEARCH_FACILITY]: {description: 'Draw 6 cards. Keep as many as you like and gain 3 M€ per card discarded.'},
    [CardName.TERRAIN_ACQUISITION]: {description: 'Draw 3 Building cards. Only you may place tiles on the marked spaces.'},
  },
  ares: {
    [CardName.BIOENGINEERING_ENCLOSURE]: {
      action: 'Action: Move 1 animal from this card to another card.',
      description: 'Add 2 animals here. Opponents cannot remove animals from here.',
    },
    [CardName.ECOLOGICAL_SURVEY]: {
      effect: 'Effect: If a placement gives you plants, animals or microbes, gain 1 more of each type received.',
      description: '',
    },
    [CardName.GEOLOGICAL_SURVEY]: {
      effect: 'Effect: If a placement on Mars gives you steel, titanium or heat, gain 1 more of each type received.',
      description: '',
    },
    [CardName.MARKETING_EXPERTS]: {effect: 'Effect: Gain 1 M€ whenever someone takes an adjacency bonus from your tile.'},
    [CardName.OCEAN_SANCTUARY]: {
      points: '1 VP per animal here.',
      description: 'Cover an ocean with this tile. Add 1 animal here. Its adjacency bonus is 1 animal.',
    },
  },
  moon: {
    [CardName.MARE_NECTARIS_MINE]: {
      description: 'Spend 1 titanium. Mine the reserved space. Raise mining rate and steel production 1 step each.',
    },
    [CardName.MARE_NUBIUM_MINE]: {
      description: 'Spend 1 titanium. Mine the reserved space. Raise mining rate and titanium production 1 step each.',
    },
    [CardName.MARE_IMBRIUM_MINE]: {
      description: 'Spend 1 titanium. Mine the reserved space. Raise mining rate, steel and titanium production 1 step each.',
    },
    [CardName.MARE_SERENITATIS_MINE]: {
      description: 'Spend 2 titanium and 1 steel. Mine the reserved space and lay a road next to it. Raise both rates and both metal productions 1 step.',
    },
    [CardName.HABITAT_14]: {
      description: 'Spend 1 titanium. Lower energy and M€ production 1 step each. Place a lunar habitat and raise the habitat rate 1 step.',
    },
    [CardName.GEODESIC_TENTS]: {
      description: 'Spend 1 titanium. Lower energy production 1 and raise plant production 1. Place a lunar habitat and raise the habitat rate 1 step.',
    },
    [CardName.SPHERE_HABITATS]: {description: 'Spend 1 titanium to place a lunar habitat and raise the habitat rate 1 step.'},
    [CardName.THE_WOMB]: {
      description: 'Spend 2 titanium. Lower energy production 2 and raise M€ production 4. Place a lunar habitat and raise the habitat rate 1 step.',
    },
    [CardName.TYCHO_ROAD_NETWORK]: {description: 'Spend 1 steel. Place a lunar road and raise logistics and M€ production 1 step each.'},
    [CardName.ARISTARCHUS_ROAD_NETWORK]: {description: 'Spend 2 steel. Place a lunar road. Raise logistics 1 step and M€ production 2 steps.'},
    [CardName.SINUS_IRIDUM_ROAD_NETWORK]: {
      description: 'Spend 1 steel. Place a lunar road and raise logistics 1 step. Lower energy production 1 and raise M€ production 3.',
    },
    [CardName.MOMENTUM_VIRIUM_HABITAT]: {
      description: 'Spend 1 titanium. Place a habitat on the reserved space and raise the habitat rate 1. Raise heat production 2 and M€ production 3.',
    },
    [CardName.LUNA_TRADE_STATION]: {
      action: 'Action: Gain 2 M€ per lunar habitat.',
      description: 'Spend 2 titanium to place this tile on its reserved space.',
    },
    [CardName.LUNA_MINING_HUB]: {
      repeatedRequirement: 'Requires a mining rate of 5 or higher.',
      notes: {
        'Spend 1 steel and 1 titanium and raise your steel and titanium production 1 step.': 'Spend 1 steel and 1 titanium. Raise production of each by 1.',
        'Place this tile on The Moon and raise the mining rate 1 step.': 'Place this tile on the Moon. Raise mining 1 step.',
      },
      points: '2 VP per adjacent mine.',
    },
    [CardName.LUNA_TRAIN_STATION]: {
      description: 'Spend 2 steel. Raise M€ production 4. Place this tile on the Moon and raise logistics 1. Score 2 VP per adjacent road.',
    },
    [CardName.COLONIST_SHUTTLES]: {description: 'Spend 1 titanium. Raise the habitat rate 1 step and gain 2 M€ per lunar habitat.'},
    [CardName.LUNAR_DUST_PROCESSING_PLANT]: {effect: 'Effect: You spend no steel on lunar roads.'},
    [CardName.DEEP_LUNAR_MINING]: {description: 'Spend 1 titanium. Raise titanium production 2 and the mining rate 1.'},
    [CardName.ANCIENT_SHIPYARDS]: {action: 'Action: Steal up to 2 M€ from each player. Add 1 cube here.', points: '−1 VP per resource here.'},
    [CardName.LUNA_RESORT]: {
      description: 'Spend 2 titanium. Lower energy production 1 and raise M€ production 3. Raise the habitat rate 1 step.',
    },
    [CardName.LUNAR_OBSERVATION_POST]: {action: 'Action: Add 1 data to any card.', description: 'Pay 1 titanium. Score 1 VP per 3 data here.'},
    [CardName.PRIDE_OF_THE_EARTH_ARKSHIP]: {
      action: 'Action: Add 1 science here per 5 Science tags you have.',
      description: 'Spend 2 titanium. Score 1 VP per science resource here.',
    },
    [CardName.IRON_EXTRACTION_CENTER]: {description: 'Spend 1 titanium. Raise steel production 1 per 2 steps of the mining rate.'},
    [CardName.TITANIUM_EXTRACTION_CENTER]: {description: 'Spend 2 titanium. Raise titanium production 1 per 2 steps of the mining rate.'},
    [CardName.ARCHIMEDES_HYDROPONICS_STATION]: {description: 'Lower energy and M€ production 1 step each. Raise plant production 2 steps.'},
    [CardName.STEEL_MARKET_MONOPOLISTS]: {
      action: 'Action: Buy 2 steel for 3 M€ or sell 1 steel for 3 M€. Make up to 3 trades in one direction.',
      description: '',
    },
    [CardName.TITANIUM_MARKET_MONOPOLISTS]: {
      action: 'Action: Buy 1 titanium for 2 M€ or sell 1 for 4 M€. Make up to 4 trades in one direction.',
      description: '',
    },
    [CardName.LUNA_STAGING_STATION]: {description: 'Spend 1 titanium to raise logistics 2 steps.'},
    [CardName.NEW_COLONY_PLANNING_INITIAITIVES]: {description: 'Raise the habitat rate 1 step.'},
    [CardName.AI_CONTROLLED_MINE_NETWORK]: {description: 'Raise the logistic rate 1 step.'},
    [CardName.LUNAR_TRADE_FLEET]: {description: 'Raise M€ production and the logistic rate 1 step each.'},
    [CardName.SUBTERRANEAN_HABITATS]: {effect: 'Effect: Each lunar habitat you build costs 1 titanium less.'},
    [CardName.IMPROVED_MOON_CONCRETE]: {effect: 'Effect: Each lunar mine you build costs 1 titanium less.'},
    [CardName.MOONCRATE_BLOCK_FACTORY]: {effect: 'Effect: Pay 4 M€ less for each lunar standard project.', description: ''},
    [CardName.MICROSINGULARITY_PLANT]: {description: 'Raise your energy production 2 steps.'},
    [CardName.LUNAR_SECURITY_STATIONS]: {
      notes: {
        'Opponents may not remove your': 'Protected from opponents',
      },
      description: 'Raise logistics 1 step. Steel, titanium and their production are protected.',
    },
    [CardName.HYPERSENSITIVE_SILICON_CHIP_FACTORY]: {description: 'Spend 2 titanium to raise M€ production 4 steps.'},
    [CardName.DARKSIDE_INCUBATION_PLANT]: {
      action: 'Action: Add 1 microbe here or trade 2 for 1 step of habitation.',
      description: 'Spend 1 titanium. Score 1 VP per 2 microbes here.',
    },
    [CardName.WATER_TREATMENT_COMPLEX]: {description: 'Spend 1 titanium to raise the habitat rate 2 steps.'},
    [CardName.HE3_FUSION_PLANT]: {description: 'Raise energy production 1 step per mine on the Moon.'},
    [CardName.REVOLTING_COLONISTS]: {description: 'Each player pays 3 M€ per lunar habitat they own.'},
    [CardName.COSMIC_RADIATION]: {description: 'Each player pays 4 M€ per lunar mine they own.'},
    [CardName.OFF_WORLD_CITY_LIVING]: {
      points: '1 VP per 3 cities in play.',
      description: 'Raise M€ production 1 step per city outside Mars. Raise the habitat rate 1 step.',
    },
    [CardName.ROAD_PIRACY]: {description: 'Steal up to 6 steel or 4 titanium from one or more opponents.'},
    [CardName.LUNAR_MINE_URBANIZATION]: {
      description: 'Raise M€ production and habitation 1 step. Replace your mine with this tile, ignoring placement rules. Gain placement bonuses. It counts as a mine and a habitat. Mining stays unchanged.',
    },
    [CardName.THORIUM_RUSH]: {description: 'Place a habitat, mine and road on the Moon. Raise all 3 lunar rates 1 step.'},
    [CardName.HE3_PRODUCTION_QUOTAS]: {description: 'For each mine on the Moon, pay 1 steel and gain 4 heat. Raise the mining rate 1 step.'},
    [CardName.LUNA_CONFERENCE]: {description: 'Gain 2 M€ for each road and each habitat on the Moon.'},
    [CardName.WE_GROW_AS_ONE]: {description: 'Advance every colony track 1 step, plus 1 more on each tile where you have a colony.'},
    [CardName.MOONCRATE_CONVOYS_TO_MARS]: {description: 'Raise logistics 1 step. Each player may sell steel for 3 M€ each.'},
    [CardName.HOSTILE_TAKEOVER]: {
      description: 'Mark an opponent’s habitat and mine. They also count as yours. Raise your M€ production 2 steps.',
    },
    [CardName.DARKSIDE_MINING_SYNDICATE]: {
      description: 'Raise titanium production 2 steps, or just 1 if mining is at least 2. Then raise mining 1 step.',
    },
    [CardName.LUNA_ARCHIVES]: {
      action: 'Action: Add 1 science here per Moon tag you have.',
      effect: 'Effect: When playing a Moon tag, you may spend science here as 1 M€ each.',
    },
    [CardName.LUNA_SENATE]: {description: 'Raise M€ production 1 step per Moon tag your opponents have.'},
    [CardName.LUNA_POLITICAL_INSTITUTE]: {description: ''},
    [CardName.COPERNICUS_TOWER]: {
      repeatedRequirement: 'Requires you have 2 titanium production.',
      action: 'Action: Add 1 science here or spend 1 here to gain 1 TR.',
    },
    [CardName.SMALL_DUTY_ROVERS]: {description: 'Spend 1 titanium. Raise logistics 1 step. Gain 1 M€ for each lunar habitat, mine and road.'},
    [CardName.LUNAR_INDUSTRY_COMPLEX]: {
      description: 'Spend 2 titanium. Place a lunar mine and raise mining 1 step. Raise steel, titanium and heat production 1 step each and energy production 2 steps.',
    },
    [CardName.DARKSIDE_OBSERVATORY]: {action: 'Action: Add 1 science to any card worth less than 2 VP per science, or 2 data to any card.'},
    [CardName.ROVER_DRIVERS_UNION]: {description: 'Raise logistics 1 step, then raise M€ production 1 step per level of logistics.'},
    [CardName.LTF_PRIVILEGES]: {effect: 'Effect: Pay no extra steel or titanium when playing Moon tags.'},
    [CardName.PROCESSOR_FACTORY]: {action: 'Action: Pay 1 steel to add 2 data to any card.'},
    [CardName.RUST_EATING_BACTERIA]: {action: 'Action: Pay 1 steel to add 2 microbes here.'},
    [CardName.MOON_TETHER]: {description: ''},
    [CardName.CRESCENT_RESEARCH_ASSOCIATION]: {
      effect: 'Effect: Each Moon tag you play costs 1 M€ less per Moon tag you have.',
      points: '1 VP per 3 Moon tags you have.',
    },
    [CardName.FIRST_LUNAR_SETTLEMENT]: {description: 'Place a lunar habitat. Raise habitation and M€ production 1 step each.'},
    [CardName.CORE_MINE]: {description: 'Place a lunar mine. Raise mining and titanium production 1 step each.'},
    [CardName.MINING_COMPLEX]: {description: 'Place a mine and an adjacent road on the Moon. Raise mining and logistics 1 step each. Pay 7 M€.'},
  },
  starwars: {
    [CardName.CLONE_TROOPERS]: {
      notes: {
        '(Action: Add one Clone Trooper to this card OR remove one Clone Trooper from this card to steal one standard resource from any player.)': '(Action: Add 1 Clone Trooper here or spend 1 here to steal 1 standard resource from any player.)',
      },
      repeatedRequirement: 'Requires 6 ocean tiles.',
      points: '1 VP per Clone Trooper here.',
    },
    [CardName.CLOUD_CITY]: {description: 'Raise Venus 1 step. Add 2 floaters to any card.'},
    [CardName.FOREST_MOON]: {description: 'Lower any player\'s energy production 2 steps. Add 1 animal to any card.'},
  },
  underworld: {
    [CardName.GEOLOGIST_TEAM]: {effect: 'Effect: Gain 1 TR whenever any player identifies a token showing an ocean.'},
    [CardName.UNDERGROUND_RAILWAY]: {description: 'Lower energy production 1 step. Gain 1 TR per 4 underground tokens you own.'},
    [CardName.GAIA_CITY]: {
      description: 'Lower energy production 1 step and raise plant production 2 steps. Place a city on your unreserved excavation site, ignoring other placement rules.',
    },
    [CardName.NIGHTCLUBS]: {description: 'Gain 1 corruption and raise M€ production 2 steps.'},
    [CardName.RECKLESS_DETONATION]: {description: 'Excavate 1 token. Remove up to 3 steel or 2 titanium from any player.'},
    [CardName.FABRICATED_SCANDAL]: {
      description: 'Gain 1 corruption. All tied for highest TR lose 1 TR. Then all tied for lowest gain 1 TR if possible.',
    },
    [CardName.LABOR_TRAFFICKING]: {
      effect: 'Effect: Each generation, pay 6 M€ less for your first standard project, excluding Sell Patents.',
      description: '',
    },
    [CardName.SUBTERRANEAN_SEA]: {description: 'Place an ocean on your excavation site outside the areas reserved for oceans.'},
    [CardName.MAN_MADE_VOLCANO]: {
      notes: {
        'Increase your energy production 2 steps and your heat production 4 steps.': 'Raise energy production 2 steps and heat production 4 steps.',
        'Place this special tile on a NON-RESERVED space that has your excavation marker.': 'Place this tile on an unreserved space with your excavation marker.',
      },
    },
    [CardName.UNDERGROUND_AMUSEMENT_PARK]: {description: 'Raise your M€ production 1 step.'},
    [CardName.CASINO]: {description: 'Gain 1 corruption and raise M€ production 4 steps.'},
    [CardName.MICROPROBING_TECHNOLOGY]: {description: 'Gain 3 plants. Identify 2 underground tokens and claim 1 of them.'},
    [CardName.SEARCH_FOR_LIFE_UNDERGROUND]: {
      action: 'Action: Pay 1 M€ to identify a token. If it shows any microbes, add 1 science here.',
      points: '3 VP if there is at least 1 science here.',
      description: '',
    },
    [CardName.GEOTHERMAL_NETWORK]: {description: 'Raise heat production 3 steps.'},
    [CardName.GLOBAL_AUDIT]: {
      description: 'Count crime tags, including events. Players with the fewest gain 1 TR if possible. Those with none gain 1 more TR.',
    },
    [CardName.CAVE_CITY]: {
      description: 'Raise steel production 1 step. Place a city on an unreserved space with your excavation marker, ignoring other placement rules.',
    },
    [CardName.UNDERGROUND_SMUGGLING_RING]: {description: 'Gain 1 corruption and 2 of the same standard resource.'},
    [CardName.DEEPMINING]: {description: 'Excavate a steel or titanium token anywhere. Raise production of that metal 1 step.'},
    [CardName.ORBITAL_LASER_DRILL]: {description: 'Excavate 2 underground tokens anywhere on the board.'},
    [CardName.GREY_MARKET_EXPLOITATION]: {
      action: 'Action: Pay 1 M€ for 1 standard resource or 1 corruption for 3 of the same standard resource.',
      description: '',
    },
    [CardName.FRIENDS_IN_HIGH_PLACES]: {effect: 'Effect: Pay 1 M€ less for each card you play.', description: 'Gain 1 corruption.'},
    [CardName.MICROGRAVIMETRY]: {action: 'Action: Pay 2 energy to identify 3 tokens, then claim 1 of them.'},
    [CardName.STEM_FIELD_SUBSIDIES]: {
      effect: 'Effect: Add 1 data here per science tag you play, including this one.',
      action: 'Action: Spend 2 data here to identify 3 tokens and claim 1 of them.',
    },
    [CardName.TITAN_MANUFACTURING_COLONY]: {
      effect: 'Effect: Add 1 tool here per Jovian tag you play, including this one.',
      action: 'Action: Spend 1 tool here to excavate 1 underground token.',
    },
    [CardName.MINING_MARKET_INSIDER]: {
      effect: 'Effect: Add 1 data here each time any player identifies one or more tokens at once.',
      action: 'Action: Spend 4 data here to draw 1 card.',
    },
    [CardName.SERVER_SABOTAGE]: {description: 'Gain 1 corruption and draw 1 card. Remove all underground tokens.'},
    [CardName.SPACE_WARGAMES]: {
      action: 'Action: Pay 1 titanium for 2 fighters here or spend 6 here to go first next generation.',
      points: '1 VP for each of your Jovian tags.',
      description: 'Start with 4 fighters here.',
    },
    [CardName.PRIVATE_MILITARY_CONTRACTOR]: {
      effect: 'Effect: Fighters here can replace corruption only to block an opponent’s attack.',
      action: 'Action: Pay 1 titanium to add 1 fighter here.',
      description: 'Add 1 fighter here.',
    },
    [CardName.SPACE_PRIVATEERS]: {
      effect: 'Effect: Add 1 fighter per crime tag you play, including this one.',
      action: 'Action: Steal up to 1 M€ per fighter here from each opponent. Lose 1 fighter per opponent who blocks.',
      notes: {
        'DO NOT USE FOR SOLO': 'Not for solo games.',
      },
      description: '',
    },
    [CardName.PERSONAL_SPACECRUISER]: {action: 'Action: Pay 1 energy to gain 2 M€ per corruption you have.'},
    [CardName.HYPERSPACE_DRIVE_PROTOTYPE]: {
      description: 'Add 1 fighter and 1 science to your cards. If you have no card for the fighter, gain 1 titanium instead. For unplaceable science, gain 1 TR instead.',
    },
    [CardName.STAR_VEGAS]: {
      description: 'Place a city on a space reserved for another space city. Gain 2 corruption. Raise M€ production 1 step per city in play.',
    },
    [CardName.PRIVATE_RESORTS]: {description: 'Lower heat production 1 step and raise M€ production 3 steps. Gain 1 corruption.'},
    [CardName.EARTHQUAKE_MACHINE]: {
      action: 'Action: Pay 1 energy to excavate 1 token.',
      notes: {
        'Requires 2 science tags. Decrease any plant production 1 step.': 'Lower any player\'s plant production 1 step.',
      },
    },
    [CardName.MICRO_GEODESICS]: {
      action: 'Action: Spend 1 microbe from any card and discard 1 of your claimed tokens to gain 3 plants.',
      description: 'Excavate 1 token and add 1 microbe here.',
    },
    [CardName.NEUTRINOGRAPH]: {description: 'Identify 7 underground tokens and claim 3 of them.'},
    [CardName.ARTESIAN_AQUIFER]: {description: 'Excavate a token on any ocean reserve, then place an ocean there if possible.'},
    [CardName.CORPORATE_THEFT]: {
      action: 'Action: Pay 5 M€ to steal any 1 resource from an opponent. You may place a stolen card resource on a suitable card.',
      notes: {
        'DOES NOT WORK IN SOLO GAMES': 'No solo play.',
      },
      description: '',
    },
    [CardName.UNDERGROUND_RESEARCH_CENTER]: {
      description: 'Excavate 1 token. Choose any tag except Wild or Clone, then draw a card with that tag.',
    },
    [CardName.MONOPOLY]: {
      action: 'Action: Spend 1 corruption to raise any of your production tracks 1 step.',
      description: 'Steal up to 2 of one chosen standard resource from each opponent.',
    },
    [CardName.STAGED_PROTESTS]: {description: 'Gain 1 corruption. Milestones and awards cost 8 M€ more for the rest of this generation.'},
    [CardName.UNDERGROUND_HABITAT]: {description: 'Excavate 1 token, raise plant production 1 step and add 1 animal to another card.'},
    [CardName.NANOFOUNDRY]: {description: 'Lower energy production 5 steps. Draw 1 card per power tag you have, including this one.'},
    [CardName.VOLTAIC_METALLURGY]: {
      action: 'Action: Exchange steel for titanium one for one, up to 1 steel per power tag you have.',
      description: '',
    },
    [CardName.PUBLIC_SPACELINE]: {description: 'This card has 2 tags each of Earth, Jupiter, Venus and Mars.'},
    [CardName.MARTIAN_EXPRESS]: {
      effect: 'Effect: Any resource you could add to any card can go here instead and becomes a ware.',
      action: 'Action: Sell all wares here for 1 M€ each.',
      description: '',
    },
    [CardName.EXPEDITION_VEHICLES]: {effect: 'Effect: Draw 1 card when you place a tile with no neighbors on Mars or in space.'},
    [CardName.CUT_THROAT_BUDGETING]: {description: 'Raise M€, steel and energy production 1 step each.'},
    [CardName.RESEARCH_DEVELOPMENT_HUB]: {
      effect: 'Effect: At the end of production, add 1 data here per opponent with at least 7 cards in hand.',
      description: '1 VP per 3 data on this card.',
    },
    [CardName.INVESTIGATIVE_JOURNALISM]: {
      action: 'Action: Pay 5 M€ and remove 1 corruption from a more corrupt opponent. Add 1 journalism here.',
      description: 'Lower M€ production 1 step. Score 1 VP per journalism here.',
    },
    [CardName.WHALES]: {
      effect: 'Effect: If you would place an ocean when 9 are already in play, add 1 animal here.',
      description: '1 VP for each animal here.',
    },
    [CardName.GUERILLA_ECOLOGISTS]: {description: 'Spend 4 plants to place greenery, ignoring adjacency rules.'},
    [CardName.THIOLAVA_VENTS]: {
      effect: 'Effect: Add 1 microbe each time you raise heat production, including now.',
      description: 'Raise heat production 2 steps. Score 1 VP per 3 microbes here.',
    },
    [CardName.RACKETEERING]: {description: 'Raise M€ production 1 step per crime tag you have, including events and this card.'},
    [CardName.GAS_TRUST]: {description: 'Gain 1 corruption and 3 heat per crime tag you have, including events and this card.'},
    [CardName.BIOBATTERIES]: {
      description: 'Raise energy production 1 step. Gain 1 energy per microbe tag and add 1 microbe to another card per power tag. Count your tags, including these.',
    },
    [CardName.EXPORT_CONVOY]: {description: 'Pay 4 plants or spend 3 microbes or 2 animals from your cards. Gain 20 M€ and 1 corruption.'},
    [CardName.EXPLOITATION_OF_VENUS]: {effect: 'Effect: Any player who raises Venus gains 2 M€ per step.'},
    [CardName.DEEP_FOUNDATIONS]: {
      action: 'Action: Pay 20 M€ (steel allowed). Choose a legal city site on Mars. Excavate there if possible, then place the city.',
    },
    [CardName.HENKEI_GENETICS]: {
      action: 'Action: Pay 1 corruption to add 3 microbes each to up to 2 cards.',
      points: '1 VP for every 3 microbes here.',
      description: 'Start with 47 M€ and 1 corruption. First action: draw 2 microbe cards.',
    },
    [CardName.TUNNELING_OPERATION]: {description: 'Identify 1 token, then excavate 2. Raise steel production 2 steps.'},
    [CardName.GEOLOGICAL_EXPERTISE]: {description: 'Identify 4 tokens and claim 1 of them. Draw 2 science cards.'},
    [CardName.UNDERGROUND_SETTLEMENT]: {description: 'Place a city. Identify all adjacent underground tokens and claim 1 of them.'},
    [CardName.CENTRAL_RESERVOIR]: {description: 'Place an ocean outside the ocean reserves. Identify all adjacent tokens and claim 2 of them.'},
    [CardName.PROSPECTING]: {description: 'Pay 4 M€. Add a colony tile of your choice and place a colony on it.'},
    [CardName.CLOUD_VORTEX_OUTPOST]: {action: 'Action: Move 1 floater from this card to another card.'},
  },
};
