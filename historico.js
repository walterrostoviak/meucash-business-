// ═══════════════════════════════════════════════════
// IMPORTAÇÃO INTELIGENTE DE EXTRATOS — CSV / TXT / XLS / XLSX
// Versão robusta: lê ao selecionar, mostra erro no modal e tenta importar só após pré-visualização.
// ═══════════════════════════════════════════════════
let IMPORT_ROWS = [];
let IMPORT_FILE_NAME = '';
let IMPORT_LAST_FILE = null;

function openImportExtratoModal(){
  const modal=document.getElementById('importExtratoModal');
  if(!modal)return;
  IMPORT_ROWS=[]; IMPORT_FILE_NAME=''; IMPORT_LAST_FILE=null;
  const f=document.getElementById('extrato-file'); if(f) f.value='';
  const p=document.getElementById('importPreview'); if(p) p.innerHTML='<div class="import-empty">Escolhe um ficheiro para iniciar a leitura.</div>';
  const s=document.getElementById('importSummary'); if(s){s.style.display='none';s.innerHTML='';}
  setImportError('');
  const b=document.getElementById('importConfirmBtn'); if(b){b.disabled=true;b.textContent='Importar selecionados';}
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
}

function closeImportExtratoModal(){
  const modal=document.getElementById('importExtratoModal');
  if(modal){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');}
}

function setImportError(msg){
  const e=document.getElementById('importError');
  if(e){
    e.textContent=msg||'';
    e.style.display=msg?'block':'none';
  }
}

function setImportLoading(msg='A ler ficheiro...'){
  const prev=document.getElementById('importPreview');
  if(prev)prev.innerHTML=`<div class="import-loading">${msg}</div>`;
  const btn=document.getElementById('importConfirmBtn');
  if(btn)btn.disabled=true;
}

function normalizeImportKey(k){
  return String(k||'').trim().toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/\s+/g,'_').replace(/[^\w]/g,'');
}

function parseMoneyValue(v){
  if(v===null||v===undefined||v==='')return NaN;
  if(typeof v==='number')return v;
  let s=String(v).trim();
  let neg=/^\(|-\s*/.test(s) || /\b(debito|d[eé]bito|saida|sa[ií]da|pagamento|compra)\b/i.test(s);
  s=s.replace(/[()]/g,'').replace(/[^\d,.\-]/g,'');
  if(!s)return NaN;
  const lastComma=s.lastIndexOf(',');
  const lastDot=s.lastIndexOf('.');
  if(lastComma>lastDot){ s=s.replace(/\./g,'').replace(',','.'); }
  else if(lastDot>lastComma){ s=s.replace(/,/g,''); }
  else{ s=s.replace(',','.'); }
  let n=parseFloat(s);
  if(isNaN(n))return NaN;
  if(neg && n>0)n=-n;
  return n;
}

function parseImportDate(v){
  if(!v)return today();
  if(typeof v==='number'){
    const d=new Date(Math.round((v-25569)*86400*1000));
    if(!isNaN(d))return d.toISOString().slice(0,10);
  }
  let s=String(v).trim();
  if(/^\d{4}-\d{2}-\d{2}/.test(s))return s.slice(0,10);
  let m=s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/);
  if(m){
    const dd=m[1].padStart(2,'0'), mm=m[2].padStart(2,'0');
    let yy=m[3]; if(yy.length===2)yy='20'+yy;
    return `${yy}-${mm}-${dd}`;
  }
  const d=new Date(s);
  if(!isNaN(d))return d.toISOString().slice(0,10);
  return today();
}

function detectDelimiter(text){
  const sample=text.split(/\r?\n/).slice(0,8).join('\n');
  const delims=[';',',','\t','|'];
  return delims.map(d=>[d,(sample.split(d).length-1)]).sort((a,b)=>b[1]-a[1])[0][0];
}

function splitCSVLine(line, delim){
  const out=[]; let cur='', q=false;
  for(let i=0;i<line.length;i++){
    const ch=line[i];
    if(ch==='"'){
      if(q && line[i+1]==='"'){cur+='"';i++;}
      else q=!q;
    }else if(ch===delim && !q){ out.push(cur);cur=''; }
    else cur+=ch;
  }
  out.push(cur);
  return out.map(x=>x.trim());
}

function parseCSVText(text){
  text=String(text||'').replace(/^\uFEFF/,'');
  const lines=text.split(/\r?\n/).filter(l=>l.trim());
  if(lines.length<2)return [];
  const delim=detectDelimiter(text);
  const aoa=lines.map(line=>splitCSVLine(line,delim));
  return rowsFromAOA(aoa);
}

