// ═══════════════════════════════════════════════════
//  EXPORT / RELATÓRIOS
// ═══════════════════════════════════════════════════
function safeCell(v=''){
  return String(v??'').replace(/\t/g,' ').replace(/\r?\n/g,' ').trim();
}
function csvCell(v=''){
  const s=String(v??'').replace(/\r?\n/g,' ').trim();
  return /[",;\n]/.test(s)?`"${s.replace(/"/g,'""')}"`:s;
}
function reportSections(tipo='movimento'){
  if(tipo==='ganho'){
    return [{title:'RELATÓRIO DE GANHOS',headers:['Data','Hora','Descrição','Valor'],rows:S.ganhos.map(x=>[fmtD(x.data),'',x.desc,x.valor])}];
  }
  if(tipo==='gasto'){
    return [{title:'RELATÓRIO DE GASTOS',headers:['Data','Hora','Descrição','Categoria','Valor','Extra usado'],rows:S.gastos.map(x=>[fmtD(x.data),'',x.desc,x.cat,x.valor,x.extra_usado||0])}];
  }
  if(tipo==='pagamento'){
    const rows=[];
    S.devo.forEach(d=>{
      (d.pagamentos||[]).forEach(p=>rows.push([fmtD(p.data),p.hora||'',`Pagamento a ${d.nome}`,p.tipo||'',p.nota||'',p.valor]));
    });
    S.medevem.forEach(m=>{
      (m.pagamentos||[]).forEach(p=>rows.push([fmtD(p.data),p.hora||'',`Recebimento de ${m.nome}`,p.tipo||'',p.nota||'',p.valor]));
    });
    return [{title:'RELATÓRIO DE PAGAMENTOS',headers:['Data','Hora','Descrição','Tipo','Nota','Valor'],rows}];
  }
  const events=(auditLog||[]).map(x=>[
    fmtD((x.when||today()).slice(0,10)),
    x.when?new Date(x.when).toLocaleTimeString('pt-AO',{hour:'2-digit',minute:'2-digit'}):'',
    x.descricao||x.nome||x.tipo,
    x.tipo||'',
    x.valor||0
  ]);
  return [{title:'RELATÓRIO DE MOVIMENTOS',headers:['Data','Hora','Descrição exata','Tipo','Valor'],rows:events}];
}
function reportFilename(tipo,ext){
  const labels={pagamento:'pagamentos',gasto:'gastos',ganho:'ganhos',movimento:'movimentos'};
  const now=new Date().toISOString().slice(0,10);
  return `MeuCash_relatorio_${labels[tipo]||tipo}_${now}.${ext}`;
}
function downloadReport(filename,sections,format='xls'){
  const bom='\uFEFF';
  let content='';
  if(format==='csv'){
    sections.forEach((sec,idx)=>{
      if(idx)content+='\r\n';
      content+=csvCell(sec.title)+'\r\n';
      content+=sec.headers.map(csvCell).join(';')+'\r\n';
      sec.rows.forEach(r=>{content+=r.map(csvCell).join(';')+'\r\n';});
    });
  }else{
    sections.forEach(sec=>{
      content+=`=== ${sec.title} ===\r\n`;
      content+=sec.headers.join('\t')+'\r\n';
      sec.rows.forEach(r=>{content+=r.map(safeCell).join('\t')+'\r\n';});
      content+='\r\n';
    });
  }
  const type=format==='csv'?'text/csv;charset=utf-8':'text/tab-separated-values;charset=utf-8';
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([bom+content],{type}));
  a.download=filename;
  document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),200);
  showToast(format==='csv'?'📄 CSV exportado!':'📊 Excel exportado!');
}
function exportRelatorio(tipo='movimento',format='xls'){
  const ext=format==='csv'?'csv':'xls';
  downloadReport(reportFilename(tipo,ext),reportSections(tipo),format);
  closeReportsMenu();
}
function toggleReportsMenu(ev){
  if(ev)ev.stopPropagation();
  const menu=document.getElementById('reportsMenu');
  if(menu)menu.classList.toggle('open');
}
function closeReportsMenu(){
  const menu=document.getElementById('reportsMenu');
  if(menu)menu.classList.remove('open');
}
document.addEventListener('click',e=>{
  const wrap=document.querySelector('.report-menu-wrap');
  if(wrap&&!wrap.contains(e.target))closeReportsMenu();
});
function exportExcel(){return exportRelatorio('movimento','xls');}
function exportPDF(){
  const g=S.ganhos.reduce((a,x)=>a+x.valor,0),gs=S.gastos.reduce((a,x)=>a+x.valor,0),liq=g-gs;
  const html=`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>MeuCash — PDF</title><style>body{font-family:Arial,sans-serif;margin:24px;font-size:12px;color:#111}h1{color:#00b377;margin:0 0 6px}h2{color:#0b63b6;margin:18px 0 8px;border-bottom:1px solid #ddd;padding-bottom:4px}table{width:100%;border-collapse:collapse;font-size:11px}th,td{padding:6px 8px;border-bottom:1px solid #e8e8e8;text-align:left}.sum{display:flex;gap:10px;margin:12px 0 8px}.box{background:#f5f7fb;border-radius:8px;padding:10px 14px;min-width:130px}.footer{position:fixed;left:20px;bottom:14px;font-weight:700}.btn{background:#00b377;color:#fff;border:none;border-radius:8px;padding:10px 18px;cursor:pointer;margin-top:18px}@media print{.btn{display:none}}</style></head><body><h1>MeuCash</h1><div>${new Date().toLocaleDateString('pt-AO')}</div><div class="sum"><div class="box"><b>Ganhos</b><div>Kz ${g.toLocaleString('pt-AO')}</div></div><div class="box"><b>Gastos</b><div>Kz ${gs.toLocaleString('pt-AO')}</div></div></div><h2>Ganhos</h2><table><tr><th>Data</th><th>Descrição</th><th>Valor</th></tr>${S.ganhos.map(x=>`<tr><td>${fmtD(x.data)}</td><td>${esc(x.desc)}</td><td>Kz ${Number(x.valor||0).toLocaleString('pt-AO')}</td></tr>`).join('')}</table><h2>Gastos</h2><table><tr><th>Data</th><th>Descrição</th><th>Categoria</th><th>Valor</th></tr>${S.gastos.map(x=>`<tr><td>${fmtD(x.data)}</td><td>${esc(x.desc)}</td><td>${esc(x.cat)}</td><td>Kz ${Number(x.valor||0).toLocaleString('pt-AO')}</td></tr>`).join('')}</table><div class="footer">Valor líquido: Kz ${liq.toLocaleString('pt-AO')}</div><button class="btn" onclick="window.print()">Guardar no dispositivo / PDF</button></body></html>`;
  const w=window.open('','_blank');if(w){w.document.write(html);w.document.close();showToast('📄 PDF preparado para guardar');}else showToast('⚠️ Permite popups para exportar PDF');
}
function exportJSON(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:'application/json'}));a.download='MeuCash-backup.json';document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),200);showToast('💾 JSON exportado!');}
