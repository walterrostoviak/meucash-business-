<!DOCTYPE html>
<html lang="pt">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="theme-color" content="#050c18">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="MeuCash">
<title>MeuCash</title>
<link rel="manifest" href="/manifest.webmanifest?v=38">
<link rel="icon" href="/assets/icons/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/icons/icon.svg">
<meta name="mobile-web-app-capable" content="yes">
<meta name="application-name" content="MeuCash">
<meta name="msapplication-TileColor" content="#0F172A">

<!-- Supabase SDK -->
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"></script>

<!-- Styles -->
<link rel="stylesheet" href="css/style.css?v=38">
</head>
<body>

<!-- SPLASH -->
<div id="splash">
  <div class="splash-logo">MeuCash</div>
  <div class="splash-msg" id="splashMsg">A carregar...</div>
  <div class="spinner"></div>
</div>

<!-- AUTH SCREEN -->
<div id="authScreen" class="hidden">

  <!-- DESKTOP: coluna esquerda com features -->
  <div class="auth-features auth-enter-anim">
    <div class="auth-brand">
      <div class="auth-brand-icon">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
      </div>
      <span class="auth-brand-name">meuCash</span>
    </div>
    <div class="auth-feature-list">
      <div class="auth-feature-item">
        <div class="auth-feature-icon green">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <div>
          <div class="auth-feature-title">Dados sincronizados e seguros</div>
          <div class="auth-feature-sub">As informações ficam protegidas e disponíveis nos teus dispositivos.</div>
        </div>
      </div>
      <div class="auth-feature-item">
        <div class="auth-feature-icon blue">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
        </div>
        <div>
          <div class="auth-feature-title">Desenvolvido para uso pessoal e empresarial</div>
          <div class="auth-feature-sub">Organiza cobranças, despesas e controlo financeiro num ambiente profissional.</div>
        </div>
      </div>
      <div class="auth-feature-item">
        <div class="auth-feature-icon teal">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        </div>
        <div>
          <div class="auth-feature-title">Experiência moderna e suporte contínuo</div>
          <div class="auth-feature-sub">Fluxo rápido, visual limpo e pronto para evoluir com o teu negócio.</div>
        </div>
      </div>
    </div>
  </div>

  <!-- FORMULÁRIO (mobile: full width | desktop: coluna direita) -->
  <div class="auth-inner auth-enter-anim">
    <!-- Logo visível só em mobile -->
    <div class="auth-logo auth-logo-mobile">MeuCash 💰</div>
    <div class="auth-tagline auth-tagline-mobile">Gestão financeira pessoal.<br>Os teus dados sincronizados em todos os dispositivos.</div>

    <div class="auth-tabs" style="width:100%">
      <div class="auth-tab active" id="tab-login" onclick="authSwitchTab('login')">Entrar</div>
      <div class="auth-tab" id="tab-signup" onclick="authSwitchTab('signup')">Criar Conta</div>
      <div class="auth-tab" id="tab-member" onclick="authSwitchTab('member')">Colaborador</div>
    </div>

    <!-- LOGIN -->
    <div id="authLogin" style="width:100%">
      <input class="auth-inp" id="l-email" list="savedEmails" type="email" inputmode="email" placeholder="Email" autocomplete="email username"/>
      <datalist id="savedEmails"></datalist>
      <div class="auth-pass-wrap">
        <input class="auth-inp" id="l-pass" type="password" placeholder="Palavra-passe" autocomplete="current-password" style="margin-bottom:0;padding-right:46px"/>
        <button type="button" class="pass-toggle-btn" onclick="togglePassVisibility('l-pass','eye-login')" tabindex="-1">
          <svg id="eye-login" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
        </button>
      </div>
      <div class="auth-row">
        <label class="auth-check"><input type="checkbox" id="rememberPassword"/> Guardar senha neste navegador</label>
        <span class="auth-link" onclick="doResetPassword()">Esqueceu a palavra-passe?</span>
      </div>
      <button class="auth-btn" id="loginBtn" onclick="doLogin()"><span class="btn-label">Entrar →</span><span class="btn-spinner"></span></button>
      <div class="saved-email-wrap"><div style="font-size:11px;color:var(--muted)">Emails usados neste navegador</div><div class="saved-email-list" id="savedEmailChips"></div></div>
      <div class="auth-err" id="loginErr"></div>
    </div>

    <!-- LOGIN COLABORADOR -->
    <div id="authMember" style="width:100%;display:none">
      <div style="text-align:center;margin-bottom:16px">
        <div style="font-size:13px;color:var(--muted)">Acesso exclusivo para colaboradores de empresas</div>
      </div>
      <input class="auth-inp" id="m-username" type="text" placeholder="Username (ex: valter.fonseca)" autocomplete="username" autocapitalize="none"/>
      <div class="auth-pass-wrap">
        <input class="auth-inp" id="m-pass" type="password" placeholder="Senha" autocomplete="current-password" style="margin-bottom:0;padding-right:46px"/>
        <button type="button" class="pass-toggle-btn" onclick="togglePassVisibility('m-pass','eye-member')" tabindex="-1">
          <svg id="eye-member" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
        </button>
      </div>
      <button class="auth-btn" id="memberLoginBtn" onclick="doMemberLogin()" style="margin-top:12px"><span class="btn-label">Entrar como Colaborador →</span><span class="btn-spinner"></span></button>
      <div class="auth-err" id="memberErr"></div>
    </div>

    <!-- SIGNUP -->
    <div id="authSignup" style="width:100%;display:none">
      
      <div class="profile-type-selector" id="profileTypeSelector">
        <div class="profile-type-title">Como pretende usar o MeuCash?</div>
        <div class="profile-type-grid">
          <button type="button" class="profile-type-card active" data-profile-type="personal" onclick="selectProfileType('personal')">
            <div class="profile-type-icon">👤</div>
            <div>
              <strong>Pessoal</strong>
              <span>Gastos, ganhos, dívidas e metas pessoais</span>
            </div>
          </button>
          <button type="button" class="profile-type-card" data-profile-type="business" onclick="selectProfileType('business')">
            <div class="profile-type-icon">🏢</div>
            <div>
              <strong>Empresarial</strong>
              <span>Receitas, despesas, clientes, faturas e cobranças</span>
            </div>
          </button>
        </div>
      </div>

      <input class="auth-inp" id="s-nome" type="text" placeholder="Nome completo" autocomplete="name"/>
      <input class="auth-inp business-signup-field" id="s-company-name" type="text" placeholder="Nome da empresa" autocomplete="organization" style="display:none"/>
      <input class="auth-inp" id="s-email" type="email" inputmode="email" placeholder="Email" autocomplete="email"/>
      <div class="auth-pass-wrap">
        <input class="auth-inp" id="s-pass" type="password" placeholder="Palavra-passe (mín. 6 caracteres)" autocomplete="new-password" style="margin-bottom:0;padding-right:46px"/>
        <button type="button" class="pass-toggle-btn" onclick="togglePassVisibility('s-pass','eye-signup1')" tabindex="-1">
          <svg id="eye-signup1" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
        </button>
      </div>
      <div class="auth-pass-wrap">
        <input class="auth-inp" id="s-pass2" type="password" placeholder="Confirmar palavra-passe" autocomplete="new-password" style="margin-bottom:0;padding-right:46px"/>
        <button type="button" class="pass-toggle-btn" onclick="togglePassVisibility('s-pass2','eye-signup2')" tabindex="-1">
          <svg id="eye-signup2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
        </button>
      </div>
      <button class="auth-btn" id="signupBtn" onclick="doSignup()"><span class="btn-label">Criar Conta →</span><span class="btn-spinner"></span></button>
      <div class="auth-err" id="signupErr"></div>
      <div class="auth-ok" id="signupOk"></div>
    </div>

    <div class="auth-footer">
      Ao usar o MeuCash, os teus dados ficam guardados<br>em segurança no servidor Supabase.
    </div>
  </div><!-- end auth-inner -->
</div>


