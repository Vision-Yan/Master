const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cinema-CPKp0-N-.js","./artwork-CdTfseQ6.js","./cinema-BtSG_u6r.css","./helix-D7zvb4eU.js","./helix-DsY9WTPB.css","./index-DSvbMfll.js","./index-EHTbeRee.css","./sumi-BMNCHtm3.js","./sumi-CP2YGaBR.css"])))=>i.map(i=>d[i]);
import{M as Rt,O as Ai,B as Bt,F as $t,S as be,U as dt,V as ee,W as st,H as rt,N as Fi,C as Ri,a as U,b as Se,A as Bi,c as zi,R as Di,d as $i,e as Ni,L as Oi,f as Hi,g as Ii,h as qi,i as Wi,j as Gi,k as Ui,l as ji,P as Yi,G as Xe,m as Xi,n as Vi,o as Qi,E as Ki,p as Zi,q as Ji,I as Zt,r as ea,s as ta,t as ia,u as Jt,v as aa,w as Re,x as ut,y as ei,z as ti,D as ii,J as na}from"./three--Qxvj23A.js";import{g as O}from"./gsap-SFc2wnMY.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function i(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(n){if(n.ep)return;n.ep=!0;const o=i(n);fetch(n.href,o)}})();const oa="modulepreload",sa=function(t,e){return new URL(t,e).href},Nt={},tt=function(e,i,a){let n=Promise.resolve();if(i&&i.length>0){const s=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),d=c?.nonce||c?.getAttribute("nonce");n=Promise.allSettled(i.map(f=>{if(f=sa(f,a),f in Nt)return;Nt[f]=!0;const g=f.endsWith(".css"),r=g?'[rel="stylesheet"]':"";if(!!a)for(let y=s.length-1;y>=0;y--){const w=s[y];if(w.href===f&&(!g||w.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${r}`))return;const m=document.createElement("link");if(m.rel=g?"stylesheet":oa,g||(m.as="script"),m.crossOrigin="",m.href=f,d&&m.setAttribute("nonce",d),document.head.appendChild(m),g)return new Promise((y,w)=>{m.addEventListener("load",y),m.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${f}`)))})}))}function o(s){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=s,window.dispatchEvent(c),!c.defaultPrevented)throw s}return n.then(s=>{for(const c of s||[])c.status==="rejected"&&o(c.reason);return e().catch(o)})},yt=[["orbit","Orbit"],["helix","Helix"],["index","Index"],["cinema","Solstice"],["sumi","Sumi"]],ra=Object.assign({"./editions/cinema.js":()=>tt(()=>import("./cinema-CPKp0-N-.js"),__vite__mapDeps([0,1,2]),import.meta.url),"./editions/helix.js":()=>tt(()=>import("./helix-D7zvb4eU.js"),__vite__mapDeps([3,4]),import.meta.url),"./editions/index.js":()=>tt(()=>import("./index-DSvbMfll.js"),__vite__mapDeps([5,6]),import.meta.url),"./editions/sumi.js":()=>tt(()=>import("./sumi-BMNCHtm3.js"),__vite__mapDeps([7,1,8]),import.meta.url)}),la={orbit:["#010209","#ece7dd"],helix:["#0b0b0b","#f3f2ed"],index:["#f5f3ec","#102dda"],cinema:["#0d0d0e","#f4f0e7"],sumi:["#f6f3ea","#191b1b"]},Ve=document.documentElement,Ot=document.getElementById("editionArt"),Ie=document.getElementById("styleList"),lt=document.getElementById("styleStatus");let Qe,J,qe=0;function ai(t){try{return localStorage.getItem(t)}catch{return null}}function ni(t,e){try{localStorage.setItem(t,e)}catch{}}function ca(t){document.querySelector('meta[name="theme-color"]').content=la[J||"orbit"][Number(t)],document.getElementById("themeToggle").setAttribute("aria-pressed",String(t))}function oi(){Qe?.resize?.()}function da(t){return Ve.classList.contains("menu-covered")?!0:J==="orbit"?Ve.classList.contains("no-gl"):(Qe?.frame?.(t),!0)}function Ht(){qe++,Ie.removeAttribute("aria-busy"),lt.textContent=""}async function ua({reduced:t,startOrbit:e,changed:i,close:a,navigate:n,content:o,animateTitle:s}){const c=document.getElementById("stylePreview"),d=u=>{for(const m of c.children)m.classList.toggle("is-active",m.dataset.style===u)};Ie.addEventListener("pointerleave",()=>d(J)),Ie.addEventListener("focusout",()=>d(J)),document.getElementById("openStyles").addEventListener("click",()=>d(J));const f=yt.map(([u,m])=>{const y=document.createElement("div");y.dataset.style=u,c.append(y);const w=document.createElement("button");return w.type="button",w.dataset.style=u,w.innerHTML='<span aria-hidden="true" class="swatch"></span><span class="style-name">'+m+'</span><i aria-hidden="true"></i>',w.addEventListener("click",()=>g(u,!0)),w.addEventListener("pointerenter",()=>d(u)),w.addEventListener("focus",()=>d(u)),Ie.append(w),w});async function g(u,m=!1){const y=++qe;if(u===J){a();return}Ie.setAttribute("aria-busy","true"),lt.textContent=m?"Loading "+yt.find(w=>w[0]===u)[1]+"…":"";try{const w=u==="orbit"?null:await ra["./editions/"+u+".js"]();if(y!==qe)return;const F=await w?.preload?.();if(y!==qe)return;if(Qe?.destroy?.(),Qe=null,Ot.replaceChildren(),Ve.dataset.edition=u,w?Qe=w.mount({host:Ot,reduced:t,artwork:F,navigate:n,content:o,animateTitle:s}):e(),J=u,oi(),f.forEach(P=>P.setAttribute("aria-pressed",String(P.dataset.style===J))),document.getElementById("fxBtn").hidden=J!=="orbit"||Ve.classList.contains("no-gl"),m){ni("mf-style",J);const P=new URL(location.href);P.searchParams.set("style",J),history.replaceState(history.state,"",P)}i(m),lt.textContent="",m&&a()}catch(w){if(y!==qe)return;console.warn("Unable to display style:",w),(!J||Ve.dataset.edition!==J)&&(J=null,u!=="orbit"&&await g("orbit")),lt.textContent="Style unavailable. Please try again."}finally{y===qe&&Ie.removeAttribute("aria-busy")}}const r=new URLSearchParams(location.search).get("style")||ai("mf-style");await g(yt.some(([u])=>u===r)?r:"orbit")}const si={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ue{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const fa=new Ai(-1,1,1,-1,0,1);class ha extends Bt{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}}const ma=new ha;class zt{constructor(e){this._mesh=new Rt(ma,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,fa)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class pa extends Ue{constructor(e,i){super(),this.textureID=i!==void 0?i:"tDiffuse",e instanceof be?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=dt.clone(e.uniforms),this.material=new be({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new zt(this.material)}render(e,i,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class It extends Ue{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,a){const n=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let s,c;this.inverse?(s=0,c=1):(s=1,c=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),o.buffers.stencil.setFunc(n.ALWAYS,s,4294967295),o.buffers.stencil.setClear(c),o.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(n.EQUAL,1,4294967295),o.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),o.buffers.stencil.setLocked(!0)}}class va extends Ue{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ga{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const a=e.getSize(new ee);this._width=a.width,this._height=a.height,i=new st(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:rt}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new pa(si),this.copyPass.material.blending=Fi,this.clock=new Ri}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const i=this.renderer.getRenderTarget();let a=!1;for(let n=0,o=this.passes.length;n<o;n++){const s=this.passes[n];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),s.needsSwap){if(a){const c=this.renderer.getContext(),d=this.renderer.state.buffers.stencil;d.setFunc(c.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),d.setFunc(c.EQUAL,1,4294967295)}this.swapBuffers()}It!==void 0&&(s instanceof It?a=!0:s instanceof va&&(a=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const a=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(a,n),this.renderTarget2.setSize(a,n);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(a,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ya extends Ue{constructor(e,i,a=null,n=null,o=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=a,this.clearColor=n,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new U}render(e,i,a){const n=e.autoClear;e.autoClear=!1;let o,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=n}}const xa={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new U(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class We extends Ue{constructor(e,i,a,n){super(),this.strength=i!==void 0?i:1,this.radius=a,this.threshold=n,this.resolution=e!==void 0?new ee(e.x,e.y):new ee(256,256),this.clearColor=new U(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new st(o,s,{type:rt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let r=0;r<this.nMips;r++){const u=new st(o,s,{type:rt});u.texture.name="UnrealBloomPass.h"+r,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const m=new st(o,s,{type:rt});m.texture.name="UnrealBloomPass.v"+r,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),o=Math.round(o/2),s=Math.round(s/2)}const c=xa;this.highPassUniforms=dt.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new be({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];const d=[3,5,7,9,11];o=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let r=0;r<this.nMips;r++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(d[r])),this.separableBlurMaterials[r].uniforms.invSize.value=new ee(1/o,1/s),o=Math.round(o/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const f=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=f,this.bloomTintColors=[new Se(1,1,1),new Se(1,1,1),new Se(1,1,1),new Se(1,1,1),new Se(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const g=si;this.copyUniforms=dt.clone(g.uniforms),this.blendMaterial=new be({uniforms:this.copyUniforms,vertexShader:g.vertexShader,fragmentShader:g.fragmentShader,blending:Bi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new U,this.oldClearAlpha=1,this.basic=new zi,this.fsQuad=new zt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,i){let a=Math.round(e/2),n=Math.round(i/2);this.renderTargetBright.setSize(a,n);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(a,n),this.renderTargetsVertical[o].setSize(a,n),this.separableBlurMaterials[o].uniforms.invSize.value=new ee(1/a,1/n),a=Math.round(a/2),n=Math.round(n/2)}render(e,i,a,n,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=a.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let c=this.renderTargetBright;for(let d=0;d<this.nMips;d++)this.fsQuad.material=this.separableBlurMaterials[d],this.separableBlurMaterials[d].uniforms.colorTexture.value=c.texture,this.separableBlurMaterials[d].uniforms.direction.value=We.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[d]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[d].uniforms.colorTexture.value=this.renderTargetsHorizontal[d].texture,this.separableBlurMaterials[d].uniforms.direction.value=We.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[d]),e.clear(),this.fsQuad.render(e),c=this.renderTargetsVertical[d];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=s}getSeperableBlurMaterial(e){const i=[];for(let a=0;a<e;a++)i.push(.39894*Math.exp(-.5*a*a/(e*e))/e);return new be({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ee(.5,.5)},direction:{value:new ee(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new be({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}We.BlurDirectionX=new ee(1,0);We.BlurDirectionY=new ee(0,1);const ba={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class wa extends Ue{constructor(){super();const e=ba;this.uniforms=dt.clone(e.uniforms),this.material=new Di({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new zt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,i,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$i.getTransfer(this._outputColorSpace)===Ni&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Oi?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Hi?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ii?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===qi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Wi&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ma=`
  vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
  float snoise(vec3 v){
    const vec2 C=vec2(1.0/6.0,1.0/3.0);
    const vec4 D=vec4(0.0,0.5,1.0,2.0);
    vec3 i=floor(v+dot(v,C.yyy));
    vec3 x0=v-i+dot(i,C.xxx);
    vec3 g=step(x0.yzx,x0.xyz);
    vec3 l=1.0-g;
    vec3 i1=min(g.xyz,l.zxy);
    vec3 i2=max(g.xyz,l.zxy);
    vec3 x1=x0-i1+C.xxx;
    vec3 x2=x0-i2+C.yyy;
    vec3 x3=x0-D.yyy;
    i=mod289(i);
    vec4 p=permute(permute(permute(
      i.z+vec4(0.0,i1.z,i2.z,1.0))
      +i.y+vec4(0.0,i1.y,i2.y,1.0))
      +i.x+vec4(0.0,i1.x,i2.x,1.0));
    float n_=0.142857142857;
    vec3 ns=n_*D.wyz-D.xzx;
    vec4 j=p-49.0*floor(p*ns.z*ns.z);
    vec4 x_=floor(j*ns.z);
    vec4 y_=floor(j-7.0*x_);
    vec4 x=x_*ns.x+ns.yyyy;
    vec4 y=y_*ns.x+ns.yyyy;
    vec4 h=1.0-abs(x)-abs(y);
    vec4 b0=vec4(x.xy,y.xy);
    vec4 b1=vec4(x.zw,y.zw);
    vec4 s0=floor(b0)*2.0+1.0;
    vec4 s1=floor(b1)*2.0+1.0;
    vec4 sh=-step(h,vec4(0.0));
    vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
    vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
    vec3 p0=vec3(a0.xy,h.x);
    vec3 p1=vec3(a0.zw,h.y);
    vec3 p2=vec3(a1.xy,h.z);
    vec3 p3=vec3(a1.zw,h.w);
    vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
    p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
    vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
    m=m*m;
    return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
  }
