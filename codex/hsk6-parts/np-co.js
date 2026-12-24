// node codex/hsk6-parts/np-co.js 词1 词2 … : báo điểm ngữ pháp nào đã có trong data (theo point)
global.window={};const fs=require('fs');for(const f of fs.readdirSync(__dirname+'/../../data'))if(f.endsWith('.js'))require(__dirname+'/../../data/'+f);
const all=[];for(const l of window.ZH.levels)for(const s of l.lessons||[])for(const g of s.grammar||[])all.push([s.id,g.point]);
const tu=[];for(const p of process.argv.slice(2)){const h=all.filter(([,pt])=>pt.includes(p));if(h.length)console.log('CO',p,h.slice(0,2).map(x=>x.join(':')).join(' | '));else tu.push(p);}
console.log('CHUA CO:',tu.join(' '));
