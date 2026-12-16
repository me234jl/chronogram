const MASK_B64 = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/v8/AOD//z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+///D/////5//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAH/j/+//////8PAAAAgB0AAHgAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAOD//wP8//////8BAACAfx4AAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAA4+I73//n///////8AAAAAfwAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAOAQACDwP4D///////8BAAAAPAQAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAADzAgPP5H8D//////38AAAAAAAAAAAAA4AEAAAD+DwAAAAAAAAAAAAAAAAAAAIC/g7PfBwAA/v////8AAAAAAAAAAADgBwAAwP//PwAA4B8AAAAAAAAAAAAAAAAMAAB8AgAA+P////8AAAAAAAAAAABwAAAA/P//AwAAAAAAAAAAAAAAAAAAAP8Ahvc5OwAA8P///38AAAAAAAAAAAAcAADg////34cHAAcAAAAAAAAAAAAAgN9/xzf8RwAA4P///z8AAAAAAAAAAAAPAB7g//////8fgD8AAAAAAQAAAAAAAO//B3f8/wsA4P///z8AAAAAAAAAAAAPAG////////8f2f8HAAAAAAD4HwAAAAD4H/D4/38A4P///xMAAAAAAPAHAAAAgN//////////////DwAAAAD+///h/4//H+/Bg/8BwP7//w8AAAAAwP8fAAAAj9///////////////88/A+D///////8DB8TPB/4AAP///wAAAAAA8P//AwDjf77/////////////////DwD////////////vh/kPwP//BwAAAAAA/P//H/P//5//////////////////34H8////////////Afw/gP//AQAQAAAA/v8fH////+///////////////////vD///////////9fAPwYgP8PAOA/AAAA/+N/8P//////////////////////QID4///////////Pw/0DAP8HAMAfAACA//F//v////////////////////8/AAP4///////////BBPAHAP4HAAAAAADg//z///////////////////////9/AID///////////8AQ4ABAPwBAAAAAAD8P/7///////////////////////9fAMD//////////z8AwA8AAPgBAAAAAAD+H/7/////////////////////Of8BAID///z//////z8AwD8AAMABAAAAAAD+P/z///////////////////9/wH8AAAD8MwD//////x8AwH8MAAAAAAAAAAD+P2D///////////////////95cAAAAACAAwD8/////38AwP8eAAAAAAAAgAGcH/D//////////////////wEAOAAAAADADgDA/////38AgP8/AAAAAAAAwANAH/T//////////////////wAAfgAAAAAwAAAA//////8PgP8/AAAAAAAAwAFwD/7/////////////////PwAAfwAAAAAGAAAA//////8/wP//AAAAAAAAwAOwA/7/////////////////DwCAPwAAAIAAAAAA/v//////8///BwAAAAAAOAcgcP//////////////////HwAAHwAAAAAAAACA+P//////4///DwAAAAAAOA74/////////////////////wUADwAAAAAAAAAA8P//////4///DwAAAAAAGD///////////////////////wUAAwAAAAAAAAAA8P//////7///FwAAAAAAAB///////////////////////wUAAgAAAAAAAAAA0P//////////DAAAAAAAgOH//////////////////////w0AAAAAAAAAAAAAYP////////8xLAAAAAAAAPz//////////////////////wwAAAAAAAAAAAAAAP7//////38HfgAAAAAAgP///////////////////////wQAAAAAAAAAAAAAAP3///////8HUAAAAAAAAP7/////////////////////fwQAAAAAAAAAAAAAAP////////+XAAAAAAAAAPz///93/D/+////////////PwwAAAAAAAAAAAAAAP////////9/AAAAAAAAAPj//f9j/g/+////////////HwAAAAAAAAAAAAAAAP////////8MAAAAAAAAAPj/+P8B/Mf/////////////DwQAAAAAAAAAAAAAAP///////z8AAAAAAAAAcPzH8/8A8I//////////////Bx4AAAAAAAAAAAAAAP///////x8AAAAAAAAA+H+Aw/8AwA/+//////////9/AA8AAAAAAAAAAAAAAP///////x8AAAAAAAAA+D8Aj//w4R/8//////////8/AAAAAAAAAAAAAAAAAP///////wMAAAAAAAAA+B8wuE/+/z/+/////////98fAAMAAAAAAAAAAAAAAP///////wMAAAAAAAAA+A8wEMf//x/+/////////0cOAAMAAAAAAAAAAAAAAP7//////wEAAAAAAAAA+A8AAM7//x/8/////////wMOAAEAAAAAAAAAAAAAAP7//////wAAAAAAAAAA+AcABob//z/8/////////zccwAEAAAAAAAAAAAAAAPz//////wAAAAAAAAAAQOB/AAQ2/////////////x8c8AEAAAAAAAAAAAAAAPj//////wAAAAAAAAAAQPx/AAAA/////////////w8Y/gEAAAAAAAAAAAAAAPD/////fwAAAAAAAAAA4P8/AAAA/////////////w+EGwAAAAAAAAAAAAAAAMD/////HwAAAAAAAAAA8P9/AACA/////////////x/AAwAAAAAAAAAAAAAAAID/////DwAAAAAAAAAA+P//BwaA/////////////x/AAAAAAAAAAAAAAAAAAID9////BwAAAAAAAAAA/P//D3+E/////////////z9AAAAAAAAAAAAAAAAAAAD5////BwAAAAAAAAAA/P//f////////////////x8AAAAAAAAAAAAAAAAAAADy/x8GBgAAAAAAAAAA/P/////v/8///////////z8AAAAAAAAAAAAAAAAAAAD0/w8ABgAAAAAAAAAA/v////+//4///////////z8AAAAAAAAAAAAAAAAAAADu/wcADgAAAAAAAACA//////8f/x/+/////////x8AAAAAAAAAAAAAAAAAAACI/wcALAAAAAAAAADA//////8//z/g/////////w8AAAAAAAAAAAAAAAAAAACQ/wcACAAAAAAAAADg//////9//r+A/////////wcAAAAAAAAAAAAAAAAAAAAQ/wMAAAAAAAAAAADg//////9//n8cgP///////ycAAAAAAAAAAAAAAAAAAAAA/gMAAAAAAAAAAADw////////+P9/AP///////xEAAAAAAAAAAAAAAAAAAAAA/AMAHQAAAAAAAADw////////+P//APz/f///fxAAAAAAAAAAAAAAAAAAAAAA+AcAYAAAAAAAAAD4////////+f9/APz/B///BgAAAAAAAAAAAAAAAAAAAAAA/AccgAEAAAAAAADw////////8f9/AOD/B/5/AAAAAAAAAAAAAAAAAQAAAAAA+A8eADgAAAAAAADw////////4f8/AOD/Afw/BgAAAAAAAAAAAAAAAAAAAAAA8J8PAPwCAAAAAADw////////4/8fAOD/APw/AgAAAAAAAAAAAAAAAAAAAAAAgP8PAAAAAAAAAADw////////x/8HAOB/APx/ADAAAAAAAAAAAAAAAAAAAAAAAP4PAAAAAAAAAAD4////////h/8BAOA/APz/ADAAAAAAAAAAAAAAAAAAAAAAAID/AAAAAAAAAAD4////////j/8AAMAPAMD/ATAAAAAAAAAAAAAAAAAAAAAAAAD/AQAAAAAAAAD4////////nx8AAMAPAMD/ATAAAAAAAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAD4////////vwcAAIAPAMD/AcAAAAAAAAAAAAAAAAAAAAAAAADgAQAAAAAAAAD4////////fwAAAIAPAMD8AQABAAAAAAAAAAAAAAAAAAAAAADAAAgAAAAAAADw////////f2AAAAAPAID4AUACAAAAAAAAAAAAAAAAAAAAAADAAe9TAAAAAADg/////////34AAAAPAEBwAAgAAAAAAAAAAAAAAAAAAAAAAAAAE+9/AAAAAADA/////////38AAAAXAEAgAAQCAAAAAAAAAAAAAAAAAAAAAAAAz///AAAAAACA/////////z8AAAASAMAAAIACAAAAAAAAAAAAAAAAAAAAAAAAyP//AQAAAACA/////////z8AAAAwAIAAAEAHAAAAAAAAAAAAAAAAAAAAAAAAgP//AwAAAAAA/v///////x8AAAAwAAADAAMBAAAAAAAAAAAAAAAAAAAAAAAAwP//fwAAAAAA/A/+/////x8AAAAAAAAHAAcAAAAAAAAAAAAAAAAAAAAAAAAAgP///wAAAAAAEAD8/////w8AAAAAADAGwAcAAAAAAAAAAAAAAAAAAAAAAAAAgP///wEAAAAAAADA/////wcAAAAAAGAG4AEAAAAAAAAAAAAAAAAAAAAAAAAA4P///wEAAAAAAADA/////wMAAAAAAMAM+AMAAAAAAAAAAAAAAAAAAAAAAAAA4P///wMAAAAAAADg/////wEAAAAAAIAL/gMQAAAAAAAAAAAAAAAAAAAAAAAA8P///wMAAAAAAADg////fwAAAAAAAIAH/vMQAAAAAAAAAAAAAAAAAAAAAAAA8P///wcAAAAAAADg////PwAAAAAAAAAP/gMAAQAAAAAAAAAAAAAAAAAAAAAA+P///38AAAAAAADg////PwAAAAAAAAAO/DmAAwAAAAAAAAAAAAAAAAAAAAAA+P///38BAAAAAADA////HwAAAAAAAAA+/DkA8gAAAAAAAAAAAAAAAAAAAAAA8P////8fAAAAAACA////DwAAAAAAAAA8wChE/gcAAAAAAAAAAAAAAAAAAAAA+P////8/AAAAAACA////BwAAAAAAAAA4AEAA8B8AAAAAAAAAAAAAAAAAAAAA+P//////AQAAAAAA////BwAAAAAAAAAwAEAAxD8NAAAAAAAAAAAAAAAAAAAA+P//////AQAAAAAA////BwAAAAAAAADAAQAAxP+AAAAAAAAAAAAAAAAAAAAA8P//////AQAAAAAA/v//BwAAAAAAAACAHwAAwH8ABAAAAAAAAAAAAAAAAAAA4P//////AQAAAAAA/v//BwAAAAAAAAAAQFYEAMcAAAAAAAAAAAAAAAAAAAAA4P//////AAAAAAAA/v//DwAAAAAAAAAAAAgBAIABMAAAAAAAAAAAAAAAAAAAwP//////AAAAAAAA/v//DwAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAgP////9/AAAAAAAA/P//DwAAAAAAAAAAAAAAAQQAAAAAAAAAAAAAAAAAAAAAgP////8/AAAAAAAA/v//HyAAAAAAAAAAAACAHwQAAAAAAAAAAAAAAAAAAAAAAP////8fAAAAAAAA/v//HyAAAAAAAAAAAADADwwAAAAAAAAAAAAAAAAAAAAAAP////8fAAAAAAAA////HzAAAAAAAAAAAADsDxwAAAAAAAAAAAAAAAAAAAAAAP7///8fAAAAAAAA////DzgAAAAAAAAAAAD/DxwAAAAAAAAAAAAAAAAAAAAAAPj///8fAAAAAAAA////Dz8AAAAAAAAAAAD/Pz4AAAiAAAAAAAAAAAAAAAAAAOD///8fAAAAAAAA////Ax8AAAAAAAAAAMD//z4AAABAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA////AB8AAAAAAAAAAMD//z8AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v9/AB8AAAAAAAAAAOD//38AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v9/AB8AAAAAAAAAAPz///8BAAEAAAAAAAAAAAAAAAAAAMD///8HAAAAAAAA/P9/gA8AAAAAAAAAgP////8BAAIAAAAAAAAAAAAAAAAAAMD///8DAAAAAAAA/P//gA8AAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAMD//38AAAAAAAAA/P9/AA8AAAAAAAAAwP////8HAAAAAAAAAAAAAAAAAAAAAOD//x8AAAAAAAAA+P9/AAcAAAAAAAAA4P////8PAAAAAAAAAAAAAAAAAAAAAOD//w8AAAAAAAAA+P8fAAIAAAAAAAAAwP////8fAAAAAAAAAAAAAAAAAAAAAOD//wcAAAAAAAAA+P8fAAAAAAAAAAAA4P////8fAAAAAAAAAAAAAAAAAAAAAOD//wcAAAAAAAAA+P8fAAAAAAAAAAAAwP////8fAAAAAAAAAAAAAAAAAAAAAOD//wcAAAAAAAAA8P8PAAAAAAAAAAAAgP////8/AAAAAAAAAAAAAAAAAAAAAOD//wMAAAAAAAAA4P8HAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wMAAAAAAAAA4P8HAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wEAAAAAAAAAwP8DAAAAAAAAAAAAAP////8fAAAAAAAAAAAAAAAAAAAAAOD//wAAAAAAAAAAwP8BAAAAAAAAAAAAAP8D/P8PAAAAAAAAAAAAAAAAAAAAAPD/fwAAAAAAAAAAwH8AAAAAAAAAAAAAgP8A2P8HAAAAAAAAAAAAAAAAAAAAAPD/OwAAAAAAAAAAgAEAAAAAAAAAAAAAAAcA6P8HAAAAAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP8DAAACAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAEAAAAAAAAAAAAAAAAAPz/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAIAAAAAAAAAAAAAAAAAPj/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGgAAAA4AAAAAAAAAAAAAAAAAPg/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAPw/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAALAAAAAAAAAAAAAAAAAPwfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAIADAAAAAAAAAAAAAAAAAPgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAMABAAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAAAP4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAP4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAP4DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAIAfAAAAAAAeeADADwAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAPD/AADA/////////z8AAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAgP///wH4//////////8DAAAAAAAAAAAAAAAAAAAAADAfAAAAAAAAAAAAAADw8////wP+////////////AwAAAAAAAAAAAAAAAAAAAHA/AAAAAAAAAAA8//P//////+D/////////////HwAAAAAAAAAAAAAAAAAAAP5+AAAAAAAA5v////////////D//////////////38AAAAAAAAAAAAAAAAAAAB+AAAAAACA/////////////////////////////38AAAAAAAAAYAYA4ON/OPh/AAAAAADw/////////////////////////////x8AAAAAAADwv/EXgP////8fAAAAAADw/////////////////////////////wMAAAAAAPz///////////8HAAAAAAD+/////////////////////////////wAAAAAAAPz//////////z8AAAAAAP///////////////////////////////wAAAADA/////////////wEAAAAA8P///////////////////////////////wAAAACH////////////PwAAAPgA/////////////////////////////////wcAAAAcgP//////////fwAAAP4BwP//////////////////////////////HwAAAAAAAP7//////////wf8wD8AwP//////////////////////////////DwAAAAAA/v////////////8HAAD4////////////////////////////////HwAAAAAA+P//////////////4f///////////////////////////////////wAAAAAA/P///////////////////////////////////////////////////x8A3x8AAP7///////////////////////////////////////////////////8/////f///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////';
const TZ_COORDS = {"Africa/Abidjan":[5.3,-4.0],"Africa/Accra":[5.5,-0.2],"Africa/Addis_Ababa":[9.0,38.7],"Africa/Algiers":[36.8,3.0],"Africa/Asmara":[15.3,38.9],"Africa/Asmera":[15.3,38.9],"Africa/Bamako":[12.7,-8.0],"Africa/Bangui":[4.4,18.6],"Africa/Banjul":[13.5,-16.6],"Africa/Bissau":[11.8,-15.6],"Africa/Blantyre":[-15.8,35.0],"Africa/Brazzaville":[-4.3,15.3],"Africa/Bujumbura":[-3.4,29.4],"Africa/Cairo":[30.1,31.2],"Africa/Casablanca":[33.6,-7.6],"Africa/Ceuta":[35.9,-5.3],"Africa/Conakry":[9.5,-13.7],"Africa/Dakar":[14.7,-17.4],"Africa/Dar_es_Salaam":[-6.8,39.3],"Africa/Djibouti":[11.6,43.1],"Africa/Douala":[4.0,9.7],"Africa/El_Aaiun":[27.1,-13.2],"Africa/Freetown":[8.5,-13.2],"Africa/Gaborone":[-24.6,25.9],"Africa/Harare":[-17.8,31.1],"Africa/Johannesburg":[-26.2,28.0],"Africa/Juba":[4.8,31.6],"Africa/Kampala":[0.3,32.4],"Africa/Khartoum":[15.6,32.5],"Africa/Kigali":[-1.9,30.1],"Africa/Kinshasa":[-4.3,15.3],"Africa/Lagos":[6.5,3.4],"Africa/Libreville":[0.4,9.4],"Africa/Lome":[6.1,1.2],"Africa/Luanda":[-8.8,13.2],"Africa/Lubumbashi":[-11.7,27.5],"Africa/Lusaka":[-15.4,28.3],"Africa/Malabo":[3.8,8.8],"Africa/Maputo":[-26.0,32.6],"Africa/Maseru":[-29.5,27.5],"Africa/Mbabane":[-26.3,31.1],"Africa/Mogadishu":[2.1,45.4],"Africa/Monrovia":[6.3,-10.8],"Africa/Nairobi":[-1.3,36.8],"Africa/Ndjamena":[12.1,15.1],"Africa/Niamey":[13.5,2.1],"Africa/Nouakchott":[18.1,-15.9],"Africa/Ouagadougou":[12.4,-1.5],"Africa/Porto-Novo":[6.5,2.6],"Africa/Sao_Tome":[0.3,6.7],"Africa/Timbuktu":[12.7,-8.0],"Africa/Tripoli":[32.9,13.2],"Africa/Tunis":[36.8,10.2],"Africa/Windhoek":[-22.6,17.1],"America/Adak":[51.9,-176.7],"America/Anchorage":[61.2,-149.9],"America/Anguilla":[18.2,-63.1],"America/Antigua":[17.1,-61.8],"America/Araguaina":[-7.2,-48.2],"America/Argentina/Buenos_Aires":[-34.6,-58.5],"America/Argentina/Catamarca":[-28.5,-65.8],"America/Argentina/ComodRivadavia":[-28.5,-65.8],"America/Argentina/Cordoba":[-31.4,-64.2],"America/Argentina/Jujuy":[-24.2,-65.3],"America/Argentina/La_Rioja":[-29.4,-66.8],"America/Argentina/Mendoza":[-32.9,-68.8],"America/Argentina/Rio_Gallegos":[-51.6,-69.2],"America/Argentina/Salta":[-24.8,-65.4],"America/Argentina/San_Juan":[-31.5,-68.5],"America/Argentina/San_Luis":[-33.3,-66.3],"America/Argentina/Tucuman":[-26.8,-65.2],"America/Argentina/Ushuaia":[-54.8,-68.3],"America/Aruba":[12.5,-70.0],"America/Asuncion":[-25.3,-57.7],"America/Atikokan":[48.8,-91.6],"America/Atka":[51.9,-176.7],"America/Bahia":[-13.0,-38.5],"America/Bahia_Banderas":[20.8,-105.2],"America/Barbados":[13.1,-59.6],"America/Belem":[-1.4,-48.5],"America/Belize":[17.5,-88.2],"America/Blanc-Sablon":[51.4,-57.1],"America/Boa_Vista":[2.8,-60.7],"America/Bogota":[4.6,-74.1],"America/Boise":[43.6,-116.2],"America/Buenos_Aires":[-34.6,-58.5],"America/Cambridge_Bay":[69.1,-105.1],"America/Campo_Grande":[-20.4,-54.6],"America/Cancun":[21.1,-86.8],"America/Caracas":[10.5,-66.9],"America/Catamarca":[-28.5,-65.8],"America/Cayenne":[4.9,-52.3],"America/Cayman":[19.3,-81.4],"America/Chicago":[41.9,-87.7],"America/Chihuahua":[28.6,-106.1],"America/Ciudad_Juarez":[31.7,-106.5],"America/Coral_Harbour":[48.8,-91.6],"America/Cordoba":[-31.4,-64.2],"America/Costa_Rica":[9.9,-84.1],"America/Coyhaique":[-45.6,-72.1],"America/Creston":[49.1,-116.5],"America/Cuiaba":[-15.6,-56.1],"America/Curacao":[12.2,-69.0],"America/Danmarkshavn":[76.8,-18.7],"America/Dawson":[64.1,-139.4],"America/Dawson_Creek":[55.8,-120.2],"America/Denver":[39.7,-105.0],"America/Detroit":[42.3,-83.0],"America/Dominica":[15.3,-61.4],"America/Edmonton":[53.5,-113.5],"America/Eirunepe":[-6.7,-69.9],"America/El_Salvador":[13.7,-89.2],"America/Ensenada":[32.5,-117.0],"America/Fort_Nelson":[58.8,-122.7],"America/Fort_Wayne":[39.8,-86.2],"America/Fortaleza":[-3.7,-38.5],"America/Glace_Bay":[46.2,-60.0],"America/Godthab":[64.2,-51.7],"America/Goose_Bay":[53.3,-60.4],"America/Grand_Turk":[21.5,-71.1],"America/Grenada":[12.1,-61.8],"America/Guadeloupe":[16.2,-61.5],"America/Guatemala":[14.6,-90.5],"America/Guayaquil":[-2.2,-79.8],"America/Guyana":[6.8,-58.2],"America/Halifax":[44.6,-63.6],"America/Havana":[23.1,-82.4],"America/Hermosillo":[29.1,-111.0],"America/Indiana/Indianapolis":[39.8,-86.2],"America/Indiana/Knox":[41.3,-86.6],"America/Indiana/Marengo":[38.4,-86.3],"America/Indiana/Petersburg":[38.5,-87.3],"America/Indiana/Tell_City":[38.0,-86.8],"America/Indiana/Vevay":[38.7,-85.1],"America/Indiana/Vincennes":[38.7,-87.5],"America/Indiana/Winamac":[41.1,-86.6],"America/Indianapolis":[39.8,-86.2],"America/Inuvik":[68.3,-133.7],"America/Iqaluit":[63.7,-68.5],"America/Jamaica":[18.0,-76.8],"America/Jujuy":[-24.2,-65.3],"America/Juneau":[58.3,-134.4],"America/Kentucky/Louisville":[38.3,-85.8],"America/Kentucky/Monticello":[36.8,-84.8],"America/Knox_IN":[41.3,-86.6],"America/Kralendijk":[12.2,-68.3],"America/La_Paz":[-16.5,-68.2],"America/Lima":[-12.1,-77.0],"America/Los_Angeles":[34.1,-118.2],"America/Louisville":[38.3,-85.8],"America/Lower_Princes":[18.1,-63.0],"America/Maceio":[-9.7,-35.7],"America/Managua":[12.2,-86.3],"America/Manaus":[-3.1,-60.0],"America/Marigot":[18.1,-63.1],"America/Martinique":[14.6,-61.1],"America/Matamoros":[25.8,-97.5],"America/Mazatlan":[23.2,-106.4],"America/Mendoza":[-32.9,-68.8],"America/Menominee":[45.1,-87.6],"America/Merida":[21.0,-89.6],"America/Metlakatla":[55.1,-131.6],"America/Mexico_City":[19.4,-99.2],"America/Miquelon":[47.0,-56.3],"America/Moncton":[46.1,-64.8],"America/Monterrey":[25.7,-100.3],"America/Montevideo":[-34.9,-56.2],"America/Montreal":[43.6,-79.4],"America/Montserrat":[16.7,-62.2],"America/Nassau":[25.1,-77.3],"America/New_York":[40.7,-74.0],"America/Nipigon":[43.6,-79.4],"America/Nome":[64.5,-165.4],"America/Noronha":[-3.9,-32.4],"America/North_Dakota/Beulah":[47.3,-101.8],"America/North_Dakota/Center":[47.1,-101.3],"America/North_Dakota/New_Salem":[46.8,-101.4],"America/Nuuk":[64.2,-51.7],"America/Ojinaga":[29.6,-104.4],"America/Panama":[9.0,-79.5],"America/Pangnirtung":[63.7,-68.5],"America/Paramaribo":[5.8,-55.2],"America/Phoenix":[33.4,-112.1],"America/Port-au-Prince":[18.5,-72.3],"America/Port_of_Spain":[10.7,-61.5],"America/Porto_Acre":[-10.0,-67.8],"America/Porto_Velho":[-8.8,-63.9],"America/Puerto_Rico":[18.5,-66.1],"America/Punta_Arenas":[-53.1,-70.9],"America/Rainy_River":[49.9,-97.2],"America/Rankin_Inlet":[62.8,-92.1],"America/Recife":[-8.1,-34.9],"America/Regina":[50.4,-104.7],"America/Resolute":[74.7,-94.8],"America/Rio_Branco":[-10.0,-67.8],"America/Rosario":[-31.4,-64.2],"America/Santa_Isabel":[32.5,-117.0],"America/Santarem":[-2.4,-54.9],"America/Santiago":[-33.5,-70.7],"America/Santo_Domingo":[18.5,-69.9],"America/Sao_Paulo":[-23.5,-46.6],"America/Scoresbysund":[70.5,-22.0],"America/Shiprock":[39.7,-105.0],"America/Sitka":[57.2,-135.3],"America/St_Barthelemy":[17.9,-62.9],"America/St_Johns":[47.6,-52.7],"America/St_Kitts":[17.3,-62.7],"America/St_Lucia":[14.0,-61.0],"America/St_Thomas":[18.4,-64.9],"America/St_Vincent":[13.2,-61.2],"America/Swift_Current":[50.3,-107.8],"America/Tegucigalpa":[14.1,-87.2],"America/Thule":[76.6,-68.8],"America/Thunder_Bay":[43.6,-79.4],"America/Tijuana":[32.5,-117.0],"America/Toronto":[43.6,-79.4],"America/Tortola":[18.4,-64.6],"America/Vancouver":[49.3,-123.1],"America/Virgin":[18.4,-64.9],"America/Whitehorse":[60.7,-135.1],"America/Winnipeg":[49.9,-97.2],"America/Yakutat":[59.5,-139.7],"America/Yellowknife":[53.5,-113.5],"Antarctica/Casey":[-66.3,110.5],"Antarctica/Davis":[-68.6,78.0],"Antarctica/DumontDUrville":[-66.7,140.0],"Antarctica/Macquarie":[-54.5,158.9],"Antarctica/Mawson":[-67.6,62.9],"Antarctica/McMurdo":[-77.8,166.6],"Antarctica/Palmer":[-64.8,-64.1],"Antarctica/Rothera":[-67.6,-68.1],"Antarctica/South_Pole":[-77.8,166.6],"Antarctica/Syowa":[-69.0,39.6],"Antarctica/Troll":[-72.0,2.5],"Antarctica/Vostok":[-78.4,106.9],"Arctic/Longyearbyen":[78.0,16.0],"Asia/Aden":[12.8,45.2],"Asia/Almaty":[43.2,77.0],"Asia/Amman":[31.9,35.9],"Asia/Anadyr":[64.8,177.5],"Asia/Aqtau":[44.5,50.3],"Asia/Aqtobe":[50.3,57.2],"Asia/Ashgabat":[38.0,58.4],"Asia/Ashkhabad":[38.0,58.4],"Asia/Atyrau":[47.1,51.9],"Asia/Baghdad":[33.4,44.4],"Asia/Bahrain":[26.4,50.6],"Asia/Baku":[40.4,49.9],"Asia/Bangkok":[13.8,100.5],"Asia/Barnaul":[53.4,83.8],"Asia/Beirut":[33.9,35.5],"Asia/Bishkek":[42.9,74.6],"Asia/Brunei":[4.9,114.9],"Asia/Calcutta":[22.5,88.4],"Asia/Chita":[52.0,113.5],"Asia/Choibalsan":[47.9,106.9],"Asia/Chongqing":[31.2,121.5],"Asia/Chungking":[31.2,121.5],"Asia/Colombo":[6.9,79.8],"Asia/Dacca":[23.7,90.4],"Asia/Damascus":[33.5,36.3],"Asia/Dhaka":[23.7,90.4],"Asia/Dili":[-8.6,125.6],"Asia/Dubai":[25.3,55.3],"Asia/Dushanbe":[38.6,68.8],"Asia/Famagusta":[35.1,34.0],"Asia/Gaza":[31.5,34.5],"Asia/Harbin":[31.2,121.5],"Asia/Hebron":[31.5,35.1],"Asia/Ho_Chi_Minh":[10.8,106.7],"Asia/Hong_Kong":[22.3,114.2],"Asia/Hovd":[48.0,91.7],"Asia/Irkutsk":[52.3,104.3],"Asia/Istanbul":[41.0,29.0],"Asia/Jakarta":[-6.2,106.8],"Asia/Jayapura":[-2.5,140.7],"Asia/Jerusalem":[31.8,35.2],"Asia/Kabul":[34.5,69.2],"Asia/Kamchatka":[53.0,158.7],"Asia/Karachi":[24.9,67.0],"Asia/Kashgar":[43.8,87.6],"Asia/Kathmandu":[27.7,85.3],"Asia/Katmandu":[27.7,85.3],"Asia/Khandyga":[62.7,135.6],"Asia/Kolkata":[22.5,88.4],"Asia/Krasnoyarsk":[56.0,92.8],"Asia/Kuala_Lumpur":[3.2,101.7],"Asia/Kuching":[1.6,110.3],"Asia/Kuwait":[29.3,48.0],"Asia/Macao":[22.2,113.5],"Asia/Macau":[22.2,113.5],"Asia/Magadan":[59.6,150.8],"Asia/Makassar":[-5.1,119.4],"Asia/Manila":[14.6,121.0],"Asia/Muscat":[23.6,58.6],"Asia/Nicosia":[35.2,33.4],"Asia/Novokuznetsk":[53.8,87.1],"Asia/Novosibirsk":[55.0,82.9],"Asia/Omsk":[55.0,73.4],"Asia/Oral":[51.2,51.4],"Asia/Phnom_Penh":[11.6,104.9],"Asia/Pontianak":[-0.0,109.3],"Asia/Pyongyang":[39.0,125.8],"Asia/Qatar":[25.3,51.5],"Asia/Qostanay":[53.2,63.6],"Asia/Qyzylorda":[44.8,65.5],"Asia/Rangoon":[16.8,96.2],"Asia/Riyadh":[24.6,46.7],"Asia/Saigon":[10.8,106.7],"Asia/Sakhalin":[47.0,142.7],"Asia/Samarkand":[39.7,66.8],"Asia/Seoul":[37.5,127.0],"Asia/Shanghai":[31.2,121.5],"Asia/Singapore":[1.3,103.8],"Asia/Srednekolymsk":[67.5,153.7],"Asia/Taipei":[25.1,121.5],"Asia/Tashkent":[41.3,69.3],"Asia/Tbilisi":[41.7,44.8],"Asia/Tehran":[35.7,51.4],"Asia/Tel_Aviv":[31.8,35.2],"Asia/Thimbu":[27.5,89.7],"Asia/Thimphu":[27.5,89.7],"Asia/Tokyo":[35.7,139.7],"Asia/Tomsk":[56.5,85.0],"Asia/Ujung_Pandang":[-5.1,119.4],"Asia/Ulaanbaatar":[47.9,106.9],"Asia/Ulan_Bator":[47.9,106.9],"Asia/Urumqi":[43.8,87.6],"Asia/Ust-Nera":[64.6,143.2],"Asia/Vientiane":[18.0,102.6],"Asia/Vladivostok":[43.2,131.9],"Asia/Yakutsk":[62.0,129.7],"Asia/Yangon":[16.8,96.2],"Asia/Yekaterinburg":[56.9,60.6],"Asia/Yerevan":[40.2,44.5],"Atlantic/Azores":[37.7,-25.7],"Atlantic/Bermuda":[32.3,-64.8],"Atlantic/Canary":[28.1,-15.4],"Atlantic/Cape_Verde":[14.9,-23.5],"Atlantic/Faeroe":[62.0,-6.8],"Atlantic/Faroe":[62.0,-6.8],"Atlantic/Jan_Mayen":[59.9,10.8],"Atlantic/Madeira":[32.6,-16.9],"Atlantic/Reykjavik":[64.2,-21.9],"Atlantic/South_Georgia":[-54.3,-36.5],"Atlantic/St_Helena":[-15.9,-5.7],"Atlantic/Stanley":[-51.7,-57.9],"Australia/ACT":[-33.9,151.2],"Australia/Adelaide":[-34.9,138.6],"Australia/Brisbane":[-27.5,153.0],"Australia/Broken_Hill":[-31.9,141.4],"Australia/Canberra":[-33.9,151.2],"Australia/Currie":[-42.9,147.3],"Australia/Darwin":[-12.5,130.8],"Australia/Eucla":[-31.7,128.9],"Australia/Hobart":[-42.9,147.3],"Australia/LHI":[-31.6,159.1],"Australia/Lindeman":[-20.3,149.0],"Australia/Lord_Howe":[-31.6,159.1],"Australia/Melbourne":[-37.8,145.0],"Australia/NSW":[-33.9,151.2],"Australia/North":[-12.5,130.8],"Australia/Perth":[-31.9,115.8],"Australia/Queensland":[-27.5,153.0],"Australia/South":[-34.9,138.6],"Australia/Sydney":[-33.9,151.2],"Australia/Tasmania":[-42.9,147.3],"Australia/Victoria":[-37.8,145.0],"Australia/West":[-31.9,115.8],"Australia/Yancowinna":[-31.9,141.4],"Brazil/Acre":[-10.0,-67.8],"Brazil/DeNoronha":[-3.9,-32.4],"Brazil/East":[-23.5,-46.6],"Brazil/West":[-3.1,-60.0],"Canada/Atlantic":[44.6,-63.6],"Canada/Central":[49.9,-97.2],"Canada/Eastern":[43.6,-79.4],"Canada/Mountain":[53.5,-113.5],"Canada/Newfoundland":[47.6,-52.7],"Canada/Pacific":[49.3,-123.1],"Canada/Saskatchewan":[50.4,-104.7],"Canada/Yukon":[60.7,-135.1],"Chile/Continental":[-33.5,-70.7],"Chile/EasterIsland":[-27.1,-109.4],"Cuba":[23.1,-82.4],"Egypt":[30.1,31.2],"Eire":[53.3,-6.2],"Etc/UTC":[51.5,-0.1],"Europe/Amsterdam":[52.4,4.9],"Europe/Andorra":[42.5,1.5],"Europe/Astrakhan":[46.4,48.0],"Europe/Athens":[38.0,23.7],"Europe/Belfast":[51.5,-0.1],"Europe/Belgrade":[44.8,20.5],"Europe/Berlin":[52.5,13.4],"Europe/Bratislava":[48.1,17.1],"Europe/Brussels":[50.8,4.3],"Europe/Bucharest":[44.4,26.1],"Europe/Budapest":[47.5,19.1],"Europe/Busingen":[47.7,8.7],"Europe/Chisinau":[47.0,28.8],"Europe/Copenhagen":[55.7,12.6],"Europe/Dublin":[53.3,-6.2],"Europe/Gibraltar":[36.1,-5.3],"Europe/Guernsey":[49.5,-2.5],"Europe/Helsinki":[60.2,25.0],"Europe/Isle_of_Man":[54.1,-4.5],"Europe/Istanbul":[41.0,29.0],"Europe/Jersey":[49.2,-2.1],"Europe/Kaliningrad":[54.7,20.5],"Europe/Kiev":[50.4,30.5],"Europe/Kirov":[58.6,49.6],"Europe/Kyiv":[50.4,30.5],"Europe/Lisbon":[38.7,-9.1],"Europe/Ljubljana":[46.0,14.5],"Europe/London":[51.5,-0.1],"Europe/Luxembourg":[49.6,6.2],"Europe/Madrid":[40.4,-3.7],"Europe/Malta":[35.9,14.5],"Europe/Mariehamn":[60.1,19.9],"Europe/Minsk":[53.9,27.6],"Europe/Monaco":[43.7,7.4],"Europe/Moscow":[55.8,37.6],"Europe/Nicosia":[35.2,33.4],"Europe/Oslo":[59.9,10.8],"Europe/Paris":[48.9,2.3],"Europe/Podgorica":[42.4,19.3],"Europe/Prague":[50.1,14.4],"Europe/Riga":[57.0,24.1],"Europe/Rome":[41.9,12.5],"Europe/Samara":[53.2,50.1],"Europe/San_Marino":[43.9,12.5],"Europe/Sarajevo":[43.9,18.4],"Europe/Saratov":[51.6,46.0],"Europe/Simferopol":[45.0,34.1],"Europe/Skopje":[42.0,21.4],"Europe/Sofia":[42.7,23.3],"Europe/Stockholm":[59.3,18.1],"Europe/Tallinn":[59.4,24.8],"Europe/Tirane":[41.3,19.8],"Europe/Tiraspol":[47.0,28.8],"Europe/Ulyanovsk":[54.3,48.4],"Europe/Uzhgorod":[50.4,30.5],"Europe/Vaduz":[47.1,9.5],"Europe/Vatican":[41.9,12.5],"Europe/Vienna":[48.2,16.3],"Europe/Vilnius":[54.7,25.3],"Europe/Volgograd":[48.7,44.4],"Europe/Warsaw":[52.2,21.0],"Europe/Zagreb":[45.8,16.0],"Europe/Zaporozhye":[50.4,30.5],"Europe/Zurich":[47.4,8.5],"GB":[51.5,-0.1],"GB-Eire":[51.5,-0.1],"GMT":[51.5,-0.1],"Hongkong":[22.3,114.2],"Iceland":[64.2,-21.9],"Indian/Antananarivo":[-18.9,47.5],"Indian/Chagos":[-7.3,72.4],"Indian/Christmas":[-10.4,105.7],"Indian/Cocos":[-12.2,96.9],"Indian/Comoro":[-11.7,43.3],"Indian/Kerguelen":[-49.4,70.2],"Indian/Mahe":[-4.7,55.5],"Indian/Maldives":[4.2,73.5],"Indian/Mauritius":[-20.2,57.5],"Indian/Mayotte":[-12.8,45.2],"Indian/Reunion":[-20.9,55.5],"Iran":[35.7,51.4],"Israel":[31.8,35.2],"Jamaica":[18.0,-76.8],"Japan":[35.7,139.7],"Kwajalein":[9.1,167.3],"Libya":[32.9,13.2],"Mexico/BajaNorte":[32.5,-117.0],"Mexico/BajaSur":[23.2,-106.4],"Mexico/General":[19.4,-99.2],"NZ":[-36.9,174.8],"NZ-CHAT":[-44.0,-176.6],"Navajo":[39.7,-105.0],"PRC":[31.2,121.5],"Pacific/Apia":[-13.8,-171.7],"Pacific/Auckland":[-36.9,174.8],"Pacific/Bougainville":[-6.2,155.6],"Pacific/Chatham":[-44.0,-176.6],"Pacific/Chuuk":[7.4,151.8],"Pacific/Easter":[-27.1,-109.4],"Pacific/Efate":[-17.7,168.4],"Pacific/Enderbury":[-2.8,-171.7],"Pacific/Fakaofo":[-9.4,-171.2],"Pacific/Fiji":[-18.1,178.4],"Pacific/Funafuti":[-8.5,179.2],"Pacific/Galapagos":[-0.9,-89.6],"Pacific/Gambier":[-23.1,-134.9],"Pacific/Guadalcanal":[-9.5,160.2],"Pacific/Guam":[13.5,144.8],"Pacific/Honolulu":[21.3,-157.9],"Pacific/Johnston":[21.3,-157.9],"Pacific/Kanton":[-2.8,-171.7],"Pacific/Kiritimati":[1.9,-157.3],"Pacific/Kosrae":[5.3,163.0],"Pacific/Kwajalein":[9.1,167.3],"Pacific/Majuro":[7.2,171.2],"Pacific/Marquesas":[-9.0,-139.5],"Pacific/Midway":[28.2,-177.4],"Pacific/Nauru":[-0.5,166.9],"Pacific/Niue":[-19.0,-169.9],"Pacific/Norfolk":[-29.1,168.0],"Pacific/Noumea":[-22.3,166.4],"Pacific/Pago_Pago":[-14.3,-170.7],"Pacific/Palau":[7.3,134.5],"Pacific/Pitcairn":[-25.1,-130.1],"Pacific/Pohnpei":[7.0,158.2],"Pacific/Ponape":[7.0,158.2],"Pacific/Port_Moresby":[-9.5,147.2],"Pacific/Rarotonga":[-21.2,-159.8],"Pacific/Saipan":[15.2,145.8],"Pacific/Samoa":[-14.3,-170.7],"Pacific/Tahiti":[-17.5,-149.6],"Pacific/Tarawa":[1.4,173.0],"Pacific/Tongatapu":[-21.1,-175.2],"Pacific/Truk":[7.4,151.8],"Pacific/Wake":[19.3,166.6],"Pacific/Wallis":[-13.3,-176.2],"Pacific/Yap":[7.4,151.8],"Poland":[52.2,21.0],"Portugal":[38.7,-9.1],"ROC":[25.1,121.5],"ROK":[37.5,127.0],"Singapore":[1.3,103.8],"Turkey":[41.0,29.0],"US/Alaska":[61.2,-149.9],"US/Aleutian":[51.9,-176.7],"US/Arizona":[33.4,-112.1],"US/Central":[41.9,-87.7],"US/East-Indiana":[39.8,-86.2],"US/Eastern":[40.7,-74.0],"US/Hawaii":[21.3,-157.9],"US/Indiana-Starke":[41.3,-86.6],"US/Michigan":[42.3,-83.0],"US/Mountain":[39.7,-105.0],"US/Pacific":[34.1,-118.2],"US/Samoa":[-14.3,-170.7],"UTC":[51.5,-0.1],"W-SU":[55.8,37.6]};

