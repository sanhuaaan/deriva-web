import{EFECTOS as Q,opacidadParpadeo as Xe}from"./efectos.js";import{RESPLANDOR as Me,BRILLO as Ge,LETRA as Ve,INTERLINEA as $e,FUENTE as J,TRAMO as Z,SIN_ABERRACION as qe,PX_DESENFOQUE as ze,CADA_RESPLANDOR as Ye,coberturaDe as Fe}from"./pintor.js";const ee=8,X=32,ue=16,I=4,j=4,De=6,de=16,He=`#version 300 es
precision highp float;
layout(location=0) in vec2 aEsquina;
layout(location=1) in vec4 aA;   // columna, fila, glifo, tono
layout(location=2) in vec4 aB;   // opacidad del texto, opacidad del halo, dx de la fila, lo que abre los canales
uniform vec2 uCelda, uTam, uVista, uRejilla, uAberr, uAtlas;
uniform float uMargen, uDpr, uSigno, uHalo, uHayAberr, uSaltoY, uXEntera;
uniform vec3 uTintas[3];
uniform vec3 uGanTinta, uGanCanal;   // por tono: la tinta que lleva su color respecto al blanco del atlas (ver tintaDe)
out vec2 vUV;
out vec4 vColor;
void main() {
  float col = aA.x, fila = aA.y;
  vec2 p = vec2(col, fila) * uCelda + vec2(aB.z, 0.0);
  vec3 tinta = uTintas[int(aA.w + 0.5)];
  float alfa = uHalo > 0.5 ? aB.y : aB.x;
  vec3 color = tinta;
  int tono = int(aA.w + 0.5);
  float ganancia = uGanTinta[tono];
  vec2 desfase = vec2(0.0);   // el de la aberraci\xF3n: en fracciones de p\xEDxel, como lo escribe el lienzo 2D
  bool fuera = alfa <= 0.0;
  if (uHalo < 0.5 && uHayAberr > 0.5) {
    // como en pintor.js: el desfase es el del centro del tramo de ${Z} columnas, y los tramos del centro van enteros
    float c0 = floor(col / ${Z}.0) * ${Z}.0;
    float c1 = min(uRejilla.x, c0 + ${Z}.0);
    vec2 q = (vec2(c0 + (c1 - c0 - 1.0) / 2.0, fila) + 0.5) / uRejilla * 2.0 - 1.0;
    float norma = length(q);
    vec2 d = vec2(0.0);
    if (norma > 0.0) d = uAberr.x * pow(min(1.0, norma / 1.41421356), uAberr.y) * q / norma;
    if (aB.w == 0.0 && length(d) < ${qe}) { if (uSigno != 0.0) fuera = true; }
    else {
      desfase = uSigno * (d + vec2(aB.w, 0.0));
      color = uSigno > 0.5 ? vec3(tinta.r, 0.0, 0.0) : (uSigno < -0.5 ? vec3(0.0, 0.0, tinta.b) : vec3(0.0, tinta.g, 0.0));
      ganancia = uGanCanal[tono];
    }
  }
  // D\xF3nde cae cada letra, como la pone el lienzo 2D (medido comparando fotos): en vertical, en p\xEDxeles enteros (y salta
  // al siguiente en una fracci\xF3n que depende de la fuente: uSaltoY, que se mide, ver calibrar); en horizontal, en
  // fracciones de p\xEDxel. El atlas trae cada letra escrita en ${I} fases (corrida 0, 1/4, 2/4 y 3/4 de
  // p\xEDxel): se elige la fase m\xE1s cercana y la letra se coloca en el p\xEDxel entero, as\xED sale n\xEDtida y en su sitio.
  vec2 origen = p - uMargen;
  float fase = 0.0;
  {
    vec2 px = (origen + desfase) * uDpr;
    float f = floor(fract(px.x) * ${I}.0 + 0.5);
    float x = floor(px.x);
    if (f >= ${I}.0) { f = 0.0; x += 1.0; }
    if (uXEntera > 0.5) { f = 0.0; x = floor(px.x + 0.5); }   // donde el navegador tampoco escribe en fracciones de p\xEDxel
    fase = f;
    origen = vec2(x, uHalo > 0.5 ? px.y : floor(px.y + uSaltoY)) / uDpr;
  }
  vec2 pos = origen + aEsquina * uTam;
  gl_Position = fuera ? vec4(2.0, 2.0, 2.0, 1.0) : vec4(pos.x / uVista.x * 2.0 - 1.0, 1.0 - pos.y / uVista.y * 2.0, 0.0, 1.0);
  float g = aA.z * ${I}.0 + fase + 0.5;
  vUV = (vec2(mod(floor(g), ${X}.0), floor(g / ${X}.0)) + aEsquina) * uAtlas;
  vColor = vec4(color, 1.0) * min(1.0, alfa * ganancia);
}`,je=`#version 300 es
precision mediump float;
uniform sampler2D uGlifos;
in vec2 vUV;
in vec4 vColor;
out vec4 o;
void main() { o = vColor * texture(uGlifos, vUV).a; }`,ke=`#version 300 es
layout(location=0) in vec2 aEsquina;
out vec2 vUV;
void main() { vUV = aEsquina; gl_Position = vec4(aEsquina * 2.0 - 1.0, 0.0, 1.0); }`,We=`#version 300 es
precision highp float;
uniform sampler2D uT;
uniform vec2 uPaso;
uniform float uSigma, uIntensidad;
in vec2 vUV;
out vec4 o;
vec4 leer(vec2 uv) { return (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) ? vec4(0.0) : texture(uT, uv); }
void main() {
  vec4 suma = vec4(0.0);
  float pesos = 0.0;
  for (int i = -18; i <= 18; i++) {
    float x = float(i), k = exp(-x * x / (2.0 * uSigma * uSigma));
    suma += leer(vUV + uPaso * x) * k;
    pesos += k;
  }
  vec4 g = suma / pesos;
  if (uIntensidad < 0.0) { o = g; return; }
  vec4 capas = vec4(0.0);
  for (int i = 0; i < 3; i++) {
    float op = clamp(uIntensidad - float(i), 0.0, 1.0);
    capas = g * op + capas * (1.0 - g.a * op);
  }
  o = capas;
}`;function ye(i,b,e){const r=i.createProgram();for(const[t,v]of[[i.VERTEX_SHADER,b],[i.FRAGMENT_SHADER,e]]){const R=i.createShader(t);if(i.shaderSource(R,v),i.compileShader(R),!i.getShaderParameter(R,i.COMPILE_STATUS))throw new Error(`pintor-gl: ${i.getShaderInfoLog(R)}`);i.attachShader(r,R)}if(i.linkProgram(r),!i.getProgramParameter(r,i.LINK_STATUS))throw new Error(`pintor-gl: ${i.getProgramInfoLog(r)}`);const s={};for(let t=0;t<i.getProgramParameter(r,i.ACTIVE_UNIFORMS);t++){const v=i.getActiveUniform(r,t).name.replace("[0]","");s[v]=i.getUniformLocation(r,v)}return{p:r,u:s}}function Se(i,b){const e=i.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,...b});if(!e)return null;const r={gl:e,canvas:i};return r.montar=()=>{r.texto=ye(e,He,je),r.vao=e.createVertexArray(),e.bindVertexArray(r.vao);const s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),r.lista=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,r.lista);for(const[t,v]of[[1,0],[2,16]])e.enableVertexAttribArray(t),e.vertexAttribPointer(t,4,e.FLOAT,!1,ee*4,v),e.vertexAttribDivisor(t,1);r.glifos=e.createTexture(),e.bindTexture(e.TEXTURE_2D,r.glifos),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.disable(e.DEPTH_TEST),e.enable(e.BLEND),r.atlasViejo=!0},r.atlas={lienzo:document.createElement("canvas"),escala:1,celdaX:1,celdaY:1},r.atlas.ctx=r.atlas.lienzo.getContext("2d"),r.subirAtlas=()=>{e.bindTexture(e.TEXTURE_2D,r.glifos),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,r.atlas.lienzo),r.atlasViejo=!1},r.subirLista=(s,t)=>{e.bindBuffer(e.ARRAY_BUFFER,r.lista),e.bufferData(e.ARRAY_BUFFER,s.subarray(0,t*ee),e.DYNAMIC_DRAW)},r.escribir=(s,t,v,R,k,z,U)=>{const{p:L,u}=r.texto;e.useProgram(L),e.bindVertexArray(r.vao),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,r.glifos),e.uniform1i(u.uGlifos,0),e.uniform2f(u.uCelda,t.anchoCar,t.altoCar),e.uniform2f(u.uTam,r.atlas.celdaX/r.atlas.escala,r.atlas.celdaY/r.atlas.escala),e.uniform2f(u.uVista,t.ancho,t.alto),e.uniform2f(u.uRejilla,t.cols,t.filas),e.uniform2f(u.uAberr,t.aberrIntensidad,t.aberrAlcance),e.uniform2f(u.uAtlas,1/X,1/ue),e.uniform1f(u.uMargen,j/r.atlas.escala),e.uniform1f(u.uDpr,r.atlas.escala),e.uniform1f(u.uSaltoY,t.saltoY),e.uniform1f(u.uXEntera,t.xEntera?1:0),e.uniform1f(u.uSigno,v),e.uniform1f(u.uHalo,R?1:0),e.uniform1f(u.uHayAberr,k?1:0),e.uniform3fv(u.uTintas,t.tintas),e.uniform3fv(u.uGanTinta,z),e.uniform3fv(u.uGanCanal,U??z),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,s)},r}export function crearPintorGL(i,b=null,{aunqueSeaLenta:e=!1}={}){if(typeof WebGL2RenderingContext>"u")return null;const r={failIfMajorPerformanceCaveat:!e};let s=null,t=null;try{if(s=Se(i,r),!s)return null;s.montar()}catch(o){return console.warn(o),null}const v=b?[...b.querySelectorAll("canvas")]:[];try{v[0]&&(t=Se(v[0],r),t?.montar())}catch(o){console.warn(o),t=null}if(t){const o=t.gl;t.montarDesenfoque=()=>{t.fino=!globalThis.__basto&&!!o.getExtension("EXT_color_buffer_float")&&!!o.getExtension("OES_texture_float_linear")|0,t.desenfoque=ye(o,ke,We),t.pasos=[0,1].map(()=>{const n=o.createTexture();o.bindTexture(o.TEXTURE_2D,n);for(const[c,T]of[[o.TEXTURE_MIN_FILTER,o.LINEAR],[o.TEXTURE_MAG_FILTER,o.LINEAR],[o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE],[o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE]])o.texParameteri(o.TEXTURE_2D,c,T);const m=o.createFramebuffer();return{t:n,f:m}}),t.tamPasos=""},t.montarDesenfoque()}for(const o of[s,t])o&&(o.canvas.addEventListener("webglcontextlost",n=>{n.preventDefault(),o.perdido=!0}),o.canvas.addEventListener("webglcontextrestored",()=>{o.montar(),o.montarDesenfoque?.(),o.perdido=!1}));v.forEach((o,n)=>{n>0?o.style.display="none":o.style.opacity="1"}),b&&(b.style.filter="none");const R=document.createElement("canvas").getContext("2d"),k=document.createElement("canvas"),z=()=>[s,t].filter(Boolean);let U=new Map,L=1;function u(){L=window.devicePixelRatio||1,s.atlas.escala=L,t&&(t.atlas.escala=t.canvas.width/Math.max(1,y));for(const o of z()){const n=o.atlas;n.celdaX=Math.ceil(D*n.escala)+2*j,n.celdaY=Math.ceil(B*n.escala)+2*j,n.lienzo.width=n.celdaX*X,n.lienzo.height=n.celdaY*ue,o.atlasViejo=!0}U=new Map,we()}let W=0,ae=!1;function we(){const o=document.createElement("canvas");o.width=o.height=64;const n=o.getContext("2d",{willReadFrequently:!0}),m=(l,f)=>(n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,64,64),n.setTransform(L,0,0,L,0,0),n.font=J,n.textBaseline="top",n.fontKerning="none",n.fillStyle="#fff",n.fillText("M",(8+l)/L,(8+f)/L),n.getImageData(0,0,64,64).data),c=l=>{for(let f=3;f<l.length;f+=4)if(l[f]>100)return Math.floor(f/4/64);return-1},T=c(m(0,0));W=0;for(let l=1;l<32;l++)if(c(m(0,l/32))>T){W=1-(l-.5)/32;break}const E=m(0,0).slice(),A=m(.5,0);ae=E.every((l,f)=>l===A[f])}const K=new Map,te=document.createElement("canvas");te.width=192,te.height=40;const M=te.getContext("2d",{willReadFrequently:!0});function me(o,n,m,c){const E=f=>Math.min(255,Math.round(f/8)*8),A=`${E(o)},${E(n)},${E(m)},${c}`;let l=K.get(A);if(l===void 0){K.size>4e3&&K.clear(),M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,192,40),M.setTransform(c,0,0,c,0,0),M.font=J,M.textBaseline="top",M.fontKerning="none",M.fillStyle=`rgb(${E(o)},${E(n)},${E(m)})`,M.fillText("#@{}<>*=:/",4/c,4/c);const f=M.getImageData(0,0,192,40).data;l=0;for(let h=3;h<f.length;h+=4)l+=f[h];K.set(A,l)}return l}function oe(o,n,m=-1){const c=me(255,255,255,n)||1;return o.map(T=>{const[E,A,l]=m<0?T:T.map((f,h)=>h===m?f:0);return E+A+l<1?1:(me(E,A,l,n)||c)/c})}function Le(o){let n=U.get(o);if(n!==void 0)return n;if((U.size+1)*I>X*ue)return 0;n=U.size,U.set(o,n);for(const m of z()){const{ctx:c,escala:T,celdaX:E,celdaY:A}=m.atlas;c.setTransform(T,0,0,T,0,0),c.font=J,c.textBaseline="top",c.fontKerning="none",c.fillStyle="#fff";for(let l=0;l<I;l++){const f=n*I+l;c.fillText(o,(f%X*E+j+l/I)/T,(Math.floor(f/X)*A+j)/T)}m.atlasViejo=!0}return n}let F=0,P=0,D=0,B=0,y=0,C=0,Y=0,ne=new Float32Array(0),x=new Float32Array(0),Ee=!1;const Ce=o=>!Ee&&o.charCodeAt(0)>126,G=new Map;let Ie=0;const Te=()=>Math.min((window.devicePixelRatio||1)*.5,Math.max(1/8,ze/Math.max(.5,Me.radio)));function pe(){Y=Te(),t&&(t.canvas.width=Math.max(1,Math.round(y*Y)),t.canvas.height=Math.max(1,Math.round(C*Y)),t.canvas.style.width=`${y}px`,t.canvas.style.height=`${C}px`,D&&u())}function Ue(){const o=window.devicePixelRatio||1;return y=window.innerWidth,C=window.innerHeight,i.width=Math.round(y*o),i.height=Math.round(C*o),i.style.width=`${y}px`,i.style.height=`${C}px`,pe(),R.font=J,D=R.measureText("M").width,Ee=Math.abs(R.measureText("M\u2591M\u2592M\u2593M").width-7*D)<.02,B=Ve*$e,F=Math.ceil(y/D),P=Math.ceil(C/B),ne=new Float32Array(F*P),x=new Float32Array(F*P*ee),G.clear(),u(),{cols:F,filas:P,anchoCar:D,altoCar:B,ancho:y,alto:C}}function Ae(o){if(o===" ")return 0;let n=G.get(o);return n===void 0&&(G.has("\0ref")||G.set("\0ref",Fe("#",D,B,k)),n=Math.min(1,Fe(o,D,B,k)/G.get("\0ref")),G.set(o,n)),n}function Pe(o,n,m,c,T=null,E=null,A=null){if(s.perdido)return;const{cars:l,tonos:f}=o,h=o.alfas??null,ve=Q.parpadeo.fraccion>0,Re=ve||!!h;if(Re){const a=Math.floor(c*1e3)|0;for(let d=0;d<P;d++)for(let p=0;p<F;p++){const S=d*F+p;ne[S]=l[S]===" "?1:(ve?Xe(p,d,m,Q.parpadeo,a):1)*(h?h[S]:1)}}const N=Me,re=!!t&&!t.perdido&&N.encendido!==!1&&N.radio>0&&N.intensidad>0;b&&(b.style.display=re?"block":"none"),re&&Te()!==Y&&pe();const xe=re&&Ie++%Ye===0,he=Math.max(0,Math.min(3,N.segunCaracter)),ge=Math.min(4,N.brillo),be=[];for(let a=0;a<Math.ceil(ge);a++)be.push(Math.min(1,ge-a));const Be=a=>{let d=1;for(const p of be)d*=1-p*a;return d};let O=0;for(let a=0;a<P;a++){const d=E?E[a]:0,p=A?A[a]:0;for(let S=0,g=a*F;S<F;S++,g++){const V=l[g];if(V===" ")continue;const w=Re?ne[g]:1,$=Ce(V);let q=w<.01?0:w;q>0&&h&&h[g]<.999&&!$&&(q=Math.round(w*De)/De);let H=0;if(xe){const ce=Math.max(0,1-he+he*Ae(V))*w,fe=f[g]>=Ge?1-(1-ce)*Be(ce):ce;fe>=.01&&(H=$?Math.min(1,fe):Math.max(1,Math.min(de,Math.round(fe*de)))/de)}if(q<=0&&H<=0)continue;const _=O*ee;x[_]=S,x[_+1]=a,x[_+2]=Le(V),x[_+3]=f[g],x[_+4]=q,x[_+5]=H,x[_+6]=d,x[_+7]=p,O++}}const ie=T==null?Q.aberracion:{...Q.aberracion,intensidad:T},Ne=ie.intensidad>.05||!!A,Oe=a=>Math.max(0,Math.min(255,Math.round(a)))/255,le={anchoCar:D,altoCar:B,ancho:y,alto:C,cols:F,filas:P,saltoY:W,xEntera:ae,aberrIntensidad:ie.intensidad,aberrAlcance:ie.alcance,tintas:new Float32Array([n.agua,n.tenue,n.brillo].flatMap(a=>a.map(Oe)))},se=[n.agua,n.tenue,n.brillo],_e=oe(se,s.atlas.escala);{const a=s.gl;if(s.atlasViejo&&s.subirAtlas(),s.subirLista(x,O),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,i.width,i.height),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),Ne){a.blendFunc(a.ONE,a.ONE);for(const d of[1,0,-1])s.escribir(O,le,d,!1,!0,_e,oe(se,s.atlas.escala,1-d))}else a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),s.escribir(O,le,0,!1,!1,_e)}if(xe){const a=t.gl,d=t.canvas.width,p=t.canvas.height;if(t.tamPasos!==`${d}x${p}`){for(const{t:w,f:$}of t.pasos)a.bindTexture(a.TEXTURE_2D,w),t.fino?a.texImage2D(a.TEXTURE_2D,0,a.RGBA16F,d,p,0,a.RGBA,a.HALF_FLOAT,null):a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,d,p,0,a.RGBA,a.UNSIGNED_BYTE,null),a.bindFramebuffer(a.FRAMEBUFFER,$),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,w,0);t.tamPasos=`${d}x${p}`}t.atlasViejo&&t.subirAtlas(),t.subirLista(x,O),a.viewport(0,0,d,p),a.clearColor(0,0,0,0),a.bindFramebuffer(a.FRAMEBUFFER,t.pasos[0].f),a.clear(a.COLOR_BUFFER_BIT),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),t.escribir(O,le,0,!0,!1,oe(se,t.atlas.escala));const{p:S,u:g}=t.desenfoque;a.useProgram(S),a.bindVertexArray(t.vao),a.disable(a.BLEND),a.activeTexture(a.TEXTURE0),a.uniform1i(g.uT,0),a.uniform1f(g.uSigma,Math.max(.01,N.radio*Y));const V=[[t.pasos[1].f,t.pasos[0].t,1/d,0,-1],[null,t.pasos[1].t,0,1/p,Math.min(3,N.intensidad)]];for(const[w,$,q,H,_]of V)a.bindFramebuffer(a.FRAMEBUFFER,w),a.clear(a.COLOR_BUFFER_BIT),a.bindTexture(a.TEXTURE_2D,$),a.uniform2f(g.uPaso,q,H),a.uniform1f(g.uIntensidad,_),a.drawArrays(a.TRIANGLE_STRIP,0,4);a.enable(a.BLEND)}}return{medir:Ue,pintar:Pe,pesoDe:Ae,nombre:"gl",get calibrado(){return{saltoY:W,xEntera:ae}}}}
