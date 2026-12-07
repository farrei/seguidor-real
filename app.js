/**
 * Seguidor Real — auditoria de seguidores para pequenos criadores no Instagram
 *
 * Sem back-end, sem dependências externas e sem sincronização ao vivo.
 * O Instagram não permite puxar a lista de seguidores de outra conta pela API
 * nem exportar seguidores em massa por ela. Por isso o app trabalha com:
 *   1. um conjunto de demonstração embutido (28 seguidores de exemplo), ou
 *   2. dados que o próprio usuário cola ou envia em CSV.
 * Todos os dados ficam no navegador do usuário (localStorage).
 */

// ---------------------------------------------------------------------------
// Dados de demonstração
// ---------------------------------------------------------------------------
// Amostra ilustrativa de 28 seguidores. O padrão foi inspirado no perfil real
// de referência @faelferrei (4.372 seguidores, maioria no Brasil, com uma
// parcela relevante na Rússia) — mas os 28 nomes abaixo são fictícios e a
// amostra não reproduz as porcentagens exatas do perfil real.
const DEMO_FOLLOWERS = [
  // Engajados — postam com frequência e interagem
  { username: "ana.treina", name: "Ana Souza", country: "Brasil", language: "pt", posts: 87, followers: 1200, following: 800, lastPostDays: 3, likesAvg: 42, commentsAvg: 5, hasPic: true, isVerified: false },
  { username: "carlos.silva89", name: "Carlos Silva", country: "Brasil", language: "pt", posts: 54, followers: 890, following: 620, lastPostDays: 7, likesAvg: 35, commentsAvg: 4, hasPic: true, isVerified: false },
  { username: "mariana.fit", name: "Mariana Lopes", country: "Brasil", language: "pt", posts: 120, followers: 3400, following: 900, lastPostDays: 2, likesAvg: 58, commentsAvg: 6, hasPic: true, isVerified: false },
  { username: "pedro.henrique", name: "Pedro Henrique", country: "Brasil", language: "pt", posts: 33, followers: 450, following: 500, lastPostDays: 12, likesAvg: 28, commentsAvg: 3, hasPic: true, isVerified: false },
  { username: "julia.costa", name: "Júlia Costa", country: "Brasil", language: "pt", posts: 76, followers: 2100, following: 1100, lastPostDays: 5, likesAvg: 40, commentsAvg: 4, hasPic: true, isVerified: true },
  { username: "thiago.oliveira", name: "Thiago Oliveira", country: "Brasil", language: "pt", posts: 41, followers: 670, following: 430, lastPostDays: 9, likesAvg: 31, commentsAvg: 3, hasPic: true, isVerified: false },
  // Reais — conta ativa, com foto e posts, mas interação baixa ou moderada
  { username: "lucas.mendes", name: "Lucas Mendes", country: "Brasil", language: "pt", posts: 28, followers: 320, following: 410, lastPostDays: 45, likesAvg: 12, commentsAvg: 1, hasPic: true, isVerified: false },
  { username: "beatriz.ramos", name: "Beatriz Ramos", country: "Brasil", language: "pt", posts: 19, followers: 280, following: 350, lastPostDays: 60, likesAvg: 9, commentsAvg: 0, hasPic: true, isVerified: false },
  { username: "gabriel.santos", name: "Gabriel Santos", country: "Brasil", language: "pt", posts: 45, followers: 510, following: 600, lastPostDays: 38, likesAvg: 15, commentsAvg: 1, hasPic: true, isVerified: false },
  { username: "camila.freitas", name: "Camila Freitas", country: "Brasil", language: "pt", posts: 22, followers: 190, following: 260, lastPostDays: 90, likesAvg: 7, commentsAvg: 0, hasPic: true, isVerified: false },
  { username: "felipe.rocha", name: "Felipe Rocha", country: "Brasil", language: "pt", posts: 31, followers: 400, following: 380, lastPostDays: 52, likesAvg: 11, commentsAvg: 1, hasPic: true, isVerified: false },
  { username: "larissa.alves", name: "Larissa Alves", country: "Brasil", language: "pt", posts: 15, followers: 150, following: 220, lastPostDays: 75, likesAvg: 6, commentsAvg: 0, hasPic: true, isVerified: false },
  { username: "diego.ferreira", name: "Diego Ferreira", country: "Brasil", language: "pt", posts: 26, followers: 340, following: 410, lastPostDays: 48, likesAvg: 10, commentsAvg: 0, hasPic: true, isVerified: false },
  { username: "patricia.lima", name: "Patrícia Lima", country: "Brasil", language: "pt", posts: 12, followers: 120, following: 180, lastPostDays: 110, likesAvg: 5, commentsAvg: 0, hasPic: true, isVerified: false },
  { username: "bruno.carvalho", name: "Bruno Carvalho", country: "Brasil", language: "pt", posts: 39, followers: 480, following: 520, lastPostDays: 65, likesAvg: 13, commentsAvg: 1, hasPic: true, isVerified: false },
  { username: "vanessa.moura", name: "Vanessa Moura", country: "Brasil", language: "pt", posts: 18, followers: 210, following: 300, lastPostDays: 80, likesAvg: 8, commentsAvg: 0, hasPic: true, isVerified: false },
  // Fantasmas — sem posts ou sem postar há muito tempo, com engajamento quase zero
  { username: "user123456", name: "Usuário sem nome", country: "Brasil", language: "pt", posts: 0, followers: 12, following: 900, lastPostDays: 999, likesAvg: 0, commentsAvg: 0, hasPic: false, isVerified: false },
  { username: "marina.old", name: "Marina Old", country: "Brasil", language: "pt", posts: 3, followers: 45, following: 120, lastPostDays: 365, likesAvg: 1, commentsAvg: 0, hasPic: false, isVerified: false },
  { username: "ghost.account", name: "Conta Fantasma", country: "Brasil", language: "pt", posts: 1, followers: 8, following: 1500, lastPostDays: 240, likesAvg: 0, commentsAvg: 0, hasPic: false, isVerified: false },
  { username: "joao.parado", name: "João Parado", country: "Brasil", language: "pt", posts: 5, followers: 60, following: 200, lastPostDays: 210, likesAvg: 2, commentsAvg: 0, hasPic: true, isVerified: false },
  { username: "conta.antiga22", name: "Conta Antiga", country: "Brasil", language: "pt", posts: 2, followers: 30, following: 90, lastPostDays: 300, likesAvg: 0, commentsAvg: 0, hasPic: false, isVerified: false },
  { username: "sem.foto.99", name: "Sem Foto", country: "Brasil", language: "pt", posts: 0, followers: 5, following: 700, lastPostDays: 999, likesAvg: 0, commentsAvg: 0, hasPic: false, isVerified: false },
  // Fora do nicho — país diferente do Brasil e idioma diferente de português
  { username: "ivan.petrov", name: "Ivan Petrov", country: "Rússia", language: "ru", posts: 40, followers: 800, following: 600, lastPostDays: 10, likesAvg: 25, commentsAvg: 2, hasPic: true, isVerified: false },
  { username: "olga.smirnova", name: "Olga Smirnova", country: "Rússia", language: "ru", posts: 28, followers: 650, following: 500, lastPostDays: 15, likesAvg: 18, commentsAvg: 1, hasPic: true, isVerified: false },
  { username: "dmitri.volkov", name: "Dmitri Volkov", country: "Rússia", language: "ru", posts: 22, followers: 400, following: 350, lastPostDays: 20, likesAvg: 12, commentsAvg: 1, hasPic: true, isVerified: false },
  { username: "elena.kuznetsova", name: "Elena Kuznetsova", country: "Rússia", language: "ru", posts: 15, followers: 300, following: 280, lastPostDays: 25, likesAvg: 9, commentsAvg: 0, hasPic: true, isVerified: false },
  { username: "marco.rossi", name: "Marco Rossi", country: "Itália", language: "it", posts: 35, followers: 900, following: 700, lastPostDays: 8, likesAvg: 22, commentsAvg: 2, hasPic: true, isVerified: false },
  { username: "alex.miller", name: "Alex Miller", country: "EUA", language: "en", posts: 50, followers: 1200, following: 800, lastPostDays: 6, likesAvg: 30, commentsAvg: 3, hasPic: true, isVerified: false },
];

