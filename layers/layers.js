var wms_layers = [];

var lyr_Clippedmask_0 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Clipped (mask)<br />\
    <img src="styles/legend/Clippedmask_0_0.png" /> 1<br />\
    <img src="styles/legend/Clippedmask_0_1.png" /> 2<br />\
    <img src="styles/legend/Clippedmask_0_2.png" /> 2<br />\
    <img src="styles/legend/Clippedmask_0_3.png" /> 3<br />\
    <img src="styles/legend/Clippedmask_0_4.png" /> 4<br />\
    <img src="styles/legend/Clippedmask_0_5.png" /> 5<br />\
    <img src="styles/legend/Clippedmask_0_6.png" /> 5<br />\
    <img src="styles/legend/Clippedmask_0_7.png" /> 6<br />\
    <img src="styles/legend/Clippedmask_0_8.png" /> 7<br />\
    <img src="styles/legend/Clippedmask_0_9.png" /> 8<br />\
    <img src="styles/legend/Clippedmask_0_10.png" /> 8<br />\
    <img src="styles/legend/Clippedmask_0_11.png" /> 9<br />\
    <img src="styles/legend/Clippedmask_0_12.png" /> 10<br />\
    <img src="styles/legend/Clippedmask_0_13.png" /> 11<br />\
    <img src="styles/legend/Clippedmask_0_14.png" /> 11<br />\
    <img src="styles/legend/Clippedmask_0_15.png" /> 12<br />\
    <img src="styles/legend/Clippedmask_0_16.png" /> 13<br />\
    <img src="styles/legend/Clippedmask_0_17.png" /> 13<br />\
    <img src="styles/legend/Clippedmask_0_18.png" /> 14<br />\
    <img src="styles/legend/Clippedmask_0_19.png" /> 15<br />\
    <img src="styles/legend/Clippedmask_0_20.png" /> 16<br />\
    <img src="styles/legend/Clippedmask_0_21.png" /> 16<br />\
    <img src="styles/legend/Clippedmask_0_22.png" /> 17<br />\
    <img src="styles/legend/Clippedmask_0_23.png" /> 18<br />\
    <img src="styles/legend/Clippedmask_0_24.png" /> 19<br />\
    <img src="styles/legend/Clippedmask_0_25.png" /> 19<br />\
    <img src="styles/legend/Clippedmask_0_26.png" /> 20<br />\
    <img src="styles/legend/Clippedmask_0_27.png" /> 21<br />\
    <img src="styles/legend/Clippedmask_0_28.png" /> 22<br />\
    <img src="styles/legend/Clippedmask_0_29.png" /> 22<br />\
    <img src="styles/legend/Clippedmask_0_30.png" /> 23<br />\
    <img src="styles/legend/Clippedmask_0_31.png" /> 24<br />\
    <img src="styles/legend/Clippedmask_0_32.png" /> 25<br />\
    <img src="styles/legend/Clippedmask_0_33.png" /> 25<br />\
    <img src="styles/legend/Clippedmask_0_34.png" /> 26<br />\
    <img src="styles/legend/Clippedmask_0_35.png" /> 27<br />\
    <img src="styles/legend/Clippedmask_0_36.png" /> 27<br />\
    <img src="styles/legend/Clippedmask_0_37.png" /> 28<br />\
    <img src="styles/legend/Clippedmask_0_38.png" /> 29<br />\
    <img src="styles/legend/Clippedmask_0_39.png" /> 30<br />\
    <img src="styles/legend/Clippedmask_0_40.png" /> 30<br />\
    <img src="styles/legend/Clippedmask_0_41.png" /> 31<br />\
    <img src="styles/legend/Clippedmask_0_42.png" /> 32<br />\
    <img src="styles/legend/Clippedmask_0_43.png" /> 33<br />\
    <img src="styles/legend/Clippedmask_0_44.png" /> 33<br />\
    <img src="styles/legend/Clippedmask_0_45.png" /> 34<br />\
    <img src="styles/legend/Clippedmask_0_46.png" /> 35<br />\
    <img src="styles/legend/Clippedmask_0_47.png" /> 36<br />\
    <img src="styles/legend/Clippedmask_0_48.png" /> 36<br />\
    <img src="styles/legend/Clippedmask_0_49.png" /> 37<br />\
    <img src="styles/legend/Clippedmask_0_50.png" /> 38<br />\
    <img src="styles/legend/Clippedmask_0_51.png" /> 38<br />\
    <img src="styles/legend/Clippedmask_0_52.png" /> 39<br />\
    <img src="styles/legend/Clippedmask_0_53.png" /> 40<br />\
    <img src="styles/legend/Clippedmask_0_54.png" /> 41<br />\
    <img src="styles/legend/Clippedmask_0_55.png" /> 41<br />\
    <img src="styles/legend/Clippedmask_0_56.png" /> 42<br />\
    <img src="styles/legend/Clippedmask_0_57.png" /> 43<br />\
    <img src="styles/legend/Clippedmask_0_58.png" /> 44<br />\
    <img src="styles/legend/Clippedmask_0_59.png" /> 44<br />\
    <img src="styles/legend/Clippedmask_0_60.png" /> 45<br />\
    <img src="styles/legend/Clippedmask_0_61.png" /> 46<br />\
    <img src="styles/legend/Clippedmask_0_62.png" /> 47<br />\
    <img src="styles/legend/Clippedmask_0_63.png" /> 47<br />\
    <img src="styles/legend/Clippedmask_0_64.png" /> 48<br />\
    <img src="styles/legend/Clippedmask_0_65.png" /> 49<br />\
    <img src="styles/legend/Clippedmask_0_66.png" /> 49<br />\
    <img src="styles/legend/Clippedmask_0_67.png" /> 50<br />\
    <img src="styles/legend/Clippedmask_0_68.png" /> 51<br />\
    <img src="styles/legend/Clippedmask_0_69.png" /> 52<br />\
    <img src="styles/legend/Clippedmask_0_70.png" /> 52<br />\
    <img src="styles/legend/Clippedmask_0_71.png" /> 53<br />\
    <img src="styles/legend/Clippedmask_0_72.png" /> 54<br />\
    <img src="styles/legend/Clippedmask_0_73.png" /> 55<br />\
    <img src="styles/legend/Clippedmask_0_74.png" /> 55<br />\
    <img src="styles/legend/Clippedmask_0_75.png" /> 56<br />\
    <img src="styles/legend/Clippedmask_0_76.png" /> 57<br />\
    <img src="styles/legend/Clippedmask_0_77.png" /> 58<br />\
    <img src="styles/legend/Clippedmask_0_78.png" /> 58<br />\
    <img src="styles/legend/Clippedmask_0_79.png" /> 59<br />\
    <img src="styles/legend/Clippedmask_0_80.png" /> 60<br />\
    <img src="styles/legend/Clippedmask_0_81.png" /> 60<br />\
    <img src="styles/legend/Clippedmask_0_82.png" /> 61<br />\
    <img src="styles/legend/Clippedmask_0_83.png" /> 62<br />\
    <img src="styles/legend/Clippedmask_0_84.png" /> 63<br />\
    <img src="styles/legend/Clippedmask_0_85.png" /> 63<br />\
    <img src="styles/legend/Clippedmask_0_86.png" /> 64<br />\
    <img src="styles/legend/Clippedmask_0_87.png" /> 65<br />\
    <img src="styles/legend/Clippedmask_0_88.png" /> 66<br />\
    <img src="styles/legend/Clippedmask_0_89.png" /> 66<br />\
    <img src="styles/legend/Clippedmask_0_90.png" /> 67<br />\
    <img src="styles/legend/Clippedmask_0_91.png" /> 68<br />\
    <img src="styles/legend/Clippedmask_0_92.png" /> 69<br />\
    <img src="styles/legend/Clippedmask_0_93.png" /> 69<br />\
    <img src="styles/legend/Clippedmask_0_94.png" /> 70<br />\
    <img src="styles/legend/Clippedmask_0_95.png" /> 71<br />\
    <img src="styles/legend/Clippedmask_0_96.png" /> 72<br />\
    <img src="styles/legend/Clippedmask_0_97.png" /> 72<br />\
    <img src="styles/legend/Clippedmask_0_98.png" /> 73<br />\
    <img src="styles/legend/Clippedmask_0_99.png" /> 74<br />\
    <img src="styles/legend/Clippedmask_0_100.png" /> 74<br />\
    <img src="styles/legend/Clippedmask_0_101.png" /> 75<br />\
    <img src="styles/legend/Clippedmask_0_102.png" /> 76<br />\
    <img src="styles/legend/Clippedmask_0_103.png" /> 77<br />\
    <img src="styles/legend/Clippedmask_0_104.png" /> 77<br />\
    <img src="styles/legend/Clippedmask_0_105.png" /> 78<br />\
    <img src="styles/legend/Clippedmask_0_106.png" /> 79<br />\
    <img src="styles/legend/Clippedmask_0_107.png" /> 80<br />\
    <img src="styles/legend/Clippedmask_0_108.png" /> 80<br />\
    <img src="styles/legend/Clippedmask_0_109.png" /> 81<br />\
    <img src="styles/legend/Clippedmask_0_110.png" /> 82<br />\
    <img src="styles/legend/Clippedmask_0_111.png" /> 83<br />\
    <img src="styles/legend/Clippedmask_0_112.png" /> 83<br />\
    <img src="styles/legend/Clippedmask_0_113.png" /> 84<br />\
    <img src="styles/legend/Clippedmask_0_114.png" /> 85<br />\
    <img src="styles/legend/Clippedmask_0_115.png" /> 85<br />\
    <img src="styles/legend/Clippedmask_0_116.png" /> 86<br />\
    <img src="styles/legend/Clippedmask_0_117.png" /> 87<br />\
    <img src="styles/legend/Clippedmask_0_118.png" /> 88<br />\
    <img src="styles/legend/Clippedmask_0_119.png" /> 88<br />\
    <img src="styles/legend/Clippedmask_0_120.png" /> 89<br />\
    <img src="styles/legend/Clippedmask_0_121.png" /> 90<br />\
    <img src="styles/legend/Clippedmask_0_122.png" /> 91<br />\
    <img src="styles/legend/Clippedmask_0_123.png" /> 91<br />\
    <img src="styles/legend/Clippedmask_0_124.png" /> 92<br />\
    <img src="styles/legend/Clippedmask_0_125.png" /> 93<br />\
    <img src="styles/legend/Clippedmask_0_126.png" /> 94<br />\
    <img src="styles/legend/Clippedmask_0_127.png" /> 94<br />\
    <img src="styles/legend/Clippedmask_0_128.png" /> 95<br />\
    <img src="styles/legend/Clippedmask_0_129.png" /> 96<br />\
    <img src="styles/legend/Clippedmask_0_130.png" /> 96<br />\
    <img src="styles/legend/Clippedmask_0_131.png" /> 97<br />\
    <img src="styles/legend/Clippedmask_0_132.png" /> 98<br />\
    <img src="styles/legend/Clippedmask_0_133.png" /> 99<br />\
    <img src="styles/legend/Clippedmask_0_134.png" /> 99<br />\
    <img src="styles/legend/Clippedmask_0_135.png" /> 100<br />\
    <img src="styles/legend/Clippedmask_0_136.png" /> 101<br />\
    <img src="styles/legend/Clippedmask_0_137.png" /> 102<br />\
    <img src="styles/legend/Clippedmask_0_138.png" /> 102<br />\
    <img src="styles/legend/Clippedmask_0_139.png" /> 103<br />\
    <img src="styles/legend/Clippedmask_0_140.png" /> 104<br />\
    <img src="styles/legend/Clippedmask_0_141.png" /> 105<br />\
    <img src="styles/legend/Clippedmask_0_142.png" /> 105<br />\
    <img src="styles/legend/Clippedmask_0_143.png" /> 106<br />\
    <img src="styles/legend/Clippedmask_0_144.png" /> 107<br />\
    <img src="styles/legend/Clippedmask_0_145.png" /> 107<br />\
    <img src="styles/legend/Clippedmask_0_146.png" /> 108<br />\
    <img src="styles/legend/Clippedmask_0_147.png" /> 109<br />\
    <img src="styles/legend/Clippedmask_0_148.png" /> 110<br />\
    <img src="styles/legend/Clippedmask_0_149.png" /> 110<br />\
    <img src="styles/legend/Clippedmask_0_150.png" /> 111<br />\
    <img src="styles/legend/Clippedmask_0_151.png" /> 112<br />\
    <img src="styles/legend/Clippedmask_0_152.png" /> 113<br />\
    <img src="styles/legend/Clippedmask_0_153.png" /> 113<br />\
    <img src="styles/legend/Clippedmask_0_154.png" /> 114<br />\
    <img src="styles/legend/Clippedmask_0_155.png" /> 115<br />\
    <img src="styles/legend/Clippedmask_0_156.png" /> 116<br />\
    <img src="styles/legend/Clippedmask_0_157.png" /> 116<br />\
    <img src="styles/legend/Clippedmask_0_158.png" /> 117<br />\
    <img src="styles/legend/Clippedmask_0_159.png" /> 118<br />\
    <img src="styles/legend/Clippedmask_0_160.png" /> 119<br />\
    <img src="styles/legend/Clippedmask_0_161.png" /> 119<br />\
    <img src="styles/legend/Clippedmask_0_162.png" /> 120<br />\
    <img src="styles/legend/Clippedmask_0_163.png" /> 121<br />\
    <img src="styles/legend/Clippedmask_0_164.png" /> 121<br />\
    <img src="styles/legend/Clippedmask_0_165.png" /> 122<br />\
    <img src="styles/legend/Clippedmask_0_166.png" /> 123<br />\
    <img src="styles/legend/Clippedmask_0_167.png" /> 124<br />\
    <img src="styles/legend/Clippedmask_0_168.png" /> 124<br />\
    <img src="styles/legend/Clippedmask_0_169.png" /> 125<br />\
    <img src="styles/legend/Clippedmask_0_170.png" /> 126<br />\
    <img src="styles/legend/Clippedmask_0_171.png" /> 127<br />\
    <img src="styles/legend/Clippedmask_0_172.png" /> 127<br />\
    <img src="styles/legend/Clippedmask_0_173.png" /> 128<br />\
    <img src="styles/legend/Clippedmask_0_174.png" /> 129<br />\
    <img src="styles/legend/Clippedmask_0_175.png" /> 130<br />\
    <img src="styles/legend/Clippedmask_0_176.png" /> 130<br />\
    <img src="styles/legend/Clippedmask_0_177.png" /> 131<br />\
    <img src="styles/legend/Clippedmask_0_178.png" /> 132<br />\
    <img src="styles/legend/Clippedmask_0_179.png" /> 132<br />\
    <img src="styles/legend/Clippedmask_0_180.png" /> 133<br />\
    <img src="styles/legend/Clippedmask_0_181.png" /> 134<br />\
    <img src="styles/legend/Clippedmask_0_182.png" /> 135<br />\
    <img src="styles/legend/Clippedmask_0_183.png" /> 135<br />\
    <img src="styles/legend/Clippedmask_0_184.png" /> 136<br />\
    <img src="styles/legend/Clippedmask_0_185.png" /> 137<br />\
    <img src="styles/legend/Clippedmask_0_186.png" /> 138<br />\
    <img src="styles/legend/Clippedmask_0_187.png" /> 138<br />\
    <img src="styles/legend/Clippedmask_0_188.png" /> 139<br />\
    <img src="styles/legend/Clippedmask_0_189.png" /> 140<br />\
    <img src="styles/legend/Clippedmask_0_190.png" /> 141<br />\
    <img src="styles/legend/Clippedmask_0_191.png" /> 141<br />\
    <img src="styles/legend/Clippedmask_0_192.png" /> 142<br />\
    <img src="styles/legend/Clippedmask_0_193.png" /> 143<br />\
    <img src="styles/legend/Clippedmask_0_194.png" /> 143<br />\
    <img src="styles/legend/Clippedmask_0_195.png" /> 144<br />\
    <img src="styles/legend/Clippedmask_0_196.png" /> 145<br />\
    <img src="styles/legend/Clippedmask_0_197.png" /> 146<br />\
    <img src="styles/legend/Clippedmask_0_198.png" /> 146<br />\
    <img src="styles/legend/Clippedmask_0_199.png" /> 147<br />\
    <img src="styles/legend/Clippedmask_0_200.png" /> 148<br />\
    <img src="styles/legend/Clippedmask_0_201.png" /> 149<br />\
    <img src="styles/legend/Clippedmask_0_202.png" /> 149<br />\
    <img src="styles/legend/Clippedmask_0_203.png" /> 150<br />\
    <img src="styles/legend/Clippedmask_0_204.png" /> 151<br />\
    <img src="styles/legend/Clippedmask_0_205.png" /> 152<br />\
    <img src="styles/legend/Clippedmask_0_206.png" /> 152<br />\
    <img src="styles/legend/Clippedmask_0_207.png" /> 153<br />\
    <img src="styles/legend/Clippedmask_0_208.png" /> 154<br />\
    <img src="styles/legend/Clippedmask_0_209.png" /> 154<br />\
    <img src="styles/legend/Clippedmask_0_210.png" /> 155<br />\
    <img src="styles/legend/Clippedmask_0_211.png" /> 156<br />\
    <img src="styles/legend/Clippedmask_0_212.png" /> 157<br />\
    <img src="styles/legend/Clippedmask_0_213.png" /> 157<br />\
    <img src="styles/legend/Clippedmask_0_214.png" /> 158<br />\
    <img src="styles/legend/Clippedmask_0_215.png" /> 159<br />\
    <img src="styles/legend/Clippedmask_0_216.png" /> 160<br />\
    <img src="styles/legend/Clippedmask_0_217.png" /> 160<br />\
    <img src="styles/legend/Clippedmask_0_218.png" /> 161<br />\
    <img src="styles/legend/Clippedmask_0_219.png" /> 162<br />\
    <img src="styles/legend/Clippedmask_0_220.png" /> 163<br />\
    <img src="styles/legend/Clippedmask_0_221.png" /> 163<br />\
    <img src="styles/legend/Clippedmask_0_222.png" /> 164<br />\
    <img src="styles/legend/Clippedmask_0_223.png" /> 165<br />\
    <img src="styles/legend/Clippedmask_0_224.png" /> 166<br />\
    <img src="styles/legend/Clippedmask_0_225.png" /> 166<br />\
    <img src="styles/legend/Clippedmask_0_226.png" /> 167<br />\
    <img src="styles/legend/Clippedmask_0_227.png" /> 168<br />\
    <img src="styles/legend/Clippedmask_0_228.png" /> 168<br />\
    <img src="styles/legend/Clippedmask_0_229.png" /> 169<br />\
    <img src="styles/legend/Clippedmask_0_230.png" /> 170<br />\
    <img src="styles/legend/Clippedmask_0_231.png" /> 171<br />\
    <img src="styles/legend/Clippedmask_0_232.png" /> 171<br />\
    <img src="styles/legend/Clippedmask_0_233.png" /> 172<br />\
    <img src="styles/legend/Clippedmask_0_234.png" /> 173<br />\
    <img src="styles/legend/Clippedmask_0_235.png" /> 174<br />\
    <img src="styles/legend/Clippedmask_0_236.png" /> 174<br />\
    <img src="styles/legend/Clippedmask_0_237.png" /> 175<br />\
    <img src="styles/legend/Clippedmask_0_238.png" /> 176<br />\
    <img src="styles/legend/Clippedmask_0_239.png" /> 177<br />\
    <img src="styles/legend/Clippedmask_0_240.png" /> 177<br />\
    <img src="styles/legend/Clippedmask_0_241.png" /> 178<br />\
    <img src="styles/legend/Clippedmask_0_242.png" /> 179<br />\
    <img src="styles/legend/Clippedmask_0_243.png" /> 179<br />\
    <img src="styles/legend/Clippedmask_0_244.png" /> 180<br />\
    <img src="styles/legend/Clippedmask_0_245.png" /> 181<br />\
    <img src="styles/legend/Clippedmask_0_246.png" /> 182<br />\
    <img src="styles/legend/Clippedmask_0_247.png" /> 182<br />\
    <img src="styles/legend/Clippedmask_0_248.png" /> 183<br />\
    <img src="styles/legend/Clippedmask_0_249.png" /> 184<br />\
    <img src="styles/legend/Clippedmask_0_250.png" /> 185<br />\
    <img src="styles/legend/Clippedmask_0_251.png" /> 185<br />\
    <img src="styles/legend/Clippedmask_0_252.png" /> 186<br />\
    <img src="styles/legend/Clippedmask_0_253.png" /> 187<br />\
    <img src="styles/legend/Clippedmask_0_254.png" /> 189<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Clippedmask_0.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [4903623.573674, 2883935.418735, 7048379.010501, 4833299.560626]
        })
    });
