TEST476 LUKHASH - EXTENDED MEMORY PROBE
Experimental standalone fallback core, not TEST99 and not integrated in Pages.
PAL VBI, 22 seconds + 8 second fade, RETURN next, no Krill prefetch.
Player core $C000-$C68E. Twelve single-subtune PSIDs; direct store $1114.
Dreams RSID retained as data only, NOT played.

T01 / S01.SID : Alpha / END $2A34
T02 / S02.SID : Another_World / END $30AB
T03 / S03.SID : Bootloader / END $2D5E
T04 / S04.SID : Code_Veronica / END $354E
T05 / S05.SID : Cyberiad_Theory / END $3638
T06 / S06.SID : Falling_Down / END $30B7
T07 / S07.SID : Hongdae / END $2D96
T08 / S08.SID : Neon_Thrills / END $3691
T09 / S09.SID : Other_Side / END $2F3F
T10 / S10.SID : Perpetual_Motion / END $2F4F
T11 / S11.SID : Proxima / END $2B04
T12 / S12.SID : Raster_Bar / END $2AEE

D81 structure, payload chains, BAM, original SID CRCs checked.
Bootstrap and fade hook isolated functional checks passed. VICE playback not verified.
Native player does not use PLAYMAP or native TEST99 features; this is a separate memory-layout test.
