(()=>{
const $=s=>document.querySelector(s),T=THREE,inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lerp=(a,b,t)=>a+(b-a)*t;

/* ---------- data ---------- */
const CATS=[['Almonds','Kashmir','High-oil Mamra & California badam','p1'],['Cashews','Goa','Creamy whole W180 & roasted kaju','p5'],['Pistachios','Rafsanjan','Sea-salted & raw emerald kernels','p6'],['Walnuts','Anantnag','Snow-white light-amber halves','p7'],['Dates & Figs','Jordan Valley','Caramel-soft Medjool & anjeer','p8'],['Seeds & Fruits','Malwa','Roasted 4-seed mix & raisins','p9']];
const PRODS=[
{id:'alm',n:'Kashmiri Mamra Almonds',t:'PAMPORE, KASHMIR · RAW & UNPOLISHED',p:649,o:765,b:'15% Off · Flagship Harvest',i:'p1',r:'★ 4.9 (124)',d:'Naturally sweet, high-oil heirloom kernels harvested from rain-fed Kashmiri orchards — prized for morning soaking and daily family nutrition.'},
{id:'cas',n:'Goan Whole W180 Cashews',t:'Cashews · W180 King',p:529,o:599,b:'Best Seller',i:'p5'},
{id:'pis',n:'Roasted Salted Pistachios',t:'Pistachios · Sea Salt',p:579,i:'p6'},
{id:'wal',n:'Kashmir Walnut Kernels',t:'Walnuts · No-Shell Halves',p:495,o:560,b:'12% Off',i:'p7'}];
const SIZES={'250g':1,'500g':1.85,'1kg':3.5};
const PACKS=[{n:'Kraft keepsake box',d:'Ribbon & printed note',p:200,c:0xb88a5a},{n:'Signature forest hamper',d:'Woven tray & gold seal',p:350,c:0x244f37}];
const JARS=[{n:'Mamra almonds',p:420,c:0x8a5a36},{n:'Goan W180 cashews',p:360,c:0xe9d9b0},{n:'Roasted pistachios',p:390,c:0x8aa04a},{n:'Medjool dates',p:310,c:0x4a2415}];

/* ---------- render lists ---------- */
$('#cats').innerHTML=CATS.map(c=>`<a class="card tilt" href="#best"><img src="images/${c[3]}.jpg" alt="${c[0]}" loading="lazy"><div><small>${c[1]}</small><h3>${c[0]}</h3><small>${c[2]}</small></div></a>`).join('');
$('#prods').innerHTML=PRODS.map((p,k)=>`<article class="card tilt ${k?'mini':'feat'}" data-id="${p.id}">${p.b?`<span class="badge">${p.b}</span>`:''}<button class="heart" aria-label="Save"><svg class="ic"><use href="#i-heart"/></svg></button><div class="im"><img src="images/${p.i}.jpg" alt="${p.n}" loading="lazy"></div><div class="bd"><div class="meta"><span>${p.t}</span>${p.r?`<span class="rate">${p.r}</span>`:''}</div><h3>${p.n}</h3>${p.d?`<p class="ds">${p.d}</p>`:''}<div class="sizes">${Object.keys(SIZES).map((z,j)=>`<button class="${j?'':'on'}" data-s="${z}">${z}</button>`).join('')}</div><div class="pf"><div class="price"><span class="pv"></span><s class="po"></s>${k?'':'<em>In Stock</em>'}</div><button class="btn add">${k?'Add':'Add to Cart'}</button></div></div></article>`).join('');
const size={};PRODS.forEach(p=>size[p.id]='250g');
const pr=(p,s)=>Math.round(p*SIZES[s]/5)*5;
function paint(){document.querySelectorAll('#prods .card').forEach(el=>{const p=PRODS.find(x=>x.id==el.dataset.id),s=size[p.id];el.querySelector('.pv').textContent=inr(pr(p.p,s));el.querySelector('.po').textContent=p.o?inr(pr(p.o,s)):''})}paint();
$('#prods').addEventListener('click',e=>{const el=e.target.closest('.card');if(!el)return;const p=PRODS.find(x=>x.id==el.dataset.id);
 if(e.target.dataset.s){size[p.id]=e.target.dataset.s;el.querySelectorAll('.sizes button').forEach(b=>b.classList.toggle('on',b==e.target));paint()}
 if(e.target.classList.contains('add')){addCart({k:p.id+size[p.id],n:p.n,s:size[p.id],p:pr(p.p,size[p.id]),i:p.i});const b=e.target,l=b.dataset.l||b.textContent;b.dataset.l=l;b.textContent='Added ✓';setTimeout(()=>b.textContent=l,1300)}});

/* ---------- cart ---------- */
let cart=[];try{cart=JSON.parse(localStorage.getItem('satva')||'[]')}catch(e){}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2200)}
function addCart(it){const f=cart.find(c=>c.k==it.k);f?f.q++:cart.push({...it,q:1});drawCart();toast(it.n+' added to your bag')}
function drawCart(){try{localStorage.setItem('satva',JSON.stringify(cart))}catch(e){}
 const n=cart.reduce((a,c)=>a+c.q,0),sub=cart.reduce((a,c)=>a+c.q*c.p,0);document.querySelectorAll('.bn').forEach(x=>{x.textContent=n;x.animate([{transform:'scale(1.6)'},{transform:'none'}],260)});
 $('#items').innerHTML=cart.length?cart.map((c,x)=>`<div class="it"><img src="images/${c.i}.jpg" alt=""><div>${c.n}<small>${c.s} · ${c.q} × ${inr(c.p)}</small></div><button data-x="${x}">Remove</button></div>`).join(''):'<p style="padding:20px 0;color:#736b62">Your bag is empty. Pick a harvest to get started.</p>';
 $('#sub').textContent=inr(sub);$('#ship').textContent=sub>=999?'You’ve unlocked free shipping.':`Add ${inr(999-sub)} more for free shipping.`}
