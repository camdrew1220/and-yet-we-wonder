#!/usr/bin/env bash
set -euo pipefail
# One photographic cover and five graded film frames. No synthetic sky.
convert work/src/m51.jpg -rotate 180 -crop 1920x1490+0+249 +repage -modulate 100,81 -quality 96 public/art/whirlpool.webp
frame(){
  ffmpeg -loglevel error -y -ss "$1" -i public/media/proof.mp4 -frames:v 1 -vf "crop=1840:1080:$2:0,scale=920:540:flags=lanczos" -quality 93 "public/art/$3.webp"
}
frame 3.9 574 0
frame 7.8 545 1
frame 18.4 64 2
frame 27.7 286 3
frame 31.1 530 4
