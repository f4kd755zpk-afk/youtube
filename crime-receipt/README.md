# The Crime Receipt

Separate YouTube channel (working name), unrelated to Volt: animated stories about what crimes really pay. Every video ends with a receipt. No paid credits: characters, voice, music and effects are all made by code.

- `characters.js`: Rocco (raccoon robber), Penny (bloodhound forensic accountant) and the supporting cast
- `brand/`: avatar, banner, character sheet; rebuild with `node brand/brand.js`
- `01-bank-robber/`: video 1, "Why Most Bank Robbers Earn Less Than You" (8:05), thumbnail, subtitles and 3 Shorts. Titles, description and sources are in its `PUBLISH.md`

## Build video 1
Run `./setup.sh` in the repo root once, then in `01-bank-robber/`:
- `./build.sh`: full video into `out/`
- `python stts.py`, then for each Short `python audio.py short1` and `node shorts.js short1` (use `../../.venv/bin/python`)
- `node thumb.js`: thumbnail
- `node render.js sheet 0 20`: preview sheet of script lines 0 to 19
