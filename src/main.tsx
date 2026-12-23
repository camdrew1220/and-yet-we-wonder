import {createRoot} from 'react-dom/client';
import {useEffect, useRef, useState, type ReactNode} from 'react';
import {Player} from '@remotion/player';
import {FirstLight, study} from './film/FirstLight';
import {chapters, clock, outPoint, runtime} from './story';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import './site.css';

type Panel = 'About' | 'Credits' | 'Storyboard' | 'First Light' | number;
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
  return <dialog ref={ref} aria-label={title} className={title === 'First Light' ? 'theater' : ''}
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
    <img src={'./art/' + index + '.webp'} alt="" />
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
    case 'First Light': return <>
      <div className="overline">First Light · Preview</div>
      <Player component={FirstLight} compositionWidth={study.width} compositionHeight={study.height}
        fps={study.fps} durationInFrames={study.durationInFrames}
        inputProps={{webBase: document.baseURI}} acknowledgeRemotionLicense
        controls autoPlay style={{width:'100%'}} errorFallback={() =>
          <p>Playback failed. Try reloading in a browser with H.264 support.</p>} />
      <details><summary>About this study</summary>
        <p>From darkness, a blue horizon draws back into a globe. A rising chord opens as the sun clears the rim. One high note hangs over the fading Earth, followed by silence.</p>
        <p>This 16-second camera and music test uses NASA imagery. The five chapters are still in preproduction.</p>
      </details>
    </>;
    case 'Storyboard': return <>
      <div className="overline">Working cut · {clock(runtime)}</div>
      <h2>Storyboard</h2>
      <p>Five chapters, pictured in concept art. Each shot pairs a camera direction with a sound cue.</p>
      {chapters.map((ch, i) => <Chapter key={ch.title} index={i} />)}
    </>;
    case 'About': return <>
      <div className="overline">About the film</div>
      <h2>And Yet <em>We Wonder</em></h2>
      <p>Somewhere between a star coming into being and a hand reaching for another, the universe acquired witnesses.</p>
      <p>In this wordless short, a curve first glimpsed in the arms of a galaxy returns in a shell and again in a charcoal line. An older woman guides a younger hand across a page. Before the line is finished, she lets go.</p>
      <p>What might we find if we followed that unfinished line a little farther?</p>
      <p className="sound">In preproduction · Five chapters · Planned runtime {clock(runtime)}</p>
      <button className="link" onClick={() => open('Storyboard')}>Explore the storyboard <Arrow /></button>
    </>;
    case 'Credits': return <>
      <div className="overline">Credits & sources</div>
      <h2>First Light</h2>
      <p>The preview is an original orbital visualization using NASA Earth Observatory’s Blue Marble Next Generation, distributed by Basemap, and the Hubble eXtreme Deep Field from NASA, ESA, G. Illingworth, D. Magee, P. Oesch, R. Bouwens and the HUDF09 Team, distributed by scikit-image.</p>
      <p>The camera move, simulated sunlight and original synthesized score were created for this study. The website cover and five storyboard images are AI-generated concept art. No agency endorsement is implied.</p>
      <p>Set in Cormorant Garamond and Manrope. Composed with Remotion.</p>
      <a className="link" href="./ATTRIBUTION.txt" target="_blank" rel="noreferrer">Attribution & licenses <Arrow diagonal /></a>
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
  function playStudy() {
    audio.current!.pause();
    setPanel('First Light');
  }

  return <main>
    <div className="sky" />
    <header>
      <img className="mark" src="./mark.svg" alt="" />
      <nav aria-label="Film">
        <a className="active" aria-current="page" href="./">The Film</a>
        <button onClick={() => setPanel('About')}>About</button>
        <button onClick={() => setPanel('Credits')}>Credits</button>
      </nav>
      <div className="utility">
        <audio preload="none" ref={audio} loop src="./media/light.mp3"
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
      <p>From the first light to the eyes that look back.</p>
      <button className="play" onClick={playStudy}>
        <svg width="17" height="18" viewBox="0 0 17 18" fill="currentColor" aria-hidden>
          <path d="M2 2Q2 .4 3.6 1.3L15 8Q16.6 9 15 10L3.6 16.7Q2 17.6 2 16Z" />
        </svg>
        Play preview <span>00:16</span>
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
            <img src={'./art/'+i+'.webp'} alt="" />
            <span><small>{number(i)}</small>{ch.title}</span>
          </button>)}
      </div>
    </section>
    {panel !== null && <Modal key={panel} title={typeof panel === 'number' ? chapters[panel].title : panel}
      close={() => setPanel(null)}><Contents panel={panel} open={setPanel} /></Modal>}
  </main>;
}
createRoot(document.getElementById('root')!).render(<App />);
