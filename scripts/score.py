"""A Point of Light • original temporary score, 48 kHz stereo.
VSCO 2 Community Edition CC0. See instruments.txt (one-based lines, zero-based indices).
"""
from pathlib import Path
from functools import lru_cache
from scipy.io import wavfile
from scipy.signal import fftconvolve, butter, sosfilt, resample_poly
import numpy as np

fs=48000
rng=np.random.default_rng(2383)
source=Path("scripts/instruments.txt").read_text().splitlines()
roots=[62,69,76,55,50,57,60,50,38,60,57,42,42,69,65,69,69,72,72,76,76,76]
mix=np.zeros((34*fs,2))
def ease(x):
    return .5-.5*np.cos(np.pi*x.clip(0,1))

@lru_cache(maxsize=24)
def sample(i):
    rate,x=wavfile.read(Path("work/VSCO-2-CE") / source[i])
    x=x.astype(float)
    if x.ndim==1: x=np.repeat(x[:,None],2,axis=1)
    x=resample_poly(x,160,147,axis=0) if rate==44100 else resample_poly(x,fs,rate,axis=0)
    x=x[np.argmax(np.max(abs(x),axis=1)>np.max(abs(x))*.015):]
    rms=np.sqrt(np.mean(x[:fs*3]**2))
    return x/rms

def play(i,n,start,dur,gain,attack=.04,release=.5,pan=0):
    speed=2**((n-roots[i])/12)
    a=sample(i)
    j=round(start*fs)
    k=min(int((len(a)-2)/speed),round(dur*fs),len(mix)-j)
    t=np.arange(k)/fs
    env=ease(t/attack)*ease((k/fs-t)/release)
    idx=np.arange(k)*speed
    lo=idx.astype(int)
    y=a[lo]+(a[lo+1]-a[lo])*(idx-lo)[:,None]
    mix[j:j+k]+=y*(gain*env)[:,None]*np.sqrt([1-pan,1+pan])

def harp(n,start,vol):
    i=min(range(4),key=lambda i:abs(n-roots[i]))
    play(i,n,start,4,vol,.005,1.4,-.18)

# Each section is free to enter and release around the edit.
def bow(i,n,start,end,gain,attack,tail):
    pan={4:.21,5:.1,6:.16,7:.12,8:.03,9:.3,10:.26,13:-.25,14:-.18,21:.2}.get(i,-.35)
    play(i,n,start,end-start,gain,attack,tail,pan)

# An almost inaudible breath expands until there is a horizon.
def wind(start,length,lo,hi,gain):
    n=round(fs*length)
    y=sosfilt(butter(2,[lo,hi],fs=fs,btype='bandpass',output='sos'),rng.normal(size=(n,2)),axis=0)
    mix[round(fs*start):round(fs*start)+n]+=y/np.std(y)*gain*np.sin(np.arange(n)[:,None]*np.pi/n)**2

wind(.34,7,36,320,.038)
harp(74,.78,.096)
bow(8,38,.64,9.9,.20,4.8,2.1)
bow(5,57,1.47,8.68,.128,3.6,2.9)
bow(19,76,2.37,6.56,.078,2.18,1.95)
harp(62,3.48,.094)
harp(69,4.83,.056)
bow(4,50,4.1,10.6,.22,2.1,1.96)
bow(15,69,4.54,10.8,.105,2.4,2.22)
bow(10,57,5.5,10.25,.097,.91,1.64)
play(11,38,6.0,4,.112,.012,1.53)
bow(17,73,7.4,10.4,.09,1.86,.84)
bow(14,66,8.51,12.2,.132,1.56,1.1)
# G major ninth • forest • wave
bow(8,31,9.3,14.76,.30,1.33,1.62)
bow(6,59,9.64,12.17,.126,.68,.75)
bow(13,69,9.7,14.51,.115,1.91,1.74)
bow(19,74,9.85,16.4,.144,2.4,1.36)
bow(4,50,10.12,15.73,.21,1.92,1.1)
harp(55,10,.19)
harp(62,11,.10)
harp(71,12,.116)
bow(10,55,11.4,14.89,.125,1.53,.8)
wind(12,4.6,90,4000,.097)
bow(16,69,13.2,16.1,.104,.94,1.62)
bow(8,35,13.74,16.42,.248,.86,.94)
harp(74,14,.13)
# The descent. The animal has a phrase to itself.
bow(21,76,15.79,20.89,.115,.86,1.9)
bow(5,57,16,21,.12,1.72,.97)
bow(4,50,16.25,20.76,.143,2.31,1.53)
wind(15.31,5.7,34,135,.055)
harp(76,16,.09)
harp(71,17.5,.117)
harp(69,19,.18)
bow(15,69,18.3,24.4,.168,3.51,1.88)
bow(17,74,18.79,22.8,.173,1.97,1.19)
# M51, shell, filaments, cortex, surf, medusa, nebula, pupil.
for beat,bass,cello,mid,top,level in [
    (20,31,50,59,69,.69),(22,30,50,57,74,.72),
    (23.5,28,52,59,76,.74),(24.5,35,50,55,74,.78),
    (25.5,33,52,57,71,.83),(26.5,38,54,61,76,1)]:
    length={20:2,22:1.5,26.5:3}.get(beat,1)
    bow(8,bass,beat-.14,beat+length+.18,.44*level,.32,.32)
    bow(7,cello,beat-.12,beat+length+.26,.29*level,.31,.44)
    bow(9,mid,beat-.17,beat+length+.27,.17*level,.37,.4)
    bow(20 if top>=74 else 16,top,beat-.17,beat+length+.24,.20*level,.5,.31)
    harp(top,beat,.18*level)
    play(11,bass+12 if bass<33 else bass,beat,1.45,level*.19,.008,.8)
for beat,key in [(20.5,62),(21,67),(21.5,71),(22.5,66),(23,69),(24,67),(25,71),(26,76),(27,81)]:
    harp(key,beat,.126)
bow(14,67,22.99,25.62,.134,.7,.48)
bow(13,69,24.88,29,.173,1.4,.5)
bow(18,74,25.22,29,.174,1.89,.4)
bow(10,57,25.91,29,.194,.65,.6)
bow(4,50,25.95,29,.247,1.22,.6)
play(12,38,21.89,5.05,.128,4.84,.54)
wind(23,5.49,250,4700,.061)
harp(76,27.5,.23)
# One diffuse room per ear. The final cut stops the entire return.
for ch in range(2):
    t=np.arange(fs*4)/fs
    ir=sosfilt(butter(2,[90,5100],fs=fs,btype='bandpass',output='sos'),rng.normal(size=len(t)))
    ir*=np.exp(-t*2.04)*ease((t-.02)/.09)
    wet=fftconvolve(mix[:,ch],ir/np.linalg.norm(ir))[:len(mix)]
    mix[:,ch]+=.47*wet
    mix[:,ch]=sosfilt(butter(2,30,fs=fs,btype='highpass',output='sos'),mix[:,ch])
mix*=ease((28.5-np.arange(len(mix))/fs)/.035)[:,None]
mix=np.tanh(mix*1.71/np.max(abs(mix)))*.88
wavfile.write("work/score.wav",fs,(mix*32767).round().astype(np.int16))
