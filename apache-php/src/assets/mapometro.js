let lignemetro = new ol.layer.Tile({
    source: new ol.source.TileWMS({
        url: 'http://localhost:8080/geoserver/wms',
        params: {
            LAYERS: 'MapoMetro:ligne_metro',
            crossOrigin: 'anonymous',
        },
    })
});

let stationmetro = new ol.layer.Vector({
    source: new ol.source.Vector({
        url: 'http://localhost:8080/geoserver/wfs',
        params: {
            LAYERS: 'MapoMetro:station_metro',
            crossOrigin: 'anonymous',
            minZoom: 15,
            maxZoom: 12,
        },
        format: new ol.format.GeoJSON(),
        style: new ol.style.Style({
            stroke: new ol.style.Point({
                color: 'red',
                radius: 5,
    })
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
                url: 'https://tiles.stadiamaps.com/tiles/stamen_watercolor/{z}/{x}/{y}.jpg',
                
                attribution: '&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://www.stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            }),
        }),
        lignemetro,
        stationmetro,

    ],
});

let select = new ol.interaction.Select({
    layers: [stationmetro],
    condition: ol.events.condition.click,
});
map.addInteraction(select);