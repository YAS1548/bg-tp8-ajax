 

function getData () {

    httpRequest = new XMLHttpRequest();              // 1. instancier
    httpRequest.open('GET', '/getData');             // 2. paramétrer
    httpRequest.onreadystatechange = doAfficherData; // 3. callback (sans parenthèses)


    httpRequest.send();

}

// Traitement de la réponse (TP s.16 ; Cours s.76-80)
function doAfficherData() {
    if (httpRequest.readyState === XMLHttpRequest.DONE) {

     if (httpRequest.status === 200) {
       reponse = httpRequest.responseText

     persons= JSON.parse(reponse)
      
     table = createTable();
     
     for (person of persons) {

        insertRow(person, table);
     }
     document.body.append(table);


    }else {
        alert('petit soucis');
    }
       
   } 
}


// Crée le tableau et son en-tête (TP s.17)
function createTable() {
    if (typeof table !== 'undefined')
         table.remove();   

    table = document.createElement("table");
    table.setAttribute('border', 1);

    row = document.createElement("tr");
     
    th_id  = document.createElement("th");
    th_nom = document.createElement("th");
    th_prenom  = document.createElement("th");
    th_points = document.createElement("th");
    
    th_id.innerText = "id";
    th_nom.innerText = "nom";
    th_prenom.innerText = "prenom";
    th_points.innerText = "points";

    row.append(th_id);
    row.append(th_nom);
    row.append(th_prenom);
    row.append(th_points);
    table.append(row);
    
    return table;
}



function insertRow(person, table) {

    row = document.createElement("tr");

    th_id  = document.createElement("th");
    th_nom = document.createElement("th");
    th_prenom  = document.createElement("th");
    th_points = document.createElement("th");

    th_id.innerText = person["id"];
    th_nom.innerText = person["nom"];
    th_prenom.innerText = person["prenom"];
    th_points.innerText = person["points"];
     
    row.append(th_id);
    row.append(th_nom);
    row.append(th_prenom);
    row.append(th_points);

    table.append(row);

   
}
