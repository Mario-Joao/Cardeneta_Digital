# Acordo de Processo — Caderneta Digital do Coordenador de Turno

- **Instituição / Curso:** ISPTEC — Engenharia Informática (Turma M3)
- **Repositório:** https://github.com/Mario-Joao/Cardeneta_Digital
- **Quadro Kanban (público):** https://github.com/users/Mario-Joao/projects/4
- **Equipa (4 elementos):**
  - **Product Owner (PO):** Délcia Nzila (`@Delcia-isptec`) — ordenação do Product Backlog, critérios de aceitação, `requisitos.md`, validação na Sprint Review e revisão cruzada.
  - **Scrum Master (SM):** Mário João (`@Mario-Joao`) — facilitação dos eventos, manutenção de `processo.md` e `sprints/sprint-N.md`, vigilância de WIP/DoD, métricas de fluxo e tags `sprint-N`.
  - **Developers (2 elementos, sem silos rígidos):** Realdino Francisco (`@realdinofrancisco`) e Ricardo Pembele (`@ripembele`) — implementação técnica (interface, servidor, base de dados, autenticação/RBAC), testes de perfis, revisão cruzada de PRs e *deploy*. *(A divisão específica Backend/BD vs. Frontend/QA e a decisão sobre evoluir o protótipo `caderneta_digital_sprint1/` para Flask + PostgreSQL serão definidas na Planning da Sprint 2.)*

> **Hierarquia documental:** este ficheiro (`processo.md` na raiz) é o acordo oficial de processo da equipa. O ficheiro `caderneta_digital_sprint1/processo.md` permanece apenas como registo histórico do arranque inicial submetido via PR #9 (que listava 4 colunas em português, datas `21–23/12` e numeração `Issue #1–#7`, entretanto substituídas pelas regras abaixo).

---

## 1. Valores do Manifesto Ágil aplicados ao projeto (Atividade 1)

