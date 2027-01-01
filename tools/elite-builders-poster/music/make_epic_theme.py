"""JDC epic victory theme: original orchestral fanfare with Christmas bells on top. 8 bars at 80 BPM = 24 s, loops exactly
(two turns of the 12 s poster). The big hits are at 6 s and 18 s, where the leaders' cards land.

Needs: fluidsynth + MuseScore_General_Full.sf2 (Ubuntu: musescore-general-soundfont-lossless, MIT), mido, numpy, scipy, soundfile.
Usage: python make_epic_theme.py out.wav
"""
import os, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
import mido, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

BPM, BEATS, SR, KEY, PASSES = 80, 32, 44100, 2, 3  # KEY: semitones above C (D major)
SF2 = "/usr/share/sounds/sf2/MuseScore_General_Full.sf2"
N = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}
p = lambda s: N[s[0]] + 12 * (int(s[1]) + 1) + KEY
CH = {"C": "CEG", "Am": "ACE", "F": "FAC", "G": "GBD", "Em": "EGB", "Dm": "DFA"}
# one entry per bar: chords (name, beats), melody (note, beats; "-" rests)
BARS = [
    ("F 2,Dm 2", "A5 1.5,G5 .5,F5 1,E5 1"),
    ("G 4", "G5 2.5,- .5,G4 .333,G4 .333,G4 .334"),          # drop, riser and the pickup into the hit
    ("C 4", "C5 1.5,G4 .5,E5 1.5,D5 .5"),                      # HIT, 6 s
    ("Am 2,Em 2", "C5 1,D5 .5,E5 .5,B4 2"),
    ("F 4", "A4 1,C5 1,F5 1.5,E5 .5"),
    ("G 4", "D5 2.5,- .5,G4 .333,G4 .333,G4 .334"),
    ("C 4", "G5 1.5,E5 .5,C5 1,G5 1"),                         # HIT, 18 s
    ("Am 2,Em 2", "E5 1,A5 1,G5 1,B4 1"),
]
HITS, DROPS = (8, 24), (4, 20)
tracks = {}
def note(t, beat, dur, k, v): tracks.setdefault(t, []).append((beat, dur, k, v))
def items(s):
    b = 0.0
    for x in s.split(","):
        n, d = x.split(); yield b, float(d), n; b += float(d)
    assert abs(b - 4) < 1e-6, s

for i, (har, mel) in enumerate(BARS):
    o = i * 4
    drop = o in DROPS
    lift = 10 if o in HITS or o - 4 in HITS else 0
    for b, d, n in items(mel):
        if n == "-": continue
        k = p(n); pick = drop and b >= 3
        note("trumpet", o + b, d * (.7 if pick else .95), k, 104 + lift)
        note("horn", o + b, d * .95, k - 12, 108)
        note("trombone", o + b, d * .95, k - 12, 96 + lift)
        if not pick:
            note("violins", o + b, d, k + 12, 92 + lift); note("violins", o + b, d, k, 92)
            note("choir", o + b, d, k if k < 79 else k - 12, 96)
            note("bells", o + b, d, k + 12, 84)
    for b, d, c in items(har):
        t = [N[x] + KEY for x in CH[c]]
        stop = o + 3 if drop else o + b + d  # everything but the pickup falls away before the hit
        dur = min(d, stop - o - b)
        root = 36 + t[0] % 12
        for x in t:
            note("strings", o + b, dur, 48 + x % 12, 92); note("strings", o + b, dur, 60 + x % 12, 88)
            note("choir", o + b, dur, 60 + x % 12, 88)
            note("lowbrass", o + b, dur * .96, 48 + x % 12, 98)
        note("tuba", o + b, dur * .96, root - (12 if root > 40 else 0), 108)
        note("bass", o + b, dur, root - (12 if root > 40 else 0), 104); note("bass", o + b, dur, root, 100)
        # driving low strings: sixteenths, accented in 3+3+2
        for s in range(int(dur * 4)):
            acc = s % 8 in (0, 3, 6)
            x = [root, root, root + 7, root, root, root + 7, root + 12, root + 7][s % 8]
            note("ostinato", o + b + s / 4, .2, x, 112 if acc else 82)
            note("ostinato", o + b + s / 4, .2, 60 + t[s % 3] % 12, 100 if acc else 70)
            if acc: note("taiko", o + b + s / 4, .4, 48 if s % 8 else 41, 116 if s % 8 == 0 else 96)
        note("timp", o + b, .9, root + (12 if root < 40 else 0), 108)
    for s in range(6 if drop else 8): note("sleigh", o + s / 2, .2, 83, 92 if s % 2 == 0 else 66)
    if not drop: note("cym", o, 3, 57 if i % 2 else 49, 86)

