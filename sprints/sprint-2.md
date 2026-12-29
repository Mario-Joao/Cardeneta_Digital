# Sprint 2 (26/12/2026 a 29/12/2026) — Tag prevista: `sprint-2`

---

## 1. Fecho oficial da Sprint 1 (registo complementar do Git)

Registo dos *timestamps* finais da Sprint 1 a partir do `git log --date=iso` e da tag `sprint-1` (fuso `+0100 / WAT`):

| Item | Commit inicial (data/hora) | Merge na `main` (data/hora) | Quem fez *merge* | Intervalo Commit → Merge | Observações |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **PR #11** (`Delcia-isptec-patch-1`) — `requisitos.md` | `9e74798` · `2026-12-25 15:54:38 +0100` | `90e0b9a` · `2026-12-25 20:32:35 +0100` | `@Delcia-isptec` | 4 h 37 min 57 s | Submetido via `Add files via upload` |
| **PR #12** (`docs/sprint-1-estrutura`) — `processo.md` + `sprints/sprint-1.md` | `f11d705` · `2026-12-25 19:16:03 +0100` | `a6fe61f` · `2026-12-25 22:56:50 +0100` | `@realdinofrancisco` | 3 h 40 min 47 s | Autor no Git: `Mario da Silva Joao`; *merge* cruzado |

- **Tag `sprint-1`:** criada em `2026-12-26 00:02:09 +0100`, apontando para `a6fe61f`.

---

## 2. Sprint Planning e divisão real

- **Sprint Goal:** concluir a **Issue `#2`** (autenticação por palavra-passe e controlo de acesso por perfil — RBAC) e avançar/fechar a **Issue `#3`** (gestão de turnos, cursos, turmas e alunos), estruturando o projeto em **Flask + PostgreSQL** com dados 100% fictícios (Lei n.º 22/11).
- **Quadro Kanban (`https://github.com/users/Mario-Joao/projects/4`):** vistas **`Product List`** e **`Sprint Atual`** configuradas; limites WIP: `In progress ≤ 4` e `In review ≤ 5`.
- **Nota de numeração:** no repositório real o PR `#1` ocupou o identificador `#1`, pelo que **`#2` = Auth/RBAC**, **`#3` = Turnos/Cursos/Turmas/Alunos** e **`#4` = Ocorrências** (diferindo de um plano anterior partilhado no grupo).
- **Adaptação de papéis:** durante a execução, `@ripembele` assumiu a base de dados (`database/schema.sql`), a documentação do modelo (`docs/modelo_dados.md`) e o backend/templates Flask (`app.py`, `templates/`), enquanto `@realdinofrancisco` submeteu os ficheiros de frontend na raiz (`index.html`, `app.js`, `style.css`, `validacao_turmas.js`). `@Delcia-isptec` (PO) submeteu o diagrama de casos de uso (`casos_uso.JPEG`) e `@Mario-Joao` (SM) coordenou as revisões, *merges* e o fecho documental.

---

## 3. Rastreabilidade de PRs e commits integrados na `main` (`a6fe61f..4f172a0`)

Todos os *merges* ocorreram em `29/12/2026` (fuso `+0100 / WAT`), somando **12 ficheiros novos e 1 222 inserções**:

| PR | Branch / Origem | Autor | Entregáveis principais | 1.º commit (WAT) | Merge na `main` (WAT) | Quem fez *merge* | Intervalo 1.º commit → Merge | Observações |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **#16** | `realdinofrancisco-patch-2` | `@realdinofrancisco` | `index.html` (117), `app.js` (561), `style.css` (244), `validacao_turmas.js` (21) | `e4fb647` · `23:25:28` | `3a1af5f` · `23:44:17` | `@Mario-Joao` | 18 min 49 s | Submetido via `Add files via upload`; ficheiros na raiz separados de `templates/` |
| **#14** | `Delcia-isptec-patch-2` | `@Delcia-isptec` | `casos_uso.JPEG` (UC01–UC11) | `0c7018c` · `22:50:25` | `1a202ad` · `23:44:37` | `@Mario-Joao` | 54 min 12 s | Diagrama legível; perfil `Consulta` e `classes` ficam para alinhamento futuro |
| **#15** | `feat/issue-3-alunos` | `@ripembele` | `database/schema.sql` (7 tabelas), `docs/modelo_dados.md`, `app.py` (134), `requirements.txt`, `templates/{base,lista,login}.html` | `55acb43` · `20:42:01` (`19:42:01 +0000`) | `4f172a0` · `23:46:03` | `@Mario-Joao` | 3 h 04 min 02 s | Commits intermédios: `ca1c426` (`22:28:58 WAT`) e `24b2475` (`23:29:51 WAT`, correção do Mermaid); `16 min 12 s` do último commit até ao merge; usou `Refs #3` |

---