// Rótulos das categorias, usados na interface e nos filtros.
const CATEGORIES = {
  engajado: { label: "Engajado", emoji: "🔥" },
  real: { label: "Real", emoji: "✅" },
  fantasma: { label: "Fantasma", emoji: "👻" },
  "fora-do-nicho": { label: "Fora do nicho", emoji: "🌍" },
};

const CSV_COLUMNS = [
  "username", "name", "country", "language", "posts", "followers",
  "following", "lastPostDays", "likesAvg", "commentsAvg", "hasPic", "isVerified",
];
const NUMERIC_COLUMNS = ["posts", "followers", "following", "lastPostDays", "likesAvg", "commentsAvg"];
const BOOLEAN_COLUMNS = ["hasPic", "isVerified"];
const STORAGE_KEY = "seguidor-real-data-v1";

// ---------------------------------------------------------------------------
// Classificação — regras transparentes, na ordem em que são aplicadas
// ---------------------------------------------------------------------------
// 1. Fantasma: 0 posts, OU último post há mais de 180 dias com engajamento
//    quase zero (média de curtidas menor que 5 e nenhum comentário).
// 2. Fora do nicho: país diferente de Brasil E idioma diferente de português.
// 3. Engajado: último post há no máximo 30 dias, com média de 3+ comentários
//    e 20+ curtidas por post.
// 4. Real: todo o resto — conta com foto e posts, mas sem os sinais acima.
// A ordem importa: um fantasma estrangeiro é fantasma primeiro; um seguidor
// estrangeiro que interage muito continua fora do nicho, não engajado.
function classify(f) {
  const isGhost =
    f.posts === 0 ||
    (f.lastPostDays > 180 && f.likesAvg < 5 && f.commentsAvg === 0);

  if (isGhost) {
    return {
      category: "fantasma",
      score: scoreFor(f),
      reason: f.posts === 0
        ? "Nenhum post publicado."
        : "Último post há mais de 180 dias e quase nenhum engajamento.",
    };
  }

  const outOfNiche = f.country !== "Brasil" && f.language !== "pt";
  if (outOfNiche) {
    return {
      category: "fora-do-nicho",
      score: scoreFor(f),
      reason: `País ${f.country} e idioma ${f.language.toUpperCase()} — fora do público em português do Brasil.`,
    };
  }

  const isEngaged =
    f.lastPostDays <= 30 && f.commentsAvg >= 3 && f.likesAvg >= 20;
  if (isEngaged) {
    return {
      category: "engajado",
      score: scoreFor(f),
      reason: `Postou há ${f.lastPostDays} dias e interage bastante (média de ${f.likesAvg} curtidas e ${f.commentsAvg} comentários).`,
    };
  }

  return {
    category: "real",
    score: scoreFor(f),
    reason: f.hasPic
      ? "Conta ativa, com foto e posts, mas com interação baixa ou moderada."
      : "Conta com posts, mas sem foto de perfil e com interação baixa.",
  };
}

