/* POMO v6 — All 21 themes with unique custom animations */
"use strict";

const ALL_THEMES = [
    { id:'sakura',   icon:'🌸', name:'Sakura',   accent:'#c9607a' },
    { id:'ocean',    icon:'🌊', name:'Ocean',    accent:'#0ea5e9' },
    { id:'inferno',  icon:'🔥', name:'Inferno',  accent:'#f97316' },
    { id:'heaven',   icon:'🕊️', name:'Heaven',   accent:'#a78bfa' },
    { id:'jungle',   icon:'🌿', name:'Jungle',   accent:'#22c55e' },
    { id:'void',     icon:'🌙', name:'Void',     accent:'#818cf8' },
    { id:'aurora',   icon:'🌌', name:'Aurora',   accent:'#34d399' },
    { id:'rose',     icon:'🌹', name:'Rose',     accent:'#fb7185' },
    { id:'midnight', icon:'🌃', name:'Midnight', accent:'#60a5fa' },
    { id:'desert',   icon:'🏜️', name:'Desert',   accent:'#f59e0b' },
    { id:'arctic',   icon:'🧊', name:'Arctic',   accent:'#67e8f9' },
    { id:'neon',     icon:'⚡', name:'Neon',     accent:'#a855f7' },
    { id:'matcha',   icon:'🍵', name:'Matcha',   accent:'#84cc16' },
    { id:'dusk',     icon:'🌅', name:'Dusk',     accent:'#f472b6' },
    { id:'glacier',  icon:'❄️', name:'Glacier',  accent:'#38bdf8' },
    { id:'lava',     icon:'🌋', name:'Lava',     accent:'#ff4d00' },
    { id:'cosmos',   icon:'🔮', name:'Cosmos',   accent:'#e879f9' },
    { id:'forest',   icon:'🌲', name:'Forest',   accent:'#16a34a' },
    { id:'storm',    icon:'⛈️', name:'Storm',    accent:'#94a3b8' },
    { id:'gold',     icon:'✨', name:'Gold',     accent:'#eab308' },
    { id:'plum',     icon:'🫐', name:'Plum',     accent:'#c084fc' },
];

const THEME_SOUNDS = {
    sakura:  [{id:'koto',icon:'🎋',name:'Koto',url:'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'},{id:'wind',icon:'🌬',name:'Wind Chime',url:'https://assets.mixkit.co/active_storage/sfx/2580/2580-preview.mp3'},{id:'bell',icon:'🔔',name:'Soft Bell',url:'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'}],
    ocean:   [{id:'waves',icon:'🌊',name:'Waves',url:'https://assets.mixkit.co/active_storage/sfx/2580/2580-preview.mp3'},{id:'sonar',icon:'🔭',name:'Sonar Ping',url:'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'},{id:'bubble',icon:'🫧',name:'Bubbles',url:'https://assets.mixkit.co/active_storage/sfx/2580/2580-preview.mp3'}],
    inferno: [{id:'fire',icon:'🔥',name:'Ember Crack',url:'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'},{id:'horn',icon:'📯',name:'War Horn',url:'https://assets.mixkit.co/active_storage/sfx/2580/2580-preview.mp3'},{id:'anvil',icon:'⚒️',name:'Anvil Strike',url:'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'}],
    heaven:  [{id:'harp',icon:'🎶',name:'Angel Harp',url:'https://assets.mixkit.co/active_storage/sfx/2580/2580-preview.mp3'},{id:'choir',icon:'👼',name:'Choir Bell',url:'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'},{id:'crystal',icon:'🔮',name:'Crystal',url:'https://assets.mixkit.co/active_storage/sfx/2580/2580-preview.mp3'}],
    jungle:  [{id:'bird',icon:'🦜',name:'Tropical Bird',url:'https://assets.mixkit.co/active_storage/sfx/2580/2580-preview.mp3'},{id:'drum',icon:'🥁',name:'Tribal Drum',url:'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'},{id:'frog',icon:'🐸',name:'Night Frog',url:'https://assets.mixkit.co/active_storage/sfx/2580/2580-preview.mp3'}],
    void:    [{id:'synth',icon:'🌌',name:'Synth Wave',url:'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'},{id:'pulse',icon:'⚡',name:'Cosmic Pulse',url:'https://assets.mixkit.co/active_storage/sfx/2580/2580-preview.mp3'},{id:'glitch',icon:'👾',name:'Glitch',url:'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'}],
};
const DEFAULT_SOUNDS = [{id:'chime',icon:'🎵',name:'Chime',url:'https://assets.mixkit.co/active_storage/sfx/2580/2580-preview.mp3'},{id:'bell',icon:'🔔',name:'Bell',url:'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'},{id:'ping',icon:'✨',name:'Ping',url:'https://assets.mixkit.co/active_storage/sfx/2580/2580-preview.mp3'}];

const STATE = {
    timer:null,timeLeft:25*60,totalTime:25*60,isRunning:false,mode:'pomo',sessions:1,
    alarm:{selectedId:null,customUrl:null,volume:0.8},
    stats:{pomos:0,minutes:0,tasks:0,streak:0,lastDate:null,heatmap:{},todayPomos:0,lastResetDate:null},
    dailyGoal:8,tasks:[]
};
const MODES = {
    pomo: {time:25*60,label:'Focus',msg:'Una tarea. Plena atención.',short:'FOCUS'},
    short:{time:5*60,label:'Short Break',msg:'Respira. Estira. Vuelves pronto.',short:'SHORT'},
    long: {time:15*60,label:'Long Break',msg:'Descanso merecido. Sin culpas.',short:'LONG'}
};

const canvas=document.getElementById('particleCanvas'),ctx=canvas.getContext('2d');
let particles=[],currentTheme='sakura';
function resizeCanvas(){canvas.width=window.innerWidth;canvas.height=window.innerHeight;}

/* ═══════════════════════════════════════════════════════
   ANIMACIONES ÚNICAS POR TEMA
═══════════════════════════════════════════════════════ */

// ── OCEAN: peces, medusas, algas, burbujas ──────────
function createOceanParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<10;i++) particles.push({type:'fish',x:Math.random()*W,y:80+Math.random()*(H-200),size:16+Math.random()*20,speedX:(0.4+Math.random()*0.8)*(Math.random()>0.5?1:-1),wave:Math.random()*Math.PI*2,waveAmp:12+Math.random()*20,waveSpeed:0.02+Math.random()*0.02,color:['#38bdf8','#7dd3fc','#f0abfc','#fb923c','#fbbf24','#34d399'][Math.floor(Math.random()*6)],tailPhase:Math.random()*Math.PI*2,alpha:0.75+Math.random()*0.25});
    for(let i=0;i<4;i++) particles.push({type:'jellyfish',x:Math.random()*W,y:Math.random()*H*0.7,size:18+Math.random()*28,speedY:0.12+Math.random()*0.18,drift:(Math.random()-0.5)*0.25,pulse:Math.random()*Math.PI*2,pulseSpeed:0.025+Math.random()*0.02,color:['rgba(167,139,250,0.55)','rgba(251,191,36,0.5)','rgba(248,113,113,0.5)','rgba(52,211,153,0.5)'][Math.floor(Math.random()*4)],alpha:0.5+Math.random()*0.3});
    for(let i=0;i<7;i++) particles.push({type:'shell',x:Math.random()*W,y:H-15-Math.random()*50,size:10+Math.random()*14,char:['🐚','⭐','🌟','🦀','🦞'][Math.floor(Math.random()*5)],bob:Math.random()*Math.PI*2,bobSpeed:0.008+Math.random()*0.01,alpha:0.7+Math.random()*0.3});
    for(let i=0;i<22;i++) particles.push({type:'bubble',x:Math.random()*W,y:H+Math.random()*80,size:2+Math.random()*7,speedY:0.3+Math.random()*0.6,wave:Math.random()*Math.PI*2,alpha:0.3+Math.random()*0.4});
    for(let i=0;i<5;i++) particles.push({type:'seaweed',x:60+Math.random()*(W-120),baseY:H,height:55+Math.random()*70,segments:5+Math.floor(Math.random()*4),phase:Math.random()*Math.PI*2,speed:0.012+Math.random()*0.01,color:['#4ade80','#22c55e','#86efac','#15803d'][Math.floor(Math.random()*4)]});
}
function drawOceanParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='fish'){p.wave+=p.waveSpeed;p.tailPhase+=0.08;p.x+=p.speedX;const y=p.y+Math.sin(p.wave)*p.waveAmp;if(p.x>canvas.width+60)p.x=-60;if(p.x<-60)p.x=canvas.width+60;ctx.globalAlpha=p.alpha;ctx.translate(p.x,y);if(p.speedX<0)ctx.scale(-1,1);ctx.beginPath();ctx.ellipse(0,0,p.size,p.size*0.42,0,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();const tw=Math.sin(p.tailPhase)*6;ctx.beginPath();ctx.moveTo(-p.size*0.7,0);ctx.lineTo(-p.size*1.3,-p.size*0.38+tw);ctx.lineTo(-p.size*1.3,p.size*0.38+tw);ctx.closePath();ctx.fill();ctx.beginPath();ctx.arc(p.size*0.43,-p.size*0.07,p.size*0.1,0,Math.PI*2);ctx.fillStyle='rgba(0,0,0,0.7)';ctx.fill();}
        else if(p.type==='jellyfish'){p.pulse+=p.pulseSpeed;p.y-=p.speedY;p.x+=p.drift+Math.sin(p.pulse*0.5)*0.25;if(p.y<-100){p.y=canvas.height+40;p.x=Math.random()*canvas.width;}const sc=1+Math.sin(p.pulse)*0.1;ctx.globalAlpha=p.alpha*(0.7+Math.sin(p.pulse)*0.2);ctx.translate(p.x,p.y);ctx.scale(sc,sc);ctx.beginPath();ctx.ellipse(0,0,p.size,p.size*0.58,0,Math.PI,0);ctx.fillStyle=p.color;ctx.fill();for(let t=0;t<6;t++){const tx=(t-2.5)*p.size*0.33,len=p.size*(0.75+Math.random()*0.05);ctx.beginPath();ctx.moveTo(tx,0);ctx.bezierCurveTo(tx+Math.sin(p.pulse+t)*7,len*0.3,tx+Math.cos(p.pulse+t)*7,len*0.7,tx+Math.sin(p.pulse*1.3+t)*9,len);ctx.strokeStyle=p.color;ctx.lineWidth=1.4;ctx.globalAlpha=p.alpha*0.45;ctx.stroke();}}
        else if(p.type==='shell'){p.bob+=p.bobSpeed;ctx.globalAlpha=p.alpha;ctx.font=`${p.size}px serif`;ctx.textAlign='center';ctx.fillText(p.char,p.x,p.y+Math.sin(p.bob)*2.5);}
        else if(p.type==='bubble'){p.y-=p.speedY;p.wave+=0.04;p.x+=Math.sin(p.wave)*0.4;if(p.y<-20){p.y=canvas.height+10;p.x=Math.random()*canvas.width;}ctx.globalAlpha=p.alpha;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.strokeStyle='rgba(186,230,253,0.8)';ctx.lineWidth=1;ctx.stroke();ctx.beginPath();ctx.arc(p.x-p.size*0.3,p.y-p.size*0.3,p.size*0.22,0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,0.65)';ctx.fill();}
        else if(p.type==='seaweed'){p.phase+=p.speed;ctx.strokeStyle=p.color;ctx.lineWidth=3;ctx.lineCap='round';ctx.globalAlpha=0.55;const segH=p.height/p.segments;let px=p.x,py=p.baseY;ctx.beginPath();ctx.moveTo(px,py);for(let s=0;s<p.segments;s++){const sw=Math.sin(p.phase+s*0.85)*(7+s*2.2);ctx.quadraticCurveTo(px+sw+12,py-segH*0.5,px+sw*0.3,py-segH);px+=sw*0.3;py-=segH;}ctx.stroke();}
        ctx.restore();
    });
}

// ── SAKURA: pétalos 3D, flores completas ───────────
function createSakuraParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<50;i++) particles.push({type:'petal',x:Math.random()*W,y:Math.random()*H,size:6+Math.random()*12,rotX:Math.random()*Math.PI*2,rotY:Math.random()*Math.PI*2,rotZ:Math.random()*Math.PI*2,rotSpeedX:(Math.random()-0.5)*0.04,rotSpeedY:(Math.random()-0.5)*0.06,rotSpeedZ:(Math.random()-0.5)*0.03,speedY:0.4+Math.random()*0.8,driftX:(Math.random()-0.5)*0.5,wave:Math.random()*Math.PI*2,waveAmp:1+Math.random()*2,color:['#ffb7c5','#fde8ed','#f9a8d4','#fbcfe8','#ff8fab','#fecdd3'][Math.floor(Math.random()*6)],alpha:0.65+Math.random()*0.35});
    for(let i=0;i<5;i++) particles.push({type:'blossom',x:Math.random()*W,y:-50-Math.random()*200,size:14+Math.random()*10,rot:Math.random()*Math.PI*2,rotSpeed:(Math.random()-0.5)*0.02,speedY:0.3+Math.random()*0.5,wave:Math.random()*Math.PI*2,alpha:0.55+Math.random()*0.35});
}
function drawSakuraParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='petal'){p.rotX+=p.rotSpeedX;p.rotY+=p.rotSpeedY;p.rotZ+=p.rotSpeedZ;p.y+=p.speedY;p.wave+=0.025;p.x+=Math.sin(p.wave)*p.waveAmp+p.driftX;if(p.y>canvas.height+30){p.y=-20;p.x=Math.random()*canvas.width;}const scX=Math.cos(p.rotY),scY=Math.cos(p.rotX);ctx.globalAlpha=p.alpha*(0.4+Math.abs(scX)*0.6);ctx.translate(p.x,p.y);ctx.rotate(p.rotZ);ctx.scale(scX,scY);ctx.beginPath();ctx.moveTo(0,-p.size);ctx.bezierCurveTo(p.size*0.6,-p.size*0.8,p.size*0.8,0,0,p.size*0.4);ctx.bezierCurveTo(-p.size*0.8,0,-p.size*0.6,-p.size*0.8,0,-p.size);ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='blossom'){p.rot+=p.rotSpeed;p.y+=p.speedY;p.wave+=0.02;p.x+=Math.sin(p.wave)*1.5;if(p.y>canvas.height+60){p.y=-60;p.x=Math.random()*canvas.width;}ctx.globalAlpha=p.alpha;ctx.translate(p.x,p.y);ctx.rotate(p.rot);for(let i=0;i<5;i++){ctx.save();ctx.rotate(i*Math.PI*2/5);ctx.beginPath();ctx.ellipse(0,-p.size*0.5,p.size*0.33,p.size*0.52,0,0,Math.PI*2);ctx.fillStyle='#ffb7c5';ctx.fill();ctx.restore();}ctx.beginPath();ctx.arc(0,0,p.size*0.18,0,Math.PI*2);ctx.fillStyle='#fbbf24';ctx.fill();}
        ctx.restore();
    });
}