const RAD = Math.PI / 180;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export function sunPoint(date) {
  const d = date.getTime() / 86400000 - 10957.5;
  const L = (280.460 + 0.9856474 * d) % 360;
  const g = ((357.528 + 0.9856003 * d) % 360) * RAD;
  const lam = (L + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * RAD;
  const eps = (23.439 - 0.0000004 * d) * RAD;
  const dec = Math.asin(Math.sin(eps) * Math.sin(lam));
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam));
  const gmst = (((280.46061837 + 360.98564736629 * d) % 360) + 360) % 360 * RAD;
  let lon = ra - gmst;
  lon = Math.atan2(Math.sin(lon), Math.cos(lon));
  return { lat: dec / RAD, latRad: dec, lonRad: lon };
}

export function sunHeight(latDeg, lonDeg, sun) {
  const la = latDeg * RAD, lo = lonDeg * RAD;
  return Math.sin(la) * Math.sin(sun.latRad) + Math.cos(la) * Math.cos(sun.latRad) * Math.cos(lo - sun.lonRad);
}
export const isDay = (latDeg, lonDeg, sun) => sunHeight(latDeg, lonDeg, sun) > 0;

export function coordsOf(tz) {
  const hit = TZ_COORDS[tz];
  if (hit) return { lat: hit[0], lon: hit[1] };
  try {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'longOffset' }).formatToParts(new Date());
    const name = (parts.find(p => p.type === 'timeZoneName') || {}).value || 'GMT';
    const m = name.match(/GMT([+-])(\d{1,2}):?(\d{2})?/);
    if (m) {
      const hours = (Number(m[2]) + Number(m[3] || 0) / 60) * (m[1] === '-' ? -1 : 1);
      return { lat: 25, lon: clamp(hours * 15, -180, 180) };
    }
  } catch (e) { }
  return { lat: 25, lon: 0 };
}

