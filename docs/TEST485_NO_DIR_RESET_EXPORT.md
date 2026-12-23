# TEST485 — restore fades and disable directory reset (23 December 2026)

Normal SpotySID D81 exports now use TEST485, 16,215 bytes, SHA-256 `77aab2ce86b770febf63d2e2e42b8f59911f0d6ab9ddbb832a7684b7ccca5dde`. TEST481–483 had a resident joystick scanner overlapping the PMAP high-byte fade-address table. TEST484 relocated it to $4380–$43E2; TEST485 additionally disables the original SPACE reload ($CB19) and DELETE parent-directory route ($CB28). ENTER and FIRE remain the selected-song playback controls; an empty selection cannot trigger a directory reload.

64 player blocks, standard capacities, disk formats, PMAP generation, all SID data, classification, durations, Balanced Mix and multidisk logic unchanged. LUKHASH TEST479 remains on its original code, PRG and filenames. Earlier native binaries and web adapters retained. The new script URLs and filenames identify TEST485, preventing cached TEST483 from being selected after the updated page loads.

Validation: `node tests/test485-export.cjs` compares all files except the player to the exact previous UCTUMI test disk, validates the player integrity guard, multidisk ZIP, 100-SID full D81 capacity, Balanced Mix and byte-identical LUKHASH export. Native CPU regression runs 336 actual fade cases (84 UCTUMI tracks, manual/automatic midpoint/end), verifies SPACE/DELETE no-op and unchanged ENTER/FIRE/joystick behavior. Full VICE and physical C64 testing remain pending.

Source: https://github.com/serigrafiamdp-web/SIDPLAY64MIX/tree/TEST485-NO-DIR-RESET. Native frozen master is not changed pending VICE approval. SpotySID deployment requested explicitly by Rico. Do not use TEST483 as a long-term rollback: it has the known fade regression.
