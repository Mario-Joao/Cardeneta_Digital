/* ==========================================================
   CADERNETA DIGITAL — Sprint 1 (Issue #1: Autenticação + RBAC)
   JavaScript puro com armazenamento local (localStorage).
   ========================================================== */

const STORAGE_KEY = "cadernetaDigital_sprint1_v1";
const SESSION_KEY = "cadernetaDigital_session_v1";

/* Matriz de permissões por perfil (RBAC) */
const RBAC_PERMISSIONS = {
  Administrador: { manageUsers: true, resetData: true, label: "Acesso total" },
  Coordenador:   { manageUsers: false, resetData: false, label: "Gestão escolar (sem gerir contas)" },
  "Direcção":    { manageUsers: false, resetData: false, label: "Supervisão e leitura" },
  Consulta:      { manageUsers: false, resetData: false, label: "Apenas leitura" }
};

const initialData = {
  utilizadores: [
    { id: 1, nome: "Administrador", email: "admin@escola.ao", senha: "admin123", perfil: "Administrador" },
    { id: 2, nome: "Coordenador", email: "coordenador@escola.ao", senha: "coord123", perfil: "Coordenador" },
    { id: 3, nome: "Utilizador Consulta", email: "consulta@escola.ao", senha: "consulta123", perfil: "Consulta" }
  ]
};

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...initialData, ...JSON.parse(saved) } : structuredClone(initialData);
  } catch (error) {
    console.warn("Não foi possível ler os dados guardados:", error);
    return structuredClone(initialData);
  }
}

let db = loadData();
let currentUser = null;
let currentView = "dashboard";
let editingRecord = null;

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function getPermissions() {
  if (!currentUser) return { manageUsers: false, resetData: false, label: "Sem sessão" };
  return RBAC_PERMISSIONS[currentUser.perfil] || RBAC_PERMISSIONS.Consulta;
}

function initials(name = "CT") {
  return name.trim().split(/\s+/).slice(0, 2).map(p => p[0].toUpperCase()).join("");
}

/* Elementos da interface */
const loginScreen = document.getElementById("loginScreen");
const appShell = document.getElementById("appShell");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const pageContent = document.getElementById("pageContent");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalFields = document.getElementById("modalFields");
const recordForm = document.getElementById("recordForm");
const toast = document.getElementById("toast");

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
}

