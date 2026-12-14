/* EchoWave — music streaming. Accounts, likes, playlists and playback live in this browser. */
(function(){
"use strict";
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem("ew_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem("ew_"+k,JSON.stringify(v))}};
const fmt=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");

/* ---------- catalogue (original artists & songs) ---------- */
const ARTISTS=[
{id:"aria-vale",name:"Aria Vale",genre:"Pop",img:"images/singer-blue.jpg",listeners:"4.8M",bio:"Dhaka-born, London-based pop storyteller. Aria's third album 'Neon Monsoon' turned late-night city rain into stadium choruses, and her live show now sells out arenas across three continents."},
{id:"kabir-noor",name:"Kabir Noor",genre:"Indie",img:"images/vocalist.jpg",listeners:"2.1M",bio:"Indie folk singer whose hushed baritone and fingerpicked guitar made 'Paper Boats' a slow-burn classic. Kabir records most of his music in a single room with one microphone."},
{id:"nova-kade",name:"NOVA KADE",genre:"Electronic",img:"images/dj.jpg",listeners:"6.3M",bio:"Electronic producer and DJ known for sunrise sets and cinematic drops. His 'Ultraviolet' tour paired modular synths with a 40-foot light wall."},
{id:"sana-reyes",name:"Sana Reyes",genre:"R&B",img:"images/singer-close.jpg",listeners:"3.6M",bio:"R&B vocalist with a velvet range and diarist's pen. Sana's 'Blue Hour' sessions were recorded live with a five-piece band in Nashville."},
{id:"the-rickshaw-club",name:"The Rickshaw Club",genre:"Indie",img:"images/guitar.jpg",listeners:"1.4M",bio:"Four friends, two guitars, one very loud harmonium. The Rickshaw Club fuse Bengali folk melodies with indie rock energy."},
{id:"elena-moss",name:"Elena Moss",genre:"Classical Crossover",img:"images/piano.jpg",listeners:"980K",bio:"Pianist and composer reimagining film scores and folk tunes for solo piano. Elena's 'Winter Rooms' was recorded on a 1928 Steinway."}
];
const ALBUMS=[
{id:"neon-monsoon",title:"Neon Monsoon",artist:"aria-vale",year:2026,img:"images/hero-concert.jpg",desc:"Aria Vale's rain-soaked pop blockbuster — twelve songs about city lights, missed trains and second chances."},
{id:"paper-boats",title:"Paper Boats",artist:"kabir-noor",year:2025,img:"images/guitar.jpg",desc:"Quiet indie folk recorded in one room, one microphone, no second takes."},
{id:"ultraviolet",title:"Ultraviolet",artist:"nova-kade",year:2026,img:"images/club.jpg",desc:"Festival-sized electronic anthems built for the last hour before sunrise."},
{id:"blue-hour",title:"Blue Hour",artist:"sana-reyes",year:2025,img:"images/singer-stage.jpg",desc:"Live-band R&B for the hour when the sky turns indigo."},
{id:"old-dhaka-radio",title:"Old Dhaka Radio",artist:"the-rickshaw-club",year:2024,img:"images/crowd.jpg",desc:"Folk melodies, indie guitars and a harmonium turned up to eleven."},
{id:"winter-rooms",title:"Winter Rooms",artist:"elena-moss",year:2026,img:"images/keys.jpg",desc:"Solo piano pieces for slow mornings and snow-light windows."}
];
const TRACKS=[
{id:"t1",title:"Neon Monsoon",artist:"aria-vale",album:"neon-monsoon",genre:"Pop",dur:214,plays:"48.2M",img:"images/hero-concert.jpg",root:220,scale:[0,3,5,7,10]},
{id:"t2",title:"Last Train to Gulshan",artist:"aria-vale",album:"neon-monsoon",genre:"Pop",dur:196,plays:"31.7M",img:"images/festival.jpg",root:247,scale:[0,2,4,7,9]},
{id:"t3",title:"Paper Boats",artist:"kabir-noor",album:"paper-boats",genre:"Indie",dur:243,plays:"22.4M",img:"images/guitar.jpg",root:196,scale:[0,2,4,7,11]},
{id:"t4",title:"Courtyard Rain",artist:"kabir-noor",album:"paper-boats",genre:"Indie",dur:228,plays:"14.9M",img:"images/listener.jpg",root:175,scale:[0,3,5,8,10]},
{id:"t5",title:"Ultraviolet Skyline",artist:"nova-kade",album:"ultraviolet",genre:"Electronic",dur:187,plays:"61.3M",img:"images/club.jpg",root:131,scale:[0,3,7,10,12]},
{id:"t6",title:"4AM Frequency",artist:"nova-kade",album:"ultraviolet",genre:"Electronic",dur:205,plays:"39.8M",img:"images/dj.jpg",root:147,scale:[0,2,3,7,10]},
{id:"t7",title:"Blue Hour Love",artist:"sana-reyes",album:"blue-hour",genre:"R&B",dur:231,plays:"27.6M",img:"images/singer-stage.jpg",root:208,scale:[0,3,5,7,10]},
{id:"t8",title:"Velvet Static",artist:"sana-reyes",album:"blue-hour",genre:"R&B",dur:202,plays:"18.1M",img:"images/singer-close.jpg",root:233,scale:[0,2,5,7,9]},
{id:"t9",title:"Rickshaw Serenade",artist:"the-rickshaw-club",album:"old-dhaka-radio",genre:"Indie",dur:178,plays:"12.3M",img:"images/crowd.jpg",root:262,scale:[0,2,4,6,9]},
{id:"t10",title:"Harmonium Heart",artist:"the-rickshaw-club",album:"old-dhaka-radio",genre:"Folk",dur:219,plays:"9.7M",img:"images/studio.jpg",root:220,scale:[0,2,4,7,9]},
{id:"t11",title:"Winter Rooms No. 1",artist:"elena-moss",album:"winter-rooms",genre:"Classical Crossover",dur:264,plays:"8.4M",img:"images/piano.jpg",root:262,scale:[0,2,4,7,11]},
{id:"t12",title:"Snowlight",artist:"elena-moss",album:"winter-rooms",genre:"Classical Crossover",dur:251,plays:"6.9M",img:"images/keys.jpg",root:294,scale:[0,2,5,7,12]},
{id:"t13",title:"City of Echoes",artist:"aria-vale",album:"neon-monsoon",genre:"Pop",dur:188,plays:"26.5M",img:"images/performer.jpg",root:208,scale:[0,3,5,8,12]},
{id:"t14",title:"Monsoon Wedding DJ Set",artist:"nova-kade",album:"ultraviolet",genre:"Electronic",dur:176,plays:"33.0M",img:"images/festival.jpg",root:139,scale:[0,3,7,8,10]},
{id:"t15",title:"Midnight Chai",artist:"kabir-noor",album:"paper-boats",genre:"Folk",dur:237,plays:"11.2M",img:"images/headphones.jpg",root:185,scale:[0,2,4,7,9]},
{id:"t16",title:"Indigo",artist:"sana-reyes",album:"blue-hour",genre:"R&B",dur:215,plays:"15.8M",img:"images/singer-blue.jpg",root:196,scale:[0,3,5,7,12]},
{id:"t17",title:"River Delta Blues",artist:"the-rickshaw-club",album:"old-dhaka-radio",genre:"Folk",dur:224,plays:"7.6M",img:"images/vocalist.jpg",root:165,scale:[0,3,5,6,10]},
{id:"t18",title:"First Light Etude",artist:"elena-moss",album:"winter-rooms",genre:"Classical Crossover",dur:198,plays:"5.3M",img:"images/studio.jpg",root:311,scale:[0,2,4,9,11]}
];
const PLAYLISTS=[
{id:"morning-raga",title:"Morning Raga Flow",desc:"Slow strings and soft piano to start the day unhurried.",img:"images/piano.jpg",tracks:["t11","t15","t12","t4","t18"]},
{id:"dhaka-nights",title:"Dhaka Nights",desc:"City pop and indie for rickshaw rides after dark.",img:"images/hero-concert.jpg",tracks:["t1","t2","t9","t13","t10"]},
{id:"workout-voltage",title:"Workout Voltage",desc:"High-tempo electronic and pop to keep the reps honest.",img:"images/club.jpg",tracks:["t5","t14","t6","t1","t13"]},
{id:"focus-frequency",title:"Focus Frequency",desc:"Low-lyric, high-concentration listening for deep work.",img:"images/headphones.jpg",tracks:["t18","t11","t6","t12","t15"]},
{id:"blue-hour-moods",title:"Blue Hour Moods",desc:"Velvet R&B and slow burners for golden-hour feelings.",img:"images/singer-stage.jpg",tracks:["t7","t16","t8","t4","t3"]},
{id:"folk-roots",title:"Folk Roots",desc:"Harmonium, guitar and river-delta storytelling.",img:"images/guitar.jpg",tracks:["t10","t17","t3","t15","t9"]}
];
const GENRES=[["Pop","images/performer.jpg"],["Electronic","images/dj.jpg"],["Indie","images/guitar.jpg"],["R&B","images/singer-close.jpg"],["Folk","images/crowd.jpg"],["Classical Crossover","images/keys.jpg"]];
const artistName=id=>(ARTISTS.find(a=>a.id===id)||{}).name||"";
const trackById=id=>TRACKS.find(t=>t.id===id);

/* ---------- toast ---------- */
function toast(title,msg,err){
  let box=$("#toasts"); if(!box){box=document.createElement("div");box.id="toasts";document.body.appendChild(box);}
  const t=document.createElement("div");t.className="toast"+(err?" err":"");
  t.innerHTML="<b>"+title+"</b><br>"+msg; box.appendChild(t);
  setTimeout(()=>{t.style.opacity="0";setTimeout(()=>t.remove(),300)},4600);
}

/* ---------- theme ---------- */
document.documentElement.dataset.theme=store.get("theme","dark");
function bindTheme(){
  const b=$("#themeBtn"); if(!b)return;
  const paint=()=>b.textContent=document.documentElement.dataset.theme==="dark"?"☀":"☾";
  paint();
  b.onclick=()=>{const n=document.documentElement.dataset.theme==="dark"?"light":"dark";
    document.documentElement.dataset.theme=n;store.set("theme",n);paint();
    toast("Theme updated",n==="dark"?"Dark mode on — easy on the eyes.":"Light mode on.");};
}

/* ---------- auth (salted hash only, never leaves the browser) ---------- */
async function hashPw(pw,salt){
  const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(salt+"::"+pw));
  return [...new Uint8Array(buf)].map(x=>x.toString(16).padStart(2,"0")).join("");
}
const users=()=>store.get("users",[]);
const currentUser=()=>{const s=store.get("session",null);return s?users().find(u=>u.email===s):null;};
function saveUser(u){const all=users();const i=all.findIndex(x=>x.email===u.email);if(i>=0)all[i]=u;else all.push(u);store.set("users",all);}
function seedUser(u){
  u.plan=u.plan||"Free"; u.likes=u.likes||["t1","t7"]; u.follows=u.follows||["aria-vale"];
  u.playlists=u.playlists||[{id:"pl-seed",name:"My Evening Mix",tracks:["t7","t3","t16"]}];
  u.recent=u.recent||["t5","t1"]; u.orders=u.orders||[];
  return u;
}
function bindAuthNav(){
  const slot=$("#authSlot"); if(!slot)return;
  const u=currentUser();
  if(u){slot.innerHTML='<a class="btn small ghost" href="dashboard.html">My Library</a> <button class="btn small" id="logoutBtn" type="button">Log out</button>';
    $("#logoutBtn").onclick=()=>{store.set("session",null);toast("Logged out","Your playlists are saved for next time, "+u.name.split(" ")[0]+".");setTimeout(()=>location.href="index.html",700);};}
  else slot.innerHTML='<a class="btn small ghost" href="login.html">Log in</a> <a class="btn small" href="signup.html">Sign up free</a>';
}
function fieldErr(input,msg){const f=input.closest(".field");if(!f)return;f.classList.add("invalid");const e=f.querySelector(".err");if(e)e.textContent=msg;}
function clearErr(input){const f=input.closest(".field");if(f)f.classList.remove("invalid");}
const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
function bindSignup(){
  const form=$("#signupForm"); if(!form)return;
  form.addEventListener("submit",async e=>{
    e.preventDefault();
    const name=$("#suName"),email=$("#suEmail"),pw=$("#suPw"),pw2=$("#suPw2");
    [name,email,pw,pw2].forEach(clearErr); let ok=true;
    if(name.value.trim().length<2){fieldErr(name,"Please enter your name.");ok=false;}
    if(!emailOk(email.value.trim())){fieldErr(email,"Enter a valid email address.");ok=false;}
    if(pw.value.length<8){fieldErr(pw,"Use at least 8 characters.");ok=false;}
    if(pw.value!==pw2.value){fieldErr(pw2,"Passwords do not match.");ok=false;}
    if(!$("#suAgree").checked){toast("One more step","Please accept the Terms and Privacy Policy to continue.",true);ok=false;}
    if(!ok)return;
    const em=email.value.trim().toLowerCase();
    if(users().some(u=>u.email===em)){fieldErr(email,"An account with this email already exists — try logging in.");return;}
    const salt=[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,"0")).join("");
    const u=seedUser({name:name.value.trim(),email:em,salt,hash:await hashPw(pw.value,salt),created:new Date().toISOString()});
    saveUser(u); store.set("session",em);
    toast("Welcome to EchoWave","Your library is ready, "+u.name.split(" ")[0]+". Press play on anything.");
    setTimeout(()=>location.href="dashboard.html",900);
  });
}
function bindLogin(){
  const form=$("#loginForm"); if(!form)return;
  form.addEventListener("submit",async e=>{
    e.preventDefault();
    const email=$("#liEmail"),pw=$("#liPw"); [email,pw].forEach(clearErr);
    const u=users().find(x=>x.email===email.value.trim().toLowerCase());
    if(!u){fieldErr(email,"No account found for this email. Create one first.");return;}
    if(await hashPw(pw.value,u.salt)!==u.hash){fieldErr(pw,"Incorrect password. Try again or reset it.");return;}
    store.set("session",u.email);
    toast("Welcome back","Logged in as "+u.name+". Your library missed you.");
    setTimeout(()=>location.href="dashboard.html",800);
  });
}
function bindForgot(){
  const form=$("#forgotForm"); if(!form)return;
  form.addEventListener("submit",async e=>{
    e.preventDefault();
    const email=$("#fpEmail"),pw=$("#fpPw"),code=$("#fpCode"); [email,pw,code].forEach(clearErr);
    const u=users().find(x=>x.email===email.value.trim().toLowerCase());
    if(!u){fieldErr(email,"No account found for this email.");return;}
    if(!u.resetCode){
      u.resetCode=String(Math.floor(100000+Math.random()*900000)); saveUser(u);
      $("#codeStep").style.display="block";
      toast("Reset code issued","Your 6-digit reset code is "+u.resetCode+" — enter it below with a new password.");
      return;
    }
    if(code.value.trim()!==u.resetCode){fieldErr(code,"That code does not match. Check and try again.");return;}
    if(pw.value.length<8){fieldErr(pw,"Use at least 8 characters.");return;}
    u.salt=[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,"0")).join("");
    u.hash=await hashPw(pw.value,u.salt); delete u.resetCode; saveUser(u);
    toast("Password updated","You can now log in with your new password.");
    setTimeout(()=>location.href="login.html",900);
  });
}
function bindContact(){
  const form=$("#contactForm"); if(!form)return;
  form.addEventListener("submit",e=>{
    e.preventDefault();
    const name=$("#ctName"),email=$("#ctEmail"),msg=$("#ctMsg"); [name,email,msg].forEach(clearErr); let ok=true;
    if(name.value.trim().length<2){fieldErr(name,"Please enter your name.");ok=false;}
    if(!emailOk(email.value.trim())){fieldErr(email,"Enter a valid email address.");ok=false;}
    if(msg.value.trim().length<10){fieldErr(msg,"Tell us a little more (10+ characters).");ok=false;}
    if(!ok)return;
    const ref="EW-"+Math.random().toString(36).slice(2,8).toUpperCase();
    const all=store.get("contactMessages",[]); all.push({ref,name:name.value.trim(),email:email.value.trim(),topic:$("#ctTopic").value,msg:msg.value.trim(),at:new Date().toISOString()});
    store.set("contactMessages",all); form.reset();
    toast("Message sent","Thanks "+name.value.trim().split(" ")[0]+" — reference "+ref+". We reply within one business day.");
  });
}
function bindNewsletter(){
  $$(".news-form").forEach(form=>form.addEventListener("submit",e=>{
    e.preventDefault(); const input=form.querySelector("input");
    if(!emailOk(input.value.trim())){toast("Check your email","That address does not look valid.",true);return;}
    const subs=store.get("newsletter",[]);
    if(subs.includes(input.value.trim().toLowerCase())){toast("Already subscribed","You are on the list — Friday's drop roundup is coming.");return;}
    subs.push(input.value.trim().toLowerCase()); store.set("newsletter",subs); input.value="";
    toast("Subscribed","New releases and playlists, every Friday. No spam, unsubscribe anytime.");
  }));
}

