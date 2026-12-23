# Production plan

## Choose motion with a purpose

The study proves a single scope composition can play in React and render to H.264 with its own stereo mix. It uses two photographic datasets, with a projected globe and simulated sunlight. The five website images and cover are separate concept illustrations. The film still needs photography, moving archive material, cleared performances and a new orchestral recording.

For the next cut, first build two short tests. Photograph the tree and fingertip at identical magnification for the cut at 01:25. Then shoot the drawing and the final reach with the same two performers. Play these without music. A viewer should feel the second gesture answer the first before any explanation. Use that response to settle the length of the last pause.

## Acquisition priorities

All leads below are research targets. The only media already in use appear in the [public ledger](../public/ATTRIBUTION.txt) and [file inventory](media.json).

| Board time | Request and first stop | Decision before ingest |
| --- | --- | --- |
| 00:03–00:32 | [NASA Scientific Visualization Studio](https://svs.gsfc.nasa.gov/) for deep-field travel, star formation and a filament volume. Seek original 4K image sequences and individual layer credits. | Distinguish telescope exposures from reconstructions. Confirm all institutional and simulation partners. Obtain the original data or a cleared camera move. |
| 00:32–00:47 | [SDO](https://sdo.gsfc.nasa.gov/) plasma arc, LRO lunar terminator and an ISS dawn sequence from the [NASA media archive](https://images.nasa.gov/). | Request clean, silent plates. Inspect individual record credits, third-party material, insignia and any depicted people. Retain instrument and color mappings. |
| 00:47–01:25 | Commission a waterline and underwater shoot, a licensed tide-pool macro unit and a forest unit. Request fern time-lapse, flock and schooling-fish footage with motion handles. | Check location permits, habitat protections, releases, original frame rates and web rights. Avoid disturbing animals for a match. |
| 00:54–01:34 | [Cell Image Library](https://www.cellimagelibrary.org/) and [BioImage Archive](https://www.ebi.ac.uk/bioimage-archive/) for division, motility and neuronal stacks. Commission a DNA insert against a reviewed molecular model. | Inspect each deposit and contributor’s terms. Prefer CC0 or CC BY 4.0 with complete provenance. Verify consent, specimen, scale and orientation with a microscopist. |
| 01:25–02:26 | One cast and cinematographer for hands, charcoal, iris, rail and reverse. Secure permission for a contemplative interior, city roof and mirror workshop. | Obtain signed appearance, artwork and location releases for both film and web use. Store them privately. Match charcoal, wardrobe, contact position and eyeline across days. |
| 01:55–02:34 | NASA launch and tracking cameras, an observatory mechanism and a distant Earth plate. Test Apollo-era and modern exposures against the opening point. | Keep agency and contractor rights separate. Clear music, voices and branding independently or use clean visuals only. Credit composite scale changes. |
| Throughout | Commission the D–A–E score to picture. Record isolated bow, air, charcoal, water and room tone, then book players against the locked cue sheet. | Contract for composition, synchronization, master use, performance releases, edits, territories, term, festivals, streaming and download. Cover looping, extractable files, stems and repository copies separately. |

## Rights and storage

1. Assign each candidate a stable identifier such as C03-S04-A. Record creator, title, catalog ID, canonical URL, download date, format, exact license, required credit, evidence path and SHA-256. Archive the record page and license text with the untouched master. Record any exclusions.
2. Check adaptation, public performance, synchronization, commercial use where relevant, and redistribution. The browser can download every public file. An agreement that permits only incorporation in a finished film can still forbid a separable soundtrack, proxy or public repository upload. Keep restricted source material out of Git history. When only the finished mix is cleared, distribute the muxed master alone under those terms.
3. Review [NASA’s media guidance](https://www.nasa.gov/nasa-brand-center/images-and-media/) and each credit line. Do not assume all material on an agency site has the same status. Treat partner agencies, marks, identifiable people and underlying music separately. For CC BY, retain title, author, source, license link and changes. Avoid ND for edited shots. Investigate share-alike and noncommercial restrictions before using any such candidate.
4. Use a private, versioned production store for camera originals, WAV stems and licenses. Keep a second local copy and a verified offsite backup. Use ignored masters/ for temporary local access, work/ for 24 fps edit proxies, out/ for exports. Never put contracts in public/. Use short revision suffixes and preserve original hashes when replacing proxies.
5. After approval, add the exact web derivative to public/media/ or public/art/, its new checksum and credit mapping to docs/media.json and the human-readable evidence and changes to public/ATTRIBUTION.txt. Include notices with exported video. Recheck the ledger against the locked shot list. An integrity test detects a file change. A person still has to review the grant.

## Technical decisions

React renders the website. The Remotion Player hosts the same frame-driven FirstLight component as the command-line renderer. The player resolves its assets against the current document URL. Studio and export use Remotion’s staticFile path. The project uses exact matching Remotion versions, a lockfile, and locally packaged fonts. No remote requests or keys are necessary for playback.

For sustained production, conform real clips to constant 24 fps, preserving intentional high-speed material for controlled slow motion. Use 4K or higher originals for reframing, a 3840 × 1608 finishing timeline and 1920 × 804 review copies. Allow two seconds of handles. Keep 48 kHz 24-bit WAV stems. Normalize color to a documented SDR Rec.709 pipeline before browser compositing. Check range and gamma on a reference display after H.264 encoding. Save a high-bit-depth graded mezzanine outside the web build.

Keep the 3,744-frame plan in src/story.ts. Add a separate film composition with a Sequence per shot, using frame numbers derived from the board. Use OffthreadVideo for motion plates and pre-render expensive science visualizations. Keep the audio master continuous across cuts. Retain real-time playback for reviews and use the rendered MP4 as the public viewing source if several simultaneous decoders cause drift on phones. A viewer should never have to render frames.

For Pages, favor one fast-start 720p H.264/AAC web copy around 4 Mb/s total (roughly 78 MB for 156 seconds). Check file size before committing. Keep the higher bitrate master outside Git. If quality suffers, publish a separately cleared higher-quality download outside the Pages bundle. Measure load time, seeking, drift, mobile power use and egress. Review the [Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) before promoting a public link.

## Rebuilding the study plates

The website and export use the checked-in derivatives. To change the move, retrieve the exact two JPEGs in the attribution file from their PyPI wheels using an archive reader, verify hashes, and place them under work/ as bmng.jpg and hubble.jpg. The latter has an embedded metadata warning in some ImageMagick versions. Verify 2,616,000 bytes for stars.raw. These optional commands use a C++17 compiler, ImageMagick, FFmpeg, Python, NumPy and SciPy.

~~~sh
cd work
convert bmng.jpg -depth 8 rgb:earth.raw
convert hubble.jpg -depth 8 rgb:stars.raw
g++ -std=c++17 -O3 -ffast-math ../scripts/orbit.cpp -o orbit
./orbit | ffmpeg -f rawvideo -pix_fmt rgb24 -s 1920x804 -r 24 -i - -an -c:v libx264 -pix_fmt yuv420p -crf 15 -preset fast -movflags +faststart orbit.mp4
cd ..
python scripts/score.py
mv public/media/light.wav work/light.wav
ffmpeg -i work/light.wav -b:a 256k work/light.mp3
~~~

Review new copies before replacing derivatives. Encoder builds may produce different bytes. The synthesis uses a fixed random seed. The current MP4 export measured −16.1 LUFS integrated with a −2.2 dB true peak. Preserve the headroom for the final crescendo. Check both headphones and small speakers.

## Review before picture lock

Screen the cut without the website, first without music and then with it. Ask what the two people were doing, when the scale changed and what the last point felt like. If viewers infer a literal scientific identity between the two branches, increase the gap or change the viewpoint. Check the rapid section for flashes and lost eye trace. Commission audio description and a timed sound description for release. Verify at least one mobile browser, desktop Safari and Chromium, with headphones, keyboard controls, slow connections and a complete offline render.
