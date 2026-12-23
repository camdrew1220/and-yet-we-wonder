import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {readFileSync, readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {chapters, clock, outPoint, runtime} from '../src/story.ts';
import {storyboard} from './board.mjs';

test('timings stay on the 24 fps grid and the climax lands on the beat', () => {
  const frames = chapters.flatMap(chapter => chapter.shots.map(([sec]) => sec * 24));
  assert.equal(frames[0], 0);
  frames.forEach((f, i) => {
    assert.ok(Number.isInteger(f) && f < (frames[i+1] ?? runtime * 24));
  });
  assert.deepEqual(frames.filter(f => f >= 3048 && f <= 3168),
    Array.from({length: 11}, (_, i) => 3048 + i * 12));
  assert.equal(clock(outPoint(4)), '02:36');
});

test('the storyboard and chapter images match the website', () => {
  assert.equal(readFileSync('docs/storyboard.md','utf8'), storyboard(), 'Run npm run board');
  chapters.forEach((_,i) => assert.ok(readFileSync('public/art/'+i+'.webp').length > 0));
});

test('published media matches the reviewed files', () => {
  const manifest = JSON.parse(readFileSync('docs/media.json','utf8'));
  const files = ['art','media'].flatMap(dir => readdirSync('public/'+dir).map(file => dir+'/'+file));
  assert.deepEqual(files.sort(), Object.keys(manifest).sort());
  for(const path of files) {
    const {sha256, credit, additionalCredit} = manifest[path];
    const actual = createHash('sha256').update(readFileSync('public/'+path)).digest('hex');
    assert.equal(actual, sha256, path);
    const ledger = readFileSync('public/ATTRIBUTION.txt','utf8');
    assert.ok(ledger.includes(credit));
    if (additionalCredit) assert.ok(ledger.includes(additionalCredit));
  }
});
