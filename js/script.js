
console.log("PitchShift A initialized");

const wavesurfer = WaveSurfer.create({
  container:'#waveform',
  height:160,
  waveColor:'#90a4ae',
  progressColor:'#2962ff',
  backend:'WebAudio'
});

const playlist = [{"title": "Leçon 5-Let's groove-Arnaud Martin.mp3", "file": "assets/Leçon 5-Let's groove-Arnaud Martin.mp3"}, {"title": "Leçon 3-Sur la ligne de départ duo V2.mp3", "file": "assets/Leçon 3-Sur la ligne de départ duo V2.mp3"}, {"title": "Leçon 7-Dis sonnes duos croches .mp3", "file": "assets/Leçon 7-Dis sonnes duos croches .mp3"}, {"title": "Leçon 3-Rock sur le do VCQ.m4a", "file": "assets/Leçon 3-Rock sur le do VCQ.m4a"}, {"title": "Leçon 4-Funky mix V2.m4a", "file": "assets/Leçon 4-Funky mix V2.m4a"}, {"title": "Leçon 2-Trois notes à deux VCQ.mp3", "file": "assets/Leçon 2-Trois notes à deux VCQ.mp3"}, {"title": "Leçon 2-Mon premier concert VCQ.m4a", "file": "assets/Leçon 2-Mon premier concert VCQ.m4a"}, {"title": "Leçon 6-Zouk cuivré VCQ.mp3", "file": "assets/Leçon 6-Zouk cuivré VCQ.mp3"}, {"title": "Leçon 5-Récap VCQ.mp3", "file": "assets/Leçon 5-Récap VCQ.mp3"}, {"title": "Leçon 6-Berceuse-Valse V2.mp3", "file": "assets/Leçon 6-Berceuse-Valse V2.mp3"}];
const playlistDiv = document.getElementById('playlist');

let pitchNode = null;

function setupPitchNode() {
  const ac = wavesurfer.backend.ac;
  Tone.setContext(ac);

  pitchNode = new Tone.PitchShift({
    pitch: 0,
    windowSize: 0.1
  }).toDestination();

  const gain = wavesurfer.backend.gainNode;
  try { gain.disconnect(); } catch(e){}
  gain.connect(pitchNode._input);
}

playlist.forEach((track,i)=>{
  const row=document.createElement('div');
  row.className='playlist-item';

  const span=document.createElement('span');
  span.textContent=track.title;

  const btn=document.createElement('button');
  btn.className='btn small';
  btn.textContent='▶️';
  btn.onclick=(e)=>{e.stopPropagation(); loadTrack(i,true);};

  row.appendChild(span);
  row.appendChild(btn);
  playlistDiv.appendChild(row);
});

function loadTrack(i, autoplay=false){
  console.log("Load:", playlist[i].file);
  wavesurfer.load(playlist[i].file);
  wavesurfer.once('ready', ()=>{
    setupPitchNode();
    if(autoplay) wavesurfer.play();
  });
}

if(playlist.length>0) loadTrack(0,false);

document.getElementById('playBtn').onclick=()=>wavesurfer.play();
document.getElementById('pauseBtn').onclick=()=>wavesurfer.pause();
document.getElementById('stopBtn').onclick=()=>wavesurfer.stop();

const speedSlider=document.getElementById('speedSlider');
const speedVal=document.getElementById('speedVal');
speedSlider.oninput=()=>{
  const v=parseFloat(speedSlider.value);
  speedVal.textContent=v.toFixed(2)+'×';
  wavesurfer.setPlaybackRate(v);
};

const pitchSlider=document.getElementById('pitchSlider');
const pitchVal=document.getElementById('pitchVal');
pitchSlider.oninput=()=>{
  const p=parseFloat(pitchSlider.value);
  pitchVal.textContent=p;
  if(pitchNode) pitchNode.pitch=p;
};

document.getElementById("addAudioBtn").onclick = () => {
  const input=document.createElement("input");
  input.type="file";
  input.accept="audio/*";
  input.onchange=() => {
    const file=input.files[0];
    if(!file) return;
    const url=URL.createObjectURL(file);
    const track={title:file.name, file:url};
    playlist.push(track);
  };
  input.click();
};
