
// ═══════════════════════════════════════════════════
//  POUPANÇA POR OBJETIVOS
// ═══════════════════════════════════════════════════

const POUPANCA_CAT = '💎 Poupança';

let poupancaModalCtx=null;

function openPoupancaValueModal(mode,id){
  const obj=getObjetivosPoupanca().find(o=>o.id===id);
  if(!obj)return;
  const overlay=document.getElementById('poupancaValueModal');
  if(!overlay)return;
  poupancaModalCtx={mode,id};
  const atual=Number(obj.valor_atual||0);
  const disp=Math.max(0,getSaldoDisponivelParaPoupanca());
  const title=document.getElementById('poupModalTitle');
  const sub=document.getElementById('poupModalSub');
  const kicker=document.getElementById('poupModalKicker');
  const valor=document.getElementById('poupModalValor');
  const desc=document.getElementById('poupModalDesc');
  const err=document.getElementById('poupModalError');
  const btn=document.getElementById('poupModalConfirm');
  if(kicker)kicker.textContent='Poupança · '+obj.nome;
  if(title)title.textContent=mode==='entrada'?'Adicionar valor':'Retirar valor';
  if(sub)sub.textContent=mode==='entrada'
    ? `Disponível no saldo líquido: ${fmt(disp)}.`
    : `Disponível neste objetivo: ${fmt(atual)}. A retirada será registada em Gastos.`;
  if(valor){valor.value='';valor.placeholder=mode==='entrada'?'Valor a adicionar':'Valor a retirar';}
  if(desc){desc.value=mode==='entrada'?'Adição manual':`Uso da poupança — ${obj.nome}`;}
  if(err){err.textContent='';err.classList.remove('open');}
  if(btn){btn.textContent=mode==='entrada'?'Adicionar valor':'Retirar e registar gasto';}
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden','false');
  setTimeout(()=>valor&&valor.focus(),80);
}
function closePoupancaValueModal(){
  const overlay=document.getElementById('poupancaValueModal');
  if(overlay){overlay.classList.remove('open');overlay.setAttribute('aria-hidden','true');}
  poupancaModalCtx=null;
}
function showPoupancaModalError(msg){
  const err=document.getElementById('poupModalError');
  if(err){err.textContent=msg;err.classList.add('open');}
  else showToast(msg,4500);
}
async function confirmPoupancaValueModal(){
  if(!poupancaModalCtx)return;
  const {mode,id}=poupancaModalCtx;
  const val=parseFloat(document.getElementById('poupModalValor')?.value||'0');
  const desc=(document.getElementById('poupModalDesc')?.value||'').trim();
  if(isNaN(val)||val<=0){showPoupancaModalError('Informe um valor válido.');return;}
  const btn=document.getElementById('poupModalConfirm');
  const old=btn?btn.textContent:'';
  if(btn){btn.disabled=true;btn.textContent='A processar...';}
  try{
    if(mode==='entrada') await adicionarValorObjetivo(id,{valor:val,desc:desc||'Adição manual',silent:true});
    else await retirarValorObjetivo(id,{valor:val,desc:desc||'Uso da poupança',silent:true});
    closePoupancaValueModal();
  }catch(e){
    showPoupancaModalError(e?.message||'Não foi possível concluir a operação.');
  }finally{
    if(btn){btn.disabled=false;btn.textContent=old;}
  }
}


function ensurePoupancaCategory(save=true){
  try{
    const exists = getRegisteredCategories().some(c => normalizeCategoryValue(c).toLowerCase() === POUPANCA_CAT.toLowerCase());
    if(!exists){
      if(!Array.isArray(S.categorias)) S.categorias=[];
      S.categorias.push(POUPANCA_CAT);
      if(save){
        saveCache();
        saveCategoriasSupa();
      }
    }
  }catch(e){ console.warn('ensurePoupancaCategory:', e); }
}

function getObjetivosPoupanca(){
  if(!Array.isArray(S.objetivos_poupanca)) S.objetivos_poupanca=[];
  return S.objetivos_poupanca.filter(o => o && o.ativo !== false);
}

function getMovimentosPoupanca(objetivoId=''){
  if(!Array.isArray(S.movimentos_poupanca)) S.movimentos_poupanca=[];
  return S.movimentos_poupanca.filter(m => !objetivoId || m.objetivo_id === objetivoId);
}

function calcObjetivoValor(obj){
  // Valor principal vem da coluna valor_atual. O histórico fica em movimentos_poupanca.
  return Number(obj?.valor_atual || 0);
}

function calcPoupancaTotals(){
  const objetivos=getObjetivosPoupanca();
  const total=objetivos.reduce((a,o)=>a+calcObjetivoValor(o),0);
  const meta=objetivos.reduce((a,o)=>a+Number(o.meta||0),0);
  const pct=meta>0?Math.min(100,Math.round((total/meta)*100)):0;
  return {objetivos,total,meta,pct};
}


