"""Funções partilhadas pelo app.py e pelos Blueprints."""
import os
from functools import wraps

import psycopg
from flask import abort, g, redirect, request, session, url_for
from psycopg.rows import dict_row

ESCRITA = {"Administrador", "Coordenador"}


def db():
    if "db" not in g:
        g.db = psycopg.connect(os.environ["DATABASE_URL"], row_factory=dict_row, autocommit=True)
    return g.db


def fechar(_):
    if "db" in g:
        g.pop("db").close()


def login_obrigatorio(f):
    @wraps(f)
    def interno(*a, **k):
        if "uid" not in session:
            return redirect(url_for("login"))
        if request.method == "POST" and session["perfil"] not in ESCRITA:
            abort(403)
        return f(*a, **k)
    return interno
