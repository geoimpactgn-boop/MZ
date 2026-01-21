var wms_layers = [];
var format_CUCRPrfecture_Bok_0 = new ol.format.GeoJSON();
var features_CUCRPrfecture_Bok_0 = format_CUCRPrfecture_Bok_0.readFeatures(json_CUCRPrfecture_Bok_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CUCRPrfecture_Bok_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_CUCRPrfecture_Bok_0.addFeatures(features_CUCRPrfecture_Bok_0);var lyr_CUCRPrfecture_Bok_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_CUCRPrfecture_Bok_0, 
                style: style_CUCRPrfecture_Bok_0,
                title: '<img src="styles/legend/CUCRPrfecture_Bok_0.png" /> CU & CR Préfecture_Boké'
            });var format_Limite_kolaboui_1 = new ol.format.GeoJSON();
var features_Limite_kolaboui_1 = format_Limite_kolaboui_1.readFeatures(json_Limite_kolaboui_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Limite_kolaboui_1 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Limite_kolaboui_1.addFeatures(features_Limite_kolaboui_1);var lyr_Limite_kolaboui_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Limite_kolaboui_1, 
                style: style_Limite_kolaboui_1,
                title: '<img src="styles/legend/Limite_kolaboui_1.png" /> Limite_kolaboui'
            });var format_Occupation_sol_2 = new ol.format.GeoJSON();
var features_Occupation_sol_2 = format_Occupation_sol_2.readFeatures(json_Occupation_sol_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Occupation_sol_2 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Occupation_sol_2.addFeatures(features_Occupation_sol_2);var lyr_Occupation_sol_2 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Occupation_sol_2, 
                style: style_Occupation_sol_2,
    title: 'Occupation_sol<br />\
    <img src="styles/legend/Occupation_sol_2_0.png" /> Carrière<br />\
    <img src="styles/legend/Occupation_sol_2_1.png" /> Forêt<br />\
    <img src="styles/legend/Occupation_sol_2_2.png" /> Terre agricole<br />\
    <img src="styles/legend/Occupation_sol_2_3.png" /> Zone habitation<br />\
    <img src="styles/legend/Occupation_sol_2_4.png" /> Zone Industrielle<br />'
        });var format_Coursdeau_kolaboui_3 = new ol.format.GeoJSON();
var features_Coursdeau_kolaboui_3 = format_Coursdeau_kolaboui_3.readFeatures(json_Coursdeau_kolaboui_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Coursdeau_kolaboui_3 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Coursdeau_kolaboui_3.addFeatures(features_Coursdeau_kolaboui_3);var lyr_Coursdeau_kolaboui_3 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Coursdeau_kolaboui_3, 
                style: style_Coursdeau_kolaboui_3,
                title: '<img src="styles/legend/Coursdeau_kolaboui_3.png" /> Cours d\'eau_kolaboui'
            });var format_Petit_cours_eau_kolaboui_4 = new ol.format.GeoJSON();
var features_Petit_cours_eau_kolaboui_4 = format_Petit_cours_eau_kolaboui_4.readFeatures(json_Petit_cours_eau_kolaboui_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Petit_cours_eau_kolaboui_4 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Petit_cours_eau_kolaboui_4.addFeatures(features_Petit_cours_eau_kolaboui_4);var lyr_Petit_cours_eau_kolaboui_4 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Petit_cours_eau_kolaboui_4, 
                style: style_Petit_cours_eau_kolaboui_4,
                title: '<img src="styles/legend/Petit_cours_eau_kolaboui_4.png" /> Petit_cours_eau_kolaboui'
            });var format_Routeminire_5 = new ol.format.GeoJSON();
var features_Routeminire_5 = format_Routeminire_5.readFeatures(json_Routeminire_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Routeminire_5 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Routeminire_5.addFeatures(features_Routeminire_5);var lyr_Routeminire_5 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Routeminire_5, 
                style: style_Routeminire_5,
                title: '<img src="styles/legend/Routeminire_5.png" /> Route minière'
            });var format_PistesKolaboui_6 = new ol.format.GeoJSON();
var features_PistesKolaboui_6 = format_PistesKolaboui_6.readFeatures(json_PistesKolaboui_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PistesKolaboui_6 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_PistesKolaboui_6.addFeatures(features_PistesKolaboui_6);var lyr_PistesKolaboui_6 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_PistesKolaboui_6, 
                style: style_PistesKolaboui_6,
                title: '<img src="styles/legend/PistesKolaboui_6.png" /> Pistes Kolaboui'
            });var format_Chemin_fer_7 = new ol.format.GeoJSON();