## 4. Métricas de fecho da Sprint 2 (`29/12/2026`, `~23:52 WAT`)

- **Estado do quadro no fecho:**
  - **`Backlog`:** `5` itens (visíveis: `#4` e `#5` na Sprint 3; `#6` na Sprint 4).
  - **`Ready`:** `0`.
  - **`In progress`:** **`1 / 4`** (`#3` — *Gestão de turnos, cursos, turmas e alunos*, `P0`, `Sprint 2`).
  - **`In review`:** **`1 / 5`** (`#2` — *Autenticação por palavra-passe e controlo de acesso por perfil (RBAC)*, `P0`, `Sprint 2`).
  - **`Done`:** **`0`**.
- **WIP máximo verificado no snapshot de fecho:** `1` em `In progress` (limite `4`) e `1` em `In review` (limite `5`). *(Sem monitorização contínua hora a hora ao longo da sprint.)*
- **Débito (*Throughput*):**
  - **PRs integrados na `main`:** **`3`** (`#14`, `#15`, `#16`).
  - ***Issues* concluídas (`Done`):** **`0`** (ambas `#2` e `#3` aguardam validação ponta a ponta e fecho pela DoD).
- **Idade do item mais antigo em curso (*Item Age*):** **`#2`** — iniciada na Sprint 1 (~`22/12/2026`, evento relativo `3d ago` registado em `25/12/2026`, sem hora exata), totalizando **~7 dias** em `29/12/2026`.
- ***Cycle Time* das *issues* fechadas:** **`N/A`** (nenhuma *issue* fechada nesta sprint).

---

## 5. Sprint Review (`29/12/2026`)

- **O que entrou de facto na `main`:** base relacional PostgreSQL com 7 tabelas (`utilizadores`, `turnos`, `cursos`, `turmas`, `alunos`, `ocorrencias`, `ocorrencia_aluno`), documentação em `docs/modelo_dados.md`, diagrama de casos de uso (`casos_uso.JPEG`), backend Flask com CRUD/autenticação/templates básicos (`app.py`, `templates/`) e ficheiros de frontend na raiz (`index.html`, `app.js`, `style.css`, `validacao_turmas.js`).
- **O que NÃO cumpriu ainda a DoD e transita para a Sprint 3:**
  - **Issue `#2` (`In review`):** falta validar testes práticos dos 4 perfis RBAC e alinhar as strings de perfil entre código/documentação (`Coordenador` / `Direcção`).
  - **Issue `#3` (`In progress`):** falta unificar os ficheiros de frontend da raiz com os templates/rotas Flask (`#16` vs. `#15`), corrigir/confirmar o filtro de alunos em `templates/lista.html` (`{% if tabela == 'alunos' %}`) e executar testes integrados ponta a ponta.

---

## 6. Sprint Retrospective (`29/12/2026`)

- **O que correu bem:**
  - `@ripembele` adotou *branch* dedicada (`feat/issue-3-alunos`), commits semânticos, correção do diagrama Mermaid após revisão e referência `Refs #3` sem fechar a *issue* antes da DoD.
  - Revisão técnica real identificou problemas objetivos (erro de renderização Mermaid no `docs/modelo_dados.md` e ausência de aspas no filtro de `templates/lista.html`).
  - Integração transparente de 3 PRs na `main`, mantendo em aberto no Kanban o que ainda não cumpre a DoD.
- **O que precisa de melhorar:**
  - Concentração de todos os *merges* nos últimos 16 minutos da sprint (`23:44–23:46 WAT`), impedindo testes integrados e validação formal da PO antes do fecho.
  - Persistência do uso de `Add files via upload` (`PR #16`) e submissão de ficheiros de frontend na raiz desconectados da estrutura `templates/` + `static/` do Flask.
  - Falta de comentário inicial com data/hora (`WAT`) e *branch* nas *issues* ao entrar em `In progress` (dificulta o cálculo exato de *Cycle Time* e *Item Age*).
  - Desalinhamento entre resumos textuais da versão anterior do projeto e o estado real do repositório atual (`Cardeneta_Digital`).
- **Ações concretas para a Sprint 3 (`30/12/2026 – 02/01/2027`):**
  1. Integrar e testar `#2` e `#3` logo no início da Sprint 3, decidindo se a interface final usa `templates/` + `static/` do Flask e removendo/arquivando duplicações não ligadas.
  2. Tornar obrigatório no fluxo que todo código entre via *branch* local + PR (zero `Add files via upload`), e evitar deixar *merges* para a última hora da sprint.
  3. Registar no próprio `Cardeneta_Digital` (e nunca a partir da versão anterior) o estado real de cada *sprint*, incluindo comentário de data/hora (`WAT`) nas *issues* e alinhamento de `casos_uso.JPEG` (perfil `Consulta`, `classes` e pasta `docs/`).