// ═══════════════════════════════════════════════════
//  LEMBRETES FINANCEIROS (substitui Notas)
// ═══════════════════════════════════════════════════

async function addNota(){
  const titulo = document.getElementById('n-titulo').value.trim();
  const tag = document.getElementById('n-tag').value;
  const valorRaw = document.getElementById('n-valor')?.value;
  const dataLembrete = document.getElementById('n-data-lembrete')?.value || '';
  if(!titulo){ showToast('⚠️ Escreve uma descrição!'); return; }

  const valor = valorRaw ? parseFloat(valorRaw) : null;
  const row = {
    titulo,
    texto: '',  // kept for compat
    tag,
    data: dataLembrete || today(),
    // store extras in tag field encoded
  };

  // Encode valor in texto field for backwards compat
  if(valor) row.texto = `valor:${valor}|data:${dataLembrete}`;
  else if(dataLembrete) row.texto = `data:${dataLembrete}`;

  const saved = await dbInsert('notas', row);
  const localId = saved?.id || uid();
  S.notas.unshift({ id: localId, titulo, texto: row.texto, tag, data: row.data });
  logEvent('lembrete-criado', titulo, valor||0);
  saveCache();
  renderNotas();
  renderHist();
  renderDashLembretes();

  // Clear form
  document.getElementById('n-titulo').value = '';
  if(document.getElementById('n-valor')) document.getElementById('n-valor').value = '';
  if(document.getElementById('n-data-lembrete')) document.getElementById('n-data-lembrete').value = '';
  // Formulário mantido aberto após registo
  showToast('🔔 Lembrete guardado!');
}

function parseLembrete(x){
  let valor = null, dataLembrete = x.data || '';
  if(x.texto){
    const vm = x.texto.match(/valor:([\d.]+)/);
    const dm = x.texto.match(/data:(\d{4}-\d{2}-\d{2})/);
    if(vm) valor = parseFloat(vm[1]);
    if(dm) dataLembrete = dm[1];
  }
  return { valor, dataLembrete };
}

function getLembreteStatus(x){
  const { dataLembrete } = parseLembrete(x);
  if(x.tag === '✅ Concluído') return 'concluido';
  if(!dataLembrete) return 'normal';
  const diff = Math.round((new Date(dataLembrete) - new Date()) / 864e5);
  if(diff < 0) return 'urgente';
  if(diff === 0) return 'hoje';
  if(diff <= 3) return 'urgente';
  return 'normal';
}

function renderNotas(){
  const el = document.getElementById('list-notas');
  if(!el) return;
  if(!S.notas.length){
    el.innerHTML = emptyHTML('nota', 'Nenhum lembrete ainda');
    renderLembretesUrgentes();
    return;
  }

  // Sort: urgentes primeiro, depois por data
  const sorted = [...S.notas].sort((a, b) => {
    const sa = getLembreteStatus(a), sb = getLembreteStatus(b);
    const order = { urgente:0, hoje:1, normal:2, concluido:3 };
    if(order[sa] !== order[sb]) return order[sa] - order[sb];
    return (a.data||'').localeCompare(b.data||'');
  });

  el.innerHTML = sorted.map(x => {
    const { valor, dataLembrete } = parseLembrete(x);
    const status = getLembreteStatus(x);
    const diff = dataLembrete ? Math.round((new Date(dataLembrete) - new Date()) / 864e5) : null;
    
    let diffLabel = '';
    if(diff !== null){
      if(diff < 0) diffLabel = `<span style="color:var(--red)">Venceu há ${Math.abs(diff)} dia${Math.abs(diff)>1?'s':''}</span>`;
      else if(diff === 0) diffLabel = `<span style="color:var(--yellow)">Hoje!</span>`;
      else diffLabel = `<span style="color:var(--muted)">Faltam ${diff} dia${diff>1?'s':''}</span>`;
    }

    const tagColor = {
      '💰 Pagamento': 'var(--green)',
      '📅 Prazo': 'var(--blue)',
      '💡 Plano': 'var(--purple)',
      '⚠️ Urgente': 'var(--red)',
      '✅ Concluído': 'var(--muted)',
    }[x.tag] || 'var(--purple)';

    return `<div class="lembrete-card ${status}">
      <div class="lembrete-stripe"></div>
      <div class="lembrete-hdr">
        <div class="lembrete-titulo">${esc(x.titulo)}</div>
        <div class="lembrete-acts">
          ${x.tag !== '✅ Concluído' ? `<button class="abt pay" onclick="concluirLembrete('${x.id}')" title="Marcar concluído">✓</button>` : ''}
          <button class="abt del" onclick="openGuard('PIN para remover',{action:'del-nota',id:'${x.id}'})">✕</button>
        </div>
      </div>
      <div class="lembrete-meta">
        <span class="lembrete-tag" style="background:${tagColor}22;color:${tagColor}">${esc(x.tag)}</span>
        ${dataLembrete ? `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> ${fmtD(dataLembrete)} · ${diffLabel}` : ''}
        ${valor ? `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg> ${hidden ? '••••' : fmt(valor)}` : ''}
      </div>
    </div>`;
  }).join('');

  renderLembretesUrgentes();
}

