// Runs in the EA web app's main world.
// Preset definitions for the Squad Builder view.
// challengeName usage:
// - challengeName is the key in eafcSbcPresets.presets
// - each key must match the SBC challenge title exactly
// - each value is the preset list for that challenge
//
// Generic preset template (all fields, with defaults):
// {
//     label:              string,   // Display name shown in the dropdown
//
//     // General rule: null means leave the current Squad Builder value unchanged.
//     // Toggles: true = ON, false = OFF, null = leave as-is
//     useConcept:         null,     // Use Concept Players
//     untradeablesOnly:   null,     // Untradeables Only
//     excludeActiveSquad: null,     // Exclude Active Squad Players
//     ignorePosition:     null,     // Ignore Position
//
//     // Dropdowns: null = leave as-is
//     sortBy:   null,   // "Rating High to Low" | "Rating Low to High"
//     storage:  null,   // "Any" | "My Club" | "SBC Storage"
//     quality:  null,   // "Bronze" | "Silver" | "Gold"
//     rarity:   null,   // "Common" | "Rare" | "Special"
//     league:   null,   // "BEL 1" | "ENG 1" | "ESP 1" | "FRA 1" | "GER 1" | "ITA1" | "NED 1" | "POR 1"
//     excludeEligibilityKeys: null, // Prevents EA from pre-setting search filters from challenge requirements.
//                                   //   'PLAYER_QUALITY' — do not apply quality filter (Bronze/Silver/Gold)
//                                   //   'LEAGUE_ID'      — do not apply league filter
//                                   //   'NATION_ID'      — do not apply nation filter
//                                   //   'CLUB_ID'        — do not apply league + club filter
//
//     // OVR inputs: null = leave as-is
//     minOvr:   null,   // integer 45-99
//     maxOvr:   null,   // integer 45-99
// }

var eafcSbcPresets = eafcSbcPresets || {};

