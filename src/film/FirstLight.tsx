import {AbsoluteFill, Audio, interpolate, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';

export const study = {fps: 24, width: 1920, height: 804, durationInFrames: 384};
type Input = {webBase?: string};

export function FirstLight({webBase}: Input) {
  const frame = useCurrentFrame();
  // Studio mounts public/ at its own path. Pages may be served below a repo prefix.
  const src = (name: string) => webBase ? new URL('media/' + name, webBase).href : staticFile('media/' + name);
  const opacity = interpolate(frame, [0, 7, 54, 319, 371, 383], [0, 0, 1, 1, 0, 0]);

  return <AbsoluteFill style={{backgroundColor: 'black'}}>
    <OffthreadVideo src={src('orbit.mp4')} muted pauseWhenBuffering
      style={{width: '100%', height: '100%', opacity}} />
    <Audio src={src('light.mp3')} pauseWhenBuffering />
  </AbsoluteFill>;
}
