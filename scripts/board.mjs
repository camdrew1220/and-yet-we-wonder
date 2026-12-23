import {writeFileSync} from 'node:fs';
import {chapters, clock, runtime, outPoint} from '../src/story.ts';

export function storyboard() {
  const blocks = chapters.map(({title, intention, shots}, i) => {
    const rows = shots.map(([start, image, sound], j) =>
      '| ' + clock(start) + '–' + clock(shots[j+1]?.[0] ?? outPoint(i)) + ' | ' + image + ' | ' + sound + ' |'
    );
    return [
      '## ' + (i+1) + ' · ' + title + ' · ' + clock(shots[0][0]) + '–' + clock(outPoint(i)),
      '',
      '![' + title + ' concept frame](../public/art/' + i + '.webp)',
      '', '*' + intention + '*', '',
      '| Time | Picture and transition | Music and sound |',
      '| --- | --- | --- |', ...rows, '',
    ].join('\n');
  });
  return [
    '# And Yet We Wonder', '',
    'Working storyboard · ' + clock(runtime) + ' · 24 fps · 2.39:1 · No dialogue',
    '',
    'The five frames are AI-generated concept art. All shots below are planned. First Light is a separate camera and sound test. Times run from first black to the next cut. A half second (.5) is 12 frames.',
    '',
    ...blocks,
    '[Direction and score](direction.md) · [Acquisition and finishing](production.md)', '',
  ].join('\n');
}
if (import.meta.main) writeFileSync('docs/storyboard.md', storyboard());
