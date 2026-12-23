"""Check the actual muxed master against the edit and review its match cuts."""
import json
from pathlib import Path
import subprocess
import cv2 as cv
import numpy as np
from picture import CUT, frames

master='public/media/proof.mp4'
v,a=json.loads(subprocess.check_output(['ffprobe','-loglevel','error','-show_streams','-of','json',master]))['streams']
assert (v['width'],v['height'],v['r_frame_rate'],v['nb_frames'])==(2580,1080,'24/1','816')
assert (a['channels'],a['sample_rate'],a['codec_name'])==(2,'48000','aac')
stereo=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',master,'-map','0:a','-f','f32le','-']),dtype='<f4').reshape((-1,2))
assert np.max(abs(stereo[28*48000: int(28.45*48000)]))>.1
assert np.max(abs(stereo[int(28.55*48000):]))<.0001
cv.setNumThreads(2)
v=cv.VideoCapture(master)
pairs=[]
for first,second in [(20,22),(23.5,24.5),(26.5,27.5)]:
    row=[]
    for time in (first,second):
        i=[t for t,_,_ in CUT].index(time)
        expected=next(frames(i,review=True))
        midpoint=int(12*(time+CUT[i+1][0]))
        v.set(cv.CAP_PROP_POS_FRAMES,midpoint)
        ok,decoded=v.read()
        assert ok and np.mean(cv.absdiff(expected,decoded))<5
        # Last outgoing frame beside first incoming frame.
        v.set(cv.CAP_PROP_POS_FRAMES,int(second*24)-(time==first))
        ok,decoded=v.read()
        assert ok
        row.append(cv.resize(decoded,(1032,432),interpolation=cv.INTER_AREA))
    pairs.append(np.hstack(row))
v.release()
Path('out').mkdir(exist_ok=True)
cv.imwrite('out/cuts.jpg',np.vstack(pairs),[cv.IMWRITE_JPEG_QUALITY,96])
print('816 frames, 24 fps, 2580 × 1080, stereo AAC, silent coda, six source frames verified.')
