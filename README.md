# Cardeneta_Digital
# Caderneta Digital do Coordenador de Turno

Aplicação web multiplataforma desenvolvida no âmbito do **Lab #02 — Métodos ágeis com Scrum, Kanban, Git e GitHub**, da unidade curricular de **Engenharia de Software I** (Licenciatura em Engenharia Informática, 2026/2027), do **Instituto Superior Politécnico de Tecnologias e Ciências (ISPTEC)**.

O projecto tem como objectivo centralizar as actividades dos coordenadores de turno de uma instituição de ensino médio industrial — hoje dispersas em cadernos, documentos e folhas de cálculo — permitindo gerir alunos, turmas, ocorrências escolares, medidas disciplinares, contactos com encarregados de educação e reuniões de acompanhamento.

---

## Identificação

- **Instituição:** Instituto Superior Politécnico de Tecnologias e Ciências (ISPTEC) — Departamento de Engenharia e Tecnologias
- **Disciplina:** Engenharia de Software I (Lab #02)
- **Docente:** Judson Paiva (`judson.paiva@isptec.co.ao` · GitHub: `judsonp`)
- **Turma:** M3
- **Grupo:** Grupo 7

### Membros da Equipa e Responsabilidades (Scrum)

| Membro | Responsabilidade | Conta GitHub |
| :--- | :--- | :--- |
| Mário da Silva João | Scrum Master | `@Mario-Joao` |
| Délcia Nzila | Product Owner | A adicionar na Sprint 1 |
| Realdino Vasco Francisco | Developer | A adicionar na Sprint 1 |

*Nota: embora cada membro assuma uma responsabilidade principal no Scrum, todos participam em análise, modelação, implementação, testes, revisão de código e documentação em cada sprint.*

---

## Links do Projecto

- **Repositório GitHub:** página actual do projecto (público)
- **Quadro Kanban (GitHub Projects):** a ligar após criação na Sprint 1 (21/12/2026)
- **Acordo de trabalho e processo ágil:** `processo.md` (a adicionar na Sprint 1)
- **Aplicação publicada online:** a actualizar após publicação (opcional)

---

## Produto Mínimo Obrigatório

A versão final da aplicação contempla, no mínimo, cinco módulos:

1. Autenticação por palavra-passe, com acesso por perfil;
2. Gestão de turmas e alunos;
3. Registo de ocorrências escolares, com associação de vários alunos à mesma ocorrência;
4. Registo das medidas aplicadas e acompanhamento do seu cumprimento;
5. Consulta do histórico individual do aluno.

Funcionalidades complementares (encarregados de educação, contactos, reuniões, notificações e relatórios/resumo por turma) serão priorizadas no quadro Kanban consoante o progresso das sprints.

---

## Calendário das Sprints (20 dias de execução · 10 semanas simuladas)

| Sprint | Semanas simuladas | Datas | Etiqueta Git |
| :--- | :--- | :--- | :--- |
| **Sprint 1** | Semanas 1 e 2 | 21/12/2026 – 24/12/2026 | `sprint-1` |
| *Pausa* | — | 25/12/2026 (Natal) | — |
| **Sprint 2** | Semanas 3 e 4 | 26/12/2026 – 29/12/2026 | `sprint-2` |
| **Sprint 3** | Semanas 5 e 6 | 30/12/2026 – 02/01/2027 | `sprint-3` |
| **Sprint 4** | Semanas 7 e 8 | 03/01/2027 – 06/01/2027 | `sprint-4` |
| **Sprint 5** | Semanas 9 e 10 | 07/01/2027 – 10/01/2027 (entrega até às 23h59) | `sprint-5` |

---

## Estrutura Prevista do Repositório

```text
.
├── docs/                  # Requisitos, diagrama de casos de uso, modelo de dados e protótipo
├── sprints/               # Registos diários, revisões, retrospectivas e métricas (sprint-1.md a sprint-5.md)
├── processo.md            # Acordo de trabalho da equipa (resultados práticos da Parte I)
└── README.md              # Visão geral, documentação técnica, manual do utilizador e testes
```

A pasta com o código-fonte da aplicação será adicionada e documentada na Sprint 1.

---

## Documentação Técnica

- **Estado actual:** Fase de arranque (Dia 0 — 20/12/2026). A escolha final da pilha tecnológica e da estratégia de persistência de dados será fechada no planeamento da Sprint 1 e registada em `docs/`.
- **Práticas obrigatórias:** Git e GitHub (ramos por issue, pedidos de integração e revisão por outro membro), GitHub Projects (Kanban), Scrum, interface web responsiva (computador e telemóvel) e apoio de inteligência artificial devidamente verificado e declarado.
- **Como clonar localmente:**

```bash
git clone URL-DO-REPOSITORIO
cd NOME-DA-PASTA
```

Os passos exactos de instalação, configuração do ambiente, variáveis (se aplicáveis) e execução local serão actualizados nesta secção assim que a estrutura inicial de código for integrada na `main`.

---

## Manual do Utilizador

O manual passo a passo para cada perfil de utilizador (autenticação, gestão de turmas e alunos, registo de ocorrências com vários alunos e testemunhas, medidas disciplinares e consulta do histórico individual) será preenchido progressivamente à medida que cada módulo for entregue e validado nas Sprints 1 a 5.

A interface seguirá as dez heurísticas de usabilidade de Nielsen e as orientações de acessibilidade WCAG 2.2 (contraste adequado, texto alternativo em imagens informativas, navegação por teclado, etiquetas claras nos formulários, mensagens de erro orientadas para correcção e responsividade).

---

## Relatório de Testes

Os testes serão registados em cada sprint e consolidados nesta secção no fecho do projecto, cobrindo:

- Execução local limpa seguindo exactamente as instruções da Documentação Técnica;
- Funcionamento dos cinco módulos obrigatórios e persistência de dados;
- Os três cenários de utilização do enunciado (ocorrência com três alunos de turmas diferentes e testemunhas; verificação do cumprimento da medida e contacto ao encarregado uma semana depois; resumo de ocorrências por turma);
- Usabilidade, acessibilidade (WCAG 2.2) e responsividade em computador e telemóvel;
- Validação da versão publicada online, caso aplicável.

---

## Protecção de Dados e Uso de Inteligência Artificial

- **Dados fictícios:** todos os registos de alunos, encarregados de educação e funcionários usados em testes, capturas de ecrã, demonstrações e eventual versão publicada são exclusivamente fictícios, em cumprimento da **Lei n.º 22/11, de 17 de Junho** (Lei da Protecção de Dados Pessoais).
- **Inteligência artificial:** qualquer ferramenta de IA utilizada como apoio será verificada nas fontes oficiais indicadas no enunciado e declarada em detalhe no `processo.md` e no relatório final (ferramenta, finalidade e parte do trabalho).
