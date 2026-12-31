<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MapoMétro</title>
    <link rel="stylesheet" href="assets/mapometro.css">
    <link rel="icon" type="image/png" href="./assets/RATP.svg.webp"> <!-- réutilisation dans un cadre scolaire, non lucratif et privé -->
    <link rel="stylesheet" href="assets/librairie/ol.css">
    <script src="assets/librairie/ol.js"></script>
    <script src="assets/librairie/vue.js"></script>

</head>
<body>
    <div id="bandeau">
        <div class="ascii-art">
 __     __                  __     __    _______
|   \_/   |____        ____|   \_/   |__|__   __|_
|  |\_/|  |__  \ _____/ ___ \ |\_/|  |  __\| | |\ \____
|  |   |  |__|  |  __ \/   \ ||   |  | |_  | | |/_/  __ \
|  |   |  |__   | |__| |___/ ||   |  |  /__| | |\\  |__| |
|__|   |__|  |__|  ___/_____/_|   |__|____/|_|_| \\_____/
                | |
                |_|
        </div>
        <ul>
            <li><a href="/">Accueil</a></li>
            <li><a href="/regles">Règles</a></li>
            <li>Setting</li> <!-- affiche une popup avec un bouton pour activer le mode triche -->
        </ul>
    </div>
    <div id="main">
        <div id="map"></div>
        <div id="sidebar">
            <div id="enigmes">
                <h2>Indice</h2>
            </div>
            <div id="inventaire">
                <h2>Inventaire</h2>
                <ul>
                    <li v-for="(obj, index) in inventaire">
                        <img :src="obj.picture" :alt="obj.nom">
                        <p>{{obj.nom}}</p>
                    </li>
                </ul>
            </div>
        </div>
    </div>
    <div id="popup">
        
    </div>
    <script src="./assets/mapometro.js"></script>
</body>
</html>

  <!--
   __     __                  __     __    _______
 |   \_/   |____        ____|   \_/   |__|__   __|_
 |  |\_/|  |__  \ _____/ ___ \ |\_/|  |  __\| | |\ \____
 |  |   |  |__|  |  __ \/   \ ||   |  | |_  | | |/_/  __ \
 |  |   |  |__   | |__| |___/ ||   |  |  /__| | |\\  |__| |
 |__|   |__|  |__|  ___/_____/_|   |__|____/|_|_| \\_____/
                 | |
                 |_| 
-->