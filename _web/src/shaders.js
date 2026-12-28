/* =====================================================================
   行星 / 行星环 共用 shader
   attributes: position, aColor, aScale, aRandom
   uniforms:   uTime, uSize, uScale, uPixelRatio, uNoiseAmp, uNoiseFreq, uTheme, uFaceCull
===================================================================== */

// ---- 简易 3D noise（无纹理依赖，防 NaN）----
const noiseGLSL = /* glsl */`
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
`;

/* ---------------- 行星 / 行星环 ---------------- */
export const planetVertex = /* glsl */`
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

  ${noiseGLSL}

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
`;

export const planetFragment = /* glsl */`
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
`;

/* ---------------- 星空 ---------------- */
export const starVertex = /* glsl */`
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
`;

export const starFragment = /* glsl */`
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
`;
