# Sprint 1 (22/12/2026 a 25/12/2026) — Tag: `sprint-1`

> **Pré-arranque do repositório (20/12/2026):** antes do início formal da Sprint 1 (`22/12`), o repositório `Mario-Joao/Cardeneta_Digital` foi inicializado com o `Initial commit` (`a9c445d`, `20:37:08 +0100`) e o `README.md` inicial (`7591843`, `20:45:24 +0100`), integrado pelo **PR #1** (`0f7a876`, `23:57:01 +0100`) — motivo pelo qual a numeração das *issues* do Backlog arranca em `#2`.

---

## 1. Sprint Planning (arranque e alinhamento)

- **Sprint Goal:** estruturar o repositório e o quadro Kanban público (GitHub Projects), abrir o Product Backlog real (`#2`–`#8`), formalizar o acordo de processo oficial na raiz (`processo.md`), registar a base de requisitos e iniciar a Issue `#2` (Autenticação e RBAC).
- **Equipa / capacidade:** 4 elementos (WIP máximo atualizado para `≤ 4` em `In progress` e `≤ 5` em `In review`; `Backlog` sem limite).
- **Nota de numeração:** devido à ocupação do número `#1` pelo **PR #1**, Autenticação e RBAC corresponde à **Issue `#2`** (e não `#1`, como constava no rascunho histórico `caderneta_digital_sprint1/processo.md`).

---

## 2. Registo cronológico real (baseado em `git log --date=iso` e eventos do GitHub, fuso `+0100 / WAT`)

- **20/12/2026 (pré-arranque):** criação do repositório (`a9c445d`, `20:37:08`), commit do `README.md` inicial (`7591843`, `20:45:24`) e *merge* do **PR #1** (`0f7a876`, `23:57:01`) por `@Mario-Joao`, após aprovação de `@Delcia-isptec`, `@realdinofrancisco` e `@ripembele`.
- **22/12/2026:** início formal da Sprint 1. Abertura das *issues* `#2` a `#8` por `@Delcia-isptec` (tipo `Feature`) e ligação inicial ao quadro Kanban; `#2` movida de `Backlog` para `In progress` por `@Mario-Joao` (evento relativo `3d ago`, sem comentário com hora exata). Às `23:52:55`, `@realdinofrancisco` submeteu o commit `92d31e8` (`Add files via upload`, ramo `realdinofrancisco-patch-1`) com `caderneta_digital_sprint1/` (`README.md`, `processo.md` preliminar, `index.html`, `style.css`, `app.js`).
- **23/12/2026:** atualização do link do Kanban no `README.md` (`883a3f6`, `18:59:36`) e *merge* do **PR #10** (`b898c75`, `19:15:04`) por `@Mario-Joao`, após aprovação de `@Delcia-isptec`.
- **24/12/2026:** às `13:44:59`, Ricardo Pembele (`@ripembele`) efetuou o *merge* do **PR #9** (`303b157`), após aprovação de `@Delcia-isptec`, `@Mario-Joao` e `@ripembele`.
- **25/12/2026:** quadro Kanban tornado público, campo `Iteration` (`Sprint` 1–5) ajustado para 5 sprints contínuas de 4 dias (`22/12`–`10/01/2027`), limite de `In progress` subido de `3` para `4` e remoção do limite de `Backlog`. `@Delcia-isptec` adicionou etiqueta `enhancement`, tipo `Feature` e atribuiu `#2` a `@realdinofrancisco` e `@ripembele`, e abriu o **PR #11** (`Delcia-isptec-patch-1`, `requisitos.md`, `+60` linhas), já aprovado por `@Mario-Joao`. Acordado com a PO manter a numeração `#2`–`#8` com justificação documental. Abertura deste ramo (`docs/sprint-1-estrutura`) com `processo.md` oficial na raiz e `sprints/sprint-1.md`.

---

## 3. Rastreabilidade de PRs e fluxo (base da Atividade 13)

| Item / PR | Autor | Aprovações (revisores) | Merge na `main` | Commit inicial (data/hora) | Merge (data/hora) | Intervalo Commit → Merge | Observações |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **PR #1** (`Mario-Joao-patch-1`) — `README.md` inicial | `Mario-Joao` | `@Delcia-isptec`, `@realdinofrancisco`, `@ripembele` | `Mario-Joao` | `2026-12-20 20:45:24 +0100` (`7591843`) | `2026-12-20 23:57:01 +0100` (`0f7a876`) | 3 h 11 min 37 s | Pré-arranque; ocupou o n.º `#1`; comentários `"Aprovado"` / `"Aprove"` |
| **PR #10** (`Mario-Joao-patch-2`) — link do Kanban no `README.md` | `Mario-Joao` | `@Delcia-isptec` | `Mario-Joao` | `2026-12-23 18:59:36 +0100` (`883a3f6`) | `2026-12-23 19:15:04 +0100` (`b898c75`) | 15 min 28 s | Sem descrição no PR; comentário `"Aprovado"` |
| **PR #9** (`realdinofrancisco-patch-1`) — `caderneta_digital_sprint1/` | `realdinofrancisco` | `@Delcia-isptec`, `@Mario-Joao`, `@ripembele` | `ripembele` | `2026-12-22 23:52:55 +0100` (`92d31e8`) | `2026-12-24 13:44:59 +0100` (`303b157`) | 37 h 52 min 04 s | Submetido via `Add files via upload`; *merge* pelo revisor; comentários `"Aprovado"` / `"Aprove"` |
| **PR #11** (`Delcia-isptec-patch-1`) — `requisitos.md` (`+60` linhas) | `Delcia-isptec` | `@Mario-Joao` | Pendente (autora ou revisor antes da tag `sprint-1`) | `2026-12-25` | A registar no `git log` após merge | — | Sem descrição no PR; já aprovado por `@Mario-Joao` |
| **PR docs** (`docs/sprint-1-estrutura`) — `processo.md` + `sprints/sprint-1.md` | `Mario-Joao` | Pendente revisão cruzada (`@Delcia-isptec` ou colega) | A registar após aprovação | `2026-12-25` | A registar após merge | — | Aguarda aprovação com comentário objetivo antes da tag `sprint-1` |
| **Issue `#2`** — Autenticação e RBAC | `@realdinofrancisco`, `@ripembele` | — | — | ≈ `2026-12-22` (evento relativo `3d ago`, sem hora em comentário) | — | — | Não concluída (transita para Sprint 2) |