function looksLikeHeader(arr){
  const joined=arr.map(normalizeImportKey).join('|');
  const hasDate=/data|date|dt/.test(joined);
  const hasValue=/valor|montante|amount|debito|credito|quantia/.test(joined);
  const hasDesc=/descricao|descri|historico|movimento|detalhe|narrativa|beneficiario|memo/.test(joined);
  return (hasDate&&hasValue) || (hasDesc&&hasValue);
}

function rowsFromAOA(aoa){
  if(!Array.isArray(aoa)||!aoa.length)return [];
  aoa=aoa.filter(r=>Array.isArray(r)&&r.some(c=>String(c??'').trim()!==''));
  if(!aoa.length)return [];
  let headerIndex=aoa.findIndex(r=>looksLikeHeader(r));
  if(headerIndex<0) headerIndex=0;
  const headers=aoa[headerIndex].map((h,i)=>String(h||`col_${i+1}`).trim()||`col_${i+1}`);
  return aoa.slice(headerIndex+1).map(r=>{
    const obj={};
    headers.forEach((h,i)=>obj[h]=r[i]??'');
    return obj;
  }).filter(o=>Object.values(o).some(v=>String(v??'').trim()!==''));
}

function findImportField(keys, candidates){
  const normalized=keys.map(k=>({raw:k,n:normalizeImportKey(k)}));
  for(const c of candidates){
    const cn=normalizeImportKey(c);
    const found=normalized.find(x=>x.n===cn || x.n.includes(cn) || cn.includes(x.n));
    if(found)return found.raw;
  }
  return '';
}

