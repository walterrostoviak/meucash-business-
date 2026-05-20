// ═══════════════════════════════════════════════════
//  BUDGET
// ═══════════════════════════════════════════════════
async function addBudget(){
  const cat=document.getElementById('b-cat').value,val=parseFloat(document.getElementById('b-val').value);
  if(isNaN(val)||val<=0){showToast('⚠️ Preencha o limite!');return;}
  const ex=S.budgets.find(b=>b.cat===cat);
  if(ex){ex.limit=val;await dbUpdate('orcamentos',ex.id,{limite:val});}
  else{const saved=await dbInsert('orcamentos',{categoria:cat,limite:val});S.budgets.push({id:saved?.id||uid(),cat,limit:val});}
  saveCache();renderBudget();document.getElementById('b-val').value='';showToast('🎯 Limite definido!');
}
async function delBudget(id){await dbDelete('orcamentos',id);S.budgets=S.budgets.filter(x=>x.id!==id);saveCache();renderBudget();}
function renderBudget(){
  const el=document.getElementById('list-budget');if(!el)return;
  if(!S.budgets.length){el.innerHTML=emptyHTML('🎯','Nenhum orçamento definido');return;}
  const cm=curMonth();
  el.innerHTML=S.budgets.map(b=>{const spent=S.gastos.filter(g=>g.cat===b.cat&&getMonthKey(g.data)===cm).reduce((a,g)=>a+g.valor,0);const pct=Math.min(Math.round((spent/b.limit)*100),100),over=spent>b.limit;const color=over?'var(--red)':pct>75?'var(--yellow)':'var(--green)';return `<div class="budget-item"><div class="budget-row"><div class="budget-cat"><span>${b.cat.split(' ')[0]}</span><span>${b.cat.split(' ').slice(1).join(' ')}</span></div><div class="budget-nums"><div class="budget-spent" style="color:${color}">${hidden?M(color):fmtS(spent)}</div><div class="budget-limit">de ${hidden?'••••':fmtS(b.limit)}</div><div class="budget-pct" style="color:${color}">${pct}%${over?' ⚠️':''}</div></div></div><div class="prog-wrap"><div class="prog-fill" style="width:${pct}%;background:${color}"></div></div><div style="margin-top:7px"><button class="abt del" onclick="delBudget('${b.id}')">✕ Remover</button></div></div>`;}).join('');
}