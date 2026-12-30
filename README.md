# youtube

Money videos for a US audience, built from code: AI narration, animated maps and charts, music, subtitles.

## Build
```bash
./setup.sh
```
```bash
bash videos/01-100k-in-america/build.sh
bash videos/02-vanderbilt/build.sh
bash videos/03-mansa-musa/build.sh
```
Finished videos go to `out/`. Videos, models and installed packages are not stored in git.

## Videos
| # | Title | Status |
|---|---|---|
| 01 | [What $100,000 Is Really Worth in America](videos/01-100k-in-america/PUBLISH.md) + 3 Shorts | Rendered; check the figures against their sources before publishing |
| 02 | [How America's Richest Family Lost Everything](videos/02-vanderbilt/PUBLISH.md) + 3 Shorts | Rendered; check the weaker claims in its PUBLISH.md before publishing |
| 03 | [The King So Rich He "Broke" an Economy](videos/03-mansa-musa/PUBLISH.md) + 3 Shorts | Rendered; check the weaker claims in its PUBLISH.md before publishing |

## Files in a video folder
- `script.json`, `shorts.json`: narration text
- `tts.py`, `stts.py`: narration audio and timing (main video, Shorts)
- `audio.py`: music, sound effects, subtitles
- `draw.js`, `shorts.js`: animation; `render.js`: frames to video; `sheet.js`: preview sheets
- `art.js` (02), `kit.js` (03, built on 02), `events.js`: characters and props; times of on-screen events for sound effects
- `check_speech.py`: transcribes a WAV to check the narration
- `PUBLISH.md`: titles, description, sources