$('#items').addEventListener('click',e=>{if(e.target.dataset.x!=null){cart.splice(+e.target.dataset.x,1);drawCart()}});
const dr=o=>{$('#drawer').classList.toggle('open',o);$('#scrim').classList.toggle('on',o)};
document.querySelectorAll('.bagbtn').forEach(b=>b.onclick=()=>dr(true));$('#dClose').onclick=$('#scrim').onclick=()=>dr(false);
$('#checkout').onclick=()=>toast(cart.length?'Checkout connects to your payment backend':'Add something to your bag first');
$('#nf').onsubmit=e=>{e.preventDefault();e.target.reset();toast('Thanks — you’re on the list')};
$('#burger').onclick=()=>$('#menu').classList.toggle('open');
$('#menu').onclick=e=>{if(e.target.tagName=='A')$('#menu').classList.remove('open')};
drawCart();

/* ---------- 3D helpers ---------- */
const mat=(c,r=.6,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
function mkScene(canvas,fov,z){const r=new T.WebGLRenderer({canvas,antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));
 const s=new T.Scene(),c=new T.PerspectiveCamera(fov,1,.1,100);c.position.z=z;
 s.add(new T.HemisphereLight(0xfff4e0,0x3b2a1a,1.1));const d=new T.DirectionalLight(0xffe2b8,2.2);d.position.set(3,4,5);s.add(d);const f=new T.PointLight(0x9fd08a,1.2,20);f.position.set(-4,-1,3);s.add(f);
 const fit=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;r.setSize(w,h,false);c.aspect=w/h;c.updateProjectionMatrix()};new ResizeObserver(fit).observe(canvas);fit();
 return{r,s,c,vis:true}}
/* ---------- procedural nut factory (smooth, textured, high-poly) ---------- */
const hash3=(x,y,z)=>{const n=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return n-Math.floor(n)};
function vnoise(x,y,z){const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z),xf=x-xi,yf=y-yi,zf=z-zi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),w=zf*zf*(3-2*zf),l=(a,b,t)=>a+(b-a)*t;
 return l(l(l(hash3(xi,yi,zi),hash3(xi+1,yi,zi),u),l(hash3(xi,yi+1,zi),hash3(xi+1,yi+1,zi),u),v),l(l(hash3(xi,yi,zi+1),hash3(xi+1,yi,zi+1),u),l(hash3(xi,yi+1,zi+1),hash3(xi+1,yi+1,zi+1),u),v),w)}
const fbm=(x,y,z)=>vnoise(x,y,z)*.58+vnoise(x*2.1,y*2.1,z*2.1)*.29+vnoise(x*4.3,y*4.3,z*4.3)*.13;
const sstep=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
/* smooth normals across UV seams / poles by averaging normals of coincident vertices */
function smooth(g){g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal,m=new Map(),key=i=>Math.round(p.getX(i)*2e3)+','+Math.round(p.getY(i)*2e3)+','+Math.round(p.getZ(i)*2e3);
 for(let i=0;i<p.count;i++){const k=key(i);let a=m.get(k);if(!a)m.set(k,a=[0,0,0]);a[0]+=n.getX(i);a[1]+=n.getY(i);a[2]+=n.getZ(i)}
 for(let i=0;i<p.count;i++){const a=m.get(key(i)),l=Math.hypot(a[0],a[1],a[2])||1;n.setXYZ(i,a[0]/l,a[1]/l,a[2]/l)}return g}
/* seamless canvas texture: u wraps around a cylinder, v runs along the length */
function ctex(fn,w=192,h=192,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),im=x.createImageData(w,h);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const th=i/w*Math.PI*2,r=fn(Math.cos(th),Math.sin(th),j/h),o=(j*w+i)*4;im.data[o]=r[0];im.data[o+1]=r[1];im.data[o+2]=r[2];im.data[o+3]=255}
 x.putImageData(im,0,0);const t=new T.CanvasTexture(c);t.wrapS=T.RepeatWrapping;t.wrapT=T.RepeatWrapping;t.anisotropy=4;if(srgb)t.colorSpace=T.SRGBColorSpace;return t}
