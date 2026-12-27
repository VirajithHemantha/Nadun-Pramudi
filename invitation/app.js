'use strict';
const opening=document.getElementById('opening');
const invitation=document.getElementById('invitation');
const openButton=document.getElementById('open-invitation');
const audio=document.getElementById('music');
const musicButton=document.getElementById('music-toggle');
const statusText=document.getElementById('music-status');
const art=document.getElementById('couple-art');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let isOpen=false,drawingStarted=false;
audio.volume=.32;
audio.loop=false;
const musicStartSeconds=20;
let musicPrimed=false;
function cueMusicStart(){
  if(musicPrimed||audio.readyState<1||!Number.isFinite(audio.duration)||audio.duration<=0)return;
  try{audio.currentTime=audio.duration>musicStartSeconds?musicStartSeconds:0;musicPrimed=true;}catch{}
}
// Personalized links: /Mr.%20Sanjaya shows the guest's name (always set as plain text).
function readGuestName(){
  const raw=window.location.pathname.replace(/^\/+|\/+$/g,'');
  if(!raw||raw.includes('/'))return '';
  try{
    const name=decodeURIComponent(raw).replace(/\s+/g,' ').trim().slice(0,80);
    return /^(admin|index)(\.html)?$/i.test(name)?'':name;
  }catch{return '';}
}
const guestName=readGuestName();
if(guestName){
  const guest=document.createElement('strong');
  guest.className='guest-name';guest.textContent=guestName;
  document.getElementById('invitation-message').replaceChildren('We cordially invite',guest,'to celebrate our special day with us.');
}
art.dataset.phase='waiting';
function updateMusic(){
  const playing=!audio.paused&&!audio.ended;
  musicButton.classList.toggle('playing',playing);
  musicButton.setAttribute('aria-pressed',String(playing));
  musicButton.setAttribute('aria-label',playing?'Pause background music':'Play background music');
  musicButton.title=playing?'Pause music':'Play music';
}
function playMusic(){
  statusText.textContent='';
  cueMusicStart();
  const play=audio.play();
  if(play)play.catch(()=>{updateMusic();statusText.textContent='Music is paused. Tap the sound button to play.';});
}
audio.addEventListener('play',updateMusic);
audio.addEventListener('pause',updateMusic);
audio.addEventListener('error',()=>{updateMusic();statusText.textContent='Music could not load.';});
audio.addEventListener('loadedmetadata',cueMusicStart);
audio.addEventListener('durationchange',cueMusicStart);
audio.addEventListener('ended',()=>{musicPrimed=false;cueMusicStart();playMusic();});
musicButton.addEventListener('click',()=>{if(audio.paused)playMusic();else audio.pause();});
// Ink is inline, so there is no runtime tracing or drawing delay.
const outlineImage=new Image();
const outlineReady=new Promise(resolve=>{outlineImage.onload=()=>resolve(true);outlineImage.onerror=()=>resolve(false);});
outlineImage.src='/assets/nadun-pramudi-outline.webp?v=20';
const colorImage=new Image();
const colorReady=new Promise(resolve=>{colorImage.onload=()=>resolve(true);colorImage.onerror=()=>resolve(false);});
colorImage.src='/assets/nadun-pramudi-couple.webp';
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function drawCouple(){
  if(drawingStarted||!isOpen)return;
  drawingStarted=true;
  const lineLoaded=await outlineReady;
  if(!lineLoaded){await colorReady;art.dataset.phase='complete';return;}
  art.dataset.phase='ink';
  await delay(2700);
  art.dataset.phase='outline';
  await delay(650);
  const loaded=await colorReady;
  if(!loaded){art.dataset.phase='outline';return;}
  art.dataset.phase='wash';
  await delay(3100);
  art.dataset.phase='complete';
}
document.querySelectorAll('.hero-note,.invitation-message,.ornament,.time-details,.venue-message,.closing-copy,.section-title').forEach(el=>el.classList.add('scroll-reveal','highlight'));
const highlights=[...document.querySelectorAll('.highlight')];
function observeHighlights(){
  if(!('IntersectionObserver' in window)){highlights.forEach(el=>el.classList.add('visible'));drawCouple();return;}
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      if(entry.target===art)drawCouple();else entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  },{threshold:.4,rootMargin:'0px 0px -15px 0px'});
  highlights.forEach(el=>observer.observe(el));observer.observe(art);
}
openButton.addEventListener('click',()=>{
  if(isOpen)return;
  isOpen=true;document.documentElement.classList.add('motion-enabled');
  playMusic();musicButton.hidden=false;document.getElementById("bottom-nav").hidden=false;
  invitation.inert=false;invitation.removeAttribute('aria-hidden');invitation.classList.add('is-open');
  opening.classList.add('leaving');
  window.scrollTo({top:0,behavior:'instant'});
  setTimeout(()=>{
    opening.hidden=true;document.body.classList.remove('is-closed');
    const heading=document.querySelector('.ceremony-title');heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});
    observeHighlights();
  },reducedMotion.matches?0:650);
});

const navigation=document.getElementById('bottom-nav');
const navLinks=[...document.querySelectorAll('.bottom-nav a[href^="#"]')];
function setActiveNavigation(id){
  navLinks.forEach(link=>{
    if(link.getAttribute('href')==='#'+id)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
navLinks.forEach(link=>link.addEventListener('click',()=>setActiveNavigation(link.getAttribute('href').slice(1))));
if('IntersectionObserver' in window){
  const sectionObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting)setActiveNavigation(entry.target.id);});
  },{rootMargin:'-15% 0px -50% 0px',threshold:0});
  navLinks.forEach(link=>{const section=document.querySelector(link.getAttribute('href'));if(section)sectionObserver.observe(section);});
}
const weddingStarts=new Date('2027-01-20T09:42:00+05:30').getTime();
const weddingEnds=new Date('2027-01-21T00:00:00+05:30').getTime();
function getCountdownState(now){
  if(now>=weddingEnds)return {status:'past',label:'A day to remember'};
  if(now>=weddingStarts)return {status:'celebrating',label:'Today is our day'};
  const seconds=Math.max(0,Math.floor((weddingStarts-now)/1000));
  return {status:'counting',days:Math.floor(seconds/86400),hours:Math.floor(seconds%86400/3600),minutes:Math.floor(seconds%3600/60),seconds:seconds%60};
}
function renderCountdown(){
  const state=getCountdownState(Date.now());
  const timer=document.getElementById('countdown');
  if(state.status!=='counting'){
    timer.hidden=true;document.getElementById('countdown-title').textContent=state.label;return;
  }
  timer.hidden=false;
  for(const unit of ['days','hours','minutes','seconds']){
    const value=String(state[unit]).padStart(2,'0');
    const element=timer.querySelector('[data-unit="'+unit+'"]');
    if(element.textContent!==value)element.textContent=value;
  }
}
renderCountdown();setInterval(renderCountdown,1000);
