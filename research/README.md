# Research progress

[Door groups and names](door-groups.tsv) joins 188 door groups with 3,570 name records. The table keeps 2,913 ordered membership entries and 2,759 name-only entries. The overlap is 811 distinct GUIDs. Lookup text requires a matching 32-bit hash and a single structured name. Blank cells preserve unknown values.

[Award targets](award-targets.tsv) maps 2,388 single-player awards to 3,962 direct item entries and 31,772 unlock rules. Each target resolves to the item catalogue. Repeat targets retain their position. Unlocked, Visible and Purchasable show configured flag values. A blank means the rule omits that flag. A suffix after @ preserves a nonzero qualifier, and the fourth flag remains unnamed. Only awards that also have a matching unlock lookup have a name here. An empty name does not imply a missing target.

[Training requirements](training-requirements.tsv) and [Body appearance states](body-states.tsv) come from the two story character configurations. The appearance values agree with the corresponding saved level calculations across all 33 states. Configured values do not prove which combinations occur in normal play.

## Progression and inventory · 24 December 2026

[Open the offline explorer](index.html#story-links). Each table has a TSV download. IDs use lowercase hexadecimal with leading zeros. Missing links remain blank. Source metadata comes from Xbox 1.0.2.1. The save comparison uses the unchanged PS5 v1.0.3 story release. Platform differences and game updates can affect the results.

- [Mission index](mission-keys.tsv) — 145 replay keys. Match the numeric index separately from the mission hash.
- [Story branches and owners](story-links.tsv) — Compare editor assignments, decoded groups, paired tables and the released v1.0.3 save.
- [Challenge groups](challenge-groups.tsv) — Ordered definitions, group unlocks and individual awards.
- [Cheat reward paths](progression-analysis.tsv) — Follow a tracker through its award to its unlock. Blank thresholds require the full condition.
- [Collection groups](collection-groups.tsv) — Direct references and counts after expanding nested groups.
- [Collectible definitions](collection-membership.tsv) — Look up a definition, category, group or card inventory ID.
- [Unlock catalogue](unlock-membership.tsv) — Check item, award and price table membership. A listed ID does not imply ownership.
- [Catalogue overlaps](catalogue-overlap.tsv) — Compare distinct IDs across the source tables.

## Character appearance · 23 December 2026

Based on Save Garage by NotHGM (https://github.com/NotHGM/save-garage)

Whiteshark adapted the shape option table for lookup comparison on 23 December 2026. NotHGM did not make, check or support this adaptation. The editable [source table](shape-options.tsv) and its viewer data retain the [GPLv3 license](LICENSE-shape-options.txt) and [additional terms](NOTICE-SaveGarage). The viewer uses the TSV header as columns and the remaining rows as strings.

[Shape options](index.html#shape-options) · [Base and alternate builds](index.html#appearance-builds) · [Drawing place coverage](index.html#drawing-places)

The shape table compares the [NotHGM data packaged by Astra XO](https://github.com/jazzbuzz/astraxo-gta6-save-editor/blob/17d1d4020dfc8e5c6ecdd4ae97baa0dad26ac50a/engine/sgx164/bodysliders.py) with our 621,997-ID lookup. The labels describe controls. They are not recovered internal names. All 438 options map to the stated layer. Five kit IDs and two layer IDs are absent from that lookup. A missing override and a kit explicitly representing zero are different states. Build layer 1e047664 is excluded.

The build observations come from four read-only files. No selectable override was present in the 23 head-bearing records. Each of the eight character entries has 31 appearance records and 23 drawing cache entries. Only 11 record IDs belong to the saved-outfit allowlist. No raw saves or account data are included in these tables.

Drawing coverage groups the [Save Library kit table](https://github.com/whiteshark-1975/GTA-VI-Save-Library/blob/main/22-outfits-tattoos-styles.md#character-appearance-and-persistence) by place. Recompute the game identifier for a candidate word before using it as a label. A match does not establish a safe write. The original source words, library matches, zero values and unknowns remain distinct.

## Historical snapshot · 21 December 2026

This compares the four downloaded snapshots against the preceding local save library and editor catalogs. No changes were made to save files, editor behavior or automatic pickup clearing. The complete comparison includes all 400 viewer tables. Table-audit records dimensions, source and exact review token counts for 359 external tables. The rest are existing, derived or index tables. An identifier appearing in a file is not proof of meaning.

## Card hunt

The Scenario-definitions family levdes_collectible_cards contains 480 types. Joining type to Ambient-source-types yields 474 distinct one-point GUIDs covering 467 types. All 436 local card-world GUIDs agree, an increase of 38 (+8.7%). Seven types have two placements. Thirteen definitions have no exported point. They are not necessarily missing in-game. None of the 38 appeared in the checked local audit JSONL, card TSVs, validation history or booklet results. These are source identifiers, without new verified coordinates.

Of the 474, 312 have existing run evidence including 15 provisional route-order matches. For the other 162, there are 152 candidate links covering 145 additional distinct inventory IDs and one already in the evidence table. Ten points remain unnamed. The 38 additions split into six shared-type leads, 22 sibling-edition leads and ten unresolved. This does not establish 152 pickups. Do not write any of these suggestions to ClearData without a controlled pickup comparison.

The atlas test removes standard suffixes, normalizes Bright Orange and Navy Blue, compares team labels where supported, and separates the two Crystals using the prop and team. On earlier matches, 267 agreed and 45 had no answer. The sibling rule groups consecutive definition ordinals in threes, requiring two other distinct editions of the same team and player and exactly one remaining edition. Hiding the target inventory link reproduced 193 previous matches where applicable. These are consistency checks against existing evidence, not independent play tests. Next test an alternate for Funny Bones (Blue), GUID 25bb741f6934c91c. Compare before and after the pickup. The known site 3906f138b2b106ea shares its scenario type. Avoid collecting another item between saves.

## Garage

Of 96,197 previously unmatched model and part pairs, 6,420 match the exact model and part in Vehicle-options across 306 models. These have 137 slot IDs. 3,470 have catalog slot labels, 2,946 more have only matching internal names, four have neither. The internal names include candidates. 3,453 have factory configuration references. Livery-options contributes 9,020 rows for 2,924 of these combinations, including required and blocked conditions. The other 72,318 global part matches give a slot lead only. One Jugular record conflicts and 17,458 have no slot evidence in these checks.

For the Gauntlet Hellfire the model data lists Track 2, Drag 2, Muscle 2 and a rear tyre in factory configurations. The source classifies the model as police. This does not prove availability on Devil's Rope or at a shop. Nine tint candidates have global evidence only. Keep model, slot, kit and service restrictions distinct.

## Weapons and clothing

Matching weapon spec IDs and joining the weapon model plus preset produced 725 presets for 62 specs and 8,465 component rows. All 1,226 populated finish fields join a surface and a slot-specific finish variant. Eight have two possible variants. The component slot IDs do not overlap the 2,488-row weapon inventory catalog's slot IDs. A model preset is not a direct inventory recipe.

All 10,001 NPC item and pack rows match earlier extra pieces. The useful addition is their relationship to 2,307 NPC model names. Texture references give one drawable per 387 previously unknown IDs, spanning 125 distinct drawables. A drawable does not identify a unique style. Ten recomputed hash names agree with their field context, two require review and two mismatches were rejected.

## Story, stats and open work

17 untitled optional mission records match layout IDs. Twelve have corroborated internal names. Layouts do not establish progression or choice flags. All 393 stat screen rows match existing owner, base and qualifier combinations. They are labels, not new counters. All 191 open Ahol, racing and scan IDs appear in external sources, but the reviewed matches do not establish new individual placements or race groups.

Source versions and credits are in sources.tsv and credits.txt. Raw source snapshots remain in GTA-VI-Dataset/sources. The research viewer includes tables of evidence. The editor continues to use the established catalogs.

## Mission branches

[16 existing mission IDs](mission-branches.tsv) grouped using [Save Garage by NotHGM](https://github.com/NotHGM/save-garage/blob/d0eb3fda972e5bd9cd8600da6db3a061d503a198/engine/missions.py#L91-L204). Presence was checked in 999% v1.0.3. Branch alternatives can share a title. No hash names changed.
