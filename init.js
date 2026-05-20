(function(){
  let mcReloadingForSW=false;
  if('serviceWorker' in navigator){
    navigator.serviceWorker.addEventListener('controllerchange',()=>{
      if(mcReloadingForSW) return;
      mcReloadingForSW=true;
      setTimeout(()=>location.reload(),350);
    });
  }
  let deferredPrompt = null;
  const ua = navigator.userAgent || '';
  const isIOS = /iphone|ipad|ipod/i.test(ua);
  function isStandalone(){return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;}
  function ensureInstallBanner(){
    if (document.getElementById('pwaInstallBanner') || isStandalone()) return;
    const banner = document.createElement('div');
    banner.id = 'pwaInstallBanner';
    banner.className = 'pwa-install-banner hidden';
    banner.innerHTML = `
      <div class="pwa-install-copy">
        <strong>Instalar MeuCash</strong>
        <span>${isIOS ? 'No iPhone: Partilhar → Adicionar ao ecrã principal.' : 'Instala o MeuCash para abrir como aplicação.'}</span>
      </div>
      <div class="pwa-install-actions">
        <button type="button" class="pwa-install-btn" id="pwaInstallBtn">${isIOS ? 'Como instalar' : 'Instalar'}</button>
        <button type="button" class="pwa-dismiss-btn" id="pwaDismissBtn" aria-label="Fechar">×</button>
      </div>`;
    document.body.appendChild(banner);
    document.getElementById('pwaDismissBtn')?.addEventListener('click', () => {
      banner.classList.add('hidden');
      sessionStorage.setItem('meucash_pwa_banner_closed_session', '1');
    });
    document.getElementById('pwaInstallBtn')?.addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice.catch(()=>null);
        deferredPrompt = null;
        banner.classList.add('hidden');
        return;
      }
      if(isIOS){
        alert('Para instalar no iPhone:\n\n1. Toca no botão Partilhar do Safari.\n2. Escolhe “Adicionar ao ecrã principal”.\n3. Confirma em “Adicionar”.');
      }
    });
  }
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    ensureInstallBanner();
    if (sessionStorage.getItem('meucash_pwa_banner_closed_session') !== '1') setTimeout(()=>document.getElementById('pwaInstallBanner')?.classList.remove('hidden'), 1200);
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    document.getElementById('pwaInstallBanner')?.classList.add('hidden');
    if (typeof showToast === 'function') showToast('MeuCash instalado com sucesso.');
  });
  window.addEventListener('load',()=>{
    if(isIOS && !isStandalone() && sessionStorage.getItem('meucash_pwa_banner_closed_session') !== '1'){
      ensureInstallBanner();
      setTimeout(()=>document.getElementById('pwaInstallBanner')?.classList.remove('hidden'), 1800);
    }
  });

  async function mcPwaResume(){
    try{
      if(typeof forceReconnect === 'function' && navigator.onLine){
        const last=Number(sessionStorage.getItem('mc_resume_reconnect')||0);
        if(Date.now()-last>45000){
          sessionStorage.setItem('mc_resume_reconnect',String(Date.now()));
          setTimeout(()=>forceReconnect().catch(()=>{}),500);
        }
      }
    }catch(e){}
  }
  window.addEventListener('pageshow', mcPwaResume);
  document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible') mcPwaResume(); });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js?v=15').then(reg=>{try{reg.update();}catch(e){}}).catch(err => console.warn('Service worker não registado:', err));
    });
  }
})();
