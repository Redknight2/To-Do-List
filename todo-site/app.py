import os
from flask import Flask, render_template

BASE = os.path.dirname(os.path.abspath(__file__))

app = Flask(__name__)
app.config["TEMPLATES_AUTO_RELOAD"] = True

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/main")
def main():
    return render_template("main.html")

if __name__ == "__main__":
    from livereload import Server
    app.debug = True
    server = Server(app.wsgi_app)
    server.watch(os.path.join(BASE, "templates"))
    server.watch(os.path.join(BASE, "static"))
    server.serve(host="127.0.0.1", port=5000)