var format_Borders_1 = new ol.format.GeoJSON();
var features_Borders_1 = format_Borders_1.readFeatures(json_Borders_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Borders_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Borders_1.addFeatures(features_Borders_1);
var lyr_Borders_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Borders_1, 
                style: style_Borders_1,
                popuplayertitle: 'Borders',
                interactive: true,
                title: '<img src="styles/legend/Borders_1.png" /> Borders'
            });
var format_Airport_2 = new ol.format.GeoJSON();
var features_Airport_2 = format_Airport_2.readFeatures(json_Airport_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Airport_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Airport_2.addFeatures(features_Airport_2);
var lyr_Airport_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Airport_2, 
                style: style_Airport_2,
                popuplayertitle: 'Airport',
                interactive: true,
                title: '<img src="styles/legend/Airport_2.png" /> Airport'
            });
var format_Memorial_3 = new ol.format.GeoJSON();
var features_Memorial_3 = format_Memorial_3.readFeatures(json_Memorial_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Memorial_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Memorial_3.addFeatures(features_Memorial_3);
var lyr_Memorial_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Memorial_3, 
                style: style_Memorial_3,
                popuplayertitle: 'Memorial',
                interactive: true,
                title: '<img src="styles/legend/Memorial_3.png" /> Memorial'
            });