// Pontuação de 0 a 100. É uma heurística, não uma nota oficial do Instagram:
// começa em 100 e perde pontos por inatividade, falta de foto e baixo
// engajamento; ganha um bônus pequeno por comentários frequentes.
function scoreFor(f) {
  let score = 100;
  if (f.posts === 0) score -= 50;
  if (f.lastPostDays > 180) score -= 30;
  else if (f.lastPostDays > 90) score -= 15;
  else if (f.lastPostDays > 30) score -= 5;
  if (!f.hasPic) score -= 20;
  if (f.likesAvg === 0) score -= 10;
  else if (f.likesAvg < 5) score -= 5;
  if (f.country !== "Brasil") score -= 15;
  if (f.language !== "pt") score -= 10;
  if (f.commentsAvg >= 3) score += 10;
  return Math.max(0, Math.min(100, score));
}

// ---------------------------------------------------------------------------
// Estado
// ---------------------------------------------------------------------------
let followers = loadStoredData();
let activeFilter = "todos";
let searchTerm = "";
let sortBy = "score";

function loadStoredData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEMO_FOLLOWERS);
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return structuredClone(DEMO_FOLLOWERS);
    return parsed.map(normalizeRow).filter(Boolean);
  } catch (e) {
    return structuredClone(DEMO_FOLLOWERS);
  }
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(followers));
  } catch (e) {
    // Se o navegador bloquear o armazenamento, o app continua funcionando
    // só nesta sessão. Não é um erro fatal.
  }
}

