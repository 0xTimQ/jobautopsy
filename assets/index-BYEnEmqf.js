(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))r(e);new MutationObserver(e=>{for(const i of e)if(i.type==="childList")for(const m of i.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&r(m)}).observe(document,{childList:!0,subtree:!0});function t(e){const i={};return e.integrity&&(i.integrity=e.integrity),e.referrerPolicy&&(i.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?i.credentials="include":e.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(e){if(e.ep)return;e.ep=!0;const i=t(e);fetch(e.href,i)}})();const Oe=[2,0,1,4,5,6,7],ie=["Claude","ChatGPT","Gemini","You","Grok","DeepSeek","Perplexity","Mistral"],se=["claude","astra","gemini","you","grok","deepseek","perplexity","mistral"],ve=[[0,18,0,594,625],[0,664,0,545,623],[0,49,636,545,592],[0,612,628,618,605],[1,23,1,607,622],[1,648,0,605,627],[1,14,642,598,603],[1,629,645,614,610]],W=He(.22,1,.36,1),Fe=He(.33,1,.68,1);function He(a,n,t,r){const e=3*a,i=3*(t-a)-e,m=1-e-i,y=3*n,b=3*(r-n)-y,S=1-y-b,g=k=>((m*k+i)*k+e)*k,P=k=>((S*k+b)*k+y)*k,D=k=>(3*m*k+2*i)*k+e;return k=>{const L=j(k);if(L===0||L===1)return L;let H=L;for(let Y=0;Y<6;Y++){const G=g(H)-L,z=D(H);if(Math.abs(G)<1e-5||Math.abs(z)<1e-5)break;H-=G/z}return P(j(H))}}function j(a,n=0,t=1){return Math.min(t,Math.max(n,a))}function B(a){const n=j(a);return 4*n*(1-n)}function Ie(a,n,t,r,e,i){const m=n+((t-a)*e-n*i)*r;return[a+m*r,m]}function we(a,n){const t=Math.min(a.length-2,Math.max(0,Math.floor(n))),r=n-t;return a[t]+(a[t+1]-a[t])*r}function We(a){return new Promise((n,t)=>{const r=new Image;r.onload=()=>n(r),r.onerror=t,r.src=a})}function ut(a,n={}){var Pe,Ce;const t=a.getContext("2d",{alpha:!0}),r=window.matchMedia("(prefers-reduced-motion: reduce)"),e={ready:!1,reduced:r.matches,mode:"landing",clock:0,last:0,scanAt:-100,exposure:0,hover:-1,which:-1,tapAt:-10,drag:null,spin:0,shift:0,shiftVel:0,baseline:0,boxes:[],tasks:{},inspect:null,mx:0,my:0,hoverLift:Array(8).fill(0),hoverVel:Array(8).fill(0),bubble:{text:"",x:550,y:80,a:0,target:0},dissolve:[],dissolved:!1,scanDone:!1,onScanDone:null,typingAt:-10};let i=0,m=null,y=null,b=!1;function S(){const l=a.parentElement,c=Math.max(280,(l==null?void 0:l.clientWidth)||960),p=Math.max(180,Math.round(c*495/1100)),w=Math.min(window.devicePixelRatio||1,2);a.width=Math.round(c*w),a.height=Math.round(p*w),a.style.width=c+"px",a.style.height=p+"px"}function g(l){const c=a.getBoundingClientRect();return[(l.clientX-c.left)*1100/Math.max(c.width,1),(l.clientY-c.top)*495/Math.max(c.height,1)]}function P(l,c){for(let p=e.boxes.length-1;p>=0;p--){const w=e.boxes[p],u=(l-w.x)/(.43*w.w),A=(c-w.y+.5*w.h)/(.5*w.h);if(u*u+A*A<1)return w.i}return-1}function D(l){if(l===3)return"That’s my coffee.";const c=e.tasks[se[l]];return e.mode==="result"&&c?`${ie[l]} · ${c}`:ie[l]}function k(l){var p;if(l<0)return;e.which=l,e.tapAt=e.clock;const c={id:se[l],name:ie[l],task:l===3?"That’s my coffee.":e.tasks[se[l]]||ie[l],landing:e.mode!=="result"};e.inspect=c,e.bubble.text=D(l),e.bubble.target=1,(p=n.onInspect)==null||p.call(n,c)}function L(l,c,p,w,u=1){t.save(),t.translate(l,c),t.rotate(w),t.scale(p/50,p/50*u),t.fillStyle="#fffcf1",t.strokeStyle="#c69c61",t.lineWidth=1,t.beginPath(),t.moveTo(-26,-30),t.quadraticCurveTo(-16,-37,24,-30),t.lineTo(22,28),t.quadraticCurveTo(8,21,-24,32),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#c6b8a8";for(let A=0;A<4;A++)t.fillRect(-15,-12+A*8,28-A*2,2);t.fillStyle="#fa6034",t.fillRect(-15,-22,13,5),t.restore()}function H(l,c,p,w,u){t.save(),t.translate(l,c),t.scale(p,w);const A=t.createRadialGradient(0,0,0,0,0,1);A.addColorStop(0,`rgba(113,64,16,${u})`),A.addColorStop(1,"rgba(137,73,0,0)"),t.fillStyle=A,t.fillRect(-1,-1,2,2),t.restore()}function Y(l,c,p,w){if(w<=.01||!p)return;t.save(),t.font="650 22px Fredoka, Nunito, sans-serif";const u=420,A=p.split(" "),F=[];let R="";for(const I of A){const K=R?R+" "+I:I;t.measureText(K).width>u&&R?(F.push(R),R=I):R=K}R&&F.push(R);const q=Math.min(460,Math.max(...F.map(I=>t.measureText(I).width))+36),T=28+F.length*26,ae=.86+.14*w+.06*Math.sin(w*Math.PI);t.translate(Math.max(q/2+12,Math.min(1088-q/2,l)),Math.max(T/2+8,c)),t.scale(ae,ae),t.rotate(-.04),t.globalAlpha=w,t.lineWidth=3,t.strokeStyle="#14110f",t.fillStyle="white",t.beginPath(),t.roundRect(-q/2,-T/2,q,T,22),t.fill(),t.stroke(),t.fillStyle="#161312",t.textAlign="center",F.forEach((I,K)=>t.fillText(I,0,-T/2+28+K*26)),t.restore()}function G(l,c,p,w){t.save(),t.translate(l,c),t.rotate(w),t.scale(p,p),t.fillStyle="#171310",t.fillRect(-.5,-.5,1,1),t.fillStyle="#605049",t.beginPath(),t.moveTo(-.5,-.5),t.lineTo(-.25,-.8),t.lineTo(.75,-.8),t.lineTo(.5,-.5),t.fill(),t.fillStyle="#392d28",t.beginPath(),t.moveTo(.5,.5),t.lineTo(.75,.2),t.lineTo(.75,-.8),t.lineTo(.5,-.5),t.fill(),t.restore()}function z(l){if(!l||e.reduced){e.dissolve=[],e.dissolved=!0;return}const c=m,p=ve[3],w=document.createElement("canvas");w.width=92,w.height=92;const u=w.getContext("2d");u.drawImage(c,p[1],p[2],p[3],p[4],0,0,92,92);const A=u.getImageData(0,0,92,92).data,F=[];for(let R=0;R<92;R+=3)for(let q=0;q<92;q+=3){const T=(R*92+q)*4;if(A[T+3]<40)continue;const ae=l.x-l.w/2+q/92*l.w,I=l.y-l.h+R/92*l.h;F.push({x:ae,y:I,vx:(Math.random()-.45)*90,vy:-40-Math.random()*120,life:1,size:2.2+Math.random()*3.4,color:Math.random()>.45?"#171310":`rgb(${A[T]},${A[T+1]},${A[T+2]})`,spin:Math.random()*6})}e.dissolve=F,e.dissolved=!0}function de(l){if(!e.ready)return;const c=Math.min(.033,e.last?(l-e.last)/1e3:.016);e.last=l,e.clock+=c;const p=e.clock;a.width/1100,t.setTransform(a.width/1100,0,0,a.height/495,0,0),t.clearRect(0,0,1100,495);const w=e.scanAt>0,u=w?p-e.scanAt:-10,A=e.reduced?u>.2?1:0:W(j((u-1.42)/.42)),F=e.reduced?u>.2?1:0:W(j((u-1.48)/.7)),R=e.reduced?u>.2?1:0:Fe(j((u-1.7)/1.05)),q=e.reduced?0:B((u-1.18)/.73);let T=e.spin+e.baseline;if(u<0&&!e.drag&&e.hover<0&&p-e.tapAt>1.4&&!e.reduced){const h=Math.floor(p/6.4),v=p-h*6.4;T+=h+(v>5.05?W((v-5.05)/1.2):0)}else u<0&&!e.drag&&(T=e.baseline+e.spin);if(e.drag&&(T=e.spin+e.baseline+(w?2:0)),u>=0&&!e.drag&&(T=e.baseline+e.spin+(e.reduced?2:W(j((u-.04)/.95))+W(j((u-.98)/1.02)))),e.reduced)e.shift=T,e.shiftVel=0;else{const s=e.drag?220:86,h=e.drag?28:14.5;[e.shift,e.shiftVel]=Ie(e.shift,e.shiftVel,T,c,s,h)}const I=Math.floor(e.shift),K=e.shift-I;e.boxes=[];const Me=[];let Te=null;t.save(),t.translate(550+7*q*Math.sin(u*18),260+4*q*Math.sin(u*15));const Ee=1+.06*B(u/1.53)-.035*q;if(t.scale(Ee,Ee),t.translate(-550,-260),!e.reduced)for(let s=0;s<4;s++){const h=p*.72+s*1.76;L(96+s*300+36*Math.sin(h),105+42*Math.sin(h*1.25)+28*(s%2),43+s*2,.42*Math.sin(h+3),.72+.22*Math.cos(h))}const je=[];for(let s=0;s<=5;s++){const h=s===2,v=[0,1,0,2,3,4][s],x=h?3:Oe[((v+I)%7+7)%7],O=ve[x],E=x===e.which?p-e.tapAt:10,$=v-K+1,N=h?1:W(j(Math.min($,5-$)/.85));if(N<.02)continue;const _=p*(1.15+x*.09)+x*2.17,ne=e.hover===x,[Q,oe]=e.reduced?[ne?8:0,0]:Ie(e.hoverLift[x],e.hoverVel[x],ne?10:0,c,120,16);e.hoverLift[x]=Q,e.hoverVel[x]=oe;const re=B((p-e.typingAt)/.28),De=h?463:we([416,432,438,438,432,416],$),lt=h?337:we([145,201,360,326,207,145],$)*N,Re=h?545:we([96,145,320,772,955,995],$),Le=e.reduced?0:B(E/.62)*74+(x===2?Math.abs(Math.sin(p*2.15+x))*28:0)+B((u-.12*s)/.55)*48+q*(s===2?18:46)+B(K)*42,dt=e.reduced?1:1+.016*Math.sin(_)+.028*re,ce=lt*dt*(1-.05*B(K)),qe=ce*O[3]/O[4],ct=e.reduced?0:Math.sin(_*.57)*4.2,ge=Re+e.mx*(s===2?10:28)+ct+(Re-550)*F*(s===0||s===4?0:.08),fe=De-Le+(e.reduced?0:2.4*Math.sin(_))-Q,ht=e.reduced?0:(s===2?.008:.03)*Math.sin(_)+B(E/.58)*.1*(s<2?-1:1)+.1*B(K)+(s-2)*.01*re;s===2&&(Te={x:ge,y:fe,w:qe,h:ce,i:x},A>=1&&e.scanDone)||(je.push({x:ge,y:fe,w:qe,h:ce,i:x,j:s,crop:O,r:ht,feet:De,hop:Le,appear:N,boom:s===2?A:0}),(E<2.1||ne&&u<0)&&N>.7&&Me.push([ge,fe-ce-18,E<2.1?D(x):ie[x],E<2.1?W(j(E/.22))*(1-W(j((E-1.78)/.28))):.92]))}for(const s of[3,1,4,0,5,2]){const h=je.find(Q=>Q.j===s);if(!h)continue;const{x:v,y:x,w:O,h:E,i:$,crop:N,r:_,appear:ne}=h;if(e.boxes.push(h),H(v,h.feet-4,O*.61,18+s%2*4,.32-h.hop*.0012),t.save(),t.globalAlpha=ne,t.translate(v,x),t.rotate(_),s===2&&h.boom>0&&h.boom<1&&(t.beginPath(),t.rect(-O/2,-E,O,(1-h.boom)*E),t.clip()),!(s===2&&h.boom>=1)){const Q=N[0]===0?m:y;t.drawImage(Q,N[1],N[2],N[3],N[4],-O/2,-E,O,E);window.nySantaHat&&window.nySantaHat(t,$,O,E)}if(t.restore(),s===2&&h.boom<1&&!e.reduced){t.lineWidth=2.2,t.strokeStyle="#fffef9b0";for(let Q=0;Q<2;Q++){t.beginPath();for(let oe=0;oe<10;oe++){const re=(p*.85+Q*.5)%1*22+oe*1.8;t.lineTo(v+21+4*Math.sin(p*3.2+re*.16),x-E*.49-re)}t.stroke()}}}if(u>=0&&u<3.15&&!e.reduced){for(let s=0;s<12;s++){const h=j((u-.07*s)/.95),v=s%2?-1:1;h>0&&h<1&&L(530+v*(210+18*s)*h,343-70*h-(110+14*s)*B(h),54*B(h),h*4.2*v,.65+.35*Math.sin(h*10))}if(u<1.5){const s=117+Fe(u/1.5)*336;t.fillStyle="#3657ff35",t.fillRect(375,s-10,340,20),t.fillStyle="#1f3bfd",t.fillRect(375,s-2,340,4),Y(545,67,["Reading the brief…","Splitting tasks…","Who gets what?"][Math.min(2,Math.floor(u/.52))],1)}if(u>1.42){e.dissolved||z(Te);for(let s=1;s<=280;s++){const h=$=>Math.abs(Math.sin(s*85.17+$*982.11)*397)%1,v=u-1.42-.22*h(3);if(v<0||v>1.35)continue;const x=540+(h(1)-.5)*283+(h(6)-.5)*855*v;let O=432-306*h(3)-(380+h(2)*375)*v+788*v*v;O>445&&(O=445-(O-445)*.32);const E=(5+h(4)*10)*(1-W(j((v-.38-h(9)*.39)/.5)));E>.2&&G(x,O,E,s+4*v)}}}else u>=0&&e.reduced&&(e.dissolved=!0,e.scanDone=!0);for(const s of e.dissolve)s.vy+=280*c,s.x+=s.vx*c,s.y+=s.vy*c,s.life-=c*.72,s.spin+=c*5,!(s.life<=0)&&(t.save(),t.globalAlpha=Math.max(0,s.life),t.fillStyle=s.color,t.translate(s.x,s.y),t.rotate(s.spin),t.fillRect(-s.size/2,-s.size/2,s.size,s.size),t.restore());if(e.dissolve=e.dissolve.filter(s=>s.life>0),F>0){t.save(),t.translate(547,282);const s=F+.1*B((u-1.9)/.42);t.scale(s,s),t.rotate(-.06),t.font="700 146px Fredoka, Nunito, sans-serif",t.textAlign="center",t.lineWidth=13,t.strokeStyle="#fffbed";const h=Math.round(R*e.exposure)+"%";t.strokeText(h,0,28),t.fillStyle="#1738f4",t.fillText(h,0,28),t.restore(),u>2.7&&u<5.6&&Y(550,96,"Who gets my coffee?",W(j((u-2.7)/.32))*(1-W(j((u-5.28)/.3))))}for(const s of Me)Y(...s);if(e.bubble.target>0||e.bubble.a>.01){const s=p-e.tapAt<2.3?1:0;e.bubble.a+=(s-e.bubble.a)*(e.reduced?1:1-Math.exp(-c*9));const h=e.boxes.find(v=>v.i===e.which);h&&(e.bubble.x=h.x,e.bubble.y=h.y-h.h-16),Y(e.bubble.x,e.bubble.y,e.bubble.text,W(j(e.bubble.a)))}if(t.restore(),w&&!e.scanDone&&(e.reduced&&u>.25||u>3.05)){e.scanDone=!0;const s=e.onScanDone;e.onScanDone=null,s==null||s()}}function d(l){b||(de(l),i=requestAnimationFrame(d))}function C(l){const[c,p]=g(l);e.spin=e.shift-e.baseline-(e.scanAt<0?0:2),e.drag={x:c,y:p,angle:e.spin},a.setPointerCapture(l.pointerId)}function ot(l){const[c,p]=g(l);e.hover=P(c,p),a.style.cursor=e.drag?"grabbing":e.hover>=0?"pointer":"grab",e.drag&&(e.spin=e.drag.angle+(c-e.drag.x)/168)}function rt(l){const[c,p]=g(l);if(e.drag&&Math.abs(e.drag.x-c)<12){const w=P(c,p);w>=0&&k(w)}e.drag=null,e.baseline+=Math.round(e.spin),e.spin=0}function it(){e.hover=-1}function st(l){e.mx=l.clientX/innerWidth-.5,e.my=l.clientY/innerHeight-.5,document.body.style.setProperty("--eyeX",e.mx*11+"px"),document.body.style.setProperty("--eyeY",e.my*12+"px")}return a.addEventListener("pointerdown",C),a.addEventListener("pointermove",ot),a.addEventListener("pointerup",rt),a.addEventListener("pointercancel",()=>{e.drag=null}),a.addEventListener("pointerleave",it),window.addEventListener("pointermove",st),window.addEventListener("resize",S),(Pe=r.addEventListener)==null||Pe.call(r,"change",()=>{e.reduced=r.matches}),{ready:Promise.all([We("./assets/crew.webp"),We("./assets/team.webp"),(Ce=document.fonts)==null?void 0:Ce.ready]).then(([l,c])=>{m=l,y=c,e.ready=!0,S(),i=requestAnimationFrame(d)}),setMode(l){e.mode=l,l==="landing"&&this.reset(),S()},setTasks(l){e.tasks=l||{}},noteTyping(){e.typingAt=e.clock},scan(l,c){e.exposure=l,e.mode="result",e.scanAt=e.clock,e.scanDone=!1,e.dissolved=!1,e.dissolve=[],e.baseline=Math.round(e.shift),e.spin=0,e.which=-1,e.bubble.a=0,e.onScanDone=c,e.reduced&&(e.scanDone=!0,c==null||c())},replay(l,c){this.scan(l??e.exposure,c)},reset(){e.mode="landing",e.scanAt=-100,e.scanDone=!1,e.dissolved=!1,e.dissolve=[],e.baseline=0,e.spin=0,e.which=-1,e.inspect=null,e.bubble.a=0,e.exposure=0},rotate(l=1){e.baseline=Math.round(e.shift)+l,e.spin=0,e.tapAt=e.clock},inspectId(l){const c=se.indexOf(l);c>=0&&k(c)},inspectFace(l){k(l)},getLineup(){const l=Math.floor(e.shift);return[0,1,2,3].map(c=>se[Oe[((c+l)%7+7)%7]])},resize:S,destroy(){b=!0,cancelAnimationFrame(i)}}}const Se=[{id:"claude",name:"Claude",short:"Claude",face:0,color:"#E86A1F",ink:"#fff"},{id:"astra",name:"ChatGPT · GPT-6.3 Astra",short:"ChatGPT",face:1,color:"#F4E6C8",ink:"#141414"},{id:"gemini",name:"Gemini",short:"Gemini",face:2,color:"#6E7BF2",ink:"#fff"},{id:"grok",name:"Grok",short:"Grok",face:4,color:"#141414",ink:"#fff"},{id:"deepseek",name:"DeepSeek",short:"DeepSeek",face:5,color:"#4D6BFE",ink:"#fff"},{id:"perplexity",name:"Perplexity",short:"Perplexity",face:6,color:"#1F8A8A",ink:"#fff"},{id:"mistral",name:"Mistral",short:"Mistral",face:7,color:"#F5C518",ink:"#141414"}],Be={Tech:{claude:.18,astra:.22,gemini:.12,grok:.12,deepseek:.16,perplexity:.1,mistral:.1},Design:{claude:.16,astra:.18,gemini:.24,grok:.1,deepseek:.1,perplexity:.1,mistral:.12},Marketing:{claude:.22,astra:.2,gemini:.14,grok:.1,deepseek:.1,perplexity:.12,mistral:.12},Media:{claude:.18,astra:.16,gemini:.22,grok:.1,deepseek:.1,perplexity:.12,mistral:.12},Finance:{claude:.18,astra:.22,gemini:.12,grok:.1,deepseek:.16,perplexity:.12,mistral:.1},Legal:{claude:.26,astra:.18,gemini:.1,grok:.1,deepseek:.1,perplexity:.16,mistral:.1},Healthcare:{claude:.2,astra:.2,gemini:.14,grok:.1,deepseek:.12,perplexity:.14,mistral:.1},Trades:{claude:.14,astra:.16,gemini:.12,grok:.18,deepseek:.14,perplexity:.12,mistral:.14},Operations:{claude:.18,astra:.22,gemini:.12,grok:.12,deepseek:.14,perplexity:.1,mistral:.12},Sales:{claude:.22,astra:.2,gemini:.12,grok:.12,deepseek:.1,perplexity:.12,mistral:.12},Education:{claude:.22,astra:.16,gemini:.16,grok:.1,deepseek:.1,perplexity:.14,mistral:.12}},pt={claude:a=>`Claude takes the biggest bite of ${a} work.`,astra:a=>`ChatGPT / GPT-6.3 Astra takes the biggest bite of ${a} work.`,gemini:a=>`Gemini takes the biggest bite of ${a} work.`,grok:a=>`Grok takes the biggest bite of ${a} work.`,deepseek:a=>`DeepSeek takes the biggest bite of ${a} work.`,perplexity:a=>`Perplexity takes the biggest bite of ${a} work.`,mistral:a=>`Mistral takes the biggest bite of ${a} work.`};function mt(a){const n=(a==null?void 0:a.ai)||[];return Se.map((t,r)=>{const e=n[r]||n[r%Math.max(n.length,1)]||["Routine desk work","This slice of the role is already being drafted by the model."],i=r>=n.length;return{...t,task:i?`${t.short} pass on ${e[0].charAt(0).toLowerCase()}${e[0].slice(1)}`:e[0],why:e[1]}})}function pe(a){var S;const n=Be[a.category]||Be.Tech,r=Se.map(g=>({...g,share:a.exposure*(n[g.id]||1/7)})).map(g=>({...g,pct:Math.round(g.share)}));let e=a.exposure-r.reduce((g,P)=>g+P.pct,0);const i=[...r].sort((g,P)=>P.share-g.share);let m=0;for(;e!==0&&m<40;){const g=i[m%i.length];e>0?(g.pct+=1,e-=1):g.pct>0&&(g.pct-=1,e+=1),m+=1}const y=[...r].sort((g,P)=>P.pct-g.pct)[0],b=mt(a);return{rows:Se.map(g=>{const P=r.find(k=>k.id===g.id),D=b.find(k=>k.id===g.id);return{...P,task:D.task,why:D.why}}),top:{...y,task:(S=b.find(g=>g.id===y.id))==null?void 0:S.task},tasks:b,verdict:pt[y.id](a.title)}}function ue(a){return"$"+Math.round(a).toLocaleString("en-US")}function Ue(a){return new Promise((n,t)=>{const r=new Image;r.onload=()=>n(r),r.onerror=t,r.src=a})}function gt(a,n,t,r,e,i){const m=ve[t],y=n[m[0]],b=i*m[3]/m[4];a.drawImage(y,m[1],m[2],m[3],m[4],r-b/2,e-i,b,i)}async function ft(a,n,t,r){const e=document.createElement("canvas");e.width=1200,e.height=675;const i=e.getContext("2d");i.fillStyle="#FEF0B4",i.fillRect(0,0,1200,675);try{const y=await Promise.all([Ue("./assets/crew.webp"),Ue("./assets/team.webp")]),b=[2,0,3,1,4],S=[168,214,248,206,176],g=[78,188,332,478,590];b.forEach((P,D)=>gt(i,y,P,g[D],455,S[D]))}catch{}i.fillStyle="#141414",i.font="800 28px Fredoka, Nunito, sans-serif",i.fillText("Job Autopsy",56,52),i.font="800 52px Fredoka, Nunito, sans-serif",Ye(i,a.title,740,150,420,56),i.font="800 148px Fredoka, Nunito, sans-serif",i.fillStyle="#1738f4",i.fillText(a.exposure+"%",740,330);const m=n*(a.exposure/100);return i.fillStyle="#141414",i.font="800 26px Nunito, sans-serif",i.fillText(ue(m)+" of "+ue(n),740,378),i.font="700 22px Nunito, sans-serif",i.fillText("salary already exposed",740,408),i.fillStyle="#E86A1F",i.font="800 24px Nunito, sans-serif",i.fillText("Top culprit: "+r.top.name,740,456),i.fillStyle="#141414",i.font="700 20px Nunito, sans-serif",Ye(i,r.top.task||r.verdict,740,492,420,26),t&&(i.strokeStyle="#d49b1a",i.lineWidth=4,wt(i,740,548,250,52,16),i.stroke(),i.fillStyle="#8a6410",i.font="900 22px Nunito, sans-serif",i.fillText("AI-PROOF 2027",768,582)),i.fillStyle="#141414",i.font="800 22px Nunito, sans-serif",i.fillText("jobautopsy.work  •  by @0xTimQ",56,640),e}function Ye(a,n,t,r,e,i){const m=String(n).split(" ");let y="",b=r;for(const S of m){const g=y?y+" "+S:S;a.measureText(g).width>e?(a.fillText(y,t,b),y=S,b+=i):y=g}y&&a.fillText(y,t,b)}function wt(a,n,t,r,e,i){a.beginPath(),a.moveTo(n+i,t),a.arcTo(n+r,t,n+r,t+e,i),a.arcTo(n+r,t+e,n,t+e,i),a.arcTo(n,t+e,n,t,i),a.arcTo(n,t,n+r,t,i),a.closePath()}function yt(a,n,t){const r=Math.round(n*(a.exposure/100));return[`${a.title} is ${a.exposure}% exposed.`,`${ue(r)} of ${ue(n)} is already in play.`,`Top culprit: ${t.top.name}.`,"Autopsy by @0xTimQ"].join(`
`)}const ee=[{id:"software-engineer",title:"Software Engineer",aliases:["programmer","developer","software developer","swe","coder"],category:"Tech",salary:132270,exposure:75,window:"Q3 2027",ai:[["Scaffold CRUD services, typed clients, and boilerplate","GPT-6.3 Astra agents emit routes, schemas, and tests from a spec faster than a mid-level engineer can type them."],["Translate tickets into first-pass implementations","Coding agents already close well-scoped tickets when the acceptance criteria and repo context are clean."],["Write unit tests and fixture data","Test generation is now a default agent step, not a junior chore."],["Update docs, changelogs, and PR descriptions","Agents summarize diffs and keep docs aligned without a human sitting in the loop."],["Hunt routine bugs from stack traces","Trace-to-patch loops catch the common failure modes before a human opens the debugger."],["Migrate syntax and dependency bumps","Mechanical refactors across a repo are cheaper as an agent job with a human reviewer."],["Answer internal 'how does this endpoint work' questions","Repo-aware agents retrieve and explain code paths on demand."],["Generate SQL, regex, and one-off scripts","These are solved commodities; the value moved to deciding whether the query should exist."]],human:[["Decide what should be built and what must not ship","Product judgment, risk, and taste still sit with the engineer who owns the outcome."],["Design system boundaries and failure modes","Agents propose architectures; a human still has to live with the blast radius."],["Review agent output against production reality","The scarce skill is catching the plausible wrong answer before it hits users."],["Negotiate tradeoffs with product, security, and ops","Cross-team accountability does not fit inside a prompt."],["Own incidents when the model and the dashboard disagree","Someone has to make the call at 2 a.m. and write the postmortem."],["Mentor the humans who now run the agents","Teams still need people who can raise the floor of everyone else's judgment."]],escapes:[{title:"AI Systems Engineer",salary:168e3,risk:28,bridge:"Keep your production instincts and become the person who designs, evaluates, and ships agent workflows.",track:"ai"},{title:"Staff Platform Engineer",salary:186e3,risk:31,bridge:"Move from feature tickets to the internal platform that every agent and team depends on.",track:"degree"},{title:"Security Engineer",salary:124910,risk:34,bridge:"Your code-reading skill transfers directly to threat modeling and reviewing AI-generated changes.",track:"degree"}],pivot:"Stop competing with the agent on typing speed. Become the engineer who specifies, evaluates, and owns what the agents ship.",project:"Ship a repo agent that turns a bug report into a failing test, a patch, and a review checklist you sign off.",weeks:{m1:["Inventory every weekly task and mark which ones an agent already finishes.","Build a personal eval set of 20 real tickets from your last quarter.","Write a CLAUDE.md that encodes your team's review bar.","Ship the first internal agent that drafts PRs; you only review."],m2:["Add retrieval over your runbooks, ADRs, and incident history.","Measure agent pass rate on the eval set and publish the misses.","Pair with security on a threat model for agent-written code.","Replace one recurring chore completely: deps, docs, or test gaps."],m3:["Turn the workflow into a team playbook with owners and kill-switches.","Present before/after cycle time to your manager.","Publish a public write-up or internal tech talk.","Interview for AI systems or platform roles using the shipped agent as proof."]},prompts:[{title:"Ticket to failing test",body:`You are a staff engineer on this repo. Convert the ticket below into a failing test first, then the smallest patch. List files touched, risks, and what you refused to change.

Ticket:
[paste]
Repo notes:
[paste]`},{title:"PR review bar",body:`Review this diff as a skeptical staff engineer. Flag correctness, security, missing tests, and hidden product changes. Return: block / ship with nits / ship. Quote the exact lines.

Diff:
[paste]`},{title:"Incident commander brief",body:`Turn these logs, traces, and the last deploy into a 10-line incident brief: impact, likely cause, next diagnostic, rollback option, and customer message.

Evidence:
[paste]`},{title:"Design critique",body:`Critique this design doc. Identify the irreversible decisions, the failure modes under load, and the cheapest experiment that would falsify the plan.

Doc:
[paste]`}],saas:[["GitHub Copilot Business",19],["Linear",10],["Sentry Team",26],["Notion AI",10],["Vercel Pro",20]],lean:[["Claude / Cursor agent seat",20],["GitHub + Actions",4],["Open-source error tracking",0],["Markdown runbooks in repo",0]],claudeMd:`# CLAUDE.md — Software Engineer 2027 Agent Config

You are the operating agent for a Software Engineer. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 75%
- Kill window: Q3 2027
- Pivot: Stop competing with the agent on typing speed. Become the engineer who specifies, evaluates, and owns what the agents ship.

## Always automate
- Scaffold CRUD services, typed clients, and boilerplate
- Translate tickets into first-pass implementations
- Write unit tests and fixture data
- Update docs, changelogs, and PR descriptions
- Hunt routine bugs from stack traces

## Never decide alone
- Decide what should be built and what must not ship
- Design system boundaries and failure modes
- Review agent output against production reality
- Negotiate tradeoffs with product, security, and ops
- Own incidents when the model and the dashboard disagree
- Mentor the humans who now run the agents

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Ship a repo agent that turns a bug report into a failing test, a patch, and a review checklist you sign off.
`,legacyMonthly:85,leanMonthly:24,monthlySave:61},{id:"frontend-developer",title:"Frontend Developer",aliases:["front end","frontend","ui developer","react developer"],category:"Tech",salary:110140,exposure:72,window:"Q3 2027",ai:[["Turn Figma frames into component markup","Design-to-code agents already produce usable React/HTML from clean frames."],["Write CSS variants and responsive breakpoints","Layout busywork is a solved generation task."],["Wire forms, validation, and loading states","Standard UI states are now prompt-complete."],["Generate Storybook stories and visual snapshots","Agents keep component catalogs current as a side effect of the PR."],["Fix accessibility lint failures","Alt text, labels, and contrast patches are mechanical."],["Port a page between frameworks","Syntax migration is cheaper as an agent job."],["Draft copy for empty states and errors","Microcopy drafts no longer need a specialist for v1."]],human:[["Own interaction quality and perceived performance","Users feel lag, jank, and confusing flows even when the code compiles."],["Decide the information architecture","What belongs on the screen is a product decision, not a markup task."],["Protect design-system integrity","Someone has to reject one-off components that rot the system."],["Debug cross-browser and device edge cases","The last 10% of frontend still lives on real hardware."],["Partner with design on motion and brand feel","Taste and restraint are still human advantages."]],escapes:[{title:"Design Engineer",salary:145e3,risk:33,bridge:"Combine frontend craft with design-system ownership and agent-assisted production.",track:"ai"},{title:"Product Engineer",salary:152e3,risk:30,bridge:"Move from implementing tickets to owning a user outcome end to end.",track:"degree"},{title:"Accessibility Specialist",salary:118e3,risk:29,bridge:"Your UI knowledge becomes the human audit layer agents cannot self-certify.",track:"none"}],pivot:"Become the person who sets the UI quality bar and ships product outcomes, not the person who types components.",project:"Build a design-to-production pipeline: Figma frame in, reviewed component + visual test + a11y report out.",weeks:{m1:["Audit your last 30 tickets for agent-complete work.","Create a component eval: 10 screens the agent must match.","Write tokens, spacing, and do/don't rules into CLAUDE.md.","Ship one page where you only review agent output."],m2:["Add visual regression and axe checks to the agent loop.","Kill three one-off components and replace them with system primitives.","Measure time-to-PR before and after.","Document the review checklist your team will actually use."],m3:["Package the pipeline as an internal tool.","Present quality and speed numbers.","Publish a case study.","Apply to design-engineer or product-engineer roles with the repo."]},prompts:[{title:"Frame to component",body:`Implement this UI as a production component. Use existing tokens only. Include empty, loading, error, and keyboard states. List any design ambiguities instead of guessing.

Spec:
[paste]`},{title:"A11y pass",body:`Audit this component for keyboard, screen reader, contrast, and focus order. Return patches, not advice.

Code:
[paste]`},{title:"Perf budget",body:`This page is slow on a mid-range phone. Propose the smallest changes that hit LCP < 2.5s and INP < 200ms. Show before/after reasoning.

Trace:
[paste]`},{title:"Design-system gate",body:`Does this PR belong in the design system or should it stay local? Apply our rules and reject novelty that does not earn its keep.

PR:
[paste]`}],saas:[["Chromatic",149],["Figma Dev Mode",25],["Percy",149],["Locofy",49]],lean:[["Playwright screenshots",0],["axe + Lighthouse CI",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — Frontend Developer 2027 Agent Config

You are the operating agent for a Frontend Developer. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 72%
- Kill window: Q3 2027
- Pivot: Become the person who sets the UI quality bar and ships product outcomes, not the person who types components.

## Always automate
- Turn Figma frames into component markup
- Write CSS variants and responsive breakpoints
- Wire forms, validation, and loading states
- Generate Storybook stories and visual snapshots
- Fix accessibility lint failures

## Never decide alone
- Own interaction quality and perceived performance
- Decide the information architecture
- Protect design-system integrity
- Debug cross-browser and device edge cases
- Partner with design on motion and brand feel

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a design-to-production pipeline: Figma frame in, reviewed component + visual test + a11y report out.
`,legacyMonthly:372,leanMonthly:20,monthlySave:352},{id:"data-analyst",title:"Data Analyst",aliases:["analyst","business analyst","bi analyst","reporting analyst"],category:"Tech",salary:83500,exposure:78,window:"Q2 2027",ai:[["Write SQL for standard business questions","Agents already join tables and return the weekly KPI pull."],["Clean CSVs and reconcile exports","Messy spreadsheet work is a default agent chore."],["Build recurring dashboard tiles","Once the metric definition exists, the chart is cheap."],["Draft the Monday metrics email","Narrative summaries of known dashboards are automated."],["Segment cohorts with standard cuts","RFM, funnel, and retention slices are template work."],["Explain a chart in plain language","First-pass commentary is now instant."],["QA a report against last week's numbers","Diffing tables is mechanical."]],human:[["Decide which question is worth asking","Stakeholders ask for charts; analysts decide the decision."],["Defend metric definitions","Someone has to stop the org from quietly changing the denominator."],["Investigate the weird movement","The interesting work starts when the dashboard is wrong."],["Sit with operators and watch the process","Ground truth still lives outside the warehouse."],["Recommend the action and own the call","A chart without a decision is decoration."]],escapes:[{title:"Analytics Engineer",salary:128e3,risk:36,bridge:"Move upstream into modeled, tested data products agents can trust.",track:"ai"},{title:"Decision Scientist",salary:142e3,risk:32,bridge:"Keep the business context and own experiment design plus causal reads.",track:"degree"},{title:"RevOps Analyst",salary:98e3,risk:40,bridge:"Attach analysis to pipeline, pricing, and forecast decisions.",track:"none"}],pivot:"Stop being the person who pulls the numbers. Become the person who defines the metric, investigates the break, and forces the decision.",project:"Ship a metrics layer plus an agent that answers stakeholder questions only from certified definitions, with a confidence note.",weeks:{m1:["List every recurring report and the decision it claims to serve.","Write certified definitions for your top 10 metrics.","Build an agent that refuses uncertified questions.","Retire one vanity dashboard."],m2:["Add tests for freshness, nulls, and definition drift.","Run one investigation where the dashboard disagreed with ops.","Teach stakeholders the new request path.","Publish a weekly decision memo instead of a chart dump."],m3:["Turn the metrics layer into a team standard.","Show hours saved and decisions changed.","Package the project for analytics-engineer interviews.","Mentor one analyst onto the new workflow."]},prompts:[{title:"Question to decision",body:`A stakeholder asked for this chart. Rewrite the request as a decision, the metric that would change the decision, and the SQL that answers it. Flag definition risks.

Ask:
[paste]
Schema:
[paste]`},{title:"Metric autopsy",body:`This KPI moved. Separate mix shift, definition change, tracking break, and real behavior. List the next three queries.

Numbers:
[paste]`},{title:"Exec memo",body:`Write a 180-word memo: what changed, why it matters, what we should do this week, and what we still do not know.

Analysis:
[paste]`},{title:"Dashboard kill list",body:`Review these dashboards. Mark keep / merge / kill based on whether a named owner makes a recurring decision from them.

Inventory:
[paste]`}],saas:[["Tableau Creator",75],["Mode",0],["dbt Cloud",100],["Hex",0]],lean:[["DuckDB + warehouse SQL",0],["Evidence or Metabase",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — Data Analyst 2027 Agent Config

You are the operating agent for a Data Analyst. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 78%
- Kill window: Q2 2027
- Pivot: Stop being the person who pulls the numbers. Become the person who defines the metric, investigates the break, and forces the decision.

## Always automate
- Write SQL for standard business questions
- Clean CSVs and reconcile exports
- Build recurring dashboard tiles
- Draft the Monday metrics email
- Segment cohorts with standard cuts

## Never decide alone
- Decide which question is worth asking
- Defend metric definitions
- Investigate the weird movement
- Sit with operators and watch the process
- Recommend the action and own the call

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Ship a metrics layer plus an agent that answers stakeholder questions only from certified definitions, with a confidence note.
`,legacyMonthly:175,leanMonthly:20,monthlySave:155},{id:"graphic-designer",title:"Graphic Designer",aliases:["designer","visual designer","brand designer"],category:"Design",salary:61300,exposure:68,window:"Q2 2027",ai:[["Resize and adapt a master layout across formats","Production variants are now a one-prompt job."],["Generate moodboards and first-pass comps","Exploration volume is cheap; selection is not."],["Remove backgrounds and retouch product shots","Routine cleanup is automated."],["Build social kits from a campaign key visual","Template systems eat this work."],["Vectorize sketches and clean paths","Mechanical craft is no longer the bottleneck."],["Draft presentation decks from a brief","First-pass slides arrive before the kickoff ends."]],human:[["Set the visual idea that makes the brand recognizable","Taste and a point of view still separate work from sludge."],["Art-direct a campaign across channels","Someone has to say no to the almost-right image."],["Design for print, fabrication, and real materials","Physical constraints still punish naive generation."],["Defend the system to stakeholders","Brand consistency is a political and editorial job."],["Own the final craft on the hero asset","The one image people remember still needs a human eye."]],escapes:[{title:"Brand Designer",salary:82e3,risk:38,bridge:"Move from production files to the system and the point of view.",track:"none"},{title:"Design Engineer",salary:145e3,risk:33,bridge:"Pair visual craft with shipping the interface yourself.",track:"ai"},{title:"Creative Director",salary:118e3,risk:29,bridge:"Your eye becomes the review layer over generated volume.",track:"none"}],pivot:"Stop selling hours of production. Sell direction, systems, and the final yes.",project:"Build a brand kit plus an agent that produces on-system variants, with a human approval board.",weeks:{m1:["Separate production tasks from direction tasks in your week.","Codify type, color, grid, and banned moves.","Generate 30 variants; keep 3 and write why.","Ship one campaign where agents only do adaptations."],m2:["Build a review board with clients or stakeholders.","Measure revision cycles before and after.","Create a case study of rejected generated work.","Raise your offer from files to direction."],m3:["Package the kit as a productized service.","Publish the before/after.","Pitch brand or creative-director roles.","Keep a public swipe file of your taste."]},prompts:[{title:"Brief to directions",body:`Turn this brief into 3 distinct visual directions. For each: idea, type, color, what we refuse to do, and the hero asset. No generic gradients.

Brief:
[paste]`},{title:"On-system variants",body:`Adapt this key visual to the listed formats. Stay inside the brand rules. Flag any format that would break the idea.

Rules:
[paste]
Formats:
[paste]`},{title:"Critique",body:`Critique this design like a creative director. What is the idea, where does it leak, and what is the one change that would make it ownable?

Work:
[paste]`},{title:"Client pushback",body:`A client asked to make the logo bigger and add three more messages. Write the reply that protects the work and offers a real alternative.

Ask:
[paste]`}],saas:[["Adobe Creative Cloud",60],["Envato",17],["Canva Teams",15],["Frontify",0]],lean:[["Affinity or Photopea",0],["Claude + image model",20],["Local brand kit in Figma free",0]],claudeMd:`# CLAUDE.md — Graphic Designer 2027 Agent Config

You are the operating agent for a Graphic Designer. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 68%
- Kill window: Q2 2027
- Pivot: Stop selling hours of production. Sell direction, systems, and the final yes.

## Always automate
- Resize and adapt a master layout across formats
- Generate moodboards and first-pass comps
- Remove backgrounds and retouch product shots
- Build social kits from a campaign key visual
- Vectorize sketches and clean paths

## Never decide alone
- Set the visual idea that makes the brand recognizable
- Art-direct a campaign across channels
- Design for print, fabrication, and real materials
- Defend the system to stakeholders
- Own the final craft on the hero asset

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a brand kit plus an agent that produces on-system variants, with a human approval board.
`,legacyMonthly:92,leanMonthly:20,monthlySave:72},{id:"financial-analyst",title:"Financial Analyst",aliases:["fp&a","finance analyst","fp and a"],category:"Finance",salary:99890,exposure:74,window:"Q2 2027",ai:[["Build the monthly variance pack","Actuals vs budget commentary is now a first draft from the ledger."],["Roll a three-statement model forward","Mechanical model updates are agent work."],["Pull comps and format the football field","Data gathering and formatting are cheap."],["Clean mapping between GL and management reports","Reconciliation busywork is automated."],["Draft board appendix tables","Once the story exists, the appendix writes itself."],["Run sensitivity tables","Scenario grids are template output."]],human:[["Challenge the forecast assumptions","The model is only as honest as the story underneath."],["Explain a miss to operators who own the number","Finance still happens in the room."],["Decide what management should stop funding","Capital allocation is judgment."],["Spot the number that is technically right and operationally fake","Analysts who know the business catch this."],["Own the recommendation, not the workbook","The deliverable is the call."]],escapes:[{title:"FP&A Business Partner",salary:128e3,risk:36,bridge:"Move from pack production to sitting with the operator who owns the P&L.",track:"degree"},{title:"Strategic Finance Lead",salary:155e3,risk:31,bridge:"Use models as evidence for capital and pricing decisions.",track:"degree"},{title:"Analytics Engineer, Finance",salary:135e3,risk:34,bridge:"Own the certified finance data agents will query.",track:"ai"}],pivot:"Let agents build the pack. You own the assumptions, the conversation, and the capital call.",project:"Ship a close-to-commentary agent that drafts variance notes from the ledger, with your assumption log attached.",weeks:{m1:["Map every recurring finance deliverable to a decision.","Write the assumption log your models currently hide.","Automate one variance pack end to end.","Sit in one operating review and capture the real questions."],m2:["Add checks for mapping breaks and one-time items.","Replace a slide dump with a decision memo.","Partner with accounting on close speed.","Build a driver tree operators can argue with."],m3:["Present hours saved and forecast error.","Turn the workflow into a team standard.","Interview for FP&A partner or strategic finance.","Publish a sanitized case."]},prompts:[{title:"Variance to story",body:`Here are actuals, budget, and drivers. Separate volume, price, mix, timing, and one-offs. Draft the 8-line story a CFO can say out loud.

Data:
[paste]`},{title:"Assumption attack",body:`Attack this forecast. Which 3 assumptions move the answer most, and what evidence would falsify each?

Model notes:
[paste]`},{title:"Capital memo",body:`Write a one-page memo: invest, wait, or kill. Include downside case, payback, and the operating owner.

Proposal:
[paste]`},{title:"Board appendix",body:`Turn this analysis into a board appendix: 5 tables, each with one sentence on why it is there.

Analysis:
[paste]`}],saas:[["Adaptive Planning",0],["Capital IQ",0],["Excel + FactSet",0],["Board reporting tool",80]],lean:[["Warehouse + spreadsheet",0],["Claude agent seat",20],["Open comps from filings",0]],claudeMd:`# CLAUDE.md — Financial Analyst 2027 Agent Config

You are the operating agent for a Financial Analyst. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 74%
- Kill window: Q2 2027
- Pivot: Let agents build the pack. You own the assumptions, the conversation, and the capital call.

## Always automate
- Build the monthly variance pack
- Roll a three-statement model forward
- Pull comps and format the football field
- Clean mapping between GL and management reports
- Draft board appendix tables

## Never decide alone
- Challenge the forecast assumptions
- Explain a miss to operators who own the number
- Decide what management should stop funding
- Spot the number that is technically right and operationally fake
- Own the recommendation, not the workbook

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Ship a close-to-commentary agent that drafts variance notes from the ledger, with your assumption log attached.
`,legacyMonthly:80,leanMonthly:20,monthlySave:60},{id:"product-manager",title:"Product Manager",aliases:["pm","product owner","product lead"],category:"Tech",salary:128e3,exposure:54,window:"Q4 2027",ai:[["Write first-draft PRDs and user stories","Agents turn notes into structured specs quickly."],["Summarize research calls and tickets","Synthesis of known inputs is cheap."],["Draft release notes and changelog copy","Launch comms drafts are automated."],["Prioritize a backlog with a stated framework","Scoring a list is mechanical once the criteria exist."],["Competitive feature matrices","Public-info gathering is no longer a week of work."],["Generate experiment readouts from dashboards","First-pass analysis is instant."]],human:[["Choose the problem worth a quarter","Roadmaps fail from taste and strategy, not from missing tickets."],["Say no in a room full of stakeholders","Prioritization is political and accountable."],["Watch users struggle with the real product","Unstructured observation still beats survey summaries."],["Make the launch call when data is incomplete","Someone owns the risk."],["Align design, eng, and GTM on one outcome","Coordination is the job."]],escapes:[{title:"AI Product Manager",salary:165e3,risk:30,bridge:"Own products where the model is the feature and evaluation is the craft.",track:"ai"},{title:"Product Engineer",salary:152e3,risk:30,bridge:"Ship the thin slice yourself instead of only specifying it.",track:"degree"},{title:"Group Product Manager",salary:19e4,risk:27,bridge:"Move from ticket flow to a portfolio of bets.",track:"degree"}],pivot:"Stop being the scribe of the backlog. Become the person who picks the bet and proves it in market.",project:"Run one 3-week bet with an agent handling specs and notes, while you own discovery, the kill criteria, and the launch call.",weeks:{m1:["Write kill criteria for your current roadmap items.","Let an agent draft specs; you only edit decisions.","Do 5 user sessions yourself.","Cut one feature that has no owner metric."],m2:["Ship a thin slice and measure the outcome.","Publish a decision log.","Build an eval for any AI feature you own.","Practice the no in stakeholder reviews."],m3:["Write the case study of the bet.","Propose the next quarter as 3 bets, not 30 tickets.","Interview for AI PM or product-engineer roles.","Teach the team the new spec standard."]},prompts:[{title:"Problem brief",body:`Turn these notes into a problem brief: user, job, current workaround, why now, kill criteria, and the smallest test. Do not write features yet.

Notes:
[paste]`},{title:"PRD editor",body:`Edit this PRD. Remove solutioning that is not tied to a decision. List open questions that would change scope.

PRD:
[paste]`},{title:"Launch call",body:`Given these results, recommend ship, iterate, or kill. State the evidence, the risk, and the customer message.

Results:
[paste]`},{title:"Stakeholder no",body:`Write the reply that declines this request without burning the relationship, and offers the path that would reopen it.

Request:
[paste]`}],saas:[["Productboard",80],["Dovetail",0],["Amplitude",0],["Notion AI",10]],lean:[["Linear + docs in repo",8],["Claude agent seat",20],["Spreadsheet experiment log",0]],claudeMd:`# CLAUDE.md — Product Manager 2027 Agent Config

You are the operating agent for a Product Manager. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 54%
- Kill window: Q4 2027
- Pivot: Stop being the scribe of the backlog. Become the person who picks the bet and proves it in market.

## Always automate
- Write first-draft PRDs and user stories
- Summarize research calls and tickets
- Draft release notes and changelog copy
- Prioritize a backlog with a stated framework
- Competitive feature matrices

## Never decide alone
- Choose the problem worth a quarter
- Say no in a room full of stakeholders
- Watch users struggle with the real product
- Make the launch call when data is incomplete
- Align design, eng, and GTM on one outcome

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Run one 3-week bet with an agent handling specs and notes, while you own discovery, the kill criteria, and the launch call.
`,legacyMonthly:90,leanMonthly:28,monthlySave:62},{id:"copywriter",title:"Copywriter",aliases:["writer","content writer","marketing writer"],category:"Marketing",salary:73500,exposure:79,window:"Q1 2027",ai:[["First-draft ads, emails, and landing pages","Median conversion copy is now a prompt away."],["Rewrite a page in three tones","Tone variants are cheap."],["Generate subject-line batteries","Volume testing no longer needs a writer for v1."],["Localize and shorten existing copy","Adaptation is mechanical."],["Turn a webinar into posts and emails","Repurposing is a default agent workflow."],["SEO outlines and meta descriptions","Search scaffolding is automated."]],human:[["Find the offer and the enemy","Copy fails when the strategy is mush."],["Interview customers for the real language","The line that converts is usually a quote."],["Edit for truth, specificity, and nerve","Agents sand off the interesting edges."],["Own the campaign idea","A pile of assets is not a campaign."],["Protect the brand voice under pressure","Someone has to reject the almost-right sentence."]],escapes:[{title:"Content Strategist",salary:92e3,risk:41,bridge:"Move from drafting lines to owning the offer, proof, and editorial system.",track:"none"},{title:"Conversion Copy Lead",salary:11e4,risk:37,bridge:"Keep the craft and attach it to experiments and revenue.",track:"none"},{title:"AI Content Operator",salary:98e3,risk:34,bridge:"Run the generation system and keep only the lines that survive testing.",track:"ai"}],pivot:"Stop selling drafts. Sell the offer, the customer language, and the edit that makes a line true.",project:"Build a swipe-file agent trained on winning customer quotes, then ship one campaign where you only edit and test.",weeks:{m1:["Collect 50 real customer quotes.","Mark which of your weekly drafts an agent already matches.","Write a voice guide with banned phrases.","Ship one page where you only edit."],m2:["Run an A/B test on agent vs edited copy.","Interview 5 customers.","Build the offer brief template.","Kill a content series that does not sell."],m3:["Publish the test results.","Productize a conversion sprint.","Pitch strategist or conversion-lead roles.","Keep a public portfolio of edits, not drafts."]},prompts:[{title:"Offer first",body:`Before writing copy, extract the offer, the enemy, the proof, and the one action. If any is missing, ask. Do not draft yet.

Brief:
[paste]`},{title:"Customer-language draft",body:`Write a landing page using only claims we can prove and phrases from these quotes. Mark every sentence that needs a source.

Quotes:
[paste]
Offer:
[paste]`},{title:"Ruthless edit",body:`Edit this draft. Cut hedges, abstractions, and fake urgency. Return the tighter version and a list of claims that need proof.

Draft:
[paste]`},{title:"Subject lines with a job",body:`Write 15 subject lines. Each must do one job: curiosity, specificity, or proof. No clickbait that the email cannot pay off.

Email:
[paste]`}],saas:[["Jasper",49],["Copy.ai",49],["Grammarly Business",15],["Surfer",89]],lean:[["Claude agent seat",20],["Customer quote bank",0],["Simple A/B tool",0]],claudeMd:`# CLAUDE.md — Copywriter 2027 Agent Config

You are the operating agent for a Copywriter. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 79%
- Kill window: Q1 2027
- Pivot: Stop selling drafts. Sell the offer, the customer language, and the edit that makes a line true.

## Always automate
- First-draft ads, emails, and landing pages
- Rewrite a page in three tones
- Generate subject-line batteries
- Localize and shorten existing copy
- Turn a webinar into posts and emails

## Never decide alone
- Find the offer and the enemy
- Interview customers for the real language
- Edit for truth, specificity, and nerve
- Own the campaign idea
- Protect the brand voice under pressure

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a swipe-file agent trained on winning customer quotes, then ship one campaign where you only edit and test.
`,legacyMonthly:202,leanMonthly:20,monthlySave:182},{id:"paralegal",title:"Paralegal",aliases:["legal assistant","legal clerk"],category:"Legal",salary:61010,exposure:80,window:"Q1 2027",ai:[["First-pass document review and privilege tagging","Agents already sort large productions faster than a review team."],["Draft standard letters, NDAs, and engagement docs","Template legal writing is automated."],["Summarize depositions and medical records","Chronologies are a default model task."],["Cite-check and format filings","Mechanical cite work is cheap."],["Build discovery indexes","Indexing is pattern work."],["Track deadlines from court notices","Calendar extraction is reliable enough for a first pass."]],human:[["Spot the fact that changes the theory of the case","Judgment about what matters is still human."],["Prepare a witness and read the room","People work is not a document task."],["Own the filing when the court rejects a packet","Accountability sits with the legal team."],["Translate lawyer intent into a clean record","Context and discretion still matter."],["Protect confidentiality in messy real workflows","Process discipline is a human job."]],escapes:[{title:"Legal Operations Specialist",salary:88e3,risk:38,bridge:"Run the matter workflow, vendors, and AI review stack for the firm.",track:"none"},{title:"Compliance Analyst",salary:78e3,risk:42,bridge:"Move from case files to controls, policies, and audit evidence.",track:"none"},{title:"E-Discovery Manager",salary:105e3,risk:36,bridge:"Your review skill becomes oversight of agent-assisted productions.",track:"ai"}],pivot:"Stop being the first reader of every page. Become the person who designs the review, catches the exception, and owns the record.",project:"Build a matter chronology agent with a human exception queue, and measure hours saved on one real-style file.",weeks:{m1:["List every document type you touch and the decision it supports.","Create a privilege and confidentiality checklist.","Pilot chronology generation on a closed matter.","Log every agent miss."],m2:["Add an exception queue a lawyer actually uses.","Standardize naming and Bates workflows.","Train one attorney on the new review path.","Cut one manual index."],m3:["Write the playbook.","Present time and error rates.","Apply to legal ops or e-discovery roles.","Keep a portfolio of process wins."]},prompts:[{title:"Chronology",body:`Build a dated chronology from these records. Separate fact, allegation, and inference. Flag contradictions and missing documents.

Records:
[paste]`},{title:"Privilege screen",body:`Screen these documents for privilege and confidentiality issues. Return a table: doc, issue, recommended handling. Do not give legal advice as if you were counsel.

Docs:
[paste]`},{title:"Deposition digest",body:`Summarize this transcript for the attorney: admissions, inconsistencies, exhibits to pull, and follow-up questions.

Transcript:
[paste]`},{title:"Filing checklist",body:`Turn this court notice and draft filing into a checklist: deadlines, formatting, exhibits, service, and what a clerk is likely to reject.

Notice:
[paste]`}],saas:[["Relativity",0],["Clio",89],["Westlaw",0],["Adobe Acrobat Pro",20]],lean:[["Claude agent seat",20],["Local document store",0],["Court calendar sheet",0]],claudeMd:`# CLAUDE.md — Paralegal 2027 Agent Config

You are the operating agent for a Paralegal. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 80%
- Kill window: Q1 2027
- Pivot: Stop being the first reader of every page. Become the person who designs the review, catches the exception, and owns the record.

## Always automate
- First-pass document review and privilege tagging
- Draft standard letters, NDAs, and engagement docs
- Summarize depositions and medical records
- Cite-check and format filings
- Build discovery indexes

## Never decide alone
- Spot the fact that changes the theory of the case
- Prepare a witness and read the room
- Own the filing when the court rejects a packet
- Translate lawyer intent into a clean record
- Protect confidentiality in messy real workflows

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a matter chronology agent with a human exception queue, and measure hours saved on one real-style file.
`,legacyMonthly:109,leanMonthly:20,monthlySave:89},{id:"customer-support",title:"Customer Support Specialist",aliases:["customer support","support agent","customer service","help desk"],category:"Operations",salary:42600,exposure:86,window:"Q1 2027",ai:[["Answer password, billing, and how-to tickets","Tier-1 questions are already handled by retrieval agents."],["Tag, route, and summarize inbound volume","Triage is automated."],["Draft macros and help-center articles","Knowledge-base writing is cheap."],["Translate tickets","Language is no longer a queue."],["Pull order status and policy snippets","Lookup work is a bot job."],["Score CSAT comments","Theme extraction is instant."]],human:[["Handle the angry edge case with judgment","Policy exceptions and tone still need a person."],["Spot a product bug hiding inside tickets","Support is the company's sensor."],["Save a high-value account with context","Relationship recovery is human."],["Rewrite the policy that keeps creating tickets","The durable fix is upstream."],["Coach the bot when it is confidently wrong","Someone owns the knowledge base truth."]],escapes:[{title:"Support Operations Lead",salary:78e3,risk:34,bridge:"Move from answering tickets to designing the queue, macros, and AI handoff.",track:"none"},{title:"Customer Success Manager",salary:82e3,risk:39,bridge:"Take the relationship and expansion work that bots cannot own.",track:"none"},{title:"Knowledge Manager",salary:74e3,risk:36,bridge:"Your ticket memory becomes the source of truth agents retrieve.",track:"ai"}],pivot:"Stop racing the queue. Become the person who removes the ticket, owns the exception, and trains the agent.",project:"Ship a help-center + agent handoff that resolves the top 20 intents, with a human queue for exceptions and a weekly bug report.",weeks:{m1:["Export 200 tickets and cluster intents.","Write gold answers for the top 20.","Launch a draft agent on one queue.","Log every bad handoff."],m2:["Cut handle time on the automated intents.","Create a product-bug digest from tickets.","Rewrite one policy that causes volume.","Train teammates on exception handling."],m3:["Publish deflection and CSAT numbers.","Propose a support-ops role internally.","Build a portfolio of knowledge design.","Apply to CS or support-ops openings."]},prompts:[{title:"Ticket to resolution",body:`Resolve this ticket using only the policy below. If policy does not cover it, escalate with the missing fact. Keep the reply under 120 words.

Policy:
[paste]
Ticket:
[paste]`},{title:"Macro writer",body:`Turn these 15 similar tickets into one macro and one help article. Include the edge case that must stay human.

Tickets:
[paste]`},{title:"Angry customer",body:`Draft a reply that owns the miss, states the fix, and does not over-promise. Then write the internal note.

Thread:
[paste]`},{title:"Bug digest",body:`Cluster these tickets into product bugs vs user error. Rank by frequency and revenue risk.

Tickets:
[paste]`}],saas:[["Zendesk Suite",55],["Intercom",74],["Guru",15],["Assembled",0]],lean:[["Shared inbox + help center",0],["Claude agent seat",20],["Simple CSAT form",0]],claudeMd:`# CLAUDE.md — Customer Support Specialist 2027 Agent Config

You are the operating agent for a Customer Support Specialist. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 86%
- Kill window: Q1 2027
- Pivot: Stop racing the queue. Become the person who removes the ticket, owns the exception, and trains the agent.

## Always automate
- Answer password, billing, and how-to tickets
- Tag, route, and summarize inbound volume
- Draft macros and help-center articles
- Translate tickets
- Pull order status and policy snippets

## Never decide alone
- Handle the angry edge case with judgment
- Spot a product bug hiding inside tickets
- Save a high-value account with context
- Rewrite the policy that keeps creating tickets
- Coach the bot when it is confidently wrong

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Ship a help-center + agent handoff that resolves the top 20 intents, with a human queue for exceptions and a weekly bug report.
`,legacyMonthly:144,leanMonthly:20,monthlySave:124},{id:"backend-developer",title:"Backend Developer",aliases:["backend","api developer","server engineer"],category:"Tech",salary:129770,exposure:74,window:"Q3 2027",ai:[["Generate REST/GraphQL handlers from an OpenAPI spec","Agents already emit typed servers and clients from a contract."],["Write migration scripts and seed data","Schema busywork is mechanical."],["Add logging, metrics, and health checks","Boilerplate observability is a template."],["Patch dependency CVEs with a known upgrade path","Routine upgrades are agent work with a human merge."],["Draft load-test scripts","Once the SLO exists, the script is cheap."]],human:[["Choose consistency, latency, and failure semantics","The hard part is the contract with the rest of the company."],["Debug production incidents across services","Distributed failure still needs a human model of the system."],["Protect data integrity during migrations","Someone owns the irreversible write."],["Review agent code for auth and tenancy bugs","Security mistakes hide in plausible patches."]],escapes:[{title:"Staff Backend Engineer",salary:178e3,risk:30,bridge:"Own the hardest services and the review bar for agent-written code.",track:"degree"},{title:"AI Systems Engineer",salary:168e3,risk:28,bridge:"Wrap models in reliable services, evals, and rollback.",track:"ai"},{title:"Security Engineer",salary:124910,risk:34,bridge:"Your API instincts transfer to authz and abuse cases.",track:"degree"}],pivot:"Own reliability, data integrity, and the review bar. Let agents write the handlers.",project:"Build a service agent that opens a PR with contract tests, migration notes, and a rollback plan.",weeks:{m1:["List every weekly Backend Developer task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Own reliability, data integrity, and the review bar. Let agents write the handlers.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a service agent that opens a PR with contract tests, migration notes, and a rollback plan."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Backend Developer task autopsy",body:`You are a sharp operator in Backend Developer. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Backend Developer task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Backend Developer task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Backend Developer: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Datadog",0],["LaunchDarkly",0],["PagerDuty",21]],lean:[["OpenTelemetry",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — Backend Developer 2027 Agent Config

You are the operating agent for a Backend Developer. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 74%
- Kill window: Q3 2027
- Pivot: Own reliability, data integrity, and the review bar. Let agents write the handlers.

## Always automate
- Generate REST/GraphQL handlers from an OpenAPI spec
- Write migration scripts and seed data
- Add logging, metrics, and health checks
- Patch dependency CVEs with a known upgrade path
- Draft load-test scripts

## Never decide alone
- Choose consistency, latency, and failure semantics
- Debug production incidents across services
- Protect data integrity during migrations
- Review agent code for auth and tenancy bugs

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a service agent that opens a PR with contract tests, migration notes, and a rollback plan.
`,legacyMonthly:21,leanMonthly:20,monthlySave:1},{id:"data-scientist",title:"Data Scientist",aliases:["ml scientist","machine learning scientist"],category:"Tech",salary:108020,exposure:68,window:"Q3 2027",ai:[["Clean features and run baseline models","First-pass modeling is now a notebook agent job."],["Generate EDA charts and correlation dumps","Exploration volume is cheap."],["Write model cards from experiment logs","Documentation drafts are automated."],["Tune hyperparameters inside a stated search space","Search is mechanical."],["Draft stakeholder summaries of a finished experiment","The write-up is no longer the bottleneck."]],human:[["Decide whether the question is causal or just predictive","Bad framing wastes a quarter."],["Design the experiment and the leakage checks","A high AUC can still be a lie."],["Translate model output into an operating decision","The business does not ship a ROC curve."],["Defend the model when it fails in production","Monitoring and rollback are ownership."]],escapes:[{title:"ML Engineer",salary:156e3,risk:33,bridge:"Move from notebooks to production training and eval pipelines.",track:"degree"},{title:"Decision Scientist",salary:142e3,risk:32,bridge:"Own experiments and causal reads for operators.",track:"degree"},{title:"AI Evaluation Lead",salary:15e4,risk:27,bridge:"Build the evals that decide whether a model ships.",track:"ai"}],pivot:"Stop competing on notebook speed. Own the question, the leakage check, and the production decision.",project:"Ship an eval harness that blocks a model unless it beats baseline on your real error cases.",weeks:{m1:["List every weekly Data Scientist task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Stop competing on notebook speed. Own the question, the leakage check, and the production decision.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Ship an eval harness that blocks a model unless it beats baseline on your real error cases."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Data Scientist task autopsy",body:`You are a sharp operator in Data Scientist. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Data Scientist task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Data Scientist task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Data Scientist: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["DataRobot",0],["Weights & Biases",0],["Hex",0]],lean:[["Open-source tracking",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — Data Scientist 2027 Agent Config

You are the operating agent for a Data Scientist. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 68%
- Kill window: Q3 2027
- Pivot: Stop competing on notebook speed. Own the question, the leakage check, and the production decision.

## Always automate
- Clean features and run baseline models
- Generate EDA charts and correlation dumps
- Write model cards from experiment logs
- Tune hyperparameters inside a stated search space
- Draft stakeholder summaries of a finished experiment

## Never decide alone
- Decide whether the question is causal or just predictive
- Design the experiment and the leakage checks
- Translate model output into an operating decision
- Defend the model when it fails in production

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Ship an eval harness that blocks a model unless it beats baseline on your real error cases.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"qa-engineer",title:"QA Engineer",aliases:["qa tester","test engineer","quality assurance"],category:"Tech",salary:101800,exposure:80,window:"Q2 2027",ai:[["Write regression cases from a ticket","Test generation is a default agent step."],["Click through happy-path UI flows","Scripted exploration is cheap."],["File bugs with steps and screenshots","Report formatting is automated."],["Update selectors after a UI change","Maintenance is mechanical."],["Generate test data","Fixtures are a prompt."]],human:[["Decide what risk is worth testing","Coverage without a risk model is theater."],["Explore the weird path a script would never invent","Exploratory testing is still human."],["Reproduce the bug that only happens in production","Context and patience still win."],["Hold the release when quality is a story, not a green check","Someone owns the no."]],escapes:[{title:"Quality Engineer, Automation",salary:118e3,risk:38,bridge:"Own the test architecture agents execute.",track:"ai"},{title:"SDET",salary:132e3,risk:35,bridge:"Write the harness, not the hundredth click script.",track:"degree"},{title:"Release Manager",salary:11e4,risk:40,bridge:"Own the go/no-go with evidence.",track:"none"}],pivot:"Stop being the human click-script. Become the person who defines risk and the release bar.",project:"Build a risk-based test agent that generates cases from tickets and blocks release on your critical paths.",weeks:{m1:["List every weekly QA Engineer task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Stop being the human click-script. Become the person who defines risk and the release bar.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a risk-based test agent that generates cases from tickets and blocks release on your critical paths."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"QA Engineer task autopsy",body:`You are a sharp operator in QA Engineer. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this QA Engineer task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a QA Engineer task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a QA Engineer: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["BrowserStack",39],["TestRail",38],["Cypress Cloud",0]],lean:[["Playwright",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — QA Engineer 2027 Agent Config

You are the operating agent for a QA Engineer. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 80%
- Kill window: Q2 2027
- Pivot: Stop being the human click-script. Become the person who defines risk and the release bar.

## Always automate
- Write regression cases from a ticket
- Click through happy-path UI flows
- File bugs with steps and screenshots
- Update selectors after a UI change
- Generate test data

## Never decide alone
- Decide what risk is worth testing
- Explore the weird path a script would never invent
- Reproduce the bug that only happens in production
- Hold the release when quality is a story, not a green check

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a risk-based test agent that generates cases from tickets and blocks release on your critical paths.
`,legacyMonthly:77,leanMonthly:20,monthlySave:57},{id:"devops-engineer",title:"DevOps Engineer",aliases:["sre","site reliability","platform engineer"],category:"Tech",salary:129e3,exposure:56,window:"Q4 2027",ai:[["Write Terraform and CI YAML from a stated pattern","Infra boilerplate is now generated."],["Draft runbooks from incident history","Documentation is cheap."],["Triage noisy alerts","First-pass alert grouping is automated."],["Rotate routine credentials and open the PR","Chore work is scriptable."],["Summarize a deploy diff","Release notes write themselves."]],human:[["Design the failure domain and the rollback","Architecture is the job."],["Lead the incident when automation makes it worse","Someone takes command."],["Set SLOs the business will actually fund","Reliability is a negotiation."],["Review agent infra changes for blast radius","A plausible Terraform diff can still take down prod."]],escapes:[{title:"Staff SRE",salary:175e3,risk:29,bridge:"Own reliability strategy, not ticketed toil.",track:"degree"},{title:"Platform Engineer",salary:168e3,risk:31,bridge:"Build the paved road agents and developers share.",track:"ai"},{title:"Security Engineer",salary:124910,risk:34,bridge:"Infra skill transfers to hardening and detection.",track:"degree"}],pivot:"Automate the toil, then own the paved road and the incident.",project:"Build a deploy agent that proposes infra changes with a blast-radius note and a tested rollback.",weeks:{m1:["List every weekly DevOps Engineer task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Automate the toil, then own the paved road and the incident.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a deploy agent that proposes infra changes with a blast-radius note and a tested rollback."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"DevOps Engineer task autopsy",body:`You are a sharp operator in DevOps Engineer. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this DevOps Engineer task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a DevOps Engineer task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a DevOps Engineer: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Datadog",0],["PagerDuty",21],["Terraform Cloud",0]],lean:[["GitHub Actions",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — DevOps Engineer 2027 Agent Config

You are the operating agent for a DevOps Engineer. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 56%
- Kill window: Q4 2027
- Pivot: Automate the toil, then own the paved road and the incident.

## Always automate
- Write Terraform and CI YAML from a stated pattern
- Draft runbooks from incident history
- Triage noisy alerts
- Rotate routine credentials and open the PR
- Summarize a deploy diff

## Never decide alone
- Design the failure domain and the rollback
- Lead the incident when automation makes it worse
- Set SLOs the business will actually fund
- Review agent infra changes for blast radius

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a deploy agent that proposes infra changes with a blast-radius note and a tested rollback.
`,legacyMonthly:21,leanMonthly:20,monthlySave:1},{id:"cybersecurity-analyst",title:"Cybersecurity Analyst",aliases:["security analyst","soc analyst","infosec"],category:"Tech",salary:120360,exposure:41,window:"2028",ai:[["Triage commodity phishing alerts","Known patterns are already classified by models."],["Enrich IOCs from public feeds","Lookup work is automated."],["Draft incident tickets","Write-ups of known alert types are cheap."],["Scan configs against a baseline","Compliance checks are mechanical."],["Summarize a vulnerability advisory","First-pass impact notes are instant."]],human:[["Hunt the attacker who does not match the signature","Novel intrusion is still a human craft."],["Decide containment when evidence is incomplete","Response is judgment under pressure."],["Explain risk to executives without theater","Trust is the deliverable."],["Review AI-generated code and agent permissions","The new attack surface is the agent itself."]],escapes:[{title:"Detection Engineer",salary:145e3,risk:28,bridge:"Write the detections and evals agents cannot invent alone.",track:"ai"},{title:"Security Engineer",salary:124910,risk:34,bridge:"Move from alert queues to system design.",track:"degree"},{title:"Incident Response Lead",salary:152e3,risk:26,bridge:"Own the call when the breach is real.",track:"degree"}],pivot:"Let agents clear the noise. You hunt, contain, and secure the agents themselves.",project:"Build a detection + agent-permission review pack for one real attack path in your environment.",weeks:{m1:["List every weekly Cybersecurity Analyst task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Let agents clear the noise. You hunt, contain, and secure the agents themselves.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a detection + agent-permission review pack for one real attack path in your environment."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Cybersecurity Analyst task autopsy",body:`You are a sharp operator in Cybersecurity Analyst. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Cybersecurity Analyst task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Cybersecurity Analyst task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Cybersecurity Analyst: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Splunk",0],["CrowdStrike",0],["Recorded Future",0]],lean:[["Open detection rules",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — Cybersecurity Analyst 2027 Agent Config

You are the operating agent for a Cybersecurity Analyst. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 41%
- Kill window: 2028
- Pivot: Let agents clear the noise. You hunt, contain, and secure the agents themselves.

## Always automate
- Triage commodity phishing alerts
- Enrich IOCs from public feeds
- Draft incident tickets
- Scan configs against a baseline
- Summarize a vulnerability advisory

## Never decide alone
- Hunt the attacker who does not match the signature
- Decide containment when evidence is incomplete
- Explain risk to executives without theater
- Review AI-generated code and agent permissions

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a detection + agent-permission review pack for one real attack path in your environment.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"ux-designer",title:"UX Designer",aliases:["product designer","ui ux","interaction designer"],category:"Design",salary:98500,exposure:47,window:"Q4 2027",ai:[["Generate wireframe variants from a brief","Layout exploration is cheap."],["Write UX copy for standard states","Microcopy drafts are automated."],["Turn notes into a research summary","Synthesis of transcripts is fast."],["Produce clickable prototype screens","Prototype assembly is no longer the bottleneck."],["Audit a flow against a heuristic checklist","First-pass audits are mechanical."]],human:[["Frame the problem before any screen exists","Bad framing produces beautiful wrong UI."],["Watch a real user fail","Observation still beats generated personas."],["Make the information architecture call","Structure is strategy."],["Defend simplicity against stakeholder clutter","Taste and courage still matter."]],escapes:[{title:"Product Designer",salary:128e3,risk:36,bridge:"Own the problem, the flow, and the shipped outcome.",track:"none"},{title:"Design Engineer",salary:145e3,risk:33,bridge:"Ship the interface, not only the mock.",track:"ai"},{title:"UX Researcher",salary:118e3,risk:34,bridge:"Your observation skill becomes the scarce input.",track:"degree"}],pivot:"Stop producing screens as the deliverable. Own the problem, the research, and the shipped flow.",project:"Run a 2-week study, then ship a redesigned flow with an agent producing variants you art-direct.",weeks:{m1:["List every weekly UX Designer task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Stop producing screens as the deliverable. Own the problem, the research, and the shipped flow.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Run a 2-week study, then ship a redesigned flow with an agent producing variants you art-direct."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"UX Designer task autopsy",body:`You are a sharp operator in UX Designer. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this UX Designer task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a UX Designer task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a UX Designer: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Maze",99],["Dovetail",0],["Figma Org",0]],lean:[["Figma free + recordings",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — UX Designer 2027 Agent Config

You are the operating agent for a UX Designer. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 47%
- Kill window: Q4 2027
- Pivot: Stop producing screens as the deliverable. Own the problem, the research, and the shipped flow.

## Always automate
- Generate wireframe variants from a brief
- Write UX copy for standard states
- Turn notes into a research summary
- Produce clickable prototype screens
- Audit a flow against a heuristic checklist

## Never decide alone
- Frame the problem before any screen exists
- Watch a real user fail
- Make the information architecture call
- Defend simplicity against stakeholder clutter

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Run a 2-week study, then ship a redesigned flow with an agent producing variants you art-direct.
`,legacyMonthly:99,leanMonthly:20,monthlySave:79},{id:"web-designer",title:"Web Designer",aliases:["website designer"],category:"Design",salary:86e3,exposure:71,window:"Q2 2027",ai:[["Assemble marketing pages from a section library","Page building is template work."],["Generate responsive variants","Breakpoints are cheap."],["Swap imagery and colorways","Production changes are automated."],["Write first-pass page copy","Drafts arrive instantly."],["Export assets and handoff specs","Mechanical delivery is done."]],human:[["Set the art direction of the site","A template site is not a brand."],["Design the conversion path","Layout is a business decision."],["Protect performance and accessibility","Pretty pages still fail Core Web Vitals."],["Own the final visual QA","Someone has to see the page like a customer."]],escapes:[{title:"Brand Designer",salary:82e3,risk:38,bridge:"Move from page production to the visual system.",track:"none"},{title:"Design Engineer",salary:145e3,risk:33,bridge:"Build the site yourself with agent help.",track:"ai"},{title:"CRO Designer",salary:98e3,risk:40,bridge:"Attach design to experiments and revenue.",track:"none"}],pivot:"Sell direction and conversion, not page assembly.",project:"Ship a site system where agents assemble pages and you approve art direction and conversion.",weeks:{m1:["List every weekly Web Designer task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Sell direction and conversion, not page assembly.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Ship a site system where agents assemble pages and you approve art direction and conversion."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Web Designer task autopsy",body:`You are a sharp operator in Web Designer. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Web Designer task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Web Designer task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Web Designer: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Webflow",29],["Relume",0],["Adobe CC",60]],lean:[["Static site + tokens",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — Web Designer 2027 Agent Config

You are the operating agent for a Web Designer. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 71%
- Kill window: Q2 2027
- Pivot: Sell direction and conversion, not page assembly.

## Always automate
- Assemble marketing pages from a section library
- Generate responsive variants
- Swap imagery and colorways
- Write first-pass page copy
- Export assets and handoff specs

## Never decide alone
- Set the art direction of the site
- Design the conversion path
- Protect performance and accessibility
- Own the final visual QA

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Ship a site system where agents assemble pages and you approve art direction and conversion.
`,legacyMonthly:89,leanMonthly:20,monthlySave:69},{id:"content-writer",title:"Content Writer",aliases:["blog writer","seo writer"],category:"Marketing",salary:72e3,exposure:82,window:"Q1 2027",ai:[["Draft blog posts from an outline","Long-form first drafts are cheap."],["Rewrite for SEO entities","Optimization passes are automated."],["Summarize sources into a brief","Research compression is instant."],["Generate headline variants","Volume is free."],["Repurpose a post into social snippets","Adaptation is mechanical."]],human:[["Report something that is actually new","Original reporting still wins."],["Interview a source","Access and trust are human."],["Edit for argument and truth","A fluent draft can still be empty."],["Own the editorial calendar","What to publish is strategy."]],escapes:[{title:"Content Strategist",salary:92e3,risk:41,bridge:"Own the editorial system and the business goal.",track:"none"},{title:"Journalist / Reporter",salary:7e4,risk:45,bridge:"Move toward original reporting.",track:"none"},{title:"AI Content Operator",salary:98e3,risk:34,bridge:"Run the draft pipeline and keep the edit.",track:"ai"}],pivot:"Stop competing with draft speed. Own reporting, editing, and the editorial bet.",project:"Publish a 4-piece series where agents draft from your interviews and you own reporting and the final edit.",weeks:{m1:["List every weekly Content Writer task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Stop competing with draft speed. Own reporting, editing, and the editorial bet.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Publish a 4-piece series where agents draft from your interviews and you own reporting and the final edit."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Content Writer task autopsy",body:`You are a sharp operator in Content Writer. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Content Writer task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Content Writer task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Content Writer: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Clearscope",170],["Jasper",49],["Surfer",89]],lean:[["Claude agent seat",20],["Interview notes bank",0]],claudeMd:`# CLAUDE.md — Content Writer 2027 Agent Config

You are the operating agent for a Content Writer. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 82%
- Kill window: Q1 2027
- Pivot: Stop competing with draft speed. Own reporting, editing, and the editorial bet.

## Always automate
- Draft blog posts from an outline
- Rewrite for SEO entities
- Summarize sources into a brief
- Generate headline variants
- Repurpose a post into social snippets

## Never decide alone
- Report something that is actually new
- Interview a source
- Edit for argument and truth
- Own the editorial calendar

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Publish a 4-piece series where agents draft from your interviews and you own reporting and the final edit.
`,legacyMonthly:308,leanMonthly:20,monthlySave:288},{id:"social-media-manager",title:"Social Media Manager",aliases:["social media","community manager"],category:"Marketing",salary:68e3,exposure:73,window:"Q2 2027",ai:[["Draft daily posts from a content calendar","Caption volume is automated."],["Resize and schedule assets","Production and scheduling are cheap."],["Reply to routine comments","FAQ replies are bot work."],["Pull weekly performance summaries","Reporting is instant."],["Generate hashtag and hook variants","Testing volume is free."]],human:[["Choose the cultural moment worth joining","Timing and taste are the job."],["Handle a public complaint in brand voice","Crisis tone is human."],["Build relationships with creators and customers","Community is not a queue."],["Kill a format that is getting reach and losing trust","Judgment beats vanity metrics."]],escapes:[{title:"Community Lead",salary:88e3,risk:36,bridge:"Own relationships, not the posting treadmill.",track:"none"},{title:"Content Strategist",salary:92e3,risk:41,bridge:"Move upstream to the editorial bet.",track:"none"},{title:"Social Creative Director",salary:105e3,risk:33,bridge:"Direct the system and the taste.",track:"ai"}],pivot:"Automate the calendar. Keep the taste, the community, and the crisis reply.",project:"Build a social agent that drafts a week of posts from your calendar, with a human approval and crisis path.",weeks:{m1:["List every weekly Social Media Manager task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Automate the calendar. Keep the taste, the community, and the crisis reply.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a social agent that drafts a week of posts from your calendar, with a human approval and crisis path."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Social Media Manager task autopsy",body:`You are a sharp operator in Social Media Manager. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Social Media Manager task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Social Media Manager task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Social Media Manager: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Sprout Social",249],["Hootsuite",99],["Later",25]],lean:[["Native schedulers",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — Social Media Manager 2027 Agent Config

You are the operating agent for a Social Media Manager. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 73%
- Kill window: Q2 2027
- Pivot: Automate the calendar. Keep the taste, the community, and the crisis reply.

## Always automate
- Draft daily posts from a content calendar
- Resize and schedule assets
- Reply to routine comments
- Pull weekly performance summaries
- Generate hashtag and hook variants

## Never decide alone
- Choose the cultural moment worth joining
- Handle a public complaint in brand voice
- Build relationships with creators and customers
- Kill a format that is getting reach and losing trust

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a social agent that drafts a week of posts from your calendar, with a human approval and crisis path.
`,legacyMonthly:373,leanMonthly:20,monthlySave:353},{id:"seo-specialist",title:"SEO Specialist",aliases:["seo","search specialist"],category:"Marketing",salary:71e3,exposure:77,window:"Q2 2027",ai:[["Cluster keywords and draft outlines","Research scaffolding is automated."],["Write meta titles and descriptions","Mechanical SEO is done."],["Audit titles, headers, and internal links","Checklist audits are cheap."],["Summarize ranking changes","Reporting is instant."],["Generate FAQ schema drafts","Markup is a template."]],human:[["Decide which queries the business should own","SEO without a commercial bet is busywork."],["Earn links and partnerships","Relationships still move authority."],["Diagnose a traffic drop that is not a content problem","Technical and brand causes need judgment."],["Protect the site from thin generated pages","Someone has to refuse sludge."]],escapes:[{title:"Growth Lead",salary:13e4,risk:38,bridge:"Tie search to pipeline, not rankings.",track:"none"},{title:"Technical SEO Engineer",salary:12e4,risk:35,bridge:"Own crawl, index, and site architecture.",track:"ai"},{title:"Content Strategist",salary:92e3,risk:41,bridge:"Own the editorial bet behind the queries.",track:"none"}],pivot:"Stop producing keyword pages. Own the commercial query set and the technical system.",project:"Ship a query-to-pipeline map and an agent that drafts only pages tied to a named offer.",weeks:{m1:["List every weekly SEO Specialist task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Stop producing keyword pages. Own the commercial query set and the technical system.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Ship a query-to-pipeline map and an agent that drafts only pages tied to a named offer."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"SEO Specialist task autopsy",body:`You are a sharp operator in SEO Specialist. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this SEO Specialist task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a SEO Specialist task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a SEO Specialist: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Ahrefs",129],["Semrush",140],["Surfer",89]],lean:[["Search Console",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — SEO Specialist 2027 Agent Config

You are the operating agent for a SEO Specialist. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 77%
- Kill window: Q2 2027
- Pivot: Stop producing keyword pages. Own the commercial query set and the technical system.

## Always automate
- Cluster keywords and draft outlines
- Write meta titles and descriptions
- Audit titles, headers, and internal links
- Summarize ranking changes
- Generate FAQ schema drafts

## Never decide alone
- Decide which queries the business should own
- Earn links and partnerships
- Diagnose a traffic drop that is not a content problem
- Protect the site from thin generated pages

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Ship a query-to-pipeline map and an agent that drafts only pages tied to a named offer.
`,legacyMonthly:358,leanMonthly:20,monthlySave:338},{id:"marketing-manager",title:"Marketing Manager",aliases:["growth manager","brand manager"],category:"Marketing",salary:140040,exposure:57,window:"Q4 2027",ai:[["Draft campaign briefs and recaps","Document production is cheap."],["Build weekly performance decks","Reporting is automated."],["Generate ad variants","Creative volume is free."],["Summarize competitor launches","Monitoring is instant."],["Write first-pass lifecycle emails","Drafts are no longer the bottleneck."]],human:[["Pick the audience and the offer","Strategy is the scarce work."],["Allocate budget when channels disagree","The call is yours."],["Align sales, product, and creative","Coordination is the job."],["Kill a campaign that looks busy and does nothing","Judgment beats activity."]],escapes:[{title:"Growth Lead",salary:145e3,risk:34,bridge:"Own experiments and revenue, not channel theater.",track:"none"},{title:"Product Marketing Lead",salary:14e4,risk:36,bridge:"Attach positioning to launches.",track:"degree"},{title:"AI Marketing Operator",salary:125e3,risk:32,bridge:"Run the generation and testing system.",track:"ai"}],pivot:"Let agents produce the assets. You own the offer, the budget, and the kill decision.",project:"Run one campaign where agents draft assets and you publish a decision memo on spend and results.",weeks:{m1:["List every weekly Marketing Manager task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Let agents produce the assets. You own the offer, the budget, and the kill decision.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Run one campaign where agents draft assets and you publish a decision memo on spend and results."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Marketing Manager task autopsy",body:`You are a sharp operator in Marketing Manager. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Marketing Manager task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Marketing Manager task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Marketing Manager: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["HubSpot",90],["Marketo",0],["Canva Teams",15]],lean:[["Claude agent seat",20],["Simple CRM",0]],claudeMd:`# CLAUDE.md — Marketing Manager 2027 Agent Config

You are the operating agent for a Marketing Manager. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 57%
- Kill window: Q4 2027
- Pivot: Let agents produce the assets. You own the offer, the budget, and the kill decision.

## Always automate
- Draft campaign briefs and recaps
- Build weekly performance decks
- Generate ad variants
- Summarize competitor launches
- Write first-pass lifecycle emails

## Never decide alone
- Pick the audience and the offer
- Allocate budget when channels disagree
- Align sales, product, and creative
- Kill a campaign that looks busy and does nothing

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Run one campaign where agents draft assets and you publish a decision memo on spend and results.
`,legacyMonthly:105,leanMonthly:20,monthlySave:85},{id:"journalist",title:"Journalist",aliases:["reporter","news writer"],category:"Media",salary:57500,exposure:63,window:"Q3 2027",ai:[["Transcribe and summarize interviews","Notes are instant."],["Draft a recap from a press release","Commodity news is automated."],["Generate headline options","Volume is free."],["Pull background from public records","First-pass research is cheap."],["Rewrite a story for another desk","Adaptation is mechanical."]],human:[["Find the story nobody handed you","Reporting starts with curiosity and access."],["Earn a source's trust","People talk to people."],["Verify the claim that sounds too clean","Skepticism is the craft."],["Write the sentence that makes the stakes clear","Voice and judgment still matter."]],escapes:[{title:"Investigative Reporter",salary:78e3,risk:38,bridge:"Move toward original, verified work.",track:"none"},{title:"Newsletter Editor",salary:9e4,risk:40,bridge:"Own a beat and a direct audience.",track:"none"},{title:"Research Editor",salary:85e3,risk:36,bridge:"Your verification skill becomes the desk standard.",track:"ai"}],pivot:"Stop rewriting the press release. Own the source, the verification, and the story.",project:"Publish one reported piece with a public verification log and an agent that only handles transcripts and timelines.",weeks:{m1:["List every weekly Journalist task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Stop rewriting the press release. Own the source, the verification, and the story.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Publish one reported piece with a public verification log and an agent that only handles transcripts and timelines."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Journalist task autopsy",body:`You are a sharp operator in Journalist. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Journalist task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Journalist task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Journalist: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Otter",17],["LexisNexis",0],["Descript",24]],lean:[["Local transcription",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — Journalist 2027 Agent Config

You are the operating agent for a Journalist. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 63%
- Kill window: Q3 2027
- Pivot: Stop rewriting the press release. Own the source, the verification, and the story.

## Always automate
- Transcribe and summarize interviews
- Draft a recap from a press release
- Generate headline options
- Pull background from public records
- Rewrite a story for another desk

## Never decide alone
- Find the story nobody handed you
- Earn a source's trust
- Verify the claim that sounds too clean
- Write the sentence that makes the stakes clear

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Publish one reported piece with a public verification log and an agent that only handles transcripts and timelines.
`,legacyMonthly:41,leanMonthly:20,monthlySave:21},{id:"video-editor",title:"Video Editor",aliases:["editor","film editor"],category:"Media",salary:66500,exposure:61,window:"Q3 2027",ai:[["Assemble a rough cut from a transcript","Stringouts are automated."],["Remove silences and filler","Cleanup is cheap."],["Generate captions and chapters","Accessibility drafts are instant."],["Resize for every platform","Versioning is mechanical."],["Suggest B-roll from a library","Search and placement are fast."]],human:[["Find the story in the footage","Editing is judgment about what to leave out."],["Set rhythm, joke timing, and emotion","Taste is the craft."],["Direct the pickup that saves the scene","Someone has to know what is missing."],["Own the final color and sound pass on the hero cut","The last 10% is still human."]],escapes:[{title:"Post Producer",salary:95e3,risk:38,bridge:"Own the pipeline, not only the timeline.",track:"none"},{title:"Motion Designer",salary:99700,risk:42,bridge:"Move toward designed sequences.",track:"none"},{title:"AI Video Operator",salary:9e4,risk:34,bridge:"Run the rough-cut system and keep the final cut.",track:"ai"}],pivot:"Let agents build the stringout. You own story, rhythm, and the final cut.",project:"Edit one piece where the agent delivers the rough cut and you publish a before/after of the decisions you made.",weeks:{m1:["List every weekly Video Editor task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Let agents build the stringout. You own story, rhythm, and the final cut.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Edit one piece where the agent delivers the rough cut and you publish a before/after of the decisions you made."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Video Editor task autopsy",body:`You are a sharp operator in Video Editor. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Video Editor task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Video Editor task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Video Editor: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Adobe Premiere",23],["Frame.io",15],["Descript",24]],lean:[["DaVinci Resolve",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — Video Editor 2027 Agent Config

You are the operating agent for a Video Editor. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 61%
- Kill window: Q3 2027
- Pivot: Let agents build the stringout. You own story, rhythm, and the final cut.

## Always automate
- Assemble a rough cut from a transcript
- Remove silences and filler
- Generate captions and chapters
- Resize for every platform
- Suggest B-roll from a library

## Never decide alone
- Find the story in the footage
- Set rhythm, joke timing, and emotion
- Direct the pickup that saves the scene
- Own the final color and sound pass on the hero cut

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Edit one piece where the agent delivers the rough cut and you publish a before/after of the decisions you made.
`,legacyMonthly:62,leanMonthly:20,monthlySave:42},{id:"translator",title:"Translator",aliases:["interpreter","localization specialist"],category:"Media",salary:57300,exposure:84,window:"Q1 2027",ai:[["Translate standard business documents","Fluent first-pass translation is cheap."],["Localize UI strings","String conversion is automated."],["Generate subtitle drafts","Timing and text drafts are fast."],["Align terminology lists","Glossary matching is mechanical."],["Back-translate for a consistency check","QA drafts are instant."]],human:[["Catch the cultural miss a fluent sentence can still make","Meaning is not word match."],["Translate legal, medical, or literary stakes","High-risk domains need a accountable human."],["Own terminology for a brand or product","Consistency is editorial."],["Negotiate meaning with the author","Intent is not always on the page."]],escapes:[{title:"Localization Manager",salary:98e3,risk:36,bridge:"Own the workflow, vendors, and quality bar.",track:"none"},{title:"Computational Linguist",salary:13e4,risk:32,bridge:"Move toward language systems and evals.",track:"degree"},{title:"Editor / Transcreator",salary:75e3,risk:40,bridge:"Keep the craft on high-stakes copy.",track:"none"}],pivot:"Stop selling raw translation volume. Sell review, terminology, and high-stakes meaning.",project:"Build a glossary-locked translation agent with a human review queue for high-risk strings.",weeks:{m1:["List every weekly Translator task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Stop selling raw translation volume. Sell review, terminology, and high-stakes meaning.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a glossary-locked translation agent with a human review queue for high-risk strings."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Translator task autopsy",body:`You are a sharp operator in Translator. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Translator task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Translator task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Translator: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["memoQ",0],["Smartling",0],["DeepL Pro",30]],lean:[["Claude agent seat",20],["Local glossary",0]],claudeMd:`# CLAUDE.md — Translator 2027 Agent Config

You are the operating agent for a Translator. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 84%
- Kill window: Q1 2027
- Pivot: Stop selling raw translation volume. Sell review, terminology, and high-stakes meaning.

## Always automate
- Translate standard business documents
- Localize UI strings
- Generate subtitle drafts
- Align terminology lists
- Back-translate for a consistency check

## Never decide alone
- Catch the cultural miss a fluent sentence can still make
- Translate legal, medical, or literary stakes
- Own terminology for a brand or product
- Negotiate meaning with the author

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a glossary-locked translation agent with a human review queue for high-risk strings.
`,legacyMonthly:30,leanMonthly:20,monthlySave:10},{id:"accountant",title:"Accountant",aliases:["staff accountant","cpa"],category:"Finance",salary:79880,exposure:76,window:"Q2 2027",ai:[["Code routine transactions","Categorization is largely automated."],["Reconcile bank feeds","Matching is mechanical."],["Prepare standard journal entries","Recurring entries are templates."],["Draft flux commentary","First-pass explanations are cheap."],["Assemble the close checklist status","Status chasing is bot work."]],human:[["Judge the unusual transaction","Accounting judgment lives in the exception."],["Defend the close to auditors","Someone signs the representation."],["Explain the number to an operator","The conversation is the job."],["Design the control that prevents the next miss","Process ownership is human."]],escapes:[{title:"Accounting Manager",salary:105e3,risk:40,bridge:"Move from entries to close ownership and controls.",track:"degree"},{title:"FP&A Business Partner",salary:128e3,risk:36,bridge:"Take the numbers into operating decisions.",track:"degree"},{title:"Finance Systems Analyst",salary:115e3,risk:34,bridge:"Own the ledger automation agents depend on.",track:"ai"}],pivot:"Automate the close chores. Keep judgment, controls, and the auditor conversation.",project:"Build a close agent that proposes entries and flux notes, with an exception queue you own.",weeks:{m1:["List every weekly Accountant task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Automate the close chores. Keep judgment, controls, and the auditor conversation.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a close agent that proposes entries and flux notes, with an exception queue you own."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Accountant task autopsy",body:`You are a sharp operator in Accountant. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Accountant task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Accountant task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Accountant: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["QuickBooks Advanced",0],["BlackLine",0],["FloQast",0]],lean:[["Ledger exports",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — Accountant 2027 Agent Config

You are the operating agent for a Accountant. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 76%
- Kill window: Q2 2027
- Pivot: Automate the close chores. Keep judgment, controls, and the auditor conversation.

## Always automate
- Code routine transactions
- Reconcile bank feeds
- Prepare standard journal entries
- Draft flux commentary
- Assemble the close checklist status

## Never decide alone
- Judge the unusual transaction
- Defend the close to auditors
- Explain the number to an operator
- Design the control that prevents the next miss

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a close agent that proposes entries and flux notes, with an exception queue you own.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"bookkeeper",title:"Bookkeeper",aliases:["book keeping","accounts clerk"],category:"Finance",salary:47240,exposure:87,window:"Q1 2027",ai:[["Categorize bank transactions","This is already software work."],["Match receipts to charges","OCR plus matching is cheap."],["Send invoice reminders","Collections nudges are automated."],["Prepare a monthly P&L draft","Standard reports write themselves."],["Chase missing documents","Follow-up sequences are bot work."]],human:[["Resolve the transaction that does not fit the rules","Exceptions are the remaining job."],["Talk to the owner about cash","Trust and context matter."],["Catch fraud-looking patterns","A person still notices the weird vendor."],["Set up the chart of accounts correctly","A bad structure poisons every later report."]],escapes:[{title:"Staff Accountant",salary:7e4,risk:48,bridge:"Move up into close and judgment work.",track:"none"},{title:"Bookkeeping Firm Operator",salary:85e3,risk:40,bridge:"Run a small firm on an AI stack.",track:"none"},{title:"Finance Operations Specialist",salary:78e3,risk:42,bridge:"Own AP/AR systems and controls.",track:"ai"}],pivot:"Stop competing with bank-feed software. Own exceptions, setup, and the client conversation.",project:"Run a month of books where an agent categorizes and you only clear exceptions and advise the owner.",weeks:{m1:["List every weekly Bookkeeper task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Stop competing with bank-feed software. Own exceptions, setup, and the client conversation.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Run a month of books where an agent categorizes and you only clear exceptions and advise the owner."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Bookkeeper task autopsy",body:`You are a sharp operator in Bookkeeper. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Bookkeeper task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Bookkeeper task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Bookkeeper: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["QuickBooks",30],["Dext",0],["Bill.com",45]],lean:[["Bank feeds + rules",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — Bookkeeper 2027 Agent Config

You are the operating agent for a Bookkeeper. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 87%
- Kill window: Q1 2027
- Pivot: Stop competing with bank-feed software. Own exceptions, setup, and the client conversation.

## Always automate
- Categorize bank transactions
- Match receipts to charges
- Send invoice reminders
- Prepare a monthly P&L draft
- Chase missing documents

## Never decide alone
- Resolve the transaction that does not fit the rules
- Talk to the owner about cash
- Catch fraud-looking patterns
- Set up the chart of accounts correctly

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Run a month of books where an agent categorizes and you only clear exceptions and advise the owner.
`,legacyMonthly:75,leanMonthly:20,monthlySave:55},{id:"tax-preparer",title:"Tax Preparer",aliases:["tax accountant","tax associate"],category:"Finance",salary:49200,exposure:83,window:"Q1 2027",ai:[["Extract figures from standard forms","OCR plus mapping is cheap."],["Prepare a simple individual return draft","Commodity returns are automated."],["Check for missing schedules","Checklist work is mechanical."],["Draft client document requests","Follow-up is bot work."],["Summarize year-over-year changes","Comparison notes are instant."]],human:[["Handle the messy return with judgment","Edge cases and elections still need a person."],["Explain the outcome to a worried client","The conversation is the product."],["Spot the position that will not survive review","Risk sense is human."],["Sign off under professional responsibility","Accountability does not transfer to a model."]],escapes:[{title:"Tax Accountant",salary:78e3,risk:46,bridge:"Move into complex returns and planning.",track:"degree"},{title:"Tax Advisor",salary:82e3,risk:42,bridge:"Own advice, not data entry.",track:"none"},{title:"Tax Operations Lead",salary:9e4,risk:38,bridge:"Run the season workflow and AI review stack.",track:"ai"}],pivot:"Let software draft the simple return. You own complexity, advice, and the signature.",project:"Build a document-intake agent that prepares a workpaper and flags elections for your review.",weeks:{m1:["List every weekly Tax Preparer task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Let software draft the simple return. You own complexity, advice, and the signature.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a document-intake agent that prepares a workpaper and flags elections for your review."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Tax Preparer task autopsy",body:`You are a sharp operator in Tax Preparer. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Tax Preparer task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Tax Preparer task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Tax Preparer: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Drake",0],["Lacerte",0],["Canopy",0]],lean:[["Claude agent seat",20],["Client portal sheet",0]],claudeMd:`# CLAUDE.md — Tax Preparer 2027 Agent Config

You are the operating agent for a Tax Preparer. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 83%
- Kill window: Q1 2027
- Pivot: Let software draft the simple return. You own complexity, advice, and the signature.

## Always automate
- Extract figures from standard forms
- Prepare a simple individual return draft
- Check for missing schedules
- Draft client document requests
- Summarize year-over-year changes

## Never decide alone
- Handle the messy return with judgment
- Explain the outcome to a worried client
- Spot the position that will not survive review
- Sign off under professional responsibility

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a document-intake agent that prepares a workpaper and flags elections for your review.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"investment-analyst",title:"Investment Analyst",aliases:["equity analyst","research associate"],category:"Finance",salary:99890,exposure:62,window:"Q3 2027",ai:[["Pull filings and build a comps table","Data gathering is cheap."],["Summarize an earnings call","Transcript compression is instant."],["Update a model with new actuals","Mechanical model rolls are automated."],["Draft a first-pass company note","The template note writes itself."],["Screen a universe on stated factors","Screens are queries."]],human:[["Decide what the market is missing","Insight is not a summary."],["Pressure-test management claims","Skepticism is the job."],["Size the position and the downside","Risk is a decision."],["Write the memo someone will bet on","The deliverable is conviction with evidence."]],escapes:[{title:"Equity Research Associate",salary:12e4,risk:40,bridge:"Keep the craft and raise the bar on original work.",track:"degree"},{title:"Portfolio Analyst",salary:135e3,risk:36,bridge:"Move closer to the decision and the risk.",track:"degree"},{title:"AI Research Operator",salary:125e3,risk:33,bridge:"Run the filing and model pipeline, keep the thesis.",track:"ai"}],pivot:"Automate the pull and the update. Own the thesis, the skepticism, and the memo.",project:"Publish one investment memo where agents handle filings and models, and you own the variant view.",weeks:{m1:["List every weekly Investment Analyst task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Automate the pull and the update. Own the thesis, the skepticism, and the memo.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Publish one investment memo where agents handle filings and models, and you own the variant view."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Investment Analyst task autopsy",body:`You are a sharp operator in Investment Analyst. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Investment Analyst task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Investment Analyst task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Investment Analyst: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["FactSet",0],["Capital IQ",0],["AlphaSense",0]],lean:[["EDGAR + sheets",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — Investment Analyst 2027 Agent Config

You are the operating agent for a Investment Analyst. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 62%
- Kill window: Q3 2027
- Pivot: Automate the pull and the update. Own the thesis, the skepticism, and the memo.

## Always automate
- Pull filings and build a comps table
- Summarize an earnings call
- Update a model with new actuals
- Draft a first-pass company note
- Screen a universe on stated factors

## Never decide alone
- Decide what the market is missing
- Pressure-test management claims
- Size the position and the downside
- Write the memo someone will bet on

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Publish one investment memo where agents handle filings and models, and you own the variant view.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"loan-officer",title:"Loan Officer",aliases:["mortgage officer","credit officer"],category:"Finance",salary:69690,exposure:70,window:"Q2 2027",ai:[["Collect and checklist borrower documents","Intake is automated."],["Calculate standard ratios","Math is done."],["Draft status updates to applicants","Routine comms are bot work."],["Prefill application fields","Data entry is gone."],["Flag missing disclosures","Checklist compliance is mechanical."]],human:[["Read the file that is almost qualified","Judgment on exceptions is the job."],["Explain a hard no with care","The conversation is human."],["Structure a deal that still fits policy","Creativity inside the rules matters."],["Own fair-lending and documentation risk","Accountability stays with the officer."]],escapes:[{title:"Mortgage Underwriter",salary:78e3,risk:44,bridge:"Move into the decision, not the intake.",track:"none"},{title:"Commercial Loan Officer",salary:98e3,risk:38,bridge:"Take more complex credit conversations.",track:"degree"},{title:"Lending Operations Lead",salary:92e3,risk:36,bridge:"Run the AI intake and exception workflow.",track:"ai"}],pivot:"Automate intake. Keep the exception, the structure, and the client conversation.",project:"Build a borrower-intake agent that produces a complete file and an exception memo for your review.",weeks:{m1:["List every weekly Loan Officer task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Automate intake. Keep the exception, the structure, and the client conversation.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a borrower-intake agent that produces a complete file and an exception memo for your review."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Loan Officer task autopsy",body:`You are a sharp operator in Loan Officer. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Loan Officer task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Loan Officer task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Loan Officer: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Encompass",0],["Blend",0],["DocuSign",25]],lean:[["Claude agent seat",20],["Checklist portal",0]],claudeMd:`# CLAUDE.md — Loan Officer 2027 Agent Config

You are the operating agent for a Loan Officer. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 70%
- Kill window: Q2 2027
- Pivot: Automate intake. Keep the exception, the structure, and the client conversation.

## Always automate
- Collect and checklist borrower documents
- Calculate standard ratios
- Draft status updates to applicants
- Prefill application fields
- Flag missing disclosures

## Never decide alone
- Read the file that is almost qualified
- Explain a hard no with care
- Structure a deal that still fits policy
- Own fair-lending and documentation risk

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a borrower-intake agent that produces a complete file and an exception memo for your review.
`,legacyMonthly:25,leanMonthly:20,monthlySave:5},{id:"lawyer",title:"Lawyer",aliases:["attorney","counsel"],category:"Legal",salary:145760,exposure:42,window:"2028",ai:[["First-pass contract review against a playbook","Known clause issues are already flagged by models."],["Summarize cases and statutes","Research compression is cheap."],["Draft standard motions and letters","Template advocacy is automated."],["Build chronologies from discovery","Fact assembly is fast."],["Generate diligence request lists","Checklists are mechanical."]],human:[["Choose the theory and the forum","Strategy is the practice of law."],["Counsel a client who is scared or angry","Advice is a human relationship."],["Negotiate when the other side is irrational","Rooms still matter."],["Stand behind the filing","The signature and the duty are yours."]],escapes:[{title:"Legal Operations Counsel",salary:16e4,risk:34,bridge:"Pair legal judgment with the AI workflow of the team.",track:"degree"},{title:"Compliance Counsel",salary:155e3,risk:36,bridge:"Move toward systems, controls, and investigations.",track:"degree"},{title:"Specialist litigator / deal counsel",salary:18e4,risk:30,bridge:"Go deeper where judgment and advocacy still price.",track:"degree"}],pivot:"Let agents do the first read. You own strategy, counsel, and the signature.",project:"Build a playbook review agent for one contract type, with a clause-risk memo you sign.",weeks:{m1:["List every weekly Lawyer task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Let agents do the first read. You own strategy, counsel, and the signature.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a playbook review agent for one contract type, with a clause-risk memo you sign."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Lawyer task autopsy",body:`You are a sharp operator in Lawyer. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Lawyer task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Lawyer task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Lawyer: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Westlaw",0],["Lexis",0],["Kira",0]],lean:[["Claude agent seat",20],["Playbook in docs",0]],claudeMd:`# CLAUDE.md — Lawyer 2027 Agent Config

You are the operating agent for a Lawyer. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 42%
- Kill window: 2028
- Pivot: Let agents do the first read. You own strategy, counsel, and the signature.

## Always automate
- First-pass contract review against a playbook
- Summarize cases and statutes
- Draft standard motions and letters
- Build chronologies from discovery
- Generate diligence request lists

## Never decide alone
- Choose the theory and the forum
- Counsel a client who is scared or angry
- Negotiate when the other side is irrational
- Stand behind the filing

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a playbook review agent for one contract type, with a clause-risk memo you sign.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"legal-secretary",title:"Legal Secretary",aliases:["legal admin"],category:"Legal",salary:52920,exposure:83,window:"Q1 2027",ai:[["Format filings and tables of authorities","Mechanical formatting is automated."],["Calendar deadlines from notices","Extraction is reliable enough for a draft."],["Prepare standard correspondence","Template letters are cheap."],["Organize exhibit binders","Assembly is mechanical."],["Transcribe dictation","Speech-to-text is done."]],human:[["Keep a matter moving when people drop balls","Coordination is the job."],["Catch the filing defect a template missed","Local court knowledge still matters."],["Protect confidentiality in a busy office","Discretion is human."],["Prepare the attorney for the room","Context and timing matter."]],escapes:[{title:"Paralegal",salary:61010,risk:80,bridge:"Move toward substantive matter work, then legal ops.",track:"none"},{title:"Legal Operations Coordinator",salary:72e3,risk:40,bridge:"Run calendars, vendors, and AI workflows.",track:"none"},{title:"Court / Docket Specialist",salary:68e3,risk:42,bridge:"Own procedure and deadlines as a specialty.",track:"none"}],pivot:"Automate formatting and calendaring. Become the person who runs the matter.",project:"Build a docket agent that reads notices, drafts the calendar, and produces a filing checklist.",weeks:{m1:["List every weekly Legal Secretary task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Automate formatting and calendaring. Become the person who runs the matter.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a docket agent that reads notices, drafts the calendar, and produces a filing checklist."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Legal Secretary task autopsy",body:`You are a sharp operator in Legal Secretary. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Legal Secretary task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Legal Secretary task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Legal Secretary: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Clio",89],["Adobe Acrobat Pro",20],["Microsoft 365",12]],lean:[["Claude agent seat",20],["Shared docket sheet",0]],claudeMd:`# CLAUDE.md — Legal Secretary 2027 Agent Config

You are the operating agent for a Legal Secretary. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 83%
- Kill window: Q1 2027
- Pivot: Automate formatting and calendaring. Become the person who runs the matter.

## Always automate
- Format filings and tables of authorities
- Calendar deadlines from notices
- Prepare standard correspondence
- Organize exhibit binders
- Transcribe dictation

## Never decide alone
- Keep a matter moving when people drop balls
- Catch the filing defect a template missed
- Protect confidentiality in a busy office
- Prepare the attorney for the room

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a docket agent that reads notices, drafts the calendar, and produces a filing checklist.
`,legacyMonthly:121,leanMonthly:20,monthlySave:101},{id:"medical-coder",title:"Medical Coder",aliases:["coder","billing coder","him coder"],category:"Healthcare",salary:48690,exposure:85,window:"Q1 2027",ai:[["Assign routine ICD and CPT codes from notes","Standard encounters are already coded by software."],["Flag missing documentation","Checklist review is automated."],["Suggest modifiers","Pattern matching is cheap."],["Draft query letters to clinicians","Template queries write themselves."],["Audit a batch against payer rules","Rule checks are mechanical."]],human:[["Code the ambiguous chart","Judgment lives in the unclear encounter."],["Query a clinician without creating a leading record","The conversation is regulated and human."],["Defend an audit","Someone explains the chart."],["Update the team when payer rules change","Interpretation is the job."]],escapes:[{title:"Coding Auditor",salary:72e3,risk:48,bridge:"Move from production coding to review and education.",track:"none"},{title:"Clinical Documentation Specialist",salary:85e3,risk:40,bridge:"Work upstream with clinicians on the note.",track:"none"},{title:"Health Information Manager",salary:98e3,risk:36,bridge:"Own the HIM workflow and AI coding stack.",track:"ai"}],pivot:"Let software code the routine chart. You own ambiguity, queries, and audits.",project:"Build a coding-assist agent that proposes codes and a query, with an auditor queue for ambiguous charts.",weeks:{m1:["List every weekly Medical Coder task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Let software code the routine chart. You own ambiguity, queries, and audits.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a coding-assist agent that proposes codes and a query, with an auditor queue for ambiguous charts."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Medical Coder task autopsy",body:`You are a sharp operator in Medical Coder. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Medical Coder task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Medical Coder task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Medical Coder: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["3M coding suite",0],["Optum encoder",0],["AAPC tools",0]],lean:[["Claude agent seat",20],["Payer rule sheet",0]],claudeMd:`# CLAUDE.md — Medical Coder 2027 Agent Config

You are the operating agent for a Medical Coder. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 85%
- Kill window: Q1 2027
- Pivot: Let software code the routine chart. You own ambiguity, queries, and audits.

## Always automate
- Assign routine ICD and CPT codes from notes
- Flag missing documentation
- Suggest modifiers
- Draft query letters to clinicians
- Audit a batch against payer rules

## Never decide alone
- Code the ambiguous chart
- Query a clinician without creating a leading record
- Defend an audit
- Update the team when payer rules change

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a coding-assist agent that proposes codes and a query, with an auditor queue for ambiguous charts.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"radiologist",title:"Radiologist",aliases:["diagnostic radiologist"],category:"Healthcare",salary:32e4,exposure:49,window:"2028",ai:[["Flag routine normal studies","Triage models already sort simple cases."],["Measure standard findings","Quantification is automated."],["Draft a structured report skeleton","Template reporting is cheap."],["Compare a study to the prior","Registration and change flags are fast."],["Prioritize the worklist","Queue sorting is mechanical."]],human:[["Read the subtle or contradictory study","The hard case is still a physician's job."],["Integrate imaging with the clinical story","Context changes the read."],["Call the referring doctor on a critical finding","The conversation is care."],["Own the miss and the teaching","Accountability is medical."]],escapes:[{title:"Interventional Radiologist",salary:45e4,risk:22,bridge:"Move toward procedures and real-time judgment.",track:"degree"},{title:"Clinical AI Imaging Lead",salary:28e4,risk:28,bridge:"Own model deployment, evals, and workflow.",track:"ai"},{title:"Nuclear / specialized reader",salary:34e4,risk:30,bridge:"Deepen into a harder subspecialty.",track:"degree"}],pivot:"Let models triage and measure. You own the hard read, the clinical call, and the deployment standard.",project:"Design an imaging-workflow eval: which studies can be pre-read, which must stay physician-first, and how misses are caught.",weeks:{m1:["List every weekly Radiologist task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Let models triage and measure. You own the hard read, the clinical call, and the deployment standard.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Design an imaging-workflow eval: which studies can be pre-read, which must stay physician-first, and how misses are caught."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Radiologist task autopsy",body:`You are a sharp operator in Radiologist. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Radiologist task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Radiologist task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Radiologist: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Nuance PowerScribe",0],["Aidoc",0],["Sectra",0]],lean:[["Structured reporting templates",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — Radiologist 2027 Agent Config

You are the operating agent for a Radiologist. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 49%
- Kill window: 2028
- Pivot: Let models triage and measure. You own the hard read, the clinical call, and the deployment standard.

## Always automate
- Flag routine normal studies
- Measure standard findings
- Draft a structured report skeleton
- Compare a study to the prior
- Prioritize the worklist

## Never decide alone
- Read the subtle or contradictory study
- Integrate imaging with the clinical story
- Call the referring doctor on a critical finding
- Own the miss and the teaching

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Design an imaging-workflow eval: which studies can be pre-read, which must stay physician-first, and how misses are caught.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"registered-nurse",title:"Registered Nurse",aliases:["nurse","rn"],category:"Healthcare",salary:86070,exposure:21,window:"2028+",ai:[["Draft shift notes from structured inputs","Documentation assistance is arriving fast."],["Flag abnormal vitals against protocol","Monitoring alerts are automated."],["Prepare discharge instruction drafts","Standard education text is cheap."],["Schedule follow-ups","Coordination chores are bot work."],["Summarize a chart for handoff","First-pass handoff notes are instant."]],human:[["Assess the patient in the room","Nursing judgment is sensory and relational."],["Catch the change that is not in the protocol","Experience still saves lives."],["Talk with a frightened family","Care is human."],["Coordinate a messy interdisciplinary plan","The unit still runs on people."]],escapes:[{title:"Nurse Practitioner",salary:126260,risk:18,bridge:"Deepen clinical authority and continuity of care.",track:"degree"},{title:"Care Coordinator",salary:78e3,risk:28,bridge:"Own complex transitions and patient navigation.",track:"none"},{title:"Clinical Informatics Nurse",salary:105e3,risk:30,bridge:"Shape the tools and AI workflows on the unit.",track:"ai"}],pivot:"Use AI to cut documentation. Keep assessment, presence, and clinical judgment.",project:"Pilot a handoff assistant on a simulated chart set and write the safety rules for what it must never decide.",weeks:{m1:["List every weekly Registered Nurse task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Use AI to cut documentation. Keep assessment, presence, and clinical judgment.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Pilot a handoff assistant on a simulated chart set and write the safety rules for what it must never decide."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Registered Nurse task autopsy",body:`You are a sharp operator in Registered Nurse. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Registered Nurse task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Registered Nurse task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Registered Nurse: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Epic add-ons",0],["Vocera",0],["Nursegrid",0]],lean:[["Structured handoff template",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — Registered Nurse 2027 Agent Config

You are the operating agent for a Registered Nurse. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 21%
- Kill window: 2028+
- Pivot: Use AI to cut documentation. Keep assessment, presence, and clinical judgment.

## Always automate
- Draft shift notes from structured inputs
- Flag abnormal vitals against protocol
- Prepare discharge instruction drafts
- Schedule follow-ups
- Summarize a chart for handoff

## Never decide alone
- Assess the patient in the room
- Catch the change that is not in the protocol
- Talk with a frightened family
- Coordinate a messy interdisciplinary plan

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Pilot a handoff assistant on a simulated chart set and write the safety rules for what it must never decide.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"pharmacist",title:"Pharmacist",aliases:["retail pharmacist","clinical pharmacist"],category:"Healthcare",salary:132750,exposure:36,window:"2028",ai:[["Check routine interactions against a database","Lookup is automated."],["Prefill prior-auth packets","Paperwork is cheap."],["Draft counseling scripts for common drugs","Standard education is instant."],["Reconcile a med list","Matching is mechanical."],["Flag refill timing","Reminders are bot work."]],human:[["Counsel the patient who will not take the drug as written","Adherence is human."],["Catch the interaction that depends on the whole picture","Context beats the database."],["Make the call with a prescriber","Clinical conversation matters."],["Own the error when a fill is wrong","Accountability is professional."]],escapes:[{title:"Clinical Pharmacist",salary:145e3,risk:28,bridge:"Move toward rounds, stewardship, and complex therapy.",track:"degree"},{title:"Pharmacy Informatics",salary:13e4,risk:32,bridge:"Own the systems and AI checks.",track:"ai"},{title:"Specialty Pharmacy Manager",salary:15e4,risk:30,bridge:"Run complex therapies and patient support.",track:"degree"}],pivot:"Automate lookup and paperwork. Keep counseling, clinical judgment, and the prescriber call.",project:"Build a counseling + interaction assistant that always shows sources and escalates ambiguous cases to you.",weeks:{m1:["List every weekly Pharmacist task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Automate lookup and paperwork. Keep counseling, clinical judgment, and the prescriber call.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a counseling + interaction assistant that always shows sources and escalates ambiguous cases to you."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Pharmacist task autopsy",body:`You are a sharp operator in Pharmacist. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Pharmacist task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Pharmacist task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Pharmacist: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Lexicomp",0],["PioneerRx",0],["CoverMyMeds",0]],lean:[["Claude agent seat",20],["Local formulary sheet",0]],claudeMd:`# CLAUDE.md — Pharmacist 2027 Agent Config

You are the operating agent for a Pharmacist. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 36%
- Kill window: 2028
- Pivot: Automate lookup and paperwork. Keep counseling, clinical judgment, and the prescriber call.

## Always automate
- Check routine interactions against a database
- Prefill prior-auth packets
- Draft counseling scripts for common drugs
- Reconcile a med list
- Flag refill timing

## Never decide alone
- Counsel the patient who will not take the drug as written
- Catch the interaction that depends on the whole picture
- Make the call with a prescriber
- Own the error when a fill is wrong

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a counseling + interaction assistant that always shows sources and escalates ambiguous cases to you.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"medical-transcriptionist",title:"Medical Transcriptionist",aliases:["transcriptionist","medical scribe"],category:"Healthcare",salary:37060,exposure:92,window:"Q1 2027",ai:[["Transcribe a clear clinical dictation","Speech-to-text already does this."],["Format a standard SOAP note","Templates are automated."],["Insert common codes and headers","Mechanical structure is cheap."],["Flag unintelligible audio","Quality checks are instant."],["Return a draft to the EHR queue","Routing is bot work."]],human:[["Resolve the ambiguous clinical phrase","Meaning in a chart is high-stakes."],["Protect privacy in the workflow","Handling PHI is a discipline."],["Edit for the clinician's actual intent","A fluent transcript can still be wrong."],["Train the speech model on local vocabulary","Someone owns the exception list."]],escapes:[{title:"Medical Scribe / Clinical Documentation",salary:48e3,risk:55,bridge:"Move closer to the encounter and the note quality.",track:"none"},{title:"Health Information Specialist",salary:62e3,risk:42,bridge:"Own records integrity and release of information.",track:"none"},{title:"Clinical Documentation Specialist",salary:85e3,risk:40,bridge:"Work with clinicians on the quality of the record.",track:"ai"}],pivot:"Raw transcription is gone. Move to documentation quality, privacy, and clinician workflow.",project:"Build a transcription QA loop: speech-to-text draft, your edit rules, and a PHI-safe checklist.",weeks:{m1:["List every weekly Medical Transcriptionist task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Raw transcription is gone. Move to documentation quality, privacy, and clinician workflow.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a transcription QA loop: speech-to-text draft, your edit rules, and a PHI-safe checklist."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Medical Transcriptionist task autopsy",body:`You are a sharp operator in Medical Transcriptionist. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Medical Transcriptionist task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Medical Transcriptionist task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Medical Transcriptionist: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Dragon Medical",0],["Nuance",0],["Rev",0]],lean:[["Local speech-to-text",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — Medical Transcriptionist 2027 Agent Config

You are the operating agent for a Medical Transcriptionist. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 92%
- Kill window: Q1 2027
- Pivot: Raw transcription is gone. Move to documentation quality, privacy, and clinician workflow.

## Always automate
- Transcribe a clear clinical dictation
- Format a standard SOAP note
- Insert common codes and headers
- Flag unintelligible audio
- Return a draft to the EHR queue

## Never decide alone
- Resolve the ambiguous clinical phrase
- Protect privacy in the workflow
- Edit for the clinician's actual intent
- Train the speech model on local vocabulary

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a transcription QA loop: speech-to-text draft, your edit rules, and a PHI-safe checklist.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"electrician",title:"Electrician",aliases:["electrical technician"],category:"Trades",salary:61590,exposure:12,window:"2030+",ai:[["Estimate material lists from a simple plan","Takeoff drafts are getting cheaper."],["Look up code tables","Reference search is instant."],["Schedule a standard service call","Dispatch is software."],["Write a routine invoice","Paperwork is automated."],["Generate a safety checklist","Templates are free."]],human:[["Diagnose the fault in a real building","The wall, the load, and the smell still need a person."],["Pull the permit and own the inspection","Accountability is licensed."],["Work safely around live systems","Physical risk is not a prompt."],["Explain the repair to the owner","Trust is local."]],escapes:[{title:"Master Electrician",salary:78e3,risk:10,bridge:"Deepen licensure and complex commercial work.",track:"none"},{title:"Electrical Inspector",salary:82e3,risk:16,bridge:"Move into code enforcement and review.",track:"none"},{title:"Building Automation Technician",salary:74e3,risk:22,bridge:"Add controls and smart-building systems.",track:"ai"}],pivot:"Use AI for estimates and paperwork. The scarce work is diagnosis, safety, and the license.",project:"Build an estimate + code-checklist assistant for your common jobs, and keep a photo log of diagnoses.",weeks:{m1:["List every weekly Electrician task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Use AI for estimates and paperwork. The scarce work is diagnosis, safety, and the license.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build an estimate + code-checklist assistant for your common jobs, and keep a photo log of diagnoses."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Electrician task autopsy",body:`You are a sharp operator in Electrician. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Electrician task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Electrician task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Electrician: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["ServiceTitan",0],["Accubid",0],["QuickBooks",30]],lean:[["Claude agent seat",20],["Photo job log",0]],claudeMd:`# CLAUDE.md — Electrician 2027 Agent Config

You are the operating agent for a Electrician. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 12%
- Kill window: 2030+
- Pivot: Use AI for estimates and paperwork. The scarce work is diagnosis, safety, and the license.

## Always automate
- Estimate material lists from a simple plan
- Look up code tables
- Schedule a standard service call
- Write a routine invoice
- Generate a safety checklist

## Never decide alone
- Diagnose the fault in a real building
- Pull the permit and own the inspection
- Work safely around live systems
- Explain the repair to the owner

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build an estimate + code-checklist assistant for your common jobs, and keep a photo log of diagnoses.
`,legacyMonthly:30,leanMonthly:20,monthlySave:10},{id:"plumber",title:"Plumber",aliases:["pipefitter"],category:"Trades",salary:61550,exposure:11,window:"2030+",ai:[["Draft a quote from a described fixture swap","Simple estimates are automating."],["Look up parts","Catalog search is instant."],["Schedule appointments","Dispatch is software."],["Send invoice reminders","Collections nudges are bot work."],["Write a maintenance checklist","Templates are free."]],human:[["Find the leak behind the finished wall","Diagnosis is physical."],["Make the repair that has to hold","Craft is the product."],["Handle the emergency at 1 a.m.","Presence is the job."],["Pass inspection","The license and the workmanship are yours."]],escapes:[{title:"Master Plumber",salary:82e3,risk:9,bridge:"Deepen licensure and commercial work.",track:"none"},{title:"Plumbing Inspector",salary:78e3,risk:14,bridge:"Move into inspection and code.",track:"none"},{title:"Mechanical Service Lead",salary:76e3,risk:18,bridge:"Run crews and complex building systems.",track:"none"}],pivot:"Let software handle quotes and scheduling. Keep diagnosis, craft, and emergency response.",project:"Build a job-intake assistant that turns photos and symptoms into a parts list and a quote draft you approve.",weeks:{m1:["List every weekly Plumber task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Let software handle quotes and scheduling. Keep diagnosis, craft, and emergency response.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a job-intake assistant that turns photos and symptoms into a parts list and a quote draft you approve."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Plumber task autopsy",body:`You are a sharp operator in Plumber. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Plumber task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Plumber task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Plumber: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["ServiceTitan",0],["Housecall Pro",0],["QuickBooks",30]],lean:[["Claude agent seat",20],["Photo intake form",0]],claudeMd:`# CLAUDE.md — Plumber 2027 Agent Config

You are the operating agent for a Plumber. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 11%
- Kill window: 2030+
- Pivot: Let software handle quotes and scheduling. Keep diagnosis, craft, and emergency response.

## Always automate
- Draft a quote from a described fixture swap
- Look up parts
- Schedule appointments
- Send invoice reminders
- Write a maintenance checklist

## Never decide alone
- Find the leak behind the finished wall
- Make the repair that has to hold
- Handle the emergency at 1 a.m.
- Pass inspection

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a job-intake assistant that turns photos and symptoms into a parts list and a quote draft you approve.
`,legacyMonthly:30,leanMonthly:20,monthlySave:10},{id:"hvac-technician",title:"HVAC Technician",aliases:["hvac","hvac tech"],category:"Trades",salary:57300,exposure:14,window:"2030+",ai:[["Look up fault codes","Manual search is instant."],["Draft a maintenance agreement","Paperwork is cheap."],["Schedule seasonal tune-ups","Dispatch is software."],["Generate a parts list for a common unit","Catalog matching is fast."],["Write the invoice","Billing is automated."]],human:[["Diagnose the system that is not throwing the obvious code","Field judgment still wins."],["Install and commission the equipment","Physical work is the job."],["Balance comfort, safety, and cost for the owner","The recommendation is human."],["Work safely with refrigerants and electrical","Licensed risk stays with you."]],escapes:[{title:"HVAC Lead Technician",salary:72e3,risk:12,bridge:"Own complex diagnostics and crew quality.",track:"none"},{title:"Building Automation Technician",salary:74e3,risk:22,bridge:"Add controls and sensors.",track:"ai"},{title:"Energy Auditor",salary:68e3,risk:24,bridge:"Move toward measurement and retrofit plans.",track:"none"}],pivot:"Use AI for codes, quotes, and scheduling. Keep diagnosis, install quality, and safety.",project:"Build a diagnostic assistant that maps symptoms and photos to likely causes, with a safety stop for anything you must verify on site.",weeks:{m1:["List every weekly HVAC Technician task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Use AI for codes, quotes, and scheduling. Keep diagnosis, install quality, and safety.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a diagnostic assistant that maps symptoms and photos to likely causes, with a safety stop for anything you must verify on site."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"HVAC Technician task autopsy",body:`You are a sharp operator in HVAC Technician. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this HVAC Technician task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a HVAC Technician task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a HVAC Technician: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["ServiceTitan",0],["FieldEdge",0],["QuickBooks",30]],lean:[["Claude agent seat",20],["Job photo log",0]],claudeMd:`# CLAUDE.md — HVAC Technician 2027 Agent Config

You are the operating agent for a HVAC Technician. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 14%
- Kill window: 2030+
- Pivot: Use AI for codes, quotes, and scheduling. Keep diagnosis, install quality, and safety.

## Always automate
- Look up fault codes
- Draft a maintenance agreement
- Schedule seasonal tune-ups
- Generate a parts list for a common unit
- Write the invoice

## Never decide alone
- Diagnose the system that is not throwing the obvious code
- Install and commission the equipment
- Balance comfort, safety, and cost for the owner
- Work safely with refrigerants and electrical

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a diagnostic assistant that maps symptoms and photos to likely causes, with a safety stop for anything you must verify on site.
`,legacyMonthly:30,leanMonthly:20,monthlySave:10},{id:"carpenter",title:"Carpenter",aliases:["joiner","finish carpenter"],category:"Trades",salary:56350,exposure:16,window:"2030+",ai:[["Generate a cut list from a simple drawing","Takeoff drafts are cheaper."],["Estimate materials","Quantity math is automated."],["Schedule the crew day","Dispatch is software."],["Write the invoice","Paperwork is bot work."],["Look up span tables","Reference search is instant."]],human:[["Fit the work to a building that is never square","Craft lives on site."],["Solve the detail the drawing got wrong","Judgment is the trade."],["Own finish quality","The eye and the hand still sell the job."],["Keep the site safe","Physical responsibility is yours."]],escapes:[{title:"Finish Carpenter / Lead",salary:7e4,risk:12,bridge:"Deepen craft where quality still prices.",track:"none"},{title:"Construction Supervisor",salary:85e3,risk:20,bridge:"Move into crew leadership and schedule.",track:"none"},{title:"CAD / Shop Programmer",salary:68e3,risk:28,bridge:"Add digital fabrication skills.",track:"ai"}],pivot:"Let software do takeoffs. Keep fit, finish, and site judgment.",project:"Build a cut-list and estimate assistant from photos and drawings, then document one finished job as proof of craft.",weeks:{m1:["List every weekly Carpenter task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Let software do takeoffs. Keep fit, finish, and site judgment.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a cut-list and estimate assistant from photos and drawings, then document one finished job as proof of craft."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Carpenter task autopsy",body:`You are a sharp operator in Carpenter. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Carpenter task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Carpenter task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Carpenter: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Buildertrend",0],["PlanSwift",0],["QuickBooks",30]],lean:[["Claude agent seat",20],["Photo portfolio",0]],claudeMd:`# CLAUDE.md — Carpenter 2027 Agent Config

You are the operating agent for a Carpenter. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 16%
- Kill window: 2030+
- Pivot: Let software do takeoffs. Keep fit, finish, and site judgment.

## Always automate
- Generate a cut list from a simple drawing
- Estimate materials
- Schedule the crew day
- Write the invoice
- Look up span tables

## Never decide alone
- Fit the work to a building that is never square
- Solve the detail the drawing got wrong
- Own finish quality
- Keep the site safe

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a cut-list and estimate assistant from photos and drawings, then document one finished job as proof of craft.
`,legacyMonthly:30,leanMonthly:20,monthlySave:10},{id:"welder",title:"Welder",aliases:["fabricator"],category:"Trades",salary:51e3,exposure:27,window:"2029",ai:[["Read a simple weld symbol sheet","Interpretation drafts are getting cheaper."],["Estimate consumables","Quantity math is automated."],["Generate a WPS checklist","Templates are free."],["Write the job ticket","Paperwork is bot work."],["Look up material specs","Search is instant."]],human:[["Lay the weld that has to pass inspection","The hand and the eye are the trade."],["Adjust for fit-up, position, and heat","Real joints are never textbook."],["Stop the job when safety is wrong","Physical judgment is yours."],["Pass the cert and the NDT","Accountability is personal."]],escapes:[{title:"Certified Welding Inspector",salary:78e3,risk:22,bridge:"Move into inspection and quality.",track:"none"},{title:"Welding Supervisor",salary:82e3,risk:18,bridge:"Lead crews and procedure quality.",track:"none"},{title:"CNC / robotic weld technician",salary:74e3,risk:30,bridge:"Operate and program the cells that are coming.",track:"ai"}],pivot:"Paperwork can automate. The weld, the cert, and the safety call stay with you. Learn the robotic cell before it replaces the booth.",project:"Document a procedure pack for your common joints and learn one robotic or CNC welding workflow.",weeks:{m1:["List every weekly Welder task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Paperwork can automate. The weld, the cert, and the safety call stay with you. Learn the robotic cell before it replaces the booth.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Document a procedure pack for your common joints and learn one robotic or CNC welding workflow."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Welder task autopsy",body:`You are a sharp operator in Welder. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Welder task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Welder task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Welder: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["WeldTrace",0],["paper WPS binders",0],["QuickBooks",30]],lean:[["Claude agent seat",20],["Procedure photo log",0]],claudeMd:`# CLAUDE.md — Welder 2027 Agent Config

You are the operating agent for a Welder. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 27%
- Kill window: 2029
- Pivot: Paperwork can automate. The weld, the cert, and the safety call stay with you. Learn the robotic cell before it replaces the booth.

## Always automate
- Read a simple weld symbol sheet
- Estimate consumables
- Generate a WPS checklist
- Write the job ticket
- Look up material specs

## Never decide alone
- Lay the weld that has to pass inspection
- Adjust for fit-up, position, and heat
- Stop the job when safety is wrong
- Pass the cert and the NDT

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Document a procedure pack for your common joints and learn one robotic or CNC welding workflow.
`,legacyMonthly:30,leanMonthly:20,monthlySave:10},{id:"truck-driver",title:"Truck Driver",aliases:["cdl driver","delivery driver"],category:"Trades",salary:54320,exposure:71,window:"Q3 2027",ai:[["Plan a standard route","Routing is already software."],["Log hours from telematics","ELD data is automatic."],["Draft delivery paperwork","Forms are cheap."],["Match loads on a board","Search and matching are automated."],["Send ETA updates","Status messages are bot work."]],human:[["Handle the dock, the weather, and the exception","The last mile of judgment is physical."],["Inspect the vehicle and refuse an unsafe load","Safety is personal."],["Deal with a customer at the door","The human handoff still matters."],["Drive the segment autonomy still cannot","Until the route is truly driverless, presence is the job."]],escapes:[{title:"Dispatcher / Fleet Coordinator",salary:62e3,risk:40,bridge:"Move from the cab to the board and the exceptions.",track:"none"},{title:"Heavy Equipment Operator",salary:65e3,risk:35,bridge:"Transfer to machines that still need an on-site operator.",track:"none"},{title:"Autonomous Fleet Technician",salary:78e3,risk:28,bridge:"Maintain and recover the trucks that are coming.",track:"ai"}],pivot:"Routing is already gone. Build toward dispatch, equipment, or the technician role around autonomous fleets.",project:"Learn dispatch basics and document a safety + exception playbook a fleet could actually use.",weeks:{m1:["List every weekly Truck Driver task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Routing is already gone. Build toward dispatch, equipment, or the technician role around autonomous fleets.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Learn dispatch basics and document a safety + exception playbook a fleet could actually use."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Truck Driver task autopsy",body:`You are a sharp operator in Truck Driver. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Truck Driver task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Truck Driver task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Truck Driver: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["KeepTruckin",0],["DAT",0],["Trucker Tools",0]],lean:[["Claude agent seat",20],["Trip log",0]],claudeMd:`# CLAUDE.md — Truck Driver 2027 Agent Config

You are the operating agent for a Truck Driver. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 71%
- Kill window: Q3 2027
- Pivot: Routing is already gone. Build toward dispatch, equipment, or the technician role around autonomous fleets.

## Always automate
- Plan a standard route
- Log hours from telematics
- Draft delivery paperwork
- Match loads on a board
- Send ETA updates

## Never decide alone
- Handle the dock, the weather, and the exception
- Inspect the vehicle and refuse an unsafe load
- Deal with a customer at the door
- Drive the segment autonomy still cannot

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Learn dispatch basics and document a safety + exception playbook a fleet could actually use.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"data-entry-clerk",title:"Data Entry Clerk",aliases:["data entry","clerk"],category:"Operations",salary:38400,exposure:93,window:"Q1 2027",ai:[["Key structured forms into a system","This job is already software."],["Extract fields from PDFs","OCR plus models do this."],["Deduplicate records","Matching is mechanical."],["Validate required fields","Rules engines do this."],["Move data between spreadsheets","ETL is a prompt."]],human:[["Resolve the record that does not match","Exceptions remain."],["Notice when the source document is wrong","A person still catches nonsense."],["Protect sensitive data while handling it","Process discipline matters."],["Improve the intake form so entry is unnecessary","The durable fix is upstream."]],escapes:[{title:"Operations Coordinator",salary:56e3,risk:42,bridge:"Move from keying to running the workflow.",track:"none"},{title:"Data Quality Analyst",salary:72e3,risk:40,bridge:"Own exceptions, rules, and audits.",track:"ai"},{title:"Bookkeeper",salary:47240,risk:87,bridge:"Only if you add judgment; otherwise this is also exposed.",track:"none"}],pivot:"Keying is over. Move to exceptions, data quality, and fixing the intake.",project:"Build an extraction pipeline for one document type and an exception queue, then measure error rate.",weeks:{m1:["List every weekly Data Entry Clerk task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Keying is over. Move to exceptions, data quality, and fixing the intake.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build an extraction pipeline for one document type and an exception queue, then measure error rate."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Data Entry Clerk task autopsy",body:`You are a sharp operator in Data Entry Clerk. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Data Entry Clerk task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Data Entry Clerk task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Data Entry Clerk: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Abbyy",0],["UiPath",0],["Excel",0]],lean:[["OCR + Claude",20],["Validation sheet",0]],claudeMd:`# CLAUDE.md — Data Entry Clerk 2027 Agent Config

You are the operating agent for a Data Entry Clerk. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 93%
- Kill window: Q1 2027
- Pivot: Keying is over. Move to exceptions, data quality, and fixing the intake.

## Always automate
- Key structured forms into a system
- Extract fields from PDFs
- Deduplicate records
- Validate required fields
- Move data between spreadsheets

## Never decide alone
- Resolve the record that does not match
- Notice when the source document is wrong
- Protect sensitive data while handling it
- Improve the intake form so entry is unnecessary

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build an extraction pipeline for one document type and an exception queue, then measure error rate.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"executive-assistant",title:"Executive Assistant",aliases:["ea","admin assistant","secretary"],category:"Operations",salary:66200,exposure:69,window:"Q2 2027",ai:[["Schedule meetings across calendars","Coordination bots already do this."],["Draft routine emails","First-pass replies are cheap."],["Prepare travel itineraries","Booking research is automated."],["Summarize an inbox","Triage is instant."],["Format decks and notes","Mechanical prep is done."]],human:[["Protect the executive's attention","Judgment about what reaches them is the job."],["Handle the sensitive conversation","Discretion is human."],["Read the room before a meeting","Context is the advantage."],["Make the day work when the plan breaks","Live coordination still needs a person."]],escapes:[{title:"Chief of Staff",salary:14e4,risk:32,bridge:"Move from calendar to priorities and follow-through.",track:"degree"},{title:"Operations Manager",salary:98e3,risk:38,bridge:"Own the operating rhythm of a team.",track:"none"},{title:"Executive Business Partner",salary:11e4,risk:34,bridge:"Pair judgment with an AI office stack.",track:"ai"}],pivot:"Let agents draft and schedule. You own access, discretion, and the operating rhythm.",project:"Build an inbox + calendar agent with a priority rubric, and show a week of protected executive time.",weeks:{m1:["List every weekly Executive Assistant task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Let agents draft and schedule. You own access, discretion, and the operating rhythm.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build an inbox + calendar agent with a priority rubric, and show a week of protected executive time."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Executive Assistant task autopsy",body:`You are a sharp operator in Executive Assistant. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Executive Assistant task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Executive Assistant task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Executive Assistant: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Calendly",12],["Superhuman",30],["Notion AI",10]],lean:[["Claude agent seat",20],["Shared priority rubric",0]],claudeMd:`# CLAUDE.md — Executive Assistant 2027 Agent Config

You are the operating agent for a Executive Assistant. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 69%
- Kill window: Q2 2027
- Pivot: Let agents draft and schedule. You own access, discretion, and the operating rhythm.

## Always automate
- Schedule meetings across calendars
- Draft routine emails
- Prepare travel itineraries
- Summarize an inbox
- Format decks and notes

## Never decide alone
- Protect the executive's attention
- Handle the sensitive conversation
- Read the room before a meeting
- Make the day work when the plan breaks

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build an inbox + calendar agent with a priority rubric, and show a week of protected executive time.
`,legacyMonthly:52,leanMonthly:20,monthlySave:32},{id:"recruiter",title:"Recruiter",aliases:["talent acquisition","sourcer"],category:"Operations",salary:67800,exposure:66,window:"Q2 2027",ai:[["Source a first list from public profiles","Boolean search is automated."],["Screen resumes against a checklist","Keyword screens are cheap."],["Schedule interviews","Calendar ping-pong is bot work."],["Draft outreach sequences","Templates write themselves."],["Summarize interview notes","Compression is instant."]],human:[["Sell a skeptical candidate on a real role","Persuasion and honesty are human."],["Read a hiring manager who does not know what they want","Calibration is the job."],["Close the offer","The last conversation is personal."],["Protect candidate experience when the process breaks","Trust is the brand."]],escapes:[{title:"Talent Partner",salary:98e3,risk:38,bridge:"Move from req filling to hiring strategy.",track:"none"},{title:"Recruiting Operations",salary:9e4,risk:36,bridge:"Own the funnel, tools, and AI screen quality.",track:"ai"},{title:"People Partner",salary:95e3,risk:40,bridge:"Shift toward employee lifecycle work.",track:"none"}],pivot:"Automate sourcing and scheduling. Keep calibration, persuasion, and the close.",project:"Build a scorecard-based screen agent and a hiring-manager calibration pack for one role family.",weeks:{m1:["List every weekly Recruiter task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Automate sourcing and scheduling. Keep calibration, persuasion, and the close.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a scorecard-based screen agent and a hiring-manager calibration pack for one role family."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Recruiter task autopsy",body:`You are a sharp operator in Recruiter. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Recruiter task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Recruiter task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Recruiter: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["LinkedIn Recruiter",0],["Greenhouse",0],["Gem",0]],lean:[["Claude agent seat",20],["Scorecard sheet",0]],claudeMd:`# CLAUDE.md — Recruiter 2027 Agent Config

You are the operating agent for a Recruiter. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 66%
- Kill window: Q2 2027
- Pivot: Automate sourcing and scheduling. Keep calibration, persuasion, and the close.

## Always automate
- Source a first list from public profiles
- Screen resumes against a checklist
- Schedule interviews
- Draft outreach sequences
- Summarize interview notes

## Never decide alone
- Sell a skeptical candidate on a real role
- Read a hiring manager who does not know what they want
- Close the offer
- Protect candidate experience when the process breaks

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a scorecard-based screen agent and a hiring-manager calibration pack for one role family.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"hr-generalist",title:"HR Generalist",aliases:["human resources","people ops"],category:"Operations",salary:67800,exposure:58,window:"Q3 2027",ai:[["Answer routine policy questions","Handbook retrieval is automated."],["Draft offer letters and standard docs","Templates are cheap."],["Schedule onboarding tasks","Checklists are bot work."],["Summarize engagement survey comments","Theme extraction is instant."],["Prepare headcount reports","Reporting is mechanical."]],human:[["Handle the employee-relations case","People risk needs judgment."],["Coach a manager through a hard conversation","The room matters."],["Interpret policy when the facts are messy","Discretion is the job."],["Protect confidentiality","Trust is the function."]],escapes:[{title:"HR Business Partner",salary:105e3,risk:36,bridge:"Move from transactions to manager partnership.",track:"degree"},{title:"People Operations Lead",salary:11e4,risk:34,bridge:"Own the systems and AI employee support.",track:"ai"},{title:"Employee Relations Specialist",salary:98e3,risk:32,bridge:"Specialize in the cases bots must not touch.",track:"none"}],pivot:"Automate policy lookup and paperwork. Keep ER, coaching, and confidentiality.",project:"Build an employee-help agent grounded in the handbook, with a hard handoff for ER and legal issues.",weeks:{m1:["List every weekly HR Generalist task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Automate policy lookup and paperwork. Keep ER, coaching, and confidentiality.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build an employee-help agent grounded in the handbook, with a hard handoff for ER and legal issues."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"HR Generalist task autopsy",body:`You are a sharp operator in HR Generalist. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this HR Generalist task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a HR Generalist task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a HR Generalist: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["BambooHR",0],["Lattice",0],["Culture Amp",0]],lean:[["Claude agent seat",20],["Handbook source of truth",0]],claudeMd:`# CLAUDE.md — HR Generalist 2027 Agent Config

You are the operating agent for a HR Generalist. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 58%
- Kill window: Q3 2027
- Pivot: Automate policy lookup and paperwork. Keep ER, coaching, and confidentiality.

## Always automate
- Answer routine policy questions
- Draft offer letters and standard docs
- Schedule onboarding tasks
- Summarize engagement survey comments
- Prepare headcount reports

## Never decide alone
- Handle the employee-relations case
- Coach a manager through a hard conversation
- Interpret policy when the facts are messy
- Protect confidentiality

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build an employee-help agent grounded in the handbook, with a hard handoff for ER and legal issues.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"project-coordinator",title:"Project Coordinator",aliases:["project admin","pmo coordinator"],category:"Operations",salary:62e3,exposure:64,window:"Q2 2027",ai:[["Chase status updates","Nudge sequences are automated."],["Build a weekly status deck","Reporting is cheap."],["Update the tracker","Mechanical hygiene is bot work."],["Schedule recurring meetings","Calendar work is done."],["Summarize meeting notes","Compression is instant."]],human:[["Notice the risk nobody put in the tracker","Coordination is sensing."],["Unblock a person, not a ticket","The conversation is the job."],["Reset the plan when reality moves","Judgment beats the Gantt chart."],["Keep stakeholders honest about scope","The no is human."]],escapes:[{title:"Project Manager",salary:98e3,risk:40,bridge:"Own scope, risk, and the stakeholder no.",track:"none"},{title:"Program Coordinator, AI Ops",salary:105e3,risk:34,bridge:"Run multi-team agent rollouts.",track:"ai"},{title:"Operations Manager",salary:98e3,risk:38,bridge:"Move from tracking to operating rhythm.",track:"none"}],pivot:"Stop chasing status. Own risk, unblockers, and the plan.",project:"Build a status agent that collects updates and flags risk, while you run the unblock meeting.",weeks:{m1:["List every weekly Project Coordinator task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Stop chasing status. Own risk, unblockers, and the plan.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a status agent that collects updates and flags risk, while you run the unblock meeting."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Project Coordinator task autopsy",body:`You are a sharp operator in Project Coordinator. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Project Coordinator task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Project Coordinator task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Project Coordinator: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Asana",11],["Monday",12],["Smartsheet",0]],lean:[["Linear or Sheets",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — Project Coordinator 2027 Agent Config

You are the operating agent for a Project Coordinator. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 64%
- Kill window: Q2 2027
- Pivot: Stop chasing status. Own risk, unblockers, and the plan.

## Always automate
- Chase status updates
- Build a weekly status deck
- Update the tracker
- Schedule recurring meetings
- Summarize meeting notes

## Never decide alone
- Notice the risk nobody put in the tracker
- Unblock a person, not a ticket
- Reset the plan when reality moves
- Keep stakeholders honest about scope

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a status agent that collects updates and flags risk, while you run the unblock meeting.
`,legacyMonthly:23,leanMonthly:20,monthlySave:3},{id:"office-manager",title:"Office Manager",aliases:["office admin"],category:"Operations",salary:64e3,exposure:61,window:"Q3 2027",ai:[["Order routine supplies","Reorder is automated."],["Schedule vendors","Calendar work is cheap."],["Answer facilities FAQs","Retrieval is instant."],["Prepare visitor lists","Admin is bot work."],["Reconcile small expenses","Matching is mechanical."]],human:[["Keep the office actually working when something breaks","Presence and judgment matter."],["Handle the people issue in a shared space","Culture is local."],["Negotiate with vendors","The relationship is human."],["Own safety and access","Accountability is physical."]],escapes:[{title:"Workplace Experience Manager",salary:82e3,risk:34,bridge:"Own the employee experience, not the supply closet.",track:"none"},{title:"Operations Manager",salary:98e3,risk:38,bridge:"Broaden into company operations.",track:"none"},{title:"Facilities Coordinator, multi-site",salary:78e3,risk:36,bridge:"Run vendors and systems across locations.",track:"ai"}],pivot:"Automate reorders and FAQs. Keep the workplace running and the vendor relationships.",project:"Build an office-ops agent for requests and vendor SLAs, and publish a monthly workplace report.",weeks:{m1:["List every weekly Office Manager task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Automate reorders and FAQs. Keep the workplace running and the vendor relationships.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build an office-ops agent for requests and vendor SLAs, and publish a monthly workplace report."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Office Manager task autopsy",body:`You are a sharp operator in Office Manager. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Office Manager task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Office Manager task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Office Manager: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Envoy",0],["Teem",0],["Expensify",9]],lean:[["Claude agent seat",20],["Request form",0]],claudeMd:`# CLAUDE.md — Office Manager 2027 Agent Config

You are the operating agent for a Office Manager. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 61%
- Kill window: Q3 2027
- Pivot: Automate reorders and FAQs. Keep the workplace running and the vendor relationships.

## Always automate
- Order routine supplies
- Schedule vendors
- Answer facilities FAQs
- Prepare visitor lists
- Reconcile small expenses

## Never decide alone
- Keep the office actually working when something breaks
- Handle the people issue in a shared space
- Negotiate with vendors
- Own safety and access

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build an office-ops agent for requests and vendor SLAs, and publish a monthly workplace report.
`,legacyMonthly:9,leanMonthly:20,monthlySave:0},{id:"sales-representative",title:"Sales Representative",aliases:["account executive","sales rep","ae"],category:"Sales",salary:74500,exposure:53,window:"Q4 2027",ai:[["Research an account before the call","Public-info briefs are instant."],["Draft follow-up emails","Routine sequences are automated."],["Update CRM fields from a call note","Hygiene is bot work."],["Generate a first-pass proposal","Template deals write themselves."],["Score inbound leads","Scoring is a model."]],human:[["Run the discovery conversation","Good questions still win deals."],["Navigate a buying committee","Politics are human."],["Handle the objection that is really fear","Trust is the close."],["Walk away from a bad-fit deal","Judgment protects the book."]],escapes:[{title:"Account Executive, complex sales",salary:12e4,risk:36,bridge:"Move upmarket where the conversation is the product.",track:"none"},{title:"Sales Engineer",salary:145e3,risk:32,bridge:"Pair product depth with the technical sale.",track:"ai"},{title:"Customer Success Manager",salary:82e3,risk:39,bridge:"Own expansion and retention.",track:"none"}],pivot:"Let agents research and follow up. You own discovery, the committee, and the close.",project:"Build a pre-call brief agent and a CRM hygiene loop, then track win rate on deals where you only did the human parts.",weeks:{m1:["List every weekly Sales Representative task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Let agents research and follow up. You own discovery, the committee, and the close.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a pre-call brief agent and a CRM hygiene loop, then track win rate on deals where you only did the human parts."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Sales Representative task autopsy",body:`You are a sharp operator in Sales Representative. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Sales Representative task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Sales Representative task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Sales Representative: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Salesforce",75],["Outreach",100],["Gong",0]],lean:[["Claude agent seat",20],["Simple CRM",0]],claudeMd:`# CLAUDE.md — Sales Representative 2027 Agent Config

You are the operating agent for a Sales Representative. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 53%
- Kill window: Q4 2027
- Pivot: Let agents research and follow up. You own discovery, the committee, and the close.

## Always automate
- Research an account before the call
- Draft follow-up emails
- Update CRM fields from a call note
- Generate a first-pass proposal
- Score inbound leads

## Never decide alone
- Run the discovery conversation
- Navigate a buying committee
- Handle the objection that is really fear
- Walk away from a bad-fit deal

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a pre-call brief agent and a CRM hygiene loop, then track win rate on deals where you only did the human parts.
`,legacyMonthly:175,leanMonthly:20,monthlySave:155},{id:"telemarketer",title:"Telemarketer",aliases:["cold caller","inside sales caller"],category:"Sales",salary:33680,exposure:89,window:"Q1 2027",ai:[["Dial and deliver a script","Voice agents already do this."],["Qualify on a checklist","Scripted qualification is automated."],["Leave voicemails","Drops are software."],["Log dispositions","CRM updates are bot work."],["Send the follow-up SMS","Sequences are cheap."]],human:[["Handle a live objection that leaves the script","Unscripted conversation is the remaining slice."],["Know when to stop calling","Judgment and compliance matter."],["Hand a warm lead to a closer with context","The handoff is human."],["Protect the brand on a bad call","Tone is a risk."]],escapes:[{title:"Sales Development Rep",salary:62e3,risk:48,bridge:"Move to researched outbound and real conversations.",track:"none"},{title:"Customer Success Associate",salary:58e3,risk:42,bridge:"Shift to existing customers.",track:"none"},{title:"Conversation AI Operator",salary:78e3,risk:34,bridge:"Run and evaluate the voice agents replacing the queue.",track:"ai"}],pivot:"Scripted dialing is over. Move to real conversations or to operating the voice agents.",project:"Build a call-review pack: transcripts, objection tags, and a handoff note a closer would actually use.",weeks:{m1:["List every weekly Telemarketer task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Scripted dialing is over. Move to real conversations or to operating the voice agents.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a call-review pack: transcripts, objection tags, and a handoff note a closer would actually use."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Telemarketer task autopsy",body:`You are a sharp operator in Telemarketer. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Telemarketer task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Telemarketer task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Telemarketer: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Five9",0],["Orum",0],["Aircall",30]],lean:[["Claude agent seat",20],["Call review sheet",0]],claudeMd:`# CLAUDE.md — Telemarketer 2027 Agent Config

You are the operating agent for a Telemarketer. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 89%
- Kill window: Q1 2027
- Pivot: Scripted dialing is over. Move to real conversations or to operating the voice agents.

## Always automate
- Dial and deliver a script
- Qualify on a checklist
- Leave voicemails
- Log dispositions
- Send the follow-up SMS

## Never decide alone
- Handle a live objection that leaves the script
- Know when to stop calling
- Hand a warm lead to a closer with context
- Protect the brand on a bad call

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a call-review pack: transcripts, objection tags, and a handoff note a closer would actually use.
`,legacyMonthly:30,leanMonthly:20,monthlySave:10},{id:"real-estate-agent",title:"Real Estate Agent",aliases:["realtor","real estate"],category:"Sales",salary:56e3,exposure:39,window:"2028",ai:[["Write a listing description","First-draft copy is cheap."],["Pull comps","Public data gathering is automated."],["Schedule showings","Calendar work is bot work."],["Send drip emails","Nurture sequences are done."],["Generate a market snapshot","Reporting is instant."]],human:[["Price the house with local judgment","The number is a negotiation, not a formula."],["Walk a nervous buyer through the decision","Trust is the product."],["Negotiate inspection and repair","The deal happens in the conversation."],["Be present at the showing and the closing","Physical presence still sells."]],escapes:[{title:"Real Estate Team Lead",salary:98e3,risk:30,bridge:"Build a team and own the pipeline system.",track:"none"},{title:"Transaction Coordinator",salary:62e3,risk:42,bridge:"Specialize in the file and the close.",track:"none"},{title:"Real Estate Analyst",salary:85e3,risk:38,bridge:"Move toward underwriting and investment.",track:"ai"}],pivot:"Automate listings, comps drafts, and drips. Keep pricing judgment, negotiation, and presence.",project:"Build a listing + comps assistant and a client update cadence, then document one closed deal's human moments.",weeks:{m1:["List every weekly Real Estate Agent task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Automate listings, comps drafts, and drips. Keep pricing judgment, negotiation, and presence.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a listing + comps assistant and a client update cadence, then document one closed deal's human moments."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Real Estate Agent task autopsy",body:`You are a sharp operator in Real Estate Agent. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Real Estate Agent task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Real Estate Agent task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Real Estate Agent: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["kvCORE",0],["Follow Up Boss",0],["Canva",15]],lean:[["Claude agent seat",20],["MLS exports",0]],claudeMd:`# CLAUDE.md — Real Estate Agent 2027 Agent Config

You are the operating agent for a Real Estate Agent. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 39%
- Kill window: 2028
- Pivot: Automate listings, comps drafts, and drips. Keep pricing judgment, negotiation, and presence.

## Always automate
- Write a listing description
- Pull comps
- Schedule showings
- Send drip emails
- Generate a market snapshot

## Never decide alone
- Price the house with local judgment
- Walk a nervous buyer through the decision
- Negotiate inspection and repair
- Be present at the showing and the closing

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a listing + comps assistant and a client update cadence, then document one closed deal's human moments.
`,legacyMonthly:15,leanMonthly:20,monthlySave:0},{id:"insurance-agent",title:"Insurance Agent",aliases:["insurance broker"],category:"Sales",salary:59290,exposure:58,window:"Q3 2027",ai:[["Quote standard personal lines","Comparative rating is software."],["Prefill applications","Data entry is gone."],["Send renewal reminders","Retention nudges are automated."],["Explain a standard coverage FAQ","Retrieval is instant."],["Collect claim intake facts","Forms are bot work."]],human:[["Design coverage for a messy household or business","Advice is the product."],["Sit with a client after a loss","The hard conversation is human."],["Place a risk the standard market rejects","Judgment and relationships matter."],["Own the E&O exposure of bad advice","Accountability is personal."]],escapes:[{title:"Commercial Lines Producer",salary:98e3,risk:36,bridge:"Move to complex business risk.",track:"none"},{title:"Claims Advocate",salary:72e3,risk:40,bridge:"Own the client through the loss.",track:"none"},{title:"Insurance Operations Lead",salary:9e4,risk:34,bridge:"Run quoting systems and AI service.",track:"ai"}],pivot:"Commodity quotes are software. Sell advice, placement, and the claim conversation.",project:"Build a coverage-review assistant that prepares the questions, while you own the recommendation.",weeks:{m1:["List every weekly Insurance Agent task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Commodity quotes are software. Sell advice, placement, and the claim conversation.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a coverage-review assistant that prepares the questions, while you own the recommendation."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Insurance Agent task autopsy",body:`You are a sharp operator in Insurance Agent. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Insurance Agent task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Insurance Agent task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Insurance Agent: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Applied Epic",0],["EZLynx",0],["HawkSoft",0]],lean:[["Claude agent seat",20],["Coverage checklist",0]],claudeMd:`# CLAUDE.md — Insurance Agent 2027 Agent Config

You are the operating agent for a Insurance Agent. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 58%
- Kill window: Q3 2027
- Pivot: Commodity quotes are software. Sell advice, placement, and the claim conversation.

## Always automate
- Quote standard personal lines
- Prefill applications
- Send renewal reminders
- Explain a standard coverage FAQ
- Collect claim intake facts

## Never decide alone
- Design coverage for a messy household or business
- Sit with a client after a loss
- Place a risk the standard market rejects
- Own the E&O exposure of bad advice

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a coverage-review assistant that prepares the questions, while you own the recommendation.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"high-school-teacher",title:"High School Teacher",aliases:["teacher","educator"],category:"Education",salary:65220,exposure:26,window:"2028+",ai:[["Draft lesson outlines","Planning drafts are cheap."],["Generate quiz questions","Item writing is automated."],["Grade multiple-choice and short factual answers","Routine grading is software."],["Write parent update templates","Comms drafts are instant."],["Differentiate a worksheet","Variant generation is free."]],human:[["Hold a room of teenagers","Presence and authority are the job."],["Notice the student who is lost or in trouble","Care is human."],["Teach the idea that did not land the first time","Adaptation is live."],["Grade the essay for thinking, not keywords","Judgment is the craft."]],escapes:[{title:"Instructional Coach",salary:78e3,risk:28,bridge:"Help other teachers use AI without losing the classroom.",track:"degree"},{title:"Curriculum Designer",salary:82e3,risk:40,bridge:"Move into materials and assessment design.",track:"none"},{title:"School Counselor",salary:65e3,risk:22,bridge:"Deepen the human support role.",track:"degree"}],pivot:"Let AI draft and grade the routine. Keep the room, the relationship, and the thinking.",project:"Build a lesson + quiz assistant with your standards, and a grading rubric you still apply to real student thinking.",weeks:{m1:["List every weekly High School Teacher task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Let AI draft and grade the routine. Keep the room, the relationship, and the thinking.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a lesson + quiz assistant with your standards, and a grading rubric you still apply to real student thinking."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"High School Teacher task autopsy",body:`You are a sharp operator in High School Teacher. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this High School Teacher task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a High School Teacher task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a High School Teacher: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Teachers Pay Teachers",0],["Kahoot",0],["Turnitin",0]],lean:[["Claude agent seat",20],["Rubric bank",0]],claudeMd:`# CLAUDE.md — High School Teacher 2027 Agent Config

You are the operating agent for a High School Teacher. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 26%
- Kill window: 2028+
- Pivot: Let AI draft and grade the routine. Keep the room, the relationship, and the thinking.

## Always automate
- Draft lesson outlines
- Generate quiz questions
- Grade multiple-choice and short factual answers
- Write parent update templates
- Differentiate a worksheet

## Never decide alone
- Hold a room of teenagers
- Notice the student who is lost or in trouble
- Teach the idea that did not land the first time
- Grade the essay for thinking, not keywords

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a lesson + quiz assistant with your standards, and a grading rubric you still apply to real student thinking.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"tutor",title:"Tutor",aliases:["academic tutor","test prep tutor"],category:"Education",salary:4e4,exposure:48,window:"Q4 2027",ai:[["Explain a standard concept","Models already tutor common topics."],["Generate practice problems","Item banks are free."],["Grade routine homework","Checking is automated."],["Make a study schedule","Planning is cheap."],["Translate a textbook paragraph","Simplification is instant."]],human:[["Diagnose why this student is stuck","The misconception is personal."],["Keep a discouraged student in the chair","Motivation is human."],["Adapt in the moment","Live teaching still wins."],["Prepare a student for the oral or the interview","Performance coaching is relational."]],escapes:[{title:"Learning Designer",salary:74500,risk:40,bridge:"Build the materials and the AI tutor rules.",track:"none"},{title:"Academic Coach",salary:62e3,risk:32,bridge:"Own habits, planning, and accountability.",track:"none"},{title:"AI Tutor Operator",salary:8e4,risk:34,bridge:"Design and evaluate subject-specific tutors.",track:"ai"}],pivot:"Explanation is cheap. Sell diagnosis, motivation, and live adaptation.",project:"Build a practice-problem agent for one subject and a diagnostic checklist you use in live sessions.",weeks:{m1:["List every weekly Tutor task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Explanation is cheap. Sell diagnosis, motivation, and live adaptation.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a practice-problem agent for one subject and a diagnostic checklist you use in live sessions."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Tutor task autopsy",body:`You are a sharp operator in Tutor. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Tutor task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Tutor task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Tutor: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Tutor.com tools",0],["Chegg",0],["Quizlet Plus",0]],lean:[["Claude agent seat",20],["Misconception log",0]],claudeMd:`# CLAUDE.md — Tutor 2027 Agent Config

You are the operating agent for a Tutor. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 48%
- Kill window: Q4 2027
- Pivot: Explanation is cheap. Sell diagnosis, motivation, and live adaptation.

## Always automate
- Explain a standard concept
- Generate practice problems
- Grade routine homework
- Make a study schedule
- Translate a textbook paragraph

## Never decide alone
- Diagnose why this student is stuck
- Keep a discouraged student in the chair
- Adapt in the moment
- Prepare a student for the oral or the interview

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a practice-problem agent for one subject and a diagnostic checklist you use in live sessions.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"instructional-designer",title:"Instructional Designer",aliases:["learning designer","curriculum designer"],category:"Education",salary:74500,exposure:62,window:"Q3 2027",ai:[["Turn a SME dump into a course outline","Structuring is cheap."],["Draft slides and quiz items","Production is automated."],["Write learning objectives from a brief","Template design is instant."],["Generate scenario variants","Volume is free."],["Format a course for an LMS","Mechanical packaging is done."]],human:[["Decide what performance change the course must cause","Design starts with the job, not the slides."],["Interview the SME for the real task","Access and judgment matter."],["Cut content that does not change behavior","Editorial courage is the craft."],["Evaluate whether learners can now do the work","Assessment of performance is human."]],escapes:[{title:"Learning Experience Designer",salary:98e3,risk:38,bridge:"Own the learner journey and the performance outcome.",track:"none"},{title:"Enablement Lead",salary:12e4,risk:34,bridge:"Tie learning to revenue or operational metrics.",track:"degree"},{title:"AI Learning Operator",salary:11e4,risk:32,bridge:"Build tutors and evals, not only courses.",track:"ai"}],pivot:"Stop producing slides. Own the performance outcome and the evaluation.",project:"Redesign one course around a job task, with an AI tutor for practice and a human performance check.",weeks:{m1:["List every weekly Instructional Designer task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Stop producing slides. Own the performance outcome and the evaluation.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Redesign one course around a job task, with an AI tutor for practice and a human performance check."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Instructional Designer task autopsy",body:`You are a sharp operator in Instructional Designer. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Instructional Designer task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Instructional Designer task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Instructional Designer: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Articulate",0],["Captivate",0],["Synthesia",0]],lean:[["Claude agent seat",20],["LMS free tier",0]],claudeMd:`# CLAUDE.md — Instructional Designer 2027 Agent Config

You are the operating agent for a Instructional Designer. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 62%
- Kill window: Q3 2027
- Pivot: Stop producing slides. Own the performance outcome and the evaluation.

## Always automate
- Turn a SME dump into a course outline
- Draft slides and quiz items
- Write learning objectives from a brief
- Generate scenario variants
- Format a course for an LMS

## Never decide alone
- Decide what performance change the course must cause
- Interview the SME for the real task
- Cut content that does not change behavior
- Evaluate whether learners can now do the work

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Redesign one course around a job task, with an AI tutor for practice and a human performance check.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"architect",title:"Architect",aliases:["building architect"],category:"Design",salary:93310,exposure:35,window:"2028",ai:[["Generate massing and plan variants","Early exploration is cheap."],["Draft code-summary notes","Checklist research is faster."],["Produce presentation renders","Image generation is abundant."],["Write a first-pass spec section","Template specs are automated."],["Update drawing sheets after a known change","Mechanical revisions are cheaper."]],human:[["Set the parti and the experience of the building","Architecture is a spatial idea."],["Reconcile code, client, budget, and site","The synthesis is the profession."],["Stamp and own the documents","Liability is personal."],["Run the meeting where the design survives contact with reality","Coordination is human."]],escapes:[{title:"Project Architect",salary:11e4,risk:28,bridge:"Own delivery, consultants, and the stamp path.",track:"degree"},{title:"Computational Designer",salary:12e4,risk:32,bridge:"Pair design judgment with parametric and AI tools.",track:"ai"},{title:"Owner's Representative",salary:115e3,risk:30,bridge:"Move to the client side of delivery.",track:"degree"}],pivot:"Let tools generate options. You own the idea, the synthesis, and the stamp.",project:"Run a small project where agents produce options and code notes, and you publish the decision log and drawing set.",weeks:{m1:["List every weekly Architect task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Let tools generate options. You own the idea, the synthesis, and the stamp.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Run a small project where agents produce options and code notes, and you publish the decision log and drawing set."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Architect task autopsy",body:`You are a sharp operator in Architect. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Architect task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Architect task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Architect: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Revit",0],["Enscape",0],["Bluebeam",0]],lean:[["Claude agent seat",20],["Open BIM tools",0]],claudeMd:`# CLAUDE.md — Architect 2027 Agent Config

You are the operating agent for a Architect. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 35%
- Kill window: 2028
- Pivot: Let tools generate options. You own the idea, the synthesis, and the stamp.

## Always automate
- Generate massing and plan variants
- Draft code-summary notes
- Produce presentation renders
- Write a first-pass spec section
- Update drawing sheets after a known change

## Never decide alone
- Set the parti and the experience of the building
- Reconcile code, client, budget, and site
- Stamp and own the documents
- Run the meeting where the design survives contact with reality

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Run a small project where agents produce options and code notes, and you publish the decision log and drawing set.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"civil-engineer",title:"Civil Engineer",aliases:["structural engineer"],category:"Trades",salary:95890,exposure:33,window:"2028",ai:[["Run standard calculations from known inputs","Routine calcs are software."],["Draft a report skeleton","Template reporting is cheap."],["Extract quantities","Takeoff is faster."],["Check a drawing against a checklist","First-pass QA is automated."],["Summarize permit comments","Compression is instant."]],human:[["Choose the design that fits the site and the failure mode","Judgment is the license."],["Stamp and own the risk","Accountability is personal."],["Resolve the field condition the model missed","Site reality still wins."],["Coordinate agencies and contractors","The project is a negotiation."]],escapes:[{title:"Project Engineer / PM",salary:115e3,risk:28,bridge:"Move toward delivery and decisions.",track:"degree"},{title:"Water / structural specialist",salary:12e4,risk:26,bridge:"Deepen into a harder technical niche.",track:"degree"},{title:"Infrastructure AI Analyst",salary:125e3,risk:30,bridge:"Own modeling tools and review standards.",track:"ai"}],pivot:"Routine calcs can automate. Keep the design judgment, the stamp, and the field.",project:"Build a calc + checklist assistant for one standard design type, with a review log you sign.",weeks:{m1:["List every weekly Civil Engineer task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Routine calcs can automate. Keep the design judgment, the stamp, and the field.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a calc + checklist assistant for one standard design type, with a review log you sign."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Civil Engineer task autopsy",body:`You are a sharp operator in Civil Engineer. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Civil Engineer task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Civil Engineer task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Civil Engineer: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Civil 3D",0],["Bluebeam",0],["ProjectWise",0]],lean:[["Claude agent seat",20],["Calc workbook",0]],claudeMd:`# CLAUDE.md — Civil Engineer 2027 Agent Config

You are the operating agent for a Civil Engineer. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 33%
- Kill window: 2028
- Pivot: Routine calcs can automate. Keep the design judgment, the stamp, and the field.

## Always automate
- Run standard calculations from known inputs
- Draft a report skeleton
- Extract quantities
- Check a drawing against a checklist
- Summarize permit comments

## Never decide alone
- Choose the design that fits the site and the failure mode
- Stamp and own the risk
- Resolve the field condition the model missed
- Coordinate agencies and contractors

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a calc + checklist assistant for one standard design type, with a review log you sign.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"chef",title:"Chef",aliases:["cook","head chef"],category:"Trades",salary:58920,exposure:17,window:"2030+",ai:[["Scale a recipe","Math is done."],["Write a prep list","Planning drafts are cheap."],["Cost a menu from invoices","Spreadsheet work is automated."],["Generate a special description","Copy is instant."],["Schedule a simple prep day","Templates help."]],human:[["Taste and correct the dish","The palate is the craft."],["Run the line under pressure","Service is physical and live."],["Invent a dish that fits the room","Creativity is situated."],["Lead the kitchen","People and standards are the job."]],escapes:[{title:"Head Chef / Culinary Lead",salary:72e3,risk:14,bridge:"Deepen leadership and the menu.",track:"none"},{title:"Food Product Developer",salary:78e3,risk:28,bridge:"Move toward scalable recipes and testing.",track:"none"},{title:"Kitchen Operations Manager",salary:8e4,risk:24,bridge:"Own cost, labor, and systems.",track:"ai"}],pivot:"Let software cost and scale. Keep taste, the line, and the kitchen.",project:"Build a recipe-costing assistant and document one service where you used it to protect margin without dulling the food.",weeks:{m1:["List every weekly Chef task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Let software cost and scale. Keep taste, the line, and the kitchen.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Build a recipe-costing assistant and document one service where you used it to protect margin without dulling the food."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Chef task autopsy",body:`You are a sharp operator in Chef. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Chef task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Chef task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Chef: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["MarketMan",0],["Toast",0],["BlueCart",0]],lean:[["Claude agent seat",20],["Costing sheet",0]],claudeMd:`# CLAUDE.md — Chef 2027 Agent Config

You are the operating agent for a Chef. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 17%
- Kill window: 2030+
- Pivot: Let software cost and scale. Keep taste, the line, and the kitchen.

## Always automate
- Scale a recipe
- Write a prep list
- Cost a menu from invoices
- Generate a special description
- Schedule a simple prep day

## Never decide alone
- Taste and correct the dish
- Run the line under pressure
- Invent a dish that fits the room
- Lead the kitchen

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Build a recipe-costing assistant and document one service where you used it to protect margin without dulling the food.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"photographer",title:"Photographer",aliases:["photo","commercial photographer"],category:"Media",salary:42e3,exposure:54,window:"Q4 2027",ai:[["Cull a large shoot","Selection drafts are automated."],["Batch color and crop","Routine post is cheap."],["Remove backgrounds","Cleanup is done."],["Generate captions and delivery galleries","Admin is instant."],["Retouch standard product shots","Commodity retouch is automated."]],human:[["Direct the subject","The picture is made before the shutter."],["See the frame in a messy room","Taste is the craft."],["Light a scene that has to feel true","Physical craft still matters."],["Own the hero image","The one shot people pay for is still human."]],escapes:[{title:"Commercial Photographer / Director",salary:78e3,risk:36,bridge:"Move toward direction and campaigns.",track:"none"},{title:"Photo Editor",salary:7e4,risk:40,bridge:"Own selection and story.",track:"none"},{title:"Visual Content Operator",salary:82e3,risk:34,bridge:"Run the production pipeline and keep the hero shot.",track:"ai"}],pivot:"Automate cull and batch post. Keep direction, light, and the hero frame.",project:"Shoot one set where AI culls and batches, and you publish the selects with the direction notes.",weeks:{m1:["List every weekly Photographer task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Automate cull and batch post. Keep direction, light, and the hero frame.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Shoot one set where AI culls and batches, and you publish the selects with the direction notes."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Photographer task autopsy",body:`You are a sharp operator in Photographer. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Photographer task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Photographer task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Photographer: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Adobe Lightroom",12],["Capture One",0],["Pixieset",0]],lean:[["Claude agent seat",20],["Local RAW workflow",0]],claudeMd:`# CLAUDE.md — Photographer 2027 Agent Config

You are the operating agent for a Photographer. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 54%
- Kill window: Q4 2027
- Pivot: Automate cull and batch post. Keep direction, light, and the hero frame.

## Always automate
- Cull a large shoot
- Batch color and crop
- Remove backgrounds
- Generate captions and delivery galleries
- Retouch standard product shots

## Never decide alone
- Direct the subject
- See the frame in a messy room
- Light a scene that has to feel true
- Own the hero image

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Shoot one set where AI culls and batches, and you publish the selects with the direction notes.
`,legacyMonthly:12,leanMonthly:20,monthlySave:0},{id:"animator",title:"Animator",aliases:["motion designer","3d animator"],category:"Media",salary:99700,exposure:65,window:"Q3 2027",ai:[["In-between routine motion","Interpolation is automated."],["Clean up line boil","Mechanical cleanup is cheap."],["Generate layout variants","Exploration is free."],["Lip-sync a simple pass","First-pass sync is fast."],["Render farm admin","Queue work is software."]],human:[["Act the shot","Performance is the craft."],["Choose timing and staging","Taste is the job."],["Direct a sequence","Story beats still need a person."],["Own the final polish on the hero shot","The last frames sell the work."]],escapes:[{title:"Animation Director",salary:13e4,risk:32,bridge:"Move from shots to performance direction.",track:"none"},{title:"Technical Animator",salary:12e4,risk:34,bridge:"Own rigs, pipelines, and AI tools.",track:"ai"},{title:"Motion Designer",salary:99700,risk:42,bridge:"Shift toward designed motion systems.",track:"none"}],pivot:"Let tools handle in-betweens. You own acting, timing, and direction.",project:"Animate one shot where AI assists cleanup and in-betweens, and you publish the performance notes.",weeks:{m1:["List every weekly Animator task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Let tools handle in-betweens. You own acting, timing, and direction.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Animate one shot where AI assists cleanup and in-betweens, and you publish the performance notes."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Animator task autopsy",body:`You are a sharp operator in Animator. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Animator task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Animator task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Animator: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["Toon Boom",0],["Maya",0],["Runway",0]],lean:[["Blender",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — Animator 2027 Agent Config

You are the operating agent for a Animator. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 65%
- Kill window: Q3 2027
- Pivot: Let tools handle in-betweens. You own acting, timing, and direction.

## Always automate
- In-between routine motion
- Clean up line boil
- Generate layout variants
- Lip-sync a simple pass
- Render farm admin

## Never decide alone
- Act the shot
- Choose timing and staging
- Direct a sequence
- Own the final polish on the hero shot

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Animate one shot where AI assists cleanup and in-betweens, and you publish the performance notes.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"research-analyst",title:"Research Analyst",aliases:["market researcher","research associate"],category:"Finance",salary:78e3,exposure:73,window:"Q2 2027",ai:[["Summarize reports and transcripts","Compression is instant."],["Build a source table","Extraction is cheap."],["Draft a literature scan","First-pass research is automated."],["Chart a public dataset","Mechanical viz is done."],["Generate interview guides","Templates are free."]],human:[["Choose the question that matters","Research fails at framing."],["Talk to the person who knows","Primary research is human."],["Weigh conflicting evidence","Judgment is the product."],["Write the implication, not the dump","The client pays for the so-what."]],escapes:[{title:"Insights Lead",salary:115e3,risk:36,bridge:"Own the question and the decision.",track:"degree"},{title:"Competitive Intelligence Manager",salary:12e4,risk:34,bridge:"Tie research to strategy.",track:"none"},{title:"Research Operations, AI",salary:11e4,risk:32,bridge:"Run the synthesis pipeline and the quality bar.",track:"ai"}],pivot:"Automate the scan. Own the question, the primary source, and the implication.",project:"Deliver one insight memo where agents build the source table and you own interviews and the recommendation.",weeks:{m1:["List every weekly Research Analyst task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Automate the scan. Own the question, the primary source, and the implication.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Deliver one insight memo where agents build the source table and you own interviews and the recommendation."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Research Analyst task autopsy",body:`You are a sharp operator in Research Analyst. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Research Analyst task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Research Analyst task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Research Analyst: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["AlphaSense",0],["Qualtrics",0],["Dovetail",0]],lean:[["Claude agent seat",20],["Source table",0]],claudeMd:`# CLAUDE.md — Research Analyst 2027 Agent Config

You are the operating agent for a Research Analyst. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 73%
- Kill window: Q2 2027
- Pivot: Automate the scan. Own the question, the primary source, and the implication.

## Always automate
- Summarize reports and transcripts
- Build a source table
- Draft a literature scan
- Chart a public dataset
- Generate interview guides

## Never decide alone
- Choose the question that matters
- Talk to the person who knows
- Weigh conflicting evidence
- Write the implication, not the dump

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Deliver one insight memo where agents build the source table and you own interviews and the recommendation.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"cashier",title:"Cashier",aliases:["checkout clerk","retail cashier"],category:"Operations",salary:29720,exposure:81,window:"Q2 2027",ai:[["Scan and total a basket","Self-checkout already does this."],["Apply standard discounts","Rules are software."],["Process a routine return","Policy lookup is automated."],["Print receipts and close a drawer count draft","Mechanical close is cheaper."],["Answer price checks","Lookup is instant."]],human:[["Handle the exception at the lane","The angry return and the broken scanner still need a person."],["Watch for theft and distress","Presence matters."],["Help a customer who cannot use the kiosk","Service is human."],["Own the cash variance","Accountability is personal."]],escapes:[{title:"Shift Supervisor",salary:42e3,risk:40,bridge:"Move into floor leadership.",track:"none"},{title:"Customer Support Specialist",salary:42600,risk:86,bridge:"Only as a bridge; this is also highly exposed.",track:"none"},{title:"Retail Operations Coordinator",salary:52e3,risk:38,bridge:"Own inventory, exceptions, and store systems.",track:"ai"}],pivot:"The lane is automating. Move to exceptions, supervision, and store operations.",project:"Learn inventory and exception workflows, and document a shift playbook for kiosk + human backup.",weeks:{m1:["List every weekly Cashier task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: The lane is automating. Move to exceptions, supervision, and store operations.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Learn inventory and exception workflows, and document a shift playbook for kiosk + human backup."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"Cashier task autopsy",body:`You are a sharp operator in Cashier. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this Cashier task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a Cashier task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a Cashier: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["POS suite",0],["scheduling app",0],["loss prevention tool",0]],lean:[["Store SOPs",0],["Claude agent seat",20]],claudeMd:`# CLAUDE.md — Cashier 2027 Agent Config

You are the operating agent for a Cashier. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 81%
- Kill window: Q2 2027
- Pivot: The lane is automating. Move to exceptions, supervision, and store operations.

## Always automate
- Scan and total a basket
- Apply standard discounts
- Process a routine return
- Print receipts and close a drawer count draft
- Answer price checks

## Never decide alone
- Handle the exception at the lane
- Watch for theft and distress
- Help a customer who cannot use the kiosk
- Own the cash variance

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Learn inventory and exception workflows, and document a shift playbook for kiosk + human backup.
`,legacyMonthly:0,leanMonthly:20,monthlySave:0},{id:"prompt-engineer",title:"AI Workflow Operator",aliases:["prompt engineer","ai operator","automation specialist"],category:"Tech",salary:125e3,exposure:70,window:"Q3 2027",ai:[["Write a first-pass prompt","Prompt drafting is itself automated."],["Generate eval cases from a spec","Test writing is cheap."],["Document a workflow","Docs are instant."],["Compare two model outputs","Scoring drafts are fast."],["Wrap a prompt in a simple script","Boilerplate is done."]],human:[["Define what good looks like","Evaluation is the scarce skill."],["Find the failure the demo hid","Skepticism is the job."],["Integrate the workflow into real operations","Adoption is human."],["Own the risk when the agent acts","Someone is accountable."]],escapes:[{title:"AI Systems Engineer",salary:168e3,risk:28,bridge:"Move from prompts to production systems and evals.",track:"ai"},{title:"AI Product Manager",salary:165e3,risk:30,bridge:"Own the user outcome of the workflow.",track:"degree"},{title:"Automation Lead",salary:14e4,risk:32,bridge:"Run agent operations for a team.",track:"ai"}],pivot:"Prompt writing is already commoditized. Own evals, integration, and production risk.",project:"Ship one production workflow with an eval set, a rollback, and a weekly failure review.",weeks:{m1:["List every weekly AI Workflow Operator task and mark what an agent already finishes.","Build a 15-item eval set from real work you did last quarter.","Write the rules of good work for this role into a CLAUDE.md. Pivot: Prompt writing is already commoditized. Own evals, integration, and production risk.","Ship one workflow where you only review agent output."],m2:["Measure pass rate on the eval set and publish the misses.","Remove one recurring chore completely.","Add a human exception queue for the cases that must not be automated.","Start the portfolio project: Ship one production workflow with an eval set, a rollback, and a weekly failure review."],m3:["Turn the workflow into a playbook with owners and a kill switch.","Show before/after time and quality to a manager or client.","Publish a short case study.","Use the shipped project to apply for the adjacent 2027 role."]},prompts:[{title:"AI Workflow Operator task autopsy",body:`You are a sharp operator in AI Workflow Operator. Split this week's work into automate now, assist, and human-only. For each automate item, give the exact prompt and the review check.

Work log:
[paste]`},{title:"First draft with a review bar",body:`Produce a first draft for this AI Workflow Operator task. Then score it against a strict review bar and list what a human must still check.

Task:
[paste]`},{title:"Exception finder",body:`Here is agent output for a AI Workflow Operator task. Find the plausible mistakes, missing context, and anything that would create legal, financial, or customer harm.

Output:
[paste]`},{title:"Weekly operating memo",body:`Write a 200-word memo for a AI Workflow Operator: what the agents handled, what I decided, what broke, and the one skill to practice next week.

Notes:
[paste]`}],saas:[["PromptLayer",0],["LangSmith",0],["Zapier",20]],lean:[["Claude agent seat",20],["Eval sheet in git",0]],claudeMd:`# CLAUDE.md — AI Workflow Operator 2027 Agent Config

You are the operating agent for a AI Workflow Operator. Your job is to remove repetitive work and protect the human decisions that still carry risk.

## Role reality
- AI exposure: 70%
- Kill window: Q3 2027
- Pivot: Prompt writing is already commoditized. Own evals, integration, and production risk.

## Always automate
- Write a first-pass prompt
- Generate eval cases from a spec
- Document a workflow
- Compare two model outputs
- Wrap a prompt in a simple script

## Never decide alone
- Define what good looks like
- Find the failure the demo hid
- Integrate the workflow into real operations
- Own the risk when the agent acts

## Operating rules
1. Ask for the source document, numbers, or constraint before drafting.
2. Separate facts, assumptions, and recommendations.
3. Flag anything that needs a license, a signature, a safety check, or a customer-facing promise.
4. Prefer a short decision memo over a long generic answer.
5. End with: what you did, what you refused to do, and what the human must verify.

## Portfolio project
Ship one production workflow with an eval set, a rollback, and a weekly failure review.
`,legacyMonthly:20,leanMonthly:20,monthlySave:0}];
const jaJobKinds={
 medical:["Prepare clinical drafts and organize records","Requires in-person care, clinical judgment, and responsibility for patients.","Use AI to cut paperwork and spend more time on hands-on care and patient trust."],
 trades:["Plan physical work","Requires practiced hands, on-site judgment, and responsibility for safety.","Automate estimates and paperwork while deepening the hands-on craft customers pay for."],
 logistics:["Organize logistics","Physical exceptions and changing conditions need someone on the ground.","Use AI for planning and become the person who handles exceptions and supervises automated equipment."],
 emergency:["Organize emergency information","Emergencies demand immediate judgment and personal accountability.","Reduce reporting work with AI and build expertise in incident leadership and field response."],
 transport:["Plan transport","Safe operation requires awareness of changing real-world conditions.","Use automated planning tools and build expertise in safety and handling disruptions."],
 service:["Handle service administration","In-person service depends on dexterity, timing, and personal attention.","Automate back-office tasks and stand out through personal service and repeat customers."],
 care:["Organize support work","People need trust, empathy, and support adapted to their circumstances.","Use AI for administration and focus on relationships and personalized support."],
 education:["Prepare learning materials","Teaching requires understanding people and adapting in real time.","Use AI to prepare materials and focus on mentoring, critical thinking, and in-person guidance."],
 creative:["Prepare creative drafts","Taste, live coordination, and personal expectations remain human strengths.","Use AI for first drafts and logistics, and own the client experience and live decisions."],
 sales:["Prepare customer information","Trust, negotiation, and responsibility for complex outcomes depend on people.","Automate routine requests and specialize in complex needs, negotiation, and long-term relationships."],
 finance:["Analyze financial information","High-stakes financial decisions require accountability and judgment.","Use AI for routine analysis and move toward risk review and decision ownership."],
 management:["Coordinate team operations","Leadership requires resolving conflicts, setting priorities, and owning outcomes.","Delegate reporting to AI and lead the people, priorities, and difficult tradeoffs behind the results."],
 desk:["Process digital work","Quality, context, and accountability require a person to own the result.","Turn repeatable desk work into supervised AI workflows and own quality control and final decisions."]
};

function jaMakeJob(row){
 const [title,category,salary,exposure,kind,aliases,aiText,humanText,pivotText]=row;
 const k=jaJobKinds[kind]||jaJobKinds.desk;
 const split=v=>Array.isArray(v)?v:String(v||"").split(";").map(x=>x.trim()).filter(Boolean);
 const ai=split(aiText).map(t=>[t,"AI can prepare a first pass for this task; a "+title+" should review it before relying on the result."]);
 const human=split(humanText).map(t=>[t,k[1]]);
 const window=exposure>=70?"Q2 2027":exposure>=50?"Q4 2027":exposure>=30?"2028":"2030+";
 const escapes=split(pivotText).map((t,i)=>({
   title:t,
   salary:Math.round(salary*[1.18,1.28,1.36][i]/1000)*1000,
   risk:Math.max(9,Math.min(65,Math.round(exposure*[.68,.82,.62][i]))),
   bridge:i===0?"Build on your experience as "+title+" and take responsibility for more complex work.":i===1?"Combine your field expertise with the ability to evaluate and supervise AI tools.":"Move into mentoring, coordination, or specialist work where trust and accountability matter.",
   track:i===1?"ai":"none"
 }));
 const pivot=k[2];
 const project="Create a "+title+" workflow that uses AI to "+ai[0][0].charAt(0).toLowerCase()+ai[0][0].slice(1)+", with a human review checklist and a before-and-after case study.";
 const weeks={
  m1:["List every weekly "+title+" task and mark what AI can already help with.","Collect 10 anonymized examples and record how long each task takes.","Write a quality checklist. Pivot: "+pivot,"Try AI on one low-risk task and review every result."],
  m2:["Measure time saved and record every error the AI makes.","Add a checklist for exceptions that must stay human.","Remove one recurring administrative chore.","Start the portfolio project: "+project],
  m3:["Turn the workflow into a short playbook with clear human approvals.","Show before-and-after time and quality to a manager or client.","Publish a short case study without private or confidential information.","Use the case study to pursue the "+escapes[0].title+" role."]
 };
 const prompts=[
  {title:title+" task autopsy",body:"You are an experienced advisor to a "+title+". Split this week's work into automate now, assist with AI, and human-only. Include a review check for each task.\n\nWork log:\n[paste]"},
  {title:"First draft with a review bar",body:"Help me prepare a first draft for this task: "+ai[0][0]+". Separate facts from assumptions and list what I must verify before using the result.\n\nAnonymized input:\n[paste]"},
  {title:"Exception finder",body:"Review this work as an experienced "+title+". Flag safety issues, missing context, privacy concerns, and anything that needs qualified human approval.\n\nDraft:\n[paste]"},
  {title:"Weekly operating memo",body:"Write a 200-word memo for my work as a "+title+": what AI helped with, what I decided, what broke, and one skill to practice next week.\n\nNotes:\n[paste]"}
 ];
 const saas=[["Scheduling and admin software",20],["Document and reporting software",25],["Cloud storage",10]];
 const lean=[["Claude agent seat",20],["Shared docs and checklists",0]];
 const claudeMd="# CLAUDE.md — "+title+" 2027 Agent Config\n\nYou are the assistant for a "+title+". Reduce repetitive work and protect decisions that require human responsibility.\n\n## Role reality\n- AI exposure: "+exposure+"%\n- Timeframe: "+window+"\n- Pivot: "+pivot+"\n\n## Assist with\n"+ai.map(t=>"- "+t[0]).join("\n")+"\n\n## Never decide alone\n"+human.map(t=>"- "+t[0]).join("\n")+"\n\n## Operating rules\n1. Ask for source information when needed.\n2. Separate facts, assumptions, and recommendations.\n3. Remove confidential or personal information.\n4. Flag anything requiring a license, signature, safety check, or customer commitment.\n5. End with what the human must verify.\n\n## Portfolio project\n"+project;
 return {
  id:title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"custom-job",
  title,aliases:Array.isArray(aliases)?aliases:String(aliases||"").split(",").map(x=>x.trim()).filter(Boolean),
  category,salary,exposure,window,ai,human,escapes,pivot,project,weeks,prompts,saas,lean,claudeMd,
  legacyMonthly:55,leanMonthly:20,monthlySave:35
 };
}

// Additional built-in jobs
ee.push(...[["Doctor (Physician)","Healthcare",239200,27,"medical","doctor,physician,physicians,gp,family doctor,general practitioner,primary care doctor,md,internal medicine,pediatrician","Draft patient visit notes;Summarize medical histories;Flag drug interactions;Suggest differential diagnoses;Draft after-visit instructions;Prioritize routine lab results;Answer common after-care questions","Examine patients in person;Make final diagnoses with incomplete evidence;Deliver difficult news and support families;Manage emergencies and changing symptoms;Coordinate care across specialists","Primary Care Lead;Medical Director;Clinical Informatics Physician"],["Surgeon","Healthcare",373000,19,"medical","surgery,general surgeon,surgeons,surgeon doctor,orthopedic surgeon,cardiac surgeon,plastic surgeon","Summarize preoperative records;Draft operative notes;Propose surgical schedules;Review preoperative imaging;Prepare discharge instructions;Track surgical supply inventory;Draft postoperative follow-up plans","Perform surgery and adapt to unexpected anatomy;Control complications during an operation;Obtain informed consent;Lead the operating room team;Assess recovery at the bedside","Surgical Team Lead;Robotic Surgery Specialist;Chief of Surgery"],["Neurosurgeon","Healthcare",763000,17,"medical","neuro surgeon,brain surgeon,spine surgeon,neurosurgery,neurosurgical specialist,neurosurgeons","Map brain and spine imaging for review;Summarize neurological histories;Draft operative reports;Estimate surgical planning options;Schedule operating room resources;Compile postoperative monitoring trends;Draft patient recovery guides","Operate around nerves, brain, and spinal cord;Make intraoperative decisions when imaging differs from reality;Perform neurological examinations;Explain life-changing risks to families;Lead emergency neurological interventions","Skull Base Surgery Specialist;Surgical Navigation Lead;Neurosurgery Department Chair"],["Vet Tech (Veterinary Technician)","Healthcare",45700,24,"medical","vet tech,veterinary technician,veterinary tech,vet technician,veterinary nurse,vet assistant,veterinary assistant,rvt,cvt","Record animal vital-sign summaries;Prepare vaccination reminders;Summarize lab results;Manage clinic appointment schedules;Track medication and supply inventory;Draft pet-care instructions;Organize previous veterinary records","Handle and restrain frightened animals;Monitor anesthesia and assist in surgery;Draw blood and give treatments under supervision;Calm pets and their owners;Spot sudden changes in animal behavior","Veterinary Specialty Technician;Veterinary Practice Manager;Veterinary Technician Educator"],["Veterinarian","Healthcare",125000,25,"medical","vet,vets,veterinary doctor,veterinary surgeon,animal doctor,dvm,veterinarians","Summarize animal medical histories;Screen diagnostic images;Check veterinary drug interactions;Draft clinical records;Prepare owner discharge instructions;Review laboratory trends;Send vaccination and follow-up reminders","Examine animals that cannot describe symptoms;Perform animal surgery;Assess pain through hands-on observation;Make emergency treatment decisions;Support owners through difficult end-of-life decisions","Veterinary Specialist;Veterinary Clinic Owner;Veterinary Medical Director"],["Aircraft Mechanic","Trades",79000,22,"trades","aircraft technician,aviation mechanic,avionics technician,airplane mechanic,a&p mechanic,airframe mechanic,aerospace mechanic,aircraft maintenance","Search aircraft maintenance manuals;Draft maintenance log entries;Predict component replacement needs;Track parts and tool inventory;Schedule routine inspections;Summarize fault-code histories;Prepare compliance documentation","Inspect airframes and engines by hand;Diagnose faults using tactile and visual checks;Replace and repair aircraft components;Perform safety-critical return-to-service checks;Sign off work under aviation regulations","Aircraft Inspection Lead;Avionics Specialist;Aircraft Maintenance Supervisor"],["Ramp Agent","Operations",38000,23,"logistics","ramp worker,baggage handler,ramp handler,ground crew,airport ramp,aircraft loader,airline ramp agent","Build baggage loading plans;Track flight arrival changes;Assign ramp shifts;Generate cargo manifests;Record luggage scan exceptions;Schedule ground equipment checks;Draft shift handover notes","Load and unload baggage and cargo;Guide aircraft safely into gates;Operate belt loaders and tugs;Respond to weather and gate changes;Keep ground crews and aircraft clear of hazards","Ramp Supervisor;Aircraft Load Controller;Airport Operations Supervisor"],["Janitor","Operations",36000,14,"service","janitorial,cleaner,custodian,custodial worker,cleaning staff,housekeeper,cleaners","Plan cleaning routes;Track cleaning supply inventory;Schedule recurring cleaning tasks;Draft sanitation checklists;Record completed work requests;Estimate cleaning contracts;Summarize facility complaints","Clean irregular spaces and unexpected spills;Disinfect sensitive areas safely;Notice leaks, damage, and security issues;Respond to urgent requests in person;Handle waste and operate cleaning equipment","Custodial Supervisor;Facilities Maintenance Technician;Cleaning Business Owner"],["Anesthesiologist","Healthcare",340000,24,"medical","anaesthesiologist,anesthesia doctor,anaesthetist,anesthetist,crna,anesthesiology","Review preoperative patient histories;Draft anesthesia records;Trend intraoperative vital signs;Check medication interactions;Suggest preoperative lab summaries;Schedule anesthesia assignments;Prepare postoperative instructions","Administer and adjust anesthesia;Manage airways during emergencies;Interpret conflicting bedside signals;Assess patients before procedures;Guide recovery from anesthesia","Pain Medicine Physician;Anesthesia Department Lead;Critical Care Anesthesiologist"],["Dentist","Healthcare",179000,23,"medical","dentist,dental doctor,dds,dmd,orthodontist,dentists,dental surgeon","Flag possible cavities on dental X-rays;Draft treatment plan notes;Schedule patient appointments;Prepare insurance preauthorizations;Summarize dental records;Design initial crown models;Send recall reminders","Perform drilling, fillings, and extractions;Examine mouths for hidden disease;Choose treatment based on patient comfort;Manage anxious patients;Fit and adjust restorations in person","Dental Practice Owner;Dental Specialist;Dental Clinical Director"],["Physical Therapist","Healthcare",101000,20,"medical","physiotherapist,physio,physical therapy,pt,physical therapists,physiotherapists","Summarize initial assessment notes;Draft home exercise programs;Track rehabilitation progress;Prepare insurance documentation;Schedule therapy sessions;Demonstrate exercises through videos;Write discharge summaries","Assess movement through hands-on tests;Guide and correct exercises in person;Adapt treatment to pain and fatigue;Perform manual therapy;Motivate patients through long recoveries","Sports Physical Therapist;Rehabilitation Clinic Lead;Physical Therapy Clinical Specialist"],["Paramedic","Healthcare",58500,18,"medical","emt,emergency medical technician,ambulance medic,paramedics,ems,first responder","Document emergency patient reports;Suggest ambulance routing;Summarize dispatch information;Track ambulance medication stock;Prepare hospital handover notes;Schedule ambulance shifts;Review response-time trends","Assess patients in chaotic scenes;Perform emergency interventions;Make triage decisions under time pressure;Calm injured patients and families;Coordinate with hospitals during transport","Critical Care Paramedic;EMS Supervisor;EMS Training Officer"],["Firefighter","Trades",59000,12,"emergency","fire fighter,fireman,firewoman,fire fighter officer,firefighters,fire department","Map wildfire and incident risk;Draft incident reports;Schedule fire station shifts;Track protective equipment;Prepare inspection reminders;Analyze historical fire data;Draft public safety notices","Enter burning buildings and rescue people;Operate pumps, hoses, and ladders;Make split-second decisions in unstable conditions;Provide first aid at the scene;Coordinate crews under extreme pressure","Fire Captain;Fire Inspector;Fire Safety Training Officer"],["Police Officer","Operations",77000,22,"emergency","police,cop,policeman,policewoman,patrol officer,law enforcement,sheriff,deputy","Transcribe body-camera audio;Draft incident reports;Organize case records;Identify patterns in reported incidents;Schedule patrol shifts;Search public records;Prepare routine evidence inventories","De-escalate conflicts in person;Respond to emergencies and assess threats;Interview witnesses and victims;Apply judgment within law and policy;Build trust with the local community","Detective;Police Sergeant;Community Policing Coordinator"],["Commercial Pilot","Trades",123000,29,"transport","pilot,airline pilot,airplane pilot,captain pilot,first officer,commercial aviation,airplane captain,helicopter pilot","Generate initial flight plans;Summarize weather forecasts;Calculate fuel estimates;Draft aircraft performance calculations;Organize flight logs;Suggest alternate routes;Compile crew scheduling updates","Handle takeoffs, landings, and manual flight;Respond to emergencies and unexpected weather;Assess real conditions outside the cockpit;Lead the flight crew and communicate with passengers;Accept responsibility for each flight","Airline Check Airman;Flight Instructor;Aviation Safety Inspector"],["Flight Attendant","Operations",67000,25,"service","flight attendant,stewardess,steward,cabin crew,air hostess,airline attendant","Check boarding and passenger lists;Translate routine announcements;Track onboard meal inventory;Schedule cabin crew shifts;Draft incident reports;Summarize special passenger needs;Prepare training quizzes","Run cabin safety checks and evacuations;Calm anxious or disruptive passengers;Provide in-flight medical assistance;Serve meals and assist passengers;Coordinate with pilots during emergencies","Cabin Crew Purser;Flight Attendant Instructor;Inflight Service Manager"],["Delivery Driver","Trades",44000,46,"transport","delivery,courier,package delivery,delivery person,parcel driver,last mile driver,doordash driver,amazon delivery,food delivery driver","Optimize daily delivery routes;Estimate arrival times;Sort packages by stop;Send customer delivery updates;Read delivery addresses from labels;Track fuel and vehicle expenses;Draft failed-delivery reports","Carry packages into complex buildings;Navigate unexpected road and parking conditions;Resolve missing or incorrect addresses;Handle fragile items carefully;Deal with customers face to face","Delivery Route Supervisor;Fleet Coordinator;Independent Courier Business Owner"],["Auto Mechanic","Trades",49000,23,"trades","mechanic,mechanics,car mechanic,automotive technician,automotive mechanic,auto tech,automobile mechanic,garage mechanic,diesel mechanic","Read and group diagnostic trouble codes;Draft repair estimates;Look up service manuals;Order replacement parts;Schedule workshop bays;Summarize vehicle service history;Prepare customer invoices","Diagnose unusual noises and intermittent faults;Repair engines, brakes, and transmissions;Inspect vehicles physically;Test-drive and verify repairs;Explain repair priorities to vehicle owners","Master Automotive Technician;EV Service Technician;Auto Repair Shop Manager"],["Construction Worker","Trades",46500,18,"trades","construction,construction worker,builder,construction laborer,labourer,laborer,blue collar,blue-collar,site worker,general laborer","Estimate building material quantities;Draft project schedules;Read blueprints for preliminary takeoffs;Track equipment inventory;Prepare safety paperwork;Log daily site progress;Compare supplier quotes","Build and install structures on changing sites;Operate tools and heavy equipment;Adapt to uneven terrain and unexpected conditions;Work safely at heights and in teams;Check physical quality during construction","Construction Foreman;Heavy Equipment Operator;Construction Site Supervisor"],["Warehouse Worker","Operations",38000,43,"logistics","warehouse,warehouse associate,warehouse picker,picker packer,packer,forklift operator,forklift driver,warehouse staff","Forecast inventory demand;Optimize picking routes;Track stock levels;Generate shipping labels;Schedule warehouse shifts;Flag inventory discrepancies;Assign orders to packing stations","Handle damaged or irregular packages;Resolve physical inventory discrepancies safely;Operate forklifts in busy aisles;Recover stuck or misdirected goods;Supervise and assist warehouse equipment","Warehouse Supervisor;Warehouse Automation Technician;Inventory Control Specialist"],["Bartender","Operations",35000,20,"service","bartender,bar tender,mixologist,bar staff,barman,barmaid,bartenders","Create drink menu descriptions;Forecast liquor demand;Track bar inventory;Calculate supplier orders;Schedule bar shifts;Process routine tabs;Suggest cocktail combinations","Mix drinks while reading the crowd;Build rapport with regular customers;Recognize intoxication and refuse unsafe service;Handle busy rushes and unexpected spills;Create a welcoming atmosphere","Head Bartender;Bar Manager;Beverage Consultant"],["Barista","Operations",33000,25,"service","coffee barista,coffee shop,coffee maker,cafe worker,café worker,baristas,coffee attendant","Suggest personalized drink orders;Forecast daily milk and coffee demand;Track ingredient inventory;Schedule cafe shifts;Process routine mobile orders;Draft seasonal menu descriptions;Summarize customer feedback","Prepare and adjust espresso drinks by hand;Remember regular customers and preferences;Clean and troubleshoot coffee equipment;Handle simultaneous custom orders;Make the cafe feel welcoming","Cafe Shift Supervisor;Coffee Roaster;Coffee Shop Manager"],["Barber / Hairstylist","Operations",36000,13,"service","barber,hairstylist,hair stylist,hairdresser,hair dresser,salon stylist,cosmetologist,haircut","Generate hairstyle preview images;Schedule salon appointments;Send appointment reminders;Track hair product inventory;Draft social media captions;Process salon payments;Summarize client preferences","Cut and style hair by hand;Adapt to each client's hair texture and head shape;Consult clients about realistic results;Use sharp tools safely near skin;Build lasting personal client relationships","Master Barber;Salon Owner;Hairstyling Educator"],["Security Guard","Operations",38000,35,"emergency","security guard,security officer,security personnel,guard,doorman,bouncer,loss prevention","Screen routine camera footage;Log visitor entries;Generate patrol schedules;Draft incident reports;Detect unusual access patterns;Track badge activity;Summarize daily security events","Patrol buildings and investigate disturbances;De-escalate confrontations in person;Verify whether an alert is a real threat;Evacuate people during emergencies;Control access with situational judgment","Security Supervisor;Corporate Security Specialist;Emergency Response Coordinator"],["Social Worker","Healthcare",61000,25,"care","social work,case worker,caseworker,child welfare,clinical social worker,lsw,lcsw,social services","Summarize case histories;Draft progress notes;Find local assistance programs;Prepare benefit applications;Schedule client appointments;Track referral deadlines;Translate routine resource information","Build trust with vulnerable clients;Assess safety during home visits;Advocate for clients in complex systems;Respond to crises in person;Make sensitive judgments about families and care","Senior Social Worker;Clinical Supervisor;Community Program Director"],["Psychologist / Therapist","Healthcare",94000,27,"care","psychologist,therapist,psychotherapist,counselor,counsellor,mental health therapist,mental health counselor,therapy,marriage counselor,psychiatrists","Transcribe and summarize therapy sessions;Score standard assessment questionnaires;Draft session notes;Suggest structured coping exercises;Schedule appointments;Prepare insurance forms;Summarize research literature","Build a therapeutic relationship over time;Recognize nonverbal distress;Respond to suicidal ideation and crises;Adapt treatment to each person;Maintain ethical boundaries and clinical responsibility","Clinical Psychologist Lead;Therapy Practice Owner;Clinical Supervisor"],["College Professor","Education",84000,35,"education","professor,university professor,university teacher,lecturer,college teacher,faculty,academic,adjunct","Draft lecture outlines;Summarize academic papers;Grade routine quizzes;Generate practice problems;Draft course syllabus updates;Organize literature references;Draft routine student emails","Lead live discussions and debate;Mentor students and early researchers;Design original research projects;Assess nuanced arguments and learning gaps;Handle sensitive student situations","Research Director;Department Chair;Academic Program Director"],["Librarian","Education",65000,38,"education","library,librarians,library assistant,library technician,archivist,research librarian","Catalog routine books and metadata;Suggest reading lists;Summarize reference materials;Answer common library questions;Track loans and overdue items;Draft community event notices;Digitize and index archives","Help people verify sources and navigate misinformation;Run community programs and story hours;Protect patron privacy;Curate collections for local needs;Support vulnerable visitors in shared spaces","Research Services Librarian;Library Director;Digital Literacy Specialist"],["Event Planner","Operations",59000,45,"creative","event coordinator,events planner,wedding planner,event manager,party planner,conference planner","Draft event budgets;Compare venue options;Generate event timelines;Write invitations and announcements;Collect guest RSVP data;Suggest vendors and menus;Summarize post-event feedback","Negotiate with vendors and venues;Handle live failures on the day;Read the mood of guests;Coordinate staff during the event;Understand a client's personal priorities","Senior Event Producer;Wedding Business Owner;Venue Operations Director"],["Travel Agent","Sales",49000,72,"sales","travel advisor,travel adviser,travel consultant,travel planner,vacation planner,tour consultant","Compare flights and hotels;Draft travel itineraries;Summarize visa and entry requirements;Track fare changes;Send booking confirmations;Answer routine travel questions;Suggest destination activities","Rescue trips during cancellations and emergencies;Negotiate special group arrangements;Understand complex personal travel needs;Resolve disputed bookings with suppliers;Tailor high-stakes or unusual journeys","Luxury Travel Advisor;Corporate Travel Manager;Tour Operations Manager"],["Insurance Underwriter","Finance",79000,73,"finance","underwriter,insurance underwriting,risk underwriter,life underwriter","Extract data from insurance applications;Calculate preliminary risk scores;Review standard policy documents;Compare historical claims data;Draft underwriting notes;Flag incomplete submissions;Prepare renewal summaries","Evaluate unusual or poorly documented risks;Challenge biased or incorrect risk scores;Negotiate exceptions with brokers;Take responsibility for large exposures;Interpret new regulations and market shifts","Senior Underwriter;Insurance Risk Consultant;Underwriting Model Auditor"],["Actuary","Finance",125000,56,"finance","actuarial,actuarial analyst,actuaries,actuary analyst","Clean pricing datasets;Run routine statistical forecasts;Draft reserve calculations;Prepare actuarial tables;Check models for basic inconsistencies;Summarize regulatory updates;Draft quarterly risk reports","Choose assumptions for unprecedented risks;Judge whether models remain valid;Explain uncertainty to executives;Sign off on regulated actuarial work;Account for rare events missing from data","Actuarial Risk Lead;Catastrophe Risk Specialist;AI Model Validation Actuary"],["Operations Manager","Operations",103000,48,"management","operations,ops manager,operation manager,operations director,head of operations,general manager","Compile operational performance reports;Draft staff schedules;Forecast staffing and demand;Track routine process bottlenecks;Summarize team meetings;Draft standard operating procedures;Compare vendor costs","Resolve conflicts between teams;Coach managers and employees;Make tradeoffs during unexpected disruptions;Visit sites and observe real operations;Own results and resource allocation","Director of Operations;Chief Operating Officer;Operations Transformation Lead"],["Supply Chain Manager","Operations",102000,54,"logistics","supply chain,supply manager,logistics manager,procurement manager,supply chain director","Forecast product demand;Optimize inventory replenishment;Compare supplier quotes;Track inbound shipments;Draft purchase orders;Flag delivery delays;Prepare supply chain dashboards","Negotiate strategic supplier relationships;Respond to geopolitical and weather disruptions;Audit supplier quality in person;Balance cost, resilience, and ethics;Align sales, finance, and production","Supply Chain Director;Strategic Sourcing Lead;Supply Chain Transformation Consultant"],["Personal Trainer","Healthcare",47000,29,"care","fitness trainer,fitness coach,gym trainer,personal fitness,strength coach,trainer,personal training","Draft generic workout plans;Track client progress metrics;Generate meal and habit reminders;Schedule training sessions;Suggest exercise substitutions;Draft coaching check-in messages;Create social media fitness content","Correct lifting form through live observation;Adjust workouts to pain and daily energy;Motivate clients who want to quit;Ensure safe spotting and equipment use;Build long-term accountability","Strength and Conditioning Specialist;Fitness Studio Owner;Sports Performance Coach"],["Dental Hygienist","Healthcare",88000,20,"medical","dental hygiene,hygienist,dental hygienists","Draft patient chart notes;Screen dental images for review;Schedule hygiene appointments;Prepare oral-care instructions;Track dental supplies;Send preventive care reminders;Prepare insurance claim details","Clean teeth and remove buildup by hand;Examine gums for signs of disease;Calm patients with dental anxiety;Take diagnostic images in the chair;Recognize issues needing a dentist","Dental Hygiene Educator;Dental Office Manager;Public Health Dental Hygienist"],["Occupational Therapist","Healthcare",98000,21,"care","occupational therapy,occupational therapists,ot therapist","Draft therapy documentation;Suggest daily-living exercises;Track rehabilitation goals;Schedule patient appointments;Prepare insurance reports;Summarize medical referrals;Draft home adaptation checklists","Observe patients performing daily activities;Fit and adjust adaptive equipment in person;Adapt homes and routines with families;Guide recovery after injury or illness;Build patient confidence and independence","Senior Occupational Therapist;Assistive Technology Specialist;Rehabilitation Program Manager"],["Bus Driver","Trades",53000,39,"transport","school bus driver,transit driver,bus operator,coach driver,transit operator","Plan bus routes;Estimate arrival times;Schedule driver shifts;Generate pre-trip inspection forms;Notify passengers of delays;Track fuel use;Draft incident reports","Navigate city traffic and unpredictable pedestrians;Assist children, elderly, and disabled passengers;Handle weather and road hazards;Inspect and operate the bus safely;Manage emergencies onboard","Transit Supervisor;Bus Driver Instructor;Transit Operations Coordinator"],["Landscaper","Trades",39000,17,"trades","landscaping,gardener,lawn care,groundskeeper,landscape worker,horticulturist","Draft garden layout concepts;Estimate material quantities;Schedule seasonal maintenance;Prepare customer quotes;Suggest plants for local climates;Track equipment maintenance;Write customer invoices","Plant and maintain living landscapes;Adapt to soil, weather, and uneven ground;Operate mowers and hand tools safely;Diagnose plant problems on site;Deliver finishes that match client preferences","Landscape Crew Lead;Landscape Designer;Landscaping Business Owner"],["Bricklayer","Trades",62000,20,"trades","bricklayer,brick mason,mason,stonemason,stone mason,bricklayer","Calculate brick and mortar quantities;Draft material estimates;Prepare project schedules;Read dimensions from drawings;Generate supplier orders;Write invoices;Create safety checklists","Lay bricks accurately on uneven foundations;Match historic masonry and finishes;Mix and apply materials for changing weather;Repair damaged walls;Keep the worksite safe","Master Mason;Masonry Foreman;Historic Restoration Specialist"],["Waiter / Server","Operations",34000,28,"service","waiter,waitress,server,restaurant server,food server,waitstaff,servers","Take routine table orders;Process payments and split bills;Manage table reservations;Translate menu descriptions;Suggest food pairings;Forecast restaurant staffing;Summarize diner feedback","Read the mood of each table;Handle allergies and special requests carefully;Serve food and clear tables promptly;Resolve complaints in person;Coordinate timing with the kitchen","Restaurant Supervisor;Sommelier;Restaurant Manager"],["Childcare Worker","Education",33000,14,"care","childcare,child care,daycare worker,daycare teacher,nanny,preschool teacher,babysitter,early childhood educator","Prepare daily activity plans;Draft updates for parents;Track attendance and permissions;Generate age-appropriate stories;Plan weekly meals;Schedule staff shifts;Record developmental observations","Supervise children and keep them physically safe;Comfort upset children;Notice changes in behavior or health;Guide social skills and resolve conflicts;Communicate sensitive issues with parents","Childcare Center Lead;Early Childhood Program Director;Childcare Trainer"],["Mail Carrier","Operations",57000,32,"logistics","postal worker,postman,mailman,mail delivery,postal carrier,letter carrier","Sort letters and parcels;Optimize walking delivery routes;Read handwritten addresses;Notify customers about deliveries;Track delivery scans;Schedule carrier routes;Draft delivery exception reports","Deliver mail through changing neighborhood conditions;Recognize suspicious packages and unsafe locations;Handle oversized or delicate parcels;Interact with residents and verify recipients;Check mail when addresses are unclear","Postal Supervisor;Mail Transportation Specialist;Postal Customer Service Lead"]].map(jaMakeJob));
(()=>{const t=ee.find(j=>j.id==="truck-driver");if(t)t.aliases=t.aliases.filter(a=>a!=="delivery driver");})();

const jaCustomJobs=new Map();
function jaNorm(value){
 return String(value==null?"":value).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/&/g," and ").replace(/[^\p{L}\p{N}]+/gu," ").trim().replace(/\s+/g," ");
}
function jaSingular(value){
 return jaNorm(value).replace(/\b(doctors|physicians|mechanics|nurses|drivers|workers|teachers|engineers|technicians|assistants|managers|analysts|designers|developers|chefs|pilots|lawyers|dentists|surgeons|veterinarians|firefighters|barbers|librarians|janitors|accountants|writers|scientists)\b/g,w=>w.slice(0,-1));
}
function jaHash(value){
 let h=2166136261;
 for(let i=0;i<value.length;i++){h^=value.charCodeAt(i);h=Math.imul(h,16777619);}
 return h>>>0;
}
function jaCustomJob(value){
 const raw=String(value==null?"":value).replace(/\s+/g," ").trim().slice(0,80);
 const normalized=jaNorm(raw)||raw.toLowerCase()||"custom job";
 const cleaned=Array.from(raw,c=>(c.charCodeAt(0)<32||'<>&"'.includes(c)||c.charCodeAt(0)===39||c.charCodeAt(0)===96||c===String.fromCharCode(92))?" ":c).join("").replace(/\s+/g," ").trim();
 const title=cleaned&&/[\p{L}\p{N}]/u.test(cleaned)?(cleaned===cleaned.toLowerCase()?cleaned.replace(/(^|[\s\/-])(\p{L})/gu,(m,p,c)=>p+c.toUpperCase()):cleaned):"Custom Job";
 const h=jaHash(normalized);
 const n=" "+jaNorm(title)+" ";
 const has=re=>re.test(n);
 let category="Operations",kind="management",salary=65000,lo=42,hi=60,profile="hybrid";
 const physical=/ (?:mechanic|surgeon|doctor|physician|nurse|nursing|medic|medical|paramedic|dentist|dental|veterinarian|vet|therapist|caregiver|caretaker|carpenter|plumber|electrician|welder|machinist|technician|repair|repairer|installer|builder|construction|laborer|labourer|driver|pilot|farmer|gardener|landscaper|chef|cook|baker|butcher|waiter|waitress|bartender|barista|cleaner|janitor|custodian|barber|hairdresser|hairstylist|firefighter|police|soldier|sailor|seaman|miner|mason|roofer|painter|tailor|glazier|locksmith|security|guard|physical|trade|trades|blue collar|warehouse|forklift|courier|delivery|landscaping|nanny|childcare|trainer|lifeguard|diver|fisherman|logger|assembler|operator|surgeon)(?:s|es)? /;
 const desk=/ (?:admin|administrator|administrative|assistant|clerk|secretary|writer|writing|copywriter|analyst|analytics|coder|coding|code|developer|programmer|software|data|accountant|accounting|bookkeeper|finance|financial|editor|translator|designer|marketing|marketer|content|research|researcher|ops|operations|support|recruiter|typing|transcriber|transcriptionist|underwriter|auditor|consultant|sales|telemarketer|seo|qa|tester|engineer|office|billing|payroll|journalist|producer)(?:s|es)? /;
 const management=/ (?:manager|management|director|supervisor|lead|leader|head|chief|superintendent|foreman|coordinator|executive|officer|owner|founder) /;

 if(has(physical)){
   profile="physical";lo=18;hi=38;
   if(/ (?:surgeon|doctor|physician|nurse|nursing|medic|medical|paramedic|dentist|dental|veterinarian|vet|therapist|caregiver|caretaker|trainer|lifeguard)(?:s|es)? /.test(n)){category="Healthcare";kind="medical";salary=78000;}
   else if(/ (?:chef|cook|baker|butcher|waiter|waitress|bartender|barista|cleaner|janitor|custodian|barber|hairdresser|hairstylist|nanny|childcare)(?:s|es)? /.test(n)){category="Operations";kind="service";salary=40000;}
   else if(/ (?:driver|courier|delivery|warehouse|forklift)(?:s|es)? /.test(n)){category="Operations";kind="logistics";salary=46000;}
   else{category="Trades";kind="trades";salary=57000;}
   if(has(management)){profile="hybrid";lo=42;hi=60;}
 }else if(has(desk)){
   profile="desk";lo=58;hi=84;kind="desk";salary=72000;
   if(/ (?:coder|coding|code|developer|programmer|software|data|engineer|qa|tester)(?:s|es)? /.test(n))category="Tech";
   else if(/ (?:designer)(?:s|es)? /.test(n))category="Design";
   else if(/ (?:accountant|accounting|bookkeeper|finance|financial|underwriter|auditor|billing|payroll)(?:s|es)? /.test(n))category="Finance";
   else if(/ (?:writer|writing|copywriter|translator|editor|journalist)(?:s|es)? /.test(n))category="Media";
   else if(/ (?:marketing|marketer|content|seo)(?:s|es)? /.test(n))category="Marketing";
   else if(/ (?:sales|telemarketer)(?:s|es)? /.test(n))category="Sales";
   if(has(management)){profile="hybrid";lo=42;hi=60;}
 }else if(/ (?:teacher|professor|tutor|educator|instructor|lecturer|librarian)(?:s|es)? /.test(n)){
   category="Education";kind="education";salary=62000;
 }else if(/ (?:lawyer|attorney|legal|judge|paralegal)(?:s|es)? /.test(n)){
   category="Legal";kind="management";salary=100000;
 }else if(/ (?:artist|photographer|musician|actor|filmmaker|illustrator)(?:s|es)? /.test(n)){
   category="Media";kind="creative";salary=55000;
 }else if(/ (?:counselor|counsellor|psychologist|social worker|coach)(?:s|es)? /.test(n)){
   category="Healthcare";kind="care";salary=62000;lo=25;hi=38;profile="physical";
 }

 const profiles={
  physical:{
   ai:["Draft routine "+title+" reports","Schedule shifts and appointments","Track supplies and equipment inventory","Look up manuals and reference information","Prepare estimates and routine paperwork","Summarize inspection and handover notes","Draft updates for customers or coworkers"],
   human:["Perform the hands-on work of a "+title,"Inspect equipment and conditions in person","Adapt when the real situation differs from the plan","Keep people and the workplace safe","Take responsibility for the finished work"],
   pivots:["Senior "+title,title+" Equipment Specialist","Field Training Supervisor"]
  },
  desk:{
   ai:["Draft routine "+title+" documents","Organize spreadsheets and digital records","Summarize emails and meeting notes","Research background information online","Prepare recurring reports and dashboards","Generate first versions of standard deliverables","Track deadlines and send status updates"],
   human:["Decide which "+title+" work actually matters","Verify AI output against real requirements","Handle unusual cases and conflicting priorities","Communicate decisions with stakeholders","Take responsibility for quality and consequences"],
   pivots:["Senior "+title,"AI Workflow Specialist","Quality and Risk Review Lead"]
  },
  hybrid:{
   ai:["Summarize "+title+" meetings and updates","Prepare routine status reports","Draft schedules and task assignments","Research options and compare information","Draft standard documents and messages","Track recurring performance metrics","Organize records and follow-up reminders"],
   human:["Set priorities for "+title+" work","Resolve disagreements between people","Make decisions with incomplete information","Build trust with clients and coworkers","Own the outcome when plans change"],
   pivots:["Senior "+title,title+" AI Workflow Lead","Team and Process Consultant"]
  }
 };
 const p=profiles[profile];
 if(profile==="hybrid"&&kind==="desk")kind="management";
 const id="custom-"+h.toString(36)+"-"+Array.from(normalized).map(c=>c.codePointAt(0).toString(16)).join("-");
 const exposure=lo+(h%(hi-lo+1));
 const estimatedSalary=Math.round(salary*(.9+((h>>>8)%21)/100)/1000)*1000;
 const job=jaMakeJob([title,category,estimatedSalary,exposure,kind,[],p.ai,p.human,p.pivots]);
 job.id=id;
 jaCustomJobs.set(id,job);
 return job;
}

function jaDistance(a,b){
 if(a===b)return 0;
 if(Math.abs(a.length-b.length)>2)return 3;
 let prev=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){
   const cur=[i];
   for(let j=1;j<=b.length;j++)cur[j]=Math.min(cur[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
   prev=cur;
 }
 return prev[b.length];
}
function jaExactJob(value){
 const n=jaSingular(value);
 if(!n)return null;
 return ee.find(j=>jaSingular(j.title)===n)||ee.find(j=>(j.aliases||[]).some(a=>jaSingular(a)===n))||null;
}
function Z(a){return ee.find(n=>n.id===a)||jaCustomJobs.get(a)||null;}
function me(a){
 const n=jaSingular(a);
 if(!n)return ee.slice(0,8);
 const tokens=n.split(" ");
 const ranked=[];
 ee.forEach((j,index)=>{
   const title=jaSingular(j.title),aliases=(j.aliases||[]).map(jaSingular),names=[title,...aliases];
   let score=0;
   if(title===n)score=1200;
   else if(aliases.includes(n))score=1100;
   else if(title.startsWith(n))score=900;
   else if(aliases.some(x=>x.startsWith(n)))score=800;
   else if(title.split(" ").some(w=>w.startsWith(n)))score=750;
   else if(aliases.some(x=>x.split(" ").some(w=>w.startsWith(n))))score=700;
   else if(n.length>=3&&names.some(x=>x.includes(n)))score=600;
   else if(jaSingular(j.category)===n||(n.length>=3&&jaSingular(j.category).startsWith(n)))score=550;
   if(!score&&names.some(name=>{
     const words=name.split(" ");
     return tokens.every(t=>words.some(w=>w===t||(t.length>=2&&w.startsWith(t))||(n.length>=5&&t.length>=4&&jaDistance(t,w)<=1)));
   }))score=450;
   if(!score&&n.length>=4){
     const limit=n.length>=8?2:1;
     for(const name of names){
       if(jaDistance(n,name)<=limit||(tokens.length===1&&name.split(" ").some(w=>w.length>=4&&jaDistance(n,w)<=1))){score=300;break;}
     }
   }
   if(score)ranked.push({j,score,index});
 });
 ranked.sort((a,b)=>b.score-a.score||a.index-b.index);
 return ranked.slice(0,8).map(x=>x.j);
}
function Ke(a){
 const n=jaSingular(a);
 if(!n)return String(a==null?"":a).trim()?jaCustomJob(a):null;
 const exact=jaExactJob(a);
 if(exact)return exact;
 const preferred=me(a).find(j=>{
   const names=[j.title,...(j.aliases||[])].map(jaSingular);
   if(names.some(name=>name.startsWith(n)&&n.length>=3))return true;
   if(!n.includes(" ")&&n.length>=3&&names.some(name=>name.split(" ").some(w=>w===n||w.startsWith(n))))return true;
   if(n.length>=4&&names.some(name=>jaDistance(n,name)<=(n.length>=8?2:1)))return true;
   if(jaSingular(j.category)===n)return true;
   return false;
 });
 return preferred||jaCustomJob(a);
}
function jaSearchOptions(value){
 const n=String(value==null?"":value).trim();
 if(!n)return ee.slice(0,8);
 const matches=me(n);
 if(jaExactJob(n))return matches;
 const resolved=Ke(n);
 const custom=resolved&&jaCustomJobs.has(resolved.id)?resolved:jaCustomJob(n);
 const option={...custom,jaOfferCustom:true};
 if(resolved&&jaCustomJobs.has(resolved.id))return [option,...matches];
 return [...matches,option];
}
function jaRenderSuggestions(){
 if(!o.suggestOpen)return "";
 const options=jaSearchOptions(o.query);
 const resolved=jaNorm(o.query)?Ke(o.query):null;
 return '<div class="suggest-list">'+options.map((j,i)=>{
   const active=o.jaKeyboardNav?i===o.suggestIndex:(resolved&&jaCustomJobs.has(resolved.id)?!!j.jaOfferCustom:(resolved?j.id===resolved.id:i===0)&&!j.jaOfferCustom);
   if(j.jaOfferCustom)return '<button type="button" data-custom-search="1" class="custom-job-suggestion '+(active?"active":"")+'"><span>Analyze “'+te(j.title)+'” →</span></button>';
   return '<button type="button" data-pick="'+te(j.id)+'" class="'+(active?"active":"")+'"><span>'+te(j.title)+'</span><span>'+j.exposure+'%</span></button>';
 }).join("")+'</div>';
}
document.addEventListener("click",event=>{
 const button=event.target&&event.target.closest?event.target.closest("[data-custom-search]"):null;
 if(!button)return;
 const input=document.querySelector("#job-input");
 const value=input?input.value:o.query;
 if(String(value||"").trim()){const job=jaCustomJob(value);V(job,job.salary);}
});

function kt(){return[...ee].sort((a,n)=>n.exposure-a.exposure||a.title.localeCompare(n.title))}function bt(a){const n=[];for(const r of ee)for(const e of r.escapes)a&&e.track!==a||n.push({...e,from:r.title,fromId:r.id});const t=new Set;return n.filter(r=>{const e=r.title+r.track;return t.has(e)?!1:(t.add(e),!0)}).sort((r,e)=>r.risk-e.risk||e.salary-r.salary)}const $e="standardUnlocked",Ge="aja2027.standardUnlocked",ze="aja2027.proUnlocked",Ve="https://x.com/0xTimQ",o={view:"landing",job:null,salary:0,query:"",suggestOpen:!1,suggestIndex:0,modal:null,gateStep:1,verifying:!1,verifyPct:0,postUrl:"",postError:"",riskQuery:"",destTab:"none",shareUrl:"",countPct:0,awaitingPro:!1,proInline:!1,scanning:!1,stolen:null},vt=document.querySelector("#app"),X=document.createElement("canvas");X.id="plush-canvas";X.setAttribute("aria-label","Drag the office crew or tap a mascot to see the task it took");let f=null,ye=0,ke=0;function U(a){return"$"+Math.round(Number(a)||0).toLocaleString("en-US")}function St(){return localStorage.getItem($e)==="true"||localStorage.getItem(Ge)==="true"}function xe(){localStorage.setItem($e,"true"),localStorage.setItem(Ge,"true");try{localStorage.removeItem("ja_step1_ts")}catch(_){}}function Je(){return!St()||o.awaitingPro}function Xe(){return localStorage.getItem(ze)==="true"}function At(){var a;return o.salary*((((a=o.job)==null?void 0:a.exposure)||0)/100)}function J(a){var t;(t=document.querySelector(".toast"))==null||t.remove();const n=document.createElement("div");n.className="toast",n.textContent=a,document.body.appendChild(n),setTimeout(()=>n.remove(),1800)}function _e(){const a=document.querySelector("#stage-slot");a&&X.parentElement!==a&&a.appendChild(X),f==null||f.resize()}function xt(a){o.stolen=a;const n=document.querySelector("#stolen-task");!n||!a||(a.id==="you"?n.innerHTML="<b>You</b> still own the coffee, the judgment, and the final call.":o.view==="result"&&o.job?n.innerHTML=`<b>${a.name}</b> took: ${te(a.task)}`:n.innerHTML=`<b>${a.name}</b> is on the desk. Pick a job to see the task it takes.`,n.hidden=!1)}function Ae(a){if(o.job&&o.jaPersonal&&o.jaPersonal.job===o.job&&Object.keys(o.jaPersonal.off).length)a=jaPersonalScore(o.job);cancelAnimationFrame(ye);const n=performance.now(),t=r=>{const e=Math.min(1,(r-n)/1100),i=1-Math.pow(1-e,3);o.countPct=Math.round(a*i);const m=document.querySelector("[data-count]");m&&(m.textContent=o.countPct+"%"),e<1&&(ye=requestAnimationFrame(t))};ye=requestAnimationFrame(t)}function Ze(a){const n=pe(a),t={};n.tasks.forEach(r=>{t[r.id]=r.task}),f==null||f.setTasks(t)}function V(a,n){o.job=a,o.jaPersonal={job:a,off:Object.create(null)},o.salary=Number(n)>0?Number(n):a.salary,o.view="result",o.query=a.title,o.suggestOpen=!1,o.modal=null,o.scanning=!0,o.countPct=0,o.stolen=null,M(),Ze(a);const t=window.matchMedia("(prefers-reduced-motion: reduce)").matches;f==null||f.scan(a.exposure,()=>{var r;o.scanning=!1,Ae(a.exposure),(r=document.querySelector(".result-copy"))==null||r.classList.add("in"),nt()}),t&&(o.scanning=!1,Ae(a.exposure)),window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}function Pt(){const input=document.querySelector("#job-input");if(input)o.query=input.value;const a=Ke(o.query);if(a){V(a,a.salary);return}o.suggestOpen=true;o.jaKeyboardNav=false;o.suggestIndex=0;if(input)input.focus();be();J("Pick a popular job or type any job title");}function Ct(){return'<span class="eyes" aria-hidden="true"><i></i><i></i></span>'}function et(){return`
    <header class="topbar">
      <button class="brand" id="home-btn" style="border:0;background:transparent;padding:0">${Ct()} Job Autopsy</button>
      <div class="top-actions">
        <button class="nav-link" data-open="risk">Highest risk</button>
        <button class="nav-link" data-open="safe">Safest jobs</button>
        <button class="pill-black" id="kit-nav">2027 Escape Kit ↗</button>
      </div>
    </header>
  `}function Mt(){return'<p class="footer landing-footer">jobautopsy.work • by @0xTimQ</p>'}function Tt(){return`
    <div class="footer">
      jobautopsy.work • next free AI tool drops this week on @0xTimQ
      <div class="sponsor-slots">
        <a href="${Ve}" target="_blank" rel="noopener">Stay followed on @0xTimQ ↗</a>
      </div>
    </div>
  `}function Et(){return'<svg viewBox="0 0 120 16" aria-hidden="true"><path d="M3 10 C 28 2, 62 15, 116 6" fill="none" stroke="#1144FF" stroke-width="5" stroke-linecap="round"/></svg>'}function tt(){var t;const a=((t=f==null?void 0:f.getLineup)==null?void 0:t.call(f))||["gemini","claude","astra","grok"],n={claude:"Claude",astra:"ChatGPT",gemini:"Gemini",grok:"Grok",deepseek:"DeepSeek",perplexity:"Perplexity",mistral:"Mistral"};return`
    <div class="mascot-keys" id="mascot-keys">
      ${a.map(r=>`<button type="button" data-mascot="${r}">${n[r]}</button>`).join("")}
      <button type="button" data-rotate="1">Rotate crew</button>
    </div>
  `}function at(){const a=o.stolen;let n="Tap a mascot to see the task it takes. Drag to rotate the crew.";return a&&(a.id==="you"?n="<b>You</b> still own the coffee, the judgment, and the final call.":o.view==="result"&&o.job?n=`<b>${a.name}</b> took: ${te(a.task)}`:n=`<b>${a.name}</b> is on the desk. Pick a job to see the task it takes.`),`<p class="stolen-task" id="stolen-task">${n}</p>`}function jt(){const a=me(o.query);return`
    <div class="shell landing-shell">
      ${et()}
      <section class="hero">
        <div class="hero-stage" id="stage-slot"></div>
        ${at()}
        ${tt()}
        <h1 class="hero-title">Who's taking <span class="underline">your${Et()}</span> job?</h1>
        <form class="search" id="job-form">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="#141414" stroke-width="2.4"/><path d="M16.5 16.5 L21 21" stroke="#141414" stroke-width="2.4" stroke-linecap="round"/></svg>
          <input id="job-input" autocomplete="off" placeholder="Enter your job" value="${le(o.query)}" />
          <button class="find" type="submit">Find out →</button>
        </form>
        <div class="suggest">
          ${jaRenderSuggestions()}
        </div>
        <div class="try">Try
          <button type="button" data-chip="Graphic Designer">Designer</button>
          <button type="button" data-chip="Accountant">Accountant</button>
          <button type="button" data-chip="Software Engineer">Developer</button>
        </div>
        ${Mt()}
      </section>
    </div>
  `}function Dt(a){const n=pe(a);return`
    <section class="culprits">
      <h2>Who's taking it</h2>
      <p class="verdict">${n.verdict}</p>
      <div class="culprit-grid">
        ${n.rows.map(t=>`
          <button type="button" class="culprit" data-mascot="${t.id}" style="background:${t.color};color:${t.ink}">
            <b>${t.pct}%</b>
            <span>${t.name}</span>
            <small>${te(t.task)}</small>
          </button>`).join("")}
      </div>
    </section>
  `}function Rt(a){return`
    <div class="summary">
      <div>
        <h3>Already going to AI</h3>
        <ul>${a.ai.slice(0,3).map(n=>`<li class="dead">${n[0]}</li>`).join("")}</ul>
      </div>
      <div>
        <h3>Still yours</h3>
        <ul>${a.human.slice(0,3).map(n=>`<li>${n[0]}</li>`).join("")}</ul>
      </div>
      <div>
        <h3>Safer & pays more in 2027</h3>
        <ul>${a.escapes.map(n=>`
          <li><button class="escape-link" data-escape="${le(n.title)}"><span>${n.title}</span><b>${U(n.salary)}</b></button></li>
        `).join("")}</ul>
      </div>
    </div>
  `}function Lt(){if(o.gateStep===1&&!o.verifying){try{const ts=Number(localStorage.getItem("ja_step1_ts")||0);if(ts&&Date.now()-ts>=3500&&Date.now()-ts<18e5){o.gateStep=2;o.awaitingPro=!0}}catch(_){}}return o.gateStep===1?`
      <div class="gate-panel" id="gate">
        <div class="gate-meta">2027 Job Autopsy · Free Access</div>
        <h2>See your 2027 AI risk: ??%</h2>
        <p>Follow @0xTimQ to unlock your exact % risk, salary at risk &amp; 2030 timeline.</p>
        ${jaGateTeaser()}
        <a class="solid blue wide" id="follow-btn" href="${Ve}" target="_blank" rel="noopener noreferrer" style="display:block;text-align:center;text-decoration:none;box-sizing:border-box">Follow @0xTimQ &amp; Unlock Score ↗</a>
        ${o.verifying?`<div class="progress"><i style="width:${o.verifyPct}%"></i></div><p class="gate-meta">Verifying in 5 seconds...</p>`:""}
      </div>
    `:`
    <div class="gate-panel" id="gate">
      <div class="gate-prog-row"><span>Step 2 of 2 · Final boost</span><b>70% unlocked</b></div>
      <div class="gate-prog-track"><i style="width:70%"></i></div>
      <h2>Unlock Full 2027 Survival Kit</h2>
      <ul class="pro-perks">
        <li><span>✦</span><div><b>$180K+ AI-proof pivot roles</b> for your job</div></li>
        <li><span>✦</span><div>Role <b>CLAUDE.md setup</b> + 4 copy-paste prompts</div></li>
        <li><span>✦</span><div>Gold <b>AI-PROOF 2027</b> badge on your share card</div></li>
      </ul>
      <a class="open-post-btn" href="https://x.com/0xTimQ/status/2138079479994204290" target="_blank" rel="noopener">1. Open X post → Share → Copy link ↗</a>
      <input id="post-url" placeholder="2. Paste X post link here..." value="${le(o.postUrl)}" />
      ${o.postError?`<p class="gate-meta" style="color:var(--alert)">${o.postError}</p>`:""}
      <button class="solid blue wide pro-cta" id="pro-btn">Unlock Full Kit & Enter →</button>
      <button class="skip-link" id="skip-btn" type="button">Continue to free results →</button>
    </div>
  `}function qt(){return Je()?`
    <div class="entry-gate" id="entry-gate">
      <div class="entry-shell">
        <aside class="entry-preview">
          <canvas id="entry-art" width="640" height="360" aria-hidden="true"></canvas>
          <p class="entry-free">35,000+ jobs audited for 2027</p>
          <p class="entry-meta">7 AI models · 105+ jobs · 2026–2030 timeline</p>
        </aside>
        ${Lt()}
      </div>
    </div>
  `:""}function Ot(a){const n=Xe();return`
    <div class="kit" id="escape-kit">
      ${n?'<div class="gold-stamp">AI-PROOF 2027</div>':""}
      <section>
        <h2>Task-by-task autopsy</h2>
        ${jaPersonalHeader(a)}
        <div class="task-grid">
          <div>
            <h3>Already going to AI</h3>
            ${a.ai.map((t,i)=>jaPersonalTask(a,"ai",t,i)).join("")}
          </div>
          <div>
            <h3>Still needs you</h3>
            ${a.human.map((t,i)=>jaPersonalTask(a,"human",t,i)).join("")}
          </div>
        </div>
      </section>
      <section>
        <h2>90-day escape roadmap</h2>
        <p>${a.pivot}</p>
        <p><strong>Portfolio project:</strong> ${a.project}</p>
        <div class="month-grid">
          ${["m1","m2","m3"].map((t,r)=>`
            <article class="card">
              <h3>Month ${r+1}</h3>
              <ol>${a.weeks[t].map(e=>`<li>${e}</li>`).join("")}</ol>
            </article>`).join("")}
        </div>
      </section>
      <section>
        <h2>Higher-paying adjacent roles</h2>
        <div class="role-grid">
          ${a.escapes.map(t=>`
            <article class="card">
              <h3>${t.title}</h3>
              <p><strong style="color:var(--safe)">${U(t.salary)}</strong> · ${t.risk}% AI risk</p>
              <p>${t.bridge}</p>
            </article>`).join("")}
        </div>
      </section>
      <section>
        <h2>Copy-paste AI prompts</h2>
        <div class="prompt-grid">
          ${a.prompts.map((t,r)=>`
            <article class="card prompt-card">
              <h3>${t.title}</h3>
              <pre>${te(t.body)}</pre>
              <div class="row-actions"><button class="solid" data-copy="${r}">Copy</button></div>
            </article>`).join("")}
        </div>
      </section>
      <section class="${n?"":"pro-lock card"}">
        <h2>Pro Agent Kit</h2>
        ${n?`
          <h3>CLAUDE.md / Agent Config</h3>
          <pre class="claude-box" id="claude-md">${te(a.claudeMd)}</pre>
          <div class="row-actions">
            <button class="solid" id="copy-claude">Copy</button>
            <button class="ghost" id="download-claude">Download .md</button>
          </div>
          <h3 style="margin-top:18px">2027 AI Tool & SaaS Cost-Cutter</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Legacy tool</th><th>Monthly</th><th>Lean AI stack</th><th>Monthly</th></tr></thead>
              <tbody>
                ${Array.from({length:Math.max(a.saas.length,a.lean.length)}).map((t,r)=>{var e,i;return`
                  <tr>
                    <td>${((e=a.saas[r])==null?void 0:e[0])||"—"}</td>
                    <td>${a.saas[r]?U(a.saas[r][1]):"—"}</td>
                    <td>${((i=a.lean[r])==null?void 0:i[0])||"—"}</td>
                    <td>${a.lean[r]?U(a.lean[r][1]):"—"}</td>
                  </tr>`}).join("")}
                <tr>
                  <td><strong>Total</strong></td>
                  <td><strong>${U(a.legacyMonthly)}</strong></td>
                  <td><strong>Lean total</strong></td>
                  <td><strong style="color:var(--safe)">${U(a.leanMonthly)} · save ${U(a.monthlySave)}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        `:`
          <h3>CLAUDE.md / Agent Config</h3>
          <p>Optional bonus: paste an X post link to unlock the role CLAUDE.md, the SaaS Cost-Cutter table, and the gold AI-PROOF 2027 stamp.</p>
          ${o.proInline?`
            <div class="pro-inline">
              <input id="post-url" placeholder="Paste X post link" value="${le(o.postUrl)}" />
              <button class="solid blue" id="pro-btn">Unlock Pro</button>
            </div>
            ${o.postError?`<p class="gate-meta" style="color:var(--alert)">${o.postError}</p>`:""}
          `:'<button class="ghost" id="open-pro">Paste X post link</button>'}
        `}
      </section>
    </div>
  `}function Ft(){const a=o.job;return`
    <div class="shell${String(a.id).startsWith('custom-')?' custom-result-shell':''}">
      ${et()}
      <section class="result-head">
        <div class="result-stage" id="stage-slot">
          <button class="replay" id="replay-btn">Replay</button>
        </div>
        ${at()}
        ${tt()}
        <div class="score result-copy ${o.scanning?"":"in"}">
          <p class="job-name">${a.title}</p>
          <div class="pct" data-count>${o.countPct}%</div>
          <p><em data-personal-salary>${U(o.salary*jaPersonalScore(a)/100)}</em> of ${U(o.salary)} salary at risk</p>
          <label class="salary-edit">Salary <input id="salary" type="number" min="0" step="100" value="${o.salary}" /></label>
          <div class="actions">
            <button class="solid blue" id="unlock-btn">Jump to Escape Kit</button>
            <button class="solid" id="share-btn">Post my result</button>
            <button class="ghost" id="back-home">Another job</button>
          </div>
        </div>
      </section>
      ${Dt(a)}
      ${Rt(a)}
      ${jaSurvivalPack(a)}
      ${Ot(a)}
        ${Tt()}
    </div>
  `}function It(){if(!o.modal)return"";if(o.modal==="risk"||o.modal==="safe"){const a=o.riskQuery.trim().toLowerCase(),n=kt().filter(t=>!a||t.title.toLowerCase().includes(a)||t.category.toLowerCase().includes(a)).sort((t,r)=>o.modal==="safe"?t.exposure-r.exposure:r.exposure-t.exposure);return he(o.modal==="safe"?"Safest jobs":"Highest risk",`
      <input type="search" id="risk-search" placeholder="Search jobs" value="${le(o.riskQuery)}" />
      ${n.map(t=>`
        <button class="rank-row ${o.modal==="safe"?"safe":""}" data-pick="${t.id}">
          <b>${t.exposure}%</b>
          <span>${t.title}</span>
          <span>${U(t.salary)}</span>
        </button>`).join("")}
    `)}if(o.modal==="dest")return he("Where to Go in 2027",`
      <div class="tabs">${[["none","No 4-Year Degree"],["degree","With a Degree"],["ai","AI-Native Roles"]].map(([n,t])=>`<button class="ghost ${o.destTab===n?"active":""}" data-tab="${n}">${t}</button>`).join("")}</div>
      ${bt(o.destTab).map(n=>`
        <button class="dest-row" data-escape-job="${n.fromId}">
          <b>${U(n.salary)}</b>
          <span>${n.title}<br><small>${n.bridge}</small></span>
          <span>${n.risk}% risk</span>
        </button>`).join("")}
    `);if(o.modal==="share")return he("Post my result",`
      <img class="share-preview" alt="Share card preview" src="${o.shareUrl}" />
      <div class="row-actions">
        <button class="solid blue" id="copy-open-x">Copy Image & Open X</button>
        <button class="ghost" id="download-png">Download PNG</button>
      </div>
    `);if(o.modal==="role"){const a=o.inspectRole;return he(a.title,`
      <p><strong style="color:var(--safe)">${U(a.salary)}</strong> median · ${a.risk}% AI risk</p>
      <p>${a.bridge}</p>
    `)}return""}function he(a,n){return`
    <div class="modal-backdrop" data-close-backdrop>
      <div class="modal" role="dialog" aria-modal="true">
        <header>
          <h2>${a}</h2>
          <button class="ghost" data-close>Close</button>
        </header>
        ${n}
      </div>
    </div>
  `}function te(a){return String(a).replace(/[&<>"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n])}function le(a){return te(a).replace(/\n/g," ")}function be(){const a=document.querySelector(".suggest");if(!a)return;a.innerHTML=jaRenderSuggestions();a.querySelectorAll("[data-pick]").forEach(t=>{t.addEventListener("click",()=>V(Z(t.dataset.pick),Z(t.dataset.pick).salary))});if(o.jaKeyboardNav){const active=a.querySelector(".active");if(active)active.scrollIntoView({block:"nearest"});}}function M(){X.parentElement&&X.remove(),document.body.classList.toggle("entry-locked",Je()),vt.innerHTML=(o.view==="landing"?jt():Ft())+It()+qt(),Bt(),_e(),Wt(),o.view==="result"&&o.job&&Ze(o.job)}function Wt(){const a=document.querySelector("#entry-art");if(!a)return;const n=a.getContext("2d");(async()=>{const[r,e]=await Promise.all([Ne("./assets/crew.webp"),Ne("./assets/team.webp")]);n.clearRect(0,0,a.width,a.height);const i=[[r,49,636,545,592,78,300,150],[r,18,0,594,625,190,318,210],[r,612,628,618,605,330,330,230],[r,664,0,545,623,470,312,200],[e,23,1,607,622,575,300,155]];for(const[m,y,b,S,g,P,D,k]of i){const L=k*S/g;n.drawImage(m,y,b,S,g,P-L/2,D-k,L,k);if(window.nySantaHat){var nyI=[[49,636],[18,0],[612,628],[664,0],[23,1]].findIndex(q=>q[0]===y&&q[1]===b);n.save();n.translate(P,D);window.nySantaHat(n,[2,0,3,1,4][nyI],L,k);n.restore()}}})().catch(()=>{})}function Ne(a){return new Promise((n,t)=>{const r=new Image;r.onload=()=>n(r),r.onerror=t,r.src=a})}function Bt(){var n,t,r,e,i,m,y,b,S,g,P,D,k,L,H,Y,G,z,de;(n=document.querySelector("#job-form"))==null||n.addEventListener("submit",d=>{d.preventDefault(),Pt()});const a=document.querySelector("#job-input");a==null||a.addEventListener("input",d=>{o.query=d.target.value,o.suggestOpen=!0,o.suggestIndex=0,o.jaKeyboardNav=false,f==null||f.noteTyping(),be()}),a==null||a.addEventListener("focus",()=>{o.suggestOpen=!0,be()}),a==null||a.addEventListener("keydown",d=>{
 if(d.isComposing)return;
 const C=jaSearchOptions(a.value);
 if(d.key==="ArrowDown"||d.key==="ArrowUp"){
   d.preventDefault();o.query=a.value;o.suggestOpen=true;
   if(!o.jaKeyboardNav){
     const current=document.querySelector(".suggest-list button.active");
     const index=[...document.querySelectorAll(".suggest-list button")].indexOf(current);
     o.suggestIndex=Math.max(0,index);
     o.jaKeyboardNav=true;
     o.suggestIndex=d.key==="ArrowDown"?Math.min(C.length-1,o.suggestIndex+(index<0?0:1)):Math.max(0,o.suggestIndex-1);
   }else{
     o.suggestIndex=d.key==="ArrowDown"?Math.min(C.length-1,o.suggestIndex+1):Math.max(0,o.suggestIndex-1);
   }
   be();
 }else if(d.key==="Escape"){
   o.suggestOpen=false;o.jaKeyboardNav=false;be();
 }else if(d.key==="Enter"){
   d.preventDefault();o.query=a.value;
   const choice=o.suggestOpen&&o.jaKeyboardNav?C[o.suggestIndex]:null;
   if(choice){const job=Z(choice.id);if(job){V(job,job.salary);return;}}
   Pt();
 }
}),document.querySelectorAll("[data-pick]").forEach(d=>{d.addEventListener("click",()=>V(Z(d.dataset.pick),Z(d.dataset.pick).salary))}),document.querySelectorAll("[data-chip]").forEach(d=>{d.addEventListener("click",()=>{const C=Ke(d.dataset.chip);V(C,C.salary)})}),document.querySelectorAll("[data-open]").forEach(d=>{d.addEventListener("click",()=>{o.modal=d.dataset.open,M()})}),document.querySelectorAll("[data-close]").forEach(d=>d.addEventListener("click",()=>{o.modal=null,M()})),(t=document.querySelector("[data-close-backdrop]"))==null||t.addEventListener("click",d=>{d.target.hasAttribute("data-close-backdrop")&&(o.modal=null,M())}),(r=document.querySelector("#risk-search"))==null||r.addEventListener("input",d=>{var C;o.riskQuery=d.target.value,M(),(C=document.querySelector("#risk-search"))==null||C.focus()}),document.querySelectorAll("[data-tab]").forEach(d=>{d.addEventListener("click",()=>{o.destTab=d.dataset.tab,M()})}),document.querySelectorAll("[data-escape]").forEach(d=>{d.addEventListener("click",()=>{o.inspectRole=o.job.escapes.find(C=>C.title===d.dataset.escape),o.modal="role",M()})}),document.querySelectorAll("[data-escape-job]").forEach(d=>{d.addEventListener("click",()=>V(Z(d.dataset.escapeJob),Z(d.dataset.escapeJob).salary))}),document.querySelectorAll("[data-mascot]").forEach(d=>{d.addEventListener("click",()=>f==null?void 0:f.inspectId(d.dataset.mascot))}),document.querySelectorAll("[data-rotate]").forEach(d=>{d.addEventListener("click",()=>{f==null||f.rotate(Number(d.dataset.rotate)||1),setTimeout(nt,700)})}),(e=document.querySelector("#home-btn"))==null||e.addEventListener("click",Qe),(i=document.querySelector("#back-home"))==null||i.addEventListener("click",Qe),(m=document.querySelector("#replay-btn"))==null||m.addEventListener("click",()=>{o.scanning=!0,o.countPct=0,f==null||f.replay(jaPersonalScore(o.job),()=>{o.scanning=!1,Ae(jaPersonalScore(o.job))})}),(y=document.querySelector("#salary"))==null||y.addEventListener("change",d=>{o.salary=Number(d.target.value)||o.job.salary,M()}),(b=document.querySelector("#unlock-btn"))==null||b.addEventListener("click",()=>{var d;(d=document.querySelector("#escape-kit"))==null||d.scrollIntoView({behavior:"smooth",block:"start"})}),(S=document.querySelector("#kit-nav"))==null||S.addEventListener("click",()=>{if(!o.job){J("Pick a job first");return}o.view!=="result"&&V(o.job,o.salary),setTimeout(()=>{var d;return(d=document.querySelector("#escape-kit"))==null?void 0:d.scrollIntoView({behavior:"smooth"})},50)}),(g=document.querySelector("#share-btn"))==null||g.addEventListener("click",Ut),(P=document.querySelector("#follow-btn"))==null||P.addEventListener("click",Yt),(D=document.querySelector("#pro-btn"))==null||D.addEventListener("click",Qt),(k=document.querySelector("#skip-btn"))==null||k.addEventListener("click",()=>{xe(),o.awaitingPro=!1,o.proInline=!1,M()}),(L=document.querySelector("#open-pro"))==null||L.addEventListener("click",()=>{var d;o.proInline=!0,M(),(d=document.querySelector("#post-url"))==null||d.focus()}),(H=document.querySelector("#post-url"))==null||H.addEventListener("input",d=>{o.postUrl=d.target.value}),document.querySelectorAll("[data-copy]").forEach(d=>{d.addEventListener("click",async()=>{await navigator.clipboard.writeText(o.job.prompts[Number(d.dataset.copy)].body),J("Prompt copied")})}),(Y=document.querySelector("#copy-claude"))==null||Y.addEventListener("click",async()=>{await navigator.clipboard.writeText(o.job.claudeMd),J("CLAUDE.md copied")}),(G=document.querySelector("#download-claude"))==null||G.addEventListener("click",()=>{const d=new Blob([o.job.claudeMd],{type:"text/markdown"}),C=document.createElement("a");C.href=URL.createObjectURL(d),C.download=`${o.job.id}-CLAUDE.md`,C.click()}),(z=document.querySelector("#copy-open-x"))==null||z.addEventListener("click",Ht),(de=document.querySelector("#download-png"))==null||de.addEventListener("click",()=>{const d=document.createElement("a");d.href=o.shareUrl,d.download=`${o.job.id}-job-autopsy.png`,d.click()})}function nt(){const a=document.querySelector("#mascot-keys");if(!a||!f)return;const n=f.getLineup(),t={claude:"Claude",astra:"ChatGPT",gemini:"Gemini",grok:"Grok",deepseek:"DeepSeek",perplexity:"Perplexity",mistral:"Mistral"};a.querySelectorAll("[data-mascot]").forEach((r,e)=>{n[e]&&(r.dataset.mascot=n[e],r.textContent=t[n[e]])})}function Qe(){o.view="landing",o.scanning=!1,o.stolen=null,f==null||f.reset(),M()}async function Ut(){const a=pe(o.job),n=await ft(o.job,o.salary,Xe(),a);o.shareCanvas=n,o.shareUrl=n.toDataURL("image/png"),o.modal="share",M()}function Yt(){if(o.verifying)return;try{localStorage.setItem("ja_step1_ts",String(Date.now()))}catch(_){}o.verifying=!0,o.verifyPct=0,M();const a=Date.now();let finished=!1;const done=()=>{if(finished)return;finished=!0;clearInterval(ke);document.removeEventListener("visibilitychange",onBack);window.removeEventListener("focus",onBack);window.removeEventListener("pageshow",onBack);o.verifying=!1;o.gateStep=2;o.awaitingPro=!0;M()};const tick=()=>{const n=Math.min(100,(Date.now()-a)/5e3*100);o.verifyPct=n;const t=document.querySelector(".progress > i");t&&(t.style.width=n+"%");if(n>=100)done()};clearInterval(ke);ke=setInterval(tick,80);const onBack=()=>{if(document.visibilityState==="visible"&&Date.now()-a>=3500){document.removeEventListener("visibilitychange",onBack);window.removeEventListener("focus",onBack);done()}};document.addEventListener("visibilitychange",onBack);window.addEventListener("focus",onBack);window.addEventListener("pageshow",onBack)}function Nt(a){return/^(https?:\/\/)?(www\.|mobile\.)?(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+/i.test(a.trim())}function Qt(){var n;const a=((n=document.querySelector("#post-url"))==null?void 0:n.value)||o.postUrl;if(o.postUrl=a,!Nt(a)){o.postError="Paste a valid x.com or twitter.com post link.",M();return}xe(),localStorage.setItem(ze,"true"),o.postError="",o.awaitingPro=!1,o.proInline=!1,M(),J("Pro kit unlocked")}async function Ht(){try{const n=await new Promise(t=>o.shareCanvas.toBlob(t,"image/png"));navigator.clipboard&&window.ClipboardItem&&(await navigator.clipboard.write([new ClipboardItem({"image/png":n})]),J("Share card copied"))}catch{J("Image copy blocked — use Download PNG")}const a=encodeURIComponent(yt(o.job,o.salary,pe(o.job)));window.open(`https://twitter.com/intent/tweet?text=${a}`,"_blank","noopener")}f=ut(X,{onInspect:xt});window.__jobAutopsy={inspect:a=>f.inspectId(a),rotate:(a=1)=>f.rotate(a),lineup:()=>f.getLineup(),ready:f.ready};M();f.ready.then(()=>_e());

function jaSurvivalPrompts(job){
  const analysis=pe(job);
  const ranked=[...analysis.rows].sort((a,b)=>b.pct-a.pct);
  const top=analysis.top;
  const second=ranked[1]||top;
  const third=ranked[2]||second;
  const ai=job.ai||[];
  const human=job.human||[];
  const modelIndex=Se.findIndex(m=>m.id===top.id);
  const riskTask=ai[modelIndex]||ai[modelIndex%Math.max(ai.length,1)]||ai[0]||["Repetitive daily work","Start with a small, repeatable task."];
  const humanTask=human[0]||["Review the final result","Keep a human responsible for the outcome."];
  const pivots=job.escapes||[];
  const pivot=pivots[0]||{title:job.title,bridge:job.pivot||"",risk:job.exposure};
  const alt=pivots[1];
  const bullets=items=>items.map(t=>"- "+t[0]).join("\n");
  const core=ai.slice(0,5);
  const safe=human.slice(0,3);
  const checks={
    Tech:"correctness, security, permissions, and anything that would be hard to roll back",
    Design:"brand fit, accessibility, usability, and consistency with the existing design",
    Marketing:"factual accuracy, brand voice, audience fit, and unsupported claims",
    Media:"factual accuracy, sourcing, copyright, voice, and audience fit",
    Finance:"every calculation, source record, date, and reconciliation difference",
    Legal:"jurisdiction, current rules, citations, deadlines, and client confidentiality",
    Healthcare:"patient safety, privacy, clinical accuracy, and the need for qualified sign-off",
    Trades:"physical safety, measurements, applicable codes, and conditions that need an on-site check",
    Operations:"missing inputs, handoff errors, deadlines, and exceptions to the normal process",
    Sales:"customer context, factual claims, pricing, and commitments I am authorized to make",
    Education:"accuracy, age appropriateness, accessibility, and alignment with the learning objective"
  };
  const check=checks[job.category]||"factual accuracy, missing context, privacy, and anything that needs expert sign-off";
  let auditFocus;
  if(job.exposure>=60){
    auditFocus="Exposure is high. Find every bullet that mainly describes production work AI can now do, and rewrite my resume to lead with judgment, ownership, and a credible move toward "+pivot.title+".";
  }else if(job.exposure>=35){
    auditFocus="Exposure is mixed. Separate routine work I should delegate from responsibilities I should expand, and show how I can combine both in this role.";
  }else{
    auditFocus="Exposure is relatively low. Do not rewrite my whole career around AI. Keep the strongest human responsibilities front and center, and use AI only where it removes admin work.";
  }
  return [
    {
      title:"Automate your #1 at-risk task",
      preview:"Use "+top.name+" to build a reusable workflow: "+riskTask[0]+". Add a review checklist before handing it off.",
      text:[
        "Act as "+top.name+", my workflow assistant. I work as a "+job.title+". Help me automate this at-risk part of my job:",
        riskTask[0]+".",
        "Why it is exposed: "+riskTask[1],
        "",
        "My current process and anonymized example:",
        "[paste your input, steps, and an example of a finished result]",
        "",
        "1. Ask up to 3 questions about anything missing before changing the process.",
        "2. Split the task into steps. Mark each step as delegate to AI, AI drafts and I review, or keep fully human.",
        "3. Write one reusable prompt that turns my usual input into a finished first draft.",
        "4. Run that prompt on my example and show the result.",
        "5. Give me a 2-minute review checklist covering "+check+", plus the failure cases where I must stop and do the work manually.",
        "6. Suggest a test using 5 past examples. Compare time and errors before I rely on this workflow.",
        "The final decision stays with me, especially here: "+humanTask[0]+"."
      ].join("\n")
    },
    {
      title:"10x your daily output",
      preview:"Build a daily AI workflow covering "+core.length+" core tasks of a "+job.title+". Your focus stays here: "+humanTask[0]+".",
      text:[
        "I work as a "+job.title+". Build me a daily operating system where I direct AI and own the final work.",
        "",
        "My core repeatable tasks:",
        bullets(core),
        "",
        "Work I should keep owning:",
        bullets(safe),
        "",
        "Available tools: "+top.name+", "+second.name+", and "+third.name+". Use only tools my workplace allows.",
        "My actual tasks for today:",
        "[paste today's task list, deadlines, and available hours]",
        "",
        "Return:",
        "1. A table assigning each repeatable task to one model, with the input I need to provide, the output I expect, and the person or check that approves it.",
        "2. A time-blocked day: 15-minute morning triage, one batched AI-drafting session, focused human work, an afternoon review, and a 10-minute end-of-day handoff.",
        "3. Three reusable short prompts for the tasks that take me the most time.",
        "4. A weekly scorecard tracking cycle time, rework, and errors caught, with a simple way to record my baseline.",
        "Put my reclaimed time toward this direction: "+job.pivot,
        "Remove confidential and personal information before pasting work data. Flag missing information instead of inventing it."
      ].join("\n")
    },
    {
      title:"Audit your resume & skills for 2027",
      preview:"Find the weak spots in your resume at "+job.exposure+"% AI exposure and rewrite it around the work that still needs you.",
      text:[
        "Act as a skeptical hiring manager reviewing my resume for 2027. I work as a "+job.title+".",
        "Job Autopsy estimates this role's AI exposure at "+job.exposure+"%, with "+job.window+" as the timeframe to prepare for. Treat this as a planning signal, not a guaranteed prediction.",
        auditFocus,
        "",
        "Tasks becoming easier to automate:",
        bullets(ai.slice(0,3)),
        "",
        "Human responsibilities to make visible:",
        bullets(safe),
        "",
        "My target direction: "+pivot.title+(alt?" (alternative: "+alt.title+")":"")+".",
        "",
        "My resume (remove contact details):",
        "[paste resume]",
        "",
        "Give me:",
        "1. The 3 weakest bullets and a rewritten version of each, highlighting my decisions and results.",
        "2. A new 2-line professional summary for this direction.",
        "3. A skills table: keep, improve for 2027, or stop emphasizing, with one piece of evidence that would prove each skill.",
        "4. The 3 biggest skill gaps and a specific way to close each one within 30 days.",
        "Do not invent metrics, employers, tools, or achievements. Use [add number] where I need to supply evidence."
      ].join("\n")
    },
    {
      title:"Build a 90-day AI-proof portfolio project",
      preview:"Plan a portfolio project that helps you move from "+job.title+" to "+pivot.title+", one week at a time.",
      text:[
        "Help me move from "+job.title+" toward "+pivot.title+(alt?" or "+alt.title:"")+".",
        "Pivot direction: "+job.pivot,
        "Bridge: "+pivot.bridge,
        "Project idea: "+job.project,
        "",
        "Time available per week: [e.g. 5 hours]",
        "Tools and budget: [list them; default to free tools]",
        "",
        "Turn this into a 90-day plan I can finish:",
        "- Days 1-30: write a one-page brief naming the user, the problem, and the current baseline. Starting point from my roadmap: "+job.weeks.m1[0],
        "- Days 31-60: build the smallest working version using "+top.name+" where useful. Define 5 realistic test cases, including one failure case.",
        "- Days 61-90: test it with 3 people, fix the biggest issue, and ship a one-page case study plus a 2-minute demo.",
        "The project must demonstrate these human strengths:",
        bullets(safe),
        "",
        "Give me weekly deliverables, what to cut from scope, and a definition of done. Use public or synthetic data only.",
        "Finish with a portfolio headline and a 60-second explanation I could give in an interview for "+pivot.title+"."
      ].join("\n")
    },
    {
      title:"Negotiate your role into an AI-lead position",
      preview:"Get a message to your manager, a 30-day pilot proposal, and answers to the objections you're likely to hear.",
      text:[
        "Act as a practical career coach. I work as a "+job.title+" and want to propose taking ownership of AI workflows on my team, with a longer-term path toward "+pivot.title+".",
        "",
        "Context for my manager:",
        "[paste team goals, manager's priorities, and any results I have so far]",
        "",
        "Draft a 30-day pilot I could lead:",
        "- Start with: "+riskTask[0]+", using "+top.name+" if approved.",
        "- If the first pilot works, expand to: "+(ai.find(t=>t[0]!==riskTask[0])||riskTask)[0]+".",
        "- Keep human accountability for: "+humanTask[0]+".",
        "Include baseline and success metrics for time saved, quality, and errors, plus safeguards for "+check+".",
        "",
        "Then write:",
        "1. A short message asking my manager for a 20-minute meeting.",
        "2. A 60-second spoken pitch that connects my pilot to the team's goals.",
        "3. Calm responses to 3 objections: no budget, AI is not a priority yet, and show me results first.",
        "4. A closing ask for a defined pilot owner role and a review date to discuss expanded responsibilities, title, or compensation based on results.",
        "Keep the tone collaborative and natural. Do not invent results or threaten to leave."
      ].join("\n")
    }
  ];
}

let jaSurvivalPlushId=0;
function jaSurvivalPlush(id,cls){
  const index=Math.max(0,se.indexOf(id));
  const v=ve[index];
  const uid="ja-survival-plush-"+(++jaSurvivalPlushId);
  const box=v.slice(1).join(" ");
  return '<svg class="survival-plush '+(cls||"")+'" viewBox="'+box+'" aria-hidden="true" focusable="false">'+
    '<defs><clipPath id="'+uid+'"><rect x="'+v[1]+'" y="'+v[2]+'" width="'+v[3]+'" height="'+v[4]+'"/></clipPath></defs>'+
    '<image href="./assets/'+(v[0]===0?"crew":"team")+'.webp" x="0" y="0" width="1254" height="1254" clip-path="url(#'+uid+')"/></svg>';
}

const jaSurvivalIcons={
 toolbox:'<path d="M17 14v-5h14v5" fill="#fff7dc"/><rect x="5" y="14" width="38" height="26" rx="6" fill="#ffad70"/><path d="M5 24h38" fill="none"/><rect x="20" y="20" width="8" height="10" rx="2" fill="#ffe27a"/><path d="M11 34h5" fill="none" stroke="#fff5dc"/>',
 shield:'<path d="M24 4l17 7v12c0 11-8 17-17 21C15 40 7 34 7 23V11z" fill="#8fcfff"/><path d="M24 10l11 5v8c0 7-5 12-11 15z" fill="#c5e8ff" stroke="none"/><path d="M15 24l6 6 12-13" fill="none" stroke-width="4"/>',
 rocket:'<path d="M15 28L7 30l-2 12 13-4M33 28l8 2 2 12-13-4" fill="#ff9f83"/><path d="M19 35c0 7 5 10 5 10s5-3 5-10" fill="#ffd45e"/><path d="M15 33c-3-13 1-23 9-29 8 6 12 16 9 29z" fill="#fff8e8"/><circle cx="24" cy="20" r="5.5" fill="#83c9f4"/><path d="M17 32h14" fill="none"/>',
 crown:'<path d="M6 15l10 9L24 8l8 16 10-9-5 23H11z" fill="#ffd454"/><path d="M12 33h24" fill="none"/><circle cx="24" cy="25" r="3" fill="#f28e9d" stroke-width="2"/>',
 Tech:'<rect x="7" y="8" width="34" height="26" rx="5" fill="#a9caff"/><path d="M3 35h42l-3 6H6z" fill="#fff7df"/><path d="M20 16l-6 5 6 5m8-10 6 5-6 5" fill="none"/>',
 Design:'<path d="M24 5C12 5 4 14 4 25s9 18 19 18c7 0 7-7 11-9 5-2 10 0 10-9C44 14 36 5 24 5z" fill="#ffd9a8"/><circle cx="15" cy="20" r="3.5" fill="#f27e78"/><circle cx="25" cy="13" r="3.5" fill="#f5c94e"/><circle cx="35" cy="20" r="3.5" fill="#78b9ed"/><circle cx="14" cy="32" r="3.5" fill="#91cb91"/>',
 Finance:'<circle cx="30" cy="17" r="12" fill="#ffe07a"/><circle cx="19" cy="29" r="14" fill="#ffd04e"/><path d="M23 23c-2-3-9-3-9 1 0 5 10 3 10 8 0 4-8 5-11 1m5-16v21" fill="none"/>',
 Healthcare:'<path d="M18 12V6h12v6" fill="none"/><rect x="5" y="12" width="38" height="29" rx="7" fill="#fff9ec"/><path d="M20 18h8v6h6v7h-6v6h-8v-6h-6v-7h6z" fill="#f28d87" stroke-width="2"/>',
 Trades:'<path d="M8 31v-6c0-10 7-17 16-17s16 7 16 17v6" fill="#ffd04e"/><path d="M20 9h8v22h-8z" fill="#ffe99b"/><path d="M4 31h40v8H4z" fill="#f5b83e"/>',
 Sales:'<path d="M17 16l23-10v34L17 31z" fill="#ffab80"/><rect x="5" y="16" width="13" height="15" rx="4" fill="#fff7df"/><path d="M13 31l4 11h8l-3-12" fill="#a9caff"/>',
 Marketing:'<path d="M17 16l23-10v34L17 31z" fill="#ffab80"/><rect x="5" y="16" width="13" height="15" rx="4" fill="#fff7df"/><path d="M13 31l4 11h8l-3-12" fill="#a9caff"/>',
 Media:'<path d="M6 15h9l4-7h11l4 7h8v26H6z" fill="#c5b1f4"/><circle cx="24" cy="27" r="9" fill="#fff7df"/><circle cx="24" cy="27" r="4" fill="#8fcfff"/>',
 Legal:'<path d="M24 6v34M13 42h22M8 13h32" fill="none"/><path d="M12 13L4 29h16zM36 13l-8 16h16z" fill="#ffd878"/><circle cx="24" cy="7" r="3" fill="#ffd878"/>',
 Operations:'<rect x="9" y="7" width="30" height="36" rx="5" fill="#ffdf9c"/><rect x="17" y="4" width="14" height="8" rx="3" fill="#fff7df"/><path d="M16 22l4 4 11-11M16 34h16" fill="none"/>',
 Education:'<path d="M4 16l20-10 20 10-20 11z" fill="#b8a5ee"/><path d="M12 21v12c8 7 16 7 24 0V21M44 16v17" fill="#d8cbf7"/>'
};

function jaSurvivalIcon(name,cls){
 return '<svg class="survival-icon '+(cls||"")+'" viewBox="0 0 48 48" aria-hidden="true" focusable="false" fill="none" stroke="#141414" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">'+(jaSurvivalIcons[name]||jaSurvivalIcons.Operations)+'</svg>';
}

function jaSurvivalPack(job){
  const prompts=jaSurvivalPrompts(job);
  const analysis=pe(job);
  const top=analysis.top;
  const ranked=[...analysis.rows].sort((a,b)=>b.pct-a.pct);
  const buddy=ranked.find(m=>m.id!==top.id)||ranked[0];
  const categories={
    Tech:["Code kit","#c9ddff"],Design:["Art studio","#ffd6bd"],Finance:["Money kit","#ffe89a"],
    Healthcare:["Care kit","#ffd0cb"],Trades:["Workshop","#ffe396"],Sales:["Sales kit","#ffd6bd"],
    Marketing:["Marketing kit","#ffd6bd"],Media:["Media kit","#dfd3ff"],Legal:["Legal kit","#ffe9a8"],
    Operations:["Ops kit","#d5efd7"],Education:["Study kit","#dfd3ff"]
  };
  const category=categories[job.category]?job.category:"Operations";
  const field=categories[category];
  const modelColors={claude:"#ffc8a6",astra:"#f4e6c8",gemini:"#cdcdff",grok:"#ddd9d2",deepseek:"#bdd0ff",perplexity:"#bce8e2",mistral:"#ffe48a"};
  const themes=[
    {icon:null,label:top.short,color:modelColors[top.id]||"#f4e6c8"},
    {icon:"toolbox",label:"Daily toolkit",color:"#bde9cd"},
    {icon:"shield",label:"Human skills",color:"#bfe2fa"},
    {icon:"rocket",label:"Level up",color:"#ffcfad"},
    {icon:"crown",label:"Lead the team",color:"#dcccfb"}
  ];
  return '<section class="survival-pack" id="survival-prompts" aria-labelledby="survival-title">'+
    '<div class="survival-head">'+
      '<div class="survival-meta"><span class="survival-badge">5 COPY-PASTE PROMPTS</span>'+
      '<button type="button" class="survival-copy-all" data-survival-copy="all">Copy all 5</button></div>'+
      '<div class="survival-hero">'+
        '<div class="survival-heading">'+
          '<h2 id="survival-title">2027 AI Survival Prompt Pack</h2>'+
          '<div class="survival-job" style="--field:'+field[1]+'">'+jaSurvivalIcon(category)+'<span>'+te(job.title)+'</span></div>'+
          '<p class="survival-intro">Copy a prompt and fill in the brackets.</p>'+
        '</div>'+
        '<div class="survival-crew" aria-hidden="true">'+
          '<span class="survival-crew-back"></span>'+
          jaSurvivalPlush(buddy.id,"survival-buddy")+
          jaSurvivalPlush(top.id,"survival-main")+
          '<span class="survival-crew-charm" style="--field:'+field[1]+'">'+jaSurvivalIcon(category)+'</span>'+
        '</div>'+
      '</div>'+
    '</div>'+
    '<div class="survival-grid">'+
      prompts.map((p,i)=>{
        const theme=themes[i];
        return '<article class="survival-card survival-card-'+(i+1)+'">'+
        '<div class="survival-stickers"><span class="survival-toy" aria-hidden="true">'+
          (i===0?jaSurvivalPlush(top.id,""):jaSurvivalIcon(theme.icon))+
          '<span class="survival-mini" style="--field:'+field[1]+'">'+jaSurvivalIcon(category)+'</span>'+
        '</span><div class="survival-tags">'+
          '<span class="survival-tag" style="--tag:'+theme.color+'">'+te(theme.label)+'</span>'+

        '</div>'+
        '<button type="button" class="survival-copy" data-survival-copy="'+i+'" aria-label="Copy prompt '+(i+1)+': '+te(p.title)+'">Copy</button></div>'+
        '<h3>'+te(p.title)+'</h3>'+
        '<div class="survival-details"><p class="survival-preview">'+te(p.preview)+'</p>'+
        '<details><summary>Read full prompt</summary><div class="survival-full">'+te(p.text)+'</div></details></div>'+
      '</article>';
      }).join("")+
    '</div>'+
    '<div class="survival-status" role="status" aria-live="polite"></div>'+
    '<div class="survival-footer"><p>New free AI prompt packs &amp; tools drop weekly on @0xTimQ</p>'+
      '<a href="https://x.com/0xTimQ" target="_blank" rel="noopener noreferrer">Follow @0xTimQ ↗</a></div>'+
  '</section>';
}

function jaSurvivalFallbackCopy(text){
  const active=document.activeElement;
  const selection=window.getSelection();
  const ranges=[];
  if(selection){for(let i=0;i<selection.rangeCount;i++)ranges.push(selection.getRangeAt(i));}
  const area=document.createElement("textarea");
  area.value=text;
  area.setAttribute("aria-hidden","true");
  area.style.cssText="position:fixed;top:0;left:0;width:2px;height:2px;padding:0;border:0;opacity:0;font-size:16px;pointer-events:none;";
  let copied=false;
  const onCopy=e=>{
    if(e.clipboardData){
      e.clipboardData.setData("text/plain",text);
      e.preventDefault();
      copied=true;
    }
  };
  try{
    document.body.appendChild(area);
    area.focus({preventScroll:true});
    area.select();
    const range=document.createRange();
    range.selectNodeContents(area);
    if(selection){selection.removeAllRanges();selection.addRange(range);}
    area.setSelectionRange(0,text.length);
    document.addEventListener("copy",onCopy);
    const ok=document.execCommand("copy");
    return ok||copied;
  }catch(_){
    return false;
  }finally{
    document.removeEventListener("copy",onCopy);
    area.remove();
    if(active&&active.isConnected&&typeof active.focus==="function"){try{active.focus({preventScroll:true});}catch(_){}}
    if(selection){try{selection.removeAllRanges();ranges.forEach(r=>selection.addRange(r));}catch(_){}}
  }
}

const jaSurvivalTimers=new WeakMap();
document.addEventListener("click",async event=>{
  const button=event.target&&event.target.closest?event.target.closest("[data-survival-copy]"):null;
  if(!button||!o.job)return;
  const prompts=jaSurvivalPrompts(o.job);
  const key=button.getAttribute("data-survival-copy");
  const text=key==="all"
    ?"2027 AI Survival Prompt Pack: "+o.job.title+"\n\n"+prompts.map((p,i)=>(i+1)+". "+p.title+"\n\n"+p.text).join("\n\n--------------------\n\n")
    :(prompts[Number(key)]||{}).text;
  if(!text)return;
  const pack=button.closest(".survival-pack");
  let ok=false;
  try{
    if(navigator.clipboard&&typeof navigator.clipboard.writeText==="function"){
      await navigator.clipboard.writeText(text);
      ok=true;
    }
  }catch(_){ok=false;}
  if(!ok)ok=jaSurvivalFallbackCopy(text);
  const status=pack&&pack.querySelector(".survival-status");
  const manual=pack&&pack.querySelector(".survival-manual");
  if(manual)manual.remove();
  if(!ok){
    if(status){
      status.textContent="Couldn't copy automatically. Select the text below and copy it.";
      const area=document.createElement("textarea");
      area.className="survival-manual";
      area.readOnly=true;
      area.value=text;
      area.setAttribute("aria-label","Prompt text to copy manually");
      status.after(area);
      area.focus({preventScroll:true});
      area.select();
      area.setSelectionRange(0,text.length);
    }
    return;
  }
  clearTimeout(jaSurvivalTimers.get(button));
  button.textContent="Copied ✓";
  button.classList.add("is-copied");
  if(status)status.textContent=key==="all"?"All 5 prompts copied.":"Prompt copied.";
  jaSurvivalTimers.set(button,setTimeout(()=>{
    button.textContent=key==="all"?"Copy all 5":"Copy";
    button.classList.remove("is-copied");
    if(status&&!pack.querySelector(".survival-manual"))status.textContent="";
    jaSurvivalTimers.delete(button);
  },1800));
});

function jaGateTeaser(){
 const items=[["accountant","Accountant"],["software-engineer","Software Engineer"],["graphic-designer","Designer"]];
 return '<div class="gate-teaser" aria-label="Preview of AI job risk scores"><div class="gate-teaser-pills">'+
 items.map(item=>{
   const job=ee.find(j=>j.id===item[0]);
   return job?'<span class="gate-teaser-pill">'+te(item[1])+' <span aria-hidden="true">·</span> <b class="'+(job.exposure>=75?"high":"medium")+'">'+job.exposure+'%</b></span>':'';
 }).join("")+
 '</div><div class="gate-teaser-locked"><b class="gate-teaser-own">Your job</b><span class="gate-teaser-hidden" aria-hidden="true"><span class="gate-teaser-secret">78% risk</span><span class="gate-teaser-secret">$64,200/yr</span></span><span class="gate-teaser-lock"><svg aria-hidden="true" width="10" height="11" viewBox="0 0 12 14" fill="none"><rect x="1.5" y="6" width="9" height="6.5" rx="1.7" fill="currentColor"/><path d="M3.5 6V4a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>Locked</span></div><div class="gate-teaser-line">'+ee.length+'+ jobs · any custom role · 5 AI survival prompts</div></div>';
}
function jaPersonal(job){
 if(!o.jaPersonal||o.jaPersonal.job!==job)o.jaPersonal={job:job,off:Object.create(null)};
 return o.jaPersonal;
}
function jaPersonalScore(job){
 const state=jaPersonal(job);
 if(!Object.keys(state.off).length)return job.exposure;
 let ai=0,human=0;
 job.ai.forEach((t,i)=>{if(!state.off["ai-"+i])ai++;});
 job.human.forEach((t,i)=>{if(!state.off["human-"+i])human++;});
 if(ai===0&&human===0)return job.exposure;
 const base=Math.max(0,Math.min(100,Number(job.exposure)||0));
 const aiWeight=base*(job.ai.length?ai/job.ai.length:0);
 const humanWeight=(100-base)*(job.human.length?human/job.human.length:0);
 if(aiWeight+humanWeight===0)return job.exposure;
 return Math.max(5,Math.min(95,Math.round(100*aiWeight/(aiWeight+humanWeight))));
}
function jaPersonalDelta(job){
 const state=jaPersonal(job),count=Object.keys(state.off).length;
 if(!count)return "";
 if(count===job.ai.length+job.human.length)return '<span>Select a task</span>';
 const d=jaPersonalScore(job)-job.exposure;
 if(d<0)return '<span class="safer">'+d+'% safer</span>';
 if(d>0)return '<span class="higher">+'+d+'% higher</span>';
 return '<span>Same as average</span>';
}
function jaPersonalHeader(job){
 const changed=Object.keys(jaPersonal(job).off).length>0;
 return '<div class="personal-risk" id="personal-risk">'+
 '<div class="personal-risk-copy"><h3>Customize for your actual day</h3><p>Tap tasks you don\'t do to recalculate your personal risk</p></div>'+
 '<div class="personal-risk-status"><div class="personal-risk-badge" aria-live="polite" aria-atomic="true">'+
 '<span>Your personal score: <strong data-personal-score>'+jaPersonalScore(job)+'%</strong></span>'+
 '<span class="personal-risk-delta" data-personal-delta>'+jaPersonalDelta(job)+'</span></div>'+
 '<button type="button" class="personal-risk-reset" data-personal-reset'+(changed?'':' hidden')+'>Reset</button></div>'+
 '</div>';
}
function jaPersonalTask(job,type,t,i){
 const key=type+"-"+i,off=!!jaPersonal(job).off[key];
 return '<article class="card personal-task'+(off?" is-off":"")+'"><label class="personal-task-label">'+
 '<input type="checkbox" data-personal-task="'+key+'"'+(off?'':' checked')+'>'+
 '<span class="personal-task-text"><span class="personal-task-title'+(type==="ai"?" dead":"")+'">'+te(t[0])+'</span>'+
 '<span class="why">'+te(t[1])+'</span></span>'+
 '<span class="personal-task-check" aria-hidden="true"></span></label></article>';
}
function jaPersonalUpdate(){
 const job=o.job;
 if(!job)return;
 const state=jaPersonal(job),score=jaPersonalScore(job);
 cancelAnimationFrame(ye);
 o.countPct=score;
 document.querySelectorAll("[data-personal-task]").forEach(input=>{
   const off=!!state.off[input.getAttribute("data-personal-task")];
   input.checked=!off;
   input.closest(".personal-task").classList.toggle("is-off",off);
 });
 document.querySelectorAll("[data-personal-score],[data-count]").forEach(el=>el.textContent=score+"%");
 const delta=document.querySelector("[data-personal-delta]");
 if(delta)delta.innerHTML=jaPersonalDelta(job);
 const reset=document.querySelector("[data-personal-reset]");
 if(reset)reset.hidden=Object.keys(state.off).length===0;
 const salary=document.querySelector("[data-personal-salary]");
 if(salary)salary.textContent=U(o.salary*score/100);
 [document.querySelector("[data-count]"),document.querySelector(".personal-risk-badge")].forEach(el=>{
   if(!el)return;
   el.classList.remove("personal-pulse");
   void el.offsetWidth;
   el.classList.add("personal-pulse");
 });
}
document.addEventListener("change",event=>{
 const input=event.target&&event.target.closest?event.target.closest("[data-personal-task]"):null;
 if(!input||!o.job)return;
 const state=jaPersonal(o.job),key=input.getAttribute("data-personal-task");
 if(input.checked)delete state.off[key];else state.off[key]=true;
 jaPersonalUpdate();
});
document.addEventListener("click",event=>{
 const button=event.target&&event.target.closest?event.target.closest("[data-personal-reset]"):null;
 if(!button||!o.job)return;
 o.jaPersonal={job:o.job,off:Object.create(null)};
 jaPersonalUpdate();
});


/* ja-viral-v4 */
(function(){
  const JA_YEARS=[2026,2027,2028,2029,2030];
  const jaLink={job:"",name:"",active:false,pending:null};
  function jaClean(v,max){
    return String(v==null?"":v).replace(/[\u0000-\u001f\u007f<>]/g," ").replace(/\s+/g," ").trim().slice(0,max);
  }
  function jaGc(path,title){
    try{
      if(window.goatcounter&&typeof window.goatcounter.count==="function"){
        window.goatcounter.count({path:path,title:title,event:true});
      }
    }catch(_){}
  }
  function jaYear(){
    const y=Number(o.jaYear)||2026;
    return JA_YEARS.includes(y)?y:2026;
  }
  function jaYearScore(job){
    const base=jaPersonalScore(job);
    const t=(jaYear()-2026)/4;
    const room=Math.max(0,99-base);
    return Math.max(5,Math.min(99,Math.round(base+room*0.6*t)));
  }
  function jaHumanYear(i,n){
    if(n<=1)return 2028;
    return 2027+Math.round(i*3/(n-1));
  }
  function jaApplyYear(){
    const job=o.job;
    if(!job||o.view!=="result")return;
    const year=jaYear();
    const score=jaYearScore(job);
    cancelAnimationFrame(ye);
    o.countPct=score;
    document.querySelectorAll("[data-count]").forEach(el=>{el.textContent=score+"%";});
    document.querySelectorAll("[data-personal-score]").forEach(el=>{el.textContent=score+"%";});
    const salary=document.querySelector("[data-personal-salary]");
    if(salary)salary.textContent=U(o.salary*score/100);
    const label=document.querySelector("[data-ja-year-label]");
    if(label)label.textContent=year+" · "+(year===2026?"Current risk":"Projected risk");
    const ys=document.querySelector("[data-ja-year-score]");
    if(ys)ys.textContent=score+"%";
    const slider=document.querySelector("#ja-year-slider");
    if(slider&&Number(slider.value)!==year)slider.value=String(year);
    document.querySelectorAll(".ja-year-tick").forEach(el=>{
      el.classList.toggle("is-on",Number(el.dataset.year)===year);
    });
    const state=jaPersonal(job);
    document.querySelectorAll("[data-personal-task]").forEach(input=>{
      const key=input.getAttribute("data-personal-task")||"";
      const card=input.closest(".personal-task");
      if(!card)return;
      let badge=card.querySelector(".ja-task-when");
      if(!badge){
        badge=document.createElement("span");
        badge.className="ja-task-when";
        const text=card.querySelector(".personal-task-text");
        (text||card).appendChild(badge);
      }
      const off=!!state.off[key];
      card.classList.remove("ja-taken","ja-new","ja-later");
      if(off){
        badge.textContent="Not in your day";
        badge.className="ja-task-when is-off";
        return;
      }
      if(key.indexOf("ai-")===0){
        badge.textContent="Taken by AI";
        badge.className="ja-task-when is-taken";
        card.classList.add("ja-taken");
        return;
      }
      const idx=Number(key.split("-")[1])||0;
      const ty=jaHumanYear(idx,job.human.length);
      if(ty<=year){
        badge.textContent="Taken by "+ty;
        badge.className="ja-task-when is-new";
        card.classList.add("ja-new");
      }else{
        badge.textContent="Still yours in "+year;
        badge.className="ja-task-when is-later";
        card.classList.add("ja-later");
      }
    });
  }
  function jaHelloText(){
    const name=jaLink.name;
    const jobTitle=jaLink.job;
    if(name&&jobTitle)return "Hey "+name+", 7 AI models just audited "+jobTitle;
    if(name)return "Hey "+name+", someone sent you a Job Autopsy";
    if(jobTitle)return "7 AI models just audited "+jobTitle;
    return "";
  }
  function jaMountGate(){
    if(!jaLink.active)return;
    const panel=document.querySelector("#gate");
    if(!panel)return;
    const text=jaHelloText();
    if(!text)return;
    let el=panel.querySelector(".ja-gate-hello");
    if(!el){
      el=document.createElement("p");
      el.className="ja-gate-hello";
      const teaser=panel.querySelector(".gate-teaser");
      if(teaser)teaser.before(el);
      else{
        const h2=panel.querySelector("h2");
        if(h2)h2.after(el);else panel.prepend(el);
      }
    }
    el.textContent=text;
  }
  function jaBannerText(){
    if(!jaLink.name)return "";
    return "Hey "+jaLink.name+", someone sent you a Job Autopsy";
  }
  function jaMountResult(){
    if(o.view!=="result"||!o.job)return;
    const shell=document.querySelector("#app .shell");
    if(!shell)return;
    const bannerText=jaBannerText();
    if(bannerText&&!shell.querySelector(".ja-sent-banner")){
      const b=document.createElement("p");
      b.className="ja-sent-banner";
      b.textContent=bannerText;
      const head=shell.querySelector(".result-head");
      if(head)head.before(b);else shell.prepend(b);
    }
    const score=shell.querySelector(".score");
    if(!shell.querySelector(".ja-roast-jump")){
      const jump=document.createElement("button");
      jump.type="button";
      jump.className="ja-roast-jump";
      jump.textContent="Roast a friend";
      const banner=shell.querySelector(".ja-sent-banner");
      const head=shell.querySelector(".result-head");
      const topbar=shell.querySelector(".topbar");
      if(banner)banner.after(jump);
      else if(head)head.before(jump);
      else if(topbar)topbar.after(jump);
      else shell.prepend(jump);
    }
    if(score&&!shell.querySelector(".ja-timeline")){
      const box=document.createElement("section");
      box.className="ja-timeline";
      box.setAttribute("aria-label","Risk timeline 2026 to 2030");
      const top=document.createElement("div");
      top.className="ja-timeline-top";
      const h=document.createElement("h2");
      h.textContent="Timeline 2026 to 2030";
      const lab=document.createElement("p");
      lab.className="ja-timeline-status";
      lab.setAttribute("data-ja-year-label","");
      top.append(h,lab);
      const row=document.createElement("div");
      row.className="ja-timeline-score";
      const strong=document.createElement("strong");
      strong.setAttribute("data-ja-year-score","");
      const span=document.createElement("span");
      span.textContent="AI risk that year";
      row.append(strong,span);
      const slider=document.createElement("input");
      slider.type="range";
      slider.id="ja-year-slider";
      slider.min="2026";
      slider.max="2030";
      slider.step="1";
      slider.value=String(jaYear());
      slider.setAttribute("aria-label","Year");
      const ticks=document.createElement("div");
      ticks.className="ja-years";
      JA_YEARS.forEach(y=>{
        const t=document.createElement("button");
        t.type="button";
        t.className="ja-year-tick";
        t.dataset.year=String(y);
        t.textContent=String(y);
        ticks.appendChild(t);
      });
      box.append(top,row,slider,ticks);
      const head=shell.querySelector(".result-head");
      if(head)head.after(box);else score.after(box);
    }
    if(!shell.querySelector(".ja-roast")){
      const card=document.createElement("section");
      card.className="ja-roast";
      const h=document.createElement("h2");
      h.textContent="Roast a friend's job";
      const p=document.createElement("p");
      p.textContent="Send them their own autopsy.";
      const fields=document.createElement("div");
      fields.className="ja-roast-fields";
      const name=document.createElement("input");
      name.id="ja-roast-name";
      name.type="text";
      name.maxLength=32;
      name.placeholder="Friend's name";
      name.autocomplete="off";
      name.setAttribute("aria-label","Friend's name");
      const job=document.createElement("input");
      job.id="ja-roast-job";
      job.type="text";
      job.maxLength=80;
      job.placeholder="Job title";
      job.autocomplete="off";
      job.setAttribute("aria-label","Job title");
      job.value=o.job.title||"";
      const btn=document.createElement("button");
      btn.type="button";
      btn.className="solid blue";
      btn.id="ja-roast-copy";
      btn.textContent="Copy roast link";
      fields.append(name,job,btn);
      card.append(h,p,fields);
      const summary=shell.querySelector(".summary");
      if(summary)summary.after(card);
      else shell.appendChild(card);
    }
    if(!shell.querySelector(".ja-board")){
      const roles=[
        ["software-engineer","Software Engineer"],
        ["product-manager","Product Manager"],
        ["lawyer","Lawyer"],
        ["graphic-designer","Graphic Designer"],
        ["accountant","Accountant"],
        ["customer-support","Customer Support"],
        ["registered-nurse","Nurse"],
        ["plumber","Plumber"]
      ];
      const board=document.createElement("section");
      board.className="ja-board";
      const h=document.createElement("h2");
      h.textContent="Most checked today";
      const grid=document.createElement("div");
      grid.className="ja-board-grid";
      roles.forEach(([id,label])=>{
        const job=Z(id);
        if(!job)return;
        const b=document.createElement("button");
        b.type="button";
        b.className="ja-board-item";
        b.dataset.jaJob=id;
        const title=document.createElement("span");
        title.textContent=label;
        const pct=document.createElement("b");
        pct.textContent=job.exposure+"%";
        pct.className=job.exposure>=70?"high":job.exposure>=40?"medium":"low";
        b.append(title,pct);
        grid.appendChild(b);
      });
      board.append(h,grid);
      const pack=shell.querySelector(".survival-pack");
      const kit=shell.querySelector("#escape-kit");
      if(pack)pack.after(board);
      else if(kit)kit.before(board);
      else shell.appendChild(board);
    }
    if(!shell.querySelector(".ja-next")){
      const card=document.createElement("section");
      card.className="ja-next";
      const h=document.createElement("h2");
      h.textContent="Next free tool drops on @0xTimQ this week";
      const p=document.createElement("p");
      p.textContent="Follow @0xTimQ so you don't miss the next drop";
      const a=document.createElement("a");
      a.className="solid blue";
      a.href="https://x.com/0xTimQ";
      a.target="_blank";
      a.rel="noopener noreferrer";
      a.textContent="Follow @0xTimQ";
      card.append(h,p,a);
      const footer=shell.querySelector(".footer");
      if(footer)footer.before(card);else shell.appendChild(card);
    }
    jaApplyYear();
  }
  function jaTryOpenPending(){
    if(!jaLink.pending)return;
    if(typeof Je==="function"&&Je())return;
    if(!jaLink.stageReady){
      if(!jaLink.stageWaiting){
        jaLink.stageWaiting=true;
        const go=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
          jaLink.stageReady=true;
          jaTryOpenPending();
        }));
        if(f&&f.ready&&typeof f.ready.then==="function")f.ready.then(go,go);else go();
      }
      return;
    }
    const job=jaLink.pending;
    jaLink.pending=null;
    if(job)V(job,job.salary);
  }
  const jaBaseM=M;
  M=function(){
    jaBaseM();
    jaMountGate();
    jaMountResult();
    jaTryOpenPending();
  };
  const jaBasePersonal=jaPersonalUpdate;
  jaPersonalUpdate=function(){
    jaBasePersonal();
    jaApplyYear();
  };
  const jaBaseV=V;
  V=function(a,n){
    o.jaYear=2026;
    return jaBaseV(a,n);
  };
  document.addEventListener("input",event=>{
    const slider=event.target&&event.target.id==="ja-year-slider"?event.target:null;
    if(!slider||!o.job)return;
    o.jaYear=Number(slider.value)||2026;
    jaApplyYear();
  });
  document.addEventListener("click",event=>{
    const jump=event.target&&event.target.closest?event.target.closest(".ja-roast-jump"):null;
    if(jump){
      const card=document.querySelector(".ja-roast");
      const input=document.querySelector("#ja-roast-name");
      const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if(card)card.scrollIntoView({behavior:reduce?"auto":"smooth",block:"center"});
      if(input){
        const focusIt=()=>{try{input.focus({preventScroll:true});}catch(_){input.focus();}};
        focusIt();
        setTimeout(focusIt,reduce?50:650);
      }
      jaGc("roast-jump-click","Roast Jump Click");
      return;
    }
    const tick=event.target&&event.target.closest?event.target.closest(".ja-year-tick"):null;
    if(tick&&o.job){
      o.jaYear=Number(tick.dataset.year)||2026;
      jaApplyYear();
      return;
    }
    const item=event.target&&event.target.closest?event.target.closest("[data-ja-job]"):null;
    if(item){
      const job=Z(item.dataset.jaJob);
      if(job)V(job,job.salary);
      return;
    }
    const copy=event.target&&event.target.closest?event.target.closest("#ja-roast-copy"):null;
    if(!copy||!o.job)return;
    const nameEl=document.querySelector("#ja-roast-name");
    const jobEl=document.querySelector("#ja-roast-job");
    const name=jaClean(nameEl?nameEl.value:"",32);
    let jobTitle=jaClean(jobEl?jobEl.value:"",80);
    if(!jobTitle)jobTitle=o.job.title||"";
    let url="https://jobautopsy.work/?job="+encodeURIComponent(jobTitle);
    if(name)url+="&for="+encodeURIComponent(name);
    const done=()=>{
      copy.textContent="Copied!";
      copy.classList.add("is-copied");
      setTimeout(()=>{copy.textContent="Copy roast link";copy.classList.remove("is-copied");},1600);
      jaGc("roast-link-copy","Roast Link Copy");
    };
    const fallback=()=>{
      if(typeof jaSurvivalFallbackCopy==="function"&&jaSurvivalFallbackCopy(url))done();
      else J("Copy failed");
    };
    if(navigator.clipboard&&typeof navigator.clipboard.writeText==="function"){
      navigator.clipboard.writeText(url).then(done).catch(fallback);
    }else fallback();
  });
  document.addEventListener("click",event=>{
    const replay=event.target&&event.target.closest?event.target.closest("#replay-btn"):null;
    if(!replay)return;
    setTimeout(jaApplyYear,1200);
  });
  (function boot(){
    let params;
    try{params=new URLSearchParams(location.search);}catch(_){return;}
    const jobQ=jaClean(params.get("job")||"",80);
    const nameQ=jaClean(params.get("for")||"",32);
    if(!jobQ&&!nameQ)return;
    jaLink.active=true;
    jaLink.name=nameQ;
    if(jobQ){
      const resolved=Ke(jobQ);
      if(resolved){
        jaLink.job=resolved.title;
        jaLink.pending=resolved;
      }else jaLink.job=jobQ;
    }
    jaMountGate();
    jaMountResult();
    jaTryOpenPending();
  })();
})();



 ;(function(){
var img=null, ready=false;
function redrawGate(){
  var a=document.querySelector("#entry-art");
  if(!a||!ready)return;
  var n=a.getContext("2d");
  function ld(src){return new Promise(function(res,rej){var im=new Image();im.onload=function(){res(im)};im.onerror=rej;im.src=src;});}
  Promise.all([ld("./assets/crew.webp"),ld("./assets/team.webp")]).then(function(pair){
    var r=pair[0], e=pair[1];
    if(!document.querySelector("#entry-art"))return;
    n.clearRect(0,0,a.width,a.height);
    var i=[[r,49,636,545,592,78,300,150],[r,18,0,594,625,190,318,210],[r,612,628,618,605,330,330,230],[r,664,0,545,623,470,312,200],[e,23,1,607,622,575,300,155]];
    for(var q=0;q<i.length;q++){
      var m=i[q][0], y=i[q][1], b=i[q][2], S=i[q][3], g=i[q][4], P=i[q][5], D=i[q][6], k=i[q][7];
      var L=k*S/g;
      n.drawImage(m,y,b,S,g,P-L/2,D-k,L,k);
      var nyI=[[49,636],[18,0],[612,628],[664,0],[23,1]].findIndex(function(z){return z[0]===y&&z[1]===b});
      n.save();n.translate(P,D);window.nySantaHat(n,[2,0,3,1,4][nyI],L,k);n.restore();
    }
  }).catch(function(){});
}
function load(){if(img)return;img=new Image();img.onload=function(){ready=true;redrawGate();setTimeout(redrawGate,400);setTimeout(redrawGate,1400);};img.src="./assets/ny-santa-plush.webp?v=20261231-3";}
window.nySantaHat=function(t,idx,O,E){try{
load();
if(!ready)return;
var C={"0":[0.5,0.085,0.4,-0.06,0],"1":[0.49,0.095,0.42,0.05,0],"2":[0.515,0.115,0.34,-0.04,0],"3":[0.47,0.075,0.33,-0.05,0],"4":[0.45,0.105,0.4,-0.08,0],"5":[0.42,0.245,0.35,-0.08,0],"6":[0.47,0.09,0.38,0.04,0],"7":[0.5,0.075,0.5,0,0]};
var c=C[idx];if(!c)return;var hw=O*c[2];
t.save();t.translate(-O/2+c[0]*O,-E+c[1]*E);t.rotate(c[3]);if(c[4])t.scale(-1,1);t.scale(hw,hw);
t.drawImage(img,-0.84,-1.16,2.0,1.68);
t.restore();}catch(e){}};
load();
})();
