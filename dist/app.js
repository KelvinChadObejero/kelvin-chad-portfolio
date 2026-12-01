/* Content is grounded in the connected GitHub account, source files and project documentation. */
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const media = matchMedia('(prefers-reduced-motion: reduce)');
const storage = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k,v) { try { localStorage.setItem(k,v); } catch { /* Preferences are optional. */ } } };
let reduceMotion = storage.get('kc-motion') === 'reduced' || media.matches;
let soundEnabled = false;
let audioContext;
let lastSound = 0;
let toastTimer;
const soundButton = $('#sound-toggle');
const motionButton = $('#motion-toggle');

function tone(kind = 'tap') {
  if (!soundEnabled || document.hidden) return;
  const now = performance.now();
  if (now - lastSound < 65) return;
  lastSound = now;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === 'suspended') audioContext.resume().catch(() => {});
    const t = audioContext.currentTime;
    const notes = kind === 'pulse' ? [130.81,196,261.63] : kind === 'open' ? [392,523.25] : kind === 'close' ? [329.63,261.63] : [660];
    notes.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const start = t + index * .045;
      const duration = kind === 'pulse' ? .65 : .16;
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency,start);
      oscillator.frequency.exponentialRampToValueAtTime(frequency * .98,start + duration);
      gain.gain.setValueAtTime(0,start);
      gain.gain.linearRampToValueAtTime(.035 / notes.length,start + .012);
      gain.gain.exponentialRampToValueAtTime(.0001,start + duration);
      oscillator.connect(gain); gain.connect(audioContext.destination);
      oscillator.start(start); oscillator.stop(start + duration);
    });
  } catch {
    soundEnabled = false;
    soundButton.setAttribute('aria-pressed','false');
    $('#sound-state').textContent = 'unavailable';
    toast('Sound is unavailable in this browser.');
  }
}
soundButton.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  soundButton.setAttribute('aria-pressed',String(soundEnabled));
  $('#sound-state').textContent = soundEnabled ? 'on' : 'off';
  if (soundEnabled) tone('open');
});
function applyMotion() {
  document.body.classList.toggle('reduce-motion',reduceMotion);
  motionButton.setAttribute('aria-pressed',String(reduceMotion));
  motionButton.setAttribute('aria-label',reduceMotion ? 'Enable animation' : 'Reduce animation');
  $('span',motionButton).textContent = reduceMotion ? 'off' : 'on';
  if (reduceMotion) $$('.reveal').forEach(el => el.classList.add('visible'));
  drawOrb();
}
motionButton.addEventListener('click', () => {
  reduceMotion = !reduceMotion;
  storage.set('kc-motion',reduceMotion ? 'reduced' : 'full');
  applyMotion(); tone();
});
media.addEventListener('change',e => { if (!storage.get('kc-motion')) { reduceMotion=e.matches; applyMotion(); } });
function toast(message) {
  clearTimeout(toastTimer);
  $('#toast').textContent=message; $('#toast').classList.add('show');
  toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3000);
}
$('#copy-email').addEventListener('click',async()=>{
  try { await navigator.clipboard.writeText('obejerochad@gmail.com'); toast('Email copied. Let’s make something good.'); tone('open'); }
  catch { toast('Email: obejerochad@gmail.com'); }
});
$$('a').forEach(el=>el.addEventListener('click',()=>tone()));
$('#year').textContent=new Date().getFullYear();

