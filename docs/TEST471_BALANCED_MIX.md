# TEST471 — Balanced Mix 100

## User-confirmed reference (November 30, 2026)

Rico confirmed the local TEST471 selection on the TEST461 A/B exporter using HOKUTO FORCE. Reference output: SPOTYSID_TEST461_HOKUTO_FORCE_PLAYER_A_VOL01_OF_01.d81. Audit: 100 PSIDs, 100 distinct files, 41 normalized credited-author buckets, maximum 4 songs per bucket, 48 entries configured for 8-second fades and 52 no-fade entries. Distribution: 12 buckets × 4, 9 × 3, 5 × 2, 15 × 1. Collaborations are counted as distinct credits. These results describe this local reference disk, not a guaranteed result for every group or the public classifier.

## Public web port

The public site previously ran TEST457 (0f521e16f7b3c7500372cba8480ee74833d681de). This release ports the selection algorithm only, retaining the exact public TEST457 classifier, native player, disk builder, original standard selection and offline/community resources. The new panel shows STANDARD SELECTION and BALANCED MIX 100. Select CREATE C64 DISK on a group playlist, select BALANCED MIX 100 and D81, wait for all candidates, inspect the credit breakdown and export. D64 remains preview-only. The original builder's TEST457 filename remains unchanged. Complete multidisk and Player B/C/E/F/G/H integration are not included in this public port.

Selection scans the entire playlist before balancing, skips incompatible entries, deduplicates eligible SID/subtunes by SHA-256 and subtune, groups by normalized original PSID header author credit, gives unknown credits one bucket, then cycles among buckets and prefers verified 8s fades within each. It respects the original player/format capacity and maximum of 100 songs. It is deterministic and greedy, not a guaranteed optimum. It does not add SID playback compatibility, nor does it conceal rejected candidates: the preview still displays skipped SID and compatible tracks omitted by the mix.

Large group playlists benefit because the single disk represents many different composers rather than the first or most prolific artist. If insufficient compatible candidates exist, fewer songs are exported. Original authorship, code and native timing are unchanged.

Public port requires browser smoke test after GitHub Pages deploy. Local TEST471 A/B is already user-confirmed; the port is a separate integration. The prior public snapshot is preserved at MASTER-2026-11-30-BEFORE-BALANCED-MIX.
