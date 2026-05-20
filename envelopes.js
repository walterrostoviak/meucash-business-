// ═══════════════════════════════════════════════════
//  PIN
// ═══════════════════════════════════════════════════
const PIN_LEN=6;let pinBuf='',pinMode='',pinFirst='';
const getPin=()=>localStorage.getItem(PIN_KEY+(USER?.id||''));
const setPin=p=>localStorage.setItem(PIN_KEY+(USER?.id||''),p);
const clearPin=()=>localStorage.removeItem(PIN_KEY+(USER?.id||''));

function startPinFlow(){
  const pin=getPin();
  if(!pin){enterApp();return;}
  document.getElementById('pinScreen').classList.remove('hidden');
  document.getElementById('app').style.display='none';
  pinMode='login';
  document.getElementById('pinSubtitle').textContent='Insira o PIN de 6 dígitos';
  document.getElementById('pinSkipBtn').style.display='none';
  document.getElementById('pinSteps').textContent='';
  document.getElementById('pinHint').textContent='';document.getElementById('pinHint').className='pin-hint';
  pinBuf='';updatePinDots();
}

function enterApp(){
  console.log('[enterApp] showing app');
  const pin=document.getElementById('pinScreen');
  if(pin)pin.classList.add('hidden');
  const splash=document.getElementById('splash');
  if(splash)splash.classList.add('hidden');
  const auth=document.getElementById('authScreen');
  if(auth)auth.classList.add('hidden');
  const a=document.getElementById('app');
  if(a){
    a.style.cssText='display:flex;flex-direction:column;height:100%;';
  }
}

function startApp(){
  try{
    startPinFlow();
    const d=new Date();
    const dias=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
    const meses=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
    const dp=document.getElementById('datePill');
    if(dp)dp.textContent=`${dias[d.getDay()]}, ${d.getDate()} ${meses[d.getMonth()]}`;
    try{migrateCategoryIcons();}catch(e){console.warn('migrateCategoryIcons error:',e);}
    hidden=true;
    const eb=document.getElementById('eyeBtn');if(eb)eb.textContent='🙈';
    notifEnabled=localStorage.getItem('mc9_notif')==='1'&&('Notification' in window)&&Notification.permission==='granted';
    updateNotifUI();
    renderAll();
    updateHeader();
    renderDash();
    renderEnvelopes();
    renderRecurring();
    renderMonthTotalsBoxes();
    try{syncCategoryUIs();}catch(e){console.warn('syncCategoryUIs error:',e);}
    try{updateLastSync(lastSyncAt||'');}catch(e){console.warn('updateLastSync error:',e);}
  }catch(err){
    console.error('startApp error:',err);
    // Show app anyway even if render fails
    const a=document.getElementById('app');
    if(a){a.style.display='flex';a.style.flexDirection='column';a.style.height='100%';}
  }
}

