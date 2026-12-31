<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hall of Fame</title>
    <link rel="icon" type="image/png" href="./assets/RATP.svg.webp"> <!-- réutilisation dans un cadre scolaire, non lucratif et privé -->
    <link rel="stylesheet" href="assets/accueil.css">
    <link rel="stylesheet" href="assets/librairie/ol.css">
</head>

<body>
    <div id="bandeau">
        <p1>Un jeu non-officiel de la RATP</p1>
        <p2>Escape game cartographique et ferrovipathe</p2>
        <ul>
            <li><a href="/">Accueil</a></li>
            <li><a href="regles">Règles</a></li>
        </ul>
    </div>
    <h1>Hall of fame</h1>

    <?php
    // connexion
    $link = pg_connect("host=db port=5432 dbname=mapometro user=postgres password=postgres");
    // requete
    $reponse = pg_query($link, "SELECT nom_joueur, temps FROM public.hall_of_fame WHERE temps IS NOT NULL ORDER BY temps ASC LIMIT 10");
    // resultats en tableau associatif
    $resultats = pg_fetch_all($reponse, PGSQL_ASSOC);
    // création du classement
    if (!empty($resultats)):?>
        <table class="classement">
            <thead>
                <tr>
                    <th>Classement</th>
                    <th>Nom du joueur</th>
                    <th>Temps</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($resultats as $index => $joueur): ?>
                    <tr>
                        <td><?php echo $index + 1; ?></td>
                        <td><?php echo $joueur['nom_joueur']; ?></td>
                        <td><?php echo $joueur['temps']; ?> secondes</td>
                    </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
        <?php
            $total = pg_query($link, "SELECT COUNT(*) AS nombre FROM public.hall_of_fame WHERE temps IS NOT NULL");
            $nombre_total = pg_fetch_result($total, 0, 'nombre');
            $non_affiches = max(0, $nombre_total - count($resultats ?? []));
        ?>
        <p class="non-affiches">
            <?php echo $non_affiches; ?> score(s) supplémentaire(s) non affiché(s).
        </p>
    <?php else :?>
        <p class="none">Aucun score enregistré pour le moment.</p>
        <p class="none">It's your turn to shine !</p>
    <?php endif;?>

    <footer id="pied-page">
        <p>Par Clément BEL et Mathis VONGKOTH</p>
    </footer>
</body>