const themes = [
      {id:'garden', name:'Mossy Meadow', short:'Garden', mascot:'🐸', character:'Fern the Frog', label:'glow collected', hint:'Tap your little world', mark:'✿', accent:'#c9ef9c', accentInk:'#17231b', glow:'rgba(201,239,156,.28)', sky:'#15252c', ground:'#203931', orb:'#b7e889', orb2:'#78ba77', bgA:'#284d43',bgB:'#1b3435',bgC:'#111d28',sceneA:'#456c58',sceneB:'#1e3b39',cardA:'rgba(79,142,91,.48)',cardB:'rgba(28,66,57,.7)'},
      {id:'cookie', name:'Cookie Crumble', short:'Cookie', mascot:'🍪', character:'Chip the Cookie', label:'cookie crumbs collected', hint:'Click for a crunchy cookie!', mark:'🍪', accent:'#ffd695', accentInk:'#432713', glow:'rgba(255,183,103,.32)', sky:'#39271f', ground:'#53382b', orb:'#e8a65e', orb2:'#a95735', bgA:'#70472e',bgB:'#49332b',bgC:'#25202a',sceneA:'#9a6846',sceneB:'#65412f',cardA:'rgba(210,144,82,.52)',cardB:'rgba(135,76,49,.78)'},
      {id:'cosmic', name:'Pocket Galaxy', short:'Cosmic', mascot:'👾', character:'Nova the Space Sprite', label:'stardust collected', hint:'Gather a little stardust', mark:'✦', accent:'#d3b6ff', accentInk:'#261d37', glow:'rgba(187,151,255,.3)', sky:'#211a3a', ground:'#30264e', orb:'#d7baff', orb2:'#8c72d2', bgA:'#3e2865',bgB:'#211b42',bgC:'#12182e',sceneA:'#392d61',sceneB:'#211e43',cardA:'rgba(128,85,191,.5)',cardB:'rgba(49,39,103,.72)'},
      {id:'arcade', name:'Pixel Playground', short:'Arcade', mascot:'🤖', character:'Bit the Bot', label:'pixels collected', hint:'Tap to level up!', mark:'▣', accent:'#ffcf73', accentInk:'#39250c', glow:'rgba(255,185,69,.27)', sky:'#332119', ground:'#51321f', orb:'#ffd37c', orb2:'#df8b35', bgA:'#663b27',bgB:'#3b2927',bgC:'#1b202b',sceneA:'#7e4c35',sceneB:'#493027',cardA:'rgba(207,118,48,.48)',cardB:'rgba(99,55,49,.75)'},
      {id:'ocean', name:'Tiny Tidepool', short:'Ocean', mascot:'🐙', character:'Bubbles the Octopus', label:'pearls collected', hint:'Find a shiny pearl', mark:'≈', accent:'#88e5eb', accentInk:'#102d35', glow:'rgba(92,223,235,.27)', sky:'#102936', ground:'#174752', orb:'#96edf1', orb2:'#3aa9b4', bgA:'#165263',bgB:'#123746',bgC:'#101e31',sceneA:'#23738a',sceneB:'#174454',cardA:'rgba(37,161,180,.5)',cardB:'rgba(24,73,108,.75)'},
      {id:'candy', name:'Sugarcloud Valley', short:'Candy', mascot:'🦄', character:'Lolly the Unicorn', label:'sprinkles collected', hint:'Make a little sweetness', mark:'♡', accent:'#ffb5d5', accentInk:'#4a2038', glow:'rgba(255,129,196,.28)', sky:'#492645', ground:'#67365a', orb:'#ffc5e4', orb2:'#e77bb4', bgA:'#82476f',bgB:'#52304e',bgC:'#28233d',sceneA:'#a95e88',sceneB:'#693b68',cardA:'rgba(221,98,165,.5)',cardB:'rgba(122,63,143,.74)'},
      {id:'volcano', name:'Ember Mountain', short:'Volcano', mascot:'🐲', character:'Ember the Dragon', label:'embers collected', hint:'Warm up the mountain', mark:'♨', accent:'#ffad72', accentInk:'#49200f', glow:'rgba(255,104,57,.3)', sky:'#401f2a', ground:'#5d2b26', orb:'#ffbd75', orb2:'#e65c42', bgA:'#74382c',bgB:'#472735',bgC:'#211d2b',sceneA:'#9d4c32',sceneB:'#542a32',cardA:'rgba(218,88,47,.5)',cardB:'rgba(112,43,52,.75)'},
      {id:'sky', name:'Daydream Heights', short:'Sky', mascot:'🐥', character:'Pip the Cloud Chick', label:'sunbeams collected', hint:'Catch a little sunshine', mark:'☼', accent:'#ffe69a', accentInk:'#463714', glow:'rgba(255,223,127,.3)', sky:'#1b3654', ground:'#294d73', orb:'#ffe8a0', orb2:'#63c8d1', bgA:'#3f77a0',bgB:'#29486f',bgC:'#1c2a4d',sceneA:'#65a6c1',sceneB:'#385c8a',cardA:'rgba(89,174,207,.5)',cardB:'rgba(76,104,170,.74)'},
      {id:'haunted', name:'Moonlit Hollow', short:'Haunted', mascot:'👻', character:'Boo the Little Ghost', label:'moonbeams collected', hint:'A friendly ghost says hi', mark:'☾', accent:'#b7f0db', accentInk:'#183d38', glow:'rgba(118,235,201,.26)', sky:'#1d2c3b', ground:'#30414c', orb:'#b8f1dc', orb2:'#67b9b1', bgA:'#355968',bgB:'#2b3553',bgC:'#171d32',sceneA:'#486d78',sceneB:'#343e5c',cardA:'rgba(74,157,150,.48)',cardB:'rgba(61,74,129,.75)'},
      {id:'keyboard', name:'Clicky Keyboards', short:'Keyboard', mascot:'⌨️', character:'Clicky the Keycap', label:'keystrokes collected', hint:'Press SPACE or tap the key', mark:'⌘', accent:'#a9ddff', accentInk:'#1a304a', glow:'rgba(116,187,255,.27)', sky:'#172943', ground:'#34435a', orb:'#e2ebf7', orb2:'#9eafc7', bgA:'#3d5a80',bgB:'#263956',bgC:'#172237',sceneA:'#5b7598',sceneB:'#33445f',cardA:'rgba(100,160,213,.5)',cardB:'rgba(48,72,119,.78)'},
      {id:'needoh', name:'NeeDoh Squishy Cube', short:'NeeDoh', mascot:'🧊', character:'Doh the Squishy Cube', label:'squishes collected', hint:'Squish the cube and watch it bounce back', mark:'▣', accent:'#ffc6e8', accentInk:'#49253f', glow:'rgba(252,118,204,.29)', sky:'#47284b', ground:'#653b65', orb:'#ffb2df', orb2:'#ce64ab', bgA:'#7d487b',bgB:'#51345d',bgC:'#292743',sceneA:'#a45f91',sceneB:'#67436f',cardA:'rgba(222,115,187,.5)',cardB:'rgba(108,66,147,.78)'},
      {id:'rainbow-paper', name:'Rainbow Paper', short:'Rainbow', mascot:'🌈', character:'Ribbon the Rainbow Page', label:'rainbow pages collected', hint:'Press the page to tear a rainbow', mark:'▤', accent:'#ffcf73', accentInk:'#3c2b43', glow:'rgba(255,186,123,.28)', sky:'#43335a', ground:'#53466f', orb:'#ffd4a2', orb2:'#d27abc', bgA:'#76558b',bgB:'#4d426d',bgC:'#252540',sceneA:'#926fa2',sceneB:'#514974',cardA:'rgba(228,140,132,.5)',cardB:'rgba(120,94,171,.78)'},
      {id:'christmas', name:'Rainbow Christmas', short:'Christmas', mascot:'🎄', character:'Jolly the Rainbow Tree', label:'ornaments lit', hint:'Light up the rainbow ornaments', mark:'✷', accent:'#ffdf80', accentInk:'#3a2a12', glow:'rgba(255,203,105,.3)', sky:'#173c43', ground:'#174832', orb:'#f5d276', orb2:'#35a760', bgA:'#24634f',bgB:'#204753',bgC:'#152b3c',sceneA:'#377b5c',sceneB:'#204b48',cardA:'rgba(57,156,100,.5)',cardB:'rgba(35,91,117,.78)'},
    ];
    const defaults = {score:0,total:0,taps:0,touch:0,helper:0,garden:0,lucky:0,engine:0,theme:'garden',prestige:0,lifetimeEarned:0,lifetimeTaps:0,lifetimeUpgrades:0,criticals:0,maxCombo:1,questStage:0,achievements:[],themesSeen:['garden'],pendingOffline:0,lastSeen:Date.now(),sound:true,soundSet:false,music:true,musicSet:false,musicVolume:.6};
    const $ = id => document.getElementById(id);
    function loadGame(){ try { const saved=localStorage.getItem('littleWorldsSave'); return saved?JSON.parse(saved):null; } catch { return null; } }
    const loaded=loadGame()||{};
    let game = {...defaults,...loaded};
    if(!loaded.soundSet)game.sound=true;
    if(!loaded.musicSet)game.music=true;
    if(!('lifetimeEarned' in loaded))game.lifetimeEarned=game.total||0;
    if(!('lifetimeTaps' in loaded))game.lifetimeTaps=game.taps||0;
    if(!('lifetimeUpgrades' in loaded))game.lifetimeUpgrades=(game.touch||0)+(game.helper||0)+(game.garden||0);
    game.achievements=Array.isArray(game.achievements)?game.achievements:[];
    game.themesSeen=Array.isArray(game.themesSeen)?game.themesSeen:[game.theme||'garden'];
    if(!game.themesSeen.includes(game.theme))game.themesSeen.push(game.theme);
    for(const [key,value] of Object.entries(defaults)) if(game[key]===undefined) game[key]=value;
    const oldLastSeen=Number(game.lastSeen)||Date.now();
    const elapsedOffline=Math.min(8*60*60,Math.max(0,(Date.now()-oldLastSeen)/1000));
    if(!game.pendingOffline) game.pendingOffline=Math.floor(elapsedOffline*totalPerSecond()*.5);
    game.lastSeen=Date.now();
    const costs={touch:()=>Math.floor(10*Math.pow(1.7,game.touch)),helper:()=>Math.floor(25*Math.pow(1.72,game.helper)),garden:()=>Math.floor(120*Math.pow(1.85,game.garden)),lucky:()=>Math.floor(90*Math.pow(1.9,game.lucky)),engine:()=>Math.floor(600*Math.pow(1.9,game.engine))};
    let currentTab='upgrades',combo=1,comboUntil=0,bonusActive=false,bonusSeconds=65+Math.floor(Math.random()*56),bonusDuration=0,bagActive=false,bagSeconds=7+Math.floor(Math.random()*8),bagDuration=0,toastTimer,pressTimer;
    function save(){ try {game.lastSeen=Date.now();localStorage.setItem('littleWorldsSave',JSON.stringify(game));$('saveNote').textContent='Saved just now';clearTimeout(save.noteTimer);save.noteTimer=setTimeout(()=>$('saveNote').textContent='Progress saves automatically',1600);} catch {$('saveNote').textContent='Playing without saving';} }
    function theme(){return themes.find(t=>t.id===game.theme)||themes[0];}
    function fmt(n){return Math.floor(n).toLocaleString();}
    function multiplier(){return 1+game.prestige*.1;}
    function totalPerSecond(){return (game.helper+game.garden*5+game.engine*20)*multiplier();}
    function upgradesOwned(){return game.touch+game.helper+game.garden+game.lucky+game.engine;}
    function level(){return Math.floor(Math.sqrt(game.total/100))+1;}
    function levelTarget(l){return l*l*100;}
    function applyTheme(){const t=theme(),keyMode=t.id==='keyboard',cubeMode=t.id==='needoh',paperMode=t.id==='rainbow-paper',christmasMode=t.id==='christmas',cookieMode=t.id==='cookie',s=document.documentElement.style;s.setProperty('--accent',t.accent);s.setProperty('--accent-ink',t.accentInk);s.setProperty('--glow',t.glow);s.setProperty('--sky',t.sky);s.setProperty('--ground',t.ground);s.setProperty('--orb',t.orb);s.setProperty('--orb-2',t.orb2);s.setProperty('--bg-a',t.bgA);s.setProperty('--bg-b',t.bgB);s.setProperty('--bg-c',t.bgC);s.setProperty('--scene-a',t.sceneA);s.setProperty('--scene-b',t.sceneB);$('worldName').textContent=t.name;$('mascotEmoji').textContent=t.mascot;$('mascotLabel').textContent=t.character;$('clickOrb').classList.toggle('keyboard-mode',keyMode);$('clickOrb').classList.toggle('cube-mode',cubeMode);$('clickOrb').classList.toggle('paper-mode',paperMode);$('clickOrb').classList.toggle('christmas-mode',christmasMode);$('clickOrb').classList.toggle('cookie-mode',cookieMode);$('clickOrb').setAttribute('aria-label',keyMode?'Press the SPACE key with '+t.character:cubeMode?'Squish '+t.character:paperMode?'Tear rainbow paper':christmasMode?'Light the rainbow ornaments':cookieMode?'Crack '+t.character:'Collect '+t.label+' with '+t.character);$('clickHint').textContent=t.hint;$('scoreLabel').textContent=t.label;document.querySelector('.brand-mark').textContent=t.mark;document.querySelector('meta[name="theme-color"]').content=t.sky;}
    const achievements=[
      {id:'first-tap',icon:'👆',name:'First hello',desc:'Tap your mascot once',test:()=>game.lifetimeTaps>=1},
      {id:'glow-100',icon:'✨',name:'Pocketful of glow',desc:'Collect 100 glow in total',test:()=>game.lifetimeEarned>=100},
      {id:'tap-100',icon:'🖱️',name:'Click curious',desc:'Tap 100 times across worlds',test:()=>game.lifetimeTaps>=100},
      {id:'helper',icon:'🛠️',name:'First upgrade',desc:'Buy any upgrade',test:()=>game.lifetimeUpgrades>=1},
      {id:'combo',icon:'🔥',name:'On a roll',desc:'Reach a ×5 tap combo',test:()=>game.maxCombo>=5},
      {id:'lucky',icon:'🍀',name:'Lucky day',desc:'Land 10 critical taps',test:()=>game.criticals>=10},
      {id:'traveler',icon:'🧭',name:'World traveler',desc:'Visit all 12 themes',test:()=>game.themesSeen.length>=12},
      {id:'glow-10k',icon:'💎',name:'A bright legacy',desc:'Collect 10,000 glow in total',test:()=>game.lifetimeEarned>=10000},
      {id:'starlight',icon:'🌟',name:'New beginnings',desc:'Earn your first Star Shard',test:()=>game.prestige>=1}
    ];
    function checkAchievements(){let gained=false;for(const a of achievements){if(!game.achievements.includes(a.id)&&a.test()){game.achievements.push(a.id);gained=true;showToast('Award earned: '+a.name+' '+a.icon);}}if(gained)renderAchievements();return gained;}
    function renderAchievements(){$('achievementList').innerHTML=achievements.map(a=>{const earned=game.achievements.includes(a.id);return `<div class="achievement ${earned?'earned':''}"><div class="achievement-icon">${a.icon}</div><div><strong>${a.name}</strong><small>${a.desc}</small></div><div class="achievement-state">${earned?'EARNED':'LOCKED'}</div></div>`;}).join('');}
    function questInfo(){const stage=game.questStage,step=stage%3,scale=Math.floor(stage/3);if(step===0)return {name:'A friendly start',desc:`Tap ${20+scale*10} times in this world.`,value:game.taps,target:20+scale*10};if(step===1)return {name:'A brighter place',desc:`Collect ${150+scale*100} glow in this world.`,value:game.total,target:150+scale*100};return {name:'Build a little team',desc:`Own ${2+scale} upgrades in this world.`,value:upgradesOwned(),target:2+scale};}
    function renderQuest(){const q=questInfo(),reward=100+game.questStage*60,progress=Math.min(100,q.value/q.target*100);$('questKicker').textContent='World quest '+(game.questStage+1);$('questName').textContent=q.name;$('questDescription').textContent=q.desc;$('questProgressText').textContent=fmt(Math.min(q.value,q.target))+' / '+fmt(q.target);$('questProgressFill').style.width=progress+'%';$('questReward').textContent='Reward: '+fmt(reward)+' ✦';$('questClaim').disabled=q.value<q.target;}
    function renderPrestige(){const need=(game.prestige+1)*5000,shards=Math.floor(game.total/need);$('prestigeCount').textContent=fmt(game.prestige);$('prestigeBonus').textContent='+'+fmt(game.prestige*10)+'% forever bonus';$('prestigeProgressLabel').textContent=shards?'Ready for a new universe':'Next reset';$('prestigeProgressText').textContent=fmt(Math.min(game.total,need))+' / '+fmt(need);$('prestigeProgressFill').style.width=Math.min(100,game.total/need*100)+'%';$('prestigeBtn').disabled=shards<1;$('prestigeBtn').textContent=shards?`Reset for ${fmt(shards)} Star Shard${shards===1?'':'s'}`:'Start a new universe';}
    function renderThemes(){ $('themeList').innerHTML=themes.map(t=>`<button class="theme-card ${game.theme===t.id?'active':''}" style="--card-a:${t.cardA};--card-b:${t.cardB}" data-theme="${t.id}" type="button" aria-pressed="${game.theme===t.id}" aria-label="Choose ${t.name}, featuring ${t.character}"><div class="theme-emoji">${t.mascot}</div><strong>${t.short}</strong><small>${t.character}</small></button>`).join(''); }
    function render(){applyTheme();$('score').textContent=fmt(game.score);$('perClick').textContent=fmt(Math.floor((1+game.touch)*multiplier()));$('perSecond').textContent=fmt(totalPerSecond());$('totalTaps').textContent=fmt(game.taps);$('touchCount').textContent='Owned: '+game.touch;$('helperCount').textContent='Owned: '+game.helper;$('gardenCount').textContent='Owned: '+game.garden;$('luckyCount').textContent='Owned: '+game.lucky+' · '+(game.lucky*5)+'% crit';$('engineCount').textContent='Owned: '+game.engine;for(const key of ['touch','helper','garden','lucky','engine']){$(key+'Buy').textContent=key==='lucky'&&game.lucky>=10?'MAX':fmt(costs[key]())+' ✦';$(key+'Buy').disabled=game.score<costs[key]()||(key==='lucky'&&game.lucky>=10);}const l=level(),start=(l-1)*(l-1)*100,end=levelTarget(l);$('level').textContent=l;$('nextLabel').textContent='Level '+(l+1)+' at';$('progressText').textContent=fmt(Math.max(0,game.total-start))+' / '+fmt(end-start);$('progressFill').style.width=Math.min(100,Math.max(0,(game.total-start)/(end-start)*100))+'%';$('comboLabel').textContent='COMBO ×'+combo.toFixed(combo%1?1:0);$('comboFill').style.width=Math.max(0,Math.min(100,(combo-1)/9*100))+'%';$('soundToggle').textContent=game.sound?'♪ Effects on':'♪ Effects off';$('soundToggle').setAttribute('aria-pressed',String(game.sound));$('musicToggle').textContent=game.music?'♫ Music on':'♫ Music off';$('musicToggle').setAttribute('aria-pressed',String(game.music));const musicPercent=Math.round(game.musicVolume*100);$('musicVolume').value=musicPercent;$('musicVolumeValue').textContent=musicPercent+'%';renderQuest();renderPrestige();}
    function gain(amount){if(!(amount>0))return;const oldLevel=level();game.score+=amount;game.total+=amount;game.lifetimeEarned+=amount;checkAchievements();render();if(level()>oldLevel)showToast('Your world reached level '+level()+'! ✨');save();}
    function popText(amount,label=''){const el=document.createElement('span');el.className='float-text';el.textContent=(label?label+' ':'')+'+'+fmt(amount)+' ✦';const r=$('clickOrb').getBoundingClientRect();el.style.left=(r.left+r.width/2+((Math.random()-.5)*72))+'px';el.style.top=(r.top+15)+'px';document.body.appendChild(el);setTimeout(()=>el.remove(),850);}
    function setTab(id){currentTab=id;for(const b of document.querySelectorAll('.tab-btn')){const active=b.dataset.tab===id;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));}for(const p of document.querySelectorAll('.tab-panel'))p.hidden=p.id!=='tab-'+id;const labels={upgrades:['Little helpers','make it grow'],quests:['World quests','small goals, lovely rewards'],awards:['Your awards','little milestones'],prestige:['Starlight reset','begin again, brighter']};$('featureTitle').textContent=labels[id][0];$('featureSubtitle').textContent=labels[id][1];if(id==='awards')renderAchievements();}
    let audioContext,audioMaster,audioConvolver,audioReverbReturn,soundStep=0;
    function getAudioContext(){
      const AudioContextClass=window.AudioContext||window.webkitAudioContext;if(!AudioContextClass)return null;
      try{
        audioContext=audioContext||new AudioContextClass();
        if(!audioMaster){
          const master=audioContext.createGain(),compressor=audioContext.createDynamicsCompressor();
          master.gain.value=.9;compressor.threshold.value=-20;compressor.knee.value=22;compressor.ratio.value=3;compressor.attack.value=.004;compressor.release.value=.24;
          master.connect(compressor);compressor.connect(audioContext.destination);
          try{
            const length=Math.floor(audioContext.sampleRate*1.05),impulse=audioContext.createBuffer(2,length,audioContext.sampleRate);
            for(let channel=0;channel<2;channel++){const data=impulse.getChannelData(channel);for(let i=0;i<length;i++){const tail=Math.pow(1-i/length,3.3);data[i]=(Math.random()*2-1)*tail*(channel===0?0.8:0.72);}}
            const convolver=audioContext.createConvolver(),returnGain=audioContext.createGain();convolver.buffer=impulse;returnGain.gain.value=.16;convolver.connect(returnGain);returnGain.connect(compressor);audioConvolver=convolver;audioReverbReturn=returnGain;
          }catch{audioConvolver=null;audioReverbReturn=null;}
          audioMaster=master;
        }
        if(audioContext.state==='suspended')audioContext.resume();return audioContext;
      }catch{return null;}
    }
    function routeSound(node,wet=0){if(!audioContext)return;node.connect(audioMaster||audioContext.destination);if(wet>0&&audioConvolver){const send=audioContext.createGain();send.gain.value=wet;node.connect(send);send.connect(audioConvolver);}}
    let musicTimer=0,musicBus=null,musicStep=0,musicNextAt=0;
    const musicBeat=60/68,musicLoopLength=32,midi=m=>440*Math.pow(2,(m-69)/12);
    const musicMelodies=[
      [72,76,79,0,76,72,0,74,76,79,84,0,81,79,76,0,72,76,79,0,83,79,76,74,72,0,76,79,76,74,72,0],
      [76,79,84,0,83,79,76,0,74,77,81,0,79,76,74,0,72,76,79,84,0,83,79,76,74,0,76,79,81,79,76,0],
      [79,84,83,0,79,76,74,0,72,76,79,0,76,74,72,0,74,77,81,0,79,77,74,72,71,0,74,79,76,74,72,0],
      [72,0,76,79,84,0,83,79,81,0,79,76,74,0,76,79,72,76,79,0,84,83,79,76,74,0,72,76,74,72,67,0]
    ].map(line=>line.map(n=>n?midi(n):0));
    const musicChords=[
      [48,55,60,64,67,71],[47,55,59,62,67,69],[45,52,55,60,64,67],[43,50,55,59,62,67],
      [41,48,53,57,60,64],[40,48,55,60,64,67],[38,45,50,53,57,60],[43,50,55,59,62,67],
      [45,52,55,60,64,67],[40,47,52,55,59,62],[41,48,53,57,60,64],[40,48,55,60,64,67],
      [38,45,50,53,57,60],[48,55,60,64,67,72],[41,48,53,57,60,64],[43,50,55,59,62,67],
      [41,48,53,57,60,64],[40,48,55,60,64,67],[38,45,50,53,57,60],[45,52,55,60,64,67],
      [41,48,53,57,60,64],[43,50,55,60,62,67],[48,55,60,64,67,71],[48,55,60,64,67,72],
      [48,55,60,64,67,71],[40,47,52,55,59,62],[41,48,53,57,60,64],[43,50,55,59,62,67],
      [45,52,55,60,64,67],[41,48,53,57,60,64],[43,50,55,60,62,67],[48,55,60,64,67,72]
    ].map(chord=>chord.map(midi));
    function prepareMusicBus(ctx){if(musicBus)return;musicBus=ctx.createGain();musicBus.gain.value=.0001;musicBus.connect(audioMaster||ctx.destination);if(audioConvolver){const send=ctx.createGain();send.gain.value=.34;musicBus.connect(send);send.connect(audioConvolver);}}
    function scheduleMusicPad(ctx,chord,at,section){
      const duration=musicBeat*4.35,brightness=[760,920,680,840][section],level=[.011,.013,.010,.012][section];
      chord.slice(0,5).forEach((frequency,index)=>{
        const oscillator=ctx.createOscillator(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
        oscillator.type=index===0?'triangle':'sine';oscillator.frequency.setValueAtTime(frequency,at);oscillator.detune.setValueAtTime((index%2?1:-1)*.7,at);
        filter.type='lowpass';filter.frequency.setValueAtTime(brightness,at);filter.Q.value=.35;
        gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(level*(index===0?1.25:1),at+musicBeat*1.65);gain.gain.setValueAtTime(level*.76,at+duration*.68);gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
        oscillator.connect(filter);filter.connect(gain);gain.connect(musicBus);oscillator.start(at);oscillator.stop(at+duration+.03);
      });
    }
    function scheduleMusicBass(ctx,frequency,at,accent=false){
      const oscillator=ctx.createOscillator(),gain=ctx.createGain(),duration=musicBeat*(accent?1.7:1.15);
      oscillator.type='sine';oscillator.frequency.setValueAtTime(frequency,at);gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(accent ? .024 : .015,at+.11);gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
      oscillator.connect(gain);gain.connect(musicBus);oscillator.start(at);oscillator.stop(at+duration+.02);
    }
    function scheduleMusicNote(ctx,frequency,at,step,section){
      const duration=musicBeat*(step%4===2?1.55:1.22),partials=[[1,.052],[2,.011],[3,.0032]],pan=ctx.createStereoPanner?ctx.createStereoPanner():null;
      if(pan){pan.pan.setValueAtTime(Math.sin(step*.47+section)*.16,at);pan.connect(musicBus);}
      for(const [multiple,peak] of partials){
        const oscillator=ctx.createOscillator(),gain=ctx.createGain();oscillator.type=multiple===1?'sine':'triangle';oscillator.frequency.setValueAtTime(frequency*multiple,at);oscillator.detune.setValueAtTime(((step%5)-2)*.55,at);
        gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(peak,at+(multiple===1?.018:.009));gain.gain.exponentialRampToValueAtTime(.0001,at+duration*(multiple===1?1:.48));
        oscillator.connect(gain);if(pan)gain.connect(pan);else gain.connect(musicBus);oscillator.start(at);oscillator.stop(at+duration+.025);
      }
    }
    function scheduleMusicSparkle(ctx,frequency,at,step){
      const oscillator=ctx.createOscillator(),gain=ctx.createGain();oscillator.type='sine';oscillator.frequency.setValueAtTime(frequency*2,at);
      gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(.009,at+.025);gain.gain.exponentialRampToValueAtTime(.0001,at+musicBeat*.72);
      oscillator.connect(gain);gain.connect(musicBus);oscillator.start(at);oscillator.stop(at+musicBeat*.75);
    }
    function scheduleMusicBeat(ctx,step,at){
      const phraseStep=step%musicLoopLength,section=Math.floor(step/musicLoopLength)%musicMelodies.length,bar=Math.floor(phraseStep/4),beat=phraseStep%4,chord=musicChords[section*8+bar];
      if(beat===0){scheduleMusicPad(ctx,chord,at,section);scheduleMusicBass(ctx,chord[0]/2,at,true);}
      else if(beat===2)scheduleMusicBass(ctx,chord[2]/2,at);
      const frequency=musicMelodies[section][phraseStep];if(frequency)scheduleMusicNote(ctx,frequency,at,phraseStep,section);
      if(beat===3&&bar%2===1)scheduleMusicSparkle(ctx,chord[4],at,phraseStep);
    }
    function musicTargetGain(){return Math.max(.0001,.32*game.musicVolume);}
    function updateMusicVolume(){if(!musicBus||!audioContext)return;const now=audioContext.currentTime;musicBus.gain.cancelScheduledValues(now);musicBus.gain.setValueAtTime(Math.max(.0001,musicBus.gain.value),now);musicBus.gain.exponentialRampToValueAtTime(game.music?musicTargetGain():.0001,now+.12);}
    function startMusic(){if(!game.music||musicTimer)return;const ctx=getAudioContext();if(!ctx)return;prepareMusicBus(ctx);const now=ctx.currentTime;musicBus.gain.cancelScheduledValues(now);musicBus.gain.setValueAtTime(.0001,now);musicBus.gain.exponentialRampToValueAtTime(musicTargetGain(),now+2.2);musicStep=0;musicNextAt=now+.1;musicTimer=setInterval(()=>{if(!game.music||!audioContext)return;const time=audioContext.currentTime;if(musicNextAt<time-.5){const skipped=Math.ceil((time-musicNextAt)/musicBeat);musicStep=(musicStep+skipped)%(musicLoopLength*musicMelodies.length);musicNextAt+=skipped*musicBeat;}while(musicNextAt<time+.18){scheduleMusicBeat(audioContext,musicStep,musicNextAt);musicStep=(musicStep+1)%(musicLoopLength*musicMelodies.length);musicNextAt+=musicBeat;}},80);}
    function stopMusic(){if(musicTimer){clearInterval(musicTimer);musicTimer=0;}if(!musicBus||!audioContext)return;const now=audioContext.currentTime;musicBus.gain.cancelScheduledValues(now);musicBus.gain.setValueAtTime(Math.max(.0001,musicBus.gain.value),now);musicBus.gain.exponentialRampToValueAtTime(.0001,now+1.1);}
    function playChime(kind='tap'){
      if(!game.sound)return;
      try{
        const ctx=getAudioContext();if(!ctx)return;const now=ctx.currentTime;
        const tone=(frequency,wave,peak,duration,delay=0)=>{
          const oscillator=ctx.createOscillator(),volume=ctx.createGain(),start=now+delay;
          oscillator.type=wave;oscillator.frequency.setValueAtTime(frequency*1.035,start);oscillator.frequency.exponentialRampToValueAtTime(frequency,start+.045);
          volume.gain.setValueAtTime(.0001,start);volume.gain.exponentialRampToValueAtTime(peak,start+.012);volume.gain.exponentialRampToValueAtTime(.0001,start+duration);
          oscillator.connect(volume);routeSound(volume,.12);oscillator.start(start);oscillator.stop(start+duration+.02);
        };
        if(kind==='bonus'){tone(783.99,'sine',.075,.38);tone(987.77,'sine',.05,.44,.07);tone(1174.66,'triangle',.028,.5,.14);return;}
        if(kind==='critical'){tone(523.25,'triangle',.065,.24);tone(659.25,'sine',.045,.34,.045);tone(783.99,'sine',.027,.4,.09);return;}
        const notes=[392,440,523.25,587.33,659.25,783.99,880],index=(soundStep+Math.floor(combo))%notes.length,frequency=notes[index];
        soundStep=(soundStep+1)%notes.length;
        const volume=Math.min(.07,.035+combo*.003);
        tone(frequency,'sine',volume,.17);tone(frequency*2,'sine',.015,.25,.006);tone(frequency/2,'triangle',.012,.12,.004);
        if(combo>=4)tone(notes[(index+2)%notes.length],'sine',.012,.22,.025);
      }catch{}
    }
    function playKeyboardClick(){
      if(!game.sound)return;
      try{
        const ctx=getAudioContext();if(!ctx)return;const now=ctx.currentTime;
        const switchVoices=[{body:118,attack:1450,release:2180},{body:148,attack:1950,release:2650},{body:104,attack:1220,release:1900},{body:166,attack:2240,release:2980},{body:132,attack:1750,release:2380}];
        const voice=switchVoices[soundStep++%switchVoices.length];
        const transient=(at,duration,cutoff,peak)=>{
          const count=Math.max(1,Math.floor(ctx.sampleRate*duration)),buffer=ctx.createBuffer(1,count,ctx.sampleRate),samples=buffer.getChannelData(0);
          for(let i=0;i<count;i++)samples[i]=(Math.random()*2-1)*(1-i/count);
          const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),volume=ctx.createGain();
          source.buffer=buffer;filter.type='highpass';filter.frequency.setValueAtTime(cutoff,at);filter.Q.value=.8;
          volume.gain.setValueAtTime(.0001,at);volume.gain.exponentialRampToValueAtTime(peak,at+.0015);volume.gain.exponentialRampToValueAtTime(.0001,at+duration);
          source.connect(filter);filter.connect(volume);routeSound(volume,.025);source.start(at);source.stop(at+duration+.002);
        };
        const thock=ctx.createOscillator(),thockGain=ctx.createGain();thock.type='triangle';thock.frequency.setValueAtTime(voice.body*1.35,now);thock.frequency.exponentialRampToValueAtTime(voice.body*.56,now+.052);
        thockGain.gain.setValueAtTime(.0001,now);thockGain.gain.exponentialRampToValueAtTime(.078,now+.002);thockGain.gain.exponentialRampToValueAtTime(.0001,now+.075);
        thock.connect(thockGain);routeSound(thockGain,.04);thock.start(now);thock.stop(now+.078);
        const stem=ctx.createOscillator(),stemGain=ctx.createGain();stem.type='sine';stem.frequency.setValueAtTime(voice.attack*1.28,now);stem.frequency.exponentialRampToValueAtTime(voice.attack*.82,now+.018);
        stemGain.gain.setValueAtTime(.0001,now);stemGain.gain.exponentialRampToValueAtTime(.018,now+.001);stemGain.gain.exponentialRampToValueAtTime(.0001,now+.024);
        stem.connect(stemGain);routeSound(stemGain,.025);stem.start(now);stem.stop(now+.026);
        const caseResonance=ctx.createOscillator(),caseGain=ctx.createGain();caseResonance.type='sine';caseResonance.frequency.setValueAtTime(voice.body*.72,now+.004);
        caseGain.gain.setValueAtTime(.0001,now+.004);caseGain.gain.exponentialRampToValueAtTime(.022,now+.009);caseGain.gain.exponentialRampToValueAtTime(.0001,now+.09);
        caseResonance.connect(caseGain);routeSound(caseGain,.09);caseResonance.start(now+.004);caseResonance.stop(now+.092);
        const plate=ctx.createOscillator(),plateGain=ctx.createGain();plate.type='sine';plate.frequency.setValueAtTime(voice.body*2.35,now+.006);plate.frequency.exponentialRampToValueAtTime(voice.body*1.65,now+.055);
        plateGain.gain.setValueAtTime(.0001,now+.006);plateGain.gain.exponentialRampToValueAtTime(.012,now+.012);plateGain.gain.exponentialRampToValueAtTime(.0001,now+.075);
        plate.connect(plateGain);routeSound(plateGain,.12);plate.start(now+.006);plate.stop(now+.078);
        transient(now,.022,voice.attack,.052);transient(now+.064,.013,voice.release,.024);
        const returnTick=ctx.createOscillator(),returnGain=ctx.createGain();returnTick.type='triangle';returnTick.frequency.setValueAtTime(voice.release*.52,now+.064);returnTick.frequency.exponentialRampToValueAtTime(voice.release*.34,now+.082);
        returnGain.gain.setValueAtTime(.0001,now+.064);returnGain.gain.exponentialRampToValueAtTime(.014,now+.066);returnGain.gain.exponentialRampToValueAtTime(.0001,now+.087);
        returnTick.connect(returnGain);routeSound(returnGain,.05);returnTick.start(now+.064);returnTick.stop(now+.089);
      }catch{}
    }
    function playSquishSound(){
      if(!game.sound)return;
      try{
        const ctx=getAudioContext();if(!ctx)return;const now=ctx.currentTime,variation=soundStep++%5;
        const duration=.38,count=Math.floor(ctx.sampleRate*duration),buffer=ctx.createBuffer(1,count,ctx.sampleRate),samples=buffer.getChannelData(0);
        for(let i=0;i<count;i++){const t=i/count,press=Math.sin(Math.PI*Math.min(1,t/.58)),release=t<.58?0:.42*Math.sin(Math.PI*(t-.58)/.42),envelope=Math.max(press,release);samples[i]=(Math.random()*2-1)*envelope*(.48+.34*Math.sin(t*27+variation));}
        const squelch=ctx.createBufferSource(),lowpass=ctx.createBiquadFilter(),squelchGain=ctx.createGain();squelch.buffer=buffer;lowpass.type='lowpass';lowpass.frequency.setValueAtTime(1120+variation*95,now);lowpass.frequency.exponentialRampToValueAtTime(510+variation*40,now+.14);lowpass.frequency.exponentialRampToValueAtTime(980+variation*70,now+.32);lowpass.Q.value=.82;
        squelchGain.gain.setValueAtTime(.0001,now);squelchGain.gain.exponentialRampToValueAtTime(.052,now+.045);squelchGain.gain.exponentialRampToValueAtTime(.0001,now+duration);
        squelch.connect(lowpass);lowpass.connect(squelchGain);routeSound(squelchGain,.08);squelch.start(now);squelch.stop(now+duration+.01);
        const rubber=ctx.createOscillator(),rubberGain=ctx.createGain();rubber.type='sine';rubber.frequency.setValueAtTime(212+variation*11,now);rubber.frequency.exponentialRampToValueAtTime(86+variation*4,now+.13);rubber.frequency.exponentialRampToValueAtTime(182+variation*7,now+.32);
        rubberGain.gain.setValueAtTime(.0001,now);rubberGain.gain.exponentialRampToValueAtTime(.052,now+.04);rubberGain.gain.exponentialRampToValueAtTime(.0001,now+.36);
        rubber.connect(rubberGain);routeSound(rubberGain,.06);rubber.start(now);rubber.stop(now+.37);
        const squeak=ctx.createOscillator(),squeakGain=ctx.createGain();squeak.type='triangle';squeak.frequency.setValueAtTime(365+variation*20,now+.11);squeak.frequency.exponentialRampToValueAtTime(275+variation*13,now+.2);squeak.frequency.exponentialRampToValueAtTime(565+variation*18,now+.34);
        squeakGain.gain.setValueAtTime(.0001,now+.11);squeakGain.gain.exponentialRampToValueAtTime(.014,now+.18);squeakGain.gain.exponentialRampToValueAtTime(.0001,now+.36);
        squeak.connect(squeakGain);routeSound(squeakGain,.1);squeak.start(now+.11);squeak.stop(now+.37);
        const plop=ctx.createOscillator(),plopGain=ctx.createGain();plop.type='sine';plop.frequency.setValueAtTime(178+variation*8,now+.27);plop.frequency.exponentialRampToValueAtTime(92,now+.35);
        plopGain.gain.setValueAtTime(.0001,now+.27);plopGain.gain.exponentialRampToValueAtTime(.022,now+.29);plopGain.gain.exponentialRampToValueAtTime(.0001,now+.37);
        plop.connect(plopGain);routeSound(plopGain,.12);plop.start(now+.27);plop.stop(now+.38);
      }catch{}
    }
    function playPaperRipSound(){
      if(!game.sound)return;
      try{
        const ctx=getAudioContext();if(!ctx)return;const now=ctx.currentTime,variation=soundStep++%4,duration=.43,count=Math.floor(ctx.sampleRate*duration);
        const buffer=ctx.createBuffer(1,count,ctx.sampleRate),samples=buffer.getChannelData(0);
        for(let i=0;i<count;i++){const t=i/count,build=Math.min(1,t/.2),fade=Math.max(0,1-(t-.2)/.8),envelope=t<.2?build:Math.pow(fade,1.35);samples[i]=(Math.random()*2-1)*envelope*(.7+.3*Math.sin(t*83+variation));}
        const rip=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),ripGain=ctx.createGain();rip.buffer=buffer;filter.type='bandpass';filter.frequency.setValueAtTime(1050+variation*110,now);filter.frequency.exponentialRampToValueAtTime(2900+variation*125,now+.11);filter.frequency.exponentialRampToValueAtTime(1250+variation*90,now+.4);filter.Q.value=.72;
        ripGain.gain.setValueAtTime(.0001,now);ripGain.gain.exponentialRampToValueAtTime(.046,now+.035);ripGain.gain.setValueAtTime(.038,now+.12);ripGain.gain.exponentialRampToValueAtTime(.0001,now+duration);
        rip.connect(filter);filter.connect(ripGain);routeSound(ripGain,.045);rip.start(now);rip.stop(now+duration+.01);
        const crackle=(delay,length,cutoff,peak)=>{const n=Math.max(1,Math.floor(ctx.sampleRate*length)),grain=ctx.createBuffer(1,n,ctx.sampleRate),data=grain.getChannelData(0);for(let i=0;i<n;i++)data[i]=(Math.random()*2-1)*(1-i/n);const source=ctx.createBufferSource(),high=ctx.createBiquadFilter(),gain=ctx.createGain(),at=now+delay;source.buffer=grain;high.type='highpass';high.frequency.setValueAtTime(cutoff,at);gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(peak,at+.001);gain.gain.exponentialRampToValueAtTime(.0001,at+length);source.connect(high);high.connect(gain);routeSound(gain,.035);source.start(at);source.stop(at+length+.002);};
        crackle(.035,.018,2200,.018);crackle(.145,.022,2700,.014);crackle(.29,.016,1900,.012);
      }catch{}
    }
    function playCookieCrackSound(){
      if(!game.sound)return;
      try{
        const ctx=getAudioContext();if(!ctx)return;const now=ctx.currentTime,variation=Math.random();
        const makeNoise=(length,color=0)=>{const count=Math.max(1,Math.floor(ctx.sampleRate*length)),buffer=ctx.createBuffer(1,count,ctx.sampleRate),data=buffer.getChannelData(0);let grain=0;for(let i=0;i<count;i++){const white=Math.random()*2-1;grain=grain*.72+white*.28;const t=i/count,attack=Math.min(1,i/(ctx.sampleRate*.0018)),decay=Math.pow(1-t,1.15);data[i]=((white*(1-color))+(grain*color))*attack*decay*(.72+Math.random()*.28);}return buffer;};
        const crunchLength=.245,crunch=ctx.createBufferSource(),crunchBand=ctx.createBiquadFilter(),crunchTop=ctx.createBiquadFilter(),crunchGain=ctx.createGain();
        crunch.buffer=makeNoise(crunchLength,.34);crunchBand.type='bandpass';crunchBand.frequency.setValueAtTime(1850+variation*450,now);crunchBand.Q.setValueAtTime(.52,now);crunchTop.type='lowpass';crunchTop.frequency.setValueAtTime(6500,now);
        crunchGain.gain.setValueAtTime(.0001,now);crunchGain.gain.exponentialRampToValueAtTime(.043,now+.008);crunchGain.gain.setValueAtTime(.026,now+.045);crunchGain.gain.exponentialRampToValueAtTime(.0001,now+crunchLength);
        crunch.connect(crunchBand);crunchBand.connect(crunchTop);crunchTop.connect(crunchGain);routeSound(crunchGain,.012);crunch.start(now);crunch.stop(now+crunchLength+.01);
        const crack=(delay,length,center,peak)=>{const at=now+delay,source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain(),pan=ctx.createStereoPanner?ctx.createStereoPanner():null;source.buffer=makeNoise(length,.12);filter.type='bandpass';filter.frequency.setValueAtTime(center,at);filter.Q.setValueAtTime(.65+Math.random()*.8,at);gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(peak,at+.001);gain.gain.exponentialRampToValueAtTime(.0001,at+length);source.connect(filter);filter.connect(gain);if(pan){pan.pan.setValueAtTime((Math.random()-.5)*.7,at);gain.connect(pan);routeSound(pan,.01);}else routeSound(gain,.01);source.start(at);source.stop(at+length+.003);};
        const first=.004+Math.random()*.009;crack(0,.014+first,1500+Math.random()*800,.032);crack(.025+Math.random()*.018,.022+Math.random()*.014,900+Math.random()*1100,.025);
        const clusterStart=.065+Math.random()*.035;for(let i=0;i<7;i++){const delay=clusterStart+i*(.012+Math.random()*.018);crack(delay,.006+Math.random()*.018,1250+Math.random()*2800,.009+Math.random()*.019);}
        for(let i=0;i<3;i++){const delay=.18+i*(.018+Math.random()*.022);crack(delay,.008+Math.random()*.015,800+Math.random()*1700,.007+Math.random()*.011);}
        const crumb=ctx.createBufferSource(),crumbFilter=ctx.createBiquadFilter(),crumbGain=ctx.createGain();crumb.buffer=makeNoise(.17,.62);crumbFilter.type='lowpass';crumbFilter.frequency.setValueAtTime(780+variation*160,now);crumbGain.gain.setValueAtTime(.0001,now+.035);crumbGain.gain.exponentialRampToValueAtTime(.012,now+.07);crumbGain.gain.exponentialRampToValueAtTime(.0001,now+.17);crumb.connect(crumbFilter);crumbFilter.connect(crumbGain);routeSound(crumbGain,.01);crumb.start(now+.035);crumb.stop(now+.18);
      }catch{}
    }
    function dropMiniCookie(){
      const scene=$('scene'),button=$('clickOrb'),sceneRect=scene.getBoundingClientRect(),buttonRect=button.getBoundingClientRect(),crumb=document.createElement('span');
      crumb.className='falling-cookie';crumb.setAttribute('aria-hidden','true');crumb.innerHTML='<i></i><i></i><i></i><i></i><i></i>';crumb.style.setProperty('--cookie-drift',((Math.random()-.5)*84)+'px');crumb.style.left=(buttonRect.left-sceneRect.left+buttonRect.width/2-15+((Math.random()-.5)*34))+'px';crumb.style.top=(buttonRect.top-sceneRect.top-62)+'px';scene.appendChild(crumb);setTimeout(()=>crumb.remove(),1250);
    }    function playChristmasBells(){
      try{
        const ctx=getAudioContext();if(!ctx)return;const now=ctx.currentTime;
        const motifs=[
          {notes:[659.25,659.25,659.25,659.25,659.25,659.25,659.25,783.99,523.25,587.33,659.25],spacing:.12},
          {notes:[783.99,987.77,1174.66,1318.51,1174.66,987.77,783.99,659.25],spacing:.145}
        ];
        const motif=motifs[Math.floor(Math.random()*motifs.length)];
        motif.notes.forEach((frequency,index)=>{
          const at=now+index*motif.spacing,velocity=.78+Math.random()*.22,pan=-.68+(index%7)*.22;
          const stereo=ctx.createStereoPanner?ctx.createStereoPanner():null;if(stereo)stereo.pan.setValueAtTime(pan,at);
          const partials=[[1,.075,.82],[2.756,.032,.58],[5.404,.015,.39],[8.93,.007,.25]];
          partials.forEach(([partial,peak,decay],partialIndex)=>{
            const bell=ctx.createOscillator(),gain=ctx.createGain(),detune=1+(Math.random()-.5)*.003;
            bell.type='sine';bell.frequency.setValueAtTime(frequency*partial*detune,at);
            gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(peak*velocity,at+.004);gain.gain.exponentialRampToValueAtTime(.0001,at+decay);
            bell.connect(gain);if(stereo)gain.connect(stereo);else routeSound(gain,.4);bell.start(at);bell.stop(at+decay+.015);
          });
          const strikeLength=.016,strikeCount=Math.max(1,Math.floor(ctx.sampleRate*strikeLength)),buffer=ctx.createBuffer(1,strikeCount,ctx.sampleRate),samples=buffer.getChannelData(0);
          for(let i=0;i<strikeCount;i++)samples[i]=(Math.random()*2-1)*(1-i/strikeCount);
          const strike=ctx.createBufferSource(),metal=ctx.createBiquadFilter(),strikeGain=ctx.createGain();strike.buffer=buffer;metal.type='highpass';metal.frequency.setValueAtTime(4200+(index%3)*430,at);metal.Q.value=.72;
          strikeGain.gain.setValueAtTime(.0001,at);strikeGain.gain.exponentialRampToValueAtTime(.022*velocity,at+.001);strikeGain.gain.exponentialRampToValueAtTime(.0001,at+strikeLength);
          strike.connect(metal);metal.connect(strikeGain);if(stereo)strikeGain.connect(stereo);else routeSound(strikeGain,.28);strike.start(at);strike.stop(at+strikeLength+.002);
          if(stereo)routeSound(stereo,.42);
        });
      }catch{}
    }
    $('soundToggle').addEventListener('click',()=>{game.sound=!game.sound;game.soundSet=true;render();save();if(game.sound)playChime('bonus');});
    $('musicToggle').addEventListener('click',()=>{game.music=!game.music;game.musicSet=true;render();save();if(game.music)startMusic();else stopMusic();});
    $('musicVolume').addEventListener('input',()=>{game.musicVolume=Number($('musicVolume').value)/100;$('musicVolumeValue').textContent=Math.round(game.musicVolume*100)+'%';updateMusicVolume();});
    $('musicVolume').addEventListener('change',save);
    $('clickOrb').addEventListener('click',()=>{
      const now=Date.now();combo=now<comboUntil?Math.min(10,combo+.5):1;comboUntil=now+1400;game.maxCombo=Math.max(game.maxCombo,combo);game.taps++;game.lifetimeTaps++;
      let amount=Math.ceil((1+game.touch)*combo*multiplier()),crit=game.lucky>0&&Math.random()<game.lucky*.05;if(crit){amount*=5;game.criticals++;}
      checkAchievements();gain(amount);popText(amount,crit?'CRITICAL!':'');
      const activeTheme=theme().id;
      if(activeTheme==='keyboard')playKeyboardClick();else if(activeTheme==='needoh')playSquishSound();else if(activeTheme==='rainbow-paper')playPaperRipSound();else if(activeTheme==='christmas')playChristmasBells();else if(activeTheme==='cookie')playCookieCrackSound();else playChime(crit?'critical':'tap');
      const button=$('clickOrb');button.classList.remove('pressed','cookie-crack');void button.offsetWidth;button.classList.add('pressed');
      if(activeTheme==='cookie'){button.classList.add('cookie-crack');dropMiniCookie();}
      clearTimeout(pressTimer);pressTimer=setTimeout(()=>button.classList.remove('pressed','cookie-crack'),activeTheme==='rainbow-paper'?640:activeTheme==='needoh'?450:activeTheme==='christmas'?920:activeTheme==='cookie'?520:110);
    });
    $('themeList').addEventListener('click',e=>{const b=e.target.closest('[data-theme]');if(!b)return;game.theme=b.dataset.theme;if(!game.themesSeen.includes(game.theme))game.themesSeen.push(game.theme);applyTheme();renderThemes();checkAchievements();save();});
    for(const key of ['touch','helper','garden','lucky','engine'])$(key+'Buy').addEventListener('click',()=>{if(key==='lucky'&&game.lucky>=10)return;const cost=costs[key]();if(game.score<cost)return;game.score-=cost;game[key]++;game.lifetimeUpgrades++;checkAchievements();render();save();const message={touch:'Your taps feel brighter!',helper:'A tiny helper joined you!',garden:'Your moon garden is growing!',lucky:'A little luck is on your side!',engine:'The cloud engine is humming!'};showToast(message[key]);});
    $('questClaim').addEventListener('click',()=>{const q=questInfo();if(q.value<q.target)return;const reward=100+game.questStage*60;game.questStage++;gain(reward);showToast('Quest complete! +'+fmt(reward)+' glow ✨');});
    $('prestigeBtn').addEventListener('click',()=>{const shards=Math.floor(game.total/((game.prestige+1)*5000));if(shards<1)return;if(!confirm(`Begin again with ${shards} Star Shard${shards===1?'':'s'} and a permanent +${shards*10}% glow bonus? Your current score and upgrades will reset.`))return;game.prestige+=shards;game.score=0;game.total=0;game.taps=0;game.touch=0;game.helper=0;game.garden=0;game.lucky=0;game.engine=0;game.questStage=0;checkAchievements();render();save();showToast('A new universe is glowing! 🌟');});
    $('bonusDrop').addEventListener('click',()=>{if(!bonusActive)return;bonusActive=false;bonusDuration=0;bonusSeconds=75+Math.floor(Math.random()*61);$('bonusDrop').hidden=true;const amount=Math.ceil(Math.max(25,(totalPerSecond()*18+(1+game.touch)*15))*multiplier());game.bonusCollected=(game.bonusCollected||0)+1;gain(amount);popText(amount,'BONUS!');playChime('bonus');showToast('Bonus star collected!');});
    $('resetBtn').addEventListener('click',()=>{if(!confirm('Start over and clear all saved progress, awards, and Star Shards?'))return;const sound=game.sound,soundSet=game.soundSet,music=game.music,musicSet=game.musicSet,musicVolume=game.musicVolume;game={...defaults,sound,soundSet,music,musicSet,musicVolume};game.themesSeen=['garden'];combo=1;comboUntil=0;bonusActive=false;bonusDuration=0;bonusSeconds=65+Math.floor(Math.random()*56);$('bonusDrop').hidden=true;bagActive=false;bagDuration=0;bagSeconds=7+Math.floor(Math.random()*8);$('resourceBag').hidden=true;$('resourceBag').classList.remove('show');renderThemes();render();renderAchievements();save();showToast('A fresh little world awaits.');});
    $('offlineCollect').addEventListener('click',()=>{const amount=game.pendingOffline;game.pendingOffline=0;$('offlineCard').hidden=true;if(amount>0)gain(amount);save();});
    document.querySelector('.tab-bar').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b)setTab(b.dataset.tab);});
    function showToast(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2100);}
    renderThemes();render();renderAchievements();save();if(game.pendingOffline>0){$('offlineMessage').textContent='Your helpers gathered '+fmt(game.pendingOffline)+' glow while you were away.';$('offlineCard').hidden=false;}
    const resourceItems=['🪵','💎','🍄','🌼','🪨','🍀','🫐'];
    setInterval(()=>{
      const amount=totalPerSecond();if(amount>0)gain(amount);
      if(Date.now()>comboUntil&&combo!==1){combo=1;render();}
      if(bonusActive){bonusDuration--;if(bonusDuration<=0){bonusActive=false;$('bonusDrop').hidden=true;bonusSeconds=75+Math.floor(Math.random()*61);}}
      else{bonusSeconds--;if(bonusSeconds<=0){bonusActive=true;bonusDuration=8;$('bonusDrop').hidden=false;showToast('A rare bonus star appeared! ⭐');}}
      if(bagActive){bagDuration--;if(bagDuration<=0){bagActive=false;$('resourceBag').hidden=true;$('resourceBag').classList.remove('show');bagSeconds=22+Math.floor(Math.random()*31);}}
      else{bagSeconds--;if(bagSeconds<=0){bagActive=true;bagDuration=4;$('bagResource').textContent=resourceItems[Math.floor(Math.random()*resourceItems.length)];const bag=$('resourceBag');bag.hidden=false;bag.classList.remove('show');void bag.offsetWidth;bag.classList.add('show');}}
    },1000);
    document.addEventListener('pointerdown',e=>{if(game.music&&e.target!==$('musicToggle'))startMusic();},{passive:true});
    document.addEventListener('keydown',e=>{if(game.music&&e.code!=='Tab'&&e.target!==$('musicToggle'))startMusic();if((e.code==='Space'||e.code==='Enter')&&e.target===$('clickOrb')){e.preventDefault();$('clickOrb').click();return;}if(e.code==='Space'&&theme().id==='keyboard'&&!e.repeat&&!e.target.closest?.('button,a,input,select,textarea,[role="tab"]')){e.preventDefault();$('clickOrb').click();}});

