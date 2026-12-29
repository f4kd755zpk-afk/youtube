"""Mixes the soundtrack from cues.json: soft music, a crowd that never loops and follows the picture, few and gentle effects. No drums, no voice-over."""
import json, sys, numpy as np, soundfile as sf
from scipy.signal import resample, butter, sosfilt, sosfiltfilt, fftconvolve
B = sys.argv[1]; SR = 48000; R = np.random.default_rng(5)
C = json.load(open(f'{B}/cues.json')); N = int((C['total'] + .5) * SR); t = np.arange(N) / SR; cache = {}
lp = lambda x, f, n=2: sosfilt(butter(n, f, fs=SR, output='sos'), x, axis=0)
hp = lambda x, f, n=2: sosfilt(butter(n, f, 'high', fs=SR, output='sos'), x, axis=0)
rms = lambda x: x / np.sqrt((x ** 2).mean())
def load(n):
    if n not in cache:
        x, sr = sf.read(f'{B}/sfx/{n}.wav', always_2d=True); assert sr == SR
        x = np.repeat(x, 2, 1) if x.shape[1] == 1 else x; cache[n] = x / max(1e-6, np.abs(x).max())
    return cache[n]
def pitch(x, r): return resample(x, max(8, int(len(x) / r)))
def pan(x, p): return x * [np.sqrt(1 - p), np.sqrt(p)] * np.sqrt(2)
def bed(names, L):
    """Seamless crowd texture: long overlapping pieces from random places, so no loop can be heard."""
    y = np.zeros((N + 2 * int(L * SR), 2)); n = int(L * SR); w = np.sin(np.linspace(0, np.pi, n))[:, None]
    for v in range(2):
        for i in range(int(v * n / 4), N + n // 2, n // 2):
            x = rms(load(names[R.integers(len(names))])); r = R.uniform(.92, 1.06); m = min(int(n * r) + 1, len(x)); o = R.integers(0, max(1, len(x) - m + 1))
            g = resample(x[o:o + m], n); y[i:i + n] += pan(g, R.uniform(.3, .7)) * w * R.uniform(.8, 1)
    return rms(y[n // 2:n // 2 + N])
kt, kc, ku = [], [], []
for s in C['shots']:
    for k, (c, u, _) in zip([0.02, .25, .5, .75, .98], s['cr']):
        kt.append(s['t'] + k * s['d']); q = .5 if s['slow'] else 1; kc.append(c * q); ku.append(u * q)
G100 = np.arange(0, N / SR, .01); so = butter(1, .35, fs=100, output='sos')
env = lambda y: np.interp(t, G100, sosfiltfilt(so, np.interp(G100, kt, y)))[:, None]  # slow swells, no jumps at cuts
calm, cheer = env(kc), env(ku)
crowd = lp(bed(['amb1', 'amb2'], 3.2), 3200) * (.013 + .030 * calm) + lp(bed(['cheerL', 'cheerM'], 2.4), 3800) * .060 * np.clip(cheer, 0, 1) ** 1.3
fx = np.zeros((N, 2)); duck = np.zeros(N)
def add(x, at, g, p=.5):
    i = int(at * SR); x = x[:max(0, N - i)]; fx[i:i + len(x)] += pan(x, p) * g
def shape(x, a, r, d=None):
    x = x[:int(d * SR)].copy() if d else x.copy(); a, r = min(len(x), int(a * SR)), min(len(x), int(r * SR))
    x[:a] *= np.linspace(0, 1, a)[:, None] ** 2; x[-r:] *= np.linspace(1, 0, r)[:, None] ** 2; return x
# name: (gain, low-pass Hz, most per shot, pitch spread). Names that are missing are left out on purpose (boos, whooshes of captions...)
FX = dict(bounce=(.17, 1800, 99, .09), swish=(.42, 5000, 1, .04), slam=(.34, 2500, 1, .05), clang=(.13, 2500, 1, .05), thud=(.16, 900, 2, .1), fall=(.34, 2500, 1, 0), squeak=(.06, 3000, 1, .1),
          whistle=(.07, 4500, 1, 0), buzzer=(.13, 1800, 1, 0), heart=(.32, 400, 1, 0), gasp=(.16, 3500, 1, .05), awe=(.2, 3500, 1, .05), laugh=(.12, 3500, 1, .05), steam=(.04, 4000, 1, .05), trombone=(.13, 2500, 1, 0),
          droll=(.14, 2000, 1, 0), whoosh2=(.10, 2500, 1, .08), claps=(.15, 4200, 1, .05))
only = dict(heart={4, 33, 53, 55, 56, 58, 59}, trombone={37}, laugh={6, 20, 36, 40}, steam={13, 39, 64}, droll={60}); log = {}
for i, s in enumerate(C['shots']):
    used = {}; quiet = .7 if i in (22, 23, 27, 35) else 1.6 if i in (54, 57) else 1
    for at, n, g in s['s']:
        cheerish = n in ('cheerL', 'cheerM', 'cheerS')
        if not cheerish and (n not in FX or i not in only.get(n, {i})): continue
        used[n if not cheerish else 'cheer'] = k = used.get(n if not cheerish else 'cheer', 0) + 1
        if cheerish:  # a slow swell instead of a sudden shout
            if k > 1: continue
            x = lp(pitch(load('cheerL'), R.uniform(.94, 1.04)), 3600); L = min(5.5, len(x) / SR); add(shape(x, .35, 2.8, L), s['t'] + max(0, at - .1), .15 * g * (1.5 if i in (60, 61) else 1), R.uniform(.4, .6)); log['cheer'] = log.get('cheer', 0) + 1; continue
        gain, f, most, sp = FX[n]
        if k > most: continue
        x = lp(pitch(load(n), R.uniform(1 - sp, 1 + sp)) if sp else load(n), f)
        if n in ('claps', 'laugh', 'heart', 'droll', 'steam', 'trombone', 'awe', 'gasp'): x = shape(x, .08 if n != 'heart' else .01, .5, min(len(x) / SR, max(.7, s['d'] - at + .4)))
        if n == 'bounce': gain *= quiet * R.uniform(.7, 1)
        if s['slow'] and n in ('slam', 'awe', 'gasp'): x = pitch(x, .75)
        add(x, s['t'] + at, gain * g, R.uniform(.4, .6)); log[n] = log.get(n, 0) + 1
L = int(1.3 * SR); q = np.arange(L) / SR; ir = lp(R.normal(size=(L, 2)), 2600) * np.exp(-q / .32)[:, None]; ir[:int(.012 * SR)] = 0; ir /= np.sqrt((ir ** 2).sum(0))
fx = fx + .22 * np.stack([fftconvolve(fx[:, c], ir[:, c])[:N] for c in (0, 1)], 1)
m, sr = sf.read(f'{B}/music.wav', always_2d=True); assert sr == SR; m = np.pad(m, ((0, max(0, N - len(m))), (0, 0)))[:N]
m = lp(hp(m, 45), 9000, 1); m = m / np.sqrt((m ** 2).mean()) * .075
e = np.sqrt(lp((fx + crowd).mean(1)[:, None] ** 2, 2, 1).clip(0))  # music steps back a little when the hall is loud
m *= 1 / (1 + 2.2 * np.clip(e - .03, 0, .2) / .1 * .5)
sf.write(f'{B}/stem_music.wav', m, SR); sf.write(f'{B}/stem_crowd.wav', crowd, SR); sf.write(f'{B}/stem_fx.wav', fx, SR)
mix = hp(m + crowd + fx, 40); mix *= .112 / np.sqrt((mix ** 2).mean()); mix = np.where(np.abs(mix) > .5, np.sign(mix) * (.5 + .3 * np.tanh((np.abs(mix) - .5) / .3)), mix)
mix *= np.minimum(1, np.minimum(t / .6, np.maximum(0, (C['total'] - t) / 1.2)))[:, None]
sf.write(f'{B}/mix.wav', mix, SR); print('effects', sum(log.values()), log, 'peak', round(np.abs(mix).max(), 3))