function pinPress(d){const rem=pinLockedRemaining();if(rem>0){document.getElementById('pinHint').textContent=`Bloqueado por ${rem}s`;document.getElementById('pinHint').className='pin-hint err';return;}if(pinBuf.length>=PIN_LEN)return;pinBuf+=d;updatePinDots();if(pinBuf.length===PIN_LEN)setTimeout(processPin,130);}
function pinDel(){if(!pinBuf.length)return;pinBuf=pinBuf.slice(0,-1);updatePinDots();}
function updatePinDots(){for(let i=0;i<PIN_LEN;i++){const d=document.getElementById('pd'+i);if(d){d.classList.toggle('filled',i<pinBuf.length);d.classList.remove('error','shake');}}}
function pinError(msg){for(let i=0;i<PIN_LEN;i++){const d=document.getElementById('pd'+i);if(d){d.classList.add('error');setTimeout(()=>d.classList.add('shake'),0);}}const meta=getPinMeta();meta.errors=(meta.errors||0)+1;if(meta.errors>=5){meta.lockUntil=Date.now()+60000;meta.errors=0;msg='Muitas tentativas. Bloqueado por 1 minuto.';}setPinMeta(meta);document.getElementById('pinHint').textContent=msg;document.getElementById('pinHint').className='pin-hint err';pinBuf='';setTimeout(updatePinDots,700);}
function processPin(){
  if(pinMode==='login'){
    if(pinBuf===getPin()){setPinMeta({errors:0,lockUntil:0});document.getElementById('pinHint').textContent='✓ Correcto!';document.getElementById('pinHint').className='pin-hint ok';setTimeout(enterApp,300);}
    else pinError('PIN incorrecto.');
  }else if(pinMode==='setup1'){
    pinFirst=pinBuf;pinBuf='';pinMode='setup2';
    document.getElementById('pinSubtitle').textContent='Confirme o PIN';document.getElementById('pinSteps').textContent='Passo 2 de 2';document.getElementById('pinHint').textContent='Repita os 6 dígitos';document.getElementById('pinHint').className='pin-hint';updatePinDots();
  }else if(pinMode==='setup2'){
    if(pinBuf===pinFirst){setPin(pinBuf);document.getElementById('pinHint').textContent='✓ PIN criado!';document.getElementById('pinHint').className='pin-hint ok';setTimeout(enterApp,350);}
    else{pinError('PINs não coincidem.');pinFirst='';pinMode='setup1';document.getElementById('pinSubtitle').textContent='Crie um PIN de 6 dígitos';document.getElementById('pinSteps').textContent='Passo 1 de 2';}
  }else if(pinMode==='change_old'){
    if(pinBuf===getPin()){pinFirst='';pinBuf='';pinMode='change_new1';document.getElementById('pinSubtitle').textContent='Novo PIN';document.getElementById('pinSteps').textContent='Passo 2 de 3';document.getElementById('pinHint').textContent='';updatePinDots();}
    else pinError('PIN actual incorrecto.');
  }else if(pinMode==='change_new1'){pinFirst=pinBuf;pinBuf='';pinMode='change_new2';document.getElementById('pinSubtitle').textContent='Confirme o novo PIN';document.getElementById('pinSteps').textContent='Passo 3 de 3';updatePinDots();}
  else if(pinMode==='change_new2'){
    if(pinBuf===pinFirst){setPin(pinBuf);document.getElementById('pinHint').textContent='✓ PIN alterado!';document.getElementById('pinHint').className='pin-hint ok';setTimeout(()=>{document.getElementById('pinScreen').classList.add('hidden');updatePinSettings();},350);}
    else{pinError('PINs não coincidem.');pinFirst='';pinMode='change_new1';document.getElementById('pinSubtitle').textContent='Novo PIN';document.getElementById('pinSteps').textContent='Passo 2 de 3';}
  }
}
function pinSkip(){enterApp();}
function openPinSetup(){
  document.getElementById('app').style.display='none';document.getElementById('pinScreen').classList.remove('hidden');
  pinBuf='';pinFirst='';
  if(getPin()){pinMode='change_old';document.getElementById('pinSubtitle').textContent='PIN actual (6 dígitos)';document.getElementById('pinSteps').textContent='Passo 1 de 3';document.getElementById('pinSkipBtn').style.display='none';}
  else{pinMode='setup1';document.getElementById('pinSubtitle').textContent='Crie um PIN de 6 dígitos';document.getElementById('pinSteps').textContent='Passo 1 de 2';document.getElementById('pinSkipBtn').style.display='block';}
  document.getElementById('pinHint').textContent='';document.getElementById('pinHint').className='pin-hint';updatePinDots();
}
function removePin(){if(!confirm('Remover o PIN?'))return;clearPin();updatePinSettings();showToast('PIN removido');}
function updatePinSettings(){
  const has=!!getPin();
  document.getElementById('pinStatusText').textContent=has?'PIN activo (6 dígitos) ✓':'Não configurado';
  document.getElementById('pinActionBtn').textContent=has?'Alterar':'Configurar';
  document.getElementById('removePinRow').style.display=has?'flex':'none';
}

// Lock on hide
document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState==='hidden'){hiddenAt=Date.now();}
  else{if(!getPin())return;if((Date.now()-hiddenAt)/1000>=10){document.getElementById('app').style.display='none';document.getElementById('pinScreen').classList.remove('hidden');pinMode='login';document.getElementById('pinSubtitle').textContent='Insira o PIN de 6 dígitos';document.getElementById('pinSkipBtn').style.display='none';document.getElementById('pinSteps').textContent='';document.getElementById('pinHint').textContent='';document.getElementById('pinHint').className='pin-hint';pinBuf='';updatePinDots();}}
});

// Back button
window.addEventListener('popstate',handleBack);history.pushState(null,'',location.href);
function handleBack(){history.pushState(null,'',location.href);if(currentPage!=='dash'){switchPage('dash');showToast('Toque novamente para sair');return;}const now=Date.now();if(now-lastBackTime<2200){if(navigator.app&&navigator.app.exitApp)navigator.app.exitApp();else window.close();}else{lastBackTime=now;showToast('Toque novamente para sair');}}

