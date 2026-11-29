# WBSpotySID — offline recovery and universal export, 28–29 November 2026

Development log recorded after GitHub connector access returned on 29 November. This is a record of locally installed patches and user-confirmed tests, **not** a declaration that those patches have been uploaded or deployed.

## 28 November — browser application, online or offline

The temporary loss of repository/Pages access prompted a change in product architecture: SpotySID is a browser-based SID music application, not an application that requires a permanent internet connection. Keep one codebase for hosted and local execution.

- Windows launch through `START_SPOTYSID.bat` and `SERVER.ps1`, serving the application via local HTTP on port 8765 (loopback, not a public server).
- Cloudflare Worker/D1 remains the community service. The local origins `http://localhost:8765` and `http://127.0.0.1:8765` were allowed in the Worker CORS configuration during local testing. Existing authorization requirements for public writes were retained.
- TEST01: bundled community snapshot in `community-offline/` (catalog, individual playlist documents, catalog order). Initial snapshot: 34 community playlists. Community readers prefer the network and fall back on network failure/offline conditions; public writes still require the online API.
- TEST02: browser Cache Storage snapshot (`spotysid-community-v2`), automatic refresh after a successful catalog read and on reconnect. Fetch and validate all playlist documents, counts and order before replacing a complete cached snapshot; preserve the preceding snapshot if refresh fails. A newly published TEST OFFLINE playlist was visible after disconnecting. Browser cache is origin-specific and does not rewrite bundled JSON on disk; cached catalog metadata is not a cache of all remote SID binaries. Global order is cached, not a guarantee that device-local pin flags transfer.
- TEST03: local JSZip 3.10.1 and Topaz font references in `offline-assets/` replace required CDN requests. Both ZIP extraction and original typography were restored offline. Rico reported PASS for the final offline test (including the D81 regression in the requested test set). Redistribution permissions of bundled assets should be checked before release.
- Local recovery checkpoint: `WBSpotySID 28-11-26.zip`, preserved separately from the repository. Subsequent export changes were made to the working copy, not this frozen archive.

Offline playback/export requires locally available SID assets. Remote-only SID binaries, fresh community changes and publishing require connectivity unless separately cached. The browser application is not yet being described as an installable PWA.

## 28 November — fixed native player and per-disk fade map

Recovered the exact [SIDPLAY64MIX TEST99 checkpoint](https://github.com/serigrafiamdp-web/SIDPLAY64MIX/tree/MASTER-2026-11-28-TEST99). The same unmodified 15,978-byte player is used for all supported playlists (SHA-256 `090100aac04a5d2eff76e27597154a5a22c34133bf1892730c18b4734355ee55`).

- TEST456A: rebuilt 182 distinct SHA-256-indexed, eight-second fade profiles from 100 TEST94 references and the two TEST99 D81 reference sets (84 UCTUMI and 56 NordischSound tracks, with overlaps). Both reference disk hashes, player identities, PMAP structure/CRC and timer values were checked by the recovery script. Stored locally at `assets/sidplay64mix/test99/fade-profiles.json`.
- TEST456B: locally reconstructed the TEST456 integration from TEST455. Generates `00player.prg`, ordered SID copies and `PLAYMAP.DAT` (PMAP v1, 12-byte header, eight-byte records, CRC-16/CCITT); no playlist-specific executable patches. D81 supports up to 100 accepted SIDs subject to capacity and native player constraints; removes the old nine-slot fade-page limit. Duration is still injected into exported SID header copies (BCD bytes 122/123), in agreement with PMAP; original library files are unchanged. Unknown duration defaults to 03:05.
- UCTUMI: user PASS for SpotySID-generated D81, individual timers and audible fade.
- NordischSound: generated 100-track D81 played with individual timers, but ENTER waited eight seconds and switched abruptly without audible attenuation. TEST456C ranked full fade, then short fade, then no-fade candidates, and added counters. This alone did not correct the failure.
- TEST456D diagnostic: original 56-track NordischSound reference D81 and new 100-track D81 used the exact same TEST99 player and map file type. All 55 common SID hashes had identical fade addresses, methods and eight-second durations. A later local binary diagnosis indicated the TEST99 PMAP validator does not accept the two-second fade records produced by the experimental exporter, so a mixed map can be rejected. Do not count a timed wait as audible fade.

## 29 November — TEST456E engine recognition (local follow-up)

Installed via `INSTALL_TEST456E.ps1` into the local WBSpotySID working copy; retains the previous modules. Temporarily disable two-second records, retain known full-fade profiles and recognize additional candidates from music-engine code patterns rather than composer names. Prefer full fade candidates; fill remaining capacity with compatible no-fade tracks. The intended architecture is a single general exporter with extensible engine profiles, not one exporter per artist.

A local scan reported 313 NordischSound SIDs, 176 meeting the current structural restrictions and 158 matching the engine signature (56 reference tracks plus 102 additional candidates). These are candidate counts, not individual hardware/audio certification.

| Local VICE / UI check | Result |
| --- | --- |
| UCTUMI | PASS (timers, audible fade, TEST456) |
| NordischSound | PASS with TEST456E in tracks tested by Rico |
| FEGOLHUZZ | PASS reported with TEST456E |
| LAXITY (287 tracks) | UI: 100 accepted, 159 skipped, 28 limit, 98 known times; 0 full fade / 0 short fade / 100 no fade. Fade support not identified; VICE playback of this set not confirmed. |

## Remaining engineering work

1. Reconcile the recovered local working copy with GitHub without overwriting newer remote changes. On 29 November the remote main `index.html` already referenced TEST456; the local launcher/server, offline sync helpers, local profile JSON and TEST456E module paths were not found in the checked main files. Do not assume the locally reconstructed TEST456 is byte-identical to the remote implementation.
2. Extend safe code-based engine recognition (LAXITY and other engines), confirm audible fades on mixed playlists and maintain explicit no-fade fallback. A static store match is not proof of effective fade or safe runtime playback.
3. Support short fade in a generic, separately tested native player revision before generating two-second records again.
4. Implement/validate physical D64 generation and native 1541 operation (currently preflight only); preserve D81 regression behavior.
5. Verify public GitHub Pages and publication separately; preserve the local master and community data. Retain the known TEST452/TEST94 baselines and frozen TEST99.

Related native-player log: [SIDPLAY64MIX integration progress](https://github.com/serigrafiamdp-web/SIDPLAY64MIX/blob/master/docs/WBSPOTYSID_INTEGRATION_2026-11-28_29.md).