// ── INFERNO: brasas, chispas, lava, humo ───────────
function createInfernoParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<55;i++) particles.push({type:'ember',x:Math.random()*W,y:H+Math.random()*100,size:1+Math.random()*4,speedY:0.9+Math.random()*2,wave:Math.random()*Math.PI*2,waveAmp:1+Math.random()*3,life:Math.random(),lifeSpeed:0.003+Math.random()*0.005,color:['#f97316','#fbbf24','#dc2626','#ff6b35','#ffcc00'][Math.floor(Math.random()*5)]});
    for(let i=0;i<18;i++) particles.push({type:'spark',x:Math.random()*W,y:H*0.5+Math.random()*H*0.5,vx:(Math.random()-0.5)*4,vy:-(1+Math.random()*3),size:1+Math.random()*2,life:Math.random(),lifeSpeed:0.008+Math.random()*0.012,gravity:0.05});
    for(let i=0;i<7;i++) particles.push({type:'lava',x:Math.random()*W,y:H-10,size:15+Math.random()*25,pulse:Math.random()*Math.PI*2,pulseSpeed:0.02+Math.random()*0.02,driftX:(Math.random()-0.5)*0.3});
    for(let i=0;i<9;i++) particles.push({type:'smoke',x:Math.random()*W,y:H*0.3+Math.random()*H*0.3,size:18+Math.random()*28,speedY:0.2+Math.random()*0.3,wave:Math.random()*Math.PI*2,alpha:0.05+Math.random()*0.07,grow:0.08+Math.random()*0.1});
}
function drawInfernoParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='ember'){p.y-=p.speedY;p.wave+=0.04;p.x+=Math.sin(p.wave)*p.waveAmp*0.3;p.life+=p.lifeSpeed;if(p.life>1||p.y<-10){p.life=0;p.y=canvas.height+10;p.x=Math.random()*canvas.width;}const la=p.life<0.8?p.life/0.8:(1-p.life)/0.2;const gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.size*3);gr.addColorStop(0,p.color);gr.addColorStop(1,'transparent');ctx.beginPath();ctx.arc(p.x,p.y,p.size*3,0,Math.PI*2);ctx.fillStyle=gr;ctx.globalAlpha=la*0.28;ctx.fill();ctx.globalAlpha=la*0.95;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='spark'){p.vy+=p.gravity;p.vx*=0.98;p.x+=p.vx;p.y+=p.vy;p.life+=p.lifeSpeed;if(p.life>1||p.y>canvas.height){p.life=0;p.x=Math.random()*canvas.width;p.y=canvas.height*0.5+Math.random()*canvas.height*0.5;p.vx=(Math.random()-0.5)*4;p.vy=-(1+Math.random()*3);}ctx.globalAlpha=Math.max(0,1-p.life);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*3,p.y-p.vy*3);ctx.strokeStyle='#fbbf24';ctx.lineWidth=p.size;ctx.lineCap='round';ctx.stroke();}
        else if(p.type==='lava'){p.pulse+=p.pulseSpeed;p.x+=p.driftX;if(p.x>canvas.width+50)p.x=-50;if(p.x<-50)p.x=canvas.width+50;const s=p.size*(1+Math.sin(p.pulse)*0.14);const gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,s);gr.addColorStop(0,'#fbbf24');gr.addColorStop(0.4,'#f97316');gr.addColorStop(1,'rgba(220,38,38,0)');ctx.globalAlpha=0.55;ctx.beginPath();ctx.arc(p.x,p.y,s,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();}
        else if(p.type==='smoke'){p.y-=p.speedY;p.wave+=0.02;p.x+=Math.sin(p.wave)*0.4;p.size+=p.grow;if(p.y<-100||p.size>75){p.y=canvas.height*0.3+Math.random()*canvas.height*0.3;p.size=18+Math.random()*28;p.x=Math.random()*canvas.width;}const gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.size);gr.addColorStop(0,'rgba(50,20,0,0.3)');gr.addColorStop(1,'transparent');ctx.globalAlpha=p.alpha;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();}
        ctx.restore();
    });
}

// ── HEAVEN: plumas, motes dorados, rayos, nubes ────
function createHeavenParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<18;i++) particles.push({type:'feather',x:Math.random()*W,y:Math.random()*H,size:20+Math.random()*28,rot:Math.random()*Math.PI*2,rotSpeed:(Math.random()-0.5)*0.013,speedY:0.18+Math.random()*0.35,wave:Math.random()*Math.PI*2,waveAmp:1.4+Math.random()*2,alpha:0.4+Math.random()*0.4});
    for(let i=0;i<50;i++) particles.push({type:'mote',x:Math.random()*W,y:Math.random()*H,size:1.5+Math.random()*3.5,speedY:-(0.1+Math.random()*0.28),drift:(Math.random()-0.5)*0.18,pulse:Math.random()*Math.PI*2,pulseSpeed:0.04+Math.random()*0.04,color:['#fbbf24','#fde68a','#ffffff','#c4b5fd','#e9d5ff'][Math.floor(Math.random()*5)],alpha:0.55+Math.random()*0.45});
    for(let i=0;i<5;i++) particles.push({type:'ray',x:100+(i/4)*(W-200)+(Math.random()-0.5)*60,alpha:0.035+Math.random()*0.045,width:35+Math.random()*70,pulse:Math.random()*Math.PI*2,pulseSpeed:0.009+Math.random()*0.009});
    for(let i=0;i<4;i++) particles.push({type:'cloud',x:Math.random()*W,y:40+Math.random()*H*0.35,size:55+Math.random()*75,speedX:0.08+Math.random()*0.18,alpha:0.1+Math.random()*0.1});
}
function drawHeavenParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='feather'){p.rot+=p.rotSpeed;p.y+=p.speedY;p.wave+=0.018;p.x+=Math.sin(p.wave)*p.waveAmp+Math.sin(p.rot)*0.3;if(p.y>canvas.height+40){p.y=-40;p.x=Math.random()*canvas.width;}ctx.globalAlpha=p.alpha;ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.beginPath();ctx.moveTo(0,-p.size*0.5);ctx.lineTo(0,p.size*0.5);ctx.strokeStyle='rgba(255,255,255,0.8)';ctx.lineWidth=1;ctx.stroke();for(let b=-4;b<=4;b++){const by=b*p.size*0.1,bl=p.size*(0.33-Math.abs(b)*0.03);ctx.beginPath();ctx.moveTo(0,by);ctx.lineTo(-bl*0.78,by-bl*0.28);ctx.strokeStyle='rgba(255,255,255,0.5)';ctx.lineWidth=0.75;ctx.stroke();ctx.beginPath();ctx.moveTo(0,by);ctx.lineTo(bl*0.78,by-bl*0.28);ctx.stroke();}}
        else if(p.type==='mote'){p.pulse+=p.pulseSpeed;p.y+=p.speedY;p.x+=p.drift;if(p.y<-20){p.y=canvas.height+10;p.x=Math.random()*canvas.width;}const gl=0.5+Math.sin(p.pulse)*0.5;ctx.globalAlpha=p.alpha*gl;ctx.translate(p.x,p.y);const r1=p.size,r2=p.size*0.38;ctx.beginPath();for(let i=0;i<8;i++){const a=(i*Math.PI)/4,r=i%2===0?r1:r2;if(i===0)ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r);else ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='ray'){p.pulse+=p.pulseSpeed;ctx.globalAlpha=p.alpha*(0.7+Math.sin(p.pulse)*0.3);const gr=ctx.createLinearGradient(p.x,0,p.x,canvas.height*0.75);gr.addColorStop(0,'rgba(255,255,200,0.8)');gr.addColorStop(1,'transparent');ctx.beginPath();ctx.moveTo(p.x-p.width/2,0);ctx.lineTo(p.x+p.width/2,0);ctx.lineTo(p.x+p.width*1.4,canvas.height*0.75);ctx.lineTo(p.x-p.width*1.4,canvas.height*0.75);ctx.closePath();ctx.fillStyle=gr;ctx.fill();}
        else if(p.type==='cloud'){p.x+=p.speedX;if(p.x>canvas.width+p.size*2)p.x=-p.size*2;ctx.globalAlpha=p.alpha;const gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.size);gr.addColorStop(0,'rgba(255,255,255,0.9)');gr.addColorStop(1,'transparent');ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();ctx.beginPath();ctx.arc(p.x-p.size*0.5,p.y+p.size*0.2,p.size*0.68,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(p.x+p.size*0.5,p.y+p.size*0.15,p.size*0.62,0,Math.PI*2);ctx.fill();}
        ctx.restore();
    });
}

// ── JUNGLE: luciérnagas, hojas, mariposas, lluvia ──
function createJungleParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<25;i++) particles.push({type:'firefly',x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-0.5)*0.7,vy:(Math.random()-0.5)*0.7,size:2+Math.random()*3,pulse:Math.random()*Math.PI*2,pulseSpeed:0.05+Math.random()*0.05,targetX:Math.random()*W,targetY:Math.random()*H,color:['#4ade80','#86efac','#fde68a','#34d399','#a3e635'][Math.floor(Math.random()*5)]});
    for(let i=0;i<20;i++) particles.push({type:'leaf',x:Math.random()*W,y:Math.random()*H,size:8+Math.random()*11,rot:Math.random()*Math.PI*2,rotSpeed:(Math.random()-0.5)*0.04,speedY:0.3+Math.random()*0.55,wave:Math.random()*Math.PI*2,color:['#4ade80','#22c55e','#86efac','#15803d','#bbf7d0','#a3e635'][Math.floor(Math.random()*6)],alpha:0.65+Math.random()*0.35});
    for(let i=0;i<6;i++) particles.push({type:'butterfly',centerX:80+Math.random()*(W-160),centerY:80+Math.random()*H*0.55,size:12+Math.random()*9,phase:Math.random()*Math.PI*2,phaseSpeed:0.06+Math.random()*0.05,pathPhase:Math.random()*Math.PI*2,pathSpeed:0.007+Math.random()*0.005,pathRadius:55+Math.random()*75,color:['#f472b6','#fb923c','#fbbf24','#34d399','#60a5fa'][Math.floor(Math.random()*5)],alpha:0.75+Math.random()*0.25});
    for(let i=0;i<12;i++) particles.push({type:'raindrop',x:Math.random()*W,y:Math.random()*H,speedY:1+Math.random()*1.8,size:1+Math.random()*1.5,len:7+Math.random()*10,alpha:0.12+Math.random()*0.18});
}
function drawJungleParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='firefly'){p.pulse+=p.pulseSpeed;const dx=p.targetX-p.x,dy=p.targetY-p.y,d=Math.sqrt(dx*dx+dy*dy);if(d<20){p.targetX=Math.random()*canvas.width;p.targetY=Math.random()*canvas.height;}p.vx+=(dx/d)*0.018;p.vy+=(dy/d)*0.018;p.vx*=0.97;p.vy*=0.97;p.x+=p.vx;p.y+=p.vy;const gl=0.4+Math.sin(p.pulse)*0.6;const gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.size*7);gr.addColorStop(0,p.color);gr.addColorStop(1,'transparent');ctx.globalAlpha=gl*0.28;ctx.beginPath();ctx.arc(p.x,p.y,p.size*7,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();ctx.globalAlpha=gl*0.92;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='leaf'){p.rot+=p.rotSpeed;p.y+=p.speedY;p.wave+=0.022;p.x+=Math.sin(p.wave)*1.1;if(p.y>canvas.height+20){p.y=-20;p.x=Math.random()*canvas.width;}ctx.globalAlpha=p.alpha;ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.beginPath();ctx.moveTo(0,-p.size);ctx.bezierCurveTo(p.size*0.68,-p.size*0.55,p.size*0.68,p.size*0.28,0,p.size*0.48);ctx.bezierCurveTo(-p.size*0.68,p.size*0.28,-p.size*0.68,-p.size*0.55,0,-p.size);ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='butterfly'){p.phase+=p.phaseSpeed;p.pathPhase+=p.pathSpeed;const x=p.centerX+Math.cos(p.pathPhase)*p.pathRadius,y=p.centerY+Math.sin(p.pathPhase*0.65)*p.pathRadius*0.45,wf=Math.sin(p.phase);ctx.globalAlpha=p.alpha;ctx.translate(x,y);ctx.save();ctx.scale(wf,1);ctx.beginPath();ctx.ellipse(-p.size*0.48,-p.size*0.28,p.size*0.65,p.size*0.48,-0.38,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();ctx.beginPath();ctx.ellipse(-p.size*0.38,p.size*0.18,p.size*0.46,p.size*0.32,0.28,0,Math.PI*2);ctx.fill();ctx.restore();ctx.save();ctx.scale(-wf,1);ctx.beginPath();ctx.ellipse(-p.size*0.48,-p.size*0.28,p.size*0.65,p.size*0.48,-0.38,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();ctx.beginPath();ctx.ellipse(-p.size*0.38,p.size*0.18,p.size*0.46,p.size*0.32,0.28,0,Math.PI*2);ctx.fill();ctx.restore();}
        else if(p.type==='raindrop'){p.y+=p.speedY;if(p.y>canvas.height+20){p.y=-20;p.x=Math.random()*canvas.width;}ctx.globalAlpha=p.alpha;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x,p.y+p.len);ctx.strokeStyle='#86efac';ctx.lineWidth=p.size;ctx.lineCap='round';ctx.stroke();}
        ctx.restore();
    });
}

