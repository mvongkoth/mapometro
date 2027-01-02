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
            ON o.id_station = s.ogc_fid;';
    $query = pg_query($link, $sql);
    $results = pg_fetch_all($query);
    Flight::json($results);
});

Flight::route('POST /score', function () {
    $joueur = trim(Flight::request()->data->joueur);
    $temps = (float) Flight::request()->data->temps;
    $ok = pg_query_params($link, 'INSERT INTO public.hall_of_fame (nom_joueur, temps) VALUES ($1, $2)', [$joueur, $temps]);
});

Flight::start();

?>