<!-- BUSINESS APP -->
<div id="businessApp" class="business-app" style="display:none">
  <aside class="business-sidebar">
    <div class="business-brand">MeuCash <span>Business</span></div>
    <div class="sidebar-role-badge" id="sidebarRoleBadge"></div>
    <button class="business-nav active" data-bpage="bdash" onclick="switchBusinessPage('bdash')">▦ Dashboard</button>
    <button class="business-nav nav-perm" data-perm="receitas" data-bpage="breceitas" onclick="switchBusinessPage('breceitas')">↗ Receitas</button>
    <button class="business-nav nav-perm" data-perm="despesas" data-bpage="bdespesas" onclick="switchBusinessPage('bdespesas')">↘ Despesas</button>
    <button class="business-nav nav-perm" data-perm="clientes" data-bpage="bclientes" onclick="switchBusinessPage('bclientes')">👥 Clientes</button>
    <button class="business-nav nav-perm" data-perm="faturas" data-bpage="bfaturas" onclick="switchBusinessPage('bfaturas')">▤ Faturas</button>
    <button class="business-nav nav-perm" data-perm="cobrancas" data-bpage="bcobrancas" onclick="switchBusinessPage('bcobrancas')">◉ Cobranças</button>
    <button class="business-nav nav-perm" data-perm="rh" data-bpage="brh" onclick="switchBusinessPage('brh')">👤 RH</button>
    <button class="business-nav nav-admin-only" data-bpage="bequipa" onclick="switchBusinessPage('bequipa')">🏢 Equipa</button>
    <button class="business-nav nav-perm" data-perm="relatorios" data-bpage="brelatorios" onclick="switchBusinessPage('brelatorios')">▥ Relatórios</button>
    <button class="business-nav nav-admin-only" data-bpage="bconfig" onclick="switchBusinessPage('bconfig')">⚙ Definições</button>
  </aside>

  <main class="business-main">
    <header class="business-top">
      <div>
        <h1 id="businessTitle">Dashboard Empresarial</h1>
        <p id="businessCompanyName">Gestão financeira do negócio</p>
      </div>
      <div class="business-actions">
        <button class="business-ghost" onclick="loadBusinessData()">Atualizar</button>
        <button class="business-primary" onclick="switchBusinessPage('bfaturas')">Nova fatura</button>
      </div>
    </header>

    <section class="business-page active" id="bpage-bdash">
      <div class="business-kpis">
        <div class="business-kpi"><span>Receitas</span><strong id="bkpiReceitas">Kz 0</strong><small>entradas registadas</small></div>
        <div class="business-kpi"><span>Despesas</span><strong id="bkpiDespesas">Kz 0</strong><small>saídas registadas</small></div>
        <div class="business-kpi"><span>Resultado</span><strong id="bkpiResultado">Kz 0</strong><small>receitas - despesas</small></div>
        <div class="business-kpi"><span>A receber</span><strong id="bkpiReceber">Kz 0</strong><small>cobranças pendentes</small></div>
      </div>

      <div class="business-grid">
        <div class="business-card business-card-large">
          <div class="business-card-head">
            <h2>Fluxo de caixa</h2>
            <span>Visão executiva</span>
          </div>
          <div class="business-placeholder">
            O gráfico empresarial será alimentado por receitas, despesas e faturas.
          </div>
        </div>

        <div class="business-card">
          <div class="business-card-head">
            <h2>Alertas</h2>
            <span>Próximas ações</span>
          </div>
          <div id="businessAlerts" class="business-list"></div>
        </div>

        <div class="business-card">
          <div class="business-card-head">
            <h2>Atalhos rápidos</h2>
            <span>Operações frequentes</span>
          </div>
          <div class="business-shortcuts">
            <button onclick="switchBusinessPage('bclientes')">Novo cliente</button>
            <button onclick="switchBusinessPage('bfaturas')">Gerar fatura</button>
            <button onclick="switchBusinessPage('bequipa')">Adicionar equipa</button>
            <button onclick="switchBusinessPage('brelatorios')">Relatórios</button>
          </div>
        </div>
      </div>
    </section>

    <section class="business-page" id="bpage-breceitas">
      <div class="business-card"><h2>Receitas</h2><p>Área empresarial para registo e gestão de receitas.</p></div>
    </section>

    <section class="business-page" id="bpage-bdespesas">
      <div class="business-card"><h2>Despesas</h2><p>Área empresarial para despesas, comprovativos e aprovações futuras.</p></div>
    </section>

    <section class="business-page" id="bpage-bclientes">
      <div class="business-card">
        <div class="business-card-head"><h2>Clientes</h2><button class="business-primary" onclick="showBusinessClientForm()">+ Cliente</button></div>
        <div id="businessClientForm" class="business-form" style="display:none">
          <input id="bcName" placeholder="Nome do cliente / empresa">
          <input id="bcPhone" placeholder="Telefone">
          <input id="bcEmail" placeholder="Email">
          <button onclick="addBusinessClient()">Guardar cliente</button>
        </div>
        <div id="businessClientsList" class="business-list"></div>
      </div>
    </section>

    <section class="business-page" id="bpage-bfaturas">
      <div class="business-card">
        <div class="business-card-head"><h2>Faturas</h2><button class="business-primary">+ Gerar fatura</button></div>
        <p>Em breve: faturas empresariais com numeração própria, PDF, WhatsApp e estado de pagamento.</p>
      </div>
    </section>

    <section class="business-page" id="bpage-bcobrancas">
      <div class="business-card"><h2>Cobranças</h2><p>Centro de cobranças pendentes, pagas e atrasadas.</p></div>
    </section>

    <!-- EQUIPA PAGE -->
    <section class="business-page" id="bpage-bequipa">
      <div class="equipa-header">
        <div>
          <h2>Gestão de Equipa</h2>
          <p class="equipa-sub">Cria, edita e controla os acessos dos colaboradores</p>
        </div>
        <button class="business-primary" onclick="showAddMemberModal()">+ Novo Colaborador</button>
      </div>

      <!-- Role cards summary -->
      <div class="role-summary-grid" id="roleSummaryGrid"></div>

      <!-- Members table -->
      <div class="business-card equipa-card">
        <div class="equipa-filters">
          <input class="equipa-search" id="equipaSearch" placeholder="Pesquisar colaborador..." oninput="filterMembers()">
          <select class="equipa-filter-role" id="equipaFilterRole" onchange="filterMembers()">
            <option value="">Todos os cargos</option>
            <option value="admin">Administrador</option>
            <option value="financeiro">Financeiro</option>
            <option value="rh">RH</option>
            <option value="gestor">Gestor</option>
            <option value="colaborador">Colaborador</option>
          </select>
          <select class="equipa-filter-role" id="equipaFilterStatus" onchange="filterMembers()">
            <option value="">Todos os estados</option>
            <option value="active">Activo</option>
            <option value="pending">Pendente</option>
            <option value="inactive">Inactivo</option>
          </select>
        </div>
        <div id="businessMembersList" class="equipa-list"></div>
      </div>
    </section>

    <!-- ADD/EDIT MEMBER MODAL -->
    <div class="modal-overlay" id="memberModal" style="display:none" onclick="closeMemberModalOutside(event)">
      <div class="modal-box">
        <div class="modal-head">
          <h3 id="memberModalTitle">Novo Colaborador</h3>
          <button class="modal-close" onclick="closeMemberModal()">✕</button>
        </div>
        <div class="modal-body">
          <input type="hidden" id="mmEditId">
          <div class="modal-field">
            <label>Nome completo *</label>
            <input id="mmName" type="text" placeholder="Nome do colaborador">
          </div>
          <div class="modal-field">
            <label>Username * <span style="font-weight:400;text-transform:none;font-size:11px;color:var(--muted)">(ex: valter.fonseca)</span></label>
            <input id="mmUsername" type="text" placeholder="valter.fonseca" autocapitalize="none" autocomplete="off">
          </div>
          <div class="modal-field" id="mmPasswordRow">
            <label>Senha * <span style="font-weight:400;text-transform:none;font-size:11px;color:var(--muted)">(mínimo 6 caracteres)</span></label>
            <input id="mmPassword" type="password" placeholder="Senha de acesso" autocomplete="new-password">
          </div>
          <div class="modal-field" id="mmResetRow" style="display:none">
            <label>Senha</label>
            <button type="button" onclick="resetMemberPassword()" style="width:100%;padding:9px 12px;border-radius:8px;border:1px solid var(--border);background:none;color:var(--muted);font-size:13px;cursor:pointer;text-align:left">🔑 Alterar senha do colaborador</button>
          </div>
          <div class="modal-field">
            <label>Cargo / Função *</label>
            <select id="mmRole" onchange="updatePermissionsPreview()">
              <option value="financeiro">Financeiro</option>
              <option value="rh">RH</option>
              <option value="gestor">Gestor</option>
              <option value="colaborador">Colaborador</option>
            </select>
          </div>
          <div class="modal-field">
            <label>Estado</label>
            <select id="mmStatus">
              <option value="active">Activo</option>
              <option value="pending">Pendente</option>
              <option value="inactive">Inactivo</option>
            </select>
          </div>

          <div class="perm-section">
            <div class="perm-section-title">Permissões</div>
            <div class="perm-note" id="permNote">Permissões padrão do cargo seleccionado</div>
            <div class="perm-grid">
              <label class="perm-item"><input type="checkbox" id="perm_receitas"><span>Receitas</span></label>
              <label class="perm-item"><input type="checkbox" id="perm_despesas"><span>Despesas</span></label>
              <label class="perm-item"><input type="checkbox" id="perm_faturas"><span>Faturas</span></label>
              <label class="perm-item"><input type="checkbox" id="perm_cobrancas"><span>Cobranças</span></label>
              <label class="perm-item"><input type="checkbox" id="perm_clientes"><span>Clientes</span></label>
              <label class="perm-item"><input type="checkbox" id="perm_rh"><span>RH / Salários</span></label>
              <label class="perm-item"><input type="checkbox" id="perm_relatorios"><span>Relatórios</span></label>
              <label class="perm-item"><input type="checkbox" id="perm_aprovacoes"><span>Aprovar Despesas</span></label>
            </div>
          </div>

          <div class="modal-actions">
            <button class="modal-btn-cancel" onclick="closeMemberModal()">Cancelar</button>
            <button class="modal-btn-save" id="mmSaveBtn" onclick="saveMember()">Guardar</button>
          </div>
        </div>
      </div>
    </div>

    <!-- MEMBER DETAIL DRAWER -->
    <div class="drawer-overlay" id="memberDrawer" style="display:none" onclick="closeMemberDrawerOutside(event)">
      <div class="drawer-box">
        <div class="drawer-head">
          <div class="drawer-avatar" id="drawerAvatar"></div>
          <div>
            <div class="drawer-name" id="drawerName"></div>
            <div class="drawer-email" id="drawerEmail"></div>
          </div>
          <button class="modal-close" onclick="closeMemberDrawer()">✕</button>
        </div>
        <div class="drawer-body">
          <div class="drawer-row"><span>Cargo</span><strong id="drawerRole"></strong></div>
          <div class="drawer-row"><span>Estado</span><strong id="drawerStatus"></strong></div>
          <div class="drawer-row"><span>Desde</span><strong id="drawerSince"></strong></div>
          <div class="drawer-perms">
            <div class="perm-section-title">Permissões activas</div>
            <div id="drawerPermList"></div>
          </div>
          <div class="drawer-actions">
            <button class="drawer-btn-edit" onclick="editMemberFromDrawer()">✏ Editar</button>
            <button class="drawer-btn-toggle" id="drawerToggleBtn" onclick="toggleMemberStatusFromDrawer()"></button>
            <button class="drawer-btn-remove" onclick="removeMemberFromDrawer()">🗑 Remover</button>
          </div>
          <div class="drawer-history">
            <div class="perm-section-title">Histórico de acções</div>
            <div id="drawerHistory" class="drawer-history-list"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- RH PAGE -->
    <section class="business-page" id="bpage-brh">
      <div class="business-card">
        <div class="business-card-head"><h2>RH — Recursos Humanos</h2></div>
        <div class="rh-grid">
          <div class="rh-card"><div class="rh-card-icon">💰</div><div class="rh-card-label">Salários</div><div class="rh-card-val" id="rhSalarios">Kz 0</div></div>
          <div class="rh-card"><div class="rh-card-icon">⏩</div><div class="rh-card-label">Adiantamentos</div><div class="rh-card-val" id="rhAdiantamentos">Kz 0</div></div>
          <div class="rh-card"><div class="rh-card-icon">🧾</div><div class="rh-card-label">Despesas Pessoal</div><div class="rh-card-val" id="rhDespPessoal">Kz 0</div></div>
        </div>
        <p style="color:var(--muted);font-size:13px;margin-top:16px">Módulo RH em desenvolvimento. Os dados de salários e adiantamentos serão geridos aqui.</p>
      </div>
    </section>

    <section class="business-page" id="bpage-brelatorios">
      <div class="business-card"><h2>Relatórios</h2><p>Relatórios executivos empresariais em PDF, Excel e CSV.</p></div>
    </section>

    <section class="business-page" id="bpage-bconfig">
      <div class="business-card"><h2>Definições empresariais</h2><p>Dados da empresa, acessos e segurança.</p><div id="businessConfigInfo"></div></div>
    </section>
  </main>