function inferCategoria(desc){
  const d=String(desc||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const rules=[
    [/restaurante|comida|aliment|cantina|supermerc|kero|candando|shoprite|padaria|pizza|burger|cafe|pastel/, '🍽️ Alimentação'],
    [/combust|gasolina|gasoleo|posto|pumangol|sonangol|total|taxi|yango|transporte|estacionamento/, '🚘 Transporte'],
    [/farmacia|clinica|hospital|consulta|medico|saude|laboratorio|exame/, '🩺 Saúde'],
    [/universidade|propina|escola|curso|educacao|livro|formacao/, '🎓 Educação'],
    [/internet|unitel|africell|movicel|tv|net|wifi|telefone|saldo/, '🌐 Internet'],
    [/energia|ende|electric|luz|agua|epal/, '💡 Energia'],
    [/renda|aluguer|condominio|casa|habitacao/, '🏠 Habitação'],
    [/marketing|anuncio|publicidade|facebook|instagram|meta ads/, '📣 Marketing'],
    [/imposto|taxa|multa|estado|agt/, '🧾 Administrativo'],
    [/perfume|cosmet|beleza|makeup|maquilhagem|salao|salao/, '🧘 Lazer']
  ];
  for(const [re,cat] of rules) if(re.test(d)) return (typeof ensureCategory==='function') ? ensureCategory(cat) : cat;
  return (typeof ensureCategory==='function') ? ensureCategory('📦 Outros') : '📦 Outros';
}

function inferTipo(desc, amount, raw){
  const d=String(desc||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const joined=JSON.stringify(raw||{}).toLowerCase();
  if(/salario|ordenado|recebido|credito|dep[oó]sito|entrada|transferencia recebida|cashin/.test(d+' '+joined)) return 'ganho';
  if(/pagamento|compra|debito|levantamento|saida|cashout|transferencia enviada/.test(d+' '+joined)) return 'gasto';
  return amount>=0?'ganho':'gasto';
}

function importDuplicateExists(row){
  const arr=row.tipo==='ganho'?S.ganhos:S.gastos;
  return (arr||[]).some(x=>String(x.data||'').slice(0,10)===row.data && Math.abs(Number(x.valor||0)-Math.abs(row.valor))<0.01 && String(x.desc||x.descricao||'').trim().toLowerCase()===String(row.desc||'').trim().toLowerCase());
}

function normalizeBankRows(rawRows){
  if(!rawRows||!rawRows.length)return [];
  const keys=Object.keys(rawRows[0]||{});
  const dateKey=findImportField(keys,['data','date','data_movimento','dt_movimento','data valor','data_operacao','col_1']);
  const descKey=findImportField(keys,['descricao','descrição','historico','histórico','movimento','detalhe','narrativa','beneficiario','beneficiário','memo','col_2']);
  const amountKey=findImportField(keys,['valor','montante','amount','quantia','valor_movimento','col_3']);
  const debitKey=findImportField(keys,['debito','débito','saida','saída','levantamento','valor_debito']);
  const creditKey=findImportField(keys,['credito','crédito','entrada','deposito','depósito','valor_credito']);
  const balanceKey=findImportField(keys,['saldo','balance','saldo_disponivel']);
  return rawRows.map((r,idx)=>{
    let amount=NaN;
    const debit=debitKey?parseMoneyValue(r[debitKey]):NaN;
    const credit=creditKey?parseMoneyValue(r[creditKey]):NaN;
    if(!isNaN(credit) && credit!==0) amount=Math.abs(credit);
    else if(!isNaN(debit) && debit!==0) amount=-Math.abs(debit);
    else amount=parseMoneyValue(amountKey?r[amountKey]:'');
    let desc=String((descKey?r[descKey]:'') || r['Descrição'] || r['descricao'] || r['Histórico'] || '').trim();
    if(!desc){
      const vals=Object.values(r).map(v=>String(v??'').trim()).filter(Boolean);
      desc=vals.find(v=>isNaN(parseMoneyValue(v)) && !/^\d{1,2}[\/.-]\d{1,2}/.test(v)) || `Movimento ${idx+1}`;
    }
    const data=parseImportDate(dateKey?r[dateKey]:'');
    if(isNaN(amount)||!desc)return null;
    const tipo=inferTipo(desc, amount, r);
    const valor=Math.abs(amount);
    const cat=tipo==='gasto'?inferCategoria(desc):'';
    const row={id:'imp_'+idx+'_'+Date.now(), selected:true, raw:r, data, desc, tipo, valor, cat, saldo:balanceKey?r[balanceKey]:'', duplicate:false};
    row.duplicate=importDuplicateExists(row);
    if(row.duplicate)row.selected=false;
    return row;
  }).filter(Boolean);
}

async function parseExtratoFile(file){
  IMPORT_LAST_FILE=file||null;
  setImportError(''); IMPORT_ROWS=[]; IMPORT_FILE_NAME=file?.name||'';
  const btn=document.getElementById('importConfirmBtn'); if(btn)btn.disabled=true;
  if(!file){
    const prev=document.getElementById('importPreview'); if(prev)prev.innerHTML='<div class="import-empty">Escolhe um ficheiro para iniciar a leitura.</div>';
    return;
  }
  setImportLoading('A ler ficheiro...');
  try{
    const ext=file.name.split('.').pop().toLowerCase();
    let rawRows=[];
    if(['csv','txt'].includes(ext)) rawRows=parseCSVText(await file.text());
    else if(['xls','xlsx'].includes(ext)){
      if(typeof XLSX==='undefined') throw new Error('Leitor de Excel indisponível. Tenta novamente com internet ativa ou exporta o extrato em CSV.');
      const ab=await file.arrayBuffer();
      const wb=XLSX.read(ab,{type:'array'});
      const ws=wb.Sheets[wb.SheetNames[0]];
      const aoa=XLSX.utils.sheet_to_json(ws,{header:1,defval:''});
      rawRows=rowsFromAOA(aoa);
    }else throw new Error('Formato não suportado. Use CSV, TXT, XLS ou XLSX.');
    IMPORT_ROWS=normalizeBankRows(rawRows);
    if(!IMPORT_ROWS.length)throw new Error('Não consegui identificar movimentos. Confirma se o ficheiro tem data, descrição e valor/débito/crédito.');
    renderImportPreview();
    showToast(`✅ ${IMPORT_ROWS.length} movimentos lidos. Confirma antes de importar.`);
  }catch(e){
    console.error(e);
    setImportError(e.message||'Erro ao ler ficheiro.');
    const prev=document.getElementById('importPreview'); if(prev)prev.innerHTML='<div class="import-empty error">Não foi possível criar a pré-visualização.</div>';
  }
}

function renderImportPreview(){
  const prev=document.getElementById('importPreview');
  const sum=document.getElementById('importSummary');
  const btn=document.getElementById('importConfirmBtn');
  if(!prev)return;
  const ganhos=IMPORT_ROWS.filter(r=>r.selected&&r.tipo==='ganho').reduce((a,r)=>a+r.valor,0);
  const gastos=IMPORT_ROWS.filter(r=>r.selected&&r.tipo==='gasto').reduce((a,r)=>a+r.valor,0);
  const selected=IMPORT_ROWS.filter(r=>r.selected).length;
  if(sum){
    sum.style.display='grid';
    sum.innerHTML=`<div><span>Movimentos</span><strong>${IMPORT_ROWS.length}</strong></div><div><span>Selecionados</span><strong>${selected}</strong></div><div><span>Ganhos</span><strong style="color:var(--green)">${fmtS(ganhos)}</strong></div><div><span>Gastos</span><strong style="color:var(--red)">${fmtS(gastos)}</strong></div>`;
  }
  if(btn)btn.disabled=!selected;
  const cats=(S.categorias&&S.categorias.length?S.categorias:DEFAULT_GASTO_CATS);
  const catOptions=cats.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('');
  prev.innerHTML=`<div class="import-table">${IMPORT_ROWS.map((r,i)=>`<div class="import-row ${r.duplicate?'dup':''}">
    <label class="import-check"><input type="checkbox" ${r.selected?'checked':''} onchange="IMPORT_ROWS[${i}].selected=this.checked;renderImportPreview()"/></label>
    <div class="import-main"><div class="import-desc">${esc(r.desc)} ${r.duplicate?'<span class="dup-badge">duplicado</span>':''}</div><div class="import-meta">${fmtD(r.data)} · ${r.tipo==='ganho'?'Entrada':'Saída'}</div></div>
    <select class="inp import-type" onchange="IMPORT_ROWS[${i}].tipo=this.value;renderImportPreview()"><option value="ganho" ${r.tipo==='ganho'?'selected':''}>Ganho</option><option value="gasto" ${r.tipo==='gasto'?'selected':''}>Gasto</option></select>
    <select class="inp import-cat" ${r.tipo==='ganho'?'disabled':''} onchange="IMPORT_ROWS[${i}].cat=this.value">${catOptions}</select>
    <input class="inp import-valor" type="number" value="${r.valor}" onchange="IMPORT_ROWS[${i}].valor=Math.abs(parseFloat(this.value)||0);renderImportPreview()"/>
  </div>`).join('')}</div>`;
  IMPORT_ROWS.forEach((r,i)=>{const sel=prev.querySelectorAll('.import-cat')[i]; if(sel&&r.cat)sel.value=r.cat;});
}

async function confirmImportExtrato(){
  setImportError('');
  if(!IMPORT_ROWS.length){
    const file=IMPORT_LAST_FILE || (document.getElementById('extrato-file')?.files?.[0]);
    if(!file){setImportError('Escolha primeiro um ficheiro de extrato.');showToast('⚠️ Escolha primeiro um ficheiro.');return;}
    await parseExtratoFile(file);
  }
  const rows=IMPORT_ROWS.filter(r=>r.selected);
  if(!rows.length){setImportError('Nenhum movimento selecionado para importar.');showToast('⚠️ Nenhum movimento selecionado.');return;}
  const btn=document.getElementById('importConfirmBtn'); if(btn){btn.disabled=true;btn.textContent='A importar...';}
  let ok=0, fail=0, skipped=0;
  try{
    rows.sort((a,b)=>String(a.data).localeCompare(String(b.data)));
    let tempSaldo=Number(_saldo||0);
    for(const r of rows){
      if(r.tipo==='ganho'){
        const row={descricao:r.desc,valor:r.valor,data:r.data,auto:false,attach_name:null,attach_type:null,attach_data:null};
        const saved=await dbInsert('ganhos',row);
        if(saved){S.ganhos.unshift({id:saved.id,desc:r.desc,valor:r.valor,data:r.data,attach:null});logEvent('import-ganho',`Importado ganho: ${r.desc}`,r.valor,{fonte:IMPORT_FILE_NAME});tempSaldo+=r.valor;ok++;}else fail++;
      }else{
        if(r.valor>tempSaldo){skipped++;continue;}
        const cat=(r.cat&&String(r.cat).trim())?r.cat:'📦 Outros';
        const row={descricao:r.desc,categoria:cat,valor:r.valor,data:r.data,extra_usado:0,attach_name:null,attach_type:null,attach_data:null};
        const saved=await dbInsert('gastos',row);
        if(saved){S.gastos.unshift({id:saved.id,desc:r.desc,cat,valor:r.valor,data:r.data,extra_usado:0,attach:null});logEvent('import-gasto',`Importado gasto: ${r.desc}`,r.valor,{categoria:cat,fonte:IMPORT_FILE_NAME});tempSaldo-=r.valor;ok++;}else fail++;
      }
    }
    saveCache();renderAll();updateHeader();renderHist();renderMonthTotalsBoxes();try{renderDash();}catch(e){}
    if(skipped) showToast(`✅ ${ok} importados. ${skipped} ignorados por saldo insuficiente.`,5500);
    else showToast(`✅ ${ok} movimentos importados${fail?` · ${fail} falharam`:''}.`,4500);
    closeImportExtratoModal();
  }catch(e){console.error(e);setImportError('Erro ao importar extrato. Verifica a ligação e tenta novamente.');showToast('⚠️ Erro ao importar extrato.');}
  finally{if(btn){btn.textContent='Importar selecionados';btn.disabled=false;}}
}
