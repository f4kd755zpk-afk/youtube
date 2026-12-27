# youtube

Data comparison videos for a US audience, built from code: AI narration, animated maps and charts, music, subtitles.

## Build
```bash
./setup.sh
```
```bash
bash videos/01-100k-in-america/build.sh
bash videos/02-volt-1-percent/build.sh
bash videos/02-volt-1-percent/build.sh short
bash videos/03-volt-3-lives/build.sh
bash videos/03-volt-3-lives/build.sh short
bash videos/04-volt-virus/build.sh
bash videos/04-volt-virus/build.sh short
bash videos/05-volt-trash/build.sh
bash videos/05-volt-trash/build.sh short
bash videos/06-volt-finale/build.sh
bash videos/06-volt-finale/build.sh short
bash videos/07-volt-season-1/build.sh   # after the five episodes above
bash videos/08-volt-laptop/build.sh
bash videos/08-volt-laptop/build.sh short
bash videos/09-volt-do-not-open/build.sh
bash videos/09-volt-do-not-open/build.sh short
bash videos/10-volt-internet/build.sh
bash videos/10-volt-internet/build.sh short
bash videos/11-volt-crawler/build.sh
bash videos/11-volt-crawler/build.sh short
bash videos/12-volt-glitch-bit/build.sh
bash videos/12-volt-glitch-bit/build.sh short
```
Finished videos go to `out/`. Videos, models and installed packages are not stored in git.

## Videos
| # | Title | Status |
|---|---|---|
| 01 | [What $100,000 Is Really Worth in America](videos/01-100k-in-america/PUBLISH.md) + 3 Shorts | Rendered; check the figures against their sources before publishing |
| 02 | Living on Minimum Wage: Texas vs California | Next (announced at the end of 01) |
| VOLT 1 | [VOLT, Episode 1: 1%](videos/02-volt-1-percent/PUBLISH.md), stick-figure cartoon, no dialogue + vertical Shorts version | Rendered |
| VOLT 2 | [VOLT, Episode 2: 3 Lives](videos/03-volt-3-lives/PUBLISH.md) + vertical Shorts version | Rendered |
| VOLT 3 | [VOLT, Episode 3: Virus](videos/04-volt-virus/PUBLISH.md) + vertical Shorts version | Rendered |
| VOLT 4 | [VOLT, Episode 4: Trash](videos/05-volt-trash/PUBLISH.md) + vertical Shorts version | Rendered |
| VOLT 5 | [VOLT, Season Finale: Version 1.0](videos/06-volt-finale/PUBLISH.md) + vertical Shorts version | Rendered |
| VOLT S1 | [VOLT: Season One, all five episodes in one film](videos/07-volt-season-1/PUBLISH.md) | Rendered |
| VOLT S2E1 | [VOLT, Season 2, Episode 1: Laptop](videos/08-volt-laptop/PUBLISH.md) + vertical Shorts version | Rendered |
| VOLT S2E2 | [VOLT, Season 2, Episode 2: Do Not Open](videos/09-volt-do-not-open/PUBLISH.md) + vertical Shorts version | Rendered |
| VOLT S2E3 | [VOLT, Season 2, Episode 3: Internet](videos/10-volt-internet/PUBLISH.md) + vertical Shorts version | Rendered |
| VOLT S2E4 | [VOLT, Season 2, Episode 4: The Crawler](videos/11-volt-crawler/PUBLISH.md) + vertical Shorts version | Rendered |
| VOLT S2E5 | [VOLT, Season 2, Episode 5: Glitch Bit](videos/12-volt-glitch-bit/PUBLISH.md) + vertical Shorts version | Rendered |

## Files in a video folder
- `script.json`, `shorts.json`: narration text
- `tts.py`, `stts.py`: narration audio and timing (main video, Shorts)
- `audio.py`: music, sound effects, subtitles
- `draw.js`, `shorts.js`: animation; `render.js`: frames to video; `sheet.js`: preview sheets
- `check_speech.py`: transcribes a WAV to check the narration
- `PUBLISH.md`: titles, description, sources

VOLT also has `engine.js` (poses, easing, skeleton) and `thumb.js` (thumbnail); its story is the timed tracks at the top of `draw.js`. From episode 2 on, the shared parts (hero, Bit, effects, synth, render and build scripts) are in `videos/volt/`.