> **Nota metodológica:** os intervalos numéricos acima representam **Commit → Merge** (retirados diretamente do Git), e **não** o *Cycle Time* completo das *issues*, uma vez que a `#2` não recebeu comentário com data/hora exata ao entrar em `In progress`.

*(Throughput de funcionalidades concluídas segundo DoD na Sprint 1: `0` — o incremento entregue na Sprint 1 corresponde à infraestrutura ágil, `README.md`, base de requisitos via PR #11, protótipo inicial em `caderneta_digital_sprint1/` e governação oficial após integração deste PR.)*

---

## 4. Sprint Review (25/12/2026)

- **Integrado / submetido na Sprint 1:**
  - Quadro Kanban público (`https://github.com/users/Mario-Joao/projects/4`) ligado a `Mario-Joao/Cardeneta_Digital`, com 5 sprints contínuas de 4 dias (`22/12–10/01/2027`), `Backlog` sem limite, `In progress ≤ 4` e `In review ≤ 5`.
  - Product Backlog `#2`–`#8` aberto por `@Delcia-isptec` (todas as 7 *issues* com etiqueta `enhancement` e tipo `Feature`; `#6` inclui também `documentation`).
  - `README.md` na raiz atualizado (**PR #1**, **PR #10**).
  - Protótipo inicial HTML/CSS/JS em `caderneta_digital_sprint1/` (**PR #9**).
  - `requisitos.md` (**PR #11**, aprovado e pendente apenas do *merge* antes da tag `sprint-1`).
  - `processo.md` oficial na raiz e `sprints/sprint-1.md` submetidos via *branch* dedicada (`docs/sprint-1-estrutura`).
- **Não concluído / transita para a Sprint 2 (regra DoD):**
  - **Issue `#2`** (Autenticação e RBAC completos com validação dos 4 perfis, *hash* de palavra-passe, UI acessível e testes QA).
  - Critérios de aceitação em checklist e etiquetas `MVP` / `Evolução` / `sprint-N` nas *issues* `#2`–`#8`.
  - Criação/renomeação das vistas **`Lista do produto`** e **`Sprint actual`** (`sprint:@current`) no quadro Kanban.

---

## 5. Sprint Retrospective (25/12/2026)

- **O que funcionou:**
  - Todos os PRs fechados (`#1`, `#9`, `#10`) e o PR aberto `#11` receberam **aprovação formal por outro membro** (sem autoaprovação).
  - Quadro Kanban tornado público e alinhado com 5 sprints exatas de 4 dias e limite `In progress ≤ 4` ajustado à capacidade real.
  - Fluxo híbrido de *merge* já operacional (autor após aprovação nos PRs `#1` e `#10`; revisor no PR `#9`).
- **Desvios identificados:**
  - **Qualidade das revisões e descrições dos PRs:** todas as revisões em `#1`, `#9` e `#10` resumiram-se a `"Aprovado"` / `"Aprove"` (sem comentários técnicos específicos, aquém da prática de *Bacchelli & Bird*), e os PRs `#10` e `#11` ficaram sem descrição.
  - **`Add files via upload` (PR #9):** adicionou vários ficheiros numa subpasta (`caderneta_digital_sprint1/`), criando cópias desatualizadas de `README.md` e `processo.md` (`21–23/12`, 4 colunas e `Issue #1`).
  - **Lacunas de rastreabilidade:** falta de comentário com hora exata de entrada em `In progress` na `#2`, falta de checklist de critérios de aceitação no corpo da `#2` e tempo de espera de ~38 h no PR #9.
- **Ações concretas para a Sprint 2 (26/12/2026 – 29/12/2026):**
  1. **SM (`@Mario-Joao`):** criar/renomear as vistas **`Lista do produto`** e **`Sprint actual`** (`sprint:@current`) no quadro Kanban *(adiado da Sprint 1)*; confirmar em que sprint ficam `#6`, `#7` e `#8`; aplicar a tag `sprint-1` somente após o *merge* dos PRs `#11` e `docs/sprint-1-estrutura`; abrir `sprints/sprint-2.md` no dia 26/12.
  2. **PO (`@Delcia-isptec`):** fazer o *merge* do PR #11 (já aprovado) e rever/aprovar o PR `docs/sprint-1-estrutura` com comentário objetivo; alinhar se `#5` permanece na Sprint 3; adicionar critérios de aceitação e etiquetas (`MVP` / `Evolução` / `sprint-N`) nas *issues* `#2`–`#8`; confirmar se `requisitos.md` permanece na raiz ou move para `docs/requisitos.md`.
  3. **Equipa e Developers (`@realdinofrancisco`, `@ripembele`) na Planning:** definir a divisão técnica entre Backend/BD e Frontend/QA e o plano de evolução de `caderneta_digital_sprint1/` para Flask + PostgreSQL; confirmar se `#4`, `#7` e `#8` permanecem atribuídas a `@Mario-Joao` ou são redistribuídas; abandonar `Add files via upload`, incluir descrição nos PRs, comentar data/hora exata ao mover para `In progress` e referenciar `Closes #2` / `Closes #3`.