</div>

<!-- PIN SCREEN -->
<div id="pinScreen" class="hidden">
  <div class="pin-logo">MeuCash</div>
  <div class="pin-subtitle" id="pinSubtitle">Insira o PIN de 6 dígitos</div>
  <div class="pin-dots" id="pinDots">
    <div class="pin-dot" id="pd0"></div><div class="pin-dot" id="pd1"></div><div class="pin-dot" id="pd2"></div>
    <div class="pin-dot" id="pd3"></div><div class="pin-dot" id="pd4"></div><div class="pin-dot" id="pd5"></div>
  </div>
  <div class="pin-hint" id="pinHint"></div>
  <div class="pin-grid">
    <div class="pin-key" onclick="pinPress('1')">1</div><div class="pin-key" onclick="pinPress('2')">2</div><div class="pin-key" onclick="pinPress('3')">3</div>
    <div class="pin-key" onclick="pinPress('4')">4</div><div class="pin-key" onclick="pinPress('5')">5</div><div class="pin-key" onclick="pinPress('6')">6</div>
    <div class="pin-key" onclick="pinPress('7')">7</div><div class="pin-key" onclick="pinPress('8')">8</div><div class="pin-key" onclick="pinPress('9')">9</div>
    <div class="pin-key empty"></div><div class="pin-key" onclick="pinPress('0')">0</div><div class="pin-key del" onclick="pinDel()">⌫</div>
  </div>
  <div class="pin-steps" id="pinSteps"></div>
  <div class="pin-skip" id="pinSkipBtn" onclick="pinSkip()">Continuar sem PIN</div>
</div>

<!-- PIN GUARD -->
<div class="pin-guard" id="pinGuard">
  <div style="font-family:'Syne',sans-serif;font-size:22px;font-weight:800;background:linear-gradient(90deg,var(--green),var(--blue));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:6px">Verificação</div>
  <div style="font-size:12px;color:var(--muted);margin-bottom:28px;text-align:center" id="guardSubtitle">PIN para continuar</div>
  <div class="pin-dots" id="guardDots">
    <div class="pin-dot" id="gd0"></div><div class="pin-dot" id="gd1"></div><div class="pin-dot" id="gd2"></div>
    <div class="pin-dot" id="gd3"></div><div class="pin-dot" id="gd4"></div><div class="pin-dot" id="gd5"></div>
  </div>
  <div class="pin-hint" id="guardHint" style="margin-bottom:20px"></div>
  <div class="pin-grid">
    <div class="pin-key" onclick="guardPress('1')">1</div><div class="pin-key" onclick="guardPress('2')">2</div><div class="pin-key" onclick="guardPress('3')">3</div>
    <div class="pin-key" onclick="guardPress('4')">4</div><div class="pin-key" onclick="guardPress('5')">5</div><div class="pin-key" onclick="guardPress('6')">6</div>
    <div class="pin-key" onclick="guardPress('7')">7</div><div class="pin-key" onclick="guardPress('8')">8</div><div class="pin-key" onclick="guardPress('9')">9</div>
    <div class="pin-key empty"></div><div class="pin-key" onclick="guardPress('0')">0</div><div class="pin-key del" onclick="guardDel()">⌫</div>
  </div>
  <div style="margin-top:16px;font-size:13px;color:var(--muted);text-decoration:underline;cursor:pointer" onclick="closeGuard()">Cancelar</div>
</div>

<!-- SYNC BAR -->
<div class="sync-bar" id="syncBar"></div>

<!-- MAIN APP -->
<div id="app" style="display:none;flex-direction:column;height:100%">
<div class="sb-safe"></div>
<div class="topbar">
  <div class="topbar-row">
    <div class="appname">MeuCash</div>
    <div class="topbar-right">
      <div class="date-pill" id="datePill"></div>
      <div class="online-dot" id="onlineDot" title="Online"></div>
      <button class="icon-btn reconnect-btn" onclick="forceReconnect()" title="Atualizar e reconectar" aria-label="Atualizar e reconectar"><svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg></button>
      <div class="icon-btn" id="eyeBtn" onclick="toggleAll()" title="Ocultar/Mostrar valores"><svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></div>
      <div class="icon-btn" onclick="switchPage('config')" title="Configurações"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></div>
    </div>
  </div>
  <div class="bal-row">
    <div class="bal-box"><div class="bal-lbl">Ganhos</div><div class="bal-val" id="hGanhos" style="color:var(--green)">Kz 0</div></div>
    <div class="bal-box"><div class="bal-lbl">Gastos</div><div class="bal-val" id="hGastos" style="color:var(--red)">Kz 0</div></div>
    <div class="bal-box"><div class="bal-lbl">Devo</div><div class="bal-val" id="hDevo" style="color:var(--yellow)">Kz 0</div></div>
    <div class="bal-box"><div class="bal-lbl">Me Devem</div><div class="bal-val" id="hMeDeve" style="color:var(--blue)">Kz 0</div></div>
  </div>
  <div class="saldo-bar" onclick="toggleSaldo()">
    <div class="saldo-lbl" style="display:flex;align-items:center;gap:7px">
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--green)" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
  Saldo Líquido
  <span id="saldoEye" style="display:flex;align-items:center;opacity:.5;cursor:pointer"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></span>
</div>
    <div class="saldo-val" id="hSaldo">Kz 0,00</div>
  </div>
  <div id="plafondWarn" style="display:none;background:rgba(255,77,109,.15);border:1px solid var(--red);border-radius:var(--rs);padding:7px 12px;margin-top:7px;font-size:12px;color:var(--red);font-weight:600;text-align:center"></div>
