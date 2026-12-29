"""Composes the soft score to the length of each part of the film (cues.json) and plays it with fluidsynth: build/music.wav. No drums."""
import json, sys, random, subprocess, mido
B = sys.argv[1]; C = json.load(open(f'{B}/cues.json')); S = C['shots']; T = lambda i: S[i]['t']; END = C['total']
random.seed(7); PPQ = 480; ev = []  # (seconds, message)
PC = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
def num(n): return PC[n[0]] + n.count('#') - n.count('b') + 12 * (int(n[-1]) + 1)
def tune(s): return [(None if n == 'r' else num(n), float(d)) for n, d in (x.split(':') for x in s.split())]
A = tune('G4:1 E4:.5 G4:.5 C5:1.5 B4:.5 A4:1 E4:.5 A4:.5 C5:2 A4:1 F4:.5 A4:.5 D5:1.5 C5:.5 B4:1 G4:.5 B4:.5 D5:2 '
         'E5:1 C5:.5 E5:.5 G5:1.5 E5:.5 C5:1 A4:.5 C5:.5 E5:2 D5:.5 C5:.5 A4:.5 F4:.5 G4:1 B4:1 C5:2 r:2')
Bt = tune('A4:1.5 C5:.5 A4:1 F4:1 B4:1.5 D5:.5 B4:1 G4:1 G4:1 B4:1 E5:1 D5:1 C5:3 r:1 A4:.5 B4:.5 C5:1 D5:1 C5:1 B4:.5 C5:.5 D5:1 G5:1 D5:1 E5:1.5 D5:.5 C5:1 G4:1 C5:3 r:1')
M = tune('A4:.5 r:.5 C5:.5 r:.5 E5:.5 r:.5 C5:.5 r:.5 B4:.5 A4:.5 G#4:.5 A4:.5 r:2 D5:.5 r:.5 F5:.5 r:.5 D5:.5 r:.5 A4:.5 r:.5 G#4:.5 A4:.5 B4:.5 C5:.5 B4:1 r:1 '
         'A4:.5 r:.5 C5:.5 r:.5 E5:.5 r:.5 C5:.5 r:.5 C5:.5 A4:.5 F4:.5 A4:.5 C5:1 r:1 B4:.5 G#4:.5 E4:.5 G#4:.5 B4:1 r:1 A4:1 r:3')
CH = dict(A='C Am F G C Am DmG C', B='F G Em Am F G C C', M='Am Am Dm E Am F E Am')
TR = dict(C=(0, [0, 4, 7]), Am=(9, [0, 3, 7]), F=(5, [0, 4, 7]), G=(7, [0, 4, 7]), Dm=(2, [0, 3, 7]), Em=(4, [0, 3, 7]), E=(4, [0, 4, 7]))
MEL = dict(A=A, B=Bt, M=M)
# channel: (GM program, volume, pan)
I = dict(gtr=(24, 74, 40), bass=(32, 78, 64), pizz=(45, 72, 84), str=(48, 52, 64), cla=(71, 70, 52), flu=(73, 62, 78), mar=(12, 78, 88), glo=(9, 38, 96), bsn=(70, 72, 44), pno=(0, 80, 60), hrn=(60, 58, 50))
ch = {k: i if i < 9 else i + 1 for i, k in enumerate(I)}
def note(ins, t, d, p, v):
    t = max(0, t + random.uniform(-.006, .009)); v = max(1, min(115, int(v + random.uniform(-5, 5))))
    ev.append((t, 1, mido.Message('note_on', channel=ch[ins], note=p, velocity=v))); ev.append((t + d * .96, 0, mido.Message('note_off', channel=ch[ins], note=p)))
def chords(form, b):
    c = CH[form].split()[b % 8]; return ['Dm', 'G'] if c == 'DmG' else [c, c]
