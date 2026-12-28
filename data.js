const KUONA_KEY='kuona_v2';
const KUONA_DEFAULT={
 brand:'KUONA',tagline:'Ótica premium',logo:'',
 heroTitle:'O olhar,\nà altura.',heroSub:'Armações de assinatura, feitas para o teu rosto.',heroCta:'Ver a coleção',heroCtaLink:'#loja',heroVideo:'',city:'Moçambique',
 heroImgs:['assets/foto-01.jpg','assets/foto-02.jpg','assets/foto-03.jpg'],
 marquee:'ÓPTICOS — SOL — LENTES — EXAME DE VISTA — ',
 catTitle:'Três olhares',
 cats:[
  {name:'Ópticos',img:'assets/foto-04.jpg',note:'Para todos os dias'},
  {name:'Sol',img:'assets/foto-05.jpg',note:'Presença que protege'},
  {name:'Assinatura',img:'assets/foto-06.jpg',note:'Peças raras'}],
 shopTitle:'A coleção',
 fitTitle:'Um atelier, não uma loja',fitText:'Prova com calma. Ajustamos ponte, hastes e lentes ao teu rosto, até assentarem como se tivessem nascido contigo.',fitImg:'assets/foto-07.jpg',
 lensTitle:'Lentes à tua medida',
 lenses:[
  {name:'Visão simples',price:2500,img:'assets/foto-08.jpg'},
  {name:'Progressivas',price:8900,img:'assets/foto-09.jpg'},
  {name:'Fotocromáticas',price:6400,img:'assets/foto-10.jpg'}],
 galleryTitle:'Em editorial',
 gallery:['assets/foto-11.jpg','assets/foto-12.jpg','assets/foto-13.jpg','assets/foto-14.jpg','assets/foto-15.jpg','assets/foto-16.jpg','assets/foto-17.jpg','assets/foto-18.jpg'],
 quote:'«Finalmente uma armação que assenta no meu rosto — e toda a gente pergunta onde comprei.»',quoteName:'Cliente KUONA',
 bookTitle:'Marca o teu exame',bookText:'Escolhe o dia. Nós tratamos do resto.',
 fee:350,adminPass:'admin123',whatsapp:'258840000000',phone:'+258 84 000 0000',email:'ola@kuona.co.mz',address:'Av. Julius Nyerere, Moçambique',hours:'Seg–Sáb · 08:30–17:30',
 products:[
  {id:'p1',name:'Marfim',cat:'Ópticos',price:7900,img:'assets/foto-19.jpg',desc:'Metal fino dourado, leveza absoluta.',lens:'52 mm',bridge:'18 mm',temple:'140 mm',stock:8},
  {id:'p2',name:'Ébano',cat:'Sol',price:8900,img:'assets/foto-20.jpg',desc:'Preto profundo, linhas de alfaiate.',lens:'54 mm',bridge:'17 mm',temple:'145 mm',stock:11},
  {id:'p3',name:'Âmbar',cat:'Sol',price:8400,img:'assets/foto-21.jpg',desc:'Tartaruga quente, espírito de viagem.',lens:'55 mm',bridge:'18 mm',temple:'145 mm',stock:6},
  {id:'p4',name:'Prata',cat:'Ópticos',price:6900,img:'assets/foto-22.jpg',desc:'Aço escovado, perfil sereno.',lens:'53 mm',bridge:'19 mm',temple:'142 mm',stock:14},
  {id:'p5',name:'Escultura',cat:'Assinatura',price:11900,img:'assets/foto-23.jpg',desc:'Forma escultural, peça de autor.',lens:'56 mm',bridge:'18 mm',temple:'145 mm',stock:5},
  {id:'p6',name:'Risca',cat:'Assinatura',price:9900,img:'assets/foto-24.jpg',desc:'Grafismo fino, atitude máxima.',lens:'54 mm',bridge:'17 mm',temple:'148 mm',stock:7},
  {id:'p7',name:'Espelho',cat:'Sol',price:9400,img:'assets/foto-25.jpg',desc:'Lente espelhada, presença imediata.',lens:'58 mm',bridge:'16 mm',temple:'145 mm',stock:9},
  {id:'p8',name:'Noite',cat:'Assinatura',price:10900,img:'assets/foto-26.jpg',desc:'Preto lacado com brilho de joia.',lens:'55 mm',bridge:'18 mm',temple:'146 mm',stock:6},
  {id:'p9',name:'Círculo',cat:'Ópticos',price:7400,img:'assets/foto-27.jpg',desc:'Redondo dourado, clássico sem esforço.',lens:'50 mm',bridge:'20 mm',temple:'142 mm',stock:10},
  {id:'p10',name:'Clara',cat:'Ópticos',price:8200,img:'assets/foto-28.jpg',desc:'Transparente ampla, luz no rosto.',lens:'54 mm',bridge:'18 mm',temple:'144 mm',stock:9},
  {id:'p11',name:'Perfil',cat:'Sol',price:9600,img:'assets/foto-29.jpg',desc:'Sol redondo dourado, presença de perfil.',lens:'52 mm',bridge:'19 mm',temple:'145 mm',stock:7},
  {id:'p12',name:'Névoa',cat:'Assinatura',price:11200,img:'assets/foto-30.jpg',desc:'Branco escultural, peça de galeria.',lens:'55 mm',bridge:'17 mm',temple:'146 mm',stock:5}],
 orders:[],bookings:[],clients:[],chat:[{from:'loja',text:'Olá! Como podemos ajudar com o teu olhar?'}]
};
/* perf: imagens separadas em hero.js (capa) + fotos.js (resto, adiado). Nos dados ficam tokens
   assets/foto-XX.jpg; kuonaLoad resolve os que ja chegaram e kuonaSave volta a gravar as imagens
   expandidas, no mesmo formato de sempre (chave kuona_v2 e campos intactos; guardados antigos
   com base64 continuam a abrir tal e qual). */
const kuonaPend=v=>typeof v==='string'&&v.startsWith('assets/');
function kuonaWalk(o,fn){if(Array.isArray(o))o.forEach((v,i)=>{if(typeof v==='string')o[i]=fn(v);else kuonaWalk(v,fn)});
 else if(o&&typeof o==='object')Object.keys(o).forEach(k=>{const v=o[k];if(typeof v==='string')o[k]=fn(v);else kuonaWalk(v,fn)});return o}
function kuonaResolve(o){const F=window.KUONA_FOTOS||{};return kuonaWalk(o,v=>kuonaPend(v)&&F[v.slice(7)]?F[v.slice(7)]:v)}
function kuonaLoad(){try{const s=localStorage.getItem(KUONA_KEY);if(s){const d=JSON.parse(s);const m=Object.assign({},structuredClone(KUONA_DEFAULT),d);
 return kuonaResolve(m)}}catch(e){}return kuonaResolve(structuredClone(KUONA_DEFAULT))}
function kuonaSave(d){try{const F=window.KUONA_FOTOS||{};const c=kuonaWalk(structuredClone(d),v=>kuonaPend(v)&&F[v.slice(7)]?F[v.slice(7)]:v);
 localStorage.setItem(KUONA_KEY,JSON.stringify(c))}catch(e){alert('Imagem demasiado grande para guardar neste aparelho. Usa uma imagem mais leve.')}}
const mt=n=>String(Math.round(Number(n||0))).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' MT';
