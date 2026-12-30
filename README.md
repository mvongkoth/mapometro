

## Solution
README : PROJET WEB "MAPOMETRO"

CONCEPTEUR : BEL Clément et VONGKOTH Mathis



PRESENTATION :
	"MAPOMETRO" est un jeu web d'énigmes, hébergé en local, utilisant des web-services cartographiques et de la gestion de base de données.
	Les petites anecdotes du métro de Paris sont son thème.



PRESENTATION DU JEU :
	CONTEXTE :
	"C'en est trop ! Une fois de plus, vous vous êtes perdus dans l'infernale station de Châtelet-Les Halles.
	Profondément agacé par cette apparente inefficacité cartographique, vous avez rédigé une lettre de plainte.
	Malheureusement, vous l'avez égaré et votre seule indice pour la retrouver est à l'intérieur d'un coffre d'objets trouvés de la RATP.
	Un employé a tout de même laissé un post-it avec un énigme sur le coffre. La fameuse sécurité à la française.
	En espérant qu'il vous indique la marche à suivre pour l'ouvrir, vous voilà parti pour résoudre ces énigmes..."
	
	OBJECTIF DU JEU :
	Vous devez résoudre les énigmes pour trouver les objets nécessaires et pouvoir poursuivre la partie.
	Vous passerez de station en station dans le métro de Paris, guidé par des énigmes.
	Au final, vous déposerez la lettre de plainte à l'endroit approprié.
	Le score est le temps que vous mettrez à compléter le jeu. Plus il est petit, plus haute sera votre place dans le classement !



SOLUTIONS DU JEU :
	Départ : Châtelet
		Situation : Coffre bloqué par un code, objet-code (vierge) à récupérer.
		Enigme : "Il faudra creuser profond dans Paris".
		Solution : se rendre à la station "Abbesses", la station de métro la plus profonde de Paris intra-muros.
	
	Etape 1 : Abbesses
		Récupérer l'objet "Loupe". Une fois dans l'inventaire, fait apparaître les chiffres de l'étape suivante (voir ci-après).
		Enigme : "Les sentinelles de la ligne 6, jusqu'à Charles de Gaulle".
		Solution : Parcourir la ligne 6 d'Est en Ouest (vers la station "Charles de Gaulle"), en s'arrêtant aux stations qui portent le nom des noms de code des membres de ce réseau de résistance.
	
	Etape 2 Ligne 6 :
		Parcourir la ligne 6 en s'arrêtant aux stations "Denfert-Rochereau", "Saint-Jacques", "Glacière" et "Corvisard" qui contiennent chacune un chiffre du code.
		Une fois tous les chiffres récupérés, le coffre peut être débloqué.
	
	Etape 3 : Châtelet :
		Ouvrir le coffre avec le code.
		Libère une fleur de lilas (objet récupérable).
		Enigme : "Des fleurs pour le 7ème art".
		Solution : Référence aux quais fantômes de la station "Porte des Lilas", qui servent aujourd'hui de décor de cinéma pour le métro parisien.
	
	Etape 4 : Porte des Lilas
		Récupérer l'objet "Lettre de plainte".
		Enigme : "La station de la cartographie".
		Solution : Référence à la station "Saint-Mandé", station où se trouve le siège de l'IGN.
	
	Etape 5 : Saint-Mandé
		Déposer la lettre de plainte, en cliquant sur l'objet "Boite aux lettres".
	
	Fin de la partie



METHODES D'INSTALLATION ET DE DEPLOYEMENT




CHOIX D'IMPLEMENTATION :

	1/ BASE DE DONNEES :
	
	
	2/ API :
	
	
	3/ CHOIX DE LIBRAIRIE CARTO :
		Nous avons choisi d'utiliser OpenLayers pour les raisons suivantes :
		- c'est une libraire gratuite. De plus, les fonctionnalités proposées sont suffisantes pour l'usage que nous en faisons.
		- cette libraire est l'une des celles que nous connaissons. Il nous paraissait plus judicieux d'utiliser celle-ci que d'apprendre à en maîtriser une nouvelle.
		- la prise en main et la gestion des fenêtres pop-up nous semblaient plus simples sur cette librairie.
		
	
	4/ METHODE DE CALCUL DU SCORE :
		Le score réalisé à chaque partie est le temps que vous mettrez entre le lancement et la fin de la partie. Il est donc à minimiser.
		Le "Hall of Fame" recense donc les meilleurs temps réalisés sur notre jeu.

	5/ CONTRAINTES LIEES AUX OBJETS :
		L'objet-code est donné au début de la partie. Il révèlera le code lorsque les chiffres de la ligne 6 auront été récupérés.
		L'objet bloqué par un code est "Lilas". Il est dans le coffre de Châtelet. Le récupérer permet d'afficher et de récupérer l'objet "Lettre de plainte", l'objet libéré par un autre objet.
		Les objets récupérable sont "Loupe" et "Lettre de plainte". Récupérer "Loupe" permet d'afficher les chiffres de la ligne 6.



BONNE PARTIE !


## Structure de la base de données

### Les objets

#### condition : liste d'entier
Si la liste est vide, l'objet peut être récupérer.

Les entiers désignent soit l'identifiant d'un autre objet, soit le code pour le débloquer.

On distinera les codes des identifiants en réservant une plage de 0 à 9 999 pour les codes et on comptera les identifiants à partir de 10 000. On peut ainsi utiliser tout les mots de passes à 4 chiffres.

Pour obtenir leur coordonnées géographiques, on réalise une jointure avec la table station_metro en faisant correspondre les champs id_station et ogc_fid.