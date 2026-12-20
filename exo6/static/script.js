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
    col6 = document.createElement("td"); 

    col1.innerText = id;
    col2.innerText = nom;
    col3.innerText = prenom;
    col4.innerText = points;

    chk = document.createElement("input");  // case à cocher
    var btnEdit = document.createElement("button");
    btnEdit.innerText = "Edit";
    btnEdit.onclick = function() {
        editRow(btnEdit);   // on passe le bouton pour remonter à sa ligne
    };
    col6.append(btnEdit);
    chk.setAttribute("type", "checkbox");
    col5.append(chk);


    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");
    col6.setAttribute("class", "col_edit")

    row.append(col1);
    row.append(col2);
    row.append(col3);
    row.append(col4);
    row.append(col5);
    row.append(col6);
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

// ===== Console Tableau (TP s.67) =====
function consoleTableau() {
    console.log(persons);   // affiche le tableau JS dans la console du navigateur
   
}

// ===== Suppression : DELETE (TP s.70) =====
function deleteRow() {
    if (confirm('Voulez-vous vraiment supprimer les lignes ?')) {
        table = document.getElementsByTagName("table")[0];
        rows = table.getElementsByClassName("row");
        let i = 0;
        while (i < rows.length) {
           
            if (rows[i].childNodes[4].firstChild.checked) {
                total_points = total_points - parseInt(rows[i].childNodes[3].innerText);

                // Récupérer la valeur de la première colonne (id)
                id = parseInt(rows[i].firstChild.innerText);
                deletePerson(id);   // la logique AJAX est dans deletePerson(id)

                rows[i].remove();
                persons.splice(i, 1);
                i--;
                lignes--;
            }
            i++;
        }
        alert("Ligne(s) supprimée(s) avec succès !");
        update_summary();
    }
}

function deletePerson(id) {
    httpRequest = new XMLHttpRequest();
    httpRequest.open('DELETE', '/api/persons/' + id);
    httpRequest.send();
}

// ===== Edition (TP s.77-83) =====
function editRow(btnEdit) {
    // Afficher le formulaire d'édition, cacher celui d'ajout
    document.getElementById("form_edit_container").hidden = false;
    document.getElementById("form_container").hidden = true;

    // button -> td -> tr
    tr = btnEdit.parentNode.parentNode;

    // Valeurs des colonnes
    td_id = tr.childNodes[0];
    td_nom = tr.childNodes[1];
    td_prenom = tr.childNodes[2];
    td_points = tr.childNodes[3];

    // Champs du formulaire d'édition
    elt_id = document.getElementById("form_edit_id");
    elt_nom = document.getElementById("form_edit_nom");
    elt_prenom = document.getElementById("form_edit_prenom");
    elt_points = document.getElementById("form_edit_points");

    // Pré-remplir
    elt_id.value = td_id.innerText;
    elt_nom.value = td_nom.innerText;
    elt_prenom.value = td_prenom.innerText;
    elt_points.value = td_points.innerText;
}

function annulerEdit() {
    document.getElementById("form_edit_container").hidden = true;
    document.getElementById("form_container").hidden = false;
}

function doEditData() {
    elt_id = document.getElementById("form_edit_id");
    elt_nom = document.getElementById("form_edit_nom");
    elt_prenom = document.getElementById("form_edit_prenom");
    elt_points = document.getElementById("form_edit_points");

    id = elt_id.value;
    nom = elt_nom.value;
    prenom = elt_prenom.value;
    points = parseInt(elt_points.value);

    if (nom === "" || prenom === "" || Number.isNaN(points))
        alert("Formulaire incomplet !");
    else {
        httpRequest = new XMLHttpRequest();
        httpRequest.open("PUT", "/api/persons/" + id);
        httpRequest.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

        // On recharge UNE seule fois, quand la réponse est complète
        httpRequest.onreadystatechange = function () {
            if (httpRequest.readyState === 4 && httpRequest.status === 200) {
                actualiser();
            }
        };

        var data = "valNom=" + nom
                 + "&valPrenom=" + prenom
                 + "&valPoints=" + points;
        httpRequest.send(data);

        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";

        annulerEdit();   // remasquer le formulaire d'édition
    }
}