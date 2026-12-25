# Change history

## 2026-12-25 - Nested mission loadout reference

LO_BIL_CONFR_GIORGIO_BASE uses LO_MISSION_DEFAULT_PISTOL_NO_EQUIP (34c4b39f) inside WeaponPreset with zero ammo. The named loadout lists WEAPONPRESET_PISTOL_POLYMER_STANDARD (25df60b3), a typed Klose K17 preset. Runtime expansion of the nested name is unverified. Keep it separate from loadouts that reference an actual preset directly. The five other unresolved IDs and names appear only in loadouts.meta among retained metadata. No corresponding definition is available.

## 2026-12-25 - Drone launch hubs and route identities

Each of 14 act_drn launch hub labels reduces to an exact Stats owner. Every matching drn route token supplies one of the letters A, B and C. This gives a unique catalogue crosswalk for all 42 routes. For example, act_drn_dai labels Dalton Island while act_drn_di labels Draper Island.

## 2026-12-25 - World event unlock identities

Applying the same UUID derivation to the 4,454 indexed records explains all 1,489 distinct members of UnlockedWorldEvents in 43 snapshots. There are 687 independently hashed internal names and 136 distinct entries with catalogue labels. Other records keep their type and stable identity. No duplicate members were observed. The smallest sample has 49 entries and the largest has 1,268. These counts are observations, not a limit or a progress total.

## 2026-12-25 - Verified activity identity bridge

The first 64-bit lane of MurmurHash3 x64 128 over each little-endian UUID identifies all 125 ContentIds observed in the pool records of 43 saves. Only 109 were previously catalogued. Of 57 typed activity aliases, several share the same identifier. A direct text or integer search misses the derived relationship.

## 2026-12-25 - Story and activity identifiers

A 24-byte entry starts with a 16-byte little-endian identifier followed by the four-byte ID and type. The main table identifies 4,412 entries across 26 repeated types. Adjacent runs contribute 42 more including 28 real estate entries. All 4,454 identifiers are distinct. 341 match other retained resources, including all 293 noninteractive events. One apparent aftermath ID (440d2da0) belongs to a run of eight-byte pairs and was excluded. The 1,739 indexed pairs are separate.

## 2026-12-25 - Typed inventory and saved unlock evidence

The 4,076 LSCH documents contain 2,837,534 parsed structure records. Of 3,801,737 hash fields compared with inventory and saved unlock IDs, 20,702 occurrences matched. Grouping by document, structure, field and ID yields 12,600 relationships for 8,258 distinct IDs across 183 documents. This scan overlaps the earlier four-family comparison.

## 2026-12-25 - Street racing result aliases

The 27 ten-result groups resolve to 18 distinct UUID and offset pairs. All 355 numeric operands match the signed or unsigned decimal text hash. Each block uses one additive offset across ten tokens. The tenth token e7ff26da is unnamed. These groups describe runtime results. Do not equate group count with races.

## 2026-12-25 - Weapon locations and component evidence

30 item nodes reference 28 actual gun specifications across 24 named shop labels. These associations appear with scene position records. They do not prove that the weapon is for sale, fitted or unlocked. The other 85 weapon references are state identifiers.

## 2026-12-25 - Wardrobe shop references

69 item nodes reference 63 distinct garments at nine named shops. Require a unique clothing shop label in the document and an exact catalogue ID. Forty references use the item attribute and 29 use attribute 45194460. They describe location associations only. Two additional garment state IDs and five tattoo state IDs are separate from shop items. Ownership is determined by the inventory of the loaded save.

## 2026-12-25 - Base-spec option and dependency checks

The consolidated spec table contains 478,315 relationships. There are 51,787 additional verified slot relationships from directly linked modsets on 266 base models, covering 368 distinct mods. These require the same mod in every applicable variant, one unconditional enabled path, an exact slot with existing editor support and a catalogue-confirmed engine item. Preserve separate spec-level conditions. The 48,899 stitching relationships describe 237 colours reused on multiple models.

## 2026-12-25 - Direct vehicle construction and compatibility evidence

The 1,941 0DRP payloads contain 367 unique specs and 3,879 explicit presets after matching both copies of every definition. All 184 prior standout constructions reproduce the same ordered parts after status and tracker exclusions. The engine stock child builder matches the wear and trunk tuples of all 184, including the 56 empty tuples.

## 2026-12-25 - Active content tags and typed references

