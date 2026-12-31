(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var f=`modulepreload`,p={},m={},h=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},i=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/Song-Rebeca/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return h(p,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?m[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:f,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete m[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(m[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function a(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:a,onRegistered:o,onRegisteredSW:s,onRegisterError:c}=e,l,u;return u=async function(){if(`serviceWorker`in navigator){if(!(l=await i(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-XocebZZQ.js`);return{Workbox:e}},[]).then(({Workbox:e})=>new e(`/Song-Rebeca/sw.js`,{scope:`/Song-Rebeca/`,type:`classic`})).catch(e=>{c?.(e)})))return;l.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),l.addEventListener(`installed`,e=>{e.isUpdate||a?.()}),l.register({immediate:t}).then(e=>{s?s(`/Song-Rebeca/sw.js`,e):o?.(e)}).catch(e=>{c?.(e)})}}(),async(e=!0)=>{await u}}var o={volume:`em.volume`,last:`em.last`,shuffle:`em.shuffle`,repeat:`em.repeat`},s=`em-audio`,c=class extends EventTarget{constructor(e,t){super(),this.tracks=e,this.base=t,this.audio=new Audio,this.ctx=null,this.analyser=null,this.musicGain=null,this.freq=new Uint8Array(1024),this.wave=new Uint8Array(2048),this.bands={level:0,bass:0,mid:0,high:0,beat:0},this.bassAvg=0,this.lastBeat=0,this.index=-1,this.shuffle=!1,this.repeat=`all`,this.order=[],this.errors=0,this.duckTarget=1,this.saveTick=0,this.audio.preload=`metadata`,this.audio.crossOrigin=`anonymous`;let n=Number(localStorage.getItem(o.volume));this.audio.volume=Number.isFinite(n)&&localStorage.getItem(o.volume)!==null?Math.min(1,Math.max(0,n)):.85,this.shuffle=localStorage.getItem(o.shuffle)===`1`;let r=localStorage.getItem(o.repeat);(r===`off`||r===`all`||r===`one`)&&(this.repeat=r),this.rebuildOrder();let i=this.audio;i.addEventListener(`ended`,()=>this.onEnded()),i.addEventListener(`play`,()=>this.emit(`play`)),i.addEventListener(`pause`,()=>this.emit(`pause`)),i.addEventListener(`playing`,()=>{this.errors=0,this.cacheCurrent()}),i.addEventListener(`timeupdate`,()=>this.saveLast()),i.addEventListener(`loadedmetadata`,()=>this.emit(`meta`)),i.addEventListener(`error`,()=>this.onError()),this.setupMediaSession()}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t}))}unlock(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e,n=t.createMediaElementSource(this.audio),r=t.createGain(),i=t.createAnalyser();i.fftSize=2048,i.smoothingTimeConstant=.72,n.connect(r),r.connect(i),i.connect(t.destination),this.ctx=t,this.analyser=i,this.musicGain=r,this.freq=new Uint8Array(i.frequencyBinCount),this.wave=new Uint8Array(i.fftSize)}get current(){return this.tracks[this.index]}get time(){return this.audio.currentTime||0}get duration(){let e=this.audio.duration;return Number.isFinite(e)&&e>0?e:this.current?.duration??0}get playing(){return!this.audio.paused&&!this.audio.ended}get volume(){return this.audio.volume}url(e){return this.base+e.audio}async load(e,t=!0,n=0){let r=this.tracks.length;e=(e%r+r)%r;let i=e!==this.index;this.index=e;let a=this.tracks[e];if((i||!this.audio.src)&&(this.audio.src=this.url(a),this.audio.load(),this.emit(`track`,e)),n>0){let e=()=>{try{this.audio.currentTime=n}catch{}};this.audio.readyState>=1?e():this.audio.addEventListener(`loadedmetadata`,e,{once:!0})}this.updateMediaSession(),t&&await this.play()}async play(){if(this.index<0)return this.load(0);this.unlock();try{await this.audio.play()}catch(e){e.name!==`AbortError`&&this.emit(`blocked`,e)}}pause(){this.audio.pause()}toggle(){return this.playing?(this.pause(),void 0):this.play()}next(e=!0){if(this.repeat===`one`&&!e)return this.load(this.index);let t=this.order.indexOf(this.index);if(!e&&this.repeat===`off`&&t===this.order.length-1)this.pause(),this.emit(`album-end`);else return this.load(this.order[(t+1)%this.order.length])}prev(){if(this.time>3){this.seek(0);return}let e=this.order.indexOf(this.index);return this.load(this.order[(e-1+this.order.length)%this.order.length])}seek(e){let t=this.duration;t&&(this.audio.currentTime=Math.min(t-.05,Math.max(0,e)),this.emit(`seek`,this.audio.currentTime))}setVolume(e){this.audio.volume=Math.min(1,Math.max(0,e)),localStorage.setItem(o.volume,String(this.audio.volume)),this.emit(`volume`,this.audio.volume)}setShuffle(e){this.shuffle=e,localStorage.setItem(o.shuffle,e?`1`:`0`),this.rebuildOrder(),this.emit(`mode`)}cycleRepeat(){this.repeat=this.repeat===`all`?`one`:this.repeat===`one`?`off`:`all`,localStorage.setItem(o.repeat,this.repeat),this.emit(`mode`)}duck(e){this.duckTarget=e?.32:1,this.musicGain&&this.ctx&&this.musicGain.gain.setTargetAtTime(this.duckTarget,this.ctx.currentTime,e?.25:.6)}static lastPlayed(){try{let e=JSON.parse(localStorage.getItem(o.last)??`null`);if(e&&Number.isInteger(e.index))return{index:e.index,time:Number(e.time)||0}}catch{}return null}saveLast(){let e=performance.now();e-this.saveTick<2e3||(this.saveTick=e,localStorage.setItem(o.last,JSON.stringify({index:this.index,time:Math.floor(this.time)})))}rebuildOrder(){let e=this.tracks.length;if(this.order=[...Array(e).keys()],this.shuffle){for(let t=e-1;t>0;t--){let e=Math.floor(Math.random()*(t+1));[this.order[t],this.order[e]]=[this.order[e],this.order[t]]}if(this.index>=0){let e=this.order.indexOf(this.index);this.order.splice(e,1),this.order.unshift(this.index)}}}onEnded(){this.emit(`ended`,this.index),this.next(!1)}onError(){let e=this.audio.error;e&&this.audio.src&&(this.errors++,this.emit(`error`,{index:this.index,code:e.code,offline:!navigator.onLine}),this.errors<3&&navigator.onLine&&setTimeout(()=>void this.next(!1),2500))}async cacheCurrent(){if(`caches`in window&&this.current)try{let e=await caches.open(s),t=new URL(this.url(this.current),location.href).href;await e.match(t)||await e.add(t)}catch{}}async cacheAll(e){let t=await caches.open(s),n=0;for(let r of this.tracks){let i=new URL(this.url(r),location.href).href;if(!await t.match(i))try{await t.add(i)}catch(t){throw e(n,this.tracks.length),t}e(++n,this.tracks.length)}}static async cachedCount(e,t){if(!(`caches`in window))return 0;let n=await caches.open(s),r=0;for(let i of e)await n.match(new URL(t+i.audio,location.href).href)&&r++;return r}sample(e){let t=this.bands;if(!this.analyser||!this.playing){let n=Math.min(1,e*3);return t.level+=(0-t.level)*n,t.bass+=(0-t.bass)*n,t.mid+=(0-t.mid)*n,t.high+=(0-t.high)*n,t.beat*=Math.exp(-e*6),t}let n=this.analyser;n.getByteFrequencyData(this.freq),n.getByteTimeDomainData(this.wave);let r=this.ctx.sampleRate/n.fftSize,i=(e,t)=>{let n=Math.max(1,Math.floor(e/r)),i=Math.min(this.freq.length-1,Math.ceil(t/r)),a=0;for(let e=n;e<=i;e++)a+=this.freq[e];return a/((i-n+1)*255)},a=0;for(let e=0;e<this.wave.length;e++){let t=(this.wave[e]-128)/128;a+=t*t}a=Math.sqrt(a/this.wave.length);let o=i(30,160),s=i(300,2200),c=i(4e3,12e3),l=Math.min(1,e*9);t.bass+=(Math.min(1,o*1.35)-t.bass)*l,t.mid+=(Math.min(1,s*1.6)-t.mid)*l,t.high+=(Math.min(1,c*2.4)-t.high)*l,t.level+=(Math.min(1,a*2.6)-t.level)*Math.min(1,e*6),this.bassAvg+=(o-this.bassAvg)*Math.min(1,e*1.5);let u=this.time;return o>this.bassAvg*1.28+.04&&u-this.lastBeat>.28?(this.lastBeat=u,t.beat=1):t.beat*=Math.exp(-e*5),t}setupMediaSession(){if(!(`mediaSession`in navigator))return;let e=navigator.mediaSession,t=[[`play`,()=>void this.play()],[`pause`,()=>this.pause()],[`previoustrack`,()=>void this.prev()],[`nexttrack`,()=>void this.next()],[`seekto`,e=>{e.seekTime!=null&&this.seek(e.seekTime)}],[`seekbackward`,e=>this.seek(this.time-(e.seekOffset??10))],[`seekforward`,e=>this.seek(this.time+(e.seekOffset??10))]];for(let[n,r]of t)try{e.setActionHandler(n,r)}catch{}}updateMediaSession(){if(!(`mediaSession`in navigator)||!this.current)return;let e=this.current,t=e.cover?[{src:new URL(this.base+e.cover,location.href).href,sizes:`320x320`,type:`image/webp`}]:[{src:new URL(this.base+`icons/icon-512.png`,location.href).href,sizes:`512x512`,type:`image/png`}];navigator.mediaSession.metadata=new MediaMetadata({title:e.title,artist:e.artist,album:`Entre Mares`,artwork:t})}},l=class{constructor(e){this.ctx=e,this.running=!1,this.timer=0,this.out=e.createGain(),this.out.gain.value=0,this.out.connect(e.destination);let t=e.sampleRate*3,n=e.createBuffer(1,t,e.sampleRate),r=n.getChannelData(0),i=0;for(let e=0;e<t;e++)i=.97*i+.03*(Math.random()*2-1),r[e]=i*.9+(Math.random()*2-1)*.02;let a=e.createBufferSource();a.buffer=n,a.loop=!0;let o=e.createBiquadFilter();o.type=`bandpass`,o.frequency.value=2400,o.Q.value=.5,this.hiss=e.createGain(),this.hiss.gain.value=.18,a.connect(o),o.connect(this.hiss),this.hiss.connect(this.out),a.start()}level(e,t=.8){this.out.gain.setTargetAtTime(e*.55,this.ctx.currentTime,t/3),e>0&&!this.running&&(this.running=!0,this.tick()),e===0&&(this.running=!1,clearTimeout(this.timer))}drop(){let e=this.ctx,t=e.currentTime,n=e.createOscillator();n.type=`sine`,n.frequency.setValueAtTime(90,t),n.frequency.exponentialRampToValueAtTime(42,t+.18);let r=e.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(.5,t+.01),r.gain.exponentialRampToValueAtTime(1e-4,t+.35),n.connect(r),r.connect(this.out),n.start(t),n.stop(t+.4);for(let e=0;e<5;e++)this.pop(t+.02+Math.random()*.25,.5)}pop(e,t){let n=this.ctx,r=Math.floor(n.sampleRate*(.002+Math.random()*.006)),i=n.createBuffer(1,r,n.sampleRate),a=i.getChannelData(0);for(let e=0;e<r;e++)a[e]=(Math.random()*2-1)*(1-e/r)**3;let o=n.createBufferSource();o.buffer=i;let s=n.createBiquadFilter();s.type=`highpass`,s.frequency.value=900+Math.random()*2500;let c=n.createGain();c.gain.value=t*(.3+Math.random()*.7),o.connect(s),s.connect(c),c.connect(this.out),o.start(e)}tick(){if(!this.running)return;let e=this.ctx.currentTime,t=1+Math.floor(Math.random()*3);for(let n=0;n<t;n++)this.pop(e+Math.random()*.2,Math.random()<.08?.9:.25);this.timer=window.setTimeout(()=>this.tick(),90+Math.random()*260)}},u=`em.narration`,d=class{constructor(e,t){if(this.player=e,this.base=t,this.enabled=localStorage.getItem(u)===`1`,this.voice=null,this.el=new Audio,this.speaking=!1,`speechSynthesis`in window){let e=()=>{let e=speechSynthesis.getVoices();this.voice=e.find(e=>e.lang===`pt-BR`&&/natural|neural|google/i.test(e.name))??e.find(e=>e.lang===`pt-BR`)??e.find(e=>e.lang.startsWith(`pt`))??null};e(),speechSynthesis.addEventListener?.(`voiceschanged`,e)}this.el.addEventListener(`ended`,()=>this.stopDuck()),this.el.addEventListener(`error`,()=>this.stopDuck())}setEnabled(e){this.enabled=e,localStorage.setItem(u,e?`1`:`0`),e||this.stop()}async read(e,t){if(this.stop(),this.speaking=!0,this.player.duck(!0),t){this.el.src=this.base+t;try{await this.el.play();return}catch{}}if(!(`speechSynthesis`in window)){this.stopDuck();return}let n=new SpeechSynthesisUtterance(`${e.ref.replace(`:`,`, versículo `)}. ${e.text}`);n.lang=`pt-BR`,n.rate=.92,n.pitch=.95,this.voice&&(n.voice=this.voice),n.onend=()=>this.stopDuck(),n.onerror=()=>this.stopDuck(),speechSynthesis.speak(n)}stop(){`speechSynthesis`in window&&speechSynthesis.cancel(),this.el.pause(),this.stopDuck()}stopDuck(){this.speaking&&(this.speaking=!1,this.player.duck(!1))}},e,t,n,r,g,_,v,y,b,x=`attached`,S=1e3,C=1001,w=1002,T=1003,E=1004,D=1005,O=1006,k=1007,A=1008,j=1009,M=1010,N=1011,ee=1012,te=1013,ne=1014,re=1015,ie=1016,ae=1017,oe=1018,se=1020,ce=35902,P=35899,le=1021,ue=1022,de=1023,fe=1026,pe=1027,me=1028,he=1029,ge=1030,_e=1031,ve=1033,ye=33776,be=33777,xe=33778,Se=33779,Ce=35840,we=35841,Te=35842,Ee=35843,et=36196,tt=37492,nt=37496,rt=37488,it=37489,at=37490,ot=37491,st=37808,ct=37809,lt=37810,ut=37811,F=37812,dt=37813,ft=37814,pt=37815,I=37816,mt=37817,ht=37818,gt=37819,_t=37820,vt=37821,yt=36492,bt=36494,xt=36495,St=36283,Ct=36284,wt=36285,Tt=36286,Et=2300,en=2301,tn=2302,nn=2303,rn=2400,an=2401,on=2402,sn=3200,cn=`srgb`,ln=`srgb-linear`,un=`linear`,dn=`srgb`,fn=7680,pn=35044,mn=35048,hn=2e3;function gn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var _n={};function vn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function yn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=yn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=yn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function bn(...e){let t=e.join(` `);t in _n||(_n[t]=!0,L(...e))}var xn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Cn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),wn=Math.PI/180,Tn=180/Math.PI;function En(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Cn[e&255]+Cn[e>>8&255]+Cn[e>>16&255]+Cn[e>>24&255]+`-`+Cn[t&255]+Cn[t>>8&255]+`-`+Cn[t>>16&15|64]+Cn[t>>24&255]+`-`+Cn[n&63|128]+Cn[n>>8&255]+`-`+Cn[n>>16&255]+Cn[n>>24&255]+Cn[r&255]+Cn[r>>8&255]+Cn[r>>16&255]+Cn[r>>24&255]).toLowerCase()}function er(e,t,n){return Math.max(t,Math.min(n,e))}function tr(e,t,n){return(1-n)*e+n*t}function nr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}v=Symbol.iterator;var z=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=er(this.x,e.x,t.x),this.y=er(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=er(this.x,e,t),this.y=er(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(er(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(er(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[v](){yield this.x,yield this.y}};e=z,e.prototype.isVector2=!0;var rr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(er(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};y=Symbol.iterator;var B=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ar.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ar.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=er(this.x,e.x,t.x),this.y=er(this.y,e.y,t.y),this.z=er(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=er(this.x,e,t),this.y=er(this.y,e,t),this.z=er(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(er(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ir.copy(this).projectOnVector(e),this.sub(ir)}reflect(e){return this.sub(ir.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(er(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[y](){yield this.x,yield this.y,yield this.z}};t=B,t.prototype.isVector3=!0;var ir=new B,ar=new rr,V=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return bn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(or.makeScale(e,t)),this}rotate(e){return bn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(or.makeRotation(-e)),this}translate(e,t){return bn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(or.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=V,n.prototype.isMatrix3=!0;var or=new V,sr=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cr=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),lr=function(){let e={enabled:!0,workingColorSpace:ln,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ur(e.r),e.g=ur(e.g),e.b=ur(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=dr(e.r),e.g=dr(e.g),e.b=dr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?un:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ln]:{primaries:t,whitePoint:r,transfer:un,toXYZ:sr,fromXYZ:cr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:r,transfer:dn,toXYZ:sr,fromXYZ:cr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),e}();function ur(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function dr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var fr,pr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fr===void 0&&(fr=gn(`canvas`)),fr.width=e.width,fr.height=e.height;let t=fr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=fr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=gn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ur(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ur(t[e]/255)*255):t[e]=ur(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},mr=0,hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(gr(r[t].image)):e.push(gr(r[t]))}else e=gr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function gr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?pr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var _r=0,vr=new B,yr=class e extends Sn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=C,i=C,a=O,o=A,s=de,c=j,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_r++}),this.uuid=En(),this.name=``,this.source=new hr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vr).x}get height(){return this.source.getSize(vr).y}get depth(){return this.source.getSize(vr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case S:e.x-=Math.floor(e.x);break;case C:e.x=e.x<0?0:1;break;case w:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case S:e.y-=Math.floor(e.y);break;case C:e.y=e.y<0?0:1;break;case w:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yr.DEFAULT_IMAGE=null,yr.DEFAULT_MAPPING=300,yr.DEFAULT_ANISOTROPY=1,b=Symbol.iterator;var br=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=er(this.x,e.x,t.x),this.y=er(this.y,e.y,t.y),this.z=er(this.z,e.z,t.z),this.w=er(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=er(this.x,e,t),this.y=er(this.y,e,t),this.z=er(this.z,e,t),this.w=er(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(er(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[b](){yield this.x,yield this.y,yield this.z,yield this.w}};r=br,r.prototype.isVector4=!0;var xr=class extends Sn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:O,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new br(0,0,e,t),this.scissorTest=!1,this.viewport=new br(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new yr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:O,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new hr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Sr=class extends xr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cr=class extends yr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=T,this.minFilter=T,this.wrapR=C,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},wr=class extends yr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=T,this.minFilter=T,this.wrapR=C,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},H=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Tr.setFromMatrixColumn(e,0).length(),i=1/Tr.setFromMatrixColumn(e,1).length(),a=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ei,e,ti)}lookAt(e,t,n){let r=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),ni.crossVectors(n,ii),ni.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),ni.crossVectors(n,ii)),ni.normalize(),ri.crossVectors(ii,ni),r[0]=ni.x,r[4]=ri.x,r[8]=ii.x,r[1]=ni.y,r[5]=ri.y,r[9]=ii.y,r[2]=ni.z,r[6]=ri.z,r[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Tr.set(r[0],r[1],r[2]).length(),o=Tr.set(r[4],r[5],r[6]).length(),s=Tr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Er.copy(this);let c=1/a,l=1/o,u=1/s;return Er.elements[0]*=c,Er.elements[1]*=c,Er.elements[2]*=c,Er.elements[4]*=l,Er.elements[5]*=l,Er.elements[6]*=l,Er.elements[8]*=u,Er.elements[9]*=u,Er.elements[10]*=u,t.setFromRotationMatrix(Er),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=hn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=hn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};g=H,g.prototype.isMatrix4=!0;var Tr=new B,Er=new H,ei=new B(0,0,0),ti=new B(1,1,1),ni=new B,ri=new B,ii=new B,ai=new H,oi=new rr,si=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(er(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-er(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(er(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-er(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(er(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-er(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ai.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ai,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return oi.setFromEuler(this),this.setFromQuaternion(oi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER=`XYZ`;var ci=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},li=0,ui=new B,di=new rr,fi=new H,pi=new B,mi=new B,hi=new B,gi=new rr,_i=new B(1,0,0),vi=new B(0,1,0),yi=new B(0,0,1),bi={type:`added`},xi={type:`removed`},Si={type:`childadded`,child:null},Ci={type:`childremoved`,child:null},wi=class e extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:li++}),this.uuid=En(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new si,r=new rr,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new H},normalMatrix:{value:new V}}),this.matrix=new H,this.matrixWorld=new H,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ci,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return di.setFromAxisAngle(e,t),this.quaternion.multiply(di),this}rotateOnWorldAxis(e,t){return di.setFromAxisAngle(e,t),this.quaternion.premultiply(di),this}rotateX(e){return this.rotateOnAxis(_i,e)}rotateY(e){return this.rotateOnAxis(vi,e)}rotateZ(e){return this.rotateOnAxis(yi,e)}translateOnAxis(e,t){return ui.copy(e).applyQuaternion(this.quaternion),this.position.add(ui.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_i,e)}translateY(e){return this.translateOnAxis(vi,e)}translateZ(e){return this.translateOnAxis(yi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pi.copy(e):pi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),mi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(mi,pi,this.up):fi.lookAt(pi,mi,this.up),this.quaternion.setFromRotationMatrix(fi),r&&(fi.extractRotation(r.matrixWorld),di.setFromRotationMatrix(fi),this.quaternion.premultiply(di.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bi),Si.child=e,this.dispatchEvent(Si),Si.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xi),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bi),Si.child=e,this.dispatchEvent(Si),Si.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mi,e,hi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mi,gi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};wi.DEFAULT_UP=new B(0,1,0),wi.DEFAULT_MATRIX_AUTO_UPDATE=!0,wi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var U=class extends wi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ti={type:`move`},Ei=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new U,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new U,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new U,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ti)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new U;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ea={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ta={h:0,s:0,l:0},na={h:0,s:0,l:0};function ra(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=lr.workingColorSpace){return this.r=e,this.g=t,this.b=n,lr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=lr.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=er(t,0,1),n=er(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ra(i,r,e+1/3),this.g=ra(i,r,e),this.b=ra(i,r,e-1/3)}return lr.colorSpaceToWorking(this,r),this}setStyle(e,t=cn){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let n=ea[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return lr.workingToColorSpace(ia.copy(this),e),Math.round(er(ia.r*255,0,255))*65536+Math.round(er(ia.g*255,0,255))*256+Math.round(er(ia.b*255,0,255))}getHexString(e=cn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lr.workingColorSpace){lr.workingToColorSpace(ia.copy(this),t);let n=ia.r,r=ia.g,i=ia.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=lr.workingColorSpace){return lr.workingToColorSpace(ia.copy(this),t),e.r=ia.r,e.g=ia.g,e.b=ia.b,e}getStyle(e=cn){lr.workingToColorSpace(ia.copy(this),e);let t=ia.r,n=ia.g,r=ia.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ta),this.setHSL(ta.h+e,ta.s+t,ta.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ta),e.getHSL(na);let n=tr(ta.h,na.h,t),r=tr(ta.s,na.s,t),i=tr(ta.l,na.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ia=new W;W.NAMES=ea;var aa=class extends wi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oa=new B,sa=new B,ca=new B,la=new B,ua=new B,da=new B,fa=new B,pa=new B,ma=new B,ha=new B,ga=new br,_a=new br,va=new br,ya=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),oa.subVectors(e,t),r.cross(oa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){oa.subVectors(r,t),sa.subVectors(n,t),ca.subVectors(e,t);let a=oa.dot(oa),o=oa.dot(sa),s=oa.dot(ca),c=sa.dot(sa),l=sa.dot(ca),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,la)!==null&&la.x>=0&&la.y>=0&&la.x+la.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,la)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,la.x),s.addScaledVector(a,la.y),s.addScaledVector(o,la.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ga.setScalar(0),_a.setScalar(0),va.setScalar(0),ga.fromBufferAttribute(e,t),_a.fromBufferAttribute(e,n),va.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ga,i.x),a.addScaledVector(_a,i.y),a.addScaledVector(va,i.z),a}static isFrontFacing(e,t,n,r){return oa.subVectors(n,t),sa.subVectors(e,t),oa.cross(sa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oa.subVectors(this.c,this.b),sa.subVectors(this.a,this.b),oa.cross(sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ua.subVectors(r,n),da.subVectors(i,n),pa.subVectors(e,n);let s=ua.dot(pa),c=da.dot(pa);if(s<=0&&c<=0)return t.copy(n);ma.subVectors(e,r);let l=ua.dot(ma),u=da.dot(ma);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ua,a);ha.subVectors(e,i);let f=ua.dot(ha),p=da.dot(ha);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(da,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return fa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(fa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ua,a).addScaledVector(da,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ba=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Sa):Sa.fromBufferAttribute(r,t),Sa.applyMatrix4(e.matrixWorld),this.expandByPoint(Sa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ca.copy(e.boundingBox)),Ca.applyMatrix4(e.matrixWorld),this.union(Ca)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sa),Sa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ro),io.subVectors(this.max,ro),wa.subVectors(e.a,ro),Ta.subVectors(e.b,ro),Ea.subVectors(e.c,ro),eo.subVectors(Ta,wa),to.subVectors(Ea,Ta),no.subVectors(wa,Ea);let t=[0,-eo.z,eo.y,0,-to.z,to.y,0,-no.z,no.y,eo.z,0,-eo.x,to.z,0,-to.x,no.z,0,-no.x,-eo.y,eo.x,0,-to.y,to.x,0,-no.y,no.x,0];return!so(t,wa,Ta,Ea,io)||(t=[1,0,0,0,1,0,0,0,1],!so(t,wa,Ta,Ea,io))?!1:(ao.crossVectors(eo,to),t=[ao.x,ao.y,ao.z],so(t,wa,Ta,Ea,io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(xa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xa=[new B,new B,new B,new B,new B,new B,new B,new B],Sa=new B,Ca=new ba,wa=new B,Ta=new B,Ea=new B,eo=new B,to=new B,no=new B,ro=new B,io=new B,ao=new B,oo=new B;function so(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){oo.fromArray(e,a);let o=i.x*Math.abs(oo.x)+i.y*Math.abs(oo.y)+i.z*Math.abs(oo.z),s=t.dot(oo),c=n.dot(oo),l=r.dot(oo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var co=new B,lo=new z,uo=0,fo=class extends Sn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=pn,this.updateRanges=[],this.gpuType=re,this.version=0,this._normalizationScale=e===void 0?void 0:nr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix3(e),this.setXY(t,lo.x,lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXYZ(t,co.x,co.y,co.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix4(e),this.setXYZ(t,co.x,co.y,co.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyNormalMatrix(e),this.setXYZ(t,co.x,co.y,co.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.transformDirection(e),this.setXYZ(t,co.x,co.y,co.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array)return e;let n=nr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array)return e;let n=nr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},po=class extends fo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},mo=class extends fo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends fo{constructor(e,t,n){super(new Float32Array(e),t,n)}},ho=new ba,go=new B,_o=new B,vo=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ho.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);let t=go.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(go,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_o.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(_o)),this.expandByPoint(go.copy(e.center).sub(_o)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yo=0,bo=new H,xo=new wi,So=new B,Co=new ba,wo=new ba,To=new B,Eo=class e extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=En(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?mo:po)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bo.makeRotationFromQuaternion(e),this.applyMatrix4(bo),this}rotateX(e){return bo.makeRotationX(e),this.applyMatrix4(bo),this}rotateY(e){return bo.makeRotationY(e),this.applyMatrix4(bo),this}rotateZ(e){return bo.makeRotationZ(e),this.applyMatrix4(bo),this}translate(e,t,n){return bo.makeTranslation(e,t,n),this.applyMatrix4(bo),this}scale(e,t,n){return bo.makeScale(e,t,n),this.applyMatrix4(bo),this}lookAt(e){return xo.lookAt(e),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(So).negate(),this.translate(So.x,So.y,So.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ba);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Co.setFromBufferAttribute(n),this.morphTargetsRelative?(To.addVectors(this.boundingBox.min,Co.min),this.boundingBox.expandByPoint(To),To.addVectors(this.boundingBox.max,Co.max),this.boundingBox.expandByPoint(To)):(this.boundingBox.expandByPoint(Co.min),this.boundingBox.expandByPoint(Co.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(Co.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];wo.setFromBufferAttribute(n),this.morphTargetsRelative?(To.addVectors(Co.min,wo.min),Co.expandByPoint(To),To.addVectors(Co.max,wo.max),Co.expandByPoint(To)):(Co.expandByPoint(wo.min),Co.expandByPoint(wo.max))}Co.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)To.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(To));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)To.fromBufferAttribute(a,t),o&&(So.fromBufferAttribute(e,t),To.add(So)),r=Math.max(r,n.distanceToSquared(To))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new fo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new fo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)To.fromBufferAttribute(e,t),To.normalize(),e.setXYZ(t,To.x,To.y,To.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new fo(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},es=new B,ts=new B,ns=new V,rs=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=es.subVectors(n,t).cross(ts.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(es),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ns.getNormalMatrix(e),r=this.coplanarPoint(es).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},is=0,as=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:is++}),this.uuid=En(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fn,this.stencilZFail=fn,this.stencilZPass=fn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new rs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},os=new B,ss=new B,cs=new B,ls=new B,us=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ss.copy(e).add(t).multiplyScalar(.5),cs.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(ss);let i=e.distanceTo(t)*.5,a=-this.direction.dot(cs),o=ls.dot(this.direction),s=-ls.dot(cs),c=ls.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ss).addScaledVector(cs,d),f}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let n=os.dot(this.direction),r=os.dot(os)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,oe=k-te*A,se=j-ee*N,ce=M-te*N,P=se*oe-ce*ae,le=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(P<0||le<0||ue<0)return null}else if((P<0||le<0||ue<0)&&(P>0||le>0||ue>0))return null;let de=P+le+ue;if(de===0)return null;let fe=ne*(P*D+le*A+ue*N);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ds=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fs=new H,ps=new us,ms=new vo,hs=new B,gs=new B,_s=new B,vs=new B,ys=new B,bs=new B,xs=new B,Ss=new B,K=class extends wi{constructor(e=new Eo,t=new ds){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){bs.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ys.fromBufferAttribute(s,e),a?bs.addScaledVector(ys,r):bs.addScaledVector(ys.sub(t),r))}t.add(bs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(i),ps.copy(e.ray).recast(e.near),ms.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ms,hs)===null||ps.origin.distanceToSquared(hs)>(e.far-e.near)**2)||(fs.copy(i).invert(),ps.copy(e.ray).applyMatrix4(fs),(n.boundingBox===null||ps.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Cs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Cs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Cs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Cs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Cs(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,gs),e.getVertexPosition(c,_s),e.getVertexPosition(l,vs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Ss.copy(s),Ss.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ss);return c<n.near||c>n.far?null:{distance:c,point:Ss.clone(),object:e}}(e,t,n,r,gs,_s,vs,xs);if(u){let e=new B;ya.getBarycoord(xs,gs,_s,vs,e),i&&(u.uv=ya.getInterpolatedAttribute(i,s,c,l,e,new z)),a&&(u.uv1=ya.getInterpolatedAttribute(a,s,c,l,e,new z)),o&&(u.normal=ya.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};ya.getNormal(gs,_s,vs,t.normal),u.face=t,u.barycoord=e}return u}var ws=new br,Ts=new br,Es=new br,ec=new br,tc=new H,nc=new B,rc=new vo,ic=new H,ac=new us,oc=class extends K{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=x,this.bindMatrix=new H,this.bindMatrixInverse=new H,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ba),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,nc),this.boundingBox.expandByPoint(nc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,nc),this.boundingSphere.expandByPoint(nc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rc.copy(this.boundingSphere),rc.applyMatrix4(r),e.ray.intersectsSphere(rc)!==!1&&(ic.copy(r).invert(),ac.copy(e.ray).applyMatrix4(ic),this.boundingBox===null||ac.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ac))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new br,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ts.fromBufferAttribute(r.attributes.skinIndex,e),Es.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ws.copy(t),t.set(0,0,0,0)):(ws.set(t.x,t.y,t.z,1),t.set(0,0,0)),ws.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Es.getComponent(e);if(r!==0){let i=Ts.getComponent(e);tc.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(ec.copy(ws).applyMatrix4(tc),r)}}return t.isVector4&&(t.w=ws.w),t.applyMatrix4(this.bindMatrixInverse)}},sc=class extends wi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},cc=class extends yr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=T,l=T,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lc=new H,uc=new H,dc=class e{constructor(e=[],t=[]){this.uuid=En(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new H)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new H;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:uc;lc.multiplyMatrices(i,t[r]),lc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new cc(t,e,e,de,re);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new sc),this.bones.push(i),this.boneInverses.push(new H().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},fc=class extends fo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pc=new H,mc=new H,hc=[],gc=new ba,_c=new H,vc=new K,yc=new vo,bc=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,_c)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ba),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pc),gc.copy(e.boundingBox).applyMatrix4(pc),this.boundingBox.union(gc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pc),yc.copy(e.boundingSphere).applyMatrix4(pc),this.boundingSphere.union(yc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(vc.geometry=this.geometry,vc.material=this.material,vc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yc.copy(this.boundingSphere),yc.applyMatrix4(n),e.ray.intersectsSphere(yc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,pc),mc.multiplyMatrices(n,pc),vc.matrixWorld=mc,vc.raycast(e,hc);for(let e=0,n=hc.length;e<n;e++){let n=hc[e];n.instanceId=i,n.object=this,t.push(n)}hc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new cc(new Float32Array(r*this.count),r,this.count,me,re));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xc=new vo,Sc=new z(.5,.5),Cc=new B,wc=class{constructor(e=new rs,t=new rs,n=new rs,r=new rs,i=new rs,a=new rs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xc)}intersectsSprite(e){return xc.center.set(0,0,0),xc.radius=.7071067811865476+Sc.distanceTo(e.center),xc.applyMatrix4(e.matrixWorld),this.intersectsSphere(xc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Cc.x=r.normal.x>0?e.max.x:e.min.x,Cc.y=r.normal.y>0?e.max.y:e.min.y,Cc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tc=new H,Ec=class e{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new wc),n[e].setFromProjectionMatrix(Tc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new wc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},el=class extends as{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tl=new B,nl=new B,rl=new H,il=new us,al=new vo,ol=new B,sl=new B,cl=class extends wi{constructor(e=new Eo,t=new el){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)tl.fromBufferAttribute(t,e-1),nl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=tl.distanceTo(nl);e.setAttribute(`lineDistance`,new G(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(r),al.radius+=i,e.ray.intersectsSphere(al)===!1)return;rl.copy(r).invert(),il.copy(e.ray).applyMatrix4(rl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ll(this,e,il,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ll(this,e,il,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ll(this,e,il,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ll(this,e,il,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ll(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(tl.fromBufferAttribute(s,i),nl.fromBufferAttribute(s,a),n.distanceSqToSegment(tl,nl,ol,sl)>r)return;ol.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ol);if(!(c<t.near||c>t.far))return{distance:c,point:sl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ul=new B,dl=new B,fl=class extends cl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ul.fromBufferAttribute(t,e),dl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ul.distanceTo(dl);e.setAttribute(`lineDistance`,new G(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},pl=class extends yr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ml=class extends yr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hl=class extends yr{constructor(e,t,n=ne,r,i,a,o=T,s=T,c,l=fe,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gl=class extends hl{constructor(e,t=ne,n=301,r,i,a=T,o=T,s,c=fe){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_l=class extends yr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vl=class e extends Eo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yl=class e extends Eo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new B,g=new B;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new G(o,3)),this.setAttribute(`normal`,new G(s,3)),this.setAttribute(`uv`,new G(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},bl=class e extends Eo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},q=class e extends Eo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xl=class e extends q{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sl=class e extends Eo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Cl=class e extends Sl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},wl=new B,Tl=new B,El=new B,eu=new ya,tu=class extends Eo{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.cos(wn*t),r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=[0,0,0],s=[`a`,`b`,`c`],c=[,,,],l=new Map,u=[];for(let e=0;e<a;e+=3){r?(o[0]=r.getX(e),o[1]=r.getX(e+1),o[2]=r.getX(e+2)):(o[0]=e,o[1]=e+1,o[2]=e+2);let{a:t,b:a,c:d}=eu;if(t.fromBufferAttribute(i,o[0]),a.fromBufferAttribute(i,o[1]),d.fromBufferAttribute(i,o[2]),eu.getNormal(El),c[0]=`${Math.round(t.x*1e4)},${Math.round(t.y*1e4)},${Math.round(t.z*1e4)}`,c[1]=`${Math.round(a.x*1e4)},${Math.round(a.y*1e4)},${Math.round(a.z*1e4)}`,c[2]=`${Math.round(d.x*1e4)},${Math.round(d.y*1e4)},${Math.round(d.z*1e4)}`,c[0]!==c[1]&&c[1]!==c[2]&&c[2]!==c[0])for(let e=0;e<3;e++){let t=(e+1)%3,r=c[e],i=c[t],a=eu[s[e]],d=eu[s[t]],f=`${r}_${i}`,p=`${i}_${r}`,m=l.get(p);m?(El.dot(m.normal)<=n&&(u.push(a.x,a.y,a.z),u.push(d.x,d.y,d.z)),l.set(p,null)):l.has(f)||l.set(f,{index0:o[e],index1:o[t],normal:El.clone()})}}for(let e of l.values())if(e){let{index0:t,index1:n}=e;wl.fromBufferAttribute(i,t),Tl.fromBufferAttribute(i,n),u.push(wl.x,wl.y,wl.z),u.push(Tl.x,Tl.y,Tl.z)}this.setAttribute(`position`,new G(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},nu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new z:new B);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new H;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(er(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(er(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ru=class extends nu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},iu=class extends ru{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function au(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ou=new B,su=new B,cu=new au,lu=new au,uu=new au,du=class extends nu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(su.subVectors(n[0],n[1]).add(n[0]),s=su);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(ou.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=ou),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),cu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),lu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),uu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(cu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),lu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),uu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(cu.calc(o),lu.calc(o),uu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function pu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function mu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var hu=class extends nu{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(mu(e,n.x,r.x,i.x,a.x),mu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gu=class extends nu{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(mu(e,n.x,r.x,i.x,a.x),mu(e,n.y,r.y,i.y,a.y),mu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_u=class extends nu{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vu=class extends nu{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yu=class extends nu{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2;return t.set(pu(e,n.x,r.x,i.x),pu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bu=class extends nu{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(pu(e,n.x,r.x,i.x),pu(e,n.y,r.y,i.y),pu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xu=class extends nu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(fu(a,o.x,s.x,c.x,l.x),fu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},Su=Object.freeze({__proto__:null,ArcCurve:iu,CatmullRomCurve3:du,CubicBezierCurve:hu,CubicBezierCurve3:gu,EllipseCurve:ru,LineCurve:_u,LineCurve3:vu,QuadraticBezierCurve:yu,QuadraticBezierCurve3:bu,SplineCurve:xu}),Cu=class extends nu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Su[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Su[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},wu=class extends Cu{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _u(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new yu(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new hu(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new xu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ru(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Tu=class extends wu{constructor(e){super(e),this.uuid=En(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new wu().fromJSON(n))}return this}};function Eu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ed(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ed(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(dd(o))}i.sort(sd);for(let e=0;e<i.length;e++)n=cd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return nd(a,o,n,s,c,l,0),o}function ed(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Sd(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Sd(i/r|0,e[i],e[i+1],a);return a&&gd(a,a.next)&&(Cd(a),a=a.next),a}function td(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(gd(n,n.next)||hd(n.prev,n,n.next)===0)){if(Cd(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function nd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=ud(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?id(e,r,i,a):rd(e))t.push(c.i,e.i,l.i),Cd(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=ad(td(e),t),nd(e,t,n,r,i,a,2)):o===2&&od(e,t,n,r,i,a):nd(td(e),t,n,r,i,a,1);break}}}function rd(e){let t=e.prev,n=e.next;if(hd(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&pd(r,o,i,s,a,c,p.x,p.y)&&hd(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function id(e,t,n,r){let i=e.prev,a=e.next;if(hd(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=ud(f,p,t,n,r),_=ud(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&pd(o,l,s,u,c,d,v.x,v.y)&&hd(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&pd(o,l,s,u,c,d,y.x,y.y)&&hd(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&pd(o,l,s,u,c,d,v.x,v.y)&&hd(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&pd(o,l,s,u,c,d,y.x,y.y)&&hd(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ad(e,t){let n=e;do{let r=n.prev,i=n.next.next;!gd(r,i)&&_d(r,n,n.next,i)&&bd(r,i)&&bd(i,r)&&(t.push(r.i,n.i,i.i),Cd(n),Cd(n.next),n=e=i),n=n.next}while(n!==e);return td(n)}function od(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&md(o,e)){let s=xd(o,e);o=td(o,o.next),s=td(s,s.next),nd(o,t,n,r,i,a,0),nd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function sd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function cd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(gd(e,n))return n;do{if(gd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&fd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);bd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ld(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=xd(n,e);return td(r,r.next),td(n,n.next)}function ld(e,t){return hd(e.prev,e,t.prev)<0&&hd(t.next,e,e.next)<0}function ud(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function dd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function fd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function pd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&fd(e,t,n,r,i,a,o,s)}function md(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&_d(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(bd(e,t)&&bd(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(hd(e.prev,e,t.prev)||hd(e,t.prev,t))||gd(e,t)&&hd(e.prev,e,e.next)>0&&hd(t.prev,t,t.next)>0)}function hd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function gd(e,t){return e.x===t.x&&e.y===t.y}function _d(e,t,n,r){let i=yd(hd(e,t,n)),a=yd(hd(e,t,r)),o=yd(hd(n,r,e)),s=yd(hd(n,r,t));return!!(i!==a&&o!==s||i===0&&vd(e,n,t)||a===0&&vd(e,r,t)||o===0&&vd(n,e,r)||s===0&&vd(n,t,r))}function vd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function yd(e){return e>0?1:e<0?-1:0}function bd(e,t){return hd(e.prev,e,e.next)<0?hd(e,t,e.next)>=0&&hd(e,e.prev,t)>=0:hd(e,t,e.prev)<0||hd(e,e.next,t)<0}function xd(e,t){let n=wd(e.i,e.x,e.y),r=wd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Sd(e,t,n,r){let i=wd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Cd(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function wd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Td=class{static triangulate(e,t,n=2){return Eu(e,t,n)}},Ed=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ef(e),tf(n,e);let a=e.length;t.forEach(ef);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,tf(n,t[e]);let o=Td.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ef(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function tf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var nf=class e extends Eo{constructor(e=new Tu([new z(.5,.5),new z(-.5,.5),new z(-.5,-.5),new z(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new G(r,3)),this.setAttribute(`uv`,new G(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?rf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new B,b=new B,x=new B}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Ed.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Ed.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||R(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new z(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new z(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,ee=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}let te;if(p===0)te=Ed.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=Ed.triangulateShape(e,t)}let ne=te.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ee[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ee[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ne;e++){let n=te[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ne;e++){let n=te[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=te[e];oe(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=te[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){ce(e),ce(t),ce(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);P(o[0]),P(o[1]),P(o[2])}function se(e,t,i,a){ce(e),ce(t),ce(a),ce(t),ce(i),ce(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);P(s[0]),P(s[1]),P(s[3]),P(s[1]),P(s[2]),P(s[3])}function ce(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function P(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Su[i.type]().fromJSON(i)),new e(r,t.options)}},rf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new z(a,o),new z(s,c),new z(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new z(o,1-c),new z(l,1-d),new z(f,1-m),new z(h,1-_)]:[new z(s,1-c),new z(u,1-d),new z(p,1-m),new z(g,1-_)]}},af=class e extends Sl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},of=class e extends Eo{constructor(e=[new z(0,-.5),new z(.5,0),new z(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=er(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new B,d=new z,f=new B,p=new B,m=new B,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`uv`,new G(o,2)),this.setAttribute(`normal`,new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},sf=class e extends Eo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},cf=class e extends Eo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new z;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},lf=class e extends Eo{constructor(e=new Tu([new z(0,.5),new z(-.5,-.5),new z(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new G(r,3)),this.setAttribute(`normal`,new G(i,3)),this.setAttribute(`uv`,new G(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Ed.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Ed.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Ed.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},uf=class e extends Eo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},df=class e extends Eo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ff=class e extends Eo{constructor(e=new bu(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,s=new B,c=new z,l=new B,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Su[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function pf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hf(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function mf(e){let t={};for(let n=0;n<e.length;n++){let r=pf(e[n]);for(let e in r)t[e]=r[e]}return t}function hf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:lr.workingColorSpace}var _f={clone:pf,merge:mf},vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bf=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vf,this.fragmentShader=yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new br().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new H().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xf=class extends bf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Sf=class extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cf=class extends Sf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new z(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return er(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},wf=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=sn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tf=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ef(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ep(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var tp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},np=class extends tp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rn,endingEnd:rn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case an:i=e,o=2*t-n;break;case on:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case an:a=e,s=2*n-t;break;case on:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},rp=class extends tp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ip=class extends tp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ap=class extends tp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=cp(n,t,g,y,r);i[p]=op(x,o,_,b,m)}return i}};function op(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function sp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function cp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=op(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=sp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var lp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ef(t,this.TimeBufferType),this.values=Ef(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ef(e.times,Array),values:Ef(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ep(e.settings)&&(n.settings={inTangents:Ef(e.settings.inTangents,Array),outTangents:Ef(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ip(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new np(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ap(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Et:t=this.InterpolantFactoryMethodDiscrete;break;case en:t=this.InterpolantFactoryMethodLinear;break;case tn:t=this.InterpolantFactoryMethodSmooth;break;case nn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Et;case this.InterpolantFactoryMethodLinear:return en;case this.InterpolantFactoryMethodSmooth:return tn;case this.InterpolantFactoryMethodBezier:return nn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ep(this.settings)&&(up(this.settings.inTangents,e),up(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ep(this.settings)&&(dp(this.settings.inTangents,e),dp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===tn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ep(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function up(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function dp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}lp.prototype.ValueTypeName=``,lp.prototype.TimeBufferType=Float32Array,lp.prototype.ValueBufferType=Float32Array,lp.prototype.DefaultInterpolation=en;var fp=class extends lp{constructor(e,t,n){super(e,t,n)}};fp.prototype.ValueTypeName=`bool`,fp.prototype.ValueBufferType=Array,fp.prototype.DefaultInterpolation=Et,fp.prototype.InterpolantFactoryMethodLinear=void 0,fp.prototype.InterpolantFactoryMethodSmooth=void 0;var pp=class extends lp{constructor(e,t,n,r){super(e,t,n,r)}};pp.prototype.ValueTypeName=`color`;var mp=class extends lp{constructor(e,t,n,r){super(e,t,n,r)}};mp.prototype.ValueTypeName=`number`;var hp=class extends tp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)rr.slerpFlat(i,0,a,c-o,a,c,s);return i}},gp=class extends lp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new hp(this.times,this.values,this.getValueSize(),e)}};gp.prototype.ValueTypeName=`quaternion`,gp.prototype.InterpolantFactoryMethodSmooth=void 0;var _p=class extends lp{constructor(e,t,n){super(e,t,n)}};_p.prototype.ValueTypeName=`string`,_p.prototype.ValueBufferType=Array,_p.prototype.DefaultInterpolation=Et,_p.prototype.InterpolantFactoryMethodLinear=void 0,_p.prototype.InterpolantFactoryMethodSmooth=void 0;var vp=class extends lp{constructor(e,t,n,r){super(e,t,n,r)}};vp.prototype.ValueTypeName=`vector`;var yp=class extends wi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bp=class extends yp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(wi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xp=new H,Sp=new B,Cp=new B,wp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=j,this.map=null,this.mapPass=null,this.matrix=new H,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wc,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new br(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sp),Cp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){xp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tp=new B,Ep=new rr,em=new B,tm=class extends wi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new H,this.projectionMatrix=new H,this.projectionMatrixInverse=new H,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tp,Ep,em),em.x===1&&em.y===1&&em.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tp,Ep,em.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Tp,Ep,em),em.x===1&&em.y===1&&em.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tp,Ep,em.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},nm=new B,rm=new z,im=new z,am=class extends tm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tn*2*Math.atan(Math.tan(wn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){nm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nm.x,nm.y).multiplyScalar(-e/nm.z),nm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(nm.x,nm.y).multiplyScalar(-e/nm.z)}getViewSize(e,t){return this.getViewBounds(e,rm,im),t.subVectors(im,rm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},om=class extends wp{constructor(){super(new am(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Tn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},sm=class extends yp{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(wi.DEFAULT_UP),this.updateMatrix(),this.target=new wi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new om}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},cm=class extends wp{constructor(){super(new am(90,1,.5,500)),this.isPointLightShadow=!0}},lm=class extends yp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new cm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},um=class extends tm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dm=class extends Eo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},fm=-90,pm=1,mm=class extends wi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new am(fm,pm,e,t);r.layers=this.layers,this.add(r);let i=new am(fm,pm,e,t);i.layers=this.layers,this.add(i);let a=new am(fm,pm,e,t);a.layers=this.layers,this.add(a);let o=new am(fm,pm,e,t);o.layers=this.layers,this.add(o);let s=new am(fm,pm,e,t);s.layers=this.layers,this.add(s);let c=new am(fm,pm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hm=class extends am{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},gm=RegExp(`[\\[\\]\\.:\\/]`,`g`),_m=`[^\\[\\]\\.:\\/]`,vm=`((?:WC+[\\/:])*)`.replace(`WC`,_m),ym=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,_m),bm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,_m),xm=RegExp(`^`+vm+`([^\\[\\]:\\/]+)?`+ym+bm+`$`),Sm=[`material`,`materials`,`bones`,`map`],Cm=class{constructor(e,t,n){let r=n||wm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(gm,``)}static parseTrackName(e){let t=xm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Sm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function Tm(e,t,n,r){let i=function(e){switch(e){case j:case M:return{byteLength:1,components:1};case ee:case N:case ie:return{byteLength:2,components:1};case ae:case oe:return{byteLength:2,components:4};case ne:case te:case re:return{byteLength:4,components:1};case ce:case P:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case le:return e*t;case me:case he:return e*t/i.components*i.byteLength;case ge:case _e:return e*t*2/i.components*i.byteLength;case ue:return e*t*3/i.components*i.byteLength;case de:case ve:return e*t*4/i.components*i.byteLength;case ye:case be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xe:case Se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case we:case Ee:return Math.max(e,16)*Math.max(t,8)/4;case Ce:case Te:return Math.max(e,8)*Math.max(t,8)/2;case et:case tt:case rt:case it:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case nt:case at:case ot:case st:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ct:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case lt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ut:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case F:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case dt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ft:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case pt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case I:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case mt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ht:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case gt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case _t:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case vt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case yt:case bt:case xt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case St:case Ct:return Math.ceil(e/4)*Math.ceil(t/4)*8;case wt:case Tt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}wm.Composite=Cm,wm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},wm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},wm.prototype.GetterByBindingType=[wm.prototype._getValue_direct,wm.prototype._getValue_array,wm.prototype._getValue_arrayElement,wm.prototype._getValue_toArray],wm.prototype.SetterByBindingTypeAndVersioning=[[wm.prototype._setValue_direct,wm.prototype._setValue_direct_setNeedsUpdate,wm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wm.prototype._setValue_array,wm.prototype._setValue_array_setNeedsUpdate,wm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wm.prototype._setValue_arrayElement,wm.prototype._setValue_arrayElement_setNeedsUpdate,wm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wm.prototype._setValue_fromArray,wm.prototype._setValue_fromArray_setNeedsUpdate,wm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],_=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},_.prototype.isMatrix2=!0,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Em(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function eh(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var th={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},J={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},nh={basic:{uniforms:mf([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:th.meshbasic_vert,fragmentShader:th.meshbasic_frag},lambert:{uniforms:mf([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:th.meshlambert_vert,fragmentShader:th.meshlambert_frag},phong:{uniforms:mf([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:th.meshphong_vert,fragmentShader:th.meshphong_frag},standard:{uniforms:mf([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:th.meshphysical_vert,fragmentShader:th.meshphysical_frag},toon:{uniforms:mf([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new W(0)}}]),vertexShader:th.meshtoon_vert,fragmentShader:th.meshtoon_frag},matcap:{uniforms:mf([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:th.meshmatcap_vert,fragmentShader:th.meshmatcap_frag},points:{uniforms:mf([J.points,J.fog]),vertexShader:th.points_vert,fragmentShader:th.points_frag},dashed:{uniforms:mf([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:th.linedashed_vert,fragmentShader:th.linedashed_frag},depth:{uniforms:mf([J.common,J.displacementmap]),vertexShader:th.depth_vert,fragmentShader:th.depth_frag},normal:{uniforms:mf([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:th.meshnormal_vert,fragmentShader:th.meshnormal_frag},sprite:{uniforms:mf([J.sprite,J.fog]),vertexShader:th.sprite_vert,fragmentShader:th.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:th.background_vert,fragmentShader:th.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:th.backgroundCube_vert,fragmentShader:th.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:th.cube_vert,fragmentShader:th.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:th.equirect_vert,fragmentShader:th.equirect_frag},distance:{uniforms:mf([J.common,J.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:th.distance_vert,fragmentShader:th.distance_frag},shadow:{uniforms:mf([J.lights,J.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:th.shadow_vert,fragmentShader:th.shadow_frag}};nh.physical={uniforms:mf([nh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:th.meshphysical_vert,fragmentShader:th.meshphysical_frag};var rh={r:0,b:0,g:0},ih=new H,ah=new V;ah.set(-1,0,0,0,1,0,0,0,1);function oh(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(rh,gf(e)),n.buffers.color.setClear(rh.r,rh.g,rh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new vl(1,1,1),new bf({name:`BackgroundCubeMaterial`,uniforms:pf(nh.backgroundCube.uniforms),vertexShader:nh.backgroundCube.vertexShader,fragmentShader:nh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ih.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ah),l.material.toneMapped=lr.getTransfer(i.colorSpace)!==dn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new sf(2,2),new bf({name:`BackgroundMaterial`,uniforms:pf(nh.background.uniforms),vertexShader:nh.background.vertexShader,fragmentShader:nh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=lr.getTransfer(i.colorSpace)!==dn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function sh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ch(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function lh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function uh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rs,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var dh=class extends Sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new pl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new vl(5,5,5),i=new bf({name:`CubemapFromEquirect`,uniforms:pf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=O),new mm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},fh=256,ph=3,mh=20,hh=256,gh=16,_h=3,vh=new B,yh=new W,bh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mm(1,10,null),this._boxMesh=new K(new vl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=vh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(yh));let h=new mm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fh,function(e){return 2**Math.floor(Math.log(e)/Math.LN2)}(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?fh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xh(e,!1,!1),n=Math.log2(e)-ph;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ch()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=Sh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/gh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-_h)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(hh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mh}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function xh(e,t,n){return new dh(e,{minFilter:A,generateMipmaps:t,type:ie,colorSpace:ln,depthBuffer:n})}function Sh(e,t,n){return new bf({name:e,uniforms:t,vertexShader:th.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ch(){return Sh(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wh(){return Sh(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Th(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new bh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new bh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new dh(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Eh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&bn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function eg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?mo:po)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function tg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ng(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function rg(e,t,n){let r=new WeakMap,i=new br;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Cr(h,p,m,u);g.type=re,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new z(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ig(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ag={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function og(e,t,n,r,i,a){let o=new Sr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Eo;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new xf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new um(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Sr(t,n,{type:ie,depthBuffer:!1,stencilBuffer:!1}),c=new Sr(t,n,{type:ie,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new hl(t,n),a===!0&&(l.format=pe,l.type=se)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},lr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ag[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var sg=new yr,cg=new hl(1,1),lg=new gl(1),ug=new Cr,dg=new wr,fg=new pl,pg=[],mg=[],hg=new Float32Array(16),gg=new Float32Array(9),_g=new Float32Array(4);function vg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=pg[i];if(a===void 0&&(a=new Float32Array(i),pg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function yg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function bg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function xg(e,t){let n=mg[t];n===void 0&&(n=new Int32Array(t),mg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Sg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yg(n,t))return;e.uniform2fv(this.addr,t),bg(n,t)}}function wg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(yg(n,t))return;e.uniform3fv(this.addr,t),bg(n,t)}}function Tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yg(n,t))return;e.uniform4fv(this.addr,t),bg(n,t)}}function Eg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),bg(n,t)}else{if(yg(n,r))return;_g.set(r),e.uniformMatrix2fv(this.addr,!1,_g),bg(n,r)}}function e_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),bg(n,t)}else{if(yg(n,r))return;gg.set(r),e.uniformMatrix3fv(this.addr,!1,gg),bg(n,r)}}function t_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),bg(n,t)}else{if(yg(n,r))return;hg.set(r),e.uniformMatrix4fv(this.addr,!1,hg),bg(n,r)}}function n_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function r_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yg(n,t))return;e.uniform2iv(this.addr,t),bg(n,t)}}function i_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yg(n,t))return;e.uniform3iv(this.addr,t),bg(n,t)}}function a_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yg(n,t))return;e.uniform4iv(this.addr,t),bg(n,t)}}function o_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function s_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yg(n,t))return;e.uniform2uiv(this.addr,t),bg(n,t)}}function c_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yg(n,t))return;e.uniform3uiv(this.addr,t),bg(n,t)}}function l_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yg(n,t))return;e.uniform4uiv(this.addr,t),bg(n,t)}}function u_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function d_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?u_(cg):sg,n.setTexture2D(t||a,i)}function f_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||dg,i)}function p_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?u_(lg):fg,n.setTextureCube(t||a,i)}function m_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ug,i)}function h_(e,t){e.uniform1fv(this.addr,t)}function g_(e,t){let n=vg(t,this.size,2);e.uniform2fv(this.addr,n)}function __(e,t){let n=vg(t,this.size,3);e.uniform3fv(this.addr,n)}function v_(e,t){let n=vg(t,this.size,4);e.uniform4fv(this.addr,n)}function y_(e,t){let n=vg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function b_(e,t){let n=vg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function x_(e,t){let n=vg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function S_(e,t){e.uniform1iv(this.addr,t)}function C_(e,t){e.uniform2iv(this.addr,t)}function w_(e,t){e.uniform3iv(this.addr,t)}function T_(e,t){e.uniform4iv(this.addr,t)}function E_(e,t){e.uniform1uiv(this.addr,t)}function e1(e,t){e.uniform2uiv(this.addr,t)}function t1(e,t){e.uniform3uiv(this.addr,t)}function n1(e,t){e.uniform4uiv(this.addr,t)}function r1(e,t,n){let r=this.cache,i=t.length,a=xg(n,i),o;yg(r,a)||(e.uniform1iv(this.addr,a),bg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?u_(cg):sg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function i1(e,t,n){let r=this.cache,i=t.length,a=xg(n,i);yg(r,a)||(e.uniform1iv(this.addr,a),bg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||dg,a[e])}function a1(e,t,n){let r=this.cache,i=t.length,a=xg(n,i),o;yg(r,a)||(e.uniform1iv(this.addr,a),bg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?u_(lg):fg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function o1(e,t,n){let r=this.cache,i=t.length,a=xg(n,i);yg(r,a)||(e.uniform1iv(this.addr,a),bg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ug,a[e])}var s1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Sg;case 35664:return Cg;case 35665:return wg;case 35666:return Tg;case 35674:return Eg;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return r_;case 35668:case 35672:return i_;case 35669:case 35673:return a_;case 5125:return o_;case 36294:return s_;case 36295:return c_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}(t.type)}},c1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return h_;case 35664:return g_;case 35665:return __;case 35666:return v_;case 35674:return y_;case 35675:return b_;case 35676:return x_;case 5124:case 35670:return S_;case 35667:case 35671:return C_;case 35668:case 35672:return w_;case 35669:case 35673:return T_;case 5125:return E_;case 36294:return e1;case 36295:return t1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return o1}}(t.type)}},l1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},u1=/(\w+)(\])?(\[|\.)?/g;function d1(e,t){e.seq.push(t),e.map[t.id]=t}function f1(e,t,n){let r=e.name,i=r.length;for(u1.lastIndex=0;;){let a=u1.exec(r),o=u1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){d1(n,l===void 0?new s1(s,e,t):new c1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new l1(s),d1(n,e)),n=e}}}var p1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);f1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function m1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var h1=37297,g1=0,_1=new V;function v1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var y1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},b1=new B;function x1(e){return e!==``}function S1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function C1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w1=/^[ \t]*#include +<([\w\d./]+)>/gm;function T1(e){return e.replace(w1,E1)}function E1(e,t){let n=th[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return T1(n)}var e0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function t0(e){return e.replace(e0,n0)}function n0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function r0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var i0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},a0={302:`ENVMAP_MODE_REFRACTION`},o0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function s0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return i0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:a0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:o0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(x1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(x1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(x1).join(`
`)).length>0&&(g+=`
`)):(h=[r0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(x1).join(`
`),g=[r0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:th.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=y1[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,th.colorspace_pars_fragment,function(e,t){let n=function(e){lr._getMatrix(_1,lr.workingColorSpace,e);let t=`mat3( ${_1.elements.map(e=>e.toFixed(4))} )`;switch(lr.getTransfer(e)){case un:return[t,`LinearTransferOETF`];case dn:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(lr.getLuminanceCoefficients(b1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${b1.x.toFixed(4)}, ${b1.y.toFixed(4)}, ${b1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(x1).join(`
`)),o=T1(o),o=S1(o,n),o=C1(o,n),s=T1(s),s=S1(s,n),s=C1(s,n),o=t0(o),s=t0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=m1(i,i.VERTEX_SHADER,v),x=m1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=v1(i,b,`vertex`),n=v1(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new p1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,h1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=g1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var c0=0,l0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new u0(e),t.set(e,n)),n}},u0=class{constructor(e){this.id=c0++,this.code=e,this.usedTimes=0}};function d0(e,t,n,r,i,a){let o=new ci,s=new l0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=nh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,P=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,F=!!i.extensions,dt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:lr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:P,emissiveMap:le,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:P&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&lr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&lr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:F&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(F&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=nh[t];n=_f.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new s0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function f0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function p0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function m0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function h0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||p0),r.length>1&&r.sort(t||m0),i.length>1&&i.sort(t||m0)}}}function g0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new h0,e.set(t,[i])):n>=r.length?(i=new h0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function _0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new W};break;case`SpotLight`:n={position:new B,direction:new B,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}var v0=0;function y0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function b0(e){let t=new _0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new H,o=new H;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(y0);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=v0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function x0(e){let t=new b0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function S0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new x0(e),t.set(n,[a])):r>=i.length?(a=new x0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var C0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,T0=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],E0=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ev=new H,tv=new B,nv=new B;function rv(e,t,n){let r=new wc,i=new z,a=new z,o=new br,s=new wf,c=new Tf,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new bf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:C0,fragmentShader:w0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Eo;m.setAttribute(`position`,new fo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new K(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){L(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Sr(i.x,i.y,{format:ge,type:ie,minFilter:O,magFilter:O,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new hl(i.x,i.y,re),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=fe,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=T,d.map.depthTexture.magFilter=T}else l.isPointLight?(d.map=new dh(i.x),d.map.depthTexture=new gl(i.x,ne)):(d.map=new Sr(i.x,i.y),d.map.depthTexture=new hl(i.x,i.y,ne)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=fe,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=O,d.map.depthTexture.magFilter=O):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=T,d.map.depthTexture.magFilter=T);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),tv.setFromMatrixPosition(l.matrixWorld),e.position.copy(tv),nv.copy(e.position),nv.add(T0[t]),e.up.copy(E0[t]),e.lookAt(nv),e.updateMatrixWorld(),n.makeTranslation(-tv.x,-tv.y,-tv.z),ev.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ev,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Sr(i.x,i.y,{format:ge,type:ie}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function iv(e,t){let n=new function(){let t=!1,n=new br,r=null,i=new br(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=xn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new br().fromArray(te),ie=new br().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),se(e.CULL_FACE),ue(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let P={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};P[103]=e.MIN,P[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(P[n],P[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function av(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new z,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):gn(`canvas`)}function v(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?un:lr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function ae(t){t.removeEventListener(`dispose`,re),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let se=0;function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=me(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=lr.getPrimaries(lr.workingColorSpace),r=o.colorSpace===``?null:lr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=we(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=j(o.internalFormat,g,_,o.normalized,o.colorSpace),S=o.isVideoTexture!==!0,C=u.__version===void 0||c===!0,w=l.dataReady,T=N(o,h),E;if(fe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=M(o.format===pe,o.type),C){if(S)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){S&&C&&n.texStorage2D(e.TEXTURE_CUBE_MAP,T,x,h.width,h.height);for(let t=0;t<6;t++){E=m[t].mipmaps;for(let r=0;r<E.length;r++){let i=E[r];o.format===1023?S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):S?w&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(E=o.mipmaps,S&&C){E.length>0&&T++;let t=Te(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,T,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<E.length;r++){let i=E[r].image[t].image;S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<E.length;r++){let i=E[r];S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let le={[S]:e.REPEAT,[C]:e.CLAMP_TO_EDGE,[w]:e.MIRRORED_REPEAT},ue={[T]:e.NEAREST,[E]:e.NEAREST_MIPMAP_NEAREST,[D]:e.NEAREST_MIPMAP_LINEAR,[O]:e.LINEAR,[k]:e.LINEAR_MIPMAP_NEAREST,[A]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),ee(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=me(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=lr.getPrimaries(lr.workingColorSpace),r=o.colorSpace===``?null:lr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=we(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);fe(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,S=u.dataReady,C=N(o,t);if(o.isDepthTexture)m=M(o.format===pe,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,C,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,C,m,t.width,t.height),S&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(S){if(o.layerUpdates.size>0){let t=Tm(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,C,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,m,t.width,t.height,t.depth),S){if(o.layerUpdates.size>0){let i=Tm(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,C,m,t.width,t.height,t.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,C,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<C;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Te(g[0]);n.texStorage2D(e.TEXTURE_2D,C,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Te(t);n.texStorage2D(e.TEXTURE_2D,C,m,r.width,r.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):ce(i.depthTexture,0);let u=c.__webglTexture,d=Se(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(lr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=se;return e>=i.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.getTextureUnits=function(){return se},this.setTextureUnits=function(e){se=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,re),ee(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),fe(c,a),_e(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}m.clear(),d.clear()}}function ov(e,t){return{convert:function(n,r=``){let i,a=lr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,lv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _l(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bf({vertexShader:sv,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new sf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uv=class extends Sn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new lv,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new z,C=null,w=null,T=new am;T.viewport=new br;let E=new am;E.viewport=new br;let D=[T,E],O=new hm,k=null,A=null;function M(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ei,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ei,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ei,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ee),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?pe:fe,a=_.stencil?se:ne);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Sr(d.textureWidth,d.textureHeight,{format:de,type:j,depthTexture:new hl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Sr(f.framebufferWidth,f.framebufferHeight,{format:de,type:j,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Tn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new Em;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new am,o.layers.enable(n),o.viewport=new br,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new _l,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},dv=new H,fv=new V;fv.set(-1,0,0,0,1,0,0,0,1);function pv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(dv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(fv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function mv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var hv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gv=null,_v=class{constructor(e={}){let{canvas:t=function(){let e=gn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=j}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ve,_e,he]),g=new Set([j,ne,ee,se,ae,oe]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],w=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,D=!1,k=null,M=null,N=null,te=null;this._outputColorSpace=cn;let re=0,ce=0,P=null,le=-1,ue=null,de=new br,fe=new br,pe=null,me=new W(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new br(0,0,be,xe),Ee=new br(0,0,be,xe),et=!1,tt=new wc,nt=new Ec,rt=!1,it=!1,at=new H,ot=new B,st=new br,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return P===null?Se:1}let F=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,I,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,dn,!1),t.addEventListener(`webglcontextrestored`,fn,!1),t.addEventListener(`webglcontextcreationerror`,pn,!1),F===null){let t=`webgl2`;if((F=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ln()}catch(e){throw t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),R(`WebGLRenderer: `+e.message),e}function ln(){ft=new Eh(F),ft.init(),an=new ov(F,ft),pt=new lh(F,ft,e,an),I=new iv(F,ft),pt.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),M=F.createFramebuffer(),N=F.createFramebuffer(),te=F.createFramebuffer(),mt=new ng(F),ht=new f0,gt=new av(F,ft,I,ht,pt,an,mt),_t=new Th(E),vt=new eh(F),on=new sh(F,vt),yt=new eg(F,vt,mt,on),bt=new ig(F,yt,vt,on,mt),tn=new rg(F,pt,gt),Tt=new uh(ht),xt=new d0(E,_t,ft,pt,on,Tt),St=new pv(E,ht),Ct=new g0,wt=new S0(ft),en=new oh(E,_t,I,bt,p,s),Et=new rv(E,bt,pt),sn=new mv(F,mt,pt,I),nn=new ch(F,ft,mt),rn=new tg(F,ft,mt),mt.programs=xt.programs,E.capabilities=pt,E.extensions=ft,E.properties=ht,E.renderLists=Ct,E.shadowMap=Et,E.state=I,E.info=mt}m!==1009&&(T=new og(m,t.width,t.height,o,r,i));let un=new uv(E,F);function dn(e){e.preventDefault(),vn(`WebGLRenderer: Context Lost.`),D=!0}function fn(){vn(`WebGLRenderer: Context Restored.`),D=!1;let e=mt.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;ln(),mt.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function pn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=ht.get(e).programs;t!==void 0&&(t.forEach(function(e){xt.releaseProgram(e)}),e.isShaderMaterial&&xt.releaseShaderCache(e))})(e),ht.remove(e)}(t)}function _n(e,t,n,r){k!==null&&e.isNodeMaterial&&k.setObject(r,e),rt===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nr(e,t,r),e.side=0,e.needsUpdate=!0,nr(e,t,r),e.side=2):nr(e,t,r)}this.xr=un,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){un.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}T.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),I.viewport(de.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),I.scissor(fe.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){I.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=h.has(t)}if(e){let e=P.texture.type,t=g.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),k=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),en.dispose(),Ct.dispose(),wt.dispose(),gt.dispose(),ht.dispose(),_t.dispose(),bt.dispose(),yt.dispose(),on.dispose(),sn.dispose(),xt.dispose(),un.dispose(),un.removeEventListener(`sessionstart`,bn),un.removeEventListener(`sessionend`,xn),Sn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),gt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?E.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:lr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=_t.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=E.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ht.get(r),b=x.state.lights;if(rt===!0&&(it===!0||e!==ue)){let t=e===ue&&r.id===le;Tt.setState(r,e,t)}let S=!1,w=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Tt.numPlanes||v.numIntersection!==Tt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===tr(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(w=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let T=v.currentProgram;(S===!0||w===!0)&&(T=w===!0?function(e,t,n,r,i){let a=ht.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):nr(r,t,i),k&&r.isNodeMaterial&&k.onUpdateProgram(r,T,v));let D=!1,A=!1,j=!1,M=T.getUniforms(),N=v.uniforms;if(I.useProgram(T.program)&&(j=A=D=!0),r.id!==le&&(le=r.id,A=!0),D||ue!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),M.setValue(F,`projectionMatrix`,e.projectionMatrix),M.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=M.map.cameraPosition;t!==void 0&&t.setValue(F,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&M.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&M.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,j=A=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&M.setValue(F,`sunShadowMap`,b.state.sunShadowMap,gt),b.state.directionalShadowMap.length>0&&M.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,gt),b.state.spotShadowMap.length>0&&M.setValue(F,`spotShadowMap`,b.state.spotShadowMap,gt),b.state.pointShadowMap.length>0&&M.setValue(F,`pointShadowMap`,b.state.pointShadowMap,gt)),i.isSkinnedMesh){M.setOptional(F,i,`bindMatrix`),M.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),M.setValue(F,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(M.setOptional(F,i,`batchingTexture`),M.setValue(F,`batchingTexture`,i._matricesTexture,gt),M.setOptional(F,i,`batchingIdTexture`),M.setValue(F,`batchingIdTexture`,i._indirectTexture,gt),M.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&M.setValue(F,`batchingColorTexture`,i._colorsTexture,gt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&tn.update(i,n,T),(A||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,M.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(N.envMapIntensity.value=t.environmentIntensity),N.dfgLUT!==void 0&&(N.dfgLUT.value=(gv===null&&(gv=new cc(hv,16,16,ge,ie),gv.name=`DFG_LUT`,gv.minFilter=O,gv.magFilter=O,gv.wrapS=C,gv.wrapT=C,gv.generateMipmaps=!1,gv.needsUpdate=!0),gv)),A){if(M.setValue(F,`toneMappingExposure`,E.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(N,j),a&&r.fog===!0&&St.refreshFogUniforms(N,a),St.refreshMaterialUniforms(N,r,Se,xe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;N.probesSH.value=e.textures,N.probesMin.value=e.min,N.probesMax.value=e.max,N.probesResolution.value=e.resolution}p1.upload(F,z(v),N,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(p1.upload(F,z(v),N,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&M.setValue(F,`center`,i.center),M.setValue(F,`modelViewMatrix`,i.modelViewMatrix),M.setValue(F,`normalMatrix`,i.normalMatrix),M.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,T),sn.bind(n,T)}}return T}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=yt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,g=nn;if(c!==null&&(h=vt.get(c),(g=rn).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*ut()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*ut()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?vt.get(c).bytesPerElement:1,o=ht.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),k!==null&&k.renderStart(e,t,n),x=wt.get(n),x.init(t),w.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),k!==null&&k.updateLights(x.state.lightsArray),it=this.localClippingEnabled,(rt=Tt.init(this.clippingPlanes,it))===!0&&Tt.setGlobalState(this.clippingPlanes,t),k!==null&&Et.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),x=w.pop(),k!==null&&k.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ht.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yn=null;function bn(){Sn.stop()}function xn(){Sn.start()}let Sn=new Em;function Cn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=bt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=bt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,st.z,s,t)}}else a.visible&&b.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Cn(i[e],t,n,r)}function wn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),rt===!0&&Tt.setGlobalState(E.clippingPlanes,n),r&&I.viewport(de.copy(r)),i.length>0&&En(i,t,n),a.length>0&&En(a,t,n),o.length>0&&En(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Tn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Sr(1,1,{generateMipmaps:!0,type:e?ie:j,minFilter:A,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lr.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*E.transmissionResolutionScale,o.w*E.transmissionResolutionScale);let s=E.getRenderTarget(),c=E.getActiveCubeFace(),l=E.getActiveMipmapLevel();E.setRenderTarget(a),E.getClearColor(me),(ye=E.getClearAlpha())<1&&E.setClearColor(0xffffff,.5),E.clear(),lt&&en.render(n);let u=E.toneMapping;E.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),rt===!0&&Tt.setGlobalState(E.clippingPlanes,r),En(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,er(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}E.setRenderTarget(s,c,l),E.setClearColor(me,ye),d!==void 0&&(r.viewport=d),E.toneMapping=u}function En(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&er(o,t,n,s,l,c)}}function er(e,t,n,r,i,a){k!==null&&i.isNodeMaterial&&k.setObject(e,i),e.onBeforeRender(E,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(E,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,E.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,E.renderBufferDirect(n,t,r,i,e,a),i.side=2):E.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(E,t,n,r,i,a)}function tr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nr(e,t,n){t.isScene!==!0&&(t=ct);let r=ht.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=xt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=xt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=xt.getUniforms(e),k!==null&&e.isNodeMaterial&&k.build(e,n,s),e.onBeforeCompile(s,E),d=xt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=tr(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function z(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=p1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=ht.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e){let t=ht.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}Sn.setAnimationLoop(function(e){yn&&yn(e)}),typeof self<`u`&&Sn.setContext(self),this.setAnimationLoop=function(e){yn=e,un.setAnimationLoop(e),e===null?Sn.stop():Sn.start()},un.addEventListener(`sessionstart`,bn),un.addEventListener(`sessionend`,xn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(D===!0)return;k!==null&&k.renderStart(e,t);let n=un.enabled===!0&&un.isPresenting===!0,r=T!==null&&(P===null||n)&&T.begin(E,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),un.enabled===!0&&un.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(un.cameraAutoUpdate===!0&&un.updateCamera(t),t=un.getCamera()),e.isScene===!0&&e.onBeforeRender(E,e,t,P),x=wt.get(e,w.length),x.init(t),x.state.textureUnits=gt.getTextureUnits(),w.push(x),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,hn,t.reversedDepth),it=this.localClippingEnabled,rt=Tt.init(this.clippingPlanes,it),b=Ct.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,un.enabled===!0&&un.isPresenting===!0){let e=E.xr.getDepthSensingMesh();e!==null&&Cn(e,t,-1/0,E.sortObjects)}Cn(e,t,0,E.sortObjects),b.finish(),k!==null&&k.updateLights(x.state.lightsArray),E.sortObjects===!0&&b.sort(Ce,we),(lt=un.enabled===!1||un.isPresenting===!1||un.hasDepthSensing()===!1)&&en.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&Tt.beginShadows();let i=x.state.shadowsArray;if(Et.render(i,e,t),rt===!0&&Tt.endShadows(),(r&&T.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Tn(n,r,e,i[t]);lt&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wn(b,e,n,n.viewport)}}else r.length>0&&Tn(n,r,e,t),lt&&en.render(e),wn(b,e,t)}P!==null&&ce===0&&(gt.updateMultisampleRenderTarget(P),gt.updateRenderTargetMipmap(P)),r&&T.end(E),e.isScene===!0&&e.onAfterRender(E,e,t),on.resetDefaultState(),le=-1,ue=null,w.pop(),w.length>0?(x=w[w.length-1],gt.setTextureUnits(x.state.textureUnits),rt===!0&&Tt.setGlobalState(E.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,k!==null&&k.renderEnd()},this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=ht.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ht.get(e.texture).__webglTexture=t,ht.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ht.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,re=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=ht.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,I.viewport(de),I.scissor(fe),I.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,ht.get(e.texture).__webglTexture,ht.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ht.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ht.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?ht.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(Te).multiplyScalar(Se).floor(),fe.copy(Ee).multiplyScalar(Se).floor(),pe=et;if(n!==0&&(r=M),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(de),I.scissor(fe),I.setScissorTest(pe),i){let r=ht.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=ht.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=ht.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}le=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ht.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{let e=P===null?null:ht.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ht.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=ir(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,an.convert(l),an.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:ht.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ht.get(e),r=ht.get(t),h=ht.get(n.__renderTarget),g=ht.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ht.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ht.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ht.has(e)){let n=ht.get(e),r=ht.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,N),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,te);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){ht.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){re=0,ce=0,P=null,I.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lr._getDrawingBufferColorSpace(e),t.unpackColorSpace=lr._getUnpackColorSpace()}},Y={droplet:0,foam:1,bubble:2,dust:3,glyph:4,rain:5,snow:6,ember:7,petal:8,spark:9},vv=`
attribute vec3 aP0;
attribute vec3 aV;
attribute vec4 aT;      // birth, life, size, type
attribute vec4 aC;      // rgb tint, seed
uniform float uTime, uWaterY, uLevel, uGravity;
uniform vec3 uColC;
uniform float uColR;
varying vec2 vUv;
varying vec4 vCol;
varying float vType, vAlpha, vViewZ, vGlyph;
float h(float n) { return fract(sin(n) * 43758.5453); }
void main() {
  float age = uTime - aT.x;
  float life = aT.y;
  float type = aT.w;
  vType = type;
  float k = clamp(age / life, 0.0, 1.0);
  vec3 p = aP0;
  vec3 v = aV;
  float size = aT.z;
  float alpha = 1.0;
  float seed = aC.w;
  vec2 stretch = vec2(1.0);
  if (type < 0.5) {                       // droplet: ballistic, gone when it meets the water
    p += v * age + vec3(0.0, -0.5 * uGravity, 0.0) * age * age;
    alpha = step(uWaterY - 0.001, p.y) * (1.0 - k);
    size *= 1.0 - 0.5 * k;
  } else if (type < 1.5) {                // foam: spreads and fades on the surface
    p += v * age; p.y = uWaterY + 0.0006;
    size *= 1.0 + k * 2.0; alpha = (1.0 - k) * 0.8;
  } else if (type < 2.5) {                // bubble: buoyant, wobbling, pops at the surface
    p += v * age + vec3(sin(age * 9.0 + seed * 30.0) * 0.0012, 0.012 * age + 0.003 * age * age, cos(age * 7.0 + seed * 20.0) * 0.0012);
    alpha = step(p.y, uWaterY) * (1.0 - k * 0.5);
    size *= 0.7 + 0.6 * k;
  } else if (type < 3.5 || (type > 3.5 && type < 4.5)) {  // dust & glyphs: slow drift in the lamp beam (looping)
    float tt = uTime * (0.006 + seed * 0.01);
    p += vec3(sin(tt * 3.1 + seed * 11.0), sin(tt * 2.3 + seed * 7.0) * 0.6 + fract(tt * 0.5 + seed) * 0.02, cos(tt * 2.7 + seed * 5.0)) * 0.03;
    alpha = 0.55 + 0.45 * sin(uTime * (0.5 + seed) + seed * 40.0);
    if (life < 1e4) alpha *= smoothstep(0.0, 0.15, k) * (1.0 - smoothstep(0.75, 1.0, k));
  } else if (type < 5.5) {                // rain: fast streaks
    p += v * age;
    alpha = step(uWaterY, p.y) * 0.55;
    stretch = vec2(0.25, 7.0);
  } else if (type < 6.5) {                // snow: slow fall with sway, melts into the sea
    p += v * age + vec3(sin(age * 1.3 + seed * 9.0), 0.0, cos(age * 1.1 + seed * 7.0)) * 0.006;
    alpha = step(uWaterY, p.y) * (1.0 - k);
  } else if (type < 7.5) {                // ember: rises, flickers
    p += v * age + vec3(sin(age * 3.0 + seed * 20.0), 0.0, cos(age * 2.5 + seed * 13.0)) * 0.004;
    alpha = (1.0 - k) * (0.6 + 0.4 * sin(age * 20.0 + seed * 50.0));
  } else if (type < 8.5) {                // petal: falls, then floats on the water drifting with the swirl
    p += v * min(age, 1.0);
    p.y = max(p.y - age * 0.02, uWaterY + 0.0008);
    float a = age * 0.08;
    vec2 d = p.xz - uColC.xz;
    p.xz = uColC.xz + mat2(cos(a), -sin(a), sin(a), cos(a)) * d;
    alpha = 1.0 - smoothstep(0.8, 1.0, k);
  } else {                                // spark: twinkling point of light
    p += v * age;
    alpha = (1.0 - k) * (0.5 + 0.5 * sin(age * 12.0 + seed * 60.0));
  }
  if (age < 0.0 || age > life) alpha = 0.0;
  vAlpha = alpha;
  vCol = vec4(aC.rgb, 1.0);
  vGlyph = floor(mod(seed * 97.0 + floor(uTime * (0.5 + seed)), 16.0));
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vViewZ = -mv.z;
  vec2 corner = position.xy;
  // rain stretches along its fall direction in view space
  if (type > 4.5 && type < 5.5) {
    vec3 vd = normalize((modelViewMatrix * vec4(v, 0.0)).xyz);
    vec2 dir = normalize(vd.xy + 1e-4);
    vec2 side = vec2(-dir.y, dir.x);
    mv.xy += (side * corner.x * stretch.x + dir * corner.y * stretch.y) * size;
  } else {
    mv.xy += corner * size * (alpha > 0.0 ? 1.0 : 0.0);
  }
  vUv = position.xy + 0.5;
  gl_Position = projectionMatrix * mv;
}`,yv=`
uniform sampler2D uDot, uGlyphs, uDepth, uPetal;
uniform vec2 uRes;
uniform mat4 uInvProj;
uniform vec3 uLampCol;
varying vec2 vUv;
varying vec4 vCol;
varying float vType, vAlpha, vViewZ, vGlyph;
void main() {
  if (vAlpha <= 0.001) discard;
  vec2 suv = gl_FragCoord.xy / uRes;
  float z = texture2D(uDepth, suv).x;
  vec4 vp = uInvProj * vec4(suv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
  float sceneZ = z >= 0.99999 ? 1e6 : -vp.z / vp.w;
  float soft = clamp((sceneZ - vViewZ) / 0.004, 0.0, 1.0);
  if (soft <= 0.0) discard;
  float m;
  vec3 col = vCol.rgb;
  if (vType > 3.5 && vType < 4.5) {
    m = texture2D(uGlyphs, vec2((vGlyph + vUv.x) / 16.0, vUv.y)).r;
  } else if (vType > 7.5 && vType < 8.5) {
    vec4 pt = texture2D(uPetal, vUv);
    m = pt.a; col *= pt.rgb;
  } else if (vType > 1.5 && vType < 2.5) {
    float r = length(vUv - 0.5) * 2.0;
    m = smoothstep(1.0, 0.85, r) * (0.25 + 0.75 * smoothstep(0.55, 0.95, r)) + smoothstep(0.35, 0.0, length(vUv - vec2(0.36, 0.64))) * 0.8;
  } else {
    m = texture2D(uDot, vUv).r;
  }
  float a = m * vAlpha * soft;
  if (a < 0.003) discard;
  gl_FragColor = vec4(col * a, a);
}`,bv=`
varying vec3 vN; varying vec3 vV; varying float vY; varying vec3 vW;
void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vY = uv.y; vW = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * mv; }`,xv=`
uniform float uTime, uI; uniform vec3 uCol; uniform sampler2D uDepth; uniform vec2 uRes; uniform mat4 uInvProj;
varying vec3 vN; varying vec3 vV; varying float vY; varying vec3 vW;
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
void main(){
  float edge = pow(abs(dot(normalize(vN), normalize(vV))), 2.2);
  float along = smoothstep(0.0, 0.25, 1.0 - vY) * smoothstep(1.0, 0.6, 1.0 - vY);
  float n = noise(vW.xz * 18.0 + vec2(uTime * 0.05, -uTime * 0.03)) * 0.6 + noise(vW.xy * 40.0 + uTime * 0.04) * 0.4;
  vec2 suv = gl_FragCoord.xy / uRes;
  float z = texture2D(uDepth, suv).x;
  vec4 vp = uInvProj * vec4(suv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
  float sceneZ = z >= 0.99999 ? 1e6 : -vp.z / vp.w;
  float myZ = 1.0 / gl_FragCoord.w;
  float soft = clamp((sceneZ - myZ) / 0.08, 0.0, 1.0);
  float a = edge * (0.35 + 0.65 * vY) * (0.55 + 0.45 * n) * uI * soft;
  gl_FragColor = vec4(uCol * a, a);
}`,Sv=class{constructor(e,t,n){this.scene=new aa,this.head=0,this.dirtyFrom=1/0,this.dirtyTo=-1,this.cap=e;let r=new sf(1,1);this.geo=new dm,this.geo.index=r.index,this.geo.setAttribute(`position`,r.getAttribute(`position`)),this.aP0=new fc(new Float32Array(e*3),3),this.aV=new fc(new Float32Array(e*3),3),this.aT=new fc(new Float32Array(e*4).fill(-1e5),4),this.aC=new fc(new Float32Array(e*4),4);for(let e of[this.aP0,this.aV,this.aT,this.aC])e.setUsage(mn);this.geo.setAttribute(`aP0`,this.aP0),this.geo.setAttribute(`aV`,this.aV),this.geo.setAttribute(`aT`,this.aT),this.geo.setAttribute(`aC`,this.aC),this.geo.instanceCount=e;let i={uTime:{value:0},uWaterY:{value:-10},uLevel:{value:0},uGravity:{value:.4},uColC:{value:new B},uColR:{value:.146},uDot:{value:n.dot},uGlyphs:{value:n.glyphs},uPetal:{value:n.petal},uDepth:{value:null},uRes:{value:new z(1,1)},uInvProj:{value:new H},uLampCol:{value:new W(`#ffb36b`)}};this.material=new bf({vertexShader:vv,fragmentShader:yv,uniforms:i,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205});let a=new K(this.geo,this.material);a.frustumCulled=!1,this.scene.add(a);let o=new dm;o.index=r.index,o.setAttribute(`position`,r.getAttribute(`position`));let s=new Float32Array(t*3),c=new Float32Array(t*3),l=new Float32Array(t*4),u=new Float32Array(t*4);for(let e=0;e<t;e++){s[e*3]=-.6+Math.random()*1.3,s[e*3+1]=.05+Math.random()*.6,s[e*3+2]=-.5+Math.random()*.75;let t=Math.random()<.18;l[e*4]=-Math.random()*100,l[e*4+1]=1e6,l[e*4+2]=t?.006+Math.random()*.004:.0014+Math.random()*.002,l[e*4+3]=t?4:3;let n=.7+Math.random()*.3;u[e*4]=+n,u[e*4+1]=.78*n,u[e*4+2]=.52*n,u[e*4+3]=Math.random()}o.setAttribute(`aP0`,new fc(s,3)),o.setAttribute(`aV`,new fc(c,3)),o.setAttribute(`aT`,new fc(l,4)),o.setAttribute(`aC`,new fc(u,4)),o.instanceCount=t,this.dust=new K(o,this.material),this.dust.frustumCulled=!1,this.scene.add(this.dust),this.beamMat=new bf({vertexShader:bv,fragmentShader:xv,transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uI:{value:0},uCol:{value:new W(`#ffb066`)},uDepth:{value:null},uRes:i.uRes,uInvProj:i.uInvProj}});let d=new q(.03,.42,1,48,1,!0);d.translate(0,-.5,0),this.beam=new K(d,this.beamMat),this.beam.frustumCulled=!1,this.scene.add(this.beam)}aimBeam(e,t){let n=t.clone().sub(e);this.beam.position.copy(e),this.beam.scale.set(1,n.length(),1),this.beam.quaternion.setFromUnitVectors(new B(0,-1,0),n.normalize())}emit(e,t,n,r,i,a,o,s=Math.random()){let c=this.head;this.head=(this.head+1)%this.cap,this.aP0.setXYZ(c,t.x,t.y,t.z),this.aV.setXYZ(c,n.x,n.y,n.z),this.aT.setXYZW(c,r,i,a,e),this.aC.setXYZW(c,o.r,o.g,o.b,s),this.dirtyFrom=Math.min(this.dirtyFrom,c),this.dirtyTo=Math.max(this.dirtyTo,c)}frame(e,t,n,r,i,a,o){let s=this.material.uniforms;if(s.uTime.value=i,s.uDepth.value=t,s.uRes.value.set(n,r),s.uInvProj.value.copy(e.projectionMatrixInverse),s.uWaterY.value=a,s.uColC.value.copy(o),this.beamMat.uniforms.uTime.value=i,this.beamMat.uniforms.uDepth.value=t,this.dirtyTo>=0){for(let e of[this.aP0,this.aV,this.aT,this.aC])e.clearUpdateRanges(),e.addUpdateRange(this.dirtyFrom*e.itemSize,(this.dirtyTo-this.dirtyFrom+1)*e.itemSize),e.needsUpdate=!0;this.dirtyFrom=1/0,this.dirtyTo=-1}}setDust(e){this.dust.visible=e}};function Cv(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function wv(e,t=256){let n=Cv(e),r=new Float32Array(t*t);for(let e=0;e<r.length;e++)r[e]=n();let i=(e,n)=>r[(n%t+t)%t*t+(e%t+t)%t];return(e,t)=>{let n=Math.floor(e),r=Math.floor(t),a=e-n,o=t-r,s=a*a*(3-2*a),c=o*o*(3-2*o),l=i(n,r),u=i(n+1,r),d=i(n,r+1),f=i(n+1,r+1);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}}function Tv(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function Ev(e,t=!0,n=!1){let r=new ml(e);return r.colorSpace=t?cn:``,r.anisotropy=8,n&&(r.wrapS=r.wrapT=S),r.needsUpdate=!0,r}function ey(e){let t=e.w??1024,n=e.h??512,[r,i]=Tv(t,n),[a,o]=Tv(t,n),s=i.createImageData(t,n),c=o.createImageData(t,n),l=wv(e.seed),u=wv(e.seed+7),d=wv(e.seed+13),f=e.rings??9;for(let r=0;r<n;r++)for(let i=0;i<t;i++){let a=i/t,o=r/n,p=l(a*6,o*3)*2.2+u(a*18,o*9)*.35,m=Math.sin((o*f+p)*Math.PI*2),h=d(a*3,o*140)*.6+d(a*9,o*300)*.4,g=u(a*220,o*900)>.82?.25:0,_=.5+.28*m+.32*(h-.5)-g;_=Math.min(1,Math.max(0,_));let v=(r*t+i)*4;s.data[v]=e.dark[0]+(e.light[0]-e.dark[0])*_,s.data[v+1]=e.dark[1]+(e.light[1]-e.dark[1])*_,s.data[v+2]=e.dark[2]+(e.light[2]-e.dark[2])*_,s.data[v+3]=255;let y=120+70*(h-.5)+g*200;c.data[v]=c.data[v+1]=c.data[v+2]=y,c.data[v+3]=255}return i.putImageData(s,0,0),o.putImageData(c,0,0),{map:Ev(r,!0,!0),roughnessMap:Ev(a,!1,!0)}}function ty(e=5){let[t,n]=Tv(1024,256),r=Cv(e),i=[`#4a1914`,`#2e1d14`,`#1f2a22`,`#1b2033`,`#3b2a17`,`#521f1b`,`#2a1a12`,`#263224`,`#3d1a22`,`#1d1b1a`];for(let e=0;e<16;e++){let t=e*64;n.fillStyle=i[Math.floor(r()*i.length)],n.fillRect(t,0,64,256);for(let e=0;e<260;e++)n.fillStyle=`rgba(${r()<.5?`0,0,0`:`255,220,180`},${.03+r()*.05})`,n.beginPath(),n.arc(t+r()*64,r()*256,1+r()*4,0,Math.PI*2),n.fill();let a=n.createLinearGradient(t,0,t+64,0);a.addColorStop(0,`rgba(0,0,0,0.55)`),a.addColorStop(.35,`rgba(255,230,200,0.10)`),a.addColorStop(.6,`rgba(0,0,0,0)`),a.addColorStop(1,`rgba(0,0,0,0.6)`),n.fillStyle=a,n.fillRect(t,0,64,256);let o=r()<.75?`#c9a35a`:`#9a8a70`,s=2+Math.floor(r()*4);n.strokeStyle=o,n.fillStyle=o;for(let e=0;e<s;e++){let i=14+e*228/Math.max(1,s-1);n.globalAlpha=.85,n.fillRect(t+3,i-2,58,3),r()<.6&&n.fillRect(t+3,i+4,58,1)}let c=60+r()*50;n.globalAlpha=.9,r()<.5&&(n.fillStyle=`#1a0f0a`,n.fillRect(t+8,c,48,44),n.fillStyle=o);for(let e=0;e<3;e++)n.fillRect(t+14+r()*6,c+10+e*10,32-r()*10,2);n.beginPath(),n.arc(t+32,196,6+r()*4,0,Math.PI*2),n.lineWidth=1.5,n.stroke(),n.globalAlpha=1}return{texture:Ev(t),tiles:16}}var ny=class{constructor(e=512){this.size=e;let[t,n]=Tv(e,e);this.canvas=t,this.ctx=n,this.texture=Ev(t)}draw(e,t,n=`#3f7a74`,r=`#e9d7a4`){let i=this.ctx,a=this.size,o=a/2;i.clearRect(0,0,a,a),i.fillStyle=n,i.beginPath(),i.arc(o,o,o,0,Math.PI*2),i.fill();let s=i.createRadialGradient(o*.8,o*.7,10,o,o,o);s.addColorStop(0,`rgba(255,255,255,0.10)`),s.addColorStop(1,`rgba(0,0,0,0.25)`),i.fillStyle=s,i.fill();let c=Cv(t+3);for(let e=0;e<900;e++)i.fillStyle=`rgba(255,255,255,${c()*.04})`,i.fillRect(c()*a,c()*a,1+c()*2,1);i.strokeStyle=r,i.fillStyle=r,i.globalAlpha=.85,i.lineWidth=2,i.beginPath(),i.arc(o,o,o-14,0,Math.PI*2),i.stroke(),i.lineWidth=1,i.beginPath(),i.arc(o,o,o-22,0,Math.PI*2),i.stroke(),i.textAlign=`center`,i.textBaseline=`middle`,i.font=`600 ${a*.07}px "Cormorant Garamond", serif`,this.arcText(`ENTRE  MARES`,o,o,o-52,-Math.PI/2,a*.012),i.font=`italic 500 ${a*.058}px "Cormorant Garamond", serif`,this.wrap(e,o,o+a*.17,a*.62,a*.064),i.font=`500 ${a*.035}px "Cormorant Garamond", serif`,i.fillText(`LADO A  ·  FAIXA ${String(t).padStart(2,`0`)}  ·  33⅓`,o,o-a*.17),i.fillText(`para Rebeca Teles`,o,o+a*.33),i.globalAlpha=1,i.fillStyle=`rgba(0,0,0,0.5)`,i.beginPath(),i.arc(o,o,a*.03,0,Math.PI*2),i.fill(),this.texture.needsUpdate=!0}arcText(e,t,n,r,i,a){let o=this.ctx,s=[...e].map(e=>o.measureText(e).width+a),c=i-s.reduce((e,t)=>e+t,0)/r/2;for(let i=0;i<e.length;i++){let a=s[i];o.save(),o.translate(t+Math.cos(c+a/r/2)*r,n+Math.sin(c+a/r/2)*r),o.rotate(c+a/r/2+Math.PI/2),o.fillText(e[i],0,0),o.restore(),c+=a/r}}wrap(e,t,n,r,i){let a=this.ctx,o=e.split(/\s+/),s=[],c=``;for(let e of o){let t=c?c+` `+e:e;a.measureText(t).width>r&&c?(s.push(c),c=e):c=t}c&&s.push(c);let l=n-(s.length-1)*i/2;s.slice(0,3).forEach((e,n)=>a.fillText(e,t,l+n*i))}};function ry(){let[e,t]=Tv(256,32);for(let e=0;e<256;e++){let n=128+Math.sin(e*.9)*110;t.fillStyle=`rgb(${n},${n},${n})`,t.fillRect(e,0,1,32)}return Ev(e,!1,!0)}var iy=Math.PI*2;function ay(e,t,n,r){e.strokeStyle=t,e.fillStyle=t,e.lineWidth=r,e.shadowColor=t,e.shadowBlur=n,e.lineCap=`round`,e.lineJoin=`round`}function oy(e,t,n=!1){e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),n&&e.closePath()}var sy={cruz(e,t,n,r){ay(e,r,t*.06,t*.035);let i=t/2;e.beginPath(),e.moveTo(i,t*.18),e.lineTo(i,t*.84),e.moveTo(i-t*.2,t*.36),e.lineTo(i+t*.2,t*.36),e.stroke(),e.globalAlpha=.25,e.lineWidth=t*.006;for(let n=0;n<24;n++){let r=n/24*iy;e.beginPath(),e.moveTo(i+Math.cos(r)*t*.12,t*.36+Math.sin(r)*t*.12),e.lineTo(i+Math.cos(r)*t*.46,t*.36+Math.sin(r)*t*.46),e.stroke()}},luz(e,t,n,r){ay(e,r,t*.04,t*.01);for(let r=0;r<9;r++){let r=t*(.15+n()*.7);e.globalAlpha=.25+n()*.4,e.lineWidth=t*(.01+n()*.04),e.beginPath(),e.moveTo(r,0),e.lineTo(r+t*(n()-.5)*.3,t),e.stroke()}},peixes(e,t,n,r){ay(e,r,t*.015,1);for(let r=0;r<70;r++){let r=n()*iy,i=t*(.12+n()*.3),a=t/2+Math.cos(r)*i,o=t/2+Math.sin(r)*i,s=t*(.015+n()*.02),c=r+Math.PI/2;e.globalAlpha=.4+n()*.5,e.beginPath(),e.ellipse(a,o,s,s*.35,c,0,iy),e.fill(),e.beginPath(),e.moveTo(a-Math.cos(c)*s,o-Math.sin(c)*s),e.lineTo(a-Math.cos(c)*s*1.7+Math.cos(c+1.2)*s*.5,o-Math.sin(c)*s*1.7+Math.sin(c+1.2)*s*.5),e.lineTo(a-Math.cos(c)*s*1.7+Math.cos(c-1.2)*s*.5,o-Math.sin(c)*s*1.7+Math.sin(c-1.2)*s*.5),e.fill()}},baleia(e,t,n,r){ay(e,r,t*.03,t*.012),e.globalAlpha=.85,e.beginPath(),e.moveTo(t*.12,t*.52),e.bezierCurveTo(t*.2,t*.3,t*.62,t*.28,t*.78,t*.45),e.bezierCurveTo(t*.84,t*.5,t*.88,t*.42,t*.94,t*.34),e.lineTo(t*.92,t*.5),e.lineTo(t*.97,t*.6),e.bezierCurveTo(t*.9,t*.56,t*.84,t*.56,t*.78,t*.58),e.bezierCurveTo(t*.6,t*.72,t*.24,t*.7,t*.12,t*.52),e.stroke(),e.globalAlpha=.35,e.fill(),e.globalAlpha=.9,e.beginPath(),e.arc(t*.22,t*.5,t*.01,0,iy),e.fill()},ossos(e,t,n,r){ay(e,r,t*.02,t*.014);for(let r=0;r<16;r++){let r=t*(.1+n()*.8),i=t*(.2+n()*.65),a=t*(.06+n()*.08),o=n()*Math.PI,s=Math.cos(o)*a,c=Math.sin(o)*a;e.globalAlpha=.5+n()*.4,e.beginPath(),e.moveTo(r-s,i-c),e.lineTo(r+s,i+c),e.stroke();for(let n of[-1,1])e.beginPath(),e.arc(r+s*n,i+c*n,t*.012,0,iy),e.fill()}},correntes(e,t,n,r){ay(e,r,t*.02,t*.012);for(let n of[.3,.7])for(let r=0;r<9;r++){let i=t*(.06+r*.105),a=t*.045,o=t*.06;e.globalAlpha=.75,e.beginPath(),r%2?e.ellipse(t*n,i,a*.35,o,0,0,iy):e.ellipse(t*n,i,a,o*.6,0,0,iy),e.stroke()}e.globalAlpha=1,e.lineWidth=t*.016,e.beginPath(),e.arc(t*.5,t*.5,t*.07,.6,iy-.6),e.stroke()},figueira(e,t,n,r){ay(e,r,t*.02,t*.018);let i=(r,a,o,s,c)=>{let l=r+Math.cos(o)*s,u=a+Math.sin(o)*s;e.lineWidth=Math.max(1,c*t*.006),e.beginPath(),e.moveTo(r,a),e.lineTo(l,u),e.stroke(),c<=0?(e.globalAlpha=.55,e.beginPath(),e.ellipse(l,u,t*.03,t*.02,o,0,iy),e.fill(),e.globalAlpha=.85):(i(l,u,o-.45-n()*.3,s*.72,c-1),i(l,u,o+.45+n()*.3,s*.72,c-1))};e.globalAlpha=.85,i(t*.5,t*.95,-Math.PI/2,t*.2,5)},flor(e,t,n,r){ay(e,r,t*.03,t*.01),e.globalAlpha=.45;for(let r=0;r<14;r++){let r=n()*iy,i=t*(.25+n()*.2),a=t/2+Math.cos(r)*i,o=t/2+Math.sin(r)*i;e.beginPath(),e.moveTo(a,o),e.lineTo(a+Math.cos(r+2.6)*t*.06,o+Math.sin(r+2.6)*t*.06),e.stroke(),e.beginPath(),e.moveTo(a,o),e.lineTo(a+Math.cos(r-2.6)*t*.05,o+Math.sin(r-2.6)*t*.05),e.stroke()}e.globalAlpha=.95;for(let n=0;n<6;n++){let r=n/6*iy;e.beginPath(),e.ellipse(t/2+Math.cos(r)*t*.07,t/2+Math.sin(r)*t*.07,t*.075,t*.03,r,0,iy),e.fill()}},chuva(e,t,n,r){ay(e,r,t*.01,t*.004);for(let r=0;r<160;r++){let r=n()*t,i=n()*t,a=t*(.03+n()*.06);e.globalAlpha=.2+n()*.5,e.beginPath(),e.moveTo(r,i),e.lineTo(r-a*.15,i+a),e.stroke()}},cisterna(e,t,n,r){ay(e,r,t*.02,t*.012);let i=t/2;e.globalAlpha=.8;for(let n=0;n<7;n++)e.beginPath(),e.arc(i,i,t*(.12+n*.05),0,iy),e.setLineDash([t*.05,t*.012]),e.stroke();e.setLineDash([]),e.lineWidth=t*.008,e.globalAlpha=1,oy(e,[[i,i-t*.45],[i+t*.03,i-t*.3],[i-t*.02,i-t*.18],[i+t*.04,i-t*.05]]),e.stroke()},nuvens(e,t,n,r){ay(e,r,t*.08,1);for(let r=0;r<12;r++)e.globalAlpha=.12+n()*.2,e.beginPath(),e.ellipse(t*n(),t*n(),t*(.12+n()*.15),t*(.05+n()*.06),0,0,iy),e.fill()},estrelas(e,t,n,r){ay(e,r,t*.02,t*.003);let i=[];for(let r=0;r<90;r++){let r=n()*t,a=n()*t,o=n();e.globalAlpha=.3+o*.7,e.beginPath(),e.arc(r,a,t*.002+o*t*.006,0,iy),e.fill(),o>.86&&i.push([r,a])}e.globalAlpha=.25,i.length>2&&(oy(e,i.slice(0,7)),e.stroke())},relogio(e,t,n,r){ay(e,r,t*.03,t*.012);let i=t/2,a=t*.36;e.globalAlpha=.85,e.beginPath(),e.arc(i,i,a,0,iy),e.stroke();for(let t=0;t<12;t++){let n=t/12*iy;e.beginPath(),e.moveTo(i+Math.cos(n)*a*.85,i+Math.sin(n)*a*.85),e.lineTo(i+Math.cos(n)*a*.97,i+Math.sin(n)*a*.97),e.stroke()}e.lineWidth=t*.016,e.beginPath(),e.moveTo(i,i),e.lineTo(i+a*.5,i-a*.2),e.stroke(),e.lineWidth=t*.008,e.beginPath(),e.moveTo(i,i),e.lineTo(i-a*.1,i-a*.82),e.stroke()},ampulheta(e,t,n,r){ay(e,r,t*.03,t*.012);let i=t/2;e.globalAlpha=.85,oy(e,[[i-t*.18,t*.16],[i+t*.18,t*.16],[i+t*.02,i],[i+t*.18,t*.84],[i-t*.18,t*.84],[i-t*.02,i]],!0),e.stroke(),e.globalAlpha=.6;for(let r=0;r<60;r++){let r=n();e.beginPath(),e.arc(i+(n()-.5)*t*.3*r,t*.84-r*t*.12,t*.004,0,iy),e.fill()}e.beginPath(),e.moveTo(i,i),e.lineTo(i,t*.78),e.stroke()},portas(e,t,n,r){ay(e,r,t*.025,t*.01);let i=t/2;e.globalAlpha=.85,e.strokeRect(i-t*.22,t*.26,t*.44,t*.62),e.beginPath(),e.moveTo(i,t*.26),e.lineTo(i,t*.88),e.stroke(),e.beginPath(),e.arc(i,t*.17,t*.07,Math.PI,iy),e.stroke(),e.lineWidth=t*.006,e.beginPath(),e.moveTo(i,t*.17),e.lineTo(i+t*.05,t*.12),e.stroke()},portasAbertas(e,t,n,r){ay(e,r,t*.05,t*.01);let i=t/2;e.globalAlpha=.85,e.strokeRect(i-t*.22,t*.26,t*.44,t*.62),e.globalAlpha=.5,e.fillRect(i-t*.14,t*.27,t*.28,t*.6),e.globalAlpha=.9,e.strokeRect(i-t*.22,t*.26,t*.08,t*.62),e.strokeRect(i+t*.14,t*.26,t*.08,t*.62)},espelho(e,t,n,r){ay(e,r,t*.025,t*.012);let i=n=>{let r=t/2+n*t*.02;e.beginPath(),e.moveTo(r,t*.15),e.bezierCurveTo(r+n*t*.16,t*.15,r+n*t*.2,t*.3,r+n*t*.17,t*.38),e.lineTo(r+n*t*.22,t*.46),e.lineTo(r+n*t*.17,t*.48),e.bezierCurveTo(r+n*t*.19,t*.56,r+n*t*.14,t*.6,r+n*t*.1,t*.62),e.lineTo(r+n*t*.12,t*.85),e.stroke()};e.globalAlpha=.85,i(-1),e.globalAlpha=.45,i(1)},coroas(e,t,n,r){ay(e,r,t*.02,t*.01);for(let r=0;r<5;r++){let r=t*(.15+n()*.7),i=t*(.2+n()*.6),a=t*(.08+n()*.06),o=(n()-.5)*1.2;e.save(),e.translate(r,i),e.rotate(o),e.globalAlpha=.4+n()*.5,oy(e,[[-a,a*.4],[-a,-a*.3],[-a*.5,a*.05],[0,-a*.5],[a*.5,a*.05],[a,-a*.3],[a,a*.4]],!0),e.stroke(),e.restore()}},livro(e,t,n,r){ay(e,r,t*.03,t*.01);let i=t/2;e.globalAlpha=.85,e.beginPath(),e.moveTo(i,t*.32),e.quadraticCurveTo(i-t*.15,t*.26,i-t*.32,t*.3),e.lineTo(i-t*.32,t*.68),e.quadraticCurveTo(i-t*.15,t*.64,i,t*.7),e.closePath(),e.stroke(),e.beginPath(),e.moveTo(i,t*.32),e.quadraticCurveTo(i+t*.15,t*.26,i+t*.32,t*.3),e.lineTo(i+t*.32,t*.68),e.quadraticCurveTo(i+t*.15,t*.64,i,t*.7),e.closePath(),e.stroke(),e.globalAlpha=.35,e.lineWidth=t*.004;for(let r=0;r<8;r++)for(let a of[-1,1]){let o=t*(.37+r*.035);e.beginPath(),e.moveTo(i+a*t*.04,o),e.lineTo(i+a*t*(.12+n()*.15),o-t*.01),e.stroke()}},lampada(e,t,n,r){ay(e,r,t*.12,t*.012);let i=t/2;e.globalAlpha=1,e.beginPath(),e.arc(i,t*.48,t*.05,0,iy),e.fill(),e.globalAlpha=.7,e.strokeRect(i-t*.1,t*.34,t*.2,t*.3),e.beginPath(),e.moveTo(i-t*.06,t*.34),e.lineTo(i,t*.26),e.lineTo(i+t*.06,t*.34),e.stroke(),e.beginPath(),e.arc(i,t*.24,t*.03,0,iy),e.stroke()},mochila(e,t,n,r){ay(e,r,t*.04,t*.012);let i=t/2;e.globalAlpha=.8,e.beginPath(),e.roundRect(i-t*.17,t*.3,t*.34,t*.46,t*.08),e.stroke(),e.beginPath(),e.arc(i,t*.3,t*.08,Math.PI,iy),e.stroke(),e.beginPath(),e.roundRect(i-t*.11,t*.5,t*.22,t*.16,t*.03),e.stroke(),e.shadowBlur=t*.15,e.globalAlpha=1,e.beginPath(),e.arc(i,t*.42,t*.03,0,iy),e.fill()},trem(e,t,n,r){ay(e,r,t*.03,t*.01),e.globalAlpha=.7,e.beginPath(),e.moveTo(0,t*.7),e.lineTo(t,t*.7),e.moveTo(0,t*.74),e.lineTo(t,t*.74),e.stroke();for(let r=0;r<3;r++){let i=t*(.08+r*.3);e.strokeRect(i,t*.5,t*.26,t*.18);for(let r=0;r<3;r++)e.globalAlpha=.4+n()*.5,e.fillRect(i+t*(.03+r*.075),t*.54,t*.05,t*.05);e.globalAlpha=.7}e.beginPath(),e.arc(t*.85,t*.3,t*.06,0,iy),e.stroke()},radio(e,t,n,r){ay(e,r,t*.02,t*.008);let i=t/2;e.globalAlpha=.85,oy(e,[[i-t*.12,t*.85],[i,t*.3],[i+t*.12,t*.85]]),e.stroke();for(let n=1;n<=5;n++)e.globalAlpha=.9-n*.15,e.beginPath(),e.arc(i,t*.3,t*.06*n,-Math.PI*.85,-Math.PI*.15),e.stroke()},brasa(e,t,n,r){ay(e,r,t*.08,t*.01);let i=t/2;e.globalAlpha=1,e.beginPath(),e.ellipse(i,t*.55,t*.08,t*.06,0,0,iy),e.fill(),e.globalAlpha=.6;for(let r=0;r<40;r++)e.beginPath(),e.arc(i+(n()-.5)*t*.4,t*(.15+n()*.4),t*(.003+n()*.006),0,iy),e.fill();e.globalAlpha=.55,e.lineWidth=t*.008,e.beginPath(),e.moveTo(i+t*.05,t*.52),e.lineTo(i+t*.38,t*.22),e.moveTo(i+t*.07,t*.58),e.lineTo(i+t*.4,t*.28),e.stroke()},cordeiro(e,t,n,r){ay(e,r,t*.03,t*.01);let i=t/2;e.globalAlpha=.8;for(let n=0;n<18;n++){let r=n/18*iy;e.beginPath(),e.arc(i+Math.cos(r)*t*.14,t*.5+Math.sin(r)*t*.08,t*.045,0,iy),e.stroke()}e.beginPath(),e.ellipse(i+t*.2,t*.42,t*.06,t*.045,-.3,0,iy),e.stroke();for(let n of[-.09,-.03,.05,.11])e.beginPath(),e.moveTo(i+t*n,t*.58),e.lineTo(i+t*n,t*.72),e.stroke();e.globalAlpha=.3,e.beginPath(),e.arc(i+t*.2,t*.42,t*.12,0,iy),e.stroke()},areia(e,t,n,r){ay(e,r,t*.02,t*.008);let i=t/2;e.globalAlpha=.75,oy(e,[[i-t*.18,t*.62],[i-t*.18,t*.42],[i,t*.28],[i+t*.18,t*.42],[i+t*.18,t*.62]]),e.stroke(),e.globalAlpha=.5;for(let r=0;r<120;r++){let r=i+(n()-.5)*t*.6,a=t*(.62+n()*.25);e.beginPath(),e.arc(r,a,t*.003,0,iy),e.fill()}},rocha(e,t,n,r){ay(e,r,t*.03,t*.012);let i=t/2;e.globalAlpha=.85,oy(e,[[i-t*.15,t*.6],[i-t*.15,t*.42],[i,t*.3],[i+t*.15,t*.42],[i+t*.15,t*.6]]),e.stroke(),oy(e,[[i-t*.35,t*.86],[i-t*.25,t*.62],[i+t*.28,t*.6],[i+t*.38,t*.86]],!0),e.globalAlpha=.4,e.fill()},po(e,t,n,r){ay(e,r,t*.01,1);for(let r=0;r<700;r++){let r=n()*iy*3,i=n()*t*.42;e.globalAlpha=.15+n()*.5,e.beginPath(),e.arc(t/2+Math.cos(r+i*.02)*i,t/2+Math.sin(r+i*.02)*i,t*(.001+n()*.004),0,iy),e.fill()}},veu(e,t,n,r){ay(e,r,t*.03,t*.006);let i=t/2;e.globalAlpha=.5;for(let n=0;n<18;n++){let r=t*(.08+n*.047),a=r<i?-1:1;e.beginPath(),e.moveTo(r,t*.05),e.quadraticCurveTo(r+a*t*.05*(n%3),t*.5,r+a*t*(.05+Math.abs(r-i)/t*.3),t*.95),e.stroke()}e.globalAlpha=1,e.lineWidth=t*.012;let a=t*.05,o=i;for(e.beginPath(),e.moveTo(o,a);a<t*.95;)a+=t*.05,o=i+(n()-.5)*t*.05,e.lineTo(o,a);e.stroke()},barco(e,t,n,r){ay(e,r,t*.025,t*.012);let i=t/2;e.globalAlpha=.85,e.beginPath(),e.moveTo(i-t*.25,t*.6),e.quadraticCurveTo(i,t*.72,i+t*.25,t*.6),e.closePath(),e.stroke(),e.beginPath(),e.moveTo(i,t*.62),e.lineTo(i,t*.22),e.lineTo(i+t*.16,t*.54),e.closePath(),e.stroke(),e.globalAlpha=.5;for(let n=0;n<4;n++){e.beginPath();for(let r=0;r<=40;r++){let i=r/40*t,a=t*(.74+n*.05)+Math.sin(r*.6+n)*t*.015;r?e.lineTo(i,a):e.moveTo(i,a)}e.stroke()}},coracao(e,t,n,r){ay(e,r,t*.05,t*.012);let i=t/2;e.globalAlpha=.85,e.beginPath(),e.moveTo(i,t*.72),e.bezierCurveTo(i-t*.38,t*.48,i-t*.18,t*.18,i,t*.36),e.bezierCurveTo(i+t*.18,t*.18,i+t*.38,t*.48,i,t*.72),e.stroke()},gotas(e,t,n,r){ay(e,r,t*.02,1);for(let r=0;r<26;r++){let r=t*n(),i=t*n(),a=t*(.012+n()*.02);e.globalAlpha=.4+n()*.5,e.beginPath(),e.moveTo(r,i-a*2),e.quadraticCurveTo(r+a,i,r,i+a),e.quadraticCurveTo(r-a,i,r,i-a*2),e.fill()}},sol(e,t,n,r){ay(e,r,t*.12,t*.01);let i=t/2;e.globalAlpha=.9,e.beginPath(),e.arc(i,t*.62,t*.12,Math.PI,iy),e.fill(),e.globalAlpha=.45;for(let n=0;n<13;n++){let r=Math.PI+n/12*Math.PI;e.beginPath(),e.moveTo(i+Math.cos(r)*t*.16,t*.62+Math.sin(r)*t*.16),e.lineTo(i+Math.cos(r)*t*.4,t*.62+Math.sin(r)*t*.4),e.stroke()}e.beginPath(),e.moveTo(0,t*.62),e.lineTo(t,t*.62),e.stroke()},monte(e,t,n,r){ay(e,r,t*.03,t*.01),e.globalAlpha=.8,oy(e,[[0,t*.8],[t*.3,t*.4],[t*.42,t*.5],[t*.6,t*.25],[t,t*.8]]),e.stroke(),e.globalAlpha=.25,e.fill()},onda(e,t,n,r){ay(e,r,t*.02,t*.01);for(let n=0;n<6;n++){e.globalAlpha=.25+n*.1,e.beginPath();for(let r=0;r<=60;r++){let i=r/60*t,a=t*(.25+n*.1)+Math.sin(r*.35+n*1.3)*t*.03*(1+n*.3);r?e.lineTo(i,a):e.moveTo(i,a)}e.stroke()}},vela(e,t,n,r){ay(e,r,t*.08,t*.01);for(let r=0;r<7;r++){let i=t*(.15+r*.12),a=t*(.12+n()*.15),o=t*.75;e.globalAlpha=.6,e.strokeRect(i-t*.02,o-a,t*.04,a),e.globalAlpha=1,e.beginPath(),e.ellipse(i,o-a-t*.03,t*.012,t*.028,0,0,iy),e.fill()}},cidade(e,t,n,r){ay(e,r,t*.02,t*.008);let i=0;for(e.globalAlpha=.7;i<t;){let r=t*(.05+n()*.08),a=t*(.15+n()*.4);e.strokeRect(i,t*.85-a,r,a);for(let o=0;o<6;o++)n()>.5&&(e.globalAlpha=.9,e.fillRect(i+r*.3,t*.85-a+o*t*.05+t*.02,r*.25,t*.02),e.globalAlpha=.7);i+=r+t*.01}}};Object.keys(sy);var cy=`// Entre Mares — the ocean that rises from the record.
// Drawn on the front faces of a bounding cylinder. Each fragment casts the camera ray into a
// vertical water column standing on the vinyl (radius uR, height uLevel above the record),
// finds the wavy surface or the side wall, refracts, absorbs, scatters and reflects. Below the
// record the column opens into a virtual deep ocean (uPortal) with parallax silhouette layers.

uniform sampler2D uSceneColor;
uniform sampler2D uSceneDepth;
uniform sampler2D uSkyTex;    // per-track sky (equirect, upper hemisphere)
uniform sampler2D uDeepTex;   // 2x2 atlas of deep layers (rgb + alpha)
uniform vec2 uRes;
uniform mat4 uInvProj;
uniform mat4 uViewProj;
uniform vec3 uCamPos;
uniform vec3 uCenter;
uniform float uR, uLevel, uRise, uPortal, uTime, uIslandR;
uniform float uWaveAmp, uWaveFreq, uChop, uWaveSpeed, uSwirl, uMirror;
uniform float uRain, uBio, uFoamAmt, uCaustics, uShafts, uSkyMix, uFlash, uScarlet;
uniform vec4 uSwimA;          // head.xz, feet.xz (column-local)
uniform vec4 uSwimB;          // theta, path radius, kick, speed
uniform vec4 uRipples[16];    // x, z, start time, amplitude
uniform vec3 uLampPos, uLampCol, uTvPos, uTvCol;
uniform vec3 uDeep, uShallow, uFoam, uAbyss, uScatter, uBioCol;
uniform vec3 uAbsorb;
uniform vec4 uLayers[4];      // depth below record, scale, opacity, spin speed
uniform vec3 uLayerTint[4];
uniform float uBass, uHigh, uEnergy;

varying vec3 vWorld;

#ifndef WATER_STEPS
#define WATER_STEPS 12
#endif
#ifndef SHAFT_STEPS
#define SHAFT_STEPS 5
#endif

const float IOR = 1.333;

float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 hash22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }

// pow(x, 2.0) with x < 0 is NaN on Apple GPUs (Metal), while desktop drivers fold it to x*x: square by hand
float sqf(float x) { return x * x; }

// ---------------------------------------------------------------- surface height
float seaOctave(vec2 uv, float choppy) {
  uv += vnoise(uv);
  vec2 wv = 1.0 - abs(sin(uv));
  vec2 swv = abs(cos(uv));
  wv = mix(wv, swv, wv);
  return pow(max(1.0 - pow(clamp(wv.x * wv.y, 0.0, 1.0), 0.65), 0.0), choppy);
}
const mat2 OCT = mat2(1.6, 1.2, -1.2, 1.6);
float waves(vec2 p, int oct) {
  // the surface turns slowly with the record
  float a = uTime * uSwirl;
  p = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
  vec2 uv = p * uWaveFreq; uv.x *= 0.75;
  float amp = 1.0, ch = uChop, h = 0.0, w = 0.0;
  float t = uTime * uWaveSpeed;
  for (int i = 0; i < 4; i++) {
    if (i >= oct) break;
    float d = seaOctave(uv + t, ch) + seaOctave(uv - t, ch);
    h += d * amp; w += amp * 2.0;
    uv *= OCT; amp *= 0.24; ch = mix(ch, 1.0, 0.2);
  }
  return h / w * 2.0 - 1.0;
}
float distSeg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }

// swimmer wake along her circular path: V ridges (Kelvin angle) + turbulence
float wake(vec2 p, out float foam) {
  float r = length(p), th = atan(p.y, p.x);
  float behind = mod(th - uSwimB.x, 6.2831853);           // she swims with decreasing theta
  float s = behind * uSwimB.y;                              // arc length behind her
  float y = r - uSwimB.y;
  float spread = 0.0045 + s * 0.354;
  float ridge = exp(-sqf((abs(y) - s * 0.354) / (0.0025 + s * 0.02))) * exp(-s * 6.0);
  float core = exp(-sqf(y / (0.004 + s * 0.12))) * exp(-s * 9.0);
  foam = core * (0.6 + 0.4 * vnoise(p * 900.0 + uTime * 3.0)) * smoothstep(0.0, 0.01, s) + ridge * 0.35;
  foam *= uSwimB.w;
  return (ridge * 0.6 + core * 0.4 * sin(s * 420.0 - uTime * 9.0)) * 0.0011 * uSwimB.w * step(spread, 0.3);
}

float ripples(vec2 p, out float foam) {
  float h = 0.0; foam = 0.0;
  for (int i = 0; i < 16; i++) {
    vec4 rp = uRipples[i];
    float age = uTime - rp.z;
    if (age < 0.0 || age > 3.2 || rp.w <= 0.0) continue;
    float d = length(p - rp.xy);
    float rf = age * 0.075 + 0.002;
    float x = (d - rf) / 0.009;
    float env = exp(-x * x) * exp(-age * 1.5) / sqrt(rf * 60.0 + 1.0);
    h += rp.w * env * cos((d - rf) * 520.0);
    foam += rp.w * exp(-d * d / 0.00004) * exp(-age * 3.0) * 900.0;
  }
  return h;
}

float rainDrops(vec2 p) {
  float h = 0.0;
  for (int k = 0; k < 2; k++) {
    vec2 q = p * (55.0 + float(k) * 23.0) + float(k) * 7.3;
    vec2 cell = floor(q);
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec2 c = cell + vec2(i, j);
      vec2 o = hash22(c);
      float t0 = fract(uTime * (0.55 + o.x * 0.5) + o.y);
      float d = length(q - c - o);
      float rf = t0 * 1.6;
      h += exp(-sqf((d - rf) * 7.0)) * (1.0 - t0) * sin((d - rf) * 30.0);
    }
  }
  return h * 0.00022 * uRain;
}

float H(vec2 p, int oct) {
  float r = length(p);
  // waves never deeper than the water itself (the thin film right after the record liquefies)
  float amp = uWaveAmp * (1.0 - uMirror * 0.92) * clamp(uLevel / (uWaveAmp * 1.6 + 0.0001), 0.0, 1.0);
  float h = uLevel + amp * waves(p, oct);
  // meniscus where the column meets the air
  h += 0.0012 * smoothstep(uR - 0.01, uR, r) * uRise;
  // the rising column churns
  h += (1.0 - smoothstep(0.6, 1.0, uRise)) * clamp(uLevel / 0.008, 0.0, 1.0) * 0.003 * sin(r * 180.0 - uTime * 6.0);
  return h;
}
float Hfull(vec2 p, out float foamOut) {
  float fw, fr;
  float h = H(p, 4) + wake(p, fw) + ripples(p, fr) + rainDrops(p);
  // bow wave around her body
  float db = distSeg(p, uSwimA.xy, uSwimA.zw);
  h += 0.0007 * exp(-sqf((db - 0.0095) / 0.0025)) * uSwimB.w;
  foamOut = fw + fr + exp(-sqf((db - 0.0095) / 0.0018)) * 0.3 * uSwimB.w + 0.6 * uSwimB.z * exp(-dot(p - uSwimA.zw, p - uSwimA.zw) / 0.00003);
  return h;
}

// ---------------------------------------------------------------- lighting helpers
float caustic(vec2 p, float t) {
  // the classic tileable caustic expects coordinates around -250 (its 1/length terms blow up near 0)
  vec2 q = mod(p * 60.0, 6.2831853) - 250.0;
  vec2 i = q;
  float c = 1.0, inten = 0.005;
  for (int n = 0; n < 4; n++) {
    float tt = t * (1.0 - (3.5 / float(n + 1)));
    i = q + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0 / length(vec2(q.x / (sin(i.x + tt) / inten), q.y / (cos(i.y + tt) / inten)));
  }
  c /= 4.0;
  c = 1.17 - pow(max(c, 0.0), 1.4);
  return clamp(pow(abs(c), 8.0), 0.0, 2.0);
}

vec3 sky(vec3 d) {
  float u = atan(d.z, d.x) / 6.2831853 + 0.5 + uTime * 0.002;
  float v = clamp(asin(clamp(d.y, 0.0, 1.0)) / 1.5707963, 0.0, 1.0);
  vec4 s = texture2D(uSkyTex, vec2(u, v));
  vec3 c = s.rgb;
  // twinkle: the brightest pixels of the sky texture are its stars
  float star = smoothstep(0.62, 0.95, max(c.r, max(c.g, c.b)));
  float tw = 0.55 + 0.45 * sin(uTime * 3.0 + hash12(floor(vec2(u, v) * 400.0)) * 40.0);
  c += c * star * (tw - 0.6) * (1.0 + uHigh * 1.5);
  c += vec3(0.7, 0.75, 1.0) * uFlash * 2.5 * (0.5 + 0.5 * v);
  return c;
}
vec3 room(vec3 d) {
  // what a dark study reflects: warm floor bounce, black ceiling
  return mix(vec3(0.018, 0.011, 0.007), vec3(0.004, 0.003, 0.003), smoothstep(-0.2, 0.6, d.y));
}
vec3 glint(vec3 p, vec3 n, vec3 rd, vec3 lpos, vec3 lcol, float sharp, float k) {
  vec3 L = normalize(lpos - p);
  vec3 h = normalize(L - rd);
  float nh = max(dot(n, h), 0.0);
  float d2 = distance(lpos, p);
  return lcol * (pow(nh, sharp) * k + pow(nh, sharp * 0.08) * k * 0.02) / (1.0 + d2 * d2 * 4.0);
}

float sceneDist(vec2 uv) {
  float z = texture2D(uSceneDepth, uv).x;
  if (z >= 0.99999) return 1e6;
  vec4 v = uInvProj * vec4(uv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
  return length(v.xyz / v.w);
}
vec2 project(vec3 w) { vec4 c = uViewProj * vec4(w, 1.0); return clamp(c.xy / c.w * 0.5 + 0.5, vec2(0.001), vec2(0.999)); }

// ---------------------------------------------------------------- the deep below the record
vec3 abyss(vec3 b, vec3 rd) {
  // b: point on the record plane (local), rd: refracted direction going down
  float down = max(-rd.y, 0.05);
  vec3 col = mix(uDeep, uAbyss, smoothstep(0.1, 0.9, 1.0 - down));
  col = mix(col, uAbyss * 0.5, 0.4);
  // cylinder wall of the well: where the ray leaves the disc footprint below the record
  float a = dot(rd.xz, rd.xz), bb = 2.0 * dot(b.xz, rd.xz), c = dot(b.xz, b.xz) - uR * uR;
  float tw = (-bb + sqrt(max(bb * bb - 4.0 * a * c, 0.0))) / (2.0 * max(a, 1e-5));
  float wallDepth = tw * down;
  // silhouettes and lights on parallax layers, far to near
  for (int k = 3; k >= 0; k--) {
    vec4 L = uLayers[k];
    if (L.z <= 0.001) continue;
    float t = L.x / down;
    vec3 q = b + rd * t;
    if (t > tw) continue;
    float sp = uTime * L.w;
    vec2 xy = mat2(cos(sp), -sin(sp), sin(sp), cos(sp)) * q.xz / (uR * L.y);
    vec2 uv = xy * 0.5 + 0.5;
    if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) continue;
    vec2 tile = vec2(mod(float(k), 2.0), floor(float(k) / 2.0)) * 0.5;
    vec4 s = texture2D(uDeepTex, tile + uv * 0.5);
    float fog = exp(-L.x * 7.0);
    col = mix(col, s.rgb * uLayerTint[k] * fog + uAbyss * (1.0 - fog), s.a * L.z);
  }
  // light shafts falling into the well
  float sh = fbm(b.xz * 40.0 + rd.xz * 3.0 + vec2(uTime * 0.05, 0.0));
  col += uScatter * pow(max(sh, 0.0), 3.0) * 0.6 * uShafts * (0.6 + 0.4 * down);
  // bioluminescent motes drifting in the deep
  if (uBio > 0.0) {
    for (int k = 0; k < 3; k++) {
      float dk = 0.02 + float(k) * 0.05;
      vec3 q = b + rd * (dk / down);
      vec2 g = q.xz * (120.0 - float(k) * 30.0) + vec2(0.0, uTime * 0.2);
      vec2 id = floor(g), f = fract(g) - 0.5;
      vec2 o = hash22(id) - 0.5;
      float m = smoothstep(0.08, 0.0, length(f - o * 0.6)) * step(0.82, hash12(id + 3.1));
      col += uBioCol * m * uBio * (0.6 + 0.4 * sin(uTime * 2.0 + hash12(id) * 20.0)) * exp(-dk * 6.0);
    }
  }
  // the well wall fades into black
  col *= smoothstep(0.35, 0.02, wallDepth) * 0.85 + 0.15;
  return col;
}

void main() {
  vec2 suv = gl_FragCoord.xy / uRes;
  vec3 rd = normalize(vWorld - uCamPos);
  vec3 o = uCamPos - uCenter;

  // ray vs vertical cylinder
  float a = dot(rd.xz, rd.xz), b = 2.0 * dot(o.xz, rd.xz), c = dot(o.xz, o.xz) - uR * uR;
  float disc = b * b - 4.0 * a * c;
  if (disc < 0.0 || uRise <= 0.0005) discard;
  float sq = sqrt(disc);
  float t0 = (-b - sq) / (2.0 * a), t1 = (-b + sq) / (2.0 * a);
  float amp = uWaveAmp * 1.4 + 0.004;
  float topY = uLevel + amp;
  float tTop = rd.y < 0.0 ? (topY - o.y) / rd.y : 1e6;
  float tBot = rd.y < 0.0 ? (0.0 - o.y) / rd.y : 1e6;
  float tStart = max(t0, o.y > topY ? tTop : 0.0);
  float tEnd = min(t1, tBot);
  if (tStart > tEnd) discard;

  float tScene = sceneDist(suv);

  // find the entry: side wall or wave surface
  float tHit = -1.0; bool wall = false;
  vec3 p0 = o + rd * t0;
  if (t0 >= tStart - 1e-5 && p0.y > 0.0 && p0.y < H(p0.xz, 2)) { tHit = t0; wall = true; }
  else {
    float dt = (tEnd - tStart) / float(WATER_STEPS);
    float tp = tStart, dp = 1.0;
    for (int i = 0; i <= WATER_STEPS; i++) {
      float tt = tStart + dt * float(i);
      vec3 p = o + rd * tt;
      float d = p.y - H(p.xz, 2);
      if (d < 0.0) {
        // bisection refine between tp and tt
        float lo = tp, hi = tt;
        for (int k = 0; k < 4; k++) { float m = 0.5 * (lo + hi); vec3 pm = o + rd * m; if (pm.y - H(pm.xz, 2) < 0.0) hi = m; else lo = m; }
        tHit = hi; break;
      }
      tp = tt; dp = d;
    }
  }
  if (tHit < 0.0) discard;
  if (tScene < tHit - 0.0002) discard;           // something stands in front of the water

  vec3 P = o + rd * tHit;
  if (length(P.xz) < uIslandR) discard;          // the label island stays dry
  vec3 Pw = P + uCenter;
  float foam = 0.0;
  vec3 n;
  if (wall) {
    n = normalize(vec3(P.x, 0.0, P.z));
    vec3 tng = normalize(vec3(-P.z, 0.0, P.x));
    float wv = sin(P.y * 300.0 - uTime * 2.0 + atan(P.z, P.x) * 8.0) * 0.06 + (vnoise(vec2(atan(P.z, P.x) * 30.0, P.y * 200.0 - uTime)) - 0.5) * 0.12;
    n = normalize(n + tng * wv + vec3(0.0, wv * 0.5, 0.0));
    float hw = H(P.xz, 2);
    foam += smoothstep(0.004, 0.0, hw - P.y) * 0.8;               // bright meniscus line on top
  } else {
    float e = 0.0012, f0, f1, f2;
    float h0 = Hfull(P.xz, f0);
    float hx = Hfull(P.xz + vec2(e, 0.0), f1);
    float hz = Hfull(P.xz + vec2(0.0, e), f2);
    n = normalize(vec3(-(hx - h0) / e, 1.0, -(hz - h0) / e));
    n = normalize(mix(n, vec3(0.0, 1.0, 0.0), uMirror * 0.85));
    float crest = clamp((h0 - uLevel) / max(uWaveAmp, 1e-4), 0.0, 1.0);
    foam += f0 + smoothstep(0.55, 1.0, crest) * uFoamAmt * (0.5 + 0.5 * fbm(P.xz * 300.0 + uTime));
    foam += smoothstep(uR - 0.005, uR, length(P.xz)) * 0.9;     // rim foam
  }
  foam = clamp(foam * (0.55 + 0.45 * fbm(P.xz * 520.0 + vec2(uTime * 0.6, -uTime * 0.4))), 0.0, 1.0);

  // ---------------- transmission
  vec3 rr = refract(rd, n, 1.0 / IOR);
  if (dot(rr, rr) < 0.01) rr = reflect(rd, n);
  float exitOrig = tEnd;                                       // unrefracted exit (wall or record)
  float tOpaque = min(tScene, exitOrig + 1e3);
  bool seesRecord = abs(tScene - tBot) < 0.003 && tBot <= t1 + 1e-4;
  bool seesThrough = tScene > exitOrig + 0.002;               // ray leaves the column through the far wall
  float thick = clamp(min(tScene, exitOrig) - tHit, 0.0, 0.6);
  // refracted path: where does it reach the record / wall?
  float tb = rr.y < 0.0 ? -P.y / rr.y : 1e6;
  float a2 = dot(rr.xz, rr.xz), b2 = 2.0 * dot(P.xz, rr.xz), c2 = dot(P.xz, P.xz) - uR * uR;
  float tw = (-b2 + sqrt(max(b2 * b2 - 4.0 * a2 * c2, 0.0))) / (2.0 * max(a2, 1e-6));
  float tx = min(tb, tw);
  vec3 endP = P + rr * min(tx, max(thick, 0.002));
  vec2 ruv = project(endP + uCenter);
  if (sceneDist(ruv) < tHit - 0.002) ruv = suv;               // do not refract what is in front
  vec3 bg = texture2D(uSceneColor, ruv).rgb;
  vec3 T = exp(-uAbsorb * thick);
  vec3 trans;
  if (seesRecord && tb <= tw) {
    vec3 B = P + rr * tb;
    if (length(B.xz) < uIslandR * 1.05) B.xz = normalize(B.xz + 1e-5) * uIslandR * 1.05;
    float cst = caustic(B.xz + vec2(uTime * 0.004), uTime * 0.6) * uCaustics;
    vec3 vinylSeen = bg * (1.0 + cst * 2.2 * uLampCol) * T;
    vec3 deep = abyss(B, rr) * (0.55 + 0.45 * T);
    trans = mix(vinylSeen, deep, uPortal);
  } else {
    // an object inside the water (her body, the tonearm) or the room behind the column
    float cst = caustic(endP.xz + vec2(0.0, uTime * 0.003), uTime * 0.6) * uCaustics * (seesThrough ? 0.2 : 1.0);
    trans = bg * T * (1.0 + cst * 1.6 * uLampCol);
  }
  // in-scattering + light shafts inside the column
  vec3 inscatter = uShallow * (1.0 - exp(-thick * 9.0)) * 0.3;
  {
    float acc = 0.0;
    for (int i = 0; i < SHAFT_STEPS; i++) {
      float tt = tHit + thick * (float(i) + 0.5) / float(SHAFT_STEPS);
      vec3 q = o + rd * tt;
      vec2 lp = q.xz - normalize(uLampPos.xz - uCenter.xz) * (uLevel - q.y) * 0.8;
      float sh = fbm(lp * 70.0 + vec2(uTime * 0.07, uTime * 0.03));
      acc += pow(max(sh, 0.0), 4.0) * exp(-(tt - tHit) * 6.0);
    }
    inscatter += uLampCol * uScatter * acc / float(SHAFT_STEPS) * 3.0 * uShafts;
  }
  trans += inscatter * (1.0 + uBass * 0.25);
  // scarlet to white (Isaías 1:18): tint of the body of water
  trans = mix(trans, trans * vec3(1.6, 0.25, 0.2) + vec3(0.12, 0.0, 0.0), uScarlet);

  // ---------------- reflection
  vec3 refl = reflect(rd, n);
  float F = 0.02 + 0.98 * pow(1.0 - clamp(dot(-rd, n), 0.0, 1.0), 5.0);
  F = mix(F, 0.6, uMirror * 0.6);
  vec3 rc = mix(room(refl), sky(refl), uSkyMix);
  // the mirror reflects the room for real: sample the scene along the reflected ray
  vec3 rp = Pw + refl * 0.25;
  rc = mix(rc, texture2D(uSceneColor, project(rp)).rgb, 0.35 * (1.0 - uSkyMix) + uMirror * 0.3);
  vec3 spec = glint(Pw, n, rd, uLampPos, uLampCol, 1400.0, 3.5) + glint(Pw, n, rd, uTvPos, uTvCol, 600.0, 0.5);
  // sparkle: tiny sharp glints that dance with the highs
  spec *= 1.0 + uHigh * 1.2;
  vec3 col = mix(trans, rc, F) + spec;
  // subsurface light through thin crests
  if (!wall) col += uShallow * uLampCol * pow(clamp((P.y - uLevel) / max(uWaveAmp, 1e-4), 0.0, 1.0), 2.0) * 0.12;
  // bioluminescent foam
  vec3 foamCol = uFoam * (0.35 + 0.65 * max(dot(n, normalize(uLampPos - Pw)), 0.0)) * (0.6 + uLampCol * 0.5);
  foamCol += uBioCol * uBio * 1.5;
  col = mix(col, foamCol, foam * 0.85);
  // the side wall: fresnel edge glow + caustic ribbons of the light crossing the column
  if (wall) {
    float rib = caustic(vec2(atan(P.z, P.x) * uR, P.y * 0.6) + 0.3, uTime * 0.5) * uCaustics;
    col += uLampCol * uShallow * rib * 0.6;
    col += uShallow * 0.06 * sqf(1.0 - abs(dot(rd, n)));
  }
  // fade the column in while it rises out of the record
  float alpha = smoothstep(0.0, 0.04, uRise);
  vec3 base = texture2D(uSceneColor, suv).rgb;
  col = clamp(col, 0.0, 24.0);
  if (any(isnan(col))) col = base;               // never let a bad sample poison the bloom
  gl_FragColor = vec4(mix(base, col, alpha), 1.0);
}
`,ly=`
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,uy={R:.146,H:.072,islandR:.05},dy=class{constructor(e){this.scene=new aa,this.skyCanvas=document.createElement(`canvas`),this.deepCanvas=document.createElement(`canvas`),this.ripples=[],this.rippleIdx=0,this.center=new B,this.skyCanvas.width=1024,this.skyCanvas.height=256,this.deepCanvas.width=1024,this.deepCanvas.height=1024,this.skyTex=new ml(this.skyCanvas),this.skyTex.colorSpace=cn,this.skyTex.wrapS=S,this.deepTex=new ml(this.deepCanvas),this.deepTex.colorSpace=cn;for(let e=0;e<16;e++)this.ripples.push(new br(0,0,-100,0));let t=e=>new W(e);this.material=new bf({vertexShader:ly,fragmentShader:cy,defines:{WATER_STEPS:e.waterSteps,SHAFT_STEPS:e.shafts},depthTest:!1,depthWrite:!1,transparent:!1,uniforms:{uSceneColor:{value:null},uSceneDepth:{value:null},uSkyTex:{value:this.skyTex},uDeepTex:{value:this.deepTex},uRes:{value:new z(1,1)},uInvProj:{value:new H},uViewProj:{value:new H},uCamPos:{value:new B},uCenter:{value:this.center},uR:{value:uy.R},uLevel:{value:0},uRise:{value:0},uPortal:{value:0},uTime:{value:0},uIslandR:{value:uy.islandR},uWaveAmp:{value:.0035},uWaveFreq:{value:26},uChop:{value:3.2},uWaveSpeed:{value:.55},uSwirl:{value:.12},uMirror:{value:0},uRain:{value:0},uBio:{value:0},uFoamAmt:{value:.6},uCaustics:{value:1},uShafts:{value:1},uSkyMix:{value:.55},uFlash:{value:0},uScarlet:{value:0},uSwimA:{value:new br},uSwimB:{value:new br(0,.098,0,0)},uRipples:{value:this.ripples},uLampPos:{value:new B},uLampCol:{value:t(`#ffb36b`).multiplyScalar(1.2)},uTvPos:{value:new B},uTvCol:{value:t(`#7fa0ff`).multiplyScalar(.3)},uDeep:{value:t(`#05303a`)},uShallow:{value:t(`#1b6a70`)},uFoam:{value:t(`#e9f1ee`)},uAbyss:{value:t(`#020a12`)},uScatter:{value:t(`#3fa3a0`)},uBioCol:{value:t(`#5ff2e0`)},uAbsorb:{value:new B(22,7.5,5)},uLayers:{value:[new br,new br,new br,new br]},uLayerTint:{value:[t(`#ffffff`),t(`#ffffff`),t(`#ffffff`),t(`#ffffff`)]},uBass:{value:0},uHigh:{value:0},uEnergy:{value:0}}});let n=new q(uy.R*1.03,uy.R*1.03,1,96,1,!1);n.translate(0,.5,0),this.mesh=new K(n,this.material),this.mesh.frustumCulled=!1,this.scene.add(this.mesh);let r=new Cf({color:461066,roughness:.22,clearcoat:1,clearcoatRoughness:.1});this.island=new K(new q(uy.islandR,uy.islandR*1.02,1,96,1,!0),r),this.island.castShadow=!0}setQuality(e){this.material.defines.WATER_STEPS=e.waterSteps,this.material.defines.SHAFT_STEPS=e.shafts,this.material.needsUpdate=!0}place(e){this.center.copy(e),this.mesh.position.copy(e)}heightAt(e,t,n=2){let r=this.material.uniforms,i=r.uWaveAmp.value,a=r.uLevel.value;return a+i*(1-r.uMirror.value*.92)*Math.min(1,Math.max(0,a/(i*1.6+1e-4)))*function(e,t,n,r,i,a,o,s){let c=n*o,l=Math.cos(c),u=Math.sin(c),d=(l*e+u*t)*r*.75,f=(-u*e+l*t)*r,p=1,m=i,h=0,g=0,_=n*a;for(let e=0;e<s;e++){let e=my(d+_,f+_,m)+my(d-_,f-_,m);h+=e*p,g+=p*2;let t=1.6*d-1.2*f,n=1.2*d+1.6*f;d=t,f=n,p*=.24,m+=(1-m)*.2}return h/g*2-1}(e,t,r.uTime.value,r.uWaveFreq.value,r.uChop.value,r.uWaveSpeed.value,r.uSwirl.value,n)}ripple(e,t,n,r=.0012){this.ripples[this.rippleIdx].set(e,t,n,r),this.rippleIdx=(this.rippleIdx+1)%this.ripples.length}frame(e,t,n,r,i,a){let o=this.material.uniforms;o.uSceneColor.value=t,o.uSceneDepth.value=n,o.uRes.value.set(r,i),o.uInvProj.value.copy(e.projectionMatrixInverse),o.uViewProj.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),o.uCamPos.value.setFromMatrixPosition(e.matrixWorld),o.uTime.value=a;let s=o.uLevel.value;this.mesh.scale.set(1,Math.max(.002,s+o.uWaveAmp.value*1.4+.006),1),this.mesh.visible=o.uRise.value>5e-4}get uniforms(){return this.material.uniforms}},fy=e=>e-Math.floor(e);function py(e,t){let n=fy(e*.1031),r=fy(t*.1031),i=n,a=n*(r+33.33)+r*(i+33.33)+i*(n+33.33);return n+=a,r+=a,i+=a,fy((n+r)*i)}function my(e,t,n){let r=function(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=py(n,r),l=py(n+1,r),u=py(n,r+1),d=py(n+1,r+1);return c+(l-c)*o+(u+(d-u)*o-(c+(l-c)*o))*s}(e,t);e+=r,t+=r;let i=1-Math.abs(Math.sin(e)),a=1-Math.abs(Math.sin(t)),o=Math.abs(Math.cos(e)),s=Math.abs(Math.cos(t));return i+=(o-i)*i,a+=(s-a)*a,(1-(i*a)**.65)**n}var hy=e=>new W(e),gy={calma:{rain:0,type:null,rate:0,color:`#ffffff`},chuva:{rain:.65,type:Y.rain,rate:90,color:`#bcd4e6`},tempestade:{rain:1,type:Y.rain,rate:160,color:`#c6d6ea`,flash:!0},neve:{rain:0,type:Y.snow,rate:26,color:`#f4f8ff`},brasas:{rain:0,type:Y.ember,rate:22,color:`#ff8a3a`},petalas:{rain:0,type:Y.petal,rate:5,color:`#ffe3ec`},nevoa:{rain:0,type:Y.dust,rate:8,color:`#b9c7c9`},poeira:{rain:0,type:Y.dust,rate:14,color:`#e3c99a`},estrelas:{rain:0,type:Y.spark,rate:10,color:`#fff2cf`},faiscas:{rain:0,type:Y.spark,rate:24,color:`#ffd27a`},cinzas:{rain:0,type:Y.snow,rate:16,color:`#9a948e`}},_y=class{constructor(e){this.world=e,this.comp=null,this.detail=null,this.events=[],this.evIdx=0,this.lastSongT=0,this.emitAcc=0,this.flash=0,this.flashNext=0,this.surge=0,this.calm=0,this.bioPulse=0,this.scarlet=0,this.dawn=0,this.dark=0,this.asciiPulse=0,this.layerBoost=[0,0,0,0],this.baseSpin=[0,0,0,0],this.acts=[],this.ready=!1;let t=e.ocean.uniforms;this.tg={deep:t.uDeep.value.clone(),shallow:t.uShallow.value.clone(),foam:t.uFoam.value.clone(),abyss:t.uAbyss.value.clone(),scatter:t.uScatter.value.clone(),bio:t.uBioCol.value.clone(),lamp:hy(`#ffb36b`),amp:.0035,freq:26,chop:3.2,speed:.55,swirl:.12,bioAmt:.15,rain:0,lampI:1,mirror:0,scarlet:0,skyMix:.55}}setTrack(e,t,n=!1){this.detail=t;let r=t.comp;this.comp=r;let i=r.palette,a=this.tg;a.deep.set(i.deep),a.shallow.set(i.shallow),a.foam.set(i.foam),a.abyss.set(i.abyss),a.scatter.set(i.scatter),a.bio.set(i.bio),a.lamp.set(i.lamp),a.amp=r.waves.amp,a.freq=r.waves.freq,a.chop=r.waves.chop,a.speed=r.waves.speed,a.swirl=r.waves.swirl,a.bioAmt=r.bio,a.rain=gy[r.weather]?.rain??0,a.lampI=r.lamp,a.mirror=0,a.scarlet=0,a.skyMix=r.weather===`estrelas`||r.weather===`calma`?.6:.45,this.events=[...r.events].sort((e,t)=>e.at-t.at),this.evIdx=0,this.lastSongT=0,this.flash=0,this.surge=0,this.calm=0,this.scarlet=0,this.dawn=0,this.dark=0,this.layerBoost=[0,0,0,0];let o=this.world;(function(e,t,n,r){let i=e.getContext(`2d`),a=e.width,o=e.height,s=i.createLinearGradient(0,0,0,o);s.addColorStop(0,t.skyTop),s.addColorStop(1,t.skyHorizon),i.fillStyle=s,i.fillRect(0,0,a,o);let c=Cv(r),l=n===`chuva`||n===`tempestade`||n===`nevoa`||n===`cinzas`;if(!l)for(let e=0;e<420;e++){let e=c()**.7*o*.85,t=c();i.fillStyle=`rgba(255,${235+t*20|0},${200+t*55|0},${.35+t*.65})`,i.fillRect(c()*a,e,t>.92?2:1,t>.92?2:1)}for(let e=0;e<(l?40:10);e++){let e=c()*a,t=o*(.45+c()*.5),n=a*(.05+c()*.12),r=o*(.04+c()*.08),s=i.createRadialGradient(e,t,0,e,t,n);s.addColorStop(0,l?`rgba(60,64,72,0.55)`:`rgba(120,100,90,0.18)`),s.addColorStop(1,`rgba(0,0,0,0)`),i.fillStyle=s,i.beginPath(),i.ellipse(e,t,n,r,0,0,iy),i.fill()}let u=i.createRadialGradient(a*.62,o,0,a*.62,o,a*.35);u.addColorStop(0,t.lamp+`88`),u.addColorStop(1,`rgba(0,0,0,0)`),i.fillStyle=u,i.fillRect(0,0,a,o)})(o.ocean.skyCanvas,i,r.weather,e.n*7919+13),o.ocean.skyTex.needsUpdate=!0;let s=function(e,t,n,r){let i=e.getContext(`2d`),a=e.width/2;i.clearRect(0,0,e.width,e.height);let o=Cv(r),s=[];for(let e=0;e<4;e++){let r=t[e],c=r?sy[r]:void 0;s.push(!!c),c&&(i.save(),i.translate(e%2*a,Math.floor(e/2)*a),i.beginPath(),i.rect(0,0,a,a),i.clip(),c(i,a,o,n[e%n.length]),i.restore(),i.shadowBlur=0,i.globalAlpha=1)}return s}(o.ocean.deepCanvas,r.deep,[i.accent,i.bio,i.scatter,i.foam],e.n*104729+7);o.ocean.deepTex.needsUpdate=!0;let c=o.ocean.uniforms,l=c.uLayers.value,u=c.uLayerTint.value,d=[.05,.11,.19,.3];for(let e=0;e<4;e++)l[e].set(d[e],.9+e*.35,s[e]?.75-e*.12:0,(e%2?-1:1)*(.015+e*.01)*(r.weather===`tempestade`?2:1)),this.baseSpin[e]=Math.abs(l[e].w),u[e].set(e===0?i.accent:e===1?i.bio:i.scatter).multiplyScalar(1.4-e*.2);o.tt.label.draw(e.title,e.n+1,i.accent,`#efe1b8`),o.swimSpeed=.058*r.swim.speed,o.swimCycle=1.45*r.swim.cycle,o.swimMode=r.swim.mode??`nado`,o.swimBeats=0,o.twinOn=0,o.accent.set(i.accent),o.songDur=e.duration,o.stage.set(r.stage??[],e.n*7717+3),this.acts=r.events.filter(e=>e.kind===`act`),n&&this.snapAll(),this.ready=!0}snapAll(){let e=this.world.ocean.uniforms,t=this.tg;e.uDeep.value.copy(t.deep),e.uShallow.value.copy(t.shallow),e.uFoam.value.copy(t.foam),e.uAbyss.value.copy(t.abyss),e.uScatter.value.copy(t.scatter),e.uBioCol.value.copy(t.bio),e.uWaveAmp.value=t.amp,e.uWaveFreq.value=t.freq,e.uChop.value=t.chop,e.uWaveSpeed.value=t.speed,e.uSwirl.value=t.swirl,e.uBio.value=t.bioAmt,e.uRain.value=t.rain,this.world.lampSpot.color.copy(t.lamp),this.world.lampPoint.color.copy(t.lamp)}update(e,t,n,r,i){if(!this.ready||!this.comp)return;let a=this.world,o=a.ocean.uniforms,s=this.tg,c=this.comp;if(n<this.lastSongT-.5){for(this.evIdx=0;this.evIdx<this.events.length&&this.events[this.evIdx].at<n;)this.evIdx++;this.scarlet=0,this.dawn=0,this.dark=0,a.twinOn=0}this.lastSongT=n,a.songT=n;let l=a.stage.beats;for(let e=0;e<l.length;e++)l[e]=0;let u=0;for(let e of this.acts)if(e.at<=n){let t=e.value??0;t<0?u++:t<l.length&&l[t]++}for(a.swimBeats=u;this.evIdx<this.events.length&&this.events[this.evIdx].at<=n;)this.fire(this.events[this.evIdx++],e);this.flash*=Math.exp(-t*7),this.surge*=Math.exp(-t*.35),this.calm*=Math.exp(-t*.25),this.bioPulse*=Math.exp(-t*.5),this.asciiPulse*=Math.exp(-t*1.5);for(let e=0;e<4;e++)this.layerBoost[e]*=Math.exp(-t*.2);{let e=o.uLayers.value[2],n=Math.sign(e.w||1)*this.baseSpin[2];e.w+=(n-e.w)*Math.min(1,t*.15)}gy[c.weather]?.flash&&e>this.flashNext&&(this.flashNext=e+6+Math.random()*10,this.flash=Math.max(this.flash,.7+Math.random()*.3));let d=Math.min(1,t*.45),f=(e,t)=>o[e].value.lerp(t,d);f(`uDeep`,s.deep),f(`uShallow`,s.shallow),f(`uFoam`,s.foam),f(`uAbyss`,s.abyss),f(`uScatter`,s.scatter),f(`uBioCol`,s.bio);let p=i?.3:r.level,m=s.amp*(1+this.surge*1.6)*(1-this.calm*.85)*(1+r.bass*.22);o.uWaveAmp.value+=(m-o.uWaveAmp.value)*Math.min(1,t*1.5),o.uWaveFreq.value+=(s.freq-o.uWaveFreq.value)*d,o.uChop.value+=(s.chop*(1+this.surge*.4)-o.uChop.value)*d,o.uWaveSpeed.value+=(s.speed*(1+p*.25)-o.uWaveSpeed.value)*d,o.uSwirl.value+=(s.swirl-o.uSwirl.value)*d,o.uBio.value+=(Math.min(1.2,s.bioAmt+this.bioPulse+r.high*.15*s.bioAmt)-o.uBio.value)*Math.min(1,t*2),o.uRain.value+=(s.rain*(.7+.3*p)-o.uRain.value)*d,o.uFlash.value=this.flash,o.uMirror.value+=((this.calm>.3?this.calm:0)-o.uMirror.value)*Math.min(1,t),this.scarletTick(t),o.uScarlet.value=this.scarlet,o.uSkyMix.value+=(s.skyMix-o.uSkyMix.value)*d;let h=o.uLayers.value;for(let e=0;e<4;e++){let t=h[e].z>0?.75-e*.12:0;t>0&&(h[e].z=Math.min(1,t+this.layerBoost[e]*.6))}if(a.lampSpot.color.lerp(s.lamp,d),a.lampPoint.color.lerp(s.lamp,d),o.uLampCol.value.copy(a.lampSpot.color).multiplyScalar(1.2),!i){let e=s.lampI*(1-this.dark*.55)*(1+this.dawn*.25)*(.97+r.level*.06)+this.flash*.4;a.state.lamp+=(e-a.state.lamp)*Math.min(1,t*1.2),a.state.ascii+=(this.asciiPulse*.35-a.state.ascii)*Math.min(1,t*3)}a.twinOn+=(s.mirror-a.twinOn)*Math.min(1,t*.5),this.weather(e,t,r)}scarletTick(e){this.tg.scarlet>0?this.scarlet+=(1-this.scarlet)*Math.min(1,e*.6):this.scarlet+=(0-this.scarlet)*Math.min(1,e*.35)}fire(e,t){let n=e.value??1;switch(e.kind){case`flash`:this.flash=Math.max(this.flash,n);break;case`surge`:this.surge=Math.max(this.surge,n);break;case`calm`:this.calm=Math.max(this.calm,n);break;case`bio`:this.bioPulse=Math.max(this.bioPulse,n);break;case`scarlet`:this.tg.scarlet=1;break;case`white`:this.tg.scarlet=0,this.tg.foam.set(`#ffffff`),this.whiteout(t);break;case`mirror`:this.tg.mirror=n;break;case`symbol`:{let e=Math.max(0,Math.min(3,Math.round(n)));this.layerBoost[e]=1;break}case`lamp`:this.tg.lampI=n;break;case`ascii`:this.asciiPulse=Math.max(this.asciiPulse,n);break;case`dawn`:this.dawn=n;break;case`dark`:this.dark=n;break;case`rain`:this.tg.rain=n;break;case`snow`:this.burst(Y.snow,90,`#f4f8ff`,t);break;case`embers`:this.burst(Y.ember,60,`#ff8a3a`,t);break;case`petals`:this.burst(Y.petal,24,`#ffe3ec`,t);break;case`sparks`:this.burst(Y.spark,50,`#ffd27a`,t);break;case`doors`:this.layerBoost[1]=1,this.layerBoost[0]=0;break;case`clock`:{let e=this.world.ocean.uniforms.uLayers.value[2];e.w=-Math.sign(e.w||1)*this.baseSpin[2]*3}}}whiteout(e){this.burst(Y.snow,120,`#ffffff`,e)}burst(e,t,n,r){let i=this.world.fx,a=this.world.ocean.center,o=hy(n),s=this.world.ocean.uniforms.uLevel.value;for(let n=0;n<t;n++)this.spawn(i,e,a,s,o,r)}spawn(e,t,n,r,i,a){let o=Math.random()*Math.PI*2,s=Math.sqrt(Math.random())*uy.R*.95,c=n.x+Math.cos(o)*s,l=n.z+Math.sin(o)*s,u=n.y+r,d=new B(c,u,l),f=new B,p=3,m=.0015;switch(t){case Y.rain:d.y=u+.18+Math.random()*.12,f.set(.004,-.55-Math.random()*.2,.002),p=.7,m=7e-4;break;case Y.snow:d.y=u+.12+Math.random()*.2,f.set((Math.random()-.5)*.004,-.025-Math.random()*.02,(Math.random()-.5)*.004),p=12,m=.0012+Math.random()*.001;break;case Y.ember:d.y=u+.002,f.set((Math.random()-.5)*.01,.03+Math.random()*.04,(Math.random()-.5)*.01),p=3+Math.random()*2,m=.0011+Math.random()*8e-4;break;case Y.petal:d.y=u+.1+Math.random()*.15,f.set((Math.random()-.5)*.02,-.03,(Math.random()-.5)*.02),p=16,m=.004+Math.random()*.002;break;case Y.dust:d.y=u+.004+Math.random()*.03,p=6+Math.random()*4,m=.0016+Math.random()*.002;break;case Y.spark:d.y=u+.01+Math.random()*.12,f.set(0,.004,0),p=1.5+Math.random()*2,m=.0012+Math.random()*.0012}e.emit(t,d,f,a,p,m,i),t===Y.rain&&Math.random()<.15&&this.world.dropAt(a+p*.8,c-n.x,l-n.z,35e-5)}weather(e,t,n){let r=this.comp,i=gy[r.weather];if(!i||i.type===null||this.world.state.rise<.6)return;let a=this.world.quality.particles/3500;this.emitAcc+=t*i.rate*r.intensity*a*(.8+n.level*.4);let o=this.world.fx,s=this.world.ocean.center,c=this.world.ocean.uniforms.uLevel.value,l=hy(i.color),u=Math.floor(this.emitAcc);this.emitAcc-=u,u=Math.min(u,40);for(let t=0;t<u;t++)this.spawn(o,i.type,s,c,l,e)}},vy={alta:{name:`alta`,dprMax:2,msaa:4,shadow:2048,bloom:!0,waterSteps:14,shafts:6,particles:6e3,dust:900,books:520,pixels:83e5},media:{name:`media`,dprMax:1.5,msaa:2,shadow:1024,bloom:!0,waterSteps:10,shafts:4,particles:3500,dust:500,books:380,pixels:83e5},baixa:{name:`baixa`,dprMax:1,msaa:0,shadow:512,bloom:!0,waterSteps:7,shafts:2,particles:1800,dust:220,books:240,pixels:83e5}},yy=()=>/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&innerWidth<1100,by=()=>/iPhone|iPad|iPod/i.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;function xy(e){return yy()?{...e,dprMax:e.name===`baixa`?1.5:2,msaa:0,pixels:21e5}:e}function Sy(e){let t=localStorage.getItem(`em.quality`);if(t===`alta`||t===`media`||t===`baixa`)return t;if(!e)return`baixa`;let n=yy(),r=e.getExtension(`WEBGL_debug_renderer_info`),i=r?String(e.getParameter(r.UNMASKED_RENDERER_WEBGL)):``,a=navigator.hardwareConcurrency||4,o=/Mali-G5|Mali-T|Adreno \(TM\) [3-5]|PowerVR|SwiftShader|llvmpipe|Intel.*HD Graphics [2-5]/i.test(i);return n&&by()?`media`:n?o||a<=4?`baixa`:`media`:o||/Intel/i.test(i)?`media`:`alta`}var Cy=class{constructor(e=.55,t=1){this.min=e,this.max=t,this.acc=0,this.n=0,this.t=0,this.judge=null,this.scale=1}sample(e){if(e>1||(this.acc+=e,this.n++,this.t+=e,this.t<3))return!1;let t=this.acc/this.n;if(this.acc=0,this.n=0,this.t=0,this.judge){let e=this.judge;if(this.judge=null,t>e.avg*.92)return this.min=e.scale,this.scale=e.scale,!0}let n=this.scale;return t>.025?this.scale=Math.max(this.min,this.scale-.12):t>1/52?this.scale=Math.max(this.min,this.scale-.05):t<1/58&&this.scale<this.max&&(this.scale=Math.min(this.max,this.scale+.04)),this.scale<n-.001&&(this.judge={avg:t,scale:n}),Math.abs(n-this.scale)>.001}},wy=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,Ty=`uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ gl_FragColor = texture2D(tDiffuse, vUv); }`,Ey=`
uniform sampler2D tDiffuse; uniform float uThreshold; uniform vec2 uTexel; varying vec2 vUv;
void main(){
  vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0,-1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0,-1.0)).rgb
         + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  c *= 0.25;
  float l = max(c.r, max(c.g, c.b));
  float k = max(l - uThreshold, 0.0) / max(l, 1e-4);
  gl_FragColor = vec4(clamp(c * k, 0.0, 40.0), 1.0);
}`,e2=`
uniform sampler2D tDiffuse; uniform vec2 uTexel; varying vec2 vUv;
void main(){
  vec3 s = texture2D(tDiffuse, vUv).rgb * 4.0;
  s += texture2D(tDiffuse, vUv - uTexel).rgb; s += texture2D(tDiffuse, vUv + uTexel).rgb;
  s += texture2D(tDiffuse, vUv + vec2(uTexel.x, -uTexel.y)).rgb; s += texture2D(tDiffuse, vUv - vec2(uTexel.x, -uTexel.y)).rgb;
  gl_FragColor = vec4(s / 8.0, 1.0);
}`,t2=`
uniform sampler2D tDiffuse; uniform sampler2D tPrev; uniform vec2 uTexel; uniform float uMix; varying vec2 vUv;
void main(){
  vec3 s = texture2D(tDiffuse, vUv + vec2(-uTexel.x * 2.0, 0.0)).rgb + texture2D(tDiffuse, vUv + vec2(uTexel.x * 2.0, 0.0)).rgb
         + texture2D(tDiffuse, vUv + vec2(0.0, -uTexel.y * 2.0)).rgb + texture2D(tDiffuse, vUv + vec2(0.0, uTexel.y * 2.0)).rgb;
  s += (texture2D(tDiffuse, vUv + uTexel).rgb + texture2D(tDiffuse, vUv - uTexel).rgb
      + texture2D(tDiffuse, vUv + vec2(uTexel.x, -uTexel.y)).rgb + texture2D(tDiffuse, vUv - vec2(uTexel.x, -uTexel.y)).rgb) * 2.0;
  gl_FragColor = vec4(s / 12.0 + texture2D(tPrev, vUv).rgb * uMix, 1.0);
}`,n2=`
uniform sampler2D tMain, tBloom, tGlyphs;
uniform vec2 uRes;
uniform float uTime, uExposure, uBloom, uGrain, uVignette, uFringe, uAscii, uAsciiCell, uFade, uSat, uContrast;
uniform vec3 uLift, uGain;
varying vec2 vUv;
vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
vec3 grade(vec3 hdr){
  vec3 c = aces(hdr * uExposure);
  c = pow(c, vec3(1.0 / 2.2));
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(l), c, uSat);
  c = (c - 0.5) * uContrast + 0.5;
  c = c * uGain + uLift * (1.0 - c);
  return c;
}
vec3 sampleHDR(vec2 uv){
  vec2 d = (uv - 0.5);
  float f = uFringe * dot(d, d);
  vec3 c;
  c.r = texture2D(tMain, uv - d * f).r;
  c.g = texture2D(tMain, uv).g;
  c.b = texture2D(tMain, uv + d * f).b;
  return c + texture2D(tBloom, uv).rgb * uBloom;
}
void main(){
  vec3 hdr = sampleHDR(vUv);
  vec3 col = grade(hdr);
  // ASCII veil: the image re-drawn as glyphs inside a noisy, moving mask
  if (uAscii > 0.001) {
    vec2 cell = vec2(uAsciiCell, uAsciiCell * 1.6);
    vec2 cid = floor(vUv * uRes / cell);
    vec2 cuv = fract(vUv * uRes / cell);
    vec2 cc = (cid + 0.5) * cell / uRes;
    vec3 cellCol = grade(sampleHDR(cc));
    float lum = dot(cellCol, vec3(0.3, 0.59, 0.11));
    float gi = floor(clamp(lum * 1.35, 0.0, 0.999) * 16.0);
    float g = texture2D(tGlyphs, vec2((gi + cuv.x) / 16.0, cuv.y)).r;
    vec3 asciiCol = cellCol * g * 1.6 + cellCol * 0.08;
    float m = noise(cid * 0.09 + vec2(uTime * 0.12, -uTime * 0.07));
    float mask = smoothstep(1.0 - uAscii - 0.15, 1.0 - uAscii + 0.15, m * 0.8 + 0.2 * uAscii);
    col = mix(col, asciiCol, clamp(mask * 1.2 * uAscii + step(0.98, uAscii), 0.0, 1.0));
  }
  // vignette, grain, fade to black
  vec2 v = vUv - 0.5; v.x *= uRes.x / uRes.y;
  col *= mix(1.0, smoothstep(1.05, 0.25, length(v)), uVignette);
  col += (hash(vUv * uRes + fract(uTime * 37.0) * 61.0) - 0.5) * uGrain;
  col *= uFade;
  gl_FragColor = vec4(col, 1.0);
}`;function r2(e){let t=new K(new sf(2,2),e);t.frustumCulled=!1;let n=new aa;return n.add(t),n}var i2=class{constructor(e,t,n){this.q=t,this.bloomRT=[],this.bloomUp=[],this.copyMat=new bf({vertexShader:wy,fragmentShader:Ty,uniforms:{tDiffuse:{value:null}},depthTest:!1,depthWrite:!1}),this.preMat=new bf({vertexShader:wy,fragmentShader:Ey,uniforms:{tDiffuse:{value:null},uThreshold:{value:1.1},uTexel:{value:new z}},depthTest:!1,depthWrite:!1}),this.downMat=new bf({vertexShader:wy,fragmentShader:e2,uniforms:{tDiffuse:{value:null},uTexel:{value:new z}},depthTest:!1,depthWrite:!1}),this.upMat=new bf({vertexShader:wy,fragmentShader:t2,uniforms:{tDiffuse:{value:null},tPrev:{value:null},uTexel:{value:new z},uMix:{value:1}},depthTest:!1,depthWrite:!1}),this.ortho=new um(-1,1,1,-1,0,1),this.black=new cc(new Uint8Array([0,0,0,255]),1,1),this.width=1,this.height=1,this.scale=1,this.renderer=new _v({canvas:e,antialias:!1,alpha:!1,powerPreference:`high-performance`,stencil:!1,depth:!0}),this.renderer.outputColorSpace=ln,this.renderer.toneMapping=0,this.renderer.shadowMap.enabled=t.shadow>0,this.renderer.shadowMap.type=1,this.renderer.autoClear=!1,this.black.needsUpdate=!0,this.compMat=new bf({vertexShader:wy,fragmentShader:n2,depthTest:!1,depthWrite:!1,uniforms:{tMain:{value:null},tBloom:{value:this.black},tGlyphs:{value:n},uRes:{value:new z(1,1)},uTime:{value:0},uExposure:{value:1},uBloom:{value:.6},uGrain:{value:.035},uVignette:{value:.85},uFringe:{value:.006},uAscii:{value:0},uAsciiCell:{value:8},uFade:{value:0},uSat:{value:1},uContrast:{value:1.04},uLift:{value:new B(.02,.015,.012)},uGain:{value:new B(1,.98,.95)}}}),this.copyScene=r2(this.copyMat),this.preScene=r2(this.preMat),this.downScene=r2(this.downMat),this.upScene=r2(this.upMat),this.compScene=r2(this.compMat)}get floatType(){let e=this.renderer.extensions;return(this.renderer.capabilities.isWebGL2?e.has(`EXT_color_buffer_float`)||e.has(`EXT_color_buffer_half_float`):e.has(`EXT_color_buffer_half_float`)&&e.has(`OES_texture_half_float`))?ie:j}setQuality(e){this.q=e,this.renderer.shadowMap.enabled=e.shadow>0,this.resize(this.width,this.height,this.scale,!0)}resize(e,t,n,r=!1){if(!r&&e===this.width&&t===this.height&&n===this.scale)return;this.width=e,this.height=t,this.scale=n;let i=Math.min(window.devicePixelRatio||1,this.q.dprMax);this.renderer.getPixelRatio()!==i&&this.renderer.setPixelRatio(i);let a=this.renderer.getSize(new z);(a.x!==e||a.y!==t)&&this.renderer.setSize(e,t,!1);let o=Math.min(1,Math.sqrt(this.q.pixels/Math.max(1,e*i*n*t*i*n))),s=Math.max(2,Math.round(e*i*n*o)),c=Math.max(2,Math.round(t*i*n*o));this.rtScene?.dispose(),this.rtMain?.dispose(),this.bloomRT.forEach(e=>e.dispose()),this.bloomUp.forEach(e=>e.dispose());let l=this.floatType,u=new hl(s,c);if(u.type=ne,this.rtScene=new Sr(s,c,{type:l,samples:this.q.msaa,depthTexture:u,depthBuffer:!0}),this.rtMain=new Sr(s,c,{type:l,depthBuffer:!1}),this.bloomRT=[],this.bloomUp=[],this.q.bloom){let e=Math.max(2,s>>1),t=Math.max(2,c>>1);for(let n=0;n<5;n++)this.bloomRT.push(new Sr(e,t,{type:l,depthBuffer:!1})),this.bloomUp.push(new Sr(e,t,{type:l,depthBuffer:!1})),e=Math.max(2,e>>1),t=Math.max(2,t>>1)}this.compMat.uniforms.uRes.value.set(s,c)}get bufferSize(){return{w:this.rtScene.width,h:this.rtScene.height}}render(e,t,n,r,i){let a=this.renderer;a.setRenderTarget(this.rtScene),a.setClearColor(0,1),a.clear(!0,!0,!1),a.render(e,r),a.setRenderTarget(this.rtMain),this.copyMat.uniforms.tDiffuse.value=this.rtScene.texture,a.render(this.copyScene,this.ortho),a.render(t,r),a.render(n,r);let o=this.black;if(this.bloomRT.length){let e=this.bloomRT;this.preMat.uniforms.tDiffuse.value=this.rtMain.texture,this.preMat.uniforms.uTexel.value.set(1/this.rtMain.width,1/this.rtMain.height),a.setRenderTarget(e[0]),a.render(this.preScene,this.ortho);for(let t=1;t<e.length;t++)this.downMat.uniforms.tDiffuse.value=e[t-1].texture,this.downMat.uniforms.uTexel.value.set(1/e[t-1].width,1/e[t-1].height),a.setRenderTarget(e[t]),a.render(this.downScene,this.ortho);let t=this.black;for(let n=e.length-1;n>=0;n--)this.upMat.uniforms.tDiffuse.value=e[n].texture,this.upMat.uniforms.tPrev.value=t,this.upMat.uniforms.uMix.value=n===e.length-1?0:1,this.upMat.uniforms.uTexel.value.set(1/e[n].width,1/e[n].height),a.setRenderTarget(this.bloomUp[n]),a.render(this.upScene,this.ortho),t=this.bloomUp[n].texture;o=this.bloomUp[0].texture}this.compMat.uniforms.tMain.value=this.rtMain.texture,this.compMat.uniforms.tBloom.value=o,this.compMat.uniforms.uTime.value=i,a.setRenderTarget(null),a.render(this.compScene,this.ortho)}},a2=new B;function o2(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;a2.copy(t),a2[r]=0,a2.normalize();let l=.5*o/(o+s),u=1-a2.angleTo(e)/c;return Math.sign(a2[n])===1?u*l:s/(o+s)+l+l*(1-u)}var s2=class e extends vl{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new B,c=new B,l=new B(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new B,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=o2(m,c,`z`,`y`,i,n),f[a+1]=1-o2(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-o2(m,c,`z`,`y`,i,n),f[a+1]=1-o2(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-o2(m,c,`x`,`z`,i,e),f[a+1]=o2(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-o2(m,c,`x`,`z`,i,e),f[a+1]=1-o2(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-o2(m,c,`x`,`y`,i,e),f[a+1]=1-o2(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=o2(m,c,`x`,`y`,i,e),f[a+1]=1-o2(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function c2(e,t=0xffa04a){let n=new U,r=new Cf({color:0xffd9a0,roughness:.05,metalness:0,transparent:!0,opacity:.22,emissive:0xff9a40,emissiveIntensity:.25,depthWrite:!1,side:2}),i=new K(new uf(e,48,32),r);i.renderOrder=2,n.add(i);let a=new Sf({color:0,emissive:t,emissiveIntensity:14});for(let t=0;t<6;t++){let r=t/6*Math.PI*2,i=[];for(let t=0;t<=16;t++){let n=t/16,a=-e*.55+n*e*1,o=e*(.12+.05*Math.sin(n*Math.PI*7));i.push(new B(Math.cos(r)*o,a,Math.sin(r)*o))}let o=new K(new ff(new du(i),48,e*.012,4),a);n.add(o)}let o=new K(new q(e*.05,e*.09,e*.6,12),new Cf({color:0xffe8c0,transparent:!0,opacity:.35,roughness:.1}));return o.position.y=-e*.85,n.add(o),{group:n,filament:a,glass:r}}var l2=class{constructor(e){this.group=new U,this.hanging=[],this.amp=new U,this.vuNeedles=[],this.flowers=new U,this.vase=new U,this.shelf=new U,this.flowerHeads=[];let t=ey({seed:11,dark:[30,13,7],light:[86,44,24],rings:5});t.map.repeat.set(2.5,1),t.roughnessMap.repeat.set(2.5,1);let n=new Cf({map:t.map,roughnessMap:t.roughnessMap,roughness:.62,clearcoat:.25,clearcoatRoughness:.5});this.desk=new K(new s2(3.2,.05,1.25,3,.01),n),this.desk.position.set(0,-.025,-.12),this.desk.receiveShadow=!0,this.group.add(this.desk);let r=function(){let[e,t]=Tv(512,512);t.fillStyle=`#140e0b`,t.fillRect(0,0,512,512),t.strokeStyle=`rgba(120,80,50,0.10)`,t.lineWidth=2;for(let e=0;e<4;e++)for(let n=0;n<4;n++){let r=e*128+n%2*64,i=n*128;t.beginPath(),t.ellipse(r,i,30,52,0,0,Math.PI*2),t.moveTo(r,i-52),t.bezierCurveTo(r+40,i-20,r-40,i+20,r,i+52),t.stroke()}let n=wv(9),r=t.getImageData(0,0,512,512);for(let e=0;e<r.data.length;e+=4){let t=e/4,i=t%512,a=Math.floor(t/512),o=(n(i/30,a/30)-.5)*14;r.data[e]+=o,r.data[e+1]+=o*.8,r.data[e+2]+=o*.6}return t.putImageData(r,0,0),Ev(e,!0,!0)}();r.repeat.set(6,3);let i=new K(new sf(6,3),new Sf({map:r,roughness:.95}));i.position.set(0,1,-1.05),i.receiveShadow=!0,this.group.add(i),this.buildShelf(e.books),this.buildVase(),this.lamp=this.buildLamp(),this.valveGlow=new Sf({color:0,emissive:0xff7a2a,emissiveIntensity:6}),this.buildAmp();for(let[e,t,n,r]of[[-.62,.62,-.42,.05],[.78,.7,-.5,.045],[-1.05,.75,-.6,.04]]){let i=c2(r,0xff9338);i.group.position.set(e,t,n);let a=new K(new q(.0025,.0025,1.4,6),new Sf({color:1380364,roughness:.8}));a.position.y=r+.72;let o=new K(new q(r*.32,r*.32,r*.7,20),new Cf({color:0xb08850,metalness:1,roughness:.3}));o.position.y=r*1.05,i.group.add(a,o),i.filament.emissiveIntensity=7,this.group.add(i.group),this.hanging.push({group:i.group,filament:i.filament})}}buildShelf(e){let t=new Sf({map:ey({seed:21,dark:[24,12,7],light:[66,34,18],rings:6,w:512,h:256}).map,roughness:.75}),n=this.shelf,r=[-.05,.36,.77,1.18,1.59];for(let e of r){let r=new K(new vl(3,.03,.34),t);r.position.set(0,e,-.86),r.receiveShadow=!0,n.add(r)}for(let e of[-1.5,-.5,.5,1.5]){let r=new K(new vl(.04,1.8,.34),t);r.position.set(e,.75,-.86),r.castShadow=r.receiveShadow=!0,n.add(r)}let i=new K(new sf(3,1.8),new Sf({color:854022,roughness:1}));i.position.set(0,.75,-1.02),n.add(i);let a=ty(5),o=new vl(1,1,1),s=new Sf({map:a.texture,roughness:.7,metalness:.05});s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aTile;
varying float vTile;
varying vec3 vObjN;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vTile = aTile; vObjN = normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vTile;
varying vec3 vObjN;`).replace(`#include <map_fragment>`,`
          vec2 suv = vMapUv;
          // the spine is the +z face; other faces show page edges / covers in the book's leather tone
          vec4 sampled = texture2D(map, vec2((vTile + suv.x) / 16.0, suv.y));
          vec4 leather = texture2D(map, vec2((vTile + 0.5) / 16.0, 0.5));
          float isSpine = step(0.5, vObjN.z);
          float isPages = step(0.5, abs(vObjN.x)) * 0.0 + step(0.5, vObjN.y) * 0.0;
          vec3 pages = vec3(0.55, 0.47, 0.36) * (0.8 + 0.2 * sin(suv.x * 400.0));
          vec3 col = mix(leather.rgb * 0.8, sampled.rgb, isSpine);
          col = mix(col, pages, step(0.5, -vObjN.z) * 0.0 + step(0.5, vObjN.y) * 0.85);
          diffuseColor.rgb *= col;`)};let c=Cv(42),l=new bc(o,s,e),u=new Float32Array(e),d=new H,f=new rr,p=new si,m=0;for(let t=0;t<r.length-1&&m<e;t++){let n=-1.47;for(;n<1.44&&m<e;){if(Math.abs(n- -1.5)<.04||Math.abs(n+.5)<.04||Math.abs(n-.5)<.04){n+=.05;continue}if(c()<.04){n+=.06+c()*.1;continue}let e=.022+c()*.035,i=.2+c()*.15,a=.17+c()*.08,o=c()<.06?(c()-.5)*.3:(c()-.5)*.02;p.set(0,0,o),f.setFromEuler(p),d.compose(new B(n+e/2,r[t]+.015+i/2,-.69-a/2-.02),f,new B(e,i,a)),l.setMatrixAt(m,d),u[m]=Math.floor(c()*16),m++,n+=e+.002}}l.count=m,o.setAttribute(`aTile`,new fc(u,1)),l.castShadow=!1,l.receiveShadow=!0,n.add(l),this.group.add(n)}buildVase(){let e=[];for(let t=0;t<=30;t++){let n=t/30,r=n*.15,i=.035+.04*Math.sin(Math.PI*Math.min(1,n*1.25))*(n<.8?1:.6)+(n>.85?(n-.85)*.12:0);e.push(new z(Math.max(.018,i*(n>.78?.55+(n-.78)*2.4:1)),r))}let t=new Sf({color:0x9b4a28,roughness:.82}),n=new K(new of(e,48),t);n.castShadow=n.receiveShadow=!0,this.vase.add(n);let r=Cv(77),i=new Sf({color:4020778,roughness:.7}),a=new Cf({color:0xa98ad8,roughness:.5,sheen:1,sheenColor:new W(0xd8c8ff),side:2,emissive:2758720,emissiveIntensity:.25}),o=new Tu;for(let e=0;e<=10;e++){let t=e/10*Math.PI*2-Math.PI/2,n=e%2?.0045:.0125,r=Math.cos(t)*n,i=Math.sin(t)*n;e===0?o.moveTo(r,i):o.lineTo(r,i)}let s=new lf(o,3),c=s.attributes.position;for(let e=0;e<c.count;e++){let t=c.getX(e),n=c.getY(e);c.setZ(e,(t*t+n*n)*9)}s.computeVertexNormals();let l=new Tu;l.moveTo(0,0),l.quadraticCurveTo(.012,.03,0,.065),l.quadraticCurveTo(-.012,.03,0,0);let u=new lf(l,4);for(let e=0;e<14;e++){let e=r()*Math.PI*2,t=.15+r()*.5,n=.18+r()*.22,o=new B(Math.cos(e)*Math.sin(t)*n,.15+Math.cos(t)*n,Math.sin(e)*Math.sin(t)*n),c=o.clone().multiplyScalar(.5).add(new B((r()-.5)*.03,.04,(r()-.5)*.03)),l=new bu(new B(0,.13999999999999999,0),c,o),d=new K(new ff(l,16,.0012,5),i);d.castShadow=!0;let f=new U;f.add(d);let p=1+Math.floor(r()*3);for(let e=0;e<p;e++){let t=1-e*.18-r()*.05,n=l.getPoint(t),i=new K(s,a);i.position.copy(n),i.lookAt(n.clone().add(new B(r()-.5,.6+r(),.8+r()*.6))),i.scale.setScalar(.8+r()*.5),i.castShadow=!0,f.add(i),this.flowerHeads.push(i)}if(r()<.6){let t=new K(u,i),n=l.getPoint(.35+r()*.2);t.position.copy(n),t.rotation.set(r()*1.2-.6,e,r()*1.4-.7),f.add(t)}f.userData.phase=r()*10,this.flowers.add(f)}this.vase.add(this.flowers),this.group.add(this.vase)}buildLamp(){let e=new U,t=ey({seed:8,dark:[40,18,9],light:[110,58,30],rings:10,w:256,h:128}),n=new K(new q(.058,.062,.085,48),new Cf({map:t.map,roughness:.5,clearcoat:.6}));n.position.y=.0425,n.castShadow=n.receiveShadow=!0;let r=new K(new q(.064,.064,.008,48),new Sf({color:789001,roughness:.6}));r.position.y=.004;let i=new Cf({color:0xc49a5c,metalness:1,roughness:.2}),a=new K(new q(.026,.03,.022,32),i);a.position.y=.096;let o=new K(new q(.02,.024,.05,32),i);o.position.y=.13,o.castShadow=!0,e.add(n,r,a,o);let s=c2(.072);return s.group.position.y=.2198,e.add(s.group),this.group.add(e),{group:e,bulbPos:s.group.position.clone(),filament:s.filament,glass:s.glass}}buildAmp(){let e=this.amp,t=new Cf({color:0xb48c52,metalness:1,roughness:.32,anisotropy:.5}),n=new Cf({color:6046758,metalness:.9,roughness:.45}),r=new K(new s2(.4,.085,.2,3,.006),t);r.position.y=.0425,r.castShadow=r.receiveShadow=!0,e.add(r);for(let t of[-1,1]){let r=new K(new s2(.1,.085,.09,3,.008),n);r.position.set(t*.13,.1275,-.04),r.castShadow=!0,e.add(r)}let i=new Cf({color:0xfff0d8,transparent:!0,opacity:.25,roughness:.05,depthWrite:!1});for(let n=-1;n<=1;n++){let r=new U,a=new K(new yl(.018,.04,8,24),i);a.position.y=.04,a.renderOrder=2;let o=new K(new q(.008,.008,.03,12),this.valveGlow);o.position.y=.035;let s=new K(new uf(.012,16,8,0,Math.PI*2,0,Math.PI/2),new Cf({color:7829367,metalness:1,roughness:.15}));s.position.y=.06;let c=new K(new q(.02,.02,.012,24),t);c.position.y=.006,r.add(c,o,s,a),r.position.set(n*.055,.085,0),e.add(r)}let a=function(){let[e,t]=Tv(256,128),n=t.createRadialGradient(128,150,10,128,120,170);n.addColorStop(0,`#ffd58a`),n.addColorStop(.7,`#e7a24a`),n.addColorStop(1,`#7a4a1e`),t.fillStyle=n,t.fillRect(0,0,256,128),t.strokeStyle=`#3b2410`,t.fillStyle=`#3b2410`,t.lineWidth=2,t.beginPath(),t.arc(128,150,110,Math.PI*1.18,Math.PI*1.82),t.stroke();for(let e=0;e<=10;e++){let n=Math.PI*(1.18+e/10*.64),r=e%2?100:96;t.strokeStyle=e>=8?`#a3170f`:`#3b2410`,t.beginPath(),t.moveTo(128+Math.cos(n)*r,150+Math.sin(n)*r),t.lineTo(128+Math.cos(n)*112,150+Math.sin(n)*112),t.stroke()}return t.strokeStyle=`#a3170f`,t.lineWidth=5,t.beginPath(),t.arc(128,150,106,Math.PI*1.69,Math.PI*1.82),t.stroke(),t.font=`600 22px 'Cormorant Garamond', serif`,t.textAlign=`center`,t.fillStyle=`#3b2410`,t.fillText(`VU`,128,108),Ev(e)}();for(let t of[-1,1]){let r=new K(new sf(.085,.042),new Sf({map:a,emissive:0xffb050,emissiveMap:a,emissiveIntensity:1.1}));r.position.set(t*.11,.045,.1005);let i=new K(new s2(.093,.05,.004,2,.002),n);i.position.set(t*.11,.045,.0985);let o=new U;o.position.set(t*.11,.045-.021+.002,.1012);let s=new K(new sf(.0012,.04),new ds({color:1707784}));s.position.y=.02,o.add(s),o.rotation.z=.6,e.add(i,r,o),this.vuNeedles.push(o)}let o=new K(new q(.017,.018,.014,40),t);o.rotation.x=Math.PI/2,o.position.set(0,.045,.106),e.add(o);for(let n of[-.175,-.035,.035,.175]){let r=new K(new q(.005,.005,.006,16),t);r.rotation.x=Math.PI/2,r.position.set(n,.016,.102),e.add(r)}this.group.add(e)}update(e,t,n){for(let t of this.flowers.children){let n=t.userData.phase;t.rotation.z=Math.sin(e*.6+n)*.012,t.rotation.x=Math.sin(e*.45+n*1.7)*.01}let r=.6-Math.min(1.2,t*1.5+n*.3);for(let t=0;t<this.vuNeedles.length;t++){let n=this.vuNeedles[t],i=r+(t?.03:-.02)*Math.sin(e*7+t);n.rotation.z+=(i-n.rotation.z)*.25}this.valveGlow.emissiveIntensity=5+Math.sin(e*1.3)*.4+t*3}},u2={plinthW:.5,plinthD:.42,plinthH:.075,platterR:.156,platterH:.022,vinylR:.15,vinylH:.0018,labelR:.052,get top(){return this.plinthH},get platterTop(){return this.plinthH+this.platterH},get vinylTop(){return this.plinthH+this.platterH+this.vinylH}},d2={uTime:{value:0},uGlint:{value:0},uLiquid:{value:0},uDeep:{value:new W(`#0b3a44`)},uSpin:{value:0},uLevel:{value:0},uCenter:{value:new z(0,0)}};function f2(e=256){let t=new Uint8Array(e*e*4);for(let n=0;n<e;n++)for(let r=0;r<e;r++){let i=(r+.5)/e-.5,a=(n+.5)/e-.5,o=Math.hypot(i,a)||1e-4,s=-a/o,c=i/o,l=(n*e+r)*4;t[l]=(s*.5+.5)*255,t[l+1]=(c*.5+.5)*255,t[l+2]=o>.17&&o<.5?255:0,t[l+3]=255}let n=new cc(t,e,e,de);return n.needsUpdate=!0,n.magFilter=O,n.minFilter=A,n.generateMipmaps=!0,n}var p2=class{constructor(e=1){this.group=new U,this.spinner=new U,this.label=new ny(512),this.arm=new U,this.armLift=new U,this.spindleParts=[],this.recordY=u2.vinylTop+.002,this.pivot=new z(.205,-.138),this.armLen=.236,this.yaw=0,this.lift=1,this.spinSpeed=0,this.angle=0,this.armEngaged=0,this.grooveR=.146,this.motorOn=!1;let{map:t,roughnessMap:n}=ey({seed:3,dark:[38,15,8],light:[104,52,28],rings:7}),r=new Cf({map:t,roughnessMap:n,roughness:.55,clearcoat:.8,clearcoatRoughness:.16,envMapIntensity:e}),i=new Cf({color:0xc49a5c,metalness:1,roughness:.22,envMapIntensity:1.4}),a=new Cf({color:0xc9a062,metalness:1,roughness:.3,anisotropy:.7,envMapIntensity:1.5}),o=ry();o.repeat.set(6,1);let s=new Cf({color:0xc9a062,metalness:1,roughness:.3,bumpMap:o,bumpScale:1.5}),c=new Cf({color:0xd8d8dc,metalness:1,roughness:.12}),l=new Cf({color:657673,roughness:.6}),u=new K(new s2(u2.plinthW,u2.plinthH,u2.plinthD,4,.007),r);u.position.y=u2.plinthH/2,u.castShadow=u.receiveShadow=!0,this.group.add(u);let d=r.clone();d.clearcoat=1;let f=new K(new s2(u2.plinthW-.012,.004,u2.plinthD-.012,2,.0018),d);f.position.y=u2.plinthH+5e-4,f.receiveShadow=!0,this.group.add(f);for(let e of[-1,1])for(let t of[-1,1]){let n=new K(new q(.024,.026,.012,32),i);n.position.set(e*(u2.plinthW/2-.05),-.004,t*(u2.plinthD/2-.05)),n.castShadow=!0,this.group.add(n)}let p=new K(new q(u2.platterR,u2.platterR-.002,u2.platterH,160,1),a);p.position.y=u2.plinthH+u2.platterH/2+.002,p.castShadow=p.receiveShadow=!0,this.spinner.add(p);let m=new K(new df(u2.platterR-.001,.0016,10,160),i);m.rotation.x=Math.PI/2,m.position.y=u2.platterTop+.0015,this.spinner.add(m);let h=new K(new q(u2.vinylR,u2.vinylR,u2.vinylH,160,1,!0),new Cf({color:328965,roughness:.25,clearcoat:1}));h.position.y=u2.platterTop+.002+u2.vinylH/2,this.spinner.add(h),this.vinyl=new K(new bl(u2.vinylR,200),function(){let e=new Cf({color:460552,roughness:.34,metalness:0,clearcoat:1,clearcoatRoughness:.12,anisotropy:.92,anisotropyMap:f2(),envMapIntensity:1.2});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,d2),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vDisc;
varying vec3 vWP;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vDisc = uv - 0.5;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vDisc;
varying vec3 vWP;
uniform vec2 uCenter;
uniform float uTime, uGlint, uLiquid, uSpin, uLevel;
uniform vec3 uDeep;
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{
  vec2 dw = vWP.xz - uCenter;                    // world radial direction (the disc spins)
  float r = length(dw) / ${u2.vinylR.toFixed(4)};  // 0 centre .. 1 edge of the vinyl
  vec2 dir = dw / max(length(dw), 1e-5);
  // fine grooves (faded by their screen frequency so they never moire), track gaps, run-out
  float f = r * 760.0;
  float aa = clamp(1.0 - fwidth(f) * 1.6, 0.0, 1.0);
  float g = sin(f * 6.2831) * aa * 0.22;
  float band = r > 0.347 && r < 0.985 ? 1.0 : 0.0;
  float gaps = 0.0;
  for (int k = 0; k < 5; k++) { float gr = 0.47 + float(k) * 0.105; gaps += smoothstep(0.006, 0.0, abs(r - gr)); }
  g *= band * (1.0 - gaps);
  // the record becoming liquid: slow concentric swell plus small chaotic ripples
  float t = uTime;
  float sw = sin(r * 48.0 - t * 2.4) * 0.5 + sin(r * 121.0 + t * 3.7 + atan(dir.y, dir.x) * 3.0) * 0.25;
  vec2 rip = dir * (g + sw * uLiquid * 0.55);
  vec3 pert = (viewMatrix * vec4(rip.x, 0.0, rip.y, 0.0)).xyz;
  normal = normalize(normal + pert);
}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{
  float r = length(vDisc) * 2.0;
  float ang = atan(vDisc.y, vDisc.x);            // local: the sparkles turn with the record
  // light particles nested in the grooves: one candidate per groove ring and angular cell
  float ring = floor(r * 260.0);
  float cells = 90.0 + ring * 0.6;
  float cell = floor((ang / 6.2831 + 0.5) * cells);
  float h = h21(vec2(ring, cell));
  float tw = sin(uTime * (1.5 + h * 3.0) + h * 40.0) * 0.5 + 0.5;
  float inBand = step(0.36, r) * step(r, 0.98);
  float spark = step(1.0 - 0.06 * uGlint, h) * pow(tw, 6.0) * inBand;
  vec2 cellUv = vec2(fract(r * 260.0), fract((ang / 6.2831 + 0.5) * cells));
  spark *= smoothstep(0.5, 0.0, length(cellUv - 0.5));
  totalEmissiveRadiance += vec3(1.0, 0.82, 0.5) * spark * uGlint * (3.5 + uLevel * 4.0);
  totalEmissiveRadiance += uDeep * uLiquid * (0.35 + 0.25 * sin(r * 30.0 - uTime));
}`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, uDeep * 0.6, uLiquid * 0.85);`)},e}()),this.vinyl.rotation.x=-Math.PI/2,this.vinyl.position.y=u2.vinylTop+.002,this.vinyl.receiveShadow=!0,this.spinner.add(this.vinyl),this.label.draw(`Entre Mares`,1);let g=new K(new bl(u2.labelR,96),new Cf({map:this.label.texture,roughness:.65,clearcoat:.2}));g.rotation.x=-Math.PI/2,g.position.y=u2.vinylTop+.0024,g.receiveShadow=!0,this.labelMesh=g,this.spinner.add(g);let _=new K(new q(.0034,.0036,.014,24),i);_.position.y=u2.vinylTop+.009,_.castShadow=!0;let v=new K(new uf(.0034,16,8,0,Math.PI*2,0,Math.PI/2),i);v.position.y=u2.vinylTop+.016,this.spinner.add(_,v),this.spindleParts=[_,v],this.group.add(this.spinner);for(let e of[-1,1]){let t=new U,n=new K(new q(.021,.022,.024,48),s);n.position.y=.012;let r=new K(new q(.019,.021,.003,48),i);r.position.y=.0255,t.add(n,r),t.position.set(e*.208,u2.plinthH,.165),n.castShadow=!0,this.group.add(t)}this.ledMat=new Sf({color:3348992,emissive:0xff9a2a,emissiveIntensity:2.4}),this.led=new K(new uf(.0035,16,8),this.ledMat),this.led.position.set(.172,u2.plinthH+.001,.17),this.group.add(this.led);let y=new K(new q(.0055,.0065,.02,24),c);y.position.set(.215,u2.plinthH+.01,-.175),y.castShadow=!0;let b=new K(new uf(.0062,16,12),c);b.position.set(.215,u2.plinthH+.021,-.175),this.group.add(y,b);let x=new U;x.position.set(this.pivot.x,u2.plinthH,this.pivot.y);let S=new K(new q(.024,.027,.012,48),a);S.position.y=.006,S.castShadow=!0;let C=new K(new q(.009,.01,.03,24),i);C.position.y=.026,C.castShadow=!0,x.add(S,C),this.group.add(x),this.arm.position.set(this.pivot.x,u2.plinthH+.041,this.pivot.y),this.arm.add(this.armLift);let w=new K(new df(.009,.002,12,32),i);w.rotation.y=Math.PI/2,this.armLift.add(w);let T=this.armLen-.03,E=new K(new q(.0032,.0034,T,20),c);E.rotation.z=Math.PI/2,E.position.x=T/2,E.castShadow=!0;let D=new K(new q(.012,.012,.028,32),a);D.rotation.z=Math.PI/2,D.position.x=-.03,D.castShadow=!0;let O=new K(new q(.003,.003,.03,12),c);O.rotation.z=Math.PI/2,O.position.x=-.012;let k=new U;k.position.x=T,k.rotation.y=.38;let A=new K(new s2(.036,.004,.017,2,.0015),a);A.position.set(.016,-.002,0);let j=new K(new s2(.018,.011,.013,2,.002),l);j.position.set(.02,-.0095,0);let M=new K(new q(.0012,.0012,.014,8),i);M.rotation.x=Math.PI/2,M.position.set(.006,-.001,.012),A.castShadow=j.castShadow=!0,k.add(A,j,M),this.armLift.add(E,D,O,k),this.group.add(this.arm);let N=new K(new q(.0035,.004,.032,16),i);N.position.set(.218,u2.plinthH+.016,.095),N.castShadow=!0;let ee=new K(new df(.005,.0013,8,16,Math.PI),l);ee.position.set(.218,u2.plinthH+.034,.095),ee.rotation.y=Math.PI/2,this.group.add(N,ee),this.yaw=this.restYaw(),this.applyArm()}yawForRadius(e){let{x:t,y:n}=this.pivot,r=Math.hypot(t,n),i=this.armLen,a=(e*e-r*r-i*i)/(2*i);return-(Math.atan2(n,t)-Math.acos(Math.max(-1,Math.min(1,a/r))))}restYaw(){return-Math.atan2(.095-this.pivot.y,.218-this.pivot.x)-.02}applyArm(){this.arm.rotation.y=this.yaw,this.armLift.rotation.z=.055*this.lift}stylus(e=new B){let t=-this.yaw;return e.set(this.pivot.x+Math.cos(t)*this.armLen,u2.vinylTop,this.pivot.y+Math.sin(t)*this.armLen)}get spinning(){return this.spinSpeed}get platterAngle(){return this.angle}update(e,t){let n=this.motorOn?.55555*Math.PI*2:0;this.spinSpeed+=(n-this.spinSpeed)*Math.min(1,e*(this.motorOn?1.6:.9)),this.angle-=this.spinSpeed*e,this.spinner.rotation.y=this.angle,d2.uSpin.value=-this.angle,d2.uTime.value=t;let r=this.armEngaged>.5,i=(r?this.yawForRadius(this.grooveR):this.restYaw())-this.yaw,a=!r||Math.abs(i)>.01;this.lift+=(+!!a-this.lift)*Math.min(1,e*(a?6:2.2)),this.lift>.85||!r?this.yaw+=i*Math.min(1,e*1.8):this.yaw+=i*Math.min(1,e*4),this.applyArm(),this.ledMat.emissiveIntensity=this.motorOn?2.6:.5}setIsland(e){this.labelMesh.position.y=u2.vinylTop+.0024+e,this.spindleParts[0].position.y=u2.vinylTop+.009+e,this.spindleParts[1].position.y=u2.vinylTop+.016+e}get stylusDown(){return this.armEngaged>.5&&this.lift<.08}},m2=`
varying vec2 vUv;
varying vec3 vN;
varying vec3 vV;
void main() {
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`,h2=`
uniform sampler2D uTex;
uniform float uTime, uPower, uStatic, uRoll, uBright, uAspect;
uniform vec3 uLampDir;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vV;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float rbox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main() {
  vec2 c = vUv * 2.0 - 1.0;
  // rounded tube face
  float d = rbox(c * vec2(uAspect, 1.0), vec2(uAspect, 1.0) * 0.985, 0.22);
  if (d > 0.0) discard;
  // barrel distortion
  vec2 bc = c * (1.0 + 0.07 * dot(c, c));
  vec2 uv = bc * 0.5 + 0.5;
  // power on/off: the picture collapses to a line, then a dot
  float pw = clamp(uPower, 0.0, 1.0);
  float sy = smoothstep(0.0, 0.55, pw), sx = smoothstep(0.0, 0.25, pw);
  vec2 pc = bc / vec2(max(sx, 0.002), max(sy * sy, 0.004));
  float inside = step(abs(pc.x), 1.0) * step(abs(pc.y), 1.0);
  uv = pc * 0.5 + 0.5;
  // analog line jitter
  float line = floor(uv.y * 240.0);
  float jit = (hash(vec2(line, floor(uTime * 30.0))) - 0.5) * 0.0025 * (1.0 + uStatic * 8.0);
  uv.x += jit + sin(uv.y * 40.0 + uTime * 3.0) * 0.0006;
  vec3 col;
  col.r = texture2D(uTex, uv + vec2(0.0012, 0.0)).r;
  col.g = texture2D(uTex, uv).g;
  col.b = texture2D(uTex, uv - vec2(0.0012, 0.0)).b;
  // static snow
  float n = hash(uv * vec2(640.0, 480.0) + fract(uTime * 13.7) * 100.0);
  float snow = mix(n, hash(vec2(line, uTime)), 0.3);
  col = mix(col, vec3(snow) * 0.9, clamp(uStatic, 0.0, 1.0));
  // scanlines + aperture grille
  float scan = 0.72 + 0.28 * sin(uv.y * 480.0 * 3.14159);
  float px = fract(vUv.x * 900.0 / 3.0);
  vec3 grille = vec3(step(px, 0.333), step(0.333, px) * step(px, 0.666), step(0.666, px)) * 0.5 + 0.62;
  col *= scan * grille;
  // rolling hum bar
  float bar = smoothstep(0.0, 0.12, abs(fract(uv.y * 0.5 - uTime * 0.07 + uRoll) - 0.5));
  col *= 0.88 + 0.12 * bar;
  // tube vignette and phosphor glow
  float vig = smoothstep(1.35, 0.2, length(c * vec2(0.9, 1.0)));
  col *= vig * inside * uBright;
  if (uPower > 0.0 && uPower < 0.6) col += vec3(0.9, 0.95, 1.0) * (1.0 - smoothstep(0.0, 0.02, abs(pc.y * sy * sy))) * smoothstep(0.6, 0.3, pw) * inside * 2.5;
  // curved glass: fresnel reflection of the warm room + a soft window streak
  float fr = pow(1.0 - max(dot(normalize(vN), normalize(vV)), 0.0), 3.0);
  vec3 refl = vec3(0.10, 0.07, 0.05) * (0.4 + fr * 2.0);
  float streak = smoothstep(0.08, 0.0, abs(c.x * 0.6 + c.y * 0.8 - 0.55)) * 0.06;
  float lampSpot = pow(max(dot(reflect(-normalize(vV), normalize(vN)), normalize(uLampDir)), 0.0), 60.0) * 0.5;
  col += refl + vec3(1.0, 0.85, 0.65) * (streak + lampSpot);
  col += vec3(0.02, 0.025, 0.03) * (1.0 - inside);   // dark grey glass when off
  gl_FragColor = vec4(col, 1.0);
}`,g2=class{constructor(e){this.group=new U,this.screenSize={w:.255,h:.192},this.knobs=[],this.powerTarget=0,this.staticUntil=0;let t=ey({seed:17,dark:[34,16,8],light:[96,50,26],rings:8,w:512,h:256}),n=new Cf({map:t.map,roughnessMap:t.roughnessMap,roughness:.5,clearcoat:.6,clearcoatRoughness:.25}),r=new Cf({color:1709330,roughness:.35,clearcoat:.5}),i=new Cf({color:0xc09658,metalness:1,roughness:.28}),a=new K(new s2(.43,.33,.3,4,.022),n);a.position.y=.21500000000000002,a.castShadow=a.receiveShadow=!0,this.group.add(a);let o=-.055,s=.22500000000000003,c=new K(new s2(this.screenSize.w+.035,this.screenSize.h+.035,.02,4,.02),r);c.position.set(o,s,.152),this.group.add(c);let l=new sf(this.screenSize.w,this.screenSize.h,40,40),u=l.attributes.position;for(let e=0;e<u.count;e++){let t=u.getX(e)/(this.screenSize.w/2),n=u.getY(e)/(this.screenSize.h/2);u.setZ(e,.014*(1-t*t*.6)*(1-n*n*.6))}l.computeVertexNormals(),this.screenMat=new bf({vertexShader:m2,fragmentShader:h2,uniforms:{uTex:{value:e},uTime:{value:0},uPower:{value:0},uStatic:{value:0},uRoll:{value:0},uBright:{value:1.6},uAspect:{value:this.screenSize.w/this.screenSize.h},uLampDir:{value:new B(.6,.6,.5)}}}),this.screen=new K(l,this.screenMat),this.screen.position.set(o,s,.156),this.group.add(this.screen);let d=ry();d.repeat.set(5,1);for(let[e,t]of[[.09,.022],[.035,.018]]){let n=new U,i=new K(new q(t*1.25,t*1.3,.006,40),r),a=new K(new q(t,t,.018,40),new Cf({color:0xc09658,metalness:1,roughness:.3,bumpMap:d,bumpScale:1.2}));a.position.y=.012;let o=new K(new vl(.002,.002,t*.9),new ds({color:0xf0e0c0}));o.position.set(0,.0215,t*.45),n.add(i,a,o),n.rotation.x=Math.PI/2,n.position.set(.147,.21500000000000002+e-.02,.153),this.group.add(n),this.knobs.push(n)}let f=function(){let[e,t]=Tv(256,256);t.fillStyle=`#3a2c1e`,t.fillRect(0,0,256,256);for(let e=0;e<256;e+=2)for(let n=0;n<256;n+=2){let r=((n>>1)+(e>>1))%2?.1:-.05;t.fillStyle=`rgba(${r>0?`220,190,140`:`0,0,0`},${Math.abs(r)+Math.random()*.06})`,t.fillRect(n,e,2,2)}return Ev(e,!0,!0)}();f.repeat.set(2,3);let p=new K(new s2(.085,.11,.006,2,.006),new Sf({map:f,roughness:.95}));p.position.set(.147,.13,.151),this.group.add(p);for(let e=0;e<6;e++){let t=new K(new vl(.086,.003,.004),i);t.position.set(.147,.08500000000000002+e*.018,.156),this.group.add(t)}let m=new K(new vl(.06,.008,.002),i);m.position.set(o,.05+.022,.152),this.group.add(m);for(let e of[-1,1])for(let t of[-1,1]){let r=new K(new q(.008,.005,.06,12),n);r.position.set(e*(.215-.05),.028,t*(.15-.05)),r.rotation.z=-e*.18,r.rotation.x=t*.12,r.castShadow=!0,this.group.add(r)}let h=new U,g=new K(new uf(.018,24,12,0,Math.PI*2,0,Math.PI/2),r);h.add(g);for(let e of[-1,1]){let t=new K(new q(.0018,.0025,.32,8),new Cf({color:0xcfcfd4,metalness:1,roughness:.15}));t.position.set(e*.085,.14,0),t.rotation.z=-e*.55,t.castShadow=!0;let n=new K(new uf(.004,10,8),i);n.position.set(e*.17,.27,0),h.add(t,n)}h.position.set(.02,.38,-.03),h.rotation.y=.3,this.group.add(h),this.light=new lm(0x9bb8ff,0,1.6,2),this.light.position.set(o,s,.3),this.group.add(this.light)}screenWorld(e=new B){return this.screen.getWorldPosition(e)}power(e){this.powerTarget=+!!e}channelChange(e,t=.7){this.staticUntil=e+t,this.knobs[0].rotation.y+=Math.PI/6}update(e,t,n){let r=this.screenMat.uniforms,i=r.uPower.value;r.uPower.value=i+(this.powerTarget-i)*Math.min(1,t*(this.powerTarget?1.4:3.5)),r.uTime.value=e;let a=+(e<this.staticUntil);r.uStatic.value+=(Math.max(a,.035)-r.uStatic.value)*Math.min(1,t*12),this.light.intensity=r.uPower.value*(.12+n*.25+r.uStatic.value*.25)}},X={root:0,spine:1,chest:2,neck:3,head:4,uaR:5,faR:6,hR:7,uaL:8,faL:9,hL:10,thR:11,shR:12,ftR:13,thL:14,shL:15,ftL:16},_2=.29,v2=.25,y2=new B(.19,.012,.44),b2=new W(`#a36d49`),x2=new W(`#e0101c`),S2=new W(`#17161d`),C2=new W(`#18233f`);function w2(e,t,n,r){e.pos.push(t.x,t.y,t.z),e.nor.push(0,0,0),e.col.push(n.r,n.g,n.b);let i=[...r].sort((e,t)=>t[1]-e[1]).slice(0,4);for(;i.length<4;)i.push([0,0]);let a=i.reduce((e,t)=>e+t[1],0)||1;for(let[t,n]of i)e.si.push(t),e.sw.push(n/a)}function T2(e,t,n,r,i,a,o=18,s=!0,c=!0){let l=n.clone().sub(t),u=l.length();l.normalize();let d=r.clone().sub(l.clone().multiplyScalar(r.dot(l))).normalize(),f=d.clone().cross(l).normalize(),p=e.pos.length/3;for(let n of i){let r=t.clone().addScaledVector(l,n.t*u).addScaledVector(d,n.dy??0);for(let t=0;t<o;t++){let i=t/o*Math.PI*2,s=r.clone().addScaledVector(f,Math.cos(i)*n.rx).addScaledVector(d,Math.sin(i)*n.ry);w2(e,s,a(s,i,n.t),n.w)}}for(let t=0;t<i.length-1;t++)for(let n=0;n<o;n++){let r=p+t*o+n,i=p+t*o+(n+1)%o,a=r+o,s=i+o;e.idx.push(r,a,i,i,a,s)}let m=(n,r)=>{let s=i[n],c=t.clone().addScaledVector(l,s.t*u+(r?1:-1)*Math.min(s.rx,s.ry)*.6).addScaledVector(d,s.dy??0),f=e.pos.length/3;w2(e,c,a(c,0,s.t),s.w);for(let t=0;t<o;t++){let i=p+n*o+t,a=p+n*o+(t+1)%o;r?e.idx.push(i,a,f):e.idx.push(a,i,f)}};s&&m(0,!1),c&&m(i.length-1,!0)}function E2(e,t,n,r,i,a=20,o=14){let s=e.pos.length/3;for(let s=0;s<=o;s++){let c=s/o*Math.PI;for(let o=0;o<=a;o++){let s=o/a*Math.PI*2,l=new B(Math.sin(c)*Math.cos(s),Math.sin(c)*Math.sin(s),Math.cos(c)),u=new B(t.x+l.x*n.x,t.y+l.y*n.y,t.z+l.z*n.z);w2(e,u,i(u,l),r)}}for(let t=0;t<o;t++)for(let n=0;n<a;n++){let r=s+t*(a+1)+n,i=r+1,o=r+a+1,c=o+1;e.idx.push(r,o,i,i,o,c)}}var e4=[[0,.02,-.03,.43],[.09,.04,-.11,.51],[.2,.11,-.3,.36],[.33,0,-.42,.07],[.45,-.03,-.3,-.24],[.53,.05,-.13,-.45],[.58,.1,.02,-.44],[.68,.21,.15,-.2],[.8,.24,.17,.1],[.9,.14,.08,.33]],t4=[[0,.25,1,0],[.2,.75,.75,0],[.4,.9,.35,0],[.55,.7,.5,-.2],[.68,.45,1,-.3],[.85,.35,1,.1]];function n4(e,t,n){let r=e.length,i=0;for(;i<r-1&&e[i+1][0]<=t;)i++;let a=e[(i-1+r)%r],o=e[i],s=e[(i+1)%r],c=e[(i+2)%r],l=o[0],u=i+1<r?s[0]:s[0]+1,d=(t-l)/Math.max(1e-4,u-l),f=(e,t,n,r)=>.5*(2*t+(-e+n)*d+(2*e-5*t+4*n-r)*d*d+(-e+3*t-3*n+r)*d*d*d);return n.set(f(a[1],o[1],s[1],c[1]),f(a[2],o[2],s[2],c[2]),f(a[3],o[3],s[3],c[3]))}var r4=new H,i4=new B,a4=new B,o4=new B;function s4(e,t,n){return o4.copy(e).normalize(),a4.copy(t).addScaledVector(o4,-t.dot(o4)).normalize(),i4.crossVectors(a4,o4),r4.makeBasis(i4,a4,o4),n.setFromRotationMatrix(r4)}var c4=class e{constructor(e){this.group=new U,this.body=new U,this.cycle=1.45,this.phase=0,this.strokes=0,this.lastP=0,this.breathing=0,this.qa=new rr,this.qb=new rr,this.tmp=new B,this.pole=new B,this.events=[],this.handWorld=[new B,new B],this.headWorld=new B,this.feetWorld=[new B,new B],this.mouthWorld=new B;let t=e?.geometry??function(){let e={pos:[],nor:[],col:[],idx:[],si:[],sw:[]},t=new B(0,1,0),n=[{z:-.13,rx:.12,ry:.085,w:[[X.root,1]]},{z:-.07,rx:.165,ry:.105,w:[[X.root,1]],dy:.005},{z:.02,rx:.172,ry:.1,w:[[X.root,1]]},{z:.11,rx:.148,ry:.092,w:[[X.root,.6],[X.spine,.4]]},{z:.2,rx:.13,ry:.088,w:[[X.spine,1]]},{z:.28,rx:.142,ry:.098,w:[[X.spine,.5],[X.chest,.5]]},{z:.35,rx:.158,ry:.108,w:[[X.chest,1]],dy:-.006},{z:.42,rx:.175,ry:.1,w:[[X.chest,1]]},{z:.47,rx:.16,ry:.085,w:[[X.chest,1]]},{z:.51,rx:.09,ry:.06,w:[[X.chest,.5],[X.neck,.5]]},{z:.56,rx:.052,ry:.052,w:[[X.neck,1]]}],r=n.map(e=>e.z),i=r[0],a=r[r.length-1];T2(e,new B(0,0,i),new B(0,0,a),t,n.map(e=>({t:(e.z-i)/(a-i),rx:e.rx,ry:e.ry,w:e.w,dy:e.dy})),(e,t)=>{let n=Math.abs(Math.cos(t)),r=Math.sin(t)>0;return e.z>.5?b2:e.z>.44?Math.abs(Math.abs(e.x)-.085)<.028?n>.85?S2:x2:b2:r&&e.z>.24&&Math.abs(e.x)<.07?b2:n>.86?S2:x2},22);let o=new B(0,-.005,.665);E2(e,o,new B(.078,.092,.112),[[X.head,1]],e=>{let t=e.clone().sub(o);return t.z>-.035&&t.y>-.045-(t.z+.04)*.25?C2:b2},24,16),E2(e,new B(0,-.075,.628),new B(.03,.03,.045),[[X.head,1]],()=>b2,10,8);for(let n of[-1,1]){let r=n<0?X.uaR:X.uaL,i=n<0?X.faR:X.faL,a=n<0?X.hR:X.hL,o=new B(y2.x*n,y2.y,y2.z),s=o.clone().add(new B(0,0,_2)),c=s.clone().add(new B(0,0,v2)),l=c.clone().add(new B(0,0,.17));T2(e,o.clone().add(new B(0,0,-.03)),s,t,[{t:0,rx:.052,ry:.058,w:[[X.chest,.5],[r,.5]]},{t:.15,rx:.056,ry:.055,w:[[r,1]]},{t:.5,rx:.045,ry:.043,w:[[r,1]]},{t:.92,rx:.036,ry:.034,w:[[r,.7],[i,.3]]},{t:1,rx:.035,ry:.033,w:[[r,.5],[i,.5]]}],()=>b2,14,!0,!1),T2(e,s,c,t,[{t:0,rx:.035,ry:.033,w:[[r,.5],[i,.5]]},{t:.1,rx:.036,ry:.034,w:[[i,1]]},{t:.35,rx:.037,ry:.032,w:[[i,1]]},{t:1,rx:.024,ry:.018,w:[[i,.6],[a,.4]]}],()=>b2,14,!1,!1),T2(e,c,l,t,[{t:0,rx:.024,ry:.018,w:[[i,.5],[a,.5]]},{t:.35,rx:.042,ry:.014,w:[[a,1]]},{t:.8,rx:.036,ry:.011,w:[[a,1]]},{t:1,rx:.018,ry:.008,w:[[a,1]]}],()=>b2,12,!1,!0)}for(let n of[-1,1]){let r=n<0?X.thR:X.thL,i=n<0?X.shR:X.shL,a=n<0?X.ftR:X.ftL,o=new B(.09*n,-.005,-.02),s=o.clone().add(new B(0,0,-.43)),c=s.clone().add(new B(0,0,-.41)),l=c.clone().add(new B(0,0,-.22));T2(e,o,s,t,[{t:0,rx:.083,ry:.085,w:[[X.root,.5],[r,.5]]},{t:.12,rx:.085,ry:.085,w:[[r,1]]},{t:.55,rx:.068,ry:.066,w:[[r,1]]},{t:.92,rx:.05,ry:.05,w:[[r,.7],[i,.3]]},{t:1,rx:.048,ry:.048,w:[[r,.5],[i,.5]]}],(e,t,n)=>n<.06&&Math.sin(t)>-.2?Math.abs(Math.cos(t))>.8?S2:x2:b2,16,!0,!1),T2(e,s,c,t,[{t:0,rx:.048,ry:.048,w:[[r,.5],[i,.5]]},{t:.25,rx:.052,ry:.058,w:[[i,1]],dy:.008},{t:.6,rx:.04,ry:.042,w:[[i,1]]},{t:1,rx:.028,ry:.03,w:[[i,.6],[a,.4]]}],()=>b2,14,!1,!1),T2(e,c,l,t,[{t:0,rx:.028,ry:.03,w:[[i,.5],[a,.5]]},{t:.3,rx:.036,ry:.024,w:[[a,1]],dy:-.01},{t:.75,rx:.04,ry:.016,w:[[a,1]],dy:-.012},{t:1,rx:.022,ry:.01,w:[[a,1]],dy:-.01}],()=>b2,12,!1,!0)}let s=new Eo;return s.setAttribute(`position`,new G(e.pos,3)),s.setAttribute(`color`,new G(e.col,3)),s.setAttribute(`skinIndex`,new po(e.si,4)),s.setAttribute(`skinWeight`,new G(e.sw,4)),s.setIndex(e.idx),s.computeVertexNormals(),s}();this.material=e?.material??new Cf({vertexColors:!0,roughness:.38,metalness:0,clearcoat:.55,clearcoatRoughness:.25,sheen:.4,sheenColor:new W(`#ffd9c0`),sheenRoughness:.5}),this.bones=function(){let e=[],t=(t,n,r,i)=>{let a=new sc;return a.position.set(n,r,i),t&&t.add(a),e.push(a),a},n=t(null,0,0,0),r=t(t(n,0,0,.12),0,0,.18);t(t(r,0,0,.22),0,0,.08);for(let e of[-1,1])t(t(t(r,y2.x*e,y2.y,y2.z-.3),0,0,_2),0,0,v2);for(let e of[-1,1])t(t(t(n,.09*e,-.005,-.02),0,0,-.43),0,0,-.41);return e}(),this.mesh=new oc(t,this.material),this.mesh.add(this.bones[0]),this.mesh.bind(new dc(this.bones)),this.mesh.frustumCulled=!1,this.body.add(this.mesh);let n=new Cf({color:658450,metalness:.6,roughness:.08,clearcoat:1,iridescence:.6}),r=this.bones[X.head];for(let e of[-1,1]){let t=new K(new uf(1,16,10),n);t.scale.set(.024,.014,.017),t.position.set(.032*e,-.083,.072),r.add(t)}let i=new K(new df(.083,.0045,6,40),new Sf({color:1052696,roughness:.6}));i.rotation.y=Math.PI/2,i.position.set(0,-.01,.06),i.scale.set(1,1.08,1),r.add(i),this.group.add(this.body)}twin(){return new e({geometry:this.mesh.geometry,material:this.material})}pose(e,t=0){this.events.length=0;let n=this.phase;this.phase=(this.phase+e/this.cycle)%1;let r=this.phase,i=(r+.5)%1;(n<.5&&r>=.5||r<n)&&this.strokes++;let a=this.strokes%3==0,o=r<.5?1:-1,s=a?Math.max(0,Math.sin(Math.PI*Math.min(1,Math.max(0,((o===1?i:r)-.5)/.38)))):0;this.breathing+=(s*o-this.breathing)*Math.min(1,e*10);let c=.68*Math.sin(2*Math.PI*(r-.05))*(1+t*.08),l=this.bones;l[X.root].quaternion.setFromEuler(new si(.02*Math.sin(2*Math.PI*3*r),0,c*.55)),l[X.root].position.y=.01*Math.sin(2*Math.PI*3*r+1),l[X.spine].quaternion.setFromEuler(new si(0,0,c*.2)),l[X.chest].quaternion.setFromEuler(new si(0,0,c*.25));let u=this.breathing*.95;l[X.neck].quaternion.setFromEuler(new si(.05,0,u*.4)),l[X.head].quaternion.setFromEuler(new si(-.06+Math.abs(this.breathing)*.08,0,u*.6)),this.arm(-1,r,l[X.uaR],l[X.faR],l[X.hR]),this.arm(1,i,l[X.uaL],l[X.faL],l[X.hL]);for(let e of[-1,1]){let t=2*Math.PI*3*r+(e<0?0:Math.PI),n=e<0?l[X.thR]:l[X.thL],i=e<0?l[X.shR]:l[X.shL],a=e<0?l[X.ftR]:l[X.ftL];n.quaternion.setFromEuler(new si(.17*Math.sin(t),0,-c*.15+e*.02)),i.quaternion.setFromEuler(new si(.22+.24*Math.sin(t+1.3),0,0)),a.quaternion.setFromEuler(new si(-.18+.16*Math.sin(t+2.2),0,e*.12))}for(let[e,t,a]of[[-1,r,n],[1,i,(n+.5)%1]])a>.9&&t<.1&&this.events.push({kind:`entry`,side:e,at:new B}),a<.58&&t>=.58&&this.events.push({kind:`exit`,side:e,at:new B});a&&Math.abs(this.breathing)>.85&&this.lastP<.85&&this.events.push({kind:`breath`,side:o,at:new B}),this.lastP=Math.abs(this.breathing)}arm(e,t,n,r,i){let a=n4(e4,t,this.tmp);a.x*=e,n4(t4,t,this.pole),this.pole.x*=e;let o=Math.min(.535,Math.max(.059999999999999984,a.length())),s=a.clone().normalize(),c=(_2*_2+o*o-v2*v2)/(2*_2*o),l=Math.sqrt(Math.max(0,1-c*c)),u=this.pole.clone().addScaledVector(s,-this.pole.dot(s)).normalize(),d=s.clone().multiplyScalar(_2*c).addScaledVector(u,_2*l),f=s.clone().multiplyScalar(o),p=d.clone().normalize(),m=f.clone().sub(d).normalize();s4(p,u,this.qa),n.quaternion.copy(this.qa),s4(m,u,this.qb),r.quaternion.copy(this.qa).invert().multiply(this.qb);let h=t>.12&&t<.55?Math.sin((t-.12)/.43*Math.PI):0;i.quaternion.setFromEuler(new si(.35*h-.1,0,0))}probes(){let e=this.bones;this.mesh.updateMatrixWorld(!0),e[X.hR].localToWorld(this.handWorld[0].set(0,0,.1)),e[X.hL].localToWorld(this.handWorld[1].set(0,0,.1)),e[X.head].localToWorld(this.headWorld.set(0,0,.1)),e[X.head].localToWorld(this.mouthWorld.set(0,-.09,.03)),e[X.ftR].localToWorld(this.feetWorld[0].set(0,0,-.15)),e[X.ftL].localToWorld(this.feetWorld[1].set(0,0,-.15))}},l4=uy.R,u4=uy.islandR,d4=(uy.R+uy.islandR)/2,f4=e=>(e=(e=>Math.min(1,Math.max(0,e)))(e))*e*(3-2*e),p4=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r));function m4(e,t,n,r,i,a,o=1,s=.024){let c=Math.sin(a),l=Math.cos(a),u=s*.5,d=t.height(n+c*u,r+l*u),f=t.height(n-c*u,r-l*u),p=t.height(n+l*u,r-c*u),m=t.height(n-l*u,r+c*u),h=(d+f+p+m)*.25,g=Math.max(-.21,Math.min(.21,-Math.atan2(d-f,s)*o)),_=Math.max(-.21,Math.min(.21,Math.atan2(p-m,s)*o)),v=e.userData;(v.fh===void 0||Math.abs(v.fh-h)>.02)&&(v.fh=h,v.fp=g,v.fr=_);let y=Math.min(1,t.dt*4),b=Math.min(1,t.dt*1.8);v.fh+=(h-v.fh)*y,v.fp+=(g-v.fp)*b,v.fr+=(_-v.fr)*b,e.position.set(n,v.fh-i,r),e.rotation.set(v.fp,a,v.fr,`YXZ`)}var Z=(e,t=.6,n=0,r={})=>new Sf({color:e,roughness:t,metalness:n,...r}),h4=(e,t=2)=>new Sf({color:0,emissive:e,emissiveIntensity:t,roughness:1});function Q(e,t,n=!0){let r=new K(e,t);return r.castShadow=n,r}var g4=`
varying vec2 vUv; varying float vViewZ; varying vec3 vN; varying vec3 vV;
void main() {
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vViewZ = -mv.z; vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`,_4=`
uniform vec3 uColor; uniform float uOpacity; uniform float uMode;
uniform sampler2D uDepth; uniform vec2 uRes; uniform mat4 uInvProj;
varying vec2 vUv; varying float vViewZ; varying vec3 vN; varying vec3 vV;
void main() {
  vec2 suv = gl_FragCoord.xy / uRes;
  float z = texture2D(uDepth, suv).x;
  vec4 vp = uInvProj * vec4(suv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
  float sceneZ = z >= 0.99999 ? 1e6 : -vp.z / vp.w;
  float soft = clamp((sceneZ - vViewZ) / 0.006, 0.0, 1.0);
  if (soft <= 0.0) discard;
  float a;
  if (uMode < 0.5) {            // beam: bright core seen side-on, fading at both ends
    float face = pow(abs(dot(normalize(vN), normalize(vV))), 1.6);
    a = face * smoothstep(0.0, 0.35, vUv.y) * (0.35 + 0.65 * smoothstep(1.0, 0.75, vUv.y));
  } else if (uMode < 1.5) {     // halo: a soft disc on a plane
    float d = length(vUv - 0.5) * 2.0;
    a = pow(max(0.0, 1.0 - d), 2.2);
  } else {                      // flat
    a = 1.0;
  }
  gl_FragColor = vec4(uColor * (uOpacity * a * soft), 1.0);
}`,v4=class{constructor(e){this.shared=e}mat(e,t=.5,n=`beam`){return new bf({uniforms:{uColor:{value:new W(e)},uOpacity:{value:t},uMode:{value:n===`beam`?0:n===`halo`?1:2},...this.shared},vertexShader:g4,fragmentShader:_4,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,side:2})}halo(e,t,n=1){let r=new K(new sf(t,t),this.mat(e,n,`halo`));return r.userData.billboard=!0,r}};function y4(e){e.traverse(e=>{e.geometry&&e.geometry.dispose();let t=e.material?Array.isArray(e.material)?e.material:[e.material]:[];for(let e of t){for(let t of Object.values(e))t instanceof yr&&t.dispose();e.dispose()}})}var b4=class{constructor(e,t){this.factories=t,this.root=new U,this.glowRoot=new U,this.beats=[],this.live=[],this.tmpQ=new rr;let n=e.material.uniforms;this.kit=new v4({uDepth:n.uDepth,uRes:n.uRes,uInvProj:n.uInvProj}),this.root.name=`stage`,this.glowRoot.name=`stage-glow`}place(e){this.root.position.copy(e),this.glowRoot.position.copy(e)}set(e,t){for(let e of this.live)e.leaving=!0;let n=function(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}(t);this.beats=e.map(()=>0),e.forEach(([e,t],r)=>{let i=this.factories[e];if(!i){console.warn(`stage: no actor "${e}"`);return}let a=i(t??{},n,this.kit);a.group.visible=!1,this.root.add(a.group),a.glow&&(a.glow.visible=!1,this.glowRoot.add(a.glow)),this.live.push({actor:a,a:0,leaving:!1,slot:r,beats:0})})}get kinds(){return this.live.filter(e=>!e.leaving).length}update(e,t){t.getWorldQuaternion(this.tmpQ);for(let t=this.live.length-1;t>=0;t--){let n=this.live[t],r=n.leaving?0:+(e.rise>.6&&!e.hold);n.a=r>n.a?Math.min(r,n.a+e.dt/3.5):Math.max(r,n.a-e.dt/2.2),n.leaving||(n.beats=this.beats[n.slot]??0);let i=n.actor.group,a=n.actor.glow;if(n.leaving&&n.a<=0){this.root.remove(i),y4(i),a&&(this.glowRoot.remove(a),y4(a)),this.live.splice(t,1);continue}let o=n.a>.001;if(i.visible=o,a&&(a.visible=o),!o)continue;let s=f4(n.a),c=n.actor.s??1;i.scale.setScalar(c),i.position.y=(n.actor.own?0:-(1-s)*(n.actor.h*c+.015))+e.y*(1-c),a&&(a.scale.setScalar(c),a.position.y=i.position.y),n.actor.update(e,s,n.beats),a&&a.traverse(e=>{e.userData.billboard&&(e.quaternion.copy(this.tmpQ),e.parent&&e.quaternion.premultiply(e.parent.getWorldQuaternion(new rr).invert()))})}}clear(){for(let e of this.live)this.root.remove(e.actor.group),y4(e.actor.group),e.actor.glow&&(this.glowRoot.remove(e.actor.glow),y4(e.actor.glow));this.live=[]}};function x4(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Eo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=S4(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=S4(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function S4(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new fo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var C4=new wi,w4=new B,T4=(e,t)=>{let n=Number(e.n??70),r=String(e.modo??`roda`),i=new uf(1,10,6);i.scale(.0011,.0013,.0036);let a=new xl(.0012,.0022,4);a.rotateX(-Math.PI/2),a.scale(.3,1,1),a.translate(0,0,-.0042),a.deleteAttribute(`uv`),i.deleteAttribute(`uv`);let o=x4([i.toNonIndexed(),a.toNonIndexed()]),s=new W(String(e.cor??`#cfdde3`)),c=new bc(o,Z(s,.28,.85,{emissive:s.clone().multiplyScalar(r===`luz`?.55:.08)}),n);c.frustumCulled=!1;let l=new U;l.add(c);let u=Array.from({length:n},()=>[t(),t(),t(),t()]),d=0,f=0,p=t()<.5?1:-1,m=t()*6.28;return{group:l,h:.07,update(e,t,i){i>f&&(f=i,d=1,p=-p),d=p4(d,0,.6,e.dt),m+=p*e.dt*(.22+e.bands.level*.1+d*.5);let a=Math.max(.006,e.y);for(let i=0;i<n;i++){let[n,o,s,l]=u[i],f=m+(n-.5)*1.1+Math.sin(e.t*.7+i*1.7)*.05,h=d4+(o-.5)*.05+d*(o-.5)*.05,g=a*(.62+.3*s)+Math.sin(e.t*.9+i)*.003;if(r===`abismo`){let t=.5+.5*Math.sin(e.t*.16+n*6.28);h=u4*1.2+(l4*.9-u4*1.2)*(.3+.7*t)+(o-.5)*.02,g=a*(.08+.55*t*s),f+=e.t*.2*(1-t)}h=Math.min(l4*.94,Math.max(u4*1.15,h)),C4.position.set(Math.cos(f)*h,g,Math.sin(f)*h),C4.rotation.set(Math.sin(e.t*1.3+i)*.15,-f+(p>0?Math.PI:0)+Math.sin(e.t*11+l*30)*.18,0),C4.scale.setScalar(t*(1.3+.7*l)),C4.updateMatrix(),c.setMatrixAt(i,C4.matrix)}c.instanceMatrix.needsUpdate=!0}}},E4=(e,t,n)=>{let r=Number(e.n??5),i=new of([[0,.006],[.0028,.0057],[.0048,.0042],[.0058,.002],[.0062,2e-4],[.0055,-4e-4]].map(([e,t])=>new z(e,t)),20),a=new U,o=new U,s=[];for(let e=0;e<r;e++){let e=new W().setHSL(.52+t()*.25,.7,.62),r=Q(i,Z(e,.2,0,{emissive:e,emissiveIntensity:.9,transparent:!0,opacity:.62,side:2}),!1),c=[];for(let t=0;t<7;t++){let t=new cl(new Eo().setAttribute(`position`,new fo(new Float32Array(36),3)),new el({color:e.clone().multiplyScalar(1.6),transparent:!0,opacity:.55}));t.frustumCulled=!1,c.push(t),a.add(t)}let l=n.halo(e,.055,.5);a.add(r),o.add(l),s.push({bell:r,lines:c,halo:l,s:[t()*6.28,d4+(t()-.5)*.06,t(),2.2+t()*1.6]})}return{group:a,glow:o,h:.07,update(e,t){let n=Math.max(.01,e.y);for(let r of s){let[i,a,o,s]=r.s,c=(e.t/s+o)%1,l=Math.max(0,Math.sin(c*Math.PI*2))**2,u=i+e.t*.03,d=n*(.62+.28*(.5+.5*Math.sin(e.t*.11+o*9)))+l*.002,f=Math.cos(u)*a,p=Math.sin(u)*a;r.bell.position.set(f,d,p),r.bell.scale.set((1+l*.14)*t*1.9,(1-l*.2)*t*1.9,(1+l*.14)*t*1.9),r.halo.position.set(f,d+.002,p),r.halo.material.uniforms.uOpacity.value=(.35+.4*l+e.bands.high*.3)*t,r.lines.forEach((n,i)=>{let a=n.geometry.attributes.position.array,o=i/r.lines.length*Math.PI*2,s=.0085*(1+l*.1);for(let n=0;n<12;n++){let r=n/11;a[n*3]=f+Math.cos(o)*s*(1-r*.4)+Math.sin(e.t*1.6+r*5+i)*.0016*r,a[n*3+1]=d-6e-4-r*.03*t,a[n*3+2]=p+Math.sin(o)*s*(1-r*.4)+Math.cos(e.t*1.3+r*4+i)*.0016*r}n.geometry.attributes.position.needsUpdate=!0})}}}},e3=(e,t)=>{let n=new of([[0,0],[.0018,.004],[.0035,.012],[.0065,.026],[.0092,.042],[.0104,.056],[.0099,.066],[.0084,.072],[.0058,.0765],[.0025,.0779],[0,.078]].map(([e,t])=>new z(e,t)),28);n.rotateX(Math.PI/2),n.translate(0,0,-.0429),n.scale(1,.86,1);let r=n.attributes.normal,i=n.attributes.position,a=new Float32Array(i.count*3),o=new W(`#2a3a4c`),s=new W(`#a9b4b8`);for(let e=0;e<i.count;e++){let t=r.getY(e),n=i.getZ(e),c=f4((-t-.05)/.5);c>.2&&n>.002&&(c*=.82+.18*Math.sin(i.getX(e)*2600));let l=o.clone().lerp(s,c);a.set([l.r,l.g,l.b],e*3)}n.setAttribute(`color`,new fo(a,3));let c=new Sf({vertexColors:!0,roughness:.42,metalness:.05}),l=new U;l.add(Q(n,c));let u=new Tu;u.moveTo(0,0),u.bezierCurveTo(.006,.002,.014,.004,.019,.0105),u.bezierCurveTo(.012,.0085,.006,.009,0,.0035),u.bezierCurveTo(-.006,.009,-.012,.0085,-.019,.0105),u.bezierCurveTo(-.014,.004,-.006,.002,0,0);let d=new nf(u,{depth:.0012,bevelEnabled:!0,bevelThickness:4e-4,bevelSize:4e-4,bevelSegments:2,curveSegments:10});d.rotateX(Math.PI/2),d.translate(0,6e-4,0);let f=new U;f.position.z=-.0409;let p=Q(d,Z(`#26323f`,.45));p.rotation.y=Math.PI,f.add(p),l.add(f);for(let e of[-1,1]){let t=Q(new uf(1,10,6),Z(`#2c3b4b`,.45));t.scale.set(.011,.0012,.0035),t.position.set(e*.011,-.004,.012),t.rotation.set(.2,e*.5,e*-.5),l.add(t);let n=Q(new uf(8e-4,8,6),Z(`#05070a`,.2),!1);n.position.set(e*.0088,-.0012,.03),l.add(n)}let m=new U;m.add(l);let h=t()*6.28,g=-1,_=0,v=18;return{group:m,h:.07,update(e,t,n){n>_&&(_=n,g=0),h-=e.dt*(.16+e.bands.bass*.05);let r=d4+.006,i=Math.cos(h)*r,a=Math.sin(h)*r,o=Math.max(.012,e.y*.62),s=Math.sin(e.t*.5)*.06;if(g>=0){g+=e.dt/7;let t=Math.sin(Math.min(1,g)*Math.PI);if(o+=(e.y+.004-o)*t,s+=t*.35*Math.cos(Math.min(1,g)*Math.PI),t>.85&&Math.random()<e.dt*60){w4.set(i,e.y+.008,a);for(let t=0;t<3;t++)e.emit(Y.droplet,w4.x,w4.y,w4.z,(Math.random()-.5)*.04,.22+Math.random()*.12,(Math.random()-.5)*.04,1.3,.0012,e.foam)}g>.45&&g-e.dt/7<=.45&&(e.ripple(i,a,.004),e.ripple(i+.01,a,.003)),g>=1&&(g=-1)}else e.t>v&&e.y>.02&&(v=e.t+26+Math.random()*14,g=.2);l.position.set(i,o,a),l.rotation.set(-s,-h+Math.PI,Math.sin(e.t*.4)*.05,`YXZ`),f.rotation.x=Math.sin(e.t*1.7)*.4,l.scale.setScalar((.4+.6*t)*1.25)}}},t3=(e,t,n)=>{let r=Z(`#f6f3ec`,.75,0,{emissive:`#fff3dc`,emissiveIntensity:.25}),i=new U,a=new uf(1,14,10);a.scale(.0042,.0042,.0085),i.add(Q(a,r));let o=Q(new uf(.0031,12,8),r);o.position.set(0,.0032,.0075),i.add(o);let s=Q(new xl(7e-4,.0022,6),Z(`#d9a36a`,.5));s.rotation.x=Math.PI/2,s.position.set(0,.0028,.0108),i.add(s);let c=new xl(.0035,.008,3);c.rotateX(-Math.PI/2),c.scale(1,.25,1);let l=Q(c,r);l.position.set(0,8e-4,-.0098),i.add(l);let u=new Tu;u.moveTo(0,-.004),u.bezierCurveTo(.008,-.006,.016,-.004,.021,.001),u.bezierCurveTo(.014,.003,.006,.005,0,.004);let d=new lf(u,10),f=[-1,1].map(e=>{let t=new U;t.position.set(e*.002,.002,.001);let n=Q(d,new Sf({color:`#f8f6f0`,roughness:.8,side:2,emissive:`#fff3dc`,emissiveIntensity:.2}));return n.rotation.x=-Math.PI/2,e<0&&(n.scale.x=-1),t.add(n),i.add(t),t}),p=new U;p.add(i);let m=new U,h=n.halo(`#fff4d6`,.09,.35);m.add(h);let g=t()*6.28,_=-1,v=0;return{group:p,glow:m,h:.02,own:!0,update(e,t,n){n>v&&(v=n,_=0),g+=e.dt*.32;let r=.085+Math.sin(e.t*.21)*.012,a=e.y+.045+Math.sin(e.t*.6)*.008+(1-t)*.12,o=1;if(_>=0){_+=e.dt/5;let t=Math.sin(Math.min(1,_)*Math.PI);a+=(e.y+.004-a)*t,o=1-t*.6,_>.5&&_-e.dt/5<=.5&&e.ripple(Math.cos(g)*r,Math.sin(g)*r,.0025),_>=1&&(_=-1)}i.position.set(Math.cos(g)*r,a,Math.sin(g)*r),i.scale.setScalar(1.9),i.rotation.set(Math.sin(e.t*.6)*.1,-g,-.35,`YXZ`);let s=Math.sin(e.t*.37)>.55?.25:1,c=Math.sin(e.t*15*o)*.75*s+.15;f[0].rotation.z=c,f[1].rotation.z=-c,h.position.copy(i.position),h.material.uniforms.uOpacity.value=.3*t}}},n3=e=>{let t=Number(e.n??6),n=new W(String(e.cor??`#e9ff9a`)),r=0;return{group:new U,h:0,own:!0,update(e,i){for(r+=e.dt*t*i;r>1;){--r;let t=Math.random()*6.28,i=u4+Math.random()*(l4-u4);e.emit(Y.spark,Math.cos(t)*i,e.y+.006+Math.random()*.05,Math.sin(t)*i,(Math.random()-.5)*.006,(Math.random()-.3)*.004,(Math.random()-.5)*.006,3+Math.random()*3,.0016,n)}}}},r3=(e,t,n)=>{let r=new Cf({color:String(e.cor??`#efe6d3`),roughness:.95,sheen:1,sheenColor:new W(`#fff6e0`),sheenRoughness:.6}),i=Z(`#3a2f2a`,.7),a=Z(`#2a221d`,.6),o=new U,s=[];for(let e=0;e<26;e++){let e=t()*Math.PI*2,n=Math.acos(t()*2-1),r=new af(.0042+t()*.0018,1);r.translate(Math.sin(n)*Math.cos(e)*.0055,.0115+Math.cos(n)*.0048,Math.sin(n)*Math.sin(e)*.009),s.push(r)}let c=Q(x4(s),r);o.add(c);for(let[e,t]of[[-.0035,.0055],[.0035,.0055],[-.0035,-.0055],[.0035,-.0055]]){let n=Q(new q(.0011,9e-4,.0085,8),a);n.position.set(e,.0042,t),o.add(n)}let l=new U;l.position.set(0,.016,.0105),o.add(l);let u=Q(new uf(1,14,10),i);u.scale.set(.0032,.0034,.0046),u.position.z=.0018,l.add(u);let d=Q(new af(.0034,1),r);d.position.set(0,.0024,-4e-4),l.add(d);let f=[-1,1].map(e=>{let t=Q(new uf(1,10,6),i);return t.scale.set(.0028,8e-4,.0014),t.position.set(e*.0036,.0012,0),t.rotation.z=e*-.5,l.add(t),t});for(let e of[-1,1]){let t=Q(new uf(55e-5,6,5),Z(`#050505`,.1),!1);t.position.set(e*.0018,.0011,.0049),l.add(t)}let p=Q(new af(.0022,1),r);p.position.set(0,.0135,-.0105),o.add(p);let m=Number(e.ferido??0)>0;if(m){let e=Q(new uf(.0016,8,6),h4(`#a3001c`,.8),!1);e.position.set(.0058,.0125,.002),o.add(e)}o.rotation.y=.5;let h=new U;h.add(o);let g=new U,_=new K(new df(.013,7e-4,8,48),n.mat(String(e.halo??`#ffd98a`),1.2,`flat`));_.position.set(0,.032,.004),g.add(_);let v=n.halo(String(e.halo??`#ffd98a`),.08,.35);v.position.set(0,.026,0),g.add(v);let y=0,b=0,x=4;return{group:h,s:2.4,glow:g,h:.03,update(e,t,n){n>b&&(b=n,y=1),y=p4(y,n>0?.6:0,.15,e.dt);let r=e.y+.0025;o.position.y=r,_.position.y=r+.03,v.position.y=r+.024,c.scale.set(1,1+Math.sin(e.t*1.6)*.02,1),l.rotation.set(Math.sin(e.t*.3)*.08-y*.25,Math.sin(e.t*.23)*.35,0),f[0].rotation.x=Math.sin(e.t*3.1)>.97?.4:0,f[1].rotation.x=Math.sin(e.t*2.7+1)>.97?.4:0,p.position.x=Math.sin(e.t*6)*6e-4,_.material.uniforms.uOpacity.value=(.25+y*1.4)*t,v.material.uniforms.uOpacity.value=(.12+y*.5)*t,m&&e.t>x&&(x=e.t+2.5+Math.random()*3,w4.set(.0058,.0125,.002).applyEuler(o.rotation),w4.y+=r,e.emit(Y.droplet,w4.x,w4.y,w4.z,0,-.01,0,1.2,9e-4,new W(`#a3001c`)))}}},i3=(e,t,n)=>{let r=Z(`#f3d9a4`,.35,.2,{emissive:`#ffcf8a`,emissiveIntensity:1.1}),i=new U,a=Q(new vl(.014,.0045,.015),r);a.position.z=.0075,i.add(a);let o=[],s=[-.0052,-.0017,.0017,.0052],c=[.0095,.011,.0105,.0085];for(let e=0;e<5;e++){let t=e===4,n=new U;n.position.set(t?.0078:s[e],0,t?.004:.015),t&&(n.rotation.y=.9);let a=[n],l=n,u=t?.007:c[e];for(let e=0;e<2;e++){let t=Q(new yl(.0017-e*2e-4,u*.45,4,8),r);t.rotation.x=Math.PI/2,t.position.z=u*.25,l.add(t);let n=new U;n.position.z=u*.5,l.add(n),a.push(n),l=n}i.add(n),o.push(a)}let l=Q(new q(.0062,.0075,.05,14),r);l.rotation.x=Math.PI/2,l.position.z=-.024,i.add(l);let u=new U;u.add(i);let d=new U,f=n.halo(`#ffd9a0`,.09,.6);d.add(f);let p=new K(new q(.008,.016,.35,20,1,!0),n.mat(`#ffd9a0`,.55,`beam`));d.add(p);let m=Number(e.ang??.6),h=0,g=0,_=0,v=new B;return{group:u,glow:d,h:0,own:!0,update(e,t,n){n>g&&(g=n);let r=g%2==1?1:g>0?.35:0;h=p4(h,r*t,.45,e.dt),e.swim?v.copy(e.swim):v.set(Math.cos(m)*d4,e.y,Math.sin(m)*d4),v.y=Math.max(v.y,e.y-.006);let a=new B(v.x*.6,e.y+.24,v.z*.6+.05).clone().lerp(v.clone().add(w4.set(0,.012,0)),f4(h));i.position.copy(a),i.lookAt(v.x,v.y-.02,v.z),_=p4(_,+(h>.9&&g%2==1),1.2,e.dt),o.forEach((t,n)=>{let r=(n===4?.5:.25)+_*(n===4?.6:1.1)+Math.sin(e.t*.8+n)*.04;t[0].rotation.x=r*.6,t[1].rotation.x=r*.7,t[2].rotation.x=r*.6}),i.visible=h>.01,f.position.copy(a),p.position.set(a.x,a.y+.175,a.z),f.material.uniforms.uOpacity.value=.6*h,p.material.uniforms.uOpacity.value=.45*h,h>.95&&Math.random()<e.dt*3&&e.ripple(v.x,v.z,.0012)}}},a3=(e,t,n)=>{let r=Number(e.n??4),i=Z(`#e6dcc4`,.78,0,{emissive:`#ffd28a`,emissiveIntensity:0}),a=new U,o=new U,s=[],c={skull:new uf(.0034,12,9),jaw:new vl(.0034,.0012,.0026),spine:new yl(7e-4,.014,3,6),rib:new df(.0034,45e-5,4,14,Math.PI*1.3),pelvis:new df(.0026,8e-4,5,12),arm:new yl(55e-5,.0075,3,6),leg:new yl(65e-5,.0105,3,6)};for(let e of Object.values(c))e.scale(1.7,1.7,1.7);let l=[],u=(e,t,n,r=0,i=0,a=0)=>d(e*1.7,t*1.7,n*1.7,r,i,a),d=(e,t,n,r=0,i=0,a=0)=>new H().compose(new B(e,t,n),new rr().setFromEuler(new si(r,i,a)),new B(1,1,1));for(let e=0;e<r;e++){let f=r===1?1.5:e/r*Math.PI*2+.4,p=r===1?0:d4,m=new H().makeRotationY(-f+Math.PI/2).setPosition(Math.cos(f)*p,0,Math.sin(f)*p);r===1&&m.setPosition(0,0,0);let h=[[c.skull,u(0,.044,0)],[c.jaw,u(0,.0405,.0012)],[c.spine,u(0,.032,-8e-4)],[c.rib,u(0,.036,0,Math.PI/2,0,0)],[c.rib,u(0,.033,0,Math.PI/2,0,0)],[c.rib,u(0,.03,0,Math.PI/2,0,0)],[c.pelvis,u(0,.0235,0,Math.PI/2,0,0)],[c.arm,u(-.0052,.034,0,0,0,.12)],[c.arm,u(.0052,.034,0,0,0,-.12)],[c.arm,u(-.006,.0255,6e-4,-.1,0,.05)],[c.arm,u(.006,.0255,6e-4,-.1,0,-.05)],[c.leg,u(-.0022,.0165,0)],[c.leg,u(.0022,.0165,0)],[c.leg,u(-.0023,.0055,0)],[c.leg,u(.0023,.0055,0)]];for(let[e,n]of h){let o=m.clone().multiply(n),c=f+(t()-.5)*.9,l=r===1?t()*.04:d4+(t()-.5)*.06,u=d(Math.cos(c)*l,.0015,Math.sin(c)*l,Math.PI/2+(t()-.5)*.4,t()*6.28,(t()-.5)*.5),p=new K(e,i);p.castShadow=!0,p.matrixAutoUpdate=!1,a.add(p),s.push({m:p,rest:o,lie:u,delay:t()*.5})}let g=n.halo(`#ffd9a0`,.06,0);g.applyMatrix4(m),g.position.y=.03,o.add(g),l.push(g)}let f=new B,p=new B,m=new rr,h=new rr,g=new B,_=new H,v=0,y=0,b=0,x=0;return{group:a,glow:o,h:.05,update(e,t,n){n>x&&(x=n,b=1),b=p4(b,0,.5,e.dt),v=p4(v,+(n>=2),.22,e.dt),y=p4(y,+(n>=3),.3,e.dt),i.emissiveIntensity=y*(.35+.15*Math.sin(e.t*1.4))+e.bands.level*y*.2;for(let t of s){let n=f4((v-t.delay*.6)/.6);t.lie.decompose(f,m,g),t.rest.decompose(p,h,g),p.y+=e.y-.002,f.lerp(p,n),m.slerp(h,n),b>.02&&n<.5&&(f.x+=(Math.random()-.5)*8e-4*b,f.y+=Math.random()*6e-4*b),f.y+=n*(1-n)*.02,t.m.matrix.copy(_.compose(f,m,g))}for(let e of l)e.material.uniforms.uOpacity.value=y*.4*t}}},o3=(e,t,n)=>{let r=new Tu;r.moveTo(0,-.011),r.bezierCurveTo(-.004,-.007,-.012,-.003,-.011,.0035),r.bezierCurveTo(-.0105,.009,-.004,.0105,0,.0055),r.bezierCurveTo(.004,.0105,.0105,.009,.011,.0035),r.bezierCurveTo(.012,-.003,.004,-.007,0,-.011);let i=new nf(r,{depth:.004,bevelEnabled:!0,bevelThickness:.0028,bevelSize:.0022,bevelSegments:5,curveSegments:18});i.center();let a=Number(e.pedra??0)>0,o=new W(`#9c1426`),s=new W(`#6f6a63`),c=Z(a?s:o,a?.95:.35,0,{emissive:`#c0182a`,emissiveIntensity:a?0:.5}),l=Q(i,c),u=new U;u.add(l);let d=new U,f=n.halo(`#ff4a5a`,.07,.5);d.add(f);let p=String(e.lugar??`ilha`)===`fundo`,m=+!a,h=0,g=0;return{group:u,glow:d,h:.04,s:p?1:2.3,update(e,t,n){n>h&&(h=n,a&&(g=1)),a&&(m=p4(m,+(n>0),.35,e.dt)),c.color.copy(s).lerp(o,m),c.roughness=.95-m*.6;let r=64+m*10,i=e.t*r/60%1,u=m*(Math.exp(-i*9)+.6*Math.exp(-Math.max(0,i-.22)*11)*(i>.22));c.emissiveIntensity=m*(.25+u*.8);let d=p?Math.max(.012,e.y*.6):e.y+.016;l.position.set(0,d+Math.sin(e.t*.5)*.002,0),l.rotation.set(.1,Math.sin(e.t*.25)*.5,0),l.scale.setScalar((p?2:1)*(1+u*.07)),f.position.copy(l.position),f.material.uniforms.uOpacity.value=(.15+u*.45)*m*t,g>.01&&(g=p4(g,0,.8,e.dt),Math.random()<e.dt*50*g&&e.emit(Y.droplet,(Math.random()-.5)*.02,d,(Math.random()-.5)*.01,(Math.random()-.5)*.08,.05+Math.random()*.06,(Math.random()-.5)*.08,1,.0011,s))}}},s3=new B,c3=e=>e.material.uniforms.uOpacity;function l3(e,t,n){let r=[],i=[];for(let i=0;i<=16;i++){let a=i/16,o=(a-.5)*e,s=t/2*Math.max(0,1-(2*a-1)**4)**.5*(a>.5?1-(a-.5)*.9:1),c=n*(.75+.25*Math.sin(a*Math.PI)),l=n*.25*(2*a-1)**2;for(let e=0;e<=9;e++){let t=(e/9-.5)*Math.PI;r.push(Math.sin(t)*s,-Math.cos(t)*c+c+l,o)}}for(let e=0;e<16;e++)for(let t=0;t<9;t++){let n=e*10+t,r=n+9+1;i.push(n,r,n+1,r,r+1,n+1)}let a=new Eo;return a.setAttribute(`position`,new G(r,3)),a.setIndex(i),a.computeVertexNormals(),a}function u3(){let e=[-.009,.0045,0,.009,.0045,0,-.0055,0,.0018,.0055,0,.0018,-.0055,0,-.0018,.0055,0,-.0018,0,.011,4e-4,0,.011,-4e-4],t=[0,2,3,0,3,1,0,1,5,0,5,4,2,4,5,2,5,3,0,6,1,1,7,0,0,2,4,1,5,3],n=new Eo;n.setAttribute(`position`,new G(e,3)),n.setIndex(t);let r=n.toNonIndexed();return r.computeVertexNormals(),r}var d3=(e,t,n)=>{let r=String(e.tipo??`pesca`),i=r===`papel`?Number(e.n??6):1,a=new U,o=new U,s=Z(`#6a4a2f`,.75,0,{side:2}),c=Z(`#3a2a1c`,.8),l=[];for(let e=0;e<i;e++){let u=new U,d;if(r===`papel`)u.add(Q(u3(),new Sf({color:`#efe6d2`,roughness:.9,side:2,flatShading:!0})));else{let e=r===`navio`,t=e?.06:r===`bote`?.026:.04,n=t*(e?.32:.38),i=t*.2;u.add(Q(l3(t,n,i),s));let a=Q(new vl(n*.8,8e-4,t*.7),c);if(a.position.y=i*.85,u.add(a),r!==`bote`){let n=t*(e?.9:.85),r=Q(new q(7e-4,9e-4,n,8),c);r.position.set(0,i+n/2,t*.08),u.add(r);let a=new sf(t*.5,n*.7,8,8),o=a.attributes.position;for(let e=0;e<o.count;e++)o.setZ(e,Math.sin((o.getX(e)/(t*.5)+.5)*Math.PI)*t*.05);a.computeVertexNormals();let s=Q(a,new Sf({color:`#e6d8b8`,roughness:.85,side:2}));if(s.rotation.y=Math.PI/2,s.position.set(0,i+n*.52,t*.08-t*.02),u.add(s),e){let e=s.clone();e.scale.setScalar(.7),e.position.z-=t*.3,e.position.y-=n*.1,u.add(e)}}else{for(let e of[-1,1]){let t=Q(new q(4e-4,4e-4,.03,6),c);t.rotation.z=e*1.2,t.position.set(e*.011,i*.9,0),u.add(t)}d=Q(new uf(.0018,10,8),h4(`#ffcf7a`,3),!1),d.position.set(0,i+.008,t*.32),u.add(d);let e=Q(new q(3e-4,3e-4,.008,5),c);e.position.set(0,i+.004,t*.32),u.add(e)}}let f=n.halo(r===`bote`?`#ffcf7a`:`#ffffff`,r===`bote`?.05:.01,0);o.add(f),a.add(u),l.push({g:u,s:[t()*6.28,e/i,t()],lamp:d?f:void 0})}let u=0,d=0,f=0,p=Number(e.dir??-1);return{group:a,glow:o,h:.02,update(e,t,n){n>d&&(d=n),u=p4(u,+(r===`pesca`&&d>0),.3,e.dt),f+=e.dt;for(let n of l){let[i,a,o]=n.s,s,c;if(r===`papel`){let r=(e.t*.012+a)%1;c=l4*.9+(u4*1.3-l4*.9)*r,s=i+e.t*.09+r*5,n.g.scale.setScalar(1.8*t*f4(Math.min(r,1-r)*8))}else{let a=r===`bote`?Math.max(0,1-e.prog*1.4):0;c=r===`bote`?d4+.015*a:d4,s=i+p*e.t*(r===`navio`?.05:.07),n.g.scale.setScalar((.5+.5*t)*(r===`navio`?1.3:1.7))}let l=Math.cos(s)*c,m=Math.sin(s)*c,h=1+Math.min(1,e.amp>.005?(e.amp-.005)*250:0)*(1-u),g=r===`papel`?.012:r===`navio`?.05:.04;m4(n.g,e,l,m,.001,-s+(p<0?0:Math.PI),.55+.35*(h-1),g),n.g.rotation.z+=Math.sin(e.t*.7+o*9)*.03*h*(1-u*.8),n.lamp&&(n.g.updateMatrixWorld(),s3.set(0,.0128,.0083).applyMatrix4(n.g.matrix),n.lamp.position.copy(s3),c3(n.lamp).value=(.6+.2*Math.sin(e.t*7)+(d>0?.6:0))*t),f>.25&&t>.5&&e.emit(Y.foam,l,0,m,0,0,0,1.6,.004,e.foam)}f>.25&&(f=0)}}};function f3(e,t,n){let r=n*8,i=[],a=[];for(let a=0;a<=r;a++){let o=a/r*Math.PI*2,s=t*(.5+.5*(1-Math.abs(a/r*n*2%2-1)));i.push(Math.cos(o)*e,0,Math.sin(o)*e,Math.cos(o)*e*1.04,s,Math.sin(o)*e*1.04)}for(let e=0;e<r;e++){let t=e*2;a.push(t,t+1,t+2,t+1,t+3,t+2)}let o=new Eo;return o.setAttribute(`position`,new G(i,3)),o.setIndex(a),o.computeVertexNormals(),o}var p3=(e,t)=>{let n=Number(e.n??6),r=String(e.modo??`lancar`),i=String(e.tipo??`ouro`)===`papel`,a=new U,o=[];for(let e=0;e<n;e++){let r=i?Z(`#e9dcc0`,.9,0,{side:2,emissive:`#ff6a1a`,emissiveIntensity:0}):Z(`#e2b54c`,.22,1,{side:2,emissive:`#7a4a10`,emissiveIntensity:.15}),s=new U;if(s.add(Q(f3(.0062,.0072,i?5:7),r)),!i)for(let e=0;e<7;e++){let t=e/7*Math.PI*2+Math.PI/14,n=Q(new uf(7e-4,8,6),h4(e%2?`#c8102e`:`#2a6cff`,1.2),!1);n.position.set(Math.cos(t)*.0066,.0072,Math.sin(t)*.0066),s.add(n)}a.add(s),o.push({g:s,m:r,s:[e/n*Math.PI*2+t()*.4,d4+(t()-.5)*.03,t()],fall:0})}let s=0;return{group:a,h:.02,update(e,t,i){s=i,o.forEach((i,a)=>{let[o,c,l]=i.s,u=r===`lancar`?a<s*2:r===`afundar`?e.prog>.15+a/n*.7:a<s*2;i.fall=p4(i.fall,+!!u,r===`queimar`?.25:.35,e.dt);let d=f4(i.fall),f=o+e.t*.03,p=r===`lancar`?c+(u4*1.05-c)*Math.min(1,d*1.6):c,m=Math.cos(f)*p,h=Math.sin(f)*p;m4(i.g,e,m,h,.0012+(r===`queimar`?0:d*Math.max(.01,e.y)*.9),f,1),i.g.rotation.x+=d*.5*(l-.5),r===`queimar`?(i.m.color.set(`#e9dcc0`).lerp(new W(`#1a1410`),d),i.m.emissiveIntensity=d>.05&&d<.9?1.6*(.6+.4*Math.sin(e.t*13+a)):0,i.g.scale.set(1.9*t*(1-d*.25),1.9*t*(1-d*.9),1.9*t*(1-d*.25)),d>.05&&d<.95&&Math.random()<e.dt*12&&e.emit(Y.ember,m,e.y+.006,h,(Math.random()-.5)*.01,.025+Math.random()*.02,(Math.random()-.5)*.01,2.2,.0014,new W(`#ff8a3a`))):i.g.scale.setScalar(t*1.9),d>.02&&d<.6&&Math.random()<e.dt*1.5&&e.ripple(m,h,.0015)})}}},m3=(e,t,n)=>{let r=Number(e.n??8),i=Number(e.apagar??0)>0,a=new U,o=new U,s=new of([[.0012,0],[.0032,8e-4],[.0036,.003],[.003,.0058],[.0016,.0066]].map(([e,t])=>new z(e,t)),14),c=new q(.0042,.0034,.0012,10),l=[];for(let e=0;e<r;e++){let e=new W().setHSL(.07+t()*.04,.85,.6),r=Z(e,.8,0,{emissive:e,emissiveIntensity:2.2,transparent:!0,opacity:.92,side:2}),i=new U,u=Q(c,Z(`#c9b48a`,.8));i.add(u);let d=Q(s,r,!1);d.position.y=6e-4,i.add(d),a.add(i);let f=n.halo(e,.06,.7);o.add(f),l.push({g:i,m:r,halo:f,s:[t()*6.28,u4*1.3+t()*(l4*.88-u4*1.3),t(),.02+t()*.03],on:1})}return{group:a,glow:o,h:.01,update(e,t,n){l.forEach((r,a)=>{let[o,s,c,l]=r.s,u=o+e.t*l,d=Math.cos(u)*s,f=Math.sin(u)*s;m4(r.g,e,d,f,4e-4,u,1),r.g.scale.setScalar(t*1.8);let p=i&&a<n*2;r.on=p4(r.on,+!p,p?.7:1,e.dt);let m=.8+.2*Math.sin(e.t*(9+c*5)+a)*Math.sin(e.t*3.3+c*7);r.m.emissiveIntensity=2.2*m*r.on+.05,r.halo.position.set(d,r.g.position.y+.007,f),c3(r.halo).value=.7*m*r.on*t,p&&r.on>.2&&Math.random()<e.dt*8&&e.emit(Y.dust,d,e.y+.008,f,0,0,0,3,.0018,new W(`#8a8580`))})}}},h3=(e,t,n)=>{let r=Number(e.n??1),i=Number(e.derreter??0)>0,a=new U,o=new U,s=Z(`#efe2c4`,.65,0,{emissive:`#ffb060`,emissiveIntensity:.08}),c=new of([[0,0],[.0011,.0012],[.0012,.0024],[6e-4,.0042],[0,.0056]].map(([e,t])=>new z(e,t)),12),l=[];for(let e=0;e<r;e++){let t=r===1?.022:.012+e%3*.004,i=Q(new q(.0034,.0036,t,18),s);i.geometry.translate(0,t/2,0);let u=Q(new q(25e-5,25e-5,.002,4),Z(`#1a1410`,.9),!1),d=Q(c,h4(`#ffc46b`,4),!1);a.add(i,u,d);let f=n.halo(`#ffb050`,r===1?.11:.05,.9);o.add(f);let p=r===1?0:e/r*Math.PI*2;l.push({body:i,flame:d,wick:u,halo:f,s:[Math.cos(p)*(r===1?0:u4*.55),Math.sin(p)*(r===1?0:u4*.55),t,Math.random()*10]})}let u=0,d=0;return{group:a,glow:o,h:.03,s:r===1?2.3:1.7,update(e,t,n){n>d&&(d=n,u=1),u=p4(u,n>0?.35:0,.2,e.dt);let r=e.y+.0025;for(let n of l){let[a,o,s,c]=n.s,l=i?1-e.prog*.8:1;n.body.scale.set(1,l,1),n.body.position.set(a,r,o);let d=r+s*l;n.wick.position.set(a,d+8e-4,o);let f=1+.12*Math.sin(e.t*17+c)*Math.sin(e.t*7.3+c*2)+e.bands.level*.1;n.flame.position.set(a+Math.sin(e.t*2.3+c)*2e-4,d+.0012,o),n.flame.scale.set(1,f*(1+u*.4),1),n.halo.position.set(a,d+.004,o),c3(n.halo).value=(.7+u*.8)*f*t*(i&&l<.25?l*4:1)}}}},g3=(e,t,n)=>{let r=new U,i=new U,a=new U;r.add(a);let o=Q(new vl(.034,.0012,.024),Z(`#4a261b`,.6));a.add(o);let s=Z(`#efe5cc`,.85,0,{emissive:`#ffe2a8`,emissiveIntensity:.15});for(let e of[-1,1]){let t=Q(new vl(.0158,.0034,.0225),s);t.position.set(e*.0082,.0021,0),t.rotation.z=e*-.08,a.add(t)}let c=new sf(.0156,.022,10,1);c.translate(.0078,0,0),c.rotateX(-Math.PI/2);let l=Float32Array.from(c.attributes.position.array),u=Q(c,new Sf({color:`#f3ead2`,roughness:.85,side:2,emissive:`#ffe2a8`,emissiveIntensity:.2}),!1);u.position.y=.0039,a.add(u);let d=n.halo(`#ffe0a0`,.08,.5);i.add(d);let f=new K(new q(.012,.016,.12,20,1,!0),n.mat(`#ffe3b0`,.25,`beam`));i.add(f);let p=0,m=0,h=0,g=new W(`#ffd98a`);return{group:r,s:2.2,glow:i,h:.012,update(e,t,n){n>h&&(h=n,m=1,p=0),m=p4(m,.3,.3,e.dt),(p+=e.dt)>7&&(p=0);let r=e.y+.0025;a.position.set(0,r,.004),a.rotation.y=.15;let i=Math.min(1,p/1.6),o=f4(i)*Math.PI,u=c.attributes.position.array;for(let e=0;e<u.length;e+=3){let t=l[e],n=t/.0156,r=o+Math.sin(i*Math.PI)*.6*n;u[e]=Math.cos(r)*t,u[e+1]=Math.sin(r)*t*(1-.1*n),u[e+2]=l[e+2]}c.attributes.position.needsUpdate=!0,c.computeVertexNormals(),s.emissiveIntensity=.15+m*.5+e.bands.high*.2,d.position.set(0,r+.012,.004),c3(d).value=(.25+m*.6)*t,f.position.set(0,r+.06,.004),c3(f).value=(.08+m*.3)*t,Math.random()<e.dt*(3+m*20)*t&&e.emit(Y.glyph,(Math.random()-.5)*.03,r+.006,.004+(Math.random()-.5)*.02,0,0,0,6,.0035,g)}}},_3=(e,t,n)=>{let r=new U,i=new U,a=new U;r.add(a);let o=Z(`#4f5d43`,.92),s=Z(`#2e3426`,.9),c=Q(new s2(.022,.026,.012,3,.004),o);c.position.y=.013,a.add(c);let l=Q(new s2(.016,.011,.005,2,.002),o);l.position.set(0,.009,.0072),a.add(l);for(let e of[-1,1]){let t=Q(new df(.008,.0011,6,16,Math.PI),s);t.rotation.y=Math.PI/2,t.position.set(e*.006,.014,-.0062),a.add(t)}let u=new U;u.position.set(0,.026,-.006),a.add(u);let d=Q(new s2(.0225,.0016,.013,2,7e-4),o);d.position.set(0,0,.0062),u.add(d);let f=Q(new vl(.014,.019,.004),Z(`#1d1712`,.6,0,{emissive:`#ffd080`,emissiveIntensity:0}));f.position.set(0,.018,0),a.add(f);let p=new K(new q(.007,.013,.14,18,1,!0),n.mat(`#ffe0a0`,0,`beam`));i.add(p);let m=n.halo(`#ffd890`,.06,0);i.add(m);let h=0,g=0,_=new W(`#ffd98a`);return{group:r,s:2.3,glow:i,h:.03,update(e,t,n){g=n,h=p4(h,+(g>0),.5,e.dt);let r=e.y+.0025;a.position.set(0,r,0),a.rotation.set(-.08,.35,.05),u.rotation.x=-h*2.1,f.position.y=.018+h*.009,f.material.emissiveIntensity=h*(.6+e.bands.level*.4),p.position.set(0,r+.1,0),c3(p).value=h*.35*t,m.position.set(0,r+.032,0),c3(m).value=h*.7*t,h>.5&&Math.random()<e.dt*14&&e.emit(Y.glyph,(Math.random()-.5)*.012,r+.03,(Math.random()-.5)*.008,0,0,0,6,.003,_)}}},v3=(e,t,n)=>{let r=new U,i=new U,a=new U;r.add(a);let o=Q(new q(3e-4,3e-4,.3,5),Z(`#151210`,.6),!1);o.position.y=.15,a.add(o);let s=Z(`#8a6a3a`,.35,.9),c=Q(new q(.0024,.0028,.005,14),s);c.position.y=-.0025,a.add(c);let l=Q(new of([[.0022,0],[.0045,-.004],[.0062,-.009],[.0058,-.0135],[.0035,-.0165],[0,-.0172]].map(([e,t])=>new z(e,t)),22),Z(`#fff2d6`,.05,.1,{transparent:!0,opacity:.28,emissive:`#ffb565`,emissiveIntensity:.25}),!1);l.position.y=-.005,a.add(l);let u=[];for(let e=0;e<=24;e++){let t=e/24;u.push(new B(Math.sin(t*Math.PI*6)*.0016,-.008-t*.006-Math.cos(t*Math.PI*6)*5e-4,Math.cos(t*Math.PI*3)*.001))}let d=Q(new ff(new du(u),48,18e-5,4),h4(`#ffb85c`,6),!1);a.add(d);let f=n.halo(`#ffb565`,.1,.9);i.add(f);let p=0,m=0;return{group:r,s:2,glow:i,h:0,own:!0,update(e,t,n){n>m&&(m=n,p=1),p=p4(p,0,.9,e.dt);let r=e.y+.055+(1-t)*.15;a.position.set(0,r,.006),a.rotation.set(Math.sin(e.t*.7)*.06,0,Math.sin(e.t*.53)*.05);let i=p>.1?Math.sin(e.t*40)>0?1:.2:1;d.material.emissiveIntensity=(4+e.bands.level*3+(m>0?2:0))*i,a.updateMatrixWorld(),s3.set(0,-.012,0).applyMatrix4(a.matrix),f.position.copy(s3),c3(f).value=(.6+(m>0?.4:0))*i*t}}},y3=e=>{let t=new U,n=new of([[1e-4,-.014],[.0072,-.0128],[.0082,-.008],[.0055,-.003],[.0012,-4e-4],[.0012,4e-4],[.0055,.003],[.0082,.008],[.0072,.0128],[1e-4,.014]].map(([e,t])=>new z(e,t)),28),r=new U;t.add(r),r.add(Q(n,Z(`#dff2ff`,.04,.1,{transparent:!0,opacity:.22,side:2}),!1));let i=Z(String(e.madeira??`#5c3c24`),.6);for(let e of[-1,1]){let t=Q(new q(.0105,.0105,.0022,24),i);t.position.y=e*.0152,r.add(t)}for(let e=0;e<3;e++){let t=e/3*Math.PI*2,n=Q(new q(6e-4,6e-4,.03,6),i);n.position.set(Math.cos(t)*.0092,0,Math.sin(t)*.0092),r.add(n)}let a=new W(String(e.areia??`#e0c48a`)),o=Z(a,.95,0,{emissive:a,emissiveIntensity:.12}),s=new xl(.0068,.009,24);s.rotateX(Math.PI),s.translate(0,.0045,0);let c=new xl(.0075,.007,24);c.translate(0,.0035,0);let l=Q(s,o,!1);l.position.y=8e-4,r.add(l);let u=Q(c,o,!1);u.position.y=-.0135,r.add(u);let d=Q(new q(25e-5,25e-5,.013,5),o,!1);d.position.y=-.0068,r.add(d);let f=0,p=-1,m=0,h=1;return{group:t,s:2.2,h:.032,update(t,n,i){i>m&&(m=i,p=0);let a=Number(e.dur??45);p>=0&&(p+=t.dt/1.4,r.rotation.z=(h>0?0:Math.PI)+f4(Math.min(1,p))*Math.PI,p>=1&&(p=-1,h=-h,f=t.songT,r.rotation.z=h>0?0:Math.PI));let o=Math.min(1,Math.max(0,(t.songT-f)/a)),s=h>0?l:u,c=h>0?u:l;s.scale.set(Math.sqrt(1-o)+.001,1-o+.001,Math.sqrt(1-o)+.001),c.scale.set(Math.sqrt(o)+.001,o+.001,Math.sqrt(o)+.001),d.visible=o<.995&&p<0,r.position.set(0,t.y+.0025+.0162,0),r.rotation.y=t.t*.05,r.scale.setScalar(.6+.4*n)}}};function b3(e,t,n,r){let i=document.createElement(`canvas`);i.width=i.height=512;let a=i.getContext(`2d`);a.fillStyle=r,a.fillRect(0,0,512,512),a.translate(256,256),a.strokeStyle=n,a.fillStyle=n;for(let e=0;e<60;e++){let t=e/60*Math.PI*2,n=e%5==0;a.lineWidth=n?5:2,a.beginPath(),a.moveTo(Math.sin(t)*250*.94,-Math.cos(t)*250*.94),a.lineTo(Math.sin(t)*250*(n?.84:.89),-Math.cos(t)*250*(n?.84:.89)),a.stroke()}let o=[`XII`,`I`,`II`,`III`,`IIII`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`,`XI`];a.font=`600 ${e?44:50}px "Cormorant Garamond", Georgia, serif`,a.textAlign=`center`,a.textBaseline=`middle`;for(let n=0;n<12;n++){let r=n/12*Math.PI*2,i=250*(e?.74:.7);a.save(),a.translate(Math.sin(r)*i,-Math.cos(r)*i),e&&a.rotate(r),a.fillText(t?o[n]:String(n===0?12:n),0,0),a.restore()}a.lineWidth=3,a.beginPath(),a.arc(0,0,245,0,Math.PI*2),a.stroke();let s=new ml(i);return s.colorSpace=cn,s.anisotropy=4,s}var x3=(e,t,n)=>{let r=new U,i=new U,a=b3(!0,!0,`#3a2a14`,`#e9dcb8`),o=Q(new cf(u4*1.08,l4*.94,96,1),Z(`#ffffff`,.7,0,{map:a,emissive:`#ffe6b0`,emissiveMap:a,emissiveIntensity:.35}),!1);o.rotation.x=-Math.PI/2,o.position.y=.0035,r.add(o);let s=Z(`#1e1a14`,.4,.6),c=(e,t)=>{let n=new U,i=Q(new vl(t,8e-4,e-u4*1.1),s,!1);return i.position.z=-(u4*1.1+(e-u4*1.1)/2),n.add(i),n.position.y=.0048,r.add(n),n},l=c(l4*.6,.0042),u=c(l4*.86,.0026),d=n.halo(`#ffe0a8`,.32,.12);d.rotation.x=-Math.PI/2,d.userData.billboard=!1,d.position.y=.006,i.add(d);let f=Number(e.hora??3),p=0,m=0,h=0;return{group:r,glow:i,h:.008,update(e,t,n){n>m&&(m=n,p=1),p=p4(p,0,.35,e.dt),h+=e.dt*(1+p*240)*(m%2==1?-1:1),u.rotation.y=-(h/3600)*Math.PI*2,l.rotation.y=-((f+h/3600)/12)*Math.PI*2,o.position.y=.0035,o.scale.setScalar(.6+.4*t),c3(d).value=(.08+p*.3+e.bands.level*.06)*t}}},S3=(e,t)=>{let n=Number(e.n??6),r=new U,i=b3(!1,!1,`#2a2016`,`#efe6cf`),a=new q(.0072,.0072,.0026,28),o=new bl(.0064,28),s=Z(`#c9a04e`,.25,1),c=Z(`#ffffff`,.6,0,{map:i}),l=Z(`#14100c`,.4,.3),u=[];for(let e=0;e<n;e++){let e=new U;e.add(Q(a,s));let n=Q(o,c,!1);n.rotation.x=-Math.PI/2,n.position.y=.00135,e.add(n);let i=Q(new q(.0011,.0011,.0016,10),s);i.rotation.x=Math.PI/2,i.position.z=-.0081,e.add(i);let d=Q(new df(.0016,35e-5,6,14),s);d.position.z=-.0099,d.rotation.x=Math.PI/2,e.add(d);let f=t=>{let n=new U,r=Q(new vl(6e-4,3e-4,t),l,!1);return r.position.z=-t/2,n.add(r),n.position.y=.0016,e.add(n),n},p=f(.0036),m=f(.0054);r.add(e),u.push({g:e,hm:p,mn:m,s:[t()*6.28,u4*1.3+t()*(l4*.86-u4*1.3),t(),.5+t()*2.5]})}let d=0,f=0;return{group:r,h:.03,update(e,t,n){n>d&&(d=n),f=p4(f,+(d%2==1),.8,e.dt),u.forEach((n,r)=>{let[i,a,o,s]=n.s,c=i+e.t*.04*(o-.5),l=Math.cos(c)*a,u=Math.sin(c)*a,d=(.5+.5*Math.sin(e.t*.07+o*9))*Math.max(0,e.y-.008);d<.004?m4(n.g,e,l,u,.001,c,1):(n.g.position.set(l,e.y-d,u),n.g.rotation.set(Math.sin(e.t*.3+r)*.6,c,Math.cos(e.t*.2+r)*.5)),n.g.scale.setScalar(t*1.7);let p=(1-f)*s;n.mn.rotation.y-=e.dt*p*6,n.hm.rotation.y-=e.dt*p*.5})}}},C3=(e,t,n)=>{let r=new U,i=new U,a=Z(`#8c8f92`,.45,.8);for(let e=0;e<4;e++){let t=e/4*Math.PI*2+Math.PI/4,n=new B(Math.cos(t)*.006,0,Math.sin(t)*.006),i=new B(0,.07,0),o=Q(new q(4e-4,5e-4,1,5),a),s=i.clone().sub(n);o.position.copy(n).addScaledVector(s,.5),o.quaternion.setFromUnitVectors(new B(0,1,0),s.clone().normalize()),o.scale.y=s.length(),r.add(o)}for(let e=1;e<9;e++){let t=e/9*.07,n=Q(new df((.006*(1-t/.07)*2+4e-4)/Math.SQRT2,25e-5,4,4),a,!1);n.rotation.x=Math.PI/2,n.rotation.z=Math.PI/4,n.position.y=t,r.add(n)}let o=Q(new uf(.0013,10,8),h4(`#ff2a2a`,4),!1);o.position.y=.07100000000000001,r.add(o);let s=n.halo(`#ff3a3a`,.03,.8);i.add(s);let c=Array.from({length:4},()=>{let e=new K(new df(1,.012,6,64),n.mat(`#a8e6ff`,.6,`flat`));return e.rotation.x=Math.PI/2,i.add(e),e}),l=0,u=0,d=0,f=new W(`#a8e6ff`),p=new W(`#ffd2a0`);return{group:r,s:1.5,glow:i,h:.075,update(e,t,n){n>u&&(u=n,d=1),l=p4(l,Math.min(1,u*.5),.3,e.dt),d=p4(d,0,.6,e.dt);let i=e.y+.0025;r.children.forEach(e=>{var t;e!==o&&(e.position.y=((t=e.userData).y0??(t.y0=e.position.y))+i)}),o.position.y=i+.07+.001;let a=Math.sin(e.t*3.2)>.3?1:.15;o.material.emissiveIntensity=4*a,s.position.set(0,o.position.y,0),c3(s).value=.8*a*t,c.forEach((n,r)=>{let a=(e.t*.25+r/c.length)%1,o=.004+l4*1.05*a;n.scale.set(o,o,o),n.position.set(0,i+.07*(.95-a*.85),0),n.material.uniforms.uColor.value.copy(f).lerp(p,l),c3(n).value=(1-a)*(.35+d*.6+e.bands.mid*.3)*t,a<.01&&e.ripple(0,0,8e-4)}),Math.random()<e.dt*(4+e.bands.high*10)&&e.emit(Y.spark,(Math.random()-.5)*.01,i+.07*Math.random(),(Math.random()-.5)*.01,(Math.random()-.5)*.02,0,(Math.random()-.5)*.02,.4,.0012,f)}}},w3=(e,t,n)=>{let r=new U,i=new U,a=new U;r.add(a);let o=Z(`#c99b45`,.3,1),s=Q(new df(.014,.0014,10,48),o);s.scale.set(.78,1,1),s.position.y=.03,a.add(s);let c=Q(new bl(.0136,48),Z(`#d8e4ea`,.02,1,{emissive:`#9fb4c8`,emissiveIntensity:.08}),!1);c.scale.set(.78,1,1),c.position.set(0,.03,-4e-4),a.add(c);let l=Q(new q(6e-4,6e-4,.016,6),o);l.position.y=.008,a.add(l);let u=Q(new q(.006,.0075,.0016,20),o);u.position.y=8e-4,a.add(u);let d=new K(new sf(.016,.024),n.mat(`#ffe7c0`,.8,`halo`));i.add(d);let f=[],p=new fl(new Eo,new el({color:`#ffffff`,transparent:!0,opacity:.85}));a.add(p);let m=0,h=0;return{group:r,s:2,glow:i,h:.045,update(e,t,n){if(n>m){m=n;let e=(Math.random()-.5)*.012,t=.03+(Math.random()-.5)*.016;for(let n=0;n<7;n++){let n=Math.random()*6.28,r=e,i=t;for(let e=0;e<3;e++){let e=r+Math.cos(n+(Math.random()-.5))*.004,t=i+Math.sin(n+(Math.random()-.5))*.004;if((e/.0106)**2+((t-.03)/.0136)**2>1)break;f.push(r,i,1e-4,e,t,1e-4),r=e,i=t}}p.geometry.dispose(),p.geometry=new Eo().setAttribute(`position`,new G(f,3))}h=p4(h,Math.min(1,m*.34),.4,e.dt);let r=e.y+.0025;a.position.set(0,r,0),a.rotation.y=Math.sin(e.t*.2)*.25,d.position.set(0,r+.03,.001),d.rotation.y=a.rotation.y,c3(d).value=(.8-h*.7)*(.85+.15*Math.sin(e.t*1.1))*t}}},T3=(e,t)=>{let n=Number(e.n??16),r=new U,i=Z(`#e8f0f4`,.03,1,{side:2,emissive:`#5a6a78`,emissiveIntensity:.12}),a=[];for(let e=0;e<n;e++){let o=new Eo,s=[0,0,0,(t()*.5+.5)*.009,(t()-.3)*.006,0,(t()-.2)*.007,(t()*.5+.5)*.01,0];o.setAttribute(`position`,new G(s,3)),o.computeVertexNormals(),o.center();let c=Q(o,i);r.add(c);let l=e/n*Math.PI*2,u=Math.sqrt((e+.5)/n)*.02;a.push({m:c,s:[t()*6.28,u4*1.2+t()*(l4*.85-u4*1.2),t(),t()*6.28],home:new B(Math.cos(l)*u,.04+Math.sin(l)*u,-.01)})}let o=0,s=0,c=new rr,l=new rr;return{group:r,h:.05,update(e,t,n){s=n,o=p4(o,+(s%2==1),s%2==1?.6:2.5,e.dt);for(let n of a){let[r,i,a,s]=n.s,u=r+e.t*.05*(a-.5);s3.set(Math.cos(u)*i,e.y+.006+a*.04+Math.sin(e.t*.5+s)*.004,Math.sin(u)*i),s3.lerp(n.home.clone().setY(n.home.y+e.y),f4(o)),n.m.position.copy(s3),c.setFromEuler(new si(e.t*.3+s,e.t*.2+a*3,s)),l.identity(),n.m.quaternion.copy(c).slerp(l,f4(o)),n.m.scale.setScalar(t*1.8)}}}},E3=(e,t,n)=>{let r=new U,i=new U,a=Z(`#5c0f22`,.85,0,{side:2,emissive:`#2a0410`,emissiveIntensity:.3}),o=[-1,1].map(e=>{let t=new sf(.11,.1,14,16);t.translate(e*.11/2,-.05,0);let n=Q(t,a);return r.add(n),{m:n,g:t,base:Float32Array.from(t.attributes.position.array),s:e}}),s=Q(new q(.0012,.0012,.2365,8),Z(`#c79a3e`,.3,1));s.rotation.z=Math.PI/2,r.add(s);let c=new K(new sf(.06,.1*1.1),n.mat(`#fff2d0`,0,`halo`));i.add(c);let l=0,u=0;return{group:r,glow:i,h:0,own:!0,update(e,t,n){n>u&&(u=n),l=p4(l,+(u>0),.28,e.dt);let r=e.y+.008+.1+(1-t)*.12;for(let t of o){t.m.position.set(0,r,-.045);let n=t.g.attributes.position.array;for(let r=0;r<n.length;r+=3){let i=t.base[r],a=t.base[r+1],o=-a/.1,s=1-Math.abs(i)/.11,c=f4((l*1.25-o)/.25),u=c*s*s*.04;n[r]=i+t.s*u,n[r+1]=a-c*s*.012*o,n[r+2]=Math.sin(i*60+e.t*1.2)*.002*(.3+o)+Math.sin(a*40+e.t*.8)*.0015+c*s*.01*o}t.g.attributes.position.needsUpdate=!0,t.g.computeVertexNormals()}s.position.set(0,r+.0012,-.045),c.position.set(0,r-.05,-.05),c.scale.set(.3+l*1.4,1,1),c3(c).value=l*1.4*t,l>.1&&l<.95&&Math.random()<e.dt*25&&e.emit(Y.spark,(Math.random()-.5)*.01,r-.1*l*Math.random(),-.044,(Math.random()-.5)*.02,-.01,.01,1,.0014,new W(`#ffe2a0`))}}},e6=(e,t,n)=>{let r=new U,i=new U,a=Q(new s2(.034,.012,.022,2,.0015),Z(`#6e655c`,.92));a.position.y=.006,r.add(a);let o=[];for(let e=0;e<9;e++){let e=Q(new af(.0022+t()*.0016,0),Z(`#2a1a12`,.9,0,{emissive:`#ff4a10`,emissiveIntensity:1.5,flatShading:!0}),!1);e.position.set((t()-.5)*.022,.0128,(t()-.5)*.014),e.rotation.set(t()*6,t()*6,0),r.add(e),o.push(e)}let s=o[0],c=n.halo(`#ff7a2a`,.09,.6);i.add(c);let l=new B,u=0,d=0,f=new W(`#ff8a3a`),p=new W(`#6b625a`);return{group:r,s:2.2,glow:i,h:.015,update(e,t,n){n>d&&(d=n),u=p4(u,+(d%2==1),.5,e.dt);let r=e.y+.0025;a.position.y=r+.006,o.forEach((t,n)=>{t!==s&&(t.position.y=r+.0128),t.material.emissiveIntensity=1.1+.8*Math.sin(e.t*(1.7+n*.3)+n)*Math.sin(e.t*.9+n*2)+e.bands.bass*.6}),l.set(.004*u,r+.0128+f4(u)*.05,.02*f4(u)),s.position.copy(l),s.rotation.y+=e.dt*u*2,s.material.emissiveIntensity=2+u*3,c.position.set(0,r+.016,0),c3(c).value=(.5+.2*Math.sin(e.t*3))*t,Math.random()<e.dt*10*t&&e.emit(Y.ember,(Math.random()-.5)*.02,r+.014,(Math.random()-.5)*.012,(Math.random()-.5)*.006,.02+Math.random()*.02,(Math.random()-.5)*.006,2.5,.0013,f),Math.random()<e.dt*4*t&&e.emit(Y.ember,(Math.random()-.5)*.01,r+.02,(Math.random()-.5)*.01,.003,.015,0,5,.006,p),u>.3&&Math.random()<e.dt*30&&e.emit(Y.spark,l.x,l.y,l.z,(Math.random()-.5)*.03,Math.random()*.02,(Math.random()-.5)*.03,.8,.0014,f)}}},t6=(e,t,n)=>{let r=new U,i=new U,a=l4*.86,o=Z(`#55524e`,.5,.8),s=Q(new df(a,.0011,6,128),o,!1);s.rotation.x=Math.PI/2,r.add(s);for(let e=0;e<16;e++){let t=e/16*Math.PI*2,n=Q(new q(8e-4,8e-4,.07,6),o,!1);n.position.set(Math.cos(t)*a,-.035,Math.sin(t)*a),n.userData.pillar=!0,r.add(n)}let c=document.createElement(`canvas`);c.width=128,c.height=32;let l=c.getContext(`2d`);l.fillStyle=`#1c2a3a`,l.fillRect(0,0,128,32);for(let e=0;e<6;e++)l.fillStyle=e%3==1?`#ffd99a`:`#ffe9c2`,l.fillRect(6+e*20,9,14,12);let u=new ml(c);u.colorSpace=cn;let d=Z(`#b8bcc2`,.4,.7,{map:u,emissive:`#ffffff`,emissiveMap:u,emissiveIntensity:.9}),f=Array.from({length:3},()=>{let e=Q(new s2(.011,.0115,.03,2,.0024),d);return r.add(e),e}),p=n.halo(`#fff1cc`,.04,.9);i.add(p);let m=document.createElement(`canvas`);m.width=256,m.height=64;let h=m.getContext(`2d`);h.fillStyle=`#0e1a24`,h.fillRect(0,0,256,64),h.fillStyle=`#f3e2b0`,h.font=`600 34px "Cormorant Garamond", Georgia, serif`,h.textAlign=`center`,h.textBaseline=`middle`,h.fillText(`ETERNIDADE`,128,34);let g=new ml(m);g.colorSpace=cn;let _=Q(new sf(.03,.0075),Z(`#ffffff`,.6,0,{map:g,emissive:`#ffffff`,emissiveMap:g,emissiveIntensity:1.1}),!1),v=Math.PI*.5;_.position.set(Math.cos(v)*(a+.012),0,Math.sin(v)*(a+.012)),r.add(_);let y=v+2,b=.35,x=0,S=-1;return{group:r,glow:i,h:.03,update(e,t,n){n>x&&(x=n,S=e.t);let i=((v-y)%(Math.PI*2)+Math.PI*2)%(Math.PI*2),o=.35;S>=0&&(o=i<1.2?Math.max(0,i*.3):.35,i<.02||i>6.2)&&(o=0,e.t-S>14&&(S=-1)),b=p4(b,o,.8,e.dt),y+=b*e.dt;let c=e.y+.012;s.position.y=c,r.children.forEach(e=>{e.userData.pillar&&(e.position.y=c-.035)}),f.forEach((e,t)=>{let n=y-t*.25;e.position.set(Math.cos(n)*a,c+.0068,Math.sin(n)*a),e.rotation.y=-n}),p.position.set(Math.cos(y+.08)*a,c+.004,Math.sin(y+.08)*a),c3(p).value=.9*t,_.position.y=c+.016,_.lookAt(0,c+.016,0),_.rotateY(Math.PI),d.emissiveIntensity=.8+.15*Math.sin(e.t*23)*(b>.1)}}},n6=new wi,r6=new B,i6=new B(0,1,0),a6=e=>e.material.uniforms.uOpacity;function o6(e,t,n,r,i,a,o){let s=n.clone().addScaledVector(r,i),c=n.clone().lerp(s,.5).add(new B((e()-.5)*i*.25,0,(e()-.5)*i*.25));if(o.g.push(new ff(new bu(n,c,s),6,a,6,!1)),t===0){o.tips.push(s);return}let l=t>2?2:2+ +(e()<.5);for(let n=0;n<l;n++){let c=r.clone().applyAxisAngle(new B(0,1,0),n/l*Math.PI*2+e()).applyAxisAngle(new B(1,0,0),.5+e()*.3).normalize();c.lerp(r,.35).normalize(),o6(e,t-1,s,c,i*.72,a*.64,o)}t<=2&&o.tips.push(s)}function s6(e,t){let n=new sf(t,e,4,8);n.translate(0,e/2,0);let r=n.attributes.position;for(let t=0;t<r.count;t++){let n=r.getY(t)/e,i=r.getX(t);r.setX(t,i*Math.sin(Math.PI*Math.min(1,n*1.15))*1.1),r.setZ(t,-(n**2)*e*.35-Math.abs(i)*.4)}return n.computeVertexNormals(),n}var c6={aguaviva:E4,baleia:e3,cardume:T4,coracao:o3,cordeiro:r3,mao:i3,ossos:a3,pomba:t3,vagalumes:n3,ampulheta:y3,barco:d3,brasa:e6,coroas:p3,espelho:w3,estilhacos:T3,lampada:v3,lanternas:m3,livro:g3,mochila:_3,radio:C3,relogio:x3,relogios:S3,trem:t6,vela:h3,veu:E3,areia:(e,t)=>{let n=new U,r=new of([[0,.022],[.012,.019],[.026,.011],[.04,.004],[.05,0]].map(([e,t])=>new z(e,t)),40,0,Math.PI*2),i=r.attributes.position;for(let e=0;e<i.count;e++)i.setY(e,i.getY(e)*(.85+.25*Math.sin(i.getX(e)*210+1)*Math.cos(i.getZ(e)*170))+Math.sin(i.getX(e)*900)*4e-4);r.computeVertexNormals();let a=new W(String(e.cor??`#cdb07a`)),o=Q(r,Z(a,.98));n.add(o);let s=0,c=0,l=t()*6;return{group:n,h:.025,update(t,n,r){r>c&&(c=r,s=1),s=p4(s,.15,.25,t.dt);let i=Number(e.erode??0)>0?1-t.prog*.7:1;o.position.y=t.y-.002,o.scale.set(1,i,1),o.rotation.y=l;let u=(12+s*90)*n;for(let e=0;e<u*t.dt*3;e++){let e=Math.random(),n=Math.random()*6.28+t.t*3,r=.006+e*.02*(.5+s),o=Math.cos(n)*r,c=Math.sin(n)*r,l=t.y+.01+e*(.04+s*.06)*i;t.emit(Y.spark,o,l,c,-Math.sin(n)*.03,.01+s*.02,Math.cos(n)*.03,.7,.0011,a)}}}},casas:(e,t)=>{let n=new U,r=e=>{let t=new U;t.position.x=e;let r=Q(new vl(.016,.011,.013),Z(`#e9e1d2`,.85));r.position.y=.0055,t.add(r);let i=new q(.0108,.0108,.017,3,1);i.rotateZ(Math.PI/2),i.scale(1,.55,1);let a=Q(i,Z(`#9a4a2c`,.8));a.rotation.x=Math.PI/2,a.rotation.y=Math.PI/2,a.position.y=.0137,t.add(a);let o=Q(new vl(.0034,.0062,4e-4),Z(`#4a3020`,.7),!1);o.position.set(0,.0031,.0066),t.add(o);let s=Q(new vl(.003,.003,4e-4),h4(`#ffcf86`,1.6),!1);return s.position.set(.0052,.0068,.0066),t.add(s),n.add(t),{h:t,win:s}},i=Z(`#d6be8a`,.97),a=new of([[0,.018],[.012,.016],[.022,.01],[.03,.003],[.034,0]].map(([e,t])=>new z(e,t)),28),o=a.attributes.position;for(let e=0;e<o.count;e++)o.setY(e,o.getY(e)*(.9+.2*Math.sin(o.getX(e)*300)*Math.cos(o.getZ(e)*260)));a.computeVertexNormals();let s=Q(a,i);s.position.x=-d4,n.add(s);let c=new Cl(.026,1),l=c.attributes.position;for(let e=0;e<l.count;e++)r6.fromBufferAttribute(l,e),r6.multiplyScalar(.8+.3*Math.abs(Math.sin(r6.x*400+r6.z*300))),l.setXYZ(e,r6.x,r6.y*.8,r6.z);c.computeVertexNormals();let u=Q(c,Z(`#5c5853`,.92,0,{flatShading:!0}));u.position.set(d4,.003,0),n.add(u);let d=r(-d4),f=r(d4);for(let e of[d.h,f.h,s,u])e.scale.setScalar(1.7);let p=0,m=0,h=t()<.5?1:-1;return{group:n,h:.04,update(e,t,n){n>m&&(m=n),p=p4(p,+(m>0),.22,e.dt);let r=f4(p);s.scale.set(1.7*(1+r*.3),1.7*Math.max(.05,1-r*.95),1.7*(1+r*.3)),s.position.y=e.y*.85-.004,d.h.position.set(-d4-r*.01,e.y*.85+.026*(1-r)-r*Math.max(.02,e.y*.9),0),d.h.rotation.set(r*.7,0,h*r*.9),d.win.material.emissiveIntensity=1.6*(1-r),u.position.y=e.y*.85-.004,u.rotation.y=.4,f.h.position.set(d4,e.y*.85+.03,0),f.win.material.emissiveIntensity=1.6+r*1.4,p>.05&&p<.9&&Math.random()<e.dt*30&&e.emit(Y.droplet,-d4+(Math.random()-.5)*.03,e.y+.004,(Math.random()-.5)*.03,(Math.random()-.5)*.03,.04+Math.random()*.04,(Math.random()-.5)*.03,1,.0011,e.foam)}}},cidade:(e,t,n)=>{let r=Number(e.n??20),i=Number(e.neon??0)>0,a=Number(e.afunda??0)>0,o=function(e){let t=document.createElement(`canvas`);t.width=64,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#06080c`,n.fillRect(0,0,64,128);for(let t=0;t<16;t++)for(let r=0;r<6;r++)Math.random()<.42||(n.fillStyle=e?Math.random()<.5?`#ffcf86`:`#ffe7b8`:Math.random()<.5?`#7fe8ff`:`#ff6ad5`,n.globalAlpha=.5+Math.random()*.5,n.fillRect(3+r*10,3+t*8,6,4));let r=new ml(t);return r.colorSpace=cn,r.wrapS=r.wrapT=S,r}(!i),s=Z(`#2b2f36`,.55,.3,{map:o,emissive:`#ffffff`,emissiveMap:o,emissiveIntensity:1.2}),c=new s2(1,1,1,1,.04);c.translate(0,.5,0);let l=new bc(c,s,r);l.castShadow=!0;let u=new U,d=new U;u.add(l);let f=[];for(let e=0;e<r;e++){let n=Math.PI*(.92+t()*1.16)+(e%3==0?Math.PI:0)*.5,r=u4*1.35+t()*(l4*.86-u4*1.35);f.push([Math.cos(n)*r,Math.sin(n)*r,.009+t()*.008,.016+t()**1.6*.06,t()*6.28,t()])}let p=[];if(i)for(let e=0;e<6;e++){let[r,i,a,o]=f[e],s=new K(new vl(a*.9,.0016,6e-4),n.mat(e%2?`#ff4fd8`:`#5ff2ff`,1.6,`flat`));s.userData.at=[r,o*(.55+.3*t()),i],d.add(s),p.push(s)}let m=0,h=0;return{group:u,glow:d,h:.06,update(e,t,n){n>h&&(h=n,m=1),m=p4(m,0,.25,e.dt);let i=a?e.prog*.025:0;for(let n=0;n<r;n++){let[r,a,o,s,c]=f[n];n6.position.set(r,-.004-i,a),n6.rotation.set(0,c,0),n6.scale.set(o,(s+e.y)*t+1e-4,o*.8),n6.updateMatrix(),l.setMatrixAt(n,n6.matrix)}l.instanceMatrix.needsUpdate=!0,s.emissiveIntensity=(1.2+e.bands.mid*.5)*(1-m*.9)*(Math.sin(e.t*31)>.9&&m>.2?.3:1),p.forEach((n,r)=>{let[a,o,s]=n.userData.at;n.position.set(a,(o+e.y)*t-.004-i,s),n.rotation.y=f[r][4],a6(n).value=(1.2+.4*Math.sin(e.t*(3+r)))*(1-m)*t})}}},cisterna:(e,t,n)=>{let r=Number(e.n??3),i=new U,a=new U,o=Z(`#8a7d6b`,.95),s=[];for(let e=0;e<r;e++){let n=new U,r=.5+t()*.5,a=t()*6.28,c=new of([[.0095,0],[.0115,0],[.0115,.016],[.0095,.016]].map(([e,t])=>new z(e,t)),28,a+r,Math.PI*2-r);n.add(Q(c,o));let l=Q(new bl(.0095,24),Z(`#2a4a52`,.1,.3,{transparent:!0,opacity:.85}),!1);l.rotation.x=-Math.PI/2,n.add(l);let u=Math.PI*(1.1+e*.4),d=d4+.008;n.position.set(Math.cos(u)*d,0,Math.sin(u)*d),n.scale.setScalar(1.7);let f=new B(Math.cos(a+r/2)*.018,.007,Math.sin(a+r/2)*.018).add(n.position);i.add(n),s.push({g:n,water:l,crack:f})}let c=Q(new of([[0,0],[.012,0],[.014,.004],[.0125,.0045]].map(([e,t])=>new z(e,t)),24),o);i.add(c);let l=n.halo(`#bff6ff`,.07,.5);a.add(l);let u=new W(`#d8fbff`),d=.2,f=0,p=0;return{group:i,glow:a,h:.03,update(e,t,n){n>f&&(f=n),d=p4(d,.25+Math.min(1,f*.35)+e.prog*.3,.3,e.dt);let r=e.y+.0025;for(let t of s){t.g.position.y=e.y-.004;let n=Math.max(.02,1-e.prog*1.6);t.water.position.y=.0015+.013*n,t.water.scale.setScalar(.92+.08*n),n>.05&&Math.random()<e.dt*10&&e.emit(Y.droplet,t.crack.x,e.y-.004+t.crack.y+.01*n,t.crack.z,0,-.005,0,.6,8e-4,e.shallow)}for(c.position.y=r-.001,p+=e.dt*d*70*t;p>1;){--p;let t=Math.random()*6.28,n=.004+Math.random()*.012;e.emit(Y.droplet,Math.cos(t)*.001,r+.004,Math.sin(t)*.001,Math.cos(t)*n,.17+Math.random()*.08*d,Math.sin(t)*n,1.6,.0011,u)}Math.random()<e.dt*3&&e.ripple((Math.random()-.5)*.03,(Math.random()-.5)*.03,.001),l.position.set(0,r+.02,0),a6(l).value=(.25+d*.4)*t}}},correntes:(e,t)=>{let n=String(e.tipo??`abismo`),r=Number(e.n??4),i=n===`ouro`,a=i?Z(`#e2b54c`,.22,1,{emissive:`#7a4a10`,emissiveIntensity:.35}):Z(`#3a3734`,.45,.85),o=new df(.0032,85e-5,6,12);o.scale(1,1.45,1);let s=new bc(o,a,r*26);s.castShadow=!0;let c=new U;c.add(s);let l=Array.from({length:r},(e,n)=>({th:n/r*Math.PI*2+t()*.5,r:d4+(t()-.5)*.03,w:t()*6,broke:-1,v:Array.from({length:26},()=>new B),p:Array.from({length:26},()=>new B)})),u=new B,d=new B,f=new B,p=new bu(u,f,d),m=new rr,h=new rr,g=new B,_=0;return{group:c,h:.07,update(e,t,o){if(n===`quebrar`&&o>_){for(let e=_;e<o&&e<r;e++){let t=l[e];t.broke=0,t.v.forEach(e=>e.set((Math.random()-.5)*.04,Math.random()*.03,(Math.random()-.5)*.04))}_=o}l.forEach((n,r)=>{let a=Math.sin(e.t*.6+n.w)*.006;i?(u.set(Math.cos(n.th)*l4*.9,e.y+.16,Math.sin(n.th)*l4*.9-.02),d.set(Math.cos(n.th)*.006,e.y+.022,Math.sin(n.th)*.006),f.copy(u).lerp(d,.5).add(r6.set(a,-.02,0))):(u.set(Math.cos(n.th)*n.r,0,Math.sin(n.th)*n.r),d.set(Math.cos(n.th+.25)*(n.r-.012),e.y+.06+Math.sin(e.t*.4+n.w)*.008,Math.sin(n.th+.25)*(n.r-.012)),f.copy(u).lerp(d,.5).add(r6.set(a,0,-a)));for(let i=0;i<26;i++){let a=i/25,o=r*26+i;if(n.broke>=0&&a>.45){n.broke===0&&i===25&&(n.broke=1);let r=n.p[i];r.lengthSq()===0&&r.copy(p.getPoint(a)),n.v[i].y-=e.dt*(r.y>e.y?.3:.03),n.v[i].multiplyScalar(r.y>e.y?1:.97),r.addScaledVector(n.v[i],e.dt),r.y=Math.max(.002,r.y),n6.position.copy(r),n6.rotation.set(e.t+i,i,0),n6.scale.setScalar(t)}else p.getPoint(a,n6.position),p.getTangent(a,g),m.setFromUnitVectors(i6,g),h.setFromAxisAngle(i6,i%2?Math.PI/2:0),n6.quaternion.copy(m).multiply(h),n6.scale.setScalar(t);n6.updateMatrix(),s.setMatrixAt(o,n6.matrix)}}),s.instanceMatrix.needsUpdate=!0,i&&(a.emissiveIntensity=.3+e.bands.level*.4)}}},cruz:(e,t,n)=>{let r=Number(e.luz??0)>0,i=new U,a=new U,o=r?Z(`#fff3d6`,.4,0,{emissive:`#ffe0a0`,emissiveIntensity:2.4}):Z(`#5b3c25`,.85),s=Q(new vl(.0058,.074,.0058),o);s.position.y=.037,i.add(s);let c=Q(new vl(.04,.0056,.0058),o);c.position.y=.054,i.add(c);let l=n.halo(String(e.halo??`#ffe2b0`),.2,.4);a.add(l);let u=Array.from({length:8},(e,t)=>{let r=new K(new sf(.004,.16),n.mat(`#ffe7c0`,.3,`halo`));return r.geometry.translate(0,.08,0),r.rotation.z=t/8*Math.PI*2,a.add(r),r}),d=new W(`#a4001a`),f=0,p=0,m=0;return{group:i,s:1.7,glow:a,h:.08,update(e,t,n){n>p&&(p=n,f=1,m=3),f=p4(f,Math.min(.6,n*.2),.25,e.dt);let r=e.y+.0025;if(i.position.x=0,s.position.y=r+.037,c.position.y=r+.054,l.position.set(0,r+.054,-.004),a6(l).value=(.25+f*.9+e.bands.level*.1)*t,u.forEach((n,i)=>{n.position.set(0,r+.054,-.006),n.rotation.z=i/8*Math.PI*2+e.t*.02,a6(n).value=f*(.25+.15*Math.sin(e.t*.7+i))*t}),m>0&&Math.random()<e.dt*4){m-=e.dt*4>1?1:.34;let t=(Math.random()<.5?-1:1)*.017;e.emit(Y.droplet,t,r+.052,.003,0,-.01,0,1.4,.0012,d),e.ripple(t,.003,.0014)}}}},estrelas:(e,t)=>{let n=Number(e.n??60),r=h4(`#fff4dc`,4),i=new bc(new af(.0016,1),r,n),a=new U;a.add(i);let o=Array.from({length:n},()=>{let e=t()*6.28,n=Math.sqrt(t())*l4*1.05;return new B(Math.cos(e)*n,.05+t()*.08-n*.15,Math.sin(e)*n-.01)}),s=o.map(()=>[t()*6,.6+t()*1.4,.6+t()*.8]),c=[],l=new Set;for(let r=0;r<6;r++){let r=Math.floor(t()*n);for(;l.has(r);)r=(r+1)%n;let i=[r];l.add(r);for(let e=0;e<4;e++){let e=-1,t=1e9;if(o.forEach((n,r)=>{if(l.has(r))return;let a=n.distanceTo(o[i[i.length-1]]);a<t&&a>.008&&(t=a,e=r)}),e<0||t>.06)break;i.push(e),l.add(e)}let s=new cl(new Eo().setFromPoints(i.map(e=>o[e])),new el({color:String(e.cor??`#ffe3a8`),transparent:!0,opacity:0}));a.add(s),c.push({obj:s,on:0})}return{group:a,h:0,own:!0,update(e,t,a){let l=e.y+(1-t)*-.08;for(let r=0;r<n;r++){let[n,a,c]=s[r];n6.position.copy(o[r]).setY(o[r].y+l),n6.scale.setScalar(c*(.7+.3*Math.sin(e.t*a+n))*t+1e-4),n6.updateMatrix(),i.setMatrixAt(r,n6.matrix)}i.instanceMatrix.needsUpdate=!0,r.emissiveIntensity=3.5+e.bands.high*3,c.forEach((n,r)=>{n.on=p4(n.on,+(r<a+Math.floor(e.prog*2)),.5,e.dt),n.obj.position.y=l,n.obj.material.opacity=n.on*.9*t})}}},farol:(e,t,n)=>{let r=new U,i=new U,a=.055,o=new of([[.0095,0],[.0085,a*.35],[.0072,a*.7],[.0064,a]].map(([e,t])=>new z(e,t)),28,0,Math.PI*2),s=o.attributes.position,c=new Float32Array(s.count*3);for(let e=0;e<s.count;e++){let t=Math.floor(s.getY(e)/a*5)%2?[.62,.08,.07]:[.92,.9,.86];c.set(t,e*3)}o.setAttribute(`color`,new fo(c,3));let l=Q(o,new Sf({vertexColors:!0,roughness:.7}));r.add(l);let u=Q(new q(.0095,.0095,.0012,24),Z(`#2a2a2a`,.5,.6));u.position.y=a,r.add(u);let d=Q(new q(.0055,.0055,.008,18,1,!0),Z(`#f3fbff`,.05,.2,{transparent:!0,opacity:.25}),!1);d.position.y=.0595,r.add(d);let f=Q(new uf(.0028,12,10),h4(`#fff2c8`,6),!1);f.position.y=.0595,r.add(f);let p=Q(new xl(.0068,.0065,18),Z(`#2a2420`,.6));p.position.y=.0668,r.add(p);let m=n.halo(`#fff0c8`,.06,1);i.add(m);let h=[0,Math.PI].map(()=>{let e=new K(new xl(.018,.3,24,1,!0),n.mat(`#fff2d0`,.5,`beam`));return e.geometry.translate(0,-.15,0),e.geometry.rotateZ(Math.PI/2),i.add(e),e}),g=0,_=0,v=0;return{group:r,s:1.6,glow:i,h:.07,update(e,t,n){n>_&&(_=n,v=1),v=p4(v,0,.3,e.dt),g+=e.dt*(.55-v*.4);let i=e.y+.0025;r.children.forEach(e=>{var t;e.position.y=((t=e.userData).y0??(t.y0=e.position.y))+i}),m.position.set(0,i+a+.0045,0),a6(m).value=(.8+v)*t,h.forEach((e,n)=>{e.position.copy(m.position),e.rotation.set(0,g+n*Math.PI,-.14),a6(e).value=(.32+v*.5)*t})}}},figueira:(e,t)=>{let n={g:[],tips:[]};o6(t,4,new B(0,0,0),new B(0,1,0),.022,.0028,n);let r=new U,i=new U;r.add(i);let a=Z(`#5a4530`,.9);for(let e of n.g)i.add(Q(e,a));let o=new Tu;o.moveTo(0,0),o.bezierCurveTo(.003,.002,.004,.006,0,.009),o.bezierCurveTo(-.004,.006,-.003,.002,0,0);let s=new lf(o,6),c=new Sf({color:`#7a6a3a`,roughness:.8,side:2}),l=n.tips.length*3,u=new bc(s,c,l);i.add(u);let d=h4(`#ffd27a`,3),f=new bc(new af(.0013,1),d,n.tips.length);i.add(f);let p=Array.from({length:l},(e,r)=>({tip:n.tips[r%n.tips.length],r:[t()*6,t()*6,t()*6],s:.6+t()*.6,d:t()})),m=new W(`#7a6a3a`),h=new W(`#5f8a3a`),g=new W(`#8a6a3a`),_=0,v=0;return{group:r,s:1.6,h:.08,update(e,t,r){if(r>v&&(v=r),_=p4(_,+(v>0),.15,e.dt),i.position.y=e.y+.0025,i.rotation.z=Math.sin(e.t*.4)*.015,i.rotation.x=Math.sin(e.t*.33)*.01,c.color.copy(m).lerp(h,_),p.forEach((e,n)=>{let r=_>.05?f4((_-e.d*.6)/.4):+(e.d<.18);n6.position.copy(e.tip),n6.rotation.set(e.r[0],e.r[1],e.r[2]),n6.scale.setScalar(Math.max(1e-4,r*e.s*t)),n6.updateMatrix(),u.setMatrixAt(n,n6.matrix)}),u.instanceMatrix.needsUpdate=!0,n.tips.forEach((n,r)=>{n6.position.copy(n),n6.rotation.set(0,0,0),n6.scale.setScalar(Math.max(1e-4,_*(.8+.4*Math.sin(e.t*1.3+r))*t)),n6.updateMatrix(),f.setMatrixAt(r,n6.matrix)}),f.instanceMatrix.needsUpdate=!0,d.emissiveIntensity=2.5+e.bands.high*2,_<.1&&Math.random()<e.dt*.8){let t=n.tips[Math.floor(Math.random()*n.tips.length)];e.emit(Y.petal,t.x,t.y+i.position.y,t.z,(Math.random()-.5)*.01,-.005,(Math.random()-.5)*.01,14,.0035,g)}}}},flor:(e,t)=>{let n=new U,r=new W(String(e.cor??`#c0392b`)),i=Q(new ff(new bu(new B(0,0,0),new B(.004,.015,0),new B(0,.03,0)),10,9e-4,6),Z(`#3f6a2c`,.7));n.add(i);let a=new U;a.position.y=.03,n.add(a);let o=new Sf({color:r,roughness:.55,side:2,emissive:r,emissiveIntensity:.25}),s=Array.from({length:6},(e,t)=>{let n=Q(s6(.014,.0065),o);return n.rotation.y=t/6*Math.PI*2,a.add(n),n});for(let e=0;e<5;e++){let t=Q(new q(2e-4,2e-4,.008,4),Z(`#e8c26a`,.5),!1);t.position.y=.004,t.rotation.set(Math.sin(e)*.4,0,Math.cos(e*2)*.4),a.add(t)}let c=Z(`#3a2a1e`,.85),l=new xl(7e-4,.0035,5);for(let e=0;e<7;e++){let r=e/7*Math.PI*2+t()*.4,i=l4*.92,a=u4*1.25,o=new B(Math.cos(r)*i,-.004,Math.sin(r)*i),s=new B(Math.cos(r+.5)*a,.004,Math.sin(r+.5)*a),u=new bu(o,o.clone().lerp(s,.5).setY(.035+t()*.02),s);n.add(Q(new ff(u,24,.0011,5),c));let d=new bc(l,c,14);for(let e=0;e<14;e++){let t=(e+.5)/14;n6.position.copy(u.getPoint(t)),n6.quaternion.setFromUnitVectors(i6,new B(Math.sin(e*2.4),Math.cos(e*1.7),Math.cos(e*2.4)).normalize()),n6.scale.setScalar(1),n6.updateMatrix(),d.setMatrixAt(e,n6.matrix)}d.castShadow=!0,n.add(d)}let u=0,d=0;return{group:n,h:.05,update(e,t,r){r>d&&(d=r,u=1),u=p4(u,.2,.3,e.dt),n.position.y=e.y*.9;let c=f4(.15+e.prog*1.3);s.forEach((t,n)=>{t.rotation.set(-(.15+c*1.05)+Math.sin(e.t*.8+n)*.03,n/6*Math.PI*2,0,`YXZ`)}),a.rotation.y=e.t*.03,o.emissiveIntensity=.2+u*.8+e.bands.mid*.2,i.position.y=0}}},flores:(e,t)=>{let n=Number(e.n??10),r=Number(e.murchar??0)>0,i=new U,a=new bl(.008,24,.25,Math.PI*2-.25);a.rotateX(-Math.PI/2);let o=Z(`#3d6a35`,.6,0,{side:2}),s=new W(String(e.cor??`#f2e8ee`)),c=new W(`#6a5236`),l=new Sf({color:s,roughness:.6,side:2,emissive:s,emissiveIntensity:.12}),u=s6(.0065,.004),d=Array.from({length:n},()=>{let e=new U;e.add(Q(a,o,!1));let n=new U;n.position.y=8e-4,e.add(n);let r=Array.from({length:8},(e,t)=>{let r=Q(u,l,!1);return r.rotation.y=t/8*Math.PI*2,n.add(r),r});return n.visible=t()<.75,i.add(e),{g:e,petals:r,s:[t()*6.28,u4*1.3+t()*(l4*.88-u4*1.3),t()]}});return{group:i,h:.01,update(e,t){let n=r?f4(e.prog*1.2):0,i=r?1:f4(.2+e.prog*1.2);l.color.copy(s).lerp(c,n),l.emissiveIntensity=.12*(1-n);for(let r of d){let[a,o,s]=r.s,c=a+e.t*.015;m4(r.g,e,Math.cos(c)*o,Math.sin(c)*o,0,c+s*6,1),r.g.scale.setScalar(t*1.6),r.petals.forEach((e,t)=>e.rotation.set(-(.3+i*.9)-n*.9,t/8*Math.PI*2,0,`YXZ`))}}}},gotas:(e,t)=>{let n=new of([[0,-.004],[.0024,-.0026],[.003,-8e-4],[.0022,.0016],[8e-4,.004],[0,.0056]].map(([e,t])=>new z(e,t)),18),r=new W(String(e.cor??`#b0001e`)),i=new W(`#f4f6f8`),a=Z(r,.08,.1,{emissive:r,emissiveIntensity:.25}),o=new U,s=Array.from({length:6},()=>{let e=Q(n,a);return o.add(e),{d:e,x:0,z:0,y:1,v:0,wait:t()*4}}),c=0;return{group:o,h:0,own:!0,update(e,t,n){c=p4(c,+(n>0),.25,e.dt),a.color.copy(r).lerp(i,c),a.emissive.copy(r).lerp(i,c).multiplyScalar(.25);for(let n of s)if(n.wait>0)n.wait-=e.dt,n.d.visible=!1;else{if(n.y>=1){let t=Math.random()*6.28,r=u4*1.2+Math.random()*(l4*.85-u4*1.2);n.x=Math.cos(t)*r,n.z=Math.sin(t)*r,n.y=e.y+.16,n.v=0}if(n.v+=e.dt*.35,n.y-=n.v*e.dt,n.d.visible=t>.05,n.d.position.set(n.x,n.y,n.z),n.d.scale.set(2.2,2.2*(1+n.v*3),2.2),n.y<=e.y){e.ripple(n.x,n.z,.0035);let t=a.color;for(let r=0;r<10;r++){let r=Math.random()*6.28;e.emit(Y.droplet,n.x,e.y+.001,n.z,Math.cos(r)*.025,.05+Math.random()*.05,Math.sin(r)*.025,1,9e-4,t)}n.y=1,n.wait=1.5+Math.random()*3.5}}}}},luz:(e,t,n)=>{let r=new U,i=Number(e.r??0),a=Number(e.ang??0),o=Number(e.raio??.02),s=new K(new q(o*.7,o,.4,28,1,!0),n.mat(String(e.cor??`#fff1cf`),.6,`beam`));r.add(s);let c=new K(new bl(o*2.4,32),n.mat(String(e.cor??`#fff1cf`),.5,`halo`));c.rotation.x=-Math.PI/2,r.add(c);let l=Math.cos(a)*i,u=Math.sin(a)*i,d=0,f=0,p=new W(`#fff3d8`);return{group:new U,glow:r,h:0,own:!0,update(t,n,r){r>f&&(f=r,d=1,t.ripple(l,u,.003)),d=p4(d,0,.4,t.dt);let i=Number(e.base??.25)+Math.min(.5,r*.18);s.position.set(l,t.y+.2,u),a6(s).value=(i+d*.6)*n*(.9+.1*Math.sin(t.t*.8)),c.position.set(l,t.y+8e-4,u),a6(c).value=(i*.8+d*.5)*n,Math.random()<t.dt*8*n&&t.emit(Y.spark,l+(Math.random()-.5)*o*1.5,t.y+.01+Math.random()*.12,u+(Math.random()-.5)*o*1.5,0,-.006,0,3,.0012,p)}}},nuvem:(e,t,n)=>{let r=Z(String(e.cor??`#5b6068`),1,0,{emissive:`#c9dcff`,emissiveIntensity:0,flatShading:!1}),i=new bc(new af(1,2),r,40),a=new U,o=new U;a.add(i);let s=Array.from({length:40},()=>{let e=Math.sqrt(t()),n=t()*6.28;return[Math.cos(n)*e*.1,(t()-.3)*.01*(1-e),Math.sin(n)*e*.07,(.009+t()*.01)*(1.3-e*.6),t()*6]}),c=n.mat(`#e6f0ff`,0,`flat`),l=null,u=0,d=0;return{group:a,glow:o,h:0,own:!0,update(e,t){let n=e.y+.1+(1-t)*.1;for(let r=0;r<40;r++){let[a,o,c,l,u]=s[r];n6.position.set(a+Math.sin(e.t*.05+u)*.006,n+o,c-.01),n6.rotation.set(u,u*2,0);let d=l*(1+.08*Math.sin(e.t*.3+u))*t;n6.scale.set(d*1.3,d*.75,d),n6.updateMatrix(),i.setMatrixAt(r,n6.matrix)}if(i.instanceMatrix.needsUpdate=!0,r.emissiveIntensity=e.flash*1.6,e.flash>.6&&u<=.6){l&&(o.remove(l),l.geometry.dispose());let t=Math.random()*6.28,r=u4+Math.random()*(l4*.85-u4),i=new B(Math.cos(t)*r,e.y,Math.sin(t)*r),a=[new B((Math.random()-.5)*.05,n-.01,-.01)];for(let e=1;e<=8;e++){let t=e/8;a.push(a[0].clone().lerp(i,t).add(new B((Math.random()-.5)*.012*(1-t),0,(Math.random()-.5)*.012*(1-t))))}l=new K(new ff(new du(a,!1,`catmullrom`,.1),32,7e-4,4),c),o.add(l),d=.35,e.ripple(i.x,i.z,.004);for(let t=0;t<14;t++)e.emit(Y.droplet,i.x,e.y+.002,i.z,(Math.random()-.5)*.05,.06+Math.random()*.05,(Math.random()-.5)*.05,1,.001,e.foam)}u=e.flash,d-=e.dt,c.uniforms.uOpacity.value=d>0?d/.35*3*(Math.sin(e.t*90)>-.3?1:.2):0}}},pedra:(e,t)=>{let n=new Cl(.016,1),r=n.attributes.position;for(let e=0;e<r.count;e++)r6.fromBufferAttribute(r,e),r6.multiplyScalar(.85+.3*Math.abs(Math.sin(r6.x*500+r6.y*300+t()))),r.setXYZ(e,r6.x,r6.y,r6.z);n.computeVertexNormals();let i=Q(n,Z(`#6c665e`,.9,0,{flatShading:!0})),a=new U;a.add(i);let o=.4,s=0,c=!1,l=0,u=1;return{group:a,s:2,h:0,own:!0,update(e,t,n){if(n>l&&(l=n,!c&&o>.3&&(o=e.y+.3,s=0)),l>0&&!c&&(s+=e.dt*.9,(o-=s*e.dt)<=e.y+.012)){c=!0,o=e.y+.012;for(let t=0;t<4;t++)e.ripple((Math.random()-.5)*.02,(Math.random()-.5)*.02,.006);for(let t=0;t<90;t++){let t=Math.random()*6.28,n=.03+Math.random()*.06;e.emit(Y.droplet,Math.cos(t)*.016,e.y+.002,Math.sin(t)*.016,Math.cos(t)*n,.08+Math.random()*.12,Math.sin(t)*n,1.4,.0013,e.foam)}}c&&(u=p4(u,1+Math.max(0,e.prog-.5)*1.6,.1,e.dt),o=e.y+.012*u),i.visible=l>0,i.position.set(0,o,0),i.scale.setScalar(u*(.5+.5*t)),i.rotation.x+=c?0:e.dt*2,i.rotation.y+=c?e.dt*.02:e.dt*1.4}}},portas:(e,t,n)=>{let r=String(e.tipo??`anel`),i=r===`elevador`?1:Number(e.n??5),a=new U,o=new U,s=Z(String(e.cor??`#4a3322`),.7),c=Z(`#c8a052`,.3,1),l=Z(`#3b3936`,.45,.85),u=r===`elevador`?.026:.018,d=r===`elevador`?.04:.032,f=[];for(let e=0;e<i;e++){let p=new U,m=i===1?-Math.PI/2:Math.PI*(1.08+e/Math.max(1,i-1)*.84),h=i===1?0:d4+.012;p.position.set(Math.cos(m)*h,0,Math.sin(m)*h),p.rotation.y=i===1?0:-m-Math.PI/2;for(let e of[-1,1]){let t=Q(new vl(.0022,d+.002,.003),s);t.position.set(e*(u/2+.0011),d/2,0),p.add(t)}let g=Q(new vl(u+.0044,.0024,.0032),s);g.position.y=d+.0012,p.add(g);let _=[],v;if(r===`elevador`)for(let e of[-1,1]){let t=Q(new vl(u/2,d,.0012),Z(`#b9b4aa`,.25,.9));t.position.set(e*u/4,d/2,4e-4),t.userData.s=e,p.add(t),_.push(t)}else{let e=new U;e.position.set(-u/2,0,0),p.add(e);let t=Q(new vl(u,d,.0014),s);t.position.set(u/2,d/2,0),e.add(t);for(let t of[.25,.7]){let n=Q(new vl(u*.7,d*.3,4e-4),Z(`#3d2a1c`,.75),!1);n.position.set(u/2,d*t,9e-4),e.add(n)}let n=Q(new uf(9e-4,8,6),c,!1);n.position.set(u*.85,d*.47,.0015),e.add(n),_.push(e)}if(r===`trancadas`){v=new U,p.add(v);let e=new df(.0014,4e-4,5,10);for(let t of[-1,1])for(let n=0;n<10;n++){let r=n/9,i=Q(e,l,!1);i.position.set((r-.5)*u*1.15,d*(.5+t*(r-.5)*.7),.003),i.rotation.set(n%2?Math.PI/2:0,0,t*.6+Math.PI/2),v.add(i)}}r!==`elevador`&&p.scale.setScalar(1.7),a.add(p);let y=new K(new sf(u*2.1,d*2),n.mat(`#fff0c8`,0,`halo`)),b=new K(new sf(u*1.6,.012),n.mat(`#ffe6b0`,0,`halo`));o.add(y,b),f.push({root:p,panels:_,light:y,under:b,chains:v,open:0,s:t()})}return{group:a,glow:o,h:.045,s:r===`elevador`?1.9:1,update(e,t,n){let i=r===`elevador`?e.y+.0025:e.y-.0015;f.forEach((a,o)=>{let s=r===`trancadas`?+(n>=2):r===`elevador`?n%2:+(o<n);a.open=p4(a.open,s,.6,e.dt),a.root.position.y=i+Math.sin(e.t*.6+o)*6e-4,r===`elevador`?a.panels.forEach(e=>{e.position.x=e.userData.s*(u/4+a.open*u*.45)}):a.panels[0].rotation.y=-a.open*1.75,a.chains&&(a.chains.position.y=-f4(a.open)*.04,a.chains.visible=a.open<.98),a.root.updateMatrixWorld(),r6.set(0,d/2,-.002).applyMatrix4(a.root.matrix),a.light.position.copy(r6),a.light.quaternion.copy(a.root.quaternion),a6(a.light).value=a.open*1.5*t,r6.set(0,.002,.006).applyMatrix4(a.root.matrix),a.under.position.copy(r6),a.under.quaternion.copy(a.root.quaternion),a.under.rotateX(-Math.PI/2);let c=r===`trancadas`?.35+Math.min(1,n)*.6:a.open*.6;a6(a.under).value=c*t*(.8+.2*Math.sin(e.t*2+o))})}}},sol:(e,t,n)=>{let r=new U,i=new U,a=new W(String(e.cor??`#ffd38a`)),o=Q(new uf(.011,24,16),h4(a,5),!1);r.add(o);let s=n.halo(a,.22,.8);i.add(s);let c=n.halo(`#fff4dc`,.07,1);i.add(c);let l=Number(e.arco??0)>0;return{group:r,glow:i,h:0,own:!0,update(e,t){let n=0,r,i=-l4*.98;if(l){let t=e.prog,a=Math.PI*(.08+t*.84);n=-Math.cos(a)*l4*1.05,r=e.y+Math.sin(a)*.09,i=-l4*.9+Math.sin(a)*.02}else r=e.y-.012+f4(e.prog*1.4)*.05;if(r-=(1-t)*.06,o.position.set(n,r,i),s.position.set(n,r,i),c.position.set(n,r,i),a6(s).value=.7*t,a6(c).value=.9*t,Math.random()<e.dt*20*t&&r>e.y){let t=Math.random();e.emit(Y.spark,n*(1-t)+(Math.random()-.5)*.02*t,e.y+.0012,i+t*l4*1.7,0,0,0,.6,.0016,a)}}}},torre:(e,t)=>{let n=Z(`#8c8173`,.9),r=new U,i=Array.from({length:14},(e,i)=>{let a=.022-i*.0011,o=Q(new s2(a,.0042,a,1,6e-4),n);return r.add(o),{m:o,y:i*.0044+.0021,ry:t()*.3,v:new B,fall:!1,p:new B,spin:new B(t()-.5,t()-.5,t()-.5)}}),a=0,o=-1;return{group:r,s:1.7,h:.05,update(e,n,r){r>a&&(a=r,o=0,i.forEach((e,n)=>{n>=6.3&&(e.fall=!0,e.p.copy(e.m.position),e.v.set((t()-.5)*.06,.02+t()*.02,(t()-.5)*.06))}));let s=e.y+.0025,c=Math.min(14,Math.floor(e.prog*14*1.25)+1);i.forEach((t,r)=>{if(t.fall){t.v.y-=e.dt*.25,t.p.addScaledVector(t.v,e.dt),t.p.y<e.y&&(t.v.multiplyScalar(.9),t.v.y=Math.max(t.v.y,-.01),t.m.userData.splash||(t.m.userData.splash=1,e.ripple(t.p.x,t.p.z,.003))),t.p.y=Math.max(t.p.y,.003),t.m.position.copy(t.p),t.m.rotation.x+=t.spin.x*e.dt*3,t.m.rotation.z+=t.spin.z*e.dt*3;return}let i=+(r<c);t.m.userData.s=p4(t.m.userData.s??0,i,1.5,e.dt),t.m.position.set(0,s+t.y+(1-t.m.userData.s)*.02,0),t.m.rotation.set(0,t.ry+Math.sin(e.t*.2)*.02,0),t.m.scale.setScalar(Math.max(.001,t.m.userData.s*n))}),o>=0&&(o+=e.dt)}}},vidros:(e,t)=>{let n=new U,r=Z(`#cfefff`,.04,.9,{transparent:!0,opacity:.2,side:2,envMapIntensity:1.6}),i=new el({color:`#9fe6ff`,transparent:!0,opacity:.55}),a=[];for(let e=0;e<3;e++){let o=u4*1.35+e*.028,s=6+e*3;for(let e=0;e<s;e++){if(t()<.28)continue;let c=e/s*Math.PI*2,l=(e+1)/s*Math.PI*2,u=new vl(o*(l-c)*.96,.036,5e-4);u.translate(0,.018,0);let d=Q(u,r,!1),f=new fl(new tu(u),i),p=(c+l)/2;for(let e of[d,f])e.position.set(Math.cos(p)*o,0,Math.sin(p)*o),e.rotation.y=-p+Math.PI/2,n.add(e);a.push({m:d,e:f,s:t()})}for(let c=0;c<s;c+=2){if(e===2||t()<.4)continue;let l=c/s*Math.PI*2+.2,u=new vl(.028,.036,5e-4);u.translate(0,.018,0);let d=Q(u,r,!1),f=new fl(new tu(u),i);for(let e of[d,f])e.position.set(Math.cos(l)*(o+.014),0,Math.sin(l)*(o+.014)),e.rotation.y=-l,n.add(e);a.push({m:d,e:f,s:t()})}}let o=0,s=0;return{group:n,h:.025,update(e,t,n){n>s&&(s=n),o=p4(o,s,.4,e.dt),a.forEach((t,n)=>{let r=f4(o-n*.08*(t.s>.5)-n%5*.2),i=e.y-.002-r*.03;t.m.position.y=i,t.e.position.y=i}),i.opacity=.35+.25*Math.sin(e.t*1.3)+e.bands.high*.3}}}},l6=.085/1.79,u6=class{constructor(){this.lamp=.15,this.motor=!1,this.arm=0,this.glint=0,this.liquid=0,this.portal=0,this.rise=0,this.swimmer=0,this.ascii=0,this.fade=0,this.tv=0,this.grooveR=.146,this.exposure=1}},d6=class{constructor(e,t,n){this.q=t,this.scene=new aa,this.camera=new am(32,1,.03,30),this.state=new u6,this.swimRadius=.098,this.swimMode=`nado`,this.swimBeats=0,this.swimCycle=1.45,this.sink=0,this.songT=0,this.songDur=1,this.introHold=!1,this.accent=new W(`#e7c27d`),this.swimLocal=new B,this.hasSwim=!1,this.swimTheta=Math.PI*.75,this.swimSpeed=.058,this.twinOn=0,this.tmp=new B,this.lookTarget=new B,this.layout={portrait:!1,aspect:16/9},this.camBase={pos:new B,target:new B,fov:30,fx:.5,fy:.5},this.sway=0,this.lastT=0,this.emergence=0,this.dropQueue=[],this.closeCam=null,this.inset=0,this.insetTarget=0,this.vw=1,this.vh=1;let r=function(){let[e,t]=Tv(1024,64);t.fillStyle=`#000`,t.fillRect(0,0,e.width,64),t.fillStyle=`#fff`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`52px VT323, 'Courier New', monospace`,[...` .·:;-~=+*≈#%@&§`].forEach((e,n)=>t.fillText(e,n*64+32,34));let n=Ev(e,!1);return n.minFilter=O,n.generateMipmaps=!1,n}();this.pipe=new i2(e,t,r);let i=this.pipe.renderer;this.scene.background=new W(131329),this.scene.environment=this.buildEnv(i),this.room=new l2({books:t.books}),this.scene.add(this.room.group),this.tt=new p2,this.scene.add(this.tt.group),this.tv=new g2(n),this.scene.add(this.tv.group),this.ocean=new dy(t),this.swimmer=new c4,this.swimmer.body.scale.setScalar(l6),this.scene.add(this.swimmer.group),this.twin=this.swimmer.twin(),this.twin.body.scale.setScalar(l6),this.twin.group.visible=!1,this.scene.add(this.twin.group),this.scene.add(this.ocean.island),this.fx=new Sv(t.particles,t.dust,{dot:function(){let[e,t]=Tv(64,64),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.35,`rgba(255,255,255,0.6)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),Ev(e,!1)}(),glyphs:r,petal:function(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,40,2,32,32,30);n.addColorStop(0,`rgba(255,240,245,1)`),n.addColorStop(.7,`rgba(240,190,210,0.95)`),n.addColorStop(1,`rgba(200,120,160,0)`),t.fillStyle=n,t.beginPath(),t.moveTo(32,4),t.bezierCurveTo(58,18,54,50,32,60),t.bezierCurveTo(10,50,6,18,32,4),t.fill();let r=new ml(e);return r.colorSpace=cn,r}()}),this.stage=new b4(this.fx,c6),this.scene.add(this.stage.root),this.fx.scene.add(this.stage.glowRoot),this.lampSpot=new sm(0xffa458,0,0,.95,.85,2),this.lampSpot.castShadow=t.shadow>0,this.lampSpot.shadow.mapSize.set(t.shadow||512,t.shadow||512),this.lampSpot.shadow.bias=-2e-4,this.lampSpot.shadow.normalBias=.004,this.lampSpot.shadow.camera.near=.05,this.lampSpot.shadow.camera.far=3,this.lampSpot.shadow.radius=4,this.scene.add(this.lampSpot,this.lampSpot.target),this.lampPoint=new lm(0xff9a4a,0,0,2),this.scene.add(this.lampPoint),this.oceanLight=new lm(5224640,0,.45,2),this.scene.add(this.oceanLight),this.ampLight=new lm(0xff7a30,.02,.6,2),this.scene.add(this.ampLight),this.hemi=new bp(3810840,459779,.35),this.scene.add(this.hemi),this.applyLayout({portrait:!1,aspect:16/9})}buildEnv(e){let t=new aa,n=new K(new vl(8,5,8),new ds({color:722693,side:1}));t.add(n);let r=new K(new uf(.35,16,8),new ds({color:new W(0xffb070).multiplyScalar(7)}));r.position.set(1.4,1.4,-.9);let i=new K(new sf(6,2.2),new ds({color:new W(5910552).multiplyScalar(.6)}));i.position.set(0,1,-3.9);let a=new K(new sf(.8,.6),new ds({color:new W(6981824).multiplyScalar(1.2)}));a.position.set(2.4,.6,.3),a.lookAt(0,.4,0);let o=new K(new sf(2.5,.25),new ds({color:new W(0xffd0a0).multiplyScalar(1.5)}));o.position.set(-1.2,2.4,1.2),o.lookAt(0,0,0),t.add(r,i,a,o);let s=new bh(e),c=s.fromScene(t,.035).texture;return s.dispose(),c}applyLayout(e){this.layout=e;let t=e.portrait,n=this.room.amp,r=this.room.lamp.group,i=this.room.vase,a=this.tv.group;if(t){this.tt.group.position.set(0,0,0),n.position.set(0,0,-.33),n.rotation.y=0,r.position.set(.33,0,-.27),i.position.set(-.36,0,-.27),a.position.set(-.03,.15,-.4),a.rotation.y=0,a.scale.setScalar(1),this.camBase.target.set(0,.16,-.2);let t=Math.max(0,.5-e.aspect);this.camBase.pos.set(0,1.5+t*.6,.6+t*.3),this.camBase.fov=34,this.camBase.fx=.5,this.camBase.fy=.3}else{this.tt.group.position.set(0,0,0),n.position.set(-.03,0,-.34),n.rotation.y=.04,r.position.set(.37,0,-.29),i.position.set(-.42,0,-.24),a.position.set(.64,0,-.2),a.rotation.y=-.42,a.scale.setScalar(1);let t=e.aspect;this.camBase.target.set(.16,.07,-.12),this.camBase.pos.set(.12,.8,1.02+Math.max(0,1.75-t)*.4),this.camBase.fov=31,this.camBase.fx=.6,this.camBase.fy=.5}this.tt.group.updateMatrixWorld(!0);let o=new B(0,this.tt.recordY,0);this.tt.group.localToWorld(o),this.ocean.place(o),this.stage.place(o),d2.uCenter.value.set(o.x,o.z),this.ocean.island.position.set(o.x,o.y,o.z);let s=this.room.lamp.bulbPos.clone();r.updateMatrixWorld(!0),r.localToWorld(s),this.lampSpot.position.copy(s),this.lampSpot.target.position.set(o.x-.05,0,o.z+.05),this.lampPoint.position.copy(s),this.oceanLight.position.set(o.x,o.y+.12,o.z),n.updateMatrixWorld(!0),this.ampLight.position.copy(n.localToWorld(new B(0,.13,0))),this.fx.aimBeam(s,new B(o.x-.05,0,o.z+.08)),this.ocean.uniforms.uLampPos.value.copy(s),a.updateMatrixWorld(!0),this.ocean.uniforms.uTvPos.value.copy(this.tv.screenWorld()),this.tv.screenMat.uniforms.uLampDir.value.copy(s.clone().sub(this.tv.screenWorld()).normalize())}resize(e,t,n){let r=t>e*1.05,i=e/t;(r!==this.layout.portrait||Math.abs(i-this.layout.aspect)>.02)&&this.applyLayout({portrait:r,aspect:i}),this.pipe.resize(e,t,n),this.frameCamera(e,t)}closeUp(e,t){this.closeCam=e?{pos:e.clone(),target:t.clone()}:null}setInset(e,t=!1){this.insetTarget=Math.max(0,e),t&&(this.inset=this.insetTarget,this.frameCamera(this.vw,this.vh))}frameCamera(e,t){this.vw=e,this.vh=t;let n=this.camBase,r=Math.max(t*.35,t-this.inset),i=n.fx*e,a=n.fy*r,o=2*Math.max(i,e-i),s=2*Math.max(a,t-a),c=n.fov*Math.PI/180;this.camera.fov=2*Math.atan(Math.tan(c/2)*(s/r))*180/Math.PI,this.camera.aspect=o/s,this.camera.setViewOffset(o,s,o/2-i,s/2-a,e,t),this.camera.updateProjectionMatrix()}tvRect(e,t){let n=this.tv.screenSize,r=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,i])=>{let a=new B(r*n.w/2,i*n.h/2,.01);return this.tv.screen.localToWorld(a),a.project(this.camera),{x:(a.x*.5+.5)*e,y:(1-(a.y*.5+.5))*t}}),i=r.map(e=>e.x),a=r.map(e=>e.y);return{x:Math.min(...i),y:Math.min(...a),w:Math.max(...i)-Math.min(...i),h:Math.max(...a)-Math.min(...a)}}recordScreen(e,t){let n=this.ocean.center.clone().project(this.camera),r=this.ocean.center.clone().add(new B(uy.R,0,0)).project(this.camera);return{x:(n.x*.5+.5)*e,y:(1-(n.y*.5+.5))*t,r:Math.abs(r.x-n.x)*.5*e}}update(e,t,n){let r=this.state;Math.abs(this.insetTarget-this.inset)>.5&&(this.inset+=(this.insetTarget-this.inset)*Math.min(1,t*2.2),this.frameCamera(this.vw,this.vh));let i=this.ocean.uniforms,a=1+Math.sin(e*13.1)*.006+Math.sin(e*7.3)*.008,o=r.lamp*a;this.lampSpot.intensity=1.5*o,this.lampPoint.intensity=.55*o,this.room.lamp.filament.emissiveIntensity=2+16*o,this.room.lamp.glass.emissiveIntensity=.08+.35*o;for(let e of this.room.hanging)e.filament.emissiveIntensity=1+7*o;this.hemi.intensity=.12+.3*o,this.fx.beamMat.uniforms.uI.value=.035*o,this.tt.motorOn=r.motor,this.tt.armEngaged=r.arm,this.tt.grooveR=r.grooveR,this.tt.update(t,e),d2.uGlint.value=r.glint,d2.uLiquid.value=r.liquid,d2.uLevel.value=n.level;let s=uy.H*function(e){return(e=Math.min(1,Math.max(0,e)))<.5?4*e*e*e:1-(-2*e+2)**3/2}(r.rise);i.uRise.value=r.rise>0?Math.max(.001,r.rise):0,i.uLevel.value=Math.max(6e-4,s),i.uPortal.value=r.portal,i.uBass.value=n.bass,i.uHigh.value=n.high,i.uEnergy.value=n.level;let c=s+.0025;this.tt.setIsland(r.rise>0?c:0),this.ocean.island.scale.set(1,Math.max(1e-4,r.rise>0?c:1e-4),1),this.ocean.island.visible=r.rise>.01,this.oceanLight.intensity=.06*r.rise*(1+n.bass*.4),this.oceanLight.color.copy(i.uShallow.value),this.room.update(e,n.level,n.bass),this.ampLight.intensity=.04+n.level*.05,this.updateSwimmer(e,t,n,s),this.updateStage(e,t,n,s),this.tv.power(r.tv>.5),this.tv.update(e,t,.6),this.sway+=t;let l=this.camBase;this.camera.position.copy(this.closeCam?.pos??l.pos).add(this.tmp.set(Math.sin(this.sway*.07)*.012,Math.sin(this.sway*.05)*.006,0).multiplyScalar(this.closeCam?.1:1)),this.lookTarget.copy(this.closeCam?.target??l.target),this.camera.lookAt(this.lookTarget),this.camera.updateMatrixWorld();for(let t=this.dropQueue.length-1;t>=0;t--){let n=this.dropQueue[t];e>=n.at&&(this.ocean.ripple(n.x,n.z,e,n.amp),this.dropQueue.splice(t,1))}this.lastT=e}updateStage(e,t,n,r){let i=this.ocean.uniforms,a=this.ocean.center;if(!this.sctx){let r=new B,o=new B;this.sctx={t:e,dt:t,songT:0,dur:1,prog:0,y:0,rise:0,amp:0,flash:0,bands:n,swim:null,hold:!1,accent:this.accent,bio:i.uBioCol.value,foam:i.uFoam.value,lamp:this.lampSpot.color,shallow:i.uShallow.value,ripple:(e,t,n=.0012)=>this.ocean.ripple(e,t,this.sctx.t,n),height:(e,t)=>this.ocean.heightAt(e,t),emit:(e,t,n,i,s,c,l,u,d,f)=>this.fx.emit(e,r.set(a.x+t,a.y+n,a.z+i),o.set(s,c,l),this.sctx.t,u,d,f)}}let o=this.sctx;o.t=e,o.dt=t,o.bands=n,o.y=r,o.rise=this.state.rise,o.songT=this.songT,o.dur=Math.max(1,this.songDur),o.prog=Math.min(1,Math.max(0,this.songT/o.dur)),o.amp=i.uWaveAmp.value,o.flash=i.uFlash.value,o.swim=this.hasSwim?this.swimLocal:null,o.hold=this.introHold,this.stage.update(o,this.camera)}updateSwimmer(e,t,n,r){let i=this.state,a=this.swimmer,o=this.ocean.center,s=this.swimMode,c=s===`ausente`&&!this.introHold?0:i.swimmer,l=i.rise>.55&&(c>.001||this.emergence>.01);a.group.visible=l;let u=this.ocean.uniforms;if(this.hasSwim=!1,!l){u.uSwimB.value.w=0,u.uSwimB.value.z=0,this.twin.group.visible=!1,this.emergence=Math.min(this.emergence,c);return}this.emergence+=(c-this.emergence)*Math.min(1,t*(c>this.emergence?.6:.45));let d=this.emergence,f=l6,p=s===`afunda`&&this.swimBeats%2==1?Math.max(0,r-.014)*.85:0;this.sink+=(p-this.sink)*Math.min(1,t*(p>this.sink?.22:.4));let m=r>.02?Math.min(1,this.sink/(r*.5)):0,h=s===`contra`?.12:s===`lento`?.6:1,g=s===`contra`?.62:s===`lento`?1.3:1;s===`espiral`?this.swimRadius=.098+Math.sin(e*.045)*.02:this.swimRadius+=(.098-this.swimRadius)*Math.min(1,t*.3);let _=this.swimSpeed*h*(.25+.75*f6(d))*(1+n.level*.08)*(1-m*.6);this.swimTheta-=_/this.swimRadius*t,a.cycle=this.swimCycle*g/(.85+.15*f6(d))*(1+m*.8),a.pose(t*(.4+.6*f6(d)),n.level);let v=this.swimTheta,y=o.x+Math.cos(v)*this.swimRadius,b=o.z+Math.sin(v)*this.swimRadius,x=o.y+r,S=Math.sin(e*2.2+v*3)*u.uWaveAmp.value*.35,C=(1-f6(d))*Math.max(0,r-.016)+this.sink;a.group.position.set(y,x-.012*f-C+S,b);let w=this.tmp.set(Math.sin(v),0,-Math.cos(v));a.group.rotation.set(0,0,0),a.group.rotation.y=Math.atan2(w.x,w.z),a.body.position.set(0,0,.15*f),a.body.rotation.x=-(1-f6(d))*.45+m*.25*Math.sin(e*.7),a.group.updateMatrixWorld(!0),a.probes();let T=a.headWorld,E=a.feetWorld[0].clone().lerp(a.feetWorld[1],.5);u.uSwimA.value.set(T.x-o.x,T.z-o.z,E.x-o.x,E.z-o.z);let D=f6(Math.min(1,d*1.4-.25))*(1-m);this.swimLocal.set(a.group.position.x-o.x,a.group.position.y-o.y,a.group.position.z-o.z),this.hasSwim=d>.3,m>.3&&Math.random()<t*5&&this.fx.emit(Y.bubble,a.mouthWorld.clone(),new B(0,0,0),e,2.2,7e-4+Math.random()*6e-4,new W(.8,.95,1)),u.uSwimB.value.set(v,this.swimRadius,.35*D*(.6+.4*Math.abs(Math.sin(e*13))),D);let O=this.fx;for(let t of m<.4?a.events:[]){if(D<.3)break;let n=a.handWorld[t.side<0?0:1];if(t.kind===`entry`){this.ocean.ripple(n.x-o.x,n.z-o.z,e,.0011);for(let t=0;t<16;t++){let t=new B((Math.random()-.5)*.05,.05+Math.random()*.09,(Math.random()-.5)*.05);O.emit(Y.droplet,new B(n.x,x+.001,n.z),t,e,.6,.0011+Math.random()*.0012,new W(1,.95,.85))}for(let t=0;t<10;t++){let t=new B((Math.random()-.5)*.01,-.004-Math.random()*.01,(Math.random()-.5)*.01);O.emit(Y.bubble,new B(n.x,x-.004,n.z),t,e,1.4,8e-4+Math.random()*9e-4,new W(.75,.95,1))}O.emit(Y.foam,new B(n.x,x,n.z),new B(0,0,0),e,1.4,.006,new W(.9,.95,.95))}else if(t.kind===`exit`)for(let t=0;t<8;t++){let t=new B((Math.random()-.5)*.02,.02+Math.random()*.03,(Math.random()-.5)*.02),r=new B(n.x,x+.002,n.z);O.emit(Y.droplet,r,t,e,.8,8e-4+Math.random()*8e-4,new W(1,.95,.85))}else t.kind===`breath`&&this.ocean.ripple(a.mouthWorld.x-o.x,a.mouthWorld.z-o.z,e,6e-4)}if(D>.3&&Math.abs(a.breathing)<.2&&Math.random()<t*14){let t=a.mouthWorld;O.emit(Y.bubble,new B(t.x,Math.min(t.y,x-.002),t.z),new B(0,0,0),e,1.2,5e-4+Math.random()*6e-4,new W(.8,.95,1))}if(D>.3&&Math.random()<t*22){let t=a.feetWorld[Math.random()<.5?0:1];O.emit(Y.foam,new B(t.x,x,t.z),new B((Math.random()-.5)*.004,0,(Math.random()-.5)*.004),e,.9,.0035,new W(.92,.96,.96)),Math.random()<.3&&O.emit(Y.droplet,new B(t.x,x+.001,t.z),new B((Math.random()-.5)*.02,.02+Math.random()*.03,(Math.random()-.5)*.02),e,.5,8e-4,new W(1,.96,.9))}let k=this.twin;k.group.visible=this.twinOn>.02,k.group.visible&&(k.phase=a.phase,k.pose(0,n.level),k.group.position.set(y,x-.03-this.twinOn*.008,b),k.group.rotation.set(0,a.group.rotation.y,0),k.body.position.copy(a.body.position),k.body.rotation.set(0,0,Math.PI))}splashAtScreen(e,t,n,r,i=4e-4){let a=new B(e/n*2-1,-(t/r)*2+1,.5).unproject(this.camera),o=this.camera.position,s=a.sub(o).normalize(),c=this.ocean.center.y+this.ocean.uniforms.uLevel.value;if(Math.abs(s.y)<1e-4)return;let l=(c-o.y)/s.y;if(l<=0)return;let u=o.clone().addScaledVector(s,l),d=u.x-this.ocean.center.x,f=u.z-this.ocean.center.z,p=Math.hypot(d,f);if(!(p>uy.R*.97||p<uy.islandR)&&(this.ocean.ripple(d,f,this.lastT,i),Math.random()<.35)){let e=new B((Math.random()-.5)*.03,.03+Math.random()*.04,(Math.random()-.5)*.03);this.fx.emit(Y.droplet,new B(u.x,c+.001,u.z),e,this.lastT,.5,8e-4,new W(.9,.95,1))}}dropAt(e,t,n,r){this.dropQueue.push({at:e,x:t,z:n,amp:r})}render(e){let{w:t,h:n}=this.pipe.bufferSize,r=this.state,i=this.pipe.compMat.uniforms;i.uAscii.value=r.ascii,i.uFade.value=r.fade,i.uExposure.value=r.exposure,this.ocean.frame(this.camera,this.pipe.rtScene.texture,this.pipe.rtScene.depthTexture,t,n,e);let a=this.ocean.center.y+this.ocean.uniforms.uLevel.value;this.fx.frame(this.camera,this.pipe.rtScene.depthTexture,t,n,e,r.rise>.01?a:-10,this.ocean.center),this.pipe.render(this.scene,this.ocean.scene,this.fx.scene,this.camera,e)}setQuality(e){this.q=e,this.pipe.setQuality(e),this.ocean.setQuality(e),this.lampSpot.castShadow=e.shadow>0,e.shadow&&(this.lampSpot.shadow.mapSize.set(e.shadow,e.shadow),this.lampSpot.shadow.map?.dispose(),this.lampSpot.shadow.map=null)}get quality(){return this.q}get t(){return this.lastT}};function f6(e){return(e=Math.min(1,Math.max(0,e)))*e*(3-2*e)}function $(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))n!=null&&n!==!1&&(e===`class`?r.className=String(n):e===`text`?r.textContent=String(n):r.setAttribute(e,n===!0?``:String(n)));for(let e of n)e!=null&&r.append(e);return r}function p6(e){return(!Number.isFinite(e)||e<0)&&(e=0),`${Math.floor(e/60)}:${Math.floor(e%60).toString().padStart(2,`0`)}`}var m6={play:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>`,pause:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 5h3v14h-3zM13.5 5h3v14h-3z" fill="currentColor"/></svg>`,prev:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2v14H6zM19 5.5v13L9.5 12z" fill="currentColor"/></svg>`,next:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 5h2v14h-2zM5 5.5v13L14.5 12z" fill="currentColor"/></svg>`,shuffle:`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h3.5c4.5 0 6.5 10 11 10H21M3 17h3.5c1.6 0 2.8-1.3 3.8-3M13.7 10c1-1.7 2.2-3 3.8-3H21M18.5 4.5 21 7l-2.5 2.5M18.5 14.5 21 17l-2.5 2.5"/></svg>`,repeat:`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11V9.5A3.5 3.5 0 0 1 7.5 6H19M16.5 3.5 19 6l-2.5 2.5M20 13v1.5a3.5 3.5 0 0 1-3.5 3.5H5M7.5 20.5 5 18l2.5-2.5"/></svg>`,vol:`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/></svg>`,mute:`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>`,full:`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>`,gear:`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/></svg>`,lyrics:`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 6h12M4 10h16M4 14h10M4 18h14"/></svg>`,close:`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`};function h6(e,t,n){let r=$(`button`,{class:`cb ${e}`,type:`button`,"aria-label":t,title:t});return r.innerHTML=n,r}var g6=class{constructor(e,t){this.player=t,this.dragging=!1,this.lastVol=.85,this.onSettings=()=>{},this.onLyrics=()=>{};let n=h6(`prev`,`Faixa anterior`,m6.prev);this.playBtn=h6(`play`,`Tocar`,m6.play);let r=h6(`next`,`Próxima faixa`,m6.next);this.shufBtn=h6(`shuf`,`Ordem aleatória`,m6.shuffle),this.repBtn=h6(`rep`,`Repetir`,m6.repeat),this.volBtn=h6(`vol`,`Silenciar`,m6.vol),this.volRange=$(`input`,{class:`vol-range`,type:`range`,min:0,max:1,step:.01,"aria-label":`Volume`});let i=h6(`lyr`,`Mostrar ou ocultar a letra`,m6.lyrics),a=h6(`full`,`Tela cheia`,m6.full),o=h6(`gear`,`Ajustes`,m6.gear);this.fill=$(`div`,{class:`pb-fill`}),this.knob=$(`div`,{class:`pb-knob`}),this.bar=$(`div`,{class:`pb`,role:`slider`,tabindex:`0`,"aria-label":`Posição na música`,"aria-valuemin":0,"aria-valuemax":0,"aria-valuenow":0},$(`div`,{class:`pb-groove`}),this.fill,this.knob),this.cur=$(`span`,{class:`t-cur`},`0:00`),this.dur=$(`span`,{class:`t-dur`},`0:00`),this.titleEl=$(`p`,{class:`now-title`}),this.el=$(`div`,{class:`controls`},$(`div`,{class:`c-transport`},n,this.playBtn,r),$(`div`,{class:`c-progress`},this.titleEl,$(`div`,{class:`pb-row`},this.cur,this.bar,this.dur)),$(`div`,{class:`c-modes`},this.shufBtn,this.repBtn,$(`div`,{class:`c-vol`},this.volBtn,this.volRange),i,a,o)),e.append(this.el),n.addEventListener(`click`,()=>void t.prev()),r.addEventListener(`click`,()=>void t.next()),this.playBtn.addEventListener(`click`,()=>void t.toggle()),this.shufBtn.addEventListener(`click`,()=>t.setShuffle(!t.shuffle)),this.repBtn.addEventListener(`click`,()=>t.cycleRepeat()),this.volRange.value=String(t.volume),this.volRange.addEventListener(`input`,()=>t.setVolume(Number(this.volRange.value))),this.volBtn.addEventListener(`click`,()=>{t.volume>.001?(this.lastVol=t.volume,t.setVolume(0)):t.setVolume(this.lastVol||.85)}),i.addEventListener(`click`,()=>this.onLyrics()),o.addEventListener(`click`,()=>this.onSettings()),a.addEventListener(`click`,()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})}),document.documentElement.requestFullscreen||(a.hidden=!0);let s=e=>{let n=this.bar.getBoundingClientRect();return Math.min(1,Math.max(0,(e-n.left)/n.width))*t.duration};this.bar.addEventListener(`pointerdown`,e=>{this.dragging=!0,this.bar.setPointerCapture(e.pointerId),this.show(s(e.clientX))}),this.bar.addEventListener(`pointermove`,e=>{this.dragging&&this.show(s(e.clientX))}),this.bar.addEventListener(`pointerup`,e=>{this.dragging&&(this.dragging=!1,t.seek(s(e.clientX)))}),this.bar.addEventListener(`pointercancel`,()=>{this.dragging=!1}),this.bar.addEventListener(`keydown`,e=>{let n=e.shiftKey?30:5;e.key===`ArrowRight`?(t.seek(t.time+n),e.preventDefault()):e.key===`ArrowLeft`?(t.seek(t.time-n),e.preventDefault()):e.key===`Home`?(t.seek(0),e.preventDefault()):e.key===`End`&&(t.seek(t.duration-1),e.preventDefault())});for(let e of[`play`,`pause`,`mode`,`volume`,`track`,`meta`])t.addEventListener(e,()=>this.sync());this.sync()}show(e){let t=this.player.duration||1,n=Math.min(1,Math.max(0,e/t));this.fill.style.transform=`scaleX(${n})`,this.knob.style.left=`${n*100}%`,this.cur.textContent=p6(e)}sync(){let e=this.player,t=e.playing;this.playBtn.innerHTML=t?m6.pause:m6.play,this.playBtn.setAttribute(`aria-label`,t?`Pausar`:`Tocar`),this.playBtn.title=t?`Pausar`:`Tocar`,this.shufBtn.setAttribute(`aria-pressed`,String(e.shuffle)),this.repBtn.setAttribute(`aria-pressed`,String(e.repeat!==`off`)),this.repBtn.dataset.mode=e.repeat,this.repBtn.title=e.repeat===`one`?`Repetindo esta faixa`:e.repeat===`all`?`Repetindo o álbum`:`Sem repetição`,this.repBtn.setAttribute(`aria-label`,this.repBtn.title);let n=e.volume;this.volBtn.innerHTML=n<.001?m6.mute:m6.vol,Number(this.volRange.value)!==n&&(this.volRange.value=String(n)),this.volRange.style.setProperty(`--v`,String(n));let r=e.current;this.titleEl.textContent=r?`${String(r.n+1).padStart(2,`0`)} · ${r.title}`:``,this.dur.textContent=p6(e.duration),this.bar.setAttribute(`aria-valuemax`,String(Math.round(e.duration)))}update(){if(this.dragging)return;let e=this.player;this.show(e.time),this.bar.setAttribute(`aria-valuenow`,String(Math.round(e.time))),this.bar.setAttribute(`aria-valuetext`,`${p6(e.time)} de ${p6(e.duration)}`)}},_6=[`Entre a imensidão dos mares, Deus alcançou uma donzela cujo espírito Ele mesmo se encarregou de moldar.`,`Em seu coração, fez habitar o prazer de entoar louvores Àquele que dá voz aos oceanos.`,`Há nela uma beleza que nasceu onde os olhos humanos jamais poderiam contemplar.`,`E aquilo que a graça cultivou em seu interior transbordou para além de sua própria aparência.`,`Essa donzela, tão singular entre as obras da providência, tem nome.`],v6=`Rebeca Teles`,y6=[[4.2,9.8],[10.2,15],[15.4,19.8],[20.2,25],[25.4,28.6]],b6=29,x6=32.6,S6=34.2,C6=35.4,w6=3.6,T6=(()=>{let e=document.createElement(`canvas`);e.width=e.height=32;let t=e.getContext(`2d`),n=t.createRadialGradient(16,16,0,16,16,16);return n.addColorStop(0,`rgba(255,246,222,1)`),n.addColorStop(.25,`rgba(255,214,150,0.75)`),n.addColorStop(1,`rgba(255,170,80,0)`),t.fillStyle=n,t.fillRect(0,0,32,32),e})(),E6=(e,t,n)=>Math.min(1,Math.max(0,(e-t)/(n-t))),eb=class{constructor(e,t,n){this.world=e,this.hooks=n,this.t=0,this.shown=-1,this.motes=[],this.needleDone=!1,this.nameBuilt=!1,this.active=!1,this.w=1,this.h=1,this.dpr=1,this.canvas=$(`canvas`,{class:`intro-motes`,"aria-hidden":`true`}),this.ctx=this.canvas.getContext(`2d`),this.phraseEl=$(`p`,{class:`intro-phrase`,"aria-live":`polite`}),this.nameEl=$(`h1`,{class:`intro-name`,"aria-live":`polite`}),this.skipBtn=$(`button`,{class:`intro-skip`,type:`button`},`Pular abertura`),this.skipBtn.addEventListener(`click`,()=>this.skip()),this.el=$(`div`,{class:`intro`,hidden:!0},this.canvas,this.phraseEl,this.nameEl,this.skipBtn),t.append(this.el),window.addEventListener(`resize`,()=>this.resize())}resize(){this.dpr=Math.min(2,window.devicePixelRatio||1),this.w=window.innerWidth,this.h=window.innerHeight,this.canvas.width=Math.round(this.w*this.dpr),this.canvas.height=Math.round(this.h*this.dpr),this.nameBuilt&&this.t<x6&&this.buildName(!0)}start(){this.t=0,this.shown=-1,this.needleDone=!1,this.nameBuilt=!1,this.motes=[],this.active=!0,this.el.hidden=!1,this.el.classList.remove(`is-out`),this.phraseEl.textContent=``,this.nameEl.textContent=``,this.nameEl.classList.remove(`is-lit`,`is-fall`),this.resize();let e=this.world.state;Object.assign(e,{lamp:.04,motor:!1,arm:0,glint:0,liquid:0,portal:0,rise:0,swimmer:0,ascii:0,fade:0,tv:0}),this.world.emergence=0,this.skipBtn.focus({preventScroll:!0})}skip(){this.active&&(this.needleDone||(this.needleDone=!0,this.hooks.needle()),this.finish(!0))}finish(e){this.active=!1;let t=this.world.state;Object.assign(t,{lamp:1,motor:!0,arm:1,glint:.25,liquid:1,portal:1,rise:1,swimmer:1,fade:1,tv:1,ascii:0}),this.el.classList.add(`is-out`),window.setTimeout(()=>{this.active||(this.el.hidden=!0)},1200),this.hooks.done(e)}update(e){if(!this.active)return;this.t+=e;let t=this.t,n=this.world.state;n.fade=E6(t,.2,2.6),n.lamp=.04+.96*E6(t,.6,3)**1.6*(t<3?.85+.15*Math.sin(t*31)*Math.sin(t*13):1),n.tv=+(t>2.4),n.arm=E6(t,1.4,w6),n.motor=t>1.2,!this.needleDone&&t>=3.6&&(this.needleDone=!0,this.hooks.needle()),n.glint=E6(t,4.6,8.5)*(1-.75*E6(t,13,17)),n.liquid=E6(t,9.5,14.5),n.portal=E6(t,12.5,17.5),n.rise=E6(t,17,24.5),n.swimmer=E6(t,22.5,27.5),n.ascii=.18*Math.max(0,1-Math.abs(t-34.800000000000004)/1.2);let r=-1;for(let e=0;e<y6.length;e++)t>=y6[e][0]&&t<y6[e][1]&&(r=e);r!==this.shown&&(this.shown=r,r>=0?this.showPhrase(_6[r]):this.phraseEl.classList.add(`is-out`)),!this.nameBuilt&&t>=b6&&this.buildName(!1),t>=31&&this.nameEl.classList.add(`is-lit`),t>=S6&&!this.nameEl.classList.contains(`is-fall`)&&(this.nameEl.classList.add(`is-fall`),this.release()),this.drawMotes(e),t>=C6&&this.finish(!1)}showPhrase(e){let t=this.phraseEl;t.classList.remove(`is-out`),t.replaceChildren(),e.split(` `).forEach((e,n)=>{let r=$(`span`,{class:`w`},e);r.style.setProperty(`--d`,`${(n*.075).toFixed(3)}s`),t.append(r,` `)}),t.offsetWidth,t.classList.add(`is-in`)}buildName(e){this.nameBuilt=!0,this.nameEl.textContent=v6;let t=this.nameEl.getBoundingClientRect(),n=parseFloat(getComputedStyle(this.nameEl).fontSize),r=document.createElement(`canvas`),i=Math.ceil(t.width),a=Math.ceil(t.height);if(i<4||a<4)return;r.width=i,r.height=a;let o=r.getContext(`2d`);o.fillStyle=`#fff`,o.textAlign=`center`,o.textBaseline=`middle`,o.font=`italic 500 ${n}px "Cormorant Garamond", Georgia, serif`,o.fillText(v6,i/2,a/2+n*.04);let s=o.getImageData(0,0,i,a).data,c=[],l=Math.max(2,Math.round(Math.sqrt(i*a*.22/this.hooks.maxMotes)));for(let e=0;e<a;e+=l)for(let n=0;n<i;n+=l)s[(e*i+n)*4+3]>140&&c.push([t.left+n,t.top+e]);let u=this.world.recordScreen(this.w,this.h);e&&this.motes.length===c.length?c.forEach((e,t)=>{this.motes[t].tx=e[0],this.motes[t].ty=e[1]}):this.motes=c.map(([e,n])=>{let r=Math.random()*Math.PI*2,i=Math.sqrt(Math.random())*u.r*.9,a=u.x+Math.cos(r)*i,o=u.y+Math.sin(r)*i*.35;return{sx:a,sy:o,tx:e,ty:n,delay:(e-t.left)/Math.max(1,t.width)*.9+Math.random()*.5,x:a,y:o,vx:0,vy:0,size:.8+Math.random()*1.3,hue:Math.random(),glyph:`.·:;+*≈~`[Math.floor(Math.random()*8)],phase:Math.random()*6.28,landed:!1}})}release(){let e=this.world.recordScreen(this.w,this.h);for(let t of this.motes)t.vx=(e.x-t.x)*(.6+Math.random()*.5)+(Math.random()-.5)*40,t.vy=-40-Math.random()*80,t.sx=e.x+(Math.random()-.5)*e.r*1.4,t.sy=e.y+(Math.random()-.5)*e.r*.4}drawMotes(e){let t=this.ctx,n=this.dpr;if(t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,this.canvas.width,this.canvas.height),!this.motes.length)return;t.setTransform(n,0,0,n,0,0),t.globalCompositeOperation=`lighter`;let r=this.t,i=r>=S6;t.font=`10px VT323, monospace`,t.textAlign=`center`,t.textBaseline=`middle`;for(let n of this.motes){if(n.landed)continue;let a,o,s,c=n.size;if(!i){let e=Math.min(1,Math.max(0,(r-b6-n.delay)/1.9));if(e<=0)continue;let t=1-(1-e)**3,i=(n.sx+n.tx)/2+Math.sin(n.phase)*40,c=Math.min(n.sy,n.ty)-60-40*Math.cos(n.phase);o=(1-t)*(1-t)*n.sx+2*(1-t)*t*i+t*t*n.tx,s=(1-t)*(1-t)*n.sy+2*(1-t)*t*c+t*t*n.ty,o+=Math.sin(r*2+n.phase)*.6*t,s+=Math.cos(r*1.7+n.phase)*.6*t,a=Math.min(1,e*3)*(.55+.45*Math.sin(r*4+n.phase*3)),n.x=o,n.y=s}else if(n.vy+=520*e,n.vx*=Math.exp(-e*.8),n.x+=n.vx*e*.6+(n.sx-n.x)*e*1.2,n.y+=n.vy*e,o=n.x,s=n.y,a=.85,c*=.9,n.y>=n.sy&&n.vy>0){n.landed=!0,this.world.splashAtScreen(n.x,n.sy,this.w,this.h,25e-5);continue}if(t.globalAlpha=Math.max(0,Math.min(1,a)),i)t.fillStyle=n.hue>.5?`#dfe9ff`:`#ffe8c4`,t.fillText(n.glyph,o,s);else{let e=c*3.2;t.drawImage(T6,o-e,s-e,e*2,e*2)}}t.globalAlpha=1,t.globalCompositeOperation=`source-over`}get clock(){return this.t}},tb=7,nb=class{constructor(e){this.lines=[],this.nodes=[],this.words=[],this.cur=-2,this.manualOffset=0,this.manualUntil=0,this.lastY=0,this.onSeek=()=>{},this.head=$(`p`,{class:`lyr-head`}),this.note=$(`p`,{class:`lyr-note`}),this.list=$(`div`,{class:`lyr-list`,role:`list`}),this.gapEl=$(`div`,{class:`lyr-gap`,"aria-hidden":`true`},$(`span`,{},`♪`),$(`i`,{}),$(`i`,{}),$(`i`,{})),this.viewport=$(`div`,{class:`lyr-view`},this.list,this.gapEl),this.el=$(`section`,{class:`lyrics`,"aria-label":`Letra`},this.head,this.viewport,this.note),e.append(this.el),this.viewport.addEventListener(`wheel`,e=>{this.nudge(e.deltaY),e.preventDefault()},{passive:!1});let t=0;this.viewport.addEventListener(`touchstart`,e=>{t=e.touches[0].clientY},{passive:!0}),this.viewport.addEventListener(`touchmove`,e=>{let n=e.touches[0].clientY;this.nudge(t-n),t=n},{passive:!0})}nudge(e){this.manualOffset-=e,this.manualUntil=performance.now()+4e3,this.place(!1)}set(e,t){if(this.head.textContent=e,this.lines=t?.lines??[],this.note.textContent=t?t.lyricsNote:``,this.list.replaceChildren(),this.nodes=[],this.words=[],this.cur=-2,this.manualOffset=0,this.el.classList.toggle(`is-empty`,this.lines.length===0),!this.lines.length){this.note.textContent=``,this.list.append($(`p`,{class:`lyr-none`},t?t.lyricsNote:`Carregando a letra…`));return}let n=this.lines[0].stanza;this.lines.forEach((e,t)=>{let r=$(`p`,{class:`ln`,role:`listitem`,tabindex:`-1`,"data-i":t});e.stanza!==n&&(r.classList.add(`new-stanza`),n=e.stanza);let i=[];e.w&&e.w.length?e.w.forEach((t,n)=>{let a=$(`span`,{class:`wd`},t[0]);i.push(a),r.append(a),n<e.w.length-1&&r.append(` `)}):r.textContent=e.text,e.approx&&r.classList.add(`approx`),r.addEventListener(`click`,()=>this.onSeek(Math.max(0,e.s-.15))),this.list.append(r),this.nodes.push(r),this.words.push(i)})}find(e){let t=this.lines,n=0,r=t.length-1,i=-1;for(;n<=r;){let a=n+r>>1;t[a].s<=e+.08?(i=a,n=a+1):r=a-1}return i}update(e){if(!this.lines.length){this.gapEl.classList.remove(`is-on`);return}let t=this.find(e),n=this.lines,r=t<0?n[0].s-e>3:e>n[t].e+1.2&&(t+1>=n.length?e-n[t].e>2:n[t+1].s-n[t].e>tb&&n[t+1].s-e>2.2);if(this.gapEl.classList.toggle(`is-on`,r),this.el.classList.toggle(`in-gap`,r),t!==this.cur&&(this.cur>=0&&this.nodes[this.cur]&&this.nodes[this.cur].classList.remove(`is-on`),this.nodes.forEach((e,n)=>e.classList.toggle(`is-past`,n<t)),t>=0&&this.nodes[t].classList.add(`is-on`),this.cur=t,this.place(!0)),t>=0){let r=this.words[t],i=n[t].w;if(i&&r.length)for(let t=0;t<r.length;t++){let[,n,a]=i[t],o=e<=n?0:e>=a?1:(e-n)/Math.max(.05,a-n);r[t].style.setProperty(`--p`,o.toFixed(3)),r[t].classList.toggle(`is-sung`,o>=1)}}this.manualOffset!==0&&performance.now()>this.manualUntil&&(this.manualOffset=0,this.place(!0))}place(e){let t=this.viewport.clientHeight,n=this.nodes[Math.max(0,this.cur)],r=n?n.offsetTop+n.offsetHeight/2:0,i=Math.round(t*.38-r+this.manualOffset);i!==this.lastY&&(this.lastY=i,this.list.style.transition=e?``:`none`,this.list.style.transform=`translate3d(0, ${i}px, 0)`)}relayout(){this.lastY=NaN,this.place(!1)}},rb=`Almeida 1911 · domínio público · ortografia atualizada`,ib=class{constructor(){this.canvas=document.createElement(`canvas`),this.verses=[],this.track=null,this.shownVerse=-2,this.cardUntil=0,this.dirty=!0,this.accent=`#c9a45a`,this.tv=null,this.onVerse=()=>{},this.canvas.width=640,this.canvas.height=480,this.ctx=this.canvas.getContext(`2d`),this.texture=new ml(this.canvas),this.texture.colorSpace=cn,this.texture.minFilter=O,this.texture.generateMipmaps=!1,this.drawIdle()}attach(e){this.tv=e}setTrack(e,t,n){this.track=e,this.verses=[...t].sort((e,t)=>e.at-t.at),this.accent=e.accent,this.shownVerse=-2,this.cardUntil=n+4.5,this.tv?.channelChange(n,.7),this.drawCard()}current(e){let t=this.indexAt(e);return t>=0?this.verses[t]:null}indexAt(e){let t=-1;for(let n=0;n<this.verses.length;n++)e>=this.verses[n].at&&(t=n);if(t>=0){let n=this.verses[t+1];(e>(n?n.at:this.verses[t].at+40)-.2||e>this.verses[t].at+40)&&(t=n&&e>=n.at?t+1:-1)}return t}update(e,t){if(t<this.cardUntil){this.dirty&&(this.dirty=!1,this.texture.needsUpdate=!0);return}let n=this.indexAt(e);if(n!==this.shownVerse){let e=this.shownVerse===-2;this.shownVerse=n,(!e||n>=0)&&this.tv?.channelChange(t,n>=0?.35:.25),n>=0?this.drawVerse(this.verses[n]):this.drawIdle(),this.onVerse(n>=0?this.verses[n]:null)}this.dirty&&(this.dirty=!1,this.texture.needsUpdate=!0)}bg(){let e=this.ctx,t=e.createRadialGradient(320,230,30,320,240,430);t.addColorStop(0,`#1a2526`),t.addColorStop(1,`#050809`),e.fillStyle=t,e.fillRect(0,0,640,480)}drawIdle(){let e=this.ctx;this.bg(),e.strokeStyle=`rgba(201,164,90,0.55)`,e.lineWidth=2,e.beginPath();for(let t=0;t<=120;t++){let n=170+t*2.5,r=250+Math.sin(t*.22)*8*Math.sin(t*.05);t?e.lineTo(n,r):e.moveTo(n,r)}e.stroke(),e.fillStyle=`rgba(233,220,184,0.8)`,e.textAlign=`center`,e.font=`40px VT323, monospace`,e.fillText(`ENTRE  MARES`,320,210),e.font=`24px VT323, monospace`,e.fillStyle=`rgba(233,220,184,0.45)`,e.fillText(this.track?`CANAL ${String(this.track.n+1).padStart(2,`0`)}`:``,320,300),this.dirty=!0}drawCard(){let e=this.ctx,t=this.track;this.bg(),e.textAlign=`center`,e.fillStyle=this.accent,e.font=`112px VT323, monospace`,e.fillText(String(t.n+1).padStart(2,`0`),320,220),e.fillStyle=`rgba(233,220,184,0.9)`,e.font=`34px VT323, monospace`,this.wrap(t.title.toUpperCase(),320,290,540,38,2),e.fillStyle=`rgba(233,220,184,0.4)`,e.font=`22px VT323, monospace`,e.fillText(`CANAL`,320,110),this.dirty=!0}drawVerse(e){let t=this.ctx;this.bg(),t.textAlign=`center`;let n=34,r=[];for(;n>=20&&(t.font=`${n}px VT323, monospace`,!((r=this.layout(e.text,520)).length*n*1.18<=300));n-=2);let i=n*1.18,a=240-(r.length-1)*i/2-18;t.fillStyle=`rgba(236,226,196,0.95)`;for(let e of r)t.fillText(e,320,a),a+=i;t.fillStyle=this.accent,t.font=`30px VT323, monospace`,t.fillText(e.ref,320,a+18),t.fillStyle=`rgba(233,220,184,0.38)`,t.font=`18px VT323, monospace`,t.fillText(rb.toUpperCase(),320,446),this.dirty=!0}layout(e,t){let n=this.ctx,r=e.split(/\s+/),i=[],a=``;for(let e of r){let r=a?a+` `+e:e;n.measureText(r).width>t&&a?(i.push(a),a=e):a=r}return a&&i.push(a),i}wrap(e,t,n,r,i,a){this.layout(e,r).slice(0,a).forEach((e,r)=>this.ctx.fillText(e,t,n+r*i))}},ab=class{constructor(e,t,n,r){this.btn=$(`button`,{class:`start-btn`,type:`button`},$(`span`,{class:`start-ring`,"aria-hidden":`true`}),$(`span`,{class:`start-label`},`Pôr o disco para tocar`)),this.el=$(`div`,{class:`start`},$(`p`,{class:`start-kicker`},`um álbum em 43 canções`),$(`h1`,{class:`start-title`},`Entre Mares`),this.btn,$(`p`,{class:`start-hint`},t?`Continuar em “${t}”`:`Melhor com fones de ouvido`)),r&&this.el.append(r),e.append(this.el),this.btn.addEventListener(`click`,()=>{this.el.classList.add(`is-out`),window.setTimeout(()=>this.el.remove(),1400),n()},{once:!0}),window.setTimeout(()=>this.btn.focus({preventScroll:!0}),50)}},ob=class{constructor(e){this.verse=null,this.onListen=()=>{},this.ref=$(`p`,{class:`vr-ref`}),this.text=$(`blockquote`,{class:`vr-text`}),this.why=$(`p`,{class:`vr-why`}),this.listenBtn=$(`button`,{class:`vr-listen`,type:`button`},`Ouvir`);let t=$(`button`,{class:`vr-close`,type:`button`,"aria-label":`Fechar`});t.innerHTML=m6.close,this.el=$(`dialog`,{class:`verse-reader`,"aria-label":`Versículo`},t,this.ref,this.text,this.why,$(`div`,{class:`vr-foot`},$(`span`,{class:`vr-label`},rb),this.listenBtn)),e.append(this.el),t.addEventListener(`click`,()=>this.el.close()),this.el.addEventListener(`click`,e=>{e.target===this.el&&this.el.close()}),this.listenBtn.addEventListener(`click`,()=>{this.verse&&this.onListen(this.verse)})}open(e,t){this.verse=e,this.ref.textContent=e.ref,this.text.textContent=e.text,this.why.textContent=t??``,this.why.hidden=!t,this.el.open||this.el.showModal()}},sb=class{constructor(e,t){this.hk=t;let n=$(`input`,{type:`checkbox`,id:`set-narr`});n.checked=t.narration,n.addEventListener(`change`,()=>t.onNarration(n.checked));let r=$(`select`,{id:`set-q`},$(`option`,{value:`auto`},`Automática`),$(`option`,{value:`alta`},`Alta`),$(`option`,{value:`media`},`Média`),$(`option`,{value:`baixa`},`Leve (celulares simples)`));r.value=t.quality,r.addEventListener(`change`,()=>t.onQuality(r.value));let i=$(`button`,{type:`button`,class:`set-btn`},`Rever a abertura`);i.addEventListener(`click`,()=>{this.el.close(),t.onIntro()}),this.dlBtn=$(`button`,{type:`button`,class:`set-btn`},`Baixar o álbum para ouvir sem internet`),this.dlState=$(`p`,{class:`set-dl-state`,"aria-live":`polite`}),this.dlBtn.addEventListener(`click`,()=>void this.download());let a=$(`button`,{class:`vr-close`,type:`button`,"aria-label":`Fechar`});a.innerHTML=m6.close,this.el=$(`dialog`,{class:`settings`,"aria-label":`Ajustes`},a,$(`h2`,{},`Ajustes`),$(`label`,{class:`set-row`,for:`set-narr`},$(`span`,{},`Narrar os versículos (abaixa a música enquanto lê)`),n),$(`label`,{class:`set-row`,for:`set-q`},$(`span`,{},`Qualidade da imagem`),r),$(`div`,{class:`set-row`},i),$(`div`,{class:`set-row set-col`},this.dlBtn,this.dlState),...t.install?[$(`div`,{class:`set-row set-install`},t.install)]:[],$(`div`,{class:`set-about`},$(`p`,{},`Músicas: Kelvin. Dedicado a Rebeca Teles.`),$(`p`,{},`Textos bíblicos: ${rb}. Cada passagem foi escolhida para a mensagem da sua canção.`),$(`p`,{},`Letras: as oficiais, quando existiam; nas demais, transcritas do próprio áudio, sem completar o que não se entende.`),$(`p`,{class:`set-keys`},`Atalhos: espaço toca/pausa · ← → avança 5 s · N próxima · P anterior · L letra · F tela cheia`))),e.append(this.el),a.addEventListener(`click`,()=>this.el.close()),this.el.addEventListener(`click`,e=>{e.target===this.el&&this.el.close()})}async open(){this.el.open||this.el.showModal();let e=await this.hk.cached();this.dlState.textContent=e>=this.hk.total?`Todas as faixas já estão guardadas neste aparelho.`:e>0?`${e} de ${this.hk.total} faixas guardadas neste aparelho.`:``}async download(){this.dlBtn.disabled=!0;try{await this.hk.onDownload((e,t)=>{this.dlState.textContent=`Guardando ${e} de ${t}…`}),this.dlState.textContent=`Pronto: o álbum inteiro toca sem internet.`}catch{this.dlState.textContent=`Não foi possível guardar tudo agora (sem conexão ou sem espaço). As faixas já guardadas continuam.`}finally{this.dlBtn.disabled=!1}}},cb=class{constructor(e){this.timer=0,this.el=$(`div`,{class:`notice`,role:`status`,"aria-live":`polite`}),e.append(this.el)}show(e,t=4200){this.el.textContent=e,this.el.classList.add(`is-on`),clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.el.classList.remove(`is-on`),t)}},lb=null,ub=new Set,db=()=>ub.forEach(e=>e());window.addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),lb=e,db()}),window.addEventListener(`appinstalled`,()=>{lb=null;try{localStorage.setItem(`em.installed`,`1`)}catch{}db()});function fb(){return matchMedia(`(display-mode: standalone), (display-mode: fullscreen), (display-mode: minimal-ui)`).matches||navigator.standalone===!0?null:lb?`prompt`:localStorage.getItem(`em.installed`)===`1`?null:by()?`ios`:/Android/i.test(navigator.userAgent)?`menu`:null}var pb=`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M8 10H6.5A1.5 1.5 0 0 0 5 11.5v8A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-8a1.5 1.5 0 0 0-1.5-1.5H16"/></svg>`,mb=`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>`,hb=`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>`,gb=class{constructor(e){this.parent=e,this.sheet=null}button(e,t=`Instalar como app`){let n=$(`button`,{type:`button`,class:e},t),r=()=>{n.hidden=fb()===null};return r(),ub.add(r),n.addEventListener(`click`,()=>void this.install()),n}async install(){let e=fb();if(e===`prompt`&&lb){let e=lb;lb=null,await e.prompt();let{outcome:t}=await e.userChoice.catch(()=>({outcome:`dismissed`}));t===`dismissed`&&(lb=e),db()}else(e===`ios`||e===`menu`)&&this.steps(e)}steps(e){this.sheet?.remove();let t=/CriOS|EdgiOS|FxiOS/.test(navigator.userAgent)?`no alto da tela, ao lado do endereço`:`na barra de baixo do Safari`,n=(e,t,n)=>{let r=$(`li`,{class:`inst-step`},$(`span`,{class:`inst-n`},String(e)),$(`span`,{class:`inst-ico`}),$(`span`,{},n));return r.querySelector(`.inst-ico`).innerHTML=t,r},r=e===`ios`?[n(1,pb,`Toque em Compartilhar, ${t}.`),n(2,mb,`Escolha “Adicionar à Tela de Início”.`),n(3,mb,`Toque em “Adicionar”. O Entre Mares aparece entre os seus apps.`)]:[n(1,hb,`Abra o menu do navegador (os três pontos).`),n(2,mb,`Escolha “Instalar app” ou “Adicionar à tela inicial”.`)],i=$(`button`,{class:`vr-close`,type:`button`,"aria-label":`Fechar`});i.innerHTML=`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>`;let a=$(`dialog`,{class:`settings install-sheet`,"aria-label":`Instalar como app`},i,$(`h2`,{},`Instalar como app`),$(`p`,{class:`inst-lead`},`Fica na tela inicial, abre em tela cheia e, com o álbum guardado, toca sem internet.`),$(`ol`,{class:`inst-steps`},...r));i.addEventListener(`click`,()=>a.close()),a.addEventListener(`click`,e=>{e.target===a&&a.close()}),a.addEventListener(`close`,()=>a.remove()),this.parent.append(a),this.sheet=a,a.showModal()}};function _b(e,t=160){let n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`),[i,a,o]=e.colors,s=r.createLinearGradient(0,0,t,t);s.addColorStop(0,`#15100c`),s.addColorStop(1,`#070605`),r.fillStyle=s,r.fillRect(0,0,t,t);let c=t*.42,l=t/2,u=t/2,d=r.createRadialGradient(l-c*.3,u-c*.3,c*.1,l,u,c);d.addColorStop(0,a),d.addColorStop(1,i),r.fillStyle=d,r.beginPath(),r.arc(l,u,c,0,Math.PI*2),r.fill();let f=e.n*9301+49297,p=()=>(f=(f*9301+49297)%233280)/233280;r.lineWidth=1;for(let e=0;e<26;e++){let n=c*(.36+e/26*.62);r.strokeStyle=`rgba(255,255,255,${.03+p()*.07})`,r.beginPath();for(let i=0;i<=64;i++){let a=i/64*Math.PI*2,o=n+Math.sin(a*(3+e%4)+e)*t*.004,s=l+Math.cos(a)*o,c=u+Math.sin(a)*o;i?r.lineTo(s,c):r.moveTo(s,c)}r.stroke()}let m=r.createRadialGradient(l+c*.35,u-c*.4,0,l+c*.35,u-c*.4,c*.5);return m.addColorStop(0,`rgba(255,220,160,0.45)`),m.addColorStop(1,`rgba(255,220,160,0)`),r.fillStyle=m,r.fillRect(0,0,t,t),r.fillStyle=o,r.beginPath(),r.arc(l,u,c*.3,0,Math.PI*2),r.fill(),r.fillStyle=`rgba(20,14,8,0.85)`,r.font=`600 ${Math.round(t*.13)}px "Cormorant Garamond", Georgia, serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(String(e.n+1).padStart(2,`0`),l,u+t*.005),n.toDataURL(`image/webp`,.85)}var vb=class{constructor(e,t,n,r){this.items=[],this.current=-1;let i=$(`ol`,{class:`strip-list`});this.el=$(`nav`,{class:`strip`,"aria-label":`Faixas do álbum`},i);for(let e of t){let t=$(`img`,{class:`sl-cover`,alt:``,loading:`lazy`,decoding:`async`,width:72,height:72});t.src=e.cover?n+e.cover:_b(e);let a=$(`button`,{class:`sl`,type:`button`,"aria-label":`${e.n+1}. ${e.title}, ${p6(e.duration)}`},$(`span`,{class:`sl-sleeve`},t,$(`span`,{class:`sl-eq`,"aria-hidden":`true`},$(`i`),$(`i`),$(`i`))),$(`span`,{class:`sl-n`},String(e.n+1).padStart(2,`0`)),$(`span`,{class:`sl-title`},e.title),$(`span`,{class:`sl-dur`},p6(e.duration)));a.style.setProperty(`--accent`,e.accent),a.addEventListener(`click`,()=>void r.load(e.n)),i.append($(`li`,{},a)),this.items.push(a)}e.append(this.el),this.el.addEventListener(`wheel`,e=>{Math.abs(e.deltaY)>Math.abs(e.deltaX)&&(this.el.scrollLeft+=e.deltaY,e.preventDefault())},{passive:!1}),r.addEventListener(`track`,e=>this.mark(e.detail)),r.addEventListener(`play`,()=>this.el.classList.add(`is-playing`)),r.addEventListener(`pause`,()=>this.el.classList.remove(`is-playing`))}mark(e){this.current>=0&&(this.items[this.current].classList.remove(`is-current`),this.items[this.current].removeAttribute(`aria-current`)),this.current=e;let t=this.items[e];if(!t)return;t.classList.add(`is-current`),t.setAttribute(`aria-current`,`true`);let n=t.getBoundingClientRect(),r=this.el.getBoundingClientRect();(n.left<r.left+40||n.right>r.right-40)&&this.el.scrollTo({left:t.offsetLeft-r.width/2+n.width/2,behavior:`smooth`})}},yb=300,bb=240,xb=460,Sb=10,Cb=class{constructor(e,t,n,r=()=>[]){this.tvRect=t,this.avoid=n,this.spare=r,this.shown=null,this.closed=null,this.inputs=``,this.spotNow=null,this.onOpen=()=>{},this.text=$(`p`,{class:`tg-text`}),this.ref=$(`p`,{class:`tg-ref`});let i=$(`button`,{class:`tg-close`,type:`button`,"aria-label":`Fechar a passagem`}),a=$(`div`,{class:`tg-body`,role:`button`,tabindex:0,"aria-label":`Ler a passagem`},this.text,this.ref,$(`p`,{class:`tg-lab`},rb));this.el=$(`aside`,{class:`tv-glass`,"aria-live":`polite`},i,a),i.addEventListener(`click`,e=>{e.stopPropagation(),this.closed=this.shown,this.place()}),a.addEventListener(`click`,()=>{this.shown&&this.onOpen(this.shown)}),a.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&this.shown&&(e.preventDefault(),this.onOpen(this.shown))}),e.append(this.el)}show(e){e!==this.shown&&(this.closed=null),this.shown=e,e&&(this.text.textContent=`“${e.text}”`,this.ref.textContent=e.ref),this.place()}place(){let e=this.tvRect();if(!(this.shown&&this.closed!==this.shown&&e.w<yb)){this.el.classList.remove(`is-on`);return}let t=this.avoid().filter(e=>e.width>0&&e.height>0),n=this.spare().filter(e=>e.width>0&&e.height>0),r=e=>Math.round(e/4),i=[r(e.x),r(e.y),r(e.w),innerWidth,innerHeight,this.shown?.ref,...[...t,...n].map(e=>`${r(e.left)},${r(e.top)},${r(e.right)},${r(e.bottom)}`)].join(`|`);if(i!==this.inputs&&(this.inputs=i,this.spotNow=this.spot(e,[...t,...n])??(n.length?this.spot(e,t):null),this.spotNow)){let e=this.spotNow;Object.assign(this.el.style,{left:`${e.x}px`,top:`${e.y}px`,width:`${e.w}px`})}this.el.classList.toggle(`is-on`,!!this.spotNow)}spot(e,t){let n=window.innerWidth,r=window.innerHeight,i=Math.min(xb,n-24),a=e=>(this.el.style.width=`${e}px`,this.el.offsetHeight||140),o=e.x+e.w/2,s=(e,i,a,o)=>i>=6&&i+o<=r-6&&e>=6&&e+a<=n-6&&!t.some(t=>e<t.right+Sb&&e+a>t.left-Sb&&i<t.bottom+Sb&&i+o>t.top-Sb);for(let r of[i,Math.max(bb,Math.round(i*.8)),bb]){if(r>n-24)continue;let i=a(r),c=[o-r/2,...t.map(e=>e.right+Sb+2),n-12-r],l=[e.y-8,e.y+e.h+8,...t.map(e=>e.top-Sb-2-i),12];for(let e of l)for(let t of c){let a=Math.round(Math.min(n-12-r,Math.max(12,t))),o=Math.round(Math.max(10,e));if(s(a,o,r,i))return{x:a,y:o,w:r}}}return null}},wb=`/Song-Rebeca/`,Tb=new URLSearchParams(location.search),Eb=document.getElementById(`stage`),e8=document.getElementById(`ui`);async function t8(e){let t=await fetch(wb+e);if(!t.ok)throw Error(`${e}: ${t.status}`);return t.json()}(async function(){let e=!!document.createElement(`canvas`).getContext(`webgl2`),t=await t8(`data/tracks.json`);if(!e||Tb.has(`fallback`)){let{runFallback:e}=await i(async()=>{let{runFallback:e}=await import(`./fallback-DzGdYyvN.js`);return{runFallback:e}},[]);return e(Eb,e8,t,wb)}let n=function(){let e=Tb.get(`q`)??localStorage.getItem(`em.quality`);return e&&e in vy?xy(vy[e]):xy(vy[Sy(document.createElement(`canvas`).getContext(`webgl2`))])}(),r=new ib,o=new d6(Eb,n,r.texture);r.attach(o.tv);let s=new _y(o),u=new c(t,wb),f=new d(u,wb);Object.assign(window,{__em:o,__player:u,__director:s});let p=$(`div`,{class:`hud is-hidden`});e8.append(p);let m=new nb(p),h=new g6(p,u),g=new vb(p,t,wb,u),_=new cb(e8),v=new ob(e8);v.onListen=e=>void f.read(e),m.onSeek=e=>u.seek(e),h.onLyrics=()=>p.classList.toggle(`lyrics-off`);let y=window.matchMedia(`(orientation: portrait), (max-aspect-ratio: 1/1)`),b=-1;function x(){let e=460;if(!y.matches){let t=o.recordScreen(window.innerWidth,window.innerHeight);e=Math.max(260,Math.min(460,Math.round(t.x-t.r*1.04-m.el.offsetLeft-18)))}Math.abs(e-b)<4||(b=e,p.style.setProperty(`--lyr-max`,`${e}px`),m.relayout())}function S(){if(p.classList.contains(`is-hidden`))return;let e=h.el.getBoundingClientRect().top,t=window.innerHeight>window.innerWidth*1.05;o.setInset((window.innerHeight-e)*(t?.85:.55))}let C=new Map;async function w(e){let t=C.get(e);return t||(t=await t8(`data/tracks/${String(e).padStart(2,`0`)}.json`),C.set(e,t)),t}let T=-1;async function E(e,n=!1){T=e;let i=t[e];document.title=`${i.title} · Entre Mares`,document.documentElement.style.setProperty(`--accent`,i.accent),m.set(i.title,null);try{let a=await w(e);if(T!==e)return;s.setTrack(i,a,n),m.set(i.title,a),r.setTrack(i,a.verses,o.t),w((e+1)%t.length).catch(()=>{})}catch{_.show(`Não consegui abrir os dados desta faixa. Verifique a conexão.`)}}u.addEventListener(`track`,e=>void E(e.detail)),u.addEventListener(`error`,e=>{let t=e.detail;_.show(t.offline?`Sem internet: esta faixa ainda não foi guardada no aparelho.`:`Esta faixa não carregou; seguindo para a próxima.`)}),u.addEventListener(`blocked`,()=>_.show(`Toque em ▶ para continuar.`)),u.addEventListener(`album-end`,()=>_.show(`Fim do álbum.`));let D=null,O=new eb(o,e8,{maxMotes:n.name===`alta`?2600:n.name===`media`?1700:900,needle:()=>{D?.drop(),u.load(9,!0,0)},done:()=>{p.classList.remove(`is-hidden`),D?.level(.1,3),m.relayout(),S()}}),k=new Cb(p,()=>o.tvRect(window.innerWidth,window.innerHeight),()=>{let e=[h.el.getBoundingClientRect(),g.el.getBoundingClientRect()];return p.classList.contains(`lyrics-off`)||e.push(m.el.getBoundingClientRect()),e},()=>{let e=o.recordScreen(window.innerWidth,window.innerHeight);return[new DOMRect(e.x-e.r,e.y-e.r*1.1,e.r*2,e.r*1.9)]});k.onOpen=e=>v.open(e),r.onVerse=e=>{k.show(O.active?null:e),e&&f.enabled&&!O.active&&f.read(e)};let A=new gb(e8),j=new sb(e8,{install:A.button(`set-btn`),narration:f.enabled,quality:localStorage.getItem(`em.quality`)??`auto`,total:t.length,onNarration:e=>f.setEnabled(e),onQuality:e=>{e===`auto`?localStorage.removeItem(`em.quality`):localStorage.setItem(`em.quality`,e),o.setQuality(xy(e===`auto`?vy[Sy(document.createElement(`canvas`).getContext(`webgl2`))]:vy[e])),N=!0},onIntro:()=>{f.stop(),p.classList.add(`is-hidden`),o.setInset(0),O.start(),u.pause()},onDownload:e=>u.cacheAll(e),cached:()=>c.cachedCount(t,wb)});h.onSettings=()=>void j.open(),Eb.addEventListener(`click`,e=>{let t=o.tvRect(window.innerWidth,window.innerHeight);if(e.clientX<t.x||e.clientX>t.x+t.w||e.clientY<t.y||e.clientY>t.y+t.h)return;let n=r.current(u.time);n?v.open(n):_.show(`A televisão mostra as passagens bíblicas ao longo da música.`)}),Object.assign(o.state,{lamp:.06,fade:.55,motor:!1,arm:0}),await E(9,!0),new ab(e8,null,()=>{u.unlock(),u.ctx&&(D=new l(u.ctx),D.level(1,.5)),O.start(),Tb.has(`skip`)&&O.skip()},A.button(`start-install`)),window.addEventListener(`keydown`,e=>{if(e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement||e.ctrlKey||e.metaKey||e.altKey||document.querySelector(`dialog[open]`))return;let t=e.key.toLowerCase(),n=!!e.target.closest?.(`.pb`);if(t===` `)e.target instanceof HTMLButtonElement||(u.toggle(),e.preventDefault());else if(t===`arrowright`&&!n)u.seek(u.time+5);else if(t===`arrowleft`&&!n)u.seek(u.time-5);else if(t===`n`)u.next();else if(t===`p`)u.prev();else if(t===`l`)p.classList.toggle(`lyrics-off`);else if(t===`v`){let e=r.current(u.time);e&&v.open(e)}else t===`f`&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())});let M=new Cy,N=!0,ee=()=>{N=!1,o.resize(window.innerWidth,window.innerHeight,M.scale),m.relayout(),S(),k.place(),x()};window.addEventListener(`resize`,()=>{N=!0});let te=performance.now(),ne=0,re=!document.hidden;function ie(e){if(!re)return;N&&ee();let t=Math.min(.1,Math.max(0,(e-te)/1e3));te=e,ne+=t,O.update(t);let n=u.sample(t),i=u.time;o.introHold=O.active,s.update(ne,t,i,n,O.active);let a=u.duration;a>0&&u.index>=0&&(o.state.grooveR=.146-.082*Math.min(1,i/a)),o.update(ne,t,n),o.render(ne),m.update(i),h.update(),r.update(i,ne),k.place(),x(),M.sample(t)&&(N=!0),requestAnimationFrame(ie)}document.addEventListener(`visibilitychange`,()=>{re=!document.hidden,te=performance.now(),re&&requestAnimationFrame(ie)}),requestAnimationFrame(ie),`serviceWorker`in navigator&&a({immediate:!0,onOfflineReady:()=>_.show(`Pronto para abrir sem internet.`)})})().catch(e=>{console.error(e),e8.append($(`p`,{class:`fatal`},`Não foi possível abrir Entre Mares neste navegador. Tente recarregar a página.`))});export{nb as a,g6 as c,rb as i,$ as l,cb as n,v6 as o,ab as r,_6 as s,vb as t,c as u};