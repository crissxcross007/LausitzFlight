'use strict';
async function include(id,file){const el=document.getElementById(id);if(!el)return;try{const r=await fetch(file);if(!r.ok)throw Error(r.status);el.innerHTML=await r.text()}catch{el.innerHTML='<p class="load-error">Menü konnte nicht geladen werden. <a href="index.html">Start</a> · <a href="leistungen.html">Leistungen</a> · <a href="aufnahmen.html">Einblicke</a> · <a href="filme.html">Filme</a> · <a href="ueber-mich.html">Über mich</a> · <a href="kontakt.html">Preise & Kontakt</a> · <a href="impressum.html">Impressum</a> · <a href="datenschutz.html">Datenschutz</a></p>'}}
(async()=>{await Promise.all([include('site-header','header.html'),include('site-footer','footer.html')]);const b=document.querySelector('.menu-toggle'),n=document.getElementById('navigation');b?.addEventListener('click',()=>{const open=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',String(open));n?.classList.toggle('open',open)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&b?.getAttribute('aria-expanded')==='true'){b.setAttribute('aria-expanded','false');n?.classList.remove('open');b.focus()}});const p=location.pathname.split('/').pop()||'index.html';document.querySelectorAll('#navigation a').forEach(a=>{if(a.getAttribute('href')===p)a.setAttribute('aria-current','page')});document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());})();
const dialog=document.createElement('dialog');dialog.setAttribute('aria-label','Bildansicht');dialog.innerHTML='<button class="lightbox-close" aria-label="Bildansicht schließen">×</button><img alt=""><p class="lightbox-caption"></p>';document.body.append(dialog);let opener=null;
document.querySelectorAll('a[data-lightbox]').forEach(a=>a.addEventListener('click',e=>{if(!dialog.showModal)return;e.preventDefault();opener=a;const image=a.querySelector('img');dialog.querySelector('img').src=a.href;dialog.querySelector('img').alt=image?.alt||'';dialog.querySelector('.lightbox-caption').textContent=a.dataset.caption||image?.alt||'';dialog.showModal()}));
dialog.querySelector('button').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});dialog.addEventListener('close',()=>{dialog.querySelector('img').removeAttribute('src');opener?.focus()});
async function enhanceVideos(){
 let videos;try{const r=await fetch('data/videos.json');if(!r.ok)return;videos=await r.json()}catch{return}
 for(const [key,v]of Object.entries(videos)){
  const valid=Boolean(v.youtubeId&&/^[-_a-zA-Z0-9]{11}$/.test(v.youtubeId));if(!valid&&!v.pending)continue;
  document.querySelectorAll('[data-video="'+key+'"]').forEach(target=>{
   if(target.dataset.videoReady)return;target.dataset.videoReady='true';
   if(!target.classList.contains('sky-film'))target.classList.add('sky-gallery-film');
   function renderConsent(){
    target.replaceChildren();const poster=target.dataset.videoPoster;
    if(poster&&/^assets\/[\w/.-]+\.(webp|jpg|jpeg|png)$/.test(poster)){const image=document.createElement('img');image.className='video-poster';image.src=poster;image.alt='';image.loading='lazy';target.append(image)}
    const box=document.createElement('div');box.className='video-consent';
    const play=document.createElement('span');play.className='video-play';play.textContent='▷';play.setAttribute('aria-hidden','true');
    const title=document.createElement('h3');title.textContent=v.title;
    if(!valid){const status=document.createElement('span');status.className='sky-film-pending';status.textContent='Film folgt';const note=document.createElement('p');note.textContent='Die Bilder aus diesem Projekt kannst du schon jetzt entdecken.';const link=document.createElement('a');link.href='aufnahmen.html#forst-145-jahre';link.className='sky-button';link.textContent='Projektbilder ansehen';box.append(title,status,note,link);target.append(box);return;}
    const button=document.createElement('button');button.type='button';button.className='sky-button';button.textContent='YouTube-Film laden';
    const text=document.createElement('p');text.append('Mit dem Laden stimmst du der Datenübermittlung an YouTube / Google zu. ');const privacy=document.createElement('a');privacy.href='datenschutz.html#youtube';privacy.textContent='Mehr zum Datenschutz';text.append(privacy);
    const direct=document.createElement('a');direct.href='https://www.youtube.com/watch?v='+v.youtubeId;direct.textContent='Alternativ auf YouTube ansehen';direct.className='video-direct';direct.target='_blank';direct.rel='noopener noreferrer';
    box.append(play,title,button,text,direct);target.append(box);
    button.addEventListener('click',()=>{
     const frame=document.createElement('iframe');frame.src='https://www.youtube-nocookie.com/embed/'+v.youtubeId+'?autoplay=1&rel=0';frame.title=v.title;frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';
     const close=document.createElement('button');close.type='button';close.className='video-close';close.textContent='Video schließen';close.addEventListener('click',()=>{renderConsent();target.querySelector('.video-consent button').focus()});const fallback=document.createElement('a');fallback.href='https://www.youtube.com/watch?v='+v.youtubeId;fallback.target='_blank';fallback.rel='noopener noreferrer';fallback.className='video-open-external';fallback.textContent='Auf YouTube ansehen';target.replaceChildren(frame,close,fallback);close.focus();
    });
   }renderConsent();
  });
 }
}enhanceVideos();

const motionButton=document.querySelector('.motion-toggle');motionButton?.addEventListener('click',()=>{const paused=motionButton.getAttribute('aria-pressed')!=='true';motionButton.setAttribute('aria-pressed',String(paused));motionButton.textContent=paused?'Bewegung fortsetzen':'Bewegung pausieren';motionButton.setAttribute('aria-label',paused?'Bildbewegung fortsetzen':'Bildbewegung pausieren');document.querySelector('.flight-hero')?.classList.toggle('is-paused',paused)});
document.addEventListener('click',event=>{document.querySelectorAll('.nav-services details[open]').forEach(d=>{if(!d.parentElement.contains(event.target))d.open=false})});document.addEventListener('keydown',event=>{if(event.key==='Escape')document.querySelectorAll('.nav-services details[open]').forEach(d=>{d.open=false;d.querySelector('summary').focus()})});
