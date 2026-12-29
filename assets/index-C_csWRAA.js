const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cinema-BweILvc5.js","./landscape-DsyxC3Py.js","./landscape-DtCD4TZq.css","./cinema-Div6TO_n.css","./helix-D7zvb4eU.js","./helix-DsY9WTPB.css","./index-DSvbMfll.js","./index-EHTbeRee.css","./sumi-70rsqDd-.js","./sumi-Dz0ErUJQ.css"])))=>i.map(i=>d[i]);
import{M as Pt,O as Pi,B as kt,F as zt,S as ge,U as rt,V as ee,W as it,H as at,N as ki,C as Ai,a as W,b as be,A as Fi,c as Ri,R as Bi,d as zi,e as Di,L as Ni,f as $i,g as Oi,h as Hi,i as Ii,j as qi,k as Gi,l as Ui,P as Wi,G as Ge,m as ji,n as Yi,o as Xi,E as Vi,p as Qi,q as Ki,I as Xt,r as Zi,s as Ji,t as ea,u as Vt,v as ta,w as Le,x as lt,y as Qt,z as Kt,D as Zt,J as ia}from"./three--Qxvj23A.js";import{g as N}from"./gsap-SFc2wnMY.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const n of a)if(n.type==="childList")for(const s of n.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&o(s)}).observe(document,{childList:!0,subtree:!0});function i(a){const n={};return a.integrity&&(n.integrity=a.integrity),a.referrerPolicy&&(n.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?n.credentials="include":a.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(a){if(a.ep)return;a.ep=!0;const n=i(a);fetch(a.href,n)}})();const aa="modulepreload",oa=function(t,e){return new URL(t,e).href},Dt={},Ke=function(e,i,o){let a=Promise.resolve();if(i&&i.length>0){const s=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");a=Promise.allSettled(i.map(d=>{if(d=oa(d,o),d in Dt)return;Dt[d]=!0;const p=d.endsWith(".css"),l=p?'[rel="stylesheet"]':"";if(!!o)for(let y=s.length-1;y>=0;y--){const M=s[y];if(M.href===d&&(!p||M.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${l}`))return;const g=document.createElement("link");if(g.rel=p?"stylesheet":aa,p||(g.as="script"),g.crossOrigin="",g.href=d,u&&g.setAttribute("nonce",u),document.head.appendChild(g),p)return new Promise((y,M)=>{g.addEventListener("load",y),g.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${d}`)))})}))}function n(s){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=s,window.dispatchEvent(c),!c.defaultPrevented)throw s}return a.then(s=>{for(const c of s||[])c.status==="rejected"&&n(c.reason);return e().catch(n)})},mt=[["orbit","Orbit","Particle field","星轨"],["helix","Helix","Woven light","光丝"],["index","Index","Paper sculpture","折页"],["cinema","Solstice","Cinema","赤日"],["sumi","Sumi","Ink wash","水墨"]],na=Object.assign({"./editions/cinema.js":()=>Ke(()=>import("./cinema-BweILvc5.js"),__vite__mapDeps([0,1,2,3]),import.meta.url),"./editions/helix.js":()=>Ke(()=>import("./helix-D7zvb4eU.js"),__vite__mapDeps([4,5]),import.meta.url),"./editions/index.js":()=>Ke(()=>import("./index-DSvbMfll.js"),__vite__mapDeps([6,7]),import.meta.url),"./editions/sumi.js":()=>Ke(()=>import("./sumi-70rsqDd-.js"),__vite__mapDeps([8,1,2,9]),import.meta.url)}),sa={orbit:["#010209","#ece7dd"],helix:["#0b0b0b","#f3f2ed"],index:["#f5f3ec","#102dda"],cinema:["#110607","#f2e8d8"],sumi:["#f8ecdc","#151819"]},Ue=document.documentElement,Nt=document.getElementById("editionArt"),ze=document.getElementById("styleList"),ot=document.getElementById("styleStatus");let We,J,De=0;function Jt(t){try{return localStorage.getItem(t)}catch{return null}}function ei(t,e){try{localStorage.setItem(t,e)}catch{}}function ra(t){document.querySelector('meta[name="theme-color"]').content=sa[J||"orbit"][Number(t)],document.getElementById("themeToggle").setAttribute("aria-pressed",String(t))}function ti(){We?.resize?.()}function la(t){return Ue.classList.contains("menu-covered")?!0:J==="orbit"?Ue.classList.contains("no-gl"):(We?.frame?.(t),!0)}function $t(){De++,ze.removeAttribute("aria-busy"),ot.textContent=""}async function ca({reduced:t,startOrbit:e,changed:i,close:o}){const a=document.getElementById("stylePreview"),n=d=>{for(const p of a.children)p.classList.toggle("is-active",p.dataset.style===d)};ze.addEventListener("pointerleave",()=>n(J)),ze.addEventListener("focusout",()=>n(J)),document.getElementById("openStyles").addEventListener("click",()=>n(J));const s=mt.map(([d,p,l,f],g)=>{const y=document.createElement("div");y.dataset.style=d,a.append(y);const M=document.createElement("button");return M.type="button",M.dataset.style=d,M.innerHTML='<span aria-hidden="true" class="swatch">0'+(g+1)+'</span><span class="style-name">'+p+'</span><span class="style-medium">'+l+'</span><span lang="zh-CN">'+f+'</span><i aria-hidden="true"></i>',M.addEventListener("click",()=>c(d,!0)),M.addEventListener("pointerenter",()=>n(d)),M.addEventListener("focus",()=>n(d)),ze.append(M),M});async function c(d,p=!1){const l=++De;if(d===J){o();return}ze.setAttribute("aria-busy","true"),ot.textContent=p?"Loading "+mt.find(f=>f[0]===d)[1]+"…":"";try{const f=d==="orbit"?null:await na["./editions/"+d+".js"]();if(l!==De||(await f?.preload?.(),l!==De))return;if(We?.destroy?.(),We=null,Nt.replaceChildren(),Ue.dataset.edition=d,f?We=f.mount({host:Nt,reduced:t}):e(),J=d,ti(),s.forEach(g=>g.setAttribute("aria-pressed",String(g.dataset.style===J))),document.getElementById("fxBtn").hidden=J!=="orbit"||Ue.classList.contains("no-gl"),p){ei("mf-style",J);const g=new URL(location.href);g.searchParams.set("style",J),history.replaceState(history.state,"",g)}i(p),ot.textContent="",p&&o()}catch(f){if(l!==De)return;console.warn("Unable to display style:",f),(!J||Ue.dataset.edition!==J)&&(J=null,d!=="orbit"&&await c("orbit")),ot.textContent="Style unavailable. Please try again."}finally{l===De&&ze.removeAttribute("aria-busy")}}const u=new URLSearchParams(location.search).get("style")||Jt("mf-style");await c(mt.some(([d])=>d===u)?u:"orbit")}const ii={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class He{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const da=new Pi(-1,1,1,-1,0,1);class ua extends kt{constructor(){super(),this.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new zt([0,2,0,0,2,0],2))}}const fa=new ua;class At{constructor(e){this._mesh=new Pt(fa,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,da)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ha extends He{constructor(e,i){super(),this.textureID=i!==void 0?i:"tDiffuse",e instanceof ge?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=rt.clone(e.uniforms),this.material=new ge({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new At(this.material)}render(e,i,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ot extends He{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,o){const a=e.getContext(),n=e.state;n.buffers.color.setMask(!1),n.buffers.depth.setMask(!1),n.buffers.color.setLocked(!0),n.buffers.depth.setLocked(!0);let s,c;this.inverse?(s=0,c=1):(s=1,c=0),n.buffers.stencil.setTest(!0),n.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),n.buffers.stencil.setFunc(a.ALWAYS,s,4294967295),n.buffers.stencil.setClear(c),n.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),n.buffers.color.setLocked(!1),n.buffers.depth.setLocked(!1),n.buffers.color.setMask(!0),n.buffers.depth.setMask(!0),n.buffers.stencil.setLocked(!1),n.buffers.stencil.setFunc(a.EQUAL,1,4294967295),n.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),n.buffers.stencil.setLocked(!0)}}class ma extends He{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class pa{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const o=e.getSize(new ee);this._width=o.width,this._height=o.height,i=new it(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:at}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ha(ii),this.copyPass.material.blending=ki,this.clock=new Ai}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const i=this.renderer.getRenderTarget();let o=!1;for(let a=0,n=this.passes.length;a<n;a++){const s=this.passes[a];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),s.needsSwap){if(o){const c=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(c.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),u.setFunc(c.EQUAL,1,4294967295)}this.swapBuffers()}Ot!==void 0&&(s instanceof Ot?o=!0:s instanceof ma&&(o=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const o=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(o,a),this.renderTarget2.setSize(o,a);for(let n=0;n<this.passes.length;n++)this.passes[n].setSize(o,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class va extends He{constructor(e,i,o=null,a=null,n=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=o,this.clearColor=a,this.clearAlpha=n,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new W}render(e,i,o){const a=e.autoClear;e.autoClear=!1;let n,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(n=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(n),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=a}}const ga={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new W(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class $e extends He{constructor(e,i,o,a){super(),this.strength=i!==void 0?i:1,this.radius=o,this.threshold=a,this.resolution=e!==void 0?new ee(e.x,e.y):new ee(256,256),this.clearColor=new W(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new it(n,s,{type:at}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const f=new it(n,s,{type:at});f.texture.name="UnrealBloomPass.h"+l,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const g=new it(n,s,{type:at});g.texture.name="UnrealBloomPass.v"+l,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),n=Math.round(n/2),s=Math.round(s/2)}const c=ga;this.highPassUniforms=rt.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ge({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];const u=[3,5,7,9,11];n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(u[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new be(1,1,1),new be(1,1,1),new be(1,1,1),new be(1,1,1),new be(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const p=ii;this.copyUniforms=rt.clone(p.uniforms),this.blendMaterial=new ge({uniforms:this.copyUniforms,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader,blending:Fi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new W,this.oldClearAlpha=1,this.basic=new Ri,this.fsQuad=new At(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,i){let o=Math.round(e/2),a=Math.round(i/2);this.renderTargetBright.setSize(o,a);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(o,a),this.renderTargetsVertical[n].setSize(o,a),this.separableBlurMaterials[n].uniforms.invSize.value=new ee(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2)}render(e,i,o,a,n){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),n&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=o.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let c=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this.fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=c.texture,this.separableBlurMaterials[u].uniforms.direction.value=$e.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[u]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=$e.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[u]),e.clear(),this.fsQuad.render(e),c=this.renderTargetsVertical[u];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=s}getSeperableBlurMaterial(e){const i=[];for(let o=0;o<e;o++)i.push(.39894*Math.exp(-.5*o*o/(e*e))/e);return new ge({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ee(.5,.5)},direction:{value:new ee(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new ge({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}$e.BlurDirectionX=new ee(1,0);$e.BlurDirectionY=new ee(0,1);const ya={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class xa extends He{constructor(){super();const e=ya;this.uniforms=rt.clone(e.uniforms),this.material=new Bi({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new At(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,i,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},zi.getTransfer(this._outputColorSpace)===Di&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ni?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===$i?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Oi?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Hi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ii&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const ba=`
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
`,wa=`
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

  ${ba}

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
`,Ma=`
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
`,Ta=`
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
`,Sa={siteConfig:{brand:"MAGNETO",name:"Aria Voss",role:"Creative Developer",location:"Guangdong, Dongguan",email:"hello@magneto.studio",year:2026},pageContent:{hero:{availability:"Available for select projects — 2026",titleLines:["I craft","immersive","worlds"],description:"Aria Voss is an independent creative developer blending art direction, code & real-time graphics into memorable digital experiences for forward-thinking brands.",meta:["Creative Developer","WebGL · Motion"]},about:{index:"(01) — About",titleLines:["Where design","meets real-time."],lead:"I partner with studios and brands to design and engineer the web's most expressive moments — interfaces that feel alive, sculpted from light, motion and code.",body:"From generative systems to fully-fledged 3D product worlds, every project is treated as a piece of craft: obsessively detailed, performant and built to leave a lasting impression.",stats:[{value:"8+",label:"Years crafting"},{value:"160+",label:"Shipped projects"},{value:"12",label:"Awards & honors"}]},work:{index:"(02) — Selected work",title:"Recent projects"},portfolioSection:{index:"(02.5) — Personal portfolio",titleLines:["Things I build","for myself."],lead:"Side projects, experiments and open-source tools — the playground where new ideas are tested before they reach client work."},contact:{index:"(03) — Contact",pre:"Have an idea worth building?",titleLines:["Let's create","together"]},footer:{builtWith:"Built with WebGL",timeZone:"Europe/Berlin"}},navLinks:[{id:"nav-1",label:"Home",href:"#home",index:"01"},{id:"nav-2",label:"About",href:"#about",index:"02"},{id:"nav-3",label:"Work",href:"#work",index:"03"},{id:"nav-4",label:"Contact",href:"#contact",index:"04"}],socials:[{id:"social-1",label:"Instagram",href:"https://instagram.com/"},{id:"social-2",label:"Twitter / X",href:"https://x.com/"},{id:"social-3",label:"GitHub",href:"https://github.com/"},{id:"social-4",label:"LinkedIn",href:"https://linkedin.com/"}],projects:[{id:"aurora-engine-1",idx:"01",title:"Aurora Engine",cat:"WebGL · Brand",year:"2025",gradient:"linear-gradient(135deg,#6d5bff,#27e0ff)",desc:"A real-time GPU particle engine powering an immersive brand launch — 200k animated points running at 60fps."},{id:"nebula-commerce-2",idx:"02",title:"Nebula Commerce",cat:"E-commerce · 3D",year:"2025",gradient:"linear-gradient(135deg,#ff5ea8,#ffb86c)",desc:"A 3D product configurator for a fashion house, blending WebGL materials with a frictionless checkout flow."},{id:"solas-identity-3",idx:"03",title:"Solas Identity",cat:"Brand · Motion",year:"2024",gradient:"linear-gradient(135deg,#27e0ff,#7c8bff)",desc:"Full motion identity system: generative logo, kinetic type and a living color language across touchpoints."},{id:"form-flux-4",idx:"04",title:"Form & Flux",cat:"Art Direction",year:"2024",gradient:"linear-gradient(135deg,#b388ff,#27e0ff)",desc:"Award-winning art direction for an experimental gallery — sculpting light, motion and code into one piece."},{id:"vectorfield-5",idx:"05",title:"Vectorfield",cat:"Generative · Tool",year:"2023",gradient:"linear-gradient(135deg,#ffd27f,#ff5ea8)",desc:"An open-source generative design tool that turns vector fields into print-ready, ever-shifting artwork."}],portfolio:[{id:"lumina-folio-1",idx:"01",title:"Lumina Folio",role:"Personal Site · WebGL",stack:["Three.js","GSAP","Vite"],year:"2026",gradient:"linear-gradient(135deg,#7c8bff,#27e0ff)",desc:"My living portfolio — a particle planet, smooth-scroll narrative and a custom shader pipeline, all hand-built.",live:"https://example.com/lumina",source:"https://github.com/example/lumina",images:["https://picsum.photos/seed/lumina1/1200/675","https://picsum.photos/seed/lumina2/1200/675","https://picsum.photos/seed/lumina3/1200/675"],overview:"Lumina Folio is my ever-evolving home on the web — a real-time particle planet built from a custom GLSL pipeline, wrapped in a smooth-scroll narrative. Every section is choreographed with GSAP and tuned for 60fps on both desktop and mobile.",highlights:["22k GPU particles driven by a single vertex shader","Lenis-style inertia scroll synced to a WebGL camera rig","Adaptive quality system that scales with device performance"],gallery:[{type:"image",src:"https://picsum.photos/seed/lumina-a/1200/750",alt:"Lumina particle planet hero",caption:"A real-time particle planet driven by a single GLSL vertex shader with 22k particles."},{type:"video",src:"https://player.bilibili.com/player.html?isOutside=true&aid=116568147102441&bvid=BV1r8526uEuS&cid=38313330946&p=1&autoplay=0",alt:"",caption:"Project walkthrough: real-time particle interactions and transitions."},{type:"image",src:"https://picsum.photos/seed/lumina-b/1200/750",alt:"Lumina smooth-scroll narrative",caption:"Sections reveal as you scroll, with the camera and narrative rhythm choreographed by GSAP."}]},{id:"pulse-synth-2",idx:"02",title:"Pulse Synth",role:"Audio-Visual · Toy",stack:["Web Audio","Canvas","TS"],year:"2025",gradient:"linear-gradient(135deg,#ff5ea8,#b388ff)",desc:"A browser synthesizer that paints reactive waveforms — exploring the dialogue between sound and motion.",live:"https://example.com/pulse",source:"https://github.com/example/pulse",images:["https://picsum.photos/seed/pulse1/1200/675","https://picsum.photos/seed/pulse2/1200/675","https://picsum.photos/seed/pulse3/1200/675"],overview:"Pulse Synth turns the browser into a playable instrument. The Web Audio graph feeds a Canvas visualiser where every note blooms into reactive geometry — a study in mapping frequency, amplitude and time onto living visuals.",highlights:["Real-time FFT analysis drives the visual field","Polyphonic synth engine with custom ADSR envelopes","Zero-dependency rendering at a stable 60fps"],gallery:[{type:"image",src:"https://picsum.photos/seed/pulse-a/1200/750",alt:"Pulse waveform visualisation",caption:"Each note blooms into a reactive geometric waveform, mapping frequency and amplitude."}]},{id:"drift-maps-3",idx:"03",title:"Drift Maps",role:"Data Viz · Open Source",stack:["D3","MapboxGL","React"],year:"2025",gradient:"linear-gradient(135deg,#27e0ff,#6df0c8)",desc:"An open-source library for animated geospatial trails, turning raw GPS logs into cinematic flow maps.",live:"https://example.com/drift",source:"https://github.com/example/drift",images:["https://picsum.photos/seed/drift1/1200/675","https://picsum.photos/seed/drift2/1200/675","https://picsum.photos/seed/drift3/1200/675"],overview:"Drift Maps is an open-source toolkit that transforms raw GPS logs into cinematic, animated flow maps. Built on D3 and MapboxGL, it ships ergonomic React bindings and a timeline scrubber for storytelling with movement data.",highlights:["Trail interpolation with eased, time-aware playback","WebGL-accelerated rendering for 100k+ points","Composable React API with a headless core"],gallery:[{type:"image",src:"https://picsum.photos/seed/drift-a/1200/750",alt:"Drift animated trail map",caption:"Transforms raw GPS logs into a cinematic animated trail map."}]},{id:"monogrid-4",idx:"04",title:"Monogrid",role:"Design System · Tooling",stack:["Figma API","Node","CSS"],year:"2024",gradient:"linear-gradient(135deg,#ffd27f,#ff8a5c)",desc:"A token-driven layout system that syncs Figma variables to production CSS with zero hand-off friction.",live:"https://example.com/monogrid",source:"https://github.com/example/monogrid",images:["https://picsum.photos/seed/monogrid1/1200/675","https://picsum.photos/seed/monogrid2/1200/675","https://picsum.photos/seed/monogrid3/1200/675"],overview:"Monogrid closes the gap between design and code. It reads Figma variables through the API and compiles them into production-ready CSS custom properties, so a token change in design lands in the codebase with zero manual hand-off.",highlights:["One-command sync from Figma variables to CSS","Type-safe token output with autocompletion","Drift detection that flags design ↔ code mismatches"],gallery:[{type:"image",src:"https://picsum.photos/seed/mono-a/1200/750",alt:"Monogrid token sync",caption:"Syncs Figma variables into production-ready CSS custom properties with one command."}]},{id:"echoform-5",idx:"05",title:"Echoform",role:"Generative · Experiment",stack:["WebGL","GLSL","Tone.js"],year:"2024",gradient:"linear-gradient(135deg,#b388ff,#27e0ff)",desc:"A generative art series where typography dissolves into fluid fields, rendered live in fragment shaders.",live:"https://example.com/echoform",source:"https://github.com/example/echoform",images:["https://picsum.photos/seed/echoform1/1200/675","https://picsum.photos/seed/echoform2/1200/675","https://picsum.photos/seed/echoform3/1200/675"],overview:"Echoform is a generative art series exploring the moment type becomes fluid. Letterforms are sampled into a distance field and dissolved through fragment shaders driven by audio from Tone.js — each render is a unique, unrepeatable frame.",highlights:["Signed-distance-field text melted in real time","Audio-reactive noise fields via Tone.js","Deterministic seeds for reproducible artworks"],gallery:[{type:"image",src:"https://picsum.photos/seed/echo-a/1200/750",alt:"Echoform typographic fluid",caption:"Typography is sampled into a distance field and dissolved into fluid through a fragment shader."}]}]},Ea={content:Sa},ai=Ea.content,{siteConfig:yo,pageContent:La,navLinks:xo,socials:bo,projects:wo,portfolio:Mo}=ai;async function _a(){return ai}const Ht=[()=>Re(74,t=>{const e=t*3.9,i=Math.round(168*Math.sin(t*.042));return'<path d="M-8 '+e+" C125 "+(e-i)+" 174 "+(e+i)+" 222 "+(e-i*.3)+" S378 "+e+" 424 "+(e-i*.35)+'"/>'}),()=>Re(33,t=>'<circle cx="'+(76+t*7.4)+'" cy="'+(147-65*Math.sin(t*.14))+'" r="'+(36+t*1.65)+'" fill="url(#sphere)" stroke-width=".6"/>'),()=>Re(25,t=>'<path fill="#fffbef" stroke="none" transform="rotate('+t*14.4+' 200 140)" d="M202 84 203 20 226 55 207 95Z"/>'),()=>Re(50,t=>'<rect x="70" y="61" width="260" height="158" rx="56" transform="rotate('+t*3.6+" 200 140) scale("+(1-t*.012)+") translate("+t*3+" "+t*2+')"/>'),()=>Re(15,t=>Re(20,e=>{const i=180*Math.sin(t*.21+e*.25);return'<path transform="translate('+e*22+" "+t*20+") rotate("+i.toFixed(1)+')" stroke-width="3" d="M-7 0H7L3 -4"/>'}))];function Re(t,e){return Array.from({length:t},(i,o)=>e(o)).join("")}const pt=new Map;function oi(t){const e=t%Ht.length;if(!pt.has(e)){const i='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="sphere" cx=".32" cy=".21" r=".78"><stop stop-color="#fff8de"/><stop offset=".35" stop-color="#ff935e"/><stop offset=".75" stop-color="#de3065"/><stop offset="1" stop-color="#280d33"/></radialGradient></defs><rect width="400" height="280" fill="#0c0628" opacity=".29"/><g fill="none" stroke="#fffbea" stroke-width="1.25">'+Ht[e]()+"</g></svg>";pt.set(e,'url("data:image/svg+xml,'+encodeURIComponent(i)+'")')}return pt.get(e)}const r=(t,e=document)=>e.querySelector(t),S=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),_e=t=>{const e=String(t||"");if(e.startsWith("#")||e.startsWith("mailto:")||e.startsWith("/")&&!e.startsWith("//"))return e;try{return new URL(e).protocol==="https:"?e:"#"}catch{return"#"}},je=matchMedia("(max-width:860px)").matches,Fe=matchMedia("(pointer: coarse)").matches||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,ue=!je&&(!Fe||matchMedia("(any-pointer: fine)").matches);document.documentElement.classList.toggle("native-scroll",Fe);document.documentElement.classList.toggle("system-cursor",!ue);const X=matchMedia("(prefers-reduced-motion:reduce)").matches;new URLSearchParams(location.search).has("preview");const ht=Math.min(devicePixelRatio,je?1.25:1.75),G=t=>t<0?0:t>1?1:t,me=t=>t*t*(3-2*t);function Pa(t,e){t&&(t.replaceChildren(),(Array.isArray(e)?e:[]).filter(Boolean).forEach((i,o,a)=>{const n=document.createElement("span");n.className="line reveal-text",n.style.setProperty("--delay",`${.18+o*.08}s`);const s=document.createElement("span");if(o===a.length-1){const c=document.createElement("em");c.textContent=i,s.appendChild(c)}else s.textContent=i;n.appendChild(s),t.appendChild(n)}))}function It(t,e){if(!t)return;t.replaceChildren();const i=(Array.isArray(e)?e:[]).filter(Boolean);i.forEach((o,a)=>{if(a&&t.appendChild(document.createElement("br")),a===i.length-1){const n=document.createElement("em");n.textContent=o,t.appendChild(n)}else t.appendChild(document.createTextNode(o))})}function $(t,e){const i=r(t);i&&(i.textContent=e??"")}function ka(t){const e=r("#aboutStats");e&&(e.replaceChildren(),(Array.isArray(t)?t:[]).forEach(i=>{const o=document.createElement("li"),a=document.createElement("strong"),n=document.createElement("span");a.textContent=i.value||"",n.textContent=i.label||"",o.append(a,n),e.appendChild(o)}))}function Aa(t){const e=r("#contactTitleLine1"),i=r("#contactTitleLine2");if(e&&(e.textContent=t?.[0]||""),i){i.replaceChildren(document.createTextNode(t?.[1]||""));const o=document.createElement("i");o.textContent=" →",i.appendChild(o)}}const ie={items:[],sections:[],activeId:""};function Fa(t){const e=r("#railList");if(!e)return;const i=(Array.isArray(t)?t:[]).filter(a=>{const n=String(a.href||"");return n.startsWith("#")&&document.querySelector(n)});e.replaceChildren(),i.forEach(a=>{const n=document.createElement("li");n.className="rail__item",n.dataset.target=a.href;const s=document.createElement("button");s.type="button",s.dataset.target=a.href,s.dataset.label=a.label||"",s.dataset.index=a.index||"",s.setAttribute("aria-label",`Go to ${a.label}`);const c=document.createElement("span");c.className="rail__name",c.textContent=a.label;const u=document.createElement("i");u.className="rail__dot",s.append(c,u),n.appendChild(s),e.appendChild(n)});const o=r(".rail__count span");o&&(o.textContent=`/ ${String(i.length).padStart(2,"0")}`)}function ni(){ie.progress=r("#scrollProgressBar"),ie.fill=r("#railFill"),ie.current=r("#railCurrent"),ie.sections=[...document.querySelectorAll("[data-bg-section]")].map(t=>({id:t.id,top:t.getBoundingClientRect().top+m.current})),ie.items=[...document.querySelectorAll("#railList .rail__item")],ie.activeId=""}function he(t){if(he.lastPos!==null&&Math.abs(m.current-he.lastPos)<.01)return;he.lastPos=m.current;const{progress:e,fill:i,current:o}=ie;e&&(e.style.transform=`scaleX(${t.toFixed(4)})`),i&&(i.style.transform=`scaleY(${t.toFixed(4)})`);const a=m.current>48;a!==he.scrolled&&(he.scrolled=a,document.body.classList.toggle("is-scrolled",a));const n=m.current>m.vh*1.1;n!==he.pastHero&&(he.pastHero=n,document.body.classList.toggle("is-past-hero",n));const s=m.current+m.vh*.4;let c=ie.sections[0]?.id||"";for(const u of ie.sections)u.top<=s&&(c=u.id);if(c!==ie.activeId){ie.activeId=c,ie.items.forEach(d=>{d.classList.toggle("is-active",d.dataset.target===`#${c}`)});const u=ie.items.findIndex(d=>d.dataset.target===`#${c}`);o&&(o.textContent=String(u>=0?u+1:1).padStart(2,"0"))}}he.lastPos=null;const ct="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let wt=[];function Ra(t){const e=r("#loaderBrand");if(!e)return;e.replaceChildren();let i=0;wt=Array.from(String(t||"MAGNETO")).map((a,n)=>{const s=document.createElement("span"),c=/\s/.test(a);return s.className=`loader__brand-char${c?" is-space is-revealed":""}`,s.textContent=c?a:ct[n*7%ct.length],e.appendChild(s),{actual:a,el:s,rank:c?-1:i++}});const o=document.createElement("span");o.className="loader__brand-mark",o.textContent="®",e.appendChild(o)}function nt(t){const e=wt.filter(o=>o.rank>=0),i=Math.min(e.length,t>0?Math.max(1,Math.floor(t/100*e.length+1e-4)):0);wt.forEach(o=>{if(o.rank<0)return;const a=o.rank<i||t>=100;o.el.classList.toggle("is-revealed",a),o.el.textContent=a?o.actual:ct[Math.floor(Math.random()*ct.length)]})}async function Ba(){const{siteConfig:t,pageContent:e,navLinks:i,socials:o,projects:a,portfolio:n}=await _a(),s=e||La;Ra(t.brand),$("#heroAvailability",s.hero.availability),$("#authorName",t.name),$("#authorRole",t.role),Pa(r("#heroTitle"),s.hero.titleLines),$("#heroDescription",s.hero.description),$("#heroMeta1",s.hero.meta?.[0]),$("#heroMeta2",s.hero.meta?.[1]),$("#heroLocation",t.location),$("#heroRole",t.role),$("#aboutIndex",s.about.index),It(r("#aboutTitleText"),s.about.titleLines),$("#aboutLead",s.about.lead),$("#aboutBody",s.about.body),ka(s.about.stats),$("#workIndex",s.work.index),$("#workTitle",s.work.title),$("#portfolioIndex",s.portfolioSection.index),It(r("#portfolioTitleText"),s.portfolioSection.titleLines),$("#portfolioLead",s.portfolioSection.lead),$("#contactIndex",s.contact.index),$("#contactPre",s.contact.pre),Aa(s.contact.titleLines),$("#footerBuiltWith",s.footer.builtWith),r("#localTime")?.setAttribute("data-time-zone",s.footer.timeZone),r("#heroTime")?.setAttribute("data-time-zone",s.footer.timeZone);const c=r("#logo");if(c){c.replaceChildren(document.createTextNode(t.brand));const l=document.createElement("em");l.textContent="®",c.appendChild(l)}r("#footerName").textContent=`© ${t.year} ${t.name}`,r("#footerLoc").textContent=t.location,$("#contactEmail",t.email),$("#footerWordmark",t.brand);const u=r("#contactMail");u.href=`mailto:${t.email}`,r("#openStyles .menu__nav-index").textContent=String(i.length+1).padStart(2,"0"),r("#menuNav").insertAdjacentHTML("afterbegin",i.map(l=>{const f=_e(l.href),g=f.startsWith("#")?" data-scroll":"",y=S(l.label);return`<a href="${S(f)}"${g} data-link data-nav-label="${y}" data-nav-index="${S(l.index)}">
      <span class="menu__nav-index">${S(l.index)}</span>
      <span class="menu__label" data-label="${y}"><span class="menu__label-base">${y}</span></span>
    </a>`}).join(""));const d=o.map(l=>`<a href="${S(_e(l.href))}" target="_blank" rel="noopener noreferrer" data-link>${S(l.label)}</a>`).join("");r("#menuSocials").innerHTML=d,r("#contactSocials").innerHTML=d,r("#workList").innerHTML=a.map((l,f)=>`<a class="work-row row-reveal" href="#" data-link data-cursor="Open" style="--delay:${(.04+f*.055).toFixed(2)}s" data-grad="${S(l.gradient)}" data-idx="${S(l.idx)}" data-title="${S(l.title)}" data-cat="${S(l.cat)}" data-year="${S(l.year)}" data-desc="${S(l.desc)}">
      <span class="work-row__idx">${S(l.idx)}</span>
      <span class="work-row__title">${S(l.title)}</span>
      <span class="work-row__cat">${S(l.cat)}</span>
      <span class="work-row__year">${S(l.year)}</span>
      <span class="work-row__arrow" aria-hidden="true">↗</span>
    </a>`).join(""),$("#workCount",String(a.length).padStart(2,"0")),document.querySelectorAll("#workList .work-row").forEach((l,f)=>{l.style.setProperty("--plate",oi(f)),l.style.setProperty("--g",l.dataset.grad)});const p=r("#portfolioList");p&&(p.innerHTML=n.map((l,f)=>`<a class="folio-row row-reveal" href="#" data-link data-cursor="View" data-folio="${f}"
        style="--g:${S(l.gradient)};--delay:${(.04+f*.055).toFixed(2)}s"
        data-title="${S(l.title)}" data-role="${S(l.role)}" data-year="${S(l.year)}"
        data-img="${S(_e(l.images?.[0]||""))}" data-grad="${S(l.gradient)}">
        <span class="folio-row__idx">${S(l.idx)}</span>
        <span class="folio-row__main">
          <span class="folio-row__title">${S(l.title)}</span>
          <span class="folio-row__stack">${l.stack.map(g=>`<i>${S(g)}</i>`).join("")}</span>
        </span>
        <span class="folio-row__role">${S(l.role)}</span>
        <span class="folio-row__year">${S(l.year)}</span>
        <span class="folio-row__arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="8 7 17 7 17 16"/></svg>
        </span>
        <span class="folio-row__desc"><span>${S(l.desc)}</span></span>
      </a>`).join(""),za(p,n)),Fa(i)}function za(t,e){const i=r("#folioModal");if(!i)return;const o=r("#folioModalPanel"),a=r("#folioModalOverlay"),n=r("#folioModalClose"),s=r("#folioModalBody"),c=r("#folioModalHero"),u=r("#folioCarouselTrack"),d=r("#folioCarouselDots"),p=r("#folioCarouselPrev"),l=r("#folioCarouselNext"),f=r("#folioModalGallery"),g=r("#folioModalGalleryGrid"),y=r("#folioModalTitle");let M=null,L=null,B=-1;const U=v=>{if(!y)return;y.replaceChildren();const _=String(v||"").trim().split(/\s+/).filter(Boolean);_.forEach((k,V)=>{const Q=document.createElement("span");Q.className="folio-word";const le=document.createElement("span");le.className="folio-word__in",le.style.setProperty("--i",V),le.textContent=k,Q.appendChild(le),y.appendChild(Q),V<_.length-1&&y.appendChild(document.createTextNode(" "))})},h={count:0,index:0,timer:null},w=(v,_)=>{h.count&&(h.index=(v+h.count)%h.count,u.querySelectorAll(".folio-carousel__slide").forEach((k,V)=>k.classList.toggle("is-active",V===h.index)),d.querySelectorAll(".folio-carousel__dot").forEach((k,V)=>k.classList.toggle("active",V===h.index)),_&&A())},P=v=>w(h.index+1,v),F=v=>w(h.index-1,v),te=()=>{h.timer&&(clearInterval(h.timer),h.timer=null)},A=()=>{te(),h.count>1&&(h.timer=setInterval(()=>P(!1),5200))},I=v=>{if(te(),h.index=0,h.count=v?v.length:0,!h.count){c.classList.remove("has-images"),u.innerHTML="",d.innerHTML="";return}c.classList.add("has-images"),u.innerHTML=v.map((_,k)=>`<div class="folio-carousel__slide${k===0?" is-active":""}"><img src="${S(_e(_))}" alt="" loading="lazy" /></div>`).join(""),u.querySelectorAll("img").forEach(_=>{_.addEventListener("error",()=>_.classList.add("is-broken"),{once:!0})}),d.innerHTML=v.map((_,k)=>`<button class="folio-carousel__dot${k===0?" active":""}" data-i="${k}" data-link aria-label="Go to image ${k+1}"></button>`).join(""),A()},Ve=v=>{if(!f||!g)return;g.replaceChildren();const _=Array.isArray(v?.gallery)?v.gallery:[];if(!_.length&&Number.isInteger(v?._index)){const k=document.querySelector(`template[data-gallery="${v._index}"]`);k?.content.querySelector(".folio-figure")&&g.appendChild(k.content.cloneNode(!0))}else _.forEach(k=>{const V=_e(k.src);if(V==="#")return;const Q=document.createElement("figure");if(Q.className=`folio-figure${k.type==="video"?" folio-figure--video":""}`,k.type==="video"){const oe=document.createElement("div");oe.className="folio-video";const ne=document.createElement("iframe");ne.src=V,ne.title=k.alt||v.title||"Project video",ne.loading="lazy",ne.setAttribute("allowfullscreen","true"),ne.setAttribute("referrerpolicy","no-referrer"),oe.appendChild(ne),Q.appendChild(oe)}else{const oe=document.createElement("img");oe.src=V,oe.alt=k.alt||v.title||"Project image",oe.loading="lazy",Q.appendChild(oe)}const le=document.createElement("figcaption");le.textContent=k.caption||"",Q.appendChild(le),g.appendChild(Q)});f.style.display=g.children.length?"":"none"},Rt=v=>{const _=Number.isInteger(v._index)?v._index:e.findIndex(ne=>ne.id===v.id);B=_;const k=r("#folioModalCount");k&&(k.textContent=_>=0?`${String(_+1).padStart(2,"0")} / ${String(e.length).padStart(2,"0")}`:""),r("#folioModalIdx").textContent=v.idx,U(v.title),r("#folioModalCat").textContent=v.role,r("#folioModalHeroMark").textContent=v.title,r("#folioModalOverview").textContent=v.overview||v.desc,r("#folioModalStack").innerHTML=v.stack.map(ne=>`<i>${S(ne)}</i>`).join(""),r("#folioModalHighlights").innerHTML=(v.highlights||[]).map(ne=>`<li>${S(ne)}</li>`).join(""),c.style.setProperty("--g",v.gradient),o.style.setProperty("--g",v.gradient);const V=r("#folioNavPrevTitle"),Q=r("#folioNavNextTitle");_>=0&&e.length&&(V&&(V.textContent=e[(_-1+e.length)%e.length].title),Q&&(Q.textContent=e[(_+1)%e.length].title)),I(v.images),Ve(v);const le=r("#folioModalVisit"),oe=r("#folioModalSource");v.live?(le.href=_e(v.live),le.style.display=""):le.style.display="none",v.source?(oe.href=_e(v.source),oe.style.display=""):oe.style.display="none"},Bt=v=>{if(!e.length)return;const _=(v+e.length)%e.length;s.removeAttribute("data-shown"),clearTimeout(L),L=setTimeout(()=>{Rt({...e[_],_index:_}),s.scrollTop=0,s.offsetWidth,requestAnimationFrame(()=>s.setAttribute("data-shown",""))},X?0:220)},Li=(v,_)=>{M=_||null,i.classList.remove("closing"),Rt(v),s.scrollTop=0,s.removeAttribute("data-shown"),i.classList.add("open"),i.setAttribute("aria-hidden","false"),document.documentElement.classList.add("modal-lock"),clearTimeout(L),L=setTimeout(()=>s.setAttribute("data-shown",""),X?0:170)},Qe=()=>{if(!i.classList.contains("open")||i.classList.contains("closing"))return;i.classList.add("closing"),i.classList.remove("open"),i.setAttribute("aria-hidden","true"),document.documentElement.classList.remove("modal-lock"),s.removeAttribute("data-shown"),te();const v=o;let _=!1;const k=()=>{if(!_&&(_=!0,v.removeEventListener("transitionend",V),i.classList.remove("closing"),I(null),g&&(g.innerHTML=""),M))try{M.focus({preventScroll:!0})}catch{}},V=Q=>{Q.target===v&&Q.propertyName==="transform"&&k()};v.addEventListener("transitionend",V),setTimeout(k,780)};t.querySelectorAll(".folio-row").forEach(v=>{v.addEventListener("click",_=>{_.preventDefault();const k=+v.dataset.folio;Number.isInteger(k)&&e[k]&&Li({...e[k],_index:k},v)})}),a.addEventListener("click",Qe),n.addEventListener("click",Qe),addEventListener("keydown",v=>{i.classList.contains("open")&&(v.key==="Escape"?Qe():v.key==="ArrowLeft"?F(!0):v.key==="ArrowRight"&&P(!0))}),p.addEventListener("click",v=>{v.stopPropagation(),F(!0)}),l.addEventListener("click",v=>{v.stopPropagation(),P(!0)}),r("#folioModalPrev")?.addEventListener("click",()=>{B>=0&&Bt(B-1)}),r("#folioModalNext")?.addEventListener("click",()=>{B>=0&&Bt(B+1)}),d.addEventListener("click",v=>{const _=v.target.closest(".folio-carousel__dot");_&&(v.stopPropagation(),w(+_.dataset.i,!0))}),c.addEventListener("mouseenter",te),c.addEventListener("mouseleave",()=>{i.classList.contains("open")&&A()});const _i=v=>{if(!i.classList.contains("open"))return;if(!s.contains(v.target)){v.preventDefault();return}const _=s.scrollTop<=0,k=s.scrollTop+s.clientHeight>=s.scrollHeight-1;(_&&v.deltaY<0||k&&v.deltaY>0)&&v.preventDefault()};addEventListener("wheel",_i,{passive:!1}),addEventListener("touchmove",v=>{i.classList.contains("open")&&!s.contains(v.target)&&v.preventDefault()},{passive:!1}),i._close=Qe}let D,fe,q,Pe,se,ve=null;const T={},Ye=[],we=[];let Me=null,K=null,ae=null,Te=null,j=null,ye=null,Oe=null,dt=null;const O={x:0,y:0},pe={px:0,py:0,strength:0},Ze=new be;let Ie=0;const E={active:!1,hover:!1,raycaster:new ia,ndc:new ee,lastX:0,lastY:0,velX:0,velY:0,_ax:new be(1,0,0),_ay:new be(0,1,0)},qt=.95,si={planet:je?9e3:22e3,rings:je?6e3:14e3},z={density:.45,brightness:.76,saturation:1.35,hue:.05,starBrightness:.22,bloom:.55,spin:.05,pointerPull:.08,trailLength:16,trailWidth:6,trailGlow:10,trailHue:210,trailFade:.7},Y={hue:24,metal:.72,rough:.16,size:1.2,detail:1,edges:.55,spin:.18};function Da(t,e){const i=new Float32Array(t*3),o=Math.PI*(3-Math.sqrt(5));for(let a=0;a<t;a++){const n=1-a/(t-1)*2,s=Math.sqrt(1-n*n),c=o*a,u=e*(.96+Math.random()*.06);i[a*3]=Math.cos(c)*s*u,i[a*3+1]=n*u,i[a*3+2]=Math.sin(c)*s*u}return i}function ri(){const t=Math.max(1e3,Math.round(si.planet*z.density)),e=1,i=Da(t,e),o=new Float32Array(t*3),a=new Float32Array(t),n=new Float32Array(t),s=new W("#4728c9"),c=new W("#4ed6ff"),u=new W("#ffe1b8");for(let d=0;d<t;d++){const l=(i[d*3+1]/e+1)/2,f=s.clone().lerp(c,Math.pow(l,.8));Math.random()>.955&&f.lerp(u,.55),o[d*3]=f.r,o[d*3+1]=f.g,o[d*3+2]=f.b,a[d]=.4+Math.random()*1.1,n[d]=Math.random()}return di(i,o,a,n,ci(28,.18,1.2,1))}function li(){const t=Math.max(800,Math.round(si.rings*z.density)),e=[[1.32,1.55],[1.62,1.95],[2.02,2.28]],i=new Float32Array(t*3),o=new Float32Array(t*3),a=new Float32Array(t),n=new Float32Array(t),s=new W("#c4ecff"),c=new W("#ffffff"),u=new W("#ffb07a");for(let d=0;d<t;d++){const p=e[Math.floor(Math.random()*e.length)],l=p[0]+Math.random()*(p[1]-p[0]),f=Math.random()*Math.PI*2;i[d*3]=Math.cos(f)*l,i[d*3+1]=(Math.random()-.5)*.04,i[d*3+2]=Math.sin(f)*l;const g=s.clone().lerp(Math.random()>.5?c:u,Math.random()*.5);o[d*3]=g.r,o[d*3+1]=g.g,o[d*3+2]=g.b,a[d]=.3+Math.random()*.8,n[d]=Math.random()}return di(i,o,a,n,ci(20,.04,2))}function Na(){const t=je?1200:2600,e=new Float32Array(t*3),i=new Float32Array(t),o=new Float32Array(t);for(let s=0;s<t;s++){const c=9+Math.random()*18,u=Math.random()*Math.PI*2,d=Math.acos(2*Math.random()-1);e[s*3]=c*Math.sin(d)*Math.cos(u),e[s*3+1]=c*Math.cos(d),e[s*3+2]=c*Math.sin(d)*Math.sin(u),i[s]=.4+Math.random()*1.4,o[s]=Math.random()}const a=new kt;a.setAttribute("position",new Le(e,3)),a.setAttribute("aScale",new Le(i,1)),a.setAttribute("aRandom",new Le(o,1));const n=new ge({vertexShader:Ca,fragmentShader:Ta,uniforms:{uTime:{value:0},uSize:{value:14},uPixelRatio:{value:ht},uTheme:{value:0},uReveal:{value:1},uBrightness:{value:z.starBrightness}},transparent:!0,depthWrite:!1,depthTest:!1,blending:Kt,blendEquation:Qt,blendSrc:lt,blendDst:lt});return Ye.push(n),Me=n,new Zt(a,n)}function ci(t,e=.18,i=1.2,o=0){return{uTime:{value:0},uSize:{value:t},uScale:{value:1},uPixelRatio:{value:ht},uNoiseAmp:{value:e},uNoiseFreq:{value:i},uTheme:{value:0},uFaceCull:{value:o},uFade:{value:1},uBrightness:{value:z.brightness},uSaturation:{value:z.saturation},uHue:{value:z.hue},uPointer:{value:new ee(0,0)},uPointerStrength:{value:0},uPointerRadius:{value:.42},uPointerPull:{value:z.pointerPull},uAspect:{value:innerWidth/innerHeight}}}function di(t,e,i,o,a){const n=new kt;n.setAttribute("position",new Le(t,3)),n.setAttribute("aColor",new Le(e,3)),n.setAttribute("aScale",new Le(i,1)),n.setAttribute("aRandom",new Le(o,1));const s=new ge({vertexShader:wa,fragmentShader:Ma,uniforms:a,transparent:!0,depthWrite:!1,depthTest:!0,blending:Kt,blendEquation:Qt,blendSrc:lt,blendDst:lt});return Ye.push(s),we.push(s),new Zt(n,s)}function $a(){const t=new Ge,e=Math.max(0,Math.round(Y.detail)),i=new Xt(1,e),o=new W().setHSL(Y.hue/360,.7,.55),a=new Zi({color:o,metalness:Y.metal,roughness:Y.rough,flatShading:!0,clearcoat:1,clearcoatRoughness:.14,iridescence:.55,iridescenceIOR:1.3,envMapIntensity:1.25,transparent:!0,opacity:0});j=new Pt(i,a);const n=new W().setHSL((Y.hue+30)%360/360,.9,.7),s=new Ji({color:n,transparent:!0,opacity:0});return ye=new ea(new Vt(i),s),t.add(j,ye),t.scale.setScalar(Y.size),Oe=new ta(16777215,0,12),Oe.position.set(2.4,2,3),t}function ui(){j&&(j.material.color.setHSL(Y.hue/360,.68,.56),j.material.metalness=Y.metal,j.material.roughness=Y.rough,ye.material.color.setHSL((Y.hue+28)%360/360,.9,.7),Te&&Te.scale.setScalar(Y.size))}function Oa(){try{const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,256);i.addColorStop(0,"#fff8ee"),i.addColorStop(.38,"#f0c39b"),i.addColorStop(.58,"#7b4a34"),i.addColorStop(1,"#090a1c"),e.fillStyle=i,e.fillRect(0,0,512,256);const o=e.createRadialGradient(365,76,4,365,76,118);o.addColorStop(0,"rgba(255,255,255,.98)"),o.addColorStop(.32,"rgba(255,196,138,.7)"),o.addColorStop(1,"rgba(255,190,130,0)"),e.fillStyle=o,e.fillRect(0,0,512,256);const a=e.createRadialGradient(90,206,4,90,206,150);a.addColorStop(0,"rgba(112,142,255,.55)"),a.addColorStop(1,"rgba(112,142,255,0)"),e.fillStyle=a,e.fillRect(0,0,512,256);const n=new Xi(t);n.mapping=Vi,n.colorSpace=Qi;const s=new Ki(D);s.compileEquirectangularShader(),fe.environment=s.fromEquirectangular(n).texture,n.dispose(),s.dispose()}catch(t){console.warn("[env] studio map skipped:",t.message)}}function Gt(){if(!j)return;const t=Math.max(0,Math.round(Y.detail)),e=new Xt(1,t);j.geometry.dispose(),j.geometry=e,ye.geometry.dispose(),ye.geometry=new Vt(e),ui()}const Ha=`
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
`;function Ia(){const t=new ge({vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 1.0, 1.0);
      }
    `,fragmentShader:Ha,uniforms:{uTime:{value:0},uTheme:{value:0},uAspect:{value:innerWidth/innerHeight},uPointer:{value:new ee(0,0)},uDark:{value:new W("#000104")},uPaperLow:{value:new W("#e5e1d9")},uPaperHigh:{value:new W("#f2efea")},uInk:{value:new W("#5e5a52")}},depthTest:!1,depthWrite:!1,transparent:!1}),e=new Pt(new Yi(2,2),t);e.frustumCulled=!1,e.renderOrder=-1e3,fe.add(e),ve=e}function qa(){const t=r("#webgl");D=new qi({canvas:t,antialias:!1,alpha:!1,depth:!1}),D.setDrawingBufferSize(innerWidth,innerHeight,ht),t.style.width=innerWidth+"px",t.style.height=innerHeight+"px",D.setClearColor("#000104",1),D.toneMapping=Gi,fe=new Ui,Ia(),Oa(),q=new Wi(45,innerWidth/innerHeight,.1,100),q.position.set(0,0,4.8),T.universe=new Ge,T.drift=new Ge,T.tilt=new Ge,T.spin=new Ge,T.tilt.rotation.z=.42,T.tilt.rotation.x=.15,K=ri(),ae=li(),T.spin.add(K,ae),Te=$a(),T.spin.add(Te),T.tilt.add(T.spin),T.drift.add(T.tilt),T.universe.add(T.drift),fe.add(T.universe),Oe&&fe.add(Oe),dt=new ji(12570879,0),fe.add(dt),T.stars=Na(),fe.add(T.stars),Pe=new pa(D),fe.background=ve.material.uniforms.uDark.value;const e=new va(fe,q);e.clear=!1,Pe.addPass(e),se=new $e(new ee(innerWidth,innerHeight),z.bloom,.2,.7);for(const o of[se.renderTargetBright,...se.renderTargetsHorizontal,...se.renderTargetsVertical])o.depthBuffer=!1;Pe.addPass(se);const i=new xa;i.needsSwap=!1,Pe.addPass(i),D&&typeof D.compile=="function"&&D.compile(fe,q)}const ke=[{x:1.5,y:.05,z:0,s:1.05},{x:-1.7,y:-.15,z:-.6,s:.85},{x:1.6,y:.25,z:-.9,s:.78},{x:0,y:0,z:.3,s:1.2}];function Ga(t){const e=t*(ke.length-1),i=Math.min(Math.floor(e),ke.length-2),o=e-i,a=ke[i],n=ke[i+1],s=o*o*(3-2*o),c=(u,d)=>u+(d-u)*s;return{x:c(a.x,n.x),y:c(a.y,n.y),z:c(a.z,n.z),s:c(a.s,n.s)}}const m={current:0,target:0,max:0,vh:innerHeight,vw:innerWidth,dirty:!0};let re,Mt=[],fi=!1,Ct=!1;const Ae={items:[]},ce={busy:!1,tween:null,tweening:!1},Be={x:0,y:0},C={head:null,list:null,headTop:0,listTop:0,headLive:!1,listLive:!1,enterStart:0,enterEnd:1,lastP:-1,opened:!1,done:!1};let Ee=1;const b={stage:null,scene:null,about:null,hero:null,start:0,end:0,p:-1},xe={x:0,y:0},ut=[];function Ua(){if(ut.length||!b.scene)return;const t=b.scene.querySelectorAll(".aurora__blob"),e=[{amp:14,sp:.0045},{amp:16,sp:.005},{amp:18,sp:.003},{amp:12,sp:.004}];t.forEach((i,o)=>{const a=e[o%e.length];ut.push({el:i,x:0,y:0,s:1,tx:ft(a.amp),ty:ft(a.amp),ts:.85+Math.random()*.5,sp:a.sp,amp:a.amp})})}function ft(t){return(Math.random()*2-1)*t}function Wa(){if(ut.length)for(const t of ut)t.x+=(t.tx-t.x)*t.sp,t.y+=(t.ty-t.y)*t.sp,t.s+=(t.ts-t.s)*t.sp*.7,Math.hypot(t.tx-t.x,t.ty-t.y)<.6&&(t.tx=ft(t.amp),t.ty=ft(t.amp),t.ts=.85+Math.random()*.5),t.el.style.transform=`translate(${t.x.toFixed(2)}vmax, ${t.y.toFixed(2)}vmax) scale(${t.s.toFixed(3)})`}function hi(){const t=re.offsetHeight;if(m.vh=innerHeight,m.vw=innerWidth,m.height=t,m.max=Math.max(t-m.vh,1),m.dirty=!0,Fe?m.current=m.target=window.scrollY:document.body.style.height!==t+"px"&&(document.body.style.height=t+"px"),!m.observing&&(m.observing=!0,"ResizeObserver"in window&&new ResizeObserver(()=>{re.offsetHeight!==m.height&&_t()}).observe(re),"IntersectionObserver"in window)){const e=new IntersectionObserver(i=>{for(const{target:o,isIntersecting:a}of i)o.classList.toggle("is-offscreen",!a)},{rootMargin:"80px"});re.querySelectorAll(".hero, .ticker").forEach(i=>e.observe(i))}}function mi(){if(b.stage=b.stage||r("#bgStage"),b.scene=b.scene||r("#bgScene"),b.about=b.about||r("#about"),b.hero=b.hero||r("#home"),!b.about)return;const t=b.about.getBoundingClientRect().top+m.current;b.start=t-m.vh*.55,b.end=t-m.vh*.05}function pi(){Mt=[...document.querySelectorAll(".reveal,.reveal-text,.row-reveal")].map(t=>{const e=t.getBoundingClientRect();return{el:t,top:e.top+m.current,shown:t.classList.contains("is-visible")}}),Ct=Mt.every(t=>t.shown)}function Tt(){if(!fi||Ct)return;const t=m.current+m.vh*.86;let e=!0;for(const i of Mt)!i.shown&&i.top<t&&(i.el.classList.add("is-visible"),i.shown=!0),i.shown||(e=!1);e&&(Ct=!0)}function vt(t){!D||b.opacity===t||(b.opacity=t,D.domElement.style.opacity=t)}function ja(){if(!b.stage)return;if(!H&&Ce){vt("1");return}if(H){b.p!==-2&&(b.p=-2,b.hero&&(b.hero.style.opacity="",b.hero.style.pointerEvents=""));const n=Math.min(1,Math.max(.02,Z.t));vt(n.toFixed(3));return}const t=Math.max(b.end-b.start,1);let e=(m.current-b.start)/t;e=Math.max(0,Math.min(1,e));const i=e*e*e*(e*(e*6-15)+10),a=Z.t>.01?1:1-i*.96;if((Math.abs(i-b.p)>5e-4||i!==b.p&&(i===0||i===1||b.p===1)||Math.abs(a-(b.canvasOp??-1))>.001)&&(b.p=i,b.canvasOp=a,b.stage.style.setProperty("--p",i.toFixed(4)),vt(a.toFixed(3)),b.hero)){const n=Math.max(0,1-i*1.25);b.hero.style.opacity=n.toFixed(3),b.hero.style.pointerEvents=i>.6?"none":""}}function vi(){if(Ae.lastPos=null,X||!re){Ae.items=[];return}const t=m.vw>860;Ae.items=[...re.querySelectorAll(".section, .ticker, .footer")].map(e=>{const i=e.getBoundingClientRect(),o=e.classList.contains("ticker"),a=t?o?e:e.querySelector(":scope > .shell"):null,n=e.querySelector(".section__head");return{layer:a,heading:n,ticker:o,top:i.top+m.current,height:i.height,ep:-1,xp:-1}}).filter(e=>e.layer||e.heading)}function Ya(){if(!Ae.items.length||Ae.lastPos===m.current)return;Ae.lastPos=m.current;const t=m.vh;for(const e of Ae.items){const i=e.top-m.current,o=Math.max(1,Math.min(e.height*.9,t*.55)),a=me(G((t-i)/o));if(Math.abs(a-e.ep)>.0015&&(e.ep=a,e.layer?.style.setProperty("--ep",a.toFixed(3)),e.heading?.style.setProperty("--heading-progress",a.toFixed(3))),!e.layer||e.ticker)continue;const n=me(G((t*.9-(i+e.height))/(t*.7)));Math.abs(n-e.xp)>.0015&&(e.xp=n,e.layer.style.setProperty("--xp",n.toFixed(3)))}}function gi(){C.head=document.querySelector(".portfolio"),C.list=document.querySelector(".portfolio__list"),C.head&&(C.headTop=C.head.getBoundingClientRect().top+m.current,C.listTop=C.list?C.list.getBoundingClientRect().top+m.current:C.headTop+m.vh*.4,C.enterStart=C.headTop-m.vh*.95,C.enterEnd=C.headTop-m.vh*.4,C.opened&&C.head.classList.add("is-open"))}function Xa(){if(X||!C.head||C.done)return;const t=m.current+m.vh*.86;if(!C.headLive&&C.headTop<t&&(C.headLive=!0,C.head.classList.add("is-live")),!C.listLive&&C.list&&C.listTop<m.current+m.vh*.9&&(C.listLive=!0,C.list.classList.add("is-live")),!C.opened){const e=Math.max(C.enterEnd-C.enterStart,1),i=me(G((m.current-C.enterStart)/e));(Math.abs(i-C.lastP)>8e-4||C.lastP<0)&&(C.lastP=i,C.head.style.setProperty("--pfx",i.toFixed(4))),i>=.999&&(C.opened=!0,C.head.classList.add("is-open"),C.head.style.removeProperty("--pfx"))}C.headLive&&C.listLive&&C.opened&&(C.done=!0)}function Va(t){if(!t||!t.startsWith("#"))return null;const e=document.querySelector(t);if(!e)return null;const i=e.getBoundingClientRect();return Math.min(Math.max(0,i.top+(Fe?window.scrollY:m.current)),m.max)}function yi(t){ce.tweening=!1,m.dirty=!0,m.current=t,m.target=t,Fe||(re.style.transform=`translate3d(0,${-t}px,0)`),window.scrollTo(0,t)}function Ut(t,e=1.05,i="power4.inOut"){ce.tween&&ce.tween.kill(),ce.tweening=!0;const o={y:m.current};ce.tween=N.to(o,{y:t,duration:e,ease:i,onUpdate(){m.target=o.y,window.scrollTo(0,o.y)},onComplete(){ce.tween=null,ce.tweening=!1,m.target=Math.min(window.scrollY,m.max)}})}function Ne(t,e={}){const i=Va(t);if(i===null)return;if(X){yi(i);return}if(ce.busy)return;const o=r("#pageTransition");if(!o){Ut(i);return}ce.busy=!0;const a=[...o.querySelectorAll(".page-transition__cols i")],n=o.querySelector(".page-transition__caption"),s=r("#pageTransitionIdx"),c=r("#pageTransitionLabel");s&&(s.textContent=e.index||""),c&&(c.textContent=e.label||""),N.killTweensOf([a,n]),N.set(o,{autoAlpha:1}),N.set(a,{scaleY:0,transformOrigin:"50% 100%"}),N.set(n,{autoAlpha:0,y:26,filter:"blur(10px)"}),N.timeline({defaults:{ease:"power4.inOut"},onComplete(){ce.busy=!1,N.set(o,{autoAlpha:0})}}).to(a,{scaleY:1,duration:.62,stagger:.045}).to(n,{autoAlpha:1,y:0,filter:"blur(0px)",duration:.4,ease:"power3.out"},.34).add(()=>Ut(i,1.05,"power4.inOut"),.5).to(n,{autoAlpha:0,y:-20,filter:"blur(8px)",duration:.32,ease:"power2.in"},1.12).to(a,{scaleY:0,transformOrigin:"50% 0%",duration:.7,stagger:{each:.04,from:"end"}},1.2)}function st(t,e="",i=""){const o=document.querySelector(`#menuNav a[href="${t}"]`);return{label:o?.dataset.navLabel||e,index:o?.dataset.navIndex||i}}let gt=performance.now(),yt=-1,Je=null,et=0,St=!0;function xi(t){if(requestAnimationFrame(xi),document.hidden){gt=t;return}m.resizePending&&uo();const e=Math.max(0,t-gt),i=Math.min(e/1e3,.05),o=Math.min(e/1e3,.25);gt=t,Ie+=i;const a=Math.max(0,Math.min(m.target,m.max)),n=m.dirty||a!==m.current;n&&(m.dirty=!1,Fe?m.current=a:(m.current+=(a-m.current)*(X?1:1-Math.exp(-o*8.4)),Math.abs(a-m.current)<.05&&(m.current=a),re.style.transform=`translate3d(0,${-m.current}px,0)`));const s=G(m.current/m.max);if(n&&(Tt(),Ya(),Xa(),he(s),b.about)){const p=Math.max(b.end-b.start,1);Ee=1-me(G((m.current-b.start)/p))}if((n||b.light!==H||b.t!==Z.t||b.pending!==Ce)&&(b.light=H,b.t=Z.t,b.pending=Ce,ja()),ue&&x.has&&((R.rx!==R.mx||R.ry!==R.my)&&(R.rx+=(R.mx-R.rx)*.18,R.ry+=(R.my-R.ry)*.18,Math.abs(R.mx-R.rx)<.01&&(R.rx=R.mx),Math.abs(R.my-R.ry)<.01&&(R.ry=R.my),de.style.transform=`translate(${R.rx}px,${R.ry}px) translate(-50%,-50%)`),document.documentElement.dataset.edition==="orbit"&&ao()),la({time:Ie,dt:i,x:O.x,y:O.y,scroll:m.current,progress:s,fade:Ee,light:H})){yt=-1,Je=null;return}if(b.scene&&b.p>.001&&!H&&(Ua(),Wa(),ue)){const p=O.x*26,l=O.y*18;(Math.abs(p-xe.x)>.005||Math.abs(l-xe.y)>.005)&&(xe.x+=(p-xe.x)*.05,xe.y+=(l-xe.y)*.05,b.scene.style.setProperty("--mx",xe.x.toFixed(2)+"px"),b.scene.style.setProperty("--my",xe.y.toFixed(2)+"px"))}if(!D)return;if(b.scene&&b.p===1&&!H&&!Ce&&Z.t===0){if(Je??=t,t-Je>1200){et+=i;return}}else Je=null;yt!==Ee&&(Xe(Z.t,Ee),yt=Ee),ve.visible=ve.material.uniforms.uTheme.value!==0,K.visible=K.material.uniforms.uFade.value!==0,ae.visible=ae.material.uniforms.uFade.value!==0,T.stars.visible=Me.uniforms.uReveal.value!==0;const c=Z.t===1&&!j.visible&&!ye.visible&&!K.visible&&!ae.visible&&!T.stars.visible;if(se.enabled=se.strength>0&&!(c&&se.threshold>=.92-Number.EPSILON),Me&&T.stars&&T.stars.visible&&(Me.uniforms.uTime.value=Ie),K&&K.visible||ae&&ae.visible)for(const p of we)p.uniforms.uTime.value=Ie;if(Be.x+=(O.x-Be.x)*.035,Be.y+=(O.y-Be.y)*.035,ve&&ve.visible){const p=ve.material.uniforms;p.uTime.value=Ie,p.uAspect.value=q.aspect,p.uPointer.value.set(Be.x,Be.y)}if(T.spin.rotation.y+=(i+et)*z.spin,T.stars.rotation.y+=(i+et)*.005,et=0,j&&j.visible&&!E.active){E.velX*=qt,E.velY*=qt,Math.abs(E.velX)<1e-5&&(E.velX=0),Math.abs(E.velY)<1e-5&&(E.velY=0);const p=i*Y.spin,l=Math.min(1,(Math.abs(E.velX)+Math.abs(E.velY))/.01);Te.rotateOnWorldAxis(E._ay,E.velY+p*(1-l)),Te.rotateOnWorldAxis(E._ax,E.velX+p*.35*(1-l))}const u=Ga(s);if(q.aspect<=1){const p=q.position.z-u.z,l=p/q.projectionMatrix.elements[5],f=l*q.aspect,g=Math.max(.24,Math.min(.415,(m.vh-180)/1750)),y=Math.min(f*.75,l*g);u.x*=.35*f/ke[0].x,u.y+=-.19*l-ke[0].y,u.s*=y/Math.hypot(1,y/p)/ke[0].s}const d=St||X?1:1-Math.exp(-i*3.71);if(St=!1,T.drift.position.x+=(u.x-T.drift.position.x)*d,T.drift.position.y+=(u.y-T.drift.position.y)*d,T.drift.position.z+=(u.z-T.drift.position.z)*d,T.drift.scale.x+=(u.s-T.drift.scale.x)*d,T.drift.scale.y=T.drift.scale.z=T.drift.scale.x,q.position.x+=(O.x*.55-q.position.x)*.04,q.position.y+=(-O.y*.4-q.position.y)*.04,q.lookAt(0,0,0),T.universe.rotation.y+=(O.x*.12-T.universe.rotation.y)*.04,T.universe.rotation.x+=(O.y*.08-T.universe.rotation.x)*.04,ue&&K.visible){K.getWorldPosition(Ze),Ze.project(q);const p=q.aspect,l=-O.y,f=(O.x-Ze.x)*p,g=l-Ze.y,y=Math.hypot(f,g),M=.55*T.drift.scale.x,L=Math.max(0,1-y/M);pe.strength+=(L-pe.strength)*.08,pe.px+=(O.x-pe.px)*.12,pe.py+=(l-pe.py)*.12;for(const B of we)B.uniforms.uPointer.value.set(pe.px,pe.py),B.uniforms.uPointerStrength.value=pe.strength,B.uniforms.uAspect.value=p}Pe.render(i)}const Wt={dark:new W("#000104"),light:new W("#ece7dd")},Z={t:0};let H=!1,Et=null,Ce=!1,tt=null;function xt(){if(!D)return;const t=Z.t,e=Ft(t),i=Wt.dark.clone().lerp(Wt.light,e);D.setClearColor(i,1),bi(e),Ye.forEach(o=>o.uniforms.uTheme.value=t),Xe(t),Ce&&!H&&e<=.045&&(Ce=!1,document.body.classList.remove("light"))}function Se(t,e=!1,i=0){if(H=t,ra(t),Ce=!1,t?document.body.classList.add("light"):i>0&&!e?Ce=!0:document.body.classList.remove("light"),ei("mf-theme",t?"light":"dark"),Et&&Et(),tt&&tt.kill(),e){Z.t=t?1:0,xt();return}tt=N.to(Z,{t:t?1:0,duration:t?1.35:1.9,ease:t?"power3.inOut":"none",onUpdate:xt,onComplete(){tt=null,xt()}})}function Ft(t){if(H)return Math.pow(me(G(t)),1.35);const e=1-G(t),i=1-me(G(e/.4));return Math.pow(i,2.2)}function Qa(t){const e=1-G(t),i=me(G((e-.36)/.64));return Math.pow(i,2.6)}function Ka(t){const e=1-G(t),i=me(G((e-.32)/.68));return Math.pow(i,2.2)}function Xe(t,e=Ee){Ee=e;const i=Ft(t);ve&&(ve.material.uniforms.uTheme.value=i);const o=H?0:Qa(t),a=(H?Math.pow(1-G(t),1.8):o)*e;we.forEach(u=>{u.uniforms.uFade&&(u.uniforms.uFade.value=a)});const n=me(G((1-G(t)-.36)/.64)),s=H?1:.93+.07*n;K&&K.scale.setScalar(s),ae&&ae.scale.setScalar(s),Me&&(Me.uniforms.uReveal.value=H?Math.pow(1-G(t),2):Ka(t));const c=H?G(t)*e:Math.pow(1-me(G((1-G(t))/.34)),1.8)*e;j&&(j.material.opacity=c,j.visible=c>.001),ye&&(ye.material.opacity=c*Y.edges,ye.visible=c>.001),Oe&&(Oe.intensity=c*2.2),dt&&(dt.intensity=c*.9)}let qe=!1;function Za(){const t=!H;if(qe)return;if(X){Se(t,!0);return}if(!D||document.documentElement.dataset.edition!=="orbit"){if(!document.startViewTransition){Se(t,!0);return}qe=!0,document.startViewTransition(()=>Se(t,!0)).finished.finally(()=>{qe=!1});return}const e=r("#themeSweep");if(!e){Se(t);return}qe=!0;const i=1.05;e.style.setProperty("--sweep-dur",`${i}s`),e.classList.toggle("theme-sweep--to-light",t),e.classList.toggle("theme-sweep--to-dark",!t),e.classList.remove("active"),e.offsetWidth,e.classList.add("active"),t?setTimeout(()=>Se(!0),i*1e3*.42):Se(!1,!1,i*1e3*.42),setTimeout(()=>{e.classList.remove("active"),qe=!1},i*1e3+60)}function bt(){we.forEach(t=>{t.uniforms.uBrightness.value=z.brightness,t.uniforms.uSaturation.value=z.saturation,t.uniforms.uHue.value=z.hue,t.uniforms.uPointerPull.value=z.pointerPull}),Me&&(Me.uniforms.uBrightness.value=z.starBrightness),bi(Ft(Z.t))}function bi(t=Z.t){se&&(se.strength=Math.max(0,z.bloom-t*.3),se.radius=.2+t*.08,se.threshold=.7+t*.22)}function jt(){K&&(T.spin.remove(K,ae),[K,ae].forEach(t=>{t.geometry.dispose();const e=Ye.indexOf(t.material);e>-1&&Ye.splice(e,1);const i=we.indexOf(t.material);i>-1&&we.splice(i,1),t.material.dispose()}),K=ri(),ae=li(),T.spin.add(K,ae),we.forEach(t=>t.uniforms.uTheme.value=Z.t),Xe(Z.t))}const Ja=[{key:"density",label:"Density",min:.2,max:2,step:.05,fmt:t=>`${Math.round(t*100)}%`,rebuild:!0},{key:"brightness",label:"Brightness",min:.3,max:2.2,step:.05,fmt:t=>t.toFixed(2)},{key:"saturation",label:"Saturation",min:0,max:2,step:.05,fmt:t=>t.toFixed(2)},{key:"hue",label:"Hue shift",min:0,max:1,step:.01,fmt:t=>`${Math.round(t*360)}°`},{key:"starBrightness",label:"Stars",min:0,max:2,step:.05,fmt:t=>t.toFixed(2)},{key:"bloom",label:"Glow",min:0,max:1.8,step:.05,fmt:t=>t.toFixed(2),apply:!0},{key:"spin",label:"Spin",min:0,max:.25,step:.005,fmt:t=>t.toFixed(3)},{key:"pointerPull",label:"Cursor pull",min:0,max:.4,step:.01,fmt:t=>t.toFixed(2)},{key:"trailLength",label:"Trail length",min:4,max:40,step:1,fmt:t=>`${Math.round(t)}`,trail:!0},{key:"trailWidth",label:"Trail width",min:1,max:20,step:.5,fmt:t=>t.toFixed(1)},{key:"trailGlow",label:"Trail glow",min:0,max:30,step:1,fmt:t=>`${Math.round(t)}`},{key:"trailHue",label:"Trail color",min:0,max:360,step:1,fmt:t=>`${Math.round(t)}°`},{key:"trailFade",label:"Trail fade",min:0,max:1,step:.05,fmt:t=>t.toFixed(2)}],eo=[{key:"hue",label:"Hue",min:0,max:360,step:1,fmt:t=>`${Math.round(t)}°`},{key:"metal",label:"Metalness",min:0,max:1,step:.01,fmt:t=>t.toFixed(2)},{key:"rough",label:"Roughness",min:0,max:1,step:.01,fmt:t=>t.toFixed(2)},{key:"size",label:"Size",min:.6,max:1.8,step:.05,fmt:t=>t.toFixed(2)},{key:"detail",label:"Detail",min:0,max:5,step:1,fmt:t=>`${Math.round(t)}`,rebuild:!0},{key:"edges",label:"Edge glow",min:0,max:1,step:.05,fmt:t=>t.toFixed(2)},{key:"spin",label:"Spin",min:0,max:1,step:.02,fmt:t=>t.toFixed(2)}];function to(){const t=r("#fxPanel"),e=r("#fxBtn"),i=r("#fxBody");if(!t||!e||!i)return;const o=t.querySelector(".fx-panel__title"),a=t.querySelector(".fx-panel__title-cn"),n=t.querySelector(".fx-panel__sub"),s={...z},c={...Y};let u=null;function d(){const l=H,f=l?eo:Ja,g=l?Y:z;o&&o.childNodes[0]&&(o.childNodes[0].textContent=l?"Polyhedron":"Particles"),a&&(a.textContent=l?"Polyhedron controls":"Particle controls"),n&&(n.textContent=l?"Shape the day form":"Fine-tune the scene"),i.innerHTML=f.map(y=>`
      <label class="fx-row" data-key="${y.key}">
        <span class="fx-row__label">${y.label}</span>
        <input type="range" class="fx-range" min="${y.min}" max="${y.max}" step="${y.step}" value="${g[y.key]}" />
        <span class="fx-row__val">${y.fmt(g[y.key])}</span>
      </label>`).join("")+`
      <button class="fx-reset" id="fxReset">Reset</button>`,i.querySelectorAll(".fx-row").forEach(y=>{const M=f.find(U=>U.key===y.dataset.key),L=y.querySelector(".fx-range"),B=y.querySelector(".fx-row__val");L.addEventListener("input",()=>{const U=parseFloat(L.value);g[M.key]=U,B.textContent=M.fmt(U),l?M.rebuild?(clearTimeout(u),u=setTimeout(Gt,90)):(ui(),Xe(Z.t)):M.rebuild?(clearTimeout(u),u=setTimeout(jt,90)):M.trail?Lt():bt()})}),r("#fxReset").addEventListener("click",()=>{l?(Object.assign(Y,c),Gt(),Xe(Z.t)):(Object.assign(z,s),jt(),bt(),Lt()),i.querySelectorAll(".fx-row").forEach(y=>{const M=f.find(L=>L.key===y.dataset.key);y.querySelector(".fx-range").value=g[M.key],y.querySelector(".fx-row__val").textContent=M.fmt(g[M.key])})})}Et=d,d();const p=l=>{const f=l??!t.classList.contains("open");if(t.classList.toggle("open",f),e.classList.toggle("is-active",f),e.setAttribute("aria-expanded",f),f){const g=r("#chatPanel"),y=r("#presenceBtn");g?.classList.remove("open"),y?.classList.remove("is-active")}};e.addEventListener("click",l=>{l.stopPropagation(),p()}),document.addEventListener("click",l=>{t.classList.contains("open")&&!t.contains(l.target)&&!e.contains(l.target)&&p(!1)}),t.addEventListener("click",l=>l.stopPropagation()),bt()}const R={mx:0,my:0,rx:0,ry:0},de=r("#cursorRing"),wi=r("#cursorDot"),x={canvas:null,ctx:null,dpr:1,pts:[],target:{x:0,y:0},has:!1,prevX:0,prevY:0,intensity:0,fadeFrames:0};function io(){ue&&(x.canvas=r("#cursorTrail"),x.canvas&&(x.ctx=x.canvas.getContext("2d"),x.dpr=ht,x.canvas.width=innerWidth*x.dpr,x.canvas.height=innerHeight*x.dpr,x.target.x=innerWidth/2,x.target.y=innerHeight/2,Lt()))}function Lt(){const t=Math.round(z.trailLength),e=x.target.x,i=x.target.y;x.pts=Array.from({length:t},()=>({x:e,y:i}))}function ao(){const{ctx:t,pts:e}=x;if(!t||!e.length||!x.has||!x.fadeFrames&&x.intensity<.01&&Math.abs(x.target.x-x.prevX)<.001&&Math.abs(x.target.y-x.prevY)<.001)return;const i=x.dpr,o=e[0];o.x+=(x.target.x-o.x)*.35,o.y+=(x.target.y-o.y)*.35;for(let f=1;f<e.length;f++)e[f].x+=(e[f-1].x-e[f].x)*.32,e[f].y+=(e[f-1].y-e[f].y)*.32;const a=o.x-x.prevX,n=o.y-x.prevY;x.prevX=o.x,x.prevY=o.y;const s=Math.hypot(a,n),c=Math.min(1,s/5),u=c>x.intensity?.7:.06;x.intensity+=(c-x.intensity)*u;const d=x.has&&x.intensity>=.01;if(d)x.fadeFrames=40;else{if(x.fadeFrames<=0)return;x.fadeFrames--}if(t.shadowBlur=0,t.globalCompositeOperation="destination-out",t.fillStyle=`rgba(0,0,0,${.12+z.trailFade*.5})`,t.fillRect(0,0,x.canvas.width,x.canvas.height),!d)return;const p=x.intensity;t.globalCompositeOperation="lighter",t.lineCap="round",t.lineJoin="round",t.shadowBlur=z.trailGlow*i;const l=z.trailHue;for(let f=0;f<e.length-1;f++){const g=f/(e.length-1),y=e[f],M=e[f+1],L=z.trailWidth*i*(1-g)*p+.4,B=(l+g*50)%360,U=(1-g)*.85*p;t.strokeStyle=`hsla(${B},100%,68%,${U})`,t.shadowColor=`hsla(${B},100%,60%,${U})`,t.lineWidth=L,t.beginPath(),t.moveTo(y.x*i,y.y*i),t.lineTo(M.x*i,M.y*i),t.stroke()}t.shadowBlur=z.trailGlow*1.6*i,t.shadowColor=`hsla(${l},100%,75%,${.9*p})`,t.fillStyle=`hsla(${l},100%,92%,${.95*p})`,t.beginPath(),t.arc(o.x*i,o.y*i,z.trailWidth*.55*i*p,0,Math.PI*2),t.fill()}function oo(){if(!ue||!D?.domElement)return;const e=(a,n)=>document.documentElement.dataset.edition!=="orbit"||!j||!j.visible?!1:(E.ndc.set(a/innerWidth*2-1,-(n/innerHeight)*2+1),E.raycaster.setFromCamera(E.ndc,q),E.raycaster.intersectObject(j,!1).length>0),i=a=>a instanceof Element&&!!a.closest(".header, .chat-panel, .fx-panel, .menu, button, a, input, textarea, select, label, [data-link], [data-magnetic]");addEventListener("mousemove",a=>{if(E.active)return;if(i(a.target)){E.hover&&(E.hover=!1,de.classList.remove("is-grab"));return}const n=e(a.clientX,a.clientY);n!==E.hover&&(E.hover=n,de.classList.toggle("is-grab",n))}),addEventListener("pointerdown",a=>{a.button===0&&(i(a.target)||e(a.clientX,a.clientY)&&(E.active=!0,E.lastX=a.clientX,E.lastY=a.clientY,E.velX=0,E.velY=0,de.classList.add("is-grabbing"),a.preventDefault()))}),addEventListener("pointermove",a=>{if(!E.active)return;R.mx=a.clientX,R.my=a.clientY,wi.style.transform=`translate(${a.clientX}px,${a.clientY}px) translate(-50%,-50%)`,O.x=a.clientX/innerWidth*2-1,O.y=a.clientY/innerHeight*2-1,x.target.x=a.clientX,x.target.y=a.clientY,x.has=!0;const n=a.clientX-E.lastX,s=a.clientY-E.lastY;E.lastX=a.clientX,E.lastY=a.clientY;const c=.0085,u=n*c,d=s*c;Te.rotateOnWorldAxis(E._ay,u),Te.rotateOnWorldAxis(E._ax,d),E.velY=E.velY*.6+u*.4,E.velX=E.velX*.6+d*.4});const o=()=>{E.active&&(E.active=!1,de.classList.remove("is-grabbing"))};addEventListener("pointerup",o),addEventListener("pointercancel",o),addEventListener("blur",o),document.addEventListener("mouseleave",a=>{!a.relatedTarget&&!a.toElement&&o()})}function no(){const t=r("#workModal");if(!t)return;const e=[...document.querySelectorAll("#workList .work-row")];if(!e.length)return;const i=e.map(A=>({idx:A.dataset.idx||"",title:A.dataset.title||"",cat:A.dataset.cat||"",year:A.dataset.year||"",desc:A.dataset.desc||"",gradient:A.dataset.grad||""})),o=r("#workModalOverlay"),a=t.querySelector(".work-modal__content"),n=r("#workModalArt"),s=r("#workModalTitle"),c=r("#workModalCat"),u=r("#workModalDesc"),d=r("#workModalYear"),p=r("#workModalArtIdx"),l=r("#workModalCount"),f=r("#workModalClose"),g=r("#workModalCta"),y=r("#workModalPrev"),M=r("#workModalNext");let L=0,B=null,U=0,h=!1;const w=A=>String(A).padStart(2,"0"),P=A=>{L=(A+i.length)%i.length;const I=i[L];s.textContent=I.title,c.textContent=I.cat,u.textContent=I.desc,d.textContent=I.year,p.textContent=I.idx||w(L+1),n.style.setProperty("--plate",oi(L)),n.style.setProperty("--g",I.gradient||"linear-gradient(135deg,#8b8cff,#63e2ff)"),l.textContent=`${w(L+1)} / ${w(i.length)}`},F=(A,I)=>{B=I||null,clearTimeout(U),t.classList.remove("is-closing"),P(Number.isInteger(A)?A:0),h=!0,t.classList.add("open"),t.setAttribute("aria-hidden","false"),document.documentElement.classList.add("modal-lock"),setTimeout(()=>{try{f?.focus({preventScroll:!0})}catch{}},80)},te=()=>{if(h&&(h=!1,t.classList.remove("open"),t.classList.add("is-closing"),t.setAttribute("aria-hidden","true"),document.documentElement.classList.remove("modal-lock"),clearTimeout(U),U=setTimeout(()=>t.classList.remove("is-closing"),620),B))try{B.focus({preventScroll:!0})}catch{}};e.forEach((A,I)=>{A.addEventListener("click",Ve=>{Ve.preventDefault(),F(I,A)})}),o?.addEventListener("click",te),f?.addEventListener("click",te),y?.addEventListener("click",()=>P(L-1)),M?.addEventListener("click",()=>P(L+1)),g?.addEventListener("click",A=>{A.preventDefault(),te(),Ne("#contact",st("#contact","Contact","04"))}),addEventListener("keydown",A=>{h&&(A.key==="Escape"?te():A.key==="ArrowLeft"?P(L-1):A.key==="ArrowRight"&&P(L+1))}),addEventListener("wheel",A=>{h&&!a?.contains(A.target)&&A.preventDefault()},{passive:!1})}function so(){ue&&document.querySelectorAll(".work-row, .folio-row").forEach(t=>{let e=0,i=0,o=0,a=!1;const n=()=>{if(e=0,!a)return;const s=t.getBoundingClientRect();t.style.setProperty("--mx",`${((i-s.left)/s.width*100).toFixed(2)}%`),t.style.setProperty("--my",`${((o-s.top)/s.height*100).toFixed(2)}%`)};t.addEventListener("pointermove",s=>{a=!0,i=s.clientX,o=s.clientY,e||(e=requestAnimationFrame(n))},{passive:!0}),t.addEventListener("pointerleave",()=>{a=!1,e&&(cancelAnimationFrame(e),e=0),t.style.setProperty("--mx","50%"),t.style.setProperty("--my","50%")})})}function ro(){if(!ue)return;const t=(e,i,o,a)=>{if(!e||!i)return;const n=[...e.querySelectorAll(o)];if(!n.length)return;N.set(i,{x:innerWidth/2,y:innerHeight/2,scale:.92,rotateX:0,rotateY:0,transformPerspective:1e3});const s=N.quickTo(i,"x",{duration:.55,ease:"power3.out"}),c=N.quickTo(i,"y",{duration:.55,ease:"power3.out"}),u=N.quickTo(i,"rotationY",{duration:.7,ease:"power3.out"}),d=N.quickTo(i,"rotationX",{duration:.7,ease:"power3.out"}),p=l=>{i.querySelectorAll("[data-preview-layer]").forEach(g=>{g.dataset.closing!=="1"&&(g.dataset.closing="1",N.to(g,{opacity:0,y:-10,scale:.985,duration:.28,ease:"power2.in",onComplete:()=>g.remove()}))});const f=a(l);f.dataset.previewLayer="1",i.appendChild(f),N.fromTo(f,{opacity:0,y:14,scale:.985},{opacity:1,y:0,scale:1,duration:.55,ease:"power3.out",delay:.04}),f.querySelectorAll("[data-line]").forEach((g,y)=>{N.fromTo(g,{opacity:0,y:12},{opacity:1,y:0,duration:.55,delay:.1+y*.055,ease:"power3.out"})}),i.classList.add("active"),N.to(i,{scale:1,duration:.5,ease:"power3.out"})};n.forEach(l=>{let f=0,g=0,y=0;const M=()=>{f=0;const L=i.offsetWidth||300,B=i.offsetHeight||300,U=Math.max(12,innerWidth-L-12),h=Math.max(12,innerHeight-B-12);s(Math.min(Math.max(12,g+26),U)),c(Math.min(Math.max(12,y+20),h));const w=l.getBoundingClientRect(),P=Math.max(0,Math.min(1,(g-w.left)/w.width)),F=Math.max(0,Math.min(1,(y-w.top)/w.height));u((P-.5)*6),d(-(F-.5)*4)};l.addEventListener("pointerenter",()=>p(l)),l.addEventListener("pointermove",L=>{g=L.clientX,y=L.clientY,f||(f=requestAnimationFrame(M))},{passive:!0}),l.addEventListener("pointerleave",()=>{f&&(cancelAnimationFrame(f),f=0),u(0),d(0)})}),e.addEventListener("pointerleave",()=>{i.classList.remove("active"),N.to(i,{scale:.92,duration:.35,ease:"power2.out"}),u(0),d(0)})};t(r("#workList"),r("#workPreview"),".work-row",e=>{const i=e.dataset,o=document.createElement("div");return o.className="work-preview__inner",o.style.setProperty("--plate",e.style.getPropertyValue("--plate")),o.style.setProperty("--g",i.grad||"linear-gradient(135deg,#8b8cff,#63e2ff)"),o.innerHTML=`
      <div class="work-preview__visual">
        <span class="work-preview__idx">${S(i.idx||"")}</span>
        <span class="work-preview__year">${S(i.year||"")}</span>
      </div>
      <div class="preview__meta">
        <span class="preview__title" data-line>${S(i.title||"")}</span>
      </div>
      <p class="preview__desc" data-line>${S(i.desc||"")}</p>
      <div class="preview__foot" data-line>
        <span>${S(i.cat||"")}</span>
        <span class="preview__arrow">→</span>
      </div>`,o}),t(r("#portfolioList"),r("#folioPreview"),".folio-row",e=>{const i=e.dataset,o=document.createElement("div");o.className="folio-preview__inner",o.style.setProperty("--g",i.grad||"linear-gradient(135deg,#8b8cff,#63e2ff)");const a=i.img&&i.img!=="#"?`<img src="${S(i.img)}" alt="" loading="lazy" />`:"";return o.innerHTML=`
      <div class="folio-preview__visual${a?" has-image":""}">
        ${a}
        <span class="folio-preview__year">${S(i.year||"")}</span>
        <span class="folio-preview__title">${S(i.title||"")}</span>
      </div>
      <div class="preview__meta">
        <span class="preview__cat" data-line>${S(i.role||"")}</span>
      </div>
      <div class="preview__foot" data-line>
        <span>Open case</span>
        <span class="preview__arrow">→</span>
      </div>`,o})}let Mi;function lo(){if(Fe&&!X){const h=r("#home"),w=F=>{!F.isPrimary||F.pointerType==="mouse"||(O.x=F.clientX/innerWidth*2-1,O.y=F.clientY/innerHeight*2-1)},P=F=>{F.pointerType!=="mouse"&&(O.x=O.y=0)};for(const F of["pointerdown","pointermove"])h.addEventListener(F,w,{passive:!0});for(const F of["pointerup","pointercancel"])h.addEventListener(F,P,{passive:!0})}if(ue){addEventListener("mousemove",w=>{x.has||(document.body.classList.add("pointer-active"),R.rx=w.clientX,R.ry=w.clientY,de.style.transform=`translate(${R.rx}px,${R.ry}px) translate(-50%,-50%)`),R.mx=w.clientX,R.my=w.clientY,wi.style.transform=`translate(${w.clientX}px,${w.clientY}px) translate(-50%,-50%)`,O.x=w.clientX/innerWidth*2-1,O.y=w.clientY/innerHeight*2-1,x.target.x=w.clientX,x.target.y=w.clientY,x.has=!0}),document.querySelectorAll("a,button,[data-link]").forEach(w=>{w.addEventListener("mouseenter",()=>de.classList.add("is-hover")),w.addEventListener("mouseleave",()=>de.classList.remove("is-hover"))});const h=r("#cursorLabel");document.addEventListener("pointerover",w=>{const P=w.target instanceof Element?w.target.closest("[data-cursor]"):null;P&&h?(h.textContent=P.dataset.cursor||"View",de.classList.add("has-label")):de.classList.remove("has-label")}),document.addEventListener("mouseleave",()=>{de.classList.remove("has-label","is-hover"),document.body.classList.remove("pointer-active"),x.has=!1})}ue&&document.querySelectorAll("[data-magnetic]").forEach(h=>{h.addEventListener("mousemove",w=>{const P=h.getBoundingClientRect();N.to(h,{x:(w.clientX-P.left-P.width/2)*.4,y:(w.clientY-P.top-P.height/2)*.4,duration:.6,ease:"power3.out"})}),h.addEventListener("mouseleave",()=>N.to(h,{x:0,y:0,duration:.7,ease:"elastic.out(1,0.4)"}))});const t=r("#menu"),e=r("#menuBtn"),i=r("#menuLabel"),o=r("#menuMain"),a=r("#stylePanel"),n=r("#openStyles"),s=r("#stylesBack");let c=!1,u=0,d=0;function p(h,w=!0){h!==!a.hidden&&(h||$t(),o.hidden=h,a.hidden=!h,n.setAttribute("aria-expanded",String(h)),t.scrollTop=0,w&&((h?s:n).focus({preventScroll:!0}),X||(h?a:o).animate([{opacity:0,transform:"translateX("+(h?32:-32)+"px)"},{opacity:1,transform:"none"}],{duration:400,easing:"cubic-bezier(.2,.75,.15,1)"})))}n.addEventListener("click",()=>p(!0)),s.addEventListener("click",()=>p(!1));const l=()=>{clearTimeout(u),clearTimeout(d),p(!1,!1);const h=r(".menu__orbit g");h.childElementCount||(h.innerHTML=Array.from({length:80},(w,P)=>{const F=P*Math.PI/40;return`<ellipse cx="75" rx="${121+23*Math.sin(F*3)}" ry="${47+26*Math.cos(F*3)}" transform="rotate(${P*4.5}) rotate(${38+23*Math.sin(F*3)} 75 0)"/>`}).join("")),c=!0,t.inert=!1,t.scrollTop=0,re.inert=!0,r("#sectionRail").inert=!0,d=setTimeout(()=>document.documentElement.classList.add("menu-covered"),X?0:540),t.classList.remove("is-closing"),t.classList.add("open"),document.body.classList.add("menu-active"),t.setAttribute("aria-hidden","false"),e.focus({preventScroll:!0}),e.setAttribute("aria-expanded","true"),e.setAttribute("aria-label","Close menu"),i.textContent="Close"},f=h=>{if(!c){h?.();return}c=!1,$t(),clearTimeout(d),document.documentElement.classList.remove("menu-covered"),t.contains(document.activeElement)&&e.focus({preventScroll:!0}),t.inert=!0,re.inert=!1,r("#sectionRail").inert=!1,t.classList.add("is-closing"),e.setAttribute("aria-expanded","false"),e.setAttribute("aria-label","Open menu"),i.textContent="Menu",clearTimeout(u),u=window.setTimeout(()=>{t.classList.remove("open","is-closing"),document.body.classList.remove("menu-active"),t.setAttribute("aria-hidden","true"),p(!1,!1),h?.()},X?0:540)};Mi=f;const g=h=>h===!0||h===void 0&&!c?l():f();e.addEventListener("click",()=>g()),document.addEventListener("keydown",h=>{if(h.key==="Escape"&&c&&(a.hidden?f():p(!1)),h.key!=="Tab"||!c)return;const w=[...t.querySelectorAll("a,button")].filter(P=>!P.closest("[hidden]")).at(-1);h.shiftKey&&document.activeElement===e?(h.preventDefault(),w?.focus()):!h.shiftKey&&document.activeElement===w&&(h.preventDefault(),e.focus())}),r("#themeToggle").addEventListener("click",()=>Za()),document.querySelectorAll("#railList button").forEach(h=>{h.addEventListener("click",()=>Ne(h.dataset.target,{label:h.dataset.label||"",index:h.dataset.index||""}))}),document.querySelectorAll("[data-scroll]").forEach(h=>{h.addEventListener("click",w=>{w.preventDefault();const P=h.getAttribute("href"),F={label:h.dataset.navLabel||"",index:h.dataset.navIndex||""};f(),Ne(P,F)})}),r("#logo").addEventListener("click",h=>{h.preventDefault(),f(),Ne("#home",st("#home","Home","01"))}),r("#explore").addEventListener("click",()=>Ne("#about",st("#about"))),so(),ro(),addEventListener("scroll",()=>{ce.tweening||(m.target=window.scrollY)},{passive:!0}),r("#backToTop")?.addEventListener("click",()=>{Ne("#home",st("#home","Home","01"))});const y=r("#copyEmail"),M=r("#copyEmailHint");y?.addEventListener("click",async()=>{const h=r("#contactEmail")?.textContent?.trim()||"";if(!h)return;let w=!1;try{await navigator.clipboard.writeText(h),w=!0}catch{const F=document.createElement("textarea");F.value=h,F.setAttribute("readonly",""),F.style.cssText="position:fixed;left:-9999px;opacity:0",document.body.appendChild(F),F.select();try{w=document.execCommand("copy")}catch{}F.remove()}M&&(M.textContent=w?"Copied to clipboard":"Copy failed — select the address"),setTimeout(()=>{M&&(M.textContent="Copy address")},2200)});const L=r("#localTime"),B=r("#heroTime"),U=()=>{if(!L&&!B)return;const h=(L||B).dataset.timeZone||"Europe/Berlin";let w="--:--";try{const P=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:h,timeZoneName:"short"}).formatToParts(new Date),F=P.find(I=>I.type==="hour")?.value||"--",te=P.find(I=>I.type==="minute")?.value||"--",A=P.find(I=>I.type==="timeZoneName")?.value||"";w=`${F}:${te}${A?` ${A}`:""}`}catch{}L&&(L.textContent=w),B&&(B.textContent=w)};U(),setInterval(U,1e3*30)}let Ci=!1,Ti=!1,Yt=!1;function Si(){if(Yt)return;Yt=!0,nt(100);const t=r("#loader");N.to(t,{autoAlpha:0,duration:X?.08:.42,ease:"power3.inOut",onComplete(){t.style.display="none",document.body.classList.remove("is-loading"),fi=!0,document.querySelectorAll("#home .reveal, #home .reveal-text, #home .row-reveal").forEach(i=>i.classList.add("is-visible")),Tt(),requestAnimationFrame(()=>Tt());const e=r("#heroTitle");e&&setTimeout(()=>e.classList.add("is-mask-off"),X?0:1650)}})}function co(){const t=r("#loaderCount"),e=r("#loaderBar");r("#loader");const i={v:0};nt(0),N.to(i,{v:100,duration:X?.05:.78,ease:"power2.inOut",onUpdate(){const o=Math.round(i.v);t.textContent=o,e.style.width=o+"%",nt(o)},onComplete(){nt(100),Ci=!0,Ti&&Si()}})}function _t(t){t||(m.refreshLayout=!0),m.resizePending=!0}function uo(){m.resizePending=!1;const t=innerWidth,e=innerHeight;if(!t||!e)return;const i=t!==m.vw||e!==m.vh;!i&&!m.refreshLayout&&re.offsetHeight===m.height||(m.refreshLayout=!1,hi(),pi(),mi(),ni(),vi(),gi(),he.lastPos=null,i&&(ti(),x.canvas&&(x.canvas.width=t*x.dpr,x.canvas.height=e*x.dpr),!(!D||document.documentElement.dataset.edition!=="orbit")&&Ei(t,e)))}function Ei(t,e){St=!0,q.aspect=t/e,q.updateProjectionMatrix(),D.setSize(t,e),Pe.setSize(t,e)}function fo(){document.querySelectorAll(".about .section__title.reveal-text > span").forEach(t=>{const e=document.createDocumentFragment();t.childNodes.forEach(i=>{if(i.nodeType===Node.TEXT_NODE)for(const o of i.textContent){if(o===" "){e.appendChild(document.createTextNode(" "));continue}const a=document.createElement("span");a.className="char",a.textContent=o,e.appendChild(a)}else e.appendChild(i.cloneNode(!0))}),t.replaceChildren(e)})}function ho(){const t=r("#portfolioTitleText");if(!t)return;let e=0;const i=o=>{if(o.nodeType===Node.TEXT_NODE){const a=document.createDocumentFragment();o.textContent.split(/(\s+)/).forEach(n=>{if(!n)return;if(/^\s+$/.test(n)){a.appendChild(document.createTextNode(n));return}const s=document.createElement("span");s.className="wm";const c=document.createElement("span");c.className="wm__in",c.style.setProperty("--wi",e++),c.textContent=n,s.appendChild(c),a.appendChild(s)}),o.parentNode.replaceChild(a,o)}else o.nodeType===Node.ELEMENT_NODE&&o.tagName!=="BR"&&[...o.childNodes].forEach(i)};[...t.childNodes].forEach(i)}function mo(){const t=r("#heroTitle");if(!t)return;let e=0;const i=o=>{if(o.nodeType===Node.TEXT_NODE){const a=document.createDocumentFragment();for(const n of o.textContent){if(/\s/.test(n)){a.appendChild(document.createTextNode(n));continue}const s=document.createElement("span");s.className="hchar",s.style.setProperty("--ci",e++),s.textContent=n,a.appendChild(s)}o.parentNode.replaceChild(a,o)}else o.nodeType===Node.ELEMENT_NODE&&[...o.childNodes].forEach(i)};[...t.childNodes].forEach(i)}function po(){const t=r("#heroTitle");if(!t||!ue)return;const e=[...t.querySelectorAll(".hchar")];if(!e.length)return;let i=0,o=!1,a=0,n=0;const s=()=>{i=0;const u=Math.max(110,Math.min(m.vw,m.vh)*.2),d=o?e.map(p=>p.getBoundingClientRect()):null;for(let p=0;p<e.length;p++){const l=e[p];if(!o){l.style.setProperty("--pull","0"),l.style.setProperty("--tilt","0");continue}const f=d[p],g=a-(f.left+f.width/2),y=n-(f.top+f.height/2),M=1-Math.hypot(g,y)/u,L=M>0?M*M*(3-2*M):0;l.style.setProperty("--pull",L.toFixed(3)),l.style.setProperty("--tilt",(L*Math.max(-1,Math.min(1,g/u))).toFixed(3))}},c=()=>{i||(i=requestAnimationFrame(s))};t.addEventListener("pointermove",u=>{o=!0,a=u.clientX,n=u.clientY,c()},{passive:!0}),t.addEventListener("pointerleave",()=>{o=!1,c()}),t.addEventListener("pointercancel",()=>{o=!1,c()})}(async function(){re=r("#scrollContent"),await Ba(),co(),H=Jt("mf-theme")==="light",document.body.classList.toggle("light",H),await ca({reduced:X,startOrbit(){if(D){Ei(innerWidth,innerHeight);return}if(!document.documentElement.classList.contains("no-gl"))try{qa(),oo()}catch(i){console.warn("Using the static orbit artwork",i),D?.dispose(),D=null,document.documentElement.classList.add("no-gl")}},changed(i){D&&document.documentElement.dataset.edition!=="orbit"&&(D.setSize(1,1,!1),Pe.setSize(1,1)),Se(H,!0),i&&(yi(0),_t(),X||r("#heroTitle").animate([{opacity:0,transform:"translateY(24px)"},{opacity:1,transform:"none"}],{duration:760,delay:100,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"}))},close:()=>Mi?.()}),lo(),to(),io(),no(),r("#presenceBtn")?.remove(),r("#chatPanel")?.remove(),fo(),ho(),mo(),po(),await Promise.race([document.fonts.ready,new Promise(i=>setTimeout(i,700))]),hi(),pi(),mi(),ni(),vi(),gi(),addEventListener("resize",_t);const e=window.magnetoDesktop;if(e?.isDesktop){document.body.classList.add("is-desktop");const i=r("#desktopControlBtn");i&&(i.hidden=!1,i.addEventListener("click",()=>e.openAdmin?.()))}requestAnimationFrame(xi),Ti=!0,Ci&&Si()})();