/* ---------- likes / follows / playlists ---------- */
function requireUser(action){
  const u=currentUser();
  if(!u){toast("Log in first","Create a free account to "+action+".");setTimeout(()=>location.href="signup.html",900);return null;}
  return u;
}
function toggleLike(id){
  const u=requireUser("save songs to your library"); if(!u)return;
  seedUser(u);
  const i=u.likes.indexOf(id);
  if(i>=0){u.likes.splice(i,1);toast("Removed from Liked Songs",trackById(id).title+" removed.");}
  else{u.likes.unshift(id);toast("Added to Liked Songs",trackById(id).title+" by "+artistName(trackById(id).artist)+".");}
  saveUser(u); refreshLikeButtons(); updatePlayerLike();
}
function refreshLikeButtons(){
  const u=currentUser(); const likes=u?(u.likes||[]):[];
  $$("[data-like]").forEach(b=>{const on=likes.includes(b.dataset.like);b.classList.toggle("liked",on);b.textContent=on?"♥":"♡";});
}
function addToPlaylistFlow(trackId){
  const u=requireUser("build playlists"); if(!u)return;
  seedUser(u);
  let modal=$("#plModal");
  if(!modal){
    modal=document.createElement("div");modal.id="plModal";modal.className="modal";
    modal.innerHTML='<div class="modal-box"><h2>Add to playlist</h2><p class="sub" id="plSongName"></p><div id="plList"></div>'+
    '<form id="plNewForm"><div class="field"><label for="plNewName">Or create a new playlist</label><input id="plNewName" type="text" placeholder="e.g. Rainy Day Dhaka"><p class="err"></p></div>'+
    '<button class="btn" type="submit" style="width:100%;justify-content:center">Create & add song</button></form>'+
    '<button class="btn ghost" type="button" id="plClose" style="width:100%;justify-content:center;margin-top:12px">Cancel</button></div>';
    document.body.appendChild(modal);
    modal.addEventListener("click",e=>{if(e.target===modal||e.target.id==="plClose")modal.classList.remove("open");});
  }
  const t=trackById(trackId);
  $("#plSongName").textContent=t.title+" — "+artistName(t.artist);
  $("#plList").innerHTML=u.playlists.length?u.playlists.map(p=>'<button class="pl-pick" type="button" data-pl="'+p.id+'"><span><b>'+p.name+'</b><br><small style="color:var(--muted)">'+p.tracks.length+" songs</small></span><span>＋</span></button>").join("")
    :'<p style="color:var(--muted);margin-bottom:14px">No playlists yet — create your first one below.</p>';
  $$("[data-pl]",modal).forEach(b=>b.onclick=()=>{
    const p=u.playlists.find(x=>x.id===b.dataset.pl);
    if(p.tracks.includes(trackId)){toast("Already in "+p.name,"That song is already on this playlist.",true);return;}
    p.tracks.push(trackId); saveUser(u); modal.classList.remove("open");
    toast("Added to "+p.name,t.title+" is now track "+p.tracks.length+" on your playlist.");
  });
  $("#plNewForm").onsubmit=e=>{
    e.preventDefault(); const name=$("#plNewName"); clearErr(name);
    if(name.value.trim().length<2){fieldErr(name,"Give your playlist a name (2+ characters).");return;}
    u.playlists.unshift({id:"pl-"+Date.now(),name:name.value.trim(),tracks:[trackId]});
    saveUser(u); modal.classList.remove("open");
    toast("Playlist created","“"+name.value.trim()+"” is in your library with "+t.title+" as its first song.");
  };
  modal.classList.add("open");
}

