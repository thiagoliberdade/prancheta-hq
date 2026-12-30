const $ = s => document.querySelector(s), cv = $("#view"), form = $("#kit");
let k = { name: "SEU NOME", num: "7", shirt: "#1f6f5c", trim: "#ffd35c", shorts: "#1b2b34", shoes: "#f4f1e8", pat: "faixa", pose: "saque", hair: "ondulado", hairc: "#2b1a12", skin: "#b97a50", tall: "1", build: "1", look: "real", view: "corpo" };
try { Object.assign(k, JSON.parse(localStorage.getItem("atleta")) || {}); } catch {}
// Perfis originais, definidos pela função em quadra
const PROFILES = {
  defesa: { tall: "0.93", build: "0.94", pose: "recepcao", hair: "curto" }, armacao: { tall: "1", build: "0.95", pose: "base", hair: "ondulado" },
  ataque: { tall: "1.03", build: "1.14", pose: "saque", hair: "raspado" }, bloqueio: { tall: "1.09", build: "1.04", pose: "bloqueio", hair: "black" }
};
const fill = () => { for (const n in k) if (form.elements[n]) form.elements[n].value = k[n]; };
fill();
const FS = `precision highp float;
uniform vec2 R;uniform float yaw,T,B,drop,jump,manga,cy,zoom,hair,hasBall;uniform vec3 E1,W1,E2,W2,K,A,PN,cS,cT,cP,cO,cH,cK;uniform sampler2D tx;
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float cap(vec3 p,vec3 a,vec3 b,float r,float s){vec3 q=p-a,d=b-a;float h=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*h)-mix(r,s,h);}
float ell(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/max(b,.001);}
float hash(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5);}
float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0,1);
return mix(mix(mix(hash(i),hash(i+e.yxx),f.x),mix(hash(i+e.xyx),hash(i+e.yyx),f.x),f.y),mix(mix(hash(i+e.xxy),hash(i+e.yxy),f.x),mix(hash(i+e.xyy),hash(i+e.yyy),f.x),f.y),f.z);}
float arm(vec3 p,vec3 S,vec3 E,vec3 W,float h){
 float d=sm(cap(p,S,E,.048*B,.036),cap(p,mix(S,E,.35),mix(S,E,.62),.046*B,.042*B),.03);
 float f=sm(cap(p,E,W,.035,.023),cap(p,mix(E,W,.14),mix(E,W,.4),.04*B,.033),.03);d=sm(d,f,.02);
 vec3 y=normalize(W-E),x=normalize(cross(y,PN)),z=cross(x,y),q=p-W;
 if(dot(q,q)>.09)return d;
 q=vec3(dot(q,x)*h,dot(q,y),dot(q,z));d=sm(d,ell(q-vec3(0,.052,0),vec3(.037,.055,.017)),.025);
 for(int i=0;i<4;i++){float u=float(i)-1.5;vec3 a=vec3(u*.018,.09,0);d=sm(d,cap(q,a,a+vec3(u*.006,.072-abs(u+.3)*.012,.01),.0095,.007),.007);}
 return sm(d,cap(q,vec3(-.026,.03,.004),vec3(-.054,.08,.012),.013,.0085),.016);}
float head(vec3 p){vec3 q=vec3(abs(p.x),p.yz);
 float d=ell(p-vec3(0,1.765,-.012),vec3(.077,.092,.097));
 d=sm(d,ell(p-vec3(0,1.688,.018),vec3(.061,.076,.068)),.05);d=sm(d,length(p-vec3(0,1.635,.055))-.022,.04);
 d=sm(d,ell(q-vec3(.04,1.705,.058),vec3(.022,.018,.02)),.03);
 d=sm(d,cap(q,vec3(.012,1.757,.082),vec3(.046,1.758,.07),.008,.006),.018);
 d=-sm(-d,length(q-vec3(.031,1.736,.104))-.017,.02);
 d=sm(d,cap(p,vec3(0,1.742,.086),vec3(0,1.703,.107),.006,.0095),.014);d=sm(d,length(q-vec3(.009,1.699,.095))-.0075,.008);
 d=sm(d,ell(q-vec3(.007,1.6715,.084),vec3(.017,.0048,.008)),.007);d=sm(d,ell(p-vec3(0,1.662,.083),vec3(.018,.006,.009)),.007);
 d=sm(d,cap(q,vec3(.018,1.7425,.0835),vec3(.045,1.7405,.0745),.0035,.003),.006);
 d=sm(d,ell(q-vec3(.08,1.72,-.008),vec3(.009,.031,.019)),.01);
 return sm(d,cap(p,vec3(0,1.44,-.022),vec3(0,1.66,-.02),.06*B,.052),.03);}
float hr(vec3 p){vec3 q=p-vec3(0,1.775,-.018);float a=atan(q.x,q.z),s=sin(a*46.+noise(p*38.)*7.+q.y*25.)*.0016,d;
 if(hair<.5)return ell(q,vec3(.082,.094,.1))+.001;
 if(hair<1.5)d=ell(q,vec3(.083,.099,.103))+s-noise(p*42.)*.006;
 else if(hair<2.5)d=ell(q,vec3(.084,.099,.104))+s*1.3-noise(vec3(q.x*30.,q.y*20.+a*3.,q.z*30.))*.017;
 else if(hair<3.5)d=ell(q-vec3(0,.035,-.02),vec3(.145,.135,.14))-noise(p*75.)*.013;
 else d=ell(q,vec3(.086,.099,.106))+s;
 d=max(d,dot(p-vec3(0,1.812,.06),normalize(vec3(0,-.5,.86))));d=max(d,1.668-p.y);
 d=max(d,-(length(vec3(abs(p.x)-.085,p.y-1.718,p.z-.004)*vec3(.7,1,1))-.031));
 if(hair>3.5&&hair<4.5)d=sm(d,length(p-vec3(0,1.89,-.07))-.043+s-noise(p*50.)*.006,.012);
 if(hair>4.5)d=sm(d,cap(p,vec3(0,1.8,-.125),vec3(0,1.56,-.165),.03,.014)+s-noise(p*vec3(60,15,60))*.007,.015);
 return d*.75;}
vec3 hp(vec3 u){return (u-vec3(0,1.49,0))/1.08+vec3(0,1.56,0);}
vec2 mn(vec2 a,float d,float m){return d<a.x?vec2(d,m):a;}
vec2 body(vec3 p){vec3 l=vec3(abs(p.x),p.yz),u=p+vec3(0,drop,0),H=vec3(.09,.92-drop,0);
 vec3 S=vec3(.168*B,1.392,-.012),S2=vec3(-S.x,S.yz),q=u*vec3(1,1,1.42);
 float arms=min(arm(u,S,E1,W1,1.),arm(u,S2,E2,W2,-1.));
 float leg=sm(cap(l,H,K,.086*B,.054),cap(l,mix(H,K,.3)+vec3(.008,0,.016),mix(H,K,.7)+vec3(0,0,.012),.075*B,.055),.04);
 leg=sm(leg,sm(cap(l,K,A,.049,.031),cap(l,mix(K,A,.18)-vec3(0,0,.018),mix(K,A,.42)-vec3(0,0,.014),.049*B,.042),.03),.03);
 vec2 r=vec2(min(min(arms,leg),head(hp(u))*1.08),1.);
 float fold=(noise(vec3(u.x*13.,u.y*22.+u.x*14.,u.z*13.))-.5)*.013*smoothstep(1.42,1.0,u.y)+(noise(u*vec3(26,16,26))-.5)*.004;
 float t=sm(cap(q,vec3(0,.95,0),vec3(0,1.31,.0),.15,.172*B),cap(q,vec3(-.115*B,1.405,-.012),vec3(.115*B,1.405,-.012),.064,.064),.09);
 t=sm(t,ell(vec3(l.x,u.yz)-vec3(.05,1.325,.05),vec3(.1,.08,.06)*B),.1);
 t=max(t,.905-u.y+noise(u*14.)*.012);t=max(t,-(length((u-vec3(0,1.498,.012))*vec3(1,.9,1))-.07));
 vec3 e=mix(S,E1,.6),g=mix(S2,E2,.6);
 float sl=min(max(cap(u,S,e,.061*B,.06*B),dot(u-e,normalize(E1-S))),max(cap(u,S2,g,.061*B,.06*B),dot(u-g,normalize(E2-S2))));r=mn(r,(sm(t,sl,.055)+fold)*.72,t<sl?2.:3.);
 vec3 he=mix(H,K,.6);float so=max(cap(l,H,he,.102*B,.099*B),dot(l-he,normalize(K-H)));
 so=sm(so,cap(vec3(p.x,p.y+drop,p.z*1.3),vec3(0,.9,0),vec3(0,.99,0),.148,.143),.05);r=mn(r,(so+(noise(l*vec3(24,12,24))-.5)*.01)*.75,4.);
 r=mn(r,ell(l-K-vec3(0,0,.006),vec3(.066,.082,.069)),5.);r=mn(r,cap(l,mix(K,A,.6),A,.045,.041),6.);
 vec3 f=l-vec3(A.x,0,A.z);float sh=sm(cap(f,vec3(0,.05,-.035),vec3(.012,.036,.135),.043,.035),cap(f,vec3(0,.05,-.015),vec3(0,.1,-.008),.042,.044),.04);
 r=mn(r,max(sh,-f.y+.004),7.);r=mn(r,hr(hp(u))*1.08,8.);r=mn(r,(length(vec3(abs(p.x)/1.08,hp(u).yz)-vec3(.031,1.735,.0665))-.0172)*1.08,9.);
 if(hasBall>.5)r=mn(r,length(u-vec3(-.2,1.665,.47))-.105,10.);return r;}
vec2 map(vec3 p){vec2 r=body((p-vec3(0,jump,0))/T);return vec2(r.x*T,r.y);}
vec3 nrm(vec3 p,float h){vec2 e=vec2(1,-1)*h;return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
float shade(vec3 o,vec3 d){float r=1.,t=.03;for(int i=0;i<26;i++){float h=map(o+d*t).x;r=min(r,9.*h/t);t+=clamp(h,.018,.12);if(r<.01||t>1.8)break;}return clamp(r,0.,1.);}
void main(){
 vec2 s=(gl_FragCoord.xy*2.-R)/min(R.y,R.x*1.35);float c=cos(yaw),n=sin(yaw);
 vec3 o=vec3(0,cy,6.),d=normalize(vec3(s*zoom,-6.)),L=normalize(vec3(.55,.75,.62)),F=normalize(vec3(-.8,.35,-.5));
 mat3 Y=mat3(c,0,n,0,1,0,-n,0,c);o=Y*o;d=Y*d;L=Y*L;F=Y*F;
 float t=4.7,near=9.;vec2 h=vec2(1,0);bool ok=false;
 for(int i=0;i<110;i++){h=map(o+d*t);near=min(near,h.x);if(h.x<.0007){ok=true;break;}t+=h.x*.85;if(t>7.4)break;}
 vec2 px=gl_FragCoord.xy*(700./R.y);float dots=length(fract(mat2(.707,-.707,.707,.707)*px/6.)-.5);
 float an=atan(s.y,s.x),ray=step(.6,noise(vec3(an*26.,7.,1.)))*smoothstep(.55,1.2,length(s)+noise(vec3(an*50.,2.,5.))*.3);
 vec3 col=mix(mix(vec3(1.,.97,.9),pow(cT,vec3(.4545)),.35+.3*length(s)),pow(cS,vec3(.4545)),ray);float ft=-o.y/d.y;
 if(manga>.5){float a=atan(s.y,s.x),ln=step(.62,noise(vec3(a*34.,3.,1.)))*smoothstep(.72,1.15,length(s)+noise(vec3(a*60.,1.,5.))*.3);col=vec3(1.-ln);}
 if(!ok&&d.y<0.&&ft>0.){vec3 g=o+d*ft;float w=length(g.xz);if(w<1.1){float a=shade(g+vec3(0,.01,0),L);float con=1.-.35*smoothstep(.45,.0,w);
  if(manga>.5){if(a<.45&&w<.9)col=vec3(step(.33,dots));}else col=mix(col,vec3(.93,.70,.42)*(.4+.6*a)*con,smoothstep(1.1,.75,w));}}
 if(ok){vec3 p=o+d*t,N=nrm(p,.0011),V=-d,u=(p-vec3(0,jump,0))/T+vec3(0,drop,0);float m=h.y,sp=.12,gl=18.;vec3 b=cK;vec3 l=vec3(abs(u.x),u.yz);
  if(m<1.5){sp=.22;gl=26.;b*=.94+.12*noise(p*22.);if(u.y>1.53&&u.z>.03){u=hp(u);l=vec3(abs(u.x),u.yz);
    b=mix(b,b*vec3(1.08,.74,.68),smoothstep(.034,.0,length(l-vec3(.042,1.70,.075)))*.35);
    float lip=ell(l-vec3(.004,1.667,.088),vec3(.021,.0095,.014));b=mix(b,b*vec3(.9,.56,.53),smoothstep(.002,-.002,lip));
    b=mix(b,b*.35,smoothstep(.0022,.0,abs(u.y-1.6675)+max(0.,l.x-.02)));
    float br=cap(l,vec3(.015,1.7555,.09),vec3(.048,1.759,.073),.0045,.0022);b=mix(b,cH*.7,smoothstep(.0045,.0,br)*(.6+.4*noise(p*vec3(500,150,1))));
    float la=cap(l,vec3(.0185,1.7395,.085),vec3(.0455,1.7385,.075),.0012,.0016);b=mix(b,vec3(.04,.025,.02),smoothstep(.0025,.0,la));}}
  else if(m<2.5){vec2 uv=vec2(N.z*c>-9.&&u.z>0.?.75+u.x*1.12:.25-u.x*1.12,(u.y-.93)/.59);b=pow(texture2D(tx,clamp(uv,0.,1.)).rgb,vec3(2.2));
    if(length((u-vec3(0,1.498,.012))*vec3(1,.9,1))<.079)b=cT;sp=.05;}
  else if(m<3.5){vec3 S=vec3(sign(u.x)*.168*B,1.392,-.012),E=u.x>0.?E1:E2;float a=dot(u-S,E-S)/dot(E-S,E-S);b=a>.52?cT:cS;sp=.05;}
  else if(m<4.5){b=abs(N.x)>.5&&abs(u.z)<.017?cT:cP;sp=.06;}
  else if(m<5.5){b=vec3(.025);sp=.08;}else if(m<6.5){b=vec3(.8)*(.9+.1*sin(u.y*500.));sp=.02;}
  else if(m<7.5){b=u.y-drop<.026?vec3(.75):cO;if(abs(u.z-.03-(u.y-drop)*.35)<.009&&u.y-drop>.03)b=cT;sp=.25;gl=40.;}
  else if(m<8.5){u=hp(u);b=cH*(.65+.6*noise(vec3(atan(u.x,u.z+.02)*26.,u.y*9.,2.)));sp=.3;gl=22.;if(hair<.5)b=mix(cK,cH,.72);}
  else if(m<9.5){u=hp(u);l=vec3(abs(u.x),u.yz);vec3 e=normalize(l-vec3(.031,1.735,.0665));b=vec3(.78,.75,.72);if(e.z>.9)b=vec3(.13,.06,.03);if(e.z>.978)b=vec3(.005);sp=1.2;gl=120.;}
  else{vec3 q=u-vec3(-.2,1.665,.47);b=abs(sin(q.x*30.+sin(q.y*18.)*1.4))<.1?vec3(.08):vec3(.85,.82,.72);}
  float sh=shade(p+N*.006,L),df=max(dot(N,L),0.),ao=1.;for(int i=1;i<5;i++){float a=float(i)*.022;ao-=(a-map(p+N*a).x)*(1.9-float(i)*.25);}ao=clamp(ao,.25,1.);
  float fr=pow(1.-max(dot(N,V),0.),3.),sk=m<1.5?1.:0.;vec3 H=normalize(L+V);
  vec3 wrap=mix(vec3(df),smoothstep(vec3(-.32,-.12,-.06),vec3(1.),vec3(dot(N,L))),sk);
  vec3 C=b*(wrap*mix(sh,1.,.06)*vec3(2.35,2.2,2.)+ao*mix(vec3(.24,.2,.17),vec3(.5,.56,.64),N.y*.5+.5)+max(dot(N,F),0.)*vec3(.35,.42,.5)*ao);
  C+=sp*pow(max(dot(N,H),0.),gl)*sh*.7+fr*.12*ao*(sp+.3);C=C/(1.+C*.28);col=pow(C,vec3(.4545));
  if(manga>.5){float tn=dot(pow(b,vec3(.4545)),vec3(.3,.59,.11)),li=df*sh;float v=tn*(.52+.62*smoothstep(.12,.3,li));
   if(m>8.5&&m<9.5)v=tn>.6?1.:0.;float ink=v<.27?0.:v<.62?step(.62-v+.06,dots):1.;
   if(m>7.5&&m<8.5&&pow(max(dot(N,H),0.),14.)>.6)ink=1.;if(dot(N,V)<.2)ink=0.;col=vec3(ink);}
 }else if(manga>.5&&near<.0065)col=vec3(0);
 gl_FragColor=vec4(col,1);}`;