// ── VOID: estrellas, shooting stars, nebulosas, portal ──
function createVoidParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<100;i++) particles.push({type:'star',x:Math.random()*W,y:Math.random()*H,size:0.5+Math.random()*2,pulse:Math.random()*Math.PI*2,pulseSpeed:0.02+Math.random()*0.03,alpha:0.3+Math.random()*0.7,color:['#ffffff','#c7d2fe','#a5b4fc','#e0e7ff','#fde68a'][Math.floor(Math.random()*5)]});
    for(let i=0;i<4;i++) particles.push({type:'shooting',x:Math.random()*W,y:Math.random()*H*0.5,vx:3+Math.random()*5,vy:1+Math.random()*2,len:60+Math.random()*80,size:1+Math.random(),life:Math.random(),lifeSpeed:0.006+Math.random()*0.006});
    for(let i=0;i<6;i++) particles.push({type:'nebula',x:Math.random()*W,y:Math.random()*H,size:80+Math.random()*110,pulse:Math.random()*Math.PI*2,pulseSpeed:0.004+Math.random()*0.005,drift:(Math.random()-0.5)*0.09,color:['rgba(99,102,241,','rgba(139,92,246,','rgba(59,130,246,','rgba(167,139,250,'][Math.floor(Math.random()*4)],alpha:0.04+Math.random()*0.04});
    particles.push({type:'portal',x:W*0.8,y:H*0.2,size:28,rot:0});
    for(let i=0;i<28;i++) particles.push({type:'dust',x:Math.random()*W,y:Math.random()*H,size:0.5+Math.random()*1.5,vx:(Math.random()-0.5)*0.13,vy:(Math.random()-0.5)*0.13,alpha:0.2+Math.random()*0.4,color:['#818cf8','#a5b4fc','#c7d2fe','#ffffff'][Math.floor(Math.random()*4)]});
}
function drawVoidParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='star'){p.pulse+=p.pulseSpeed;const tw=0.5+Math.sin(p.pulse)*0.5;ctx.globalAlpha=p.alpha*tw;ctx.beginPath();ctx.arc(p.x,p.y,p.size*tw,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='shooting'){p.life+=p.lifeSpeed;p.x+=p.vx;p.y+=p.vy;if(p.life>1||p.x>canvas.width+100||p.y>canvas.height+100){p.life=0;p.x=-50+Math.random()*canvas.width*0.5;p.y=Math.random()*canvas.height*0.4;}const la=p.life<0.5?p.life/0.5:(1-p.life)/0.5;const ang=Math.atan2(p.vy,p.vx);const gr=ctx.createLinearGradient(p.x,p.y,p.x-Math.cos(ang)*p.len,p.y-Math.sin(ang)*p.len);gr.addColorStop(0,'rgba(255,255,255,0.9)');gr.addColorStop(1,'transparent');ctx.globalAlpha=la;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-Math.cos(ang)*p.len,p.y-Math.sin(ang)*p.len);ctx.strokeStyle=gr;ctx.lineWidth=p.size;ctx.lineCap='round';ctx.stroke();}
        else if(p.type==='nebula'){p.pulse+=p.pulseSpeed;p.x+=p.drift;if(p.x>canvas.width+p.size)p.x=-p.size;if(p.x<-p.size)p.x=canvas.width+p.size;const s=p.size*(1+Math.sin(p.pulse)*0.04);const gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,s);gr.addColorStop(0,p.color+'0.55)');gr.addColorStop(1,p.color+'0)');ctx.globalAlpha=p.alpha*(0.8+Math.sin(p.pulse)*0.2);ctx.beginPath();ctx.arc(p.x,p.y,s,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();}
        else if(p.type==='portal'){p.rot+=0.005;ctx.translate(p.x,p.y);ctx.globalAlpha=0.28;for(let r=0;r<4;r++){ctx.beginPath();ctx.arc(0,0,p.size*(0.55+r*0.28),p.rot+r*0.5,p.rot+r*0.5+Math.PI*1.5);ctx.strokeStyle=`rgba(129,140,248,${0.28-r*0.05})`;ctx.lineWidth=1.8-r*0.28;ctx.stroke();}const gr=ctx.createRadialGradient(0,0,0,0,0,p.size*0.58);gr.addColorStop(0,'rgba(0,0,0,0.9)');gr.addColorStop(0.7,'rgba(30,0,60,0.55)');gr.addColorStop(1,'transparent');ctx.beginPath();ctx.arc(0,0,p.size*0.58,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();}
        else if(p.type==='dust'){p.x+=p.vx;p.y+=p.vy;if(p.x<0)p.x=canvas.width;if(p.x>canvas.width)p.x=0;if(p.y<0)p.y=canvas.height;if(p.y>canvas.height)p.y=0;ctx.globalAlpha=p.alpha;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();}
        ctx.restore();
    });
}

// ── AURORA: ondas de luz + partículas ascendentes ──
function createAuroraParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<6;i++) particles.push({type:'wave',x:0,y:H*0.15+i*(H*0.12),amp:40+Math.random()*60,freq:0.003+Math.random()*0.003,phase:Math.random()*Math.PI*2,speed:0.008+Math.random()*0.01,color:['rgba(52,211,153,','rgba(103,232,249,','rgba(167,139,250,','rgba(34,197,94,','rgba(16,185,129,','rgba(20,184,166,'][i%6],alpha:0.06+Math.random()*0.08,thickness:30+Math.random()*50});
    for(let i=0;i<40;i++) particles.push({type:'spark',x:Math.random()*W,y:H+Math.random()*100,size:1+Math.random()*3,speedY:-(0.4+Math.random()*1),wave:Math.random()*Math.PI*2,waveAmp:1+Math.random()*3,alpha:0.5+Math.random()*0.5,color:['#34d399','#6ee7b7','#67e8f9','#a7f3d0','#5eead4'][Math.floor(Math.random()*5)],life:Math.random(),lifeSpeed:0.003+Math.random()*0.004});
    for(let i=0;i<80;i++) particles.push({type:'star',x:Math.random()*W,y:Math.random()*H,size:0.5+Math.random()*1.5,alpha:0.2+Math.random()*0.6,pulse:Math.random()*Math.PI*2,pulseSpeed:0.01+Math.random()*0.02});
}
function drawAuroraParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='wave'){p.phase+=p.speed;ctx.globalAlpha=p.alpha;ctx.beginPath();ctx.moveTo(0,p.y);for(let x=0;x<=canvas.width;x+=4){const y=p.y+Math.sin(x*p.freq+p.phase)*p.amp;ctx.lineTo(x,y);}ctx.strokeStyle=p.color+'0.8)';ctx.lineWidth=p.thickness;ctx.stroke();}
        else if(p.type==='spark'){p.y+=p.speedY;p.wave+=0.04;p.x+=Math.sin(p.wave)*p.waveAmp*0.3;p.life+=p.lifeSpeed;if(p.life>1||p.y<-20){p.life=0;p.y=canvas.height+10;p.x=Math.random()*canvas.width;}const la=p.life<0.7?p.life/0.7:(1-p.life)/0.3;ctx.globalAlpha=la*p.alpha;const gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.size*4);gr.addColorStop(0,p.color);gr.addColorStop(1,'transparent');ctx.beginPath();ctx.arc(p.x,p.y,p.size*4,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();ctx.globalAlpha=la;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='star'){p.pulse+=p.pulseSpeed;const g=0.5+Math.sin(p.pulse)*0.5;ctx.globalAlpha=p.alpha*g;ctx.beginPath();ctx.arc(p.x,p.y,p.size*g,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();}
        ctx.restore();
    });
}

// ── ROSE: pétalos de rosa cayendo + corazones ──────
function createRoseParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<45;i++) particles.push({type:'petal',x:Math.random()*W,y:Math.random()*H-H,size:7+Math.random()*14,rot:Math.random()*Math.PI*2,rotSpeed:(Math.random()-0.5)*0.03,speedY:0.5+Math.random()*1,wave:Math.random()*Math.PI*2,waveAmp:1+Math.random()*3,color:['#fb7185','#fda4af','#fecdd3','#f43f5e','#e11d48','#fbbf24'][Math.floor(Math.random()*6)],alpha:0.6+Math.random()*0.4,rotX:Math.random()*Math.PI*2,rotSpeedX:(Math.random()-0.5)*0.05});
    for(let i=0;i<8;i++) particles.push({type:'heart',x:Math.random()*W,y:H+Math.random()*100,size:8+Math.random()*14,speedY:-(0.5+Math.random()*0.8),wave:Math.random()*Math.PI*2,waveAmp:1+Math.random()*2,alpha:0.3+Math.random()*0.4,color:['#fb7185','#f43f5e','#fda4af'][Math.floor(Math.random()*3)],pulse:Math.random()*Math.PI*2,pulseSpeed:0.04+Math.random()*0.03});
    for(let i=0;i<20;i++) particles.push({type:'sparkle',x:Math.random()*W,y:Math.random()*H,size:1+Math.random()*3,alpha:0.4+Math.random()*0.5,pulse:Math.random()*Math.PI*2,pulseSpeed:0.05+Math.random()*0.05,color:['#fbbf24','#fb7185','#ffffff','#fecdd3'][Math.floor(Math.random()*4)]});
}
function drawRoseParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='petal'){p.rot+=p.rotSpeed;p.rotX+=p.rotSpeedX;p.y+=p.speedY;p.wave+=0.025;p.x+=Math.sin(p.wave)*p.waveAmp;if(p.y>canvas.height+30){p.y=-30;p.x=Math.random()*canvas.width;}const sc=Math.cos(p.rotX);ctx.globalAlpha=p.alpha*(0.3+Math.abs(sc)*0.7);ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.scale(1,sc);ctx.beginPath();ctx.moveTo(0,-p.size);ctx.bezierCurveTo(p.size*0.7,-p.size*0.9,p.size*0.9,-p.size*0.3,p.size*0.4,p.size*0.3);ctx.bezierCurveTo(p.size*0.8,p.size*0.6,0,p.size*0.9,0,p.size*0.5);ctx.bezierCurveTo(0,p.size*0.9,-p.size*0.8,p.size*0.6,-p.size*0.4,p.size*0.3);ctx.bezierCurveTo(-p.size*0.9,-p.size*0.3,-p.size*0.7,-p.size*0.9,0,-p.size);ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='heart'){p.pulse+=p.pulseSpeed;p.y+=p.speedY;p.wave+=0.03;p.x+=Math.sin(p.wave)*p.waveAmp;if(p.y<-30){p.y=canvas.height+10;p.x=Math.random()*canvas.width;}const sc=1+Math.sin(p.pulse)*0.15;ctx.globalAlpha=p.alpha;ctx.translate(p.x,p.y);ctx.scale(sc,sc);ctx.beginPath();ctx.moveTo(0,p.size*0.25);ctx.bezierCurveTo(-p.size*0.5,-p.size*0.5,-p.size,-p.size*0.1,-p.size,p.size*0.25);ctx.bezierCurveTo(-p.size,p.size*0.7,-p.size*0.5,p.size,0,p.size*1.3);ctx.bezierCurveTo(p.size*0.5,p.size,-p.size*0+p.size,p.size*0.7,p.size,p.size*0.25);ctx.bezierCurveTo(p.size,-p.size*0.1,p.size*0.5,-p.size*0.5,0,p.size*0.25);ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='sparkle'){p.pulse+=p.pulseSpeed;const g=0.3+Math.sin(p.pulse)*0.7;if(g<0){ctx.restore();return;}ctx.globalAlpha=p.alpha*Math.abs(g);ctx.translate(p.x,p.y);const r=p.size*Math.abs(g);for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(Math.cos(i*Math.PI/2)*r*0.3,Math.sin(i*Math.PI/2)*r*0.3);ctx.lineTo(Math.cos(i*Math.PI/2)*r,Math.sin(i*Math.PI/2)*r);ctx.strokeStyle=p.color;ctx.lineWidth=1.5;ctx.lineCap='round';ctx.stroke();}}
        ctx.restore();
    });
}

// ── MIDNIGHT: ciudad nocturna con estrellas y lluvia ─
function createMidnightParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<120;i++) particles.push({type:'star',x:Math.random()*W,y:Math.random()*H*0.7,size:0.5+Math.random()*2,alpha:0.3+Math.random()*0.7,pulse:Math.random()*Math.PI*2,pulseSpeed:0.01+Math.random()*0.03,color:['#fff','#bae6fd','#93c5fd','#fde68a','#e0e7ff'][Math.floor(Math.random()*5)]});
    for(let i=0;i<3;i++) particles.push({type:'moon',x:W*0.8+Math.random()*W*0.1,y:H*0.1+Math.random()*H*0.1,size:35+Math.random()*20,alpha:0.18+Math.random()*0.1});
    for(let i=0;i<30;i++) particles.push({type:'rain',x:Math.random()*W,y:Math.random()*H,speedY:4+Math.random()*3,len:12+Math.random()*16,alpha:0.08+Math.random()*0.12,size:0.8+Math.random()*0.8});
    for(let i=0;i<6;i++) particles.push({type:'building',x:(i/5)*W,width:40+Math.random()*80,height:H*0.25+Math.random()*H*0.2,windows:[]});
    particles.filter(p=>p.type==='building').forEach(b=>{const rows=Math.floor(b.height/20),cols=Math.floor(b.width/15);for(let r=0;r<rows;r++) for(let c=0;c<cols;c++) b.windows.push({on:Math.random()>0.4,flicker:Math.random()*Math.PI*2,flickerSpeed:0.01+Math.random()*0.02});});
}
function drawMidnightParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='star'){p.pulse+=p.pulseSpeed;const g=0.5+Math.sin(p.pulse)*0.5;ctx.globalAlpha=p.alpha*g;ctx.beginPath();ctx.arc(p.x,p.y,p.size*g,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='moon'){ctx.globalAlpha=p.alpha;const gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.size);gr.addColorStop(0,'rgba(255,255,220,0.9)');gr.addColorStop(0.6,'rgba(255,255,180,0.4)');gr.addColorStop(1,'transparent');ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();ctx.globalAlpha=p.alpha*0.8;ctx.beginPath();ctx.arc(p.x-p.size*0.25,p.y,p.size*0.85,0,Math.PI*2);ctx.fillStyle='rgba(10,20,50,0.55)';ctx.fill();}
        else if(p.type==='rain'){p.y+=p.speedY;if(p.y>canvas.height+20){p.y=-20;p.x=Math.random()*canvas.width;}ctx.globalAlpha=p.alpha;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-1,p.y+p.len);ctx.strokeStyle='#93c5fd';ctx.lineWidth=p.size;ctx.lineCap='round';ctx.stroke();}
        else if(p.type==='building'){ctx.globalAlpha=0.15;ctx.fillStyle='#0f172a';ctx.fillRect(p.x,canvas.height-p.height,p.width,p.height);const rows=Math.floor(p.height/20),cols=Math.floor(p.width/15);p.windows.forEach((w,idx)=>{w.flicker+=w.flickerSpeed;const r=Math.floor(idx/cols),c=idx%cols;if(w.on){ctx.globalAlpha=0.3+Math.sin(w.flicker)*0.1;ctx.fillStyle='#fbbf24';ctx.fillRect(p.x+c*15+3,canvas.height-p.height+r*20+3,8,10);}});}
        ctx.restore();
    });
}

