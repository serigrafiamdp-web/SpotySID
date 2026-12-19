# TEST483 — FIRE in normal D81 exports

Rico confirmed FIRE PASS on 18 December 2026. New standard D81 exports (including Balanced Mix and multidisk ZIP) use the exact approved TEST483 PRG, 16,207 bytes, SHA-256 `61cbdc49e15647eb3c9549638bd7dfa1d8f3df10e6ae921fe6c8ded12415058a`. Both joystick ports support UP/DOWN and pure FIRE as native RETURN. TEST482 horizontal guard, IRQ, timer/fade, PMAP, profiles, SID content, order and capacity remain unchanged. The specialized LUKHASH TEST479 path, exact binary and filenames are unchanged.

Normal export filenames now use TEST483. The player still uses 64 disk blocks, so the existing 3,092 SID-block capacity and Balanced Mix adapter carry forward unchanged. Previous loaders and binaries preserved.

Validation: `node tests/test483-export.cjs` runs actual export functions in a mocked browser download environment, reproducing the exact 24-SID user-PASS TEST483 D81 (SHA-256 `15df29c1ae1f7ccc6641bc3f3c7fdd0d9fda147968f9a1f6425f262f198f2fde`), comparing extracted SID and PLAYMAP data to TEST482, rejecting a corrupted player, checking a two-disk ZIP, a full 100-SID/3,160-block disk, Balanced Mix and byte-identical LUKHASH D81. Physical hardware is not independently tested.

[Approved native master](https://github.com/serigrafiamdp-web/SIDPLAY64MIX/tree/MASTER-2026-12-18-TEST483). Rollback: revert this integration or restore TEST482 at commit `1c242ad2b5565a9f305283d9d29ed15b62b704af`.
