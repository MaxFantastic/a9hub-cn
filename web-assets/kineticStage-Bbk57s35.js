import{c as Je}from"./index-pY2mxjxJ.js";import{a as Z,b as ae,V as ie,C as k,D as H,M as K,j as Re,f as Oe,g as Ie,P as ne,h as Ke,k as Qe,B as Ve,i as Ne,F as Be,c as je,G as ke,N as De,A as se,l as He,m as et,n as tt,o as ot,p as at,q as it,r as Pe,s as nt}from"./three.module-DCAbpxUp.js";import"./studio-engine-BPNQXnd_.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kt=Je("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]),rt=24,be={night:{pool:[.26,.255,.248],floor:[.065,.065,.066],wall:[.014,.0142,.015],shadow:.78,env:{wall:.012,floor:.04,top:6.5,side:3.4,fill:1.1},lights:{key:[16774890,4.4],rim:[16054010,4],fill:[16777215,0],sky:[16184560,2763308,2.8]}},day:{pool:[6.2,6.1,5.9],floor:[4.4,4.35,4.25],wall:[3.4,3.38,3.35],shadow:.6,env:{wall:.62,floor:.5,top:5,side:2.6,fill:1.4},lights:{key:[16775923,6],rim:[16185599,4],fill:[16777215,0],sky:[16776439,10262417,3.8]}}};function ze(h,c){const r=new Oe,e=(b,x=Be)=>new Ne({color:new k().setScalar(b),side:x}),l=new K(new Ie(40,18,40),e(c.wall,je));l.position.y=7,r.add(l);const y=new K(new ne(40,40),e(c.floor));y.rotation.x=-Math.PI/2,y.position.y=-.02,r.add(y);const f=(b,x,L,M,R)=>{const o=new K(new ne(b,x),e(L,H));o.position.set(...M),o.rotation.set(...R),r.add(o)};f(5.5,13,c.top,[0,8,0],[Math.PI/2,0,0]),f(1.1,6,c.side,[-10,3,0],[0,Math.PI/2,0]),f(1.1,6,c.side,[10,3,0],[0,-Math.PI/2,0]),f(16,3,c.fill,[0,2,-13],[0,0,0]),f(16,3,c.fill,[0,2,13],[0,Math.PI,0]);const B=new Ke(h),U=B.fromScene(r,.04);return B.dispose(),r.traverse(b=>{b.isMesh&&(b.geometry.dispose(),b.material.dispose())}),U}function lt(){const h=[new ie(0,0),new ie(10,0)];for(let c=1;c<=24;c++){const r=-Math.PI/2+c/24*(Math.PI/2);h.push(new ie(10+6*Math.cos(r),6+6*Math.sin(r)))}return h.push(new ie(16,22)),new Qe(h,160)}const st="varying vec3 vWorld;void main(){vec4 w=modelMatrix*vec4(position,1.);vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",ut=`
uniform vec3 pool,floorColor,wall;uniform vec2 center,footprint;uniform float unit,shadow;
varying vec3 vWorld;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec2 p=vWorld.xz-center;float r=length(p);float h=max(vWorld.y,0.);
  // Soft light pool under the car fading to the floor tone, then up the wall.
  vec3 col=mix(floorColor,pool,exp(-r*r/18.));
  col=mix(col,wall,smoothstep(.2,9.,h));
  // Grounding: tight contact shadow plus a wide, faint occlusion.
  vec2 q=p/footprint;float d=dot(q,q);
  col*=1.-shadow*(.7*exp(-2.6*d)+.3*exp(-.55*d))*(1.-smoothstep(0.,.3,h));
  // Break up 8-bit banding on long dark gradients.
  col*=1.+(hash(gl_FragCoord.xy)-.5)*.035;
  gl_FragColor=vec4(col*unit,1.);
  #include <colorspace_fragment>
}`;function ct(){let h=null,c="night",r=1,e=null,l=null,y=null;const f={},B=new Z;function U(){const{scene:o,renderer:s,hdr:T}=h;r=T?1:.14,l=o.environment,f.night=ze(s,be.night.env),f.day=ze(s,be.day.env);const F=new ae({depthWrite:!1,toneMapped:!1,side:H,uniforms:{pool:{value:new k},floorColor:{value:new k},wall:{value:new k},center:{value:new ie},footprint:{value:new ie(1.1,2.3)},unit:{value:r},shadow:{value:.7}},vertexShader:st,fragmentShader:ut});e=new K(lt(),F),e.renderOrder=-100,e.frustumCulled=!1,o.add(e)}function b(){if(!h||!e)return;const o=be[c];h.scene.environment=f[c].texture;const s=e.material.uniforms;s.pool.value.setRGB(...o.pool),s.floorColor.value.setRGB(...o.floor),s.wall.value.setRGB(...o.wall),s.shadow.value=o.shadow;const{keyLight:T,rimLight:F,fillLight:V,skyLight:A}=h.lights,E=h.hdr?1:.55;for(const[q,[ve,$]]of[[T,o.lights.key],[F,o.lights.rim],[V,o.lights.fill]])q.color.set(ve),q.intensity=$*E;A.color.set(o.lights.sky[0]),A.groundColor.set(o.lights.sky[1]),A.intensity=o.lights.sky[2]*E,h.invalidate()}function x(o){if(!o)return;const s=new Ve().setFromObject(o),T=s.getCenter(new Z),F=s.getSize(B);e.material.uniforms.center.value.set(T.x,T.z),e.material.uniforms.footprint.value.set(F.x*.56,F.z*.52)}const L="emissive_ID_thirdlight";function M(o){const s=o.isMesh&&o.material;if(!s||s.userData.srTamed||s.roughness===void 0)return;s.userData.srTamed=!0;const T=o.userData.slot||"",F=T.startsWith("emissive_")?.35:T==="glass"?.06:.2;if(s.roughness<F&&(s.roughness=F),T!==L)return;const V=s.onBeforeCompile;s.onBeforeCompile=(A,E)=>{V==null||V.call(s,A,E),A.uniforms.a9Emissive&&(A.uniforms.a9Emissive.value*=.1)},s.needsUpdate=!0}const R={sceneChanged(o){c=o==="day"?"day":"night",b()},carChanged(o){y=o,x(o)},update(){const{camera:o,floor:s,grid:T,disk:F}=h;s.visible=T.visible=F.visible=!1;const V=Re.radToDeg(2*Math.atan(Math.tan(Re.degToRad(rt)/2)*Math.max(1,1.1/o.aspect)));Math.abs(o.fov-V)>.001&&(o.fov=V,o.updateProjectionMatrix()),e.visible=o.position.y>.02,y&&y.traverse(M)},dispose(){var o,s;e&&(h.scene.remove(e),e.geometry.dispose(),e.material.dispose()),(o=f.night)==null||o.dispose(),(s=f.day)==null||s.dispose(),h.scene.environment=l}};return{attach(o){return h=o,U(),R}}}const Pt=[{key:"aurora",name:"光刃回廊",short:"光廊",sceneMode:"night"},{key:"tunnel",name:"空气风洞",short:"风洞",sceneMode:"night"},{key:"gold",name:"熔金圣殿",short:"熔金",sceneMode:"night"},{key:"pearl",name:"晨雾白棚",short:"白棚",sceneMode:"day"}],ue={aurora:{sceneMode:"night",pool:[.13,.22,.36],floor:[.02,.036,.068],wall:[.004,.008,.018],accentA:[.42,.85,1],accentB:[.56,.46,1],keyLight:[16054783,4.7],rimLight:[7654655,6.8],skyLight:[14479103,1318964,3],windBase:0,floorStrength:.88,portalStrength:.94,wallAlpha:.44,shadowStrength:.9,envTop:[5.5,6,6.7],envSide:[2.7,3.4,4.2],envFill:[1.05,1.18,1.38],envWall:.014,envFloor:.042,additive:!0},tunnel:{sceneMode:"night",pool:[.11,.27,.42],floor:[.024,.056,.1],wall:[.005,.014,.03],accentA:[.22,.92,1],accentB:[.9,.97,1],keyLight:[15398655,4.7],rimLight:[3725823,7.6],skyLight:[13430527,1057334,3.05],windBase:1,floorStrength:.86,portalStrength:.98,wallAlpha:.38,shadowStrength:.88,envTop:[4.8,6.1,6.9],envSide:[2.2,3.8,4.4],envFill:[.95,1.24,1.45],envWall:.014,envFloor:.045,additive:!0},gold:{sceneMode:"night",pool:[.34,.23,.13],floor:[.068,.048,.032],wall:[.016,.011,.009],accentA:[1,.78,.44],accentB:[1,.48,.34],keyLight:[16773336,5.1],rimLight:[16760427,6.4],skyLight:[16771532,2760470,2.9],windBase:0,floorStrength:.9,portalStrength:.96,wallAlpha:.44,shadowStrength:.9,envTop:[6.5,5.5,4.2],envSide:[4.1,2.9,2],envFill:[1.45,1.15,.92],envWall:.016,envFloor:.045,additive:!0},pearl:{sceneMode:"day",pool:[6.4,6.5,6.7],floor:[4.5,4.65,4.85],wall:[3.45,3.6,3.85],accentA:[.12,.42,.88],accentB:[.42,.66,.98],keyLight:[16776440,5.9],rimLight:[12508415,4.8],skyLight:[16251903,10135738,3.85],windBase:0,floorStrength:.64,portalStrength:.64,wallAlpha:.24,shadowStrength:.7,envTop:[5.1,5.2,5.4],envSide:[2.6,2.8,3.1],envFill:[1.45,1.5,1.6],envWall:.62,envFloor:.5,additive:!1}},ge=9,Ce=4.1,Se=ge*Ce,ft=4.05,Fe=3.55,We=`
varying vec3 vWorld;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,dt=`
uniform float uTime;
uniform float uUnit;
uniform float uStrength;
uniform float uTurbo;
uniform float uLaunch;
uniform float uPortalTravel;
uniform float uBurstKick;
uniform float uShockRing;
uniform float uScan;
uniform float uAdditive;
uniform vec2 uCenter;
uniform vec3 uColorA;
uniform vec3 uColorB;
varying vec3 vWorld;
varying vec2 vUv;

