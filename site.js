(()=>{const d=document,q=(s,r=d)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,rtl=d.documentElement.dir==='rtl';
// quote form: one message for WhatsApp and email, in words Hafiy can read
const qf=d.getElementById('quote');
if(qf){const own=['en','ms'].includes(d.documentElement.lang),wa=d.getElementById('waSend'),em=d.getElementById('emSend');
 const build=()=>{const L=[];q('label[data-k]',qf).forEach(l=>{const e=l.querySelector('input,select');let v=(e.value||'').trim();if(e.tagName==='SELECT'){const o=e.options[e.selectedIndex];v=o.hasAttribute('data-en')?(own?o.text:o.dataset.en):''}if(v){const k=own?[...l.querySelector('.lt').childNodes].filter(n=>n.nodeType===3).map(n=>n.data).join('').trim().replace(/[?]$/,''):l.dataset.k;L.push(k+': '+v)}});
  const head=[qf.dataset.intro];if(!own)head.push('(Logistics quote request, '+qf.dataset.lang+' page)');const txt=head.concat('',L);
  const g=n=>qf.elements[n].value.trim();wa.href='https://wa.me/60185705389?text='+encodeURIComponent(txt.join('\n'));
  em.href='mailto:hafiy.zainudin@lblgh.com?subject='+encodeURIComponent('Logistics quote request'+(g('f')&&g('t')?': '+g('f')+' to '+g('t'):'')+(g('co')?' - '+g('co'):''))+'&body='+encodeURIComponent(txt.join('\r\n'))};
 qf.addEventListener('input',build);qf.addEventListener('change',build);qf.addEventListener('submit',e=>e.preventDefault());build();
 const mb=d.getElementById('mbar');if(mb)new IntersectionObserver(e=>mb.classList.toggle('off',e[0].isIntersecting),{rootMargin:'0px 0px -20% 0px'}).observe(qf)}
// videos: a cover with one big play button, sound on because the visitor asked for it, one at a time
const vbs=q('.vbox').map(vb=>{const vd=vb.querySelector('video'),pb=vb.querySelector('.vplay'),go=()=>{vbs.forEach(o=>o.vd!==vd&&o.vd.pause());vd.controls=true;vb.classList.add('on');vd.play().catch(()=>{})};
 pb.hidden=false;vd.controls=false;pb.addEventListener('click',()=>{go();vd.focus({preventScroll:true})});vd.addEventListener('play',()=>vbs.forEach(o=>o.vd!==vd&&o.vd.pause()));
 vd.addEventListener('ended',()=>{if(d.fullscreenElement)d.exitFullscreen();vd.controls=false;vb.classList.remove('on');vd.load()});
 let seen=false;new IntersectionObserver(e=>{const i=e[0].isIntersecting;if(i)seen=true;else if(seen&&!vd.paused&&!d.pictureInPictureElement){vd.pause();seen=false}}).observe(vb);return{vb,vd,go}});
if(vbs[0])q('.vlink').forEach(l=>l.addEventListener('click',e=>{e.preventDefault();const r=vbs[0].vb.getBoundingClientRect(),t=68,b=innerWidth<981?84:0;scrollBy({top:r.top-t-Math.max(12,(innerHeight-t-b-r.height)/2),behavior:calm?'instant':'smooth'});vbs[0].go()}));
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
q('.sec .sk,.sec h2,.sec .sub,.card,.why,.quote,.step,.inco-wrap,.clist li').forEach(e=>{const i=[...e.parentNode.children].indexOf(e);e.classList.add('rv');if(e.matches('.card'))e.style.setProperty('--n',i%4);io.observe(e)});
// cards lean toward the pointer
if(!calm&&matchMedia('(hover:hover)').matches)q('.card').forEach(c=>{c.addEventListener('pointermove',v=>{const r=c.getBoundingClientRect();c.style.setProperty('--ry',((v.clientX-r.left)/r.width-.5)*18+'deg');c.style.setProperty('--rx',(.5-(v.clientY-r.top)/r.height)*14+'deg')});c.addEventListener('pointerleave',()=>{c.style.setProperty('--ry','0deg');c.style.setProperty('--rx','0deg')})});
// poster wall
const g=d.querySelector('.gallery'),P=q('.panel');
if(g){let w=0;const lay=()=>{w=0;const m=g.getBoundingClientRect(),c=m.left+m.width/2;for(const p of P){const r=p.getBoundingClientRect(),o=Math.max(-3,Math.min(3,(r.left+r.width/2-c)/r.width)),a=Math.abs(o),s=Math.sign(o);p.style.setProperty('--ro',(-s*Math.min(1,a)*34)+'deg');p.style.setProperty('--sc',1.06-Math.min(1,a)*.20);p.style.setProperty('--tx',(-s*Math.max(0,a-.35)*26)+'px');p.style.setProperty('--op',Math.min(1,Math.max(0,1.25-a*1.8)));p.style.zIndex=20-Math.round(a*4)}};
 const ask=()=>{if(!w)w=requestAnimationFrame(lay)};g.addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);
 const cur=()=>{const m=g.getBoundingClientRect(),c=m.left+m.width/2;let b=0,t=1e9;P.forEach((p,i)=>{const r=p.getBoundingClientRect(),x=Math.abs(r.left+r.width/2-c);if(x<t){t=x;b=i}});return b};
 const to=(i,s)=>{const p=P[(i+P.length)%P.length],m=g.getBoundingClientRect(),r=p.getBoundingClientRect();g.scrollBy({left:r.left+r.width/2-m.left-m.width/2,behavior:s&&!calm?'smooth':'instant'})};
 q('.nav3 button').forEach((b,i)=>b.addEventListener('click',()=>to(cur()+(i?1:-1),1)));P.forEach((p,i)=>p.addEventListener('click',()=>to(i,1)));
 g.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();to(cur()+(rtl?-k:k),1)}});
 const home=()=>{to(innerWidth>760?2:0);ask()};home();addEventListener('load',home);new IntersectionObserver(ask).observe(g)}
// ship follows the scroll
const rt=d.querySelector('.route');if(rt){let w=0;const f=()=>{w=0;const r=rt.getBoundingClientRect(),v=(innerHeight*.92-r.top)/(innerHeight*.72);rt.style.setProperty('--go',calm?.5:Math.max(0,Math.min(1,v)).toFixed(4))};addEventListener('scroll',()=>{if(!w)w=requestAnimationFrame(f)},{passive:true});f()}
// live 3D hero, only where the device can carry it
const st=d.querySelector('.stage'),c=st&&st.querySelector('canvas');
if(c&&!calm&&!(navigator.connection&&navigator.connection.saveData)){const go=()=>{let ok=false;try{const t=d.createElement('canvas').getContext('webgl2');ok=!!t;t&&t.getExtension('WEBGL_lose_context')?.loseContext()}catch(e){}if(!ok)return;
 import(new URL('scene.js',d.baseURI).href).then(m=>m.live({canvas:c,flip:rtl},st)).then(()=>st.classList.add('live')).catch(()=>{})};
 const later=()=>('requestIdleCallback'in window?requestIdleCallback(go,{timeout:1800}):setTimeout(go,500));d.readyState==='complete'?later():addEventListener('load',later)}
})();