const gl = cv.getContext("webgl", { preserveDrawingBuffer: true, antialias: false });
if (!gl) $("#saved").textContent = "Este navegador não conseguiu abrir o 3D."; else init();
function init() {
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); return s; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}")); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = {}, f1 = (n, v) => gl.uniform1f(u[n] ??= gl.getUniformLocation(pr, n), v), f3 = (n, v) => gl.uniform3fv(u[n] ??= gl.getUniformLocation(pr, n), v);
  const tc = Object.assign(document.createElement("canvas"), { width: 1024, height: 512 }), x = tc.getContext("2d");
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  for (const p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }, lin = h => rgb(h).map(v => (v / 255) ** 2.2), lum = h => { const c = rgb(h); return c[0] * .3 + c[1] * .59 + c[2] * .11; };
  function paint() {
    x.fillStyle = k.shirt; x.fillRect(0, 0, 1024, 512); x.fillStyle = k.trim;
    if (k.pat === "faixa") x.fillRect(0, 418, 1024, 34);
    if (k.pat === "listras") for (let i = 32; i < 1024; i += 64) x.fillRect(i, 0, 12, 512);
    if (k.pat === "diagonal") for (const o of [0, 512]) { x.beginPath(); x.moveTo(o + 90, 512); x.lineTo(o + 170, 512); x.lineTo(o + 430, 0); x.lineTo(o + 350, 0); x.fill(); }
    x.textAlign = "center"; x.lineJoin = "round"; x.strokeStyle = k.shirt; x.fillStyle = lum(k.shirt) > 140 ? "#15171c" : "#ffffff";
    const txt = (s, px, y, size, max) => { x.font = `800 ${size}px "Barlow Condensed",Impact,sans-serif`; x.lineWidth = 14; x.strokeText(s, px, y, max); x.fillText(s, px, y, max); };
    txt(k.num, 768, 300, 125, 170); txt(k.name.toUpperCase(), 256, 165, 58, 280); txt(k.num, 256, 365, 195, 220);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tc);
  }
  const LEG = [[.105, .5, .02], [.115, .1, -.02]], POSE = {
    base: { a: [[.262, 1.165, -.035], [.29, .93, .055], [-.262, 1.165, -.035], [-.29, .93, .055]], n: [1, 0, .15], l: LEG },
    recepcao: { a: [[.165, 1.21, .16], [.036, 1.04, .35], [-.165, 1.21, .16], [-.036, 1.04, .35]], n: [0, 1, .2], l: [[.17, .47, .2], [.19, .1, -.03]], drop: .12 },
    saque: { a: [[.36, 1.58, -.09], [.31, 1.83, -.03], [-.28, 1.3, .2], [-.2, 1.44, .4]], n: [0, 0, 1], l: [[.12, .5, .03], [.14, .1, -.02]], ball: 1 },
    bloqueio: { a: [[.225, 1.675, .03], [.165, 1.92, .075], [-.225, 1.675, .03], [-.165, 1.92, .075]], n: [0, 0, 1], l: [[.105, .52, .07], [.11, .12, -.08]], jump: .16 }
  }, HAIR = { raspado: 0, curto: 1, ondulado: 2, black: 3, coque: 4, rabo: 5 };
  let yaw = -.45, goal = null, drag = null, timer = 0, queued = false;
  function draw(fast) {
    const q = fast ? .6 : Math.min(1.5, devicePixelRatio || 1), w = Math.round(cv.clientWidth * q), h = Math.round(cv.clientHeight * q);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } gl.viewport(0, 0, w, h);
    const P = POSE[k.pose], bust = k.view === "busto", T = +k.tall, up = P.pose === "x" ? 0 : (P.jump || 0);
    gl.uniform2f(u.R ??= gl.getUniformLocation(pr, "R"), w, h);
    f1("yaw", yaw); f1("T", T); f1("B", +k.build); f1("drop", P.drop || 0); f1("jump", up); f1("manga", k.look === "manga" ? 1 : 0); f1("hair", HAIR[k.hair] ?? 1); f1("hasBall", P.ball || 0);
    f1("cy", bust ? (1.6 - (P.drop || 0)) * T + up : k.pose === "bloqueio" ? 1.17 * T : k.pose === "saque" ? 1.03 * T : .95 * T); f1("zoom", bust ? .4 : k.pose === "bloqueio" ? 1.27 * T : 1.12 * T);
    ["E1", "W1", "E2", "W2"].forEach((n, i) => f3(n, P.a[i])); f3("K", P.l[0]); f3("A", P.l[1]); f3("PN", P.n);
    f3("cS", lin(k.shirt)); f3("cT", lin(k.trim)); f3("cP", lin(k.shorts)); f3("cO", lin(k.shoes)); f3("cH", lin(k.hairc)); f3("cK", lin(k.skin));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  // Rascunho rápido durante o movimento, imagem nítida ao parar
  const move = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; draw(true); }); } clearTimeout(timer); timer = setTimeout(() => draw(false), 160); };
  const save = () => { paint(); move(); try { localStorage.setItem("atleta", JSON.stringify(k)); $("#saved").textContent = "Atleta salvo neste navegador."; } catch {} };
  form.addEventListener("input", e => { const n = e.target.name; if (n === "profile") { Object.assign(k, PROFILES[e.target.value]); fill(); return save(); } if (n === "num") e.target.value = e.target.value.replace(/\D/g, ""); k[n] = e.target.value; save(); });
  cv.onpointerdown = e => { drag = e.clientX; goal = null; cv.setPointerCapture(e.pointerId); }; cv.onpointermove = e => { if (drag !== null) { yaw -= (e.clientX - drag) * .01; drag = e.clientX; move(); } }; cv.onpointerup = cv.onpointercancel = () => drag = null;
  let isBack = false; const spin = () => { if (goal === null) return; yaw += (goal - yaw) * .2; if (Math.abs(goal - yaw) < .01) { yaw = goal; goal = null; } move(); requestAnimationFrame(spin); };
  $("#back").onclick = () => { isBack = !isBack; goal = isBack ? Math.PI : -.35; $("#back").textContent = isBack ? "Ver frente" : "Ver costas"; spin(); };
  $("#png").onclick = () => { draw(false); const a = document.createElement("a"); a.href = cv.toDataURL("image/png"); a.download = "meu-atleta.png"; a.click(); };
  addEventListener("resize", move); paint(); draw(false); document.fonts?.load('800 40px "Barlow Condensed"').then(() => { paint(); draw(false); });
}