void main() {
  vec2 p = vWorld.xz - uCenter;
  float r = length(p);
  float ax = abs(p.x);
  float drive = max(uTurbo, uLaunch);

  // 1. Twin parallel architectural runway light rails aligned to the portal feet (x = +-4.05)
  float railDist = abs(ax - 4.05);
  float railCore = exp(-railDist * railDist * 320.0) * (0.88 + drive * 0.68);
  float railGlow = exp(-railDist * railDist * 18.0) * (0.12 + drive * 0.22);
  float zFade = smoothstep(19.0, 5.5, abs(p.y));
  float rails = (railCore + railGlow) * zFade;

  // Inner subtle precision track guide lines (x = +-1.65)
  float innerTrack = exp(-pow(abs(ax - 1.65), 2.0) * 900.0) * smoothstep(14.0, 3.0, abs(p.y)) * (0.14 + drive * 0.28);

  // 2. Synchronized wet-floor light-bar reflections directly beneath each moving Light Portal!
  float spacing = 4.1;
  float zShift = p.y - uPortalTravel;
  float cell = abs(fract((zShift / spacing) + 0.5) - 0.5) * spacing;
  float insideCorridor = 1.0 - smoothstep(3.6, 4.45, ax);
  float barTight = exp(-cell * cell * (14.0 - drive * 5.0)) * insideCorridor * zFade * (0.24 + drive * 0.34);
  float barWash  = exp(-cell * cell * 2.4) * insideCorridor * zFade * (0.05 + drive * 0.14);
  // Subtle distance curb ticks along outer rails every 0.82m (accelerates into motion blur!)
  float tickCell = abs(fract((zShift / 0.82) + 0.5) - 0.5) * 0.82;
  float railTicks = exp(-tickCell * tickCell * 480.0)
                  * smoothstep(3.62, 3.82, ax) * (1.0 - smoothstep(4.0, 4.16, ax))
                  * zFade * (0.38 + drive * 0.42);

  // 3. Minimalist sculptural museum plinth oval framing the supercar (replaces busy radar ticks!)
  vec2 ep = vec2(p.x / 2.25, p.y / 3.35);
  float er = length(ep);
  float plinthLine = smoothstep(0.014, 0.0, abs(er - 1.0)) * (0.46 + drive * 0.32);
  float plinthHalo = exp(-pow((er - 1.0) * 6.5, 2.0)) * (0.09 + drive * 0.18);

  // 4. Center plasma underglow during Launch / Nitro Burst
  float underglow = exp(-pow((r - 2.2) / (0.95 + drive * 0.45), 2.0))
                  * (0.12 + drive * 0.52 + uBurstKick * 0.58);

  // 5. Explosive radial Shockwave Blast Ring expanding across the gallery on ignition!
  float shockActive = smoothstep(0.0, 0.06, uShockRing) * (1.0 - smoothstep(0.84, 1.0, uShockRing));
  float shockR = mix(1.2, 10.5, pow(clamp(uShockRing, 0.0, 1.0), 0.72));
  float shockFront = exp(-pow((r - shockR) * 2.6, 2.0)) * shockActive * 2.85;
  float shockWake = smoothstep(shockR - 2.0, shockR, r) * step(r, shockR)
                  * exp(-abs(r - shockR) * 1.45) * shockActive * 0.85;

  // 6. Dual-pass sweeping architectural laser scan wave on car reveal / decal change
  float scanZ = mix(-5.6, 5.6, uScan);
  float scanDist = abs(p.y - scanZ);
  float scanActive = smoothstep(0.0, 0.08, uScan) * (1.0 - smoothstep(0.88, 1.0, uScan));
  float scanLine = exp(-scanDist * scanDist * 24.0) * scanActive * insideCorridor * 1.65;
  float scanEcho = exp(-pow(p.y - (scanZ - 0.55), 2.0) * 11.0) * scanActive * insideCorridor * 0.48;

  // Soft studio sheen breathing along the center runway
  float sheen = exp(-ax * ax * 0.16) * exp(-p.y * p.y * 0.018) * (0.08 + drive * 0.12);

  float intensity =
    rails +
    innerTrack +
    barTight +
    barWash +
    railTicks +
    plinthLine +
    plinthHalo +
    underglow +
    shockFront +
    shockWake +
    scanLine +
    scanEcho +
    sheen;

  intensity *= (1.0 - smoothstep(14.5, 20.0, r)) * uStrength;

  float colorWave = clamp(0.32 + 0.42 * sin(p.y * 0.22 - uTime * (0.5 + drive * 2.8)) + drive * 0.3, 0.0, 1.0);
  vec3 col = mix(uColorA, uColorB, colorWave);
  col = mix(col, vec3(0.98, 0.99, 1.0), clamp(railCore * 0.55 + shockFront * 0.6 + scanLine * 0.55 + barTight * 0.35, 0.0, 0.9));

  if (uAdditive > 0.5) {
    gl_FragColor = vec4(col * intensity * uUnit, clamp(intensity, 0.0, 1.0));
  } else {
    float alpha = clamp(intensity * 0.52, 0.0, 0.72);
    gl_FragColor = vec4(col * uUnit, alpha);
  }
}
`,vt=`
varying vec2 vUv;
varying vec3 vWorld;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,ht=`
uniform float uTime;
uniform float uUnit;
uniform float uStrength;
uniform float uDrive;
uniform float uBurstKick;
uniform float uPhase;
uniform float uAdditive;
uniform float uZFade;
uniform vec2 uCenter;
uniform vec3 uColorA;
uniform vec3 uColorB;
varying vec2 vUv;
varying vec3 vWorld;

void main() {
  // Intelligent Camera-Side Transparency: dissolve any pillar that sits between camera & car!
  // Keeps the supercar & nitro 100% unobstructed from EVERY 360-degree angle while showcasing
  // a razor-sharp glowing colonnade & ceiling lintels arching cleanly BEHIND and OVER the car!
  vec2 camVec = cameraPosition.xz - uCenter;
  float camLen = max(0.001, length(camVec));
  vec2 camDir = camVec / camLen;
  float inFrontOfCar = dot(vWorld.xz - uCenter, camDir);
  // Top overhead ceiling lintel stays gently visible further forward than vertical side columns
  float topBias = smoothstep(0.75, 0.98, vUv.y) * 1.4;
  float sightClear = smoothstep(0.55 + topBias, -1.65 + topBias * 0.4, inFrontOfCar);
  if (sightClear <= 0.005) discard;

  // Architectural open arch frame in UV space (left pillar x=0, right pillar x=1, top lintel y=1)
  float dLeft = vUv.x;
  float dRight = 1.0 - vUv.x;
  float dTop = 1.0 - vUv.y;
  float frameDist = min(min(dLeft, dRight), dTop);

  // Razor-crisp slender architectural light blade + disciplined soft halo (zero bulky neon bars!)
  float blade = exp(-pow(frameDist * 148.0, 2.0)) * 1.38;
  float halo  = exp(-pow(frameDist * 34.0, 2.0)) * (0.2 + uDrive * 0.22);
  float footSoft = smoothstep(0.0, 0.06, vUv.y);
  float pulse = 0.8 + 0.2 * sin(vUv.x * 6.283 + vUv.y * 4.0 - uTime * (1.1 + uDrive * 5.0) + uPhase * 6.283);

  float val = (blade + halo) * footSoft * pulse * uZFade * sightClear * uStrength * (0.85 + uDrive * 0.65 + uBurstKick * 0.5);
  if (val < 0.004) discard;

  vec3 col = mix(uColorA, uColorB, clamp(0.25 + 0.5 * vUv.y + uDrive * 0.28, 0.0, 1.0));
  col = mix(col, vec3(1.0), clamp(blade * 0.65, 0.0, 0.9));

  if (uAdditive > 0.5) {
    gl_FragColor = vec4(col * val * uUnit, clamp(val, 0.0, 1.0));
  } else {
    float alpha = clamp(val * 0.54, 0.0, 0.72);
    gl_FragColor = vec4(col * uUnit, alpha);
  }
}
`,pt=`
uniform sampler2D uMap;
uniform float uAlpha;
uniform float uUnit;
uniform float uDrive;
uniform float uPhiFade;
uniform float uAdditive;
uniform vec3 uTint;
varying vec2 vUv;

void main() {
  if (uPhiFade <= 0.01) discard;
  vec4 tex = texture2D(uMap, vUv);
  if (tex.a < 0.004) discard;
  // Soft atmospheric falloff at edges & bottom floor seam
  float edgeX = smoothstep(0.0, 0.1, vUv.x) * smoothstep(1.0, 0.9, vUv.x);
  float edgeY = smoothstep(0.02, 0.22, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
  float a = tex.a * edgeX * edgeY * uAlpha * uPhiFade * (1.0 + uDrive * 0.35);
  if (uAdditive > 0.5) {
    vec3 col = mix(tex.rgb, uTint, 0.22 + uDrive * 0.25);
    gl_FragColor = vec4(col * a * uUnit * 1.45, clamp(a, 0.0, 0.85));
  } else {
    gl_FragColor = vec4(uTint * uUnit, clamp(a * 0.85, 0.0, 0.45));
  }
}
`,_e=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,mt=`
uniform float uTime;
uniform float uUnit;
uniform float uOpacity;
uniform float uPhase;
uniform float uTurbo;
uniform vec3 uColorA;
uniform vec3 uColorB;
varying vec2 vUv;
void main() {
  if (uOpacity <= 0.01) discard;
  float speed = 0.55 + uTurbo * 2.4;
  float flow1 = fract(vUv.x * 1.8 - uTime * speed + uPhase);
  float dash1 = smoothstep(0.0, 0.14, flow1) * (1.0 - smoothstep(0.42, 0.82, flow1));

  float flow2 = fract(vUv.x * 3.2 - uTime * speed * 1.4 + uPhase * 1.7);
  float dash2 = smoothstep(0.0, 0.1, flow2) * (1.0 - smoothstep(0.28, 0.62, flow2)) * 0.62;

  float ends = smoothstep(0.0, 0.14, vUv.x) * (1.0 - smoothstep(0.84, 1.0, vUv.x));
  float across = exp(-pow((vUv.y - 0.5) * 3.6, 2.0));

  float alpha = (dash1 + dash2) * ends * across * uOpacity;
  vec3 col = mix(uColorA, uColorB, smoothstep(0.35, 0.85, vUv.x));
  col = mix(col, vec3(1.0), dash1 * 0.42);
  gl_FragColor = vec4(col * alpha * (1.35 + uTurbo * 0.85) * uUnit, clamp(alpha, 0.0, 1.0));
}
`,gt=`
varying vec2 vUv;
varying vec3 vWorld;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,wt=`
uniform float uTime;
uniform float uUnit;
uniform float uDrive;
uniform float uBurstKick;
uniform float uPhase;
uniform vec2 uCenter;
uniform vec3 uColorA;
uniform vec3 uColorB;
varying vec2 vUv;
varying vec3 vWorld;
void main() {
  if (uDrive <= 0.02) discard;
  // Guarantee a 100% crystal-clear corridor around the car & exhaust flames
  vec2 d = vWorld.xz - uCenter;
  float radialClear = smoothstep(3.8, 5.4, length(d));
  if (radialClear <= 0.01) discard;
  float speed = 3.2 + uDrive * 4.6 + uBurstKick * 3.4;
  float flow = fract(vUv.y * 1.65 + uTime * speed + uPhase);
  float streak = smoothstep(0.0, 0.08, flow) * (1.0 - smoothstep(0.18, 0.56, flow));
  float ends = smoothstep(0.0, 0.18, vUv.y) * (1.0 - smoothstep(0.82, 1.0, vUv.y));
  float alpha = streak * ends * radialClear * (uDrive * 0.34 + uBurstKick * 0.24);
  if (alpha <= 0.004) discard;
  vec3 col = mix(uColorA, uColorB, 0.5 + 0.5 * sin(uPhase * 12.0 + uTime * 3.0));
  col = mix(col, vec3(0.95, 0.98, 1.0), clamp(streak * 0.35 + uBurstKick * 0.2, 0.0, 0.65));
  gl_FragColor = vec4(col * alpha * (1.2 + uBurstKick * 0.75) * uUnit, clamp(alpha, 0.0, 0.58));
}
`,yt=`
attribute float aSeed;
attribute float aSpeed;
uniform float uTime;
uniform float uDrive;
uniform float uPixelRatio;
varying float vAlpha;
varying float vMix;
void main() {
  vec3 pos = position;
  float driftSpeed = mix(0.24, 14.5, uDrive) * aSpeed;
  float zSpan = 18.0;
  pos.z = mod(pos.z + uTime * driftSpeed + zSpan * 0.5, zSpan) - zSpan * 0.5;
  pos.y += sin(uTime * 0.8 + aSeed * 18.0) * mix(0.16, 0.02, uDrive);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;

  float edgeFade = smoothstep(9.0, 4.4, abs(pos.z)) * smoothstep(0.08, 0.55, pos.y);
  vAlpha = edgeFade * mix(0.38, 0.95, uDrive);
  vMix = aSeed;

  float baseSize = mix(10.0, 19.0, aSeed) * mix(1.0, 1.85, uDrive);
  gl_PointSize = clamp(baseSize * uPixelRatio / max(1.5, -mv.z), 1.5, 20.0);
}
`,xt=`
uniform float uUnit;
uniform float uStrength;
uniform vec3 uColorA;
uniform vec3 uColorB;
varying float vAlpha;
varying float vMix;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = dot(c, c);
  if (d > 0.25) discard;
  float glow = exp(-d * 18.0);
  vec3 col = mix(uColorA, uColorB, vMix);
  col = mix(col, vec3(1.0), glow * 0.45);
  float a = glow * vAlpha * uStrength;
  gl_FragColor = vec4(col * a * uUnit, clamp(a, 0.0, 1.0));
}
`,St=`
uniform vec2 uCenter;
uniform vec2 uFootprint;
uniform float uStrength;
varying vec3 vWorld;