for h in HITS:
    # roll, then the hit with full orchestra
    for s in range(16): note("snare", h - 2 + s / 8, .12, 38, 34 + 5 * s)
    for s in range(12): note("timp", h - 1.5 + s / 8, .12, p("G2"), 50 + 5 * s)
    for k in (49, 57, 59): note("cym", h, 4, k, 122)
    note("cym", h - 1.5, 1.5, 59, 40)
    for k in ("C2", "G2", "C3", "E3", "G3", "C4"): note("lowbrass", h, 1.4, p(k), 122)
    for k in ("C4", "G4", "C5", "E5"): note("tubular", h, 3, p(k), 112)
    # one rising bell per line-up card: sixteenths from the second beat, as the cards are dealt
    for s, k in enumerate("C5 D5 E5 G5 A5 C6 D6 E6 G6 A6 C7 D7 E7".split()): note("glock", h + 1 + s / 4, .5, p(k), 92 + s)
# the J-D-C call answers the tune at the end of each phrase
for b in (2, 14, 30):
    for d, k in ((0, "E4"), (.5, "G4"), (1, "B4")) if b != 2 else ((0, "D4"), (.5, "F4"), (1, "A4")):
        note("tubular", b + d, 1, p(k), 104)

# name: program, pan, loudness
PROG = {"trumpet": (56, 12, .20), "horn": (60, -25, .22), "trombone": (57, 25, .15), "lowbrass": (61, 15, .17), "tuba": (58, 5, .15), "violins": (48, -20, .19),
        "strings": (48, 10, .17), "choir": (52, 0, .20), "bass": (43, 10, .17), "ostinato": (45, -10, .0), "timp": (47, -8, .22), "tubular": (14, -15, .12),
        "bells": (9, 18, .06), "glock": (9, 15, .11), "taiko": (116, 0, .24), "snare": (48, 8, .10), "cym": (48, -5, .12), "sleigh": (0, 20, .05)}
PROG["ostinato"] = (48, -10, .15)
DRUM = {"snare", "cym", "sleigh"}

S = 60 / BPM
L = int(round(BEATS * S * SR))
total = L * PASSES + SR * 8
rng = np.random.default_rng(7)

def render(name, tmp):
    mid = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); mid.tracks.append(tr)
    tr.append(mido.MetaMessage("set_tempo", tempo=mido.bpm2tempo(BPM)))
    ch = 9 if name in DRUM else 0
    tr.append(mido.Message("program_change", program=PROG[name][0], channel=ch))
    ev = []
    for b, d, k, v in tracks[name]:
        for i in range(PASSES):
            t = round((b + i * BEATS) * 480)
            ev += [(t, 1, k, min(127, v)), (max(t + 10, round((b + i * BEATS + d) * 480) - 4), 0, k, 0)]
    now = 0
    for t, on, k, v in sorted(ev):
        tr.append(mido.Message("note_on" if on else "note_off", note=k, velocity=v, channel=ch, time=t - now)); now = t
    f = os.path.join(tmp, name); mid.save(f + ".mid")
    subprocess.run(["fluidsynth", "-ni", "-q", "-g", "0.5", "-r", str(SR), "-R", "0", "-C", "0", "-o", "synth.dynamic-sample-loading=1", "-F", f + ".wav", SF2, f + ".mid"], check=True, stderr=subprocess.DEVNULL)
    x, _ = sf.read(f + ".wav", always_2d=True)
    os.remove(f + ".wav")
    x = x[:total]
    rms = np.sqrt((x[np.abs(x).max(1) > 1e-3] ** 2).mean())
    assert rms > 1e-4, f"{name} is silent"
    pan = PROG[name][1] / 100
    y = np.zeros((total, 2))
    y[: len(x)] = x / rms * PROG[name][2] * [1 - max(0, pan), 1 + min(0, pan)] * .5
    return y