</div>

<div class="content">

<!-- DASHBOARD -->
<div class="page active" id="pg-dash">
  <div class="dash-exec-hero">
    <div>
      <div class="dash-kicker">Painel financeiro inteligente</div>
      <div class="dash-title">Resumo executivo</div>
      <div class="dash-sub" id="dashUserName">Bem-vindo</div>
    </div>
    <div class="dash-hero-actions">
      <button class="btn btn-ghost dash-mini-btn" onclick="renderDash()">Atualizar</button>
      <button class="btn btn-green dash-mini-btn" onclick="switchPage('gs')">Novo gasto</button>
    </div>
  </div>

  <div class="dash-smart-kpis" id="dash-smart-kpis"></div>

  <div class="dash-smart-grid">
    <div class="dash-card dash-health-card">
      <div class="dash-card-title">Saúde financeira</div>
      <div id="dash-health"></div>
    </div>
    <div class="dash-card dash-alert-card">
      <div class="dash-card-title">Alertas inteligentes</div>
      <div id="dash-alerts"></div>
    </div>
  </div>

  <div class="dash-card dash-wide-card">
    <div class="dash-card-head">
      <div>
        <div class="dash-card-title">Evolução financeira</div>
        <div class="dash-card-sub">Ganhos, gastos e saldo dos últimos 6 meses</div>
      </div>
      <div class="dash-legend"><span class="dot green"></span>Ganhos <span class="dot red"></span>Gastos <span class="dot blue"></span>Saldo</div>
    </div>
    <div class="smart-chart" id="smartEvolutionChart"></div>
  </div>

  <div class="dash-smart-grid dash-smart-grid-2">
    <div class="dash-card">
      <div class="dash-card-title">Insights automáticos</div>
      <div id="dash-auto-insights"></div>
    </div>
    <div class="dash-card">
      <div class="dash-card-title">Categorias com maior peso</div>
      <div class="pie-wrap"><svg id="donutSvg" width="100" height="100" viewBox="0 0 100 100" style="flex-shrink:0"></svg><div id="donutLegend"><div style="font-size:12px;color:var(--muted)">Sem dados ainda</div></div></div>
    </div>
  </div>

  <div class="dash-smart-grid dash-smart-grid-2">
    <div class="dash-card">
      <div class="dash-card-title">Movimentos relevantes</div>
      <div id="dash-key-movements"></div>
    </div>
    <div class="dash-card">
      <div class="dash-card-title">Valores a receber</div>
      <div id="dash-devedores"></div>
    </div>
  </div>

  <div style="display:none">
    <div id="dash-insights"></div>
    <div id="monthCompare"></div>
    <div id="saldoLine"></div>
    <div id="barChart"></div>
    <div id="dash-lembretes"></div>
  </div>
</div>

<!-- ENVELOPES -->
<div class="page" id="pg-env">
  <div class="env-subtabs">
    <button class="btn btn-green" id="envtab-repartir" onclick="switchEnvTab('repartir')" style="flex:1;border-radius:11px;font-size:12px">🪙 Repartir</button>
    <button class="btn btn-ghost" id="envtab-categorias" onclick="switchEnvTab('categorias')" style="flex:1;border-radius:11px;font-size:12px">📂 Categorias</button>
    <button class="btn btn-ghost" id="envtab-poupanca" onclick="switchEnvTab('poupanca')" style="flex:1;border-radius:11px;font-size:12px">💎 Poupança</button>
  </div>
  <div id="envsec-repartir">
    <div class="sec-hdr"><div><div class="sec-title" style="display:flex;align-items:center;gap:8px"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--green)" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>Repartição</div><div class="sec-sub">Divisão do saldo líquido por categoria</div></div><button class="btn btn-green" onclick="switchEnvTab('categorias');toggleForm('f-env')">+ Categoria</button></div>
    <div style="background:linear-gradient(135deg,rgba(0,229,160,.07),rgba(77,159,255,.07));border:1px solid rgba(0,229,160,.15);border-radius:var(--rs);padding:11px 13px;margin-bottom:7px"><div style="font-size:10px;color:var(--muted);margin-bottom:3px">SALDO DISPONÍVEL</div><div style="font-family:'Syne',sans-serif;font-size:22px;font-weight:800" id="envSaldoDisp">Kz 0,00</div></div>
    <div id="envPlafondWarn" style="display:none;background:rgba(255,77,109,.15);border:1px solid var(--red);border-radius:var(--rs);padding:7px 12px;margin-bottom:10px;font-size:12px;color:var(--red);font-weight:600;text-align:center"></div>
    <div class="env-grid" id="env-grid"></div>
  </div>
  <div id="envsec-categorias" style="display:none">
    <div class="sec-hdr"><div><div class="sec-title">📂 Categorias</div><div class="sec-sub">Cadastre as categorias que quer usar em Gastos e Repartir</div></div><button class="btn btn-green" onclick="toggleForm('f-env')">+ Categoria</button></div>
    <div class="form-card" id="f-env">
      <div style="font-size:11px;color:var(--muted);margin-bottom:8px">Categorias usadas nos gastos:</div>
      <div id="env-suggestions" style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px"></div>
      <div class="frow"><input class="inp" id="env-nome" placeholder="Nome da categoria"/></div>
      <div style="margin-bottom:10px">
  <div style="font-size:11px;color:var(--muted);font-weight:600;letter-spacing:.5px;margin-bottom:8px">ÍCONE DA CATEGORIA</div>
  <input type="hidden" id="env-icon" value="🍽️"/>
  <div class="icon-picker-grid" id="iconPickerGrid">
    <button type="button" class="icon-pick active" data-icon="🍽️" onclick="pickIcon(this,'🍽️')" title="Alimentação">🍽️</button>
    <button type="button" class="icon-pick" data-icon="🚘" onclick="pickIcon(this,'🚘')" title="Transporte">🚘</button>
    <button type="button" class="icon-pick" data-icon="🏠" onclick="pickIcon(this,'🏠')" title="Habitação">🏠</button>
    <button type="button" class="icon-pick" data-icon="🩺" onclick="pickIcon(this,'🩺')" title="Saúde">🩺</button>
    <button type="button" class="icon-pick" data-icon="🎓" onclick="pickIcon(this,'🎓')" title="Educação">🎓</button>
    <button type="button" class="icon-pick" data-icon="💼" onclick="pickIcon(this,'💼')" title="Operações">💼</button>
    <button type="button" class="icon-pick" data-icon="🧾" onclick="pickIcon(this,'🧾')" title="Administrativo">🧾</button>
    <button type="button" class="icon-pick" data-icon="📣" onclick="pickIcon(this,'📣')" title="Marketing">📣</button>
    <button type="button" class="icon-pick" data-icon="🤝" onclick="pickIcon(this,'🤝')" title="Comercial">🤝</button>
    <button type="button" class="icon-pick" data-icon="🧑‍💼" onclick="pickIcon(this,'🧑‍💼')" title="Pessoal">🧑‍💼</button>
    <button type="button" class="icon-pick" data-icon="🛠️" onclick="pickIcon(this,'🛠️')" title="Manutenção">🛠️</button>
    <button type="button" class="icon-pick" data-icon="⚙️" onclick="pickIcon(this,'⚙️')" title="Serviços">⚙️</button>
    <button type="button" class="icon-pick" data-icon="📦" onclick="pickIcon(this,'📦')" title="Stock">📦</button>
    <button type="button" class="icon-pick" data-icon="🖥️" onclick="pickIcon(this,'🖥️')" title="Tecnologia">🖥️</button>
    <button type="button" class="icon-pick" data-icon="🌐" onclick="pickIcon(this,'🌐')" title="Internet">🌐</button>
    <button type="button" class="icon-pick" data-icon="💡" onclick="pickIcon(this,'💡')" title="Energia">💡</button>
    <button type="button" class="icon-pick" data-icon="🚚" onclick="pickIcon(this,'🚚')" title="Logística">🚚</button>
    <button type="button" class="icon-pick" data-icon="✈️" onclick="pickIcon(this,'✈️')" title="Viagens">✈️</button>
    <button type="button" class="icon-pick" data-icon="💳" onclick="pickIcon(this,'💳')" title="Dívidas">💳</button>
    <button type="button" class="icon-pick" data-icon="📁" onclick="pickIcon(this,'📁')" title="Outros">📁</button>
  </div>
