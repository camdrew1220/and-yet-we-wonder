# Photographic proof · production notes

## What changed

The edit opens directly on photographic material. The former textured globe, deep-field backdrop and generated website plates are retired. There is no composited star layer, manufactured flare, optical-flow motion or generative fill. The time-lapse of the solar disk is observed extreme ultraviolet data. Its color is a restrained intensity map. The opening and closing speck uses a reduction of a crop from the same Apollo exposure.

19 seconds contain actual motion, including real time-lapse. The rest consists of direct photographic cuts, brief reframes, black and the point. The 34-second timeline is independent of the proposed 156-second edit.

## Where to look

- [Proof and source ledger](../public/ATTRIBUTION.txt) records frame ranges, dimensions, capture type, processing, required credit and rights evidence.
- [Originals still needed](acquisition.md) includes acquisition links and specific instructions.
- [Pinned media sources](sources.json) identifies each retrieved visual copy and orchestral recording by path, URL, revision and hash. [Web inventory](media.json) identifies each delivered file.
- [Picture edit](../scripts/picture.py) contains in-points, shot-specific grading, two-dimensional translations, measured match positions and the time-lapse display mapping. The review player receives a single muxed file, so seeking preserves the score and hard stop.

## Reproduce the proof

The source distribution includes the finished file and the edit instructions. No upstream media is needed to play the film, use Remotion or build the static site. To reconform from the pinned material use Python 3.12, NumPy, SciPy, OpenCV, FFmpeg with libx264, ImageMagick, Git and Bash.

~~~sh
python scripts/restore.py
bash scripts/picture.sh
python scripts/score.py
bash scripts/finish.sh
bash scripts/art.sh
python scripts/verify.py
~~~

Restore uses unmodified public Git blobs. For the four video data packs it decodes the MP4 payload without executing the host JavaScript. Check the hash against docs/sources.json before conforming. The script stops on a mismatch. Originals and intermediates stay under ignored work/. Review changed video and audio before updating checksums in docs/media.json. Encoder versions can change the bytes.

The 2580 × 1080 active raster is 2.3889:1 at square pixels. H.264, BT.709, 24 fps constant, stereo AAC at 48 kHz. 816 frames. The first generation master is public/media/proof.mp4. The review copy measured −16.1 LUFS integrated, with a −4.7 dB true peak. The musical cutoff is at frame 684. Frames 684–707 are black. The last dot arrives at frame 780.

The grade controls contrast in display space. It cannot recover missing information in 720p motion proxies. Use full-resolution camera plates and high-bit-depth masters before final color. Check the transition over the solar field, the wave highlights and shadow detail below the jellyfish on a calibrated display. Verify light sensitivity, rights, audio description and mobile playback before wider release.

## Decision pending

Review the cut for the length of the opening, legibility of the three correspondences, and what remains after the sound stops. The other two pairs belong to the board. No sequence for the full film is registered. Keep the manual Pages workflow idle until the rights and creative review are complete.