const rgb=(c,k)=>[Math.min(255,c[0]*k),Math.min(255,c[1]*k),Math.min(255,c[2]*k)];
const grey=v=>{v=Math.max(0,Math.min(255,v*255));return[v,v,v]};

const NUT={};
function buildNuts(){
 /* textures */
 const T_al=ctex((c,s,v)=>{const g=vnoise(c*7+3,s*7,v*2.2),f=fbm(c*2,s*2,v*5);return rgb([150,92,56],.72+.5*g*.6+.3*f)});
 const B_al=ctex((c,s,v)=>grey(vnoise(c*9+3,s*9,v*2.2)*.8+fbm(c*3,s*3,v*7)*.2));
 const T_wa=ctex((c,s,v)=>{const f=fbm(c*3.2,s*3.2,v*6),g=vnoise(c*8,s*8,v*16);return rgb([168,120,76],.55+.7*f*.7+.25*g)});
 const B_wa=ctex((c,s,v)=>grey(fbm(c*4,s*4,v*9)));
 const T_da=ctex((c,s,v)=>{const g=vnoise(c*4,s*4,v*18),f=fbm(c*2,s*2,v*5);return rgb([96,44,24],.6+.5*g*.55+.5*f*.4)});
 const B_da=ctex((c,s,v)=>grey(vnoise(c*3.5+9,s*3.5,v*20)*.75+fbm(c*6,s*6,v*10)*.25));
 const T_ca=ctex((c,s,v)=>rgb([240,222,176],.88+.2*fbm(c*3,s*3,v*3)));
 const B_ca=ctex((c,s,v)=>grey(fbm(c*5,s*5,v*5)));
 const T_pk=ctex((c,s,v)=>rgb([150,190,70],.78+.4*fbm(c*3,s*3,v*4)));
 const T_ps=ctex((c,s,v)=>{const g=vnoise(c*8,s*8,v*2),f=fbm(c*2,s*2,v*4);return rgb([232,208,160],.78+.28*g+.18*f)});
 const B_ps=ctex((c,s,v)=>grey(vnoise(c*8,s*8,v*2)),192,192,false);

 const std=(col,map,bump,bs,rough,extra)=>new T.MeshStandardMaterial(Object.assign({color:col,map,bumpMap:bump,bumpScale:bs,roughness:rough,metalness:0,envMapIntensity:1},extra));
 const M={
  almond:std(0xffffff,T_al,B_al,2.2,.58),
  walnut:std(0xffffff,T_wa,B_wa,3.2,.72),
  date:new T.MeshPhysicalMaterial({color:0xffffff,map:T_da,bumpMap:B_da,bumpScale:2.6,roughness:.34,clearcoat:.55,clearcoatRoughness:.35,envMapIntensity:1.15}),
  cashew:new T.MeshPhysicalMaterial({color:0xffffff,map:T_ca,bumpMap:B_ca,bumpScale:.7,roughness:.46,clearcoat:.25,clearcoatRoughness:.5,sheen:.6,sheenColor:new T.Color(0xfff2cf),envMapIntensity:1}),
  kernel:new T.MeshPhysicalMaterial({color:0xffffff,map:T_pk,roughness:.42,clearcoat:.3,envMapIntensity:1}),
  shell:std(0xffffff,T_ps,B_ps,1.6,.62,{side:T.DoubleSide})};
 NUT.M=M;

 /* almonds: teardrop, flattened, slightly bent */
 NUT.almond=[0,1].map(sd=>{const g=new T.SphereGeometry(1,56,44),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),tip=sstep(-.1,1,y),k=1-.62*Math.pow(tip,1.25),nz=1+.035*(fbm(x*2+sd*7,y*2,z*2)-.5)*4;
   p.setXYZ(i,x*.66*k*nz+.07*y*y,y*1.12,z*.44*k*(1-.12*Math.max(0,-y))*nz)}
  return smooth(g)});
 /* walnuts: ridged, wrinkled shell with a suture groove */
 NUT.walnut=[0,1].map(sd=>{const g=new T.SphereGeometry(1,72,56),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=fbm(x*1.7+sd*5,y*1.7,z*1.7+sd*3),r=1+.2*(f-.5)-.06*Math.exp(-Math.pow(x/.1,2))+.09*(1-Math.abs(2*vnoise(x*3.2+sd,y*3.2,z*3.2)-1))-.05;
   p.setXYZ(i,x*r*.97,y*r*.93,z*r*.82)}
  return smooth(g)});
 /* dates: long, soft, wrinkled */
 NUT.date=[0,1].map(sd=>{const g=new T.SphereGeometry(1,56,44),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),w=vnoise(x*2.5+sd*4,y*8,z*2.5)*.05+fbm(x*1.5,y*1.5,z*1.5+sd)*.09,k=1+w;
   p.setXYZ(i,x*.58*k+.1*y*y*(sd?-1:1)*.4,y*1.5*(1+.04*w),z*.5*k)}
  return smooth(g)});
 /* cashew: tapered, curved kidney built from a custom tube */
 NUT.cashew=(()=>{const N=90,R=22,pos=[],uv=[],idx=[];
  for(let i=0;i<=N;i++){const u=i/N,a=-1.55+u*3.1,cx=Math.sin(a)*.85,cy=-Math.cos(a)*.85+.35,rad=.34*Math.pow(Math.sin(Math.PI*Math.pow(u,.92)),.55)*(1.22-.55*u);
   const nx=Math.sin(a),ny=-Math.cos(a);
   for(let j=0;j<=R;j++){const t=j/R*Math.PI*2,ct=Math.cos(t),st=Math.sin(t),belly=ct>0?1.12:.82;
    pos.push(cx+nx*ct*rad*belly,cy+ny*ct*rad*belly,st*rad*.86);uv.push(j/R,u)}}
  for(let i=0;i<N;i++)for(let j=0;j<R;j++){const a=i*(R+1)+j,b=a+R+1;idx.push(a,b,a+1,b,b+1,a+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);smooth(g);g.center();return[g]})();
 /* pistachio parts */
 NUT.pk=new T.SphereGeometry(1,40,32);NUT.sh=new T.SphereGeometry(1,44,32,0,Math.PI);
 NUT.pka=smooth(NUT.pk);NUT.sha=smooth(NUT.sh);
}
function pistachio(open){const g=new T.Group(),kern=new T.Mesh(NUT.pk,NUT.M.kernel.clone());kern.scale.set(.46,.8,.4);g.add(kern);
 [0,1].forEach(i=>{const piv=new T.Group();piv.position.y=-.8;const m=new T.Mesh(NUT.sh,NUT.M.shell.clone());m.scale.set(.6,.94,.52);m.position.y=.8;if(i)m.rotation.y=Math.PI;piv.add(m);piv.rotation.x=(i?-1:1)*open;g.add(piv)});return g}
