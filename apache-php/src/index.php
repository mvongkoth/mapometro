<?php

declare(strict_types=1);

require_once 'flight/Flight.php';

Flight::route('/', function() {
    Flight::render('accueil');
});

Flight::route('/mapometro', function() {
    Flight::render('mapometro');
});

Flight::route('/regles', function() {
    Flight::render('regles');
});

Flight::route('/fame', function() {
    Flight::render('fame');
});


// Connexion BDD
$host = 'db';
$port = 5432;
$dbname = 'mapometro';
$user = 'postgres';
$pass = 'postgres';
$link = pg_connect("host=$host port=$port dbname=$dbname user=$user password=$pass");

// Connexion à la table des objets avec leur coordonnées
Flight::route('/objets', function () use($link) {
    // $sql = 'SELECT o.id, o.nom, o.condition, o.indice, o.picture, s.latitude, s.longitude, s."libelle st", o.zoom_min
    //         FROM objets AS o
    //         JOIN station_metro AS s
    //         ON o.id_station = s.ogc_fid;';
    
    // test de verification de la jointure
    $sql = 'SELECT o.*, s.latitude, s.longitude, s."libelle st"
            FROM objets AS o
            JOIN station_metro AS s
            ON o.id_station = s.ogc_fid
            ORDER BY o.id DESC';
    $query = pg_query($link, $sql);
    $results = pg_fetch_all($query);
    Flight::json($results);
});

// Requete vers un objet avec un argument.
Flight::route('/objet_nom', function () use($link) {

    if (isset($_POST['nom']) && strlen($_POST['nom'])>0) {
        $value = "'".strval($_POST['nom'])."'";

        $sql = 'SELECT o.*, s.latitude, s.longitude, s."libelle st"
                FROM objets AS o
                JOIN station_metro AS s
                ON o.id_station = s.ogc_fid
                WHERE o.nom = '.$value.
                ' ORDER BY o.id DESC';
        $query = pg_query($link, $sql);
        $results = pg_fetch_all($query);
    }
    else {
        $results = [];
    };
    Flight::json($results);
});

Flight::route('/inventaire', function () use($link){
   $sql = 'SELECT *
        FROM objets
        WHERE inventaire';
    $query = pg_query($link, $sql);
    $results = pg_fetch_all($query);
    Flight::json($results);
});

Flight::start();

?>