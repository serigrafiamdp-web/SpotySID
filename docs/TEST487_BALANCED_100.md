# TEST487 — restore Balanced Mix 100

TEST486 misinterpreted the desired Balanced Mix priority as an all-disks export. This correction restores the original one-D81, up-to-100-SID selection and original capacity limit of 3,092 SID blocks. STANDARD / ALL DISKS remains multidisk and retains all compatible tracks. For D81 Balanced Mix only, the selection algorithm exhausts fitting 8-second fade candidates before selecting any no-fade fallback; author round-robin operates within each tier and verified profiles precede candidates within an author's bucket. Original identity deduplication and D64 preflight selection are preserved.

The same TEST486 profile database (134 Gallefoss CPU profiles + 182 existing profiles) and exact TEST485 native binary are used. Special LUKHASH TEST479 is unchanged. No new music assets or player change.

Test `node tests/test487-export.cjs`: actual 529-entry G.R.GALLEFOSS playlist, 259 accepted and 134 fade profiles, Balanced Mix dialog exports exactly 100 fade-enabled SID in one D81; STANDARD dialog exports all 259 over three disks. Checks player bytes, PLAYMAP, original SID payloads, author balancing, capacity, duplicate filtering, UCTUMI unchanged and exact LUKHASH export. Fixture durations are 185 seconds; real browser exports use database lengths. Full VICE audio verification of the 134 new profiles remains pending.
