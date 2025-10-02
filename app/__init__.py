# app/__init__.py
from flask import Flask, jsonify, request, make_response
from .routes import bp as main_bp

def create_app(config: dict = None):
    app = Flask(__name__)
    app.config.setdefault("JSON_SORT_KEYS", False)

    if config:
        app.config.update(config)

    app.register_blueprint(main_bp, url_prefix="")

    @app.route("/health", methods=["GET"])
    def health():
        return jsonify({"status": "ok", "app": "MicroZeeLabaErpSimulation"})

    # --- 🔥 Manual CORS ---
    @app.after_request
    def add_cors_headers(response):
        response.headers["Access-Control-Allow-Origin"] = "http://localhost:5173"
        response.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization"
        response.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, OPTIONS"
        return response

    # Handle preflight (OPTIONS)
    @app.before_request
    def handle_options():
        if request.method == "OPTIONS":
            resp = make_response()
            resp.headers["Access-Control-Allow-Origin"] = "http://localhost:5173"
            resp.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization"
            resp.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, OPTIONS"
            return resp

    return app
