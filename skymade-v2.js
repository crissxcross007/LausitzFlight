'use strict';
(() => {
 const stage=document.querySelector('.sm-services');if(!stage)return;
 const services={
 landschaft:{image:'see-tuerkis',alt:'Türkisfarbener See zwischen Wäldern in der Lausitz',category:'LANDSCHAFT & TOURISMUS',title:'Hier möchte man sein.',description:'Zeig deinen Gästen die Aussicht, die Lage und das Gefühl, bei dir anzukommen.',href:'landschaft-tourismus.html'},
 immobilien:{image:'ort-aus-der-luft',alt:'Gebäude, Gärten und ihre Umgebung aus der Luft',category:'IMMOBILIEN & GRUNDSTÜCKE',title:'Ein Haus. Das ganze Bild.',description:'Gebäude, Garten, Zufahrt und Umgebung auf einen Blick. Damit Interessenten verstehen, was deinen Ort besonders macht.',href:'immobilien-grundstuecke.html'},
 unternehmen:{image:'neuhausen-kolonne',alt:'Feuerwehrfahrzeuge auf dem Flugplatz Neuhausen/Spree',category:'UNTERNEHMEN & VEREINE',title:'Zeig, was euch bewegt.',description:'Euer Gelände, eure Arbeit und euer Miteinander. Geplant als Fotos und Filme für euren öffentlichen Auftritt.',href:'unternehmen-vereine.html'},
 gebaeude:{image:'bau-dach',alt:'Dachfläche und Gebäude aus einer erhöhten Perspektive',category:'HANDWERK & BAUDOKUMENTATION',title:'Erst sehen. Dann handeln.',description:'Schwer erreichbare sichtbare Stellen dokumentieren, Bauzustände festhalten und Absprachen mit deinem Fachbetrieb vorbereiten.',href:'dach-baudokumentation.html'},
 privat:{image:'doebern-kirche-abend',alt:'Evangelische Kirche in Döbern bei Sonnenuntergang',category:'PRIVATE ERINNERUNGEN',title:'Dein Ort. Deine Geschichte.',description:'Dein Zuhause oder dein Lieblingsplatz: Aus einem neuen Blickwinkel entstehen Erinnerungen an das Vertraute.',href:'private-erinnerungen.html'}
 };
 stage.querySelectorAll('[data-service]').forEach(button=>button.addEventListener('click',()=>{
  const item=services[button.dataset.service];if(!item)return;
  const image=stage.querySelector('.sm-service-photo');image.removeAttribute('srcset');image.src='assets/'+item.image+'.webp';image.alt=item.alt;
  stage.querySelector('#service-category').textContent=item.category;stage.querySelector('#service-heading').textContent=item.title;stage.querySelector('#service-description').textContent=item.description;stage.querySelector('#service-link').href=item.href;
  stage.querySelectorAll('[data-service]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 }));
})();