let DOTS = null;
function buildDots() {
  if (DOTS) return DOTS;
  const bin = atob(MASK_B64);
  const bits = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bits[i] = bin.charCodeAt(i);
  const isLand = function(lat, lon) {
    const r = clamp(Math.floor(90 - lat), 0, 179);
    const c = ((Math.floor(lon + 180) % 360) + 360) % 360;
    const i = r * 360 + c;
    return (bits[i >> 3] >> (i & 7)) & 1;
  };
  const sinLat = [], cosLat = [], lon = [], land = [];
  const STEP = 2.8;
  let row = 0;
  for (let lat = -84; lat <= 84; lat += STEP, row++) {
    const lonStep = Math.min(STEP / Math.cos(lat * RAD), 360);
    for (let lo = -180 + (row % 2 ? lonStep / 2 : 0); lo < 180; lo += lonStep) {
      sinLat.push(Math.sin(lat * RAD)); cosLat.push(Math.cos(lat * RAD));
      lon.push(lo * RAD); land.push(isLand(lat, lo));
    }
  }
  DOTS = { n: lon.length, sinLat: Float32Array.from(sinLat), cosLat: Float32Array.from(cosLat), lon: Float32Array.from(lon), land: Uint8Array.from(land) };
  return DOTS;
}

const LEVELS = 8;
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const LAND_NIGHT = [64, 92, 148], LAND_DAY = [236, 244, 255];
const SEA_NIGHT = [27, 40, 70], SEA_DAY = [84, 124, 190];
const landColor = (t) => 'rgb(' + mix(LAND_NIGHT, LAND_DAY, t).join(',') + ')';
const seaColor = (t) => 'rgb(' + mix(SEA_NIGHT, SEA_DAY, t).join(',') + ')';

