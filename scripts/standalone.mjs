// Optional offline review file. The lighter Pages bundle still uses separate media.
import {build} from 'vite';
import {readFileSync as read, writeFileSync, readdirSync, mkdirSync} from 'node:fs';

const data = path => read(path).toString('base64');
const tag = (type,path) => 'data:'+type+';base64,'+data(path);
const files = {};
for (const f of readdirSync('public/art')) files['art/'+f]=tag('image/webp','public/art/'+f);
for (const f of ['proof.mp4','ambience.mp3']) files['media/'+f]=data('public/media/'+f);
files['mark.svg']=tag('image/svg+xml','public/mark.svg');
files['ATTRIBUTION.txt']=read('public/ATTRIBUTION.txt','utf8')+'\n'+read('dist/licenses/bundle.md','utf8');

const output = (await build({
  configFile:false, base:'./', build:{write:false,cssCodeSplit:false,
    rolldownOptions:{output:{format:'iife',codeSplitting:false}}},
})).output;
const js = output.find(f=>f.fileName.endsWith('.js')).code;
const css = output.find(f=>f.fileName.endsWith('.css')).source
  .replace(/url\(\.\/([^)]+)\)/g,(_,f)=>'url('+tag('font/'+f.split('.').pop(),'dist/assets/'+f)+')')
  .replaceAll('../art/whirlpool.webp',files['art/whirlpool.webp']);
delete files['art/whirlpool.webp'];
const html=read('index.html','utf8').replace('./mark.svg',files['mark.svg'])
  .replace(/<link rel="preload".+>/,()=>'<style>'+css+'</style>')
  .replace('<script type="module" src="./src/main.tsx"></script>',()=>`<script>
 const media = window.reviewAssets=${JSON.stringify(files).replaceAll('<','\\u003c')};
 for (const [file,type] of [['media/proof.mp4','video/mp4'],['media/ambience.mp3','audio/mpeg']]){
   media[file]=URL.createObjectURL(new Blob([Uint8Array.from(atob(media[file]), c=>c.charCodeAt(0))],{type}));
 }
 media['ATTRIBUTION.txt']=URL.createObjectURL(new Blob([media['ATTRIBUTION.txt']],{type:'text/plain;charset=utf-8'}));
 </script><script>${js.replaceAll('</script','<\\/script')}</script>`);
mkdirSync('out',{recursive:true});
writeFileSync('out/review.html',html);