var format_Railways_4 = new ol.format.GeoJSON();
var features_Railways_4 = format_Railways_4.readFeatures(json_Railways_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Railways_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Railways_4.addFeatures(features_Railways_4);
var lyr_Railways_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Railways_4, 
                style: style_Railways_4,
                popuplayertitle: 'Railways',
                interactive: true,
                title: '<img src="styles/legend/Railways_4.png" /> Railways'
            });
var format_Roads_5 = new ol.format.GeoJSON();
var features_Roads_5 = format_Roads_5.readFeatures(json_Roads_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Roads_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Roads_5.addFeatures(features_Roads_5);
var lyr_Roads_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Roads_5, 
                style: style_Roads_5,
                popuplayertitle: 'Roads',
                interactive: true,
                title: '<img src="styles/legend/Roads_5.png" /> Roads'
            });
var format_Universties_6 = new ol.format.GeoJSON();
var features_Universties_6 = format_Universties_6.readFeatures(json_Universties_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Universties_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Universties_6.addFeatures(features_Universties_6);
var lyr_Universties_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Universties_6, 
                style: style_Universties_6,
                popuplayertitle: 'Universties',
                interactive: true,
                title: '<img src="styles/legend/Universties_6.png" /> Universties'
            });

lyr_Clippedmask_0.setVisible(true);lyr_Borders_1.setVisible(true);lyr_Airport_2.setVisible(true);lyr_Memorial_3.setVisible(true);lyr_Railways_4.setVisible(true);lyr_Roads_5.setVisible(true);lyr_Universties_6.setVisible(true);
var layersList = [lyr_Clippedmask_0,lyr_Borders_1,lyr_Airport_2,lyr_Memorial_3,lyr_Railways_4,lyr_Roads_5,lyr_Universties_6];
lyr_Borders_1.set('fieldAliases', {'ID_0': 'ID_0', 'ISO': 'ISO', 'NAME_0': 'NAME_0', 'ID_1': 'ID_1', 'NAME_1': 'NAME_1', 'TYPE_1': 'TYPE_1', 'ENGTYPE_1': 'ENGTYPE_1', 'NL_NAME_1': 'NL_NAME_1', 'VARNAME_1': 'VARNAME_1', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Airport_2.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'about': 'about', 'photo': 'photo', });
lyr_Memorial_3.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'about': 'about', 'photo': 'photo', });
lyr_Railways_4.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'layer': 'layer', 'bridge': 'bridge', 'tunnel': 'tunnel', 'Shape_Leng': 'Shape_Leng', });
lyr_Roads_5.set('fieldAliases', {'MED_DESCRI': 'MED_DESCRI', 'RTT_DESCRI': 'RTT_DESCRI', 'F_CODE_DES': 'F_CODE_DES', 'ISO': 'ISO', 'ISOCOUNTRY': 'ISOCOUNTRY', 'Shape_Leng': 'Shape_Leng', });
lyr_Universties_6.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'about': 'about', 'photo': 'photo', });
lyr_Borders_1.set('fieldImages', {'ID_0': 'TextEdit', 'ISO': 'TextEdit', 'NAME_0': 'TextEdit', 'ID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'TYPE_1': 'TextEdit', 'ENGTYPE_1': 'TextEdit', 'NL_NAME_1': 'TextEdit', 'VARNAME_1': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Airport_2.set('fieldImages', {'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'about': '', 'photo': '', });
lyr_Memorial_3.set('fieldImages', {'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'about': '', 'photo': '', });
lyr_Railways_4.set('fieldImages', {'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'layer': '', 'bridge': '', 'tunnel': '', 'Shape_Leng': '', });
lyr_Roads_5.set('fieldImages', {'MED_DESCRI': '', 'RTT_DESCRI': '', 'F_CODE_DES': '', 'ISO': '', 'ISOCOUNTRY': '', 'Shape_Leng': '', });
lyr_Universties_6.set('fieldImages', {'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'about': '', 'photo': '', });
lyr_Borders_1.set('fieldLabels', {'ID_0': 'no label', 'ISO': 'no label', 'NAME_0': 'no label', 'ID_1': 'no label', 'NAME_1': 'no label', 'TYPE_1': 'no label', 'ENGTYPE_1': 'no label', 'NL_NAME_1': 'no label', 'VARNAME_1': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_Airport_2.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'about': 'no label', 'photo': 'no label', });
lyr_Memorial_3.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'about': 'no label', 'photo': 'no label', });
lyr_Railways_4.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'layer': 'no label', 'bridge': 'no label', 'tunnel': 'no label', 'Shape_Leng': 'no label', });
lyr_Roads_5.set('fieldLabels', {'MED_DESCRI': 'no label', 'RTT_DESCRI': 'no label', 'F_CODE_DES': 'no label', 'ISO': 'no label', 'ISOCOUNTRY': 'no label', 'Shape_Leng': 'no label', });
lyr_Universties_6.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'about': 'no label', 'photo': 'no label', });
lyr_Universties_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});