function getSaldoDisponivelParaPoupanca(){
  try{ if(typeof updateHeader==='function') updateHeader(); }catch(e){}
  return Number(typeof _saldo!=='undefined' ? _saldo : 0);
}

function refreshAfterPoupancaChange(){
  try{ updateHeader(); }catch(e){}
  try{ renderEnvelopes(); }catch(e){}
  try{ renderDash(); }catch(e){}
}

async function addObjetivoPoupanca(){
  ensurePoupancaCategory();
  const nome=normalizeCategoryName(document.getElementById('poup-nome')?.value||'');
  const meta=parseFloat(String(document.getElementById('poup-meta')?.value||'').replace(',','.'))||0;
  const inicial=parseFloat(String(document.getElementById('poup-inicial')?.value||'').replace(',','.'))||0;
  const dataAlvo=document.getElementById('poup-data')?.value||null;

  if(!nome){showToast('⚠️ Escreve o nome do objetivo.');return;}
  const exists=getObjetivosPoupanca().some(o=>String(o.nome||'').trim().toLowerCase()===nome.toLowerCase());
  if(exists){showToast('⚠️ Já existe um objetivo com esse nome.');return;}
  if(meta<0 || inicial<0){showToast('⚠️ Os valores não podem ser negativos.');return;}
  if(inicial>getSaldoDisponivelParaPoupanca()){showToast(`🚫 Saldo líquido insuficiente. Disponível: ${fmt(Math.max(0,getSaldoDisponivelParaPoupanca()))}`,4500);return;}

  const row={nome,meta,valor_atual:inicial,data_alvo:dataAlvo,ativo:true};
  const saved=await dbInsert('objetivos_poupanca',row);
  if(!saved){
    showToast('⚠️ Não foi possível gravar o objetivo. Confirma a tabela no Supabase.');
    return;
  }

  const obj={id:saved.id,nome:saved.nome,meta:Number(saved.meta||0),valor_atual:Number(saved.valor_atual||0),data_alvo:saved.data_alvo||'',ativo:saved.ativo!==false,created_at:saved.created_at};
  S.objetivos_poupanca.unshift(obj);
  logEvent('poupanca-objetivo',nome,inicial||meta,{meta,data_alvo:dataAlvo});

  if(inicial>0){
    const mov=await dbInsert('movimentos_poupanca',{objetivo_id:obj.id,descricao:'Valor inicial',valor:inicial,tipo:'entrada',data:today()});
    if(mov) S.movimentos_poupanca.unshift({id:mov.id,objetivo_id:obj.id,desc:mov.descricao||'Valor inicial',valor:Number(mov.valor||0),tipo:mov.tipo||'entrada',data:String(mov.data||today()).slice(0,10),created_at:mov.created_at});
    logEvent('poupanca-entrada',nome,inicial,{objetivo:nome,nota:'Valor inicial'});
  }

  document.getElementById('poup-nome').value='';
  document.getElementById('poup-meta').value='';
  document.getElementById('poup-inicial').value='';
  document.getElementById('poup-data').value='';
  // Formulário mantido aberto após registo

  saveCache();
  refreshAfterPoupancaChange();
  renderPoupanca();
  syncCategoryUIs(POUPANCA_CAT);
  showToast('💎 Objetivo de poupança criado!');
}

async function repartirPoupanca(){
  const objetivos=getObjetivosPoupanca();
  if(!objetivos.length){showToast('⚠️ Cria primeiro um objetivo de poupança.');return;}

  const desc=normalizeCategoryName(document.getElementById('poup-desc')?.value||'Repartição de poupança') || 'Repartição de poupança';
  let total=0;
  const entries=[];

  objetivos.forEach(o=>{
    const el=document.getElementById('poup-add-'+o.id);
    const val=parseFloat(String(el?.value||'').replace(',','.'))||0;
    if(val>0){
      entries.push({obj:o,valor:val});
      total+=val;
    }
  });

  if(!entries.length){showToast('⚠️ Insere valor em pelo menos um objetivo.');return;}
  if(total<=0){showToast('⚠️ Valor inválido.');return;}
  if(total>getSaldoDisponivelParaPoupanca()){showToast(`🚫 Saldo líquido insuficiente. Disponível: ${fmt(Math.max(0,getSaldoDisponivelParaPoupanca()))}`,4500);return;}

  for(const e of entries){
    const novoValor=Number(e.obj.valor_atual||0)+e.valor;
    const mov=await dbInsert('movimentos_poupanca',{objetivo_id:e.obj.id,descricao:desc,valor:e.valor,tipo:'entrada',data:today()});
    if(!mov){
      showToast('⚠️ Falha ao gravar um movimento. Tenta novamente.');
      return;
    }
    await dbUpdate('objetivos_poupanca',e.obj.id,{valor_atual:novoValor});
    e.obj.valor_atual=novoValor;
    S.movimentos_poupanca.unshift({id:mov.id,objetivo_id:e.obj.id,desc:mov.descricao||desc,valor:Number(mov.valor||e.valor),tipo:mov.tipo||'entrada',data:String(mov.data||today()).slice(0,10),created_at:mov.created_at});
    logEvent('poupanca-entrada',e.obj.nome,e.valor,{objetivo:e.obj.nome,nota:desc});
  }

  document.getElementById('poup-desc').value='';
  objetivos.forEach(o=>{const el=document.getElementById('poup-add-'+o.id); if(el)el.value='';});
  saveCache();
  refreshAfterPoupancaChange();
  renderPoupanca();
  showToast(`✅ Repartição guardada: ${fmt(total)}`);
}

