// Navigation
function switchPage(n){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(v=>v.classList.remove('active'));
  document.getElementById('pg-'+n).classList.add('active');
  const nv=document.getElementById('nav-'+n);if(nv)nv.classList.add('active');
  currentPage=n;
  if(n==='dash')renderDash();if(n==='hist')renderHist();if(n==='budget')renderBudget();if(n==='env'){renderEnvelopes();renderEnvSuggestions();renderEnvCategoryList();}if(n==='gastos'){refreshCategoryDropdown();}
}
function switchDTab(t){curDTab=t;document.getElementById('dsec-devo').style.display=t==='devo'?'block':'none';document.getElementById('dsec-mdev').style.display=t==='mdev'?'block':'none';['devo','mdev'].forEach(k=>{const b=document.getElementById('dtab-'+k);b.className='btn '+(k===t?(k==='devo'?'btn-yellow':'btn-blue'):'btn-ghost');b.style.cssText='flex:1;border-radius:11px;font-size:12px';});}
function toggleForm(id){document.getElementById(id).classList.toggle('open');}
document.addEventListener('change',e=>{});

// Visibility
function toggleAll(){
  hidden=!hidden;
  const btn=document.getElementById('eyeBtn');
  if(btn){
    if(hidden){
      btn.innerHTML=`<svg viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
    }else{
      btn.innerHTML=`<svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
    }
  }
  updateHeader();renderAll();
  try{ renderDash(); }catch(e){}
}
function toggleSaldo(){
  saldoHid=!saldoHid;
  const eye=document.getElementById('saldoEye');
  if(eye){
    eye.innerHTML=saldoHid
      ?`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`
      :`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
  }
  updateSaldo();
}

// Header
let _saldo=0;
function updateHeader(){
  const g=S.ganhos.reduce((a,x)=>a+x.valor,0),gs=S.gastos.reduce((a,x)=>a+x.valor,0);
  const d=S.devo.filter(x=>x.status!=='pago').reduce((a,x)=>a+(x.valor-(x.pago||0)),0);
  const m=S.medevem.filter(x=>x.status!=='recebido').reduce((a,x)=>a+(x.valor-(x.pago||0)),0);
  const poupancaReservada=(S.objetivos_poupanca||[]).filter(o=>o&&o.ativo!==false).reduce((a,o)=>a+Number(o.valor_atual||0),0);
  _saldo=g-gs-poupancaReservada;
  const set=(id,v,c)=>{const el=document.getElementById(id);if(el)el.innerHTML=hidden?M(c):fmtS(v);};
  set('hGanhos',g,'var(--green)');set('hGastos',gs,'var(--red)');set('hDevo',d,'var(--yellow)');set('hMeDeve',m,'var(--blue)');
  updateSaldo();const ed=document.getElementById('envSaldoDisp');if(ed)ed.textContent=hidden?'••••':fmt(_saldo);
}
function updateSaldo(){
  const el=document.getElementById('hSaldo');if(!el)return;
  if(saldoHid||hidden){el.innerHTML=M(_saldo>=0?'var(--green)':'var(--red)');el.style.color='';}
  else{el.textContent=fmt(_saldo);el.style.color=_saldo>=0?'var(--green)':'var(--red)';}
  // Plafond warning banner
  const warn=document.getElementById('plafondWarn');
  if(warn){
    if(_saldo<0){
      warn.textContent=`🚫 Plafond indisponível! Saldo negativo: ${fmt(Math.abs(_saldo))}`;
      warn.style.display='block';
    }else{
      warn.style.display='none';
    }
  }
}

// Attachments
function handleAttach(prefix){
  const file=document.getElementById(prefix+'-file').files[0];
  if(!file){clearAttach(prefix);return;}
  if(file.size>8*1024*1024){showToast('⚠️ Ficheiro demasiado grande (máx 8MB)');clearAttach(prefix);return;}
  const reader=new FileReader();
  reader.onload=e=>{
    pendingAttach[prefix]={name:file.name,type:file.type,size:file.size,data:e.target.result};
    const prev=document.getElementById(prefix+'-preview');if(!prev)return;
    const isImg=file.type.startsWith('image/');
    prev.innerHTML=`<div class="attach-preview-name">📎 ${esc(file.name)}</div><div class="attach-preview-meta">${formatBytes(file.size)}</div>${isImg?`<img class="attach-preview-thumb" src="${e.target.result}"/>`:''}  <button class="attach-remove-btn" onclick="clearAttach('${prefix}')">✕ Remover</button>`;
    prev.classList.add('show');showToast('📎 Anexo pronto!');
  };
  reader.readAsDataURL(file);
}
function clearAttach(prefix){pendingAttach[prefix]=null;const inp=document.getElementById(prefix+'-file');if(inp)inp.value='';const prev=document.getElementById(prefix+'-preview');if(prev){prev.innerHTML='';prev.classList.remove('show');}}
function viewAttachment(kind,id){const list=kind==='ganho'?S.ganhos:S.gastos;const item=list.find(x=>x.id===id);if(!item?.attach?.data)return;const{data,type,name}=item.attach;try{if(type?.startsWith('image/')){const w=window.open('','_blank');if(w){w.document.write(`<!DOCTYPE html><html><body style="margin:0;background:#000;display:flex;align-items:center;justify-content:center;min-height:100vh"><img src="${data}" style="max-width:100%;max-height:100vh"/></body></html>`);w.document.close();}}else{const a=document.createElement('a');a.href=data;a.download=name||'ficheiro';document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),200);}}catch(e){showToast('Não foi possível abrir o anexo');}}

// ═══════════════════════════════════════════════════
//  ENVELOPES
// ═══════════════════════════════════════════════════

// ═══════════════════════════════════════════════════
//  HISTORY
// ═══════════════════════════════════════════════════

// ═══════════════════════════════════════════════════
//  DASHBOARD
// ═══════════════════════════════════════════════════
const CAT_COLORS={'🛒 Alimentação':'#ff7043','🚗 Transporte':'#42a5f5','🏠 Habitação':'#ab47bc','💊 Saúde':'#26a69a','📚 Educação':'#ffca28','🎮 Lazer':'#ec407a','💳 Dívida Paga':'#ff4d6d','📦 Outros':'#78909c'};

// ═══════════════════════════════════════════════════
//  EDIT MODAL
// ═══════════════════════════════════════════════════
function openEditModal(type,id){
  modalCtx={type:'edit-'+type,id};let x,html='';
  if(type==='ganho'){x=S.ganhos.find(i=>i.id===id);if(!x)return;document.getElementById('modalTitle').textContent='✏️ Editar Ganho';html=`<input class="m-inp" id="ed-desc" type="text" value="${esc(x.desc)}" placeholder="Descrição"/><input class="m-inp" id="ed-val" type="number" inputmode="decimal" value="${x.valor}" placeholder="Valor"/><input class="m-inp" id="ed-data" type="date" value="${x.data}"/>`;document.getElementById('modalOkBtn').className='m-btn ok-green';}
  else if(type==='gasto'){x=S.gastos.find(i=>i.id===id);if(!x)return;document.getElementById('modalTitle').textContent='✏️ Editar Gasto';const opts=['<option value="">💰 Extra</option>'].concat(getRegisteredCategories().map(c=>`<option value="${esc(c)}"${c===resolveExistingCategory(x.cat||'')?' selected':''}>${esc(c)}</option>`)).concat(['<option value="📦 Outros">📦 Outros</option>']).join('');html=`<input class="m-inp" id="ed-desc" type="text" value="${esc(x.desc)}" placeholder="Descrição"/><select class="m-inp" id="ed-cat">${opts}</select><input class="m-inp" id="ed-cat-new" type="text" value="" placeholder="Nova categoria" style="display:none"/><input class="m-inp" id="ed-val" type="number" inputmode="decimal" value="${x.valor}" placeholder="Valor"/><input class="m-inp" id="ed-data" type="date" value="${x.data}"/>`;document.getElementById('modalOkBtn').className='m-btn ok-red';setTimeout(()=>{const s=document.getElementById('ed-cat'),n=document.getElementById('ed-cat-new');if(s&&n){const toggle=()=>n.style.display=s.value==='📦 Outros'?'block':'none';s.addEventListener('change',toggle);toggle();}},0);}
  else if(type==='devo'){x=S.devo.find(i=>i.id===id);if(!x)return;document.getElementById('modalTitle').textContent='✏️ Editar Dívida';html=`<input class="m-inp" id="ed-nome" type="text" value="${esc(x.nome)}" placeholder="Credor"/><input class="m-inp" id="ed-tel" type="tel" inputmode="tel" value="${esc(x.telefone||'')}" placeholder="Telefone"/><input class="m-inp" id="ed-val" type="number" inputmode="decimal" value="${x.valor}" placeholder="Valor"/><input class="m-inp" id="ed-desc" type="text" value="${esc(x.desc||'')}" placeholder="Motivo"/><input class="m-inp" id="ed-inicio" type="date" value="${x.inicio||''}"/><input class="m-inp" id="ed-entrega" type="date" value="${x.entrega||''}"/>`;document.getElementById('modalOkBtn').className='m-btn ok';}
  else if(type==='mdev'){x=S.medevem.find(i=>i.id===id);if(!x)return;document.getElementById('modalTitle').textContent='✏️ Editar Devedor';html=`<input class="m-inp" id="ed-nome" type="text" value="${esc(x.nome)}" placeholder="Devedor"/><input class="m-inp" id="ed-tel" type="tel" inputmode="tel" value="${esc(x.telefone||'')}" placeholder="Telefone"/><input class="m-inp" id="ed-val" type="number" inputmode="decimal" value="${x.valor}" placeholder="Valor"/><input class="m-inp" id="ed-desc" type="text" value="${esc(x.desc||'')}" placeholder="Motivo"/><input class="m-inp" id="ed-inicio" type="date" value="${x.inicio||''}"/><input class="m-inp" id="ed-entrega" type="date" value="${x.entrega||''}"/>`;document.getElementById('modalOkBtn').className='m-btn ok';}
  document.getElementById('modalBody').innerHTML=html;document.getElementById('modalOkBtn').textContent='✓ Guardar';document.getElementById('overlay').classList.add('open');
}

function setModalError(msg=''){
  const el=document.getElementById('modalErr');
  if(el){el.textContent=msg;el.style.display=msg?'block':'none';}
  if(msg) showToast('⚠️ '+msg,4500);
}
// ═══════════════════════════════════════════════════
//  MODAL CONFIRM
// ═══════════════════════════════════════════════════
function openModal(title){
  document.getElementById('modalTitle').textContent=title;
  if(modalCtx?.type==='devo'||modalCtx?.type==='medevem'){
    const arr=modalCtx.type==='devo'?S.devo:S.medevem;
    const x=arr.find(i=>i.id===modalCtx.id);
    const maxVal=x?Math.max(0,x.valor-(x.pago||0)):null;
    const hint=maxVal!=null?`Máximo: ${fmt(maxVal)}`:'';
    document.getElementById('modalBody').innerHTML=`
      ${hint?`<div style="font-size:11px;color:var(--muted);margin-bottom:8px">💡 ${hint}</div>`:''}
      <input class="m-inp" id="modalVal" type="number" inputmode="decimal" placeholder="Valor (Kz)" max="${maxVal||''}"/>
      <input class="m-inp" id="modalNote" type="text" placeholder="Observação (opcional)"/><div id="modalErr" class="modal-error" style="display:none"></div>`;
    document.getElementById('modalOkBtn').className='m-btn ok';
    document.getElementById('modalOkBtn').textContent='Confirmar';
  }
  document.getElementById('overlay').classList.add('open');
}
function closeModal(e){if(e.target===document.getElementById('overlay'))closeOverlay();}
function closeOverlay(){document.getElementById('overlay').classList.remove('open');modalCtx=null;}

async function confirmModal(){
  const type=modalCtx?.type,id=modalCtx?.id;
  if(type==='env'){
    const env=S.envelopes.find(i=>i.id===id);if(!env)return;
    const val=parseFloat(document.getElementById('envVal')?.value);
    const nm=document.getElementById('envNome')?.value.trim();
    if(isNaN(val)||val<0){showToast('Insira um valor válido');return;}
    // ── Verificar saldo disponível (excluindo o valor actual desta categoria) ──
    const saldoDisp=_saldo;
    const jaAlocadoOutros=S.envelopes.filter(e=>e.id!==id).reduce((a,e)=>a+Number(e.alocado||0),0);
    const saldoLivre=saldoDisp-jaAlocadoOutros;
    if(val>saldoLivre){
      showToast(`🚫 Saldo insuficiente! Máximo disponível: ${fmt(Math.max(0,saldoLivre))}`,4000);
      return;
    }
    if(nm){
      const candidate=normalizeCategoryValue(`${env.icon||'📦'} ${nm}`);
      const duplicate=getRegisteredCategories().find(c=>c.toLowerCase()===candidate.toLowerCase() && !matchesEnvelopeCategory(c,env));
      if(duplicate){showToast('Já existe uma categoria com esse nome');return;}
      env.nome=nm;
    }
    env.alocado=val;
    await dbUpdate('envelopes',id,{alocado:env.alocado,nome:env.nome});
    saveCache();syncCategoryUIs();renderEnvelopes();renderEnvCategoryList();closeOverlay();
    showToast('✅ Categoria actualizada!');return;
  }
  if(type==='env-create'){
    const cat=modalCtx?.cat||'';
    const val=parseFloat(document.getElementById('envVal')?.value);
    const nm=(document.getElementById('envNome')?.value||'').trim();
    const parts=splitCategoryParts(cat);
    const finalCat=normalizeCategoryValue(`${parts.icon||'📦'} ${nm||parts.name||''}`);
    if(!finalCat){showToast('Insira um nome válido');return;}
    if(isNaN(val)||val<=0){showToast('Insira um valor válido');return;}
    // ── Verificar saldo líquido disponível ──
    const saldoDisp=_saldo;
    const jaAlocado=S.envelopes.reduce((a,e)=>a+Number(e.alocado||0),0);
    const saldoLivre=saldoDisp-jaAlocado;
    if(val>saldoLivre){
      showToast(`🚫 Saldo insuficiente! Disponível para repartir: ${fmt(Math.max(0,saldoLivre))}`,4000);
      return;
    }
    const duplicate=getRegisteredCategories().find(c=>c.toLowerCase()===finalCat.toLowerCase() && c.toLowerCase()!==String(cat).toLowerCase());
    if(duplicate){showToast('Já existe uma categoria com esse nome');return;}
    ensureCategory(finalCat);
    const parts2=splitCategoryParts(finalCat);
    const color=ENV_COLORS[S.envelopes.length%ENV_COLORS.length];
    const saved=await dbInsert('envelopes',{nome:parts2.name,icon:parts2.icon,alocado:val,cor:color,ordem:S.envelopes.length});
    S.envelopes.push({id:saved?.id||uid(),nome:parts2.name,icon:parts2.icon,alocado:val,color});
    saveCache();syncCategoryUIs();renderEnvelopes();renderEnvCategoryList();closeOverlay();
    showToast('🪙 Repartição definida!');return;
  }
  if(type==='devo'){
    const x=S.devo.find(i=>i.id===id);if(!x)return;
    const v=parseFloat(document.getElementById('modalVal')?.value),note=document.getElementById('modalNote')?.value.trim()||'';
    const restante=Math.max(0,Number(x.valor||0)-Number(x.pago||0));
    if(isNaN(v)||v<=0){setModalError('Insira um valor válido.');return;}
    if(v>restante){setModalError(`O pagamento não pode ser maior que o valor restante: ${fmt(restante)}.`);return;}
    if(v>_saldo){setModalError(`Saldo líquido insuficiente. Disponível: ${fmt(Math.max(0,_saldo))}.`);return;}
    const novoPago=Number(x.pago||0)+v;
    const statusDB=novoPago>=Number(x.valor||0)?'pago':'pendente';
    const saved=await dbInsert('gastos',{descricao:`Pagamento parcial — ${x.nome}`,categoria:'💳 Dívida Paga',valor:v,data:today()});
    if(!saved){showToast('⚠️ Não foi possível registar o gasto do pagamento.');return;}
    const ok=await dbUpdate('devo',id,{pago:novoPago,status:statusDB});
    if(!ok){await dbDelete('gastos',saved.id);showToast('⚠️ Pagamento cancelado: a dívida não foi atualizada.');return;}
    x.pago=novoPago;x.status=statusDB;x.pagamentos=x.pagamentos||[];x.pagamentos.unshift({valor:v,data:today(),hora:nowHuman(),nota:note,tipo:'parcial'});
    S.gastos.unshift({id:saved.id||uid(),desc:`Pagamento parcial — ${x.nome}`,cat:'💳 Dívida Paga',valor:v,data:today()});
    logEvent('pagamento-divida',x.nome,v,{modo:'parcial',nota:note});
    saveCache();renderDevo();renderGastos();updateHeader();renderEnvelopes();renderHist();renderMonthTotalsBoxes();showToast('Pagamento parcial registado');
  }else if(type==='medevem'){
    const x=S.medevem.find(i=>i.id===id);if(!x)return;
    const v=parseFloat(document.getElementById('modalVal')?.value),note=document.getElementById('modalNote')?.value.trim()||'';
    const restante=Math.max(0,Number(x.valor||0)-Number(x.pago||0));
    if(isNaN(v)||v<=0){setModalError('Insira um valor válido.');return;}
    if(v>restante){setModalError(`O recebimento não pode ser maior que o valor restante: ${fmt(restante)}.`);return;}
    const novoPago=Number(x.pago||0)+v;
    const statusDB=novoPago>=Number(x.valor||0)?'recebido':'pendente';
    const saved=await dbInsert('ganhos',{descricao:`Recebimento parcial — ${x.nome}`,valor:v,data:today(),auto:false});
    if(!saved){showToast('⚠️ Não foi possível registar o ganho do recebimento.');return;}
    const ok=await dbUpdate('medevem',id,{pago:novoPago,status:statusDB});
    if(!ok){await dbDelete('ganhos',saved.id);showToast('⚠️ Recebimento cancelado: o registo não foi atualizado.');return;}
    x.pago=novoPago;x.status=statusDB;x.pagamentos=x.pagamentos||[];x.pagamentos.unshift({valor:v,data:today(),hora:nowHuman(),nota:note,tipo:'parcial'});
    S.ganhos.unshift({id:saved.id||uid(),desc:`Recebimento parcial — ${x.nome}`,valor:v,data:today()});
    logEvent('recebimento',x.nome,v,{modo:'parcial',nota:note});
    saveCache();renderMeDeve();renderGanhos();updateHeader();renderEnvelopes();renderHist();renderMonthTotalsBoxes();showToast('Recebimento parcial registado');
  }else if(type==='edit-ganho'){
    const x=S.ganhos.find(i=>i.id===id);if(!x)return;
    const desc=document.getElementById('ed-desc')?.value.trim(),val=parseFloat(document.getElementById('ed-val')?.value),data=document.getElementById('ed-data')?.value;
    if(desc)x.desc=desc;if(!isNaN(val)&&val>0)x.valor=val;if(data)x.data=data;await dbUpdate('ganhos',id,{descricao:x.desc,valor:x.valor,data:x.data});logEvent('editado-ganho',x.desc,x.valor);saveCache();renderGanhos();updateHeader();renderHist();renderMonthTotalsBoxes();showToast('✅ Ganho actualizado!');
  }else if(type==='edit-gasto'){
    const x=S.gastos.find(i=>i.id===id);if(!x)return;
    const desc=document.getElementById('ed-desc')?.value.trim(),val=parseFloat(document.getElementById('ed-val')?.value),data=document.getElementById('ed-data')?.value;
    if(desc)x.desc=desc;if(!isNaN(val)&&val>0)x.valor=val;if(data)x.data=data;await dbUpdate('gastos',id,{descricao:x.desc,valor:x.valor,data:x.data});logEvent('editado-gasto',x.desc,x.valor);saveCache();renderGastos();updateHeader();renderEnvelopes();renderHist();renderMonthTotalsBoxes();showToast('✅ Gasto actualizado!');
  }else if(type==='edit-devo'){
    const x=S.devo.find(i=>i.id===id);if(!x)return;
    const nome=document.getElementById('ed-nome')?.value.trim(),tel=normalizePhone(document.getElementById('ed-tel')?.value||''),val=parseFloat(document.getElementById('ed-val')?.value),desc=document.getElementById('ed-desc')?.value.trim(),inicio=document.getElementById('ed-inicio')?.value,entrega=document.getElementById('ed-entrega')?.value;
    if(nome)x.nome=nome;x.telefone=tel;if(!isNaN(val)&&val>0)x.valor=val;x.desc=desc||'';x.inicio=inicio||null;x.entrega=entrega||null;
    await dbUpdate('devo',id,{nome:x.nome,telefone:x.telefone,valor:x.valor,descricao:x.desc,inicio:x.inicio,entrega:x.entrega,vence:x.entrega});logEvent('editado-divida',x.nome,x.valor);saveCache();renderDevo();updateHeader();renderHist();showToast('✅ Dívida actualizada!');
  }else if(type==='edit-mdev'){
    const x=S.medevem.find(i=>i.id===id);if(!x)return;
    const nome=document.getElementById('ed-nome')?.value.trim(),tel=normalizePhone(document.getElementById('ed-tel')?.value||''),val=parseFloat(document.getElementById('ed-val')?.value),desc=document.getElementById('ed-desc')?.value.trim(),inicio=document.getElementById('ed-inicio')?.value,entrega=document.getElementById('ed-entrega')?.value;
    if(nome)x.nome=nome;x.telefone=tel;if(!isNaN(val)&&val>0)x.valor=val;x.desc=desc||'';x.inicio=inicio||null;x.entrega=entrega||null;
    await dbUpdate('medevem',id,{nome:x.nome,telefone:x.telefone,valor:x.valor,descricao:x.desc,inicio:x.inicio,entrega:x.entrega,vence:x.entrega});logEvent('editado-credito',x.nome,x.valor);saveCache();renderMeDeve();updateHeader();renderHist();showToast('✅ Devedor actualizado!');
  }
  closeOverlay();
}

// FIX V27 - renderização de lembretes e definições
const __oldSwitchPage = switchPage;
switchPage = function(n){
  __oldSwitchPage(n);

  try{
    if(n==='notas'){
      if(typeof renderNotas==='function') renderNotas();
      if(typeof renderLembretesUrgentes==='function') renderLembretesUrgentes();
    }

    if(n==='config'){
      if(typeof loadProfile==='function') loadProfile();
      if(typeof loadCurrUI==='function') loadCurrUI();
      if(typeof updateNotifUI==='function') updateNotifUI();
      if(typeof renderRecurring==='function') renderRecurring();
    }

    window.scrollTo(0,0);
  }catch(e){
    console.warn('Erro render páginas:',e);
  }
}
