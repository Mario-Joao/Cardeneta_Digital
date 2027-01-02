# Requisitos do Sistema — Caderneta Digital do Coordenador de Turno

## 1. Atores e Perfis de Utilizador (RBAC)
- **Administrador:** gestão completa de utilizadores, perfis, configurações e registos.
- **Coordenador de Turno:** gestão de turnos, cursos, turmas, alunos, ocorrências, medidas disciplinares, encarregados e reuniões.
- **Direção:** acesso de leitura a todos os registos, históricos e indicadores (sem escrita).
- **Consulta:** acesso restrito de leitura a listagens e histórico individual (sem escrita).

---

## 2. Requisitos Funcionais (RF)

| ID | Requisito Funcional | Prioridade |
| :--- | :--- | :--- |
| **RF01** | O sistema deve permitir autenticar utilizadores com palavra-passe e controlar o acesso por perfil. | MVP (#1) |
| **RF02** | O sistema deve permitir gerir turnos (Manhã, Tarde, Noite), cursos, turmas e alunos. | MVP (#2) |
| **RF03** | O sistema deve permitir pesquisar e filtrar alunos por nome, número de processo, turma e turno. | MVP (#2) |
| **RF04** | O sistema deve permitir registar ocorrências escolares com tipo, estado, descrição e testemunhas. | MVP (#3) |
| **RF05** | O sistema deve permitir associar vários alunos (inclusive de turmas diferentes) à mesma ocorrência. | MVP (#3) |
| **RF06** | O sistema deve permitir registar e acompanhar medidas disciplinares aplicadas a alunos/ocorrências. | MVP (#4) |
| **RF07** | O sistema deve permitir consultar o histórico individual consolidado de cada aluno. | MVP (#5) |
| **RF08** | O sistema deve permitir exportar a ficha individual do aluno em PDF. | MVP (#5) |
| **RF09** | O sistema deve permitir registar encarregados de educação e o histórico de contactos. | Evolução (#6) |
| **RF10** | O sistema deve permitir agendar reuniões e visualizar indicadores no *Dashboard*. | Evolução (#7) |

---

## 3. Requisitos Não Funcionais (RNF)

| ID | Requisito Não Funcional | Família |
| :--- | :--- | :--- |
| **RNF01** | Palavras-passe armazenadas com *hash* criptográfico e proteção de rotas/RBAC validada no servidor. | Produto (Segurança) |
| **RNF02** | Interface responsiva (computador e telemóvel) com contraste adequado, navegação por teclado, *labels* claros e mensagens de erro orientadoras (Nielsen / WCAG 2.2). | Produto (Usabilidade e Acessibilidade) |
| **RNF03** | Pesquisa e listagem de alunos com resposta rápida e feedback visual claro para ações concluídas. | Produto (Desempenho / Usabilidade) |
| **RNF04** | Persistência relacional em PostgreSQL com integridade referencial, usando Flask e controlo de versões via *branches* e PRs. | Organizacional |
| **RNF05** | Utilização exclusiva de dados fictícios em conformidade com a Lei n.º 22/11 (Angola). | Externo |

---

## 4. Histórias de Utilizador e Critérios de Aceitação (Resumo)
*Os detalhes e critérios de aceitação completos encontram-se nas respetivas **Issues #1 a #7** no GitHub Projects.*

- **#1 [MVP]:** Como utilizador do sistema, quero autenticar-me com palavra-passe e perfil, para aceder apenas às funcionalidades permitidas ao meu perfil.
- **#2 [MVP]:** Como coordenador de turno, quero gerir turnos, cursos, turmas e registar alunos, para manter os dados escolares organizados.
- **#3 [MVP]:** Como coordenador de turno, quero registar ocorrências escolares e associar vários alunos e testemunhas, para documentar incidentes detalhadamente.
- **#4 [MVP]:** Como coordenador de turno, quero registar medidas aplicadas e acompanhar o seu cumprimento, para garantir o seguimento disciplinar.
- **#5 [MVP]:** Como coordenador de turno, quero consultar o histórico individual de cada aluno e exportar PDF, para verificar ocorrências, medidas e contactos anteriores.
- **#6 [Evolução]:** Como coordenador de turno, quero registar encarregados de educação e contactos realizados, para manter o histórico familiar.
- **#7 [Evolução]:** Como coordenador de turno, quero agendar reuniões e ver indicadores por categoria/turma, para apoiar a gestão pedagógica.

---

## 5. Justificação da Ordem e Exclusões
- **Ordem (MVP → Evolução):** priorizaram-se os 5 módulos mínimos obrigatórios (#1 a #5), seguidos de encarregados/contactos (#6) e reuniões/indicadores (#7).
- **Exclusão justificada:** notificações automáticas por SMS/e-mail ficam fora do escopo por dependerem de serviços externos pagos.

---

## 6. Diagrama de Casos de Uso
- Ficheiro previsto: `docs/casos_uso.png` (sem incluir *login* como caso de uso autónomo, por ser pré-condição).
