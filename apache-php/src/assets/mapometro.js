// let wmsLayer = new ol.layer.Tile({
//     source: new ol.source.TileWMS({
//         url: 'http://localhost:8080/geoserver/wms',
//         params: {
//             LAYERS: 'hydro:hydrographie',
//             crossOrigin: 'anonymous',
//         },
//     })
// });



let map = new ol.Map({
    target: 'map',
    view: new ol.View({
        center: ol.proj.fromLonLat([2.35, 48.85]),
        zoom: 13,
    }),
    layers: [
        new ol.layer.Tile({
            source: new ol.source.XYZ({
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
                maxZoom: 12,
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            }),
        }),
        // wmsLayer,

    ],
});