1. **Indivíduos e interações mais que processos e ferramentas:** alinhamentos curtos à noite para desbloquear revisões cruzadas, dúvidas técnicas e conflitos de *merge* antes de depender apenas dos cartões.
2. **Software em funcionamento mais que documentação abrangente:** entregas incrementais testáveis por sprint (arrancando pela autenticação/RBAC e seguindo para dados escolares, ocorrências, medidas e histórico/PDF), mantendo documentação enxuta e ligada ao código real.
3. **Colaboração com o cliente mais que negociação de contratos:** o Product Owner valida continuamente os critérios de aceitação e prioridades face às necessidades reais de coordenação de turno.
4. **Responder a mudanças mais que seguir um plano:** o ajuste do calendário da Sprint 1 (`22–25/12`) e a numeração real do GitHub (`#2–#8`, após o PR #1) foram absorvidos com transparência e sem reescrever o histórico Git.

---

## 2. Responsabilidades Scrum (Atividade 2)

Conforme o **Scrum Guide 2020**, os papéis representam *accountabilities* e não silos rígidos:
- **Product Owner:** maximiza o valor do produto, mantém o Backlog ordenado com critérios de aceitação claros e decide formalmente na Review se cada incremento cumpre o objetivo.
- **Scrum Master:** assegura o cumprimento do acordo ágil, remove impedimentos, facilita as cerimónias, vigia os limites WIP e mantém a rastreabilidade fiel das métricas e tags.
- **Developers:** transformam itens do Backlog em incrementos testáveis e integrados, cumprem a Definição de Pronto (DoD) e realizam revisões cruzadas obrigatórias.

---

## 3. Cadência e Eventos Scrum (Atividade 3)

O projeto decorre em **5 Sprints de 4 dias reais cada** (20 dias reais entre 22/12/2026 e 10/01/2027, precedidos pela inicialização do repositório a 20/12/2026):

| Sprint | Datas reais | Duração | Foco principal | Tag / Registo |
| :--- | :--- | :--- | :--- | :--- |
| **Sprint 1** | 22/12/2026 – 25/12/2026 | 4 dias | Setup do repositório, Kanban público, `README.md`, `requisitos.md` (PR #11), protótipo inicial (`caderneta_digital_sprint1/`), `processo.md` oficial e arranque da `#2` | `sprint-1` / `sprints/sprint-1.md` |
| **Sprint 2** | 26/12/2026 – 29/12/2026 | 4 dias | Conclusão da `#2` (Autenticação/RBAC) e desenvolvimento da `#3` (Turnos, cursos, turmas e alunos) | `sprint-2` / `sprints/sprint-2.md` |
| **Sprint 3** | 30/12/2026 – 02/01/2027 | 4 dias | `#4` (Registo de ocorrências com múltiplos alunos e testemunhas) e `#5` (Medidas disciplinares associadas a alunos e ocorrências) *(alinhar manutenção da `#5` nesta sprint com a PO)* | `sprint-3` / `sprints/sprint-3.md` |
| **Sprint 4** | 03/01/2027 – 06/01/2027 | 4 dias | `#7` (Encarregados de educação e contactos) e avanço da `#6` (Histórico individual + PDF) *(confirmar distribuição no quadro na Planning)* | `sprint-4` / `sprints/sprint-4.md` |
| **Sprint 5** | 07/01/2027 – 10/01/2027 | 4 dias | Conclusão da `#6` (PDF), `#8` (Reuniões e Dashboard, conforme capacidade), *deploy*, testes QA/RBAC e relatório final | `sprint-5` / `sprints/sprint-5.md` |

**Durações adaptadas dos eventos:**
- **Sprint Planning (30 min — 1.º dia):** define *Sprint Goal*, *issues*, responsáveis e revisores em `sprints/sprint-N.md`.
- **Daily Scrum (10 min à noite + registo escrito via PR):** avanços, próximo passo e bloqueios/PRs pendentes de revisão.
- **Sprint Review (30 min — 4.º dia):** demonstração funcional e validação formal pelo Product Owner face à DoD.
- **Sprint Retrospective (20 min — após a Review):** pontos positivos, desvios reais e 1–2 ações de melhoria (atualizando `processo.md` quando necessário).

---

## 4. Artefactos, Backlog Real e Definição de Pronto (DoD) (Atividade 4)

- **Artefactos ativos:** *Product Backlog* (Issues `#2`–`#8` no GitHub), *Sprint Backlog* (campo `Sprint` com iteração ativa + `sprints/sprint-N.md`) e *Incremento* (estado integrado na `main` com tag `sprint-N`). *(As vistas personalizadas `Lista do produto` e `Sprint actual` com filtro `sprint:@current` ficam agendadas para criação na Sprint 2.)*
- **Product Backlog atual (numeração real do GitHub):**
  - `#2` — Autenticação por palavra-passe e controlo de acesso por perfil (RBAC)
  - `#3` — Gestão de turnos, cursos, turmas e alunos
  - `#4` — Registo de ocorrências com múltiplos alunos e testemunhas
  - `#5` — Medidas disciplinares associadas a alunos e ocorrências
  - `#6` — Histórico individual do aluno e exportação em PDF
  - `#7` — Encarregados de educação e registo de contactos
  - `#8` — Agendamento de reuniões e relatórios/indicadores na Dashboard
- **Definição de Pronto (DoD):** uma *issue* só transita para `Done` quando cumprir todos os pontos aplicáveis:
  1. Critérios de aceitação verificados e aprovados pelo Product Owner.
  2. Trabalho desenvolvido em ramo dedicado (`feat/...`, `fix/...`, `docs/...`), submetido por Pull Request com descrição objetiva e `Closes #n` (ou `Refs #n` em entregas parciais), e **aprovado por outro membro** com comentário técnico real (proibidos autoaprovação, *commits* diretos na `main` e *uploads* em massa via interface). **Após a aprovação formal**, o clique de *merge* na `main` é efetuado preferencialmente pelo próprio autor do PR (ou pelo revisor, quando necessário para não travar sprints curtas).
  3. Execução local sem erros e controlo de acesso por perfil (RBAC) validado no servidor para *Administrador*, *Coordenador de Turno*, *Direção* e *Consulta*.
  4. Interface responsiva e com atributos básicos de acessibilidade (`label`, `aria-label`, feedback visual claro).
  5. Uso exclusivo de dados 100% fictícios (Lei n.º 22/11 de Angola) e ausência de palavras-passe em texto simples ou credenciais reais no repositório (usar `.env.example`).
  6. Documentação correspondente atualizada no mesmo PR ou na mesma sprint.
- **Regra de itens incompletos:** qualquer item que não cumpra a DoD no fecho da sprint **não** entra no incremento como concluído e regressa ao *Backlog* (ou transita explicitamente para a sprint seguinte na Planning).

---

## 5. Quadro Kanban, Limites WIP e Políticas de Fluxo (Atividade 5)

- **Colunas oficiais no GitHub Projects:** `Backlog` → `Ready` → `In progress` → `In review` → `Done`.
- **Limites WIP (adaptados para 4 elementos):**
  - `Backlog`: sem limite.
  - `Ready`: itens refinados com critérios de aceitação.
  - `In progress`: **máximo 4** (atualizado no quadro — no máximo 1 item ativo por elemento).
  - `In review`: **máximo 5** (priorizar revisões pendentes antes de abrir nova tarefa).
- **Rastreabilidade de datas e horas (fuso `WAT / +0100`):**
  - Ao mover uma *issue* para `In progress`, o responsável comenta na própria *issue* a data/hora exata de início e a *branch* (ex.: `Início em In progress: 2026-12-26 10:15 WAT — branch feat/issue-2-auth`).
  - A conclusão é medida pelo *timestamp* real do *merge* na `main` (via GitHub e `git log main --merges --date=iso`).
  - Não se inventam datas/horas retroativas nem se confunde *timestamp* de *commit* com início efetivo em `In progress`.
- **Nota sobre a numeração real das *issues*:** o GitHub partilha uma numeração sequencial e imutável entre *issues* e *Pull Requests*. Como o **PR #1** (`0f7a876` — `README.md` inicial) ocupou o número `#1`, as *issues* do Product Backlog ocupam **`#2` a `#8`** (sendo **`#2`** Autenticação e RBAC). Referências `Closes #n` devem usar sempre os números reais do repositório.

---

## 6. Revisão de Literatura — Kanban em Engenharia de Software (Atividade 6)

Com base na referência adotada no laboratório (**Ahmad et al., 2013**), o uso de Kanban em desenvolvimento de software reforça a **visibilidade do fluxo real**, o **controlo do trabalho em progresso (WIP)** contra sobrecarga e troca excessiva de contexto, a deteção precoce de **gargalos** (ex.: PRs acumulados em revisão) e a melhoria contínua da entrega — pontos essenciais para uma equipa académica de 4 elementos com horários distintos.

---

## 7. Combinação Scrum + Kanban (Atividade 7)

Seguindo a abordagem **Scrum with Kanban (Scrum.org, 2021)**, o grupo mantém as cadências, artefactos e responsabilidades Scrum, incorporando práticas Kanban no fluxo diário:
- **Visualização ponta a ponta** e políticas explícitas por coluna.
- **Limites WIP** em `In progress` (≤ 4) e `In review` (≤ 5).
- **Métricas de fluxo consolidadas por sprint (Atividade 13):** *WIP máximo*, *Throughput* (itens concluídos segundo DoD), *Cycle Time* (entrada em `In progress` → *merge* na `main` com DoD cumprida) e *Item Age* (idade dos itens ainda abertos desde `In progress`).

---

## 8. Auditoria Crítica do Uso de IA (Atividade 8)

Ferramentas de IA apoiam a estruturação documental, listas de verificação e esclarecimento de boas práticas, mas **toda recomendação é validada pela equipa face ao repositório real**. Exemplos concretos corrigidos na Sprint 1:
- **Capacidade da equipa:** limites sugeridos com base em equipas de 3 elementos (WIP `≤ 3`) foram ajustados para **4 elementos** (WIP `≤ 4`).
- **Numeração imutável no GitHub:** referências genéricas a `Issue #1` (Auth/RBAC) foram corrigidas para **`#2`** após verificação do PR #1 (`0f7a876`).
- **Confronto com o histórico Git e PRs reais:** registos preliminares foram corrigidos com base em `git log --date=iso` e na inspeção dos PRs `#1`, `#9`, `#10` e `#11` (confirmando aprovações por pares existentes, mas também a falta de descrições em `#10`/`#11` e comentários genéricos de uma palavra).
- **Segurança e dados:** validação humana obrigatória de RBAC, *hash* de palavras-passe e uso estrito de dados fictícios (Lei n.º 22/11 de Angola).