// ── DESERT: dunas, escarabajos, arena, sol ardiente ─
function createDesertParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<60;i++) particles.push({type:'sand',x:Math.random()*W,y:H*0.4+Math.random()*H*0.6,size:1+Math.random()*3,speedX:0.3+Math.random()*1.2,speedY:(Math.random()-0.7)*0.3,wave:Math.random()*Math.PI*2,alpha:0.2+Math.random()*0.4,color:['#fcd34d','#fbbf24','#f59e0b','#fde68a','#d97706'][Math.floor(Math.random()*5)]});
    for(let i=0;i<3;i++) particles.push({type:'dune',x:i*(W/2.5),y:H,amp:60+Math.random()*60,width:W*0.6,phase:Math.random()*Math.PI*2,speed:0.003+Math.random()*0.002,color:`rgba(${180+Math.floor(Math.random()*40)},${120+Math.floor(Math.random()*40)},${50+Math.floor(Math.random()*30)},0.18)`});
    particles.push({type:'sun',x:W*0.8,y:H*0.15,size:50,pulse:0,pulseSpeed:0.015,rays:12});
    for(let i=0;i<5;i++) particles.push({type:'scarab',x:Math.random()*W,y:H*0.7+Math.random()*H*0.25,size:6+Math.random()*8,speedX:0.2+Math.random()*0.5,wave:Math.random()*Math.PI*2,bobSpeed:0.04+Math.random()*0.04,bob:Math.random()*Math.PI*2});
    for(let i=0;i<8;i++) particles.push({type:'mirage',x:Math.random()*W,y:H*0.55+Math.random()*H*0.15,alpha:0.04+Math.random()*0.06,width:80+Math.random()*120,height:15+Math.random()*20,pulse:Math.random()*Math.PI*2,pulseSpeed:0.02+Math.random()*0.02});
}
function drawDesertParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='sand'){p.x+=p.speedX;p.wave+=0.03;p.y+=Math.sin(p.wave)*0.2+p.speedY;if(p.x>canvas.width+10){p.x=-10;p.y=canvas.height*0.4+Math.random()*canvas.height*0.6;}ctx.globalAlpha=p.alpha;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='dune'){p.phase+=p.speed;ctx.globalAlpha=1;ctx.beginPath();ctx.moveTo(0,canvas.height);for(let x=0;x<=canvas.width;x+=6){const y=p.y-Math.sin(x*0.005+p.phase)*p.amp-Math.sin(x*0.009+p.phase*0.7)*p.amp*0.4;ctx.lineTo(x,y);}ctx.lineTo(canvas.width,canvas.height);ctx.closePath();ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='sun'){p.pulse+=p.pulseSpeed;const sc=1+Math.sin(p.pulse)*0.04;ctx.translate(p.x,p.y);const gr=ctx.createRadialGradient(0,0,0,0,0,p.size*3*sc);gr.addColorStop(0,'rgba(253,224,71,0.35)');gr.addColorStop(0.5,'rgba(251,191,36,0.15)');gr.addColorStop(1,'transparent');ctx.beginPath();ctx.arc(0,0,p.size*3*sc,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();ctx.globalAlpha=0.55;ctx.beginPath();ctx.arc(0,0,p.size*sc,0,Math.PI*2);const gr2=ctx.createRadialGradient(0,0,0,0,0,p.size);gr2.addColorStop(0,'#fde047');gr2.addColorStop(1,'#f59e0b');ctx.fillStyle=gr2;ctx.fill();for(let r=0;r<p.rays;r++){const a=r*Math.PI*2/p.rays+p.pulse*0.3;ctx.save();ctx.rotate(a);ctx.globalAlpha=0.2+Math.sin(p.pulse+r)*0.15;ctx.beginPath();ctx.moveTo(p.size*1.2,0);ctx.lineTo(p.size*2.2,-(p.size*0.15));ctx.lineTo(p.size*2.8,0);ctx.lineTo(p.size*2.2,p.size*0.15);ctx.closePath();ctx.fillStyle='#fbbf24';ctx.fill();ctx.restore();}}
        else if(p.type==='scarab'){p.wave+=p.bobSpeed;p.bob+=p.bobSpeed;p.x+=p.speedX;if(p.x>canvas.width+20)p.x=-20;const y=p.y+Math.sin(p.bob)*2;ctx.globalAlpha=0.7;ctx.translate(p.x,y);ctx.beginPath();ctx.ellipse(0,0,p.size,p.size*0.7,0,0,Math.PI*2);ctx.fillStyle='#059669';ctx.fill();ctx.beginPath();ctx.ellipse(0,-p.size*0.35,p.size*0.6,p.size*0.4,0,0,Math.PI*2);ctx.fillStyle='#10b981';ctx.fill();for(let l=-1;l<=1;l+=2){ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(l*p.size*1.3,-p.size*0.3);ctx.strokeStyle='#065f46';ctx.lineWidth=1.2;ctx.stroke();}}
        else if(p.type==='mirage'){p.pulse+=p.pulseSpeed;ctx.globalAlpha=p.alpha*(0.5+Math.sin(p.pulse)*0.5);const gr=ctx.createLinearGradient(p.x,p.y,p.x,p.y+p.height);gr.addColorStop(0,'transparent');gr.addColorStop(0.5,'rgba(253,224,71,0.3)');gr.addColorStop(1,'transparent');ctx.beginPath();ctx.ellipse(p.x,p.y,p.width/2,p.height/2,0,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();}
        ctx.restore();
    });
}

// ── ARCTIC: pingüinos, copos, icebergs, aurora ─────
function createArcticParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<60;i++) particles.push({type:'snowflake',x:Math.random()*W,y:Math.random()*H,size:3+Math.random()*10,rot:Math.random()*Math.PI*2,rotSpeed:(Math.random()-0.5)*0.03,speedY:0.3+Math.random()*0.8,wave:Math.random()*Math.PI*2,waveAmp:1+Math.random()*3,alpha:0.5+Math.random()*0.5,arms:6});
    for(let i=0;i<4;i++) particles.push({type:'penguin',x:50+Math.random()*(W-100),y:H-70,size:22+Math.random()*14,speedX:(Math.random()-0.5)*0.4,wave:Math.random()*Math.PI*2,waveSpeed:0.03+Math.random()*0.03,bob:Math.random()*Math.PI*2});
    for(let i=0;i<4;i++) particles.push({type:'iceberg',x:Math.random()*W,y:H-30-Math.random()*40,width:80+Math.random()*120,height:30+Math.random()*50,drift:(Math.random()-0.5)*0.08,alpha:0.15+Math.random()*0.12});
    for(let i=0;i<3;i++) particles.push({type:'aurora',y:H*0.05+i*H*0.08,amp:20+Math.random()*30,phase:Math.random()*Math.PI*2,speed:0.005+Math.random()*0.005,color:['rgba(103,232,249,','rgba(52,211,153,','rgba(167,139,250,'][i],alpha:0.07+Math.random()*0.06});
}
function drawArcticParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='snowflake'){p.rot+=p.rotSpeed;p.y+=p.speedY;p.wave+=0.02;p.x+=Math.sin(p.wave)*p.waveAmp*0.3;if(p.y>canvas.height+20){p.y=-20;p.x=Math.random()*canvas.width;}ctx.globalAlpha=p.alpha;ctx.translate(p.x,p.y);ctx.rotate(p.rot);for(let arm=0;arm<p.arms;arm++){ctx.save();ctx.rotate(arm*Math.PI/3);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-p.size);ctx.strokeStyle='rgba(224,242,254,0.9)';ctx.lineWidth=1.2;ctx.stroke();for(let b=0.3;b<=0.8;b+=0.25){ctx.beginPath();ctx.moveTo(0,-p.size*b);ctx.lineTo(-p.size*0.2,-p.size*(b+0.15));ctx.moveTo(0,-p.size*b);ctx.lineTo(p.size*0.2,-p.size*(b+0.15));ctx.stroke();}ctx.restore();}}
        else if(p.type==='penguin'){p.wave+=p.waveSpeed;p.bob+=0.04;p.x+=Math.sin(p.wave)*0.6+p.speedX;if(p.x>canvas.width+30)p.x=-30;if(p.x<-30)p.x=canvas.width+30;const wg=Math.sin(p.bob)*0.2;ctx.globalAlpha=0.85;ctx.translate(p.x,p.y+Math.sin(p.bob)*2);ctx.beginPath();ctx.ellipse(0,0,p.size*0.5,p.size*0.8,0,0,Math.PI*2);ctx.fillStyle='#1e293b';ctx.fill();ctx.beginPath();ctx.ellipse(0,p.size*0.1,p.size*0.32,p.size*0.55,0,0,Math.PI*2);ctx.fillStyle='#f8fafc';ctx.fill();ctx.beginPath();ctx.arc(0,-p.size*0.72,p.size*0.35,0,Math.PI*2);ctx.fillStyle='#1e293b';ctx.fill();ctx.beginPath();ctx.ellipse(0,-p.size*0.62,p.size*0.15,p.size*0.1,0,0,Math.PI*2);ctx.fillStyle='#f97316';ctx.fill();ctx.save();ctx.rotate(-wg-0.3);ctx.beginPath();ctx.ellipse(-p.size*0.5,0,p.size*0.12,p.size*0.38,0.3,0,Math.PI*2);ctx.fillStyle='#1e293b';ctx.fill();ctx.restore();ctx.save();ctx.rotate(wg+0.3);ctx.beginPath();ctx.ellipse(p.size*0.5,0,p.size*0.12,p.size*0.38,-0.3,0,Math.PI*2);ctx.fillStyle='#1e293b';ctx.fill();ctx.restore();}
        else if(p.type==='iceberg'){p.x+=p.drift;if(p.x>canvas.width+p.width)p.x=-p.width;if(p.x<-p.width)p.x=canvas.width+p.width;ctx.globalAlpha=p.alpha;ctx.beginPath();ctx.moveTo(p.x-p.width/2,canvas.height-20);ctx.lineTo(p.x-p.width*0.4,p.y-p.height);ctx.lineTo(p.x-p.width*0.1,p.y-p.height*1.2);ctx.lineTo(p.x+p.width*0.2,p.y-p.height*0.8);ctx.lineTo(p.x+p.width/2,canvas.height-20);ctx.closePath();ctx.fillStyle='rgba(186,230,253,0.6)';ctx.fill();ctx.strokeStyle='rgba(103,232,249,0.4)';ctx.lineWidth=1;ctx.stroke();}
        else if(p.type==='aurora'){p.phase+=p.speed;ctx.globalAlpha=p.alpha;ctx.beginPath();ctx.moveTo(0,p.y);for(let x=0;x<=canvas.width;x+=5){const y=p.y+Math.sin(x*0.006+p.phase)*p.amp+Math.sin(x*0.012+p.phase*1.3)*p.amp*0.4;ctx.lineTo(x,y);}ctx.strokeStyle=p.color+'0.9)';ctx.lineWidth=25;ctx.stroke();}
        ctx.restore();
    });
}

// ── NEON: circuitos, pulsos eléctricos, glitches ───
function createNeonParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<8;i++) particles.push({type:'circuit',x:Math.random()*W,y:Math.random()*H,nodes:[],length:0,maxLength:150+Math.random()*200,dir:Math.floor(Math.random()*4),speed:2,alpha:0.5+Math.random()*0.4,color:['#a855f7','#d946ef','#ec4899','#06b6d4','#10b981'][Math.floor(Math.random()*5)]});
    particles.filter(p=>p.type==='circuit').forEach(c=>{c.nodes=[{x:c.x,y:c.y}];});
    for(let i=0;i<40;i++) particles.push({type:'particle',x:Math.random()*W,y:Math.random()*H,size:1+Math.random()*3,vx:(Math.random()-0.5)*1.5,vy:(Math.random()-0.5)*1.5,alpha:0.4+Math.random()*0.5,pulse:Math.random()*Math.PI*2,pulseSpeed:0.06+Math.random()*0.06,color:['#a855f7','#d946ef','#c084fc','#f0abfc','#ffffff'][Math.floor(Math.random()*5)]});
    for(let i=0;i<5;i++) particles.push({type:'ring',x:Math.random()*W,y:Math.random()*H,size:0,maxSize:80+Math.random()*100,speed:1.2+Math.random()*1,alpha:0.6,color:['#a855f7','#d946ef','#ec4899'][Math.floor(Math.random()*3)]});
    for(let i=0;i<15;i++) particles.push({type:'glitch',x:Math.random()*W,y:Math.random()*H,width:20+Math.random()*80,height:2+Math.random()*5,alpha:0,life:0,lifeSpeed:0.05+Math.random()*0.1,color:['#a855f7','#ec4899','#06b6d4'][Math.floor(Math.random()*3)]});
}
function drawNeonParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='circuit'){const tail=p.nodes[p.nodes.length-1];if(tail){if(p.length<p.maxLength){p.length+=p.speed;if(Math.random()<0.08)p.dir=Math.floor(Math.random()*4);const dirs=[[p.speed,0],[0,p.speed],[-p.speed,0],[0,-p.speed]];const d=dirs[p.dir];const nx=tail.x+d[0],ny=tail.y+d[1];if(nx<0||nx>canvas.width||ny<0||ny>canvas.height){p.dir=Math.floor(Math.random()*4);}else{p.nodes.push({x:nx,y:ny});}}else{p.nodes.shift();if(p.nodes.length<2){p.nodes=[{x:Math.random()*canvas.width,y:Math.random()*canvas.height}];p.length=0;p.dir=Math.floor(Math.random()*4);}}ctx.globalAlpha=p.alpha*0.6;ctx.shadowColor=p.color;ctx.shadowBlur=8;ctx.beginPath();p.nodes.forEach((n,i)=>{i===0?ctx.moveTo(n.x,n.y):ctx.lineTo(n.x,n.y);});ctx.strokeStyle=p.color;ctx.lineWidth=1.5;ctx.stroke();}}
        else if(p.type==='particle'){p.pulse+=p.pulseSpeed;p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>canvas.width)p.vx*=-1;if(p.y<0||p.y>canvas.height)p.vy*=-1;const g=0.4+Math.sin(p.pulse)*0.6;ctx.globalAlpha=p.alpha*Math.abs(g);ctx.shadowColor=p.color;ctx.shadowBlur=10;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='ring'){p.size+=p.speed;const la=1-p.size/p.maxSize;ctx.globalAlpha=la*p.alpha;ctx.shadowColor=p.color;ctx.shadowBlur=12;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.strokeStyle=p.color;ctx.lineWidth=2;ctx.stroke();if(p.size>=p.maxSize){p.size=0;p.x=Math.random()*canvas.width;p.y=Math.random()*canvas.height;}}
        else if(p.type==='glitch'){p.life+=p.lifeSpeed;if(p.life>1){p.life=0;p.x=Math.random()*canvas.width;p.y=Math.random()*canvas.height;p.width=20+Math.random()*80;}const la=p.life<0.5?p.life/0.5:(1-p.life)/0.5;ctx.globalAlpha=la*0.7;ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,p.width,p.height);}
        ctx.restore();
    });
}