`,Ta=`
  uniform float uTime;
  uniform float uSize;
  uniform float uScale;
  uniform float uPixelRatio;
  uniform float uNoiseAmp;
  uniform float uNoiseFreq;
  uniform float uFaceCull;
  uniform vec2  uPointer;          // 鼠标 NDC 位置 (-1~1)
  uniform float uPointerStrength;  // 交互强度（接近行星时淡入）
  uniform float uPointerRadius;    // 影响半径（屏幕空间）
  uniform float uPointerPull;      // 牵引强度（控制面板可调）
  uniform float uAspect;           // 画面宽高比

  attribute vec3  aColor;
  attribute float aScale;
  attribute float aRandom;

  varying vec3  vColor;
  varying float vAlpha;

  ${Ma}

  void main(){
    vec3 p = position;

    // 防 NaN 的方向向量
    vec3 dir = normalize(p + 1e-5);

    // 噪声驱动的"呼吸"位移（沿法线方向）
    float n = snoise(p * uNoiseFreq + uTime * 0.15);
    p += dir * n * uNoiseAmp;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);

    // 剔除相机后方 / 过近粒子，避免 gl_PointSize 爆炸成黑色大方块
    if (mv.z >= -0.08) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vColor = aColor;
      vAlpha = 0.0;
      return;
    }

    // 行星球体：剔除背面粒子；行星环：跳过（环面法线不是 position 方向）
    if (uFaceCull > 0.5) {
      vec3 viewNormal = normalize(normalMatrix * dir);
      if (dot(viewNormal, normalize(-mv.xyz)) < 0.02) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        vColor = aColor;
        vAlpha = 0.0;
        return;
      }
    }

    // ---- 鼠标交互：粒子在屏幕空间被鼠标牵引/扰动（纯运动，无提亮）----
    float infl = 0.0;
    if (uPointerStrength > 0.001) {
      // 当前粒子在视图空间投到屏幕的 NDC 位置
      vec4 clip0 = projectionMatrix * mv;
      vec2 ndc = clip0.xy / max(clip0.w, 1e-4);

      // 指向鼠标的屏幕方向（按宽高比修正成视觉等距）
      vec2 toMouse = uPointer - ndc;
      vec2 aDiff = vec2(toMouse.x * uAspect, toMouse.y);
      float pd = length(aDiff);

      // 影响域：越靠近鼠标牵引越强，平滑衰减
      infl = smoothstep(uPointerRadius, 0.0, pd) * uPointerStrength;

      // 把屏幕方向换算回视图空间的横向偏移（右/上向量即视图 X/Y 轴）
      vec2 dirS = toMouse / max(pd, 1e-4);

      // 牵引：粒子朝鼠标方向流动；个体随机 + 时间扰动让流动柔和有机
      float wobble = 0.85 + 0.3 * sin(uTime * 2.2 + aRandom * 6.2831);
      float pull = infl * uPointerPull * (0.5 + aRandom) * wobble;
      mv.x += dirS.x * pull;
      mv.y += dirS.y * pull;

      // 叠加微弱切向涡流，避免粒子整体硬性平移，更像被搅动的尘云
      vec2 tangent = vec2(-dirS.y, dirS.x);
      float swirl = infl * uPointerPull * 0.27 * sin(uTime * 1.6 + aRandom * 12.566);
      mv.x += tangent.x * swirl;
      mv.y += tangent.y * swirl;
    }

    gl_Position = projectionMatrix * mv;

    // 距离衰减 + pixelRatio 修正；clamp 防止过大/过小
    float size = uSize * aScale * uScale * uPixelRatio;
    gl_PointSize = clamp(size / -mv.z, 1.0, 48.0);

    vColor = aColor;
    // 噪声 + 随机做轻微闪烁
    vAlpha = 0.55 + 0.45 * (0.5 + 0.5 * sin(uTime * 1.5 + aRandom * 6.2831)) * (0.5 + 0.5 * n);
  }
`,Sa=`
  uniform float uTheme;
  uniform float uBrightness;
  uniform float uSaturation;
  uniform float uHue;
  uniform float uFade;
  varying vec3  vColor;
  varying float vAlpha;

  // RGB <-> HSV，用于色相/饱和度调节
  vec3 rgb2hsv(vec3 c){
    vec4 K = vec4(0.0, -1.0/3.0, 2.0/3.0, -1.0);
    vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
    vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
    float d = q.x - min(q.w, q.y);
    float e = 1.0e-10;
    return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
  }
  vec3 hsv2rgb(vec3 c){
    vec4 K = vec4(1.0, 2.0/3.0, 1.0/3.0, 3.0);
    vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
    return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
  }

  void main(){
    // 硬裁圆：方形点精灵四角必须 discard，否则 Normal/SrcAlpha 混合会露出黑底
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float strength = 1.0 - smoothstep(0.38, 0.5, d);

    // 中心更亮一点，增强发光感
    float core = pow(strength, 2.0);
    vec3 col = vColor + core * 0.16;

    // 色相旋转 + 饱和度调节（HSV 空间）
    vec3 hsv = rgb2hsv(col);
    hsv.x = fract(hsv.x + uHue);
    hsv.y = clamp(hsv.y * uSaturation, 0.0, 1.0);
    col = hsv2rgb(hsv);

    // 亮度增益
    col *= uBrightness;

    // 白色主题下整体压暗一点，避免泛白
    col = mix(col, col * 0.55, uTheme);

    // 预乘 alpha + One/One 纯加法混合，避免边缘二次乘 alpha 发暗
    float alpha = strength * vAlpha * uFade;
    gl_FragColor = vec4(col * alpha, 1.0);
  }
`,Ca=`
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;

  attribute float aScale;
  attribute float aRandom;

  varying float vTwinkle;

  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;

    float size = uSize * aScale * uPixelRatio;
    gl_PointSize = clamp(size / max(-mv.z, 0.001), 1.0, 32.0);

    // 闪烁
    vTwinkle = 0.4 + 0.6 * (0.5 + 0.5 * sin(uTime * 2.0 + aRandom * 6.2831));
  }
`,La=`
  uniform float uTheme;
  uniform float uReveal;
  uniform float uBrightness;
  varying float vTwinkle;

  void main(){
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float strength = 1.0 - smoothstep(0.38, 0.5, d);

    vec3 col = vec3(1.0);
    col = mix(col, col * 0.4, uTheme);

    float alpha = strength * vTwinkle * 0.72 * uBrightness * uReveal;
    gl_FragColor = vec4(col * alpha, 1.0);
  }
