# TEST488 — use the full CBM filename

The previous normal exporter used 12 filename characters plus ".sid" in the 16-byte CBM directory field. TEST488 stores up to 16 filename characters with no extension, keeping deterministic collision suffixes within the same limit and preserving original order, PRG type, SID bytes and normal duration injection. The launcher and PLAYMAP names remain unchanged. The special LUKHASH path uses the frozen 12 + ".sid" policy and remains byte-identical.

No native code change. The exact TEST485 player copies the 16 directory bytes, uses the length-delimited name for initial KERNAL SETNAM and a NUL-terminated name for Krill prefetch. Its extension check concerns disk images, not SID identification; the PSID header is used to identify content. Native renderer draws all 16 positions.

`node tests/test488-export.cjs` exercises the actual Gallefoss collection (Balanced Mix still 100 all-fade SID, STANDARD still 259 in three disks), unique long-name collision resolution, original payloads/PLAYMAP, UCTUMI content and byte-identical LUKHASH. The TEST488 Gallefoss D81 fixture uses 185s test durations instead of database lengths; it is not the final timed export. Set SPOTYSID_FIXTURE_OUT to a local output path to create the private fixture.

`python tests/test488-native-names.py <decoded TEST485 RAM> <TEST488 D81>` tests actual 6502 directory filename parsing, KERNAL SETNAM name and length, Krill NUL-terminated handoff, and 16-column rendering using the 100 fixture names (17 use all 16 positions). Mocked directory/IEC handoffs and limited banking model, not an actual drive/VICE playback test.

Rico confirmed PASS for the TEST488 D81 on December 27, 2026. Approved for all ordinary D81 exports (single disk, Balanced Mix 100, STANDARD multidisk ZIP); online and local checkout use the same builder via the root index.html. D64 remains preflight-only; LUKHASH TEST479 is frozen. No native MASTER change.
