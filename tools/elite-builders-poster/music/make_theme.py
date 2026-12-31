"""JDC Christmas theme: own arrangement of "Deck the Halls" (traditional, public domain) with a three-note
J-D-C call at the end of every line. 16 bars at 160 BPM = 24 s, and it loops exactly (two turns of the 12 s poster).

Needs: fluidsynth + FluidR3_GM.sf2 (MIT), python mido, numpy, scipy, soundfile.
Usage: python make_theme.py out.wav
"""
import subprocess, sys, tempfile, os
import mido, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

BPM, BARS, SR, KEY, PASSES = 160, 16, 44100, 2, 3  # KEY: semitones above C (D major)
SF2 = "/usr/share/sounds/sf2/FluidR3_GM.sf2"
N = {"C": 0, "D": 2, "E": 4, "F": 5, "F#": 6, "G": 7, "A": 9, "B": 11}
p = lambda s: N[s[:-1]] + 12 * (int(s[-1]) + 1) + KEY
A = "G4 1.5,F4 .5,E4 1,D4 1,C4 1,D4 1,E4 1,C4 1,D4 .5,E4 .5,F4 .5,D4 .5,E4 1.5,D4 .5,C4 1,B3 1,C4 2"
B = "D4 1.5,E4 .5,F4 1,D4 1,E4 1.5,F4 .5,G4 1,D4 1,E4 .5,F#4 .5,G4 1,A4 .5,B4 .5,C5 1,B4 1,A4 1,G4 2"
C = "G4 1.5,F4 .5,E4 1,D4 1,C4 1,D4 1,E4 1,C4 1,A4 .5,A4 .5,A4 .5,A4 .5,G4 1.5,F4 .5,E4 1,D4 1,C4 2"
CH = {"C": ("C", "E", "G"), "G": ("G", "B", "D"), "G7": ("G", "B", "D", "F"), "Am": ("A", "C", "E"), "F": ("F", "A", "C"), "Em": ("E", "G", "B"), "D7": ("D", "F#", "A", "C")}
HA = "C 4,C 2,Am 2,G7 2,C 2,G7 2,C 2"
HB = "G7 4,C 3,G 1,Em 2,Am 2,D7 2,G 2"
HC = "C 4,C 2,Am 2,F 2,C 2,G7 2,C 2"

def seq(t):
    out, b = [], 0.0
    for x in t.split(","):
        n, d = x.split()
        out.append((b, float(d), n)); b += float(d)
    assert b == 16, b
    return out

tracks = {}
def note(name, beat, dur, pitch, vel):
    tracks.setdefault(name, []).append((beat, dur, pitch, vel))

for s, (mel, har) in enumerate([(A, HA), (A, HA), (B, HB), (C, HC)]):
    o = s * 16
    full = s in (1, 3)
    for b, d, n in seq(mel):
        k = p(n)
        note("bells", o + b, d, k + 24, 98)
        note("celesta", o + b, d, k + 12, 88)
        note("horn", o + b, d * .92, k, 92 if s != 2 else 78)
        note("trumpet", o + b, d * .85, k + 12, 92 if full else 74)
        if full: note("brass", o + b, d * .85, k + 12, 88)
        if s >= 1: note("violins", o + b, d, k + 12, 84)
    for b, d, c in seq(har):
        tones = [N[t] + KEY for t in CH[c]]
        for t in tones:
            note("strings", o + b, d, 48 + t if t > 5 else 60 + t, 74)
            note("choir", o + b, d, 60 + t if t < 9 else 48 + t, 62)
        root = tones[0]
        r = 36 + root if root < 8 else 24 + root
        for i in range(int(d)):
            note("bass", o + b + i, .8, r + (7 if (i % 2 and d >= 2) else 0), 104)
            for t in tones: note("pizz", o + b + i + .5, .3, 60 + t, 74)
        if d >= 2: note("timp", o + b, 1, r + 12 if r < 36 else r, 80)
    # the J-D-C call, over the held last note of each line
    call = ("D5", "G5", "B5") if s == 2 else ("G4", "C5", "E5")
    for b, d, n in zip((14, 14.5, 15), (.45, .45, .9), call):
        for t, up, v in (("trumpet", 0, 112), ("brass", 0, 104), ("tubular", 0, 108), ("bells", 12, 108)):
            note(t, o + b, d, p(n) + up, v)
    # drums: kick 1+3, clap/snare 2+4, sleigh bells on eighths, fill into each new line
    for bar in range(4):
        q = o + bar * 4
        for x in (0, 2): note("drums", q + x, .2, 36, 112)
        for x in (1, 3):
            note("drums", q + x, .2, 39, 92); note("drums", q + x, .2, 40, 70)
        for i in range(8): note("drums", q + i / 2, .2, 83, 104 if i % 2 == 0 else 78)
    note("drums", o, 2, 49, 92)
    for i in range(4): note("drums", o + 15 + i / 4, .2, 38, 60 + 14 * i)