`,Ea={siteConfig:{brand:"MAGNETO",name:"Aria Voss",role:"Creative Developer",location:"Guangdong, Dongguan",email:"hello@magneto.studio",year:2026},pageContent:{hero:{availability:"Available for select projects — 2026",titleLines:["I craft","immersive","worlds"],description:"Aria Voss is an independent creative developer blending art direction, code & real-time graphics into memorable digital experiences for forward-thinking brands.",meta:["Creative Developer","WebGL · Motion"]},about:{index:"(01) — About",titleLines:["Where design","meets real-time."],lead:"I partner with studios and brands to design and engineer the web's most expressive moments — interfaces that feel alive, sculpted from light, motion and code.",body:"From generative systems to fully-fledged 3D product worlds, every project is treated as a piece of craft: obsessively detailed, performant and built to leave a lasting impression.",stats:[{value:"8+",label:"Years crafting"},{value:"160+",label:"Shipped projects"},{value:"12",label:"Awards & honors"}]},work:{index:"(02) — Selected work",title:"Recent projects"},portfolioSection:{index:"(02.5) — Personal portfolio",titleLines:["Things I build","for myself."],lead:"Side projects, experiments and open-source tools — the playground where new ideas are tested before they reach client work."},contact:{index:"(03) — Contact",pre:"Have an idea worth building?",titleLines:["Let's create","together"]},footer:{builtWith:"Built with WebGL",timeZone:"Europe/Berlin"}},navLinks:[{id:"nav-1",label:"Home",href:"#home",index:"01"},{id:"nav-2",label:"About",href:"#about",index:"02"},{id:"nav-3",label:"Work",href:"#work",index:"03"},{id:"nav-4",label:"Contact",href:"#contact",index:"04"}],socials:[{id:"social-1",label:"Instagram",href:"https://instagram.com/"},{id:"social-2",label:"Twitter / X",href:"https://x.com/"},{id:"social-3",label:"GitHub",href:"https://github.com/"},{id:"social-4",label:"LinkedIn",href:"https://linkedin.com/"}],projects:[{id:"aurora-engine-1",idx:"01",title:"Aurora Engine",cat:"WebGL · Brand",year:"2025",gradient:"linear-gradient(135deg,#6d5bff,#27e0ff)",desc:"A real-time GPU particle engine powering an immersive brand launch — 200k animated points running at 60fps."},{id:"nebula-commerce-2",idx:"02",title:"Nebula Commerce",cat:"E-commerce · 3D",year:"2025",gradient:"linear-gradient(135deg,#ff5ea8,#ffb86c)",desc:"A 3D product configurator for a fashion house, blending WebGL materials with a frictionless checkout flow."},{id:"solas-identity-3",idx:"03",title:"Solas Identity",cat:"Brand · Motion",year:"2024",gradient:"linear-gradient(135deg,#27e0ff,#7c8bff)",desc:"Full motion identity system: generative logo, kinetic type and a living color language across touchpoints."},{id:"form-flux-4",idx:"04",title:"Form & Flux",cat:"Art Direction",year:"2024",gradient:"linear-gradient(135deg,#b388ff,#27e0ff)",desc:"Award-winning art direction for an experimental gallery — sculpting light, motion and code into one piece."},{id:"vectorfield-5",idx:"05",title:"Vectorfield",cat:"Generative · Tool",year:"2023",gradient:"linear-gradient(135deg,#ffd27f,#ff5ea8)",desc:"An open-source generative design tool that turns vector fields into print-ready, ever-shifting artwork."}],portfolio:[{id:"lumina-folio-1",idx:"01",title:"Lumina Folio",role:"Personal Site · WebGL",stack:["Three.js","GSAP","Vite"],year:"2026",gradient:"linear-gradient(135deg,#7c8bff,#27e0ff)",desc:"My living portfolio — a particle planet, smooth-scroll narrative and a custom shader pipeline, all hand-built.",live:"https://example.com/lumina",source:"https://github.com/example/lumina",images:["https://picsum.photos/seed/lumina1/1200/675","https://picsum.photos/seed/lumina2/1200/675","https://picsum.photos/seed/lumina3/1200/675"],overview:"Lumina Folio is my ever-evolving home on the web — a real-time particle planet built from a custom GLSL pipeline, wrapped in a smooth-scroll narrative. Every section is choreographed with GSAP and tuned for 60fps on both desktop and mobile.",highlights:["22k GPU particles driven by a single vertex shader","Lenis-style inertia scroll synced to a WebGL camera rig","Adaptive quality system that scales with device performance"],gallery:[{type:"image",src:"https://picsum.photos/seed/lumina-a/1200/750",alt:"Lumina particle planet hero",caption:"A real-time particle planet driven by a single GLSL vertex shader with 22k particles."},{type:"video",src:"https://player.bilibili.com/player.html?isOutside=true&aid=116568147102441&bvid=BV1r8526uEuS&cid=38313330946&p=1&autoplay=0",alt:"",caption:"Project walkthrough: real-time particle interactions and transitions."},{type:"image",src:"https://picsum.photos/seed/lumina-b/1200/750",alt:"Lumina smooth-scroll narrative",caption:"Sections reveal as you scroll, with the camera and narrative rhythm choreographed by GSAP."}]},{id:"pulse-synth-2",idx:"02",title:"Pulse Synth",role:"Audio-Visual · Toy",stack:["Web Audio","Canvas","TS"],year:"2025",gradient:"linear-gradient(135deg,#ff5ea8,#b388ff)",desc:"A browser synthesizer that paints reactive waveforms — exploring the dialogue between sound and motion.",live:"https://example.com/pulse",source:"https://github.com/example/pulse",images:["https://picsum.photos/seed/pulse1/1200/675","https://picsum.photos/seed/pulse2/1200/675","https://picsum.photos/seed/pulse3/1200/675"],overview:"Pulse Synth turns the browser into a playable instrument. The Web Audio graph feeds a Canvas visualiser where every note blooms into reactive geometry — a study in mapping frequency, amplitude and time onto living visuals.",highlights:["Real-time FFT analysis drives the visual field","Polyphonic synth engine with custom ADSR envelopes","Zero-dependency rendering at a stable 60fps"],gallery:[{type:"image",src:"https://picsum.photos/seed/pulse-a/1200/750",alt:"Pulse waveform visualisation",caption:"Each note blooms into a reactive geometric waveform, mapping frequency and amplitude."}]},{id:"drift-maps-3",idx:"03",title:"Drift Maps",role:"Data Viz · Open Source",stack:["D3","MapboxGL","React"],year:"2025",gradient:"linear-gradient(135deg,#27e0ff,#6df0c8)",desc:"An open-source library for animated geospatial trails, turning raw GPS logs into cinematic flow maps.",live:"https://example.com/drift",source:"https://github.com/example/drift",images:["https://picsum.photos/seed/drift1/1200/675","https://picsum.photos/seed/drift2/1200/675","https://picsum.photos/seed/drift3/1200/675"],overview:"Drift Maps is an open-source toolkit that transforms raw GPS logs into cinematic, animated flow maps. Built on D3 and MapboxGL, it ships ergonomic React bindings and a timeline scrubber for storytelling with movement data.",highlights:["Trail interpolation with eased, time-aware playback","WebGL-accelerated rendering for 100k+ points","Composable React API with a headless core"],gallery:[{type:"image",src:"https://picsum.photos/seed/drift-a/1200/750",alt:"Drift animated trail map",caption:"Transforms raw GPS logs into a cinematic animated trail map."}]},{id:"monogrid-4",idx:"04",title:"Monogrid",role:"Design System · Tooling",stack:["Figma API","Node","CSS"],year:"2024",gradient:"linear-gradient(135deg,#ffd27f,#ff8a5c)",desc:"A token-driven layout system that syncs Figma variables to production CSS with zero hand-off friction.",live:"https://example.com/monogrid",source:"https://github.com/example/monogrid",images:["https://picsum.photos/seed/monogrid1/1200/675","https://picsum.photos/seed/monogrid2/1200/675","https://picsum.photos/seed/monogrid3/1200/675"],overview:"Monogrid closes the gap between design and code. It reads Figma variables through the API and compiles them into production-ready CSS custom properties, so a token change in design lands in the codebase with zero manual hand-off.",highlights:["One-command sync from Figma variables to CSS","Type-safe token output with autocompletion","Drift detection that flags design ↔ code mismatches"],gallery:[{type:"image",src:"https://picsum.photos/seed/mono-a/1200/750",alt:"Monogrid token sync",caption:"Syncs Figma variables into production-ready CSS custom properties with one command."}]},{id:"echoform-5",idx:"05",title:"Echoform",role:"Generative · Experiment",stack:["WebGL","GLSL","Tone.js"],year:"2024",gradient:"linear-gradient(135deg,#b388ff,#27e0ff)",desc:"A generative art series where typography dissolves into fluid fields, rendered live in fragment shaders.",live:"https://example.com/echoform",source:"https://github.com/example/echoform",images:["https://picsum.photos/seed/echoform1/1200/675","https://picsum.photos/seed/echoform2/1200/675","https://picsum.photos/seed/echoform3/1200/675"],overview:"Echoform is a generative art series exploring the moment type becomes fluid. Letterforms are sampled into a distance field and dissolved through fragment shaders driven by audio from Tone.js — each render is a unique, unrepeatable frame.",highlights:["Signed-distance-field text melted in real time","Audio-reactive noise fields via Tone.js","Deterministic seeds for reproducible artworks"],gallery:[{type:"image",src:"https://picsum.photos/seed/echo-a/1200/750",alt:"Echoform typographic fluid",caption:"Typography is sampled into a distance field and dissolved into fluid through a fragment shader."}]}]},_a={content:Ea},ri=_a.content,{siteConfig:gn,pageContent:Pa,navLinks:yn,socials:xn,projects:bn,portfolio:wn}=ri;async function ka(){return ri}const qt=[()=>Oe(74,t=>{const e=t*3.9,i=Math.round(168*Math.sin(t*.042));return'<path d="M-8 '+e+" C125 "+(e-i)+" 174 "+(e+i)+" 222 "+(e-i*.3)+" S378 "+e+" 424 "+(e-i*.35)+'"/>'}),()=>Oe(33,t=>'<circle cx="'+(76+t*7.4)+'" cy="'+(147-65*Math.sin(t*.14))+'" r="'+(36+t*1.65)+'" fill="url(#sphere)" stroke-width=".6"/>'),()=>Oe(25,t=>'<path fill="#fffbef" stroke="none" transform="rotate('+t*14.4+' 200 140)" d="M202 84 203 20 226 55 207 95Z"/>'),()=>Oe(50,t=>'<rect x="70" y="61" width="260" height="158" rx="56" transform="rotate('+t*3.6+" 200 140) scale("+(1-t*.012)+") translate("+t*3+" "+t*2+')"/>'),()=>Oe(15,t=>Oe(20,e=>{const i=180*Math.sin(t*.21+e*.25);return'<path transform="translate('+e*22+" "+t*20+") rotate("+i.toFixed(1)+')" stroke-width="3" d="M-7 0H7L3 -4"/>'}))];function Oe(t,e){return Array.from({length:t},(i,a)=>e(a)).join("")}const xt=new Map;function li(t){const e=t%qt.length;if(!xt.has(e)){const i='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="sphere" cx=".32" cy=".21" r=".78"><stop stop-color="#fff8de"/><stop offset=".35" stop-color="#ff935e"/><stop offset=".75" stop-color="#de3065"/><stop offset="1" stop-color="#280d33"/></radialGradient></defs><rect width="400" height="280" fill="#0c0628" opacity=".29"/><g fill="none" stroke="#fffbea" stroke-width="1.25">'+qt[e]()+"</g></svg>";xt.set(e,'url("data:image/svg+xml,'+encodeURIComponent(i)+'")')}return xt.get(e)}const l=(t,e=document)=>e.querySelector(t),L=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Be=t=>{const e=String(t||"");if(e.startsWith("#")||e.startsWith("mailto:")||e.startsWith("/")&&!e.startsWith("//"))return e;try{return new URL(e).protocol==="https:"?e:"#"}catch{return"#"}},Ze=matchMedia("(max-width:860px)").matches,Ne=matchMedia("(pointer: coarse)").matches||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,ge=!Ze&&(!Ne||matchMedia("(any-pointer: fine)").matches);document.documentElement.classList.toggle("native-scroll",Ne);document.documentElement.classList.toggle("system-cursor",!ge);const j=matchMedia("(prefers-reduced-motion:reduce)").matches;new URLSearchParams(location.search).has("preview");const vt=Math.min(devicePixelRatio,Ze?1.25:1.75),q=t=>t<0?0:t>1?1:t,me=t=>t*t*(3-2*t);function Aa(t,e){t&&(t.replaceChildren(),(Array.isArray(e)?e:[]).filter(Boolean).forEach((i,a,n)=>{const o=document.createElement("span");o.className="line reveal-text",o.style.setProperty("--delay",`${.18+a*.08}s`);const s=document.createElement("span");if(a===n.length-1){const c=document.createElement("em");c.textContent=i,s.appendChild(c)}else s.textContent=i;o.appendChild(s),t.appendChild(o)}))}function Wt(t,e){if(!t)return;t.replaceChildren();const i=(Array.isArray(e)?e:[]).filter(Boolean);i.forEach((a,n)=>{if(n&&t.appendChild(document.createElement("br")),n===i.length-1){const o=document.createElement("em");o.textContent=a,t.appendChild(o)}else t.appendChild(document.createTextNode(a))})}function H(t,e){const i=l(t);i&&(i.textContent=e??"")}function Fa(t){const e=l("#aboutStats");e&&(e.replaceChildren(),(Array.isArray(t)?t:[]).forEach(i=>{const a=document.createElement("li"),n=document.createElement("strong"),o=document.createElement("span");n.textContent=i.value||"",o.textContent=i.label||"",a.append(n,o),e.appendChild(a)}))}function Ra(t){const e=l("#contactTitleLine1"),i=l("#contactTitleLine2");if(e&&(e.textContent=t?.[0]||""),i){i.replaceChildren(document.createTextNode(t?.[1]||""));const a=document.createElement("i");a.textContent=" →",i.appendChild(a)}}const te={items:[],sections:[],activeId:""};function Ba(t){const e=l("#railList");if(!e)return;const i=(Array.isArray(t)?t:[]).filter(n=>{const o=String(n.href||"");return o.startsWith("#")&&document.querySelector(o)});e.replaceChildren(),i.forEach(n=>{const o=document.createElement("li");o.className="rail__item",o.dataset.target=n.href;const s=document.createElement("button");s.type="button",s.dataset.target=n.href,s.dataset.label=n.label||"",s.dataset.index=n.index||"",s.setAttribute("aria-label",`Go to ${n.label}`);const c=document.createElement("span");c.className="rail__name",c.textContent=n.label;const d=document.createElement("i");d.className="rail__dot",s.append(c,d),o.appendChild(s),e.appendChild(o)});const a=l(".rail__count span");a&&(a.textContent=`/ ${String(i.length).padStart(2,"0")}`)}function ci(){te.progress=l("#scrollProgressBar"),te.fill=l("#railFill"),te.current=l("#railCurrent"),te.sections=[...document.querySelectorAll("[data-bg-section]")].map(t=>({id:t.id,top:t.getBoundingClientRect().top+h.current})),te.items=[...document.querySelectorAll("#railList .rail__item")],te.activeId=""}function ve(t){if(ve.lastPos!==null&&Math.abs(h.current-ve.lastPos)<.01)return;ve.lastPos=h.current;const{progress:e,fill:i,current:a}=te;e&&(e.style.transform=`scaleX(${t.toFixed(4)})`),i&&(i.style.transform=`scaleY(${t.toFixed(4)})`);const n=h.current>48;n!==ve.scrolled&&(ve.scrolled=n,document.body.classList.toggle("is-scrolled",n));const o=h.current>h.vh*1.1;o!==ve.pastHero&&(ve.pastHero=o,document.body.classList.toggle("is-past-hero",o));const s=h.current+h.vh*.4;let c=te.sections[0]?.id||"";for(const d of te.sections)d.top<=s&&(c=d.id);if(c!==te.activeId){te.activeId=c,te.items.forEach(f=>{f.classList.toggle("is-active",f.dataset.target===`#${c}`)});const d=te.items.findIndex(f=>f.dataset.target===`#${c}`);a&&(a.textContent=String(d>=0?d+1:1).padStart(2,"0"))}}ve.lastPos=null;const ft="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let Ct=[];function za(t){const e=l("#loaderBrand");if(!e)return;e.replaceChildren();let i=0;Ct=Array.from(String(t||"MAGNETO")).map((n,o)=>{const s=document.createElement("span"),c=/\s/.test(n);return s.className=`loader__brand-char${c?" is-space is-revealed":""}`,s.textContent=c?n:ft[o*7%ft.length],e.appendChild(s),{actual:n,el:s,rank:c?-1:i++}});const a=document.createElement("span");a.className="loader__brand-mark",a.textContent="®",e.appendChild(a)}function ct(t){const e=Ct.filter(a=>a.rank>=0),i=Math.min(e.length,t>0?Math.max(1,Math.floor(t/100*e.length+1e-4)):0);Ct.forEach(a=>{if(a.rank<0)return;const n=a.rank<i||t>=100;a.el.classList.toggle("is-revealed",n),a.el.textContent=n?a.actual:ft[Math.floor(Math.random()*ft.length)]})}async function Da(){const{siteConfig:t,pageContent:e,navLinks:i,socials:a,projects:n,portfolio:o}=await ka(),s=e||Pa;za(t.brand),H("#heroAvailability",s.hero.availability),H("#authorName",t.name),H("#authorRole",t.role),Aa(l("#heroTitle"),s.hero.titleLines),Qt(l("#heroTitle"),"hchar",s.hero.titleLines),H("#heroDescription",s.hero.description),H("#heroMeta1",s.hero.meta?.[0]),H("#heroMeta2",s.hero.meta?.[1]),H("#heroLocation",t.location),H("#heroRole",t.role),H("#aboutIndex",s.about.index),Wt(l("#aboutTitleText"),s.about.titleLines),Qt(l("#aboutTitleText").closest("h2"),"char",s.about.titleLines),H("#aboutLead",s.about.lead),H("#aboutBody",s.about.body),Fa(s.about.stats),H("#workIndex",s.work.index),H("#workTitle",s.work.title),H("#portfolioIndex",s.portfolioSection.index),Wt(l("#portfolioTitleText"),s.portfolioSection.titleLines),H("#portfolioLead",s.portfolioSection.lead),H("#contactIndex",s.contact.index),H("#contactPre",s.contact.pre),Ra(s.contact.titleLines),H("#footerBuiltWith",s.footer.builtWith),l("#localTime")?.setAttribute("data-time-zone",s.footer.timeZone),l("#heroTime")?.setAttribute("data-time-zone",s.footer.timeZone);const c=l("#logo");if(c){c.replaceChildren(document.createTextNode(t.brand));const r=document.createElement("em");r.textContent="®",c.appendChild(r)}l("#footerName").textContent=`© ${t.year} ${t.name}`,l("#footerLoc").textContent=t.location,H("#contactEmail",t.email),H("#footerWordmark",t.brand);const d=l("#contactMail");d.href=`mailto:${t.email}`,l("#openStyles .menu__nav-index").textContent=String(i.length+1).padStart(2,"0"),l("#menuNav").insertAdjacentHTML("afterbegin",i.map(r=>{const u=Be(r.href),m=u.startsWith("#")?" data-scroll":"",y=L(r.label);return`<a href="${L(u)}"${m} data-link data-nav-label="${y}" data-nav-index="${L(r.index)}">
      <span class="menu__nav-index">${L(r.index)}</span>
      <span class="menu__label" data-label="${y}"><span class="menu__label-base">${y}</span></span>
    </a>`}).join(""));const f=a.map(r=>`<a href="${L(Be(r.href))}" target="_blank" rel="noopener noreferrer" data-link>${L(r.label)}</a>`).join("");l("#menuSocials").innerHTML=f,l("#contactSocials").innerHTML=f,l("#workList").innerHTML=n.map((r,u)=>`<a class="work-row row-reveal" href="#" data-link data-cursor="Open" style="--delay:${(.04+u*.055).toFixed(2)}s" data-grad="${L(r.gradient)}" data-idx="${L(r.idx)}" data-title="${L(r.title)}" data-cat="${L(r.cat)}" data-year="${L(r.year)}" data-desc="${L(r.desc)}">
      <span class="work-row__idx">${L(r.idx)}</span>
      <span class="work-row__title">${L(r.title)}</span>
      <span class="work-row__cat">${L(r.cat)}</span>
      <span class="work-row__year">${L(r.year)}</span>
      <span class="work-row__arrow" aria-hidden="true">↗</span>
    </a>`).join(""),H("#workCount",String(n.length).padStart(2,"0")),document.querySelectorAll("#workList .work-row").forEach((r,u)=>{r.style.setProperty("--plate",li(u)),r.style.setProperty("--g",r.dataset.grad)});const g=l("#portfolioList");return g&&(g.innerHTML=o.map((r,u)=>`<a class="folio-row row-reveal" href="#" data-link data-cursor="View" data-folio="${u}"
        style="--g:${L(r.gradient)};--delay:${(.04+u*.055).toFixed(2)}s"
        data-title="${L(r.title)}" data-role="${L(r.role)}" data-year="${L(r.year)}"
        data-img="${L(Be(r.images?.[0]||""))}" data-grad="${L(r.gradient)}">
        <span class="folio-row__idx">${L(r.idx)}</span>
        <span class="folio-row__main">
          <span class="folio-row__title">${L(r.title)}</span>
          <span class="folio-row__stack">${r.stack.map(m=>`<i>${L(m)}</i>`).join("")}</span>
        </span>
        <span class="folio-row__role">${L(r.role)}</span>
        <span class="folio-row__year">${L(r.year)}</span>
        <span class="folio-row__arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="8 7 17 7 17 16"/></svg>
        </span>
        <span class="folio-row__desc"><span>${L(r.desc)}</span></span>
      </a>`).join(""),$a(g,o)),Ba(i),{name:t.name,hero:s.hero}}function $a(t,e){const i=l("#folioModal");if(!i)return;const a=l("#folioModalPanel"),n=l("#folioModalOverlay"),o=l("#folioModalClose"),s=l("#folioModalBody"),c=l("#folioModalHero"),d=l("#folioCarouselTrack"),f=l("#folioCarouselDots"),g=l("#folioCarouselPrev"),r=l("#folioCarouselNext"),u=l("#folioModalGallery"),m=l("#folioModalGalleryGrid"),y=l("#folioModalTitle");let w=null,F=null,P=-1;const z=v=>{if(!y)return;y.replaceChildren();const k=String(v||"").trim().split(/\s+/).filter(Boolean);k.forEach((A,V)=>{const Q=document.createElement("span");Q.className="folio-word";const ue=document.createElement("span");ue.className="folio-word__in",ue.style.setProperty("--i",V),ue.textContent=A,Q.appendChild(ue),y.appendChild(Q),V<k.length-1&&y.appendChild(document.createTextNode(" "))})},R={count:0,index:0,timer:null},ae=(v,k)=>{R.count&&(R.index=(v+R.count)%R.count,d.querySelectorAll(".folio-carousel__slide").forEach((A,V)=>A.classList.toggle("is-active",V===R.index)),f.querySelectorAll(".folio-carousel__dot").forEach((A,V)=>A.classList.toggle("active",V===R.index)),k&&x())},p=v=>ae(R.index+1,v),T=v=>ae(R.index-1,v),_=()=>{R.timer&&(clearInterval(R.timer),R.timer=null)},x=()=>{_(),R.count>1&&(R.timer=setInterval(()=>p(!1),5200))},$=v=>{if(_(),R.index=0,R.count=v?v.length:0,!R.count){c.classList.remove("has-images"),d.innerHTML="",f.innerHTML="";return}c.classList.add("has-images"),d.innerHTML=v.map((k,A)=>`<div class="folio-carousel__slide${A===0?" is-active":""}"><img src="${L(Be(k))}" alt="" loading="lazy" /></div>`).join(""),d.querySelectorAll("img").forEach(k=>{k.addEventListener("error",()=>k.classList.add("is-broken"),{once:!0})}),f.innerHTML=v.map((k,A)=>`<button class="folio-carousel__dot${A===0?" active":""}" data-i="${A}" data-link aria-label="Go to image ${A+1}"></button>`).join(""),x()},le=v=>{if(!u||!m)return;m.replaceChildren();const k=Array.isArray(v?.gallery)?v.gallery:[];if(!k.length&&Number.isInteger(v?._index)){const A=document.querySelector(`template[data-gallery="${v._index}"]`);A?.content.querySelector(".folio-figure")&&m.appendChild(A.content.cloneNode(!0))}else k.forEach(A=>{const V=Be(A.src);if(V==="#")return;const Q=document.createElement("figure");if(Q.className=`folio-figure${A.type==="video"?" folio-figure--video":""}`,A.type==="video"){const ne=document.createElement("div");ne.className="folio-video";const oe=document.createElement("iframe");oe.src=V,oe.title=A.alt||v.title||"Project video",oe.loading="lazy",oe.setAttribute("allowfullscreen","true"),oe.setAttribute("referrerpolicy","no-referrer"),ne.appendChild(oe),Q.appendChild(ne)}else{const ne=document.createElement("img");ne.src=V,ne.alt=A.alt||v.title||"Project image",ne.loading="lazy",Q.appendChild(ne)}const ue=document.createElement("figcaption");ue.textContent=A.caption||"",Q.appendChild(ue),m.appendChild(Q)});u.style.display=m.children.length?"":"none"},ce=v=>{const k=Number.isInteger(v._index)?v._index:e.findIndex(oe=>oe.id===v.id);P=k;const A=l("#folioModalCount");A&&(A.textContent=k>=0?`${String(k+1).padStart(2,"0")} / ${String(e.length).padStart(2,"0")}`:""),l("#folioModalIdx").textContent=v.idx,z(v.title),l("#folioModalCat").textContent=v.role,l("#folioModalHeroMark").textContent=v.title,l("#folioModalOverview").textContent=v.overview||v.desc,l("#folioModalStack").innerHTML=v.stack.map(oe=>`<i>${L(oe)}</i>`).join(""),l("#folioModalHighlights").innerHTML=(v.highlights||[]).map(oe=>`<li>${L(oe)}</li>`).join(""),c.style.setProperty("--g",v.gradient),a.style.setProperty("--g",v.gradient);const V=l("#folioNavPrevTitle"),Q=l("#folioNavNextTitle");k>=0&&e.length&&(V&&(V.textContent=e[(k-1+e.length)%e.length].title),Q&&(Q.textContent=e[(k+1)%e.length].title)),$(v.images),le(v);const ue=l("#folioModalVisit"),ne=l("#folioModalSource");v.live?(ue.href=Be(v.live),ue.style.display=""):ue.style.display="none",v.source?(ne.href=Be(v.source),ne.style.display=""):ne.style.display="none"},Me=v=>{if(!e.length)return;const k=(v+e.length)%e.length;s.removeAttribute("data-shown"),clearTimeout(F),F=setTimeout(()=>{ce({...e[k],_index:k}),s.scrollTop=0,s.offsetWidth,requestAnimationFrame(()=>s.setAttribute("data-shown",""))},j?0:220)},Pe=(v,k)=>{w=k||null,i.classList.remove("closing"),ce(v),s.scrollTop=0,s.removeAttribute("data-shown"),i.classList.add("open"),i.setAttribute("aria-hidden","false"),document.documentElement.classList.add("modal-lock"),clearTimeout(F),F=setTimeout(()=>s.setAttribute("data-shown",""),j?0:170)},de=()=>{if(!i.classList.contains("open")||i.classList.contains("closing"))return;i.classList.add("closing"),i.classList.remove("open"),i.setAttribute("aria-hidden","true"),document.documentElement.classList.remove("modal-lock"),s.removeAttribute("data-shown"),_();const v=a;let k=!1;const A=()=>{if(!k&&(k=!0,v.removeEventListener("transitionend",V),i.classList.remove("closing"),$(null),m&&(m.innerHTML=""),w))try{w.focus({preventScroll:!0})}catch{}},V=Q=>{Q.target===v&&Q.propertyName==="transform"&&A()};v.addEventListener("transitionend",V),setTimeout(A,780)};t.querySelectorAll(".folio-row").forEach(v=>{v.addEventListener("click",k=>{k.preventDefault();const A=+v.dataset.folio;Number.isInteger(A)&&e[A]&&Pe({...e[A],_index:A},v)})}),n.addEventListener("click",de),o.addEventListener("click",de),addEventListener("keydown",v=>{i.classList.contains("open")&&(v.key==="Escape"?de():v.key==="ArrowLeft"?T(!0):v.key==="ArrowRight"&&p(!0))}),g.addEventListener("click",v=>{v.stopPropagation(),T(!0)}),r.addEventListener("click",v=>{v.stopPropagation(),p(!0)}),l("#folioModalPrev")?.addEventListener("click",()=>{P>=0&&Me(P-1)}),l("#folioModalNext")?.addEventListener("click",()=>{P>=0&&Me(P+1)}),f.addEventListener("click",v=>{const k=v.target.closest(".folio-carousel__dot");k&&(v.stopPropagation(),ae(+k.dataset.i,!0))}),c.addEventListener("mouseenter",_),c.addEventListener("mouseleave",()=>{i.classList.contains("open")&&x()});const gt=v=>{if(!i.classList.contains("open"))return;if(!s.contains(v.target)){v.preventDefault();return}const k=s.scrollTop<=0,A=s.scrollTop+s.clientHeight>=s.scrollHeight-1;(k&&v.deltaY<0||A&&v.deltaY>0)&&v.preventDefault()};addEventListener("wheel",gt,{passive:!1}),addEventListener("touchmove",v=>{i.classList.contains("open")&&!s.contains(v.target)&&v.preventDefault()},{passive:!1}),i._close=de}let N,pe,G,ze,se,xe=null;const C={},Je=[],Ce=[];let Le=null,K=null,ie=null,_e=null,Y=null,we=null,Ge=null,ht=null;const I={x:0,y:0},ye={px:0,py:0,strength:0},it=new Se;let je=0;const E={active:!1,hover:!1,raycaster:new na,ndc:new ee,lastX:0,lastY:0,velX:0,velY:0,_ax:new Se(1,0,0),_ay:new Se(0,1,0)},Gt=.95,di={planet:Ze?9e3:22e3,rings:Ze?6e3:14e3},D={density:.45,brightness:.76,saturation:1.35,hue:.05,starBrightness:.22,bloom:.55,spin:.05,pointerPull:.08,trailLength:16,trailWidth:6,trailGlow:10,trailHue:210,trailFade:.7},X={hue:24,metal:.72,rough:.16,size:1.2,detail:1,edges:.55,spin:.18};function Na(t,e){const i=new Float32Array(t*3),a=Math.PI*(3-Math.sqrt(5));for(let n=0;n<t;n++){const o=1-n/(t-1)*2,s=Math.sqrt(1-o*o),c=a*n,d=e*(.96+Math.random()*.06);i[n*3]=Math.cos(c)*s*d,i[n*3+1]=o*d,i[n*3+2]=Math.sin(c)*s*d}return i}function ui(){const t=Math.max(1e3,Math.round(di.planet*D.density)),e=1,i=Na(t,e),a=new Float32Array(t*3),n=new Float32Array(t),o=new Float32Array(t),s=new U("#4728c9"),c=new U("#4ed6ff"),d=new U("#ffe1b8");for(let f=0;f<t;f++){const r=(i[f*3+1]/e+1)/2,u=s.clone().lerp(c,Math.pow(r,.8));Math.random()>.955&&u.lerp(d,.55),a[f*3]=u.r,a[f*3+1]=u.g,a[f*3+2]=u.b,n[f]=.4+Math.random()*1.1,o[f]=Math.random()}return mi(i,a,n,o,hi(28,.18,1.2,1))}function fi(){const t=Math.max(800,Math.round(di.rings*D.density)),e=[[1.32,1.55],[1.62,1.95],[2.02,2.28]],i=new Float32Array(t*3),a=new Float32Array(t*3),n=new Float32Array(t),o=new Float32Array(t),s=new U("#c4ecff"),c=new U("#ffffff"),d=new U("#ffb07a");for(let f=0;f<t;f++){const g=e[Math.floor(Math.random()*e.length)],r=g[0]+Math.random()*(g[1]-g[0]),u=Math.random()*Math.PI*2;i[f*3]=Math.cos(u)*r,i[f*3+1]=(Math.random()-.5)*.04,i[f*3+2]=Math.sin(u)*r;const m=s.clone().lerp(Math.random()>.5?c:d,Math.random()*.5);a[f*3]=m.r,a[f*3+1]=m.g,a[f*3+2]=m.b,n[f]=.3+Math.random()*.8,o[f]=Math.random()}return mi(i,a,n,o,hi(20,.04,2))}function Oa(){const t=Ze?1200:2600,e=new Float32Array(t*3),i=new Float32Array(t),a=new Float32Array(t);for(let s=0;s<t;s++){const c=9+Math.random()*18,d=Math.random()*Math.PI*2,f=Math.acos(2*Math.random()-1);e[s*3]=c*Math.sin(f)*Math.cos(d),e[s*3+1]=c*Math.cos(f),e[s*3+2]=c*Math.sin(f)*Math.sin(d),i[s]=.4+Math.random()*1.4,a[s]=Math.random()}const n=new Bt;n.setAttribute("position",new Re(e,3)),n.setAttribute("aScale",new Re(i,1)),n.setAttribute("aRandom",new Re(a,1));const o=new be({vertexShader:Ca,fragmentShader:La,uniforms:{uTime:{value:0},uSize:{value:14},uPixelRatio:{value:vt},uTheme:{value:0},uReveal:{value:1},uBrightness:{value:D.starBrightness}},transparent:!0,depthWrite:!1,depthTest:!1,blending:ti,blendEquation:ei,blendSrc:ut,blendDst:ut});return Je.push(o),Le=o,new ii(n,o)}function hi(t,e=.18,i=1.2,a=0){return{uTime:{value:0},uSize:{value:t},uScale:{value:1},uPixelRatio:{value:vt},uNoiseAmp:{value:e},uNoiseFreq:{value:i},uTheme:{value:0},uFaceCull:{value:a},uFade:{value:1},uBrightness:{value:D.brightness},uSaturation:{value:D.saturation},uHue:{value:D.hue},uPointer:{value:new ee(0,0)},uPointerStrength:{value:0},uPointerRadius:{value:.42},uPointerPull:{value:D.pointerPull},uAspect:{value:innerWidth/innerHeight}}}function mi(t,e,i,a,n){const o=new Bt;o.setAttribute("position",new Re(t,3)),o.setAttribute("aColor",new Re(e,3)),o.setAttribute("aScale",new Re(i,1)),o.setAttribute("aRandom",new Re(a,1));const s=new be({vertexShader:Ta,fragmentShader:Sa,uniforms:n,transparent:!0,depthWrite:!1,depthTest:!0,blending:ti,blendEquation:ei,blendSrc:ut,blendDst:ut});return Je.push(s),Ce.push(s),new ii(o,s)}function Ha(){const t=new Xe,e=Math.max(0,Math.round(X.detail)),i=new Zt(1,e),a=new U().setHSL(X.hue/360,.7,.55),n=new ea({color:a,metalness:X.metal,roughness:X.rough,flatShading:!0,clearcoat:1,clearcoatRoughness:.14,iridescence:.55,iridescenceIOR:1.3,envMapIntensity:1.25,transparent:!0,opacity:0});Y=new Rt(i,n);const o=new U().setHSL((X.hue+30)%360/360,.9,.7),s=new ta({color:o,transparent:!0,opacity:0});return we=new ia(new Jt(i),s),t.add(Y,we),t.scale.setScalar(X.size),Ge=new aa(16777215,0,12),Ge.position.set(2.4,2,3),t}function pi(){Y&&(Y.material.color.setHSL(X.hue/360,.68,.56),Y.material.metalness=X.metal,Y.material.roughness=X.rough,we.material.color.setHSL((X.hue+28)%360/360,.9,.7),_e&&_e.scale.setScalar(X.size))}function Ia(){try{const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,256);i.addColorStop(0,"#fff8ee"),i.addColorStop(.38,"#f0c39b"),i.addColorStop(.58,"#7b4a34"),i.addColorStop(1,"#090a1c"),e.fillStyle=i,e.fillRect(0,0,512,256);const a=e.createRadialGradient(365,76,4,365,76,118);a.addColorStop(0,"rgba(255,255,255,.98)"),a.addColorStop(.32,"rgba(255,196,138,.7)"),a.addColorStop(1,"rgba(255,190,130,0)"),e.fillStyle=a,e.fillRect(0,0,512,256);const n=e.createRadialGradient(90,206,4,90,206,150);n.addColorStop(0,"rgba(112,142,255,.55)"),n.addColorStop(1,"rgba(112,142,255,0)"),e.fillStyle=n,e.fillRect(0,0,512,256);const o=new Qi(t);o.mapping=Ki,o.colorSpace=Zi;const s=new Ji(N);s.compileEquirectangularShader(),pe.environment=s.fromEquirectangular(o).texture,o.dispose(),s.dispose()}catch(t){console.warn("[env] studio map skipped:",t.message)}}function Ut(){if(!Y)return;const t=Math.max(0,Math.round(X.detail)),e=new Zt(1,t);Y.geometry.dispose(),Y.geometry=e,we.geometry.dispose(),we.geometry=new Jt(e),pi()}const qa=`
  varying vec2 vUv;
  uniform float uTime;
  uniform float uTheme;
  uniform float uAspect;
  uniform vec2 uPointer;
  uniform vec3 uDark;
  uniform vec3 uPaperLow;
  uniform vec3 uPaperHigh;
  uniform vec3 uInk;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 345.45));
    p += dot(p, p + 34.345);
    return fract(p.x * p.y);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.55;
    for (int i = 0; i < 3; i++) {
      v += a * vnoise(p);
      p = mat2(1.6, 1.2, -1.2, 1.6) * p + 17.1;
      a *= 0.5;
    }
    return v;
  }
  float relief(vec2 p, float t) {
    vec2 w = vec2(fbm(p + vec2(t * 0.11, 0.0)), fbm(p + vec2(5.2, 1.3) - vec2(0.0, t * 0.09)));
    return fbm(p * 1.35 + w * 1.45 + vec2(t * 0.035, -t * 0.028));
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(uAspect, 1.0);
    p += uPointer * vec2(-0.045, 0.035);
    float t = uTime * 1.05;

    // 主等高线地形
    vec2 q = p * 2.15 + vec2(0.35, -0.2);
    float h = relief(q, t);
    float levels = 15.0;
    float c = h * levels;
    float minorD = abs(fract(c + 0.5) - 0.5);
    float minor = 1.0 - smoothstep(0.0, 0.012, minorD);

    // 每 4 级的主等高线
    float majorD = abs(fract(c * 0.25 + 0.5) - 0.5);
    float major = 1.0 - smoothstep(0.0, 0.004, majorD);

    // 更细的次级纹理，增加纵深
    float h2 = relief(q * 2.4 + vec2(3.1, -1.7), t * 0.75);
    float fineD = abs(fract(h2 * 23.0 + 0.5) - 0.5);
    float fine = 1.0 - smoothstep(0.0, 0.02, fineD);

    // 纸面随地势产生极轻的明暗
    vec3 col = mix(uPaperLow, uPaperHigh, smoothstep(0.2, 0.85, h));
    col *= 1.0 - 0.03 * smoothstep(0.35, 0.8, h2);

    col = mix(col, uInk, minor * 0.14);
    col = mix(col, uInk, fine * 0.055);
    col = mix(col, uInk, major * 0.26);

    // 极轻的斜向光带缓慢扫过
    float beam = smoothstep(0.6, 1.0, 0.5 + 0.5 * sin((uv.x * 1.2 - uv.y * 0.7) * 1.6 - t * 0.32));
    col += vec3(1.0) * beam * 0.02;

    // 纸面边缘轻微压暗
    col *= 1.0 - 0.045 * smoothstep(0.45, 1.0, length((uv - 0.5) * vec2(1.08, 1.3)));

    gl_FragColor = vec4(mix(uDark, col, uTheme), 1.0);
  }