function pista(open){const g=new T.Group(),kern=new T.Mesh(new T.SphereGeometry(1,28,28),mat(0x9bc24a,.45));kern.scale.set(.46,.78,.4);g.add(kern);
 const halves=[0,1].map(i=>{const piv=new T.Group();piv.position.y=-.8;const m=new T.Mesh(new T.SphereGeometry(1,28,28,0,Math.PI),new T.MeshStandardMaterial({color:0xe3c79b,roughness:.7,side:T.DoubleSide}));
  m.scale.set(.58,.92,.5);m.position.y=.8;if(i)m.rotation.y=Math.PI;piv.add(m);g.add(piv);return piv});
 g.setOpen=o=>{halves[0].rotation.x=o*.62;halves[1].rotation.x=-o*.62;kern.position.y=o*.05};g.setOpen(open);return g}

/* ---------- preloader ---------- */
const P=mkScene($('#preC'),35,6.5),pp=pista(0);pp.scale.setScalar(1.6);P.s.add(pp);
let prog=0,loaded=false,opened=0,doneAt=0;
addEventListener('load',()=>loaded=true);setTimeout(()=>loaded=true,6000);
const t0=performance.now();
function preLoop(now){if(!$('#pre')||$('#pre').classList.contains('done'))return;
 const t=(now-t0)/1000;prog=Math.min(prog+(loaded?.04:.006),loaded?1:.88);$('#preBar').style.width=prog*100+'%';
 opened=lerp(opened,prog>.2?Math.min(1,(prog-.2)/.75):0,.06);pp.setOpen(opened);pp.rotation.y=Math.sin(t*.9)*.3;pp.position.y=Math.sin(t*1.6)*.06-.1;
 P.r.render(P.s,P.c);
 if(prog>=1&&opened>.97&&!doneAt)doneAt=now;
 if(doneAt&&now-doneAt>500){$('#pre').classList.add('done');document.body.classList.remove('loading');dispatchEvent(new Event('satva-ready'));setTimeout(()=>{P.r.dispose();$('#pre').remove()},1000);return}
 requestAnimationFrame(preLoop)}
requestAnimationFrame(preLoop);

