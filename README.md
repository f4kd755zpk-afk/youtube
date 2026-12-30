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
| 13 | Volt acts out a Kyrgyz talk, "Эки нерсенин дарысы жок" (vertical; `videos/13-volt-eki-nerse/build.sh <source clip>`) | Rendered |
| 14 | Volt acts out a Kyrgyz talk, "Өмүр адамдын эң кымбат нерсеси" (vertical; `videos/14-volt-omur/build.sh <source clip>`) | Rendered; get permission for the source voice before publishing |
| 15 | Volt acts out a Kyrgyz talk, "Бир жер тосулдубу, он жер ачылат" (vertical; `videos/15-volt-on-jer/build.sh <source clip>`) | Rendered; get permission for the source voice before publishing |
| 16 | Volt acts out a Kyrgyz talk, "Намазды өзүң үчүн окуйсуң" (vertical; `videos/16-volt-ozun-uchun/build.sh <source clip>`) | Rendered; get permission for the source voice before publishing |

## Files in a video folder
- `script.json`, `shorts.json`: narration text
- `tts.py`, `stts.py`: narration audio and timing (main video, Shorts)
- `audio.py`: music, sound effects, subtitles
- `draw.js`, `shorts.js`: animation; `render.js`: frames to video; `sheet.js`: preview sheets
- `check_speech.py`: transcribes a WAV to check the narration
- `PUBLISH.md`: titles, description, sources