void main() {
  vec2 p = (vWorld.xz - uCenter) / max(uFootprint, vec2(0.4));
  float body = exp(-dot(p, p) * 2.85) * 0.72;
  float core = exp(-(p.x * p.x * 4.4 + p.y * p.y * 2.2)) * 0.46;
  vec2 wp = abs(p) - vec2(0.72, 0.56);
  float wheel = exp(-(wp.x * wp.x * 18.0 + wp.y * wp.y * 12.0)) * 0.55;
  float alpha = clamp((body + core + wheel) * uStrength, 0.0, 0.86);
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(0.008, 0.014, 0.028, alpha);
}
`;function Ct(h,c){const r=new Oe,e=(x,L=Be)=>{const M=typeof x=="number"?new k().setScalar(x):new k(x[0],x[1],x[2]);return new Ne({color:M,side:L})},l=new K(new Ie(40,18,40),e(c.envWall,je));l.position.y=7,r.add(l);const y=new K(new ne(40,40),e(c.envFloor,Be));y.rotation.x=-Math.PI/2,y.position.y=-.02,r.add(y);const f=(x,L,M,R,o)=>{const s=new K(new ne(x,L),e(M,H));s.position.set(R[0],R[1],R[2]),s.rotation.set(o[0],o[1],o[2]),r.add(s)};f(1.35,19,c.envTop,[-2.75,7.8,0],[Math.PI/2,.18,0]),f(1.35,19,c.envTop,[2.75,7.8,0],[Math.PI/2,-.18,0]);const B=[c.envTop[0]*.34,c.envTop[1]*.34,c.envTop[2]*.34];f(2,14,B,[0,9.6,0],[Math.PI/2,0,0]),f(1.15,14,c.envSide,[-10.5,2.75,0],[0,Math.PI/2,0]),f(1.15,14,c.envSide,[10.5,2.75,0],[0,-Math.PI/2,0]),f(16,3.2,c.envFill,[0,2.2,-13],[0,0,0]),f(16,3.2,c.envFill,[0,2.2,13],[0,Math.PI,0]);const U=new Ke(h),b=U.fromScene(r,.042);return U.dispose(),r.traverse(x=>{var M,R;const L=x;L.isMesh&&((M=L.geometry)==null||M.dispose(),(R=L.material)==null||R.dispose())}),b}function Ge(h,c){const r=h.width,e=h.height,l=h.getContext("2d");if(!l)return;l.clearRect(0,0,r,e);const y=(c.title||"").trim().toUpperCase();if(!y)return;let f=370;y.length>=9?f=235:y.length>=7?f=285:y.length>=5&&(f=335);const B=l.createLinearGradient(0,e*.14,0,e*.88);B.addColorStop(0,"rgba(255, 255, 255, 0.98)"),B.addColorStop(.58,"rgba(232, 244, 255, 0.72)"),B.addColorStop(1,"rgba(180, 210, 255, 0.06)"),l.textAlign="center",l.textBaseline="middle",l.font=`700 ${f}px "Saira Variable", "SF Pro Display", -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`;const U=l.measureText(y).width,b=r*.9;U>b&&(f=Math.max(120,Math.floor(f*(b/U))),l.font=`700 ${f}px "Saira Variable", "SF Pro Display", -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`),l.fillStyle=B,l.fillText(y,r*.5,e*.54),c.metric&&(l.font='500 52px "Saira Variable", "SF Pro Display", -apple-system, sans-serif',l.fillStyle="rgba(255, 255, 255, 0.5)",l.fillText(c.metric,r*.5,e*.22)),l.strokeStyle="rgba(255, 255, 255, 0.28)",l.lineWidth=2,l.beginPath(),l.moveTo(r*.12,e*.82),l.lineTo(r*.88,e*.82),l.stroke()}const Ee=h=>(h%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;function bt(h="aurora"){const c=ct();let r=null,e=null,l=h,y=null,f=!1,B=!1,U=!0,b=0,x=0,L=0,M=0,R=0,o=0,s=0,T=!1,F=ue[h].windBase,V=1,A=1,E=.001,q=!0,ve=0,$=0,Ue=!1,he={title:""},G=null,X=null,S=null,we=[],ce=[],J=null,O=null,ee=null,N=null,pe=[],fe=[],te=null,de=null,I=null,Y=null,me={},ye=[],D=new ie(0,0),Me=new ie(1.05,2.25);const Ye=()=>typeof window<"u"&&(document.documentElement.dataset.motion==="reduce"||window.matchMedia("(prefers-reduced-motion: reduce)").matches);function Ze(t){var p;return e?(me[t]||(me[t]=Ct(e.renderer,ue[t])),((p=me[t])==null?void 0:p.texture)||null):null}function qe(t){var p,i,d;for(const v of t.children){const m=v,u=m==null?void 0:m.material;if((m==null?void 0:m.renderOrder)===-100&&((p=u==null?void 0:u.uniforms)!=null&&p.pool)&&((i=u==null?void 0:u.uniforms)!=null&&i.floorColor)&&((d=u==null?void 0:u.uniforms)!=null&&d.wall))return u}return null}function Xe(){!ee||!N||(Ge(ee,he),N.needsUpdate=!0,e==null||e.invalidate())}function Te(){if(!e)return;const t=ue[l],p=e.hdr,i=p?1.15:.78,d=new k(...t.accentA),v=new k(...t.accentB),m=Ze(l);m&&(e.scene.environment=m),Y||(Y=qe(e.scene)),Y!=null&&Y.uniforms&&(Y.uniforms.pool.value.setRGB(...t.pool),Y.uniforms.floorColor.value.setRGB(...t.floor),Y.uniforms.wall.value.setRGB(...t.wall),Y.uniforms.shadow&&(Y.uniforms.shadow.value=t.shadowStrength));const u=(p?1:.56)*A;e.lights.keyLight.color.setHex(t.keyLight[0]),e.lights.keyLight.intensity=t.keyLight[1]*u,e.lights.rimLight.color.setHex(t.rimLight[0]),e.lights.rimLight.intensity=t.rimLight[1]*u,e.lights.skyLight.color.setHex(t.skyLight[0]),e.lights.skyLight.groundColor.setHex(t.skyLight[1]),e.lights.skyLight.intensity=t.skyLight[2]*u,X&&(X.uniforms.uStrength.value=(t.additive?.88:.6)*A);const z=t.additive?se:De;S&&(S.blending=z,S.uniforms.uColorA.value.copy(d),S.uniforms.uColorB.value.copy(v),S.uniforms.uUnit.value=t.additive?i:.72,S.uniforms.uStrength.value=t.floorStrength*A,S.uniforms.uAdditive.value=t.additive?1:0,S.needsUpdate=!0);for(const g of ce)g.blending=z,g.uniforms.uColorA.value.copy(d),g.uniforms.uColorB.value.copy(v),g.uniforms.uUnit.value=t.additive?i*.96:.62,g.uniforms.uStrength.value=t.portalStrength*A,g.uniforms.uAdditive.value=t.additive?1:0,g.needsUpdate=!0;O&&(O.blending=z,O.uniforms.uAlpha.value=t.wallAlpha,O.uniforms.uUnit.value=t.additive?i:.72,O.uniforms.uAdditive.value=t.additive?1:0,O.uniforms.uTint.value.copy(t.additive?d:new k(.08,.14,.24)),O.needsUpdate=!0);for(const g of pe)g.blending=z,g.uniforms.uColorA.value.copy(d),g.uniforms.uColorB.value.copy(v),g.uniforms.uUnit.value=t.additive?i*1.15:.85,g.needsUpdate=!0;for(const g of fe)g.blending=z,g.uniforms.uColorA.value.copy(d),g.uniforms.uColorB.value.copy(v),g.uniforms.uUnit.value=t.additive?i*1.25:.85,g.needsUpdate=!0;I&&(I.blending=z,I.uniforms.uColorA.value.copy(d),I.uniforms.uColorB.value.copy(v),I.uniforms.uUnit.value=t.additive?i*1.2:.68,I.uniforms.uStrength.value=t.additive?.9:.4,I.needsUpdate=!0),e.invalidate()}function $e(t){G=new ke,G.name="a9-kinetic-corridor-stage";const p=new ne(10,10,1,1);X=new ae({transparent:!0,depthWrite:!1,toneMapped:!1,blending:De,side:H,uniforms:{uCenter:{value:D.clone()},uFootprint:{value:Me.clone()},uStrength:{value:.88}},vertexShader:We,fragmentShader:St});const i=new K(p,X);i.rotation.x=-Math.PI/2,i.position.y=.002,i.renderOrder=-45,i.frustumCulled=!1,G.add(i);const d=new ne(24,42,1,1);S=new ae({transparent:!0,depthWrite:!1,toneMapped:!1,blending:se,side:H,uniforms:{uTime:{value:0},uUnit:{value:1},uStrength:{value:.94},uTurbo:{value:0},uLaunch:{value:0},uPortalTravel:{value:0},uBurstKick:{value:0},uShockRing:{value:0},uScan:{value:0},uAdditive:{value:1},uCenter:{value:D.clone()},uColorA:{value:new k(7259391)},uColorB:{value:new k(9729279)}},vertexShader:We,fragmentShader:dt});const v=new K(d,S);v.rotation.x=-Math.PI/2,v.position.y=.006,v.renderOrder=-40,v.frustumCulled=!1,G.add(v);const m=new ne(ft*2,Fe,1,1);we=[],ce=[];for(let a=0;a<ge;a++){const j=new ae({transparent:!0,depthWrite:!1,toneMapped:!1,blending:se,side:H,uniforms:{uTime:{value:0},uUnit:{value:1},uStrength:{value:.92},uDrive:{value:0},uBurstKick:{value:0},uPhase:{value:a/ge},uAdditive:{value:1},uZFade:{value:1},uCenter:{value:D.clone()},uColorA:{value:new k(7259391)},uColorB:{value:new k(9729279)}},vertexShader:vt,fragmentShader:ht}),_=new K(m,j),Q=(a-Math.floor(ge/2))*Ce;_.position.set(0,Fe*.5,Q),_.renderOrder=-30,_.frustumCulled=!1,ce.push(j),we.push(_),G.add(_)}ee=document.createElement("canvas"),ee.width=2048,ee.height=1024,Ge(ee,he),N=new He(ee),N.colorSpace=et,N.needsUpdate=!0;const u=new ne(10.2,3.8,1,1);O=new ae({transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,blending:se,side:H,uniforms:{uMap:{value:N},uAlpha:{value:.44},uUnit:{value:1},uDrive:{value:0},uPhiFade:{value:1},uAdditive:{value:1},uTint:{value:new k(7259391)}},vertexShader:_e,fragmentShader:pt}),J=new K(u,O),J.position.set(0,1.62,5.2),J.renderOrder=-20,J.frustumCulled=!1,G.add(J),te=new ke,pe=[],[{x:-1.18,lift:.42,roof:.78,side:-.25},{x:-.78,lift:.62,roof:1.24,side:-.14},{x:-.36,lift:.72,roof:1.44,side:-.05},{x:0,lift:.76,roof:1.52,side:0},{x:.36,lift:.72,roof:1.44,side:.05},{x:.78,lift:.62,roof:1.24,side:.14},{x:1.18,lift:.42,roof:.78,side:.25},{x:-1.36,lift:.24,roof:.48,side:-.32},{x:1.36,lift:.24,roof:.48,side:.32}].forEach((a,j)=>{const _=new tt([new Z(a.x*.88,.24,-4.4),new Z(a.x*.96,.44+a.lift*.35,-2.35),new Z(a.x+a.side*.4,a.roof*.94,-.7),new Z(a.x+a.side*.25,a.roof*1.04,.45),new Z(a.x+a.side*.15,a.roof*.86,1.85),new Z(a.x*1.05,.72+a.lift*.2,3.2),new Z(a.x*1.12,.62+a.lift*.15,4.75)]),Q=new ot(_,64,.014,6,!1),re=new ae({transparent:!0,depthWrite:!1,toneMapped:!1,blending:se,side:H,uniforms:{uTime:{value:0},uUnit:{value:1},uOpacity:{value:F},uPhase:{value:j*.23},uTurbo:{value:0},uColorA:{value:new k(3725823)},uColorB:{value:new k(16777215)}},vertexShader:_e,fragmentShader:mt});pe.push(re);const le=new K(Q,re);le.renderOrder=4,te==null||te.add(le)}),G.add(te),de=new ke,fe=[];const g=18,Ae=new at(.0085,.0085,14.5,6,1,!0);for(let a=0;a<g;a++){const j=a%2===0?1:-1,_=Math.floor(a/2)/(g/2)*1.15-.32,Q=5.8+a*37%100*.034,re=j*(3.9+Math.cos(_)*(Q-3.2)),le=.55+a*53%100*.032,Le=new ae({transparent:!0,depthWrite:!1,toneMapped:!1,blending:se,side:H,uniforms:{uTime:{value:0},uUnit:{value:1},uDrive:{value:0},uBurstKick:{value:0},uPhase:{value:a*29%100/100},uCenter:{value:D.clone()},uColorA:{value:new k(7259391)},uColorB:{value:new k(9729279)}},vertexShader:gt,fragmentShader:wt});fe.push(Le);const xe=new K(Ae,Le);xe.rotation.x=Math.PI/2,xe.position.set(re,le,0),xe.renderOrder=2,de.add(xe)}G.add(de);const oe=180,n=new Float32Array(oe*3),C=new Float32Array(oe),P=new Float32Array(oe);for(let a=0;a<oe;a++){const j=(a+.5)/oe,_=a*2.3999632,Q=3.6+Math.sqrt(j)*6.2;n[a*3]=Math.cos(_)*Q,n[a*3+1]=.25+a*73%100*.04,n[a*3+2]=(a*37%100/100-.5)*18,C[a]=a*29%100/100,P[a]=.72+a*19%100*.008}const w=new it;w.setAttribute("position",new Pe(n,3)),w.setAttribute("aSeed",new Pe(C,1)),w.setAttribute("aSpeed",new Pe(P,1)),I=new ae({transparent:!0,depthWrite:!1,toneMapped:!1,blending:se,uniforms:{uTime:{value:0},uDrive:{value:0},uPixelRatio:{value:Math.min(2,window.devicePixelRatio||1)},uUnit:{value:1},uStrength:{value:.9},uColorA:{value:new k(7259391)},uColorB:{value:new k(9729279)}},vertexShader:yt,fragmentShader:xt});const W=new nt(w,I);W.renderOrder=3,W.frustumCulled=!1,G.add(W),t.scene.add(G)}return{attach(t){const p=t;return e=p,r=c.attach(t)||null,$e(p),Te(),{sceneChanged(i){var d;(d=r==null?void 0:r.sceneChanged)==null||d.call(r,i),i==="day"&&l!=="pearl"?l="pearl":i==="night"&&l==="pearl"&&(l="aurora"),Te()},carChanged(i){var d;if((d=r==null?void 0:r.carChanged)==null||d.call(r,i),i){const v=new Ve().setFromObject(i),m=v.getCenter(new Z),u=v.getSize(new Z);D.set(m.x,m.z),Me.set(Math.max(.7,u.x*.56),Math.max(1.5,u.z*.52)),X&&(X.uniforms.uCenter.value.copy(D),X.uniforms.uFootprint.value.copy(Me)),S&&S.uniforms.uCenter.value.copy(D);for(const z of ce)z.uniforms.uCenter.value.copy(D);te&&te.position.set(m.x,0,m.z),de&&de.position.set(m.x,0,m.z);for(const z of fe)z.uniforms.uCenter.value.copy(D);A=Math.min(A,.45),V=1,E=.001,q=!0}},update(i){var oe;(oe=r==null?void 0:r.update)==null||oe.call(r,i);const d=Math.min(.06,Math.max(.004,ve?i-ve:.016));ve=i;const v=Ye();A+=(V-A)*Math.min(1,d*5.2),x+=((U?b:0)-x)*Math.min(1,d*6),M+=(L-M)*Math.min(1,d*5.4);const u=Math.max(x,M);!U&&M<.02?(o=0,s=0,T=!1):(o>.002?o*=Math.exp(-d*2.85):o=0,T&&(s+=d*1.42,s>=1&&(s=0,T=!1)));const z=v?0:.32+(l==="tunnel"?2.4:0)+x*10.5+M*30+o*16;R=(R+d*z)%Ce;const g=Se*.5;for(let n=0;n<ge;n++){const C=((n*Ce+R)%Se+Se)%Se-g,P=we[n],w=ce[n];if(P&&w){P.position.set(D.x,Fe*.5,D.y+C);const W=Math.abs(C)/g,a=Math.max(0,1-Math.pow(W,2.6));w.uniforms.uTime.value=i,w.uniforms.uDrive.value=u,w.uniforms.uBurstKick.value=o,w.uniforms.uZFade.value=a,w.uniforms.uStrength.value=ue[l].portalStrength*A}}const Ae=y!==null?y:f&&l!=="tunnel"?0:ue[l].windBase;if(F+=(Ae-F)*Math.min(1,d*6),e&&J&&O){const n=e.camera.position.x-D.x,C=e.camera.position.z-D.y,w=Math.hypot(n,C)>.01?Math.atan2(n,C):0;Ue?$=Ee($+Ee(w-$)*Math.min(1,d*7.5)):($=w,Ue=!0);const W=5.45;J.position.set(D.x-Math.sin($)*W,1.62,D.y-Math.cos($)*W),J.rotation.set(0,$,0);const a=Math.max(.01,Math.hypot(n,e.camera.position.y,C)),j=Math.acos(Math.max(-1,Math.min(1,e.camera.position.y/a))),_=Math.max(0,Math.min(1,(j-.34)/.42));O.uniforms.uPhiFade.value=_,O.uniforms.uDrive.value=u}if(e){const n=ue[l],C=(e.hdr?1:.56)*A,P=n.additive?1-u*.24:1-u*.08,w=n.additive?1-u*.3:1-u*.1,W=1+u*.48+o*.68;e.lights.keyLight.intensity=n.keyLight[1]*C*P,e.lights.rimLight.intensity=n.rimLight[1]*C*W,e.lights.skyLight.intensity=n.skyLight[2]*C*w,X&&(X.uniforms.uStrength.value=(n.additive?.88:.6)*A)}if(e&&(u>.01||o>.01)){const n=e.camera,C=v?0:Math.min(14,x*6.5+M*8.8+o*4.8);if(C>.01&&(n.fov+=C,n.updateProjectionMatrix()),!v&&(u>.08||o>.05)){const P=u*.018+M*.012+o*.03,w=n.position.x,W=n.position.y,a=n.position.z,j=n.rotation.x,_=n.rotation.y,Q=n.rotation.z,re=o*.2+M*.14,le=Math.max(.001,Math.hypot(w,W,a));n.position.x+=(Math.sin(i*47)*.65+Math.cos(i*83)*.35)*P+w/le*re,n.position.y+=(Math.cos(i*61)*.7+Math.sin(i*107)*.3)*P-(o*.06+M*.09),n.position.z+=a/le*re,n.rotation.z+=Math.sin(i*39)*(u*.005+o*.009),queueMicrotask(()=>{n.position.set(w,W,a),n.rotation.set(j,_,Q)})}}q&&(E+=d*.78,E>=1&&(E=0,q=!1)),S&&(S.uniforms.uTime.value=i,S.uniforms.uTurbo.value=x,S.uniforms.uLaunch.value=M,S.uniforms.uPortalTravel.value=R,S.uniforms.uBurstKick.value=o,S.uniforms.uShockRing.value=T?s:0,S.uniforms.uScan.value=q?E:0,S.uniforms.uStrength.value=ue[l].floorStrength*A);for(const n of pe)n.uniforms.uTime.value=i,n.uniforms.uOpacity.value=F,n.uniforms.uTurbo.value=u;for(const n of fe)n.uniforms.uTime.value=i,n.uniforms.uDrive.value=u,n.uniforms.uBurstKick.value=o;if(I&&(I.uniforms.uTime.value=i,I.uniforms.uDrive.value=u),ye.length>0&&e){const n=ye.splice(0),C=e.renderer.domElement;queueMicrotask(()=>{try{const P=document.createElement("canvas");P.width=C.width,P.height=C.height;const w=P.getContext("2d");if(w&&C.width>0&&C.height>0){w.drawImage(C,0,0),n.forEach(W=>W(P));return}}catch{}n.forEach(P=>P(null))})}},dispose(){var i,d;(i=r==null?void 0:r.dispose)==null||i.call(r),ye.splice(0).forEach(v=>v(null)),Object.values(me).forEach(v=>{var m;return(m=v==null?void 0:v.dispose)==null?void 0:m.call(v)}),me={},(d=N==null?void 0:N.dispose)==null||d.call(N),N=null,ee=null,G&&e&&(e.scene.remove(G),G.traverse(v=>{const m=v;m.geometry&&m.geometry.dispose();const u=m.material;Array.isArray(u)?u.forEach(z=>z.dispose()):u&&u.dispose()})),G=null,X=null,S=null,we=[],ce=[],J=null,O=null,pe=[],fe=[],te=null,de=null,I=null,Y=null,e=null}}},setPreset(t){l!==t&&(l=t,Te())},setWindIntensity(t){y=t<0?null:Math.max(0,Math.min(1,t)),e==null||e.invalidate()},setTurbo(t,p=!1){const i=f&&B===p;f=t,B=p,b=t?p?1:.72:0,t&&U&&!i&&(o=p?1:.72,s=.001,T=!0,E=.001,q=!0),e==null||e.invalidate()},setBurstFx(t){const p=U!==t;U=t,p&&t&&f&&(o=B?1:.75,s=.001,T=!0,E=.001,q=!0),t||(o=0,s=0,T=!1),e==null||e.invalidate()},setLaunchCharge(t){const p=Math.max(0,Math.min(1,t)),i=L<.92&&p>=.92;L=p,i&&(o=1,s=.001,T=!0),e==null||e.invalidate()},setWallMeta(t){he.title===t.title&&he.metric===t.metric||(he=t,Xe())},setSwapDim(t){V=t?.36:1,e==null||e.invalidate()},triggerScan(){E=.001,q=!0,e==null||e.invalidate()},captureFrame(){return e?new Promise(t=>{let p=!1;const i=d=>{p||(p=!0,t(d))};ye.push(i),e==null||e.invalidate(),window.setTimeout(()=>i(null),1200)}):Promise.resolve(null)},invalidate(){e==null||e.invalidate()}}}export{kt as G,Pt as S,bt as c};