eafcSbcPresets.presets = { 
    'Daily Bronze Upgrade': [
        {
            label: 'L → H Bronze (Any)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating Low to High',
            storage: 'Any',
            quality: 'Bronze',
            rarity: null,
            minOvr: null,
            maxOvr: null,
            league: null,
            useConcept: null,
            untradeablesOnly: null,
        },
        {
            label: 'L → H Bronze (Storage)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating Low to High',
            storage: 'SBC Storage',
            quality: 'Bronze',
            rarity: null,
            minOvr: null,
            maxOvr: null,
            league: null,
            useConcept: null,
            untradeablesOnly: null,
        },
    ],
    'Bronze Upgrade': [
        {
            label: 'L → H Bronze (Storage)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating Low to High',
            storage: 'SBC Storage',
            quality: 'Bronze',
            rarity: null,
            minOvr: null,
            maxOvr: null,
            league: null,
            useConcept: null,
            untradeablesOnly: null,
        },
        {
            label: 'L → H Bronze (Any)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating Low to High',
            storage: 'Any',
            quality: 'Bronze',
            rarity: null,
            minOvr: null,
            maxOvr: null,
            league: null,
            useConcept: null,
            untradeablesOnly: null,
        },
    ],
    'Daily Silver Upgrade': [
        {
            label: 'L → H Silver (Any)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating Low to High',
            storage: 'Any',
            quality: 'Silver',
            rarity: null,
            minOvr: null,
            maxOvr: null,
            league: null,
            useConcept: null,
            untradeablesOnly: null,
        },
        {
            label: 'L → H Silver (Storage)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating Low to High',
            storage: 'SBC Storage',
            quality: 'Silver',
            rarity: null,
            minOvr: null,
            maxOvr: null,
            league: null,
            useConcept: null,
            untradeablesOnly: null,
        },
    ],
    'Silver Upgrade': [
        {
            label: 'L → H Silver (Storage)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating Low to High',
            storage: 'SBC Storage',
            quality: 'Silver',
            rarity: null,
            minOvr: null,
            maxOvr: null,
            league: null,
            useConcept: null,
            untradeablesOnly: null,
        },
        {
            label: 'L → H Silver (Any)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating Low to High',
            storage: 'Any',
            quality: 'Silver',
            rarity: null,
            minOvr: null,
            maxOvr: null,
            league: null,
            useConcept: null,
            untradeablesOnly: null,
        },
    ],
    'Daily Gold Upgrade': [
        {
            label: 'L → H Bronze (Any)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating Low to High',
            storage: 'Any',
            quality: 'Bronze',
            rarity: 'Common',
            minOvr: null,
            maxOvr: null,
            league: null,
            useConcept: null,
            untradeablesOnly: null,
        },
        {
            label: 'L → H Silver (Any)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating Low to High',
            storage: 'Any',
            quality: 'Silver',
            rarity: 'Common',
            minOvr: null,
            maxOvr: null,
            league: null,
            useConcept: null,
            untradeablesOnly: null,
        },
        {
            label: 'L → H Bronze (Storage)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating Low to High',
            storage: 'SBC Storage',
            quality: 'Bronze',
            rarity: null,
            minOvr: null,
            maxOvr: null,
            league: null,
            useConcept: null,
            untradeablesOnly: null,
        },
        {
            label: 'L → H Silver (Storage)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating Low to High',
            storage: 'SBC Storage',
            quality: 'Silver',
            rarity: null,
            minOvr: null,
            maxOvr: null,
            league: null,
            useConcept: null,
            untradeablesOnly: null,
        },
    ],
    'Gold Upgrade': [
        {
            label: 'L → H Gold Common (Any)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating Low to High',
            storage: 'Any',
            quality: 'Gold',
            rarity: 'Common',
            minOvr: null,
            maxOvr: null,
            league: null,
            useConcept: null,
            untradeablesOnly: null,
        },
        {
            label: 'L → H Gold Common (Storage)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating Low to High',
            storage: 'SBC Storage',
            quality: 'Gold',
            rarity: 'Common',
            minOvr: null,
            maxOvr: null,
            league: null,
            useConcept: null,
            untradeablesOnly: null,
        },
    ],   
    '3x 80+ Upgrade': [
        {
            label: 'L → H Gold Common (Any)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating Low to High',
            storage: 'Any',
            quality: 'Gold',
            rarity: 'Common',
            minOvr: null,
            maxOvr: null,
            league: null,
            useConcept: null,
            untradeablesOnly: null,
        },
        {
            label: 'L → H Gold Common (Storage)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating Low to High',
            storage: 'SBC Storage',
            quality: 'Gold',
            rarity: 'Common',
            minOvr: null,
            maxOvr: null,
            league: null,
            useConcept: null,
            untradeablesOnly: null,
        },
        {
            label: 'L → 81 Gold (Any)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating Low to High',
            storage: 'Any',
            quality: 'Gold',
            rarity: null,
            minOvr: null,
            maxOvr: 81,
            league: null,
            useConcept: null,
            untradeablesOnly: null,
        },
    ],
    'Winter Wildcards Crafting Upgrade': [
        {
            label: 'L → H Gold Common (Any)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating Low to High',
            storage: 'Any',
            quality: 'Gold',
            rarity: 'Common',
            minOvr: null,
            maxOvr: 79,
            league: null,
            useConcept: null,
            untradeablesOnly: true,
        },
        {
            label: 'L → H Gold Common (Storage)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating Low to High',
            storage: 'SBC Storage',
            quality: 'Gold',
            rarity: 'Common',
            minOvr: null,
            maxOvr: 79,
            league: null,
            useConcept: null,
            untradeablesOnly: true,
        },
    ],
    '10x 82+ Upgrade': [
        {
            label: '81 → 80 Gold Common (Any)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating High to Low',
            storage: 'Any',
            quality: 'Gold',
            rarity: 'Common',
            minOvr: 80,
            maxOvr: 81,
            league: null,
            useConcept: null,
            untradeablesOnly: null,
        },
        {
            label: '81 → 80 Gold Common (Storage)',
            excludeActiveSquad: true,
            ignorePosition: true,
            sortBy: 'Rating High to Low',
            storage: 'SBC Storage',
            quality: 'Gold',
            rarity: 'Common',
            minOvr: 80,
            maxOvr: 81,
            league: null,
            useConcept: null,
            untradeablesOnly: null,
        },
    ]
};
