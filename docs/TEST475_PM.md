# TEST475-PM — Los Pat Moritas fade candidates (2026-12-05)

Public web experiment on the TEST471/TEST457 exporter. The unchanged TEST99 player is used, not the local TEST474 A+ or SPACE patch. Scope is the exact SHA-256 hashes of the 30 safe-bank PSID files in the NAKU playlist, not author text. Candidate rule verifies the fixed single STA $D418 at $1057 preceded by LDA #$0f and ORA #filter bits. This is static analysis, not proof of playback or filter behavior. Existing exact verified fades take priority. All other original classifier decisions remain unchanged. No RSID or memory range extension.

Actual archive data: 34 playlist files, 30 eligible, 21 CIA and 9 non-CIA. Previous classifier: 0/30 configured fades; candidate classifier: 30/30. Excluded: Elige_tu_propio_Gauchoide_part_2.sid, I_Love_Aleksi.sid, Quirquinchito.sid, Turbodrive.sid. The large PSID is deferred and RSID excluded by request. No SID data or player binary changed.

Integration test: original ZIP CRC checks, all 30 real PSID classified, generated D81 in a simulated download environment using the real TEST99 binary, built-in disk verification, 32 directory entries, extracted player SHA-256, 30 PMAP records at $1057 with method 1 and 8s, PMAP CRC and changed-file rejection passed. Test durations set to 185s for this internal builder fixture; actual web export continues to use its existing duration database. No full CPU, CIA, drive, audio or browser simulation. VICE testing required for both timer modes, Enter/manual and automatic transitions. Public standard selection and Balanced Mix preserved. D64 remains preview-only; local TEST474 features not merged. The experimental label identifies new profiles, not a verified fade.

Restore previous public version via a revert commit, or reference branch MASTER-2026-12-05-BEFORE-PM. No force push.


## Engine reference — SIDTracker64 (iPad)

Rico identified SIDTracker64 for iPad as the tracker used by Los Pat Moritas (2026-12-05). This is contributor-supplied tracker provenance, not an independently established identification of every SIDTracker64 version.

Reference fingerprint observed in the 30 analyzed PSIDs: load $1000, PLAY $1003, single direct volume store STA $D418 at $1057, preceded by LDA #$0F / ORA #filter bits (bytes A9 0F 09 xx 8D 18 D4). Both CIA (21) and VBI (9) timing variants occur. TEST475-PM configures method 1, 8-second fade, with the unchanged TEST99 player. Rico reported functional PASS on 2026-12-05; individual verification of all 30 fades was not explicitly reported.

Use this as a reference for future cross-artist engine detection. Do not infer compatibility from tracker name or a matching address alone: validate the routine, memory layout, timing and alternate volume writes; preserve exact-hash gating until wider validation. The three RSIDs and extended-memory PSID remain outside this experiment.

## Candidate files
- Siempre_en_mi_camino.sid — CIA — ad712778121d622d73d60878771588a928a15a2d41c9a581da43f10497e54254
- Glitch_Gangsta.sid — VBI — 267f8c3842f82ed06b661b6f5aaeeeefaffe8a69dba7b26f8a8e0b060289a3e1
- Amor_Punga.sid — VBI — 448f23fb0fa4d9f936896e1ba65696a7e22d45bb2cdd78f874f6249d3a1347bd
- Minimercado.sid — CIA — 83d2e0d3ea5d8b85abd30c9feb7d5beafd7ed64aa6ede0e8b84cf38d810d793e
- Flashparty_2020_Invtro.sid — VBI — 5b2384a5fb8fa18efc528ee5eb21f9016b7bc5dbf9df4a0ab7df268f9c1470a3
- Anarquia_espacial.sid — CIA — 31f7ceded996217657cfd47613413a5b05a547d76b6b34799384714273a1520f
- Cara.sid — VBI — bf48c337d9aef3f31f4aaf3b0d35da7ba20817862cf4afb343e6eee3b9d7070b
- Drogacumbia.sid — CIA — 16499cd024861e07b8a82e2738fe21aae073e243f2e5eb514dee094ef435e02e
- Juanelo.sid — CIA — 6844e9a7e7cad69aab53cbd4d72749772f4bc772d136a9a11ddd7abde0c92dd5
- Liberacion_animal.sid — VBI — 2178070d3ffe0a8703a688375eda6e8c7d7ce0dbc83920af361b3fb0266af1ca
- Matraca_3.sid — CIA — 590a0114408e5460907cf2054c840e71ecf82ad4ca9b8ed7c1e24e590ec6b46c
- Moncholo.sid — VBI — 7fcbb0a64747a5189f7be5afa00ab4b22f447ec8a652639600cf8936e71b254a
- Mongolongo.sid — CIA — 879db652bf12f9e2909ddb868d29fea77473ae0092a7ac0e4badeba27ce9d9d5
- Panuelos_verdes.sid — VBI — dfe4ef7b52a3953f9099e6c67ac302dd1e77f96980e8cd3677387cb4c4542f93
- Peronisman.sid — CIA — 8c2fa531bd540a76105d21522f6cf927866467913ae3c7dcdaaa2d0051fad314
- THCM_Please_Release_Your_Music_Tool.sid — CIA — 0372860619884f5d3f80c6b03db642495f6a27f98aad514653550838e6ad49c5
- Chacabeza_3.sid — CIA — 0d85c09765371987d6f1048d126baa222b63d7130ee5b65e9f50a710d982b987
- Comeme.sid — CIA — ad34d681e709c3ea3d03741b78e37f937bc7999c6175faea26ae7bc9aac92dbc
- Turroreggae_1.sid — CIA — 86a8f8dbaaa2151d88415a90d9ab04e0a33fc1dcc7c199e77eecb9dd2ee12727
- Espacial.sid — CIA — b8953d826021ce8fa9e567975344544cf5b519137400cc5a9e954d04bc0bfe1b
- Indiecito_de_tripa.sid — CIA — 80819a62ff2e6e084b74d8af9defa03b7caeadd5d0bdcb1fb9862cc53cd85bf7
- Perroculo.sid — VBI — 84d925ec0d468d8654ad0418f7bd54e43ebb8c9da36a330954fb9e2a7793e6a5
- Porro.sid — CIA — 0d6b996129ce4d13ab78bb174381e32fbaa2a1cc93494862e241bab4f6c26e02
- Power_Power_1.sid — CIA — e1d65d6fb3148fff13b85d0aaf557c4d39fe636985b137922fda17b9c1fcd22a
- Power_Power_2.sid — CIA — b28f701dccee4bc8ad7d2c75fa14e0cdd80c2ec906639d474f2de6ebc3bea934
- Psciidsk2.sid — CIA — 967ba34423d64dd6ba1a0275248c176f5197e6c4b294b195aa01c381ae365fec
- Rapcito.sid — CIA — 7aa6a5f9dfe76709cbc4c11dcdc52d82f65f284de535005271a01b2b0220559f
- Turro1.sid — CIA — 27ffe60ac03f0984607ae3b3186d6d21b4fdde0a932ef078dcf7ee69a0758c5c
- Turroreggae_2.sid — CIA — 887ca5a839b5a1e2e572c72d26cd824ed80f7a62025a5f0be09717bb1ed4c875
- Floppy_Club.sid — VBI — 25b185bb107e0233c43bc04e76bfbc0d567e46f8feacd63dca949a9d4e0aabbc