</div>
<div class="frow"><input class="inp" id="env-valor-init" type="number" inputmode="decimal" placeholder="Valor inicial (opcional)"/></div>
      <button class="confirm-btn green" onclick="addEnvelope()">✓ Criar Categoria</button>
    </div>
    <div id="env-category-list"></div>
  </div>

  <div id="envsec-poupanca" style="display:none">
    <div class="sec-hdr">
      <div>
        <div class="sec-title" style="display:flex;align-items:center;gap:8px">💎 Poupança por Objetivos</div>
        <div class="sec-sub">Cria objetivos e reparte a tua poupança por metas como carro, perfume, viagem ou emergência.</div>
      </div>
      <button class="btn btn-green" onclick="toggleForm('f-poupanca-obj')">+ Objetivo</button>
    </div>

    <div class="poupanca-summary">
      <div class="poup-card main">
        <div class="poup-label">TOTAL POUPADO</div>
        <div class="poup-value" id="poupTotal">Kz 0,00</div>
        <div class="poup-meta" id="poupMetaGlobal">0 objetivos ativos</div>
      </div>
      <div class="poup-card">
        <div class="poup-label">META TOTAL</div>
        <div class="poup-value small" id="poupMetaTotal">Kz 0,00</div>
      </div>
      <div class="poup-card">
        <div class="poup-label">PROGRESSO</div>
        <div class="poup-value small" id="poupPctGlobal">0%</div>
      </div>
    </div>

    <div class="form-card" id="f-poupanca-obj">
      <div class="frow"><input class="inp" id="poup-nome" placeholder="Nome do objetivo (ex: Carro, Perfume, Viagem)"/></div>
      <div class="frow"><input class="inp" id="poup-meta" type="number" inputmode="decimal" placeholder="Meta desejada (opcional)"/></div>
      <div class="frow"><input class="inp" id="poup-inicial" type="number" inputmode="decimal" placeholder="Valor inicial (opcional)"/></div>
      <div class="frow"><input class="inp" id="poup-data" type="date" placeholder="Data alvo (opcional)"/></div>
      <button class="confirm-btn green" onclick="addObjetivoPoupanca()">✓ Criar Objetivo</button>
    </div>

    <div class="dash-card">
      <div class="dash-card-title">🪙 Repartir valor entre objetivos</div>
      <div style="font-size:12px;color:var(--muted);line-height:1.5;margin-bottom:10px">Insere quanto queres colocar em cada objetivo. Cada valor fica guardado na base de dados e entra no histórico da poupança.</div>
      <div class="frow"><input class="inp" id="poup-desc" placeholder="Descrição (ex: Poupança do mês, Bónus, Sobra da semana)"/></div>
      <div class="poup-repartir-list" id="poupRepartirList"></div>
      <button class="confirm-btn green" onclick="repartirPoupanca()">✓ Guardar Repartição</button>
    </div>

    <div class="poup-objetivos-grid" id="poupObjetivosGrid"></div>
    <div class="dash-card">
      <div class="dash-card-title">📜 Últimos movimentos</div>
      <div id="poupMovimentosList"></div>
    </div>
  </div>
</div>

<!-- GANHOS -->
<div class="page" id="pg-ganhos">
  <div class="sec-hdr"><div><div class="sec-title" style="display:flex;align-items:center;gap:8px"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--green)" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>Ganhos</div><div class="sec-sub">O que você recebe</div></div><button class="btn btn-green" onclick="toggleForm('f-ganhos')">+ Adicionar</button></div><div class="kv-card" style="margin-bottom:12px"><div class="kv-title">Total do mês actual</div><div class="kv-value" id="ganhosMonthTotal" style="color:var(--green)">Kz 0,00</div></div>
  <div class="form-card" id="f-ganhos">
    <div class="frow"><input class="inp" id="g-desc" placeholder="Descrição (ex: Salário)"/></div>
    <div class="frow"><input class="inp" id="g-val" type="number" inputmode="decimal" placeholder="Valor (Kz)"/></div>
    <div class="frow"><input class="inp" id="g-data" type="date"/></div>
    <div class="attach-area" onclick="document.getElementById('g-file').click()"><input type="file" id="g-file" accept="image/*,application/pdf" style="display:none" onchange="handleAttach('g')"/><div class="attach-label">📎 Toque para anexar foto ou PDF</div></div>
    <div class="attach-preview" id="g-preview"></div>
    <button class="confirm-btn green" onclick="addGanho()">✓ Confirmar Ganho</button>
  </div>
  <div id="list-ganhos" style="padding-bottom:20px"></div>
</div>

<!-- GASTOS -->
<div class="page" id="pg-gastos">
  <div class="sec-hdr"><div><div class="sec-title" style="display:flex;align-items:center;gap:8px"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--red)" stroke-width="2"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>Gastos</div><div class="sec-sub">O que você gasta</div></div><button class="btn btn-red" onclick="toggleForm('f-gastos')">+ Adicionar</button></div><div class="kv-card" style="margin-bottom:12px"><div class="kv-title">Total do mês actual</div><div class="kv-value" id="gastosMonthTotal" style="color:var(--red)">Kz 0,00</div></div>
  <div class="form-card" id="f-gastos">
    <div class="frow"><input class="inp" id="gs-desc" placeholder="Descrição"/></div>
    <div class="frow" style="flex-direction:column;gap:4px">
      <label style="font-size:11px;color:var(--muted);font-weight:600;letter-spacing:.5px;margin-bottom:2px">CATEGORIA</label>
      <div class="native-select-wrap">
        <select class="inp native-cat-select" id="gs-cat" onchange="onCatSelectChange(this.value)">
          <option value="">💰 Extra (sem categoria)</option>
        </select>
        <svg class="native-select-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
      </div>
    </div>
    <div class="frow" id="outros-row" style="display:none"><input class="inp" id="gs-outros" placeholder="Nome da nova categoria (ex: Operações, Marketing, Internet)"/></div>
    <div class="frow"><input class="inp" id="gs-val" type="number" inputmode="decimal" placeholder="Valor (Kz)"/></div>
    <div class="frow"><input class="inp" id="gs-data" type="date"/></div>
    <div class="attach-area" onclick="document.getElementById('gs-file').click()"><input type="file" id="gs-file" accept="image/*,application/pdf" style="display:none" onchange="handleAttach('gs')"/><div class="attach-label">📎 Toque para anexar foto ou PDF</div></div>
    <div class="attach-preview" id="gs-preview"></div>
    <button class="confirm-btn red" onclick="addGasto()">✓ Confirmar Gasto</button>
  </div>
  <div id="list-gastos" style="padding-bottom:20px"></div>
</div>

<!-- DÍVIDAS -->
<div class="page" id="pg-dividas">
  <div style="display:flex;gap:6px;margin-bottom:13px">
    <button class="btn btn-yellow" id="dtab-devo" onclick="switchDTab('devo')" style="flex:1;border-radius:11px;font-size:12px">⚠️ Devo</button>
    <button class="btn btn-ghost" id="dtab-mdev" onclick="switchDTab('mdev')" style="flex:1;border-radius:11px;font-size:12px">💙 Me Devem</button>
  </div>
  <div id="dsec-devo">
    <div class="sec-hdr"><div><div class="sec-title" style="display:flex;align-items:center;gap:8px"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--yellow)" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>Devo</div><div class="sec-sub">Dívidas a pagar</div></div><button class="btn btn-yellow" onclick="toggleForm('f-devo')">+ Adicionar</button></div>
    <div class="form-card" id="f-devo">
      <div class="frow"><input class="inp" id="d-nome" placeholder="Nome do credor"/></div>
      <div class="frow"><input class="inp" id="d-tel" type="tel" inputmode="tel" placeholder="Telefone"/></div>
      <div class="frow"><input class="inp" id="d-val" type="number" inputmode="decimal" placeholder="Valor total (Kz)"/></div>
      <div class="frow"><input class="inp" id="d-desc" placeholder="Motivo / descrição"/></div>
      <div class="frow"><input class="inp" id="d-inicio" type="date" placeholder="Data de início"/><input class="inp" id="d-entrega" type="date" placeholder="Data de entrega"/></div>
      <button class="confirm-btn yellow" onclick="addDevo()">✓ Registar Dívida</button>
    </div>
    <div id="list-devo" style="padding-bottom:16px"></div>
  </div>
  <div id="dsec-mdev" style="display:none">
    <div class="sec-hdr"><div><div class="sec-title" style="display:flex;align-items:center;gap:8px"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>Me Devem</div><div class="sec-sub">Valores a receber</div></div><div style="display:flex;gap:6px"><button class="btn btn-green" onclick="abrirCobrarColectivo()" style="font-size:11px">💬 Cobrar</button><button class="btn btn-blue" onclick="toggleForm('f-mdev')">+ Adicionar</button></div></div>
    <div class="form-card" id="f-mdev">
      <div class="frow"><input class="inp" id="m-nome" placeholder="Nome do devedor"/></div>
      <div class="frow"><input class="inp" id="m-tel" type="tel" inputmode="tel" placeholder="Telefone (ex: 923000000)"/></div>
      <div class="frow"><input class="inp" id="m-val" type="number" inputmode="decimal" placeholder="Valor (Kz)"/></div>
      <div class="frow"><input class="inp" id="m-desc" placeholder="Motivo / descrição"/></div>
      <div class="frow"><input class="inp" id="m-inicio" type="date" placeholder="Data de início"/><input class="inp" id="m-entrega" type="date" placeholder="Data de entrega"/></div>
      <button class="confirm-btn blue" onclick="addMeDeve()">✓ Registar Devedor</button>
    </div>
    <div id="list-mdev" style="padding-bottom:16px"></div>
  </div>