The 43 snapshots contain 10,265 active rows for 781 identifiers. Of those, 437 have a matching unambiguous lookup and the two metadata fields always equal zero. Six unnamed tags vary between snapshots. Preserve all unrecognized metadata. There are no duplicate tag IDs within an observed list.

## 2026-12-25 - World prop and watch pickup evidence

The prop definitions match 535 saved models. Following GuidData.ClearIndex yields 682 world GUIDs with 724 model and position combinations. 25 GUIDs have multiple combinations. Never infer a unique template from one observation of those GUIDs.

## 2026-12-25 - Native shop colours and encoded clothing groups

The shop swatch definitions match 5,636 existing editor items. 5,252 have a nontransparent primary value. Read packed colour from the low bytes in red, green, blue order. Red ff1b3dc2 yields #c23d1b and Blue Glossy ffcc9769 yields #6997cc. Never turn a transparent primary into a black chip. Textures and material tints can change the rendered result.

## 2026-12-25 - Persistent character death records

The PersChars section (56e4cf96) holds DeathInfos (24447d1b). All 18 distinct observed character IDs match named definitions among 3,689 persistent characters. The 43-snapshot review found 194 entries, including repeated checkpoints. The observed entry has d8469403 wrapping the character ID in $data and 1f9173b0 set to true. Remove the entry to clear recorded membership. A false row was never observed.

## 2026-12-25 - Weapon slot evidence and outstanding part IDs

All 619 observed pairs of specification and runtime slot map to one inventory slot each. The same mapping gives 45 catalogue items a candidate destination. These 45 have no item representation in the current engine. A slot alone does not establish an ownership record, capacity, part dependencies or a valid equip operation. Capture an acquired and fitted example before adding writes.

## 2026-12-25 - Vehicle handling and model-set evidence

The four model-set families contain 3,505 sets and 7,039 model rows. Among 816 unambiguous preset-to-model links, 198 match prior standout labels and 618 establish only the associated model. A further 25 unique recipe links identify one model each.

## 2026-12-25 - Player body shapes from kit settings

The game defines 486 shape kits in 38 groups. This includes nine Jason RPG choices, eleven Lucia RPG choices and 466 generic entries in 36 groups. 432 of 438 IDs from the earlier external table match. Keep distinct choices with the same weight. Avoid interpreting the suffix on a kit name as a percentage.

## 2026-12-25 - Typed weapon specifications and part sets

The retained OpenSix weaponinfo files contain 112 primary definitions and 168 specifications. The 96 recognized editor specifications are a subset. The primary type is 454c2e3b and the specification type is bc92474a. Field 43ab621f lists component references. Preset field 8be4f909 lists individual items. The direct specification field replaces proximity as evidence for matching references. Of 1,081 links, 268 agree with previous adjacent pairs and 813 extend the table. Six previously unresolved references remain unresolved.

## 2026-12-25 - Vehicle style and part associations

The 324 model groups in compressedRecipeTints.meta have 3,739 combinations and 1,762 distinct secondary names. Matching both the lowercase model ID and secondary name ID to the model and brand columns in the livery rules gives 2,009 rows across 90 models and 307 names. This is a new relationship between previously known names, not a discovery of new hashes.

## 2026-12-25 - OpenSix valuables and bag contexts

OpenSix loot tables contain 1,962 entry references. Twelve additional valuables match type 5 entries and the Pocket slot dfb35a06 with a catalogue limit of ten. Eleven have labels. Keep the two Fuego Necklace IDs separate. The twelfth uses the generic description of special jewelry 011. None of the twelve appeared in the 43 snapshots. Inventory edits need in-game verification and do not imply a world pickup, mission change or a watch collection flag.

## 2026-12-25 - Named interior points from OpenSix

LocationNameLookups.meta contains 5,073 entries including 2,280 interior points. Grouping by label ID and exact XYZ gives 1,653 sites, 1,137 with English labels. A display name does not uniquely identify a site. Multiple points may be above each other. Preserve height and the entity references for research.

## 2026-12-25 - Vehicle performance maps from OpenSix

The XML root CVehiclePerformanceMaps supplies 285 stock model records with ten parameters per model. The two retained files are VehiclePerformanceData_nonWater.meta and VehiclePerformanceData_water.meta. All 251 non-water IDs match the stock rating table. The 34 water IDs add performance data where that table has none. 275 IDs match the picker. Keep catalogue-only models separate.