const repositories = [
  ['kelvin-chad-portfolio','This portfolio: custom motion, interactive particles, and optional sound.','applications','JavaScript'],
  ['Methodica','Modular study flows, sessions, and reflections.','applications','TypeScript'],
  ['MediKey','Native Android doctor-discovery and booking prototype.','applications','Kotlin'],
  ['Capstone-Bleh','Java desktop tic-tac-toe interface.','learning','Java'],
  ['LA6_Obejero','Food-ordering, calculator, and leap-year GUI exercises.','learning','Java'],
  ['ObejeroChad','Object-oriented person and employee management exercises.','learning','Java'],
  ['obejero-django-pos-system','Django project starter; README and ignore file only.','starters','Starter'],
  ['csit327djangoproject','Empty repository; no project source published.','starters','Empty'],
  ['CSIT342DjangoProject','Empty repository; no project source published.','starters','Empty'],
  ['Kocoa-Repository-CSIT-340','Empty repository; no project source published.','starters','Empty'],
  ['wish-list','Wish List Now repository; no project source published.','starters','Empty']
];
function renderRepositories(filter='all') {
  $('#repo-list').replaceChildren(...repositories.filter(r=>filter==='all'||r[2]===filter).map(([name,description,,language])=>{
    const link=document.createElement('a'); link.className='repo-row'; link.href=`https://github.com/KelvinChadObejero/${name}`; link.target='_blank'; link.rel='noopener noreferrer';
    const title=document.createElement('span'); title.textContent=name;
    const desc=document.createElement('p'); desc.textContent=description;
    const kind=document.createElement('span'); kind.className='repo-kind'; kind.textContent=language;
    const plus=document.createElement('span'); plus.textContent='+'; plus.setAttribute('aria-hidden','true');
    link.append(title,desc,kind,plus); link.addEventListener('click',()=>tone()); return link;
  }));
}
$$('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
  $$('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
  renderRepositories(button.dataset.filter);tone();
}));
renderRepositories();
const projects={
  methodica:{title:'Methodica',kicker:'WEB + ANDROID · TWO-PERSON TEAM',description:'Helping students turn a collection of study techniques into a practical flow: build, focus, reflect, and learn from the session.',problem:'Study tools become more useful when planning, actual study time, and reflection connect. Methodica brings these steps into a modular workspace.',contribution:'The project README assigns me reflections, the shared design system, and synchronization and community workstreams. Both developers share the data model, API contract, review, and integration. These are team responsibilities; some synchronization and community capabilities remain planned.',details:['The application supports ordered study blocks, timers, editable reflections, and progress based on saved sessions.','The web stack uses React, TypeScript, Express, Prisma and PostgreSQL. Native Android work uses Jetpack Compose.','My authored pull requests document flow persistence, timer recovery, history, import review, interface refinements, and later Android work.'],status:'Development project. Account synchronization on Android and other roadmap features remain planned. See the repository for current scope.',links:[['View source','https://github.com/KelvinChadObejero/Methodica'],['Contribution history','https://github.com/KelvinChadObejero/Methodica/pulls?q=is%3Apr+author%3AKelvinChadObejero'],['Team responsibilities','https://github.com/KelvinChadObejero/Methodica#collaboration']]},
  medikey:{title:'MediKey',kicker:'NATIVE ANDROID · KOTLIN PROTOTYPE',description:'An Android interface prototype for browsing doctors, viewing profiles, and selecting an appointment date and time.',problem:'Exploring how doctor discovery and booking can become a clear, connected mobile journey.',contribution:'This repository on my GitHub contains Kotlin activities and XML layouts for the dashboard, doctor browsing, profiles, appointment booking and history. The booking activity validates date and time selection and passes the chosen details to the history screen.',details:['Native Android project with Kotlin and XML layouts.','Separate screens explore sign-in, registration, doctor discovery, booking, history, checkout and order tracking.','Source review confirms interface flows. It does not establish a deployed healthcare service, real payment processing, or durable booking storage.'],status:'Interface prototype. The portfolio preview is an illustration of the project, not a running healthcare service.',links:[['View source','https://github.com/KelvinChadObejero/MediKey'],['Booking implementation','https://github.com/KelvinChadObejero/MediKey/blob/main/app/src/main/java/com/example/medikey/AppointmentBookingActivity.kt']]},
  gallus:{title:'Gallus / FeedSmart',kicker:'DESKTOP + MOBILE · TEAM CONTRIBUTION',description:'Contributing to a farm-management application with daily production, feed, inventory and reporting workflows across mobile and desktop.',problem:'Dense daily workflows need clear navigation, readable forms and useful feedback across different screen sizes.',contribution:'My authored contribution record includes desktop and mobile usability work, plus bug fixes. The usability change groups controls, clarifies labels and units, improves keyboard and touch access, and makes pending, missing-data and retry feedback more visible.',details:['The team application uses React and TypeScript, with Capacitor for Android and Tauri for desktop.','My focus here is the interface and usability contribution, rather than sole ownership of the complete farm-management system.','The team project remains a capstone demonstration. Source access is private, and integration and native acceptance work have documented limits.'],status:'Collaborative capstone. Repository is private; source and team materials are not reproduced here.',links:[['My GitHub profile','https://github.com/KelvinChadObejero']]}
};
let lastTrigger;
const dialog=$('#project-dialog');
$$('[data-project]').forEach(button=>button.addEventListener('click',()=>{
  const project=projects[button.dataset.project];lastTrigger=button;
  // All strings below are curated local content, never remote HTML.
  $('#dialog-content').innerHTML=`<p class="dialog-kicker">${project.kicker}</p><h2 class="dialog-title" id="dialog-title">${project.title}</h2><p class="dialog-description">${project.description}</p><div class="dialog-section"><h3>The idea</h3><p>${project.problem}</p></div><div class="dialog-section"><h3>My contribution</h3><p>${project.contribution}</p></div><div class="dialog-section"><h3>Inside the project</h3><ul>${project.details.map(d=>`<li>${d}</li>`).join('')}</ul></div><div class="dialog-links">${project.links.map(([label,url],i)=>`<a class="${i===0?'button primary':'text-button'}" href="${url}" target="_blank" rel="noopener noreferrer">${label}<span aria-hidden="true">+</span></a>`).join('')}</div><p class="dialog-note">${project.status}</p>`;
  dialog.showModal();dialog.scrollTop=0;tone('open');
}));
$('#close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{lastTrigger?.focus({preventScroll:true});tone('close');});

/* A lightweight 3D point sculpture, with no external 3D engine or downloaded assets. */
const canvas=$('#orb');
const context=canvas.getContext('2d');
const orbButton=$('#orb-button');
const points=[];
let canvasSize=0,rotation=0,pointerX=0,pointerY=0,targetX=0,targetY=0,pulse=0,frame=0,visibleOrb=true,lastFrame=0;
for(let i=0;i<1900;i++){
  const y=1-(i/1899)*2;
  const radius=Math.sqrt(1-y*y);
  const theta=Math.PI*(3-Math.sqrt(5))*i;
  points.push({x:Math.cos(theta)*radius,y,z:Math.sin(theta)*radius,index:i});
}
function resizeOrb(){canvasSize=orbButton.clientWidth;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(canvasSize*dpr);canvas.height=Math.round(canvasSize*dpr);context?.setTransform(dpr,0,0,dpr,0,0);drawOrb();}
function drawOrb(){
  if(!context||!canvasSize)return;
  const c=context,s=canvasSize,center=s/2,base=s*.325,expansion=1+pulse*.11;
  c.clearRect(0,0,s,s);
  const glow=c.createRadialGradient(center,center,base*.3,center,center,base*1.6);
  glow.addColorStop(0,'rgba(101,152,70,.08)');glow.addColorStop(1,'rgba(32,70,30,0)');c.fillStyle=glow;c.fillRect(0,0,s,s);
  // Fine orbital arcs give the point cloud a designed frame.
  c.save();c.translate(center,center);c.rotate(-.52+pointerX*.07);c.strokeStyle='rgba(174,208,133,.13)';c.lineWidth=.65;c.beginPath();c.ellipse(0,0,base*1.38,base*.43,0,0,Math.PI*2);c.stroke();c.rotate(1.3);c.beginPath();c.ellipse(0,0,base*1.26,base*.6,0,0,Math.PI*2);c.stroke();c.restore();
  const ry=rotation+pointerX*.35,rx=-.26+pointerY*.3,cy=Math.cos(ry),sy=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx);
  const rendered=points.map(p=>{
    const a=p.x*cy-p.z*sy,z0=p.x*sy+p.z*cy,b=p.y*cx-z0*sx,z=p.y*sx+z0*cx;
    const wave=1+.065*Math.sin(p.y*9+rotation*1.8)+.035*Math.cos(p.x*8-rotation);
    const perspective=2.8/(2.8-z*.35);
    return{x:center+a*base*wave*expansion*perspective,y:center+b*base*wave*expansion*perspective,z,index:p.index};
  }).sort((a,b)=>a.z-b.z);
  for(const p of rendered){const depth=(p.z+1)/2;c.fillStyle=`rgba(${Math.round(112+depth*97)},${Math.round(149+depth*98)},${Math.round(77+depth*62)},${.1+depth*.83})`;c.beginPath();c.arc(p.x,p.y,(.48+depth*1.2)*(s/550),0,Math.PI*2);c.fill();}
  c.strokeStyle='rgba(179,214,139,.23)';c.lineWidth=.7;[[.15,.3],[.82,.69],[.24,.8],[.8,.22]].forEach(([x,y])=>{c.beginPath();c.moveTo(s*x-4,s*y);c.lineTo(s*x+4,s*y);c.moveTo(s*x,s*y-4);c.lineTo(s*x,s*y+4);c.stroke();});
}
function animate(time){
  frame=0;
  if(document.hidden||!visibleOrb||reduceMotion)return;
  if(time-lastFrame>30){rotation+=.004;pointerX+=(targetX-pointerX)*.04;pointerY+=(targetY-pointerY)*.04;pulse*=.94;drawOrb();lastFrame=time;}
  frame=requestAnimationFrame(animate);
}
function startAnimation(){if(!frame&&!document.hidden&&visibleOrb&&!reduceMotion)frame=requestAnimationFrame(animate);}
function applyMotionAndStart(){applyMotion();if(reduceMotion){cancelAnimationFrame(frame);frame=0;}else startAnimation();}
orbButton.addEventListener('pointermove',e=>{const r=orbButton.getBoundingClientRect();targetX=(e.clientX-r.left)/r.width*2-1;targetY=(e.clientY-r.top)/r.height*2-1;});
orbButton.addEventListener('pointerleave',()=>{targetX=targetY=0;});
orbButton.addEventListener('click',()=>{if(!reduceMotion){pulse=1;startAnimation();}tone('pulse');});
new ResizeObserver(resizeOrb).observe(orbButton);
new IntersectionObserver(entries=>{visibleOrb=entries[0].isIntersecting;if(visibleOrb)startAnimation();else{cancelAnimationFrame(frame);frame=0;}},{threshold:0}).observe(canvas);
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else startAnimation();});
motionButton.addEventListener('click',()=>{if(reduceMotion){cancelAnimationFrame(frame);frame=0;}else startAnimation();});
media.addEventListener('change',()=>{if(reduceMotion){cancelAnimationFrame(frame);frame=0;}else startAnimation();});
applyMotionAndStart();
if(!reduceMotion&&'IntersectionObserver'in window){
  document.documentElement.classList.add('js-motion');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.08});
  $$('.reveal').forEach(el=>observer.observe(el));
}