async function adicionarValorObjetivo(id, opts={}){
  if(!opts.silent && !opts.valor){openPoupancaValueModal('entrada',id);return;}
  const obj=getObjetivosPoupanca().find(o=>o.id===id);
  if(!obj)return;
  const val=Number(opts.valor||0);
  if(isNaN(val)||val<=0){throw new Error('Informe um valor válido.');}
  if(val>getSaldoDisponivelParaPoupanca()){throw new Error(`Saldo líquido insuficiente. Disponível: ${fmt(Math.max(0,getSaldoDisponivelParaPoupanca()))}`);}
  const desc=opts.desc || 'Adição manual';
  const novoValor=Number(obj.valor_atual||0)+val;
  const mov=await dbInsert('movimentos_poupanca',{objetivo_id:id,descricao:desc,valor:val,tipo:'entrada',data:today()});
  if(!mov){throw new Error('Não foi possível gravar o movimento.');}
  const ok=await dbUpdate('objetivos_poupanca',id,{valor_atual:novoValor});
  if(!ok){await dbDelete('movimentos_poupanca',mov.id);throw new Error('Não foi possível atualizar o objetivo.');}
  obj.valor_atual=novoValor;
  S.movimentos_poupanca.unshift({id:mov.id,objetivo_id:id,desc,valor:val,tipo:'entrada',data:today(),created_at:new Date().toISOString()});
  logEvent('poupanca-entrada',obj.nome,val,{objetivo:obj.nome,nota:desc});
  saveCache();refreshAfterPoupancaChange();renderPoupanca();renderHist();showToast('💎 Valor adicionado!');
}

async function retirarValorObjetivo(id, opts={}){
  if(!opts.silent && !opts.valor){openPoupancaValueModal('saida',id);return;}
  const obj=getObjetivosPoupanca().find(o=>o.id===id);
  if(!obj)return;
  const atual=Number(obj.valor_atual||0);
  const val=Number(opts.valor||0);
  if(isNaN(val)||val<=0){throw new Error('Informe um valor válido.');}
  if(val>atual){throw new Error(`Não podes retirar mais do que existe no objetivo. Disponível: ${fmt(atual)}`);}
  const desc=opts.desc || `Uso da poupança — ${obj.nome}`;
  const novoValor=atual-val;

  const mov=await dbInsert('movimentos_poupanca',{objetivo_id:id,descricao:desc,valor:val,tipo:'saida',data:today()});
  if(!mov){throw new Error('Não foi possível gravar o movimento da poupança.');}

  const gasto=await dbInsert('gastos',{descricao:`Poupança usada — ${obj.nome}: ${desc}`,categoria:POUPANCA_CAT,valor:val,data:today(),extra_usado:0});
  if(!gasto){
    await dbDelete('movimentos_poupanca',mov.id);
    throw new Error('Não foi possível registar o gasto da retirada. Operação cancelada.');
  }

  const ok=await dbUpdate('objetivos_poupanca',id,{valor_atual:novoValor});
  if(!ok){
    await dbDelete('movimentos_poupanca',mov.id);
    await dbDelete('gastos',gasto.id);
    throw new Error('Não foi possível atualizar o objetivo. Operação cancelada.');
  }

  obj.valor_atual=novoValor;
  S.movimentos_poupanca.unshift({id:mov.id,objetivo_id:id,desc,valor:val,tipo:'saida',data:today(),created_at:new Date().toISOString()});
  S.gastos.unshift({id:gasto.id||uid(),desc:`Poupança usada — ${obj.nome}: ${desc}`,cat:POUPANCA_CAT,valor:val,data:today(),extra_usado:0});
  logEvent('poupanca-saida',obj.nome,val,{objetivo:obj.nome,nota:desc});
  logEvent('gasto',`Poupança usada — ${obj.nome}: ${desc}`,val,{categoria:POUPANCA_CAT});
  saveCache();refreshAfterPoupancaChange();renderPoupanca();renderGastos();renderHist();renderMonthTotalsBoxes();showToast('↩️ Valor retirado da poupança e registado em gastos.');
}