## 2026-12-25 - Wardrobe budget eligibility

Verified 4,529 of 4,635 clothing prices against their conditional rows. Existing price tables already contain all the required values.

## 2026-12-25 - Distinguish character schedules and house repairs

Across 43 snapshots, each repair marker agreed with its paired flow tag and interaction record. The punching bag has a distinct triplet (af1d92ea, e0cd1902, 5d7be327). It appears in 25 files. Nine of the 34 files marked house complete lack it. Avoid adding the bag from house completion alone.

## 2026-12-25 - Podcast playback and saved displays

The same 20 episode IDs appear in six series in each of 43 distinct readable snapshots. Normalize signed podcast and episode identifiers to unsigned 32-bit values for lookup only. The table aggregates 860 observations. Series names are mapped. Episode numbers describe order within the save, without a verified episode title.

## 2026-12-25 - Separate tutorial visibility and exhaustion

Across 43 snapshots, all 257 nonzero tutorial IDs have names and 232 have English prompts. There are 95 distinct unlock IDs and 230 exhaustion IDs.

## 2026-12-25 - Saved messages and phone layouts

Compared 129 SIM rows and 33,120 populated message records across 43 distinct files. English labels cover 2,383 IDs. The other 73 retain their identifiers. All 97 nonzero recent chats matched a unique thread in their own file.

## 2026-12-25 - House repairs and conditional prices

Ten active tags compared across 14 checkpoints and the reference save. Matched 23,036 modifier links across 22,962 distinct items to unique base costs by tier and currency. All 74 dual links retain both IDs. No final charge or activation state is inferred.

## 2026-12-25 - Phone inventory

Matched nine character-specific inventory entries to their actual phone containers and slots. The sample includes related checkpoints and modified saves.

## 2026-12-25 - Standout garage links

Matched 233 model and preset pairs. Of 102 matching vehicle rows, one lacked a discovery entry. The sample includes related checkpoints and modified saves.

## 2026-12-25 - Phone case evidence

Matched 21 additional Lucia case designs to a single save. Jason’s extra designs remain catalogue-only.

## 2026-12-25 - Safehouse stock

Matched 343 rows under the shared safehouse container. Isolated 39 items seen only in a modified example. The sample includes related checkpoints and modified saves.

## 2026-12-25 - Optional pocket items

Matched catalogue quantities and individual pocket records for 45 items across both owners. The sample includes related checkpoints and modified saves.

## 2026-12-25 - Unlock observations

Ten additional rows appeared, 181 previously constant targets varied and 98 others showed additional values. The sample includes related checkpoints and modified saves.

## 2026-12-25 - Tool inventory coverage

Expanded the same tool table to 25 saves. Both characters have examples for 23 of the 24 catalogue entries. The sample includes related checkpoints and modified saves.

## 2026-12-25 - Phone settings

Recorded 75 SIM rows as 12 combinations of app flags, ringtone and theme. The sample includes related checkpoints and modified saves.

## 2026-12-25 - Top Fun payment records

Added the 14 venue-specific payment pairs and separate numbered pair to the existing payment table. All 15 enable awards include the same Top Fun recipient. Only the numbered pair explicitly clears its opposite flag.

## 2026-12-25 - Item templates

Indexed 493 templates with composite contents or populated slot defaults. All 2,780 template and item lookup pairs reproduce their IDs. Slot references remain distinct from item IDs. Empty default slots and single-item self references are excluded from the component count.

## 2026-12-25 - Availability by editor area

Mapped the 585 comparison rows to editor areas and documented which actions affect inventory, individual bits or paired records. The original observation columns remain unchanged.

## 2026-12-25 - Salon labels

Matched three blank availability labels by exact item ID against the engine’s English item names. The 585 entries now have 568 display labels. Internal lookups and observed save values are unchanged.

## 2026-12-25 - Award contents

Reconciled every direct item by award, position and item ID. Preserved 689 nested entries to depth four. All 4,651 item lookups reproduce their IDs. Quantities are recorded before any award modifiers.

## 2026-12-25 - Bank recipients

Matched ten payment pairs to enable and paid awards. Six recipient items have shared inventory examples across the 19 snapshots. Three further definitions lack saved examples.

## 2026-12-25 - Availability evidence

Cross-referenced all 585 varying targets of three-bit availability rules against 19 snapshots. The sample includes related checkpoints and modified saves. Values describe individual flags, not proof of purchase or story access.