/* ---------- hero scene: floating harvest ---------- */
const HC=$('#heroC'),clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const mouse={x:0,y:0,sx:0,sy:0},ptr={x:9,y:9,on:false,cx:0,cy:0};
const eob=(x,k=1.6)=>{x=clamp(x);const c=k+1;return 1+c*Math.pow(x-1,3)+k*Math.pow(x-1,2)};
const H=(()=>{
 const r=new T.WebGLRenderer({canvas:HC,antialias:true,alpha:true,powerPreference:'high-performance'});
 r.setPixelRatio(Math.min(devicePixelRatio,matchMedia('(max-width:760px)').matches?1.75:2));
 r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.08;
 const s=new T.Scene(),c=new T.PerspectiveCamera(30,1,.1,100),CZ=14;c.position.set(0,0,CZ);
 s.fog=new T.Fog(0xefe6d3,13.5,27);
 /* studio environment: warm gradient dome + soft boxes, baked to a PMREM for glossy reflections */
 const env=new T.Scene(),cv=document.createElement('canvas');cv.width=8;cv.height=256;const x=cv.getContext('2d'),gr=x.createLinearGradient(0,0,0,256);
 gr.addColorStop(0,'#fff6e4');gr.addColorStop(.5,'#c9b393');gr.addColorStop(1,'#5a4330');x.fillStyle=gr;x.fillRect(0,0,8,256);
 const dome=new T.Mesh(new T.SphereGeometry(20,32,16),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),side:T.BackSide}));dome.material.map.colorSpace=T.SRGBColorSpace;env.add(dome);
 const box=(w,h,px,py,pz,k)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(k,k*.95,k*.85),side:T.DoubleSide}));m.position.set(px,py,pz);m.lookAt(0,0,0);env.add(m)};
 box(14,9,8,10,10,9);box(6,12,-14,2,6,4);box(16,3,0,-4,-14,3.2);
 const pm=new T.PMREMGenerator(r);s.environment=pm.fromScene(env,.03).texture;pm.dispose();
 const key=new T.DirectionalLight(0xffe6c2,2.6);key.position.set(4,7,8);s.add(key);
 const rim=new T.DirectionalLight(0xb9e0a0,1.4);rim.position.set(-7,2,-5);s.add(rim);
 s.add(new T.HemisphereLight(0xfff1dc,0x5a4330,.55));
 const o={r,s,c,CZ,vis:true,aspect:1,hh:Math.tan(15*Math.PI/180),compact:false};
 const fit=()=>{const w=HC.clientWidth,h=HC.clientHeight;if(!w||!h)return;r.setSize(w,h,false);o.aspect=w/h;c.aspect=o.aspect;c.updateProjectionMatrix();o.compact=w<520};
 new ResizeObserver(fit).observe(HC);fit();return o})();