// ---------------------------------------------------------------------------
// Normalização e validação de linhas (CSV ou colagem)
// ---------------------------------------------------------------------------
function toNumber(value, fallback = 0) {
  const n = Number(String(value).trim().replace(",", "."));
  return Number.isFinite(n) ? n : fallback;
}

function toBoolean(value) {
  const v = String(value).trim().toLowerCase();
  return v === "true" || v === "sim" || v === "1" || v === "yes";
}

// Normaliza uma linha bruta. Devolve null quando a linha é inválida,
// com o motivo em row._error (usado só para exibir o erro, sem salvar).
function normalizeRow(raw) {
  if (!raw || typeof raw !== "object") return null;
  const username = String(raw.username || "").trim().replace(/^@/, "");
  if (!username) return null;
  return {
    username,
    name: String(raw.name || username).trim() || username,
    country: String(raw.country || "Brasil").trim() || "Brasil",
    language: String(raw.language || "pt").trim().toLowerCase() || "pt",
    posts: Math.max(0, Math.round(toNumber(raw.posts, 0))),
    followers: Math.max(0, Math.round(toNumber(raw.followers, 0))),
    following: Math.max(0, Math.round(toNumber(raw.following, 0))),
    lastPostDays: Math.max(0, Math.round(toNumber(raw.lastPostDays, 999))),
    likesAvg: Math.max(0, toNumber(raw.likesAvg, 0)),
    commentsAvg: Math.max(0, toNumber(raw.commentsAvg, 0)),
    hasPic: raw.hasPic === undefined ? false : toBoolean(raw.hasPic),
    isVerified: raw.isVerified === undefined ? false : toBoolean(raw.isVerified),
  };
}

// Quebra uma linha de CSV respeitando aspas duplas.
function splitCsvLine(line) {
  const out = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') { current += '"'; i++; }
      else inQuotes = !inQuotes;
    } else if (ch === "," && !inQuotes) {
      out.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  out.push(current.trim());
  return out;
}

// Converte texto CSV em lista de seguidores. Devolve { rows, errors }.
function parseCsv(text) {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length === 0) return { rows: [], errors: ["O arquivo está vazio."] };

  const header = splitCsvLine(lines[0]).map((h) => h.trim());
  const missing = CSV_COLUMNS.filter((c) => !header.includes(c));
  if (missing.length > 0) {
    return { rows: [], errors: [`Cabeçalho incompleto. Faltam as colunas: ${missing.join(", ")}.`] };
  }

  const rows = [];
  const errors = [];
  lines.slice(1).forEach((line, index) => {
    const values = splitCsvLine(line);
    if (values.length !== header.length) {
      errors.push(`Linha ${index + 2}: número de colunas diferente do cabeçalho. Linha ignorada.`);
      return;
    }
    const raw = {};
    header.forEach((col, i) => { raw[col] = values[i]; });
    const row = normalizeRow(raw);
    if (!row) {
      errors.push(`Linha ${index + 2}: username vazio. Linha ignorada.`);
      return;
    }
    rows.push(row);
  });
  return { rows, errors };
}

// Uma linha colada (só o username) vira um registro básico. A classificação
// fica provisória: sem dados de posts e engajamento, o app não consegue
// afirmar se a conta é fantasma ou engajada.
function parsePastedUsernames(text) {
  const lines = text.split(/\r?\n/).map((l) => l.trim().replace(/^@/, "")).filter(Boolean);
  return lines.map((username) => ({
    username,
    name: username,
    country: "Brasil",
    language: "pt",
    posts: 1,
    followers: 0,
    following: 0,
    lastPostDays: 60,
    likesAvg: 0,
    commentsAvg: 0,
    hasPic: false,
    isVerified: false,
  }));
}

