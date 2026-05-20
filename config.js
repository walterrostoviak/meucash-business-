// ═══════════════════════════════════════════════════
//  GANHOS
// ═══════════════════════════════════════════════════
async function addGanho(){
  const desc=document.getElementById('g-desc').value.trim(),valor=parseFloat(document.getElementById('g-val').value),data=document.getElementById('g-data').value||today();
  if(!desc||isNaN(valor)||valor<=0){showToast('⚠️ Preencha descrição e valor!');return;}
  const att=pendingAttach['g'];
  const row={descricao:desc,valor,data,auto:false,attach_name:att?.name||null,attach_type:att?.type||null,attach_data:att?.data||null};
  const saved=await dbInsert('ganhos',row);
  const localId=saved?.id||uid();
  S.ganhos.unshift({id:localId,desc,valor,data,attach:att});
  logEvent('ganho',desc,valor);
  saveCache();renderGanhos();updateHeader();renderEnvelopes();renderHist();renderMonthTotalsBoxes();
  document.getElementById('g-desc').value='';
  document.getElementById('g-val').value='';
  document.getElementById('g-data').value='';
  clearAttach('g');
  // Formulário mantido aberto após registo
  showToast('✅ Ganho registado!');
}
function renderGanhos(){
  const el=document.getElementById('list-ganhos');if(!el)return;
  if(!S.ganhos.length){el.innerHTML=emptyHTML('ganho','Nenhum ganho registado');return;}
  el.innerHTML=S.ganhos.map(x=>`<div class="item"><div class="item-ico svg-ico green-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg></div><div class="item-info"><div class="item-name">${esc(x.desc)}</div><div class="item-meta">${fmtD(x.data)}${x.attach?` · 📎 ${esc(x.attach.name)}`:''}</div>${x.attach?`<button class="attach-pill" onclick="viewAttachment('ganho','${x.id}')">📎 Abrir</button>`:''}</div><div class="item-amt" style="color:var(--green)">${hidden?M('var(--green)'):fmt(x.valor)}</div><div class="item-acts"><button class="abt edit" onclick="openGuard('PIN para editar',{action:'edit-ganho',id:'${x.id}'})"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="13" height="13"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button><button class="abt del" onclick="openGuard('PIN para remover',{action:'del-ganho',id:'${x.id}'})">✕</button></div></div>`).join('');
}