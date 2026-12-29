"""Mixes the soundtrack from cues.json: crowd bed that follows the picture, effects at their moments, arena drums."""
import json, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly, butter, sosfilt
B = sys.argv[1]; SR = 48000
C = json.load(open(f'{B}/cues.json')); N = int((C['total'] + .5) * SR); mix = np.zeros((N, 2)); cache = {}
def load(n):
    if n not in cache:
        x, sr = sf.read(f'{B}/sfx/{n}.wav', always_2d=True); assert sr == SR
        x = np.repeat(x, 2, 1) if x.shape[1] == 1 else x
        cache[n] = x / max(1e-6, np.abs(x).max())
    return cache[n]
def add(x, t, g):
    i = int(t * SR); x = x[:max(0, N - i)]; mix[i:i + len(x)] += x * g
def loop(n, off=0):
    x = load(n); f = int(.6 * SR); w = np.linspace(0, 1, f)[:, None]
    y = x[:-f].copy(); y[:f] = y[:f] * np.sqrt(w) + x[-f:] * np.sqrt(1 - w)
    return np.roll(np.tile(y, (N // len(y) + 2, 1)), off, 0)[:N]
# crowd: calm bed, plus a cheering layer driven by how much the crowd jumps on screen
kt, kc, ku = [], [], []
for s in C['shots']:
    for k, (c, u, _) in zip([0.02, .25, .5, .75, .98], s['cr']):
        kt.append(s['t'] + k * s['d']); q = .5 if s['slow'] else 1; kc.append(c * q); ku.append(u * q)
t = np.arange(N) / SR; sm = lambda y: sosfilt(butter(1, .6, fs=100, output='sos'), np.interp(np.arange(0, N / SR, .01), kt, y))
env = lambda y: np.interp(t, np.arange(0, N / SR, .01), sm(y))[:, None]
bed, cheer = env(kc), env(ku)
rms = lambda x: x / np.sqrt((x ** 2).mean())
mix += rms(loop('amb1')) * (.012 + .035 * bed) + rms(loop('amb2', 3 * SR)) * (.008 + .02 * bed) + rms(loop('cheerL', SR)) * .07 * cheer
G = dict(cheerL=.42, cheerM=.42, cheerS=.35, claps=.4, awe=.45, gasp=.42, boo1=.3, boo2=.3, bounce=.5, swish=.6, slam=.6, clang=.35, thud=.45, fall=.6, squeak=.2, whistle=.3, buzzer=.35, heart=.6, steam=.3, laugh=.45, trombone=.35, droll=.4, whoosh=.3, whoosh2=.3)
for s in C['shots']:
    for at, n, g in s['s']:
        x = load(n); left = s['d'] - at + (.9 if n in ('cheerL', 'cheerM', 'claps') else .25)
        if n in ('cheerL', 'laugh', 'steam', 'trombone', 'heart', 'claps', 'droll') and len(x) > left * SR:
            x = x[:int(left * SR)].copy(); f = min(len(x), int(.35 * SR)); x[-f:] *= np.linspace(1, 0, f)[:, None]
        if s['slow'] and n in ('slam', 'whoosh', 'gasp', 'awe'): x = resample_poly(x, 3, 2, axis=0)
        add(x, s['t'] + at, g * G[n])
# arena drums (stomp stomp clap), synthesised, under chosen stretches
def drum(f0, f1, d, a): 
    q = np.arange(int(d * SR)) / SR; return np.repeat((np.sin(2 * np.pi * (f1 * q + (f0 - f1) * .04 * (1 - np.exp(-q / .04)))) * np.exp(-q / a))[:, None], 2, 1)
rng = np.random.default_rng(3); st = drum(150, 52, .5, .12)
q = np.arange(int(.25 * SR)) / SR; cl = np.stack([sosfilt(butter(2, [900, 5000], 'band', fs=SR, output='sos'), rng.normal(size=len(q))) * sum(np.exp(-np.maximum(q - d, 0) / .035) * (q >= d) for d in (0, .012, .025)) for _ in (0, 1)], 1) * .5
S = {i: s for i, s in enumerate(C['shots'])}
def beat(a, b, g, bpm=92):
    t0, t1 = S[a]['t'], S[b]['t'] + S[b]['d']; T = 60 / bpm; k = 0
    while t0 + (k * 4 + 3) * T / 2 < t1:
        for j, (x, w) in enumerate([(st, 1), (st, .9), (cl, .55)]): add(x, t0 + (k * 4 + j) * T / 2, g * w * min(1, .4 + k * .2))
        k += 1
beat(1, 4, .3); beat(7, 7, .3); beat(16, 17, .2, 96); beat(21, 22, .26, 100); beat(27, 28, .24, 108); beat(34, 35, .24, 108); beat(42, 42, .2); beat(50, 53, .3, 84); beat(61, 63, .26, 100); beat(66, 67, .26, 96)
mix = sosfilt(butter(2, 35, 'high', fs=SR, output='sos'), mix, axis=0)
fade = np.minimum(1, np.minimum(t / .8, np.maximum(0, (C['total'] - t) / 1.5)))[:, None]
mix = np.tanh(mix * 1.5) * .8 * fade
sf.write(f'{B}/mix.wav', mix, SR); print('peak', np.abs(mix).max(), 'sec', N / SR)