// ---------------------------------------------------------------------------
// Painel (dashboard)
// ---------------------------------------------------------------------------
function computeStats(list) {
  const byCategory = { engajado: 0, real: 0, fantasma: 0, "fora-do-nicho": 0 };
  list.forEach((f) => { byCategory[classify(f).category]++; });
  const total = list.length;
  const realRate = total === 0 ? 0 : Math.round(((byCategory.real + byCategory.engajado) / total) * 100);
  return { total, byCategory, realRate };
}

function percent(count, total) {
  return total === 0 ? "0%" : `${Math.round((count / total) * 100)}%`;
}

function renderStats() {
  const stats = computeStats(followers);
  const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
  set("stat-total", stats.total);
  set("stat-real-rate", `${stats.realRate}%`);
  set("stat-engajado", stats.byCategory.engajado);
  set("stat-real", stats.byCategory.real);
  set("stat-fantasma", stats.byCategory.fantasma);
  set("stat-fora", stats.byCategory["fora-do-nicho"]);
  set("stat-engajado-pct", percent(stats.byCategory.engajado, stats.total));
  set("stat-real-pct", percent(stats.byCategory.real, stats.total));
  set("stat-fantasma-pct", percent(stats.byCategory.fantasma, stats.total));
  set("stat-fora-pct", percent(stats.byCategory["fora-do-nicho"], stats.total));
  set("result-count", `${visibleFollowers().length} de ${stats.total} seguidores`);
}

// ---------------------------------------------------------------------------
// Lista de seguidores
// ---------------------------------------------------------------------------
function visibleFollowers() {
  const term = searchTerm.trim().toLowerCase();
  let list = followers
    .map((f) => ({ ...f, result: classify(f) }))
    .filter((f) => activeFilter === "todos" || f.result.category === activeFilter)
    .filter((f) => !term || f.username.toLowerCase().includes(term) || f.name.toLowerCase().includes(term));

  if (sortBy === "score") list.sort((a, b) => b.result.score - a.result.score);
  if (sortBy === "name") list.sort((a, b) => a.username.localeCompare(b.username));
  if (sortBy === "recent") list.sort((a, b) => a.lastPostDays - b.lastPostDays);
  return list;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderList() {
  const container = document.getElementById("followers-list");
  if (!container) return;
  const list = visibleFollowers();

  if (list.length === 0) {
    container.innerHTML = `<p class="empty">Nenhum seguidor encontrado com esses filtros. Tente outra busca ou limpe o filtro.</p>`;
    renderStats();
    return;
  }

  container.innerHTML = list.map((f) => {
    const cat = CATEGORIES[f.result.category];
    const lastPost = f.lastPostDays >= 999
      ? "sem post registrado"
      : f.lastPostDays === 0
        ? "postou hoje"
        : f.lastPostDays === 1
          ? "postou há 1 dia"
          : `postou há ${f.lastPostDays} dias`;
    return `
      <article class="follower-card">
        <div class="follower-head">
          <span class="avatar" aria-hidden="true">${escapeHtml(f.name.trim().charAt(0).toUpperCase() || "?")}</span>
          <div>
            <h3>@${escapeHtml(f.username)}${f.isVerified ? ' <span title="Conta verificada">✓</span>' : ""}</h3>
            <p>${escapeHtml(f.name)} · ${escapeHtml(f.country)}</p>
          </div>
          <span class="badge badge-${f.result.category}">${cat.emoji} ${cat.label}</span>
        </div>
        <p class="reason">${escapeHtml(f.result.reason)}</p>
        <dl class="follower-meta">
          <div><dt>Nota</dt><dd>${f.result.score}/100</dd></div>
          <div><dt>Posts</dt><dd>${f.posts}</dd></div>
          <div><dt>Último post</dt><dd>${lastPost}</dd></div>
          <div><dt>Curtidas/post</dt><dd>${f.likesAvg}</dd></div>
          <div><dt>Comentários/post</dt><dd>${f.commentsAvg}</dd></div>
          <div><dt>Seguindo</dt><dd>${f.following}</dd></div>
        </dl>
      </article>`;
  }).join("");

  renderStats();
}

// ---------------------------------------------------------------------------
// Exportar, importar e redefinir
// ---------------------------------------------------------------------------
function csvCell(value) {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function exportCsv() {
  const header = CSV_COLUMNS.join(",");
  const lines = followers.map((f) => {
    const result = classify(f);
    return [...CSV_COLUMNS.map((col) => csvCell(f[col])), csvCell(result.category), csvCell(result.score)].join(",");
  });
  const csv = [header + ",categoria,nota", ...lines].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "seguidor-real-auditoria.csv";
  a.click();
  URL.revokeObjectURL(url);
  showMessage("Auditoria exportada em CSV, com categoria e nota de cada seguidor.", "ok");
}

function showMessage(text, type = "ok") {
  const el = document.getElementById("import-message");
  if (!el) return;
  el.textContent = text;
  el.className = `message message-${type}`;
  el.hidden = false;
}

function showErrors(errors) {
  const el = document.getElementById("import-message");
  if (!el) return;
  el.innerHTML = errors.map((e) => `<p>${escapeHtml(e)}</p>`).join("");
  el.className = "message message-error";
  el.hidden = false;
}

function applyNewData(rows, sourceLabel) {
  followers = rows;
  saveData();
  activeFilter = "todos";
  const filterButtons = document.querySelectorAll("[data-filter]");
  filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.filter === "todos"));
  renderList();
  showMessage(`${rows.length} seguidores carregados (${sourceLabel}). Os dados ficam só no seu navegador.`, "ok");
}

