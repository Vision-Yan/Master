import{l as B}from"./artwork-CdTfseQ6.js";const L=""+new URL("cinema-art-C6lAZuAM.webp",import.meta.url).href,C=""+new URL("cinema-art-small-DFNjpNok.webp",import.meta.url).href,N=24;async function R(){const[d]=await Promise.all([B(C,C+" 2100w, "+L+" 5376w","(orientation: portrait) 120vh, max(108vw, 172vh)","A solar eclipse over a mountain strait. A bright bead on the corona lights the water."),document.fonts.load("1em Anton").catch(()=>{})]);return d}function j({artwork:d,reduced:F,navigate:k}){const r=document.createElement("article");r.className="film",r.innerHTML=`
    <div class="film__screen">
      <div class="film__shot"></div>
      <div class="film__titles">
        <div class="film__slate"><i></i><span></span></div>
        <h1></h1>
        <button class="film__work" type="button">Selected work
          <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M2 14H25M15 4l10 10-10 10"/></svg>
        </button>
      </div>
      <span class="film__tag">Solstice</span>
    </div>
    <div class="film__transport">
      <button type="button" class="film__play"><i></i></button>
      <span class="film__time" aria-hidden="true">00:00</span>
      <div class="film__track">
        <i></i>
        <input type="range" min="0" max="24" step="0.05" value="0" aria-label="Scene time, in seconds">
      </div>
      <span class="film__length">00:24</span>
      <button class="film__next" type="button">About <span aria-hidden="true">↓</span></button>
    </div>`;const n=t=>r.querySelector(t),h=t=>document.getElementById(t).textContent,A=Array.from(document.querySelectorAll("#heroTitle .line"),t=>t.textContent);n(".film__slate span").textContent=A.shift();for(const t of A){const e=document.createElement("span");e.textContent=t,n("h1").append(e," ")}const p=document.createElement("div");p.className="film-credit",p.append(h("authorName"),document.createElement("i"),h("authorRole")),document.getElementById("logo").after(p);const u=document.createElement("p");u.className="film-description",u.textContent=h("heroDescription"),document.querySelector(".about__main").append(u);const M=n(".film__shot");M.append(d),document.getElementById("home").append(r),n(".film__work").onclick=()=>k("#work"),n(".film__next").onclick=()=>k("#about");const v=[0,1,2].map(t=>{const e=document.createElement("i");return e.className="film__embers",e.style.boxShadow=Array.from({length:36},(_,s)=>{const i=(s*37.38+t*7.2)%110-5,m=4+(s*53.72+t*3)%85;return i+"vw "+m+"vh "+(.4+t*.9)+"px "+(.12+t*.53)+"px #ffc882"}).join(","),M.append(e),e}),x=n(".film__play"),o=n("input"),I=n(".film__track i"),P=n(".film__time");let c=!F,f=!1,a=0,E=-1,y=0,b=0;function S(){x.setAttribute("aria-label",c?"Pause scene":"Play scene"),x.classList.toggle("is-playing",c)}S(),x.onclick=()=>{c=!c,S()},o.oninput=()=>{a=o.valueAsNumber,g()},o.onpointerdown=t=>{o.setPointerCapture(t.pointerId),f=!0},o.onlostpointercapture=()=>{f=!1};function g(){const t=a/N,e=t*2*Math.PI,_=1.014+.042*(1-Math.cos(e)),s=Math.sin(e)*.52+y*.48,i=b*.45;d.style.transform="translate3d("+s.toFixed(3)+"%,"+i.toFixed(3)+"%,0) scale("+_.toFixed(5)+")";for(let l=0;l<v.length;l++){const w=(t*(l+1)+l*.32)%1;v[l].style.transform="translate3d("+(w*5).toFixed(3)+"vw,"+(-w*17).toFixed(3)+"vh,0)",v[l].style.opacity=(Math.sin(w*Math.PI)*.78).toFixed(3)}I.style.transform="scaleX("+t+")",f||(o.value=a);const m=Math.floor(a);m!==E&&(P.textContent="00:"+String(m).padStart(2,"0"),E=m)}return g(),{frame({dt:t,x:e,y:_,fade:s}){if(!c||!s||f)return;const i=1-Math.exp(-t*3);y+=(e-y)*i,b+=(_-b)*i,a=(a+t)%N,g()},destroy(){r.remove(),p.remove(),u.remove()}}}export{j as mount,R as preload};
