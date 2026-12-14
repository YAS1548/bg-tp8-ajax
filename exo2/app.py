# Exo2 : Single Page App avec AJAX (TP s.9-12 ; Cours s.32-66)
import json
from flask import Flask, render_template
app = Flask(__name__)
# Données en mémoire : liste de dictionnaires
persons = [
    {"id": 1, "nom": "JOHN", "prenom": "DOE", "points": 15},
    {"id": 2, "nom": "BOB", "prenom": "CARLTON", "points": 9},
    {"id": 3, "nom": "RAYANE", "prenom": "SMITH", "points": 13},
]
@app.route('/')            # page d'accueil
def index():
    return render_template('index.html')

@app.route('/getData')     # nouvelle page HTML générée côté serveur
def doGetData():

   persons_JSON = json.dumps(persons)

   return persons_JSON
if __name__ == '__main__':
    app.run(port=5000, debug=True)

