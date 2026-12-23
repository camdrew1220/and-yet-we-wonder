#!/usr/bin/env bash
set -euo pipefail
ffmpeg -loglevel error -y -i work/picture.mp4 -i work/score.wav -map 0:v -map 1:a \
  -c:v copy -c:a aac -ar 48000 -b:a 320k -af volume=-3dB \
  -metadata title='And Yet We Wonder — A Point of Light' \
  -metadata comment='Review proof. Keep ATTRIBUTION.txt with this film. Includes a CC BY-SA 3.0 adaptation of NautilusCutawayLogarithmicSpiral by Chris 73 / Wikimedia Commons.' \
  -movflags +faststart public/media/proof.mp4
ffmpeg -loglevel error -y -i work/score.wav -ss 0 -t 20 -af 'afade=t=out:st=16:d=4,volume=-4dB' -b:a 192k public/media/ambience.mp3
