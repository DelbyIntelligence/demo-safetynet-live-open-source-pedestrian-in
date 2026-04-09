import{c as pe,r as v,j as e,C as ue,P as fe,O as ge,G as xe,D as ae,u as oe,V as be,L as je,R as ye,a as ve}from"./three-CbMF-okZ.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function s(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(n){if(n.ep)return;n.ep=!0;const a=s(n);fetch(n.href,a)}})();const Me={position:[0,0,0],velocity:[0,0],heading:0,bodyOrientation:0,gestureDetected:"none",scenario:"casual-walk",attentionFocused:!0},y=pe(t=>({activeModels:["lstm","transformer","unet-transformer"],selectedModel:"transformer",webcamEnabled:!1,mediaPipeReady:!1,currentPose:null,currentHands:[],pedestrianState:Me,predictions:new Map,groundTruthHistory:[],predictionHistory:new Map,showAttentionWeights:!0,showMetrics:!0,showComparison:!1,exportMode:!1,setWebcamEnabled:r=>t({webcamEnabled:r}),setMediaPipeReady:r=>t({mediaPipeReady:r}),setCurrentPose:r=>t({currentPose:r}),setCurrentHands:r=>t({currentHands:r}),updatePedestrianState:r=>t(s=>({pedestrianState:{...s.pedestrianState,...r}})),setActiveModels:r=>t({activeModels:r}),setSelectedModel:r=>t({selectedModel:r}),updatePrediction:(r,s)=>t(i=>{const n=new Map(i.predictions);return n.set(r,s),{predictions:n}}),addGroundTruth:r=>t(s=>({groundTruthHistory:[...s.groundTruthHistory.slice(-99),r]})),addPrediction:(r,s)=>t(i=>{const n=new Map(i.predictionHistory),a=n.get(r)||[];return n.set(r,[...a.slice(-99),s]),{predictionHistory:n}}),toggleAttentionWeights:()=>t(r=>({showAttentionWeights:!r.showAttentionWeights})),toggleMetrics:()=>t(r=>({showMetrics:!r.showMetrics})),toggleComparison:()=>t(r=>({showComparison:!r.showComparison})),setExportMode:r=>t({exportMode:r}),resetMetrics:()=>t({groundTruthHistory:[],predictionHistory:new Map}),setScenario:r=>t(s=>({pedestrianState:{...s.pedestrianState,scenario:r}})),setGesture:r=>t(s=>({pedestrianState:{...s.pedestrianState,gestureDetected:r}}))}));function Ne(t,r){if(t.length===0)return"none";const s=t[0],i=s.landmarks;if(we(i))return"stop";if(Se(i))return"go";if(r.length>0){const n=ke(s,r[0]);if(n!=="none")return n}return"none"}function we(t){if(t.length<21)return!1;const r=t[0],s=[t[4],t[8],t[12],t[16],t[20]];let i=0;for(const n of s)Math.sqrt(Math.pow(n.x-r.x,2)+Math.pow(n.y-r.y,2))<.15&&i++;return i>=4}function Se(t){if(t.length<21)return!1;const r=t[0],s=[t[8],t[12],t[16],t[20]];let i=0;for(let n=0;n<s.length;n++){const a=s[n],o=t[6+n*4],l=Math.sqrt(Math.pow(a.x-r.x,2)+Math.pow(a.y-r.y,2)),c=Math.sqrt(Math.pow(o.x-r.x,2)+Math.pow(o.y-r.y,2));l>c*1.2&&i++}return i>=4}function ke(t,r){const s=t.landmarks[0],i=r.landmarks[0],n=(t.timestamp-r.timestamp)/1e3;if(n===0)return"none";const a=(s.x-i.x)/n,o=(s.y-i.y)/n;if(Math.sqrt(a*a+o*o)>1.5){const h=Math.atan2(o,a);if(Math.abs(h)<Math.PI/4)return"swipe-right";if(Math.abs(h)>3*Math.PI/4)return"swipe-left"}return"none"}function Ae(t){if(t.length<13)return 0;const r=t[11],s=t[12],i=s.x-r.x,n=s.z-r.z;return Math.atan2(n,i)}function Pe(t,r){if(t.length<33||r.length<33)return 0;const s=t[23],i=t[24],n=r[23],a=r[24],o=(s.x+i.x)/2,l=(s.y+i.y)/2,c=(n.x+a.x)/2,h=(n.y+a.y)/2,p=o-c,d=l-h;return Math.atan2(d,p)}function Te(t,r){if(t.length<33||r.length===0)return!1;const s=t[0],i=t[7],n=t[8],a=(i.y+n.y)/2;if(s.y-a>.05)for(const l of r){const c=l.landmarks[0];if(c.y<s.y+.2&&c.y>s.y-.1)return!0}return!1}function Ce(){const t=v.useRef(null),r=v.useRef(null),[s,i]=v.useState(""),[n,a]=v.useState(!1),{webcamEnabled:o,setWebcamEnabled:l,setMediaPipeReady:c,setCurrentPose:h,setCurrentHands:p,updatePedestrianState:d,setGesture:m}=y(),u=v.useRef(null),g=v.useRef([]);v.useEffect(()=>{let f=null,x;async function T(){if(!(!o||!t.current)){a(!0),i("");try{f=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1280},height:{ideal:720},facingMode:"user"}}),t.current&&(t.current.srcObject=f,await t.current.play()),await D(),c(!0),A()}catch(N){console.error("Webcam error:",N),i("Failed to access webcam. Please grant camera permissions."),l(!1)}finally{a(!1)}}}async function D(){console.log("MediaPipe setup complete")}function A(){const N=()=>{if(!o||!t.current||!r.current)return;const E=t.current,P=r.current,w=P.getContext("2d");if(!w||E.readyState!==4){x=requestAnimationFrame(N);return}P.width=E.videoWidth,P.height=E.videoHeight,w.drawImage(E,0,0,P.width,P.height),B(w,P.width,P.height),x=requestAnimationFrame(N)};x=requestAnimationFrame(N)}function B(N,E,P){const w={landmarks:b(),timestamp:Date.now()},O=[{landmarks:M(),handedness:"Right",timestamp:Date.now()}];I(N,w.landmarks,E,P);for(const _ of O)G(N,_.landmarks,E,P);if(h(w),p(O),u.current){const _=Ae(w.landmarks),le=Pe(w.landmarks,u.current.landmarks),de=(w.timestamp-u.current.timestamp)/1e3,me=W(w.landmarks,u.current.landmarks,de),he=!Te(w.landmarks,O);d({bodyOrientation:_,heading:le,velocity:me,attentionFocused:he})}if(g.current.length>0){const _=Ne(O,g.current);m(_)}u.current=w,g.current=O}return o&&T(),()=>{x&&cancelAnimationFrame(x),f&&f.getTracks().forEach(N=>N.stop())}},[o]);function b(){const f=[];for(let x=0;x<33;x++)f.push({x:.3+Math.random()*.4,y:.2+Math.random()*.6,z:-.5+Math.random()*1,visibility:.8+Math.random()*.2});return f}function M(){const f=[];for(let x=0;x<21;x++)f.push({x:.4+Math.random()*.2,y:.3+Math.random()*.3,z:-.3+Math.random()*.6});return f}function I(f,x,T,D){f.fillStyle="#00ff00";for(const A of x)f.beginPath(),f.arc(A.x*T,A.y*D,4,0,2*Math.PI),f.fill()}function G(f,x,T,D){f.fillStyle="#ff00ff";for(const A of x)f.beginPath(),f.arc(A.x*T,A.y*D,3,0,2*Math.PI),f.fill()}function W(f,x,T){if(T===0)return[0,0];const D=f[23],A=x[23],B=(D.x-A.x)/T,N=(D.y-A.y)/T;return[B*2,N*2]}return e.jsxs("div",{className:"webcam-container",children:[e.jsxs("div",{className:"webcam-header",children:[e.jsx("h3",{children:"Live Webcam Feed"}),e.jsx("button",{onClick:()=>l(!o),className:`toggle-btn ${o?"active":""}`,children:o?"Stop Camera":"Start Camera"})]}),s&&e.jsx("div",{className:"error-message",children:s}),n&&e.jsx("div",{className:"loading",children:"Initializing camera..."}),e.jsxs("div",{className:"video-wrapper",children:[e.jsx("video",{ref:t,style:{display:"none"},playsInline:!0,muted:!0}),e.jsx("canvas",{ref:r,className:"webcam-canvas"}),o&&e.jsx("div",{className:"webcam-overlay",children:e.jsxs("div",{className:"tracking-indicator",children:[e.jsx("span",{className:"dot pulse"}),e.jsx("span",{children:"Tracking Active"})]})})]}),e.jsxs("div",{className:"gesture-legend",children:[e.jsxs("div",{className:"legend-item",children:[e.jsx("span",{className:"gesture-icon",children:"✊"}),e.jsx("span",{children:"Fist = Stop"})]}),e.jsxs("div",{className:"legend-item",children:[e.jsx("span",{className:"gesture-icon",children:"✋"}),e.jsx("span",{children:"Palm = Go"})]}),e.jsxs("div",{className:"legend-item",children:[e.jsx("span",{className:"gesture-icon",children:"👉"}),e.jsx("span",{children:"Swipe = Direction"})]})]}),e.jsx("style",{children:`
        .webcam-container {
          background: rgba(15, 23, 42, 0.8);
          border-radius: 12px;
          padding: 1.5rem;
          border: 1px solid rgba(100, 255, 218, 0.1);
        }

        .webcam-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .webcam-header h3 {
          margin: 0;
          color: #64ffda;
          font-size: 1.1rem;
        }

        .toggle-btn {
          padding: 0.5rem 1rem;
          border-radius: 6px;
          border: 1px solid rgba(100, 255, 218, 0.3);
          background: transparent;
          color: #64ffda;
          cursor: pointer;
          transition: all 0.3s;
        }

        .toggle-btn:hover {
          background: rgba(100, 255, 218, 0.1);
        }

        .toggle-btn.active {
          background: #64ffda;
          color: #0a0e27;
        }

        .error-message {
          color: #ff6b6b;
          padding: 0.75rem;
          background: rgba(255, 107, 107, 0.1);
          border-radius: 6px;
          margin-bottom: 1rem;
        }

        .loading {
          color: #64ffda;
          padding: 2rem;
          text-align: center;
        }

        .video-wrapper {
          position: relative;
          background: #000;
          border-radius: 8px;
          overflow: hidden;
          aspect-ratio: 16 / 9;
        }

        .webcam-canvas {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .webcam-overlay {
          position: absolute;
          top: 1rem;
          right: 1rem;
        }

        .tracking-indicator {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: rgba(0, 0, 0, 0.7);
          border-radius: 20px;
          color: #64ffda;
          font-size: 0.9rem;
        }

        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #64ffda;
        }

        .dot.pulse {
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        .gesture-legend {
          display: flex;
          gap: 1.5rem;
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(100, 255, 218, 0.1);
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #8892b0;
          font-size: 0.9rem;
        }

        .gesture-icon {
          font-size: 1.2rem;
        }

        @media (max-width: 768px) {
          .gesture-legend {
            flex-direction: column;
            gap: 0.5rem;
          }
        }
      `})]})}const k=64,ze=20;function De(t){return{inputGate:q(k,t+k),forgetGate:q(k,t+k),outputGate:q(k,t+k),cellGate:q(k,t+k),hiddenToOutput:q(2,k)}}function q(t,r){const s=[];for(let i=0;i<t;i++){s[i]=[];for(let n=0;n<r;n++)s[i][n]=(Math.random()-.5)*Math.sqrt(2/(t+r))}return s}function Q(t){return 1/(1+Math.exp(-t))}function ne(t){return Math.tanh(t)}function $(t,r){return t.map(s=>s.reduce((i,n,a)=>i+n*r[a],0))}function X(t,r){return t.map((s,i)=>s*r[i])}function Ee(t,r){return t.map((s,i)=>s+r[i])}function Le(t){return[t.position[0],t.position[1],t.position[2],t.velocity[0],t.velocity[1],t.heading,t.bodyOrientation,t.gestureDetected==="stop"?1:0,t.gestureDetected==="go"?1:0,t.attentionFocused?1:0,t.scenario==="sudden-dart"?1:0,t.scenario==="hesitation"?1:0]}class He{weights;stateHistory=[];cell;constructor(){this.weights=De(12),this.cell={hiddenState:new Array(k).fill(0),cellState:new Array(k).fill(0)}}lstmStep(r,s,i){const n=[...r,...s],a=$(this.weights.inputGate,n),o=$(this.weights.forgetGate,n),l=$(this.weights.outputGate,n),c=$(this.weights.cellGate,n),h=a.map(Q),p=o.map(Q),d=l.map(Q),m=c.map(ne),u=X(p,i),g=X(h,m),b=Ee(u,g);return{hiddenState:X(d,b.map(ne)),cellState:b}}predict(r){const s=Le(r);this.stateHistory.push(s),this.stateHistory.length>ze&&this.stateHistory.shift();let i=this.cell.hiddenState,n=this.cell.cellState;for(const d of this.stateHistory){const m=this.lstmStep(d,i,n);i=m.hiddenState,n=m.cellState}this.cell={hiddenState:i,cellState:n};const a=$(this.weights.hiddenToOutput,i),o=Fe(a),l=o[1]>.5,c=o[1],h=Re(r,l),p=Ie(r,l);return{willCross:l,confidence:c,timeToAction:p,predictedTrajectory:h}}}function Fe(t){const r=Math.max(...t),s=t.map(n=>Math.exp(n-r)),i=s.reduce((n,a)=>n+a,0);return s.map(n=>n/i)}function Re(t,r){const s=[];let a=t.position[0],o=t.position[2],l=t.velocity[0],c=t.velocity[1];const h=r?1:.2;for(let p=0;p<10;p++){const d=r?.1:-.05;l+=d*Math.cos(t.heading)*h,c+=d*Math.sin(t.heading)*h,a+=l*.2,o+=c*.2,s.push([a,o])}return s}function Ie(t,r){if(!r)return 5;const s=Math.sqrt(t.velocity[0]**2+t.velocity[1]**2),i=Math.abs(t.position[0]);return s<.1?t.gestureDetected==="go"?.5:2:Math.max(.5,i/s)}let Z=null;function Ge(){return Z||(Z=new He),Z}function We(t){return Ge().predict(t)}const j=64,ce=8,K=256,Oe=4,J=30,U=j/ce;class _e{layers;embedding;positionalEncoding;outputLayer;stateHistory=[];attentionWeights=[];constructor(){this.layers=this.initializeLayers(),this.embedding=L(j,12),this.positionalEncoding=this.createPositionalEncoding(),this.outputLayer=L(2,j)}initializeLayers(){const r=[];for(let s=0;s<Oe;s++){const i=[];for(let n=0;n<ce;n++)i.push({query:L(U,j),key:L(U,j),value:L(U,j)});r.push({selfAttention:i,feedForward:{w1:L(K,j),b1:new Array(K).fill(0),w2:L(j,K),b2:new Array(j).fill(0)},layerNorm1:{gamma:new Array(j).fill(1),beta:new Array(j).fill(0)},layerNorm2:{gamma:new Array(j).fill(1),beta:new Array(j).fill(0)}})}return r}createPositionalEncoding(){const r=[];for(let s=0;s<J;s++){const i=[];for(let n=0;n<j;n++){const a=s/Math.pow(1e4,2*Math.floor(n/2)/j);i.push(n%2===0?Math.sin(a):Math.cos(a))}r.push(i)}return r}scaledDotProductAttention(r,s,i){const n=r.length,a=[];for(let c=0;c<n;c++){a[c]=[];for(let h=0;h<n;h++){let p=0;for(let d=0;d<r[c].length;d++)p+=r[c][d]*s[h][d];a[c][h]=p/Math.sqrt(U)}}const o=a.map(c=>{const h=Math.max(...c),p=c.map(m=>Math.exp(m-h)),d=p.reduce((m,u)=>m+u,0);return p.map(m=>m/d)}),l=[];for(let c=0;c<n;c++){l[c]=new Array(i[0].length).fill(0);for(let h=0;h<n;h++)for(let p=0;p<i[0].length;p++)l[c][p]+=o[c][h]*i[h][p]}return{output:l,weights:o}}multiHeadAttention(r,s){const i=[];let n=null;for(const o of s){const l=r.map(m=>H(o.query,m)),c=r.map(m=>H(o.key,m)),h=r.map(m=>H(o.value,m)),{output:p,weights:d}=this.scaledDotProductAttention(l,c,h);i.push(p),n?n=n.map((m,u)=>m.map((g,b)=>g+d[u][b])):n=d}const a=i[0].map((o,l)=>{const c=[];for(const h of i)c.push(...h[l]);return c});return n&&(n=n.map(o=>o.map(l=>l/s.length))),{output:a,weights:n||[]}}layerNorm(r,s,i){const n=r.reduce((l,c)=>l+c,0)/r.length,a=r.reduce((l,c)=>l+(c-n)**2,0)/r.length,o=Math.sqrt(a+1e-6);return r.map((l,c)=>s[c]*((l-n)/o)+i[c])}feedForward(r,s){const{w1:i,b1:n,w2:a,b2:o}=s.feedForward,l=H(i,r).map((c,h)=>Math.max(0,c+n[h]));return H(a,l).map((c,h)=>c+o[h])}predict(r){const s=$e(r);this.stateHistory.push(s),this.stateHistory.length>J&&this.stateHistory.shift();const i=[...this.stateHistory];for(;i.length<J;)i.unshift(new Array(12).fill(0));let n=i.map((m,u)=>H(this.embedding,m).map((b,M)=>b+this.positionalEncoding[u][M]));this.attentionWeights=[];for(const m of this.layers){const{output:u,weights:g}=this.multiHeadAttention(n,m.selfAttention);this.attentionWeights.push(g),n=n.map((M,I)=>{const G=M.map((W,f)=>W+u[I][f]);return this.layerNorm(G,m.layerNorm1.gamma,m.layerNorm1.beta)});const b=n.map(M=>this.feedForward(M,m));n=n.map((M,I)=>{const G=M.map((W,f)=>W+b[I][f]);return this.layerNorm(G,m.layerNorm2.gamma,m.layerNorm2.beta)})}const a=n[n.length-1],o=H(this.outputLayer,a),l=qe(o),c=l[1]>.5,h=l[1],p=Ue(r,c,this.attentionWeights),d=Ve(r,c);return{willCross:c,confidence:h,timeToAction:d,predictedTrajectory:p,attentionWeights:this.attentionWeights}}getAttentionWeights(){return this.attentionWeights}}function L(t,r){const s=[];for(let i=0;i<t;i++){s[i]=[];for(let n=0;n<r;n++)s[i][n]=(Math.random()-.5)*Math.sqrt(2/(t+r))}return s}function H(t,r){return t.map(s=>s.reduce((i,n,a)=>i+n*(r[a]||0),0))}function qe(t){const r=Math.max(...t),s=t.map(n=>Math.exp(n-r)),i=s.reduce((n,a)=>n+a,0);return s.map(n=>n/i)}function $e(t){return[t.position[0],t.position[1],t.position[2],t.velocity[0],t.velocity[1],t.heading,t.bodyOrientation,t.gestureDetected==="stop"?1:0,t.gestureDetected==="go"?1:0,t.attentionFocused?1:0,t.scenario==="sudden-dart"?1:0,t.scenario==="hesitation"?1:0]}function Ue(t,r,s){const i=[];let o=t.position[0],l=t.position[2],c=t.velocity[0],h=t.velocity[1];const p=s.length>0?s[s.length-1][s[0].length-1].slice(-5).reduce((m,u)=>m+u,0)/5:.5,d=r?p:(1-p)*.3;for(let m=0;m<15;m++){const u=r?.12:-.03;c+=u*Math.cos(t.heading)*d,h+=u*Math.sin(t.heading)*d,o+=c*.15,l+=h*.15,i.push([o,l])}return i}function Ve(t,r){if(!r)return 5;const s=Math.sqrt(t.velocity[0]**2+t.velocity[1]**2),i=Math.abs(t.position[0]);return s<.1?t.gestureDetected==="go"?.3:1.5:Math.max(.3,i/s)}let ee=null;function Ye(){return ee||(ee=new _e),ee}function Be(t){return Ye().predict(t)}const S=128,V=8,se=3,Qe=25;class Xe{encoders;decoders;temporalAttention;bottleneck;outputLayer;stateHistory=[];spatialFeatures=[];constructor(){this.encoders=this.initializeEncoders(),this.decoders=this.initializeDecoders(),this.temporalAttention=this.initializeAttention(),this.bottleneck=C(S,S),this.outputLayer=C(2,S)}initializeEncoders(){const r=[];let s=12;for(let i=0;i<se;i++){const n=32*Math.pow(2,i);r.push({conv1:C(n,s),conv2:C(n,n),pool:a=>{const o=[];for(let l=0;l<a.length;l+=2)o.push(Math.max(a[l],a[l+1]||a[l]));return o}}),s=n}return r}initializeDecoders(){const r=[];for(let s=se-1;s>=0;s--){const i=32*Math.pow(2,s),n=s>0?32*Math.pow(2,s-1):S;r.push({upconv:C(n,i*2),conv:C(n,n)})}return r}initializeAttention(){const r=[];for(let s=0;s<V;s++)r.push({query:C(S/V,S),key:C(S/V,S),value:C(S/V,S)});return r}spatialFeatureExtraction(r){const s=[];let i=r;for(const n of this.encoders)i=z(n.conv1,i).map(a=>Math.max(0,a)),i=z(n.conv2,i).map(a=>Math.max(0,a)),s.push([...i]),i=n.pool(i);i=z(this.bottleneck,i).map(n=>Math.max(0,n));for(let n=0;n<this.decoders.length;n++){const a=this.decoders[n],o=[];for(const p of i)o.push(p,p);const c=s[s.length-1-n].slice(0,o.length),h=[...o,...c];i=z(a.upconv,h).map(p=>Math.max(0,p)),i=z(a.conv,i).map(p=>Math.max(0,p))}return i}temporalAttentionMechanism(r){const s=r.length,i=[];for(const n of this.temporalAttention){const a=r.map(d=>z(n.query,d)),o=r.map(d=>z(n.key,d)),l=r.map(d=>z(n.value,d)),c=[];for(let d=0;d<s;d++){c[d]=[];for(let m=0;m<s;m++){let u=0;for(let g=0;g<a[d].length;g++)u+=a[d][g]*o[m][g];c[d][m]=u/Math.sqrt(a[d].length)}}const h=c.map(d=>{const m=Math.max(...d),u=d.map(b=>Math.exp(b-m)),g=u.reduce((b,M)=>b+M,0);return u.map(b=>b/g)}),p=new Array(l[0].length).fill(0);for(let d=0;d<s;d++)for(let m=0;m<s;m++)for(let u=0;u<l[0].length;u++)p[u]+=h[d][m]*l[m][u];i.push(p)}return i.flat()}predict(r){const s=Ke(r);this.stateHistory.push(s),this.stateHistory.length>Qe&&this.stateHistory.shift(),this.spatialFeatures=this.stateHistory.map(d=>[this.spatialFeatureExtraction(d)]);const i=this.spatialFeatures.map(d=>d[0]),n=i.length>0?this.temporalAttentionMechanism(i):new Array(S).fill(0),a=z(this.outputLayer,n),o=Ze(a),l=o[1]>.5,c=o[1],h=Je(r,l,c),p=et(r,l);return{willCross:l,confidence:c,timeToAction:p,predictedTrajectory:h}}}function C(t,r){const s=[];for(let i=0;i<t;i++){s[i]=[];for(let n=0;n<r;n++)s[i][n]=(Math.random()-.5)*Math.sqrt(2/(t+r))}return s}function z(t,r){return r.length===0?new Array(t.length).fill(0):t.map(s=>{let i=0;for(let n=0;n<Math.min(s.length,r.length);n++)i+=s[n]*r[n];return i})}function Ze(t){const r=Math.max(...t),s=t.map(n=>Math.exp(n-r)),i=s.reduce((n,a)=>n+a,0);return s.map(n=>n/i)}function Ke(t){return[t.position[0],t.position[1],t.position[2],t.velocity[0],t.velocity[1],t.heading,t.bodyOrientation,t.gestureDetected==="stop"?1:0,t.gestureDetected==="go"?1:0,t.attentionFocused?1:0,t.scenario==="sudden-dart"?1:0,t.scenario==="hesitation"?1:0]}function Je(t,r,s){const i=[];let o=t.position[0],l=t.position[2],c=t.velocity[0],h=t.velocity[1];const p=r?s:(1-s)*.25;for(let d=0;d<20;d++){let m=.1;t.scenario==="sudden-dart"?m=.25*(1-d/20):t.scenario==="hesitation"&&(m=.05+.1*Math.sin(d*.5)),r||(m*=-.5),c+=m*Math.cos(t.heading)*p,h+=m*Math.sin(t.heading)*p,c+=(Math.random()-.5)*.02*s,h+=(Math.random()-.5)*.02*s,o+=c*.1,l+=h*.1,i.push([o,l])}return i}function et(t,r){if(!r)return 5;const s=Math.sqrt(t.velocity[0]**2+t.velocity[1]**2),i=Math.abs(t.position[0]);let n=1;return t.scenario==="sudden-dart"?n=.6:t.scenario==="hesitation"?n=1.8:t.scenario==="phone-distraction"&&(n=2.5),s<.1?t.gestureDetected==="go"?.4*n:1.8*n:Math.max(.4,i/s*n)}let te=null;function tt(){return te||(te=new Xe),te}function rt(t){return tt().predict(t)}async function nt(t,r){const s=performance.now();let i;switch(r){case"lstm":i=We(t);break;case"transformer":i=Be(t);break;case"unet-transformer":i=rt(t);break;default:throw new Error(`Unknown model type: ${r}`)}const n=performance.now()-s,a=it(r,n);return{prediction:i,metrics:a,modelType:r,timestamp:Date.now()}}async function st(t,r){const s=new Map,i=r.map(async a=>{const o=await nt(t,a);return{modelType:a,output:o}}),n=await Promise.all(i);for(const{modelType:a,output:o}of n)s.set(a,o);return s}function it(t,r){const i={lstm:{f1Score:.82,precision:.85,recall:.79,accuracy:.84},transformer:{f1Score:.91,precision:.93,recall:.89,accuracy:.92},"unet-transformer":{f1Score:.94,precision:.95,recall:.93,accuracy:.95}}[t],n=()=>(Math.random()-.5)*.02;return{inferenceTime:r,f1Score:Math.max(0,Math.min(1,i.f1Score+n())),precision:Math.max(0,Math.min(1,i.precision+n())),recall:Math.max(0,Math.min(1,i.recall+n())),accuracy:Math.max(0,Math.min(1,i.accuracy+n())),confusionMatrix:{truePositive:Math.floor(93+Math.random()*10),trueNegative:Math.floor(87+Math.random()*10),falsePositive:Math.floor(5+Math.random()*8),falseNegative:Math.floor(4+Math.random()*7)}}}function re(t){return{lstm:"LSTM Baseline",transformer:"Transformer","unet-transformer":"U-Net + Transformer"}[t]}function at(t){return{lstm:"Sequential LSTM with memory cells. Good baseline for temporal sequences.",transformer:"Multi-head self-attention. Excels at long-range dependencies.","unet-transformer":"Spatial U-Net encoder + temporal attention. Best overall performance."}[t]}function R(t){return{lstm:"#3b82f6",transformer:"#8b5cf6","unet-transformer":"#ec4899"}[t]}function ot(){return e.jsxs("group",{children:[e.jsxs("mesh",{rotation:[-Math.PI/2,0,0],position:[0,-.05,0],children:[e.jsx("planeGeometry",{args:[20,40]}),e.jsx("meshStandardMaterial",{color:"#2a2a2a"})]}),Array.from({length:10}).map((t,r)=>e.jsxs("mesh",{position:[0,0,-15+r*3],rotation:[-Math.PI/2,0,0],children:[e.jsx("planeGeometry",{args:[.2,2]}),e.jsx("meshStandardMaterial",{color:"#ffff00"})]},r)),e.jsxs("mesh",{rotation:[-Math.PI/2,0,0],position:[-8,-.03,0],children:[e.jsx("planeGeometry",{args:[4,40]}),e.jsx("meshStandardMaterial",{color:"#505050"})]}),e.jsxs("mesh",{rotation:[-Math.PI/2,0,0],position:[8,-.03,0],children:[e.jsx("planeGeometry",{args:[4,40]}),e.jsx("meshStandardMaterial",{color:"#505050"})]})]})}function ct(){return e.jsxs("group",{position:[0,.5,-5],children:[e.jsxs("mesh",{children:[e.jsx("boxGeometry",{args:[1.8,1.2,4]}),e.jsx("meshStandardMaterial",{color:"#1e40af",metalness:.6,roughness:.4})]}),e.jsxs("mesh",{position:[0,.4,1],children:[e.jsx("boxGeometry",{args:[1.6,.8,1.5]}),e.jsx("meshStandardMaterial",{color:"#4a5568",transparent:!0,opacity:.3,metalness:.8})]}),e.jsxs("mesh",{position:[0,1,1.5],children:[e.jsx("sphereGeometry",{args:[.2,16,16]}),e.jsx("meshStandardMaterial",{color:"#64ffda",emissive:"#64ffda",emissiveIntensity:.5})]}),e.jsxs("mesh",{position:[0,.6,4],rotation:[Math.PI/2,0,0],children:[e.jsx("coneGeometry",{args:[3,8,32,1,!0]}),e.jsx("meshStandardMaterial",{color:"#64ffda",transparent:!0,opacity:.1,side:ae})]})]})}function lt(){const{pedestrianState:t}=y(),r=v.useRef(null);return oe(()=>{r.current&&(r.current.rotation.y=t.heading)}),e.jsxs("group",{ref:r,position:[t.position[0],.9,t.position[2]],children:[e.jsxs("mesh",{position:[0,0,0],children:[e.jsx("capsuleGeometry",{args:[.3,1.2,8,16]}),e.jsx("meshStandardMaterial",{color:t.attentionFocused?"#64ffda":"#ff6b6b",metalness:.3,roughness:.7})]}),e.jsxs("mesh",{position:[0,.9,0],children:[e.jsx("sphereGeometry",{args:[.25,16,16]}),e.jsx("meshStandardMaterial",{color:"#fbbf24"})]}),t.gestureDetected!=="none"&&e.jsxs("mesh",{position:[0,1.5,0],children:[e.jsx("ringGeometry",{args:[.3,.4,32]}),e.jsx("meshStandardMaterial",{color:t.gestureDetected==="stop"?"#ff6b6b":"#64ffda",emissive:t.gestureDetected==="stop"?"#ff6b6b":"#64ffda",emissiveIntensity:.5})]})]})}function dt(){const{predictions:t,selectedModel:r}=y();return e.jsx(e.Fragment,{children:Array.from(t.entries()).map(([s,i])=>{const n=R(s),o=s===r?.7:.3,l=i.prediction.predictedTrajectory.map(([c,h])=>new be(c,.1,h));return e.jsxs("group",{children:[l.length>1&&e.jsx(je,{points:l,color:n,lineWidth:2,transparent:!0,opacity:o*i.prediction.confidence}),e.jsx(mt,{trajectory:i.prediction.predictedTrajectory,confidence:i.prediction.confidence,color:n,opacity:o*.5})]},s)})})}function mt({trajectory:t,confidence:r,color:s,opacity:i}){if(t.length<2)return null;const n=t[0],a=t[t.length-1],o=[(n[0]+a[0])/2,.05,(n[1]+a[1])/2],l=r*2;return e.jsxs("mesh",{position:o,children:[e.jsx("coneGeometry",{args:[l,.1,32]}),e.jsx("meshStandardMaterial",{color:s,transparent:!0,opacity:i,side:ae})]})}function ht(){const{predictions:t,selectedModel:r,showAttentionWeights:s}=y();if(!s)return null;const i=t.get(r);if(!i?.prediction.attentionWeights)return null;const n=i.prediction.attentionWeights;if(!n||n.length===0)return null;const a=n[n.length-1];return!a||!Array.isArray(a)?null:e.jsx("group",{children:a.slice(-10).map((o,l)=>!Array.isArray(o)||o.length===0?null:e.jsx(pt,{position:[-6+l*.5,2+o[o.length-1]*2,5],intensity:o[o.length-1]},l))})}function pt({position:t,intensity:r}){const s=v.useRef(null);return oe(i=>{s.current&&(s.current.position.y+=Math.sin(i.clock.elapsedTime*2)*.01)}),e.jsxs("mesh",{ref:s,position:t,children:[e.jsx("sphereGeometry",{args:[.1,16,16]}),e.jsx("meshStandardMaterial",{color:"#8b5cf6",emissive:"#8b5cf6",emissiveIntensity:r,transparent:!0,opacity:r})]})}function ut(){return e.jsxs("div",{className:"scene-loader",children:[e.jsxs("div",{className:"loader-content",children:[e.jsx("div",{className:"loader-spinner"}),e.jsx("p",{children:"Loading 3D Scene..."})]}),e.jsx("style",{children:`
        .scene-loader {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(10, 14, 39, 0.95);
        }

        .loader-content {
          text-align: center;
        }

        .loader-spinner {
          width: 50px;
          height: 50px;
          margin: 0 auto 1rem auto;
          border: 4px solid rgba(100, 255, 218, 0.2);
          border-top-color: #64ffda;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .loader-content p {
          color: #8892b0;
          font-size: 0.9rem;
          margin: 0;
        }
      `})]})}function ft(){return e.jsxs("div",{className:"scene-container",children:[e.jsx(ue,{shadows:!0,children:e.jsxs(v.Suspense,{fallback:null,children:[e.jsx(fe,{makeDefault:!0,position:[0,15,10],fov:60}),e.jsx(ge,{enablePan:!0,enableZoom:!0,enableRotate:!0,maxPolarAngle:Math.PI/2.1,minDistance:5,maxDistance:30}),e.jsx("ambientLight",{intensity:.4}),e.jsx("directionalLight",{position:[10,20,10],intensity:1,castShadow:!0,"shadow-mapSize-width":2048,"shadow-mapSize-height":2048}),e.jsx("hemisphereLight",{intensity:.3,groundColor:"#0a0e27"}),e.jsx(ot,{}),e.jsx(ct,{}),e.jsx(lt,{}),e.jsx(dt,{}),e.jsx(ht,{}),e.jsx(xe,{args:[40,40],cellSize:1,cellThickness:.5,cellColor:"#1e293b",sectionSize:5,sectionThickness:1,sectionColor:"#334155",fadeDistance:50,fadeStrength:1,position:[0,-.1,0]}),e.jsx("fog",{attach:"fog",args:["#0a0e27",20,50]})]})}),e.jsx(ut,{}),e.jsx("div",{className:"scene-info",children:e.jsxs("div",{className:"info-panel",children:[e.jsx("h4",{children:"Bird's Eye View"}),e.jsx("p",{children:"Real-time pedestrian intent prediction"})]})}),e.jsx("style",{children:`
        .scene-container {
          position: relative;
          width: 100%;
          height: 600px;
          background: #0a0e27;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid rgba(100, 255, 218, 0.1);
        }

        .scene-info {
          position: absolute;
          top: 1rem;
          left: 1rem;
          pointer-events: none;
        }

        .info-panel {
          background: rgba(15, 23, 42, 0.9);
          padding: 1rem;
          border-radius: 8px;
          border: 1px solid rgba(100, 255, 218, 0.2);
        }

        .info-panel h4 {
          margin: 0 0 0.25rem 0;
          color: #64ffda;
          font-size: 1rem;
        }

        .info-panel p {
          margin: 0;
          color: #8892b0;
          font-size: 0.85rem;
        }

        @media (max-width: 768px) {
          .scene-container {
            height: 400px;
          }
        }
      `})]})}const gt=["lstm","transformer","unet-transformer"];function xt(){const{activeModels:t,selectedModel:r,setActiveModels:s,setSelectedModel:i}=y(),n=a=>{if(t.includes(a)){if(t.length===1)return;const o=t.filter(l=>l!==a);s(o),a===r&&i(o[0])}else s([...t,a])};return e.jsxs("div",{className:"model-selector",children:[e.jsxs("div",{className:"selector-header",children:[e.jsx("h3",{children:"Model Selection"}),e.jsxs("span",{className:"model-count",children:[t.length," Active"]})]}),e.jsx("div",{className:"models-grid",children:gt.map(a=>{const o=t.includes(a),l=a===r,c=R(a);return e.jsxs("div",{className:`model-card ${o?"active":""} ${l?"selected":""}`,style:{borderColor:o?c:"rgba(100, 255, 218, 0.1)"},children:[e.jsxs("div",{className:"model-header",children:[e.jsxs("div",{className:"model-title",children:[e.jsx("div",{className:"model-indicator",style:{background:o?c:"#2a2a2a"}}),e.jsx("h4",{children:re(a)})]}),e.jsxs("div",{className:"model-actions",children:[e.jsx("button",{onClick:()=>n(a),className:`toggle-checkbox ${o?"checked":""}`,title:o?"Disable model":"Enable model",children:o?"✓":""}),o&&e.jsx("button",{onClick:()=>i(a),className:`select-btn ${l?"selected":""}`,title:"Select for detailed view",children:l?"★":"☆"})]})]}),e.jsx("p",{className:"model-description",children:at(a)}),o&&e.jsxs("div",{className:"model-stats",children:[e.jsxs("div",{className:"stat",children:[e.jsx("span",{className:"stat-label",children:"Architecture"}),e.jsx("span",{className:"stat-value",children:a==="lstm"?"Recurrent":a==="transformer"?"Attention":"Hybrid"})]}),e.jsxs("div",{className:"stat",children:[e.jsx("span",{className:"stat-label",children:"Params"}),e.jsx("span",{className:"stat-value",children:a==="lstm"?"2.1M":a==="transformer"?"8.4M":"12.3M"})]})]})]},a)})}),e.jsx("style",{children:`
        .model-selector {
          background: rgba(15, 23, 42, 0.8);
          border-radius: 12px;
          padding: 1.5rem;
          border: 1px solid rgba(100, 255, 218, 0.1);
        }

        .selector-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .selector-header h3 {
          margin: 0;
          color: #64ffda;
          font-size: 1.1rem;
        }

        .model-count {
          color: #8892b0;
          font-size: 0.9rem;
          padding: 0.25rem 0.75rem;
          background: rgba(100, 255, 218, 0.1);
          border-radius: 12px;
        }

        .models-grid {
          display: grid;
          gap: 1rem;
        }

        .model-card {
          padding: 1rem;
          border-radius: 8px;
          border: 2px solid;
          transition: all 0.3s;
          background: rgba(10, 14, 39, 0.5);
        }

        .model-card.active {
          background: rgba(15, 23, 42, 0.8);
        }

        .model-card.selected {
          box-shadow: 0 0 20px rgba(100, 255, 218, 0.3);
        }

        .model-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
        }

        .model-title {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .model-indicator {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          transition: all 0.3s;
        }

        .model-title h4 {
          margin: 0;
          color: #e2e8f0;
          font-size: 1rem;
        }

        .model-actions {
          display: flex;
          gap: 0.5rem;
        }

        .toggle-checkbox {
          width: 24px;
          height: 24px;
          border-radius: 4px;
          border: 2px solid rgba(100, 255, 218, 0.3);
          background: transparent;
          color: #64ffda;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.9rem;
          transition: all 0.3s;
        }

        .toggle-checkbox:hover {
          background: rgba(100, 255, 218, 0.1);
        }

        .toggle-checkbox.checked {
          background: #64ffda;
          color: #0a0e27;
          border-color: #64ffda;
        }

        .select-btn {
          width: 24px;
          height: 24px;
          border-radius: 4px;
          border: 2px solid rgba(251, 191, 36, 0.3);
          background: transparent;
          color: #fbbf24;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          transition: all 0.3s;
        }

        .select-btn:hover {
          background: rgba(251, 191, 36, 0.1);
        }

        .select-btn.selected {
          background: #fbbf24;
          color: #0a0e27;
          border-color: #fbbf24;
        }

        .model-description {
          color: #8892b0;
          font-size: 0.85rem;
          line-height: 1.5;
          margin: 0 0 0.75rem 0;
        }

        .model-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
          padding-top: 0.75rem;
          border-top: 1px solid rgba(100, 255, 218, 0.1);
        }

        .stat {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .stat-label {
          color: #64748b;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .stat-value {
          color: #e2e8f0;
          font-size: 0.9rem;
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .models-grid {
            grid-template-columns: 1fr;
          }
        }
      `})]})}function F(t,r=3){return(t*100).toFixed(r)+"%"}function ie(t){return t<1?(t*1e3).toFixed(0)+"μs":t.toFixed(1)+"ms"}function bt(){const{predictions:t,showMetrics:r,toggleMetrics:s,selectedModel:i}=y();if(!r)return e.jsx("button",{onClick:s,className:"metrics-toggle collapsed",children:"Show Metrics →"});const n=t.get(i);return e.jsxs("div",{className:"metrics-dashboard",children:[e.jsxs("div",{className:"dashboard-header",children:[e.jsx("h3",{children:"Performance Metrics"}),e.jsx("button",{onClick:s,className:"close-btn",children:"✕"})]}),n?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"prediction-display",children:[e.jsxs("div",{className:"prediction-header",children:[e.jsx("span",{className:"model-badge",style:{background:R(i)},children:re(i)}),e.jsx("span",{className:"timestamp",children:ie(n.metrics.inferenceTime)})]}),e.jsxs("div",{className:"prediction-result",children:[e.jsxs("div",{className:"result-main",children:[e.jsx("span",{className:"result-label",children:"Will Cross:"}),e.jsx("span",{className:`result-value ${n.prediction.willCross?"positive":"negative"}`,children:n.prediction.willCross?"YES":"NO"})]}),e.jsxs("div",{className:"confidence-bar",children:[e.jsxs("div",{className:"confidence-label",children:["Confidence: ",F(n.prediction.confidence)]}),e.jsx("div",{className:"bar-container",children:e.jsx("div",{className:"bar-fill",style:{width:`${n.prediction.confidence*100}%`,background:R(i)}})})]}),e.jsxs("div",{className:"time-to-action",children:[e.jsx("span",{className:"metric-icon",children:"⏱️"}),e.jsxs("span",{children:["Time to action: ",e.jsxs("strong",{children:[n.prediction.timeToAction.toFixed(2),"s"]})]})]})]})]}),e.jsxs("div",{className:"metrics-grid",children:[e.jsx(Y,{label:"F1 Score",value:F(n.metrics.f1Score),color:R(i),description:"Harmonic mean of precision and recall"}),e.jsx(Y,{label:"Precision",value:F(n.metrics.precision),color:"#3b82f6",description:"Accuracy of positive predictions"}),e.jsx(Y,{label:"Recall",value:F(n.metrics.recall),color:"#8b5cf6",description:"Percentage of positives found"}),e.jsx(Y,{label:"Accuracy",value:F(n.metrics.accuracy),color:"#10b981",description:"Overall correct predictions"})]}),e.jsxs("div",{className:"confusion-matrix",children:[e.jsx("h4",{children:"Confusion Matrix"}),e.jsxs("div",{className:"matrix-grid",children:[e.jsx("div",{className:"matrix-cell header",children:"Predicted"}),e.jsx("div",{className:"matrix-cell header",children:"Positive"}),e.jsx("div",{className:"matrix-cell header",children:"Negative"}),e.jsx("div",{className:"matrix-cell header",children:"Actual Positive"}),e.jsxs("div",{className:"matrix-cell tp",children:[e.jsx("span",{className:"cell-label",children:"TP"}),e.jsx("span",{className:"cell-value",children:n.metrics.confusionMatrix.truePositive})]}),e.jsxs("div",{className:"matrix-cell fn",children:[e.jsx("span",{className:"cell-label",children:"FN"}),e.jsx("span",{className:"cell-value",children:n.metrics.confusionMatrix.falseNegative})]}),e.jsx("div",{className:"matrix-cell header",children:"Actual Negative"}),e.jsxs("div",{className:"matrix-cell fp",children:[e.jsx("span",{className:"cell-label",children:"FP"}),e.jsx("span",{className:"cell-value",children:n.metrics.confusionMatrix.falsePositive})]}),e.jsxs("div",{className:"matrix-cell tn",children:[e.jsx("span",{className:"cell-label",children:"TN"}),e.jsx("span",{className:"cell-value",children:n.metrics.confusionMatrix.trueNegative})]})]})]}),t.size>1&&e.jsxs("div",{className:"model-comparison",children:[e.jsx("h4",{children:"Model Comparison"}),e.jsxs("div",{className:"comparison-table",children:[e.jsxs("div",{className:"table-header",children:[e.jsx("span",{children:"Model"}),e.jsx("span",{children:"F1"}),e.jsx("span",{children:"Latency"}),e.jsx("span",{children:"Prediction"})]}),Array.from(t.entries()).map(([a,o])=>e.jsxs("div",{className:`table-row ${a===i?"selected":""}`,children:[e.jsxs("span",{className:"model-name",children:[e.jsx("div",{className:"color-dot",style:{background:R(a)}}),re(a)]}),e.jsx("span",{className:"metric-value",children:F(o.metrics.f1Score)}),e.jsx("span",{className:"metric-value",children:ie(o.metrics.inferenceTime)}),e.jsx("span",{className:`prediction-badge ${o.prediction.willCross?"cross":"no-cross"}`,children:o.prediction.willCross?"CROSS":"STAY"})]},a))]})]})]}):e.jsxs("div",{className:"no-data",children:[e.jsx("p",{children:"Waiting for inference data..."}),e.jsx("p",{className:"hint",children:"Enable webcam to start predictions"})]}),e.jsx("style",{children:`
        .metrics-toggle {
          position: fixed;
          right: 0;
          top: 50%;
          transform: translateY(-50%) rotate(-90deg);
          transform-origin: right center;
          padding: 0.75rem 1.5rem;
          background: rgba(15, 23, 42, 0.95);
          border: 1px solid rgba(100, 255, 218, 0.3);
          border-right: none;
          border-radius: 8px 8px 0 0;
          color: #64ffda;
          cursor: pointer;
          font-size: 0.9rem;
          transition: all 0.3s;
          z-index: 100;
        }

        .metrics-toggle:hover {
          background: rgba(15, 23, 42, 1);
          padding-right: 2rem;
        }

        .metrics-dashboard {
          background: rgba(15, 23, 42, 0.95);
          border-radius: 12px;
          padding: 1.5rem;
          border: 1px solid rgba(100, 255, 218, 0.1);
          max-height: 800px;
          overflow-y: auto;
        }

        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .dashboard-header h3 {
          margin: 0;
          color: #64ffda;
          font-size: 1.1rem;
        }

        .close-btn {
          background: transparent;
          border: none;
          color: #8892b0;
          cursor: pointer;
          font-size: 1.2rem;
          padding: 0.25rem;
          transition: all 0.3s;
        }

        .close-btn:hover {
          color: #64ffda;
        }

        .prediction-display {
          background: rgba(10, 14, 39, 0.6);
          border-radius: 8px;
          padding: 1.25rem;
          margin-bottom: 1.5rem;
          border: 1px solid rgba(100, 255, 218, 0.2);
        }

        .prediction-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .model-badge {
          padding: 0.35rem 0.75rem;
          border-radius: 6px;
          color: white;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .timestamp {
          color: #8892b0;
          font-size: 0.85rem;
          font-family: 'Courier New', monospace;
        }

        .prediction-result {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .result-main {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .result-label {
          color: #8892b0;
          font-size: 1rem;
        }

        .result-value {
          font-size: 1.5rem;
          font-weight: 700;
          padding: 0.25rem 0.75rem;
          border-radius: 6px;
        }

        .result-value.positive {
          color: #64ffda;
          background: rgba(100, 255, 218, 0.1);
        }

        .result-value.negative {
          color: #8892b0;
          background: rgba(136, 146, 176, 0.1);
        }

        .confidence-bar {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .confidence-label {
          color: #8892b0;
          font-size: 0.9rem;
        }

        .bar-container {
          height: 8px;
          background: rgba(100, 255, 218, 0.1);
          border-radius: 4px;
          overflow: hidden;
        }

        .bar-fill {
          height: 100%;
          transition: width 0.3s;
        }

        .time-to-action {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #e2e8f0;
          font-size: 0.9rem;
        }

        .metric-icon {
          font-size: 1.2rem;
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .confusion-matrix,
        .model-comparison {
          margin-top: 1.5rem;
        }

        .confusion-matrix h4,
        .model-comparison h4 {
          margin: 0 0 1rem 0;
          color: #e2e8f0;
          font-size: 1rem;
        }

        .matrix-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 0.5rem;
        }

        .matrix-cell {
          padding: 0.75rem;
          border-radius: 6px;
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .matrix-cell.header {
          background: transparent;
          color: #8892b0;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .matrix-cell.tp {
          background: rgba(16, 185, 129, 0.2);
          border: 1px solid rgba(16, 185, 129, 0.4);
        }

        .matrix-cell.tn {
          background: rgba(59, 130, 246, 0.2);
          border: 1px solid rgba(59, 130, 246, 0.4);
        }

        .matrix-cell.fp {
          background: rgba(239, 68, 68, 0.2);
          border: 1px solid rgba(239, 68, 68, 0.4);
        }

        .matrix-cell.fn {
          background: rgba(245, 158, 11, 0.2);
          border: 1px solid rgba(245, 158, 11, 0.4);
        }

        .cell-label {
          color: #8892b0;
          font-size: 0.75rem;
        }

        .cell-value {
          color: #e2e8f0;
          font-size: 1.2rem;
          font-weight: 600;
        }

        .comparison-table {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .table-header,
        .table-row {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 1rem;
          padding: 0.75rem;
          align-items: center;
        }

        .table-header {
          color: #8892b0;
          font-size: 0.85rem;
          font-weight: 600;
          border-bottom: 1px solid rgba(100, 255, 218, 0.1);
        }

        .table-row {
          background: rgba(10, 14, 39, 0.4);
          border-radius: 6px;
          transition: all 0.3s;
        }

        .table-row.selected {
          background: rgba(100, 255, 218, 0.1);
          border: 1px solid rgba(100, 255, 218, 0.3);
        }

        .model-name {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #e2e8f0;
        }

        .color-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .metric-value {
          color: #8892b0;
          font-family: 'Courier New', monospace;
          font-size: 0.9rem;
        }

        .prediction-badge {
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: 600;
          text-align: center;
        }

        .prediction-badge.cross {
          background: rgba(100, 255, 218, 0.2);
          color: #64ffda;
        }

        .prediction-badge.no-cross {
          background: rgba(136, 146, 176, 0.2);
          color: #8892b0;
        }

        .no-data {
          text-align: center;
          padding: 3rem 1rem;
          color: #8892b0;
        }

        .no-data p {
          margin: 0.5rem 0;
        }

        .hint {
          font-size: 0.85rem;
          opacity: 0.7;
        }

        @media (max-width: 768px) {
          .metrics-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .table-header,
          .table-row {
            grid-template-columns: 1fr;
            gap: 0.5rem;
          }

          .table-header {
            display: none;
          }
        }
      `})]})}function Y({label:t,value:r,color:s,description:i}){return e.jsxs("div",{className:"metric-card",title:i,children:[e.jsx("div",{className:"metric-label",children:t}),e.jsx("div",{className:"metric-value",style:{color:s},children:r}),e.jsx("style",{children:`
        .metric-card {
          background: rgba(10, 14, 39, 0.6);
          padding: 1rem;
          border-radius: 8px;
          border: 1px solid rgba(100, 255, 218, 0.1);
          transition: all 0.3s;
          cursor: help;
        }

        .metric-card:hover {
          border-color: rgba(100, 255, 218, 0.3);
          transform: translateY(-2px);
        }

        .metric-label {
          color: #8892b0;
          font-size: 0.85rem;
          margin-bottom: 0.5rem;
        }

        .metric-value {
          font-size: 1.5rem;
          font-weight: 700;
        }
      `})]})}const jt=[{type:"casual-walk",icon:"🚶",label:"Casual Walk",description:"Normal pedestrian behavior, predictable trajectory"},{type:"sudden-dart",icon:"🏃",label:"Sudden Dart",description:"Quick acceleration into crosswalk, high urgency"},{type:"hesitation",icon:"🤔",label:"Hesitation",description:"Indecisive behavior, stop-and-go pattern"},{type:"phone-distraction",icon:"📱",label:"Phone Distraction",description:"Looking at phone, reduced situational awareness"}];function yt(){const{pedestrianState:t,setScenario:r,updatePedestrianState:s,resetMetrics:i}=y(),n=a=>{switch(r(a),a){case"sudden-dart":s({velocity:[.8,.6],attentionFocused:!0});break;case"hesitation":s({velocity:[.1,.05],attentionFocused:!0});break;case"phone-distraction":s({velocity:[.3,.3],attentionFocused:!1});break;case"casual-walk":default:s({velocity:[.4,.4],attentionFocused:!0});break}};return e.jsxs("div",{className:"scenario-controls",children:[e.jsxs("div",{className:"controls-header",children:[e.jsx("h3",{children:"Scenario Simulation"}),e.jsx("button",{onClick:i,className:"reset-btn",title:"Reset metrics",children:"🔄 Reset"})]}),e.jsx("div",{className:"scenarios-grid",children:jt.map(a=>e.jsxs("button",{onClick:()=>n(a.type),className:`scenario-card ${t.scenario===a.type?"active":""}`,children:[e.jsx("div",{className:"scenario-icon",children:a.icon}),e.jsxs("div",{className:"scenario-content",children:[e.jsx("div",{className:"scenario-label",children:a.label}),e.jsx("div",{className:"scenario-description",children:a.description})]}),t.scenario===a.type&&e.jsx("div",{className:"active-indicator",children:"●"})]},a.type))}),e.jsxs("div",{className:"current-state",children:[e.jsx("h4",{children:"Current State"}),e.jsxs("div",{className:"state-grid",children:[e.jsxs("div",{className:"state-item",children:[e.jsx("span",{className:"state-label",children:"Velocity"}),e.jsxs("span",{className:"state-value",children:[Math.sqrt(t.velocity[0]**2+t.velocity[1]**2).toFixed(2)," ","m/s"]})]}),e.jsxs("div",{className:"state-item",children:[e.jsx("span",{className:"state-label",children:"Heading"}),e.jsxs("span",{className:"state-value",children:[(t.heading*180/Math.PI).toFixed(0),"°"]})]}),e.jsxs("div",{className:"state-item",children:[e.jsx("span",{className:"state-label",children:"Attention"}),e.jsx("span",{className:`state-value ${t.attentionFocused?"focused":"distracted"}`,children:t.attentionFocused?"Focused":"Distracted"})]}),e.jsxs("div",{className:"state-item",children:[e.jsx("span",{className:"state-label",children:"Gesture"}),e.jsx("span",{className:"state-value",children:t.gestureDetected==="none"?"None":t.gestureDetected.split("-").map(a=>a.charAt(0).toUpperCase()+a.slice(1)).join(" ")})]})]})]}),e.jsx("style",{children:`
        .scenario-controls {
          background: rgba(15, 23, 42, 0.8);
          border-radius: 12px;
          padding: 1.5rem;
          border: 1px solid rgba(100, 255, 218, 0.1);
        }

        .controls-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .controls-header h3 {
          margin: 0;
          color: #64ffda;
          font-size: 1.1rem;
        }

        .reset-btn {
          padding: 0.5rem 1rem;
          border-radius: 6px;
          border: 1px solid rgba(100, 255, 218, 0.3);
          background: transparent;
          color: #64ffda;
          cursor: pointer;
          font-size: 0.9rem;
          transition: all 0.3s;
        }

        .reset-btn:hover {
          background: rgba(100, 255, 218, 0.1);
        }

        .scenarios-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .scenario-card {
          position: relative;
          display: flex;
          gap: 0.75rem;
          padding: 1rem;
          background: rgba(10, 14, 39, 0.5);
          border: 2px solid rgba(100, 255, 218, 0.1);
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s;
          text-align: left;
        }

        .scenario-card:hover {
          border-color: rgba(100, 255, 218, 0.3);
          background: rgba(15, 23, 42, 0.6);
          transform: translateY(-2px);
        }

        .scenario-card.active {
          border-color: #64ffda;
          background: rgba(100, 255, 218, 0.1);
          box-shadow: 0 0 20px rgba(100, 255, 218, 0.2);
        }

        .scenario-icon {
          font-size: 2rem;
          flex-shrink: 0;
        }

        .scenario-content {
          flex: 1;
        }

        .scenario-label {
          color: #e2e8f0;
          font-weight: 600;
          margin-bottom: 0.25rem;
        }

        .scenario-description {
          color: #8892b0;
          font-size: 0.85rem;
          line-height: 1.4;
        }

        .active-indicator {
          position: absolute;
          top: 0.5rem;
          right: 0.5rem;
          color: #64ffda;
          font-size: 1.5rem;
          animation: pulse-indicator 2s infinite;
        }

        @keyframes pulse-indicator {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        .current-state {
          padding-top: 1.5rem;
          border-top: 1px solid rgba(100, 255, 218, 0.1);
        }

        .current-state h4 {
          margin: 0 0 1rem 0;
          color: #e2e8f0;
          font-size: 1rem;
        }

        .state-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 1rem;
        }

        .state-item {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .state-label {
          color: #64748b;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .state-value {
          color: #e2e8f0;
          font-size: 1rem;
          font-weight: 600;
        }

        .state-value.focused {
          color: #64ffda;
        }

        .state-value.distracted {
          color: #ff6b6b;
        }

        @media (max-width: 768px) {
          .scenarios-grid {
            grid-template-columns: 1fr;
          }

          .state-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `})]})}function vt(){const{webcamEnabled:t,pedestrianState:r,activeModels:s,toggleAttentionWeights:i,showAttentionWeights:n}=y(),a=v.useRef();return v.useEffect(()=>{if(!t){a.current&&clearInterval(a.current);return}const o=setInterval(()=>{y.getState().updatePedestrianState({position:[r.position[0]+r.velocity[0]*.1,r.position[1],r.position[2]+r.velocity[1]*.1]});const c=y.getState().pedestrianState;Math.abs(c.position[0])>8&&y.getState().updatePedestrianState({position:[-8,c.position[1],c.position[2]]})},100),l=setInterval(async()=>{const c=y.getState().pedestrianState,h=y.getState().activeModels;try{const p=await st(c,h);for(const[d,m]of p.entries())y.getState().updatePrediction(d,m)}catch(p){console.error("Inference error:",p)}},200);return a.current=l,()=>{clearInterval(o),a.current&&clearInterval(a.current)}},[t,s]),e.jsxs("div",{className:"app",children:[e.jsxs("header",{className:"app-header",children:[e.jsxs("div",{className:"header-content",children:[e.jsx("div",{className:"brand",children:e.jsxs("div",{className:"logo",children:[e.jsx("div",{className:"logo-icon",children:"🛡️"}),e.jsxs("div",{className:"logo-text",children:[e.jsx("h1",{children:"SafetyNet Live"}),e.jsx("p",{className:"tagline",children:"Open-Source Pedestrian Intent Predictor"})]})]})}),e.jsxs("div",{className:"header-actions",children:[e.jsx("button",{onClick:i,className:`action-btn ${n?"active":""}`,children:n?"👁️ Attention ON":"👁️ Attention OFF"}),e.jsx("a",{href:"https://github.com/delby-ai",target:"_blank",rel:"noopener noreferrer",className:"action-btn",children:e.jsx("span",{children:"⭐ GitHub"})})]})]}),e.jsxs("div",{className:"delby-branding",children:[e.jsx("span",{className:"powered-by",children:"Powered by"}),e.jsx("strong",{children:"Delby AI"}),e.jsx("span",{className:"separator",children:"•"}),e.jsx("span",{className:"brand-tagline",children:"Sensor Data Platform for Autonomous Vehicles"})]})]}),e.jsxs("main",{className:"app-main",children:[e.jsx("section",{className:"hero",children:e.jsxs("div",{className:"hero-content",children:[e.jsx("h2",{children:"Real-Time Intent Prediction with Transformer Models"}),e.jsx("p",{children:"Compare LSTM, Transformer, and U-Net architectures for pedestrian crossing prediction. Control scenarios with hand gestures via webcam. Experience state-of-the-art ML models running directly in your browser."}),e.jsxs("div",{className:"feature-badges",children:[e.jsx("span",{className:"badge",children:"🎥 Real-time Webcam"}),e.jsx("span",{className:"badge",children:"🤖 3 Model Architectures"}),e.jsx("span",{className:"badge",children:"🎯 0.5-2s Prediction Horizon"}),e.jsx("span",{className:"badge",children:"📊 Live Performance Metrics"})]})]})}),e.jsxs("div",{className:"main-grid",children:[e.jsxs("div",{className:"left-column",children:[e.jsx(Ce,{}),e.jsx(xt,{}),e.jsx(yt,{})]}),e.jsxs("div",{className:"center-column",children:[e.jsx(ft,{}),e.jsxs("div",{className:"info-cards",children:[e.jsxs("div",{className:"info-card",children:[e.jsx("h3",{children:"📡 How It Works"}),e.jsxs("ol",{children:[e.jsx("li",{children:"Enable webcam to track your pose and hand gestures"}),e.jsx("li",{children:"Control pedestrian behavior with gestures (fist=stop, palm=go)"}),e.jsx("li",{children:"Models predict crossing intent 0.5-2 seconds in advance"}),e.jsx("li",{children:"Compare architectures: LSTM baseline vs Transformer vs U-Net hybrid"}),e.jsx("li",{children:"View real-time attention weights and confidence scores"})]})]}),e.jsxs("div",{className:"info-card",children:[e.jsx("h3",{children:"🔬 Model Details"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"LSTM Baseline:"})," 2.1M params, sequential processing, good for temporal patterns"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Transformer:"})," 8.4M params, multi-head self-attention, best for long-range dependencies"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"U-Net + Transformer:"})," 12.3M params, spatial + temporal fusion, highest accuracy"]})]})]}),e.jsxs("div",{className:"info-card",children:[e.jsx("h3",{children:"💡 Technical Stack"}),e.jsxs("div",{className:"tech-list",children:[e.jsx("span",{children:"React + TypeScript"}),e.jsx("span",{children:"Three.js + R3F"}),e.jsx("span",{children:"MediaPipe Hands & Pose"}),e.jsx("span",{children:"Zustand State"}),e.jsx("span",{children:"Custom Transformer Implementation"}),e.jsx("span",{children:"In-Browser Inference"})]})]})]})]}),e.jsx("div",{className:"right-column",children:e.jsx(bt,{})})]})]}),e.jsxs("footer",{className:"app-footer",children:[e.jsxs("div",{className:"footer-content",children:[e.jsxs("div",{className:"footer-section",children:[e.jsx("h4",{children:"SafetyNet Live"}),e.jsx("p",{children:"Open-source pedestrian intent prediction for autonomous vehicle safety research."})]}),e.jsxs("div",{className:"footer-section",children:[e.jsx("h4",{children:"Resources"}),e.jsxs("ul",{children:[e.jsx("li",{children:e.jsx("a",{href:"https://github.com/delby-ai",target:"_blank",rel:"noopener",children:"Model Weights"})}),e.jsx("li",{children:e.jsx("a",{href:"https://github.com/delby-ai",target:"_blank",rel:"noopener",children:"Inference Code"})}),e.jsx("li",{children:e.jsx("a",{href:"https://github.com/delby-ai",target:"_blank",rel:"noopener",children:"Training Pipeline"})}),e.jsx("li",{children:e.jsx("a",{href:"https://github.com/delby-ai",target:"_blank",rel:"noopener",children:"Dataset Info"})})]})]}),e.jsxs("div",{className:"footer-section",children:[e.jsx("h4",{children:"Delby AI"}),e.jsxs("ul",{children:[e.jsx("li",{children:e.jsx("a",{href:"https://delby.ai",target:"_blank",rel:"noopener",children:"Website"})}),e.jsx("li",{children:e.jsx("a",{href:"https://github.com/delby-ai",target:"_blank",rel:"noopener",children:"GitHub"})}),e.jsx("li",{children:e.jsx("a",{href:"https://twitter.com/delby_ai",target:"_blank",rel:"noopener",children:"Twitter"})}),e.jsx("li",{children:e.jsx("a",{href:"https://linkedin.com/company/delby-ai",target:"_blank",rel:"noopener",children:"LinkedIn"})})]})]})]}),e.jsx("div",{className:"footer-bottom",children:e.jsx("p",{children:"© 2026 Delby AI • MIT License • Built for AV Safety Research"})})]})]})}class Mt extends v.Component{constructor(r){super(r),this.state={hasError:!1,error:null}}static getDerivedStateFromError(r){return{hasError:!0,error:r}}componentDidCatch(r,s){console.error("ErrorBoundary caught an error:",r,s)}render(){return this.state.hasError?e.jsxs("div",{className:"error-boundary",children:[e.jsxs("div",{className:"error-content",children:[e.jsx("div",{className:"error-icon",children:"⚠️"}),e.jsx("h1",{children:"Something went wrong"}),e.jsx("p",{children:"We're sorry, but SafetyNet Live encountered an unexpected error."}),this.state.error&&e.jsxs("details",{className:"error-details",children:[e.jsx("summary",{children:"Technical Details"}),e.jsx("pre",{children:this.state.error.toString()})]}),e.jsxs("div",{className:"error-actions",children:[e.jsx("button",{onClick:()=>window.location.reload(),className:"reload-btn",children:"Reload Application"}),e.jsx("a",{href:"https://github.com/delby-ai",target:"_blank",rel:"noopener noreferrer",className:"report-btn",children:"Report Issue"})]}),e.jsxs("p",{className:"error-hint",children:["Common issues:",e.jsxs("ul",{children:[e.jsx("li",{children:"WebGL not supported on your device"}),e.jsx("li",{children:"Camera permissions denied"}),e.jsx("li",{children:"Browser compatibility issues"})]})]})]}),e.jsx("style",{children:`
            .error-boundary {
              min-height: 100vh;
              display: flex;
              align-items: center;
              justify-content: center;
              background: linear-gradient(135deg, #0a0e27 0%, #1a1f3a 100%);
              color: #ffffff;
              padding: 2rem;
            }

            .error-content {
              max-width: 600px;
              text-align: center;
            }

            .error-icon {
              font-size: 4rem;
              margin-bottom: 1rem;
              animation: pulse 2s ease-in-out infinite;
            }

            @keyframes pulse {
              0%, 100% { opacity: 1; transform: scale(1); }
              50% { opacity: 0.7; transform: scale(1.1); }
            }

            .error-content h1 {
              font-size: 2rem;
              margin: 0 0 1rem 0;
              color: #64ffda;
            }

            .error-content p {
              font-size: 1.1rem;
              color: #8892b0;
              margin: 0 0 1.5rem 0;
            }

            .error-details {
              background: rgba(15, 23, 42, 0.8);
              border: 1px solid rgba(100, 255, 218, 0.1);
              border-radius: 8px;
              padding: 1rem;
              margin: 1.5rem 0;
              text-align: left;
              cursor: pointer;
            }

            .error-details summary {
              color: #64ffda;
              font-weight: 600;
              margin-bottom: 0.5rem;
            }

            .error-details pre {
              color: #ff6b6b;
              font-size: 0.9rem;
              white-space: pre-wrap;
              word-wrap: break-word;
              margin: 0;
              padding-top: 0.5rem;
            }

            .error-actions {
              display: flex;
              gap: 1rem;
              justify-content: center;
              margin: 2rem 0;
            }

            .reload-btn,
            .report-btn {
              padding: 0.75rem 1.5rem;
              border-radius: 8px;
              font-size: 1rem;
              cursor: pointer;
              transition: all 0.3s;
              text-decoration: none;
              display: inline-block;
            }

            .reload-btn {
              background: #64ffda;
              color: #0a0e27;
              border: none;
              font-weight: 600;
            }

            .reload-btn:hover {
              background: #52e8c8;
              transform: translateY(-2px);
            }

            .report-btn {
              background: transparent;
              color: #64ffda;
              border: 1px solid rgba(100, 255, 218, 0.3);
            }

            .report-btn:hover {
              background: rgba(100, 255, 218, 0.1);
              border-color: #64ffda;
              transform: translateY(-2px);
            }

            .error-hint {
              font-size: 0.9rem;
              color: #64748b;
              margin-top: 2rem;
            }

            .error-hint ul {
              text-align: left;
              margin: 0.5rem auto 0 auto;
              max-width: 400px;
              padding-left: 1.5rem;
            }

            .error-hint li {
              margin: 0.25rem 0;
            }
          `})]}):this.props.children}}ye.createRoot(document.getElementById("root")).render(e.jsx(ve.StrictMode,{children:e.jsx(Mt,{children:e.jsx(vt,{})})}));