// ── MATCHA: hojas de té, gotas, vapor ──────────────
function createMatchaParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<30;i++) particles.push({type:'leaf',x:Math.random()*W,y:Math.random()*H,size:6+Math.random()*10,rot:Math.random()*Math.PI*2,rotSpeed:(Math.random()-0.5)*0.025,speedY:0.25+Math.random()*0.5,wave:Math.random()*Math.PI*2,waveAmp:0.5+Math.random()*2,color:['#4ade80','#86efac','#22c55e','#bbf7d0','#84cc16','#a3e635'][Math.floor(Math.random()*6)],alpha:0.55+Math.random()*0.4});
    for(let i=0;i<4;i++) particles.push({type:'cup',x:W*0.2+i*(W*0.22),y:H-60,size:28+Math.random()*14});
    for(let i=0;i<25;i++) particles.push({type:'steam',x:W*0.2+Math.floor(Math.random()*4)*(W*0.22)+(Math.random()-0.5)*20,y:H-85,speedY:-(0.4+Math.random()*0.6),wave:Math.random()*Math.PI*2,waveAmp:5+Math.random()*10,size:4+Math.random()*8,alpha:0.15+Math.random()*0.2,life:Math.random()});
    for(let i=0;i<18;i++) particles.push({type:'drop',x:Math.random()*W,y:-20-Math.random()*H,size:3+Math.random()*5,speedY:1.5+Math.random()*2,alpha:0.2+Math.random()*0.3,color:'rgba(134,239,172,0.6)'});
}
function drawMatchaParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='leaf'){p.rot+=p.rotSpeed;p.y+=p.speedY;p.wave+=0.022;p.x+=Math.sin(p.wave)*p.waveAmp;if(p.y>canvas.height+20){p.y=-20;p.x=Math.random()*canvas.width;}ctx.globalAlpha=p.alpha;ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.beginPath();ctx.moveTo(0,-p.size);ctx.bezierCurveTo(p.size*0.6,-p.size*0.5,p.size*0.6,p.size*0.2,0,p.size*0.5);ctx.bezierCurveTo(-p.size*0.6,p.size*0.2,-p.size*0.6,-p.size*0.5,0,-p.size);ctx.fillStyle=p.color;ctx.fill();ctx.beginPath();ctx.moveTo(0,-p.size);ctx.lineTo(0,p.size*0.5);ctx.strokeStyle='rgba(255,255,255,0.3)';ctx.lineWidth=0.8;ctx.stroke();}
        else if(p.type==='cup'){ctx.globalAlpha=0.18;ctx.beginPath();ctx.moveTo(p.x-p.size,p.y);ctx.bezierCurveTo(p.x-p.size*0.85,p.y+p.size*1.1,p.x+p.size*0.85,p.y+p.size*1.1,p.x+p.size,p.y);ctx.lineTo(p.x-p.size,p.y);ctx.fillStyle='#4ade80';ctx.fill();ctx.beginPath();ctx.ellipse(p.x,p.y,p.size,p.size*0.3,0,0,Math.PI*2);ctx.fillStyle='rgba(134,239,172,0.25)';ctx.fill();}
        else if(p.type==='steam'){p.y+=p.speedY;p.wave+=0.04;p.x+=Math.sin(p.wave)*p.waveAmp*0.1;p.life+=0.008;p.alpha=Math.max(0,p.alpha-0.001);if(p.y<p.y-120||p.life>1){p.y=H-85;p.life=0;p.alpha=0.15+Math.random()*0.2;p.x=(W*0.2+Math.floor(Math.random()*4)*(W*0.22))+(Math.random()-0.5)*20;}ctx.globalAlpha=p.alpha*(1-p.life);ctx.beginPath();ctx.arc(p.x,p.y,p.size*(0.5+p.life),0,Math.PI*2);ctx.fillStyle='rgba(134,239,172,0.4)';ctx.fill();}
        else if(p.type==='drop'){p.y+=p.speedY;if(p.y>canvas.height+20){p.y=-20;p.x=Math.random()*canvas.width;}ctx.globalAlpha=p.alpha;ctx.beginPath();ctx.arc(p.x,p.y,p.size*0.35,0,Math.PI*2);ctx.moveTo(p.x,p.y-p.size*0.35);ctx.bezierCurveTo(p.x+p.size*0.35,p.y-p.size*0.7,p.x+p.size*0.18,p.y-p.size*0.5,p.x,p.y-p.size);ctx.bezierCurveTo(p.x-p.size*0.18,p.y-p.size*0.5,p.x-p.size*0.35,p.y-p.size*0.7,p.x,p.y-p.size*0.35);ctx.fillStyle=p.color;ctx.fill();}
        ctx.restore();
    });
}

// ── DUSK: pájaros en vuelo, nubes rosas, sol al caer ─
function createDuskParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    particles.push({type:'sun',x:W*0.55,y:H*0.6,size:70,pulse:0,pulseSpeed:0.008});
    for(let i=0;i<6;i++) particles.push({type:'cloud',x:Math.random()*W,y:50+Math.random()*H*0.45,size:60+Math.random()*90,speedX:0.07+Math.random()*0.15,alpha:0.12+Math.random()*0.1,color:['rgba(244,114,182,','rgba(251,146,60,','rgba(253,186,116,','rgba(196,181,253,'][Math.floor(Math.random()*4)]});
    for(let i=0;i<12;i++) particles.push({type:'bird',x:Math.random()*W,y:H*0.1+Math.random()*H*0.5,speedX:0.5+Math.random()*1.2,wave:Math.random()*Math.PI*2,waveSpeed:0.06+Math.random()*0.06,waveAmp:3+Math.random()*5,size:4+Math.random()*7,alpha:0.5+Math.random()*0.4,flap:Math.random()*Math.PI*2,flapSpeed:0.1+Math.random()*0.1});
    for(let i=0;i<30;i++) particles.push({type:'dust',x:Math.random()*W,y:H*0.4+Math.random()*H*0.6,size:1+Math.random()*3,speedX:(Math.random()-0.5)*0.3,speedY:-(0.1+Math.random()*0.2),alpha:0.15+Math.random()*0.2,pulse:Math.random()*Math.PI*2,pulseSpeed:0.03+Math.random()*0.03,color:['#fb7185','#fbbf24','#fb923c','#fda4af'][Math.floor(Math.random()*4)]});
}
function drawDuskParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='sun'){p.pulse+=p.pulseSpeed;const gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.size*3.5);gr.addColorStop(0,'rgba(253,224,71,0.5)');gr.addColorStop(0.3,'rgba(251,146,60,0.3)');gr.addColorStop(0.6,'rgba(244,114,182,0.15)');gr.addColorStop(1,'transparent');ctx.beginPath();ctx.arc(p.x,p.y,p.size*3.5,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();const gr2=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.size);gr2.addColorStop(0,'#fde047');gr2.addColorStop(0.5,'#fb923c');gr2.addColorStop(1,'rgba(244,63,94,0.5)');ctx.globalAlpha=0.65;ctx.beginPath();ctx.arc(p.x,p.y,p.size*(1+Math.sin(p.pulse)*0.03),0,Math.PI*2);ctx.fillStyle=gr2;ctx.fill();}
        else if(p.type==='cloud'){p.x+=p.speedX;if(p.x>canvas.width+p.size*2)p.x=-p.size*2;ctx.globalAlpha=p.alpha;const gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.size);gr.addColorStop(0,p.color+'0.9)');gr.addColorStop(1,'transparent');for(let off of[0,-0.4,0.4]){ctx.beginPath();ctx.arc(p.x+off*p.size,p.y,p.size*(0.7+Math.abs(off)*0.15),0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();}}
        else if(p.type==='bird'){p.wave+=p.waveSpeed;p.flap+=p.flapSpeed;p.x+=p.speedX;if(p.x>canvas.width+30)p.x=-30;const y=p.y+Math.sin(p.wave)*p.waveAmp;const fw=Math.sin(p.flap)*p.size*0.7;ctx.globalAlpha=p.alpha;ctx.translate(p.x,y);ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-p.size*0.5,-fw,-p.size*1.2,-fw*0.5,-p.size*1.5,0);ctx.bezierCurveTo(-p.size*1.2,fw*0.3,-p.size*0.5,fw*0.1,0,0);ctx.moveTo(0,0);ctx.bezierCurveTo(p.size*0.5,-fw,p.size*1.2,-fw*0.5,p.size*1.5,0);ctx.bezierCurveTo(p.size*1.2,fw*0.3,p.size*0.5,fw*0.1,0,0);ctx.fillStyle='rgba(30,15,20,0.8)';ctx.fill();}
        else if(p.type==='dust'){p.pulse+=p.pulseSpeed;p.x+=p.speedX;p.y+=p.speedY;if(p.y<-10){p.y=canvas.height;p.x=Math.random()*canvas.width;}const g=0.5+Math.sin(p.pulse)*0.5;ctx.globalAlpha=p.alpha*g;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();}
        ctx.restore();
    });
}

// ── GLACIER: pingüinos, cristales de hielo, nieve pesada ─
function createGlacierParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<50;i++) particles.push({type:'snow',x:Math.random()*W,y:Math.random()*H,size:2+Math.random()*6,speedY:0.8+Math.random()*1.5,speedX:(Math.random()-0.5)*0.3,alpha:0.5+Math.random()*0.5});
    for(let i=0;i<10;i++) particles.push({type:'crystal',x:Math.random()*W,y:Math.random()*H*0.8,size:8+Math.random()*16,rot:Math.random()*Math.PI/3,rotSpeed:(Math.random()-0.5)*0.008,alpha:0.12+Math.random()*0.14,drift:(Math.random()-0.5)*0.07});
    for(let i=0;i<5;i++) particles.push({type:'icicle',x:60+Math.random()*(W-120),y:0,width:4+Math.random()*8,height:30+Math.random()*60,alpha:0.2+Math.random()*0.15,grow:0,maxGrow:1});
    for(let i=0;i<3;i++) particles.push({type:'penguinG',x:W*0.2+i*(W*0.28),y:H-55,size:20+Math.random()*10,wave:i*2,bob:i*1.5});
}
function drawGlacierParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='snow'){p.y+=p.speedY;p.x+=p.speedX;if(p.y>canvas.height+10){p.y=-10;p.x=Math.random()*canvas.width;}ctx.globalAlpha=p.alpha;ctx.beginPath();ctx.arc(p.x,p.y,p.size/2,0,Math.PI*2);ctx.fillStyle='rgba(224,242,254,0.9)';ctx.fill();}
        else if(p.type==='crystal'){p.rot+=p.rotSpeed;p.x+=p.drift;if(p.x<0)p.x=canvas.width;if(p.x>canvas.width)p.x=0;ctx.globalAlpha=p.alpha;ctx.translate(p.x,p.y);ctx.rotate(p.rot);for(let arm=0;arm<6;arm++){ctx.save();ctx.rotate(arm*Math.PI/3);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-p.size);ctx.strokeStyle='rgba(186,230,253,0.8)';ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.moveTo(0,-p.size*0.5);ctx.lineTo(-p.size*0.25,-p.size*0.7);ctx.moveTo(0,-p.size*0.5);ctx.lineTo(p.size*0.25,-p.size*0.7);ctx.strokeStyle='rgba(186,230,253,0.5)';ctx.lineWidth=1;ctx.stroke();ctx.restore();}ctx.beginPath();ctx.arc(0,0,p.size*0.15,0,Math.PI*2);ctx.fillStyle='rgba(224,242,254,0.6)';ctx.fill();}
        else if(p.type==='icicle'){if(p.grow<p.maxGrow)p.grow+=0.003;ctx.globalAlpha=p.alpha;const h=p.height*p.grow;ctx.beginPath();ctx.moveTo(p.x-p.width/2,p.y);ctx.lineTo(p.x+p.width/2,p.y);ctx.lineTo(p.x+p.width*0.15,p.y+h);ctx.closePath();const gr=ctx.createLinearGradient(p.x,p.y,p.x,p.y+h);gr.addColorStop(0,'rgba(186,230,253,0.5)');gr.addColorStop(1,'rgba(224,242,254,0.1)');ctx.fillStyle=gr;ctx.fill();}
        else if(p.type==='penguinG'){p.wave+=0.025;p.bob+=0.04;const wg=Math.sin(p.bob)*0.2,sz=p.size;ctx.globalAlpha=0.8;ctx.translate(p.x,p.y+Math.sin(p.bob)*1.5);ctx.beginPath();ctx.ellipse(0,0,sz*0.5,sz*0.8,0,0,Math.PI*2);ctx.fillStyle='#1e3a5f';ctx.fill();ctx.beginPath();ctx.ellipse(0,sz*0.1,sz*0.3,sz*0.52,0,0,Math.PI*2);ctx.fillStyle='#e0f2fe';ctx.fill();ctx.beginPath();ctx.arc(0,-sz*0.72,sz*0.33,0,Math.PI*2);ctx.fillStyle='#1e3a5f';ctx.fill();ctx.beginPath();ctx.ellipse(0,-sz*0.62,sz*0.12,sz*0.09,0,0,Math.PI*2);ctx.fillStyle='#f97316';ctx.fill();ctx.save();ctx.rotate(-wg-0.25);ctx.beginPath();ctx.ellipse(-sz*0.48,0,sz*0.11,sz*0.35,0.25,0,Math.PI*2);ctx.fillStyle='#1e3a5f';ctx.fill();ctx.restore();ctx.save();ctx.rotate(wg+0.25);ctx.beginPath();ctx.ellipse(sz*0.48,0,sz*0.11,sz*0.35,-0.25,0,Math.PI*2);ctx.fillStyle='#1e3a5f';ctx.fill();ctx.restore();}
        ctx.restore();
    });
}

// ── LAVA: magma burbujeante, fisuras, rocas ardientes ─
function createLavaParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<8;i++) particles.push({type:'crack',x:Math.random()*W,y:H*0.6+Math.random()*H*0.4,length:40+Math.random()*100,angle:(Math.random()-0.5)*0.8+Math.PI/2,segments:5+Math.floor(Math.random()*5),alpha:0.25+Math.random()*0.2,pulse:Math.random()*Math.PI*2,pulseSpeed:0.03+Math.random()*0.02});
    for(let i=0;i<60;i++) particles.push({type:'magma',x:Math.random()*W,y:H+Math.random()*60,size:2+Math.random()*6,speedY:-(0.6+Math.random()*1.4),wave:Math.random()*Math.PI*2,waveAmp:1+Math.random()*4,life:Math.random(),lifeSpeed:0.004+Math.random()*0.006,color:['#ff4d00','#ff8c42','#fbbf24','#dc2626','#ff6b35','#ff9900'][Math.floor(Math.random()*6)]});
    for(let i=0;i<6;i++) particles.push({type:'boulder',x:Math.random()*W,y:H*0.5+Math.random()*H*0.45,size:18+Math.random()*28,alpha:0.3+Math.random()*0.2,glow:Math.random()*Math.PI*2,glowSpeed:0.02+Math.random()*0.02});
    for(let i=0;i<10;i++) particles.push({type:'ash',x:Math.random()*W,y:Math.random()*H*0.6,size:2+Math.random()*5,speedY:-(0.1+Math.random()*0.25),wave:Math.random()*Math.PI*2,waveAmp:0.5+Math.random()*2,alpha:0.2+Math.random()*0.2,rot:Math.random()*Math.PI*2,rotSpeed:(Math.random()-0.5)*0.04});
}
function drawLavaParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='crack'){p.pulse+=p.pulseSpeed;const glow=0.6+Math.sin(p.pulse)*0.4;ctx.globalAlpha=p.alpha*glow;ctx.translate(p.x,p.y);ctx.rotate(p.angle);const segLen=p.length/p.segments;let cy=0;ctx.beginPath();ctx.moveTo(0,0);for(let s=0;s<p.segments;s++){const ox=(Math.random()-0.5)*15;cy+=segLen;ctx.lineTo(ox,cy);}ctx.strokeStyle='#ff4d00';ctx.lineWidth=1.5;ctx.shadowColor='#ff4d00';ctx.shadowBlur=8;ctx.stroke();}
        else if(p.type==='magma'){p.y+=p.speedY;p.wave+=0.04;p.x+=Math.sin(p.wave)*p.waveAmp*0.25;p.life+=p.lifeSpeed;if(p.life>1||p.y<-20){p.life=0;p.y=canvas.height+10;p.x=Math.random()*canvas.width;}const la=p.life<0.75?p.life/0.75:(1-p.life)/0.25;const gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.size*3.5);gr.addColorStop(0,p.color);gr.addColorStop(1,'transparent');ctx.globalAlpha=la*0.35;ctx.beginPath();ctx.arc(p.x,p.y,p.size*3.5,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();ctx.globalAlpha=la;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='boulder'){p.glow+=p.glowSpeed;const glow=0.5+Math.sin(p.glow)*0.5;ctx.globalAlpha=p.alpha;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle='#1c0500';ctx.fill();const gr=ctx.createRadialGradient(p.x+p.size*0.3,p.y-p.size*0.3,p.size*0.1,p.x,p.y,p.size);gr.addColorStop(0,'rgba(255,77,0,'+glow*0.5+')');gr.addColorStop(0.5,'rgba(220,38,38,'+glow*0.3+')');gr.addColorStop(1,'transparent');ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();}
        else if(p.type==='ash'){p.y+=p.speedY;p.wave+=0.02;p.rot+=p.rotSpeed;p.x+=Math.sin(p.wave)*p.waveAmp;if(p.y<-20){p.y=canvas.height*0.6;p.x=Math.random()*canvas.width;}ctx.globalAlpha=p.alpha;ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.beginPath();ctx.arc(0,0,p.size,0,Math.PI*2);ctx.fillStyle='rgba(100,50,30,0.6)';ctx.fill();}
        ctx.restore();
    });
}

