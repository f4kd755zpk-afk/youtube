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

## Files in a video folder
- `script.json`, `shorts.json`: narration text
- `tts.py`, `stts.py`: narration audio and timing (main video, Shorts)
- `audio.py`: music, sound effects, subtitles
- `draw.js`, `shorts.js`: animation; `render.js`: frames to video; `sheet.js`: preview sheets
- `check_speech.py`: transcribes a WAV to check the narration
- `PUBLISH.md`: titles, description, sources

## Animations
- `animations/lalao-giraffe/`: Lalao, our own giraffe character, does a note trick on the Avenue of the Baobabs in Madagascar (14 s, vertical 1080x1920). Built in Blender from code; run `bash animations/lalao-giraffe/build.sh` (needs Python 3.13). The banknotes, music and sounds are original.
