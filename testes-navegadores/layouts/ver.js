const fs=require('fs'),vm=require('vm');const d='/mnt/project-files/biblioteca/';
let s=fs.readFileSync(d+'elementos.js','utf8');for(const f of ['acoes','entrada','estrutura','dados','papel'].map(x=>'elementos-'+x+'.js'))s+='\n;'+fs.readFileSync(d+f,'utf8');
s+='\n;globalThis.E=ELEMENTOS';const c={console,window:{},document:{}};vm.createContext(c);vm.runInContext(s,c);
for(const i of process.argv.slice(2)){const e=c.E.find(x=>x.id===i);console.log('=== '+i+(e?' '+e.n+(e.js?' [js]':'')+'\n'+e.h.trim():' ??'))}
if(process.argv.length<3)console.log(c.E.length,c.E.map(e=>e.id+'='+e.n).join(' | '))
