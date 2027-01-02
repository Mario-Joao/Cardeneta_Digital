"""Issue #4: ocorrências com vários alunos (tabela ocorrencia_aluno)."""
from datetime import date, datetime, timedelta, timezone

import psycopg
from flask import Blueprint, abort, flash, redirect, render_template, request, session, url_for

from comum import ESCRITA, db, login_obrigatorio

bp = Blueprint("ocorrencias", __name__, url_prefix="/ocorrencias")

TIPOS = ["Atraso", "Falta", "Comportamento", "Conflito", "Outro"]
ESTADOS = ["Aberta", "Em análise", "Encerrada"]  # iguais aos do schema.sql
WAT = timezone(timedelta(hours=1))


def exigir_escrita():
    if session["perfil"] not in ESCRITA:
        abort(403)


def obter(id):
    o = db().execute("SELECT * FROM ocorrencias WHERE id=%s", (id,)).fetchone() or abort(404)
    alunos = db().execute(
        "SELECT a.id, a.nome, a.numero_processo, t.nome AS turma FROM ocorrencia_aluno oa "
        "JOIN alunos a ON a.id=oa.aluno_id JOIN turmas t ON t.id=a.turma_id "
        "WHERE oa.ocorrencia_id=%s ORDER BY a.nome", (id,)).fetchall()
    return o, alunos


def ler_formulario():
    """Valida no servidor. Devolve (valores, alunos, erros)."""
    f = request.form
    tipo, estado = f.get("tipo", ""), f.get("estado", "")
    descricao = f.get("descricao", "").strip()
    testemunhas = f.get("testemunhas", "").strip()
    erros, data_hora = [], None
    if tipo not in TIPOS:
        erros.append("Escolha o tipo.")
    if estado not in ESTADOS:
        erros.append("Escolha o estado.")
    if not descricao:
        erros.append("Escreva a descrição.")
    try:
        data_hora = datetime.fromisoformat(f.get("data_hora", "")).replace(tzinfo=WAT)
    except ValueError:
        erros.append("Indique a data e a hora.")
    ids = f.getlist("aluno_ids")
    if not ids or not all(i.isdecimal() for i in ids):
        erros.append("Seleccione pelo menos um aluno.")
        ids = []
    valores = [tipo, estado, descricao, testemunhas, data_hora]
    return valores, sorted({int(i) for i in ids}), erros


def gravar(id, valores, alunos):
    with db().transaction():  # tudo ou nada
        if id:
            db().execute("UPDATE ocorrencias SET tipo=%s, estado=%s, descricao=%s, testemunhas=%s, "
                         "data_hora=%s WHERE id=%s", valores + [id])
            db().execute("DELETE FROM ocorrencia_aluno WHERE ocorrencia_id=%s", (id,))
        else:
            id = db().execute(
                "INSERT INTO ocorrencias (tipo, estado, descricao, testemunhas, data_hora, registada_por) "
                "VALUES (%s, %s, %s, %s, %s, %s) RETURNING id", valores + [session["uid"]]).fetchone()["id"]
        for aluno_id in alunos:
            db().execute("INSERT INTO ocorrencia_aluno (ocorrencia_id, aluno_id) VALUES (%s, %s)",
                         (id, aluno_id))
    return id


def listas():
    return {
        "alunos": db().execute("SELECT id, nome, numero_processo FROM alunos ORDER BY nome").fetchall(),
        "turmas": db().execute("SELECT id, nome FROM turmas ORDER BY nome").fetchall(),
        "tipos": TIPOS,
        "estados": ESTADOS,
    }


@bp.get("")
@login_obrigatorio
def lista():
    """Filtros: ?estado= &tipo= &data=AAAA-MM-DD &aluno_id= &turma_id="""
    onde, args = [], []
    for campo in ("estado", "tipo"):
        if request.args.get(campo):
            onde.append(f"o.{campo}=%s")
            args.append(request.args[campo])
    if request.args.get("data"):
        try:
            args.append(date.fromisoformat(request.args["data"]))
            onde.append("(o.data_hora AT TIME ZONE 'Africa/Luanda')::date=%s")
        except ValueError:
            flash("Data inválida.")
    for campo, sql in (("aluno_id", "a.id=%s"), ("turma_id", "a.turma_id=%s")):
        if request.args.get(campo, "").isdecimal():
            onde.append("EXISTS (SELECT 1 FROM ocorrencia_aluno oa JOIN alunos a ON a.id=oa.aluno_id "
                        f"WHERE oa.ocorrencia_id=o.id AND {sql})")
            args.append(int(request.args[campo]))
    sql = ("SELECT o.*, to_char(o.data_hora AT TIME ZONE 'Africa/Luanda', 'DD/MM/YYYY HH24:MI') AS quando "
           "FROM ocorrencias o")
    if onde:
        sql += " WHERE " + " AND ".join(onde)
    linhas = db().execute(sql + " ORDER BY o.data_hora DESC", args).fetchall()
    return render_template("ocorrencias/lista.html", linhas=linhas,
                           pode_editar=session["perfil"] in ESCRITA, **listas())


@bp.get("/<int:id>")
@login_obrigatorio
def detalhe(id):
    o, alunos = obter(id)
    return render_template("ocorrencias/detalhe.html", o=o, alunos=alunos,
                           pode_editar=session["perfil"] in ESCRITA)


@bp.route("/nova", methods=["GET", "POST"])
@bp.route("/<int:id>/editar", methods=["GET", "POST"])
@login_obrigatorio
def formulario(id=None):
    exigir_escrita()
    item, marcados = None, []
    if id:
        item, alunos_actuais = obter(id)
        marcados = [a["id"] for a in alunos_actuais]
    if request.method == "POST":
        valores, marcados, erros = ler_formulario()
        if not erros:
            try:
                novo = gravar(id, valores, marcados)
                flash("Guardado.")
                return redirect(url_for("ocorrencias.detalhe", id=novo))
            except (psycopg.IntegrityError, psycopg.DataError):
                erros = ["Não foi possível guardar: verifique os alunos e os dados."]
        for e in erros:
            flash(e)
        dados = request.form
    else:
        dados = dict(item) if item else {}
        if item:
            dados["data_hora"] = db().execute(
                "SELECT to_char(data_hora AT TIME ZONE 'Africa/Luanda', 'YYYY-MM-DD\"T\"HH24:MI') AS d "
                "FROM ocorrencias WHERE id=%s", (id,)).fetchone()["d"]
    return render_template("ocorrencias/formulario.html", item=item, dados=dados,
                           marcados=marcados, **listas())


@bp.post("/<int:id>/eliminar")
@login_obrigatorio
def eliminar(id):
    db().execute("DELETE FROM ocorrencias WHERE id=%s", (id,))
    flash("Eliminado.")
    return redirect(url_for("ocorrencias.lista"))
