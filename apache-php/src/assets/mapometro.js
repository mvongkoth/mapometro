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
            minZoom: 15,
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
        center: ol.proj.fromLonLat([2.35, 48.85]),
        zoom: 13,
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
        console.log(json)
        let features = new ol.format.GeoJSON().readFeatures(json)
        selectedStation.getSource().addFeatures(features)
    })
    .then(console.log, console.error);

});