// ---------------------------------------------------------------------------
// Inicialização
// ---------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("search");
  const sortSelect = document.getElementById("sort");
  const fileInput = document.getElementById("csv-file");
  const pasteArea = document.getElementById("paste-area");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => { searchTerm = e.target.value; renderList(); });
  }
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => { sortBy = e.target.value; renderList(); });
  }

  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("active", b === button));
      renderList();
    });
  });

  if (fileInput) {
    fileInput.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const text = await file.text();
      const { rows, errors } = parseCsv(text);
      if (rows.length === 0) {
        showErrors(errors.length ? errors : ["Nenhuma linha válida encontrada no arquivo."]);
        return;
      }
      if (errors.length) showErrors(errors);
      applyNewData(rows, `arquivo ${file.name}`);
      e.target.value = "";
    });
  }

  const pasteButton = document.getElementById("paste-button");
  if (pasteButton) {
    pasteButton.addEventListener("click", () => {
      const rows = parsePastedUsernames(pasteArea.value);
      if (rows.length === 0) {
        showMessage("Cole pelo menos um username, um por linha.", "error");
        return;
      }
      applyNewData(rows, "lista colada");
      showMessage(
        `${rows.length} seguidores carregados (lista colada). Atenção: a classificação é provisória, porque a colagem não traz posts nem engajamento.`,
        "ok"
      );
    });
  }

  const sampleButton = document.getElementById("load-sample");
  if (sampleButton) {
    sampleButton.addEventListener("click", async () => {
      try {
        const response = await fetch("sample-followers.csv");
        if (!response.ok) throw new Error("sample não encontrado");
        const { rows, errors } = parseCsv(await response.text());
        if (rows.length === 0) throw new Error("sample inválido");
        if (errors.length) showErrors(errors);
        applyNewData(rows, "arquivo de exemplo");
      } catch (e) {
        // Se abrir o index.html direto pelo arquivo, o fetch pode ser bloqueado.
        applyNewData(structuredClone(DEMO_FOLLOWERS), "demonstração embutida");
      }
    });
  }

  const exportButton = document.getElementById("export-button");
  if (exportButton) exportButton.addEventListener("click", exportCsv);

  const resetButton = document.getElementById("reset-button");
  if (resetButton) {
    resetButton.addEventListener("click", () => {
      followers = structuredClone(DEMO_FOLLOWERS);
      saveData();
      activeFilter = "todos";
      searchTerm = "";
      if (searchInput) searchInput.value = "";
      document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("active", b.dataset.filter === "todos"));
      renderList();
      showMessage("Voltamos aos dados de demonstração.", "ok");
    });
  }

  renderList();
});
