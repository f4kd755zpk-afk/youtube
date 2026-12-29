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
| 02 | [How the Richest People in History Got Rich](videos/02-richest-people/PUBLISH.md), with Volt | Rendered |
| 03 | [What's at the Bottom of the Ocean?](videos/03-bottom-of-the-ocean/PUBLISH.md), with Volt | Rendered |
| 04 | [What Happens If You Fall Into a Black Hole?](videos/04-black-hole/PUBLISH.md), with Volt | Rendered |
| 05 | [What Happens If You Fall Into the Sun?](videos/05-into-the-sun/PUBLISH.md), with Volt | Rendered |
| 06 | [What Happens If You Fall Through the Earth?](videos/06-center-of-the-earth/PUBLISH.md), with Volt | Rendered |
| 07 | [What Happens If You Get Swallowed by a Human?](videos/07-inside-the-body/PUBLISH.md), with Volt | Rendered |
| 08 | Living on Minimum Wage: Texas vs California | Next (announced at the end of 01) |

## Shorts with Volt
| # | Title | Status |
|---|---|---|
| 01 | [How Tall Is $1 Billion?](shorts/01-how-tall-is-a-billion/PUBLISH.md) | Rendered |
| 02 | [Mansa Musa, Madam Walker, Vanderbilt](shorts/02-richest-people/PUBLISH.md) (3 Shorts from video 02) | Rendered |
| 03 | [Dragonfish, Titanic, plastic bag](shorts/03-bottom-of-the-ocean/PUBLISH.md) (3 Shorts from video 03) | Rendered |
| 04 | [1 minute = 1 year, 13 seconds, Earth as a marble](shorts/04-black-hole/PUBLISH.md) (3 Shorts from video 04) | Rendered |
| 05 | [The Sun disappears, body vs Sun, 100,000-year-old light](shorts/05-into-the-sun/PUBLISH.md) (3 Shorts from video 05) | Rendered |
| 06 | [0 pounds, the deepest hole, giant blobs](shorts/06-center-of-the-earth/PUBLISH.md) (3 Shorts from video 06) | Rendered |
| 07 | [Face mites, half you, yellow pee](shorts/07-inside-the-body/PUBLISH.md) (3 Shorts from video 07) | Rendered |

Build: `bash shorts/<folder>/build.sh`

`brand/volt/rig.js` draws Volt and all the other characters.

## Files in a video folder
- `script.json`, `shorts.json`: narration text
- `tts.py`, `stts.py`: narration audio and timing (main video, Shorts)
- `audio.py`: music, sound effects, subtitles
- `draw.js`, `shorts.js`: animation; `render.js`: frames to video; `sheet.js`: preview sheets
- `check_speech.py`: transcribes a WAV to check the narration
- `PUBLISH.md`: titles, description, sources
