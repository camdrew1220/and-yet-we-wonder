import {AbsoluteFill, OffthreadVideo, staticFile} from 'remotion';

export const proof = {fps: 24, width: 2580, height: 1080, durationInFrames: 816};

// Keep the reviewed picture and mix together. Studio resolves public/ itself.
export function PointOfLight({source}: {source?: string}) {
  return <AbsoluteFill style={{backgroundColor: 'black'}}>
    <OffthreadVideo src={source ?? staticFile('media/proof.mp4')} pauseWhenBuffering
      style={{width: '100%', height: '100%'}} />
  </AbsoluteFill>;
}
