import os, secrets
from functools import wraps
import click, psycopg
from psycopg.rows import dict_row
from flask import Flask, g, session, request, redirect, url_for, render_template, abort, flash
from werkzeug.security import check_password_hash, generate_password_hash

app = Flask(__name__)
app.secret_key = os.environ.get("SECRET_KEY") or secrets.token_hex(32)
ESCRITA = {"Administrador", "Coordenador"}

# tabela -> [(campo, rótulo, tabela de referência)]
CAMPOS = {
    "turnos": [("nome", "Nome (Manhã, Tarde ou Noite)", None)],
    "cursos": [("nome", "Nome", None)],
    "turmas": [("nome", "Nome", None), ("ano_lectivo", "Ano lectivo", None),
               ("curso_id", "Curso", "cursos"), ("turno_id", "Turno", "turnos")],
    "alunos": [("numero_processo", "N.º de processo", None), ("nome", "Nome", None),
               ("turma_id", "Turma", "turmas")],
}

def db():
    if "db" not in g:
        g.db = psycopg.connect(os.environ["DATABASE_URL"], row_factory=dict_row, autocommit=True)
    return g.db

@app.teardown_appcontext
def fechar(_):
    if "db" in g:
        g.pop("db").close()

@app.before_request
def csrf():
    session.setdefault("csrf", secrets.token_hex(16))
    if request.method == "POST" and request.form.get("csrf") != session["csrf"]:
        abort(400)

def login_obrigatorio(f):
    @wraps(f)
    def interno(*a, **k):
        if "uid" not in session:
            return redirect(url_for("login"))
        if request.method == "POST" and session["perfil"] not in ESCRITA:
            abort(403)
        return f(*a, **k)
    return interno

@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        u = db().execute("SELECT * FROM utilizadores WHERE email=%s",
                         (request.form["email"],)).fetchone()
        if u and check_password_hash(u["senha_hash"], request.form["senha"]):
            session.clear()
            session.update(uid=u["id"], perfil=u["perfil"])
            return redirect(url_for("listar", tabela="alunos"))
        flash("Email ou palavra-passe incorrectos.")
    return render_template("login.html")

@app.post("/sair")
def sair():
    session.clear()
    return redirect(url_for("login"))

@app.get("/")
def inicio():
    return redirect(url_for("listar", tabela="alunos"))

def consultar(tabela):
    if tabela != "alunos":
        return db().execute(f"SELECT * FROM {tabela} ORDER BY nome").fetchall()
    sql = ("SELECT a.* FROM alunos a JOIN turmas t ON t.id=a.turma_id WHERE 1=1")
    args = []
    for p, col in (("nome", "a.nome"), ("numero_processo", "a.numero_processo")):
        if request.args.get(p):
            sql += f" AND LOWER({col}) LIKE LOWER(%s)"
            args.append(f"%{request.args[p]}%")
    for p, col in (("turma_id", "a.turma_id"), ("turno_id", "t.turno_id")):
        if request.args.get(p, "").isdigit():
            sql += f" AND {col}=%s"
            args.append(int(request.args[p]))
    return db().execute(sql + " ORDER BY a.nome", args).fetchall()

@app.route("/<any(turnos,cursos,turmas,alunos):tabela>", methods=["GET", "POST"])
@app.route("/<any(turnos,cursos,turmas,alunos):tabela>/<int:id>", methods=["GET", "POST"])
@login_obrigatorio
def listar(tabela, id=None):
    campos = CAMPOS[tabela]
    item = None
    if id:
        item = db().execute(f"SELECT * FROM {tabela} WHERE id=%s", (id,)).fetchone() or abort(404)
    if request.method == "POST":
        valores = [request.form.get(c, "").strip() for c, _, _ in campos]
        nomes = [c for c, _, _ in campos]
        if not all(valores):
            flash("Preencha todos os campos.")
        else:
            try:
                if id:
                    sets = ", ".join(f"{c}=%s" for c in nomes)
                    db().execute(f"UPDATE {tabela} SET {sets} WHERE id=%s", valores + [id])
                else:
                    marcas = ", ".join(["%s"] * len(nomes))
                    db().execute(f"INSERT INTO {tabela} ({', '.join(nomes)}) VALUES ({marcas})", valores)
                flash("Guardado.")
                return redirect(url_for("listar", tabela=tabela))
            except (psycopg.IntegrityError, psycopg.DataError):
                flash("Não foi possível guardar: valor repetido ou inválido.")
    opcoes = {r: db().execute(f"SELECT id, nome FROM {r} ORDER BY nome").fetchall()
              for _, _, r in campos if r}
    if tabela == "alunos":
        opcoes["turnos"] = db().execute("SELECT id, nome FROM turnos ORDER BY id").fetchall()
    return render_template("lista.html", tabela=tabela, campos=campos, item=item,
                           linhas=consultar(tabela), opcoes=opcoes,
                           pode_editar=session["perfil"] in ESCRITA)

@app.post("/<any(turnos,cursos,turmas,alunos):tabela>/<int:id>/eliminar")
@login_obrigatorio
def eliminar(tabela, id):
    try:
        db().execute(f"DELETE FROM {tabela} WHERE id=%s", (id,))
        flash("Eliminado.")
    except psycopg.IntegrityError:
        flash("Não é possível eliminar: há registos associados.")
    return redirect(url_for("listar", tabela=tabela))

@app.cli.command("criar-utilizador")
@click.argument("email")
@click.argument("perfil", type=click.Choice(["Administrador", "Coordenador", "Direcção", "Consulta"]))
@click.password_option()
def criar_utilizador(email, perfil, password):
    db().execute("INSERT INTO utilizadores (nome,email,senha_hash,perfil) VALUES (%s,%s,%s,%s)",
                 (email.split("@")[0], email, generate_password_hash(password), perfil))
    click.echo("Utilizador criado.")
