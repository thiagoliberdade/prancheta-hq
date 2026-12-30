(() => { // na página do atleta monta o editor; nas outras só oferece window.foto()
const $ = s => document.querySelector(s), form = $("#kit"), cv = $("#view") || document.createElement("canvas");
let k = { name: "SEU NOME", num: "7", shirt: "#1f6f5c", trim: "#ffd35c", shorts: "#1b2b34", shoes: "#f4f1e8", pat: "faixa", pose: "recepcao", hair: "mechas", hairc: "#24212b", skin: "#eebd9c", tall: "1", build: "1", look: "figura", view: "corpo" };
if (form) try { Object.assign(k, JSON.parse(localStorage.getItem("atleta-v3")) || {}); } catch {}
// Perfis originais, definidos pela função em quadra
const PROFILES = {
  defesa: { tall: "0.93", build: "0.94", pose: "recepcao", hair: "curto" }, armacao: { tall: "1", build: "0.95", pose: "base", hair: "ondulado" },
  ataque: { tall: "1.03", build: "1.14", pose: "saque", hair: "raspado" }, bloqueio: { tall: "1.09", build: "1.04", pose: "bloqueio", hair: "black" }
};
const fill = () => { for (const n in k) if (form.elements[n]) form.elements[n].value = k[n]; };
if (form) fill();
const FS = `precision highp float;
uniform vec2 R;uniform float fig,studio,yaw,T,B,drop,jump,manga,cy,zoom,hair,hasBall;uniform vec3 E1,W1,E2,W2,K,A,PN,BP,cS,cT,cP,cO,cH,cK;uniform sampler2D tx;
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
 float nk=cap(p,vec3(0,1.44,-.022),vec3(0,1.66,-.02),.05*B,.044);if(length(p-vec3(0,1.72,0))>.26)return nk;
 float d=ell(p-vec3(0,1.765,-.012),vec3(.078,.09,.095));
 d=sm(d,ell(p-vec3(0,1.703,.018),vec3(.06,.074,.068)),.05);d=sm(d,length(p-vec3(0,1.641,.05))-.019,.05);
 d=sm(d,ell(q-vec3(.036,1.7,.052),vec3(.022,.022,.022)),.045);
 d=-sm(-d,length(q-vec3(.035,1.732,.118))-.026,.03);
 d=sm(d,cap(p,vec3(0,1.725,.08),vec3(0,1.7025,.0935),.003,.0058),.016);
 d=sm(d,ell(p-vec3(0,1.6665,.076),vec3(.022,.011,.01)),.02);
 d=sm(d,ell(q-vec3(.083,1.715,-.008),vec3(.009,.027,.017)),.01);return sm(d,nk,.03);}
float lk(vec3 p,vec3 a,vec3 b,float r){return cap(p,a,b,r,.002);}
float mecha(vec3 p){vec3 q=p-vec3(0,1.775,-.018);
 float d=ell(q,vec3(.09,.101,.106));d=max(d,dot(p-vec3(0,1.815,.055),normalize(vec3(0,-.42,.9))));d=max(d,1.675-p.y);
 float k=.012; // franja longa jogada para um lado e pontas soltas na nuca
 d=sm(d,lk(p,vec3(.035,1.858,.035),vec3(-.052,1.772,.1),.027),k);d=sm(d,lk(p,vec3(.03,1.86,.03),vec3(-.018,1.768,.108),.025),k);
 d=sm(d,lk(p,vec3(.04,1.856,.03),vec3(.022,1.779,.107),.022),k);d=sm(d,lk(p,vec3(.045,1.85,.03),vec3(.06,1.762,.088),.024),k);
 d=sm(d,lk(p,vec3(-.03,1.852,.03),vec3(-.08,1.752,.066),.026),k);d=sm(d,lk(p,vec3(.06,1.835,.015),vec3(.089,1.722,.044),.022),k);
 d=sm(d,lk(p,vec3(-.07,1.815,.01),vec3(-.09,1.71,.036),.021),k);
 d=sm(d,lk(p,vec3(.05,1.72,-.085),vec3(.062,1.664,-.092),.028),k);d=sm(d,lk(p,vec3(-.05,1.72,-.085),vec3(-.058,1.666,-.094),.028),k);
 d=sm(d,lk(p,vec3(0,1.72,-.1),vec3(.006,1.658,-.106),.031),k);d=sm(d,lk(p,vec3(.02,1.86,-.03),vec3(-.05,1.886,-.085),.024),k);
 return d;}
float hr(vec3 p){if(length(p-vec3(0,1.76,0))>.34)return length(p-vec3(0,1.76,0))-.24;if(hair>5.5)return mecha(p)*.85;vec3 q=p-vec3(0,1.775,-.018);float a=atan(q.x,q.z),s=sin(a*46.+noise(p*38.)*7.+q.y*25.)*.0016,d;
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
vec3 hp(vec3 u){return (u-vec3(0,1.449,0))/1.22+vec3(0,1.56,0);}
vec2 mn(vec2 a,float d,float m){return d<a.x?vec2(d,m):a;}
vec2 body(vec3 p){vec3 l=vec3(abs(p.x),p.yz),u=p+vec3(0,drop,0),H=vec3(.09,.92-drop,0);
 vec3 S=vec3(.168*B,1.392,-.012),S2=vec3(-S.x,S.yz),q=u*vec3(1,1,1.42);
 float arms=min(arm(u,S,E1,W1,1.),arm(u,S2,E2,W2,-1.));
 float leg=sm(cap(l,H,K,.086*B,.054),cap(l,mix(H,K,.3)+vec3(.008,0,.016),mix(H,K,.7)+vec3(0,0,.012),.075*B,.055),.04);
 leg=sm(leg,sm(cap(l,K,A,.049,.031),cap(l,mix(K,A,.18)-vec3(0,0,.018),mix(K,A,.42)-vec3(0,0,.014),.049*B,.042),.03),.03);
 vec2 r=vec2(min(min(arms,leg),head(hp(u))*1.22),1.);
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
 r=mn(r,max(sh,-f.y+.004),7.);r=mn(r,hr(hp(u))*1.22,8.);
 if(hasBall>.5)r=mn(r,length(u-BP)-.108,10.);return r;}
vec2 map(vec3 p){vec2 r=body((p-vec3(0,jump,0))/T);r.x*=T;if(fig>.5){vec2 q=vec2(length(p.xz)-.6,abs(p.y+.055)-.043);r=mn(r,length(max(q,0.))+min(max(q.x,q.y),0.)-.012,11.);}return r;}
vec3 nrm(vec3 p,float h){vec2 e=vec2(1,-1)*h;return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
float shade(vec3 o,vec3 d){float r=1.,t=.03;for(int i=0;i<26;i++){float h=map(o+d*t).x;r=min(r,9.*h/t);t+=clamp(h,.018,.12);if(r<.01||t>1.8)break;}return clamp(r,0.,1.);}
void main(){
 vec2 s=(gl_FragCoord.xy*2.-R)/min(R.y,R.x*1.35);float c=cos(yaw),n=sin(yaw);
 float ti=fig*.17,ct=cos(ti),st=sin(ti);vec3 o=vec3(0,cy+6.*st,6.*ct),d=vec3(s*zoom,-6.);d=normalize(vec3(d.x,d.y*ct+d.z*st,d.z*ct-d.y*st));vec3 L=normalize(vec3(.55,.75,.62)),F=normalize(vec3(-.8,.35,-.5));
 mat3 Y=mat3(c,0,n,0,1,0,-n,0,c);o=Y*o;d=Y*d;L=Y*L;F=Y*F;
 float t=4.7,near=9.;vec2 h=vec2(1,0);bool ok=false;
 for(int i=0;i<110;i++){h=map(o+d*t);near=min(near,h.x);if(h.x<.0007){ok=true;break;}t+=h.x*.85;if(t>7.4)break;}
 vec2 px=gl_FragCoord.xy*(700./R.y);float dots=length(fract(mat2(.707,-.707,.707,.707)*px/6.)-.5);
 float an=atan(s.y,s.x),ray=step(.6,noise(vec3(an*26.,7.,1.)))*smoothstep(.55,1.2,length(s)+noise(vec3(an*50.,2.,5.))*.3);
 vec3 col=mix(mix(vec3(1.,.97,.9),pow(cT,vec3(.4545)),.35+.3*length(s)),pow(cS,vec3(.4545)),ray);float ft=-o.y/d.y;
 if(fig>.5)col=mix(vec3(.50,.63,.72),vec3(.84,.88,.93),smoothstep(-1.,1.,s.y))-.05*dot(s,s)*.5;
 if(studio>.5){float be=smoothstep(.75,.0,abs(s.x+.35-(1.-s.y)*.12))*smoothstep(-1.2,1.2,s.y);col=vec3(.045,.042,.047)+vec3(.17,.15,.14)*be*be;
  vec2 g=floor(s*26.),w=fract(s*26.)-.5;float z=hash(vec3(g,3.));col+=vec3(.5,.42,.35)*step(.93,z)*smoothstep(.09,.0,length(w-(vec2(hash(vec3(g,5.)),hash(vec3(g,8.)))-.5)*.7))*(.25+be);}
 if(manga>.5){float a=atan(s.y,s.x),ln=step(.62,noise(vec3(a*34.,3.,1.)))*smoothstep(.72,1.15,length(s)+noise(vec3(a*60.,1.,5.))*.3);col=vec3(1.-ln);}
 if(!ok&&fig<.5&&d.y<0.&&ft>0.){vec3 g=o+d*ft;float w=length(g.xz);if(w<1.1){float a=shade(g+vec3(0,.01,0),L);float con=1.-.35*smoothstep(.45,.0,w);
  if(manga>.5){if(a<.45&&w<.9)col=vec3(step(.33,dots));}else col=mix(col,(studio>.5?vec3(.30,.21,.14):vec3(.93,.70,.42))*(.4+.6*a)*con,smoothstep(1.1,.75,w));}}
 if(ok){vec3 p=o+d*t,N=nrm(p,.0011),V=-d,u=(p-vec3(0,jump,0))/T+vec3(0,drop,0);float m=h.y,sp=.12,gl=18.;vec3 b=cK;vec3 l=vec3(abs(u.x),u.yz);
  if(m<1.5){sp=.22;gl=26.;b*=.98+.04*noise(p*18.);if(u.y>1.53&&u.z>.03){u=hp(u);l=vec3(abs(u.x),u.yz);
    b=mix(b,b*vec3(1.05,.68,.62),smoothstep(.03,.0,length(l-vec3(.047,1.698,.07)))*.4);
    vec2 e=l.xy-vec2(.0345,1.7285);e.y-=e.x*.16;float up=.0088-e.x*e.x*26.-max(0.,-e.x-.006)*.35,lo=-.0068+e.x*e.x*20.;
    float in_=min(min(up-e.y,e.y-lo),.0175-abs(e.x)),aa=.0006;
    if(in_>-.004){vec3 w=vec3(.86,.84,.83)*(.62+.38*smoothstep(0.,.006,up-e.y));vec2 g=e-vec2(-.0005,.0008);float ir=length(g);
     w=mix(w,vec3(.10,.045,.022)*(1.+1.6*smoothstep(.002,-.007,g.y)),smoothstep(.0076+aa,.0076-aa,ir));w=mix(w,vec3(.012,.006,.005),smoothstep(.0036+aa,.0036-aa,ir)+.8*smoothstep(.0012,.0,abs(ir-.0074)));
     w=mix(w,vec3(1.3),smoothstep(.0021,.0014,length(vec2(u.x*sign(u.x)-.0345-.0028*sign(u.x),u.y-1.7325))));
     b=mix(b,w,smoothstep(-aa,aa,in_));}
    float ls=abs(e.y-up)-.0011-max(0.,e.x)*.055;b=mix(b,vec3(.018,.012,.012),smoothstep(aa,-aa,max(ls,abs(e.x)-.0185)));
    b=mix(b,b*.55,smoothstep(.0007,.0,max(abs(e.y-lo)-.0002,abs(e.x-.004)-.0115))*.7);
    float br=cap(vec3(l.xy,0),vec3(.0170,1.7500,0),vec3(.051,1.7530,0),.0026,.0009);b=mix(b,cH*.6+vec3(.01,.006,.004),smoothstep(aa,-aa,br));
    vec2 o2=vec2(u.x,u.y-1.6685-u.x*u.x*9.);float mo=max(-(o2.y+.0088*(1.-pow(abs(o2.x)/.0205,2.))),o2.y-.0012);mo=max(mo,abs(o2.x)-.0205);
    b=mix(b,b*vec3(.82,.5,.48),smoothstep(.0028,.0,mo)*.6);vec3 mc=o2.y>-.0022?vec3(.85,.83,.8):o2.y<-.0062?vec3(.42,.1,.09):vec3(.09,.015,.015);b=mix(b,mc,smoothstep(aa,-aa,mo));
    b=mix(b,b*vec3(.6,.42,.4),smoothstep(.0022,.0008,length(l.xy-vec2(.0048,1.6985)))*.6);}}
  else if(m<2.5){vec2 uv=vec2(N.z*c>-9.&&u.z>0.?.75+u.x*1.12:.25-u.x*1.12,(u.y-.93)/.59);b=pow(texture2D(tx,clamp(uv,0.,1.)).rgb,vec3(2.2));
    if(length((u-vec3(0,1.498,.012))*vec3(1,.9,1))<.079)b=cT;sp=.05;}
  else if(m<3.5){vec3 S=vec3(sign(u.x)*.168*B,1.392,-.012),E=u.x>0.?E1:E2;float a=dot(u-S,E-S)/dot(E-S,E-S);b=a>.52?cT:cS;sp=.05;}
  else if(m<4.5){b=abs(N.x)>.5&&abs(u.z)<.017?cT:cP;sp=.06;}
  else if(m<5.5){b=vec3(.025);sp=.08;}else if(m<6.5){b=vec3(.8)*(.9+.1*sin(u.y*500.));sp=.02;}
  else if(m<7.5){b=u.y-drop<.026?vec3(.75):cO;if(abs(u.z-.03-(u.y-drop)*.35)<.009&&u.y-drop>.03)b=cT;sp=.25;gl=40.;}
  else if(m<8.5){u=hp(u);b=cH*(hair>5.5?.95+.25*smoothstep(1.72,1.86,u.y):.65+.6*noise(vec3(atan(u.x,u.z+.02)*26.,u.y*9.,2.)));sp=.35;gl=22.;if(hair<.5)b=mix(cK,cH,.72);}
  else if(m>10.5){if(p.y>-.004){float row=floor(p.z/.1),x=p.x+row*.17,g=min(abs(fract(p.z/.1)-.5),9.);g=min(.5-g,(.5-abs(fract(x/.42)-.5))*4.2);
    b=vec3(.50,.25,.10)*(.8+.35*hash(vec3(row,floor(x/.42),2.)))*(.88+.24*noise(vec3(p.x*9.,p.z*70.,row)))*mix(.4,1.,smoothstep(.0,.05,g));}else b=vec3(.085,.05,.035)*(.8+.4*noise(vec3(atan(p.x,p.z)*30.,p.y*4.,1.)));sp=.25;gl=30.;}
  else{vec3 q=normalize(u-BP);float f=fract(atan(q.y,q.x+.0001)/6.2832*3.+q.z*.55);b=f<.36?vec3(.88,.86,.82):f<.68?cT:cS;if(min(min(f,abs(f-.36)),abs(f-.68))<.012)b*=.45;sp=.2;gl=30.;}
  float sh=shade(p+N*.006,L),df=max(dot(N,L),0.),ao=1.;for(int i=1;i<5;i++){float a=float(i)*.022;ao-=(a-map(p+N*a).x)*(1.9-float(i)*.25);}ao=clamp(ao,m<1.5?.74:.25,1.);
  float fr=pow(1.-max(dot(N,V),0.),3.),sk=m<1.5?1.:0.;vec3 H=normalize(L+V);
  vec3 wrap=mix(vec3(df),smoothstep(vec3(-.32,-.12,-.06),vec3(1.),vec3(dot(N,L))),sk);
  vec3 C=b*(wrap*mix(sh,1.,sk>.5&&u.y>1.55?.8:.1)*mix(vec3(2.35,2.2,2.),vec3(1.75,1.68,1.66),max(studio,fig))+ao*mix(vec3(.3,.25,.25),vec3(.5,.55,.63),N.y*.5+.5)+max(dot(N,F),0.)*mix(vec3(.35,.42,.5),vec3(1.5,.62,.55),studio)*ao);
  C+=sp*pow(max(dot(N,H),0.),gl)*sh*.7+fr*.12*ao*(sp+.3);C=C/(1.+C*.28);col=pow(C,vec3(.4545));
  if(manga>.5){float tn=dot(pow(b,vec3(.4545)),vec3(.3,.59,.11)),li=df*sh;float v=tn*(.52+.62*smoothstep(.12,.3,li));
   float ink=v<.27?0.:v<.62?step(.62-v+.06,dots):1.;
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
    recepcao: { a: [[.165, 1.21, .16], [.036, 1.04, .35], [-.165, 1.21, .16], [-.036, 1.04, .35]], n: [0, 1, .2], l: [[.225, .47, .19], [.3, .1, -.03]], drop: .15, ball: [0, 1.25, .37] },
    saque: { a: [[.36, 1.58, -.09], [.31, 1.83, -.03], [-.28, 1.3, .2], [-.2, 1.44, .4]], n: [0, 0, 1], l: [[.12, .5, .03], [.14, .1, -.02]], ball: [-.2, 1.665, .47] },
    bola: { a: [[.25, 1.15, .02], [.168, 1.15, .235], [-.25, 1.15, .02], [-.168, 1.15, .235]], n: [1, 0, 0], l: LEG, ball: [0, 1.165, .345] },
    bloqueio: { a: [[.225, 1.675, .03], [.165, 1.92, .075], [-.225, 1.675, .03], [-.165, 1.92, .075]], n: [0, 0, 1], l: [[.105, .52, .07], [.11, .12, -.08]], jump: .16 }
  }, HAIR = { raspado: 0, curto: 1, ondulado: 2, black: 3, coque: 4, rabo: 5, mechas: 6 };
  let yaw = -.45, goal = null, drag = null, timer = 0, queued = false;
  function draw(fast) {
    const q = fast ? .6 : Math.min(1.5, devicePixelRatio || 1), w = form ? Math.round(cv.clientWidth * q) : cv.width, h = form ? Math.round(cv.clientHeight * q) : cv.height;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } gl.viewport(0, 0, w, h);
    const P = POSE[k.pose], bust = k.view === "busto", half = k.view === "meio", T = +k.tall, up = P.pose === "x" ? 0 : (P.jump || 0);
    gl.uniform2f(u.R ??= gl.getUniformLocation(pr, "R"), w, h);
    f1("yaw", yaw); f1("T", T); f1("B", +k.build); f1("drop", P.drop || 0); f1("jump", up); f1("manga", k.look === "manga" ? 1 : 0); f1("hair", HAIR[k.hair] ?? 1); f1("hasBall", P.ball ? 1 : 0); f3("BP", P.ball || [0, 0, 0]); f1("fig", k.look === "figura" ? 1 : 0); f1("studio", k.look === "estudio" ? 1 : 0);
    f1("cy", half ? (1.4 - (P.drop || 0)) * T + up : bust ? (1.65 - (P.drop || 0)) * T + up : k.look === "figura" ? (k.pose === "recepcao" ? .74 : k.pose === "bloqueio" ? 1.06 : .9) * T : k.pose === "bloqueio" ? 1.17 * T : k.pose === "saque" ? 1.03 * T : .95 * T); f1("zoom", half ? .52 : bust ? .3 : k.look === "figura" ? (k.pose === "recepcao" ? .93 : k.pose === "bloqueio" ? 1.33 : 1.2) * T * (h / w < 1.45 ? 1.13 : 1) : k.pose === "bloqueio" ? 1.27 * T : 1.12 * T);
    ["E1", "W1", "E2", "W2"].forEach((n, i) => f3(n, P.a[i])); f3("K", P.l[0]); f3("A", P.l[1]); f3("PN", P.n);
    f3("cS", lin(k.shirt)); f3("cT", lin(k.trim)); f3("cP", lin(k.shorts)); f3("cO", lin(k.shoes)); f3("cH", lin(k.hairc)); f3("cK", lin(k.skin));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  if (!form) { const base = k; window.foto = (o, w, h) => { k = { ...base, ...o }; cv.width = w; cv.height = h; yaw = o.yaw ?? -.45; paint(); draw(false); return cv.toDataURL("image/jpeg", .9); }; return; }
  // Rascunho rápido durante o movimento, imagem nítida ao parar
  const move = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; draw(true); }); } clearTimeout(timer); timer = setTimeout(() => draw(false), 160); };
  const save = () => { paint(); move(); try { localStorage.setItem("atleta-v3", JSON.stringify(k)); $("#saved").textContent = "Atleta salvo neste navegador."; } catch {} };
  form.addEventListener("input", e => { const n = e.target.name; if (n === "profile") { Object.assign(k, PROFILES[e.target.value]); fill(); return save(); } if (n === "num") e.target.value = e.target.value.replace(/\D/g, ""); k[n] = e.target.value; save(); });
  cv.onpointerdown = e => { drag = e.clientX; goal = null; cv.setPointerCapture(e.pointerId); }; cv.onpointermove = e => { if (drag !== null) { yaw -= (e.clientX - drag) * .01; drag = e.clientX; move(); } }; cv.onpointerup = cv.onpointercancel = () => drag = null;
  let isBack = false; const spin = () => { if (goal === null) return; yaw += (goal - yaw) * .2; if (Math.abs(goal - yaw) < .01) { yaw = goal; goal = null; } move(); requestAnimationFrame(spin); };
  $("#back").onclick = () => { isBack = !isBack; goal = isBack ? Math.PI : -.35; $("#back").textContent = isBack ? "Ver frente" : "Ver costas"; spin(); };
  $("#png").onclick = () => { draw(false); const a = document.createElement("a"); a.href = cv.toDataURL("image/png"); a.download = "meu-atleta.png"; a.click(); };
  addEventListener("resize", move); paint(); draw(false); document.fonts?.load('800 40px "Barlow Condensed"').then(() => { paint(); draw(false); });
}
})();
