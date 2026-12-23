import {createRoot} from 'react-dom/client';
import {useEffect, useRef, useState, type ReactNode} from 'react';
import {Player} from '@remotion/player';
import {PointOfLight, proof} from './film/Proof';
import {chapters, clock, outPoint, runtime} from './story';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import './site.css';

declare global {
  interface Window { reviewAssets?: Record<string,string> }
}
const asset = (path: string) => window.reviewAssets?.[path] ?? new URL(path,document.baseURI).href;

type Panel = 'About' | 'Credits' | 'Storyboard' | 'A Point of Light' | number;
const number = (index: number) => String(index + 1).padStart(2,'0');

function Arrow({diagonal=false}) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.5" style={{transform: diagonal ? 'rotate(-45deg)' : undefined}} aria-hidden>
    <path d="M2 12h19m-8-8 8 8-8 8" />
  </svg>;
}

function Modal({title, close, children}: {title: string; close: () => void; children: ReactNode}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return <dialog ref={ref} aria-label={title} className={title === 'A Point of Light' ? 'theater' : ''}
    onCancel={close} onClick={e => {if (e.target === ref.current) close();}}>
    <div className="inside">
      <button className="close" onClick={close} aria-label="Close">
        <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor"><path d="m3 3 14 14m0-14L3 17"/></svg>
      </button>
      {children}
    </div>
  </dialog>;
}

function Chapter({index}: {index: number}) {
  const chapter = chapters[index];
  return <section className="chapter">
    <img src={asset('art/' + index + '.webp')} alt="" />
    <div className="overline">Chapter {number(index)} · {clock(chapter.shots[0][0])} – {clock(outPoint(index))}</div>
    <h2>{chapter.title}</h2>
    <p className="intention">{chapter.intention}</p>
    {chapter.shots.map(([start,picture,sound]) =>
      <div key={start} className="shot">
        <span>{clock(start)}</span>
        <div>{picture}<div className="sound">{sound}</div></div>
      </div>
    )}
  </section>;
}

function Contents({panel, open}: {panel: Panel; open: (panel: Panel) => void}) {
  if (typeof panel === 'number') return <>
    <Chapter index={panel} />
    <div className="steps">
      <button onClick={() => open('Storyboard')}>Full storyboard</button>
      {panel < chapters.length-1 && <button onClick={() => open(panel+1)}>{chapters[panel+1].title}<Arrow /></button>}
    </div>
  </>;
  switch (panel) {
    case 'A Point of Light': return <>
      <div className="overline">A Point of Light · Film study</div>
      <Player component={PointOfLight} compositionWidth={proof.width} compositionHeight={proof.height}
        fps={proof.fps} durationInFrames={proof.durationInFrames}
        inputProps={{source: asset('media/proof.mp4')}} acknowledgeRemotionLicense
        controls autoPlay style={{width:'100%'}} errorFallback={() =>
          <p>Playback failed. Try reloading in a browser with H.264 support.</p>} />
      <details><summary>About this study</summary>
        <p>A speck of light gives way to a night sky. The Sun turns. Light crosses a ridge, a forest and the ocean. In the deep, a jellyfish pulses. As the strings rise, a spiral, a branching thread and a dark circle each pass between two worlds.</p>
        <p>The music stops. Earth hangs above the Moon, then recedes to the original point. This wordless, 34-second proof uses observed imagery and a temporary orchestral score.</p>
        <button className="link" onClick={() => open('Credits')}>View credits <Arrow /></button>
      </details>
    </>;
    case 'Storyboard': return <>
      <div className="overline">Working cut · {clock(runtime)}</div>
      <h2>Storyboard</h2>
      <p>Five chapters, illustrated with frames from the proof. Each shot pairs a camera direction with a sound cue.</p>
      {chapters.map((ch, i) => <Chapter key={ch.title} index={i} />)}
    </>;
    case 'About': return <>
      <div className="overline">About the film</div>
      <h2>And Yet <em>We Wonder</em></h2>
      <p>A jellyfish moves through water that sunlight has never reached. Far above it, a star sheds its outer layers. For a moment, the two fill the same circle.</p>
      <p>This wordless film follows light from a distant spiral to the chambers of a shell, from the rim of a bubble to the membrane of a cell. An eye opens. A telescope turns.</p>
      <p>There is a whole world here, going about its life in the dark.</p>
      <p className="sound">In preproduction · Five chapters · Planned runtime {clock(runtime)}</p>
      <button className="link" onClick={() => open('Storyboard')}>Explore the storyboard <Arrow /></button>
    </>;
    case 'Credits': return <>
      <div className="overline">Credits & sources</div>
      <h2>A Point of Light</h2>
      <p>William Anders photographed Earth above the Moon on Apollo 8. The Sun comes from NASA’s Solar Dynamics Observatory. NOAA Ocean Exploration filmed the jellyfish at Enigma Seamount.</p>
      <p>With Milky Way, mountain, forest and ocean footage by Erhan Dayi, Marek Piwnicki, Julien Goettelmann and Mario Krimer. Telescope imagery from NASA, ESA, the Hubble Heritage Team and ESO.</p>
      <p>Shell by Chris 73 / Wikimedia Commons (CC BY-SA 3.0). Microscopy by ZEISS Microscopy and iris by Matt Ming (CC BY 2.0). Crops and color adjustments are documented in the credits below.</p>
      <p>Original temporary score with recordings from Versilian Studios Community Edition. No agency endorsement is implied.</p>
      <a className="link" href={asset('ATTRIBUTION.txt')} target="_blank" rel="noreferrer">Attribution & licenses <Arrow diagonal /></a>
    </>;
  }
}