// ── COSMOS: galaxia espiral, planetas, cometas ─────
function createCosmosParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<150;i++) particles.push({type:'star',x:Math.random()*W,y:Math.random()*H,size:0.4+Math.random()*2,alpha:0.2+Math.random()*0.8,pulse:Math.random()*Math.PI*2,pulseSpeed:0.008+Math.random()*0.025,color:['#fff','#f0abfc','#e879f9','#c4b5fd','#fde68a'][Math.floor(Math.random()*5)]});
    for(let i=0;i<3;i++) particles.push({type:'comet',x:-100,y:Math.random()*H*0.5,vx:3+Math.random()*4,vy:0.5+Math.random()*1.5,size:3+Math.random()*3,len:80+Math.random()*80,life:Math.random(),lifeSpeed:0.004+Math.random()*0.004,color:['#e879f9','#c4b5fd','#ffffff'][Math.floor(Math.random()*3)]});
    for(let i=0;i<2;i++) particles.push({type:'planet',x:W*(0.2+i*0.55),y:H*(0.15+i*0.35),size:18+Math.random()*25,rot:Math.random()*Math.PI*2,rotSpeed:0.003+Math.random()*0.003,ringTilt:0.3+Math.random()*0.4,color:['#a855f7','#e879f9','#818cf8','#c084fc'][Math.floor(Math.random()*4)]});
    for(let i=0;i<5;i++) particles.push({type:'nebula',x:Math.random()*W,y:Math.random()*H,size:100+Math.random()*130,pulse:Math.random()*Math.PI*2,pulseSpeed:0.003+Math.random()*0.004,drift:(Math.random()-0.5)*0.06,color:['rgba(232,121,249,','rgba(192,132,252,','rgba(167,139,250,','rgba(126,34,206,'][Math.floor(Math.random()*4)],alpha:0.03+Math.random()*0.04});
}
function drawCosmosParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='star'){p.pulse+=p.pulseSpeed;const g=0.5+Math.sin(p.pulse)*0.5;ctx.globalAlpha=p.alpha*g;ctx.beginPath();ctx.arc(p.x,p.y,p.size*g,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='comet'){p.life+=p.lifeSpeed;p.x+=p.vx;p.y+=p.vy;if(p.life>1||p.x>canvas.width+200){p.life=0;p.x=-100;p.y=Math.random()*canvas.height*0.6;}const la=p.life<0.4?p.life/0.4:(1-p.life)/0.6;const ang=Math.atan2(p.vy,p.vx);const gr=ctx.createLinearGradient(p.x,p.y,p.x-Math.cos(ang)*p.len,p.y-Math.sin(ang)*p.len);gr.addColorStop(0,p.color);gr.addColorStop(1,'transparent');ctx.globalAlpha=la;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-Math.cos(ang)*p.len,p.y-Math.sin(ang)*p.len);ctx.strokeStyle=gr;ctx.lineWidth=p.size;ctx.lineCap='round';ctx.stroke();const hgr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.size*3);hgr.addColorStop(0,p.color);hgr.addColorStop(1,'transparent');ctx.beginPath();ctx.arc(p.x,p.y,p.size*3,0,Math.PI*2);ctx.fillStyle=hgr;ctx.globalAlpha=la*0.6;ctx.fill();}
        else if(p.type==='planet'){p.rot+=p.rotSpeed;ctx.translate(p.x,p.y);const gr=ctx.createRadialGradient(-p.size*0.3,-p.size*0.3,p.size*0.1,0,0,p.size);gr.addColorStop(0,'rgba(255,255,255,0.3)');gr.addColorStop(0.4,p.color);gr.addColorStop(1,'rgba(0,0,0,0.5)');ctx.globalAlpha=0.75;ctx.beginPath();ctx.arc(0,0,p.size,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();ctx.save();ctx.rotate(p.rot);ctx.scale(1,p.ringTilt);ctx.globalAlpha=0.3;ctx.beginPath();ctx.ellipse(0,0,p.size*1.8,p.size*0.35,0,0,Math.PI*2);ctx.strokeStyle=p.color;ctx.lineWidth=3;ctx.stroke();ctx.restore();}
        else if(p.type==='nebula'){p.pulse+=p.pulseSpeed;p.x+=p.drift;if(p.x>canvas.width+p.size)p.x=-p.size;if(p.x<-p.size)p.x=canvas.width+p.size;const s=p.size*(1+Math.sin(p.pulse)*0.05);const gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,s);gr.addColorStop(0,p.color+'0.6)');gr.addColorStop(1,p.color+'0)');ctx.globalAlpha=p.alpha;ctx.beginPath();ctx.arc(p.x,p.y,s,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();}
        ctx.restore();
    });
}

// ── FOREST: ciervos, hongos, árboles, luciérnagas ──
function createForestParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<5;i++) particles.push({type:'tree',x:i*(W/4.5),y:H,trunkH:H*0.3+Math.random()*H*0.15,trunkW:16+Math.random()*14,foliageR:60+Math.random()*50,layers:3,alpha:0.18+Math.random()*0.12,color:['#14532d','#052e16','#15803d'][Math.floor(Math.random()*3)]});
    for(let i=0;i<20;i++) particles.push({type:'firefly',x:Math.random()*W,y:H*0.1+Math.random()*H*0.7,vx:(Math.random()-0.5)*0.5,vy:(Math.random()-0.5)*0.5,size:2+Math.random()*2.5,pulse:Math.random()*Math.PI*2,pulseSpeed:0.05+Math.random()*0.06,targetX:Math.random()*W,targetY:Math.random()*H,color:['#4ade80','#a3e635','#fde68a','#34d399'][Math.floor(Math.random()*4)]});
    for(let i=0;i<6;i++) particles.push({type:'mushroom',x:60+Math.random()*(W-120),y:H-20-Math.random()*30,size:10+Math.random()*14,color:['#dc2626','#ea580c','#d97706','#a855f7'][Math.floor(Math.random()*4)],bob:Math.random()*Math.PI*2,bobSpeed:0.01+Math.random()*0.01});
    for(let i=0;i<25;i++) particles.push({type:'leaf',x:Math.random()*W,y:Math.random()*H,size:5+Math.random()*9,rot:Math.random()*Math.PI*2,rotSpeed:(Math.random()-0.5)*0.03,speedY:0.25+Math.random()*0.5,wave:Math.random()*Math.PI*2,color:['#4ade80','#22c55e','#86efac','#16a34a','#bbf7d0'][Math.floor(Math.random()*5)],alpha:0.55+Math.random()*0.4});
    particles.push({type:'deer',x:W*0.6,y:H-50,size:32,phase:0,phaseSpeed:0.008,walk:0,walkSpeed:0.3,dir:1});
}
function drawForestParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='tree'){ctx.globalAlpha=p.alpha;ctx.fillStyle='#3d1a08';ctx.fillRect(p.x-p.trunkW/2,p.y-p.trunkH,p.trunkW,p.trunkH);for(let l=0;l<p.layers;l++){const ly=p.y-p.trunkH*(0.5+l*0.25),lr=p.foliageR*(1-l*0.22);const gr=ctx.createRadialGradient(p.x,ly,0,p.x,ly,lr);gr.addColorStop(0,p.color.replace(')',',0.9)').replace('rgba','rgba'));gr.addColorStop(1,'transparent');ctx.beginPath();ctx.arc(p.x,ly,lr,0,Math.PI*2);ctx.fillStyle=p.color;ctx.globalAlpha=p.alpha*(0.7+l*0.1);ctx.fill();}}
        else if(p.type==='firefly'){p.pulse+=p.pulseSpeed;const dx=p.targetX-p.x,dy=p.targetY-p.y,d=Math.sqrt(dx*dx+dy*dy);if(d<25){p.targetX=Math.random()*canvas.width;p.targetY=Math.random()*canvas.height*0.8;}p.vx+=(dx/d)*0.015;p.vy+=(dy/d)*0.015;p.vx*=0.97;p.vy*=0.97;p.x+=p.vx;p.y+=p.vy;const gl=0.35+Math.sin(p.pulse)*0.65;if(gl<=0){ctx.restore();return;}const gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.size*8);gr.addColorStop(0,p.color);gr.addColorStop(1,'transparent');ctx.globalAlpha=gl*0.22;ctx.beginPath();ctx.arc(p.x,p.y,p.size*8,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();ctx.globalAlpha=gl;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='mushroom'){p.bob+=p.bobSpeed;const y=p.y+Math.sin(p.bob)*1.5;ctx.globalAlpha=0.7;ctx.fillStyle='#92400e';ctx.fillRect(p.x-p.size*0.2,y-p.size*0.9,p.size*0.4,p.size*0.9);ctx.beginPath();ctx.ellipse(p.x,y-p.size*0.9,p.size*0.6,p.size*0.45,0,Math.PI,0);ctx.fillStyle=p.color;ctx.fill();for(let d=0;d<3;d++){ctx.beginPath();ctx.arc(p.x+(d-1)*p.size*0.3,y-p.size*1.1,p.size*0.1,0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,0.7)';ctx.fill();}}
        else if(p.type==='leaf'){p.rot+=p.rotSpeed;p.y+=p.speedY;p.wave+=0.02;p.x+=Math.sin(p.wave)*1;if(p.y>canvas.height+20){p.y=-20;p.x=Math.random()*canvas.width;}ctx.globalAlpha=p.alpha;ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.beginPath();ctx.moveTo(0,-p.size);ctx.bezierCurveTo(p.size*0.6,-p.size*0.5,p.size*0.6,p.size*0.2,0,p.size*0.5);ctx.bezierCurveTo(-p.size*0.6,p.size*0.2,-p.size*0.6,-p.size*0.5,0,-p.size);ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='deer'){p.phase+=p.phaseSpeed;p.walk+=p.walkSpeed*p.dir;p.x+=p.dir*0.3;if(p.x>canvas.width+50){p.dir=-1;}if(p.x<-50){p.dir=1;}const sz=p.size,y=p.y,wg=Math.sin(p.phase)*0.15;ctx.globalAlpha=0.6;ctx.translate(p.x,y);if(p.dir<0)ctx.scale(-1,1);ctx.fillStyle='#92400e';ctx.beginPath();ctx.ellipse(0,0,sz*0.7,sz*0.35,0,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(sz*0.55,-sz*0.28,sz*0.28,sz*0.22,0.3,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.moveTo(sz*0.6,-sz*0.45);ctx.lineTo(sz*0.55,-sz*0.8);ctx.lineTo(sz*0.62,-sz*0.85);ctx.moveTo(sz*0.6,-sz*0.45);ctx.lineTo(sz*0.72,-sz*0.75);ctx.strokeStyle='#78350f';ctx.lineWidth=2;ctx.stroke();for(let leg=0;leg<4;leg++){const lx=(leg<2?-sz*0.35:sz*0.25)+(leg%2===0?-sz*0.1:sz*0.1);const swing=Math.sin(p.walk+(leg%2)*Math.PI)*sz*0.15;ctx.beginPath();ctx.moveTo(lx,sz*0.25);ctx.lineTo(lx+swing,sz*0.65);ctx.strokeStyle='#92400e';ctx.lineWidth=4;ctx.lineCap='round';ctx.stroke();}}
        ctx.restore();
    });
}

// ── STORM: relámpagos, lluvia intensa, nubes oscuras ─
function createStormParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<5;i++) particles.push({type:'cloud',x:Math.random()*W,y:20+Math.random()*H*0.35,size:90+Math.random()*100,speedX:(Math.random()-0.5)*0.3,alpha:0.2+Math.random()*0.15,color:`rgba(${30+Math.floor(Math.random()*30)},${40+Math.floor(Math.random()*30)},${60+Math.floor(Math.random()*30)},`});
    for(let i=0;i<60;i++) particles.push({type:'rain',x:Math.random()*W,y:Math.random()*H,speedY:5+Math.random()*4,speedX:-1+Math.random()*0.5,len:15+Math.random()*20,alpha:0.12+Math.random()*0.16,size:0.7+Math.random()*0.8});
    for(let i=0;i<4;i++) particles.push({type:'lightning',x:0,y:0,segments:[],life:0,lifeSpeed:0.08,wait:60+Math.random()*200,waitMax:80+Math.random()*200,active:false});
    for(let i=0;i<20;i++) particles.push({type:'wind',x:Math.random()*W,y:Math.random()*H,len:30+Math.random()*50,speedX:2+Math.random()*2,alpha:0.06+Math.random()*0.07,size:0.8+Math.random()*0.8});
}
function drawStormParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='cloud'){p.x+=p.speedX;if(p.x>canvas.width+p.size*2)p.x=-p.size*2;if(p.x<-p.size*2)p.x=canvas.width+p.size*2;ctx.globalAlpha=p.alpha;for(let c of[0,-0.5,0.5,-0.9,0.9]){const gr=ctx.createRadialGradient(p.x+c*p.size*0.5,p.y,0,p.x+c*p.size*0.5,p.y,p.size*(0.7-Math.abs(c)*0.1));gr.addColorStop(0,p.color+'0.9)');gr.addColorStop(1,'transparent');ctx.beginPath();ctx.arc(p.x+c*p.size*0.5,p.y,p.size*(0.7-Math.abs(c)*0.1),0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();}}
        else if(p.type==='rain'){p.y+=p.speedY;p.x+=p.speedX;if(p.y>canvas.height+20||p.x<-20){p.y=-20;p.x=Math.random()*canvas.width;}ctx.globalAlpha=p.alpha;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+p.speedX*2,p.y+p.len);ctx.strokeStyle='#94a3b8';ctx.lineWidth=p.size;ctx.lineCap='round';ctx.stroke();}
        else if(p.type==='lightning'){if(!p.active){p.wait--;if(p.wait<=0){p.active=true;p.life=0;p.x=Math.random()*canvas.width;p.y=0;p.segments=[];let cx=p.x,cy=p.y;while(cy<canvas.height*0.85){const nx=cx+(Math.random()-0.5)*80,ny=cy+(30+Math.random()*50);p.segments.push({x1:cx,y1:cy,x2:nx,y2:ny});cx=nx;cy=ny;}}return;}p.life+=p.lifeSpeed;if(p.life>1){p.active=false;p.wait=p.waitMax;return;}const la=p.life<0.3?p.life/0.3:(1-p.life)/0.7;ctx.globalAlpha=la;ctx.shadowColor='#c7d2fe';ctx.shadowBlur=20;p.segments.forEach(s=>{ctx.beginPath();ctx.moveTo(s.x1,s.y1);ctx.lineTo(s.x2,s.y2);ctx.strokeStyle='#e0e7ff';ctx.lineWidth=2;ctx.stroke();});ctx.shadowBlur=0;ctx.globalAlpha=la*0.4;p.segments.forEach(s=>{ctx.beginPath();ctx.moveTo(s.x1,s.y1);ctx.lineTo(s.x2,s.y2);ctx.strokeStyle='#ffffff';ctx.lineWidth=5;ctx.stroke();});}
        else if(p.type==='wind'){p.x+=p.speedX;if(p.x>canvas.width+p.len)p.x=-p.len;ctx.globalAlpha=p.alpha;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+p.len,p.y);ctx.strokeStyle='#94a3b8';ctx.lineWidth=p.size;ctx.lineCap='round';ctx.stroke();}
        ctx.restore();
    });
}

