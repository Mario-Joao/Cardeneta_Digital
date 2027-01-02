# Modelo de dados

| Tabela | Conteúdo | Chaves e regras |
| --- | --- | --- |
| `utilizadores` | contas e perfis | `email` único; só o *hash* da palavra-passe |
| `turnos` | Manhã, Tarde, Noite | `nome` único |
| `cursos` | cursos | `nome` único |
| `turmas` | turmas por ano lectivo | FK `curso_id`, `turno_id`; (`nome`, `ano_lectivo`) único |
| `alunos` | alunos | `numero_processo` único; FK `turma_id` |
| `ocorrencias` | tipo, estado, descrição, testemunhas | FK `registada_por` |
| `ocorrencia_aluno` | associação N:N | PK (`ocorrencia_id`, `aluno_id`) |

## Relações

```mermaid
erDiagram
  CURSOS ||--o{ TURMAS : tem
  TURNOS ||--o{ TURMAS : tem
  TURMAS ||--o{ ALUNOS : tem
  UTILIZADORES ||--o{ OCORRENCIAS : regista
  OCORRENCIAS ||--o{ OCORRENCIA_ALUNO : envolve
  ALUNOS ||--o{ OCORRENCIA_ALUNO : participa
```

## Decisões

- O turno do aluno obtém-se através da turma.
- Não se apaga um aluno que tenha ocorrências.
- O servidor tem de exigir pelo menos um aluno por ocorrência e gravar tudo na mesma transacção.

## Rotas das ocorrências (Issue #4)

| Rota | Função | Perfis |
| --- | --- | --- |
| `GET /ocorrencias?estado=&tipo=&data=&aluno_id=&turma_id=` | Listar e filtrar | Todos |
| `GET /ocorrencias/<id>` | Detalhe, com alunos e testemunhas | Todos |
| `GET, POST /ocorrencias/nova` e `/ocorrencias/<id>/editar` | Registar e editar | Administrador, Coordenador |
| `POST /ocorrencias/<id>/eliminar` | Eliminar | Administrador, Coordenador |