/* Autenticação (Login / Logout / Sessão) */
function applySessionUI() {
  if (!currentUser) {
    loginScreen.classList.remove("hidden");
    appShell.classList.add("hidden");
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  loginScreen.classList.add("hidden");
  appShell.classList.remove("hidden");

  const av = initials(currentUser.nome);
  document.getElementById("sidebarAvatar").textContent = av;
  document.getElementById("sidebarUserName").textContent = currentUser.nome;
  document.getElementById("sidebarUserRole").textContent = currentUser.perfil;
  document.getElementById("topbarAvatar").textContent = av;
  document.getElementById("topbarUserName").textContent = currentUser.nome;
  document.getElementById("topbarUserRole").textContent = currentUser.perfil;

  renderView();
}

function loadSession() {
  try {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (!saved) return null;
    const parsed = JSON.parse(saved);
    return db.utilizadores.find(u => u.id === parsed.id) || null;
  } catch {
    return null;
  }
}

loginForm.addEventListener("submit", event => {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;

  const user = db.utilizadores.find(u => u.email.toLowerCase() === email && u.senha === password);
  if (!user) {
    loginError.textContent = "Email ou palavra-passe inválidos.";
    return;
  }

  loginError.textContent = "";
  currentUser = user;
  sessionStorage.setItem(SESSION_KEY, JSON.stringify({ id: user.id }));
  loginForm.reset();
  currentView = "dashboard";
  applySessionUI();
  showToast(`Bem-vindo, ${user.nome}!`);
});

function logout() {
  currentUser = null;
  sessionStorage.removeItem(SESSION_KEY);
  applySessionUI();
  showToast("Sessão terminada.");
}

document.getElementById("logoutButton").addEventListener("click", logout);
document.getElementById("topbarLogout").addEventListener("click", logout);

/* Formulário de utilizadores (Modal) */
const formDefinitions = {
  utilizadores: {
    title: "Adicionar utilizador",
    description: "Registe um utilizador, palavra-passe e perfil de acesso.",
    fields: [
      ["nome", "Nome completo", "text", true, "Ex.: Ana Silva"],
      ["email", "Email", "email", true, "ana@escola.ao"],
      ["senha", "Palavra-passe", "password", true, "Mínimo 4 caracteres"],
      ["perfil", "Perfil", "select", true, ["Administrador", "Coordenador", "Direcção", "Consulta"]]
    ]
  }
};

function buildField(field) {
  const [name, label, type, required, extra] = field;
  const requiredAttr = required ? "required" : "";
  let control = "";

  if (type === "select") {
    control = `<select name="${name}" ${requiredAttr}><option value="">Seleccione...</option>${extra.map(option => `<option value="${escapeHTML(option)}">${escapeHTML(option)}</option>`).join("")}</select>`;
  } else {
    const placeholder = typeof extra === "string" ? `placeholder="${escapeHTML(extra)}"` : "";
    control = `<input type="${type}" name="${name}" ${placeholder} ${requiredAttr}>`;
  }

  return `<div class="field"><label>${escapeHTML(label)}${required ? " *" : ""}</label>${control}</div>`;
}

function openModal(module, record = null) {
  const perms = getPermissions();
  if (module === "utilizadores" && !perms.manageUsers) {
    showToast("Sem permissão: apenas Administradores gerem utilizadores.");
    return;
  }

  const definition = formDefinitions[module];
  if (!definition) return;
  editingRecord = record ? { module, id: record.id } : null;
  document.getElementById("modalTitle").textContent = record ? "Editar utilizador" : definition.title;
  document.getElementById("modalDescription").textContent = definition.description;
  modalFields.innerHTML = definition.fields.map(buildField).join("");

  if (record) {
    Object.entries(record).forEach(([key, value]) => {
      const input = recordForm.elements.namedItem(key);
      if (input) input.value = value;
    });
  }

  modalBackdrop.classList.add("show");
  modalBackdrop.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modalBackdrop.classList.remove("show");
  modalBackdrop.setAttribute("aria-hidden", "true");
  recordForm.reset();
  editingRecord = null;
}

recordForm.addEventListener("submit", event => {
  event.preventDefault();
  const module = editingRecord?.module || currentView;
  const formData = new FormData(recordForm);
  const record = Object.fromEntries(formData.entries());

  if (module === "utilizadores") {
    if (record.senha.length < 4) {
      showToast("A palavra-passe deve ter pelo menos 4 caracteres.");
      return;
    }
    const duplicate = db.utilizadores.find(
      u => u.email.toLowerCase() === record.email.toLowerCase() && u.id !== editingRecord?.id
    );
    if (duplicate) {
      showToast("Já existe um utilizador com este email.");
      return;
    }
  }

  if (editingRecord) {
    const index = db[module].findIndex(item => item.id === editingRecord.id);
    if (index !== -1) db[module][index] = { ...db[module][index], ...record };
  } else {
    record.id = Date.now();
    db[module].unshift(record);
  }

  saveData();
  closeModal();
  renderView();
  showToast(editingRecord ? "Registo actualizado." : "Registo guardado com sucesso.");
});

/* Vistas */
function renderDashboard() {
  const perms = getPermissions();
  return `
    <div class="page-heading">
      <div>
        <h1>Dashboard — Sprint 1</h1>
        <p>Sessão iniciada como <strong>${escapeHTML(currentUser.nome)}</strong> (${escapeHTML(currentUser.perfil)}).</p>
      </div>
    </div>

    <div class="stats-grid">
      <article class="stat-card">
        <div class="stat-top"><span>Utilizadores registados</span><span class="stat-icon blue"><i data-lucide="shield-check"></i></span></div>
        <div class="stat-value">${db.utilizadores.length}</div>
        <div class="stat-note">Contas com acesso à plataforma</div>
      </article>
      <article class="stat-card">
        <div class="stat-top"><span>Perfil activo</span><span class="stat-icon purple"><i data-lucide="user-check"></i></span></div>
        <div class="stat-value">${escapeHTML(currentUser.perfil)}</div>
        <div class="stat-note">${escapeHTML(perms.label)}</div>
      </article>
      <article class="stat-card">
        <div class="stat-top"><span>Estado do projecto</span><span class="stat-icon green"><i data-lucide="git-branch"></i></span></div>
        <div class="stat-value">sprint-1</div>
        <div class="stat-note">Issue #1 (Autenticação + RBAC)</div>
      </article>
    </div>

    <section class="panel">
      <div class="panel-heading"><div><h2>Próximas entregas</h2><p>Planeamento incremental por sprints</p></div></div>
      <div class="notice-box" style="margin:0">
        <strong>Sprint 1 (actual):</strong> Autenticação por palavra-passe, controlo de acesso por perfil (RBAC) e esqueleto da aplicação.<br>
        <strong>Sprint 2:</strong> Turnos, cursos, turmas, alunos e base inicial de encarregados.<br>
        <strong>Sprint 3 e 4:</strong> Ocorrências (N:N e testemunhas), medidas disciplinares e contactos.<br>
        <strong>Sprint 5:</strong> Histórico do aluno em PDF, reuniões, relatórios e integração Flask + PostgreSQL.
      </div>
    </section>
  `;
}

function renderUtilizadores() {
  const perms = getPermissions();
  return `
    <div class="page-heading">
      <div>
        <h1>Utilizadores e permissões</h1>
        <p>Consulte os utilizadores e os seus perfis de acesso (RBAC).</p>
      </div>
      <div class="heading-actions">
        ${perms.manageUsers ? `<button class="button button-primary" data-add="utilizadores"><i data-lucide="plus"></i> Novo utilizador</button>` : `<span class="status pending">Modo só leitura</span>`}
      </div>
    </div>
    ${!perms.manageUsers ? `<div class="notice-box">O seu perfil (<strong>${escapeHTML(currentUser.perfil)}</strong>) não tem permissão para criar, editar ou eliminar utilizadores.</div>` : ""}
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Nome</th><th>Email</th><th>Perfil</th>${perms.manageUsers ? `<th>Acções</th>` : ""}</tr></thead>
        <tbody>
          ${db.utilizadores.map(u => `
            <tr>
              <td><strong>${escapeHTML(u.nome)}</strong></td>
              <td>${escapeHTML(u.email)}</td>
              <td><span class="status ${u.perfil === "Administrador" ? "done" : "open"}">${escapeHTML(u.perfil)}</span></td>
              ${perms.manageUsers ? `
                <td><div class="row-actions">
                  <button title="Editar" data-action="edit" data-module="utilizadores" data-id="${u.id}"><i data-lucide="pencil"></i></button>
                  <button title="Eliminar" data-action="delete" data-module="utilizadores" data-id="${u.id}"><i data-lucide="trash-2"></i></button>
                </div></td>
              ` : ""}
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderDefinicoes() {
  const perms = getPermissions();
  return `
    <div class="page-heading"><div><h1>Definições</h1><p>Configurações gerais da Sprint 1.</p></div></div>
    <section class="panel">
      <h2 style="font-size:13px">Armazenamento local</h2>
      <p style="color:#78869a;font-size:11px;line-height:1.6">Os dados deste protótipo ficam guardados no navegador deste dispositivo. Na Sprint 5 serão migrados para Flask + PostgreSQL.</p>
      ${perms.resetData ? `<button class="button button-light" id="resetData">Repor dados de demonstração</button>` : `<span class="status pending">Apenas Administrador pode repor dados</span>`}
    </section>
  `;
}

function renderView() {
  const titles = { dashboard: "Dashboard", utilizadores: "Utilizadores", definicoes: "Definições" };
  document.getElementById("breadcrumbCurrent").textContent = titles[currentView] || "Dashboard";

  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.toggle("active", button.dataset.view === currentView);
  });

  if (currentView === "dashboard") pageContent.innerHTML = renderDashboard();
  else if (currentView === "utilizadores") pageContent.innerHTML = renderUtilizadores();
  else pageContent.innerHTML = renderDefinicoes();

  if (window.lucide) window.lucide.createIcons();
}

