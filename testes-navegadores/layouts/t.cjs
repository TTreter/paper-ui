const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1560,height:950}});
const er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()==='error'&&!/ERR_|Failed/.test(m.text())&&er.push(m.text()));
await p.goto('file:///mnt/project-files/biblioteca/layouts.html');
const ids=await p.$$eval('#lista a',a=>a.map(x=>x.hash));console.log(ids.join(' '));
const quero=process.argv.slice(2);
for(const id of ids){await p.evaluate(h=>location.hash=h,id);for(const w of [390,820,1240,360]){
 await p.evaluate(w=>{const i=document.querySelector(`[name=larg][value="${w}"]`);if(i){i.checked=true;i.dispatchEvent(new Event('change',{bubbles:true}))}else document.querySelector('#palco').style.width=w+'px'},w);await p.waitForTimeout(350);
 const r=await p.evaluate(()=>{const s=document.querySelector('#palco');const R=s.getBoundingClientRect();const f=[...s.querySelectorAll('*')].filter(e=>{const q=e.getBoundingClientRect();if(!q.width||e.closest('svg,.pp-oculto,nav,.pp-tabela,.pp-pp-segmentado,.pp-carta'))return 0;return q.right>R.right+1}).slice(0,3).map(e=>e.className||e.tagName);return{o:s.scrollWidth-s.clientWidth,f}});
 if(r.o>0||r.f.length)console.log(id,w,JSON.stringify(r));
 if(w!==360&&quero.includes('foto')){const h=await p.evaluate(()=>{const s=document.querySelector('#palco');s.style.height='auto';s.style.overflow='visible';const f=document.querySelector('#fundo');f.style.overflow='visible';return 0});await (await p.$('#palco')).screenshot({path:`/tmp/l/${id.slice(1)}-${w}.png`});await p.evaluate(()=>{const s=document.querySelector('#palco');s.style.height='';s.style.overflow=''})}
}}
console.log('erros',er);await b.close()})()