// ── GOLD: monedas, destellos, hojas doradas, tesoro ─
function createGoldParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<20;i++) particles.push({type:'coin',x:Math.random()*W,y:Math.random()*H-H*0.3,size:8+Math.random()*14,rot:Math.random()*Math.PI*2,rotSpeed:(Math.random()-0.5)*0.06,rotX:Math.random()*Math.PI*2,rotXSpeed:(Math.random()-0.5)*0.08,speedY:0.5+Math.random()*1.2,wave:Math.random()*Math.PI*2,waveAmp:0.5+Math.random()*2,alpha:0.7+Math.random()*0.3});
    for(let i=0;i<35;i++) particles.push({type:'sparkle',x:Math.random()*W,y:Math.random()*H,size:2+Math.random()*5,pulse:Math.random()*Math.PI*2,pulseSpeed:0.06+Math.random()*0.08,alpha:0.4+Math.random()*0.5,color:['#fde047','#fbbf24','#f59e0b','#eab308','#ffffff'][Math.floor(Math.random()*5)]});
    for(let i=0;i<15;i++) particles.push({type:'leaf',x:Math.random()*W,y:Math.random()*H,size:7+Math.random()*10,rot:Math.random()*Math.PI*2,rotSpeed:(Math.random()-0.5)*0.03,speedY:0.3+Math.random()*0.5,wave:Math.random()*Math.PI*2,color:['#fbbf24','#f59e0b','#d97706','#eab308'][Math.floor(Math.random()*4)],alpha:0.5+Math.random()*0.4});
    for(let i=0;i<8;i++) particles.push({type:'ray',x:(i/7)*canvas.width,alpha:0.03+Math.random()*0.04,width:20+Math.random()*40,pulse:Math.random()*Math.PI*2,pulseSpeed:0.008+Math.random()*0.008});
}
function drawGoldParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='coin'){p.rot+=p.rotSpeed;p.rotX+=p.rotXSpeed;p.y+=p.speedY;p.wave+=0.025;p.x+=Math.sin(p.wave)*p.waveAmp;if(p.y>canvas.height+30){p.y=-30;p.x=Math.random()*canvas.width;}const scX=Math.cos(p.rotX);ctx.globalAlpha=p.alpha*(0.2+Math.abs(scX)*0.8);ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.scale(scX,1);const gr=ctx.createRadialGradient(-p.size*0.3,-p.size*0.3,p.size*0.05,0,0,p.size);gr.addColorStop(0,'#fde047');gr.addColorStop(0.5,'#eab308');gr.addColorStop(1,'#92400e');ctx.beginPath();ctx.arc(0,0,p.size,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();ctx.globalAlpha=p.alpha*Math.abs(scX)*0.4;ctx.beginPath();ctx.arc(0,0,p.size*0.65,0,Math.PI*2);ctx.strokeStyle='#fde047';ctx.lineWidth=1;ctx.stroke();}
        else if(p.type==='sparkle'){p.pulse+=p.pulseSpeed;const g=0.5+Math.sin(p.pulse)*0.5;if(g<0.05){ctx.restore();return;}ctx.globalAlpha=p.alpha*g;ctx.translate(p.x,p.y);const r=p.size*g;for(let i=0;i<4;i++){ctx.save();ctx.rotate(i*Math.PI/2+p.pulse*0.2);ctx.beginPath();ctx.moveTo(0,-r*0.3);ctx.lineTo(0,-r);ctx.strokeStyle=p.color;ctx.lineWidth=1.5;ctx.lineCap='round';ctx.stroke();ctx.restore();}ctx.beginPath();ctx.arc(0,0,r*0.25,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='leaf'){p.rot+=p.rotSpeed;p.y+=p.speedY;p.wave+=0.02;p.x+=Math.sin(p.wave)*1;if(p.y>canvas.height+20){p.y=-20;p.x=Math.random()*canvas.width;}ctx.globalAlpha=p.alpha;ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.beginPath();ctx.moveTo(0,-p.size);ctx.bezierCurveTo(p.size*0.6,-p.size*0.5,p.size*0.6,p.size*0.2,0,p.size*0.5);ctx.bezierCurveTo(-p.size*0.6,p.size*0.2,-p.size*0.6,-p.size*0.5,0,-p.size);ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='ray'){p.pulse+=p.pulseSpeed;ctx.globalAlpha=p.alpha*(0.6+Math.sin(p.pulse)*0.4);const gr=ctx.createLinearGradient(p.x,0,p.x,canvas.height*0.8);gr.addColorStop(0,'rgba(253,224,71,0.9)');gr.addColorStop(1,'transparent');ctx.beginPath();ctx.moveTo(p.x-p.width/2,0);ctx.lineTo(p.x+p.width/2,0);ctx.lineTo(p.x+p.width*1.5,canvas.height*0.8);ctx.lineTo(p.x-p.width*1.5,canvas.height*0.8);ctx.closePath();ctx.fillStyle=gr;ctx.fill();}
        ctx.restore();
    });
}