function App() {
  const [panel, setPanel] = useState<Panel | null>(null);
  const [ambient, setAmbient] = useState(false);
  const [full, setFull] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const changed = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', changed);
    return () => document.removeEventListener('fullscreenchange', changed);
  }, []);

  function toggleMusic() {
    const track = audio.current!;
    track.volume = .35;
    if (ambient) track.pause();
    else track.play().catch(() => setAmbient(false));
  }
  function playProof() {
    audio.current!.pause();
    setPanel('A Point of Light');
  }

  return <main>
    <div className="sky" />
    <header>
      <img className="mark" src={asset('mark.svg')} alt="" />
      <nav aria-label="Film">
        <a className="active" aria-current="page" href="#">The Film</a>
        <button onClick={() => setPanel('About')}>About</button>
        <button onClick={() => setPanel('Credits')}>Credits</button>
      </nav>
      <div className="utility">
        <audio preload="none" ref={audio} loop src={asset('media/ambience.mp3')}
          onPlay={() => setAmbient(true)} onPause={() => setAmbient(false)} />
        <button className="ambient" aria-pressed={ambient} aria-label="Ambient music" onClick={toggleMusic}>
          <span className="wave" aria-hidden>{[6,13,20,10,15,8,4].map((h,i) =>
            <i key={i} style={{height:h,animationDelay:(i*-.24)+'s'}} />)}</span>
          <span>Ambience {ambient ? 'on' : 'off'}</span>
        </button>
        {document.fullscreenEnabled && <button className="expand" aria-label={full ? 'Exit fullscreen' : 'Enter fullscreen'}
          onClick={() => full ? document.exitFullscreen() : document.documentElement.requestFullscreen()}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d={full ? 'M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3' : 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6'} />
          </svg>
        </button>}
      </div>
    </header>
    <section className="intro">
      <div className="overline"><b />A cinematic short film</div>
      <h1>And Yet<br />We <em>Wonder</em></h1>
      <p>A point of light. A living world.</p>
      <button className="play" onClick={playProof}>
        <svg width="17" height="18" viewBox="0 0 17 18" fill="currentColor" aria-hidden>
          <path d="M2 2Q2 .4 3.6 1.3L15 8Q16.6 9 15 10L3.6 16.7Q2 17.6 2 16Z" />
        </svg>
        Play preview <span>00:34</span>
      </button>
    </section>
    <section className="chapters" aria-label="Film chapters">
      <div className="section-head">
        <h2 className="overline">Film chapters</h2><div />
        <button onClick={() => setPanel('Storyboard')}>View storyboard <Arrow diagonal /></button>
      </div>
      <div className="strip">
        {chapters.map((ch,i) =>
          <button key={ch.title} onClick={() => setPanel(i)} className="card">
            <img src={asset('art/'+i+'.webp')} alt="" />
            <span><small>{number(i)}</small>{ch.title}</span>
          </button>)}
      </div>
    </section>
    {panel !== null && <Modal key={panel} title={typeof panel === 'number' ? chapters[panel].title : panel}
      close={() => setPanel(null)}><Contents panel={panel} open={setPanel} /></Modal>}
  </main>;
}
createRoot(document.getElementById('root')!).render(<App />);
