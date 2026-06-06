var wms_layers = [];


        var lyr_gogle_satelit_0 = new ol.layer.Tile({
            'title': 'gogle_satelit',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });

        var lyr_gogle_hybrid_1 = new ol.layer.Tile({
            'title': 'gogle_hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=y&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_batas_admin_kelurahan_polygon_2 = new ol.format.GeoJSON();
var features_batas_admin_kelurahan_polygon_2 = format_batas_admin_kelurahan_polygon_2.readFeatures(json_batas_admin_kelurahan_polygon_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_batas_admin_kelurahan_polygon_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_batas_admin_kelurahan_polygon_2.addFeatures(features_batas_admin_kelurahan_polygon_2);
var lyr_batas_admin_kelurahan_polygon_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_batas_admin_kelurahan_polygon_2, 
                style: style_batas_admin_kelurahan_polygon_2,
                popuplayertitle: 'batas_admin_kelurahan_polygon',
                interactive: true,
                title: '<img src="styles/legend/batas_admin_kelurahan_polygon_2.png" /> batas_admin_kelurahan_polygon'
            });
var format_Baru_bataskota_3 = new ol.format.GeoJSON();
var features_Baru_bataskota_3 = format_Baru_bataskota_3.readFeatures(json_Baru_bataskota_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Baru_bataskota_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Baru_bataskota_3.addFeatures(features_Baru_bataskota_3);
var lyr_Baru_bataskota_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Baru_bataskota_3, 
                style: style_Baru_bataskota_3,
                popuplayertitle: 'Baru_bataskota',
                interactive: true,
                title: '<img src="styles/legend/Baru_bataskota_3.png" /> Baru_bataskota'
            });
var format_drainase_4 = new ol.format.GeoJSON();
var features_drainase_4 = format_drainase_4.readFeatures(json_drainase_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_drainase_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_drainase_4.addFeatures(features_drainase_4);
var lyr_drainase_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_drainase_4, 
                style: style_drainase_4,
                popuplayertitle: 'drainase',
                interactive: true,
                title: '<img src="styles/legend/drainase_4.png" /> drainase'
            });
var format_Baru_kec_Metrotimur_5 = new ol.format.GeoJSON();
var features_Baru_kec_Metrotimur_5 = format_Baru_kec_Metrotimur_5.readFeatures(json_Baru_kec_Metrotimur_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Baru_kec_Metrotimur_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Baru_kec_Metrotimur_5.addFeatures(features_Baru_kec_Metrotimur_5);
var lyr_Baru_kec_Metrotimur_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Baru_kec_Metrotimur_5, 
                style: style_Baru_kec_Metrotimur_5,
                popuplayertitle: 'Baru_kec_Metrotimur',
                interactive: true,
                title: '<img src="styles/legend/Baru_kec_Metrotimur_5.png" /> Baru_kec_Metrotimur'
            });
var format_BaruBatas_Kec_Metrotiimur_6 = new ol.format.GeoJSON();
var features_BaruBatas_Kec_Metrotiimur_6 = format_BaruBatas_Kec_Metrotiimur_6.readFeatures(json_BaruBatas_Kec_Metrotiimur_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BaruBatas_Kec_Metrotiimur_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BaruBatas_Kec_Metrotiimur_6.addFeatures(features_BaruBatas_Kec_Metrotiimur_6);
var lyr_BaruBatas_Kec_Metrotiimur_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BaruBatas_Kec_Metrotiimur_6, 
                style: style_BaruBatas_Kec_Metrotiimur_6,
                popuplayertitle: 'BaruBatas_Kec_Metrotiimur',
                interactive: true,
                title: '<img src="styles/legend/BaruBatas_Kec_Metrotiimur_6.png" /> BaruBatas_Kec_Metrotiimur'
            });

lyr_gogle_satelit_0.setVisible(true);lyr_gogle_hybrid_1.setVisible(true);lyr_batas_admin_kelurahan_polygon_2.setVisible(false);lyr_Baru_bataskota_3.setVisible(true);lyr_drainase_4.setVisible(true);lyr_Baru_kec_Metrotimur_5.setVisible(true);lyr_BaruBatas_Kec_Metrotiimur_6.setVisible(true);
var layersList = [lyr_gogle_satelit_0,lyr_gogle_hybrid_1,lyr_batas_admin_kelurahan_polygon_2,lyr_Baru_bataskota_3,lyr_drainase_4,lyr_Baru_kec_Metrotimur_5,lyr_BaruBatas_Kec_Metrotiimur_6];
lyr_batas_admin_kelurahan_polygon_2.set('fieldAliases', {'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', });
lyr_Baru_bataskota_3.set('fieldAliases', {'WIADKK': 'WIADKK', });
lyr_drainase_4.set('fieldAliases', {'Id': 'Id', 'lebar_cm': 'lebar atas (Cm)', 'tinggi_cm': 'tinggi (Cm)', 'lebara_cm': 'lebar bawah (Cm)', 'kondisi': 'kondisi fisik drainase', 'tipe': 'Bentuk drainase', 'fisik': 'Konstruksi Drainase', 'foto': 'foto', 'Tipe_Drain': 'Tipe Drainase', 'Panjang_m': 'Panjang Saluran ', });
lyr_Baru_kec_Metrotimur_5.set('fieldAliases', {'WADMKC': 'WADMKC', });
lyr_BaruBatas_Kec_Metrotiimur_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'JML_PDDK': 'JML_PDDK', });
lyr_batas_admin_kelurahan_polygon_2.set('fieldImages', {'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', });
lyr_Baru_bataskota_3.set('fieldImages', {'WIADKK': 'TextEdit', });
lyr_drainase_4.set('fieldImages', {'Id': 'Range', 'lebar_cm': 'TextEdit', 'tinggi_cm': 'TextEdit', 'lebara_cm': 'TextEdit', 'kondisi': 'TextEdit', 'tipe': 'TextEdit', 'fisik': 'TextEdit', 'foto': 'ExternalResource', 'Tipe_Drain': 'TextEdit', 'Panjang_m': 'TextEdit', });
lyr_Baru_kec_Metrotimur_5.set('fieldImages', {'WADMKC': 'TextEdit', });
lyr_BaruBatas_Kec_Metrotiimur_6.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'JML_PDDK': 'Range', });
lyr_batas_admin_kelurahan_polygon_2.set('fieldLabels', {'WADMKC': 'inline label - always visible', 'WADMKD': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'WADMPR': 'inline label - always visible', });
lyr_Baru_bataskota_3.set('fieldLabels', {'WIADKK': 'inline label - always visible', });
lyr_drainase_4.set('fieldLabels', {'Id': 'inline label - always visible', 'lebar_cm': 'inline label - always visible', 'tinggi_cm': 'inline label - always visible', 'lebara_cm': 'inline label - always visible', 'kondisi': 'inline label - always visible', 'tipe': 'inline label - always visible', 'fisik': 'inline label - always visible', 'foto': 'inline label - always visible', 'Tipe_Drain': 'inline label - always visible', 'Panjang_m': 'inline label - always visible', });
lyr_Baru_kec_Metrotimur_5.set('fieldLabels', {'WADMKC': 'inline label - visible with data', });
lyr_BaruBatas_Kec_Metrotiimur_6.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'JML_PDDK': 'no label', });
lyr_BaruBatas_Kec_Metrotiimur_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});