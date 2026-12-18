# TEST482 — Native joystick navigation in normal D81 exports

Rico confirmed TEST482 PASS in VICE on 18 December 2026, then approved promotion to the normal SpotySID exporter. The exact native binary is in `assets/sidplay64mix/test482/00player.prg` (16,188 bytes; SHA-256 `61b606a7865334b1ffefa34763383e66da42b366ca9d39fbda0ef9d5e2a5e787`). Source and approved baseline: [SIDPLAY64MIX TEST482](https://github.com/serigrafiamdp-web/SIDPLAY64MIX/tree/TEST482-JOYSTICK-GUARD).

All standard D81 exports, automatic multidisk and Balanced Mix use this exact fixed player. New normal disk/ZIP filenames use TEST482; LUKHASH retains its exact TEST479 binary, routing, hashes and historical filenames. Existing D64 preflight stays unchanged. No change to the TEST99 profile database, fade classifier, PMAP format, SID header time injection, playlist selection, order, MOS pin logic or SID payloads.

The launcher now uses 64 disk blocks rather than 63; four blocks reserved for maximum-size 812-byte PMAP. Ordinary D81 SID capacity is 3,092 blocks (was 3,093); special D81 and D64 limits unchanged. All active scripts have versioned URLs to avoid stale browser cache. The old JS files/PRG are retained for rollback.

## Verification

`node tests/test482-export.cjs` runs actual export functions under a mocked browser download environment. It checks SHA validation (mutated PRG rejected), 24 real UCTUMI profiles, byte-for-byte identity to the user-PASS TEST482 D81 (SHA-256 `4e3a6d6966d07adeaca3e96e381687f69208b28c10c972747be62a99eb897139`), unchanged extracted SID and map bytes, 2-disk ZIP, full 100-SID 3,160-block layout, Balanced Mix and preflight capacities, and byte-identical 12-track LUKHASH D81. Synthetic SIDs in the capacity test are not a playback compatibility test. Native VICE approval comes from Rico's TEST482 disk; browser and physical hardware not independently exercised.

Rollback: revert the integration commit, or use main predecessor `4c49894b736e5bd80e769203b411e759b9caacd0`. Historical export scripts and TEST99 files are unmodified.
