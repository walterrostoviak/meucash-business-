// ═══════════════════════════════════════════════════
//  GASTOS
// ═══════════════════════════════════════════════════

// Track which category to add value to after esgotada
let _catEsgotadaId = null;

async function addGasto(){
  const desc = document.getElementById('gs-desc').value.trim();
  let cat = document.getElementById('gs-cat').value;
  const valor = parseFloat(document.getElementById('gs-val').value);
  const data = document.getElementById('gs-data').value || today();
  const outroNome = normalizeCategoryName(document.getElementById('gs-outros')?.value || '');

  if(cat === '📦 Outros'){
    if(!outroNome){ showToast('⚠️ Escreva o nome da categoria.'); return; }
    const proposed = professionalizeCategoryValue(`📁 ${outroNome}`);
    if(categoryExists(proposed)){ showToast('⚠️ Já existe uma categoria com esse nome.'); return; }
    cat = ensureCategory(proposed);
  } else if(cat){
    cat = resolveExistingCategory(cat);
  }

  if(!desc || isNaN(valor) || valor <= 0){ showToast('⚠️ Preencha descrição e valor!'); return; }

  // A tabela "gastos" no Supabase exige categoria obrigatória (NOT NULL).
  // Se o utilizador não escolher uma categoria, usamos "Outros" por defeito.
  cat = (cat && String(cat).trim()) ? cat : '📦 Outros';

  if(valor>_saldo){
    showToast(`🚫 Saldo líquido insuficiente. Disponível: ${fmt(Math.max(0,_saldo))}`,4500);
    return;
  }

  let extraUsado = 0;
  const env = cat ? getEnvelopeByCat(cat) : null;

  if(env){
    const spent = sumEnvelopeSpent(env);
    const rest = Math.max(env.alocado - spent, 0);
    if(rest <= 0){
      // Categoria esgotada — avisa mas não bloqueia
      mostrarCatEsgotada(env, 0, valor);
      return;
    }
    if(rest < valor){
      extraUsado = valor - rest;
    }
  }
  // Sem envelope ou sem categoria: guarda sempre

  // ── Guardar gasto ──
  const att = pendingAttach['gs'];
  const row = { descricao:desc, categoria:cat, valor, data, extra_usado:extraUsado,
    attach_name:att?.name||null, attach_type:att?.type||null, attach_data:att?.data||null };
  const saved = await dbInsert('gastos', row);
  if(!saved){
    showToast('⚠️ Não foi possível gravar o gasto na base de dados.');
    return;
  }
  const localId = saved.id || uid();
  S.gastos.unshift({ id:localId, desc, cat, valor, data, extra_usado:extraUsado, attach:att });
  logEvent('gasto', desc, valor, { categoria:cat, extra_usado:extraUsado });
  saveCache();
  renderGastos(); updateHeader(); renderEnvelopes(); renderHist(); renderMonthTotalsBoxes(); syncCategoryUIs(cat);

  // ── Verificar se categoria ficou 100% esgotada APÓS registo ──
  if(env){
    const spentNow = sumEnvelopeSpent(env);
    const pct = env.alocado > 0 ? Math.round((spentNow / env.alocado) * 100) : 0;
    if(pct >= 100){
      // Show esgotada modal after small delay
      setTimeout(() => mostrarCatEsgotada(env, pct, 0), 600);
    }
  }

  // ── Limpar formulário ──
  limparFormGasto();
  // Formulário mantido aberto após registo
  showToast('✅ Gasto registado!');
}

function limparFormGasto(){
  ['gs-desc','gs-val','gs-data','gs-outros'].forEach(id => {
    const el = document.getElementById(id); if(el) el.value = '';
  });
  clearAttach('gs');
  const or = document.getElementById('outros-row'); if(or) or.style.display = 'none';
  const catInput = document.getElementById('gs-cat'); if(catInput) catInput.value = '';
  refreshCategoryDropdown('');
}

// ── Categoria Esgotada Modal ──
function mostrarCatEsgotada(env, pct, tentativa){
  _catEsgotadaId = env.id;
  const title = document.getElementById('catEsgotadaTitle');
  const body = document.getElementById('catEsgotadaBody');
  if(title) title.textContent = `${env.icon || '📦'} ${env.nome} — Esgotada`;
  if(body){
    if(tentativa > 0){
      body.innerHTML = `A categoria <strong>${env.nome}</strong> não tem saldo disponível (0 Kz).<br><br>Podes adicionar mais valor ou usar o Extra.`;
    } else {
      body.innerHTML = `A categoria <strong>${env.nome}</strong> foi utilizada a <strong>100%</strong>!<br><br>Podes adicionar mais valor para continuar a usar esta categoria.`;
    }
  }
  const modal = document.getElementById('catEsgotadaModal');
  if(modal) modal.classList.add('open');
}

function fecharCatEsgotada(){
  const modal = document.getElementById('catEsgotadaModal');
  if(modal) modal.classList.remove('open');
  _catEsgotadaId = null;
}

function abrirRepartirCategoria(){
  fecharCatEsgotada();
  // Navigate to repartir tab and open the envelope modal
  switchPage('env');
  setTimeout(() => {
    switchEnvTab('repartir');
    if(_catEsgotadaId){
      const env = S.envelopes.find(x => x.id === _catEsgotadaId);
      if(env) setTimeout(() => openEnvModal(env.id), 300);
    }
  }, 100);
}

function addCatToDropdown(cat){ refreshCategoryDropdown(resolveExistingCategory(cat)); }

function renderGastos(){
  const el = document.getElementById('list-gastos'); if(!el) return;
  if(!S.gastos.length){ el.innerHTML = emptyHTML('gasto','Nenhum gasto registado'); return; }
  el.innerHTML = S.gastos.map(x => {
    const parts = splitCategoryParts(x.cat||'');
    const ico = (x.cat||'') ? parts.icon : '💰';
    const nome = (x.cat||'') ? parts.name : 'Extra (sem categoria)';
    return `<div class="item">
      <div class="item-ico cat-ico" style="background:rgba(255,71,87,.08)">${ico}</div>
      <div class="item-info">
        <div class="item-name">${esc(x.desc)}</div>
        <div class="item-meta">${esc(nome)} · ${fmtD(x.data)}${x.attach?' · 📎':''}${getGastoExtraUsado(x)>0?` · Extra: ${fmtS(getGastoExtraUsado(x))}`:''}</div>
        ${x.attach?`<button class="attach-pill" onclick="viewAttachment('gasto','${x.id}')">📎 Abrir</button>`:''}
      </div>
      <div class="item-amt" style="color:var(--red)">${hidden?M('var(--red)'):'-'+fmt(x.valor)}</div>
      <div class="item-acts">
        <button class="abt edit" onclick="openGuard('PIN para editar',{action:'edit-gasto',id:'${x.id}'})" title="Editar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="13" height="13"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
        <button class="abt del" onclick="openGuard('PIN para remover',{action:'del-gasto',id:'${x.id}'})" title="Remover"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="13" height="13"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg></button>
      </div>
    </div>`;
  }).join('');
}