with tempfile.TemporaryDirectory() as tmp, ThreadPoolExecutor(4) as ex:
    mix = sum(ex.map(lambda n: render(n, tmp), tracks))

# dynamics: hold back, nearly silent on the pickup beat, then full power on the hit
pts = []
for h in HITS: pts += [(h - 8 + .01, .62), (h - 4, .72), (h - 1.15, .8), (h - .95, .2), (h - .06, .34), (h - .01, 1), (h + 4, .92), (h + 7.9, .66)]
pts = sorted({(b % BEATS, g) for b, g in pts})
xs = np.array([b for b, _ in pts]); gs = np.array([g for _, g in pts])
mix *= np.interp(np.arange(total) / SR / S % BEATS, xs, gs, period=BEATS)[:, None]

def add(x, beat, gain):
    for i in range(-1, PASSES):
        a = int(round((beat + i * BEATS) * S * SR)); s = max(0, -a)
        if s < len(x): mix[a + s : a + len(x)] += x[s:, None] * gain
t = np.arange(int(2.6 * SR)) / SR
boom = np.sin(2 * np.pi * (38 * t + 34 / 9 * (1 - np.exp(-9 * t)))) * np.exp(-1.9 * t) * np.minimum(1, t / .003)
n = int(1.5 * SR); r = np.linspace(0, 1, n)
noise = rng.standard_normal(n)
riser = (sosfilt(butter(2, [400, 2200], "bandpass", fs=SR, output="sos"), noise) * (1 - r) + sosfilt(butter(2, [2200, 9000], "bandpass", fs=SR, output="sos"), noise) * r) * r ** 2.5
riser[-300:] *= np.linspace(1, 0, 300)
for h in HITS: add(boom, h, .5); add(riser, h - 2, .16)
for h in (0, 16): add(boom, h, .22)

# large hall
u = np.arange(int(2.8 * SR)) / SR
ir = rng.standard_normal((len(u), 2)) * np.exp(-u * 2.3)[:, None]
ir[: int(.02 * SR)] = 0
ir = sosfilt(butter(2, [220, 6000], "bandpass", fs=SR, output="sos"), ir, axis=0)
ir /= np.sqrt((ir ** 2).sum(0))
m = len(mix) + len(ir)
wet = np.fft.irfft(np.fft.rfft(mix, m, axis=0) * np.fft.rfft(ir, m, axis=0), m, axis=0)[: len(mix)]
mix = sosfilt(butter(2, 30, "highpass", fs=SR, output="sos"), mix + .3 * wet, axis=0)
mix = mix + .7 * sosfilt(butter(1, 3500, "highpass", fs=SR, output="sos"), mix, axis=0)  # air for the cymbals and bells
mix = np.tanh(mix / np.percentile(np.abs(mix), 99.9) * .8)
# keep the middle pass: it starts with the tail of the last bar already ringing, so it loops
out = mix[L : 2 * L].copy()
k = int(.012 * SR)  # end on the exact samples that lead into the first one, so the join cannot click
w = np.linspace(0, 1, k)[:, None]
out[-k:] = out[-k:] * (1 - w) + mix[L - k : L] * w
out = out / np.abs(out).max() * .84
sf.write(sys.argv[1], out, SR, subtype="PCM_24")
db = lambda x: round(float(20 * np.log10(np.sqrt((x ** 2).mean()))), 1)
print("seconds", len(out) / SR, "rms", db(out), "join", round(np.abs(out[0] - out[-1]).max(), 3))
print("level per beat", [db(out[int(i * S * SR) : int((i + 1) * S * SR)]) for i in range(BEATS)])