def part(t0, t1, bpm, key, plan, lead, style, g=1.):
    """plan: 8-bar forms; a lower-case letter means accompaniment only. The tempo is trimmed so that whole bars fill the part."""
    n = max(1, round((t1 - t0) * bpm / 240)); q = (t1 - t0) / n / 4
    for b in range(n):
        f = plan[(b // 8) % len(plan)]; F = f.upper(); t = t0 + b * 4 * q; last = b == n - 1
        for h, c in enumerate(chords(F, b)):
            r, iv = TR[c]; tt = t + h * 2 * q; root = 36 + (r + key) % 12; root += 12 if root < 40 else 0; tri = [48 + (r + key) % 12 + x for x in iv]; tri = [x if x < 64 else x - 12 for x in tri]
            if last and h: continue
            if style in ('sunny', 'big'):
                note('bass', tt, q * 1.4, root, 66 * g); note('bass', tt + 1.5 * q, q * .5, root + 7 if h else root, 50 * g)
                for k, x in enumerate([tri[0], tri[2], tri[1] + 12, tri[2]]): note('gtr', tt + k * .5 * q, q * .9, x, (58 if k % 2 == 0 else 46) * g)
                for x in tri: note('pizz', tt + q, q * .3, x + 12, 44 * g)
            if style == 'sneaky':
                note('pizz', tt, q * .4, root + 12, 66 * g); note('bass', tt, q * .5, root, 56 * g)
                for x in tri[1:]: note('pizz', tt + q, q * .3, x + 12, 40 * g)
            if style == 'strut':
                note('bass', tt, q * .7, root, 74 * g); note('bass', tt + q, q * .7, root + 7 if root < 45 else root - 5, 58 * g); note('bsn', tt, q * .45, root + 12, 48 * g)
                for k in (.5, 1.5):
                    for x in tri: note('gtr', tt + k * q, q * .35, x + 12, 46 * g)
            if style == 'light':
                note('bass', tt, q * .9, root, 60 * g)
                for k, x in enumerate([tri[0] + 12, tri[1] + 12, tri[2] + 12, tri[1] + 12]): note('mar', tt + k * .5 * q, q * .5, x, (50 if k == 0 else 36) * g)
                for x in tri: note('gtr', tt + q, q * .5, x + 12, 40 * g)
            if style == 'tender':
                for k, x in enumerate([root, tri[1], tri[2], tri[0] + 12]): note('pno', tt + k * .5 * q, q * 2, x, (50 if k == 0 else 38) * g)
                for x in tri: note('str', tt, q * 2.05, x + 12, 34 * g)
            if style == 'big':
                for x in tri: note('str', tt, q * 2.05, x + 12, 56 * g)
                note('hrn', tt, q * 1.9, tri[2], 44 * g)
        if f.isupper():
            pos, m = 0, MEL[F]
            for p, d in m:
                if p is not None and int(pos // 4) == b % 8:
                    if not (last and pos % 4 >= 2):
                        for k, (ins, o, v) in enumerate(lead): note(ins, t + (pos % 4) * q, d * q * (.95 if style in ('tender', 'big') else .8), p + key + o, v * g)
                pos += d
    r = key % 12 + (0 if plan[0] in 'AaBb' else 9)
    return r
sw = lambda i, n='swish': T(i) + next(a for a, k, g in S[i]['s'] if k == n)
win = sw(60)
part(0, T(4), 104, 0, 'AB', [('cla', 0, 62)], 'sunny')
part(T(4), T(7), 92, 0, 'M', [('bsn', -12, 60)], 'sneaky')
part(T(7), T(9), 100, 0, 'b', [], 'sunny', .8)
part(T(9), T(16), 100, 5, 'ABa', [('bsn', -12, 66)], 'strut')
part(T(16), T(21), 104, 5, 'AB', [('cla', 0, 54)], 'strut')
part(T(21), T(22), 72, 7, 'b', [], 'tender', .9)
part(T(22), T(33), 116, 7, 'ABaA', [('flu', 0, 60)], 'light')
part(T(33), T(34), 84, 4, 'M', [('bsn', -12, 58)], 'sneaky')
part(T(34), T(39), 118, 7, 'BaB', [('flu', 0, 58), ('mar', 0, 40)], 'light')
part(T(39), T(41), 100, 0, 'M', [('pizz', 0, 60)], 'sneaky')
part(T(41), T(49), 102, 5, 'AbB', [('bsn', -12, 64)], 'strut')
part(T(49), T(50), 84, 2, 'M', [('cla', -12, 52)], 'sneaky')
part(T(50), T(53), 76, 0, 'BA', [('cla', 0, 48)], 'tender', 1.05)
# last seconds: long held strings and a slow low pulse, then one high note while the ball is in the air
for t0, t1, c in [(T(53), T(54), 'A2 E3 A3 C4'), (T(54), T(55), 'F2 C3 A3 C4'), (T(55), T(57), 'D3 A3 D4 F4'), (T(57), T(58), 'E3 B3 E4 G#4'), (T(58), T(59), 'E3 B3 E4 G#4')]:
    for n in c.split(): note('str', t0, t1 - t0 + .3, num(n), 50)
    k = 0
    while t0 + k * .75 < t1 - .2: note('pizz', t0 + k * .75, .3, num(c.split()[0]) + 12 * (num(c.split()[0]) < 40), 56 if k % 2 == 0 else 42); k += 1
note('str', T(59), win - T(59) - .4, num('B4'), 40); note('str', T(59), win - T(59) - .4, num('E5'), 34)
for k, n in enumerate('C5 E5 G5 C6'.split()): note('glo', win + k * .09, 1.2, num(n), 70)
part(win, T(64), 112, 0, 'AB', [('str', 0, 74), ('hrn', 0, 58), ('glo', 12, 40)], 'big', 1.05)
part(T(64), T(65), 84, 0, 'M', [('bsn', -12, 56)], 'sneaky')
part(T(65), T(67), 80, 0, 'B', [('cla', 0, 52)], 'tender', 1.05)
part(T(67), END - 1.6, 108, 0, 'A', [('str', 0, 72), ('flu', 12, 50), ('glo', 12, 36)], 'big', 1.05)
for n in 'C2 C3 G3 E4 C5'.split(): note('str' if n[-1] > '2' else 'bass', END - 1.6, 1.5, num(n) + (12 if n == 'C2' else 0), 58)
note('pno', END - 1.6, 1.5, 72, 50)
mid = mido.MidiFile(ticks_per_beat=PPQ); tr = mido.MidiTrack(); mid.tracks.append(tr); k = 960  # 120 bpm: 960 ticks a second
for n, (p, v, pan) in I.items():
    for m in (mido.Message('program_change', channel=ch[n], program=p), mido.Message('control_change', channel=ch[n], control=7, value=v), mido.Message('control_change', channel=ch[n], control=10, value=pan), mido.Message('control_change', channel=ch[n], control=91, value=50)): tr.append(m)
now = 0
for t, _, m in sorted(ev, key=lambda e: (e[0], e[1])): x = round(t * k); tr.append(m.copy(time=x - now)); now = x
mid.save(f'{B}/music.mid')
subprocess.run(['fluidsynth', '-ni', '-q', '-r', '48000', '-g', '.6', '-F', f'{B}/music.wav', '/usr/share/sounds/sf2/FluidR3_GM.sf2', f'{B}/music.mid'], check=True)
print('music', len(ev) // 2, 'notes')
