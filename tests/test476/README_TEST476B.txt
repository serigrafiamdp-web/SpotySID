TEST476B - IEC reload fix
Preserve CIA2 IEC output directions when selecting VIC bank. Before every KERNAL LOAD restore CIA2 DDR $3F and release serial lines; restore CIA1 keyboard ports. Yellow border during load, red during fade. Disk directory and all 25 other files unchanged. Bootstrap and fade hook isolated checks passed. VICE transition test pending.
