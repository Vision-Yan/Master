import{l as y}from"./artwork-CdTfseQ6.js";const b=""+new URL("sumi-art-BWiaQL0d.webp",import.meta.url).href,h=""+new URL("sumi-art-small-J_bHmBOE.webp",import.meta.url).href,L=()=>y(h,h+" 1600w, "+b+" 4096w","(orientation: portrait) 91vw, 59vw","A ferryman crosses a misty lake beneath a vermilion sun and pine-covered mountains.");function C({artwork:p,navigate:d,reduced:v}){const w=document.getElementById("home"),c=t=>document.getElementById(t).textContent,l=document.createElement("article");l.className="ink",l.innerHTML=`
    <div class="ink__text">
      <div class="ink__byline"><i></i><span></span></div>
      <h1><span></span> <em></em></h1>
      <p class="ink__statement"></p>
      <button type="button" class="ink__link">Selected work <span aria-hidden="true">↘</span></button>
    </div>
    <figure class="ink__print">
      <button type="button" class="ink__art" aria-label="Open Still Waters in the artwork viewer">
        <span class="ink__flock" aria-hidden="true"></span>
        <svg class="ink__seal" viewBox="0 0 48 48" aria-hidden="true">
          <path fill="currentColor" d="M1 2 46 1 47 46 2 47Z"/>
          <path d="M7 39V9h14v30M8 23h12M27 9v13l7 17 6-17V9M28 11h12M14 9v14" fill="none" stroke="#fff8e9" stroke-width="2.5"/>
        </svg>
      </button>
      <figcaption><i>Still Waters</i><span>Ink on paper</span>
        <button type="button" class="ink__expand">Expand <span aria-hidden="true">↗</span></button>
      </figcaption>
    </figure>
    <div class="ink__colophon"><span></span><i></i><button type="button">About the artist ↓</button></div>`;const o=t=>l.querySelector(t),k=c("authorName").trim().split(/\s+/);o("h1 span").textContent=k.shift(),o("h1 em").textContent=k.join(" "),o(".ink__byline span").textContent=c("authorRole"),o(".ink__statement").textContent=c("heroDescription"),o(".ink__colophon span").textContent=c("heroLocation"),o(".ink__link").onclick=()=>d("#work"),o(".ink__colophon button").onclick=()=>d("#about"),o(".ink__art").prepend(p);const g=o(".ink__flock");for(const[t,s,a]of[[0,39,14],[21,12,19],[38,24,11],[54,49,15],[87,77,10]]){const _=document.createElement("span");_.style.cssText="left:"+t+"%;top:"+s+"%;width:"+a+"%;--beat:-"+t*.32+"s",_.innerHTML='<svg viewBox="0 0 32 12"><path d="M0 0 Q11 3 16 8 Q24 1 32 2 Q20 5 16 12 Q11 5 0 0"/></svg>',g.append(_)}w.append(l);const r=document.createElement("nav");r.className="ink-nav",r.setAttribute("aria-label","Chapters");for(const t of document.querySelectorAll('#menuNav a[data-scroll]:not([href="#home"])')){const s=document.createElement("button");s.textContent=t.dataset.navLabel,s.onclick=()=>d(t.getAttribute("href")),r.append(s)}document.getElementById("logo").after(r);const n=document.createElement("dialog");n.className="ink-viewer",n.setAttribute("aria-label","Still Waters"),n.innerHTML=`<div class="ink-viewer__bar"><i>Still Waters</i>
    <button type="button" class="ink-viewer__zoom" aria-pressed="false">Zoom in</button>
    <button type="button" class="ink-viewer__close">Close ×</button></div>
    <div class="ink-viewer__surface" tabindex="0"></div>`;const e=n.querySelector(".ink-viewer__surface"),u=n.querySelector(".ink-viewer__zoom");document.body.append(n);let i=null;e.onpointerdown=t=>{t.pointerType!=="mouse"||t.button!==0||!e.classList.contains("is-zoomed")||(i={x:t.clientX,y:t.clientY,left:e.scrollLeft,top:e.scrollTop},e.setPointerCapture(t.pointerId))},e.onpointermove=t=>{i&&(e.scrollLeft=i.left+i.x-t.clientX,e.scrollTop=i.top+i.y-t.clientY)},e.onlostpointercapture=()=>{i=null};const m=t=>{u.setAttribute("aria-pressed",String(t)),u.textContent=t?"Fit to screen":"Zoom in",e.classList.toggle("is-zoomed",t),e.scrollTo((e.scrollWidth-e.clientWidth)/2,(e.scrollHeight-e.clientHeight)/2)};u.onclick=()=>m(!e.classList.contains("is-zoomed")),n.querySelector(".ink-viewer__close").onclick=()=>n.close(),n.onclose=()=>{document.documentElement.classList.remove("ink-viewing"),e.replaceChildren(),m(!1)},o(".ink__expand").onclick=o(".ink__art").onclick=()=>{const t=new Image;t.src=b,t.alt=p.alt,t.draggable=!1,t.onclick=()=>{e.classList.contains("is-zoomed")||m(!0)},e.replaceChildren(t),n.showModal(),document.documentElement.classList.add("ink-viewing")};let f;return{frame({scroll:t,fade:s}){if(v||!s||n.open)return;const a=Math.round(Math.min(1,t/innerHeight)*250);a!==f&&(f=a,p.style.transform="translateY("+a*.018+"%) scale("+(1+a*4e-4)+")")},destroy(){document.documentElement.classList.remove("ink-viewing"),n.remove(),r.remove(),l.remove()}}}export{C as mount,L as preload};
