// ═══════════════════════════════════════════════════
//  NOTIFICATIONS
// ═══════════════════════════════════════════════════
async function toggleNotif(){
  if(notifEnabled){
    localStorage.setItem('mc9_notif','0');notifEnabled=false;updateNotifUI();showToast('🔕 Notificações desactivadas');
  }else{
    if(!('Notification' in window)){showToast('⚠️ Não suportado neste browser');return;}
    if(Notification.permission==='denied'){showToast('⚠️ Notificações bloqueadas nas definições do browser');return;}
    const r=await Notification.requestPermission();
    if(r!=='granted'){showToast('⚠️ Permissão negada');return;}
    localStorage.setItem('mc9_notif','1');notifEnabled=true;updateNotifUI();
    sendNotif('MeuCash 🔔','Alertas de vencimentos e plafond activados!');
    checkNotifs();showToast('🔔 Notificações activadas!');
  }
}
function updateNotifUI(){const s=document.getElementById('notifStatus'),b=document.getElementById('notifBtn');if(s)s.textContent=notifEnabled?'Activadas ✓':'Desactivadas';if(b)b.textContent=notifEnabled?'Desactivar':'Activar';}
function sendNotif(t,b){if(!notifEnabled||Notification.permission!=='granted')return;try{new Notification(t,{body:b,tag:'mc9-'+Date.now()});}catch(e){}}
function checkNotifs(){
  if(!notifEnabled)return;
  const now=new Date();
  // Dívidas a pagar
  S.devo.filter(x=>x.status!=='pago'&&x.entrega).forEach(x=>{
    const diff=Math.round((new Date(x.entrega)-now)/864e5);
    const r=fmt(x.valor-(x.pago||0));
    if(diff<0)sendNotif('🚨 Dívida em atraso!',`${x.nome} — ${r} — Venceu há ${Math.abs(diff)} dia(s)`);
    else if(diff===0)sendNotif('⚠️ Dívida vence HOJE!',`${x.nome} — ${r} — ${fmtD(x.entrega)}`);
    else if(diff<=7)sendNotif('⏰ Dívida a vencer!',`${x.nome} — ${r} — Faltam ${diff} dia(s) (${fmtD(x.entrega)})`);
  });
  // Valores a receber — agora também com 7 dias
  S.medevem.filter(x=>x.status!=='recebido'&&x.entrega).forEach(x=>{
    const diff=Math.round((new Date(x.entrega)-now)/864e5);
    const r=fmt(x.valor-(x.pago||0));
    if(diff<0)sendNotif('💙 Recebimento atrasado!',`${x.nome} — ${r} — Venceu há ${Math.abs(diff)} dia(s)`);
    else if(diff===0)sendNotif('💙 Receber HOJE!',`${x.nome} — ${r} — ${fmtD(x.entrega)}`);
    else if(diff<=7)sendNotif('💙 Recebimento a chegar!',`${x.nome} — ${r} — Faltam ${diff} dia(s) (${fmtD(x.entrega)})`);
  });
  // Orçamentos
  S.budgets.forEach(b=>{
    const spent=S.gastos.filter(g=>g.cat===b.cat&&getMonthKey(g.data)===curMonth()).reduce((a,g)=>a+g.valor,0);
    const pct=(spent/b.limit)*100;
    if(pct>=100)sendNotif('🔴 Orçamento ultrapassado!',`${b.cat.split(' ').slice(1).join(' ')} — ${fmtS(spent)} de ${fmtS(b.limit)}`);
    else if(pct>=80)sendNotif('🟡 Quase no limite!',`${b.cat.split(' ').slice(1).join(' ')}: ${Math.round(pct)}%`);
  });
  // Gastos acima de 80% dos ganhos do mês
  const gM=S.ganhos.filter(x=>getMonthKey(x.data)===curMonth()).reduce((a,x)=>a+x.valor,0);
  const gsM=S.gastos.filter(x=>getMonthKey(x.data)===curMonth()).reduce((a,x)=>a+x.valor,0);
  if(gM>0&&(gsM/gM)>=0.8)sendNotif('📊 Atenção aos gastos!',`Gastaste ${Math.round((gsM/gM)*100)}% dos ganhos deste mês`);
}
setTimeout(()=>{if(notifEnabled)checkNotifs();},3000);setInterval(()=>{if(notifEnabled)checkNotifs();},3600000);