"""First Light. An original 16-second cue for bowed harmonics, air and glass.
Render in the repo with Python, NumPy and SciPy. No samples or external patches.
"""
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io.wavfile import write

rate = 48000
rng = np.random.default_rng(37)
time = np.arange(16 * rate) / rate
mix = np.zeros((len(time), 2))

def curve(x):
    return 0.5 - 0.5*np.cos(np.pi*np.clip(x, 0, 1))

def pan(signal, position):
    angle = (position+1)*np.pi/4
    mix[:] += signal[:,None] * [np.cos(angle), np.sin(angle)]

def air(n, lo, hi):
    return sosfilt(butter(2, [lo, hi], 'bandpass', fs=rate, output='sos'), rng.normal(size=n))

def strings(midi, start, crest, end, level, center):
    section = 440 * 2**((midi-69)/12)
    for desk in range(5):
        tuning = 2**(rng.uniform(-8, 8)/1200)
        t = time - start - rng.uniform(0, .32)
        amp = curve(t/(crest-start))*curve((end-time)/(end-crest))
        phase = 2*np.pi*section*t*tuning + rng.uniform(0, 6)
        phase += .14*np.sin(time*rng.uniform(23,31)) + .36*np.sin(time*rng.uniform(1,3))
        bow = sum(np.sin(h*phase+rng.random())*w for h,w in
                  enumerate([0,1,.41,.23,.14,.08,.04,.02]) if h)
        pan(level*.2*amp*(bow + .024*air(len(t),330,2600)), center+.17*(desk-2))

def glass(midi, start, gain, pos):
    freq = 440*2**((midi-69)/12)
    t = np.maximum(time-start, 0)
    note = sum(w*np.sin(2*np.pi*freq*h*t)*np.exp(-t*(.52+.11*h))
               for h,w in [(1,1),(2.002,.42),(2.98,.1),(4.16,.041),(6.77,.012)])
    pan(gain*curve(t/.022)*note,pos)

# A low D, an answering fifth, and an E left hanging over the returning D.
strings(38,.4,4.5,10,.46,-.28)
glass(62,1.62,.24,-.29)
strings(45,2.1,6,11,.34,.32)
glass(69,4.36,.18,.2)
strings(50,3.3,8.7,14,.32,-.35)
strings(54,4.6,8.6,11.8,.22,.37)
strings(61,5,8.2,10.5,.17,-.48)
strings(31,6.35,8.66,14.8,.76,0)
strings(47,6.9,9.28,14.6,.4,-.24)
strings(57,7.3,9.34,14,.26,.16)
strings(62,7.4,10,14.47,.22,.47)
glass(76,10.94,.16,-.09)
for ch in range(2):
    mix[:,ch] += air(len(time),60,520)*.25*curve((time-.48)/7.6)*curve((12-time)/3.6)
    # A different synthetic hall response at each ear
    tail = time[:rate*4]
    impulse = air(len(tail),85,5800)*np.exp(-tail*1.93)*curve(tail/.084)
    impulse /= np.linalg.norm(impulse)
    mix[:,ch] += .64*fftconvolve(mix[:,ch],impulse)[:len(time)]

mix *= curve((15.35-time)/3.35)[:,None]
mix *= .78/np.abs(mix).max()
write(Path('public/media/light.wav'),rate,(32767*mix).astype(np.int16))