export function createGlobe(canvas, options) {
  const opts = options || {};
  const ctx = canvas.getContext('2d');
  const dots = buildDots();
  const still = !!opts.still;
  let people = [];
  let pins = [];
  let size = 300, dpr = 1;
  let lat0 = 18 * RAD, lon0 = 0;
  let spinning = true;
  let running = false, visible = true, raf = 0, lastT = 0;
  let drag = null, hoverId = null, selectedId = null;
  let resumeAt = 0, target = null;
  let sunAngle = -Math.PI / 4;
  let zoom = 1;
  let skip = false;
  const MAX_ZOOM = 14;

  const levelOf = (h) => Math.round(clamp((h + 0.12) / 0.34, 0, 1) * (LEVELS - 1));
  const LAND_COL = Array.from({ length: LEVELS }, (_, i) => landColor(i / (LEVELS - 1)));
  const SEA_COL = Array.from({ length: LEVELS }, (_, i) => seaColor(i / (LEVELS - 1)));

  const pictures = new Map();
  function pictureFor(p) {
    if (!p.avatar) return null;
    let e = pictures.get(p.avatar);
    if (!e) {
      const img = new Image();
      e = { img: img, ok: false };
      img.decoding = 'async';
      img.onload = function() { e.ok = true; if (!running) draw(performance.now()); };
      img.src = p.avatar;
      pictures.set(p.avatar, e);
    }
    return e.ok ? e.img : null;
  }

  function setPeople(list) {
    people = list.slice();
    const seen = new Map();
    pins = people.map(function(p) {
      const c = p.loc ? { lat: p.loc.lat, lon: p.loc.lon } : coordsOf(p.tz);
      const key = c.lat + ',' + c.lon;
      const k = seen.get(key) || 0;
      seen.set(key, k + 1);
      const ang = k * 2.4, rad = k ? 2.2 + k * 0.7 : 0;
      return { person: p, lat: c.lat + Math.sin(ang) * rad, lon: c.lon + Math.cos(ang) * rad };
    });
    if (!lastT) {
      const me = pins.find(p => p.person.mine);
      if (me) lon0 = me.lon * RAD;
    }
    draw(performance.now());
  }

  function resize() {
    const w = Math.max(160, Math.min(canvas.parentElement ? canvas.parentElement.clientWidth : 320, 420));
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    size = w;
    canvas.style.width = w + 'px';
    canvas.style.height = w + 'px';
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(w * dpr);
    draw(performance.now());
  }

  function project(latR, lonR, R) {
    const dl = lonR - lon0;
    const cosc = Math.sin(lat0) * Math.sin(latR) + Math.cos(lat0) * Math.cos(latR) * Math.cos(dl);
    return {
      cosc: cosc,
      x: Math.cos(latR) * Math.sin(dl) * R,
      y: (Math.cos(lat0) * Math.sin(latR) - Math.sin(lat0) * Math.cos(latR) * Math.cos(dl)) * R
    };
  }

  function draw(now) {
    const W = size, c = W / 2, R0 = W * 0.33, R = R0 * zoom;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, W);
    const date = new Date();
    const sun = sunPoint(date);
    const sLat = Math.sin(lat0), cLat = Math.cos(lat0);

    const sv = project(sun.latRad, sun.lonRad, 1);
    const sm = Math.hypot(sv.x, sv.y);
    if (sm > 0.04) sunAngle = Math.atan2(-sv.y, sv.x);
    const sd = W * 0.41, sr = W * 0.036, reach = W * 0.5 - sd - 1;
    const sx = c + Math.cos(sunAngle) * sd, sy = c + Math.sin(sunAngle) * sd;
    const beam = ctx.createLinearGradient(sx, sy, c, c);
    beam.addColorStop(0, 'rgba(255, 226, 160, 0.16)');
    beam.addColorStop(0.7, 'rgba(255, 226, 160, 0.03)');
    beam.addColorStop(1, 'rgba(255, 226, 160, 0)');
    ctx.fillStyle = beam;
    const spread = Math.atan2(R0 * 1.02, sd);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(c + Math.cos(sunAngle + Math.PI + spread) * sd, c + Math.sin(sunAngle + Math.PI + spread) * sd);
    ctx.lineTo(c + Math.cos(sunAngle + Math.PI - spread) * sd, c + Math.sin(sunAngle + Math.PI - spread) * sd);
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const corona = ctx.createRadialGradient(sx, sy, sr * 0.5, sx, sy, reach);
    corona.addColorStop(0, 'rgba(255, 236, 190, 0.5)');
    corona.addColorStop(0.3, 'rgba(255, 190, 100, 0.2)');
    corona.addColorStop(0.7, 'rgba(255, 150, 70, 0.06)');
    corona.addColorStop(1, 'rgba(255, 150, 70, 0)');
    ctx.fillStyle = corona;
    ctx.beginPath(); ctx.arc(sx, sy, reach, 0, Math.PI * 2); ctx.fill();

    const rayN = 16, spin = still ? 0 : now * 0.00006;
    for (let i = 0; i < rayN; i++) {
      const a = spin + i * Math.PI * 2 / rayN;
      const len = sr * (i % 2 ? 1.55 : 1.95) + (still ? 0 : Math.sin(now * 0.0011 + i * 1.7) * sr * 0.12);
      const half = i % 2 ? 0.045 : 0.07;
      const r0 = sr * 1.05;
      ctx.fillStyle = i % 2 ? 'rgba(255, 224, 150, 0.2)' : 'rgba(255, 232, 170, 0.34)';
      ctx.beginPath();
      ctx.moveTo(sx + Math.cos(a - half) * r0, sy + Math.sin(a - half) * r0);
      ctx.lineTo(sx + Math.cos(a) * (r0 + len), sy + Math.sin(a) * (r0 + len));
      ctx.lineTo(sx + Math.cos(a + half) * r0, sy + Math.sin(a + half) * r0);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    const disc = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr * 1.18);
    disc.addColorStop(0, '#ffffff');
    disc.addColorStop(0.45, '#fff4c9');
    disc.addColorStop(0.78, '#ffd877');
    disc.addColorStop(0.92, 'rgba(255, 190, 90, 0.85)');
    disc.addColorStop(1, 'rgba(255, 170, 70, 0)');
    ctx.fillStyle = disc;
    ctx.beginPath(); ctx.arc(sx, sy, sr * 1.18, 0, Math.PI * 2); ctx.fill();

    const glow = ctx.createRadialGradient(c, c, R * 0.92, c, c, R * 1.25);
    glow.addColorStop(0, 'rgba(90, 150, 255, 0.35)');
    glow.addColorStop(1, 'rgba(90, 150, 255, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(c, c, R * 1.25, 0, Math.PI * 2); ctx.fill();

    const body = ctx.createRadialGradient(c - R * 0.3, c - R * 0.35, R * 0.1, c, c, R);
    body.addColorStop(0, '#16264a');
    body.addColorStop(1, '#070b16');
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.arc(c, c, R, 0, Math.PI * 2); ctx.fill();

    const landBuckets = Array.from({ length: LEVELS }, () => []);
    const seaBuckets = Array.from({ length: LEVELS }, () => []);
    const sinD = Math.sin(sun.latRad), cosD = Math.cos(sun.latRad);
    for (let i = 0; i < dots.n; i++) {
      const sl = dots.sinLat[i], cl = dots.cosLat[i];
      const dl = dots.lon[i] - lon0;
      const cosc = sLat * sl + cLat * cl * Math.cos(dl);
      if (cosc <= 0.02) continue;
      const x = c + cl * Math.sin(dl) * R;
      if (x < -24 || x > W + 24) continue;
      const y = c - (cLat * sl - sLat * cl * Math.cos(dl)) * R;
      if (y < -24 || y > W + 24) continue;
      const h = sl * sinD + cl * cosD * Math.cos(dots.lon[i] - sun.lonRad);
      (dots.land[i] ? landBuckets : seaBuckets)[levelOf(h)].push(x, y, cosc);
    }
    const u = R0 / 110 * Math.pow(zoom, 0.4);
    for (let l = 0; l < LEVELS; l++) {
      const sea = seaBuckets[l];
      if (sea.length) {
        ctx.fillStyle = SEA_COL[l];
        for (let k = 0; k < sea.length; k += 3) {
          const s = 0.9 * u * (0.5 + 0.5 * sea[k + 2]);
          ctx.fillRect(sea[k] - s / 2, sea[k + 1] - s / 2, s, s);
        }
      }
      const land = landBuckets[l];
      if (land.length) {
        ctx.fillStyle = LAND_COL[l];
        ctx.beginPath();
        for (let k = 0; k < land.length; k += 3) {
          const r = 1.35 * u * (0.55 + 0.45 * land[k + 2]);
          ctx.moveTo(land[k] + r, land[k + 1]);
          ctx.arc(land[k], land[k + 1], r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    }

    const sp = project(sun.latRad, sun.lonRad, R);
    if (sp.cosc > 0) {
      const sg = ctx.createRadialGradient(c + sp.x, c - sp.y, 0, c + sp.x, c - sp.y, R * 0.22);
      sg.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      sg.addColorStop(0.25, 'rgba(180, 215, 255, 0.5)');
      sg.addColorStop(1, 'rgba(120, 180, 255, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.arc(c + sp.x, c - sp.y, R * 0.22, 0, Math.PI * 2); ctx.fill();
    }

    const rim = ctx.createLinearGradient(c - R, c - R, c + R, c + R);
    rim.addColorStop(0, 'rgba(248, 250, 252, 0.9)');
    rim.addColorStop(0.5, 'rgba(120, 135, 160, 0.5)');
    rim.addColorStop(1, 'rgba(223, 228, 235, 0.85)');
    ctx.strokeStyle = rim; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(c, c, R, 0, Math.PI * 2); ctx.stroke();
    const lit = ctx.createLinearGradient(c + Math.cos(sunAngle) * R, c + Math.sin(sunAngle) * R, c - Math.cos(sunAngle) * R, c - Math.sin(sunAngle) * R);
    lit.addColorStop(0, 'rgba(255, 226, 160, 0.85)');
    lit.addColorStop(0.45, 'rgba(255, 226, 160, 0)');
    ctx.strokeStyle = lit; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(c, c, R, sunAngle - 1.1, sunAngle + 1.1); ctx.stroke();

    const pinR = Math.max(6, R0 * 0.056);
    const shown = [];
    pins.forEach(function(pin) {
      const p = project(pin.lat * RAD, pin.lon * RAD, R);
      if (p.cosc < 0.06) return;
      const day = isDay(pin.lat, pin.lon, sun);
      const x = c + p.x, y = c - p.y;
      if (x < -pinR || x > W + pinR || y < -pinR || y > W + pinR) return;
      shown.push({ pin: pin, x: x, y: y, day: day, r: pinR });
    });
    shown.sort((a, b) => (a.pin.person.id === selectedId || a.pin.person.id === hoverId ? 1 : 0) - (b.pin.person.id === selectedId || b.pin.person.id === hoverId ? 1 : 0));
    const pulse = still ? 0 : (now % 2400) / 2400;
    shown.forEach(function(s) {
      const p = s.pin.person;
      if (p.mine) {
        ctx.strokeStyle = 'rgba(31, 99, 224,' + (0.55 * (1 - pulse)).toFixed(3) + ')';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r + 3 + pulse * 12, 0, Math.PI * 2); ctx.stroke();
      }
      if (s.day) {
        const hg = ctx.createRadialGradient(s.x, s.y, s.r * 0.6, s.x, s.y, s.r * 2.2);
        hg.addColorStop(0, 'rgba(190, 220, 255, 0.7)'); hg.addColorStop(1, 'rgba(190, 220, 255, 0)');
        ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 2.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.day ? '#f4f9ff' : '#0d1730'; ctx.fill();
      const pic = pictureFor(p);
      if (pic) {
        ctx.save();
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r - 0.8, 0, Math.PI * 2); ctx.clip();
        const iw = pic.naturalWidth, ih = pic.naturalHeight, side = Math.min(iw, ih);
        ctx.drawImage(pic, (iw - side) / 2, (ih - side) / 2, side, side, s.x - s.r, s.y - s.r, s.r * 2, s.r * 2);
        if (!s.day) { ctx.fillStyle = 'rgba(6, 10, 28, 0.38)'; ctx.fillRect(s.x - s.r, s.y - s.r, s.r * 2, s.r * 2); }
        ctx.restore();
      }
      ctx.lineWidth = p.mine ? 2 : 1.5;
      ctx.strokeStyle = p.mine ? '#1f63e0' : (s.day ? '#cfe3ff' : '#8aa6e6');
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.stroke();
      if (!pic) {
        ctx.fillStyle = s.day ? '#0a0e16' : '#e8f0ff';
        ctx.font = '700 ' + Math.round(s.r * 1.1) + 'px system-ui, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText((p.initial || p.name || '?').charAt(0).toUpperCase(), s.x, s.y + 0.5);
      }
    });
    canvas._shown = shown;

    const focusId = hoverId || selectedId;
    const f = shown.find(s => s.pin.person.id === focusId);
    if (f && opts.label) {
      const text = opts.label(f.pin.person, f.day);
      ctx.font = '600 12px system-ui, sans-serif';
      const w = ctx.measureText(text).width + 18, hgt = 24;
      let lx = clamp(f.x - w / 2, 4, W - w - 4);
      let ly = f.y - f.r - hgt - 8;
      if (ly < 4) ly = f.y + f.r + 8;
      ctx.fillStyle = 'rgba(8, 12, 22, 0.92)';
      ctx.beginPath(); ctx.roundRect(lx, ly, w, hgt, 12); ctx.fill();
      ctx.strokeStyle = 'rgba(160, 190, 240, 0.45)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = '#f2f6ff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(text, lx + w / 2, ly + hgt / 2 + 0.5);
    }
  }

  function frame(t) {
    raf = 0;
    if (!running || !visible || document.hidden) return;
    const dt = Math.min(64, t - (lastT || t));
    lastT = t;
    if (target) {
      const k = clamp((t - target.t0) / target.dur, 0, 1), e = 1 - Math.pow(1 - k, 3);
      lon0 = target.fromLon + target.dLon * e;
      lat0 = target.fromLat + (target.lat - target.fromLat) * e;
      zoom = target.fromZoom * Math.pow(target.zoom / target.fromZoom, e);
      if (k >= 1) { target = null; notifyZoom(); }
    } else if (!still && spinning && !drag && t > resumeAt && zoom < 1.05) {
      lon0 += dt * 0.000042;
    }
    const idle = !target && !drag;
    skip = !skip;
    if (!idle || !skip) draw(t);
    raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && running) { lastT = 0; raf = requestAnimationFrame(frame); } }

  function pinAt(px, py) {
    const shown = canvas._shown || [];
    let best = null, bd = 1e9;
    shown.forEach(function(s) {
      const d = Math.hypot(s.x - px, s.y - py);
      if (d < s.r + 6 && d < bd) { best = s; bd = d; }
    });
    return best;
  }
  const local = (e) => { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * (size / r.width), y: (e.clientY - r.top) * (size / r.height) }; };
  canvas.addEventListener('pointerdown', function(e) {
    const p = local(e);
    drag = { x: p.x, y: p.y, moved: 0 };
    target = null;
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { }
  });
  canvas.addEventListener('pointermove', function(e) {
    const p = local(e);
    if (drag) {
      const dx = p.x - drag.x, dy = p.y - drag.y;
      drag.moved += Math.abs(dx) + Math.abs(dy);
      drag.x = p.x; drag.y = p.y;
      lon0 -= dx / (size * 0.33 * zoom) * 0.9;
      lat0 = clamp(lat0 + dy / (size * 0.33 * zoom) * 0.9, -1.2, 1.2);
      if (!running || still) draw(performance.now());
    } else {
      const hit = pinAt(p.x, p.y);
      const id = hit ? hit.pin.person.id : null;
      if (id !== hoverId) { hoverId = id; canvas.style.cursor = id ? 'pointer' : 'grab'; if (!running || still) draw(performance.now()); }
    }
  });
  canvas.addEventListener('pointerup', function(e) {
    const p = local(e);
    const wasTap = drag && drag.moved < 6;
    drag = null;
    resumeAt = performance.now() + 2500;
    if (wasTap) tapAt(p.x, p.y);
  });
  canvas.addEventListener('pointerleave', function() { if (hoverId) { hoverId = null; if (!running || still) draw(performance.now()); } });
  canvas.style.cursor = 'grab';
  canvas.style.touchAction = 'pan-y';

  function notifyZoom() { if (opts.onZoom) opts.onZoom(zoom); }

  function unproject(px, py) {
    const R = size * 0.33 * zoom, x = (px - size / 2) / R, y = (size / 2 - py) / R;
    const rho = Math.hypot(x, y);
    if (rho > 0.98) return null;
    const cc = Math.asin(rho), sc = Math.sin(cc), cosc = Math.cos(cc);
    if (rho < 1e-6) return { lat: lat0, lon: lon0 };
    const lat = Math.asin(clamp(cosc * Math.sin(lat0) + y * sc * Math.cos(lat0) / rho, -1, 1));
    const lon = lon0 + Math.atan2(x * sc, rho * Math.cos(lat0) * cosc - y * Math.sin(lat0) * sc);
    return { lat: lat, lon: lon };
  }

  function angDist(a, b) {
    const dl = (a.lon - b.lon) * RAD, la = a.lat * RAD, lb = b.lat * RAD;
    return Math.acos(clamp(Math.sin(la) * Math.sin(lb) + Math.cos(la) * Math.cos(lb) * Math.cos(dl), -1, 1));
  }

  function zoomTo(latR, lonR, z, dur) {
    let dLon = lonR - lon0;
    dLon = Math.atan2(Math.sin(dLon), Math.cos(dLon));
    target = { t0: performance.now(), dur: dur || 800, fromLon: lon0, dLon: dLon, fromLat: lat0, lat: clamp(latR, -1.1, 1.1), fromZoom: zoom, zoom: clamp(z, 1, MAX_ZOOM) };
    resumeAt = performance.now() + 9000;
    if (!running || still) {
      lon0 += dLon; lat0 = target.lat; zoom = target.zoom; target = null; notifyZoom(); draw(performance.now());
    } else kick();
  }

  function resetZoom() {
    selectedId = null;
    zoomTo(lat0 * 0.5, lon0, 1, 700);
  }

  function tapAt(px, py) {
    const shown = canvas._shown || [];
    const pinR = Math.max(6, size * 0.33 * 0.056);
    const near = shown.filter(s => Math.hypot(s.x - px, s.y - py) < 58);
    let tight = false;
    for (let i = 0; i < near.length && !tight; i++) {
      for (let j = i + 1; j < near.length; j++) {
        if (Math.hypot(near[i].x - near[j].x, near[i].y - near[j].y) < pinR * 2 + 5) { tight = true; break; }
      }
    }
    if (tight && near.length >= 2) {
      let dmin = 10;
      for (let i = 0; i < near.length; i++) {
        for (let j = i + 1; j < near.length; j++) {
          dmin = Math.min(dmin, angDist(near[i].pin, near[j].pin));
        }
      }
      let vx = 0, vy = 0, vz = 0;
      near.forEach(function(s) {
        const la = s.pin.lat * RAD, lo = s.pin.lon * RAD;
        vx += Math.cos(la) * Math.cos(lo); vy += Math.cos(la) * Math.sin(lo); vz += Math.sin(la);
      });
      const cLat = Math.atan2(vz, Math.hypot(vx, vy)), cLon = Math.atan2(vy, vx);
      const need = (pinR * 3) / Math.max(dmin * size * 0.33, 1e-6);
      selectedId = null;
      zoomTo(cLat, cLon, Math.max(need, zoom * 1.5), 900);
      return;
    }
    const hit = pinAt(px, py);
    if (hit) { focus(hit.pin.person.id, true); return; }
    if (selectedId) { selectedId = null; if (!running || still) draw(performance.now()); }
    const ll = unproject(px, py);
    if (!ll) { if (zoom > 1.02) resetZoom(); return; }
    if (zoom >= MAX_ZOOM - 0.1) return;
    zoomTo(ll.lat, ll.lon, Math.min(MAX_ZOOM, zoom * 2.4), 800);
  }

  function focus(id, fromTap) {
    const pin = pins.find(p => p.person.id === id);
    if (!pin) return;
    selectedId = id;
    const toLon = pin.lon * RAD;
    let dLon = toLon - lon0;
    dLon = Math.atan2(Math.sin(dLon), Math.cos(dLon));
    target = { t0: performance.now(), dur: 750, fromLon: lon0, dLon: dLon, fromLat: lat0, lat: clamp(pin.lat * RAD * (zoom > 1.5 ? 1 : 0.6), -1.1, 1.1), fromZoom: zoom, zoom: zoom };
    resumeAt = performance.now() + 7000;
    if (opts.onSelect && fromTap) opts.onSelect(pin.person);
    if (!running) draw(performance.now()); else kick();
  }

  const io = 'IntersectionObserver' in window ? new IntersectionObserver(function(es) {
    visible = es[0].isIntersecting;
    if (visible) kick();
  }) : null;
  if (io) io.observe(canvas);
  const ro = 'ResizeObserver' in window && canvas.parentElement ? new ResizeObserver(resize) : null;
  if (ro) ro.observe(canvas.parentElement);
  const onVis = () => { if (!document.hidden) kick(); };
  document.addEventListener('visibilitychange', onVis);

  resize();
  return {
    setPeople: setPeople,
    focus: id => focus(id, false),
    resetZoom: resetZoom,
    zoomLevel: () => zoom,
    start() { running = true; kick(); },
    stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; },
    destroy() {
      running = false; if (raf) cancelAnimationFrame(raf);
      if (io) io.disconnect(); if (ro) ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    }
  };
}
