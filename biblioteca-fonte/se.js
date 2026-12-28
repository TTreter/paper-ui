const {chromium}=require('/opt/node22/lib/node_modules/playwright');(async()=>{const b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY}});const p=await b.newPage({viewport:{width:1200,height:800}});const er=[];p.on('pageerror',x=>er.push(x.message));await p.goto('file:///mnt/project-files/biblioteca/index.html');await p.waitForTimeout(700);
const drag=async(l,dx,dy)=>{await l.scrollIntoViewIfNeeded();await p.waitForTimeout(200);const q=await l.boundingBox();const x=q.x+q.width/2,y=q.y+q.height/2;await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+dx/2,y+dy/2,{steps:4});await p.mouse.move(x+dx,y+dy,{steps:4});await p.mouse.up();const s=await p.evaluate(()=>getSelection().toString().trim());await p.waitForTimeout(700);return s};
const rg=p.locator('.pp-regua').first(),ro=p.locator('.pp-roda');const v=l=>l.evaluate(x=>x.dataset.valor+'@'+Math.round((x.scrollTop||x.firstElementChild.scrollLeft)));
console.log('regua',await v(rg),JSON.stringify(await drag(rg,-130,0)),await v(rg));
await p.evaluate(()=>{window.n=0;document.querySelector('.pp-roda').addEventListener('change',()=>n++)});
console.log('roda',await v(ro.first()),JSON.stringify(await drag(ro.first(),0,-90)),await v(ro.first()),'mudou',await p.evaluate('n'));
const it=ro.first().locator('div').nth(17);await it.click();await p.waitForTimeout(700);console.log('clique 17',await v(ro.first()));
await ro.nth(1).focus();await p.keyboard.press('ArrowDown');await p.waitForTimeout(300);console.log('tecla',await v(ro.nth(1)));
await p.mouse.move(0,0);await ro.first().hover();await p.mouse.wheel(0,80);await p.waitForTimeout(600);console.log('rolagem',await v(ro.first()));
const sel=[];for(const s of ['.pp-slider','.pp-dial','.pp-mural>.pp-nota','.pp-giro','.pp-arco','.pp-aro','.pp-ponteiro','.pp-ordena>li','.pp-quadro li','.pp-baralho>*','.pp-janela>header','.pp-volvelle','.pp-rasgue>.pp-tirinha','.pp-compara']){const l=p.locator(s).filter({visible:true}).first();if(!await l.count()){sel.push(s+':ausente');continue}const t=await drag(l,40,15);if(t)sel.push(s+':'+t.slice(0,40))}console.log('selecionou',sel);
// texto comum e campo continuam selecionáveis
await drag(p.locator('.pp-feed p,#lista p').filter({visible:true}).first(),60,0);console.log('texto comum',await p.evaluate(()=>getSelection().toString().length));
const c=p.locator('.pp-numero input,.pp-entrada[value]').filter({visible:true}).first();await drag(c,30,0);
console.log(er);await b.close()})()
