# УЗУН vs КЫСКА / TALL vs SHORT

3D cartoon, 5:41, 1920x1080, 24 fps. No narration: soft original music, crowd, ball and reaction sounds only.

| Version | Title | Description |
|---|---|---|
| Kyrgyz (`out/02-tall-vs-short-ky.mp4`) | УЗУН vs КЫСКА: ким жеңет? 🏀 | 2,10 метрлик Узун менен 1,70 метрлик Кыска беттешет. Биринде бой жана күч, биринде ылдамдык жана тактык. Акыркы 8 секундда баары чечилет! |
| English (`out/02-tall-vs-short-en.mp4`) | TALL vs SHORT: Who Wins? 🏀 | 6'11" against 5'7". One has height and power, the other has speed and accuracy. It all comes down to the last 8 seconds! |

## Story and score (Tall : Short)
1. Intro, comparison card, tip-off
2. Tall's strength, height and power: 8:0
3. Short's strength, speed and accuracy: 8:9
4. Tall's weakness, slow and tires quickly: 8:13
5. Short's weakness, can't reach and less power: 16:14
6. Timeout, last 8 seconds, three-pointer at the buzzer: 16:17

## Files
- `story.js`: every shot, its action, camera, score and sound cues
- `rig.js`: characters; `arena.js`: court, hoops, crowd; `main.js`: outfits, captions (Kyrgyz and English)
- `music.py`: composes the music to the length of each part; `audio.py`: soundtrack mix
- `build.sh`: full render; `still.js`, `big.sh`, `sheets.sh`, `strip.sh`: preview frames

Sound effects come from the vidIQ library and are not stored in git; `build.sh` needs them in `build/sfx/`.

Music: original, played with fluidsynth and the FluidR3 GM soundfont (MIT licence): `apt install fluidsynth fluid-soundfont-gm`.
