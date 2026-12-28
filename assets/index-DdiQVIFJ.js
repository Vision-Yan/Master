import{M as ut,O as ta,B as ft,F as vt,S as he,U as je,V as U,W as Ue,H as Ye,N as aa,C as ia,a as N,b as pe,A as oa,c as na,R as sa,d as ra,e as la,L as ca,f as da,g as ua,h as fa,i as ha,j as pa,k as ma,l as ga,P as va,G as Be,m as xa,n as ya,o as ba,E as wa,p as Ca,q as Ma,I as Lt,r as Ta,s as Sa,t as _a,u as Et,v as La,w as xe,x as Ve,y as Pt,z as At,D as kt,J as Ea}from"./three--Qxvj23A.js";import{g as F}from"./gsap-SFc2wnMY.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const s of n.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function a(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(o){if(o.ep)return;o.ep=!0;const n=a(o);fetch(o.href,n)}})();const Ft={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Re{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Pa=new ta(-1,1,1,-1,0,1);class Aa extends ft{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}}const ka=new Aa;class ht{constructor(e){this._mesh=new ut(ka,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Pa)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Fa extends Re{constructor(e,a){super(),this.textureID=a!==void 0?a:"tDiffuse",e instanceof he?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=je.clone(e.uniforms),this.material=new he({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ht(this.material)}render(e,a,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class xt extends Re{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,i){const o=e.getContext(),n=e.state;n.buffers.color.setMask(!1),n.buffers.depth.setMask(!1),n.buffers.color.setLocked(!0),n.buffers.depth.setLocked(!0);let s,c;this.inverse?(s=0,c=1):(s=1,c=0),n.buffers.stencil.setTest(!0),n.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),n.buffers.stencil.setFunc(o.ALWAYS,s,4294967295),n.buffers.stencil.setClear(c),n.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),n.buffers.color.setLocked(!1),n.buffers.depth.setLocked(!1),n.buffers.color.setMask(!0),n.buffers.depth.setMask(!0),n.buffers.stencil.setLocked(!1),n.buffers.stencil.setFunc(o.EQUAL,1,4294967295),n.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),n.buffers.stencil.setLocked(!0)}}class Ra extends Re{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ba{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){const i=e.getSize(new U);this._width=i.width,this._height=i.height,a=new Ue(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ye}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fa(Ft),this.copyPass.material.blending=aa,this.clock=new ia}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const a=this.renderer.getRenderTarget();let i=!1;for(let o=0,n=this.passes.length;o<n;o++){const s=this.passes[o];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),s.needsSwap){if(i){const c=this.renderer.getContext(),f=this.renderer.state.buffers.stencil;f.setFunc(c.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),f.setFunc(c.EQUAL,1,4294967295)}this.swapBuffers()}xt!==void 0&&(s instanceof xt?i=!0:s instanceof Ra&&(i=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){const a=this.renderer.getSize(new U);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;const i=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(i,o),this.renderTarget2.setSize(i,o);for(let n=0;n<this.passes.length;n++)this.passes[n].setSize(i,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Da extends Re{constructor(e,a,i=null,o=null,n=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=i,this.clearColor=o,this.clearAlpha=n,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new N}render(e,a,i){const o=e.autoClear;e.autoClear=!1;let n,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(n=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(n),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=o}}const Na={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new N(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Pe extends Re{constructor(e,a,i,o){super(),this.strength=a!==void 0?a:1,this.radius=i,this.threshold=o,this.resolution=e!==void 0?new U(e.x,e.y):new U(256,256),this.clearColor=new N(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new Ue(n,s,{type:Ye}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const m=new Ue(n,s,{type:Ye});m.texture.name="UnrealBloomPass.h"+u,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);const d=new Ue(n,s,{type:Ye});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),n=Math.round(n/2),s=Math.round(s/2)}const c=Na;this.highPassUniforms=je.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new he({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];const f=[3,5,7,9,11];n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(f[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new U(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=a,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new pe(1,1,1),new pe(1,1,1),new pe(1,1,1),new pe(1,1,1),new pe(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const w=Ft;this.copyUniforms=je.clone(w.uniforms),this.blendMaterial=new he({uniforms:this.copyUniforms,vertexShader:w.vertexShader,fragmentShader:w.fragmentShader,blending:oa,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new N,this.oldClearAlpha=1,this.basic=new na,this.fsQuad=new ht(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,a){let i=Math.round(e/2),o=Math.round(a/2);this.renderTargetBright.setSize(i,o);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(i,o),this.renderTargetsVertical[n].setSize(i,o),this.separableBlurMaterials[n].uniforms.invSize.value=new U(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2)}render(e,a,i,o,n){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),n&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let c=this.renderTargetBright;for(let f=0;f<this.nMips;f++)this.fsQuad.material=this.separableBlurMaterials[f],this.separableBlurMaterials[f].uniforms.colorTexture.value=c.texture,this.separableBlurMaterials[f].uniforms.direction.value=Pe.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[f]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[f].uniforms.colorTexture.value=this.renderTargetsHorizontal[f].texture,this.separableBlurMaterials[f].uniforms.direction.value=Pe.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[f]),e.clear(),this.fsQuad.render(e),c=this.renderTargetsVertical[f];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=s}getSeperableBlurMaterial(e){const a=[];for(let i=0;i<e;i++)a.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new he({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new U(.5,.5)},direction:{value:new U(.5,.5)},gaussianCoefficients:{value:a}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new he({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Pe.BlurDirectionX=new U(1,0);Pe.BlurDirectionY=new U(0,1);const za={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class $a extends Re{constructor(){super();const e=za;this.uniforms=je.clone(e.uniforms),this.material=new sa({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ht(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ra.getTransfer(this._outputColorSpace)===la&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ca?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===da?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ua?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===fa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ha&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ha=`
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
`,Oa=`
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

  ${Ha}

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
`,qa=`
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
`,Ia=`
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
`,Ga=`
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
`,Wa={siteConfig:{brand:"MAGNETO",name:"Aria Voss",role:"Creative Developer",location:"Guangdong, Dongguan",email:"hello@magneto.studio",year:2026},pageContent:{hero:{availability:"Available for select projects — 2026",titleLines:["I craft","immersive","worlds"],description:"Aria Voss is an independent creative developer blending art direction, code & real-time graphics into memorable digital experiences for forward-thinking brands.",meta:["Creative Developer","WebGL · Motion"]},about:{index:"(01) — About",titleLines:["Where design","meets real-time."],lead:"I partner with studios and brands to design and engineer the web's most expressive moments — interfaces that feel alive, sculpted from light, motion and code.",body:"From generative systems to fully-fledged 3D product worlds, every project is treated as a piece of craft: obsessively detailed, performant and built to leave a lasting impression.",stats:[{value:"8+",label:"Years crafting"},{value:"160+",label:"Shipped projects"},{value:"12",label:"Awards & honors"}]},work:{index:"(02) — Selected work",title:"Recent projects"},portfolioSection:{index:"(02.5) — Personal portfolio",titleLines:["Things I build","for myself."],lead:"Side projects, experiments and open-source tools — the playground where new ideas are tested before they reach client work."},contact:{index:"(03) — Contact",pre:"Have an idea worth building?",titleLines:["Let's create","together"]},footer:{builtWith:"Built with WebGL",timeZone:"Europe/Berlin"}},navLinks:[{id:"nav-1",label:"Home",href:"#home",index:"01"},{id:"nav-2",label:"About",href:"#about",index:"02"},{id:"nav-3",label:"Work",href:"#work",index:"03"},{id:"nav-4",label:"Contact",href:"#contact",index:"04"}],socials:[{id:"social-1",label:"Instagram",href:"https://instagram.com/"},{id:"social-2",label:"Twitter / X",href:"https://x.com/"},{id:"social-3",label:"GitHub",href:"https://github.com/"},{id:"social-4",label:"LinkedIn",href:"https://linkedin.com/"}],projects:[{id:"aurora-engine-1",idx:"01",title:"Aurora Engine",cat:"WebGL · Brand",year:"2025",gradient:"linear-gradient(135deg,#6d5bff,#27e0ff)",desc:"A real-time GPU particle engine powering an immersive brand launch — 200k animated points running at 60fps."},{id:"nebula-commerce-2",idx:"02",title:"Nebula Commerce",cat:"E-commerce · 3D",year:"2025",gradient:"linear-gradient(135deg,#ff5ea8,#ffb86c)",desc:"A 3D product configurator for a fashion house, blending WebGL materials with a frictionless checkout flow."},{id:"solas-identity-3",idx:"03",title:"Solas Identity",cat:"Brand · Motion",year:"2024",gradient:"linear-gradient(135deg,#27e0ff,#7c8bff)",desc:"Full motion identity system: generative logo, kinetic type and a living color language across touchpoints."},{id:"form-flux-4",idx:"04",title:"Form & Flux",cat:"Art Direction",year:"2024",gradient:"linear-gradient(135deg,#b388ff,#27e0ff)",desc:"Award-winning art direction for an experimental gallery — sculpting light, motion and code into one piece."},{id:"vectorfield-5",idx:"05",title:"Vectorfield",cat:"Generative · Tool",year:"2023",gradient:"linear-gradient(135deg,#ffd27f,#ff5ea8)",desc:"An open-source generative design tool that turns vector fields into print-ready, ever-shifting artwork."}],portfolio:[{id:"lumina-folio-1",idx:"01",title:"Lumina Folio",role:"Personal Site · WebGL",stack:["Three.js","GSAP","Vite"],year:"2026",gradient:"linear-gradient(135deg,#7c8bff,#27e0ff)",desc:"My living portfolio — a particle planet, smooth-scroll narrative and a custom shader pipeline, all hand-built.",live:"https://example.com/lumina",source:"https://github.com/example/lumina",images:["https://picsum.photos/seed/lumina1/1200/675","https://picsum.photos/seed/lumina2/1200/675","https://picsum.photos/seed/lumina3/1200/675"],overview:"Lumina Folio is my ever-evolving home on the web — a real-time particle planet built from a custom GLSL pipeline, wrapped in a smooth-scroll narrative. Every section is choreographed with GSAP and tuned for 60fps on both desktop and mobile.",highlights:["22k GPU particles driven by a single vertex shader","Lenis-style inertia scroll synced to a WebGL camera rig","Adaptive quality system that scales with device performance"],gallery:[{type:"image",src:"https://picsum.photos/seed/lumina-a/1200/750",alt:"Lumina particle planet hero",caption:"A real-time particle planet driven by a single GLSL vertex shader with 22k particles."},{type:"video",src:"https://player.bilibili.com/player.html?isOutside=true&aid=116568147102441&bvid=BV1r8526uEuS&cid=38313330946&p=1&autoplay=0",alt:"",caption:"Project walkthrough: real-time particle interactions and transitions."},{type:"image",src:"https://picsum.photos/seed/lumina-b/1200/750",alt:"Lumina smooth-scroll narrative",caption:"Sections reveal as you scroll, with the camera and narrative rhythm choreographed by GSAP."}]},{id:"pulse-synth-2",idx:"02",title:"Pulse Synth",role:"Audio-Visual · Toy",stack:["Web Audio","Canvas","TS"],year:"2025",gradient:"linear-gradient(135deg,#ff5ea8,#b388ff)",desc:"A browser synthesizer that paints reactive waveforms — exploring the dialogue between sound and motion.",live:"https://example.com/pulse",source:"https://github.com/example/pulse",images:["https://picsum.photos/seed/pulse1/1200/675","https://picsum.photos/seed/pulse2/1200/675","https://picsum.photos/seed/pulse3/1200/675"],overview:"Pulse Synth turns the browser into a playable instrument. The Web Audio graph feeds a Canvas visualiser where every note blooms into reactive geometry — a study in mapping frequency, amplitude and time onto living visuals.",highlights:["Real-time FFT analysis drives the visual field","Polyphonic synth engine with custom ADSR envelopes","Zero-dependency rendering at a stable 60fps"],gallery:[{type:"image",src:"https://picsum.photos/seed/pulse-a/1200/750",alt:"Pulse waveform visualisation",caption:"Each note blooms into a reactive geometric waveform, mapping frequency and amplitude."}]},{id:"drift-maps-3",idx:"03",title:"Drift Maps",role:"Data Viz · Open Source",stack:["D3","MapboxGL","React"],year:"2025",gradient:"linear-gradient(135deg,#27e0ff,#6df0c8)",desc:"An open-source library for animated geospatial trails, turning raw GPS logs into cinematic flow maps.",live:"https://example.com/drift",source:"https://github.com/example/drift",images:["https://picsum.photos/seed/drift1/1200/675","https://picsum.photos/seed/drift2/1200/675","https://picsum.photos/seed/drift3/1200/675"],overview:"Drift Maps is an open-source toolkit that transforms raw GPS logs into cinematic, animated flow maps. Built on D3 and MapboxGL, it ships ergonomic React bindings and a timeline scrubber for storytelling with movement data.",highlights:["Trail interpolation with eased, time-aware playback","WebGL-accelerated rendering for 100k+ points","Composable React API with a headless core"],gallery:[{type:"image",src:"https://picsum.photos/seed/drift-a/1200/750",alt:"Drift animated trail map",caption:"Transforms raw GPS logs into a cinematic animated trail map."}]},{id:"monogrid-4",idx:"04",title:"Monogrid",role:"Design System · Tooling",stack:["Figma API","Node","CSS"],year:"2024",gradient:"linear-gradient(135deg,#ffd27f,#ff8a5c)",desc:"A token-driven layout system that syncs Figma variables to production CSS with zero hand-off friction.",live:"https://example.com/monogrid",source:"https://github.com/example/monogrid",images:["https://picsum.photos/seed/monogrid1/1200/675","https://picsum.photos/seed/monogrid2/1200/675","https://picsum.photos/seed/monogrid3/1200/675"],overview:"Monogrid closes the gap between design and code. It reads Figma variables through the API and compiles them into production-ready CSS custom properties, so a token change in design lands in the codebase with zero manual hand-off.",highlights:["One-command sync from Figma variables to CSS","Type-safe token output with autocompletion","Drift detection that flags design ↔ code mismatches"],gallery:[{type:"image",src:"https://picsum.photos/seed/mono-a/1200/750",alt:"Monogrid token sync",caption:"Syncs Figma variables into production-ready CSS custom properties with one command."}]},{id:"echoform-5",idx:"05",title:"Echoform",role:"Generative · Experiment",stack:["WebGL","GLSL","Tone.js"],year:"2024",gradient:"linear-gradient(135deg,#b388ff,#27e0ff)",desc:"A generative art series where typography dissolves into fluid fields, rendered live in fragment shaders.",live:"https://example.com/echoform",source:"https://github.com/example/echoform",images:["https://picsum.photos/seed/echoform1/1200/675","https://picsum.photos/seed/echoform2/1200/675","https://picsum.photos/seed/echoform3/1200/675"],overview:"Echoform is a generative art series exploring the moment type becomes fluid. Letterforms are sampled into a distance field and dissolved through fragment shaders driven by audio from Tone.js — each render is a unique, unrepeatable frame.",highlights:["Signed-distance-field text melted in real time","Audio-reactive noise fields via Tone.js","Deterministic seeds for reproducible artworks"],gallery:[{type:"image",src:"https://picsum.photos/seed/echo-a/1200/750",alt:"Echoform typographic fluid",caption:"Typography is sampled into a distance field and dissolved into fluid through a fragment shader."}]}]},Ua={content:Wa},Rt=Ua.content,{siteConfig:zi,pageContent:Ya,navLinks:$i,socials:Hi,projects:Oi,portfolio:qi}=Rt;async function Xa(){return Rt}const r=(t,e=document)=>e.querySelector(t),y=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),ye=t=>{const e=String(t||"");if(e.startsWith("#")||e.startsWith("mailto:")||e.startsWith("/")&&!e.startsWith("//"))return e;try{return new URL(e).protocol==="https:"?e:"#"}catch{return"#"}},G=matchMedia("(max-width:860px)").matches,oe=matchMedia("(prefers-reduced-motion:reduce)").matches;new URLSearchParams(location.search).has("preview");const Ae=Math.min(devicePixelRatio,G?1.25:1.75),D=t=>t<0?0:t>1?1:t,le=t=>t*t*(3-2*t);function ja(t,e){t&&(t.replaceChildren(),(Array.isArray(e)?e:[]).filter(Boolean).forEach((a,i,o)=>{const n=document.createElement("span");n.className="line reveal-text",n.style.setProperty("--delay",`${.18+i*.08}s`);const s=document.createElement("span");if(i===o.length-1){const c=document.createElement("em");c.textContent=a,s.appendChild(c)}else s.textContent=a;n.appendChild(s),t.appendChild(n)}))}function yt(t,e){if(!t)return;t.replaceChildren();const a=(Array.isArray(e)?e:[]).filter(Boolean);a.forEach((i,o)=>{if(o&&t.appendChild(document.createElement("br")),o===a.length-1){const n=document.createElement("em");n.textContent=i,t.appendChild(n)}else t.appendChild(document.createTextNode(i))})}function B(t,e){const a=r(t);a&&(a.textContent=e??"")}function Va(t){const e=r("#aboutStats");e&&(e.replaceChildren(),(Array.isArray(t)?t:[]).forEach(a=>{const i=document.createElement("li"),o=document.createElement("strong"),n=document.createElement("span");o.textContent=a.value||"",n.textContent=a.label||"",i.append(o,n),e.appendChild(i)}))}function Qa(t){const e=r("#contactTitleLine1"),a=r("#contactTitleLine2");if(e&&(e.textContent=t?.[0]||""),a){a.replaceChildren(document.createTextNode(t?.[1]||""));const i=document.createElement("i");i.textContent=" →",a.appendChild(i)}}const fe={items:[],sections:[],activeId:""};function Ka(t){const e=r("#railList");if(!e)return;const a=(Array.isArray(t)?t:[]).filter(o=>{const n=String(o.href||"");return n.startsWith("#")&&document.querySelector(n)});e.replaceChildren(),a.forEach(o=>{const n=document.createElement("li");n.className="rail__item",n.dataset.target=o.href;const s=document.createElement("button");s.type="button",s.dataset.target=o.href,s.dataset.label=o.label||"",s.dataset.index=o.index||"",s.setAttribute("aria-label",`Go to ${o.label}`);const c=document.createElement("span");c.className="rail__name",c.textContent=o.label;const f=document.createElement("i");f.className="rail__dot",s.append(c,f),n.appendChild(s),e.appendChild(n)});const i=r(".rail__count span");i&&(i.textContent=`/ ${String(a.length).padStart(2,"0")}`)}function Bt(){fe.sections=[...document.querySelectorAll("[data-bg-section]")].map(t=>({id:t.id,top:t.getBoundingClientRect().top+g.current})),fe.items=[...document.querySelectorAll("#railList .rail__item")],fe.activeId=""}function ne(t){if(ne.lastPos!==null&&Math.abs(g.current-ne.lastPos)<.01)return;ne.lastPos=g.current;const e=r("#scrollProgressBar");e&&(e.style.width=`${(t*100).toFixed(2)}%`);const a=r("#railFill");a&&(a.style.height=`${(t*100).toFixed(2)}%`);const i=g.current>48;i!==ne.scrolled&&(ne.scrolled=i,document.body.classList.toggle("is-scrolled",i));const o=g.current>innerHeight*1.1;o!==ne.pastHero&&(ne.pastHero=o,document.body.classList.toggle("is-past-hero",o));const n=g.current+innerHeight*.4;let s=fe.sections[0]?.id||"";for(const c of fe.sections)c.top<=n&&(s=c.id);if(s!==fe.activeId){fe.activeId=s,fe.items.forEach(h=>{h.classList.toggle("is-active",h.dataset.target===`#${s}`)});const c=fe.items.findIndex(h=>h.dataset.target===`#${s}`),f=r("#railCurrent");f&&(f.textContent=String(c>=0?c+1:1).padStart(2,"0"))}}ne.lastPos=null;const Qe="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let ot=[];function Za(t){const e=r("#loaderBrand");if(!e)return;e.replaceChildren();let a=0;ot=Array.from(String(t||"MAGNETO")).map((o,n)=>{const s=document.createElement("span"),c=/\s/.test(o);return s.className=`loader__brand-char${c?" is-space is-revealed":""}`,s.textContent=c?o:Qe[n*7%Qe.length],e.appendChild(s),{actual:o,el:s,rank:c?-1:a++}});const i=document.createElement("span");i.className="loader__brand-mark",i.textContent="®",e.appendChild(i)}function Xe(t){const e=ot.filter(i=>i.rank>=0),a=Math.min(e.length,t>0?Math.max(1,Math.floor(t/100*e.length+1e-4)):0);ot.forEach(i=>{if(i.rank<0)return;const o=i.rank<a||t>=100;i.el.classList.toggle("is-revealed",o),i.el.textContent=o?i.actual:Qe[Math.floor(Math.random()*Qe.length)]})}async function Ja(){const{siteConfig:t,pageContent:e,navLinks:a,socials:i,projects:o,portfolio:n}=await Xa(),s=e||Ya;Za(t.brand),B("#heroAvailability",s.hero.availability),ja(r("#heroTitle"),s.hero.titleLines),B("#heroDescription",s.hero.description),B("#heroMeta1",s.hero.meta?.[0]),B("#heroMeta2",s.hero.meta?.[1]),B("#heroLocation",t.location),B("#heroRole",t.role),B("#aboutIndex",s.about.index),yt(r("#aboutTitleText"),s.about.titleLines),B("#aboutLead",s.about.lead),B("#aboutBody",s.about.body),Va(s.about.stats),B("#workIndex",s.work.index),B("#workTitle",s.work.title),B("#portfolioIndex",s.portfolioSection.index),yt(r("#portfolioTitleText"),s.portfolioSection.titleLines),B("#portfolioLead",s.portfolioSection.lead),B("#contactIndex",s.contact.index),B("#contactPre",s.contact.pre),Qa(s.contact.titleLines),B("#footerBuiltWith",s.footer.builtWith),r("#localTime")?.setAttribute("data-time-zone",s.footer.timeZone),r("#heroTime")?.setAttribute("data-time-zone",s.footer.timeZone);const c=r("#logo");if(c){c.replaceChildren(document.createTextNode(t.brand));const u=document.createElement("em");u.textContent="®",c.appendChild(u)}r("#footerName").textContent=`© ${t.year} ${t.name}`,r("#footerLoc").textContent=t.location,B("#contactEmail",t.email),B("#footerWordmark",t.brand);const f=r("#contactMail");f.href=`mailto:${t.email}`,r("#menuNav").innerHTML=a.map(u=>{const m=ye(u.href),d=m.startsWith("#")?" data-scroll":"",l=y(u.label);return`<a href="${y(m)}"${d} data-link data-nav-label="${l}" data-nav-index="${y(u.index)}">
      <span class="menu__nav-index">${y(u.index)}</span>
      <span class="menu__label" data-label="${l}"><span class="menu__label-base">${l}</span></span>
    </a>`}).join("");const h=i.map(u=>`<a href="${y(ye(u.href))}" target="_blank" rel="noopener noreferrer" data-link>${y(u.label)}</a>`).join("");r("#menuSocials").innerHTML=h,r("#contactSocials").innerHTML=h,r("#workList").innerHTML=o.map((u,m)=>`<a class="work-row row-reveal" href="#" data-link data-cursor="Open" style="--delay:${(.04+m*.055).toFixed(2)}s" data-grad="${y(u.gradient)}" data-idx="${y(u.idx)}" data-title="${y(u.title)}" data-cat="${y(u.cat)}" data-year="${y(u.year)}" data-desc="${y(u.desc)}">
      <span class="work-row__idx">${y(u.idx)}</span>
      <span class="work-row__title">${y(u.title)}</span>
      <span class="work-row__cat">${y(u.cat)}</span>
      <span class="work-row__year">${y(u.year)}</span>
      <span class="work-row__arrow" aria-hidden="true">↗</span>
    </a>`).join(""),B("#workCount",String(o.length).padStart(2,"0"));const w=r("#portfolioList");w&&(w.innerHTML=n.map((u,m)=>`<a class="folio-row row-reveal" href="#" data-link data-cursor="View" data-folio="${m}"
        style="--g:${y(u.gradient)};--delay:${(.04+m*.055).toFixed(2)}s"
        data-title="${y(u.title)}" data-role="${y(u.role)}" data-year="${y(u.year)}"
        data-img="${y(ye(u.images?.[0]||""))}" data-grad="${y(u.gradient)}">
        <span class="folio-row__idx">${y(u.idx)}</span>
        <span class="folio-row__main">
          <span class="folio-row__title">${y(u.title)}</span>
          <span class="folio-row__stack">${u.stack.map(d=>`<i>${y(d)}</i>`).join("")}</span>
        </span>
        <span class="folio-row__role">${y(u.role)}</span>
        <span class="folio-row__year">${y(u.year)}</span>
        <span class="folio-row__arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="8 7 17 7 17 16"/></svg>
        </span>
        <span class="folio-row__desc"><span>${y(u.desc)}</span></span>
      </a>`).join(""),ei(w,n)),Ka(a)}function ei(t,e){const a=r("#folioModal");if(!a)return;const i=r("#folioModalPanel"),o=r("#folioModalOverlay"),n=r("#folioModalClose"),s=r("#folioModalBody"),c=r("#folioModalHero"),f=r("#folioCarouselTrack"),h=r("#folioCarouselDots"),w=r("#folioCarouselPrev"),u=r("#folioCarouselNext"),m=r("#folioModalGallery"),d=r("#folioModalGalleryGrid"),l=r("#folioModalTitle");let C=null,M=null,k=-1;const R=p=>{if(!l)return;l.replaceChildren();const L=String(p||"").trim().split(/\s+/).filter(Boolean);L.forEach((E,q)=>{const I=document.createElement("span");I.className="folio-word";const ae=document.createElement("span");ae.className="folio-word__in",ae.style.setProperty("--i",q),ae.textContent=E,I.appendChild(ae),l.appendChild(I),q<L.length-1&&l.appendChild(document.createTextNode(" "))})},T={count:0,index:0,timer:null},z=(p,L)=>{T.count&&(T.index=(p+T.count)%T.count,f.querySelectorAll(".folio-carousel__slide").forEach((E,q)=>E.classList.toggle("is-active",q===T.index)),h.querySelectorAll(".folio-carousel__dot").forEach((E,q)=>E.classList.toggle("active",q===T.index)),L&&P())},te=p=>z(T.index+1,p),Te=p=>z(T.index-1,p),ce=()=>{T.timer&&(clearInterval(T.timer),T.timer=null)},P=()=>{ce(),T.count>1&&(T.timer=setInterval(()=>te(!1),5200))},X=p=>{if(ce(),T.index=0,T.count=p?p.length:0,!T.count){c.classList.remove("has-images"),f.innerHTML="",h.innerHTML="";return}c.classList.add("has-images"),f.innerHTML=p.map((L,E)=>`<div class="folio-carousel__slide${E===0?" is-active":""}"><img src="${y(ye(L))}" alt="" loading="lazy" /></div>`).join(""),f.querySelectorAll("img").forEach(L=>{L.addEventListener("error",()=>L.classList.add("is-broken"),{once:!0})}),h.innerHTML=p.map((L,E)=>`<button class="folio-carousel__dot${E===0?" active":""}" data-i="${E}" data-link aria-label="Go to image ${E+1}"></button>`).join(""),P()},He=p=>{if(!m||!d)return;d.replaceChildren();const L=Array.isArray(p?.gallery)?p.gallery:[];if(!L.length&&Number.isInteger(p?._index)){const E=document.querySelector(`template[data-gallery="${p._index}"]`);E?.content.querySelector(".folio-figure")&&d.appendChild(E.content.cloneNode(!0))}else L.forEach(E=>{const q=ye(E.src);if(q==="#")return;const I=document.createElement("figure");if(I.className=`folio-figure${E.type==="video"?" folio-figure--video":""}`,E.type==="video"){const Q=document.createElement("div");Q.className="folio-video";const K=document.createElement("iframe");K.src=q,K.title=E.alt||p.title||"Project video",K.loading="lazy",K.setAttribute("allowfullscreen","true"),K.setAttribute("referrerpolicy","no-referrer"),Q.appendChild(K),I.appendChild(Q)}else{const Q=document.createElement("img");Q.src=q,Q.alt=E.alt||p.title||"Project image",Q.loading="lazy",I.appendChild(Q)}const ae=document.createElement("figcaption");ae.textContent=E.caption||"",I.appendChild(ae),d.appendChild(I)});m.style.display=d.children.length?"":"none"},mt=p=>{const L=Number.isInteger(p._index)?p._index:e.findIndex(K=>K.id===p.id);k=L;const E=r("#folioModalCount");E&&(E.textContent=L>=0?`${String(L+1).padStart(2,"0")} / ${String(e.length).padStart(2,"0")}`:""),r("#folioModalIdx").textContent=p.idx,R(p.title),r("#folioModalCat").textContent=p.role,r("#folioModalHeroMark").textContent=p.title,r("#folioModalOverview").textContent=p.overview||p.desc,r("#folioModalStack").innerHTML=p.stack.map(K=>`<i>${y(K)}</i>`).join(""),r("#folioModalHighlights").innerHTML=(p.highlights||[]).map(K=>`<li>${y(K)}</li>`).join(""),c.style.setProperty("--g",p.gradient),i.style.setProperty("--g",p.gradient);const q=r("#folioNavPrevTitle"),I=r("#folioNavNextTitle");L>=0&&e.length&&(q&&(q.textContent=e[(L-1+e.length)%e.length].title),I&&(I.textContent=e[(L+1)%e.length].title)),X(p.images),He(p);const ae=r("#folioModalVisit"),Q=r("#folioModalSource");p.live?(ae.href=ye(p.live),ae.style.display=""):ae.style.display="none",p.source?(Q.href=ye(p.source),Q.style.display=""):Q.style.display="none"},gt=p=>{if(!e.length)return;const L=(p+e.length)%e.length;s.removeAttribute("data-shown"),clearTimeout(M),M=setTimeout(()=>{mt({...e[L],_index:L}),s.scrollTop=0,s.offsetWidth,requestAnimationFrame(()=>s.setAttribute("data-shown",""))},oe?0:220)},Jt=(p,L)=>{C=L||null,a.classList.remove("closing"),mt(p),s.scrollTop=0,s.removeAttribute("data-shown"),a.classList.add("open"),a.setAttribute("aria-hidden","false"),document.documentElement.classList.add("modal-lock"),clearTimeout(M),M=setTimeout(()=>s.setAttribute("data-shown",""),oe?0:170)},Oe=()=>{if(!a.classList.contains("open")||a.classList.contains("closing"))return;a.classList.add("closing"),a.classList.remove("open"),a.setAttribute("aria-hidden","true"),document.documentElement.classList.remove("modal-lock"),s.removeAttribute("data-shown"),ce();const p=i;let L=!1;const E=()=>{if(!L&&(L=!0,p.removeEventListener("transitionend",q),a.classList.remove("closing"),X(null),d&&(d.innerHTML=""),C))try{C.focus({preventScroll:!0})}catch{}},q=I=>{I.target===p&&I.propertyName==="transform"&&E()};p.addEventListener("transitionend",q),setTimeout(E,780)};t.querySelectorAll(".folio-row").forEach(p=>{p.addEventListener("click",L=>{L.preventDefault();const E=+p.dataset.folio;Number.isInteger(E)&&e[E]&&Jt({...e[E],_index:E},p)})}),o.addEventListener("click",Oe),n.addEventListener("click",Oe),addEventListener("keydown",p=>{a.classList.contains("open")&&(p.key==="Escape"?Oe():p.key==="ArrowLeft"?Te(!0):p.key==="ArrowRight"&&te(!0))}),w.addEventListener("click",p=>{p.stopPropagation(),Te(!0)}),u.addEventListener("click",p=>{p.stopPropagation(),te(!0)}),r("#folioModalPrev")?.addEventListener("click",()=>{k>=0&&gt(k-1)}),r("#folioModalNext")?.addEventListener("click",()=>{k>=0&&gt(k+1)}),h.addEventListener("click",p=>{const L=p.target.closest(".folio-carousel__dot");L&&(p.stopPropagation(),z(+L.dataset.i,!0))}),c.addEventListener("mouseenter",ce),c.addEventListener("mouseleave",()=>{a.classList.contains("open")&&P()});const ea=p=>{if(!a.classList.contains("open"))return;if(!s.contains(p.target)){p.preventDefault();return}const L=s.scrollTop<=0,E=s.scrollTop+s.clientHeight>=s.scrollHeight-1;(L&&p.deltaY<0||E&&p.deltaY>0)&&p.preventDefault()};addEventListener("wheel",ea,{passive:!1}),addEventListener("touchmove",p=>{a.classList.contains("open")&&!s.contains(p.target)&&p.preventDefault()},{passive:!1}),a._close=Oe}let $,ue,j,Le,be,Ee=null;const x={},ke=[],me=[];let Me=null,Y=null,re=null,ve=null,O=null,ge=null,Fe=null,Ke=null;const W={x:0,y:0},de={px:0,py:0,strength:0},qe=new pe;let Ie=0;const b={active:!1,hover:!1,raycaster:new Ea,ndc:new U,lastX:0,lastY:0,velX:0,velY:0,_ax:new pe(1,0,0),_ay:new pe(0,1,0)},bt=.95,Dt={planet:G?9e3:22e3,rings:G?6e3:14e3},A={density:.45,brightness:.3,saturation:2,hue:.08,starBrightness:.22,bloom:.55,spin:.05,pointerPull:.08,trailLength:16,trailWidth:6,trailGlow:10,trailHue:210,trailFade:.7},H={hue:24,metal:.72,rough:.16,size:1.2,detail:1,edges:.55,spin:.18};function ti(t,e){const a=new Float32Array(t*3),i=Math.PI*(3-Math.sqrt(5));for(let o=0;o<t;o++){const n=1-o/(t-1)*2,s=Math.sqrt(1-n*n),c=i*o,f=e*(.96+Math.random()*.06);a[o*3]=Math.cos(c)*s*f,a[o*3+1]=n*f,a[o*3+2]=Math.sin(c)*s*f}return a}function Nt(){const t=Math.max(1e3,Math.round(Dt.planet*A.density)),e=1,a=ti(t,e),i=new Float32Array(t*3),o=new Float32Array(t),n=new Float32Array(t),s=new N("#4728c9"),c=new N("#4ed6ff"),f=new N("#ffe1b8");for(let h=0;h<t;h++){const u=(a[h*3+1]/e+1)/2,m=s.clone().lerp(c,Math.pow(u,.8));Math.random()>.955&&m.lerp(f,.55),i[h*3]=m.r,i[h*3+1]=m.g,i[h*3+2]=m.b,o[h]=.4+Math.random()*1.1,n[h]=Math.random()}return Ht(a,i,o,n,$t(28,.18,1.2,1))}function zt(){const t=Math.max(800,Math.round(Dt.rings*A.density)),e=[[1.32,1.55],[1.62,1.95],[2.02,2.28]],a=new Float32Array(t*3),i=new Float32Array(t*3),o=new Float32Array(t),n=new Float32Array(t),s=new N("#c4ecff"),c=new N("#ffffff"),f=new N("#ffb07a");for(let h=0;h<t;h++){const w=e[Math.floor(Math.random()*e.length)],u=w[0]+Math.random()*(w[1]-w[0]),m=Math.random()*Math.PI*2;a[h*3]=Math.cos(m)*u,a[h*3+1]=(Math.random()-.5)*.04,a[h*3+2]=Math.sin(m)*u;const d=s.clone().lerp(Math.random()>.5?c:f,Math.random()*.5);i[h*3]=d.r,i[h*3+1]=d.g,i[h*3+2]=d.b,o[h]=.3+Math.random()*.8,n[h]=Math.random()}return Ht(a,i,o,n,$t(20,.04,2))}function ai(){const t=G?1200:2600,e=new Float32Array(t*3),a=new Float32Array(t),i=new Float32Array(t);for(let s=0;s<t;s++){const c=9+Math.random()*18,f=Math.random()*Math.PI*2,h=Math.acos(2*Math.random()-1);e[s*3]=c*Math.sin(h)*Math.cos(f),e[s*3+1]=c*Math.cos(h),e[s*3+2]=c*Math.sin(h)*Math.sin(f),a[s]=.4+Math.random()*1.4,i[s]=Math.random()}const o=new ft;o.setAttribute("position",new xe(e,3)),o.setAttribute("aScale",new xe(a,1)),o.setAttribute("aRandom",new xe(i,1));const n=new he({vertexShader:Ia,fragmentShader:Ga,uniforms:{uTime:{value:0},uSize:{value:14},uPixelRatio:{value:Ae},uTheme:{value:0},uReveal:{value:1},uBrightness:{value:A.starBrightness}},transparent:!0,depthWrite:!1,depthTest:!1,blending:At,blendEquation:Pt,blendSrc:Ve,blendDst:Ve});return ke.push(n),Me=n,new kt(o,n)}function $t(t,e=.18,a=1.2,i=0){return{uTime:{value:0},uSize:{value:t},uScale:{value:1},uPixelRatio:{value:Ae},uNoiseAmp:{value:e},uNoiseFreq:{value:a},uTheme:{value:0},uFaceCull:{value:i},uFade:{value:1},uBrightness:{value:A.brightness},uSaturation:{value:A.saturation},uHue:{value:A.hue},uPointer:{value:new U(0,0)},uPointerStrength:{value:0},uPointerRadius:{value:.42},uPointerPull:{value:A.pointerPull},uAspect:{value:innerWidth/innerHeight}}}function Ht(t,e,a,i,o){const n=new ft;n.setAttribute("position",new xe(t,3)),n.setAttribute("aColor",new xe(e,3)),n.setAttribute("aScale",new xe(a,1)),n.setAttribute("aRandom",new xe(i,1));const s=new he({vertexShader:Oa,fragmentShader:qa,uniforms:o,transparent:!0,depthWrite:!1,depthTest:!0,blending:At,blendEquation:Pt,blendSrc:Ve,blendDst:Ve});return ke.push(s),me.push(s),new kt(n,s)}function ii(){const t=new Be,e=Math.max(0,Math.round(H.detail)),a=new Lt(1,e),i=new N().setHSL(H.hue/360,.7,.55),o=new Ta({color:i,metalness:H.metal,roughness:H.rough,flatShading:!0,clearcoat:1,clearcoatRoughness:.14,iridescence:.55,iridescenceIOR:1.3,envMapIntensity:1.25,transparent:!0,opacity:0});O=new ut(a,o);const n=new N().setHSL((H.hue+30)%360/360,.9,.7),s=new Sa({color:n,transparent:!0,opacity:0});return ge=new _a(new Et(a),s),t.add(O,ge),t.scale.setScalar(H.size),Fe=new La(16777215,0,12),Fe.position.set(2.4,2,3),t}function Ot(){O&&(O.material.color.setHSL(H.hue/360,.68,.56),O.material.metalness=H.metal,O.material.roughness=H.rough,ge.material.color.setHSL((H.hue+28)%360/360,.9,.7),ve&&ve.scale.setScalar(H.size))}function oi(){try{const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),a=e.createLinearGradient(0,0,0,256);a.addColorStop(0,"#fff8ee"),a.addColorStop(.38,"#f0c39b"),a.addColorStop(.58,"#7b4a34"),a.addColorStop(1,"#090a1c"),e.fillStyle=a,e.fillRect(0,0,512,256);const i=e.createRadialGradient(365,76,4,365,76,118);i.addColorStop(0,"rgba(255,255,255,.98)"),i.addColorStop(.32,"rgba(255,196,138,.7)"),i.addColorStop(1,"rgba(255,190,130,0)"),e.fillStyle=i,e.fillRect(0,0,512,256);const o=e.createRadialGradient(90,206,4,90,206,150);o.addColorStop(0,"rgba(112,142,255,.55)"),o.addColorStop(1,"rgba(112,142,255,0)"),e.fillStyle=o,e.fillRect(0,0,512,256);const n=new ba(t);n.mapping=wa,n.colorSpace=Ca;const s=new Ma($);s.compileEquirectangularShader(),ue.environment=s.fromEquirectangular(n).texture,n.dispose(),s.dispose()}catch(t){console.warn("[env] studio map skipped:",t.message)}}function wt(){if(!O)return;const t=Math.max(0,Math.round(H.detail)),e=new Lt(1,t);O.geometry.dispose(),O.geometry=e,ge.geometry.dispose(),ge.geometry=new Et(e),Ot()}const ni=`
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
`;function si(){const t=new he({vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 1.0, 1.0);
      }
    `,fragmentShader:ni,uniforms:{uTime:{value:0},uTheme:{value:0},uAspect:{value:innerWidth/innerHeight},uPointer:{value:new U(0,0)},uDark:{value:new N("#000104")},uPaperLow:{value:new N("#e5e1d9")},uPaperHigh:{value:new N("#f2efea")},uInk:{value:new N("#5e5a52")}},depthTest:!1,depthWrite:!1,transparent:!1}),e=new ut(new ya(2,2),t);e.frustumCulled=!1,e.renderOrder=-1e3,ue.add(e),Ee=e}function ri(){const t=r("#webgl");$=new pa({canvas:t,antialias:!1,alpha:!1}),$.setSize(innerWidth,innerHeight),$.setPixelRatio(Ae),$.setClearColor("#000104",1),$.toneMapping=ma,ue=new ga,si(),oi(),j=new va(45,innerWidth/innerHeight,.1,100),j.position.set(0,0,4.8),x.universe=new Be,x.drift=new Be,x.tilt=new Be,x.spin=new Be,x.tilt.rotation.z=.42,x.tilt.rotation.x=.15,Y=Nt(),re=zt(),x.spin.add(Y,re),ve=ii(),x.spin.add(ve),x.tilt.add(x.spin),x.drift.add(x.tilt),x.universe.add(x.drift),ue.add(x.universe),Fe&&ue.add(Fe),Ke=new xa(12570879,0),ue.add(Ke),x.stars=ai(),ue.add(x.stars),Le=new Ba($),Le.addPass(new Da(ue,j)),be=new Pe(new U(innerWidth,innerHeight),A.bloom,.2,.7),Le.addPass(be),Le.addPass(new $a),$&&typeof $.compile=="function"&&$.compile(ue,j)}const Ge=[{x:1.5,y:.05,z:0,s:1.05},{x:-1.7,y:-.15,z:-.6,s:.85},{x:1.6,y:.25,z:-.9,s:.78},{x:0,y:0,z:.3,s:1.2}];function li(t){const e=t*(Ge.length-1),a=Math.min(Math.floor(e),Ge.length-2),i=e-a,o=Ge[a],n=Ge[a+1],s=i*i*(3-2*i),c=(f,h)=>f+(h-f)*s;return{x:c(o.x,n.x),y:c(o.y,n.y),z:c(o.z,n.z),s:c(o.s,n.s)}}const g={current:0,target:0,max:0};let Ce,nt=[],qt=!1,st=!1;const we={items:[]},ie={busy:!1,tween:null,tweening:!1},Se={x:0,y:0},Z={prevY:0,blur:0,applied:0},v={head:null,list:null,headTop:0,listTop:0,headLive:!1,listLive:!1,enterStart:0,enterEnd:1,lastP:-1,opened:!1,done:!1};let Ze=1;const _={stage:null,scene:null,about:null,hero:null,start:0,end:0,p:-1},_e={x:0,y:0},Je=[];function ci(){if(Je.length||!_.scene)return;const t=_.scene.querySelectorAll(".aurora__blob"),e=[{amp:14,sp:.0045},{amp:16,sp:.005},{amp:18,sp:.003},{amp:12,sp:.004}];t.forEach((a,i)=>{const o=e[i%e.length];Je.push({el:a,x:0,y:0,s:1,tx:et(o.amp),ty:et(o.amp),ts:.85+Math.random()*.5,sp:o.sp,amp:o.amp})})}function et(t){return(Math.random()*2-1)*t}function di(){if(Je.length)for(const t of Je)t.x+=(t.tx-t.x)*t.sp,t.y+=(t.ty-t.y)*t.sp,t.s+=(t.ts-t.s)*t.sp*.7,Math.hypot(t.tx-t.x,t.ty-t.y)<.6&&(t.tx=et(t.amp),t.ty=et(t.amp),t.ts=.85+Math.random()*.5),t.el.style.transform=`translate(${t.x.toFixed(2)}vmax, ${t.y.toFixed(2)}vmax) scale(${t.s.toFixed(3)})`}function It(){const t=Ce.offsetHeight;document.body.style.height=t+"px",g.max=Math.max(t-innerHeight,1)}function Gt(){if(_.stage=_.stage||r("#bgStage"),_.scene=_.scene||r("#bgScene"),_.about=_.about||r("#about"),_.hero=_.hero||r("#home"),!_.about)return;const t=_.about.getBoundingClientRect().top+g.current;_.start=t-innerHeight*.55,_.end=t-innerHeight*.05}function Wt(){nt=[...document.querySelectorAll(".reveal,.reveal-text,.row-reveal")].map(t=>{const e=t.getBoundingClientRect();return{el:t,top:e.top+g.current,shown:t.classList.contains("is-visible")}}),st=nt.every(t=>t.shown)}function rt(){if(!qt||st)return;const t=g.current+innerHeight*.86;let e=!0;for(const a of nt)!a.shown&&a.top<t&&(a.el.classList.add("is-visible"),a.shown=!0),a.shown||(e=!1);e&&(st=!0)}function ui(){if(!_.stage)return;if(!V&&ze){$.domElement.style.opacity="1";return}if(V){_.p!==-2&&(_.p=-2,_.hero&&(_.hero.style.opacity="",_.hero.style.pointerEvents=""));const n=Math.min(1,Math.max(.02,ee.t));$.domElement.style.opacity=n.toFixed(3);return}const t=Math.max(_.end-_.start,1);let e=(g.current-_.start)/t;e=Math.max(0,Math.min(1,e));const a=e*e*e*(e*(e*6-15)+10),o=ee.t>.01?1:1-a*.96;if((Math.abs(a-_.p)>5e-4||Math.abs(o-(_.canvasOp??-1))>.001)&&(_.p=a,_.canvasOp=o,_.stage.style.setProperty("--p",a.toFixed(4)),$.domElement.style.opacity=o.toFixed(3),_.hero)){const n=Math.max(0,1-a*1.25);_.hero.style.opacity=n.toFixed(3),_.hero.style.pointerEvents=a>.6?"none":""}}function Ut(){if(we.lastPos=null,oe||!Ce){we.items=[];return}we.items=[...Ce.querySelectorAll(".section, .ticker, .footer")].map(t=>{const e=t.getBoundingClientRect();return{el:t,top:e.top+g.current,height:e.height,ep:-1,xp:-1}})}function fi(){if(!we.items.length||we.lastPos===g.current)return;we.lastPos=g.current;const t=innerHeight;for(const e of we.items){const a=e.top-g.current,i=Math.max(1,Math.min(e.height*.9,t*.55)),o=le(D((t-a)/i)),n=le(D((t*.9-(a+e.height))/(t*.7)));(Math.abs(o-e.ep)>.0015||Math.abs(n-e.xp)>.0015)&&(e.ep=o,e.xp=n,e.el.style.setProperty("--ep",o.toFixed(3)),e.el.style.setProperty("--xp",n.toFixed(3)))}}function Yt(){v.head=document.querySelector(".portfolio"),v.list=document.querySelector(".portfolio__list"),v.head&&(v.headTop=v.head.getBoundingClientRect().top+g.current,v.listTop=v.list?v.list.getBoundingClientRect().top+g.current:v.headTop+innerHeight*.4,v.enterStart=v.headTop-innerHeight*.95,v.enterEnd=v.headTop-innerHeight*.4,v.opened&&v.head.classList.add("is-open"))}function hi(){if(oe||!v.head||v.done)return;const t=g.current+innerHeight*.86;if(!v.headLive&&v.headTop<t&&(v.headLive=!0,v.head.classList.add("is-live")),!v.listLive&&v.list&&v.listTop<g.current+innerHeight*.9&&(v.listLive=!0,v.list.classList.add("is-live")),!v.opened){const e=Math.max(v.enterEnd-v.enterStart,1),a=le(D((g.current-v.enterStart)/e));(Math.abs(a-v.lastP)>8e-4||v.lastP<0)&&(v.lastP=a,v.head.style.setProperty("--pfx",a.toFixed(4))),a>=.999&&(v.opened=!0,v.head.classList.add("is-open"),v.head.style.removeProperty("--pfx"))}v.headLive&&v.listLive&&v.opened&&(v.done=!0)}function pi(t){if(!t||!t.startsWith("#"))return null;const e=document.querySelector(t);if(!e)return null;const a=e.getBoundingClientRect();return Math.min(Math.max(0,a.top+g.current),g.max)}function mi(t){ie.tweening=!1,g.current=t,g.target=t,window.scrollTo(0,t)}function Ct(t,e=1.05,a="power4.inOut"){ie.tween&&ie.tween.kill(),ie.tweening=!0;const i={y:g.current};ie.tween=F.to(i,{y:t,duration:e,ease:a,onUpdate(){g.target=i.y,window.scrollTo(0,i.y)},onComplete(){ie.tween=null,ie.tweening=!1,g.target=Math.min(window.scrollY,g.max)}})}function De(t,e={}){const a=pi(t);if(a===null)return;if(oe){mi(a);return}if(ie.busy)return;const i=r("#pageTransition");if(!i){Ct(a);return}ie.busy=!0;const o=[...i.querySelectorAll(".page-transition__cols i")],n=i.querySelector(".page-transition__caption"),s=r("#pageTransitionIdx"),c=r("#pageTransitionLabel");s&&(s.textContent=e.index||""),c&&(c.textContent=e.label||""),F.killTweensOf([o,n]),F.set(i,{autoAlpha:1}),F.set(o,{scaleY:0,transformOrigin:"50% 100%"}),F.set(n,{autoAlpha:0,y:26,filter:"blur(10px)"}),F.timeline({defaults:{ease:"power4.inOut"},onComplete(){ie.busy=!1,F.set(i,{autoAlpha:0})}}).to(o,{scaleY:1,duration:.62,stagger:.045}).to(n,{autoAlpha:1,y:0,filter:"blur(0px)",duration:.4,ease:"power3.out"},.34).add(()=>Ct(a,1.05,"power4.inOut"),.5).to(n,{autoAlpha:0,y:-20,filter:"blur(8px)",duration:.32,ease:"power2.in"},1.12).to(o,{scaleY:0,transformOrigin:"50% 0%",duration:.7,stagger:{each:.04,from:"end"}},1.2)}function lt(t,e="",a=""){const i=document.querySelector(`#menuNav a[href="${t}"]`);return{label:i?.dataset.navLabel||e,index:i?.dataset.navIndex||a}}let Mt=performance.now();function Xt(t){const e=Math.max(0,t-Mt),a=Math.min(e/1e3,.05),i=Math.min(e/1e3,.25);if(Mt=t,Ie+=a,g.current+=(g.target-g.current)*(1-Math.exp(-i*5.2)),Math.abs(g.target-g.current)<.05&&(g.current=g.target),Ce.style.transform=`translate3d(0,${-g.current}px,0)`,!oe&&!G){const s=(g.current-Z.prevY)/Math.max(i,1e-4);Z.prevY=g.current;const c=Math.min(1,Math.abs(s)/2e3);Z.blur+=(c-Z.blur)*(1-Math.exp(-i*12));const f=Z.blur>.02,h=f?Math.min(1.2,Z.blur*1.2):0;(Math.abs(h-Z.applied)>.02||!f&&Z.applied!==0)&&(Z.applied=f?h:0,Ce.style.filter=f?`blur(${h.toFixed(2)}px)`:"")}else Z.prevY=g.current,Z.applied!==0&&(Z.applied=0,Ce.style.filter="");if(rt(),ui(),fi(),hi(),ne(g.max>0?g.current/g.max:0),_.about){const s=Math.max(_.end-_.start,1),c=1-le(D((g.current-_.start)/s));Math.abs(c-Ze)>.0015?$e(ee.t,c):Ze=c}if(Me&&x.stars&&x.stars.visible&&(Me.uniforms.uTime.value=Ie),Y&&Y.visible||re&&re.visible)for(const s of me)s.uniforms.uTime.value=Ie;if(Se.x+=(W.x-Se.x)*.035,Se.y+=(W.y-Se.y)*.035,Ee&&Ee.visible){const s=Ee.material.uniforms;s.uTime.value=Ie,s.uAspect.value=innerWidth/innerHeight,s.uPointer.value.set(Se.x,Se.y)}if(x.spin.rotation.y+=a*A.spin,x.stars&&x.stars.visible&&(x.stars.rotation.y+=a*.005),O&&O.visible&&!b.active){b.velX*=bt,b.velY*=bt,Math.abs(b.velX)<1e-5&&(b.velX=0),Math.abs(b.velY)<1e-5&&(b.velY=0);const s=a*H.spin,c=Math.min(1,(Math.abs(b.velX)+Math.abs(b.velY))/.01);ve.rotateOnWorldAxis(b._ay,b.velY+s*(1-c)),ve.rotateOnWorldAxis(b._ax,b.velX+s*.35*(1-c))}const o=g.current/g.max,n=li(o);if(x.drift.position.x+=(n.x-x.drift.position.x)*.06,x.drift.position.y+=(n.y-x.drift.position.y)*.06,x.drift.position.z+=(n.z-x.drift.position.z)*.06,x.drift.scale.x+=(n.s-x.drift.scale.x)*.06,x.drift.scale.y=x.drift.scale.z=x.drift.scale.x,j.position.x+=(W.x*.55-j.position.x)*.04,j.position.y+=(-W.y*.4-j.position.y)*.04,j.lookAt(0,0,0),x.universe.rotation.y+=(W.x*.12-x.universe.rotation.y)*.04,x.universe.rotation.x+=(W.y*.08-x.universe.rotation.x)*.04,_.scene&&_.p>.001&&!V&&(ci(),di(),!G)){const s=W.x*26,c=W.y*18;_e.x+=(s-_e.x)*.05,_e.y+=(c-_e.y)*.05,_.scene.style.setProperty("--mx",_e.x.toFixed(2)+"px"),_.scene.style.setProperty("--my",_e.y.toFixed(2)+"px")}if(Y&&!G&&Y.visible){Y.getWorldPosition(qe),qe.project(j);const s=innerWidth/innerHeight,c=-W.y,f=(W.x-qe.x)*s,h=c-qe.y,w=Math.hypot(f,h),u=.55*x.drift.scale.x,m=Math.max(0,1-w/u);de.strength+=(m-de.strength)*.08,de.px+=(W.x-de.px)*.12,de.py+=(c-de.py)*.12;for(const d of me)d.uniforms.uPointer.value.set(de.px,de.py),d.uniforms.uPointerStrength.value=de.strength,d.uniforms.uAspect.value=s}G||(J.rx+=(J.mx-J.rx)*.18,J.ry+=(J.my-J.ry)*.18,se.style.transform=`translate(${J.rx}px,${J.ry}px) translate(-50%,-50%)`,Mi()),Le.render(),requestAnimationFrame(Xt)}const Tt={dark:new N("#000104"),light:new N("#ece7dd")},ee={t:0};let V=!1,ct=null,ze=!1,We=null;function tt(){const t=ee.t,e=pt(t),a=Tt.dark.clone().lerp(Tt.light,e);$.setClearColor(a,1),jt(e),ke.forEach(i=>i.uniforms.uTheme.value=t),$e(t),ze&&!V&&e<=.045&&(ze=!1,document.body.classList.remove("light"))}function Ne(t,e=!1,a=0){if(V=t,ze=!1,t?document.body.classList.add("light"):a>0&&!e?ze=!0:document.body.classList.remove("light"),localStorage.setItem("mf-theme",t?"light":"dark"),ct&&ct(),We&&We.kill(),e){ee.t=t?1:0,tt();return}We=F.to(ee,{t:t?1:0,duration:t?1.35:1.9,ease:t?"power3.inOut":"none",onUpdate:tt,onComplete(){We=null,tt()}})}function pt(t){if(V)return Math.pow(le(D(t)),1.35);const e=1-D(t),a=1-le(D(e/.4));return Math.pow(a,2.2)}function gi(t){const e=1-D(t),a=le(D((e-.36)/.64));return Math.pow(a,2.6)}function vi(t){const e=1-D(t),a=le(D((e-.32)/.68));return Math.pow(a,2.2)}function $e(t,e=Ze){Ze=e;const a=pt(t);Ee&&(Ee.material.uniforms.uTheme.value=a);const i=V?0:gi(t),o=(V?Math.pow(1-D(t),1.8):i)*e;me.forEach(f=>{f.uniforms.uFade&&(f.uniforms.uFade.value=o)});const n=le(D((1-D(t)-.36)/.64)),s=V?1:.93+.07*n;Y&&Y.scale.setScalar(s),re&&re.scale.setScalar(s),Me&&(Me.uniforms.uReveal.value=V?Math.pow(1-D(t),2):vi(t));const c=V?D(t)*e:Math.pow(1-le(D((1-D(t))/.34)),1.8)*e;O&&(O.material.opacity=c,O.visible=c>.001),ge&&(ge.material.opacity=c*H.edges,ge.visible=c>.001),Fe&&(Fe.intensity=c*2.2),Ke&&(Ke.intensity=c*.9)}let at=!1;function xi(){const t=!V;if(oe){Ne(t,!1,t?0:1);return}if(at)return;const e=r("#themeSweep");if(!e){Ne(t);return}at=!0;const a=1.05;e.style.setProperty("--sweep-dur",`${a}s`),e.classList.toggle("theme-sweep--to-light",t),e.classList.toggle("theme-sweep--to-dark",!t),e.classList.remove("active"),e.offsetWidth,e.classList.add("active"),t?setTimeout(()=>Ne(!0),a*1e3*.42):Ne(!1,!1,a*1e3*.42),setTimeout(()=>{e.classList.remove("active"),at=!1},a*1e3+60)}function it(){me.forEach(t=>{t.uniforms.uBrightness.value=A.brightness,t.uniforms.uSaturation.value=A.saturation,t.uniforms.uHue.value=A.hue,t.uniforms.uPointerPull.value=A.pointerPull}),Me&&(Me.uniforms.uBrightness.value=A.starBrightness),jt(pt(ee.t))}function jt(t=ee.t){be&&(be.strength=Math.max(0,A.bloom-t*.3),be.radius=.2+t*.08,be.threshold=.7+t*.22)}function St(){Y&&(x.spin.remove(Y,re),[Y,re].forEach(t=>{t.geometry.dispose();const e=ke.indexOf(t.material);e>-1&&ke.splice(e,1);const a=me.indexOf(t.material);a>-1&&me.splice(a,1),t.material.dispose()}),Y=Nt(),re=zt(),x.spin.add(Y,re),me.forEach(t=>t.uniforms.uTheme.value=ee.t),$e(ee.t))}const yi=[{key:"density",label:"Density",min:.2,max:2,step:.05,fmt:t=>`${Math.round(t*100)}%`,rebuild:!0},{key:"brightness",label:"Brightness",min:.3,max:2.2,step:.05,fmt:t=>t.toFixed(2)},{key:"saturation",label:"Saturation",min:0,max:2,step:.05,fmt:t=>t.toFixed(2)},{key:"hue",label:"Hue shift",min:0,max:1,step:.01,fmt:t=>`${Math.round(t*360)}°`},{key:"starBrightness",label:"Stars",min:0,max:2,step:.05,fmt:t=>t.toFixed(2)},{key:"bloom",label:"Glow",min:0,max:1.8,step:.05,fmt:t=>t.toFixed(2),apply:!0},{key:"spin",label:"Spin",min:0,max:.25,step:.005,fmt:t=>t.toFixed(3)},{key:"pointerPull",label:"Cursor pull",min:0,max:.4,step:.01,fmt:t=>t.toFixed(2)},{key:"trailLength",label:"Trail length",min:4,max:40,step:1,fmt:t=>`${Math.round(t)}`,trail:!0},{key:"trailWidth",label:"Trail width",min:1,max:20,step:.5,fmt:t=>t.toFixed(1)},{key:"trailGlow",label:"Trail glow",min:0,max:30,step:1,fmt:t=>`${Math.round(t)}`},{key:"trailHue",label:"Trail color",min:0,max:360,step:1,fmt:t=>`${Math.round(t)}°`},{key:"trailFade",label:"Trail fade",min:0,max:1,step:.05,fmt:t=>t.toFixed(2)}],bi=[{key:"hue",label:"Hue",min:0,max:360,step:1,fmt:t=>`${Math.round(t)}°`},{key:"metal",label:"Metalness",min:0,max:1,step:.01,fmt:t=>t.toFixed(2)},{key:"rough",label:"Roughness",min:0,max:1,step:.01,fmt:t=>t.toFixed(2)},{key:"size",label:"Size",min:.6,max:1.8,step:.05,fmt:t=>t.toFixed(2)},{key:"detail",label:"Detail",min:0,max:5,step:1,fmt:t=>`${Math.round(t)}`,rebuild:!0},{key:"edges",label:"Edge glow",min:0,max:1,step:.05,fmt:t=>t.toFixed(2)},{key:"spin",label:"Spin",min:0,max:1,step:.02,fmt:t=>t.toFixed(2)}];function wi(){const t=r("#fxPanel"),e=r("#fxBtn"),a=r("#fxBody");if(!t||!e||!a)return;const i=t.querySelector(".fx-panel__title"),o=t.querySelector(".fx-panel__title-cn"),n=t.querySelector(".fx-panel__sub"),s={...A},c={...H};let f=null;function h(){const u=V,m=u?bi:yi,d=u?H:A;i&&i.childNodes[0]&&(i.childNodes[0].textContent=u?"Polyhedron":"Particles"),o&&(o.textContent=u?"Polyhedron controls":"Particle controls"),n&&(n.textContent=u?"Shape the day form":"Fine-tune the scene"),a.innerHTML=m.map(l=>`
      <label class="fx-row" data-key="${l.key}">
        <span class="fx-row__label">${l.label}</span>
        <input type="range" class="fx-range" min="${l.min}" max="${l.max}" step="${l.step}" value="${d[l.key]}" />
        <span class="fx-row__val">${l.fmt(d[l.key])}</span>
      </label>`).join("")+`
      <button class="fx-reset" id="fxReset">Reset</button>`,a.querySelectorAll(".fx-row").forEach(l=>{const C=m.find(R=>R.key===l.dataset.key),M=l.querySelector(".fx-range"),k=l.querySelector(".fx-row__val");M.addEventListener("input",()=>{const R=parseFloat(M.value);d[C.key]=R,k.textContent=C.fmt(R),u?C.rebuild?(clearTimeout(f),f=setTimeout(wt,90)):(Ot(),$e(ee.t)):C.rebuild?(clearTimeout(f),f=setTimeout(St,90)):C.trail?dt():it()})}),r("#fxReset").addEventListener("click",()=>{u?(Object.assign(H,c),wt(),$e(ee.t)):(Object.assign(A,s),St(),it(),dt()),a.querySelectorAll(".fx-row").forEach(l=>{const C=m.find(M=>M.key===l.dataset.key);l.querySelector(".fx-range").value=d[C.key],l.querySelector(".fx-row__val").textContent=C.fmt(d[C.key])})})}ct=h,h();const w=u=>{const m=u??!t.classList.contains("open");if(t.classList.toggle("open",m),e.classList.toggle("is-active",m),e.setAttribute("aria-expanded",m),m){const d=r("#chatPanel"),l=r("#presenceBtn");d?.classList.remove("open"),l?.classList.remove("is-active")}};e.addEventListener("click",u=>{u.stopPropagation(),w()}),document.addEventListener("click",u=>{t.classList.contains("open")&&!t.contains(u.target)&&!e.contains(u.target)&&w(!1)}),t.addEventListener("click",u=>u.stopPropagation()),it()}const J={mx:0,my:0,rx:0,ry:0},se=r("#cursorRing"),Vt=r("#cursorDot"),S={canvas:null,ctx:null,dpr:1,pts:[],target:{x:0,y:0},has:!1,prevX:0,prevY:0,intensity:0,fadeFrames:0};function Ci(){if(G||(S.canvas=r("#cursorTrail"),!S.canvas))return;S.ctx=S.canvas.getContext("2d");const t=()=>{S.dpr=Ae,S.canvas.width=innerWidth*S.dpr,S.canvas.height=innerHeight*S.dpr};t(),addEventListener("resize",t),S.target.x=innerWidth/2,S.target.y=innerHeight/2,dt()}function dt(){const t=Math.round(A.trailLength),e=S.target.x,a=S.target.y;S.pts=Array.from({length:t},()=>({x:e,y:a}))}function Mi(){const{ctx:t,pts:e}=S;if(!t||!e.length)return;const a=S.dpr,i=e[0];i.x+=(S.target.x-i.x)*.35,i.y+=(S.target.y-i.y)*.35;for(let m=1;m<e.length;m++)e[m].x+=(e[m-1].x-e[m].x)*.32,e[m].y+=(e[m-1].y-e[m].y)*.32;const o=i.x-S.prevX,n=i.y-S.prevY;S.prevX=i.x,S.prevY=i.y;const s=Math.hypot(o,n),c=Math.min(1,s/5),f=c>S.intensity?.7:.06;S.intensity+=(c-S.intensity)*f;const h=S.has&&S.intensity>=.01;if(h)S.fadeFrames=40;else{if(S.fadeFrames<=0)return;S.fadeFrames--}if(t.globalCompositeOperation="destination-out",t.fillStyle=`rgba(0,0,0,${.12+A.trailFade*.5})`,t.fillRect(0,0,S.canvas.width,S.canvas.height),!h)return;const w=S.intensity;t.globalCompositeOperation="lighter",t.lineCap="round",t.lineJoin="round",t.shadowBlur=A.trailGlow*a;const u=A.trailHue;for(let m=0;m<e.length-1;m++){const d=m/(e.length-1),l=e[m],C=e[m+1],M=A.trailWidth*a*(1-d)*w+.4,k=(u+d*50)%360,R=(1-d)*.85*w;t.strokeStyle=`hsla(${k},100%,68%,${R})`,t.shadowColor=`hsla(${k},100%,60%,${R})`,t.lineWidth=M,t.beginPath(),t.moveTo(l.x*a,l.y*a),t.lineTo(C.x*a,C.y*a),t.stroke()}t.shadowBlur=A.trailGlow*1.6*a,t.shadowColor=`hsla(${u},100%,75%,${.9*w})`,t.fillStyle=`hsla(${u},100%,92%,${.95*w})`,t.beginPath(),t.arc(i.x*a,i.y*a,A.trailWidth*.55*a*w,0,Math.PI*2),t.fill()}function Ti(){if(G||!$?.domElement)return;const e=(o,n)=>!O||!O.visible?!1:(b.ndc.set(o/innerWidth*2-1,-(n/innerHeight)*2+1),b.raycaster.setFromCamera(b.ndc,j),b.raycaster.intersectObject(O,!1).length>0),a=o=>o instanceof Element&&!!o.closest(".header, .chat-panel, .fx-panel, .menu, button, a, input, textarea, select, label, [data-link], [data-magnetic]");addEventListener("mousemove",o=>{if(b.active)return;if(a(o.target)){b.hover&&(b.hover=!1,se.classList.remove("is-grab"));return}const n=e(o.clientX,o.clientY);n!==b.hover&&(b.hover=n,se.classList.toggle("is-grab",n))}),addEventListener("pointerdown",o=>{o.button===0&&(a(o.target)||e(o.clientX,o.clientY)&&(b.active=!0,b.lastX=o.clientX,b.lastY=o.clientY,b.velX=0,b.velY=0,se.classList.add("is-grabbing"),o.preventDefault()))}),addEventListener("pointermove",o=>{if(!b.active)return;J.mx=o.clientX,J.my=o.clientY,Vt.style.transform=`translate(${o.clientX}px,${o.clientY}px) translate(-50%,-50%)`,W.x=o.clientX/innerWidth*2-1,W.y=o.clientY/innerHeight*2-1,S.target.x=o.clientX,S.target.y=o.clientY,S.has=!0;const n=o.clientX-b.lastX,s=o.clientY-b.lastY;b.lastX=o.clientX,b.lastY=o.clientY;const c=.0085,f=n*c,h=s*c;ve.rotateOnWorldAxis(b._ay,f),ve.rotateOnWorldAxis(b._ax,h),b.velY=b.velY*.6+f*.4,b.velX=b.velX*.6+h*.4});const i=()=>{b.active&&(b.active=!1,se.classList.remove("is-grabbing"))};addEventListener("pointerup",i),addEventListener("pointercancel",i),addEventListener("blur",i),document.addEventListener("mouseleave",o=>{!o.relatedTarget&&!o.toElement&&i()})}function Si(){const t=r("#workModal");if(!t)return;const e=[...document.querySelectorAll("#workList .work-row")];if(!e.length)return;const a=e.map(P=>({idx:P.dataset.idx||"",title:P.dataset.title||"",cat:P.dataset.cat||"",year:P.dataset.year||"",desc:P.dataset.desc||"",gradient:P.dataset.grad||""})),i=r("#workModalOverlay"),o=t.querySelector(".work-modal__content"),n=r("#workModalArt"),s=r("#workModalTitle"),c=r("#workModalCat"),f=r("#workModalDesc"),h=r("#workModalYear"),w=r("#workModalArtIdx"),u=r("#workModalCount"),m=r("#workModalClose"),d=r("#workModalCta"),l=r("#workModalPrev"),C=r("#workModalNext");let M=0,k=null,R=0,T=!1;const z=P=>String(P).padStart(2,"0"),te=P=>{M=(P+a.length)%a.length;const X=a[M];s.textContent=X.title,c.textContent=X.cat,f.textContent=X.desc,h.textContent=X.year,w.textContent=X.idx||z(M+1),n.style.setProperty("--g",X.gradient||"linear-gradient(135deg,#8b8cff,#63e2ff)"),u.textContent=`${z(M+1)} / ${z(a.length)}`},Te=(P,X)=>{k=X||null,clearTimeout(R),t.classList.remove("is-closing"),te(Number.isInteger(P)?P:0),T=!0,t.classList.add("open"),t.setAttribute("aria-hidden","false"),document.documentElement.classList.add("modal-lock"),setTimeout(()=>{try{m?.focus({preventScroll:!0})}catch{}},80)},ce=()=>{if(T&&(T=!1,t.classList.remove("open"),t.classList.add("is-closing"),t.setAttribute("aria-hidden","true"),document.documentElement.classList.remove("modal-lock"),clearTimeout(R),R=setTimeout(()=>t.classList.remove("is-closing"),620),k))try{k.focus({preventScroll:!0})}catch{}};e.forEach((P,X)=>{P.addEventListener("click",He=>{He.preventDefault(),Te(X,P)})}),i?.addEventListener("click",ce),m?.addEventListener("click",ce),l?.addEventListener("click",()=>te(M-1)),C?.addEventListener("click",()=>te(M+1)),d?.addEventListener("click",P=>{P.preventDefault(),ce(),De("#contact",lt("#contact","Contact","04"))}),addEventListener("keydown",P=>{T&&(P.key==="Escape"?ce():P.key==="ArrowLeft"?te(M-1):P.key==="ArrowRight"&&te(M+1))}),addEventListener("wheel",P=>{T&&!o?.contains(P.target)&&P.preventDefault()},{passive:!1})}function _i(){G||document.querySelectorAll(".work-row, .folio-row").forEach(t=>{let e=0,a=0,i=0,o=!1;const n=()=>{if(e=0,!o)return;const s=t.getBoundingClientRect();t.style.setProperty("--mx",`${((a-s.left)/s.width*100).toFixed(2)}%`),t.style.setProperty("--my",`${((i-s.top)/s.height*100).toFixed(2)}%`)};t.addEventListener("pointermove",s=>{o=!0,a=s.clientX,i=s.clientY,e||(e=requestAnimationFrame(n))},{passive:!0}),t.addEventListener("pointerleave",()=>{o=!1,e&&(cancelAnimationFrame(e),e=0),t.style.setProperty("--mx","50%"),t.style.setProperty("--my","50%")})})}function Li(){if(G)return;const t=(e,a,i,o)=>{if(!e||!a)return;const n=[...e.querySelectorAll(i)];if(!n.length)return;F.set(a,{x:innerWidth/2,y:innerHeight/2,scale:.92,rotateX:0,rotateY:0,transformPerspective:1e3});const s=F.quickTo(a,"x",{duration:.55,ease:"power3.out"}),c=F.quickTo(a,"y",{duration:.55,ease:"power3.out"}),f=F.quickTo(a,"rotationY",{duration:.7,ease:"power3.out"}),h=F.quickTo(a,"rotationX",{duration:.7,ease:"power3.out"}),w=u=>{a.querySelectorAll("[data-preview-layer]").forEach(d=>{d.dataset.closing!=="1"&&(d.dataset.closing="1",F.to(d,{opacity:0,y:-10,scale:.985,duration:.28,ease:"power2.in",onComplete:()=>d.remove()}))});const m=o(u);m.dataset.previewLayer="1",a.appendChild(m),F.fromTo(m,{opacity:0,y:14,scale:.985},{opacity:1,y:0,scale:1,duration:.55,ease:"power3.out",delay:.04}),m.querySelectorAll("[data-line]").forEach((d,l)=>{F.fromTo(d,{opacity:0,y:12},{opacity:1,y:0,duration:.55,delay:.1+l*.055,ease:"power3.out"})}),a.classList.add("active"),F.to(a,{scale:1,duration:.5,ease:"power3.out"})};n.forEach(u=>{let m=0,d=0,l=0;const C=()=>{m=0;const M=a.offsetWidth||300,k=a.offsetHeight||300,R=Math.max(12,innerWidth-M-12),T=Math.max(12,innerHeight-k-12);s(Math.min(Math.max(12,d+26),R)),c(Math.min(Math.max(12,l+20),T));const z=u.getBoundingClientRect(),te=Math.max(0,Math.min(1,(d-z.left)/z.width)),Te=Math.max(0,Math.min(1,(l-z.top)/z.height));f((te-.5)*6),h(-(Te-.5)*4)};u.addEventListener("pointerenter",()=>w(u)),u.addEventListener("pointermove",M=>{d=M.clientX,l=M.clientY,m||(m=requestAnimationFrame(C))},{passive:!0}),u.addEventListener("pointerleave",()=>{m&&(cancelAnimationFrame(m),m=0),f(0),h(0)})}),e.addEventListener("pointerleave",()=>{a.classList.remove("active"),F.to(a,{scale:.92,duration:.35,ease:"power2.out"}),f(0),h(0)})};t(r("#workList"),r("#workPreview"),".work-row",e=>{const a=e.dataset,i=document.createElement("div");return i.className="work-preview__inner",i.style.setProperty("--g",a.grad||"linear-gradient(135deg,#8b8cff,#63e2ff)"),i.innerHTML=`
      <div class="work-preview__visual">
        <span class="work-preview__idx">${y(a.idx||"")}</span>
        <span class="work-preview__year">${y(a.year||"")}</span>
      </div>
      <div class="preview__meta">
        <span class="preview__title" data-line>${y(a.title||"")}</span>
      </div>
      <p class="preview__desc" data-line>${y(a.desc||"")}</p>
      <div class="preview__foot" data-line>
        <span>${y(a.cat||"")}</span>
        <span class="preview__arrow">→</span>
      </div>`,i}),t(r("#portfolioList"),r("#folioPreview"),".folio-row",e=>{const a=e.dataset,i=document.createElement("div");i.className="folio-preview__inner",i.style.setProperty("--g",a.grad||"linear-gradient(135deg,#8b8cff,#63e2ff)");const o=a.img&&a.img!=="#"?`<img src="${y(a.img)}" alt="" loading="lazy" />`:"";return i.innerHTML=`
      <div class="folio-preview__visual${o?" has-image":""}">
        ${o}
        <span class="folio-preview__year">${y(a.year||"")}</span>
        <span class="folio-preview__title">${y(a.title||"")}</span>
      </div>
      <div class="preview__meta">
        <span class="preview__cat" data-line>${y(a.role||"")}</span>
      </div>
      <div class="preview__foot" data-line>
        <span>Open case</span>
        <span class="preview__arrow">→</span>
      </div>`,i})}function Ei(){if(!G){addEventListener("mousemove",l=>{J.mx=l.clientX,J.my=l.clientY,Vt.style.transform=`translate(${l.clientX}px,${l.clientY}px) translate(-50%,-50%)`,W.x=l.clientX/innerWidth*2-1,W.y=l.clientY/innerHeight*2-1,S.target.x=l.clientX,S.target.y=l.clientY,S.has=!0}),document.querySelectorAll("a,button,[data-link]").forEach(l=>{l.addEventListener("mouseenter",()=>se.classList.add("is-hover")),l.addEventListener("mouseleave",()=>se.classList.remove("is-hover"))});const d=r("#cursorLabel");document.addEventListener("pointerover",l=>{const C=l.target instanceof Element?l.target.closest("[data-cursor]"):null;C&&d?(d.textContent=C.dataset.cursor||"View",se.classList.add("has-label")):se.classList.remove("has-label")}),document.addEventListener("mouseleave",()=>se.classList.remove("has-label"))}G||document.querySelectorAll(".glass-card").forEach(d=>{const l={x:50,y:50,targetX:50,targetY:50,glow:0,targetGlow:0,shadow:0,targetShadow:0,shadowTimer:0,raf:0},C=T=>Math.max(0,Math.min(100,T)),M=()=>{l.x+=(l.targetX-l.x)*.13,l.y+=(l.targetY-l.y)*.13,l.glow+=(l.targetGlow-l.glow)*.12,l.shadow+=(l.targetShadow-l.shadow)*.045,d.style.setProperty("--mx",`${l.x.toFixed(2)}%`),d.style.setProperty("--my",`${l.y.toFixed(2)}%`),d.style.setProperty("--glow",l.glow.toFixed(3)),d.style.setProperty("--shadow",l.shadow.toFixed(3));const T=Math.abs(l.targetX-l.x)>.04||Math.abs(l.targetY-l.y)>.04||Math.abs(l.targetGlow-l.glow)>.004||Math.abs(l.targetShadow-l.shadow)>.003;l.raf=T?requestAnimationFrame(M):0},k=()=>{l.raf||(l.raf=requestAnimationFrame(M))},R=T=>{const z=d.getBoundingClientRect();l.targetX=C((T.clientX-z.left)/z.width*100),l.targetY=C((T.clientY-z.top)/z.height*100),k()};d.addEventListener("pointerenter",T=>{l.targetGlow=1,clearTimeout(l.shadowTimer),l.shadowTimer=setTimeout(()=>{l.targetShadow=1,d.classList.add("is-shadow"),k()},260),d.classList.add("is-hover"),R(T)}),d.addEventListener("pointermove",R,{passive:!0}),d.addEventListener("pointerleave",()=>{l.targetGlow=0,l.targetShadow=0,clearTimeout(l.shadowTimer),d.classList.remove("is-hover","is-shadow"),k()})}),G||document.querySelectorAll("[data-magnetic]").forEach(d=>{d.addEventListener("mousemove",l=>{const C=d.getBoundingClientRect();F.to(d,{x:(l.clientX-C.left-C.width/2)*.4,y:(l.clientY-C.top-C.height/2)*.4,duration:.6,ease:"power3.out"})}),d.addEventListener("mouseleave",()=>F.to(d,{x:0,y:0,duration:.7,ease:"elastic.out(1,0.4)"}))});const t=r("#menu"),e=r("#menuBtn"),a=r("#menuLabel");let i=!1,o=0;const n=()=>{clearTimeout(o),i=!0,t.classList.remove("is-closing"),t.classList.add("open"),document.body.classList.add("menu-active"),t.setAttribute("aria-hidden","false"),e.setAttribute("aria-expanded","true"),e.setAttribute("aria-label","Close menu"),a.textContent="Close"},s=d=>{i&&(i=!1,t.classList.add("is-closing"),e.setAttribute("aria-expanded","false"),e.setAttribute("aria-label","Open menu"),a.textContent="Menu",clearTimeout(o),o=window.setTimeout(()=>{t.classList.remove("open","is-closing"),document.body.classList.remove("menu-active"),t.setAttribute("aria-hidden","true")},oe?40:1150))},c=d=>d===!0||d===void 0&&!i?n():s();e.addEventListener("click",()=>c()),document.addEventListener("keydown",d=>{d.key==="Escape"&&i&&s()}),r("#themeToggle").addEventListener("click",()=>xi()),document.querySelectorAll("#railList button").forEach(d=>{d.addEventListener("click",()=>De(d.dataset.target,{label:d.dataset.label||"",index:d.dataset.index||""}))}),document.querySelectorAll("[data-scroll]").forEach(d=>{d.addEventListener("click",l=>{l.preventDefault();const C=d.getAttribute("href"),M={label:d.dataset.navLabel||"",index:d.dataset.navIndex||""};s(),De(C,M)})}),r("#logo").addEventListener("click",d=>{d.preventDefault(),De("#home",lt("#home","Home","01"))}),_i(),Li(),addEventListener("scroll",()=>{ie.tweening||(g.target=window.scrollY)},{passive:!0}),r("#backToTop")?.addEventListener("click",()=>{De("#home",lt("#home","Home","01"))});const f=r("#copyEmail"),h=r("#copyEmailHint");f?.addEventListener("click",async()=>{const d=r("#contactEmail")?.textContent?.trim()||"";if(!d)return;let l=!1;try{await navigator.clipboard.writeText(d),l=!0}catch{const M=document.createElement("textarea");M.value=d,M.setAttribute("readonly",""),M.style.cssText="position:fixed;left:-9999px;opacity:0",document.body.appendChild(M),M.select();try{l=document.execCommand("copy")}catch{}M.remove()}h&&(h.textContent=l?"Copied to clipboard":"Copy failed — select the address"),setTimeout(()=>{h&&(h.textContent="Copy address")},2200)});const w=r("#localTime"),u=r("#heroTime"),m=()=>{if(!w&&!u)return;const d=(w||u).dataset.timeZone||"Europe/Berlin";let l="--:--";try{const C=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:d,timeZoneName:"short"}).formatToParts(new Date),M=C.find(T=>T.type==="hour")?.value||"--",k=C.find(T=>T.type==="minute")?.value||"--",R=C.find(T=>T.type==="timeZoneName")?.value||"";l=`${M}:${k}${R?` ${R}`:""}`}catch{}w&&(w.textContent=l),u&&(u.textContent=l)};m(),setInterval(m,1e3*30)}let Qt=!1,Kt=!1,_t=!1;function Zt(){if(_t)return;_t=!0,Xe(100);const t=r("#loader");F.to(t,{autoAlpha:0,duration:oe?.15:.8,ease:"power3.inOut",onComplete(){t.style.display="none",document.body.classList.remove("is-loading"),qt=!0,document.querySelectorAll("#home .reveal, #home .reveal-text, #home .row-reveal").forEach(a=>a.classList.add("is-visible")),rt(),requestAnimationFrame(()=>rt());const e=r("#heroTitle");e&&setTimeout(()=>e.classList.add("is-mask-off"),oe?0:1650)}})}function Pi(){const t=r("#loaderCount"),e=r("#loaderBar");r("#loader");const a={v:0};Xe(0),F.to(a,{v:100,duration:oe?.1:1.8,ease:"power2.inOut",onUpdate(){const i=Math.round(a.v);t.textContent=i,e.style.width=i+"%",Xe(i)},onComplete(){Xe(100),Qt=!0,Kt&&Zt()}})}function Ai(){j.aspect=innerWidth/innerHeight,j.updateProjectionMatrix(),$.setSize(innerWidth,innerHeight),$.setPixelRatio(Ae),Le.setSize(innerWidth,innerHeight),be.setSize(innerWidth,innerHeight),ke.forEach(t=>t.uniforms.uPixelRatio.value=Ae),It(),Wt(),Gt(),Bt(),Ut(),Yt(),ne.lastPos=null}function ki(){document.querySelectorAll(".about .section__title.reveal-text > span").forEach(t=>{const e=document.createDocumentFragment();t.childNodes.forEach(a=>{if(a.nodeType===Node.TEXT_NODE)for(const i of a.textContent){if(i===" "){e.appendChild(document.createTextNode(" "));continue}const o=document.createElement("span");o.className="char",o.textContent=i,e.appendChild(o)}else e.appendChild(a.cloneNode(!0))}),t.replaceChildren(e)})}function Fi(){const t=r("#portfolioTitleText");if(!t)return;let e=0;const a=i=>{if(i.nodeType===Node.TEXT_NODE){const o=document.createDocumentFragment();i.textContent.split(/(\s+)/).forEach(n=>{if(!n)return;if(/^\s+$/.test(n)){o.appendChild(document.createTextNode(n));return}const s=document.createElement("span");s.className="wm";const c=document.createElement("span");c.className="wm__in",c.style.setProperty("--wi",e++),c.textContent=n,s.appendChild(c),o.appendChild(s)}),i.parentNode.replaceChild(o,i)}else i.nodeType===Node.ELEMENT_NODE&&i.tagName!=="BR"&&[...i.childNodes].forEach(a)};[...t.childNodes].forEach(a)}function Ri(){const t=r("#heroTitle");if(!t)return;let e=0;const a=i=>{if(i.nodeType===Node.TEXT_NODE){const o=document.createDocumentFragment();for(const n of i.textContent){if(/\s/.test(n)){o.appendChild(document.createTextNode(n));continue}const s=document.createElement("span");s.className="hchar",s.style.setProperty("--ci",e++),s.textContent=n,o.appendChild(s)}i.parentNode.replaceChild(o,i)}else i.nodeType===Node.ELEMENT_NODE&&[...i.childNodes].forEach(a)};[...t.childNodes].forEach(a)}function Bi(){const t=r("#heroTitle");if(!t||G)return;const e=[...t.querySelectorAll(".hchar")];if(!e.length)return;let a=0,i=!1,o=0,n=0;const s=()=>{a=0;const f=Math.max(110,Math.min(innerWidth,innerHeight)*.2);for(const h of e){if(!i){h.style.setProperty("--pull","0"),h.style.setProperty("--tilt","0");continue}const w=h.getBoundingClientRect(),u=o-(w.left+w.width/2),m=n-(w.top+w.height/2),d=1-Math.hypot(u,m)/f,l=d>0?d*d*(3-2*d):0;h.style.setProperty("--pull",l.toFixed(3)),h.style.setProperty("--tilt",(l*Math.max(-1,Math.min(1,u/f))).toFixed(3))}},c=()=>{a||(a=requestAnimationFrame(s))};t.addEventListener("pointermove",f=>{i=!0,o=f.clientX,n=f.clientY,c()},{passive:!0}),t.addEventListener("pointerleave",()=>{i=!1,c()}),t.addEventListener("pointercancel",()=>{i=!1,c()})}(async function(){Ce=r("#scrollContent"),await Ja(),Pi(),ri(),Ei(),wi(),Ti(),Ci(),Si(),r("#presenceBtn")?.remove(),r("#chatPanel")?.remove(),ki(),Fi(),Ri(),Bi(),Ne(localStorage.getItem("mf-theme")==="light",!0),await Promise.race([document.fonts.ready,new Promise(a=>setTimeout(a,700))]),It(),Wt(),Gt(),Bt(),Ut(),Yt(),addEventListener("resize",Ai);const e=window.magnetoDesktop;if(e?.isDesktop){document.body.classList.add("is-desktop");const a=r("#desktopControlBtn");a&&(a.hidden=!1,a.addEventListener("click",()=>e.openAdmin?.()))}requestAnimationFrame(Xt),Kt=!0,Qt&&Zt()})();
