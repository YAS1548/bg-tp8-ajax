# Service Web REST CRUD sur PERSON (TP s.22-27 ; Cours s.115-129)

from flask import Flask, request, jsonify, make_response, render_template
from flaskext.mysql import MySQL

app = Flask(__name__)

app.config['MYSQL_DATABASE_HOST'] = 'localhost'
app.config['MYSQL_DATABASE_USER'] = 'root'
app.config['MYSQL_DATABASE_PASSWORD'] = 'pass_root'
app.config['MYSQL_DATABASE_DB'] = 'db_persons'
mysql = MySQL(app)

@app.route('/')
def index():
    return render_template('index.html')


# CONSULTATION : GET -> 200 (TP s.24)
@app.route('/api/persons', methods=["GET"])
def selectPersons():

    #CONNEXION A LA BD
    conn = mysql.connect()
    cursor = conn.cursor()

    #REQUETE SQL SELECT
    cursor.execute("SELECT id, nom, prenom, points from PERSON")

    #PREPARER LE FICHIER JSON
    data = cursor.fetchall()
    row_headers = [x[0] for x in cursor.description]   # noms des colonnes

    cursor.close()

    json_data = []
    for result in data:                                # tuple -> dictionnaire
        json_data.append(dict(zip(row_headers, result)))


    return make_response(jsonify(json_data), 200)




@app.route('/api/persons', methods=["POST"])
def insertPerson():

    nom = request.form["valNom"]            # données du formulaire
    prenom = request.form["valPrenom"]
    points = request.form["valPoints"]

    #CONNEXION A LA BD
    conn = mysql.connect()
    cursor = conn.cursor()

    #RECUPERATION LE MAX ID
    cursor.execute("SELECT max(id) from PERSON")       # calcul du nouvel id
    max_ID = cursor.fetchall()[0][0]
    new_ID = str(max_ID + 1)

    #REQUETE SQL INSERT
    req = "INSERT INTO person VALUES("+new_ID+', "'+nom+'", "'+prenom+'",'+points+')'

    cursor.execute(req)

    conn.commit()                                      # valider l'écriture
    cursor.close()
    json_data = [{'id': int(new_ID)}]                  # id renvoyé au client

    return make_response(jsonify(json_data), 201)


# MISE A JOUR : PUT -> 200 (TP s.26)
@app.route('/api/persons/<string:id>', methods=["PUT"])
def updatePerson(id):

    #RECU DES DONNEE FORMULAIRE
    nom = request.form["valNom"]
    prenom = request.form["valPrenom"]
    points = request.form["valPoints"]

    conn = mysql.connect()
    cursor = conn.cursor()

    #REQ SQL UPDATE
    cursor.execute("UPDATE person set "
                   ' nom="'+nom+'"'
                   ', prenom="'+prenom+'"'
                   ', points='+points+
                   ' where id='+id)

    #ON CONFIRME NOTRE REQUETE
    conn.commit()
    cursor.close()

    return make_response("Record updated", 200)


# SUPPRESSION : DELETE -> 204 (TP s.27)
@app.route('/api/persons/<string:id>', methods=["DELETE"])
def deletePerson(id):
    #CONNECTION A LA BD
    conn = mysql.connect()
    cursor = conn.cursor()

    #REQUETE SQL DELETE
    cursor.execute("DELETE FROM person where id="+id)
    conn.commit()
    cursor.close()
    return make_response("Record deleted", 204)        # 204 : corps non transmis


if __name__ == '__main__':
    app.run(port=5000, debug=True)