/* ---------- player (generative audio per track) ---------- */
const player={queue:TRACKS.map(t=>t.id),idx:0,playing:false,elapsed:0,timer:null,ctx:null,gain:null,oscTimer:null,shuffle:false,repeat:false,volume:.7};
function currentTrack(){return trackById(player.queue[player.idx])||TRACKS[0];}
function ensureAudio(){
  if(player.ctx)return;
  try{
    player.ctx=new (window.AudioContext||window.webkitAudioContext)();
    player.gain=player.ctx.createGain(); player.gain.gain.value=player.volume*.16;
    const filter=player.ctx.createBiquadFilter(); filter.type="lowpass"; filter.frequency.value=1800;
    player.gain.connect(filter); filter.connect(player.ctx.destination);
  }catch(e){player.ctx=null;}
}
function playTone(freq,when,dur,type,vol){
  if(!player.ctx)return;
  const o=player.ctx.createOscillator(),g=player.ctx.createGain();
  o.type=type; o.frequency.value=freq;
  g.gain.setValueAtTime(0,when); g.gain.linearRampToValueAtTime(vol,when+.04);
  g.gain.exponentialRampToValueAtTime(.0001,when+dur);
  o.connect(g); g.connect(player.gain); o.start(when); o.stop(when+dur+.05);
}
let step=0;
function scheduleLoop(){
  if(!player.playing||!player.ctx)return;
  const t=currentTrack(), now=player.ctx.currentTime+.05;
  const note=t.scale[step%t.scale.length], oct=step%8>=4?2:1;
  playTone(t.root*Math.pow(2,note/12)*oct,now,.85,"triangle",.5);
  if(step%2===0)playTone(t.root/2,now,1.1,"sine",.55);
  if(step%4===2)playTone(t.root*Math.pow(2,t.scale[(step+2)%t.scale.length]/12)*2,now,.5,"sine",.18);
  step++;
  player.oscTimer=setTimeout(scheduleLoop,430);
}
function paintPlayer(){
  const t=currentTrack();
  const img=$("#pImg"),title=$("#pTitle"),artist=$("#pArtist");
  if(img){img.src=t.img;img.alt=t.title;}
  if(title)title.textContent=t.title;
  if(artist)artist.textContent=artistName(t.artist);
  const play=$("#pPlay"); if(play)play.textContent=player.playing?"❚❚":"▶";
  const cur=$("#pCur"),tot=$("#pTot"),seek=$("#pSeek");
  if(cur)cur.textContent=fmt(player.elapsed);
  if(tot)tot.textContent=fmt(t.dur);
  if(seek){seek.max=t.dur; if(document.activeElement!==seek)seek.value=player.elapsed;}
  $$(".track").forEach(row=>row.classList.toggle("playing",row.dataset.track===t.id&&player.playing));
  updatePlayerLike();
}
function updatePlayerLike(){
  const b=$("#pLike"); if(!b)return;
  const u=currentUser(); const on=u&&(u.likes||[]).includes(currentTrack().id);
  b.classList.toggle("on",!!on); b.textContent=on?"♥":"♡";
}
function startPlayback(){
  ensureAudio();
  if(player.ctx&&player.ctx.state==="suspended")player.ctx.resume();
  player.playing=true; step=0;
  clearTimeout(player.oscTimer); scheduleLoop();
  clearInterval(player.timer);
  player.timer=setInterval(()=>{
    player.elapsed++;
    if(player.elapsed>=currentTrack().dur){
      if(player.repeat){player.elapsed=0;}
      else{nextTrack(true);return;}
    }
    paintPlayer();
  },1000);
  const u=currentUser();
  if(u){seedUser(u);u.recent=[currentTrack().id,...u.recent.filter(x=>x!==currentTrack().id)].slice(0,10);saveUser(u);}
  paintPlayer();
}
function pausePlayback(){
  player.playing=false; clearInterval(player.timer); clearTimeout(player.oscTimer);
  if(player.ctx)player.ctx.suspend();
  paintPlayer();
}
function playTrack(id,queueIds){
  if(queueIds&&queueIds.length)player.queue=queueIds;
  const i=player.queue.indexOf(id); player.idx=i>=0?i:0;
  player.elapsed=0;
  if(player.ctx&&player.ctx.state==="suspended")player.ctx.resume();
  startPlayback();
  const t=currentTrack();
  toast("Now playing",t.title+" — "+artistName(t.artist));
}
function nextTrack(auto){
  if(player.shuffle){player.idx=Math.floor(Math.random()*player.queue.length);}
  else player.idx=(player.idx+1)%player.queue.length;
  player.elapsed=0; startPlayback();
  if(!auto)toast("Now playing",currentTrack().title+" — "+artistName(currentTrack().artist));
}
function prevTrack(){
  if(player.elapsed>4){player.elapsed=0;paintPlayer();return;}
  player.idx=(player.idx-1+player.queue.length)%player.queue.length;
  player.elapsed=0; startPlayback();
}
function bindPlayer(){
  if(!$("#player"))return;
  $("#pPlay").onclick=()=>player.playing?pausePlayback():startPlayback();
  $("#pNext").onclick=()=>nextTrack(false);
  $("#pPrev").onclick=prevTrack;
  $("#pShuffle").onclick=e=>{player.shuffle=!player.shuffle;e.currentTarget.classList.toggle("on",player.shuffle);toast("Shuffle "+(player.shuffle?"on":"off"),player.shuffle?"EchoWave will mix your queue.":"Back to album order.");};
  $("#pRepeat").onclick=e=>{player.repeat=!player.repeat;e.currentTarget.classList.toggle("on",player.repeat);toast("Repeat "+(player.repeat?"on":"off"),player.repeat?"This song will loop.":"Queue will move on as usual.");};
  $("#pLike").onclick=()=>toggleLike(currentTrack().id);
  const seek=$("#pSeek");
  seek.addEventListener("input",()=>{player.elapsed=+seek.value;paintPlayer();});
  const vol=$("#pVol");
  vol.addEventListener("input",()=>{player.volume=+vol.value/100;if(player.gain)player.gain.gain.value=player.volume*.16;});
  paintPlayer();
}