## 2026-12-25 - Award history by character

Expanded the nine shared awards to 49 by comparing the three availability bits separately from the low bit and matching each character independently. Twelve histories occurred for Lucia only, ten for Jason only and 27 for both. Related and modified saves are included.

## 2026-12-25 - Paired awards

Matched nine unlock awards with exactly one record per character when enabled and none when disabled. The sample includes related checkpoints and modified saves.

## 2026-12-25 - Savings interest

Linked the six balance conditions for the savings interest award to their modifiers. The seventh modifier has no balance range.

## 2026-12-25 - Phone cases

Matched 44 case definitions to the phone case slot. Both defaults occur in saves. The other 42 are catalogue entries with base prices.

## 2026-12-25 - Tool inventory evidence

Matched 15 of 24 tool definitions to actual inventory entries across 19 saves. Catalogue quantities are separate from observed row counts.

## 2026-12-25 - Social post captions

Matched 1,954 post names to their English caption IDs using the _caption suffix. All 60 newly matched snippets include one unambiguous English result each.

## 2026-12-25 - Indexed IDs

Matched 18,988 nonzero references to 3,774 distinct ID pairs. Of these, 1,347 have matching lookups, 88 have only a 32-bit name and 2,339 have no name on either side.

## 2026-12-25 - Vehicle part names

Added bumper_front and unknownmod to research lookup. Confirmed wing and suspension alongside four existing spellings. Preserved original hashmap entries.

## 2026-12-25 - Hunting prices

Joined 156 hunting items to 65 species. The count and cash for each of the 54 species with sales in the reference admit at least one combination of these values.

## 2026-12-25 - Stats groups

Indexed 335 groups with 3,837 explicit entries. Separate selection rules, display labels and verified internal names. The 651 shop locations include 35 handled under Robberies.

## 2026-12-25 - Stats groups

Indexed the 335 group definitions by their exact member order. The 651 shop locations include 35 handled under Robberies.

## 2026-12-25 - Body armour

Linked four armour awards to the eight character-specific vest IDs and base prices. Added the missing Lucia Earthy Green classification.

## 2026-12-25 - Catalogue prices

Matched 23,985 cash prices within a single tier. All 28 known weapon shop prices agree. An absent price is never interpreted as free.

## 2026-12-24 - Completion groups

Separated the flamingo category from the two playlist groups and their seven locations.

## 2026-12-24 - Salon polish

Matched 108 exact English nail labels. Eight other designs use model numbers.

## 2026-12-24 - Radio station records

Matched 14 hidden station names and Media Player separately from the 24 metadata rows. The Vault unlock is separate from the track list.

## 2026-12-24 - Barber choices

Separated the purchased ID, inventory override, worn kit and additional shades for each barber option.

## 2026-12-24 - Encounter families

Matched 173 family hashes to script names. Preserved 93 unnamed families without assigning speculative labels.

## 2026-12-24 - Tattoo designs

Matched 687 existing names and added 85 through the English catalogue. Derived 289 body areas from exact kit names.

## 2026-12-24 - Shop documents

Matched 215 typed references in business metadata to 189 catalogue items. Verified both range document IDs in the save.

## 2026-12-24 - Help unlocks

Matched 11 explicit Help unlock IDs and 30 text references. Kept the modded checkpoint separate.

## 2026-12-24 - Hair presets

Matched 37 wardrobe hair kits to named preset records. Component colours and beard kits are excluded.

## 2026-12-24 - Garment states

Mapped 726 clothing items to their state arrays, including 561 with non-default states. No cross-colour extrapolation.

## 2026-12-24 - Weapon reference index

Verified 268 adjacent reference and weapon ID pairs in 57 weapon files and 14 direct specifications across the complete loadout list.

## 2026-12-24 - Mission loadouts

Linked 28 distinct references to 18 weapon specifications across 80 entries. Preserve source offsets, mission restrictions, ammunition and character assignments.

## 2026-12-24 - Animal loot paths

Resolved all 186 roots including three derived names. Intermediate tables stay distinct from animal models.

## 2026-12-24 - Phone news

Resolved 294 published article IDs to English headlines including 43 additions and four expanded titles.

## 2026-12-24 - Stock vehicle ratings

Added eleven stock values per model and linked 234 models to exact base discovery groups.

## 2026-12-24 - Variant awards

