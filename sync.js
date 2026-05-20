// ═══════════════════════════════════════════════════
//  RECURRING
// ═══════════════════════════════════════════════════
async function addRecurring(){
  const desc=document.getElementById('rec-desc').value.trim(),valor=parseFloat(document.getElementById('rec-val').value),day=parseInt(document.getElementById('rec-day').value,10);
  if(!desc||isNaN(valor)||valor<=0||isNaN(day)||day<1||day>28){showToast('⚠️ Preencha correctamente');return;}
  const saved=await dbInsert('recorrentes',{descricao:desc,valor,dia:day,ultimo_mes:''});
  S.recorrentes.unshift({id:saved?.id||uid(),desc,valor,day,lastMonth:''});saveCache();renderRecurring();showToast('🔁 Recorrência guardada');
  document.getElementById('rec-desc').value='';document.getElementById('rec-val').value='';document.getElementById('rec-day').value='';
}
async function delRecurring(id){await dbDelete('recorrentes',id);S.recorrentes=S.recorrentes.filter(x=>x.id!==id);saveCache();renderRecurring();}
function renderRecurring(){const el=document.getElementById('recurringList');if(!el)return;if(!S.recorrentes?.length){el.innerHTML='<div style="font-size:11px;color:var(--muted)">Nenhuma recorrência</div>';return;}el.innerHTML=S.recorrentes.map(r=>`<div class="kv-card" style="padding:10px;margin-bottom:6px"><div style="display:flex;justify-content:space-between;align-items:center"><div><div style="font-size:12px;font-weight:600">${esc(r.desc)}</div><div style="font-size:10px;color:var(--muted)">Dia ${r.day} · ${fmt(r.valor)}</div></div><button class="abt del" onclick="delRecurring('${r.id}')">✕</button></div></div>`).join('');}
async function applyRecurringGains(){
  if(!S.recorrentes?.length)return;const now=new Date(),day=now.getDate(),mk=curMonth();
  for(const r of S.recorrentes){
    if(day>=r.day&&r.lastMonth!==mk){
      const saved=await dbInsert('ganhos',{descricao:r.desc+' (automático)',valor:r.valor,data:today(),auto:true});
      S.ganhos.unshift({id:saved?.id||uid(),desc:r.desc+' (automático)',valor:r.valor,data:today(),auto:true});
      r.lastMonth=mk;await dbUpdate('recorrentes',r.id,{ultimo_mes:mk});
    }
  }
  saveCache();renderGanhos();updateHeader();
}