buildNuts();
/* soft contact shadow sprite */
const shTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(48,30,16,.55)');g.addColorStop(.5,'rgba(48,30,16,.22)');g.addColorStop(1,'rgba(48,30,16,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
/* slots: kind, screen x, screen y (−1..1 of canvas), depth z, size, shows on phones */
const SLOTS=[
 ['cashew',-.80,.74,1.8,1.35,1],['walnut',-.06,.84,1.2,1.12,1],['almond',.50,.86,.2,1.0,0],['date',.85,.56,1.4,1.1,1],
 ['almond',.88,-.06,2.4,1.25,1],['pistachio',.76,-.72,2.2,1.25,1],['walnut',.34,-.9,.6,1.0,0],['pistachio',-.84,.02,.8,1.1,1],
 ['almond',-.86,-.42,2.0,1.05,0],['date',.14,-.62,-3.0,.62,0],['cashew',.64,.6,-2.8,.8,0],['walnut',-.5,.5,-3.2,.7,1],
 ['almond',.38,-.24,-3.4,.66,1],['date',-.56,-.1,-3.6,.6,0]];
const BASE={almond:.46,walnut:.5,date:.34,cashew:.56,pistachio:.5};
const nuts=SLOTS.map((sl,i)=>{const kind=sl[0],V=NUT[kind],mesh=kind=='pistachio'?pistachio(.55):new T.Mesh(V[(i*7)%V.length],NUT.M[kind].clone());
 if(mesh.material){const k=.92+Math.random()*.16;mesh.material.color.setRGB(k,k*(.97+Math.random()*.06),k)}
 const sh=new T.Sprite(new T.SpriteMaterial({map:shTex,transparent:true,depthWrite:false,fog:false,opacity:0}));sh.renderOrder=-1;
 H.s.add(mesh,sh);
 return{mesh,sh,kind,fx:sl[1],fy:sl[2],z:sl[3],size:sl[4],m:sl[5],sc:BASE[kind]*sl[4],
  w:new T.Vector3((Math.random()-.5)*.9,(Math.random()-.5)*1.1,(Math.random()-.5)*.8),spin:new T.Vector3(),
  ph:Math.random()*6.28,amp:.1+Math.random()*.14,fs:.5+Math.random()*.5,d:new T.Vector2(),v:new T.Vector2(),
  delay:.12*i+Math.random()*.2,r0:new T.Vector3((Math.random()-.5)*7,(Math.random()-.5)*7,(Math.random()-.5)*7),
  rot:new T.Vector3(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28)}});
/* drifting golden motes */
const MN=48,mp=new Float32Array(MN*3),ms=[];for(let i=0;i<MN;i++){mp.set([(Math.random()-.5)*10,(Math.random()-.5)*8,-4+Math.random()*7],i*3);ms.push(Math.random()*6.28)}
const mg=new T.BufferGeometry();mg.setAttribute('position',new T.BufferAttribute(mp,3));
const mTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,214,128,1)');g.addColorStop(.4,'rgba(255,200,110,.45)');g.addColorStop(1,'rgba(255,200,110,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
const motes=new T.Points(mg,new T.PointsMaterial({map:mTex,size:.2,transparent:true,depthWrite:false,opacity:.75,fog:false}));H.s.add(motes);

let introAt=reduce?-99:null;addEventListener('satva-ready',()=>{if(introAt===null)introAt=performance.now()/1000},{once:true});
const tilt=matchMedia('(hover:none)').matches;
addEventListener('deviceorientation',e=>{if(e.gamma==null||!tilt)return;mouse.x=clamp(e.gamma/28,-1,1);mouse.y=clamp((e.beta-55)/28,-1,1)},{passive:true});
addEventListener('pointermove',e=>{if(!tilt||e.pointerType!='mouse'){mouse.x=e.clientX/innerWidth*2-1;mouse.y=e.clientY/innerHeight*2-1}ptr.cx=e.clientX;ptr.cy=e.clientY;ptr.on=true},{passive:true});
document.addEventListener('pointerleave',()=>ptr.on=false);
let scrollY=0;addEventListener('scroll',()=>scrollY=window.scrollY,{passive:true});
new IntersectionObserver(e=>H.vis=e[0].isIntersecting).observe(HC);
/* click / tap: burst the nuts away from the pointer */
addEventListener('pointerdown',e=>{if(reduce||introAt===null)return;const rc=HC.getBoundingClientRect();if(e.clientX<rc.left||e.clientX>rc.right||e.clientY<rc.top||e.clientY>rc.bottom)return;
 const px=(e.clientX-rc.left)/rc.width*2-1,py=-((e.clientY-rc.top)/rc.height*2-1);
 nuts.forEach(n=>{const dx=(n.fx-px)*H.aspect,dy=n.fy-py,d=Math.hypot(dx,dy),f=clamp(1-d/1.1);if(f<=0)return;n.v.x+=dx/(d+.01)*f*13;n.v.y+=dy/(d+.01)*f*13;n.spin.x+=(Math.random()-.5)*14*f;n.spin.y+=(Math.random()-.5)*14*f;n.spin.z+=(Math.random()-.5)*10*f})},{passive:true});

function heroFrame(t,dt){
 const k=reduce?0:1,{c,hh,aspect,CZ}=H,now=performance.now()/1000,since=introAt===null?-1:now-introAt;
 /* camera parallax: real 3D depth shift following pointer / tilt, plus a slow idle sway */
 c.position.x=mouse.sx*1.15+Math.sin(t*.33)*.35*k;c.position.y=-mouse.sy*.75+Math.cos(t*.27)*.22*k-scrollY*.0012;c.position.z=CZ;c.lookAt(0,-scrollY*.0012,0);
 const rc=HC.getBoundingClientRect(),px=ptr.on?(ptr.cx-rc.left)/rc.width*2-1:9,py=ptr.on?-((ptr.cy-rc.top)/rc.height*2-1):9;
 nuts.forEach((n,i)=>{
  const show=since>=0&&(!H.compact||n.m),p=show?clamp((since-n.delay)/(reduce?.001:1.7)):0,E=eob(p);
  n.mesh.visible=n.sh.visible=p>0&&(!H.compact||n.m===1);if(!n.mesh.visible)return;
  const FX=n.fx*(H.compact?.84:1),dz=CZ-n.z,hh_=hh*dz,hw_=hh_*aspect,fl=Math.sin(t*n.fs+n.ph)*n.amp*k,fx_=Math.cos(t*n.fs*.7+n.ph)*n.amp*.7*k;
  /* pointer repulsion + spring-back */
  let ax=-n.d.x*16-n.v.x*5.2,ay=-n.d.y*16-n.v.y*5.2;
  if(ptr.on&&!reduce){const sx=FX+n.d.x/hw_,sy=n.fy+n.d.y/hh_,dx=(sx-px)*aspect,dy=sy-py,d=Math.hypot(dx,dy),R=.34+n.size*.1;
   if(d<R){const f=1-d/R,F=f*f*46;ax+=dx/(d+.001)*F;ay+=dy/(d+.001)*F;n.spin.x+=dy*F*dt*.06;n.spin.y-=dx*F*dt*.06}}
  n.v.x+=ax*dt;n.v.y+=ay*dt;n.d.x+=n.v.x*dt;n.d.y+=n.v.y*dt;
  const par=scrollY*.0026*(1+n.z*.3),drop=(1-E)*hh*(CZ-n.z)*1.9;
  const X=FX*hw_+fx_+n.d.x,Y=n.fy*hh_+fl+n.d.y+par+drop;
  n.mesh.position.set(X,Y,n.z);
  const decay=Math.exp(-dt*1.5);n.spin.multiplyScalar(decay);
  n.rot.x+=(n.w.x*k+n.spin.x)*dt;n.rot.y+=(n.w.y*k+n.spin.y)*dt;n.rot.z+=(n.w.z*k+n.spin.z)*dt;
  const ez=1-E;n.mesh.rotation.set(n.rot.x+n.r0.x*ez+scrollY*.0016,n.rot.y+n.r0.y*ez,n.rot.z+n.r0.z*ez);
  n.mesh.scale.setScalar(n.sc*(H.compact?1.15:1)*(.35+.65*clamp(p*1.8)));
  /* soft shadow cast on the page plane, offset by "height" */
  const zs=-5,dzs=CZ-zs,sxn=X/hw_,syn=(Y-par-drop)/hh_,ss=n.sc*(H.compact?1.15:1)*2.5*(dzs/dz)*(1+Math.abs(n.d.x)*.04);
  n.sh.position.set((sxn+.035+c.position.x*.012)*hh*dzs*aspect,(syn-.075)*hh*dzs,zs);n.sh.scale.set(ss,ss*.74,1);n.sh.material.opacity=.27*clamp(p*1.4)*(n.z<0?.55:1)});
 /* motes */
 const a=mg.attributes.position;for(let i=0;i<MN;i++){let y=a.getY(i)+dt*.12*k,x=a.getX(i)+Math.sin(t*.4+ms[i])*dt*.12*k;if(y>4.2)y=-4.2;a.setXYZ(i,x,y,a.getZ(i))}a.needsUpdate=true;
 motes.material.opacity=.75*clamp(since/1.5);
 H.r.render(H.s,c)}

/* ---------- gift scene ---------- */
const G=mkScene($('#giftC'),32,10.5),gg=new T.Group();G.s.add(gg);gg.rotation.x=.35;
const boxM=mat(0xb88a5a,.6),inner=mat(0xf1e6d2,.9),trim=mat(0xd9a45b,.3,.7);
const base=new T.Mesh(new T.BoxGeometry(5,.9,1.9),boxM);gg.add(base);
const tray=new T.Mesh(new T.BoxGeometry(4.7,.1,1.6),inner);tray.position.y=.42;gg.add(tray);
const lidP=new T.Group();lidP.position.set(0,.45,-.95);const lid=new T.Mesh(new T.BoxGeometry(5.1,.3,2),boxM);lid.position.set(0,.15,.95);lidP.add(lid);
const seal=new T.Mesh(new T.CylinderGeometry(.28,.28,.06,24),trim);seal.rotation.x=Math.PI/2;seal.position.set(0,.15,1.96);lid.add(seal);gg.add(lidP);
const jarsG=JARS.map((j,i)=>{const g=new T.Group();g.position.set(-1.8+i*1.2,1.05,0);
 g.add(new T.Mesh(new T.CylinderGeometry(.46,.46,1.2,28),new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.28,roughness:.05,clearcoat:1})));
 const f=new T.Mesh(new T.CylinderGeometry(.4,.4,.95,24),mat(j.c,.7));f.position.y=-.1;g.add(f);
 const l=new T.Mesh(new T.CylinderGeometry(.48,.48,.2,24),trim);l.position.y=.7;g.add(l);gg.add(g);return g});