`;function Wa(){const t=new be({vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 1.0, 1.0);
      }
    `,fragmentShader:qa,uniforms:{uTime:{value:0},uTheme:{value:0},uAspect:{value:innerWidth/innerHeight},uPointer:{value:new ee(0,0)},uDark:{value:new U("#000104")},uPaperLow:{value:new U("#e5e1d9")},uPaperHigh:{value:new U("#f2efea")},uInk:{value:new U("#5e5a52")}},depthTest:!1,depthWrite:!1,transparent:!1}),e=new Rt(new Vi(2,2),t);e.frustumCulled=!1,e.renderOrder=-1e3,pe.add(e),xe=e}function Ga(){const t=l("#webgl");N=new Gi({canvas:t,antialias:!1,alpha:!1,depth:!1}),N.setDrawingBufferSize(innerWidth,innerHeight,vt),t.style.width=innerWidth+"px",t.style.height=innerHeight+"px",N.setClearColor("#000104",1),N.toneMapping=Ui,pe=new ji,Wa(),Ia(),G=new Yi(45,innerWidth/innerHeight,.1,100),G.position.set(0,0,4.8),C.universe=new Xe,C.drift=new Xe,C.tilt=new Xe,C.spin=new Xe,C.tilt.rotation.z=.42,C.tilt.rotation.x=.15,K=ui(),ie=fi(),C.spin.add(K,ie),_e=Ha(),C.spin.add(_e),C.tilt.add(C.spin),C.drift.add(C.tilt),C.universe.add(C.drift),pe.add(C.universe),Ge&&pe.add(Ge),ht=new Xi(12570879,0),pe.add(ht),C.stars=Oa(),pe.add(C.stars),ze=new ga(N),pe.background=xe.material.uniforms.uDark.value;const e=new ya(pe,G);e.clear=!1,ze.addPass(e),se=new We(new ee(innerWidth,innerHeight),D.bloom,.2,.7);for(const a of[se.renderTargetBright,...se.renderTargetsHorizontal,...se.renderTargetsVertical])a.depthBuffer=!1;ze.addPass(se);const i=new wa;i.needsSwap=!1,ze.addPass(i),N&&typeof N.compile=="function"&&N.compile(pe,G)}const De=[{x:1.5,y:.05,z:0,s:1.05},{x:-1.7,y:-.15,z:-.6,s:.85},{x:1.6,y:.25,z:-.9,s:.78},{x:0,y:0,z:.3,s:1.2}];function Ua(t){const e=t*(De.length-1),i=Math.min(Math.floor(e),De.length-2),a=e-i,n=De[i],o=De[i+1],s=a*a*(3-2*a),c=(d,f)=>d+(f-d)*s;return{x:c(n.x,o.x),y:c(n.y,o.y),z:c(n.z,o.z),s:c(n.s,o.s)}}const h={current:0,target:0,max:0,vh:innerHeight,vw:innerWidth,dirty:!0};let re,Lt=[],vi=!1,Et=!1;const $e={items:[]},fe={busy:!1,tween:null,tweening:!1},He={x:0,y:0},S={head:null,list:null,headTop:0,listTop:0,headLive:!1,listLive:!1,enterStart:0,enterEnd:1,lastP:-1,opened:!1,done:!1};let Ae=1;const M={stage:null,scene:null,about:null,hero:null,start:0,end:0,p:-1},Te={x:0,y:0},mt=[];function ja(){if(mt.length||!M.scene)return;const t=M.scene.querySelectorAll(".aurora__blob"),e=[{amp:14,sp:.0045},{amp:16,sp:.005},{amp:18,sp:.003},{amp:12,sp:.004}];t.forEach((i,a)=>{const n=e[a%e.length];mt.push({el:i,x:0,y:0,s:1,tx:pt(n.amp),ty:pt(n.amp),ts:.85+Math.random()*.5,sp:n.sp,amp:n.amp})})}function pt(t){return(Math.random()*2-1)*t}function Ya(){if(mt.length)for(const t of mt)t.x+=(t.tx-t.x)*t.sp,t.y+=(t.ty-t.y)*t.sp,t.s+=(t.ts-t.s)*t.sp*.7,Math.hypot(t.tx-t.x,t.ty-t.y)<.6&&(t.tx=pt(t.amp),t.ty=pt(t.amp),t.ts=.85+Math.random()*.5),t.el.style.transform=`translate(${t.x.toFixed(2)}vmax, ${t.y.toFixed(2)}vmax) scale(${t.s.toFixed(3)})`}function gi(){const t=re.offsetHeight;if(h.vh=innerHeight,h.vw=innerWidth,h.height=t,h.max=Math.max(t-h.vh,1),h.dirty=!0,Ne?h.current=h.target=window.scrollY:document.body.style.height!==t+"px"&&(document.body.style.height=t+"px"),!h.observing&&(h.observing=!0,"ResizeObserver"in window&&new ResizeObserver(()=>{re.offsetHeight!==h.height&&Ft()}).observe(re),"IntersectionObserver"in window)){const e=new IntersectionObserver(i=>{for(const{target:a,isIntersecting:n}of i)a.classList.toggle("is-offscreen",!n)},{rootMargin:"80px"});re.querySelectorAll(".hero, .ticker").forEach(i=>e.observe(i))}}function yi(){if(M.stage=M.stage||l("#bgStage"),M.scene=M.scene||l("#bgScene"),M.about=M.about||l("#about"),M.hero=M.hero||l("#home"),!M.about)return;const t=M.about.getBoundingClientRect().top+h.current;M.start=t-h.vh*.55,M.end=t-h.vh*.05}function xi(){Lt=[...document.querySelectorAll(".reveal,.reveal-text,.row-reveal")].map(t=>{const e=t.getBoundingClientRect();return{el:t,top:e.top+h.current,shown:t.classList.contains("is-visible")}}),Et=Lt.every(t=>t.shown)}function _t(){if(!vi||Et)return;const t=h.current+h.vh*.86;let e=!0;for(const i of Lt)!i.shown&&i.top<t&&(i.el.classList.add("is-visible"),i.shown=!0),i.shown||(e=!1);e&&(Et=!0)}function bt(t){!N||M.opacity===t||(M.opacity=t,N.domElement.style.opacity=t)}function Xa(){if(!M.stage)return;if(!W&&Ee){bt("1");return}if(W){M.p!==-2&&(M.p=-2,M.hero&&(M.hero.style.opacity="",M.hero.style.pointerEvents=""));const o=Math.min(1,Math.max(.02,Z.t));bt(o.toFixed(3));return}const t=Math.max(M.end-M.start,1);let e=(h.current-M.start)/t;e=Math.max(0,Math.min(1,e));const i=e*e*e*(e*(e*6-15)+10),n=Z.t>.01?1:1-i*.96;if((Math.abs(i-M.p)>5e-4||i!==M.p&&(i===0||i===1||M.p===1)||Math.abs(n-(M.canvasOp??-1))>.001)&&(M.p=i,M.canvasOp=n,M.stage.style.setProperty("--p",i.toFixed(4)),bt(n.toFixed(3)),M.hero)){const o=Math.max(0,1-i*1.25);M.hero.style.opacity=o.toFixed(3),M.hero.style.pointerEvents=i>.6?"none":""}}function bi(){if($e.lastPos=null,j||!re){$e.items=[];return}const t=h.vw>860;$e.items=[...re.querySelectorAll(".section, .ticker, .footer")].map(e=>{const i=e.getBoundingClientRect(),a=e.classList.contains("ticker"),n=t?a?e:e.querySelector(":scope > .shell"):null,o=e.querySelector(".section__head");return{layer:n,heading:o,ticker:a,top:i.top+h.current,height:i.height,ep:-1,xp:-1}}).filter(e=>e.layer||e.heading)}function Va(){if(!$e.items.length||$e.lastPos===h.current)return;$e.lastPos=h.current;const t=h.vh;for(const e of $e.items){const i=e.top-h.current,a=Math.max(1,Math.min(e.height*.9,t*.55)),n=me(q((t-i)/a));if(Math.abs(n-e.ep)>.0015&&(e.ep=n,e.layer?.style.setProperty("--ep",n.toFixed(3)),e.heading?.style.setProperty("--heading-progress",n.toFixed(3))),!e.layer||e.ticker)continue;const o=me(q((t*.9-(i+e.height))/(t*.7)));Math.abs(o-e.xp)>.0015&&(e.xp=o,e.layer.style.setProperty("--xp",o.toFixed(3)))}}function wi(){S.head=document.querySelector(".portfolio"),S.list=document.querySelector(".portfolio__list"),S.head&&(S.headTop=S.head.getBoundingClientRect().top+h.current,S.listTop=S.list?S.list.getBoundingClientRect().top+h.current:S.headTop+h.vh*.4,S.enterStart=S.headTop-h.vh*.95,S.enterEnd=S.headTop-h.vh*.4,S.opened&&S.head.classList.add("is-open"))}function Qa(){if(j||!S.head||S.done)return;const t=h.current+h.vh*.86;if(!S.headLive&&S.headTop<t&&(S.headLive=!0,S.head.classList.add("is-live")),!S.listLive&&S.list&&S.listTop<h.current+h.vh*.9&&(S.listLive=!0,S.list.classList.add("is-live")),!S.opened){const e=Math.max(S.enterEnd-S.enterStart,1),i=me(q((h.current-S.enterStart)/e));(Math.abs(i-S.lastP)>8e-4||S.lastP<0)&&(S.lastP=i,S.head.style.setProperty("--pfx",i.toFixed(4))),i>=.999&&(S.opened=!0,S.head.classList.add("is-open"),S.head.style.removeProperty("--pfx"))}S.headLive&&S.listLive&&S.opened&&(S.done=!0)}function Ka(t){if(!t||!t.startsWith("#"))return null;const e=document.querySelector(t);if(!e)return null;const i=e.getBoundingClientRect();return Math.min(Math.max(0,i.top+(Ne?window.scrollY:h.current)),h.max)}function Mi(t){fe.tweening=!1,h.dirty=!0,h.current=t,h.target=t,Ne||(re.style.transform=`translate3d(0,${-t}px,0)`),window.scrollTo(0,t)}function jt(t,e=1.05,i="power4.inOut"){fe.tween&&fe.tween.kill(),fe.tweening=!0;const a={y:h.current};fe.tween=O.to(a,{y:t,duration:e,ease:i,onUpdate(){h.target=a.y,window.scrollTo(0,a.y)},onComplete(){fe.tween=null,fe.tweening=!1,h.target=Math.min(window.scrollY,h.max)}})}function Fe(t,e={}){const i=Ka(t);if(i===null)return;if(j){Mi(i);return}if(fe.busy)return;const a=l("#pageTransition");if(!a){jt(i);return}fe.busy=!0;const n=[...a.querySelectorAll(".page-transition__cols i")],o=a.querySelector(".page-transition__caption"),s=l("#pageTransitionIdx"),c=l("#pageTransitionLabel");s&&(s.textContent=e.index||""),c&&(c.textContent=e.label||""),O.killTweensOf([n,o]),O.set(a,{autoAlpha:1}),O.set(n,{scaleY:0,transformOrigin:"50% 100%"}),O.set(o,{autoAlpha:0,y:26,filter:"blur(10px)"}),O.timeline({defaults:{ease:"power4.inOut"},onComplete(){fe.busy=!1,O.set(a,{autoAlpha:0})}}).to(n,{scaleY:1,duration:.62,stagger:.045}).to(o,{autoAlpha:1,y:0,filter:"blur(0px)",duration:.4,ease:"power3.out"},.34).add(()=>jt(i,1.05,"power4.inOut"),.5).to(o,{autoAlpha:0,y:-20,filter:"blur(8px)",duration:.32,ease:"power2.in"},1.12).to(n,{scaleY:0,transformOrigin:"50% 0%",duration:.7,stagger:{each:.04,from:"end"}},1.2)}function Ke(t,e="",i=""){const a=document.querySelector(`#menuNav a[href="${t}"]`);return{label:a?.dataset.navLabel||e,index:a?.dataset.navIndex||i}}let wt=performance.now(),Mt=-1,at=null,nt=0,Pt=!0;function Ti(t){if(requestAnimationFrame(Ti),document.hidden){wt=t;return}h.resizePending&&hn();const e=Math.max(0,t-wt),i=Math.min(e/1e3,.05),a=Math.min(e/1e3,.25);wt=t,je+=i;const n=Math.max(0,Math.min(h.target,h.max)),o=h.dirty||n!==h.current;o&&(h.dirty=!1,Ne?h.current=n:(h.current+=(n-h.current)*(j?1:1-Math.exp(-a*8.4)),Math.abs(n-h.current)<.05&&(h.current=n),re.style.transform=`translate3d(0,${-h.current}px,0)`));const s=q(h.current/h.max);if(o&&(_t(),Va(),Qa(),ve(s),M.about)){const g=Math.max(M.end-M.start,1);Ae=1-me(q((h.current-M.start)/g))}if((o||M.light!==W||M.t!==Z.t||M.pending!==Ee)&&(M.light=W,M.t=Z.t,M.pending=Ee,Xa()),ge&&b.has&&((B.rx!==B.mx||B.ry!==B.my)&&(B.rx+=(B.mx-B.rx)*.18,B.ry+=(B.my-B.ry)*.18,Math.abs(B.mx-B.rx)<.01&&(B.rx=B.mx),Math.abs(B.my-B.ry)<.01&&(B.ry=B.my),he.style.transform=`translate(${B.rx}px,${B.ry}px) translate(-50%,-50%)`),document.documentElement.dataset.edition==="orbit"&&sn()),da({time:je,dt:i,x:I.x,y:I.y,scroll:h.current,progress:s,fade:Ae,light:W})){Mt=-1,at=null;return}if(M.scene&&M.p>.001&&!W&&(ja(),Ya(),ge)){const g=I.x*26,r=I.y*18;(Math.abs(g-Te.x)>.005||Math.abs(r-Te.y)>.005)&&(Te.x+=(g-Te.x)*.05,Te.y+=(r-Te.y)*.05,M.scene.style.setProperty("--mx",Te.x.toFixed(2)+"px"),M.scene.style.setProperty("--my",Te.y.toFixed(2)+"px"))}if(!N)return;if(M.scene&&M.p===1&&!W&&!Ee&&Z.t===0){if(at??=t,t-at>1200){nt+=i;return}}else at=null;Mt!==Ae&&(et(Z.t,Ae),Mt=Ae),xe.visible=xe.material.uniforms.uTheme.value!==0,K.visible=K.material.uniforms.uFade.value!==0,ie.visible=ie.material.uniforms.uFade.value!==0,C.stars.visible=Le.uniforms.uReveal.value!==0;const c=Z.t===1&&!Y.visible&&!we.visible&&!K.visible&&!ie.visible&&!C.stars.visible;if(se.enabled=se.strength>0&&!(c&&se.threshold>=.92-Number.EPSILON),Le&&C.stars&&C.stars.visible&&(Le.uniforms.uTime.value=je),K&&K.visible||ie&&ie.visible)for(const g of Ce)g.uniforms.uTime.value=je;if(He.x+=(I.x-He.x)*.035,He.y+=(I.y-He.y)*.035,xe&&xe.visible){const g=xe.material.uniforms;g.uTime.value=je,g.uAspect.value=G.aspect,g.uPointer.value.set(He.x,He.y)}if(C.spin.rotation.y+=(i+nt)*D.spin,C.stars.rotation.y+=(i+nt)*.005,nt=0,Y&&Y.visible&&!E.active){E.velX*=Gt,E.velY*=Gt,Math.abs(E.velX)<1e-5&&(E.velX=0),Math.abs(E.velY)<1e-5&&(E.velY=0);const g=i*X.spin,r=Math.min(1,(Math.abs(E.velX)+Math.abs(E.velY))/.01);_e.rotateOnWorldAxis(E._ay,E.velY+g*(1-r)),_e.rotateOnWorldAxis(E._ax,E.velX+g*.35*(1-r))}const d=Ua(s);if(G.aspect<=1){const g=G.position.z-d.z,r=g/G.projectionMatrix.elements[5],u=r*G.aspect,m=Math.max(.24,Math.min(.415,(h.vh-180)/1750)),y=Math.min(u*.75,r*m);d.x*=.35*u/De[0].x,d.y+=-.19*r-De[0].y,d.s*=y/Math.hypot(1,y/g)/De[0].s}const f=Pt||j?1:1-Math.exp(-i*3.71);if(Pt=!1,C.drift.position.x+=(d.x-C.drift.position.x)*f,C.drift.position.y+=(d.y-C.drift.position.y)*f,C.drift.position.z+=(d.z-C.drift.position.z)*f,C.drift.scale.x+=(d.s-C.drift.scale.x)*f,C.drift.scale.y=C.drift.scale.z=C.drift.scale.x,G.position.x+=(I.x*.55-G.position.x)*.04,G.position.y+=(-I.y*.4-G.position.y)*.04,G.lookAt(0,0,0),C.universe.rotation.y+=(I.x*.12-C.universe.rotation.y)*.04,C.universe.rotation.x+=(I.y*.08-C.universe.rotation.x)*.04,ge&&K.visible){K.getWorldPosition(it),it.project(G);const g=G.aspect,r=-I.y,u=(I.x-it.x)*g,m=r-it.y,y=Math.hypot(u,m),w=.55*C.drift.scale.x,F=Math.max(0,1-y/w);ye.strength+=(F-ye.strength)*.08,ye.px+=(I.x-ye.px)*.12,ye.py+=(r-ye.py)*.12;for(const P of Ce)P.uniforms.uPointer.value.set(ye.px,ye.py),P.uniforms.uPointerStrength.value=ye.strength,P.uniforms.uAspect.value=g}ze.render(i)}const Yt={dark:new U("#000104"),light:new U("#ece7dd")},Z={t:0};let W=!1,kt=null,Ee=!1,ot=null;function Tt(){if(!N)return;const t=Z.t,e=Dt(t),i=Yt.dark.clone().lerp(Yt.light,e);N.setClearColor(i,1),Si(e),Je.forEach(a=>a.uniforms.uTheme.value=t),et(t),Ee&&!W&&e<=.045&&(Ee=!1,document.body.classList.remove("light"))}function ke(t,e=!1,i=0){if(W=t,ca(t),Ee=!1,t?document.body.classList.add("light"):i>0&&!e?Ee=!0:document.body.classList.remove("light"),ni("mf-theme",t?"light":"dark"),kt&&kt(),ot&&ot.kill(),e){Z.t=t?1:0,Tt();return}ot=O.to(Z,{t:t?1:0,duration:t?1.35:1.9,ease:t?"power3.inOut":"none",onUpdate:Tt,onComplete(){ot=null,Tt()}})}function Dt(t){if(W)return Math.pow(me(q(t)),1.35);const e=1-q(t),i=1-me(q(e/.4));return Math.pow(i,2.2)}function Za(t){const e=1-q(t),i=me(q((e-.36)/.64));return Math.pow(i,2.6)}function Ja(t){const e=1-q(t),i=me(q((e-.32)/.68));return Math.pow(i,2.2)}function et(t,e=Ae){Ae=e;const i=Dt(t);xe&&(xe.material.uniforms.uTheme.value=i);const a=W?0:Za(t),n=(W?Math.pow(1-q(t),1.8):a)*e;Ce.forEach(d=>{d.uniforms.uFade&&(d.uniforms.uFade.value=n)});const o=me(q((1-q(t)-.36)/.64)),s=W?1:.93+.07*o;K&&K.scale.setScalar(s),ie&&ie.scale.setScalar(s),Le&&(Le.uniforms.uReveal.value=W?Math.pow(1-q(t),2):Ja(t));const c=W?q(t)*e:Math.pow(1-me(q((1-q(t))/.34)),1.8)*e;Y&&(Y.material.opacity=c,Y.visible=c>.001),we&&(we.material.opacity=c*X.edges,we.visible=c>.001),Ge&&(Ge.intensity=c*2.2),ht&&(ht.intensity=c*.9)}let Ye=!1;function en(){const t=!W;if(Ye)return;if(j){ke(t,!0);return}if(!N||document.documentElement.dataset.edition!=="orbit"){if(!document.startViewTransition){ke(t,!0);return}Ye=!0,document.startViewTransition(()=>ke(t,!0)).finished.finally(()=>{Ye=!1});return}const e=l("#themeSweep");if(!e){ke(t);return}Ye=!0;const i=1.05;e.style.setProperty("--sweep-dur",`${i}s`),e.classList.toggle("theme-sweep--to-light",t),e.classList.toggle("theme-sweep--to-dark",!t),e.classList.remove("active"),e.offsetWidth,e.classList.add("active"),t?setTimeout(()=>ke(!0),i*1e3*.42):ke(!1,!1,i*1e3*.42),setTimeout(()=>{e.classList.remove("active"),Ye=!1},i*1e3+60)}function St(){Ce.forEach(t=>{t.uniforms.uBrightness.value=D.brightness,t.uniforms.uSaturation.value=D.saturation,t.uniforms.uHue.value=D.hue,t.uniforms.uPointerPull.value=D.pointerPull}),Le&&(Le.uniforms.uBrightness.value=D.starBrightness),Si(Dt(Z.t))}function Si(t=Z.t){se&&(se.strength=Math.max(0,D.bloom-t*.3),se.radius=.2+t*.08,se.threshold=.7+t*.22)}function Xt(){K&&(C.spin.remove(K,ie),[K,ie].forEach(t=>{t.geometry.dispose();const e=Je.indexOf(t.material);e>-1&&Je.splice(e,1);const i=Ce.indexOf(t.material);i>-1&&Ce.splice(i,1),t.material.dispose()}),K=ui(),ie=fi(),C.spin.add(K,ie),Ce.forEach(t=>t.uniforms.uTheme.value=Z.t),et(Z.t))}const tn=[{key:"density",label:"Density",min:.2,max:2,step:.05,fmt:t=>`${Math.round(t*100)}%`,rebuild:!0},{key:"brightness",label:"Brightness",min:.3,max:2.2,step:.05,fmt:t=>t.toFixed(2)},{key:"saturation",label:"Saturation",min:0,max:2,step:.05,fmt:t=>t.toFixed(2)},{key:"hue",label:"Hue shift",min:0,max:1,step:.01,fmt:t=>`${Math.round(t*360)}°`},{key:"starBrightness",label:"Stars",min:0,max:2,step:.05,fmt:t=>t.toFixed(2)},{key:"bloom",label:"Glow",min:0,max:1.8,step:.05,fmt:t=>t.toFixed(2),apply:!0},{key:"spin",label:"Spin",min:0,max:.25,step:.005,fmt:t=>t.toFixed(3)},{key:"pointerPull",label:"Cursor pull",min:0,max:.4,step:.01,fmt:t=>t.toFixed(2)},{key:"trailLength",label:"Trail length",min:4,max:40,step:1,fmt:t=>`${Math.round(t)}`,trail:!0},{key:"trailWidth",label:"Trail width",min:1,max:20,step:.5,fmt:t=>t.toFixed(1)},{key:"trailGlow",label:"Trail glow",min:0,max:30,step:1,fmt:t=>`${Math.round(t)}`},{key:"trailHue",label:"Trail color",min:0,max:360,step:1,fmt:t=>`${Math.round(t)}°`},{key:"trailFade",label:"Trail fade",min:0,max:1,step:.05,fmt:t=>t.toFixed(2)}],an=[{key:"hue",label:"Hue",min:0,max:360,step:1,fmt:t=>`${Math.round(t)}°`},{key:"metal",label:"Metalness",min:0,max:1,step:.01,fmt:t=>t.toFixed(2)},{key:"rough",label:"Roughness",min:0,max:1,step:.01,fmt:t=>t.toFixed(2)},{key:"size",label:"Size",min:.6,max:1.8,step:.05,fmt:t=>t.toFixed(2)},{key:"detail",label:"Detail",min:0,max:5,step:1,fmt:t=>`${Math.round(t)}`,rebuild:!0},{key:"edges",label:"Edge glow",min:0,max:1,step:.05,fmt:t=>t.toFixed(2)},{key:"spin",label:"Spin",min:0,max:1,step:.02,fmt:t=>t.toFixed(2)}];function nn(){const t=l("#fxPanel"),e=l("#fxBtn"),i=l("#fxBody");if(!t||!e||!i)return;const a=t.querySelector(".fx-panel__title"),n=t.querySelector(".fx-panel__title-cn"),o=t.querySelector(".fx-panel__sub"),s={...D},c={...X};let d=null;function f(){const r=W,u=r?an:tn,m=r?X:D;a&&a.childNodes[0]&&(a.childNodes[0].textContent=r?"Polyhedron":"Particles"),n&&(n.textContent=r?"Polyhedron controls":"Particle controls"),o&&(o.textContent=r?"Shape the day form":"Fine-tune the scene"),i.innerHTML=u.map(y=>`
      <label class="fx-row" data-key="${y.key}">
        <span class="fx-row__label">${y.label}</span>
        <input type="range" class="fx-range" min="${y.min}" max="${y.max}" step="${y.step}" value="${m[y.key]}" />
        <span class="fx-row__val">${y.fmt(m[y.key])}</span>
      </label>`).join("")+`
      <button class="fx-reset" id="fxReset">Reset</button>`,i.querySelectorAll(".fx-row").forEach(y=>{const w=u.find(z=>z.key===y.dataset.key),F=y.querySelector(".fx-range"),P=y.querySelector(".fx-row__val");F.addEventListener("input",()=>{const z=parseFloat(F.value);m[w.key]=z,P.textContent=w.fmt(z),r?w.rebuild?(clearTimeout(d),d=setTimeout(Ut,90)):(pi(),et(Z.t)):w.rebuild?(clearTimeout(d),d=setTimeout(Xt,90)):w.trail?At():St()})}),l("#fxReset").addEventListener("click",()=>{r?(Object.assign(X,c),Ut(),et(Z.t)):(Object.assign(D,s),Xt(),St(),At()),i.querySelectorAll(".fx-row").forEach(y=>{const w=u.find(F=>F.key===y.dataset.key);y.querySelector(".fx-range").value=m[w.key],y.querySelector(".fx-row__val").textContent=w.fmt(m[w.key])})})}kt=f,f();const g=r=>{const u=r??!t.classList.contains("open");if(t.classList.toggle("open",u),e.classList.toggle("is-active",u),e.setAttribute("aria-expanded",u),u){const m=l("#chatPanel"),y=l("#presenceBtn");m?.classList.remove("open"),y?.classList.remove("is-active")}};e.addEventListener("click",r=>{r.stopPropagation(),g()}),document.addEventListener("click",r=>{t.classList.contains("open")&&!t.contains(r.target)&&!e.contains(r.target)&&g(!1)}),t.addEventListener("click",r=>r.stopPropagation()),St()}const B={mx:0,my:0,rx:0,ry:0},he=l("#cursorRing"),Ci=l("#cursorDot"),b={canvas:null,ctx:null,dpr:1,pts:[],target:{x:0,y:0},has:!1,prevX:0,prevY:0,intensity:0,fadeFrames:0};function on(){ge&&(b.canvas=l("#cursorTrail"),b.canvas&&(b.ctx=b.canvas.getContext("2d"),b.dpr=vt,b.canvas.width=innerWidth*b.dpr,b.canvas.height=innerHeight*b.dpr,b.target.x=innerWidth/2,b.target.y=innerHeight/2,At()))}function At(){const t=Math.round(D.trailLength),e=b.target.x,i=b.target.y;b.pts=Array.from({length:t},()=>({x:e,y:i}))}function sn(){const{ctx:t,pts:e}=b;if(!t||!e.length||!b.has||!b.fadeFrames&&b.intensity<.01&&Math.abs(b.target.x-b.prevX)<.001&&Math.abs(b.target.y-b.prevY)<.001)return;const i=b.dpr,a=e[0];a.x+=(b.target.x-a.x)*.35,a.y+=(b.target.y-a.y)*.35;for(let u=1;u<e.length;u++)e[u].x+=(e[u-1].x-e[u].x)*.32,e[u].y+=(e[u-1].y-e[u].y)*.32;const n=a.x-b.prevX,o=a.y-b.prevY;b.prevX=a.x,b.prevY=a.y;const s=Math.hypot(n,o),c=Math.min(1,s/5),d=c>b.intensity?.7:.06;b.intensity+=(c-b.intensity)*d;const f=b.has&&b.intensity>=.01;if(f)b.fadeFrames=40;else{if(b.fadeFrames<=0)return;b.fadeFrames--}if(t.shadowBlur=0,t.globalCompositeOperation="destination-out",t.fillStyle=`rgba(0,0,0,${.12+D.trailFade*.5})`,t.fillRect(0,0,b.canvas.width,b.canvas.height),!f)return;const g=b.intensity;t.globalCompositeOperation="lighter",t.lineCap="round",t.lineJoin="round",t.shadowBlur=D.trailGlow*i;const r=D.trailHue;for(let u=0;u<e.length-1;u++){const m=u/(e.length-1),y=e[u],w=e[u+1],F=D.trailWidth*i*(1-m)*g+.4,P=(r+m*50)%360,z=(1-m)*.85*g;t.strokeStyle=`hsla(${P},100%,68%,${z})`,t.shadowColor=`hsla(${P},100%,60%,${z})`,t.lineWidth=F,t.beginPath(),t.moveTo(y.x*i,y.y*i),t.lineTo(w.x*i,w.y*i),t.stroke()}t.shadowBlur=D.trailGlow*1.6*i,t.shadowColor=`hsla(${r},100%,75%,${.9*g})`,t.fillStyle=`hsla(${r},100%,92%,${.95*g})`,t.beginPath(),t.arc(a.x*i,a.y*i,D.trailWidth*.55*i*g,0,Math.PI*2),t.fill()}function rn(){if(!ge||!N?.domElement)return;const e=(n,o)=>document.documentElement.dataset.edition!=="orbit"||!Y||!Y.visible?!1:(E.ndc.set(n/innerWidth*2-1,-(o/innerHeight)*2+1),E.raycaster.setFromCamera(E.ndc,G),E.raycaster.intersectObject(Y,!1).length>0),i=n=>n instanceof Element&&!!n.closest(".header, .chat-panel, .fx-panel, .menu, button, a, input, textarea, select, label, [data-link], [data-magnetic]");addEventListener("mousemove",n=>{if(E.active)return;if(i(n.target)){E.hover&&(E.hover=!1,he.classList.remove("is-grab"));return}const o=e(n.clientX,n.clientY);o!==E.hover&&(E.hover=o,he.classList.toggle("is-grab",o))}),addEventListener("pointerdown",n=>{n.button===0&&(i(n.target)||e(n.clientX,n.clientY)&&(E.active=!0,E.lastX=n.clientX,E.lastY=n.clientY,E.velX=0,E.velY=0,he.classList.add("is-grabbing"),n.preventDefault()))}),addEventListener("pointermove",n=>{if(!E.active)return;B.mx=n.clientX,B.my=n.clientY,Ci.style.transform=`translate(${n.clientX}px,${n.clientY}px) translate(-50%,-50%)`,I.x=n.clientX/innerWidth*2-1,I.y=n.clientY/innerHeight*2-1,b.target.x=n.clientX,b.target.y=n.clientY,b.has=!0;const o=n.clientX-E.lastX,s=n.clientY-E.lastY;E.lastX=n.clientX,E.lastY=n.clientY;const c=.0085,d=o*c,f=s*c;_e.rotateOnWorldAxis(E._ay,d),_e.rotateOnWorldAxis(E._ax,f),E.velY=E.velY*.6+d*.4,E.velX=E.velX*.6+f*.4});const a=()=>{E.active&&(E.active=!1,he.classList.remove("is-grabbing"))};addEventListener("pointerup",a),addEventListener("pointercancel",a),addEventListener("blur",a),document.addEventListener("mouseleave",n=>{!n.relatedTarget&&!n.toElement&&a()})}function ln(){const t=l("#workModal");if(!t)return;const e=[...document.querySelectorAll("#workList .work-row")];if(!e.length)return;const i=e.map(x=>({idx:x.dataset.idx||"",title:x.dataset.title||"",cat:x.dataset.cat||"",year:x.dataset.year||"",desc:x.dataset.desc||"",gradient:x.dataset.grad||""})),a=l("#workModalOverlay"),n=t.querySelector(".work-modal__content"),o=l("#workModalArt"),s=l("#workModalTitle"),c=l("#workModalCat"),d=l("#workModalDesc"),f=l("#workModalYear"),g=l("#workModalArtIdx"),r=l("#workModalCount"),u=l("#workModalClose"),m=l("#workModalCta"),y=l("#workModalPrev"),w=l("#workModalNext");let F=0,P=null,z=0,R=!1;const ae=x=>String(x).padStart(2,"0"),p=x=>{F=(x+i.length)%i.length;const $=i[F];s.textContent=$.title,c.textContent=$.cat,d.textContent=$.desc,f.textContent=$.year,g.textContent=$.idx||ae(F+1),o.style.setProperty("--plate",li(F)),o.style.setProperty("--g",$.gradient||"linear-gradient(135deg,#8b8cff,#63e2ff)"),r.textContent=`${ae(F+1)} / ${ae(i.length)}`},T=(x,$)=>{P=$||null,clearTimeout(z),t.classList.remove("is-closing"),p(Number.isInteger(x)?x:0),R=!0,t.classList.add("open"),t.setAttribute("aria-hidden","false"),document.documentElement.classList.add("modal-lock"),setTimeout(()=>{try{u?.focus({preventScroll:!0})}catch{}},80)},_=()=>{if(R&&(R=!1,t.classList.remove("open"),t.classList.add("is-closing"),t.setAttribute("aria-hidden","true"),document.documentElement.classList.remove("modal-lock"),clearTimeout(z),z=setTimeout(()=>t.classList.remove("is-closing"),620),P))try{P.focus({preventScroll:!0})}catch{}};e.forEach((x,$)=>{x.addEventListener("click",le=>{le.preventDefault(),T($,x)})}),a?.addEventListener("click",_),u?.addEventListener("click",_),y?.addEventListener("click",()=>p(F-1)),w?.addEventListener("click",()=>p(F+1)),m?.addEventListener("click",x=>{x.preventDefault(),_(),Fe("#contact",Ke("#contact","Contact","04"))}),addEventListener("keydown",x=>{R&&(x.key==="Escape"?_():x.key==="ArrowLeft"?p(F-1):x.key==="ArrowRight"&&p(F+1))}),addEventListener("wheel",x=>{R&&!n?.contains(x.target)&&x.preventDefault()},{passive:!1})}function cn(){ge&&document.querySelectorAll(".work-row, .folio-row").forEach(t=>{let e=0,i=0,a=0,n=!1;const o=()=>{if(e=0,!n)return;const s=t.getBoundingClientRect();t.style.setProperty("--mx",`${((i-s.left)/s.width*100).toFixed(2)}%`),t.style.setProperty("--my",`${((a-s.top)/s.height*100).toFixed(2)}%`)};t.addEventListener("pointermove",s=>{n=!0,i=s.clientX,a=s.clientY,e||(e=requestAnimationFrame(o))},{passive:!0}),t.addEventListener("pointerleave",()=>{n=!1,e&&(cancelAnimationFrame(e),e=0),t.style.setProperty("--mx","50%"),t.style.setProperty("--my","50%")})})}function dn(){if(!ge)return;const t=(e,i,a,n)=>{if(!e||!i)return;const o=[...e.querySelectorAll(a)];if(!o.length)return;O.set(i,{x:innerWidth/2,y:innerHeight/2,scale:.92,rotateX:0,rotateY:0,transformPerspective:1e3});const s=O.quickTo(i,"x",{duration:.55,ease:"power3.out"}),c=O.quickTo(i,"y",{duration:.55,ease:"power3.out"}),d=O.quickTo(i,"rotationY",{duration:.7,ease:"power3.out"}),f=O.quickTo(i,"rotationX",{duration:.7,ease:"power3.out"}),g=r=>{i.querySelectorAll("[data-preview-layer]").forEach(m=>{m.dataset.closing!=="1"&&(m.dataset.closing="1",O.to(m,{opacity:0,y:-10,scale:.985,duration:.28,ease:"power2.in",onComplete:()=>m.remove()}))});const u=n(r);u.dataset.previewLayer="1",i.appendChild(u),O.fromTo(u,{opacity:0,y:14,scale:.985},{opacity:1,y:0,scale:1,duration:.55,ease:"power3.out",delay:.04}),u.querySelectorAll("[data-line]").forEach((m,y)=>{O.fromTo(m,{opacity:0,y:12},{opacity:1,y:0,duration:.55,delay:.1+y*.055,ease:"power3.out"})}),i.classList.add("active"),O.to(i,{scale:1,duration:.5,ease:"power3.out"})};o.forEach(r=>{let u=0,m=0,y=0;const w=()=>{u=0;const P=i.offsetWidth||300,z=i.offsetHeight||300,R=Math.max(12,innerWidth-P-12),ae=Math.max(12,innerHeight-z-12);s(Math.min(Math.max(12,m+26),R)),c(Math.min(Math.max(12,y+20),ae));const p=r.getBoundingClientRect(),T=Math.max(0,Math.min(1,(m-p.left)/p.width)),_=Math.max(0,Math.min(1,(y-p.top)/p.height));d((T-.5)*6),f(-(_-.5)*4)},F=()=>r.classList.contains("work-row")&&["sumi","cinema"].includes(document.documentElement.dataset.edition);r.addEventListener("pointerenter",()=>{F()||g(r)}),r.addEventListener("pointermove",P=>{F()||(m=P.clientX,y=P.clientY,u||(u=requestAnimationFrame(w)))},{passive:!0}),r.addEventListener("pointerleave",()=>{u&&(cancelAnimationFrame(u),u=0),d(0),f(0)})}),e.addEventListener("pointerleave",()=>{i.classList.remove("active"),O.to(i,{scale:.92,duration:.35,ease:"power2.out"}),d(0),f(0)})};t(l("#workList"),l("#workPreview"),".work-row",e=>{const i=e.dataset,a=document.createElement("div");return a.className="work-preview__inner",a.style.setProperty("--plate",e.style.getPropertyValue("--plate")),a.style.setProperty("--g",i.grad||"linear-gradient(135deg,#8b8cff,#63e2ff)"),a.innerHTML=`
      <div class="work-preview__visual">
        <span class="work-preview__idx">${L(i.idx||"")}</span>
        <span class="work-preview__year">${L(i.year||"")}</span>
      </div>
      <div class="preview__meta">
        <span class="preview__title" data-line>${L(i.title||"")}</span>
      </div>
      <p class="preview__desc" data-line>${L(i.desc||"")}</p>
      <div class="preview__foot" data-line>
        <span>${L(i.cat||"")}</span>
        <span class="preview__arrow">→</span>
      </div>`,a}),t(l("#portfolioList"),l("#folioPreview"),".folio-row",e=>{const i=e.dataset,a=document.createElement("div");a.className="folio-preview__inner",a.style.setProperty("--g",i.grad||"linear-gradient(135deg,#8b8cff,#63e2ff)");const n=i.img&&i.img!=="#"?`<img src="${L(i.img)}" alt="" loading="lazy" />`:"";return a.innerHTML=`
      <div class="folio-preview__visual${n?" has-image":""}">
        ${n}
        <span class="folio-preview__year">${L(i.year||"")}</span>
        <span class="folio-preview__title">${L(i.title||"")}</span>
      </div>
      <div class="preview__meta">
        <span class="preview__cat" data-line>${L(i.role||"")}</span>
      </div>
      <div class="preview__foot" data-line>
        <span>Open case</span>
        <span class="preview__arrow">→</span>
      </div>`,a})}let Li;function un(){if(Ne&&!j){const p=l("#home"),T=x=>{!x.isPrimary||x.pointerType==="mouse"||(I.x=x.clientX/innerWidth*2-1,I.y=x.clientY/innerHeight*2-1)},_=x=>{x.pointerType!=="mouse"&&(I.x=I.y=0)};for(const x of["pointerdown","pointermove"])p.addEventListener(x,T,{passive:!0});for(const x of["pointerup","pointercancel"])p.addEventListener(x,_,{passive:!0})}if(ge){addEventListener("mousemove",T=>{b.has||(document.body.classList.add("pointer-active"),B.rx=T.clientX,B.ry=T.clientY,he.style.transform=`translate(${B.rx}px,${B.ry}px) translate(-50%,-50%)`),B.mx=T.clientX,B.my=T.clientY,Ci.style.transform=`translate(${T.clientX}px,${T.clientY}px) translate(-50%,-50%)`,I.x=T.clientX/innerWidth*2-1,I.y=T.clientY/innerHeight*2-1,b.target.x=T.clientX,b.target.y=T.clientY,b.has=!0}),document.querySelectorAll("a,button,[data-link]").forEach(T=>{T.addEventListener("mouseenter",()=>he.classList.add("is-hover")),T.addEventListener("mouseleave",()=>he.classList.remove("is-hover"))});const p=l("#cursorLabel");document.addEventListener("pointerover",T=>{const _=T.target instanceof Element?T.target.closest("[data-cursor]"):null;_&&p?(p.textContent=_.dataset.cursor||"View",he.classList.add("has-label")):he.classList.remove("has-label")}),document.addEventListener("mouseleave",()=>{he.classList.remove("has-label","is-hover"),document.body.classList.remove("pointer-active"),b.has=!1})}ge&&document.querySelectorAll("[data-magnetic]").forEach(p=>{p.addEventListener("mousemove",T=>{const _=p.getBoundingClientRect();O.to(p,{x:(T.clientX-_.left-_.width/2)*.4,y:(T.clientY-_.top-_.height/2)*.4,duration:.6,ease:"power3.out"})}),p.addEventListener("mouseleave",()=>O.to(p,{x:0,y:0,duration:.7,ease:"elastic.out(1,0.4)"}))});const t=l("#menu"),e=l("#menuBtn"),i=l("#menuMain"),a=l("#stylePanel"),n=l("#openStyles"),o=l("#stylesBack");let s=!1,c=0,d=0,f=!1,g=[];function r(){for(const p of g)p.onfinish=null,p.cancel();g=[],i.hidden=f,a.hidden=!f,t.classList.remove("switching")}function u(p,T=!0){if(f===p)return;r(),f=p,p||Ht();const _=p?a:i,x=p?i:a;if(_.hidden=_.inert=!1,x.inert=!0,n.setAttribute("aria-expanded",String(p)),t.scrollTop=0,T&&(p?o:n).focus({preventScroll:!0}),j||!T){r();return}const $=p?1:-1;t.classList.add("switching");const le=(Me,Pe,de,gt=0)=>{const v=Me.animate(Pe,{duration:de,delay:gt,fill:"both"});return g.push(v),v};le(x,[{opacity:1,transform:"none",easing:"ease-in-out"},{opacity:.85,transform:`translateX(${1.3*$}%) scale(.981,1.017)`,offset:.34,easing:"ease-in"},{opacity:0,transform:`translateX(${-8*$}%) scale(1.04,.9)`}],355).onfinish=()=>{x.hidden=!0};const ce=(Me,Pe,de)=>le(Me,[{opacity:0,transform:`translateX(${de*$}px) scale(.87,1.08)`,easing:"cubic-bezier(.22,.64,.31,1)"},{opacity:1,transform:`translateX(${-de*.09*$}px) scale(1.038,.954)`,offset:.4,easing:"ease-in-out"},{opacity:1,transform:`translateX(${de*.032*$}px) scale(.984,1.021)`,offset:.62,easing:"ease-in-out"},{opacity:1,transform:`translateX(${-de*.009*$}px) scale(1.005,.995)`,offset:.81,easing:"ease-in-out"},{opacity:1,transform:"none"}],940,Pe);le(_,[{opacity:0},{opacity:1}],180,225),ce(p?l(".styles__intro"):i,215,86),p&&[...l("#styleList").children].forEach((Me,Pe)=>ce(Me,250+Pe*52,108)),g.at(-1).onfinish=r}n.addEventListener("click",()=>u(!0)),o.addEventListener("click",()=>u(!1));const m=()=>{clearTimeout(c),clearTimeout(d),u(!1,!1);const p=l(".menu__orbit g");p.childElementCount||(p.innerHTML=Array.from({length:80},(T,_)=>{const x=_*Math.PI/40;return`<ellipse cx="75" rx="${121+23*Math.sin(x*3)}" ry="${47+26*Math.cos(x*3)}" transform="rotate(${_*4.5}) rotate(${38+23*Math.sin(x*3)} 75 0)"/>`}).join("")),s=!0,t.inert=!1,t.scrollTop=0,re.inert=!0,l("#sectionRail").inert=!0,d=setTimeout(()=>document.documentElement.classList.add("menu-covered"),j?0:540),t.classList.remove("is-closing"),t.classList.add("open"),document.body.classList.add("menu-active"),t.setAttribute("aria-hidden","false"),e.focus({preventScroll:!0}),e.setAttribute("aria-expanded","true"),e.setAttribute("aria-label","Close menu")},y=p=>{if(!s){p?.();return}s=!1,r(),Ht(),clearTimeout(d),document.documentElement.classList.remove("menu-covered"),t.contains(document.activeElement)&&e.focus({preventScroll:!0}),t.inert=!0,re.inert=!1,l("#sectionRail").inert=!1,t.classList.add("is-closing"),e.setAttribute("aria-expanded","false"),e.setAttribute("aria-label","Open menu"),clearTimeout(c),c=window.setTimeout(()=>{t.classList.remove("open","is-closing"),document.body.classList.remove("menu-active"),t.setAttribute("aria-hidden","true"),u(!1,!1),p?.()},j?0:540)};Li=y;const w=p=>p===!0||p===void 0&&!s?m():y();e.addEventListener("click",()=>w()),document.addEventListener("keydown",p=>{if(p.key==="Escape"&&s&&(f?u(!1):y()),p.key!=="Tab"||!s)return;const T=[...t.querySelectorAll("a,button")].filter(_=>!_.closest("[hidden],[inert]")).at(-1);p.shiftKey&&document.activeElement===e?(p.preventDefault(),T?.focus()):!p.shiftKey&&document.activeElement===T&&(p.preventDefault(),e.focus())}),l("#themeToggle").addEventListener("click",()=>en()),document.querySelectorAll("#railList button").forEach(p=>{p.addEventListener("click",()=>Fe(p.dataset.target,{label:p.dataset.label||"",index:p.dataset.index||""}))}),document.querySelectorAll("[data-scroll]").forEach(p=>{p.addEventListener("click",T=>{T.preventDefault();const _=p.getAttribute("href"),x={label:p.dataset.navLabel||"",index:p.dataset.navIndex||""};y(),Fe(_,x)})}),l("#logo").addEventListener("click",p=>{p.preventDefault(),y(),Fe("#home",Ke("#home","Home","01"))}),l("#explore").addEventListener("click",()=>Fe("#about",Ke("#about"))),cn(),dn(),addEventListener("scroll",()=>{fe.tweening||(h.target=window.scrollY)},{passive:!0}),l("#backToTop")?.addEventListener("click",()=>{Fe("#home",Ke("#home","Home","01"))});const F=l("#copyEmail"),P=l("#copyEmailHint");F?.addEventListener("click",async()=>{const p=l("#contactEmail")?.textContent?.trim()||"";if(!p)return;let T=!1;try{await navigator.clipboard.writeText(p),T=!0}catch{const x=document.createElement("textarea");x.value=p,x.setAttribute("readonly",""),x.style.cssText="position:fixed;left:-9999px;opacity:0",document.body.appendChild(x),x.select();try{T=document.execCommand("copy")}catch{}x.remove()}P&&(P.textContent=T?"Copied to clipboard":"Copy failed — select the address"),setTimeout(()=>{P&&(P.textContent="Copy address")},2200)});const z=l("#localTime"),R=l("#heroTime"),ae=()=>{if(!z&&!R)return;const p=(z||R).dataset.timeZone||"Europe/Berlin";let T="--:--";try{const _=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:p,timeZoneName:"short"}).formatToParts(new Date),x=_.find(ce=>ce.type==="hour")?.value||"--",$=_.find(ce=>ce.type==="minute")?.value||"--",le=_.find(ce=>ce.type==="timeZoneName")?.value||"";T=`${x}:${$}${le?` ${le}`:""}`}catch{}z&&(z.textContent=T),R&&(R.textContent=T)};ae(),setInterval(ae,1e3*30)}let Ei=!1,_i=!1,Vt=!1;function Pi(){if(Vt)return;Vt=!0,ct(100);const t=l("#loader");O.to(t,{autoAlpha:0,duration:j?.08:.42,ease:"power3.inOut",onComplete(){t.style.display="none",document.body.classList.remove("is-loading"),vi=!0,document.querySelectorAll("#home .reveal, #home .reveal-text, #home .row-reveal").forEach(i=>i.classList.add("is-visible")),_t(),requestAnimationFrame(()=>_t());const e=l("#heroTitle");e&&setTimeout(()=>e.classList.add("is-mask-off"),j?0:1650)}})}function fn(){const t=l("#loaderCount"),e=l("#loaderBar");l("#loader");const i={v:0};ct(0),O.to(i,{v:100,duration:j?.05:.78,ease:"power2.inOut",onUpdate(){const a=Math.round(i.v);t.textContent=a,e.style.width=a+"%",ct(a)},onComplete(){ct(100),Ei=!0,_i&&Pi()}})}function Ft(t){t||(h.refreshLayout=!0),h.resizePending=!0}function hn(){h.resizePending=!1;const t=innerWidth,e=innerHeight;if(!t||!e)return;const i=t!==h.vw||e!==h.vh;!i&&!h.refreshLayout&&re.offsetHeight===h.height||(h.refreshLayout=!1,gi(),xi(),yi(),ci(),bi(),wi(),ve.lastPos=null,i&&(oi(),b.canvas&&(b.canvas.width=t*b.dpr,b.canvas.height=e*b.dpr),!(!N||document.documentElement.dataset.edition!=="orbit")&&ki(t,e)))}function ki(t,e){Pt=!0,G.aspect=t/e,G.updateProjectionMatrix(),N.setSize(t,e),ze.setSize(t,e)}function Qt(t,e,i){t.setAttribute("aria-label",i.join(" "));const a=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),n=[];for(;a.nextNode();)n.push(a.currentNode);let o=0;for(const s of n){const c=document.createDocumentFragment();for(const d of s.data){if(/\s/.test(d)){c.append(d);continue}const f=document.createElement("span");f.className=e,e==="hchar"&&f.style.setProperty("--ci",o++),f.textContent=d,c.append(f)}s.replaceWith(c)}}function mn(){const t=l("#portfolioTitleText");if(!t)return;let e=0;const i=a=>{if(a.nodeType===Node.TEXT_NODE){const n=document.createDocumentFragment();a.textContent.split(/(\s+)/).forEach(o=>{if(!o)return;if(/^\s+$/.test(o)){n.appendChild(document.createTextNode(o));return}const s=document.createElement("span");s.className="wm";const c=document.createElement("span");c.className="wm__in",c.style.setProperty("--wi",e++),c.textContent=o,s.appendChild(c),n.appendChild(s)}),a.parentNode.replaceChild(n,a)}else a.nodeType===Node.ELEMENT_NODE&&a.tagName!=="BR"&&[...a.childNodes].forEach(i)};[...t.childNodes].forEach(i)}function Kt(t){if(!t||j)return;const e=[...t.querySelectorAll(".hchar")];let i=0,a=0,n=!1,o=0,s=0;const c=()=>{i=0;const r=Math.max(76,Math.min(h.vw,h.vh)*.2),u=n?e.map(m=>m.getBoundingClientRect()):null;e.forEach((m,y)=>{const w=u?.[y],F=w?o-w.left-w.width/2:r,P=w?s-w.top-w.height/2:r,z=me(q(1-Math.hypot(F,P)/r));!z&&!m.classList.contains("is-lifted")||(m.classList.toggle("is-lifted",z>0),m.style.setProperty("--pull",z?z.toFixed(3):""),m.style.setProperty("--tilt",z?(z*F/r).toFixed(3):""))})},d=()=>{i||(i=requestAnimationFrame(c))},f=()=>{n&&(n=!1,d())},g=r=>{r.isPrimary&&(clearTimeout(a),n=!0,o=r.clientX,s=r.clientY,d())};return t.addEventListener("pointerdown",g,{passive:!0}),t.addEventListener("pointermove",g,{passive:!0}),t.addEventListener("pointerup",r=>{r.pointerType!=="mouse"&&(a=setTimeout(f,160))}),t.addEventListener("pointerleave",r=>{r.pointerType!=="touch"&&f()}),t.addEventListener("pointercancel",f),window.addEventListener("blur",f),()=>{clearTimeout(a),cancelAnimationFrame(i),window.removeEventListener("blur",f)}}(async function(){re=l("#scrollContent");const e=await Da();fn(),W=ai("mf-theme")==="light",document.body.classList.toggle("light",W),await ua({content:e,animateTitle:Kt,reduced:j,navigate:a=>Fe(a,Ke(a)),startOrbit(){if(N){ki(innerWidth,innerHeight);return}if(!document.documentElement.classList.contains("no-gl"))try{Ga(),rn()}catch(a){console.warn("Using the static orbit artwork",a),N?.dispose(),N=null,document.documentElement.classList.add("no-gl")}},changed(a){N&&document.documentElement.dataset.edition!=="orbit"&&(N.setSize(1,1,!1),ze.setSize(1,1)),ke(W,!0),a&&(Mi(0),Ft(),j||l("#heroTitle").animate([{opacity:0,transform:"translateY(24px)"},{opacity:1,transform:"none"}],{duration:760,delay:100,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"}))},close:()=>Li?.()}),un(),nn(),on(),ln(),l("#presenceBtn")?.remove(),l("#chatPanel")?.remove(),mn(),Kt(l("#heroTitle")),await Promise.race([document.fonts.ready,new Promise(a=>setTimeout(a,700))]),gi(),xi(),yi(),ci(),bi(),wi(),addEventListener("resize",Ft);const i=window.magnetoDesktop;if(i?.isDesktop){document.body.classList.add("is-desktop");const a=l("#desktopControlBtn");a&&(a.hidden=!1,a.addEventListener("click",()=>i.openAdmin?.()))}requestAnimationFrame(Ti),_i=!0,Ei&&Pi()})();
