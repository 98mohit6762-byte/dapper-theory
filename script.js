document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.site-header nav');
 if(toggle&&nav)toggle.addEventListener('click',()=>nav.classList.toggle('open'));
 const generate=document.getElementById('generate-look');
 if(generate){
  const lookFor={everyday:'date',work:'work',date:'date',wedding:'wedding',weekend:'weekend'};
  const names={work:'Formal / Work',date:'Smart Casual',weekend:'Streetwear',wedding:'Wedding'};
  generate.addEventListener('click',()=>{
   const occasion=document.getElementById('occasion').value;
   const mood=document.getElementById('mood').value;
   const palette=document.getElementById('palette').value;
   const model=document.getElementById('model-style').value;
   const backdrop=document.getElementById('backdrop').value;
   const key=lookFor[occasion]||'date';
   document.querySelectorAll('.ai-look-card').forEach(card=>card.classList.toggle('is-selected',card.dataset.look===key));
   const words={refined:'Refined',minimal:'Minimal',bold:'Statement',relaxed:'Relaxed'};
   const colours={earth:'Earth tones',monochrome:'Monochrome',navy:'Navy & neutrals',light:'Light & fresh'};
   const models={classic:'Classic editorial model',modern:'Modern minimal model',street:'Street-style model'};
   const scenes={studio:'dark studio',urban:'urban architecture',heritage:'heritage-inspired setting'};
   document.getElementById('look-status').textContent='Your '+words[mood]+' '+(names[key]||'Everyday')+' direction in '+colours[palette]+' is highlighted. Visual direction: '+models[model]+' · '+scenes[backdrop]+'.';
   document.querySelector('.ai-results').scrollIntoView({behavior:'smooth',block:'start'});
  });
 }
 document.querySelectorAll('.save-look').forEach(button=>button.addEventListener('click',()=>{
  button.classList.toggle('saved');
  button.textContent=button.classList.contains('saved')?'♥':'♡';
  button.setAttribute('aria-pressed',button.classList.contains('saved')?'true':'false');
 }));
});