/* ---------- rendering helpers ---------- */
function trackRow(t,i,queueIds){
  return '<div class="track" data-track="'+t.id+'"><span class="num">'+(i+1)+'</span><img src="'+t.img+'" alt="">'+
  '<div><b>'+t.title+'</b><small><a href="artist.html?id='+t.artist+'">'+artistName(t.artist)+'</a> · '+t.genre+'</small></div>'+
  '<span class="plays">'+t.plays+" plays · "+fmt(t.dur)+'</span>'+
  '<button class="mini-btn" type="button" data-like="'+t.id+'" aria-label="Like '+t.title+'">♡</button>'+
  '<span style="display:flex;gap:8px"><button class="mini-btn" type="button" data-add="'+t.id+'" aria-label="Add to playlist" title="Add to playlist">＋</button>'+
  '<button class="mini-btn" type="button" data-play="'+t.id+'" data-queue="'+(queueIds||[]).join(",")+'" aria-label="Play '+t.title+'">▶</button></span></div>';
}
function bindTrackButtons(scope){
  $$("[data-play]",scope).forEach(b=>b.onclick=()=>playTrack(b.dataset.play,b.dataset.queue?b.dataset.queue.split(","):null));
  $$("[data-like]",scope).forEach(b=>b.onclick=()=>toggleLike(b.dataset.like));
  $$("[data-add]",scope).forEach(b=>b.onclick=()=>addToPlaylistFlow(b.dataset.add));
  refreshLikeButtons(); paintPlayer();
}
function albumCard(a){
  const count=TRACKS.filter(t=>t.album===a.id).length;
  return '<div class="card"><div class="thumb"><img src="'+a.img+'" alt="'+a.title+' cover"><button class="play-fab" type="button" data-play-album="'+a.id+'" aria-label="Play '+a.title+'">▶</button></div>'+
  '<div class="body"><span class="tag">Album · '+a.year+'</span><h3 style="margin-top:8px"><a href="album.html?id='+a.id+'">'+a.title+'</a></h3>'+
  '<p class="sub"><a href="artist.html?id='+a.artist+'">'+artistName(a.artist)+'</a> · '+count+' songs</p></div></div>';
}
function playlistCard(p){
  return '<div class="card"><div class="thumb"><img src="'+p.img+'" alt="'+p.title+'"><button class="play-fab" type="button" data-play-playlist="'+p.id+'" aria-label="Play '+p.title+'">▶</button></div>'+
  '<div class="body"><span class="tag">Playlist · '+p.tracks.length+' songs</span><h3 style="margin-top:8px"><a href="playlists.html#'+p.id+'">'+p.title+'</a></h3><p class="sub">'+p.desc+'</p></div></div>';
}
function bindCardPlays(scope){
  $$("[data-play-album]",scope).forEach(b=>b.onclick=()=>{
    const ids=TRACKS.filter(t=>t.album===b.dataset.playAlbum).map(t=>t.id);
    if(ids.length)playTrack(ids[0],ids);
  });
  $$("[data-play-playlist]",scope).forEach(b=>b.onclick=()=>{
    const p=PLAYLISTS.find(x=>x.id===b.dataset.playPlaylist);
    if(p)playTrack(p.tracks[0],p.tracks);
  });
}
function bindHome(){
  const top=$("#topTracks");
  if(top){const ids=[...TRACKS].slice(0,8).map(t=>t.id);top.innerHTML=TRACKS.slice(0,8).map((t,i)=>trackRow(t,i,ids)).join("");bindTrackButtons(top);}
  const alb=$("#homeAlbums"); if(alb){alb.innerHTML=ALBUMS.map(albumCard).join("");bindCardPlays(alb);}
  const pl=$("#homePlaylists"); if(pl){pl.innerHTML=PLAYLISTS.slice(0,4).map(playlistCard).join("");bindCardPlays(pl);}
  const ar=$("#homeArtists");
  if(ar)ar.innerHTML=ARTISTS.map(a=>'<a class="artist" href="artist.html?id='+a.id+'"><img src="'+a.img+'" alt="'+a.name+'"><b>'+a.name+'</b><br><small>'+a.genre+" · "+a.listeners+" monthly listeners</small></a>").join("");
  const gr=$("#genreGrid");
  if(gr){gr.innerHTML=GENRES.map(g=>'<button class="genre" type="button" data-genre="'+g[0]+'"><img src="'+g[1]+'" alt=""><span>'+g[0]+'</span></button>').join("");
    $$("[data-genre]",gr).forEach(b=>b.onclick=()=>location.href="browse.html?genre="+encodeURIComponent(b.dataset.genre));}
  const heroPlay=$("#heroPlay"); if(heroPlay)heroPlay.onclick=()=>playTrack("t1",TRACKS.map(t=>t.id));
}
function bindBrowse(){
  const list=$("#browseList"); if(!list)return;
  const search=$("#browseSearch"),sort=$("#browseSort");
  let genre=new URLSearchParams(location.search).get("genre")||"All";
  const chips=$("#genreChips");
  const allGenres=["All",...new Set(TRACKS.map(t=>t.genre))];
  chips.innerHTML=allGenres.map(g=>'<button class="chip'+(g===genre?" on":"")+'" type="button" data-g="'+g+'">'+g+"</button>").join("");
  $$("[data-g]",chips).forEach(c=>c.onclick=()=>{genre=c.dataset.g;$$("[data-g]",chips).forEach(x=>x.classList.toggle("on",x===c));render();});
  function render(){
    const q=search.value.trim().toLowerCase();
    let rows=TRACKS.filter(t=>(genre==="All"||t.genre===genre)&&
      (t.title+" "+artistName(t.artist)+" "+t.genre).toLowerCase().includes(q));
    if(sort.value==="plays")rows.sort((a,b)=>parseFloat(b.plays)-parseFloat(a.plays));
    if(sort.value==="az")rows.sort((a,b)=>a.title.localeCompare(b.title));
    if(sort.value==="short")rows.sort((a,b)=>a.dur-b.dur);
    if(sort.value==="long")rows.sort((a,b)=>b.dur-a.dur);
    const ids=rows.map(t=>t.id);
    list.innerHTML=rows.length?rows.map((t,i)=>trackRow(t,i,ids)).join("")
      :'<div class="empty"><h3>Nothing matches that search</h3><p>Try another song, artist or genre.</p></div>';
    $("#browseCount").textContent=rows.length+" song"+(rows.length===1?"":"s")+(genre!=="All"?" in "+genre:"");
    bindTrackButtons(list);
  }
  search.addEventListener("input",render); sort.addEventListener("change",render); render();
  const alb=$("#browseAlbums"); if(alb){alb.innerHTML=ALBUMS.map(albumCard).join("");bindCardPlays(alb);}
  const ar=$("#browseArtists");
  if(ar)ar.innerHTML=ARTISTS.map(a=>'<a class="artist" href="artist.html?id='+a.id+'"><img src="'+a.img+'" alt="'+a.name+'"><b>'+a.name+'</b><br><small>'+a.genre+" · "+a.listeners+" monthly listeners</small></a>").join("");
}
function bindAlbum(){
  const box=$("#albumDetail"); if(!box)return;
  const a=ALBUMS.find(x=>x.id===new URLSearchParams(location.search).get("id"))||ALBUMS[0];
  const tracks=TRACKS.filter(t=>t.album===a.id);
  const total=tracks.reduce((s,t)=>s+t.dur,0);
  document.title=a.title+" — EchoWave";
  box.innerHTML='<div class="detail-head"><img class="cover" src="'+a.img+'" alt="'+a.title+' cover"><div>'+
  '<span class="tag">Album · '+a.year+'</span><h1>'+a.title+'</h1>'+
  '<p class="meta"><a href="artist.html?id='+a.artist+'"><b>'+artistName(a.artist)+'</b></a> · '+tracks.length+" songs · "+fmt(total)+'</p>'+
  '<p style="color:var(--muted);max-width:620px;margin-top:12px">'+a.desc+'</p>'+
  '<div class="actions"><button class="btn" type="button" id="albumPlay">▶ Play album</button>'+
  '<button class="btn ghost" type="button" id="albumShuffle">Shuffle</button>'+
  '<a class="btn ghost" href="browse.html">Browse more</a></div></div></div>'+
  '<div class="track-list" id="albumTracks">'+tracks.map((t,i)=>trackRow(t,i,tracks.map(x=>x.id))).join("")+"</div>";
  bindTrackButtons(box);
  $("#albumPlay").onclick=()=>playTrack(tracks[0].id,tracks.map(t=>t.id));
  $("#albumShuffle").onclick=()=>{player.shuffle=true;const b=$("#pShuffle");if(b)b.classList.add("on");playTrack(tracks[Math.floor(Math.random()*tracks.length)].id,tracks.map(t=>t.id));};
  const rel=$("#relatedAlbums");
  if(rel){rel.innerHTML=ALBUMS.filter(x=>x.id!==a.id).slice(0,4).map(albumCard).join("");bindCardPlays(rel);}
}
function bindArtist(){
  const box=$("#artistDetail"); if(!box)return;
  const a=ARTISTS.find(x=>x.id===new URLSearchParams(location.search).get("id"))||ARTISTS[0];
  const tracks=TRACKS.filter(t=>t.artist===a.id);
  const albums=ALBUMS.filter(x=>x.artist===a.id);
  document.title=a.name+" — EchoWave";
  box.innerHTML='<div class="detail-head"><img class="cover round" src="'+a.img+'" alt="'+a.name+'"><div>'+
  '<span class="tag">'+a.genre+" · "+a.listeners+' monthly listeners</span><h1>'+a.name+'</h1>'+
  '<p style="color:var(--muted);max-width:640px">'+a.bio+'</p>'+
  '<div class="actions"><button class="btn" type="button" id="artistPlay">▶ Play top songs</button>'+
  '<button class="btn ghost" type="button" id="followBtn">Follow</button></div></div></div>'+
  '<h2 style="margin:26px 0 14px">Popular</h2><div class="track-list">'+tracks.map((t,i)=>trackRow(t,i,tracks.map(x=>x.id))).join("")+"</div>"+
  '<h2 style="margin:36px 0 18px">Discography</h2><div class="grid">'+albums.map(albumCard).join("")+"</div>";
  bindTrackButtons(box); bindCardPlays(box);
  $("#artistPlay").onclick=()=>playTrack(tracks[0].id,tracks.map(t=>t.id));
  const paintFollow=()=>{const u=currentUser();$("#followBtn").textContent=u&&(u.follows||[]).includes(a.id)?"Following ✓":"Follow";};
  paintFollow();
  $("#followBtn").onclick=()=>{
    const u=requireUser("follow artists"); if(!u)return; seedUser(u);
    const i=u.follows.indexOf(a.id);
    if(i>=0){u.follows.splice(i,1);toast("Unfollowed "+a.name,"You will no longer get new-release alerts.");}
    else{u.follows.push(a.id);toast("Following "+a.name,"New releases will land in your library first.");}
    saveUser(u); paintFollow();
  };
  const rel=$("#relatedArtists");
  if(rel)rel.innerHTML=ARTISTS.filter(x=>x.id!==a.id).slice(0,4).map(x=>'<a class="artist" href="artist.html?id='+x.id+'"><img src="'+x.img+'" alt="'+x.name+'"><b>'+x.name+'</b><br><small>'+x.genre+" · "+x.listeners+" monthly listeners</small></a>").join("");
}
function bindPlaylists(){
  const box=$("#playlistSections"); if(!box)return;
  box.innerHTML=PLAYLISTS.map(p=>{
    const tracks=p.tracks.map(trackById);
    return '<section class="block" id="'+p.id+'" style="padding:34px 0"><div class="sec-head"><div><span class="tag">EchoWave playlist</span>'+
    '<h2 style="margin-top:8px">'+p.title+'</h2><p>'+p.desc+" · "+tracks.length+" songs</p></div>"+
    '<button class="btn" type="button" data-play-playlist="'+p.id+'">▶ Play playlist</button></div>'+
    '<div class="track-list">'+tracks.map((t,i)=>trackRow(t,i,p.tracks)).join("")+"</div></section>";
  }).join("");
  bindTrackButtons(box); bindCardPlays(box);
}
const PLANS=[
{name:"Free",price:0,blurb:"For casual listening",features:["Ad-supported streaming","Shuffle play on mobile","128 kbps audio","Create up to 5 playlists"]},
{name:"Premium",price:4.99,blurb:"Our most loved plan",hot:true,features:["Ad-free, on-demand play","320 kbps high-quality audio","Offline downloads","Unlimited playlists","Lyrics & karaoke mode"]},
{name:"Premium Family",price:9.99,blurb:"Six accounts, one bill",features:["Everything in Premium","6 individual accounts","Explicit-content controls","Shared family playlist","Priority support"]}
];
function bindPremium(){
  const box=$("#plansGrid"); if(!box)return;
  box.innerHTML=PLANS.map(p=>'<div class="plan'+(p.hot?" hot":"")+'">'+(p.hot?'<span class="badge">Most popular</span>':"")+
  "<h3>"+p.name+'</h3><p style="color:var(--muted)">'+p.blurb+'</p><p class="price">$'+p.price.toFixed(2)+'<small style="font-size:1rem;color:var(--muted)"> / month</small></p>'+
  "<ul>"+p.features.map(f=>"<li>"+f+"</li>").join("")+"</ul>"+
  '<button class="btn'+(p.hot?"":" ghost")+'" type="button" data-plan="'+p.name+'" style="width:100%;justify-content:center">'+(p.price===0?"Start free":"Choose "+p.name)+"</button></div>").join("");
  $$("[data-plan]",box).forEach(b=>b.onclick=()=>checkoutFlow(b.dataset.plan));
  const faq=$("#premiumFaq"); if(faq)bindFaq();
}
function checkoutFlow(planName){
  const plan=PLANS.find(p=>p.name===planName);
  const u=requireUser("upgrade your plan"); if(!u)return; seedUser(u);
  let modal=$("#checkoutModal");
  if(!modal){
    modal=document.createElement("div");modal.id="checkoutModal";modal.className="modal";
    modal.innerHTML='<div class="modal-box"><h2 id="coTitle"></h2><p class="sub" id="coSub"></p>'+
    '<form id="coForm"><div class="field"><label for="coName">Name on card</label><input id="coName" type="text" autocomplete="cc-name" placeholder="Full name"><p class="err"></p></div>'+
    '<div class="field"><label for="coCard">Card number</label><input id="coCard" type="text" inputmode="numeric" placeholder="4242 4242 4242 4242" maxlength="19"><p class="err"></p></div>'+
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px"><div class="field"><label for="coExp">Expiry</label><input id="coExp" type="text" placeholder="MM/YY" maxlength="5"><p class="err"></p></div>'+
    '<div class="field"><label for="coCvc">CVC</label><input id="coCvc" type="text" inputmode="numeric" placeholder="123" maxlength="4"><p class="err"></p></div></div>'+
    '<div class="field"><label for="coPromo">Promo code</label><input id="coPromo" type="text" placeholder="Try ECHO20 for 20% off"><p class="err"></p></div>'+
    '<table><tr><td id="coPlanRow"></td><td style="text-align:right" id="coPlanAmt"></td></tr>'+
    '<tr id="coDiscRow" style="display:none"><td>Promo ECHO20 (−20%)</td><td style="text-align:right" id="coDiscAmt"></td></tr>'+
    '<tr><td><b>Due today</b></td><td style="text-align:right"><b id="coTotal"></b></td></tr></table>'+
    '<button class="btn" type="submit" id="coPay" style="width:100%;justify-content:center;margin-top:18px"></button></form>'+
    '<button class="btn ghost" type="button" id="coClose" style="width:100%;justify-content:center;margin-top:12px">Cancel</button>'+
    '<p style="color:var(--muted);font-size:.85rem;text-align:center;margin-top:14px">Cancel anytime from your library. Your card details never leave this browser.</p></div>';
    document.body.appendChild(modal);
    modal.addEventListener("click",e=>{if(e.target===modal||e.target.id==="coClose")modal.classList.remove("open");});
  }
  $("#coTitle").textContent="Upgrade to "+plan.name;
  $("#coSub").textContent=plan.price===0?"Free forever — no card needed.":"Billed monthly. First month starts today.";
  $("#coPlanRow").textContent=plan.name+" · 1 month";
  const paintTotal=()=>{
    const promo=$("#coPromo").value.trim().toUpperCase()==="ECHO20";
    const total=plan.price*(promo?.8:1);
    $("#coPlanAmt").textContent="$"+plan.price.toFixed(2);
    $("#coDiscRow").style.display=promo&&plan.price?"":"none";
    $("#coDiscAmt").textContent="−$"+(plan.price*.2).toFixed(2);
    $("#coTotal").textContent="$"+total.toFixed(2);
    $("#coPay").textContent=plan.price===0?"Activate Free plan":"Pay $"+total.toFixed(2)+" & upgrade";
    return total;
  };
  paintTotal();
  $("#coPromo").oninput=paintTotal;
  $("#coCard").oninput=e=>{e.target.value=e.target.value.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim();};
  $("#coExp").oninput=e=>{let v=e.target.value.replace(/\D/g,"").slice(0,4);e.target.value=v.length>2?v.slice(0,2)+"/"+v.slice(2):v;};
  $("#coForm").onsubmit=e=>{
    e.preventDefault();
    if(plan.price>0){
      const name=$("#coName"),card=$("#coCard"),exp=$("#coExp"),cvc=$("#coCvc");
      [name,card,exp,cvc].forEach(clearErr); let ok=true;
      if(name.value.trim().length<2){fieldErr(name,"Enter the name on the card.");ok=false;}
      if(card.value.replace(/\s/g,"").length!==16){fieldErr(card,"Enter the 16-digit card number.");ok=false;}
      if(!/^(0[1-9]|1[0-2])\/\d{2}$/.test(exp.value)){fieldErr(exp,"Use MM/YY format.");ok=false;}
      if(!/^\d{3,4}$/.test(cvc.value)){fieldErr(cvc,"3–4 digit security code.");ok=false;}
      if(!ok)return;
    }
    const total=paintTotal();
    const ref="EW-ORD-"+Math.random().toString(36).slice(2,8).toUpperCase();
    u.plan=plan.name;
    u.orders.unshift({ref,plan:plan.name,amount:+total.toFixed(2),date:new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),status:"Active"});
    saveUser(u); modal.classList.remove("open");
    toast("You're on "+plan.name,"Order "+ref+" confirmed. "+(plan.price?"Receipt sent to "+u.email+".":"Enjoy the music."));
    setTimeout(()=>location.href="dashboard.html",1100);
  };
  modal.classList.add("open");
}
function bindDashboard(){
  const box=$("#dashRoot"); if(!box)return;
  const u=currentUser();
  if(!u){box.innerHTML='<div class="empty"><h2 style="margin-bottom:10px">Log in to your library</h2><p>Liked songs, playlists and listening history live here.</p><div style="display:flex;gap:12px;justify-content:center;margin-top:24px;flex-wrap:wrap"><a class="btn" href="login.html">Log in</a><a class="btn ghost" href="signup.html">Create free account</a></div></div>';return;}
  seedUser(u);
  $("#dashHello").textContent="Your library, "+u.name.split(" ")[0];
  $("#dashSub").textContent=u.plan+" plan · member since "+new Date(u.created).toLocaleDateString("en-US",{month:"long",year:"numeric"});
  const liked=u.likes.map(trackById).filter(Boolean);
  const recent=u.recent.map(trackById).filter(Boolean);
  box.innerHTML=
  '<div class="dash-grid">'+
  '<div class="dash-card"><b>'+liked.length+'</b><span>Liked songs</span></div>'+
  '<div class="dash-card"><b>'+u.playlists.length+'</b><span>My playlists</span></div>'+
  '<div class="dash-card"><b>'+u.follows.length+'</b><span>Artists followed</span></div>'+
  '<div class="dash-card"><b>'+u.plan+'</b><span>Current plan</span></div></div>'+
  '<div class="two-col"><div>'+
  '<div class="panel"><div class="sec-head" style="margin-bottom:14px"><h2 style="font-size:1.5rem">Liked Songs</h2>'+
  (liked.length?'<button class="btn small" type="button" id="playLiked">▶ Play all</button>':"")+"</div>"+
  (liked.length?'<div class="track-list">'+liked.map((t,i)=>trackRow(t,i,u.likes)).join("")+"</div>"
    :'<p style="color:var(--muted)">Tap the ♡ on any song and it will live here. <a href="browse.html" style="color:#ff5c7a;font-weight:800">Browse music</a></p>')+"</div>"+
  '<div class="panel"><h2 style="font-size:1.5rem;margin-bottom:14px">Recently played</h2>'+
  (recent.length?'<div class="track-list">'+recent.map((t,i)=>trackRow(t,i,u.recent)).join("")+"</div>"
    :'<p style="color:var(--muted)">Nothing yet — press play somewhere.</p>')+"</div>"+
  '</div><div>'+
  '<div class="panel"><div class="sec-head" style="margin-bottom:14px"><h2 style="font-size:1.5rem">My playlists</h2>'+
  '<button class="btn small ghost" type="button" id="newPlaylistBtn">＋ New</button></div><div id="myPlaylists">'+
  (u.playlists.length?u.playlists.map(p=>'<div style="border:1px solid var(--line);border-radius:16px;padding:16px;margin-bottom:12px"><b>'+p.name+'</b> <span style="color:var(--muted)">· '+p.tracks.length+' songs</span>'+
    '<div style="display:flex;gap:8px;margin:12px 0;flex-wrap:wrap"><button class="btn small" type="button" data-myplay="'+p.id+'">▶ Play</button>'+
    '<button class="btn small ghost" type="button" data-myrename="'+p.id+'">Rename</button>'+
    '<button class="btn small ghost" type="button" data-mydel="'+p.id+'">Delete</button></div>'+
    (p.tracks.length?p.tracks.map(id=>{const t=trackById(id);return t?'<div style="display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-top:1px solid var(--line)"><span>'+t.title+' <small style="color:var(--muted)">— '+artistName(t.artist)+'</small></span><button class="mini-btn" type="button" data-myremove="'+p.id+":"+id+'" aria-label="Remove song">✕</button></div>':"";}).join("")
      :'<p style="color:var(--muted)">Empty — add songs with the ＋ button anywhere.</p>')+"</div>").join("")
    :'<p style="color:var(--muted)">No playlists yet. Create one and add songs with ＋.</p>')+
  "</div></div>"+
  '<div class="panel"><h2 style="font-size:1.5rem;margin-bottom:14px">Following</h2>'+
  (u.follows.length?u.follows.map(id=>{const a=ARTISTS.find(x=>x.id===id);return a?'<p style="padding:7px 0;border-bottom:1px solid var(--line)"><a href="artist.html?id='+a.id+'"><b>'+a.name+'</b></a> <small style="color:var(--muted)">· '+a.genre+"</small></p>":"";}).join("")
    :'<p style="color:var(--muted)">Follow artists to get new releases first.</p>')+
  '<h2 style="font-size:1.5rem;margin:26px 0 14px">Orders & plan</h2>'+
  (u.orders.length?'<table><tr><th>Order</th><th>Plan</th><th>Amount</th><th>Status</th></tr>'+
    u.orders.map(o=>"<tr><td>"+o.ref+"<br><small style='color:var(--muted)'>"+o.date+"</small></td><td>"+o.plan+"</td><td>$"+o.amount.toFixed(2)+'</td><td><span class="status live">'+o.status+"</span></td></tr>").join("")+"</table>"
    :'<p style="color:var(--muted)">You are on the Free plan.</p>')+
  '<div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap"><a class="btn small" href="premium.html">Upgrade plan</a><a class="btn small ghost" href="browse.html">Find new music</a></div>'+
  "</div></div></div>";
  bindTrackButtons(box);
  const pl=$("#playLiked"); if(pl)pl.onclick=()=>playTrack(u.likes[0],u.likes);
  $("#newPlaylistBtn").onclick=()=>{
    const name=prompt("Name your new playlist:");
    if(!name||name.trim().length<2){if(name!==null)toast("Name too short","Give it at least 2 characters.",true);return;}
    u.playlists.unshift({id:"pl-"+Date.now(),name:name.trim(),tracks:[]}); saveUser(u);
    toast("Playlist created","“"+name.trim()+"” is ready — add songs with the ＋ button.");
    bindDashboard();
  };
  $$("[data-myplay]",box).forEach(b=>b.onclick=()=>{
    const p=u.playlists.find(x=>x.id===b.dataset.myplay);
    if(!p.tracks.length){toast("Playlist is empty","Add a song first with the ＋ button.",true);return;}
    playTrack(p.tracks[0],p.tracks);
  });
  $$("[data-myrename]",box).forEach(b=>b.onclick=()=>{
    const p=u.playlists.find(x=>x.id===b.dataset.myrename);
    const name=prompt("Rename playlist:",p.name);
    if(!name||name.trim().length<2)return;
    p.name=name.trim(); saveUser(u); toast("Playlist renamed","Now called “"+p.name+"”."); bindDashboard();
  });
  $$("[data-mydel]",box).forEach(b=>b.onclick=()=>{
    const p=u.playlists.find(x=>x.id===b.dataset.mydel);
    if(!confirm("Delete playlist “"+p.name+"”?"))return;
    u.playlists=u.playlists.filter(x=>x.id!==p.id); saveUser(u);
    toast("Playlist deleted","“"+p.name+"” has been removed."); bindDashboard();
  });
  $$("[data-myremove]",box).forEach(b=>b.onclick=()=>{
    const [pid,tid]=b.dataset.myremove.split(":");
    const p=u.playlists.find(x=>x.id===pid);
    p.tracks=p.tracks.filter(x=>x!==tid); saveUser(u);
    toast("Song removed",trackById(tid).title+" removed from "+p.name+"."); bindDashboard();
  });
}
function bindFaq(){
  $$(".faq-item").forEach(item=>{
    const q=item.querySelector(".faq-q"),a=item.querySelector(".faq-a");
    if(q.dataset.bound)return; q.dataset.bound="1";
    q.onclick=()=>{const open=item.classList.toggle("open");a.style.maxHeight=open?a.scrollHeight+"px":"0";};
  });
}
function bindNav(){
  const burger=$("#burger"),nav=$("#mainNav");
  if(burger&&nav)burger.onclick=()=>nav.classList.toggle("open");
  const page=location.pathname.split("/").pop()||"index.html";
  $$("#mainNav a").forEach(a=>{if(a.getAttribute("href")===page)a.classList.add("active");});
  const y=$("#year"); if(y)y.textContent=new Date().getFullYear();
  $$("[data-count]").forEach(el=>{
    const target=+el.dataset.count; let n=0; const step=Math.max(1,Math.round(target/50));
    const iv=setInterval(()=>{n+=step;if(n>=target){n=target;clearInterval(iv);}el.textContent=n+(el.dataset.suffix||"");},28);
  });
}
document.addEventListener("DOMContentLoaded",()=>{
  bindTheme();bindAuthNav();bindNav();bindPlayer();
  bindSignup();bindLogin();bindForgot();bindContact();bindNewsletter();
  bindHome();bindBrowse();bindAlbum();bindArtist();bindPlaylists();bindPremium();bindDashboard();bindFaq();
});
})();
