# TEST479 LUKHASH SPECIAL export

User VICE PASS: native TEST479, 12/13 LUKHASH PSIDs (2026-12-10). Only a D81 export whose playlist title is exactly LUKHASH (case-insensitive) uses the special path. SHA-256 allowlist of 12 exact SIDs; unknown/changed files and Dreams RSID excluded. Other playlist names, D64 preflight, TEST99 binary and regular multidisk allocation unchanged. Balanced mode for the special collection exports the same verified tracks (12 current entries, no artist balancing needed). The approved player is unmodified.

Reference native commit: 37448649dbfae2195c094567a3eabc4ae9c8dc65.
Native SHA256: ee2aaeb1ddf4abf2479099e763e9c499d36481d1904c31bf1b0abc74d1366b1d.
Reference disk SHA256: ef7ed9b994501e484be4faf0d39f932260c5d82c2e6d044ddbbf96465c64f258.
Actual generated disk: byte-for-byte identical to user-PASS reference using the community playlist and HVSC timings. Standard TEST99 D81 regression: byte-identical before/after for 7 ordinary-bank LUKHASH tracks; 460 synthetic entries verify unchanged normal multidisk allocation. Mutated SID, wrong player and collection-name gates checked. JS syntax checked. No browser or VICE execution of Pages performed here. Dreams remains pending, no universal compatibility widening.
