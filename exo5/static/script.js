let persons = [];       // copie locale des données
let lignes = 0;         // nombre de lignes
let total_points = 0;  

init();                
function init() { getPersons(); }
function actualiser() { 
    getPersons();
 }   

// ===== Lecture : GET (TP s.49 ; Cours s.72-80) =====
function getPersons() {
  httpRequest= new XMLHttpRequest ();
  httpRequest.open('GET', '/api/persons');
  httpRequest.onreadystatechange= doAfficherPersons;
  httpRequest.send();
}

function doInsert(id, nom, prenom, points) {
    lignes++;
    // num = lignes; 
    total_points = total_points + points;
    doInsertRowTable(id, nom, prenom, points);
    update_summary();
}

function doAfficherPersons() {        
    //Ce queje fais quand la  reponse arrive
    //etape1: je verifie que ma requete est satisfaire entierement
    if (httpRequest.readyState === XMLHttpRequest.DONE){
        //etape2:traiter la reponse
         const table = document.getElementsByTagName("table")[0];
         rows = table.getElementsByClassName("row");
         for (row of rows) {
                row.remove();
            }
              // Réinitialiser les compteurs
            lignes = 0;
            total_points = 0;

        if(httpRequest.status ===200){
           //reponse  bien recu
           //etape3:extraire le contenu de la reponse (JSON)
           response = httpRequest.responseText;

           //etape4:parser JSON en tableau JS
           persons = JSON.parse(response)

           //etaape5:parcourir le tableau et  metttre a jour le DOM
           for(person of persons){
            doInsert(person.id, person.nom, person.prenom, person.points);

           }
        }else{
            //Donnée non recu
            alert('Petit  soucis');
        }
    }                  
}

function doInsert(id, nom, prenom, points) {
    lignes++;
    // num = lignes; 
    total_points = total_points + points;
    doInsertRowTable(id, nom, prenom, points);
    update_summary();
}

// AJOUT : dessine une ligne dans le tableau (TP4 adapté, utilise l'id tablePersons)
function doInsertRowTable(id, nom, prenom, points) {
    table = document.getElementById("tablePersons");
    row = document.createElement("tr");
    row.setAttribute("class", "row");     // OBLIGATOIRE : sert à supprimer les lignes (s.55)

    col1 = document.createElement("td");
    col2 = document.createElement("td");
    col3 = document.createElement("td");
    col4 = document.createElement("td");
    col5 = document.createElement("td");

    col1.innerText = id;
    col2.innerText = nom;
    col3.innerText = prenom;
    col4.innerText = points;

    chk = document.createElement("input");  // case à cocher
    chk.setAttribute("type", "checkbox");
    col5.append(chk);

    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");

    row.append(col1);
    row.append(col2);
    row.append(col3);
    row.append(col4);
    row.append(col5);
    table.append(row);
}

// AJOUT : met à jour le résumé (ids de ton HTML)
function update_summary() {
    document.getElementById("nbLignes").innerText = lignes + " ligne(s)";
    document.getElementById("totalPoints").innerText = "Total point(s)= " + total_points;
}

function doNewData() {
    // Récupérer les champs de saisie par leur identifiant (getElementById : slide 61)
    elt_nom = document.getElementById("form_nom");
    elt_prenom = document.getElementById("form_prenom");
    elt_points = document.getElementById("form_points");

    // Lire l'attribut value de chaque champ (propriété value d'un élément : slide 93)
    nom = elt_nom.value;
    prenom = elt_prenom.value;
    points = parseInt(elt_points.value);

    // Saisie contrôlée : if..else (slide 42), opérateurs logiques (slide 41)
    if (nom === "" || prenom === "" || Number.isNaN(points)) {
        // alert : boîte de dialogue du BOM (slide 116)
        alert("Formulaire incomplet !");
    } else {
        httpRequest = new XMLHttpRequest();
        httpRequest.open("POST", "/api/persons");
        httpRequest.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        httpRequest.onreadystatechange = function () {
            if (httpRequest.readyState === 4 && httpRequest.status === 201) {
                resp = JSON.parse(httpRequest.response);
                id = resp[0]["id"];                  // id renvoyé par le serveur
                doInsert(id, nom, prenom, points);
                persons.push({id, nom, prenom, points});
            }
        };

        var data = "valNom="+nom
                 +"&valPrenom="+prenom
                 +"&valPoints="+points;


        httpRequest.send(data);         

        
        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";
    }
}