</div>

<!-- ORÇAMENTO -->
<div class="page" id="pg-budget">
  <div class="sec-hdr"><div><div class="sec-title" style="display:flex;align-items:center;gap:8px"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--purple)" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>Orçamento</div><div class="sec-sub">Limites mensais</div></div><button class="btn btn-purple" onclick="toggleForm('f-budget')">+ Limite</button></div>
  <div class="form-card" id="f-budget">
    <div class="frow"><select class="inp" id="b-cat"><option value="🛒 Alimentação">🛒 Alimentação</option><option value="🚗 Transporte">🚗 Transporte</option><option value="🏠 Habitação">🏠 Habitação</option><option value="💊 Saúde">💊 Saúde</option><option value="📚 Educação">📚 Educação</option><option value="🎮 Lazer">🎮 Lazer</option><option value="📦 Outros">📦 Outros</option></select></div>
    <div class="frow"><input class="inp" id="b-val" type="number" inputmode="decimal" placeholder="Limite mensal (Kz)"/></div>
    <button class="confirm-btn purple" onclick="addBudget()">✓ Definir Limite</button>
  </div>
  <div id="list-budget"></div>
</div>

<!-- HISTÓRICO -->
<div class="page" id="pg-hist">
  <div class="hist-topbar" style="display:block">
    <div class="hist-headline">
      <div class="sec-title-sm" style="margin-bottom:8px;display:flex;align-items:center;gap:8px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>Histórico</div>
      <div class="hist-action-row">
      <button class="report-main-btn import-main-btn" type="button" onclick="openImportExtratoModal()">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
        Importar extrato
      </button>
      <div class="report-menu-wrap">
        <button class="report-main-btn" type="button" onclick="toggleReportsMenu(event)">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          Relatórios
        </button>
        <div class="report-menu" id="reportsMenu">
          <div class="report-item">
            <div><span class="report-ico">▦</span><strong>Relatório de Pagamentos</strong></div>
            <div class="report-formats"><button onclick="exportRelatorio('pagamento','xls')">Excel</button><button onclick="exportRelatorio('pagamento','csv')">CSV</button></div>
          </div>
          <div class="report-item">
            <div><span class="report-ico">▦</span><strong>Relatório de Gastos</strong></div>
            <div class="report-formats"><button onclick="exportRelatorio('gasto','xls')">Excel</button><button onclick="exportRelatorio('gasto','csv')">CSV</button></div>
          </div>
          <div class="report-item">
            <div><span class="report-ico">▦</span><strong>Relatório de Ganhos</strong></div>
            <div class="report-formats"><button onclick="exportRelatorio('ganho','xls')">Excel</button><button onclick="exportRelatorio('ganho','csv')">CSV</button></div>
          </div>
          <div class="report-item">
            <div><span class="report-ico">▦</span><strong>Relatório de Movimentos</strong></div>
            <div class="report-formats"><button onclick="exportRelatorio('movimento','xls')">Excel</button><button onclick="exportRelatorio('movimento','csv')">CSV</button></div>
          </div>
        </div>
      </div>
    </div>
    <div class="hist-filter-wrap" style="flex-wrap:wrap">
      <button class="hist-fbt active" id="hf-all" onclick="setHistFilter('all')">Tudo</button>
      <button class="hist-fbt" id="hf-ganho" onclick="setHistFilter('ganho')">Ganhos</button>
      <button class="hist-fbt" id="hf-gasto" onclick="setHistFilter('gasto')">Gastos</button>
      <button class="hist-fbt" id="hf-devo" onclick="setHistFilter('devo')">Devo</button>
      <button class="hist-fbt" id="hf-medevem" onclick="setHistFilter('medevem')">Me Devem</button>
      <button class="hist-fbt" id="hf-nota" onclick="setHistFilter('nota')">Lembretes</button>
      <button class="hist-fbt" id="hf-audit" onclick="setHistFilter('audit')">Eventos</button>
    </div>
  </div>
  <div class="month-filter"><input class="inp" id="hist-from" type="date" onchange="renderHist()"/><input class="inp" id="hist-to" type="date" onchange="renderHist()"/></div><div class="frow" style="margin-bottom:12px"><input class="inp" id="hist-search" type="text" placeholder="Pesquisar por nome ou valor" oninput="renderHist()"/></div>
  <div id="list-hist" style="padding-bottom:20px"></div>
</div>

</div><!-- FIX V27 -->
<!-- NOTAS -->
<div class="page" id="pg-notas">
  <div class="sec-hdr">
    <div>
      <div class="sec-title" style="display:flex;align-items:center;gap:8px">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--purple)" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
        Lembretes
      </div>
      <div class="sec-sub">Alertas financeiros com data e valor</div>
    </div>
    <button class="btn btn-purple" onclick="toggleForm('f-nota')">+ Lembrete</button>
  </div>
  <div id="lembretes-urgentes"></div>
  <div class="form-card" id="f-nota">
    <div class="frow"><input class="inp" id="n-titulo" placeholder="Ex: Pagar renda, Renovar seguro..."/></div>
    <div class="frow">
      <input class="inp" id="n-valor" type="number" inputmode="decimal" placeholder="Valor estimado (opcional)"/>
      <input class="inp" id="n-data-lembrete" type="date" style="flex:0 0 140px"/>
    </div>
    <div class="frow">
      <select class="inp" id="n-tag">
        <option value="💰 Pagamento">💰 Pagamento</option>
        <option value="📅 Prazo">📅 Prazo</option>
        <option value="💡 Plano">💡 Plano</option>
        <option value="⚠️ Urgente">⚠️ Urgente</option>
        <option value="✅ Concluído">✅ Concluído</option>
      </select>
    </div>
    <button class="confirm-btn purple" onclick="addNota()">✓ Guardar Lembrete</button>
  </div>
  <div id="list-notas" style="padding-bottom:20px"></div>
</div>