PROG = {"bells": (9, 0, .20), "celesta": (8, 20, .16), "horn": (60, -25, .20), "trumpet": (56, 22, .17), "brass": (61, 10, .13), "violins": (48, -18, .17),
        "strings": (49, 12, .20), "choir": (52, 0, .11), "bass": (43, 0, .26), "pizz": (45, 25, .16), "timp": (47, -8, .20), "tubular": (14, -12, .16), "drums": (0, 0, .30)}

L = int(round(BARS * 4 * 60 / BPM * SR))
mix = np.zeros((L * PASSES + SR * 6, 2))
rng = np.random.default_rng(7)
with tempfile.TemporaryDirectory() as tmp:
    procs = []
    for name, notes in tracks.items():
        mid = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); mid.tracks.append(tr)
        tr.append(mido.MetaMessage("set_tempo", tempo=mido.bpm2tempo(BPM)))
        ch = 9 if name == "drums" else 0
        if ch == 0: tr.append(mido.Message("program_change", program=PROG[name][0], channel=0))
        ev = []
        for b, d, k, v in notes:
            v = int(np.clip(v + rng.integers(-5, 6), 1, 127))  # small human variation, same in every pass
            for i in range(PASSES):
                t = (b + i * BARS * 4) * 480
                ev += [(round(t), 1, k, v), (round(t + d * 480) - 4, 0, k, 0)]
        now = 0
        for t, on, k, v in sorted(ev):
            tr.append(mido.Message("note_on" if on else "note_off", note=k, velocity=v, channel=ch, time=t - now)); now = t
        f = os.path.join(tmp, name)
        mid.save(f + ".mid")
        procs.append((name, f, subprocess.Popen(["fluidsynth", "-ni", "-q", "-g", "0.6", "-r", str(SR), "-R", "0", "-C", "0", "-F", f + ".wav", SF2, f + ".mid"], stderr=subprocess.DEVNULL)))
    for name, f, pr in procs:
        assert pr.wait() == 0, name
        x, _ = sf.read(f + ".wav", always_2d=True)
        x = x[: len(mix)]
        rms = np.sqrt((x[np.abs(x).max(1) > 1e-3] ** 2).mean()) + 1e-9
        pan = PROG[name][1] / 100
        mix[: len(x)] += x / rms * PROG[name][2] * [1 - max(0, pan), 1 + min(0, pan)] * .5

# hall: convolution with a decaying stereo noise tail
t = np.arange(int(1.9 * SR)) / SR
ir = rng.standard_normal((len(t), 2)) * np.exp(-t * 3.4)[:, None]
ir = sosfilt(butter(2, [250, 6500], "bandpass", fs=SR, output="sos"), ir, axis=0)
ir /= np.sqrt((ir ** 2).sum(0))
n = len(mix) + len(ir)
wet = np.fft.irfft(np.fft.rfft(mix, n, axis=0) * np.fft.rfft(ir, n, axis=0), n, axis=0)[: len(mix)]
mix = sosfilt(butter(2, 35, "highpass", fs=SR, output="sos"), mix + .3 * wet, axis=0)
# gentle glue, then keep the middle pass: its first bar already carries the tail of the last one, so it loops
mix = np.tanh(mix / np.abs(mix).max() * 1.5)
out = mix[L : 2 * L].copy()
k = int(.012 * SR)  # end on the exact samples that lead into the first one, so the join cannot click
w = np.linspace(0, 1, k)[:, None]
out[-k:] = out[-k:] * (1 - w) + mix[L - k : L] * w
out = out / np.abs(out).max() * .8
sf.write(sys.argv[1], out, SR, subtype="PCM_24")
print("seconds", len(out) / SR, "rms dB", 20 * np.log10(np.sqrt((out ** 2).mean())), "seam jump", np.abs(out[0] - out[-1]).max(), "typical", np.abs(np.diff(out, axis=0)).mean())
print({k: len(v) for k, v in tracks.items()})