let open=0,openT=.6,drag=0,dragging=false,lx=0;
const gc=$('#giftC');gc.addEventListener('pointerdown',e=>{dragging=true;lx=e.clientX;gc.setPointerCapture(e.pointerId)});
gc.addEventListener('pointermove',e=>{if(dragging){drag+=(e.clientX-lx)*.01;lx=e.clientX}});
['pointerup','pointercancel'].forEach(n=>gc.addEventListener(n,()=>dragging=false));
new IntersectionObserver(e=>G.vis=e[0].isIntersecting).observe(gc);

/* ---------- gift studio UI ---------- */
const st={pack:0,q:[1,1,1,0]};
$('#packs').innerHTML=PACKS.map((p,i)=>`<button class="pk" data-i="${i}"><b>${p.n}</b><small>${p.d} · +${inr(p.p)}</small></button>`).join('');
$('#jars').innerHTML=JARS.map((j,i)=>`<div class="jar"><div>${j.n}<small>${inr(j.p)} / jar</small></div><div class="qty"><button data-i="${i}" data-d="-1" aria-label="Fewer">−</button><span id="q${i}">0</span><button data-i="${i}" data-d="1" aria-label="More">+</button></div></div>`).join('');
const gscale=[1,1,1,1].map((_,i)=>st.q[i]?1:0);let boxCol=new T.Color(0xb88a5a);
function studio(){document.querySelectorAll('.pk').forEach((b,i)=>b.classList.toggle('on',i==st.pack));
 let n=0,tot=PACKS[st.pack].p;st.q.forEach((q,i)=>{$('#q'+i).textContent=q;n+=q;tot+=q*JARS[i].p});st.n=n;st.tot=tot;
 $('#sumTxt').textContent=`${PACKS[st.pack].n} · ${n} jar${n==1?'':'s'}`;$('#sumP').textContent=inr(tot);boxCol=new T.Color(PACKS[st.pack].c)}
$('#packs').onclick=e=>{const b=e.target.closest('.pk');if(b){st.pack=+b.dataset.i;studio();openT=1}};
$('#jars').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;st.q[i]=Math.max(0,Math.min(6,st.q[i]+ +b.dataset.d));studio();openT=1};
$('#addBox').onclick=()=>{if(!st.n)return toast('Pick at least one jar');
 addCart({k:'box'+st.pack+st.q.join(''),n:'Custom gift box',s:st.n+' jars',p:st.tot,i:'p11'})};
studio();