var features_Chemin_fer_7 = format_Chemin_fer_7.readFeatures(json_Chemin_fer_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Chemin_fer_7 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Chemin_fer_7.addFeatures(features_Chemin_fer_7);var lyr_Chemin_fer_7 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Chemin_fer_7, 
                style: style_Chemin_fer_7,
                title: '<img src="styles/legend/Chemin_fer_7.png" /> Chemin_fer'
            });var format_Bitume_8 = new ol.format.GeoJSON();
var features_Bitume_8 = format_Bitume_8.readFeatures(json_Bitume_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bitume_8 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Bitume_8.addFeatures(features_Bitume_8);var lyr_Bitume_8 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Bitume_8, 
                style: style_Bitume_8,
                title: '<img src="styles/legend/Bitume_8.png" /> Bitume'
            });var format_Village_9 = new ol.format.GeoJSON();
var features_Village_9 = format_Village_9.readFeatures(json_Village_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Village_9 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Village_9.addFeatures(features_Village_9);var lyr_Village_9 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Village_9, 
                style: style_Village_9,
                title: '<img src="styles/legend/Village_9.png" /> Village'
            });

lyr_CUCRPrfecture_Bok_0.setVisible(true);lyr_Limite_kolaboui_1.setVisible(true);lyr_Occupation_sol_2.setVisible(true);lyr_Coursdeau_kolaboui_3.setVisible(true);lyr_Petit_cours_eau_kolaboui_4.setVisible(true);lyr_Routeminire_5.setVisible(true);lyr_PistesKolaboui_6.setVisible(true);lyr_Chemin_fer_7.setVisible(true);lyr_Bitume_8.setVisible(true);lyr_Village_9.setVisible(true);
var layersList = [lyr_CUCRPrfecture_Bok_0,lyr_Limite_kolaboui_1,lyr_Occupation_sol_2,lyr_Coursdeau_kolaboui_3,lyr_Petit_cours_eau_kolaboui_4,lyr_Routeminire_5,lyr_PistesKolaboui_6,lyr_Chemin_fer_7,lyr_Bitume_8,lyr_Village_9];
lyr_CUCRPrfecture_Bok_0.set('fieldAliases', {'ID_0': 'ID_0', 'ISO': 'ISO', 'NAME_1': 'NAME_1', 'NAME_2': 'NAME_2', 'ID_3': 'ID_3', 'NAME_3': 'NAME_3', });
lyr_Limite_kolaboui_1.set('fieldAliases', {'ID_0': 'ID_0', 'ISO': 'ISO', 'NAME_0': 'NAME_0', 'ID_1': 'ID_1', 'NAME_1': 'NAME_1', 'ID_2': 'ID_2', 'NAME_2': 'NAME_2', 'ID_3': 'ID_3', 'NAME_3': 'NAME_3', 'TYPE_3': 'TYPE_3', 'ENGTYPE_3': 'ENGTYPE_3', 'NL_NAME_3': 'NL_NAME_3', 'VARNAME_3': 'VARNAME_3', });
lyr_Occupation_sol_2.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'Espace': 'Espace', 'Super_Ha': 'Super_Ha', });
lyr_Coursdeau_kolaboui_3.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', });
lyr_Petit_cours_eau_kolaboui_4.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'width': 'width', 'name': 'name', });
lyr_Routeminire_5.set('fieldAliases', {'id': 'id', 'Nom': 'Nom', });
lyr_PistesKolaboui_6.set('fieldAliases', {'ID': 'ID', 'NATURE': 'NATURE', 'NUMERO': 'NUMERO', 'NOM': 'NOM', 'CL_ADMIN': 'CL_ADMIN', 'GESTION': 'GESTION', 'FRANCHISST': 'FRANCHISST', 'LARGEUR': 'LARGEUR', 'NB_VOIES': 'NB_VOIES', 'VIT_MAX': 'VIT_MAX', 'HAUT_MAX': 'HAUT_MAX', 'POID_MAX': 'POID_MAX', 'SENS': 'SENS', 'SOURCE': 'SOURCE', 'DATE_MAJ': 'DATE_MAJ', });
lyr_Chemin_fer_7.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'layer': 'layer', 'bridge': 'bridge', 'tunnel': 'tunnel', });
lyr_Bitume_8.set('fieldAliases', {'id': 'id', });
lyr_Village_9.set('fieldAliases', {'NAME': 'NAME', 'LAT': 'LAT', 'LONG': 'LONG', });
lyr_CUCRPrfecture_Bok_0.set('fieldImages', {'ID_0': 'TextEdit', 'ISO': 'TextEdit', 'NAME_1': 'TextEdit', 'NAME_2': 'TextEdit', 'ID_3': 'TextEdit', 'NAME_3': 'TextEdit', });
lyr_Limite_kolaboui_1.set('fieldImages', {'ID_0': 'TextEdit', 'ISO': 'TextEdit', 'NAME_0': 'TextEdit', 'ID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'ID_2': 'TextEdit', 'NAME_2': 'TextEdit', 'ID_3': 'TextEdit', 'NAME_3': 'TextEdit', 'TYPE_3': 'TextEdit', 'ENGTYPE_3': 'TextEdit', 'NL_NAME_3': 'TextEdit', 'VARNAME_3': 'TextEdit', });
lyr_Occupation_sol_2.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'Espace': 'TextEdit', 'Super_Ha': 'TextEdit', });
lyr_Coursdeau_kolaboui_3.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'TextEdit', 'fclass': 'TextEdit', 'name': 'TextEdit', });
lyr_Petit_cours_eau_kolaboui_4.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'TextEdit', 'fclass': 'TextEdit', 'width': 'TextEdit', 'name': 'TextEdit', });
lyr_Routeminire_5.set('fieldImages', {'id': 'TextEdit', 'Nom': 'TextEdit', });
lyr_PistesKolaboui_6.set('fieldImages', {'ID': 'TextEdit', 'NATURE': 'TextEdit', 'NUMERO': 'TextEdit', 'NOM': 'TextEdit', 'CL_ADMIN': 'TextEdit', 'GESTION': 'TextEdit', 'FRANCHISST': 'TextEdit', 'LARGEUR': 'TextEdit', 'NB_VOIES': 'TextEdit', 'VIT_MAX': 'TextEdit', 'HAUT_MAX': 'TextEdit', 'POID_MAX': 'TextEdit', 'SENS': 'TextEdit', 'SOURCE': 'TextEdit', 'DATE_MAJ': 'TextEdit', });
lyr_Chemin_fer_7.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'TextEdit', 'fclass': 'TextEdit', 'name': 'TextEdit', 'layer': 'TextEdit', 'bridge': 'TextEdit', 'tunnel': 'TextEdit', });
lyr_Bitume_8.set('fieldImages', {'id': 'TextEdit', });
lyr_Village_9.set('fieldImages', {'NAME': 'TextEdit', 'LAT': 'TextEdit', 'LONG': 'TextEdit', });
lyr_CUCRPrfecture_Bok_0.set('fieldLabels', {'ID_0': 'no label', 'ISO': 'no label', 'NAME_1': 'no label', 'NAME_2': 'no label', 'ID_3': 'no label', 'NAME_3': 'no label', });
lyr_Limite_kolaboui_1.set('fieldLabels', {'ID_0': 'no label', 'ISO': 'no label', 'NAME_0': 'no label', 'ID_1': 'no label', 'NAME_1': 'no label', 'ID_2': 'no label', 'NAME_2': 'no label', 'ID_3': 'no label', 'NAME_3': 'no label', 'TYPE_3': 'no label', 'ENGTYPE_3': 'no label', 'NL_NAME_3': 'no label', 'VARNAME_3': 'no label', });
lyr_Occupation_sol_2.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'Espace': 'no label', 'Super_Ha': 'no label', });
lyr_Coursdeau_kolaboui_3.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', });
lyr_Petit_cours_eau_kolaboui_4.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'width': 'no label', 'name': 'no label', });
lyr_Routeminire_5.set('fieldLabels', {'id': 'no label', 'Nom': 'no label', });
lyr_PistesKolaboui_6.set('fieldLabels', {'ID': 'no label', 'NATURE': 'no label', 'NUMERO': 'no label', 'NOM': 'no label', 'CL_ADMIN': 'no label', 'GESTION': 'no label', 'FRANCHISST': 'no label', 'LARGEUR': 'no label', 'NB_VOIES': 'no label', 'VIT_MAX': 'no label', 'HAUT_MAX': 'no label', 'POID_MAX': 'no label', 'SENS': 'no label', 'SOURCE': 'no label', 'DATE_MAJ': 'no label', });
lyr_Chemin_fer_7.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'layer': 'no label', 'bridge': 'no label', 'tunnel': 'no label', });
lyr_Bitume_8.set('fieldLabels', {'id': 'no label', });
lyr_Village_9.set('fieldLabels', {'NAME': 'no label', 'LAT': 'no label', 'LONG': 'no label', });
lyr_Village_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});