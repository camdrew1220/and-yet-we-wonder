#!/usr/bin/env bash
set -euo pipefail
python scripts/picture.py | ffmpeg -hide_banner -loglevel error -y \
  -f rawvideo -pixel_format bgr24 -video_size 2580x1080 -framerate 24 -i - \
  -vf 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p' \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:v libx264 -threads 3 -preset medium -crf 16 -g 48 -an work/picture.mp4