/* ---------- main loop ---------- */
const giftEl=$('#gift');
function loop(now){const t=now/1000,dt=Math.min(.05,t-(loop.l||t));loop.l=t;requestAnimationFrame(loop);
 mouse.sx=lerp(mouse.sx,mouse.x,.05);mouse.sy=lerp(mouse.sy,mouse.y,.05);
 if(H.vis)heroFrame(t,dt);
 if(G.vis){const rc=giftEl.getBoundingClientRect(),pg=Math.min(1,Math.max(0,1-(rc.top+rc.height*.2)/innerHeight));
  openT=lerp(openT,Math.max(.6,pg*1.2),.002);open=lerp(open,Math.min(1.1,openT+pg*.2),.06);
  lidP.rotation.x=-open*1.9;gg.rotation.y=lerp(gg.rotation.y,drag+(reduce?0:Math.sin(t*.5)*.25)+mouse.sx*.2,.08);
  boxM.color.lerp(boxCol,.08);
  jarsG.forEach((g,i)=>{gscale[i]=lerp(gscale[i],st.q[i]?1:0,.12);g.scale.setScalar(Math.max(.001,gscale[i]));g.position.y=1.05+Math.sin(t*1.4+i)*.04+(open>.5?.25*open:0)});
  G.r.render(G.s,G.c)}}
requestAnimationFrame(loop);
/* ---------- v2: interactions ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv,.rvi').forEach(el=>io.observe(el));
addEventListener('satva-ready',()=>document.querySelectorAll('[data-n]').forEach(el=>{const n=+el.dataset.n,u=el.dataset.s||'',a=performance.now();(function f(t){const k=Math.min(1,(t-a)/1500);el.textContent=Math.round(n*(1-Math.pow(1-k,3)))+u;if(k<1)requestAnimationFrame(f)})(a)}),{once:true});
if(matchMedia('(hover:hover)').matches&&!reduce){
 document.querySelectorAll('.tilt').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-4px)`});el.addEventListener('pointerleave',()=>el.style.transform='')});
 const ph=$('.ph');(function f(){ph.style.transform=`rotateY(${mouse.sx*7}deg) rotateX(${-mouse.sy*5}deg)`;requestAnimationFrame(f)})()}
document.addEventListener('click',e=>{const h=e.target.closest('.heart');if(h)h.classList.toggle('on')});
const cats=$('#cats');function mid(){if(innerWidth>760){[...cats.children].forEach(c=>c.classList.remove('mid'));return}const cx=cats.scrollLeft+cats.clientWidth/2;let b,d=1e9;[...cats.children].forEach(c=>{const m=Math.abs(c.offsetLeft+c.offsetWidth/2-cx);if(m<d){d=m;b=c}c.classList.remove('mid')});b&&b.classList.add('mid')}
cats.addEventListener('scroll',mid,{passive:true});addEventListener('resize',mid);mid();
const RV=[['Ananya Deshmukh','Kashmiri Mamra Almonds · Pune','4.9','12 Nov 2026','Crisp, naturally sweet Mamra almonds with clean resealable packaging. Arrived fresh within two days — nothing like store-bought.'],
['Vikramaditya Rao','Festive Gift Hamper · Bengaluru','5.0','23 Nov 2026','Ordered 40 hampers for our Diwali gifting. Every box arrived intact, understated and genuinely appreciated.'],
['Meera Krishnan','Goan Whole Cashews · Chennai','4.8','24 Oct 2026','Large, creamy cashews with zero broken pieces at the bottom of the pouch. Now part of our monthly pantry order.'],
['Siddharth Kulkarni','Kashmir Walnut Kernels · Mumbai','4.9','02 Dec 2026','Light amber halves with no bitterness at all. The resealable pouch keeps them crisp for weeks.']];
let ri=0,rtm;$('#rvl').innerHTML=RV.map((r,i)=>`<button class="rb" data-i="${i}"><b>${r[0]}</b><span>${r[2]} ★</span><small>${r[1]}</small></button>`).join('');
function showRv(i,now){ri=(i+RV.length)%RV.length;const r=RV[ri],c=$('#rvc'),set=()=>{$('#rvq').textContent='“'+r[4]+'”';$('#rvn').textContent=r[0];$('#rvp').textContent=r[1];$('#rvd').textContent=r[3];$('#rvs').textContent=r[2]+' / 5.0';c.classList.remove('sw')};
 document.querySelectorAll('.rb').forEach((b,k)=>b.classList.toggle('on',k==ri));now?set():(c.classList.add('sw'),setTimeout(set,230));clearInterval(rtm);rtm=setInterval(()=>showRv(ri+1),7000)}
$('#rvl').onclick=e=>{const b=e.target.closest('.rb');b&&showRv(+b.dataset.i)};$('#rvPrev').onclick=()=>showRv(ri-1);$('#rvNext').onclick=()=>showRv(ri+1);showRv(0,true);
const tt=$('#toTop');tt.onclick=()=>scrollTo({top:0});addEventListener('scroll',()=>tt.classList.toggle('show',scrollY>600),{passive:true});
document.querySelectorAll('.tabs a').forEach(a=>a.addEventListener('click',()=>{document.querySelectorAll('.tabs a').forEach(x=>x.classList.toggle('on',x==a))}));
})();