<!-- CONFIGURAÇÕES -->
<div class="page" id="pg-config">
  <div class="sec-hdr"><div><div class="sec-title" style="display:flex;align-items:center;gap:8px"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>Configurações</div><div class="sec-sub" id="cfgUserEmail">Conta</div></div></div>

  <div style="font-size:10px;text-transform:uppercase;letter-spacing:1.2px;color:var(--muted);margin-bottom:9px;font-weight:600;display:flex;align-items:center;gap:5px"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:5px"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Conta</div>
  <div class="setting-row"><div><div class="setting-lbl" id="cfgUserName">Utilizador</div><div class="setting-sub" id="cfgUserEmail2">email</div></div></div>

  <div class="setting-row" id="profileModeSetting" style="display:block">
    <div style="margin-bottom:10px">
      <div class="setting-lbl">Tipo de perfil</div>
      <div class="setting-sub">Escolhe se o sistema deve funcionar como pessoal ou empresarial</div>
    </div>
    <div class="profile-switch-row">
      <button type="button" class="profile-switch-btn active" id="profileSwitchPersonal" onclick="setProfileMode('personal')">Pessoal</button>
      <button type="button" class="profile-switch-btn" id="profileSwitchBusiness" onclick="setProfileMode('business')">Empresarial</button>
    </div>
  </div>


  <div style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--muted);margin:14px 0 9px"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:5px"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>Contacto</div>
  <div class="setting-row" style="display:block">
    <div style="margin-bottom:10px"><div class="setting-lbl">Número do utilizador</div><div class="setting-sub">Guardado nas definições da conta</div></div>
    <div class="frow"><input class="inp" id="user-phone" type="tel" inputmode="tel" placeholder="Ex: 923000000"/></div>
    <button class="confirm-btn blue" onclick="saveUserPhone()">✓ Guardar número</button>
  </div>

  <div style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--muted);margin:14px 0 9px"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:5px"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>Pagamentos</div>
  <div class="setting-row" style="display:block">
    <div style="margin-bottom:10px"><div class="setting-lbl">Dados para cobrança</div><div class="setting-sub">Estes dados serão incluídos automaticamente na mensagem de cobrança</div></div>
    <div class="frow"><input class="inp" id="user-iban" type="text" placeholder="IBAN"/></div>
    <div class="frow"><input class="inp" id="user-express" type="tel" inputmode="tel" placeholder="Número para Transferência Express"/></div>
    <button class="confirm-btn blue" onclick="savePaymentSettings()">✓ Guardar dados de pagamento</button>
  </div>

  <div style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--muted);margin:14px 0 9px"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:5px"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>Segurança</div>
  <div class="setting-row"><div><div class="setting-lbl">Código PIN (6 dígitos)</div><div class="setting-sub" id="pinStatusText">Não configurado</div></div><div class="setting-action" id="pinActionBtn" onclick="openPinSetup()">Configurar</div></div>
  <div class="setting-row" id="removePinRow" style="display:none"><div><div class="setting-lbl">Remover PIN</div><div class="setting-sub">Desactivar bloqueio</div></div><div class="setting-action" style="color:var(--red)" onclick="removePin()">Remover</div></div>
  <div class="setting-row"><div><div class="setting-lbl">Alterar palavra-passe</div><div class="setting-sub">Envia email de redefinição</div></div><div class="setting-action" onclick="doResetPassword()">Enviar</div></div>

  <div style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--muted);margin:14px 0 9px"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:5px"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>Notificações</div>
  <div class="setting-row"><div><div class="setting-lbl">Alertas de vencimentos</div><div class="setting-sub" id="notifStatus">Desactivadas</div></div><div class="setting-action" id="notifBtn" onclick="toggleNotif()">Activar</div></div>

  <div style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--muted);margin:14px 0 9px"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:5px"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 0 20"/></svg>Aparência</div>
  <div class="setting-row"><div><div class="setting-lbl">Tema</div><div class="setting-sub">Modo escuro ou claro</div></div><div style="display:flex;align-items:center;gap:10px"><div class="theme-preview"><span class="theme-dot dark"></span><span class="theme-dot light"></span></div><div class="setting-action" id="themeBtn" onclick="toggleTheme()">Claro</div></div></div>

  <div style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--muted);margin:14px 0 9px"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:5px"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>Moeda</div>
  <div class="setting-row" style="display:block">
    <div style="margin-bottom:10px"><div class="setting-lbl">Moeda de exibição</div></div>
    <div class="frow"><select class="inp" id="currSel" onchange="saveCurrPrefs()"><option value="AOA">Kz (AOA)</option><option value="USD">USD ($)</option><option value="EUR">EUR (€)</option></select></div>
    <div class="frow"><input class="inp" id="rateUSD" type="number" inputmode="decimal" placeholder="1 USD = ? Kz" onchange="saveCurrPrefs()"/></div>
    <div class="frow"><input class="inp" id="rateEUR" type="number" inputmode="decimal" placeholder="1 EUR = ? Kz" onchange="saveCurrPrefs()"/></div>
  </div>

  <div style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--muted);margin:14px 0 9px"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:5px"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3"/></svg>Recorrentes</div>
  <div class="setting-row" style="display:block">
    <div style="margin-bottom:10px"><div class="setting-lbl">Ganho recorrente mensal</div></div>
    <div class="frow"><input class="inp" id="rec-desc" placeholder="Descrição (ex: Salário)"/></div>
    <div class="frow"><input class="inp" id="rec-val" type="number" inputmode="decimal" placeholder="Valor (Kz)"/></div>
    <div class="frow"><input class="inp" id="rec-day" type="number" inputmode="numeric" min="1" max="28" placeholder="Dia do mês (1-28)"/></div>
    <button class="confirm-btn green" onclick="addRecurring()">✓ Guardar</button>
    <div id="recurringList" style="margin-top:8px"></div>
  </div>

  <div style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--muted);margin:14px 0 9px"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:5px"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>Exportação</div>
  <div class="setting-row" style="display:block">
    <div class="chip-row">
      <button class="chip" onclick="exportExcel()"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:4px"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>Excel</button>
      <button class="chip" onclick="exportPDF()"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:4px"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>PDF</button>
      <button class="chip" onclick="exportJSON()"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:4px"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>JSON</button>
    </div>
  </div>

  <div style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--muted);margin:14px 0 9px"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:5px"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>Servidor</div>
  <div class="setting-row"><div><div class="setting-lbl">Estado da sincronização</div><div class="setting-sub" id="syncStatus">Online</div><div class="small-help">Última sincronização: <span id="lastSyncMini">—</span></div></div><div class="setting-action" onclick="syncAll()">Sincronizar</div></div>
  <div class="setting-row"><div><div class="setting-lbl">Apagar todos os dados</div><div class="setting-sub">Remove do servidor permanentemente</div></div><div class="setting-action" style="color:var(--red)" onclick="clearAll()">Apagar</div></div>

  <div style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--muted);margin:14px 0 9px"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:5px"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>Sobre</div>
  <div class="setting-row"><div><div class="setting-lbl">MeuCash</div><div class="setting-sub">Versão 9.9 — Ecrã azul corrigido</div></div><div style="font-size:20px">💰</div></div>
  <div class="setting-row"><div><div class="setting-lbl">SQL pendente</div><div class="setting-sub">Corre o SQL extra no Supabase para activar todas as funcionalidades</div></div><div class="setting-action" onclick="showSQLNote()">Ver SQL</div></div>

  <div style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--muted);margin:20px 0 9px"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--red)" stroke-width="2" style="vertical-align:middle;margin-right:5px"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg><span style="color:var(--red)">Sessão</span></div>
  <div class="setting-row" style="border-color:rgba(255,71,87,.2)">
    <div>
      <div class="setting-lbl">Sair da conta</div>
      <div class="setting-sub">Terminar sessão neste dispositivo</div>
    </div>
    <button onclick="doLogout()" style="background:rgba(255,71,87,.12);border:1px solid rgba(255,71,87,.25);color:var(--red);border-radius:9px;padding:7px 14px;font-size:12px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;display:flex;align-items:center;gap:6px">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
      Sair
    </button>
  </div>
</div>

</div><!-- end content -->

<div class="nav">
  <div class="nav-item active" id="nav-dash" onclick="switchPage('dash')">
    <div class="nav-icon"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg></div>
    <div class="nav-label">Resumo</div><div class="nav-dot"></div>
  </div>
  <div class="nav-item" id="nav-env" onclick="switchPage('env')">
    <div class="nav-icon"><svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg></div>
    <div class="nav-label">Repartir</div><div class="nav-dot"></div>
  </div>
  <div class="nav-item" id="nav-ganhos" onclick="switchPage('ganhos')">
    <div class="nav-icon"><svg viewBox="0 0 24 24"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div>
    <div class="nav-label">Ganhos</div><div class="nav-dot"></div>
  </div>
  <div class="nav-item" id="nav-gastos" onclick="switchPage('gastos')">
    <div class="nav-icon"><svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div>
    <div class="nav-label">Gastos</div><div class="nav-dot"></div>
  </div>
  <div class="nav-item" id="nav-dividas" onclick="switchPage('dividas')">
    <div class="nav-icon"><svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
    <div class="nav-label">Dívidas</div><div class="nav-dot"></div>
  </div>
  <div class="nav-item" id="nav-hist" onclick="switchPage('hist')">
    <div class="nav-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
    <div class="nav-label">Histórico</div><div class="nav-dot"></div>
  </div>
  <div class="nav-item" id="nav-notas" onclick="switchPage('notas')">
    <div class="nav-icon"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg></div>
    <div class="nav-label">Lembretes</div><div class="nav-dot"></div>
  </div>
</div>
</div><!-- end app -->

<!-- COBRAR COLECTIVO -->
<div class="cobrar-overlay" id="cobrarOverlay">
  <div style="flex:1" onclick="fecharCobrarColectivo()"></div>
  <div class="cobrar-sheet">
    <div class="sheet-handle" style="width:36px;height:4px;background:rgba(255,255,255,.17);border-radius:2px;margin:0 auto 16px"></div>
    <div class="cobrar-title">💬 Cobrar via WhatsApp</div>
    <div class="cobrar-sub">Selecciona quem cobrar — a mensagem é enviada automaticamente</div>
    <label class="cobrar-select-all" id="cobrarSelectAllLabel">
      <input type="checkbox" id="cobrarSelectAll" onchange="toggleSelectAll(this.checked)"/>
      Seleccionar todos
    </label>
    <div id="cobrarLista"></div>
    <div class="cobrar-msg-preview" id="cobrarPreview"></div>
    <div class="cobrar-actions">
      <button class="cobrar-btn cancel" onclick="fecharCobrarColectivo()">Cancelar</button>
      <button class="cobrar-btn primary" id="cobrarEnviarBtn" onclick="enviarCobrangasSeleccionadas()">
        📤 Enviar para seleccionados
      </button>
    </div>
  </div>
</div>

<!-- CONFIRM MODAL (Sim/Não) -->
<div class="confirm-modal-overlay" id="confirmModal">
  <div class="confirm-modal-box">
    <div class="confirm-modal-title" id="confirmModalTitle">Tens a certeza?</div>
    <div class="confirm-modal-body" id="confirmModalBody"></div>
    <div class="confirm-modal-btns">
      <button class="confirm-modal-btn cancel" id="confirmModalCancel">Não</button>
      <button class="confirm-modal-btn ok" id="confirmModalOk">Sim</button>
    </div>
  </div>
</div>

<!-- MODAL -->
<div class="overlay" id="overlay" onclick="closeModal(event)">
  <div class="sheet" onclick="event.stopPropagation()">
    <div class="sheet-handle"></div>
    <div class="sheet-title" id="modalTitle">Pagamento</div>
    <div id="modalBody"></div>
    <div class="m-btns"><button class="m-btn cancel" onclick="closeOverlay()">Cancelar</button><button class="m-btn ok" id="modalOkBtn" onclick="confirmModal()">Confirmar</button></div>
  </div>
</div>



