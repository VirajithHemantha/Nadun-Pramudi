import {readGuestDisplayName} from './guest';
const WEDDING={
 groom:{si:"නදුන්",en:"Nadun"},bride:{si:"ප්‍රමුදි",en:"Pramudi"},
 parents:{
  groom:{si:["වෙහෙරගල තඹුත්තේගම පදිංචි විශ්‍රාමික යුධ හමුදා නිළධාරී","සුනිල් ජයවර්ධන සහ නෙරංජලා දමයන්ති යන"],en:["Retired Army Officer of Weheragala, Thambuththegama,","Mr Sunil Jayawardhana & Mrs\u00a0Neranjala Damayanthi"]},
  bride:{si:["රාජාංගනය ඔස්ලන් සමූහ ව්‍යාපාරයේ අධිපති","සුමිත් ප්‍රේමලාල් සහ සීතා රංජනී යන"],en:["Proprietor of Oslan Group, Rajanganaya,","Mr Sumith Premalal & Mrs\u00a0Seetha Ranjanee"]}
 },
 date:"2027-01-20",start:"09:42",deadline:"2027-01-20",
 venue:{si:"නිම්තෙර ලේක් රිසෝට්",en:"Nimthera Lake Resort"},
 town:{si:"වැව පාර, රාජාංගණය",en:"Wewa Road, Rajanganaya"},
 map:"https://maps.app.goo.gl/qUr1ryY1tP8AeYRQA?g_st=iw",
 whatsapp:"",rsvpEndpoint:import.meta.env.VITE_GOOGLE_SCRIPT_URL,
 schedule:[["poruwa","09:42"],["celebration","11:00","15:00"]]
};
const ART={"bouquet": "0 0 231 249", "outline": "0 0 183 219", "couple": "0 0 627 730", "venueArt": "0 0 767 279", "bouquet2": "0 0 276 280", "spray": "0 0 231 262", "ringsArt": "0 0 185 164", "countRose": "0 0 257 252", "single": "0 0 209 201"};
const COPY={
si:{wishFailed:"පිළිතුර ලැබුණි. සුබ පැතුම යුවළට කෙළින්ම යවන්න.",tapEnvelope:"විවෘත කිරීමට කවරය ඔබන්න",tabHome:"මුල",tabDate:"දිනය",tabVenue:"ස්ථානය",tabRsvp:"පිළිතුර",navLabel:"ඇරයුමේ කොටස්",flowers:"මල් වැස්ස",wedding:"මංගල ඇරයුම",and:"සහ",open:"ඇරයුම විවෘත කරන්න",intro:"හදවත් දෙකක්… එකම ආදර කතාවක්.",bless:"දෙපවුලේ ආශීර්වාදයෙන්",son:"දෙපළගේ දයාබර පුත්",daughter:"දෙපළගේ දයාබර දියණිය",invite:"නව දිවියට පා තබන මේ සුබ මොහොතේ අප සමඟ එක්වන්නට ඔබට සෙනෙහසින් ඇරයුම් කරමු.",dear:"ආදරණීය {guest} ඔබට, ",count:"අපේ සොඳුරු දිනයට",countSub:"ආදරයෙන් දින ගනිමු…",married:"අපි යුග දිවියට පිවිසුණෙමු!",units:["දින","පැය","මිනිත්තු","තත්පර"],meet:"අප හමුවන තැන",welcome:"අමුත්තන් පිළිගැනීම",poruwa:"පෝරුවේ චාරිත්‍ර",celebration:"මංගල උත්සවය",range:"{from} සිට {to} දක්වා",lunch:"මංගල භෝජනය",directions:"ගමන් මඟ බලන්න",saveDate:"දිනය සුරකින්න",rsvp:"පැමිණීම දන්වන්න",seat:"ඔබ වෙනුවෙන් අසුනක් වෙන් කර ඇත.",fullName:"ඔබගේ නම",nameHint:"සම්පූර්ණ නම",attend:"ඔබ සහභාගි වෙනවාද?",yes:"ඔව්",no:"නැහැ",guests:"අමුත්තන් ගණන",wish:"ඔබේ සුබ පැතුම",send:"පිළිතුර යවන්න",sending:"යවමින් පවතී…",wa:"WhatsApp මඟින් යවන්න",by:"කරුණාකර {date} දිනට පෙර දන්වන්න.",closed:"පිළිතුරු භාරගන්නා දිනය අවසන් වී ඇත.",draft:"ඔබේ පිළිතුර සූදානම්. WhatsApp විවෘත කර යුවළට එය යවන්න.",saved:"ඔබේ පිළිතුර ලැබුණා. ස්තූතියි!",invalid:"කරුණාකර ඔබේ නම ඇතුළත් කරන්න.",closing:"අපේ සතුට ඔබ සමඟයි.",farewell:"අපේ සොඳුරු දිනයේ ඔබත් අප සමඟ රැඳෙන්න.",signOff:"ආදරයෙන්, දෙපවුලේ ආරාධනයයි.",callG:"මනාලයා අමතන්න",callB:"මනාලිය අමතන්න",contactNote:"ඇමතුම් සඳහා දුරකථන අංක තවම එක් කර නැත.",mute:"සංගීතය නිහඬ කරන්න",unmute:"සංගීතය වාදනය කරන්න",muted:"සංගීතය නිහඬයි",playing:"සංගීතය වාදනය වේ",audioFail:"සංගීතය ඇරඹීමට පහළ දකුණු බොත්තම ඔබන්න.",reopen:"කවරයට ආපසු",less:"එක් අයෙකු අඩු කරන්න",more:"එක් අයෙකු වැඩි කරන්න",language:"ආරාධනයේ භාෂාව",portrait:"මංගල ඇඳුමින් සැරසුණු යුවළගේ සිතුවම",hotel:"නිම්තෙර ලේක් රිසෝට්",am:"පෙ.ව.",pm:"ප.ව.",reply:"මංගල ඇරයුමට පිළිතුර",accept:"සතුටින් සහභාගි වෙමි.",decline:"මෙවර පැමිණීමට නොහැකියි.",months:"ජනවාරි පෙබරවාරි මාර්තු අප්‍රේල් මැයි ජූනි ජූලි අගෝස්තු සැප්තැම්බර් ඔක්තෝබර් නොවැම්බර් දෙසැම්බර්".split(" ")},
en:{wishFailed:"Attendance saved. Please share your wish directly with the couple.",tapEnvelope:"Tap the envelope to open",tabHome:"Home",tabDate:"Date",tabVenue:"Venue",tabRsvp:"RSVP",navLabel:"Invitation sections",flowers:"Falling flowers",wedding:"A Wedding Invitation",and:"&",open:"Open the invitation",intro:"Two hearts, one love story.",bless:"With our parents’ blessings",son:"Their beloved son",daughter:"Their beloved daughter",invite:"As we take our first steps into married life, we would love to look up and see you there to share the moment with us.",dear:"Dear {guest}, ",count:"Until our wedding day",countSub:"Counting the days with love…",married:"We are married!",units:["Days","Hours","Minutes","Seconds"],meet:"Where we’ll meet",welcome:"Welcome reception",poruwa:"Poruwa ceremony",celebration:"Wedding celebration",range:"{from} to {to}",lunch:"Wedding luncheon",directions:"Get directions",saveDate:"Add to calendar",rsvp:"Will you join us?",seat:"We have saved a seat for you.",fullName:"Your name",nameHint:"Full name",attend:"Will you attend?",yes:"Yes",no:"No",guests:"Number of guests",wish:"Your wedding wish",send:"Send your reply",sending:"Sending…",wa:"Send with WhatsApp",by:"Kindly reply by {date}.",closed:"The RSVP deadline has passed.",draft:"Your reply is ready. Open WhatsApp and send it to the couple.",saved:"Your reply has been received. Thank you!",invalid:"Please enter your name.",closing:"Our joy is yours to share.",farewell:"Be with us on the day we begin our life together.",signOff:"With love, from both our families.",callG:"Call the groom",callB:"Call the bride",contactNote:"Contact numbers will be added by the families.",mute:"Mute music",unmute:"Play music",muted:"Music muted",playing:"Music is playing",audioFail:"Tap the music button at the bottom right to start the track.",reopen:"Return to the cover",less:"Remove one guest",more:"Add one guest",language:"Invitation language",portrait:"Wedding illustration of the bride and groom in ivory",hotel:"Nimthera Lake Resort",am:"AM",pm:"PM",reply:"Wedding RSVP",accept:"I will gladly attend.",decline:"I am unable to attend."}
};
const byId=id=>document.getElementById(id),list=s=>[...document.querySelectorAll(s)];
const NS="http://www.w3.org/2000/svg",svg=(tag,attrs={})=>{const n=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n};
function art(id,view,cls="art"){const s=svg("svg",{viewBox:view,class:cls,"aria-hidden":"true"});s.append(svg("use",{href:"#"+id,width:"100%",height:"100%"}));return s}
const icon=(id,cls="ic")=>art(id,"0 0 24 24",cls);
function addDecoration(host,id,position){
  const span=document.createElement("span");span.className="floral "+position;
  span.append(art(id,ART[id]));host.append(span)
}
list(".frameArt").forEach(host=>{
  const layout=host.dataset.frame;
  const design={cover:[["bouquet","f1"],["outline","f2"]],letter:[["single","f4"]],count:[["countRose","f1"],["outline","f2"]],venue:[["single","f1"]],reply:[["single","f1"],["outline","f2"]],end:[["bouquet2","f3"],["spray","f2"]]}[layout];
  design.forEach(([id,pos])=>addDecoration(host,id,pos));host.append(art("ribbon","0 0 420 200","ribbon a"),art("ribbon","0 0 420 200","ribbon b"))
});
byId("portrait").append(art("couple",ART.couple));byId("hotel").append(art("venueArt",ART.venueArt));byId("rings").append(art("ringsArt",ART.ringsArt));
list(".orn").forEach(el=>el.append(art("motif","0 0 30 20","")));
let lang="si",t=COPY.si,opened=false,animating=false,seats=1,feedback="",busy=false,confirmed=false,serverClosed=false,noticeTimer=0;
const params=new URLSearchParams(location.search);
const guestName=(params.get("guest")||readGuestDisplayName()).trim().slice(0,100);
const inviteSeats=Number(params.get("seats"));const limit=Number.isInteger(inviteSeats)&&inviteSeats>0?Math.min(12,inviteSeats):12;
if(inviteSeats>0)seats=limit;
const audio=byId("audio");audio.volume=.6;
let quiet=false;try{quiet=localStorage.getItem("ivory-music-muted")==="1"}catch{}
const stamp=(day,time)=>new Date(day+"T"+time+":00+05:30");
const starts=stamp(WEDDING.date,WEDDING.start);
const expires=new Date(WEDDING.deadline+"T23:59:59.999+05:30").getTime();
function dateText(iso){const [y,m,d]=iso.split("-").map(Number);return lang==="si"?y+" "+t.months[m-1]+" "+d:new Intl.DateTimeFormat("en-GB",{year:"numeric",month:"long",day:"numeric",timeZone:"Asia/Colombo"}).format(stamp(iso,"12:00"))}
function timeText(v){const [h,m]=v.split(":").map(Number);const p=h<12?t.am:t.pm;return lang==="si"?p+" "+(h%12||12)+"."+String(m).padStart(2,"0"):(h%12||12)+":"+String(m).padStart(2,"0")+" "+p}
function names(){return WEDDING.groom[lang]+" "+t.and+" "+WEDDING.bride[lang]}
function translate(value){
  lang=value;t=COPY[lang];document.documentElement.lang=lang;document.title=names()+" · "+t.wedding;
  list("[data-k]").forEach(e=>e.textContent=t[e.dataset.k]);list("[data-person]").forEach(e=>e.textContent=WEDDING[e.dataset.person][lang]);
  list(".switch").forEach(el=>el.setAttribute("aria-label",t.language));list(".switch button").forEach(b=>b.setAttribute("aria-pressed",String(b.lang===lang)));
  list("[data-parents]").forEach(el=>el.replaceChildren(...WEDDING.parents[el.dataset.parents][lang].map(name=>{const line=document.createElement("span");line.textContent=name;return line})));
  byId("waxGroom").textContent=Array.from(WEDDING.groom.en.trim())[0]||"";
  byId("waxBride").textContent=Array.from(WEDDING.bride.en.trim())[0]||"";
  byId("open").setAttribute("aria-label",t.open);byId("dock").setAttribute("aria-label",t.navLabel);list("[data-date]").forEach(el=>el.textContent=dateText(WEDDING.date));
  byId("letter").textContent=(guestName?t.dear.replace("{guest}",guestName):"")+t.invite;
  byId("portrait").setAttribute("aria-label",t.portrait);byId("hotel").setAttribute("aria-label",t.hotel);byId("venueName").textContent=WEDDING.venue[lang];byId("town").textContent=WEDDING.town[lang];byId("backCover").setAttribute("aria-label",t.reopen);byId("backCover").textContent=WEDDING.groom.en.charAt(0)+" · "+WEDDING.bride.en.charAt(0);
  byId("events").replaceChildren(...WEDDING.schedule.map(([key,v,until])=>{const row=document.createElement("li"),label=document.createElement("span"),time=document.createElement("time");label.textContent=t[key];time.textContent=until?t.range.replace("{from}",timeText(v)).replace("{to}",timeText(until)):timeText(v);row.append(icon(key==="celebration"?"lunch":key),label,time);return row}));
  byId("mapLink").href=WEDDING.map;byId("guest").placeholder=t.nameHint;byId("guest").setCustomValidity("");byId("minus").setAttribute("aria-label",t.less);byId("plus").setAttribute("aria-label",t.more);
  list("#clock small").forEach((el,i)=>el.textContent=t.units[i]);tick();formState();soundState();byId("soundStatus").hidden=true
}
list(".switch button").forEach(b=>b.onclick=()=>translate(b.lang));
for(let i=0;i<4;i++){const div=document.createElement("div");div.append(document.createElement("b"),document.createElement("small"));byId("clock").append(div)}
function tick(){const s=Math.max(0,Math.floor((starts-Date.now())/1000));byId("clock").hidden=!s;byId("married").hidden=!!s;[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].forEach((n,i)=>byId("clock").children[i].firstChild.textContent=String(n).padStart(2,"0"));if(Date.now()>expires&&!byId("controls").disabled)formState()}
const motionQuery=matchMedia("(prefers-reduced-motion:reduce)");
function petals(){
  const field=byId("petals");
  const gentle=motionQuery.matches;
  field.replaceChildren();
  const total=gentle?9:18;
  for(let i=0;i<total;i++){
    const flower=document.createElement("span");
    flower.className="faller";
    const x=[4,12,83,91,21,76,47,6,68,32,95,16,58,80,25,89,39,72][i];
    flower.style.setProperty("--x",x+"%");
    flower.style.setProperty("--size",(i%3===0?21+i%5:13+i%4)+"px");
    flower.style.setProperty("--drift",(i%2===0?28:-24)+"px");
    flower.style.setProperty("--speed",((gentle?17:10)+(i%6)*1.2)+"s");
    flower.style.setProperty("--sway",(2.1+(i%4)*.5)+"s");
    flower.style.setProperty("--delay",-(i*(gentle?2.1:1.05))+"s");
    flower.append(art(i%3===0?"blossom":"loosePetal","0 0 24 24","fallArt"));
    field.append(flower);
  }
}
motionQuery.addEventListener?.("change",petals);
const dockLinks=list("#dock a");
function highlightSection(){
  if(!opened)return;
  let current="home";
  for(const link of dockLinks){
    const id=link.hash.slice(1);
    if(byId(id).getBoundingClientRect().top<innerHeight*.43)current=id;
  }
  dockLinks.forEach(link=>{if(link.hash==="#"+current)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current")});
}
let scrollPending=false;
function requestHighlight(){
  if(scrollPending)return;
  scrollPending=true;requestAnimationFrame(()=>{scrollPending=false;highlightSection()});
}
window.addEventListener("scroll",requestHighlight,{passive:true});
window.addEventListener("resize",requestHighlight);
function soundState(){
  const enabled=opened?!audio.paused&&!quiet:!quiet;const label=enabled?t.mute:t.unmute;
  byId("soundUse").setAttribute("href",enabled?"#volume":"#mute");byId("sound").setAttribute("aria-label",label);byId("sound").setAttribute("aria-pressed",String(enabled));byId("sound").title=label
}
function notice(key){clearTimeout(noticeTimer);const el=byId("soundStatus");el.textContent=t[key];el.hidden=false;noticeTimer=setTimeout(()=>el.hidden=true,2400)}
function play(){audio.play().then(soundState).catch(()=>{soundState();notice("audioFail")})}
function remember(){try{localStorage.setItem("ivory-music-muted",quiet?"1":"0")}catch{}}
byId("sound").onclick=()=>{
  if(!opened){quiet=!quiet;remember();soundState();if(quiet){audio.pause();notice("muted")}else{play()};return}
  if(!audio.paused){quiet=true;audio.pause();notice("muted")}else{quiet=false;play()}remember();soundState()
};audio.onplay=audio.onpause=soundState;
byId("open").onclick=()=>{
  if(animating||opened)return;animating=true;opened=true;
  if(!quiet)play();
  byId("page").inert=false;byId("cover").classList.add("opening");byId("open").disabled=true;
  setTimeout(()=>{byId("cover").hidden=true;byId("dock").hidden=false;requestHighlight();byId("cover").classList.remove("opening");document.body.classList.remove("sealed");window.scrollTo({top:0,behavior:"instant"});byId("first").focus({preventScroll:true});animating=false;soundState()},motionQuery.matches?1590:2430)
};
byId("backCover").onclick=()=>{opened=false;byId("dock").hidden=true;audio.pause();byId("page").inert=true;byId("cover").hidden=false;byId("open").disabled=false;document.body.classList.add("sealed");window.scrollTo({top:0,behavior:"instant"});byId("open").focus({preventScroll:true});soundState()};
byId("calendar").onclick=()=>{
 const link=document.createElement("a");
 link.href="/assets/nadun-pramudi.ics";
 link.download="nadun-pramudi.ics";
 link.click();
};
function attending(){return document.querySelector('input[name="attendance"]:checked').value==="yes"}
function formState(){const closed=serverClosed||Date.now()>expires;byId("controls").disabled=closed||busy||confirmed;byId("deadline").textContent=closed?t.closed:"";byId("number").textContent=seats;byId("minus").disabled=seats<=1;byId("plus").disabled=seats>=limit;byId("countRow").hidden=!attending();byId("send").querySelector("span").textContent=busy?t.sending:t.send;byId("status").textContent=t[feedback]||"";byId("wa").hidden=feedback!=="draft"||closed;if(feedback==="draft")byId("wa").href=replyUrl()}
byId("minus").onclick=()=>{seats=Math.max(1,seats-1);feedback="";formState()};byId("plus").onclick=()=>{seats=Math.min(limit,seats+1);feedback="";formState()};byId("form").addEventListener("input",()=>{feedback="";byId("guest").setCustomValidity("");formState()});
function replyUrl(){const text=[t.reply+" · "+names(),byId("guest").value.trim(),attending()?t.accept:t.decline,attending()?t.guests+" · "+seats:"",byId("wish").value.trim()].filter(Boolean).join("\n");return "https://wa.me/"+WEDDING.whatsapp.replace(/\D/g,"")+"?text="+encodeURIComponent(text)}
byId("form").onsubmit=async e=>{
  e.preventDefault();if(busy||confirmed||serverClosed||Date.now()>expires||byId("honeypot").value){formState();return}
  if(!byId("guest").value.trim()){byId("guest").setCustomValidity(t.invalid);byId("guest").reportValidity();return}
  if(!WEDDING.rsvpEndpoint){feedback="draft";formState();byId("wa").focus();return}
  busy=true;formState();const cancel=new AbortController(),timer=setTimeout(()=>cancel.abort(),12000);
  try{
    const name=byId("guest").value.trim();
    const count=attending()?seats:0;
    const invitedAs=[guestName,count>1?count+" guests":""].filter(Boolean).join(" · ");
    async function submit(action,fields){
      const body=new URLSearchParams({action,name,invitedAs,...fields});
      const res=await fetch(WEDDING.rsvpEndpoint,{method:"POST",body,signal:cancel.signal,credentials:"omit"});
      if(!res.ok||!(await res.json()).ok)throw Error("Unconfirmed");
    }
    await submit("rsvp",{guests:String(count)});
    confirmed=true;
    feedback="saved";
    const message=byId("wish").value.trim();
    if(message)await submit("wish",{message});
  }catch{feedback=confirmed?"wishFailed":"draft"}finally{clearTimeout(timer);busy=false;formState()}
};
byId("guest").value=guestName;translate(lang);petals();setInterval(tick,1000);



/* The supplied Sansala face uses FM keyboard encoding, not Unicode.
   Keep all source strings, accessible text, form values and outgoing messages in
   Unicode. Only the aria-hidden display layer uses the original font's glyphs.
   FM code points cross-checked against the font and UCSC/Malinthe's mapping:
   https://gist.github.com/nipunadodan/92f4fac6608ff084c6367a317d1d3a1e */
const SANSALA_BASE={අ:'w',ආ:'wd',ඇ:'we',ඈ:'wE',ඉ:'b',ඊ:'B',උ:'W',ඌ:'W!',ඍ:'R',එ:'t',ඒ:'ta',ඓ:'ft',ඔ:'T',ඕ:'´',ඖ:'T!',ක:'l',ඛ:'L',ග:'.',ඝ:'>',ඞ:'X',ඟ:'Õ',ච:'p',ඡ:'P',ජ:'c',ඣ:'CO',ඤ:'[',ඥ:'{',ඦ:'`c',ට:'g',ඨ:'G',ඩ:'v',ඪ:'V',ණ:'K',ඬ:'~',ත:';',ථ:':',ද:'o',ධ:'O',න:'k',ඳ:'|',ප:'m',ඵ:'M',බ:'n',භ:'N',ම:'u',ඹ:'U',ය:'h',ර:'r',ල:',',ව:'j',ශ:'Y',ෂ:'I',ස:'i',හ:'y',ළ:'<',ෆ:'*','ං':'x','ඃ':'#'};
const SANSALA_FORMS={
 'ි':{ද:'È',ඳ:'¢',ඨ:'À',ඛ:'Å',ච:'Ñ',ර:'ß',ට:'á',ඩ:'ä',ඬ:'ç',ධ:'ê',ථ:'Ó',බ:'ì',ජ:'ð',ම:'ñ',ඹ:'ô',ව:'ú',ඡ:'ý',ණ:'‚'},
 'ී':{ද:'§',ඳ:'£',ඨ:'Á',ඡ:'Â',ඛ:'Ç',ර:'Í',ඪ:'Î',ථ:'Ò',ජ:'Ô',ච:'Ö',ඵ:'Ú',ට:'à',ඩ:'ã',ඬ:'é',ධ:'ë',බ:'î',ම:'ó',ඹ:'ö',ව:'ù',ණ:'Œ'},
 'ු':{ක:'l=',ග:'.=',ත:';=',ශ:'Y=',භ:'N=',ර:'re',ල:'¨',ළ:'¿',ද:'ÿ',ඳ:'÷'},
 'ූ':{ක:'l+',ග:'.+',ත:';+',ශ:'Y+',භ:'N+',ර:'rE',ල:'Æ',ද:'¥',ඳ:'ª'},
 '්':{ර:'¾',ඛ:'Ä',ච:'É',ජ:'Ê',ට:'Ü',ඩ:'â',ඬ:'å',ධ:'è',බ:'í',ම:'ï',ඹ:'ò',ව:'õ',ඡ:'þ'}
};
function sansalaWord(word){
 const source=word.normalize('NFC').replace(/[\u200c\u200d]/g,'');
 let out='';
 for(let i=0;i<source.length;i++){
  const c=source[i];let glyph=SANSALA_BASE[c];if(!glyph)return null;
  let conjunct='';
  if(source[i+1]==='්'&&/[රය]/.test(source[i+2]||'')&&c!=='ර'){
   conjunct=source[i+2]==='ර'?'%':'H';i+=2;
  }else if(c==='ක'&&source.slice(i+1,i+3)==='්ෂ'){glyph='Ì';i+=2}
  const mark=source[i+1];
  if(mark&&/[ාැෑිීුූෘෲෙේෛොෝෞ්]/.test(mark)){
   i++;
   if(!conjunct&&SANSALA_FORMS[mark]?.[c]){out+=SANSALA_FORMS[mark][c];continue}
   if(c==='ර'&&(mark==='ැ'||mark==='ෑ')){out+=mark==='ැ'?'/':'?';continue}
   if(mark==='ෙ')glyph='f'+glyph+conjunct;
   else if(mark==='ේ')glyph='f'+(SANSALA_FORMS['්'][c]||glyph+'a')+conjunct;
   else if(mark==='ෛ')glyph='ff'+glyph+conjunct;
   else if(mark==='ො'||mark==='ෝ'||mark==='ෞ')glyph='f'+glyph+conjunct+({'ො':'d','ෝ':'da','ෞ':'!'})[mark];
   else glyph+=conjunct+({'ා':'d','ැ':'e','ෑ':'E','ි':'s','ී':'S','ු':'q','ූ':'Q','ෘ':'D','ෲ':'DD','්':'a'})[mark];
  }else glyph+=conjunct;
  out+=glyph;
 }
 return out;
}
function paintSansala(root=document.body){
 // Only the visual hint is legacy encoded; editable values stay Unicode.
 const nameField=document.getElementById('guest');
 if(nameField&&document.documentElement.lang==='si')nameField.placeholder=COPY.si.nameHint.replace(/[\u0d80-\u0dff\u200c\u200d]+/g,w=>sansalaWord(w)||w);
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(node){
  return /[\u0d80-\u0dff]/.test(node.data)&&!node.parentElement.closest('script,style,svg,textarea,input,.sansalaWord')?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
 }}),nodes=[];
 while(walker.nextNode())nodes.push(walker.currentNode);
 for(const node of nodes){
  const parts=node.data.split(/([\u0d80-\u0dff\u200c\u200d]+)/g),fragment=document.createDocumentFragment();
  for(const part of parts){
   const encoded=/[\u0d80-\u0dff]/.test(part)?sansalaWord(part):null;
   if(encoded===null){fragment.append(document.createTextNode(part));continue}
   const wrap=document.createElement('span'),accessible=document.createElement('span'),visual=document.createElement('span');
   wrap.className='sansalaWord';accessible.className='unicodeText';accessible.textContent=part;
   visual.className='sansalaVisual';visual.setAttribute('aria-hidden','true');visual.textContent=encoded;
   wrap.append(accessible,visual);fragment.append(wrap);
  }
  node.replaceWith(fragment);
 }
}
// A single observer also covers validation, countdown completion and language swaps.
const sansalaObserver=new MutationObserver(()=>{sansalaObserver.disconnect();paintSansala();observeSansala()});
function observeSansala(){sansalaObserver.observe(document.body,{subtree:true,childList:true,characterData:true})}
paintSansala();observeSansala();
// Copying an invitation must copy the original Sinhala, never legacy key codes.
document.addEventListener('copy',event=>{
 if(document.activeElement.matches('input,textarea'))return;
 const selection=getSelection();if(!selection.rangeCount||!event.clipboardData)return;
 const copy=selection.getRangeAt(0).cloneContents();if(!copy.querySelector('.sansalaWord'))return;
 copy.querySelectorAll('.sansalaVisual').forEach(el=>el.remove());
 event.clipboardData.setData('text/plain',copy.textContent);event.preventDefault();
});