Matched 130 dedicated base and kit grants. Verified prices on 28 store variants against both award and item offers. Linked means the engine has an ownership recipe that handles the award.

## 2026-12-24 - Animal study metadata

Matched 92 animal records by their exact progress IDs, including 29 explicit aliases and 78 study entries. Empty fields remain blank.

## 2026-12-24 - Slot quantities

Matched 76 positive pocket and 30 positive bag loot quantities by item and slot. The five higher pocket quantities are separate from the observed refill suggestions.

## 2026-12-24 - Item display names

Joined item text records at 50b297c8 to English by label ID in c9b8217d, type 506634683, list 33429e55. The item key must match e9806307. Require one English result and omit conflicting text and formatting codes. Of 22,412 records, 21,910 yielded one label of that type and 21,811 passed the plain text filter. Display text does not resolve an internal hash name.

## 2026-12-24 - Door records

Linked door groups and name records by complete GUID. Preserved unmatched entries and group order.

## 2026-12-24 - Award targets

Added a searchable cross-reference separating direct items from unlock rules. Includes all 2,388 award definitions.

## 2026-12-24 - Character progression

Added the 33 training requirements and 33 visual states to the offline browser with downloadable tables.

## 2026-12-24 - Hashmap

Skiller's 24 December hashmap contains 619,014 IDs. It adds 168 new IDs, covers five existing wardrobe IDs and adds 49 task display names. Ten additional local catalogue references bring the combined lookup to 622,175 IDs. All 548 alternate names are preserved.

## 2026-12-24 - Story, challenges and catalogue joins

Added eight searchable tables with 145 mission entries, 143 owner relationships, 212 grouped challenges, 62 cheat grants, 32 collection groups, 1,085 collectible definitions, 28,028 unlocks and a cross-table overlap summary. Prior candidate lists and aliases remain available.

## 2026-12-24 - Inventory research

- Added 12 inventory relationships from Genesis and 999% without adding or renaming hashes.


## Unreleased

- Added searchable appearance tables covering 438 selectable kits, 23 observed look records and 154 drawing place IDs. External associations stay separate from save observations and the shared name lookup.

- Matched scenario ordinal 222 to a measured pickup in the existing 474-point table. Updated the offline viewer and linked the current edition audit.

- Skiller’s third 23 December snapshot (0b4304954f34) contains 618,841 IDs. It adds 8,228 IDs, bringing the shared lookup to 621,997. All 548 alternate names are preserved.

- Skiller’s second 23 December snapshot (673cae63fb06) brings the lookup to 613,769 IDs. Its 610,613 entries add 4,612 new IDs, cover 20 formerly local-only IDs and fill 853 display names. All 548 alternate names are preserved.

- Added 18 verified card locations from Run 24 and the first cleanup booklet. The shared table now pairs 342 of 466 world records. The revisit confirmed Mario Rugama (Deep Red) beside the chair after the first ladder. Vanessa (Gold) remains unpaired because the recorded object was the safe.

- Skiller’s 23 December snapshot (8d6d7291b6a5) contains 605,981 IDs. The combined lookup grew from 607,826 to 609,157 IDs. Of the 1,645 changes, 1,331 are new IDs, 29 cover previously local-only IDs and 285 add display names to existing source entries. All 548 known alternate names remain available.

- Skiller’s 22 December snapshot (8a675f4826cf) has 604,621 rows. It adds 23,275 IDs, covers 3,804 existing local IDs, adds 2,130 display names and fills one internal name. The combined lookup has 607,826 IDs. Preserve 548 alternate names, including 65 new capitalization differences. Two new tutorial conflicts remain open. For 0x71666395 keep sustransactions and LuciaReleaseEarlyReminder. For 0x1e00987f keep opensafehousedronemode and PlayerSpottedByCCTV.

- Run 23 adds 12 card locations to the atlas and developer table, bringing the pool to 324 associations. Captain Krueks (Maroon) and Leroy Rook (Silver) remain in cleanup.

## 1.0.0 · Local baseline · 2026-12-21

Indexed four source snapshots, the offline viewers, Run 22 card evidence, the English text browser and Skiller’s 577,542 identifiers. Record source versions in catalog/sources.tsv.

## 2026-12-23 - Mission research

- Added a searchable comparison for 16 records outside the Preview 11 chapter index. Seven are present in 999% v1.0.3. The existing hash lookup is unchanged.
