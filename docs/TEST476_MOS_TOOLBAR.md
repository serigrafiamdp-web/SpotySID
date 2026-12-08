# TEST476 — MOS startup toolbar fix

The original dialog manager always displayed a full-screen transparent click-intercepting backdrop. TEST230 attempted to elevate the toolbar using an asynchronous observer; the manager now synchronizes the existing class immediately at initial MOS open, and explicitly makes the MOS backdrop pointer-transparent. Other managed dialogs keep normal modal layering. Switching managed windows closes the previous one and clears drag/resize state; a stale close of an inactive dialog does not hide the active backdrop. Existing keyboard/geometry observer remains untouched. Cache-busted manager script in index.html.

Regression fixture: old manager fails at synchronous startup toolbar lift; updated manager passes 27 state assertions (startup, reopening, Donate/About/About SID/Help switches, inactive close, return to MOS, closing, drag/resize reset). This is a simulated DOM fixture, not an actual browser hit-test. Browser validation pending, including Donate from startup, toolbar playback and keyboard navigation. No audio, donation configuration, exporter or SID files changed.

Rollback: revert this commit; previous checkpoint branch MASTER-2026-12-07-BEFORE-MOS-FIX.
