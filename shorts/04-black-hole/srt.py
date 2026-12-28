# Writes subtitles-<id>.srt for each Short from build/<id>.json (made by audio.py).
import json
f=lambda s:(lambda m:f'{m//3600000:02}:{m//60000%60:02}:{m//1000%60:02},{m%1000:03}')(round(s*1000))
for i in ('minute','noodle','marble'):
    q=[c for l in json.load(open(f'build/{i}.json'))['lines'] for c in l['ch']]
    open(f'subtitles-{i}.srt','w').write('\n'.join(f'{n}\n{f(c[0])} --> {f(c[1])}\n{c[2]}\n' for n,c in enumerate(q,1)))
