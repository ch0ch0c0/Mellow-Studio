(() => {
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const hero = $('.hero');
  const stars = $('#stars');
  for (let i=0;i<170;i++) {
    const star=document.createElement('i'); star.className='star'+(Math.random()>.91?' big':'');
    star.style.left=(Math.random()*100)+'%'; star.style.top=(Math.random()*75)+'%';
    star.style.setProperty('--duration',(2+Math.random()*5)+'s');
    star.style.animationDelay=(-Math.random()*6)+'s'; stars.appendChild(star);
  }
  // Train is a real HTML/CSS element travelling across the foreground.
  const train=$('#train');
  const replay=$('#replayTrain');
  replay.addEventListener('click',()=>{train.style.animation='none';void train.offsetWidth;train.style.animation='';});
  let motionOn=true;
  $('#motionMaster').addEventListener('click',e=>{
    motionOn=!motionOn; document.body.classList.toggle('motion-paused',!motionOn);
    train.classList.toggle('paused',!motionOn);
    e.currentTarget.setAttribute('aria-pressed',String(motionOn));
    e.currentTarget.innerHTML=motionOn?'<i></i> 모션 ON':'<i></i> 모션 OFF';
  });
  // Mobile menu
  $('#menuBtn').addEventListener('click',()=>$('#mainNav').classList.toggle('open'));
  $$('#mainNav a').forEach(a=>a.addEventListener('click',()=>$('#mainNav').classList.remove('open')));
  // Gentle parallax on hero city and title
  window.addEventListener('pointermove',e=>{
    if(!motionOn || matchMedia('(max-width:700px)').matches) return;
    const x=(e.clientX/innerWidth-.5), y=(e.clientY/innerHeight-.5);
    $('.distant-city').style.transform=`translate(${x*-9}px,${y*-5}px)`;
    $('.mid-city').style.transform=`translate(${x*-17}px,${y*-8}px)`;
    $('.hero-copy').style.translate=`${x*7}px ${y*5}px`;
  },{passive:true});
  // Motion lab: multi-select independent effects.
  const optionButtons=$$('.motion-option'), preview=$('#labPreview'), previewName=$('#previewName');
  const active=new Set(['galaxy']);
  const names={galaxy:'Galaxy Drift',parallax:'City Parallax',starlight:'Starlight',petals:'Petal Float',train:'Express Pass',pulse:'Window Glow',hologram:'Hologram UI',typing:'Terminal Typing',orbit:'Orbit Ring',aurora:'Aurora Wave'};
  function render(){
    Object.keys(names).forEach(k=>preview.classList.toggle('active-'+k,active.has(k)));
    optionButtons.forEach(b=>{const on=active.has(b.dataset.motion);b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));});
    $('#activeCount').textContent=String(active.size).padStart(2,'0')+' / 10 ACTIVE';
    previewName.textContent=active.size?names[[...active].at(-1)]:'No motion selected';
    if(active.has('parallax')) preview.classList.add('parallax-ready');
    else preview.classList.remove('parallax-ready');
  }
  optionButtons.forEach(b=>b.addEventListener('click',()=>{
    const key=b.dataset.motion; active.has(key)?active.delete(key):active.add(key);render();
    if(key==='train'&&active.has(key)){preview.classList.remove('active-train');void preview.offsetWidth;preview.classList.add('active-train');}
  }));
  $('#resetMotions').addEventListener('click',()=>{active.clear();render();});
  preview.addEventListener('pointermove',e=>{
    if(!active.has('parallax')) return;
    const r=preview.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    $('.preview-object').style.transform=`translate(${x*25}px,${y*18}px) rotate(${x*18}deg)`;
    $('.preview-orbit').style.translate=`${x*12}px ${y*8}px`;
  });
  preview.addEventListener('pointerleave',()=>{$('.preview-object').style.transform='';$('.preview-orbit').style.translate='';});
  render();
})();