// Guard
function openGuard(subtitle,ctx){if(!getPin()){executeGuardAction(ctx);return;}guardCtx=ctx;guardBuf='';document.getElementById('guardSubtitle').textContent=subtitle||'PIN para continuar';document.getElementById('guardHint').textContent='';document.getElementById('guardHint').className='pin-hint';for(let i=0;i<PIN_LEN;i++){const d=document.getElementById('gd'+i);if(d){d.classList.remove('filled','error','shake');}}document.getElementById('pinGuard').classList.add('open');}
function guardPress(d){if(guardBuf.length>=PIN_LEN)return;guardBuf+=d;updateGuardDots();if(guardBuf.length===PIN_LEN)setTimeout(processGuard,130);}
function guardDel(){if(!guardBuf.length)return;guardBuf=guardBuf.slice(0,-1);updateGuardDots();}
function updateGuardDots(){for(let i=0;i<PIN_LEN;i++){const d=document.getElementById('gd'+i);if(d)d.classList.toggle('filled',i<guardBuf.length);}}
function processGuard(){
  if(guardBuf===getPin()){document.getElementById('pinGuard').classList.remove('open');const ctx=guardCtx;guardCtx=null;guardBuf='';setTimeout(()=>executeGuardAction(ctx),80);}
  else{for(let i=0;i<PIN_LEN;i++){const d=document.getElementById('gd'+i);if(d){d.classList.add('error');setTimeout(()=>d.classList.add('shake'),0);}}document.getElementById('guardHint').textContent='PIN incorrecto';document.getElementById('guardHint').className='pin-hint err';guardBuf='';setTimeout(updateGuardDots,700);}
}
function closeGuard(){document.getElementById('pinGuard').classList.remove('open');guardCtx=null;guardBuf='';}

async function executeGuardAction(ctx){
  if(!ctx)return;
  if(ctx.action==='del-ganho'){const it=S.ganhos.find(x=>x.id===ctx.id);if(!it||!askConfirmDelete(it.desc,it.valor))return;await dbDelete('ganhos',ctx.id);S.ganhos=S.ganhos.filter(x=>x.id!==ctx.id);logEvent('apagado-ganho',it.desc,it.valor);saveCache();renderGanhos();updateHeader();renderEnvelopes();renderHist();renderMonthTotalsBoxes();showToast('🗑️ Ganho removido');}
  else if(ctx.action==='del-gasto'){const it=S.gastos.find(x=>x.id===ctx.id);if(!it||!askConfirmDelete(it.desc,it.valor))return;await dbDelete('gastos',ctx.id);S.gastos=S.gastos.filter(x=>x.id!==ctx.id);logEvent('apagado-gasto',it.desc,it.valor);saveCache();renderGastos();updateHeader();renderEnvelopes();renderHist();renderMonthTotalsBoxes();showToast('🗑️ Gasto removido');}
  else if(ctx.action==='del-devo'){const it=S.devo.find(x=>x.id===ctx.id);if(!it||!askConfirmDelete(it.nome,it.valor))return;await dbDelete('devo',ctx.id);S.devo=S.devo.filter(x=>x.id!==ctx.id);logEvent('apagado-divida',it.nome,it.valor);saveCache();renderDevo();updateHeader();renderHist();showToast('🗑️ Dívida removida');}
  else if(ctx.action==='del-mdev'){const it=S.medevem.find(x=>x.id===ctx.id);if(!it||!askConfirmDelete(it.nome,it.valor))return;await dbDelete('medevem',ctx.id);S.medevem=S.medevem.filter(x=>x.id!==ctx.id);logEvent('apagado-credito',it.nome,it.valor);saveCache();renderMeDeve();updateHeader();renderHist();showToast('🗑️ Devedor removido');}
  else if(ctx.action==='del-nota'){const it=S.notas.find(x=>x.id===ctx.id);if(!it||!askConfirmDelete(it.titulo,0))return;await dbDelete('notas',ctx.id);S.notas=S.notas.filter(x=>x.id!==ctx.id);logEvent('apagado-nota',it.titulo,0);saveCache();renderNotas();renderHist();showToast('🗑️ Nota removida');}
  else if(ctx.action==='del-env'){const it=S.envelopes.find(x=>x.id===ctx.id);if(!it||!askConfirmDelete(it.nome,it.alocado))return;await dbDelete('envelopes',ctx.id);S.envelopes=S.envelopes.filter(x=>x.id!==ctx.id);logEvent('apagado-categoria',it.nome,it.alocado);saveCache();renderEnvelopes();renderHist();showToast('🗑️ Categoria removida');}
  else if(ctx.action==='edit-ganho')openEditModal('ganho',ctx.id);
  else if(ctx.action==='edit-gasto')openEditModal('gasto',ctx.id);
  else if(ctx.action==='edit-devo')openEditModal('devo',ctx.id);
  else if(ctx.action==='edit-mdev')openEditModal('mdev',ctx.id);
}

document.addEventListener('change',e=>{});