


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

// Gestion du zoom minimal de la carte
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


// let store = Vuex.createStore({
//   state() {
//     return {
//       enigme: '',
//     };
//   },
//   mutations: {
//     updateEnigme: state => state.enigme,
//     decrement: state => state.count--,
//   },
//   methods : {

//   },
// });

// let app = Vue.createApp({
//     data () {
//         return {
//             objets : {}, // Dico des objets à découvrir
//             inventaire : [],
//             enigme : '',
//         };
//     },
//     computed : {
//         createObjectsFromDB () {

//         }
//     },
//     methods : {
//         play () {
//             let url = "/objets";
//             fetch(url)
//             .then(reponseHttp => reponseHttp.json())
//             .then(result => {
//                 result.forEach(element => {
                    
//                     if (element.condition > 10000) { // objet code 

//                     }
//                 });
//             })
//         }
//     }

// })

// app.component('coffre', {
//     template : '<div @clicked="selected()" class="chiffre"> </div>',
//     data () {
//         return {
//             id : 0,
//             condition: [],
//             nom : "1", // Dico des objets à découvrir
//             indice: "",
//             picture: "img",
//             latitude: 48,
//             longitude: 2,
//             min_zoom: 11.5,
//             valide : false, // Si la loupe est trouvé
//         };
//     },
//     methods : {
//         selected () {
//         },
//         showOnMap () {
//             // Couche d'affichage des objets
//             let el = document.getElementById(this.id)
//             let objet = new ol.Overlay({
//                 element: el,
//                 positioning: 'center',
//                 offset: [-50, -50],
//             });
//             map.addOverlay(objet);
//             if 
//             objet.setPosition(ol.proj.fromLonLat([this.longitude, this.latitude]))
//         },
//     },

// })

// app.component('chiffre', {
//     template : '<div @clicked="selected()" class="chiffre"> </div>',
//     data () {
//         return {
//             id : 0,
//             condition: [],
//             nom : "1", // Dico des objets à découvrir
//             indice: "",
//             picture: "img",
//             latitude: 48,
//             longitude: 2,
//             min_zoom: 11.5,
//             valide : false, // Si la loupe est trouvé
//         };
//     },
//     methods : {
//         selected () {
//         },
//         showOnMap () {
//             // Couche d'affichage des objets
//             let el = document.getElementById(this.id)
//             let objet = new ol.Overlay({
//                 element: el,
//                 positioning: 'center',
//                 offset: [-50, -50],
//             });
//             map.addOverlay(objet);
//             if 
//             objet.setPosition(ol.proj.fromLonLat([this.longitude, this.latitude]))
//         },
//     },

// })

// app.component('code', {
//     template : '<div @clicked="selected()"  id="0"><form @submit.prevent="submit"><input type="text" v-model="code"><button>OK</button></form></div>',
//     data () {
//         return {
//             id : 0,
//             condition: [],
//             nom : "1", // Dico des objets à découvrir
//             indice: "",
//             picture: "img",
//             latitude: 48,
//             longitude: 2,
//             min_zoom: 11.5,
//             valide: false, // Un booléen qui indique si on a renseigné le bon code
//             code: '',
//         };
//     },
//     computed : {
//     },
//     methods : {
//         selected () {
//         },
//         submit() {
//             if (this.code == this.condition[0]) {
//                 this.valide = true;
//             }
//             else {
//                 this.code = '';
//             };
//         },
//         showOnMap () {
//             // Couche d'affichage des objets
//             let el = document.getElementById(this.id)
//             let objet = new ol.Overlay({
//                 element: el,
//                 positioning: 'center',
//                 offset: [-50, -50],
//             });
//             map.addOverlay(objet);
//             objet.setPosition(ol.proj.fromLonLat([this.longitude, this.latitude]))
//         },
//     },

// })
// app.mount("#sidebar")