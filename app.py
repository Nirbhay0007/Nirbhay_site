import os
import logging
from flask import Flask, render_template

# Configure logging for debugging
logging.basicConfig(level=logging.DEBUG)

# Create the Flask app
app = Flask(__name__)
app.secret_key = os.environ.get("SESSION_SECRET", "dev-secret-key-change-in-production")


@app.route("/")
def index():
    """Serve the main portfolio page"""
    return render_template("index.html")


# The app is served by Vercel, no need to run it directly
