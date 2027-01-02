// CHRONOMETRE
const debut = Date.now();
function actualiserChronometre() {
    let tempsEcoule = Math.floor((Date.now() - debut) / 1000);
    let minutes = Math.floor(tempsEcoule / 60);
    let secondes = tempsEcoule % 60;
    document.getElementById('chronometre').textContent =
        String(minutes).padStart(2, '0') + ':' +
        String(secondes).padStart(2, '0');
}
//appelle la fonction chrono toutes les secondes 
actualiserChronometre();
setInterval(actualiserChronometre, 1000);


let ligneSource = new ol.source.TileWMS({
        url: 'http://localhost:8080/geoserver/wms',
        params: {
            LAYERS: 'MapoMetro:ligne_metro',
            crossOrigin: 'anonymous',
        },
    })

let stationSource = new ol.source.TileWMS({
        url: 'http://localhost:8080/geoserver/wms',
        params: {
            LAYERS: 'MapoMetro:station_metro',
            crossOrigin: 'anonymous',
            minZoom: 11,
            // maxZoom: 12,
        },
    })

let lignemetro = new ol.layer.Tile({
    source: ligneSource,
});

let stationmetro = new ol.layer.Tile({
    source: stationSource,
});




let map = new ol.Map({
    target: 'map',
    view: new ol.View({
        center: [ 260308.79628553262, 6255267.973244598 ],
        zoom: 20,
    }),
    layers: [
        new ol.layer.Tile({
            source: new ol.source.XYZ({
                url: 'https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}.png',
                
                attribution: '&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            }),
        }),
        lignemetro,
        stationmetro,

    ],
});


let selectedStation = new ol.layer.Vector({
    source: new ol.source.Vector(),
    style: new ol.style.Style({
        image: new ol.style.Circle({
            radius: 7,
            fill: new ol.style.Fill({
                color: 'rgba(0, 255, 55, 0.8)' 
            }),
            stroke: new ol.style.Stroke({
                color: '#00ff55',
                width: 2
            })
        })
    })
})

map.addLayer(selectedStation)


let el = document.getElementById('popup')
el.innerText = "Hello World"
// création de l’overlay
let popup = new ol.Overlay({
    element: el,
    positioning: 'center',
    offset: [-50, -50],
});
map.addOverlay(popup);



map.on('click', (evt) => {
    let viewResolution = map.getView().getResolution();
    let url = stationSource.getFeatureInfoUrl(
        evt.coordinate, // la coordonnée cliquée
        viewResolution,
        'EPSG:3857', // projection par défaut dans OpenLayers
        {'INFO_FORMAT': 'application/json'} // format de retour souhaité
    );
    fetch(url)
    .then(result => result.json())
    .then(json => {
        selectedStation.getSource().clear()
        popup.setVisible(false)
        // console.log(json)
        let features = new ol.format.GeoJSON().readFeatures(json)
        
        

        if (features && features.length > 0) {
            let feature = features[0]
            let name = feature.values_["libelle st"]
            coord = feature.getGeometry().getCoordinates()[0]
            console.log(feature)
            popup.setPosition(coord)
            el.innerText = name
            popup.setVisible(true)

            selectedStation.getSource().addFeatures(features)
        }
        else {
            coord = evt.coordinate
            console.log(coord)
            popup.setPosition()
            popup.setVisible(false)
        }
    
    })
    .then(console.log, console.error);

});

map.on('moveend', function(evt) {
    const currentZoom = map.getView().getZoom();
    console.log('Zoom level changed to:', currentZoom);
    if (currentZoom<=11.5){
        map.getView().setZoom(11.5);
        map.getView().setCenter(ol.proj.fromLonLat([2.35, 48.85]))
        }
    const centerCoordinates = map.getView().getCenter();
    console.log('Center coordinates:', centerCoordinates);
});

map.on('movestart', function(evt) {
    const currentZoom = map.getView().getZoom();
    console.log('Zoom level changed to:', currentZoom);
    if (currentZoom<=11.5){
        map.getView().setZoom(11.5);
        map.getView().setCenter(ol.proj.fromLonLat([2.35, 48.85]))
        }
    const centerCoordinates = map.getView().getCenter();
    console.log('Center coordinates:', centerCoordinates);
});


// objet
let objectSource = new ol.source.Vector();

let objectLayer = new ol.layer.Vector({
    source: objectSource,
    // style: objectStyle,
});

let objetJson = []
let url = "/objets"
fetch(url)
.then(result => result.json())
.then(json => {
    objetJson = json

    console.log(objetJson)
    

    console.log("Ajout des features...")

    objetJson.forEach(obj => {
        // console.log(ol.proj.fromLonLat(obj.longitude, obj.latitude))
        let feature = new ol.Feature(obj)
        let picture_url = "./assets/"+obj.picture+".png"
        feature.setGeometry(new ol.geom.Point(ol.proj.fromLonLat([obj.longitude, obj.latitude])))
        console.log("./assets/"+obj.picture+".png")

    
        feature.setStyle( new ol.style.Style({
            image: new ol.style.Icon({
                src: picture_url,
                
                scale: 1,
                anchor: [0.5, 0.5] // Centre l'image au point (0.5 = 50% de la taille)
            })
        }));
        console.log(obj.carte)
        // objectSource.addFeature(feature)
        if (obj.carte=='t') {
            objectSource.addFeature(feature)
        }
        
    });

    map.addLayer(objectLayer)
    console.log("ajout des feature terminée !")
    })


//La couche heatmap, construite avec les objets déjà récupérés (solution simple)
const heatmap = new ol.layer.Heatmap({
    source: objectSource,
    radius: 30, // taille des halos, en pixels
    blur: 30,   // flou des bords, en pixels
    visible: false,
});

/*
// Solution complexe
const heatmap = new ol.layer.Tile({
    source: new ol.source.TileWMS({
        url: 'http://localhost:8080/geoserver/wms',
        params: { LAYERS: 'MapoMetro:objet', STYLES: 'heatmap' },
    }),
    visible: false,
});
*/

map.addLayer(heatmap);
document.getElementById('btn-settings').onclick = () => {
    heatmap.setVisible(!heatmap.getVisible());
};


// FIN DU JEU
let OBJET_FINAL = 'boite_lettre_pix';
let tempsFinal = null;

map.on('click', (evt) => {
    if (tempsFinal !== null) return;
    let objet = map.forEachFeatureAtPixel(evt.pixel, f => f,
        { layerFilter: couche => couche === objectLayer });
    if (objet && objet.get('picture') === OBJET_FINAL) {
        tempsFinal = ((Date.now() - debut) / 1000).toFixed(3);
        clearInterval(minuterie); // arrête le chronomètre
        document.getElementById('temps').textContent = tempsFinal;
        document.getElementById('fin').showModal();
    }
});

document.getElementById('form-score').onsubmit = (e) => {
    e.preventDefault();
    let joueur = document.getElementById('joueur').value;
    fetch('/score', {
        method: 'POST',
        body: new URLSearchParams({ joueur: joueur, temps: tempsFinal }),
    })
    .then(reponse => {
        if (!reponse.ok) throw new Error('Enregistrement impossible');
        document.getElementById('fin').close();
    })
    .catch(erreur => alert(erreur.message));
};