// ── PLUM: flores de ciruelo, mariposas nocturnas ───
function createPlumParticles(){
    particles=[];const W=canvas.width,H=canvas.height;
    for(let i=0;i<40;i++) particles.push({type:'petal',x:Math.random()*W,y:Math.random()*H,size:5+Math.random()*10,rot:Math.random()*Math.PI*2,rotSpeed:(Math.random()-0.5)*0.035,rotX:Math.random()*Math.PI*2,rotXSpeed:(Math.random()-0.5)*0.05,speedY:0.35+Math.random()*0.7,wave:Math.random()*Math.PI*2,waveAmp:0.8+Math.random()*2,color:['#c084fc','#e9d5ff','#a855f7','#d8b4fe','#f0abfc','#7c3aed'][Math.floor(Math.random()*6)],alpha:0.6+Math.random()*0.4});
    for(let i=0;i<8;i++) particles.push({type:'moth',x:Math.random()*W,y:Math.random()*H*0.7,size:9+Math.random()*8,phase:Math.random()*Math.PI*2,phaseSpeed:0.04+Math.random()*0.04,pathPhase:Math.random()*Math.PI*2,pathSpeed:0.005+Math.random()*0.006,pathRadius:40+Math.random()*80,alpha:0.55+Math.random()*0.35,color:['#c084fc','#e9d5ff','#a78bfa','#f0abfc'][Math.floor(Math.random()*4)]});
    for(let i=0;i<5;i++) particles.push({type:'blossom',x:Math.random()*W,y:Math.random()*H*0.8,size:14+Math.random()*12,rot:Math.random()*Math.PI*2,rotSpeed:(Math.random()-0.5)*0.01,wave:Math.random()*Math.PI*2,alpha:0.25+Math.random()*0.25,pulse:Math.random()*Math.PI*2,pulseSpeed:0.02+Math.random()*0.02});
    for(let i=0;i<50;i++) particles.push({type:'dust',x:Math.random()*W,y:Math.random()*H,size:0.5+Math.random()*2,vx:(Math.random()-0.5)*0.2,vy:(Math.random()-0.5)*0.2,alpha:0.2+Math.random()*0.4,pulse:Math.random()*Math.PI*2,pulseSpeed:0.03+Math.random()*0.04,color:['#c084fc','#e9d5ff','#ffffff','#a855f7'][Math.floor(Math.random()*4)]});
}
function drawPlumParticles(){
    particles.forEach(p=>{
        ctx.save();
        if(p.type==='petal'){p.rot+=p.rotSpeed;p.rotX+=p.rotXSpeed;p.y+=p.speedY;p.wave+=0.025;p.x+=Math.sin(p.wave)*p.waveAmp;if(p.y>canvas.height+30){p.y=-20;p.x=Math.random()*canvas.width;}const scX=Math.cos(p.rotX);ctx.globalAlpha=p.alpha*(0.35+Math.abs(scX)*0.65);ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.scale(scX,1);ctx.beginPath();ctx.moveTo(0,-p.size);ctx.bezierCurveTo(p.size*0.55,-p.size*0.85,p.size*0.85,0,0,p.size*0.42);ctx.bezierCurveTo(-p.size*0.85,0,-p.size*0.55,-p.size*0.85,0,-p.size);ctx.fillStyle=p.color;ctx.fill();}
        else if(p.type==='moth'){p.phase+=p.phaseSpeed;p.pathPhase+=p.pathSpeed;const x=p.x+Math.cos(p.pathPhase)*p.pathRadius,y=p.y+Math.sin(p.pathPhase*0.7)*p.pathRadius*0.5;const wf=Math.sin(p.phase);ctx.globalAlpha=p.alpha;ctx.translate(x,y);ctx.save();ctx.scale(wf,1);ctx.beginPath();ctx.ellipse(-p.size*0.4,-p.size*0.2,p.size*0.55,p.size*0.4,-0.3,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();ctx.beginPath();ctx.ellipse(-p.size*0.3,p.size*0.15,p.size*0.38,p.size*0.25,0.25,0,Math.PI*2);ctx.fillStyle=p.color;ctx.globalAlpha=p.alpha*0.7;ctx.fill();ctx.restore();ctx.save();ctx.scale(-wf,1);ctx.beginPath();ctx.ellipse(-p.size*0.4,-p.size*0.2,p.size*0.55,p.size*0.4,-0.3,0,Math.PI*2);ctx.fillStyle=p.color;ctx.globalAlpha=p.alpha;ctx.fill();ctx.beginPath();ctx.ellipse(-p.size*0.3,p.size*0.15,p.size*0.38,p.size*0.25,0.25,0,Math.PI*2);ctx.globalAlpha=p.alpha*0.7;ctx.fill();ctx.restore();}
        else if(p.type==='blossom'){p.rot+=p.rotSpeed;p.wave+=0.01;p.pulse+=p.pulseSpeed;p.x+=Math.sin(p.wave)*0.3;const sc=1+Math.sin(p.pulse)*0.05;ctx.globalAlpha=p.alpha*(0.7+Math.sin(p.pulse)*0.3);ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.scale(sc,sc);for(let i=0;i<5;i++){ctx.save();ctx.rotate(i*Math.PI*2/5);ctx.beginPath();ctx.ellipse(0,-p.size*0.48,p.size*0.28,p.size*0.46,0,0,Math.PI*2);ctx.fillStyle='#c084fc';ctx.fill();ctx.restore();}ctx.beginPath();ctx.arc(0,0,p.size*0.15,0,Math.PI*2);ctx.fillStyle='#fbbf24';ctx.fill();}
        else if(p.type==='dust'){p.pulse+=p.pulseSpeed;p.x+=p.vx;p.y+=p.vy;if(p.x<0)p.x=canvas.width;if(p.x>canvas.width)p.x=0;if(p.y<0)p.y=canvas.height;if(p.y>canvas.height)p.y=0;const g=0.4+Math.sin(p.pulse)*0.6;if(g<0){ctx.restore();return;}ctx.globalAlpha=p.alpha*Math.abs(g);ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();}
        ctx.restore();
    });
}

/* ═══════════════════════════════════════════════════════
   DISPATCH
═══════════════════════════════════════════════════════ */
const THEME_INITS = {
    sakura:createSakuraParticles, ocean:createOceanParticles, inferno:createInfernoParticles,
    heaven:createHeavenParticles, jungle:createJungleParticles, void:createVoidParticles,
    aurora:createAuroraParticles, rose:createRoseParticles, midnight:createMidnightParticles,
    desert:createDesertParticles, arctic:createArcticParticles, neon:createNeonParticles,
    matcha:createMatchaParticles, dusk:createDuskParticles, glacier:createGlacierParticles,
    lava:createLavaParticles, cosmos:createCosmosParticles, forest:createForestParticles,
    storm:createStormParticles, gold:createGoldParticles, plum:createPlumParticles,
};
const THEME_DRAWS = {
    sakura:drawSakuraParticles, ocean:drawOceanParticles, inferno:drawInfernoParticles,
    heaven:drawHeavenParticles, jungle:drawJungleParticles, void:drawVoidParticles,
    aurora:drawAuroraParticles, rose:drawRoseParticles, midnight:drawMidnightParticles,
    desert:drawDesertParticles, arctic:drawArcticParticles, neon:drawNeonParticles,
    matcha:drawMatchaParticles, dusk:drawDuskParticles, glacier:drawGlacierParticles,
    lava:drawLavaParticles, cosmos:drawCosmosParticles, forest:drawForestParticles,
    storm:drawStormParticles, gold:drawGoldParticles, plum:drawPlumParticles,
};
function spawnParticles(theme){if(THEME_INITS[theme])THEME_INITS[theme]();else createSakuraParticles();}
function animateParticles(){ctx.clearRect(0,0,canvas.width,canvas.height);if(THEME_DRAWS[currentTheme])THEME_DRAWS[currentTheme]();requestAnimationFrame(animateParticles);}

/* ═══════════════════════════════════════════════════════
   HELPERS / LÓGICA DE APP
═══════════════════════════════════════════════════════ */
const $=id=>document.getElementById(id);
const $$=sel=>document.querySelectorAll(sel);
const pad=n=>String(n).padStart(2,'0');
const fmt=s=>`${pad(Math.floor(s/60))}:${pad(s%60)}`;

function saveData(){localStorage.setItem('pomo_v5',JSON.stringify({stats:STATE.stats,tasks:STATE.tasks,alarm:{selectedId:STATE.alarm.selectedId,volume:STATE.alarm.volume},dailyGoal:STATE.dailyGoal}));}
function loadData(){
    try{const d=JSON.parse(localStorage.getItem('pomo_v5')||'{}');
    if(d.stats)Object.assign(STATE.stats,d.stats);if(d.tasks)STATE.tasks=d.tasks;
    if(d.alarm)Object.assign(STATE.alarm,d.alarm);if(d.dailyGoal)STATE.dailyGoal=d.dailyGoal;
    const today=new Date().toDateString();
    if(STATE.stats.lastResetDate!==today){STATE.stats.todayPomos=0;STATE.stats.lastResetDate=today;}}catch(e){}
}
function toast(msg,dur=2800){const el=document.createElement('div');el.className='toast';el.textContent=msg;$('toastContainer').appendChild(el);setTimeout(()=>{el.style.animation='toastOut 0.3s ease forwards';el.addEventListener('animationend',()=>el.remove(),{once:true});},dur);}

function buildThemeDropdown(){
    const list=$('themeDropdownList');list.innerHTML='';
    ALL_THEMES.forEach(t=>{
        const btn=document.createElement('button');btn.className='theme-option';btn.dataset.theme=t.id;
        const dot=document.createElement('span');dot.className='theme-option-dot';dot.style.background=t.accent;
        btn.innerHTML=`<span class="theme-option-icon">${t.icon}</span><span>${t.name}</span>`;
        btn.appendChild(dot);
        btn.addEventListener('click',()=>{setTheme(t.id);closeDropdown();});
        list.appendChild(btn);
    });
}
function openDropdown(){$('themeDropdown').classList.add('open');}
function closeDropdown(){$('themeDropdown').classList.remove('open');}
$('themeSelectedBtn').addEventListener('click',e=>{e.stopPropagation();$('themeDropdown').classList.toggle('open');});
document.addEventListener('click',()=>closeDropdown());
$('themeDropdownList').addEventListener('click',e=>e.stopPropagation());
function updateDropdownSelected(theme){const t=ALL_THEMES.find(x=>x.id===theme)||ALL_THEMES[0];$('themeSelectedIcon').textContent=t.icon;$('themeSelectedName').textContent=t.name;$$('.theme-option').forEach(b=>b.classList.toggle('active',b.dataset.theme===theme));}

const audioEl=$('alarmSound');
function getCurrentSoundUrl(){if(STATE.alarm.customUrl)return STATE.alarm.customUrl;const sounds=THEME_SOUNDS[currentTheme]||DEFAULT_SOUNDS;const found=sounds.find(s=>s.id===STATE.alarm.selectedId);return(found||sounds[0]).url;}
function playAlarm(){audioEl.src=getCurrentSoundUrl();audioEl.volume=STATE.alarm.volume;audioEl.currentTime=0;audioEl.play().catch(()=>{});}
function renderAlarmPanel(theme){
    const panel=$('alarmSounds'),sounds=THEME_SOUNDS[theme]||DEFAULT_SOUNDS;panel.innerHTML='';
    const activeId=STATE.alarm.customUrl?'__custom__':(sounds.find(s=>s.id===STATE.alarm.selectedId)?STATE.alarm.selectedId:sounds[0].id);
    sounds.forEach(s=>{const btn=document.createElement('button');btn.className='alarm-sound-btn'+(s.id===activeId?' active':'');btn.dataset.id=s.id;btn.innerHTML=`<span class="sound-icon">${s.icon}</span><span>${s.name}</span>`;btn.addEventListener('click',()=>{STATE.alarm.selectedId=s.id;STATE.alarm.customUrl=null;$('uploadLabel').textContent='Subir audio';document.querySelector('.alarm-upload-btn')?.classList.remove('has-file');renderAlarmPanel(currentTheme);saveData();toast(`🔔 Alarma: ${s.name}`);});panel.appendChild(btn);});
}
$('volumeSlider').addEventListener('input',e=>{STATE.alarm.volume=parseFloat(e.target.value);audioEl.volume=STATE.alarm.volume;saveData();});
$('alarmUpload').addEventListener('change',e=>{const file=e.target.files[0];if(!file)return;if(STATE.alarm.customUrl)URL.revokeObjectURL(STATE.alarm.customUrl);STATE.alarm.customUrl=URL.createObjectURL(file);STATE.alarm.selectedId='__custom__';const name=file.name.length>14?file.name.substring(0,12)+'…':file.name;$('uploadLabel').textContent=name;document.querySelector('.alarm-upload-btn')?.classList.add('has-file');renderAlarmPanel(currentTheme);saveData();toast(`✓ Audio cargado: ${file.name}`);});
$('previewAlarmBtn').addEventListener('click',()=>{audioEl.src=getCurrentSoundUrl();audioEl.volume=STATE.alarm.volume;audioEl.currentTime=0;audioEl.play().catch(()=>toast('⚠ No se pudo reproducir el audio'));});

function updateDisplay(){$('timer').textContent=fmt(STATE.timeLeft);document.title=`${fmt(STATE.timeLeft)} — POMO`;$('ringFill').style.strokeDashoffset=816.81-(STATE.timeLeft/STATE.totalTime)*816.81;$('timer').classList.toggle('low-time',STATE.timeLeft<=60&&STATE.timeLeft>0);}
function updateSessionDots(){const dots=$('sessionDots').querySelectorAll('.s-dot'),idx=(STATE.sessions-1)%4;dots.forEach((d,i)=>{d.classList.remove('active','done');if(i<idx)d.classList.add('done');if(i===idx)d.classList.add('active');});}

function startTimer(){if(STATE.isRunning){pauseTimer();return;}STATE.isRunning=true;$('iconPlay').classList.add('hidden');$('iconPause').classList.remove('hidden');$('skipBtn').classList.remove('hidden');STATE.timer=setInterval(()=>{STATE.timeLeft--;updateDisplay();if(STATE.timeLeft<=0)handleEnd();},1000);}
function pauseTimer(){clearInterval(STATE.timer);STATE.isRunning=false;$('iconPlay').classList.remove('hidden');$('iconPause').classList.add('hidden');$('skipBtn').classList.add('hidden');}
function resetTimer(){pauseTimer();STATE.timeLeft=MODES[STATE.mode].time;STATE.totalTime=STATE.timeLeft;updateDisplay();}
function switchMode(mode){STATE.mode=mode;STATE.timeLeft=MODES[mode].time;STATE.totalTime=MODES[mode].time;$$('.pill').forEach(p=>p.classList.toggle('active',p.dataset.mode===mode));$('modeLabelInner').textContent=MODES[mode].short;$('statusMsg').textContent=MODES[mode].msg;pauseTimer();updateDisplay();}

function handleEnd(){
    pauseTimer();playAlarm();
    const colorsByTheme={sakura:['#ffb7c5','#e8829a','#fff'],ocean:['#0ea5e9','#7dd3fc','#fff'],inferno:['#f97316','#fbbf24','#dc2626'],heaven:['#a78bfa','#c4b5fd','#fff'],jungle:['#22c55e','#4ade80','#fff'],void:['#818cf8','#a5b4fc','#fff'],aurora:['#34d399','#6ee7b7','#fff'],rose:['#fb7185','#fda4af','#fecdd3'],midnight:['#60a5fa','#93c5fd','#fff'],desert:['#f59e0b','#fcd34d','#fb923c'],arctic:['#67e8f9','#a5f3fc','#fff'],neon:['#a855f7','#d946ef','#ec4899'],matcha:['#84cc16','#bef264','#fff'],dusk:['#f472b6','#fb7185','#fbbf24'],glacier:['#38bdf8','#bae6fd','#fff'],lava:['#ff4d00','#ff8c42','#fbbf24'],cosmos:['#e879f9','#f0abfc','#c4b5fd'],forest:['#16a34a','#4ade80','#fff'],storm:['#94a3b8','#cbd5e1','#fff'],gold:['#eab308','#fde047','#fff'],plum:['#c084fc','#e9d5ff','#a855f7']};
    confetti({particleCount:130,spread:80,origin:{y:0.55},colors:colorsByTheme[currentTheme]||['#fff']});
    if(STATE.mode==='pomo'){STATE.stats.pomos++;STATE.stats.minutes+=25;STATE.stats.todayPomos++;const h=new Date().getHours();STATE.stats.heatmap[h]=(STATE.stats.heatmap[h]||0)+1;const today=new Date().toDateString(),yesterday=new Date(Date.now()-86400000).toDateString();if(STATE.stats.lastDate!==today){STATE.stats.streak=STATE.stats.lastDate===yesterday?STATE.stats.streak+1:1;STATE.stats.lastDate=today;}STATE.sessions++;$('sessionLabel').textContent=`#${STATE.sessions}`;updateSessionDots();}
    saveData();renderStats();
    const nextMode=STATE.mode==='pomo'?(STATE.sessions%4===0?'long':'short'):'pomo';
    toast({pomo:'✦ Pomodoro completado.',short:'✦ Descanso listo.',long:'✦ Gran descanso.'}[STATE.mode]);
    setTimeout(()=>{switchMode(nextMode);startTimer();},1800);
}

function setTheme(theme){ALL_THEMES.forEach(t=>document.body.classList.remove(`theme-${t.id}`));document.body.classList.add(`theme-${theme}`);currentTheme=theme;localStorage.setItem('pomo_theme',theme);updateDropdownSelected(theme);spawnParticles(theme);renderAlarmPanel(theme);}
function switchView(view){$$('.view').forEach(v=>v.classList.remove('active'));$$('.nav-item').forEach(n=>n.classList.remove('active'));$(`view-${view}`).classList.add('active');document.querySelector(`[data-view="${view}"]`).classList.add('active');if(view==='stats')renderStats();if(view==='tasks')renderTasks();}

function escapeHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function renderTasks(){
    const list=$('taskList');list.innerHTML='';$('emptyHint').classList.toggle('hidden',STATE.tasks.length>0);
    STATE.tasks.forEach((task,i)=>{
        const div=document.createElement('div');div.className='task-item'+(task.done?' completed':'');
        div.innerHTML=`<div class="task-check"></div><span class="task-text">${escapeHtml(task.text)}</span><button class="task-delete" title="Eliminar">✕</button>`;
        const toggle=()=>{STATE.tasks[i].done=!STATE.tasks[i].done;if(STATE.tasks[i].done){STATE.stats.tasks++;saveData();renderStats();}renderTasks();saveData();};
        div.addEventListener('click',e=>{if(e.target.tagName!=='BUTTON')toggle();});
        div.querySelector('.task-check').addEventListener('click',e=>{e.stopPropagation();toggle();});
        div.querySelector('.task-delete').addEventListener('click',e=>{e.stopPropagation();STATE.tasks.splice(i,1);renderTasks();saveData();});
        list.appendChild(div);
    });
}
$('openModalBtn').addEventListener('click',async()=>{const accent=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()||'#c9607a';const{value}=await Swal.fire({title:'Nueva Tarea',input:'text',inputPlaceholder:'Ej: Terminar informe...',confirmButtonText:'Agregar',cancelButtonText:'Cancelar',showCancelButton:true,confirmButtonColor:accent,inputAttributes:{maxlength:120}});if(value&&value.trim()){STATE.tasks.push({text:value.trim(),done:false});renderTasks();saveData();toast('✓ Tarea agregada');}});

function renderStats(){
    $('statPomos').textContent=STATE.stats.pomos;$('statMinutes').textContent=STATE.stats.minutes;$('statTasks').textContent=STATE.stats.tasks;$('statStreak').textContent=STATE.stats.streak;
    const bp=$('barPomos'),bm=$('barMinutes');if(bp)bp.style.width=Math.min((STATE.stats.pomos/200)*100,100)+'%';if(bm)bm.style.width=Math.min((STATE.stats.minutes/3000)*100,100)+'%';
    const goal=STATE.dailyGoal,today2=STATE.stats.todayPomos||0,pct=Math.min((today2/goal)*100,100);
    $('goalTarget').textContent=goal;$('dailyGoalCount').textContent=`${today2} / ${goal}`;
    const fill=$('dailyProgressFill');if(fill){fill.style.width=pct+'%';fill.classList.toggle('active',pct>0&&pct<100);}
    const sub=$('dailyGoalSub');if(sub){if(today2===0)sub.textContent='¡Comienza tu primer pomodoro del día!';else if(pct>=100)sub.textContent=`🎉 ¡Meta diaria cumplida! ${today2} pomodoros.`;else{const left=goal-today2;sub.textContent=`${left} pomodoro${left!==1?'s':''} más para alcanzar tu meta.`;}}
    renderHeatmap();renderInsight();
}
function renderHeatmap(){const hm=$('heatmap');hm.innerHTML='';for(let h=0;h<24;h++){const block=document.createElement('div');block.className='heat-block';const count=Math.min(STATE.stats.heatmap[h]||0,4);if(count>0)block.dataset.count=count;block.title=`${pad(h)}:00 — ${count} pomo${count!==1?'s':''}`;hm.appendChild(block);}}
function renderInsight(){const entries=Object.entries(STATE.stats.heatmap).map(([h,c])=>({h:parseInt(h),c}));if(!entries.length)return;entries.sort((a,b)=>b.c-a.c);const best=entries[0];$('insightTitle').textContent=`Tu hora pico: ${pad(best.h)}:00 – ${pad(best.h+1)}:00`;$('insightSub').textContent=`${best.c} pomodoro${best.c!==1?'s':''} en esa hora · ¡Planifica tus tareas importantes ahí!`;}
$('goalMinus').addEventListener('click',()=>{if(STATE.dailyGoal>1){STATE.dailyGoal--;saveData();renderStats();}});
$('goalPlus').addEventListener('click',()=>{if(STATE.dailyGoal<20){STATE.dailyGoal++;saveData();renderStats();}});
$('resetStatsBtn').addEventListener('click',async()=>{const accent=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()||'#c9607a';const{isConfirmed}=await Swal.fire({title:'¿Resetear estadísticas?',text:'Esta acción es irreversible.',icon:'warning',showCancelButton:true,confirmButtonText:'Sí, resetear',cancelButtonText:'Cancelar',confirmButtonColor:accent});if(isConfirmed){STATE.stats={pomos:0,minutes:0,tasks:0,streak:0,lastDate:null,heatmap:{},todayPomos:0,lastResetDate:new Date().toDateString()};saveData();renderStats();toast('Estadísticas reseteadas');}});

$('startBtn').addEventListener('click',startTimer);$('resetBtn').addEventListener('click',resetTimer);
$('skipBtn').addEventListener('click',()=>{STATE.timeLeft=0;handleEnd();});
$$('.pill').forEach(btn=>btn.addEventListener('click',()=>switchMode(btn.dataset.mode)));
$$('.nav-item').forEach(btn=>btn.addEventListener('click',()=>switchView(btn.dataset.view)));
document.addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.code==='Space'){e.preventDefault();startTimer();}if(e.code==='KeyR')resetTimer();});
window.addEventListener('resize',()=>{resizeCanvas();spawnParticles(currentTheme);});

function init(){
    loadData();resizeCanvas();buildThemeDropdown();
    const savedTheme=localStorage.getItem('pomo_theme')||'sakura';
    setTheme(savedTheme);$('volumeSlider').value=STATE.alarm.volume;
    $('sessionLabel').textContent=`#${STATE.sessions}`;
    updateSessionDots();switchMode('pomo');renderTasks();renderStats();animateParticles();
    setTimeout(()=>toast('✦ Space · play/pause  ·  R · reiniciar'),1000);
}
init();