<!-- RESET PASSWORD MODAL -->
<div class="overlay reset-overlay" id="resetPwdModal" onclick="closeResetPasswordModal(event)">
  <div class="sheet reset-sheet" onclick="event.stopPropagation()">
    <div class="sheet-handle"></div>
    <div class="reset-icon" id="resetIcon">✉</div>
    <div class="sheet-title reset-title" id="resetTitle">Recuperar acesso</div>
    <div class="reset-sub" id="resetSubtitle">Introduza o email associado à sua conta. Enviaremos um link seguro para criar uma nova palavra-passe.</div>

    <div id="resetFormArea">
      <label class="reset-label" for="resetEmailInput">Email da conta</label>
      <input class="m-inp reset-input" id="resetEmailInput" type="email" inputmode="email" placeholder="exemplo@email.com" autocomplete="email"/>
      <div class="reset-mini-note">O link é temporário e só deve ser usado por si.</div>
      <div class="m-btns reset-actions">
        <button class="m-btn cancel reset-secondary" type="button" onclick="closeResetPasswordModal()">Cancelar</button>
        <button class="m-btn ok-green reset-primary" type="button" id="resetSendBtn" onclick="sendResetPasswordEmail()">Enviar link</button>
      </div>
    </div>

    <div id="resetSuccessArea" class="reset-success-area hidden">
      <div class="reset-success-title">Verifique o seu email</div>
      <div class="reset-success-text">Enviámos um link de recuperação para:</div>
      <div class="reset-email-pill" id="resetEmailSent">email</div>
      <div class="reset-mini-note">Se não encontrar o email, confirme a pasta de spam/lixo eletrónico.</div>
      <div class="m-btns reset-actions">
        <button class="m-btn cancel reset-secondary" type="button" onclick="closeResetPasswordModal()">Fechar</button>
        <button class="m-btn ok-green reset-primary" type="button" id="resetResendBtn" onclick="sendResetPasswordEmail(true)">Reenviar</button>
      </div>
    </div>
  </div>
</div>

<!-- PASSWORD RECOVERY MODAL -->
<div class="overlay reset-overlay" id="recoveryModal" onclick="event.stopPropagation()">
  <div class="sheet reset-sheet recovery-sheet" onclick="event.stopPropagation()">
    <div class="sheet-handle"></div>
    <div class="reset-icon shield">🔐</div>
    <div class="sheet-title reset-title">Criar nova palavra-passe</div>
    <div class="reset-sub">Escolha uma palavra-passe segura para concluir a recuperação da sua conta.</div>

    <label class="reset-label" for="recoveryPass1">Nova palavra-passe</label>
    <input class="m-inp reset-input" id="recoveryPass1" type="password" placeholder="Nova palavra-passe" autocomplete="new-password" oninput="updateRecoveryStrength()"/>
    <label class="reset-label" for="recoveryPass2">Confirmar palavra-passe</label>
    <input class="m-inp reset-input" id="recoveryPass2" type="password" placeholder="Confirmar nova palavra-passe" autocomplete="new-password" oninput="updateRecoveryStrength()"/>

    <div class="strength-wrap">
      <div class="strength-track"><span id="pwdStrengthBar"></span></div>
      <div class="strength-label" id="pwdStrengthLabel">Força da senha</div>
    </div>

    <div class="pwd-rules">
      <div id="ruleLen">○ mínimo 8 caracteres</div>
      <div id="ruleUpper">○ uma letra maiúscula</div>
      <div id="ruleNumber">○ um número</div>
      <div id="ruleMatch">○ confirmação igual</div>
    </div>

    <div id="recoveryErr" class="reset-error"></div>
    <div class="m-btns reset-actions">
      <button class="m-btn cancel reset-secondary" type="button" onclick="closeRecoveryModal()">Cancelar</button>
      <button class="m-btn ok-green reset-primary" type="button" id="recoverySaveBtn" onclick="saveRecoveredPassword()">Guardar nova senha</button>
    </div>
  </div>
</div>

<!-- MODAL POUPANÇA -->
<div class="finance-modal-overlay" id="poupancaValueModal" aria-hidden="true">
  <div class="finance-modal-box">
    <button class="finance-modal-close" type="button" onclick="closePoupancaValueModal()">×</button>
    <div class="finance-modal-kicker" id="poupModalKicker">Poupança</div>
    <div class="finance-modal-title" id="poupModalTitle">Adicionar valor</div>
    <div class="finance-modal-sub" id="poupModalSub">Informe o valor e a descrição da operação.</div>
    <label class="finance-modal-label" for="poupModalValor">Valor</label>
    <input class="inp finance-modal-input" id="poupModalValor" type="number" inputmode="decimal" placeholder="Kz 0,00"/>
    <label class="finance-modal-label" for="poupModalDesc">Descrição</label>
    <input class="inp finance-modal-input" id="poupModalDesc" type="text" placeholder="Ex: Poupança do mês"/>
    <div class="finance-modal-error" id="poupModalError"></div>
    <div class="finance-modal-actions">
      <button class="m-btn cancel" type="button" onclick="closePoupancaValueModal()">Cancelar</button>
      <button class="m-btn ok-green" type="button" id="poupModalConfirm" onclick="confirmPoupancaValueModal()">Confirmar</button>
    </div>
  </div>
</div>


<!-- MODAL IMPORTAR EXTRATO -->
<div class="finance-modal-overlay import-overlay" id="importExtratoModal" aria-hidden="true">
  <div class="finance-modal-box import-modal-box">
    <button class="finance-modal-close" type="button" onclick="closeImportExtratoModal()">×</button>
    <div class="finance-modal-kicker">Importação bancária</div>
    <div class="finance-modal-title">Importar extrato</div>
    <div class="finance-modal-sub">Carregue um ficheiro CSV, TXT, XLS ou XLSX. O MeuCash lê os movimentos, sugere tipo e categoria, e permite confirmar antes de gravar.</div>
    <div class="import-upload-card">
      <input class="inp" id="extrato-file" type="file" accept=".csv,.txt,.xls,.xlsx" onchange="parseExtratoFile(this.files && this.files[0])"/>
      <div class="import-help">Dica: se o banco permitir, prefira CSV. Para Excel, mantém os cabeçalhos: data, descrição, valor/débito/crédito.</div>
    </div>
    <div class="import-summary" id="importSummary" style="display:none"></div>
    <div class="import-preview" id="importPreview"></div>
    <div class="finance-modal-error" id="importError"></div>
    <div class="finance-modal-actions import-actions">
      <button class="m-btn cancel" type="button" onclick="closeImportExtratoModal()">Cancelar</button>
      <button class="m-btn ok-green" type="button" id="importConfirmBtn" onclick="confirmImportExtrato()" disabled>Importar selecionados</button>
    </div>
  </div>
</div>

<div class="toast" id="toast"></div>

</div><!-- end root -->

<!-- CATEGORIA ESGOTADA -->
<div class="cat-esgotada-overlay" id="catEsgotadaModal">
  <div class="cat-esgotada-box">
    <div class="cat-esgotada-icon">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--yellow)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
        <line x1="12" y1="9" x2="12" y2="13"/>
        <line x1="12" y1="17" x2="12.01" y2="17"/>
      </svg>
    </div>
    <div class="cat-esgotada-title" id="catEsgotadaTitle">Categoria Esgotada</div>
    <div class="cat-esgotada-body" id="catEsgotadaBody">O valor desta categoria foi utilizado a 100%.</div>
    <div class="cat-esgotada-btns">
      <button class="cat-esgotada-btn primary" id="catEsgotadaAddBtn" onclick="abrirRepartirCategoria()">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:5px"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        Adicionar valor
      </button>
      <button class="cat-esgotada-btn secondary" onclick="fecharCatEsgotada()">Fechar</button>
    </div>
  </div>
</div>

<!-- ── JAVASCRIPT MODULES ── -->
<script src="js/config.js?v=38"></script>
<script src="js/utils.js?v=38"></script>
<script src="js/auth.js?v=38"></script>
<script src="js/sync.js?v=38"></script>
<script src="js/pin.js?v=38"></script>
<script src="js/navigation.js?v=38"></script>
<script src="js/ganhos.js?v=38"></script>
<script src="js/gastos.js?v=38"></script>
<script src="js/dividas.js?v=38"></script>
<script src="js/envelopes.js?v=38"></script>
<script src="js/poupanca.js?v=38"></script>
<script src="js/budget.js?v=38"></script>
<script src="js/historico.js?v=38"></script>
<script src="js/notas.js?v=38"></script>
<script src="js/recurring.js?v=38"></script>
<script src="js/dashboard.js?v=38"></script>
<script src="js/notifications.js?v=38"></script>
<script src="js/export.js?v=38"></script>
<script src="js/cobrar.js?v=38"></script>
<script src="js/import_extrato.js?v=38"></script>
<script src="js/init.js?v=38"></script>
<script src="js/pwa.js?v=38"></script>

<script src="js/equipa.js?v=38"></script>
</body>
</html>