function goToView(view) {
  currentView = view;
  renderView();
  document.getElementById("sidebar").classList.remove("open");
}

/* Eventos */
document.querySelectorAll(".nav-link").forEach(button => {
  button.addEventListener("click", () => goToView(button.dataset.view));
});

pageContent.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) return openModal(addButton.dataset.add);

  const actionButton = event.target.closest("[data-action]");
  if (actionButton) {
    const perms = getPermissions();
    if (!perms.manageUsers) return showToast("Sem permissão para esta acção.");

    const { action, module, id } = actionButton.dataset;
    const record = db[module].find(item => String(item.id) === String(id));
    if (!record) return;

    if (action === "edit") openModal(module, record);
    if (action === "delete") {
      if (String(id) === String(currentUser.id)) {
        return showToast("Não pode eliminar a sua própria conta activa.");
      }
      if (confirm("Tem a certeza de que pretende eliminar este utilizador?")) {
        db[module] = db[module].filter(item => String(item.id) !== String(id));
        saveData();
        renderView();
        showToast("Utilizador eliminado.");
      }
    }
  }

  if (event.target.closest("#resetData")) {
    if (confirm("Repor os dados de demonstração? A sessão será encerrada.")) {
      db = structuredClone(initialData);
      saveData();
      logout();
    }
  }
});

document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("cancelModal").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", event => {
  if (event.target === modalBackdrop) closeModal();
});

document.getElementById("openSidebar").addEventListener("click", () => document.getElementById("sidebar").classList.add("open"));
document.getElementById("closeSidebar").addEventListener("click", () => document.getElementById("sidebar").classList.remove("open"));

document.getElementById("globalSearch").addEventListener("input", event => {
  const term = event.target.value.toLocaleLowerCase("pt");
  document.querySelectorAll(".data-table tbody tr").forEach(row => {
    row.style.display = row.textContent.toLocaleLowerCase("pt").includes(term) ? "" : "none";
  });
});

document.getElementById("notificationButton").addEventListener("click", () => showToast("Não existem notificações novas."));
document.getElementById("helpButton").addEventListener("click", () => showToast("Sprint 1: consulte o README.md e processo.md."));

/* Arranque */
currentUser = loadSession();
applySessionUI();
