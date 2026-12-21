# Garage dataset comparison

This audit compares Kerosene’s vehicle extraction for build 1.0.2.1 with the local garage catalogs. The input tables are [models](../../lookup/tables/models.json), [parts](../../lookup/tables/parts.json), [slots](../../lookup/tables/slots.json), and [kits](../../lookup/tables/kits.json). Source comments say each model list pools item IDs across all presets of all its kits.

## Baselines

- All 327 source model keys matched exact JOAAT values in demo/studio_garagedata.py or save-library/engine/garagedata.py. Local model labels are from those catalogs.
- Modification matches expand the options and stock parts in demo/studio_garagemods.py and save-library/engine/garagemods.py. Exact part words and explicit part-word-to-item mappings count. Existing slot suffixes are shown only for these matches.
- Existing stock and recipe matches compare exact words in garagestock, garagevariants, garagelooks, standoutdata, and the library’s police parts table. Explicit child item IDs and direct part words have separate evidence labels. Recipes do not establish individually editable options.
- Existing labels combine both garage mod name maps, explicit item aliases, and demo/garage_part_names.py. Comparisons ignore whitespace and case. A different label can be a refinement, a format change, or a contradiction. Incoming names and types come from all-hashes.tsv and are shown separately from garage display labels.
- Source slot IDs compare to exact JOAAT values of local mod and inspection suffixes. The source model rows have no slot column. Candidate families use extracted labels or internal wording and do not assign a part to a slot.

## Results

| Scope | Model/item rows | Exact editor mod matches | Without an exact local model association |
| --- | ---: | ---: | ---: |
| All models | 128,853 | 15,958 | 96,197 |
| Gauntlet Hellfire | 708 | 97 | 439 |
| Gauntlet Custom (1969) | 459 | 93 | 220 |
| Tyres excluding lettering | 3,993 | 1 | 3,201 |
| Tyre lettering | 258 | 211 | 46 |
| Glass and tint | 2,735 | 30 | 1,986 |
| Glass trim and decals | 555 | 0 | 538 |

Another 16,698 relationships appear in local stock or recipe catalogs without an exact editable-slot match. Model/part gains contain 115,108 rows that lack an exact local model relationship or add a new or different label. Global part label gains contain 16,644 IDs. Slot labels retain all 196 definitions. Kit and preset references expand 365 kit rows to 3,378 observations, including kits with no listed preset. Shared parts may recur across models.

The Hellfire’s candidates include Tyre Track 2 (0x8f161808), Tread 7 (0x8725995c), and the rear window assignment for Tint 2 (0x082dc138). It has 23 tyre entries and 10 glass/tint entries without an exact local model association. The Custom has six and zero respectively. Damaged Hood 1 (0x35102e20) clarifies an existing exact Custom option previously labelled Bonnet 001. The Hellfire’s 0x041746ac shows why source labels need review. The source calls it Chassis Respray 68, while the verified local suffix and existing label identify satin black brake caliper paint.

The source splits rear tyres, sidewalls, tread, grip, and tyre removal into their own definitions. The local editor already recognizes the base tyre slot for inspection and tyre lettering for modification. The source likewise provides individual front and rear window assignments, tint layouts and channels 1–3. Factory Window Tint is already an inspection suffix. Cosmetic tint, window damage, and existing saved bulletproof glass are separate records.

## Limits

These relationships can improve naming, search, and triage for save verification. The dataset provides neither individual part-to-preset mappings nor validated install recipes. Membership across a model’s kits does not establish ordinary shop options, entitlement, compatible paired components, saved slot rows, or safe writes. Some candidates are damage states, overlays, shared setup parts, or configuration-only words. Existing placement rules and edit guards take precedence. No saves, editor modules, or shared library files were changed.
