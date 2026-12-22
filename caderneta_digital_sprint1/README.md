# Caderneta Digital — Sprint 1 (Tag `sprint-1`)

Versão inicial do protótipo focada na **Issue #1 (MVP)**: autenticação por palavra-passe e controlo de acesso por perfil (**RBAC**).

## Como executar
Abra o ficheiro `index.html` diretamente num navegador moderno.

## Contas de demonstração
| Perfil | Email | Palavra-passe | Permissões |
| --- | --- | --- | --- |
| Administrador | `admin@escola.ao` | `admin123` | Acesso total (criar/editar/eliminar utilizadores e repor dados) |
| Coordenador | `coordenador@escola.ao` | `coord123` | Gestão escolar (sem gerir contas nem repor dados) |
| Consulta | `consulta@escola.ao` | `consulta123` | Apenas leitura |

## Próximas Sprints
- **Sprint 2 (`sprint-2`)**: Gestão de turnos, cursos, turmas, alunos e base inicial de encarregados.
- **Sprint 3 (`sprint-3`)**: Arquitetura modular/SPA e registo inicial de ocorrências.
- **Sprint 4 (`sprint-4`)**: Associação N:N de alunos e testemunhas, medidas disciplinares e contactos.
- **Sprint 5 (`sprint-5`)**: Histórico do aluno + PDF, reuniões, relatórios e migração Flask + PostgreSQL.
