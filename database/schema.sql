-- Caderneta Digital: esquema PostgreSQL (dados apenas fictícios)
BEGIN;

CREATE TABLE utilizadores (
  id         INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome       VARCHAR(120) NOT NULL,
      email      VARCHAR(160) NOT NULL,
        senha_hash VARCHAR(255) NOT NULL,
          perfil     VARCHAR(30)  NOT NULL
              CHECK (perfil IN ('Administrador', 'Coordenador', 'Direcção', 'Consulta'))
              );

              CREATE UNIQUE INDEX uq_utilizadores_email_lower ON utilizadores (lower(email));

              CREATE TABLE turnos (
                id   INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                  nome VARCHAR(10) NOT NULL UNIQUE
                      CHECK (nome IN ('Manhã', 'Tarde', 'Noite'))
                      );

                      CREATE TABLE cursos (
                        id   INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                          nome VARCHAR(100) NOT NULL UNIQUE
                          );

                          CREATE TABLE turmas (
                            id          INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                              nome        VARCHAR(30) NOT NULL,
                                ano_lectivo VARCHAR(9)  NOT NULL
                                    CHECK (ano_lectivo ~ '^[0-9]{4}/[0-9]{4}$'),
                                      curso_id    INTEGER NOT NULL REFERENCES cursos(id),
                                        turno_id    INTEGER NOT NULL REFERENCES turnos(id),
                                          UNIQUE (nome, ano_lectivo)
                                          );

                                          CREATE TABLE alunos (
                                            id              INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                                              numero_processo VARCHAR(20)  NOT NULL UNIQUE,
                                                nome            VARCHAR(120) NOT NULL,
                                                  turma_id        INTEGER NOT NULL REFERENCES turmas(id)
                                                  );

                                                  CREATE TABLE ocorrencias (
                                                    id            INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                                                      tipo          VARCHAR(50) NOT NULL,
                                                        estado        VARCHAR(20) NOT NULL DEFAULT 'Aberta'
                                                            CHECK (estado IN ('Aberta', 'Em análise', 'Encerrada')),
                                                              descricao     TEXT NOT NULL,
                                                                testemunhas   TEXT,
                                                                  data_hora     TIMESTAMPTZ NOT NULL DEFAULT now(),
                                                                    registada_por INTEGER NOT NULL REFERENCES utilizadores(id)
                                                                    );

                                                                    -- N:N. O mínimo de 1 aluno por ocorrência é validado no servidor na mesma transacção.
                                                                    CREATE TABLE ocorrencia_aluno (
                                                                      ocorrencia_id INTEGER NOT NULL REFERENCES ocorrencias(id) ON DELETE CASCADE,
                                                                        aluno_id      INTEGER NOT NULL REFERENCES alunos(id) ON DELETE RESTRICT,
                                                                          PRIMARY KEY (ocorrencia_id, aluno_id)
                                                                          );

                                                                          CREATE INDEX idx_turmas_curso ON turmas(curso_id);
                                                                          CREATE INDEX idx_turmas_turno ON turmas(turno_id);
                                                                          CREATE INDEX idx_alunos_nome ON alunos(nome);
                                                                          CREATE INDEX idx_alunos_turma ON alunos(turma_id);
                                                                          CREATE INDEX idx_ocorrencias_registada_por ON ocorrencias(registada_por);
                                                                          CREATE INDEX idx_ocorrencias_data_hora ON ocorrencias(data_hora DESC);
                                                                          CREATE INDEX idx_oa_aluno ON ocorrencia_aluno(aluno_id);

                                                                          INSERT INTO turnos (nome)
                                                                          VALUES ('Manhã'), ('Tarde'), ('Noite')
                                                                          ON CONFLICT (nome) DO NOTHING;

                                                                          COMMIT;
                                                                          