function renderLembretesUrgentes(){
  const el = document.getElementById('lembretes-urgentes');
  if(!el) return;
  const urgentes = S.notas.filter(x => {
    const s = getLembreteStatus(x);
    return s === 'urgente' || s === 'hoje';
  });
  if(!urgentes.length){ el.innerHTML = ''; return; }
  el.innerHTML = `<div class="lembrete-urgentes-banner">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
    ${urgentes.length} lembrete${urgentes.length > 1 ? 's' : ''} urgente${urgentes.length > 1 ? 's' : ''} — atenção necessária
  </div>`;
}

// Dashboard widget
function renderDashLembretes(){
  const el = document.getElementById('dash-lembretes');
  if(!el) return;
  const proximos = S.notas
    .filter(x => x.tag !== '✅ Concluído')
    .filter(x => {
      const { dataLembrete } = parseLembrete(x);
      if(!dataLembrete) return false;
      const diff = Math.round((new Date(dataLembrete) - new Date()) / 864e5);
      return diff <= 7;
    })
    .sort((a, b) => (parseLembrete(a).dataLembrete||'').localeCompare(parseLembrete(b).dataLembrete||''))
    .slice(0, 3);

  if(!proximos.length){
    el.innerHTML = '<div style="font-size:12px;color:var(--muted)">Sem lembretes próximos 🎉</div>';
    return;
  }
  el.innerHTML = proximos.map(x => {
    const { dataLembrete, valor } = parseLembrete(x);
    const diff = Math.round((new Date(dataLembrete) - new Date()) / 864e5);
    const color = diff < 0 ? 'var(--red)' : diff === 0 ? 'var(--yellow)' : 'var(--purple)';
    return `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border)">
      <div style="display:flex;align-items:center;gap:8px">
        <div style="width:8px;height:8px;border-radius:50%;background:${color};flex-shrink:0"></div>
        <div>
          <div style="font-size:12px;font-weight:500">${esc(x.titulo)}</div>
          <div style="font-size:10px;color:var(--muted)">${diff < 0 ? `Venceu há ${Math.abs(diff)}d` : diff === 0 ? 'Hoje!' : `Em ${diff} dia${diff>1?'s':''}`}</div>
        </div>
      </div>
      ${valor ? `<div style="font-size:12px;font-weight:600;color:${color}">${hidden ? '••••' : fmt(valor)}</div>` : ''}
    </div>`;
  }).join('');
}

async function concluirLembrete(id){
  const x = S.notas.find(i => i.id === id);
  if(!x) return;
  x.tag = '✅ Concluído';
  await dbUpdate('notas', id, { tag: '✅ Concluído' });
  saveCache();
  renderNotas();
  showToast('✅ Lembrete concluído!');
}
