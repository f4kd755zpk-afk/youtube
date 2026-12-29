# youtube

Data comparison videos for a US audience, built from code: AI narration, animated maps and charts, music, subtitles.

## Build
```bash
./setup.sh
```
```bash
bash videos/01-100k-in-america/build.sh
```
Finished videos go to `out/`. Videos, models and installed packages are not stored in git.

## Videos
| # | Title | Status |
|---|---|---|
| 01 | [What $100,000 Is Really Worth in America](videos/01-100k-in-america/PUBLISH.md) + 3 Shorts | Rendered; check the figures against their sources before publishing |
| 02 | Living on Minimum Wage: Texas vs California | Next (announced at the end of 01) |
| – | Antikythera mechanism Short (`videos/02-antikythera-short`) | Draft: scenes and script, no audio mix yet |
| – | [Archimedes Short](videos/03-archimedes-short/PUBLISH.md) | Rendered: `bash lib/neo/build.sh videos/03-archimedes-short archimedes-slang` |
| – | [Heron Short](videos/04-heron-short/PUBLISH.md) | Rendered: `bash lib/neo/build.sh "$PWD/videos/04-heron-short" heron` |
| – | [Al-Jazari Short, English and Kyrgyz](videos/05-al-jazari-short/PUBLISH.md) | Rendered: `bash lib/neo/build.sh "$PWD/videos/05-al-jazari-short" al-jazari-en`, or `NEO_LANG=ky` in front after `./setup-ky.sh`; the Kyrgyz voice is non-commercial |
| – | [Zhang Heng Short, English and Kyrgyz](videos/06-zhang-heng-short/PUBLISH.md) | Rendered: `bash lib/neo/build.sh "$PWD/videos/06-zhang-heng-short" zhang-heng-en`, then `lib/neo/wide.sh` for 16:9, or `NEO_LANG=ky` in front; the Kyrgyz voice is non-commercial |

`lib/neo`: neo-expressionist painting style (brushes, robot, player, narration, synth) shared by the hand-painted Shorts.

## Files in a video folder
- `script.json`, `shorts.json`: narration text
- `tts.py`, `stts.py`: narration audio and timing (main video, Shorts)
- `audio.py`: music, sound effects, subtitles
- `draw.js`, `shorts.js`: animation; `render.js`: frames to video; `sheet.js`: preview sheets
- `check_speech.py`: transcribes a WAV to check the narration
- `PUBLISH.md`: titles, description, sources
