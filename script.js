document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.site-header nav');
 if(toggle&&nav)toggle.addEventListener('click',()=>nav.classList.toggle('open'));
 const generate=document.getElementById('generate-look');
 if(generate){
  const map={everyday:'date',work:'work',date:'date',wedding:'wedding',weekend:'weekend'};
  const labels={work:'Formal / Work',date:'Smart Casual',weekend:'Streetwear',wedding:'Wedding'};
  generate.addEventListener('click',()=>{
   const occasion=document.getElementById('occasion').value;
   const mood=document.getElementById('mood').value;
   const palette=document.getElementById('palette').value;
   const key=map[occasion]||'date';
   document.querySelectorAll('.ai-look-card').forEach(card=>card.classList.toggle('is-selected',card.dataset.look===key));
   const status=document.getElementById('look-status');
   const moodText={refined:'Refined',minimal:'Minimal',bold:'Bold',relaxed:'Relaxed'}[mood];
   const paletteText={earth:'Earth tones',monochrome:'Monochrome',navy:'Navy & neutrals',light:'Light & fresh'}[palette];
   status.textContent='Your '+moodText+' '+(labels[key]||'Everyday')+' direction in '+paletteText+' is highlighted above.';
   document.querySelector('.ai-results').scrollIntoView({behavior:'smooth',block:'start'});
  });
 }
 document.querySelectorAll('.save-look').forEach(button=>button.addEventListener('click',()=>{
  button.classList.toggle('saved');button.textContent=button.classList.contains('saved')?'♥':'♡';
  button.setAttribute('aria-pressed',button.classList.contains('saved')?'true':'false');
 }));
});