async function removerObjetivoPoupanca(id){
  const obj=getObjetivosPoupanca().find(o=>o.id===id);
  if(!obj)return;
  if(!confirm(`Remover o objetivo "${obj.nome}"?\nO histórico ficará oculto no sistema.`))return;
  await dbUpdate('objetivos_poupanca',id,{ativo:false});
  obj.ativo=false;
  saveCache();refreshAfterPoupancaChange();renderPoupanca();showToast('Objetivo removido.');
}

function renderPoupanca(){
  ensurePoupancaCategory(false);
  const {objetivos,total,meta,pct}=calcPoupancaTotals();

  const setTxt=(id,val)=>{const el=document.getElementById(id);if(el)el.textContent=val;};
  setTxt('poupTotal', hidden?'••••':fmt(total));
  setTxt('poupMetaTotal', hidden?'••••':fmt(meta));
  setTxt('poupPctGlobal', `${pct}%`);
  setTxt('poupMetaGlobal', `${objetivos.length} objetivo${objetivos.length===1?'':'s'} ativo${objetivos.length===1?'':'s'}`);

  const rep=document.getElementById('poupRepartirList');
  if(rep){
    rep.innerHTML=objetivos.length?objetivos.map(o=>`
      <div class="poup-repartir-row">
        <div>
          <div class="poup-row-title">${esc(o.nome)}</div>
          <div class="poup-row-sub">Atual: ${hidden?'••••':fmt(calcObjetivoValor(o))}${o.meta?` · Meta: ${hidden?'••••':fmt(o.meta)}`:''}</div>
        </div>
        <input class="inp poup-row-input" id="poup-add-${o.id}" type="number" inputmode="decimal" placeholder="Kz"/>
      </div>
    `).join(''):`<div class="empty"><div class="empty-ico">💎</div><div>Cria um objetivo para começar a repartir a poupança.</div></div>`;
  }

  const grid=document.getElementById('poupObjetivosGrid');
  if(grid){
    grid.innerHTML=objetivos.length?objetivos.map(o=>{
      const val=calcObjetivoValor(o);
      const m=Number(o.meta||0);
      const p=m>0?Math.min(100,Math.round((val/m)*100)):0;
      return `<div class="poup-obj-card">
        <div class="poup-obj-head">
          <div>
            <div class="poup-obj-icon">💎</div>
            <div class="poup-obj-name">${esc(o.nome)}</div>
          </div>
          <button class="abt del" onclick="removerObjetivoPoupanca('${o.id}')">Remover</button>
        </div>
        <div class="poup-obj-value">${hidden?'••••':fmt(val)}</div>
        <div class="poup-obj-meta">${m?`Meta: ${hidden?'••••':fmt(m)} · ${p}%`:'Sem meta definida'}${o.data_alvo?` · até ${esc(o.data_alvo)}`:''}</div>
        <div class="poup-progress"><div style="width:${p}%;"></div></div>
        <div class="poup-actions">
          <button class="abt part" onclick="openPoupancaValueModal('entrada','${o.id}')">+ Valor</button>
          <button class="abt" onclick="openPoupancaValueModal('saida','${o.id}')">Retirar</button>
        </div>
      </div>`;
    }).join(''):`<div class="empty"><div class="empty-ico">🎯</div><div>Nenhum objetivo criado ainda.</div></div>`;
  }

  const movWrap=document.getElementById('poupMovimentosList');
  if(movWrap){
    const byId=Object.fromEntries(objetivos.map(o=>[o.id,o.nome]));
    const movs=(S.movimentos_poupanca||[]).slice(0,10);
    movWrap.innerHTML=movs.length?movs.map(m=>{
      const color=m.tipo==='saida'?'var(--red)':'var(--green)';
      const sign=m.tipo==='saida'?'-':'+';
      return `<div class="item">
        <div class="item-ico" style="background:rgba(0,229,160,.12)">💎</div>
        <div class="item-info"><div class="item-name">${esc(byId[m.objetivo_id]||'Objetivo')}</div><div class="item-meta">${esc(m.desc||'Movimento')} · ${esc(m.data||'')}</div></div>
        <div style="font-weight:800;color:${color}">${hidden?'••••':sign+fmt(Number(m.valor||0)).replace(/^Kz\\s*/,'Kz ')}</div>
      </div>`;
    }).join(''):`<div class="empty"><div class="empty-ico">📜</div><div>Sem movimentos de poupança ainda.</div></div>`;
  }
}
