# The Crime Receipt

Separate YouTube channel (working name), unrelated to Volt: animated stories about what crimes really pay. Every video ends with a receipt. No paid credits: characters, voice, music and effects are all made by code.

- `characters.js`: Rocco (raccoon robber) and Penny (bloodhound forensic accountant)
- `brand/`: avatar, banner, character sheet; rebuild with `node brand/brand.js`
- `01-bank-robber/`: opening scene of video 1; build with `./build.sh` (after `../setup.sh` in the repo root), output in `out/`

## Figures used in the opening
From search results; open the original pages before publishing.
- Average loss per bank robbery, $4,213 (2019): https://ucr.fbi.gov/crime-in-the-u.s/2019/crime-in-the-u.s.-2019/topic-pages/robbery
- Average federal robbery sentence, 108 months (FY2025; all robbery, not only banks): https://www.ussc.gov/sites/default/files/pdf/research-and-publications/quick-facts/Robbery_FY25.pdf
- Calculated: 9 years x 8,760 h = 78,840 h; $4,213 / 78,840 h = $0.053 per hour
