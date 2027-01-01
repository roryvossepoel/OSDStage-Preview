// Windows settings. Only the selections are saved. Generated names and search terms stay local to the editor.
const WindowsSettings=(()=>{
 'use strict';
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const catalog={
 display:[["af-ZA","Afrikaans (South Africa)",["en-US","en-GB"],false],["sq-AL","Albanian (Albania)",["en-US","en-GB"],false],["am-ET","Amharic (Ethiopia)",["en-US","en-GB"],false],["ar-SA","Arabic (Saudi Arabia)",[],true],["hy-AM","Armenian (Armenia)",["en-US","en-GB","ru-RU"],false],["as-IN","Assamese (India)",["en-US","en-GB"],false],["az-Latn-AZ","Azerbaijani (Latin, Azerbaijan)",["en-US","en-GB","ru-RU"],false],["bn-IN","Bangla (India)",["en-US","en-GB"],false],["eu-ES","Basque (Spain)",["es-ES","en-GB","en-US","fr-FR"],true],["be-BY","Belarusian (Belarus)",["ru-RU","en-GB","en-US"],false],["bs-Latn-BA","Bosnian (Latin, Bosnia & Herzegovina)",["en-US","en-GB","hr-HR","sr-Latn-RS"],false],["bg-BG","Bulgarian (Bulgaria)",[],true],["ca-ES","Catalan (Spain)",["es-ES","en-GB","en-US","fr-FR"],true],["chr-Cher-US","Cherokee (Cherokee, United States)",["en-US","en-GB"],false],["zh-CN","Chinese (Simplified, China)",[],true],["zh-TW","Chinese (Traditional, Taiwan)",[],true],["hr-HR","Croatian (Croatia)",[],true],["cs-CZ","Czech (Czechia)",[],true],["da-DK","Danish (Denmark)",[],true],["nl-NL","Dutch (Netherlands)",[],true],["en-GB","English (United Kingdom)",[],true],["en-US","English (United States)",[],true],["et-EE","Estonian (Estonia)",[],true],["fil-PH","Filipino (Philippines)",["en-US","en-GB"],false],["fi-FI","Finnish (Finland)",[],true],["fr-CA","French (Canada)",[],true],["fr-FR","French (France)",[],true],["gl-ES","Galician (Spain)",["es-ES","en-GB","en-US"],true],["ka-GE","Georgian (Georgia)",["en-US","en-GB","ru-RU"],false],["de-DE","German (Germany)",[],true],["el-GR","Greek (Greece)",[],true],["gu-IN","Gujarati (India)",["en-US","en-GB"],false],["he-IL","Hebrew (Israel)",[],true],["hi-IN","Hindi (India)",["en-US","en-GB"],false],["hu-HU","Hungarian (Hungary)",[],true],["is-IS","Icelandic (Iceland)",["en-US","en-GB"],false],["id-ID","Indonesian (Indonesia)",["en-US","en-GB"],true],["ga-IE","Irish (Ireland)",["en-US","en-GB"],false],["it-IT","Italian (Italy)",[],true],["ja-JP","Japanese (Japan)",[],true],["kn-IN","Kannada (India)",["en-US","en-GB"],false],["kk-KZ","Kazakh (Kazakhstan)",["en-US","en-GB","ru-RU"],false],["km-KH","Khmer (Cambodia)",["en-US","en-GB"],false],["kok-IN","Konkani (India)",["en-US","en-GB"],false],["ko-KR","Korean (South Korea)",[],true],["lo-LA","Lao (Laos)",["en-US","en-GB"],false],["lv-LV","Latvian (Latvia)",[],true],["lt-LT","Lithuanian (Lithuania)",[],true],["lb-LU","Luxembourgish (Luxembourg)",["fr-FR","de-DE","en-GB","en-US"],false],["mk-MK","Macedonian (North Macedonia)",["en-US","en-GB"],false],["ms-MY","Malay (Malaysia)",["en-US","en-GB"],false],["ml-IN","Malayalam (India)",["en-US","en-GB"],false],["mt-MT","Maltese (Malta)",["en-US","en-GB"],false],["mr-IN","Marathi (India)",["en-US","en-GB"],false],["mi-NZ","Māori (New Zealand)",["en-US","en-GB"],false],["ne-NP","Nepali (Nepal)",["en-US","en-GB"],false],["nb-NO","Norwegian Bokmål (Norway)",[],true],["nn-NO","Norwegian Nynorsk (Norway)",["nb-NO","en-GB","en-US"],false],["or-IN","Odia (India)",["en-US","en-GB"],false],["fa-IR","Persian (Iran)",["en-US","en-GB"],false],["pl-PL","Polish (Poland)",[],true],["pt-BR","Portuguese (Brazil)",[],true],["pt-PT","Portuguese (Portugal)",[],true],["pa-IN","Punjabi (India)",["en-US","en-GB"],false],["quz-PE","Quechua (Peru)",["es-MX","es-ES","en-GB","en-US"],false],["ro-RO","Romanian (Romania)",[],true],["ru-RU","Russian (Russia)",[],true],["gd-GB","Scottish Gaelic (United Kingdom)",["en-US","en-GB"],false],["sr-Cyrl-BA","Serbian (Cyrillic, Bosnia & Herzegovina)",["en-US","en-GB","sr-Latn-RS"],false],["sr-Cyrl-RS","Serbian (Cyrillic, Serbia)",["sr-Latn-RS","en-GB","en-US"],false],["sr-Latn-RS","Serbian (Latin, Serbia)",[],true],["sk-SK","Slovak (Slovakia)",[],true],["sl-SI","Slovenian (Slovenia)",[],true],["es-MX","Spanish (Mexico)",[],true],["es-ES","Spanish (Spain)",[],true],["sv-SE","Swedish (Sweden)",[],true],["ta-IN","Tamil (India)",["en-US","en-GB"],false],["tt-RU","Tatar (Russia)",["ru-RU","en-GB","en-US"],false],["te-IN","Telugu (India)",["en-US","en-GB"],false],["th-TH","Thai (Thailand)",[],true],["tr-TR","Turkish (Türkiye)",[],true],["uk-UA","Ukrainian (Ukraine)",[],true],["ur-PK","Urdu (Pakistan)",["en-US","en-GB"],false],["ug-CN","Uyghur (China)",["zh-CN","en-GB","en-US"],false],["uz-Latn-UZ","Uzbek (Latin, Uzbekistan)",["en-US","en-GB","ru-RU"],false],["ca-ES-valencia","Valencian (Spain)",["es-ES","en-GB","en-US"],false],["vi-VN","Vietnamese (Vietnam)",["en-US","en-GB"],true],["cy-GB","Welsh (United Kingdom)",["en-US","en-GB"],false]],
 locales:[["aa-DJ","Afar (Djibouti)",false,0],["aa-ER","Afar (Eritrea)",false,0],["aa-ET","Afar (Ethiopia)",false,0],["af-NA","Afrikaans (Namibia)",true,1252],["af-ZA","Afrikaans (South Africa)",true,1252],["agq-CM","Aghem (Cameroon)",false,0],["ak-GH","Akan (Ghana)",false,0],["sq-AL","Albanian (Albania)",true,1250],["sq-MK","Albanian (North Macedonia)",true,1250],["am-ET","Amharic (Ethiopia)",false,0],["ar-DZ","Arabic (Algeria)",true,1256],["ar-BH","Arabic (Bahrain)",true,1256],["ar-TD","Arabic (Chad)",true,1256],["ar-KM","Arabic (Comoros)",true,1256],["ar-DJ","Arabic (Djibouti)",true,1256],["ar-EG","Arabic (Egypt)",true,1256],["ar-ER","Arabic (Eritrea)",true,1256],["ar-IQ","Arabic (Iraq)",true,1256],["ar-IL","Arabic (Israel)",true,1256],["ar-JO","Arabic (Jordan)",true,1256],["ar-KW","Arabic (Kuwait)",true,1256],["ar-LB","Arabic (Lebanon)",true,1256],["ar-LY","Arabic (Libya)",true,1256],["ar-MR","Arabic (Mauritania)",true,1256],["ar-MA","Arabic (Morocco)",true,1256],["ar-OM","Arabic (Oman)",true,1256],["ar-PS","Arabic (Palestinian Territories)",true,1256],["ar-QA","Arabic (Qatar)",true,1256],["ar-SA","Arabic (Saudi Arabia)",true,1256],["ar-SO","Arabic (Somalia)",true,1256],["ar-SS","Arabic (South Sudan)",true,1256],["ar-SD","Arabic (Sudan)",true,1256],["ar-SY","Arabic (Syria)",true,1256],["ar-TN","Arabic (Tunisia)",true,1256],["ar-AE","Arabic (United Arab Emirates)",true,1256],["ar-001","Arabic (World)",true,1256],["ar-YE","Arabic (Yemen)",true,1256],["hy-AM","Armenian (Armenia)",false,0],["as-IN","Assamese (India)",false,0],["ast-ES","Asturian (Spain)",false,0],["asa-TZ","Asu (Tanzania)",false,0],["az-Cyrl-AZ","Azerbaijani (Cyrillic, Azerbaijan)",true,1251],["az-Latn-AZ","Azerbaijani (Latin, Azerbaijan)",true,1254],["ksf-CM","Bafia (Cameroon)",false,0],["bm-Latn-ML","Bambara (Latin, Mali)",false,0],["bn-BD","Bangla (Bangladesh)",false,0],["bn-IN","Bangla (India)",false,0],["bas-CM","Basaa (Cameroon)",false,0],["ba-RU","Bashkir (Russia)",true,1251],["eu-ES","Basque (Spain)",true,1252],["be-BY","Belarusian (Belarus)",true,1251],["bem-ZM","Bemba (Zambia)",false,0],["bez-TZ","Bena (Tanzania)",false,0],["bho-Deva-IN","Bhojpuri (Devanagari, India)",false,null],["byn-ER","Blin (Eritrea)",false,0],["brx-IN","Bodo (India)",false,0],["bs-Cyrl-BA","Bosnian (Cyrillic, Bosnia & Herzegovina)",true,1251],["bs-Latn-BA","Bosnian (Latin, Bosnia & Herzegovina)",true,1250],["br-FR","Breton (France)",true,1252],["bg-BG","Bulgarian (Bulgaria)",true,1251],["my-MM","Burmese (Myanmar [Burma])",false,0],["ca-AD","Catalan (Andorra)",true,1252],["ca-FR","Catalan (France)",true,1252],["ca-IT","Catalan (Italy)",true,1252],["ca-ES","Catalan (Spain)",true,1252],["ceb-Latn-PH","Cebuano (Latin, Philippines)",false,null],["tzm-Arab-MA","Central Atlas Tamazight (Arabic, Morocco)",true,1256],["tzm-Latn-DZ","Central Atlas Tamazight (Latin, Algeria)",true,1252],["tzm-Latn-MA","Central Atlas Tamazight (Latin, Morocco)",false,0],["ccp-Cakm-BD","Chakma (Chakma, Bangladesh)",false,null],["ccp-Cakm-IN","Chakma (Chakma, India)",false,null],["ce-RU","Chechen (Russia)",false,0],["chr-Cher-US","Cherokee (Cherokee, United States)",false,0],["cgg-UG","Chiga (Uganda)",false,0],["zh-CN","Chinese (Simplified, China)",true,936],["zh-SG","Chinese (Simplified, Singapore)",true,936],["zh-HK","Chinese (Traditional, Hong Kong SAR)",true,950],["zh-MO","Chinese (Traditional, Macao SAR)",true,950],["zh-TW","Chinese (Traditional, Taiwan)",true,950],["cu-RU","Church Slavic (Russia)",false,0],["cv-Cyrl-RU","Chuvash (Cyrillic, Russia)",false,null],["ksh-DE","Colognian (Germany)",false,0],["swc-CD","Congo Swahili (Congo - Kinshasa)",false,0],["kw-GB","Cornish (United Kingdom)",false,0],["co-FR","Corsican (France)",true,1252],["hr-BA","Croatian (Bosnia & Herzegovina)",true,1250],["hr-HR","Croatian (Croatia)",true,1250],["cs-CZ","Czech (Czechia)",true,1250],["da-DK","Danish (Denmark)",true,1252],["da-GL","Danish (Greenland)",true,1252],["prs-AF","Dari (Afghanistan)",true,1256],["dv-MV","Divehi (Maldives)",false,0],["dua-CM","Duala (Cameroon)",false,0],["nl-AW","Dutch (Aruba)",true,1252],["nl-BE","Dutch (Belgium)",true,1252],["nl-BQ","Dutch (Caribbean Netherlands)",true,1252],["nl-CW","Dutch (Curaçao)",true,1252],["nl-NL","Dutch (Netherlands)",true,1252],["nl-SX","Dutch (Sint Maarten)",true,1252],["nl-SR","Dutch (Suriname)",true,1252],["dz-BT","Dzongkha (Bhutan)",false,0],["ebu-KE","Embu (Kenya)",false,0],["en-AS","English (American Samoa)",true,1252],["en-AI","English (Anguilla)",true,1252],["en-AG","English (Antigua & Barbuda)",true,1252],["en-AU","English (Australia)",true,1252],["en-AT","English (Austria)",false,0],["en-BS","English (Bahamas)",true,1252],["en-BB","English (Barbados)",true,1252],["en-BE","English (Belgium)",true,1252],["en-BZ","English (Belize)",true,1252],["en-BM","English (Bermuda)",true,1252],["en-BW","English (Botswana)",true,1252],["en-IO","English (British Indian Ocean Territory)",true,1252],["en-VG","English (British Virgin Islands)",true,1252],["en-BI","English (Burundi)",false,0],["en-CM","English (Cameroon)",true,1252],["en-CA","English (Canada)",true,1252],["en-029","English (Caribbean)",true,1252],["en-KY","English (Cayman Islands)",true,1252],["en-CX","English (Christmas Island)",true,1252],["en-CC","English (Cocos [Keeling] Islands)",true,1252],["en-CK","English (Cook Islands)",true,1252],["en-CY","English (Cyprus)",false,0],["en-DK","English (Denmark)",false,0],["en-DM","English (Dominica)",true,1252],["en-ER","English (Eritrea)",true,1252],["en-SZ","English (Eswatini)",true,1252],["en-150","English (Europe)",false,0],["en-FK","English (Falkland Islands)",true,1252],["en-FJ","English (Fiji)",true,1252],["en-FI","English (Finland)",false,0],["en-GM","English (Gambia)",true,1252],["en-DE","English (Germany)",false,0],["en-GH","English (Ghana)",true,1252],["en-GI","English (Gibraltar)",true,1252],["en-GD","English (Grenada)",true,1252],["en-GU","English (Guam)",true,1252],["en-GG","English (Guernsey)",true,1252],["en-GY","English (Guyana)",true,1252],["en-HK","English (Hong Kong SAR China)",true,1252],["en-IN","English (India)",true,1252],["en-IE","English (Ireland)",true,1252],["en-IM","English (Isle of Man)",true,1252],["en-IL","English (Israel)",false,0],["en-JM","English (Jamaica)",true,1252],["en-JE","English (Jersey)",true,1252],["en-KE","English (Kenya)",true,1252],["en-KI","English (Kiribati)",true,1252],["en-LS","English (Lesotho)",true,1252],["en-LR","English (Liberia)",true,1252],["en-MO","English (Macao SAR China)",true,1252],["en-MG","English (Madagascar)",true,1252],["en-MW","English (Malawi)",true,1252],["en-MY","English (Malaysia)",true,1252],["en-MV","English (Maldives)",false,null],["en-MT","English (Malta)",true,1252],["en-MH","English (Marshall Islands)",true,1252],["en-MU","English (Mauritius)",true,1252],["en-FM","English (Micronesia)",true,1252],["en-MS","English (Montserrat)",true,1252],["en-NA","English (Namibia)",true,1252],["en-NR","English (Nauru)",true,1252],["en-NL","English (Netherlands)",false,0],["en-NZ","English (New Zealand)",true,1252],["en-NG","English (Nigeria)",true,1252],["en-NU","English (Niue)",true,1252],["en-NF","English (Norfolk Island)",true,1252],["en-MP","English (Northern Mariana Islands)",true,1252],["en-PK","English (Pakistan)",true,1252],["en-PW","English (Palau)",true,1252],["en-PG","English (Papua New Guinea)",true,1252],["en-PH","English (Philippines)",true,1252],["en-PN","English (Pitcairn Islands)",true,1252],["en-PR","English (Puerto Rico)",true,1252],["en-RW","English (Rwanda)",true,1252],["en-WS","English (Samoa)",true,1252],["en-SC","English (Seychelles)",true,1252],["en-SL","English (Sierra Leone)",true,1252],["en-SG","English (Singapore)",true,1252],["en-SX","English (Sint Maarten)",true,1252],["en-SI","English (Slovenia)",false,0],["en-SB","English (Solomon Islands)",true,1252],["en-ZA","English (South Africa)",true,1252],["en-SS","English (South Sudan)",true,1252],["en-SH","English (St. Helena)",true,1252],["en-KN","English (St. Kitts & Nevis)",true,1252],["en-LC","English (St. Lucia)",true,1252],["en-VC","English (St. Vincent & Grenadines)",true,1252],["en-SD","English (Sudan)",true,1252],["en-SE","English (Sweden)",false,0],["en-CH","English (Switzerland)",false,0],["en-TZ","English (Tanzania)",true,1252],["en-TK","English (Tokelau)",true,1252],["en-TO","English (Tonga)",true,1252],["en-TT","English (Trinidad & Tobago)",true,1252],["en-TC","English (Turks & Caicos Islands)",true,1252],["en-TV","English (Tuvalu)",true,1252],["en-UM","English (U.S. Outlying Islands)",true,1252],["en-VI","English (U.S. Virgin Islands)",true,1252],["en-UG","English (Uganda)",true,1252],["en-AE","English (United Arab Emirates)",false,null],["en-GB","English (United Kingdom)",true,1252],["en-US","English (United States)",true,1252],["en-VU","English (Vanuatu)",true,1252],["en-001","English (World)",true,1252],["en-ZM","English (Zambia)",true,1252],["en-ZW","English (Zimbabwe)",true,1252],["eo-001","Esperanto (World)",false,0],["et-EE","Estonian (Estonia)",true,1257],["ee-GH","Ewe (Ghana)",false,0],["ee-TG","Ewe (Togo)",false,0],["ewo-CM","Ewondo (Cameroon)",false,0],["fo-DK","Faroese (Denmark)",false,0],["fo-FO","Faroese (Faroe Islands)",true,1252],["fil-PH","Filipino (Philippines)",true,1252],["fi-FI","Finnish (Finland)",true,1252],["fr-DZ","French (Algeria)",true,1252],["fr-BE","French (Belgium)",true,1252],["fr-BJ","French (Benin)",true,1252],["fr-BF","French (Burkina Faso)",true,1252],["fr-BI","French (Burundi)",true,1252],["fr-CM","French (Cameroon)",true,1252],["fr-CA","French (Canada)",true,1252],["fr-029","French (Caribbean)",true,1252],["fr-CF","French (Central African Republic)",true,1252],["fr-TD","French (Chad)",true,1252],["fr-KM","French (Comoros)",true,1252],["fr-CG","French (Congo - Brazzaville)",true,1252],["fr-CD","French (Congo - Kinshasa)",true,1252],["fr-CI","French (Côte d’Ivoire)",true,1252],["fr-DJ","French (Djibouti)",true,1252],["fr-GQ","French (Equatorial Guinea)",true,1252],["fr-FR","French (France)",true,1252],["fr-GF","French (French Guiana)",true,1252],["fr-PF","French (French Polynesia)",true,1252],["fr-GA","French (Gabon)",true,1252],["fr-GP","French (Guadeloupe)",true,1252],["fr-GN","French (Guinea)",true,1252],["fr-HT","French (Haiti)",true,1252],["fr-LU","French (Luxembourg)",true,1252],["fr-MG","French (Madagascar)",true,1252],["fr-ML","French (Mali)",true,1252],["fr-MQ","French (Martinique)",true,1252],["fr-MR","French (Mauritania)",true,1252],["fr-MU","French (Mauritius)",true,1252],["fr-YT","French (Mayotte)",true,1252],["fr-MC","French (Monaco)",true,1252],["fr-MA","French (Morocco)",true,1252],["fr-NC","French (New Caledonia)",true,1252],["fr-NE","French (Niger)",true,1252],["fr-RW","French (Rwanda)",true,1252],["fr-RE","French (Réunion)",true,1252],["fr-SN","French (Senegal)",true,1252],["fr-SC","French (Seychelles)",true,1252],["fr-BL","French (St. Barthélemy)",true,1252],["fr-MF","French (St. Martin)",true,1252],["fr-PM","French (St. Pierre & Miquelon)",true,1252],["fr-CH","French (Switzerland)",true,1252],["fr-SY","French (Syria)",true,1252],["fr-TG","French (Togo)",true,1252],["fr-TN","French (Tunisia)",true,1252],["fr-VU","French (Vanuatu)",true,1252],["fr-WF","French (Wallis & Futuna)",true,1252],["fur-IT","Friulian (Italy)",false,0],["ff-CM","Fula (Cameroon)",true,1252],["ff-GN","Fula (Guinea)",true,1252],["ff-Latn-BF","Fula (Latin, Burkina Faso)",false,null],["ff-Latn-CM","Fula (Latin, Cameroon)",false,null],["ff-Latn-GM","Fula (Latin, Gambia)",false,null],["ff-Latn-GH","Fula (Latin, Ghana)",false,null],["ff-Latn-GN","Fula (Latin, Guinea)",false,null],["ff-Latn-GW","Fula (Latin, Guinea-Bissau)",false,null],["ff-Latn-LR","Fula (Latin, Liberia)",false,null],["ff-Latn-MR","Fula (Latin, Mauritania)",false,null],["ff-Latn-NE","Fula (Latin, Niger)",false,null],["ff-Latn-NG","Fula (Latin, Nigeria)",false,null],["ff-Latn-SN","Fula (Latin, Senegal)",true,1252],["ff-Latn-SL","Fula (Latin, Sierra Leone)",false,null],["ff-MR","Fula (Mauritania)",true,1252],["ff-NG","Fula (Nigeria)",true,1252],["gl-ES","Galician (Spain)",true,1252],["lg-UG","Ganda (Uganda)",false,0],["ka-GE","Georgian (Georgia)",false,0],["de-AT","German (Austria)",true,1252],["de-BE","German (Belgium)",true,1252],["de-DE","German (Germany)",true,1252],["de-IT","German (Italy)",false,0],["de-LI","German (Liechtenstein)",true,1252],["de-LU","German (Luxembourg)",true,1252],["de-CH","German (Switzerland)",true,1252],["el-CY","Greek (Cyprus)",true,1253],["el-GR","Greek (Greece)",true,1253],["gn-PY","Guarani (Paraguay)",true,1252],["gu-IN","Gujarati (India)",false,0],["guz-KE","Gusii (Kenya)",false,0],["bgc-Deva-IN","Haryanvi (Devanagari, India)",false,null],["ha-Latn-GH","Hausa (Latin, Ghana)",true,1252],["ha-Latn-NE","Hausa (Latin, Niger)",true,1252],["ha-Latn-NG","Hausa (Latin, Nigeria)",true,1252],["haw-US","Hawaiian (United States)",true,1252],["he-IL","Hebrew (Israel)",true,1255],["hi-IN","Hindi (India)",false,0],["hi-Latn-IN","Hindi (Latin, India)",false,null],["hu-HU","Hungarian (Hungary)",true,1250],["is-IS","Icelandic (Iceland)",true,1252],["ig-NG","Igbo (Nigeria)",true,1252],["smn-FI","Inari Sami (Finland)",true,1252],["id-ID","Indonesian (Indonesia)",true,1252],["ia-FR","Interlingua (France)",false,0],["ia-001","Interlingua (World)",false,0],["iu-Latn-CA","Inuktitut (Latin, Canada)",true,1252],["iu-Cans-CA","Inuktitut (Unified Canadian Aboriginal Syllabics, Canada)",false,0],["ga-IE","Irish (Ireland)",true,1252],["it-IT","Italian (Italy)",true,1252],["it-SM","Italian (San Marino)",true,1252],["it-CH","Italian (Switzerland)",true,1252],["it-VA","Italian (Vatican City)",false,null],["ja-JP","Japanese (Japan)",true,932],["jv-Latn-ID","Javanese (Latin, Indonesia)",true,1252],["dyo-SN","Jola-Fonyi (Senegal)",false,0],["kea-CV","Kabuverdianu (Cape Verde)",false,0],["kab-DZ","Kabyle (Algeria)",false,0],["kgp-Latn-BR","Kaingang (Latin, Brazil)",false,null],["kkj-CM","Kako (Cameroon)",false,0],["kl-GL","Kalaallisut (Greenland)",true,1252],["kln-KE","Kalenjin (Kenya)",false,0],["kam-KE","Kamba (Kenya)",false,0],["kn-IN","Kannada (India)",false,0],["kr-Latn-NG","Kanuri (Latin, Nigeria)",false,null],["ks-Arab-IN","Kashmiri (Arabic, India)",false,0],["ks-Deva-IN","Kashmiri (Devanagari, India)",false,0],["kk-KZ","Kazakh (Kazakhstan)",false,0],["km-KH","Khmer (Cambodia)",false,0],["ki-KE","Kikuyu (Kenya)",false,0],["rw-RW","Kinyarwanda (Rwanda)",true,1252],["kok-IN","Konkani (India)",false,0],["ko-KP","Korean (North Korea)",false,0],["ko-KR","Korean (South Korea)",true,949],["khq-ML","Koyra Chiini (Mali)",false,0],["ses-ML","Koyraboro Senni (Mali)",false,0],["ku-Arab-IR","Kurdish (Arabic, Iran)",false,0],["ku-Arab-IQ","Kurdish (Arabic, Iraq)",true,1256],["nmg-CM","Kwasio (Cameroon)",false,0],["ky-KG","Kyrgyz (Kyrgyzstan)",true,1251],["quc-Latn-GT","Kʼicheʼ (Latin, Guatemala)",true,1252],["lkt-US","Lakota (United States)",false,0],["lag-TZ","Langi (Tanzania)",false,0],["lo-LA","Lao (Laos)",false,0],["la-VA","Latin (Vatican City)",false,null],["lv-LV","Latvian (Latvia)",true,1257],["ln-AO","Lingala (Angola)",false,0],["ln-CF","Lingala (Central African Republic)",false,0],["ln-CG","Lingala (Congo - Brazzaville)",false,0],["ln-CD","Lingala (Congo - Kinshasa)",false,0],["lt-LT","Lithuanian (Lithuania)",true,1257],["nds-DE","Low German (Germany)",false,0],["nds-NL","Low German (Netherlands)",false,0],["dsb-DE","Lower Sorbian (Germany)",true,1252],["lu-CD","Luba-Katanga (Congo - Kinshasa)",false,0],["smj-NO","Lule Sami (Norway)",true,1252],["smj-SE","Lule Sami (Sweden)",true,1252],["luo-KE","Luo (Kenya)",false,0],["lb-LU","Luxembourgish (Luxembourg)",true,1252],["luy-KE","Luyia (Kenya)",false,0],["mk-MK","Macedonian (North Macedonia)",true,1251],["jmc-TZ","Machame (Tanzania)",false,0],["mgh-MZ","Makhuwa-Meetto (Mozambique)",false,0],["kde-TZ","Makonde (Tanzania)",false,0],["mg-MG","Malagasy (Madagascar)",false,0],["ms-BN","Malay (Brunei)",true,1252],["ms-MY","Malay (Malaysia)",true,1252],["ml-IN","Malayalam (India)",false,0],["mt-MT","Maltese (Malta)",false,0],["gv-IM","Manx (Isle of Man)",false,0],["arn-CL","Mapuche (Chile)",true,1252],["mr-IN","Marathi (India)",false,0],["mas-KE","Masai (Kenya)",false,0],["mas-TZ","Masai (Tanzania)",false,0],["mzn-IR","Mazanderani (Iran)",false,0],["mer-KE","Meru (Kenya)",false,0],["mgo-CM","Metaʼ (Cameroon)",false,0],["moh-CA","Mohawk (Canada)",true,1252],["mn-MN","Mongolian (Mongolia)",true,1251],["mn-Mong-CN","Mongolian (Mongolian, China)",false,0],["mn-Mong-MN","Mongolian (Mongolian, Mongolia)",false,0],["mfe-MU","Morisyen (Mauritius)",false,0],["mua-CM","Mundang (Cameroon)",false,0],["mi-NZ","Māori (New Zealand)",false,0],["naq-NA","Nama (Namibia)",false,0],["ne-IN","Nepali (India)",false,0],["ne-NP","Nepali (Nepal)",false,0],["nnh-CM","Ngiemboon (Cameroon)",false,0],["jgo-CM","Ngomba (Cameroon)",false,0],["yrl-Latn-BR","Nheengatu (Latin, Brazil)",false,null],["yrl-Latn-CO","Nheengatu (Latin, Colombia)",false,null],["yrl-Latn-VE","Nheengatu (Latin, Venezuela)",false,null],["nd-ZW","North Ndebele (Zimbabwe)",false,0],["lrc-IR","Northern Luri (Iran)",false,0],["lrc-IQ","Northern Luri (Iraq)",false,0],["se-FI","Northern Sami (Finland)",true,1252],["se-NO","Northern Sami (Norway)",true,1252],["se-SE","Northern Sami (Sweden)",true,1252],["nso-ZA","Northern Sotho (South Africa)",true,1252],["nb-NO","Norwegian Bokmål (Norway)",true,1252],["nb-SJ","Norwegian Bokmål (Svalbard & Jan Mayen)",true,1252],["nn-NO","Norwegian Nynorsk (Norway)",true,1252],["nus-SS","Nuer (South Sudan)",false,0],["nus-SD","Nuer (Sudan)",false,null],["nyn-UG","Nyankole (Uganda)",false,0],["nqo-GN","N’Ko (Guinea)",false,0],["oc-FR","Occitan (France)",true,1252],["oc-ES","Occitan (Spain)",false,null],["or-IN","Odia (India)",false,0],["om-ET","Oromo (Ethiopia)",false,0],["om-KE","Oromo (Kenya)",false,0],["os-GE","Ossetic (Georgia)",false,0],["os-RU","Ossetic (Russia)",false,0],["ps-AF","Pashto (Afghanistan)",false,0],["ps-PK","Pashto (Pakistan)",false,null],["fa-AF","Persian (Afghanistan)",false,null],["fa-IR","Persian (Iran)",true,1256],["pl-PL","Polish (Poland)",true,1250],["pt-AO","Portuguese (Angola)",true,1252],["pt-BR","Portuguese (Brazil)",true,1252],["pt-CV","Portuguese (Cape Verde)",true,1252],["pt-GQ","Portuguese (Equatorial Guinea)",false,0],["pt-GW","Portuguese (Guinea-Bissau)",true,1252],["pt-LU","Portuguese (Luxembourg)",false,0],["pt-MO","Portuguese (Macao SAR China)",true,1252],["pt-MZ","Portuguese (Mozambique)",true,1252],["pt-PT","Portuguese (Portugal)",true,1252],["pt-CH","Portuguese (Switzerland)",false,0],["pt-ST","Portuguese (São Tomé & Príncipe)",true,1252],["pt-TL","Portuguese (Timor-Leste)",true,1252],["prg-001","Prussian (World)",false,0],["pa-Arab-PK","Punjabi (Arabic, Pakistan)",true,1256],["pa-IN","Punjabi (India)",false,0],["quz-BO","Quechua (Bolivia)",true,1252],["quz-EC","Quechua (Ecuador)",true,1252],["quz-PE","Quechua (Peru)",true,1252],["raj-Deva-IN","Rajasthani (Devanagari, India)",false,null],["ro-MD","Romanian (Moldova)",true,1250],["ro-RO","Romanian (Romania)",true,1250],["rm-CH","Romansh (Switzerland)",true,1252],["rof-TZ","Rombo (Tanzania)",false,0],["rn-BI","Rundi (Burundi)",false,0],["ru-BY","Russian (Belarus)",true,1251],["ru-KZ","Russian (Kazakhstan)",true,1251],["ru-KG","Russian (Kyrgyzstan)",true,1251],["ru-MD","Russian (Moldova)",true,1251],["ru-RU","Russian (Russia)",true,1251],["ru-UA","Russian (Ukraine)",true,1251],["rwk-TZ","Rwa (Tanzania)",false,0],["ssy-ER","Saho (Eritrea)",false,0],["saq-KE","Samburu (Kenya)",false,0],["sg-CF","Sango (Central African Republic)",false,0],["sbp-TZ","Sangu (Tanzania)",false,0],["sa-IN","Sanskrit (India)",false,0],["sc-Latn-IT","Sardinian (Latin, Italy)",false,null],["gd-GB","Scottish Gaelic (United Kingdom)",true,1252],["seh-MZ","Sena (Mozambique)",false,0],["sr-Cyrl-BA","Serbian (Cyrillic, Bosnia & Herzegovina)",true,1251],["sr-Cyrl-ME","Serbian (Cyrillic, Montenegro)",true,1251],["sr-Cyrl-RS","Serbian (Cyrillic, Serbia)",true,1251],["sr-Latn-BA","Serbian (Latin, Bosnia & Herzegovina)",true,1250],["sr-Latn-ME","Serbian (Latin, Montenegro)",true,1250],["sr-Latn-RS","Serbian (Latin, Serbia)",true,1250],["ksb-TZ","Shambala (Tanzania)",false,0],["sn-Latn-ZW","Shona (Latin, Zimbabwe)",false,0],["ii-CN","Sichuan Yi (China)",false,0],["sd-Arab-PK","Sindhi (Arabic, Pakistan)",true,1256],["si-LK","Sinhala (Sri Lanka)",false,0],["sms-FI","Skolt Sami (Finland)",true,1252],["sk-SK","Slovak (Slovakia)",true,1250],["sl-SI","Slovenian (Slovenia)",true,1250],["xog-UG","Soga (Uganda)",false,0],["so-DJ","Somali (Djibouti)",false,0],["so-ET","Somali (Ethiopia)",false,0],["so-KE","Somali (Kenya)",false,0],["so-SO","Somali (Somalia)",false,0],["nr-ZA","South Ndebele (South Africa)",false,0],["sma-NO","Southern Sami (Norway)",true,1252],["sma-SE","Southern Sami (Sweden)",true,1252],["st-LS","Southern Sotho (Lesotho)",false,0],["st-ZA","Southern Sotho (South Africa)",false,0],["es-AR","Spanish (Argentina)",true,1252],["es-BZ","Spanish (Belize)",false,null],["es-BO","Spanish (Bolivia)",true,1252],["es-BR","Spanish (Brazil)",false,0],["es-CL","Spanish (Chile)",true,1252],["es-CO","Spanish (Colombia)",true,1252],["es-CR","Spanish (Costa Rica)",true,1252],["es-CU","Spanish (Cuba)",true,1252],["es-DO","Spanish (Dominican Republic)",true,1252],["es-EC","Spanish (Ecuador)",true,1252],["es-SV","Spanish (El Salvador)",true,1252],["es-GQ","Spanish (Equatorial Guinea)",true,1252],["es-GT","Spanish (Guatemala)",true,1252],["es-HN","Spanish (Honduras)",true,1252],["es-419","Spanish (Latin America)",true,1252],["es-MX","Spanish (Mexico)",true,1252],["es-NI","Spanish (Nicaragua)",true,1252],["es-PA","Spanish (Panama)",true,1252],["es-PY","Spanish (Paraguay)",true,1252],["es-PE","Spanish (Peru)",true,1252],["es-PH","Spanish (Philippines)",true,1252],["es-PR","Spanish (Puerto Rico)",true,1252],["es-ES","Spanish (Spain)",true,1252],["es-US","Spanish (United States)",true,1252],["es-UY","Spanish (Uruguay)",true,1252],["es-VE","Spanish (Venezuela)",true,1252],["zgh-Tfng-MA","Standard Moroccan Tamazight (Tifinagh, Morocco)",false,0],["sw-KE","Swahili (Kenya)",true,1252],["sw-TZ","Swahili (Tanzania)",true,1252],["sw-UG","Swahili (Uganda)",true,1252],["ss-SZ","Swati (Eswatini)",false,0],["ss-ZA","Swati (South Africa)",false,0],["sv-FI","Swedish (Finland)",true,1252],["sv-SE","Swedish (Sweden)",true,1252],["sv-AX","Swedish (Åland Islands)",true,1252],["gsw-FR","Swiss German (France)",true,1252],["gsw-LI","Swiss German (Liechtenstein)",true,1252],["gsw-CH","Swiss German (Switzerland)",true,1252],["syr-SY","Syriac (Syria)",false,0],["shi-Latn-MA","Tachelhit (Latin, Morocco)",false,0],["shi-Tfng-MA","Tachelhit (Tifinagh, Morocco)",false,0],["dav-KE","Taita (Kenya)",false,0],["tg-Cyrl-TJ","Tajik (Cyrillic, Tajikistan)",true,1251],["ta-IN","Tamil (India)",false,0],["ta-MY","Tamil (Malaysia)",false,0],["ta-SG","Tamil (Singapore)",false,0],["ta-LK","Tamil (Sri Lanka)",false,0],["twq-NE","Tasawaq (Niger)",false,0],["tt-RU","Tatar (Russia)",true,1251],["te-IN","Telugu (India)",false,0],["teo-KE","Teso (Kenya)",false,0],["teo-UG","Teso (Uganda)",false,0],["th-TH","Thai (Thailand)",true,874],["bo-CN","Tibetan (China)",false,0],["bo-IN","Tibetan (India)",false,0],["tig-ER","Tigre (Eritrea)",false,0],["ti-ER","Tigrinya (Eritrea)",false,0],["ti-ET","Tigrinya (Ethiopia)",false,0],["to-TO","Tongan (Tonga)",false,0],["ts-ZA","Tsonga (South Africa)",false,0],["tn-BW","Tswana (Botswana)",true,1252],["tn-ZA","Tswana (South Africa)",true,1252],["tr-CY","Turkish (Cyprus)",true,1254],["tr-TR","Turkish (Türkiye)",true,1254],["tk-TM","Turkmen (Turkmenistan)",true,1250],["uk-UA","Ukrainian (Ukraine)",true,1251],["hsb-DE","Upper Sorbian (Germany)",true,1252],["ur-IN","Urdu (India)",true,1256],["ur-PK","Urdu (Pakistan)",true,1256],["ug-CN","Uyghur (China)",true,1256],["uz-Arab-AF","Uzbek (Arabic, Afghanistan)",false,0],["uz-Cyrl-UZ","Uzbek (Cyrillic, Uzbekistan)",true,1251],["uz-Latn-UZ","Uzbek (Latin, Uzbekistan)",true,1254],["vai-Latn-LR","Vai (Latin, Liberia)",false,0],["vai-Vaii-LR","Vai (Vai, Liberia)",false,0],["ca-ES-valencia","Valencian (Spain)",true,1252],["ve-ZA","Venda (South Africa)",false,0],["vi-VN","Vietnamese (Vietnam)",true,1258],["vo-001","Volapük (World)",false,0],["vun-TZ","Vunjo (Tanzania)",false,0],["wae-CH","Walser (Switzerland)",false,0],["cy-GB","Welsh (United Kingdom)",true,1252],["fy-NL","Western Frisian (Netherlands)",true,1252],["wal-ET","Wolaytta (Ethiopia)",false,0],["wo-SN","Wolof (Senegal)",true,1252],["xh-ZA","Xhosa (South Africa)",true,1252],["sah-RU","Yakut (Russia)",true,1251],["yav-CM","Yangben (Cameroon)",false,0],["yi-001","Yiddish (World)",false,0],["yo-BJ","Yoruba (Benin)",true,1252],["yo-NG","Yoruba (Nigeria)",true,1252],["dje-NE","Zarma (Niger)",false,0],["zu-ZA","Zulu (South Africa)",true,1252]],
 regions:[{"code":"AF","name":"Afghanistan","geoId":3},{"code":"AX","name":"Åland Islands","geoId":10028789},{"code":"AL","name":"Albania","geoId":6},{"code":"DZ","name":"Algeria","geoId":4},{"code":"AS","name":"American Samoa","geoId":10},{"code":"AD","name":"Andorra","geoId":8},{"code":"AO","name":"Angola","geoId":9},{"code":"AI","name":"Anguilla","geoId":300},{"code":"AQ","name":"Antarctica","geoId":301},{"code":"AG","name":"Antigua and Barbuda","geoId":2},{"code":"AR","name":"Argentina","geoId":11},{"code":"AM","name":"Armenia","geoId":7},{"code":"AW","name":"Aruba","geoId":302},{"code":"AU","name":"Australia","geoId":12},{"code":"AT","name":"Austria","geoId":14},{"code":"AZ","name":"Azerbaijan","geoId":5},{"code":"BS","name":"Bahamas","geoId":22},{"code":"BH","name":"Bahrain","geoId":17},{"code":"BD","name":"Bangladesh","geoId":23},{"code":"BB","name":"Barbados","geoId":18},{"code":"BY","name":"Belarus","geoId":29},{"code":"BE","name":"Belgium","geoId":21},{"code":"BZ","name":"Belize","geoId":24},{"code":"BJ","name":"Benin","geoId":28},{"code":"BM","name":"Bermuda","geoId":20},{"code":"BT","name":"Bhutan","geoId":34},{"code":"BO","name":"Bolivia","geoId":26},{"code":"BA","name":"Bosnia and Herzegovina","geoId":25},{"code":"BW","name":"Botswana","geoId":19},{"code":"BV","name":"Bouvet Island","geoId":306},{"code":"BR","name":"Brazil","geoId":32},{"code":"IO","name":"British Indian Ocean Territory","geoId":114},{"code":"VG","name":"British Virgin Islands","geoId":351},{"code":"BN","name":"Brunei","geoId":37},{"code":"BG","name":"Bulgaria","geoId":35},{"code":"BF","name":"Burkina Faso","geoId":245},{"code":"BI","name":"Burundi","geoId":38},{"code":"CV","name":"Cabo Verde","geoId":57},{"code":"KH","name":"Cambodia","geoId":40},{"code":"CM","name":"Cameroon","geoId":49},{"code":"CA","name":"Canada","geoId":39},{"code":"BQ","name":"Caribbean Netherlands (Bonaire, Sint Eustatius and Saba)","geoId":161832258},{"code":"KY","name":"Cayman Islands","geoId":307},{"code":"CF","name":"Central African Republic","geoId":55},{"code":"TD","name":"Chad","geoId":41},{"code":"CL","name":"Chile","geoId":46},{"code":"CN","name":"China","geoId":45},{"code":"CX","name":"Christmas Island","geoId":309},{"code":"CC","name":"Cocos (Keeling) Islands","geoId":311},{"code":"CO","name":"Colombia","geoId":51},{"code":"KM","name":"Comoros","geoId":50},{"code":"CG","name":"Congo - Brazzaville","geoId":43},{"code":"CD","name":"Congo - Kinshasa","geoId":44},{"code":"CK","name":"Cook Islands","geoId":312},{"code":"CR","name":"Costa Rica","geoId":54},{"code":"CI","name":"Côte d’Ivoire","geoId":119},{"code":"HR","name":"Croatia","geoId":108},{"code":"CU","name":"Cuba","geoId":56},{"code":"CW","name":"Curaçao","geoId":273},{"code":"CY","name":"Cyprus","geoId":59},{"code":"CZ","name":"Czechia","geoId":75},{"code":"DK","name":"Denmark","geoId":61},{"code":"DJ","name":"Djibouti","geoId":62},{"code":"DM","name":"Dominica","geoId":63},{"code":"DO","name":"Dominican Republic","geoId":65},{"code":"EC","name":"Ecuador","geoId":66},{"code":"EG","name":"Egypt","geoId":67},{"code":"SV","name":"El Salvador","geoId":72},{"code":"GQ","name":"Equatorial Guinea","geoId":69},{"code":"ER","name":"Eritrea","geoId":71},{"code":"EE","name":"Estonia","geoId":70},{"code":"SZ","name":"Eswatini","geoId":260},{"code":"ET","name":"Ethiopia","geoId":73},{"code":"FK","name":"Falkland Islands","geoId":315},{"code":"FO","name":"Faroe Islands","geoId":81},{"code":"FJ","name":"Fiji","geoId":78},{"code":"FI","name":"Finland","geoId":77},{"code":"FR","name":"France","geoId":84},{"code":"GF","name":"French Guiana","geoId":317},{"code":"PF","name":"French Polynesia","geoId":318},{"code":"TF","name":"French Southern Territories","geoId":319},{"code":"GA","name":"Gabon","geoId":87},{"code":"GM","name":"Gambia","geoId":86},{"code":"GE","name":"Georgia","geoId":88},{"code":"DE","name":"Germany","geoId":94},{"code":"GH","name":"Ghana","geoId":89},{"code":"GI","name":"Gibraltar","geoId":90},{"code":"GR","name":"Greece","geoId":98},{"code":"GL","name":"Greenland","geoId":93},{"code":"GD","name":"Grenada","geoId":91},{"code":"GP","name":"Guadeloupe","geoId":321},{"code":"GU","name":"Guam","geoId":322},{"code":"GT","name":"Guatemala","geoId":99},{"code":"GG","name":"Guernsey","geoId":324},{"code":"GN","name":"Guinea","geoId":100},{"code":"GW","name":"Guinea-Bissau","geoId":196},{"code":"GY","name":"Guyana","geoId":101},{"code":"HT","name":"Haiti","geoId":103},{"code":"HM","name":"Heard Island and McDonald Islands","geoId":325},{"code":"HN","name":"Honduras","geoId":106},{"code":"HK","name":"Hong Kong SAR","geoId":104},{"code":"HU","name":"Hungary","geoId":109},{"code":"IS","name":"Iceland","geoId":110},{"code":"IN","name":"India","geoId":113},{"code":"ID","name":"Indonesia","geoId":111},{"code":"IR","name":"Iran","geoId":116},{"code":"IQ","name":"Iraq","geoId":121},{"code":"IE","name":"Ireland","geoId":68},{"code":"IM","name":"Isle of Man","geoId":15126},{"code":"IL","name":"Israel","geoId":117},{"code":"IT","name":"Italy","geoId":118},{"code":"JM","name":"Jamaica","geoId":124},{"code":"JP","name":"Japan","geoId":122},{"code":"JE","name":"Jersey","geoId":328},{"code":"JO","name":"Jordan","geoId":126},{"code":"KZ","name":"Kazakhstan","geoId":137},{"code":"KE","name":"Kenya","geoId":129},{"code":"KI","name":"Kiribati","geoId":133},{"code":"XK","name":"Kosovo","geoId":9914689},{"code":"KW","name":"Kuwait","geoId":136},{"code":"KG","name":"Kyrgyzstan","geoId":130},{"code":"LA","name":"Laos","geoId":138},{"code":"LV","name":"Latvia","geoId":140},{"code":"LB","name":"Lebanon","geoId":139},{"code":"LS","name":"Lesotho","geoId":146},{"code":"LR","name":"Liberia","geoId":142},{"code":"LY","name":"Libya","geoId":148},{"code":"LI","name":"Liechtenstein","geoId":145},{"code":"LT","name":"Lithuania","geoId":141},{"code":"LU","name":"Luxembourg","geoId":147},{"code":"MO","name":"Macao SAR","geoId":151},{"code":"MG","name":"Madagascar","geoId":149},{"code":"MW","name":"Malawi","geoId":156},{"code":"MY","name":"Malaysia","geoId":167},{"code":"MV","name":"Maldives","geoId":165},{"code":"ML","name":"Mali","geoId":157},{"code":"MT","name":"Malta","geoId":163},{"code":"MH","name":"Marshall Islands","geoId":199},{"code":"MQ","name":"Martinique","geoId":330},{"code":"MR","name":"Mauritania","geoId":162},{"code":"MU","name":"Mauritius","geoId":160},{"code":"YT","name":"Mayotte","geoId":331},{"code":"MX","name":"Mexico","geoId":166},{"code":"FM","name":"Micronesia (Federated States of)","geoId":80},{"code":"MD","name":"Moldova","geoId":152},{"code":"MC","name":"Monaco","geoId":158},{"code":"MN","name":"Mongolia","geoId":154},{"code":"ME","name":"Montenegro","geoId":270},{"code":"MS","name":"Montserrat","geoId":332},{"code":"MA","name":"Morocco","geoId":159},{"code":"MZ","name":"Mozambique","geoId":168},{"code":"MM","name":"Myanmar (Burma)","geoId":27},{"code":"NA","name":"Namibia","geoId":254},{"code":"NR","name":"Nauru","geoId":180},{"code":"NP","name":"Nepal","geoId":178},{"code":"NL","name":"Netherlands","geoId":176},{"code":"NC","name":"New Caledonia","geoId":334},{"code":"NZ","name":"New Zealand","geoId":183},{"code":"NI","name":"Nicaragua","geoId":182},{"code":"NE","name":"Niger","geoId":173},{"code":"NG","name":"Nigeria","geoId":175},{"code":"NU","name":"Niue","geoId":335},{"code":"NF","name":"Norfolk Island","geoId":336},{"code":"KP","name":"North Korea","geoId":131},{"code":"MK","name":"North Macedonia","geoId":19618},{"code":"MP","name":"Northern Mariana Islands","geoId":337},{"code":"NO","name":"Norway","geoId":177},{"code":"OM","name":"Oman","geoId":164},{"code":"PK","name":"Pakistan","geoId":190},{"code":"PW","name":"Palau","geoId":195},{"code":"PS","name":"Palestinian Territories","geoId":184},{"code":"PA","name":"Panama","geoId":192},{"code":"PG","name":"Papua New Guinea","geoId":194},{"code":"PY","name":"Paraguay","geoId":185},{"code":"PE","name":"Peru","geoId":187},{"code":"PH","name":"Philippines","geoId":201},{"code":"PN","name":"Pitcairn Islands","geoId":339},{"code":"PL","name":"Poland","geoId":191},{"code":"PT","name":"Portugal","geoId":193},{"code":"PR","name":"Puerto Rico","geoId":202},{"code":"QA","name":"Qatar","geoId":197},{"code":"RE","name":"Réunion","geoId":198},{"code":"RO","name":"Romania","geoId":200},{"code":"RU","name":"Russia","geoId":203},{"code":"RW","name":"Rwanda","geoId":204},{"code":"BL","name":"Saint Barthélemy","geoId":161832015},{"code":"SH","name":"Saint Helena, Ascension and Tristan da Cunha","geoId":343},{"code":"KN","name":"Saint Kitts and Nevis","geoId":207},{"code":"LC","name":"Saint Lucia","geoId":218},{"code":"MF","name":"Saint Martin","geoId":31706},{"code":"PM","name":"Saint Pierre and Miquelon","geoId":206},{"code":"VC","name":"Saint Vincent and Grenadines","geoId":248},{"code":"WS","name":"Samoa","geoId":259},{"code":"SM","name":"San Marino","geoId":214},{"code":"ST","name":"São Tomé and Príncipe","geoId":233},{"code":"SA","name":"Saudi Arabia","geoId":205},{"code":"SN","name":"Senegal","geoId":210},{"code":"RS","name":"Serbia","geoId":271},{"code":"SC","name":"Seychelles","geoId":208},{"code":"SL","name":"Sierra Leone","geoId":213},{"code":"SG","name":"Singapore","geoId":215},{"code":"SX","name":"Sint Maarten","geoId":30967},{"code":"SK","name":"Slovakia","geoId":143},{"code":"SI","name":"Slovenia","geoId":212},{"code":"SB","name":"Solomon Islands","geoId":30},{"code":"SO","name":"Somalia","geoId":216},{"code":"ZA","name":"South Africa","geoId":209},{"code":"GS","name":"South Georgia and the South Sandwich Islands","geoId":342},{"code":"KR","name":"South Korea","geoId":134},{"code":"SS","name":"South Sudan","geoId":276},{"code":"ES","name":"Spain","geoId":217},{"code":"LK","name":"Sri Lanka","geoId":42},{"code":"SD","name":"Sudan","geoId":219},{"code":"SR","name":"Suriname","geoId":181},{"code":"SJ","name":"Svalbard and Jan Mayen","geoId":220},{"code":"SE","name":"Sweden","geoId":221},{"code":"CH","name":"Switzerland","geoId":223},{"code":"SY","name":"Syria","geoId":222},{"code":"TW","name":"Taiwan","geoId":237},{"code":"TJ","name":"Tajikistan","geoId":228},{"code":"TZ","name":"Tanzania","geoId":239},{"code":"TH","name":"Thailand","geoId":227},{"code":"TL","name":"Timor-Leste","geoId":7299303},{"code":"TG","name":"Togo","geoId":232},{"code":"TK","name":"Tokelau","geoId":347},{"code":"TO","name":"Tonga","geoId":231},{"code":"TT","name":"Trinidad and Tobago","geoId":225},{"code":"TN","name":"Tunisia","geoId":234},{"code":"TR","name":"Türkiye","geoId":235},{"code":"TM","name":"Turkmenistan","geoId":238},{"code":"TC","name":"Turks and Caicos Islands","geoId":349},{"code":"TV","name":"Tuvalu","geoId":236},{"code":"UM","name":"U.S. Minor Outlying Islands","geoId":161832256},{"code":"VI","name":"U.S. Virgin Islands","geoId":252},{"code":"UG","name":"Uganda","geoId":240},{"code":"UA","name":"Ukraine","geoId":241},{"code":"AE","name":"United Arab Emirates","geoId":224},{"code":"GB","name":"United Kingdom","geoId":242},{"code":"US","name":"United States","geoId":244},{"code":"UY","name":"Uruguay","geoId":246},{"code":"UZ","name":"Uzbekistan","geoId":247},{"code":"VU","name":"Vanuatu","geoId":174},{"code":"VA","name":"Vatican City","geoId":253},{"code":"VE","name":"Venezuela","geoId":249},{"code":"VN","name":"Vietnam","geoId":251},{"code":"WF","name":"Wallis and Futuna","geoId":352},{"code":"YE","name":"Yemen","geoId":261},{"code":"ZM","name":"Zambia","geoId":263},{"code":"ZW","name":"Zimbabwe","geoId":264}],
 otherGeo:[{"geoId":125,"name":"Jan Mayen"},{"geoId":127,"name":"Johnston Atoll"},{"geoId":258,"name":"Wake Island"},{"geoId":269,"name":"Serbia and Montenegro (Former)"},{"geoId":303,"name":"Ascension Island"},{"geoId":304,"name":"Ashmore and Cartier Islands"},{"geoId":305,"name":"Baker Island"},{"geoId":308,"name":"Channel Islands"},{"geoId":310,"name":"Clipperton Island"},{"geoId":313,"name":"Coral Sea Islands"},{"geoId":314,"name":"Diego Garcia"},{"geoId":323,"name":"Guantanamo Bay"},{"geoId":326,"name":"Howland Island"},{"geoId":327,"name":"Jarvis Island"},{"geoId":329,"name":"Kingman Reef"},{"geoId":333,"name":"Netherlands Antilles (Former)"},{"geoId":338,"name":"Palmyra Atoll"},{"geoId":340,"name":"Rota Island"},{"geoId":341,"name":"Saipan"},{"geoId":346,"name":"Tinian Island"},{"geoId":348,"name":"Tristan da Cunha"},{"geoId":742,"name":"Africa"},{"geoId":2129,"name":"Asia"},{"geoId":10541,"name":"Europe"},{"geoId":20900,"name":"Melanesia"},{"geoId":21206,"name":"Micronesia"},{"geoId":21242,"name":"Midway Islands"},{"geoId":23581,"name":"Northern America"},{"geoId":26286,"name":"Polynesia"},{"geoId":27082,"name":"Central America"},{"geoId":27114,"name":"Oceania"},{"geoId":31396,"name":"South America"},{"geoId":39070,"name":"World"},{"geoId":42483,"name":"Western Africa"},{"geoId":42484,"name":"Middle Africa"},{"geoId":42487,"name":"Northern Africa"},{"geoId":47590,"name":"Central Asia"},{"geoId":47599,"name":"South-Eastern Asia"},{"geoId":47600,"name":"Eastern Asia"},{"geoId":47603,"name":"Eastern Africa"},{"geoId":47609,"name":"Eastern Europe"},{"geoId":47610,"name":"Southern Europe"},{"geoId":47611,"name":"Middle East"},{"geoId":47614,"name":"Southern Asia"},{"geoId":10026358,"name":"Americas"},{"geoId":10039880,"name":"Caribbean"},{"geoId":10039882,"name":"Northern Europe"},{"geoId":10039883,"name":"Southern Africa"},{"geoId":10210824,"name":"Western Europe"},{"geoId":10210825,"name":"Australia and New Zealand"},{"geoId":161832257,"name":"Latin America and the Caribbean"}],
 zones:[["Dateline Standard Time","International Date Line West",-720],["UTC-11","Fixed UTC offset -11:00",-660],["Aleutian Standard Time","Aleutian Islands",-600],["Hawaiian Standard Time","Honolulu, Hawaii",-600],["Marquesas Standard Time","Marquesas Islands",-570],["Alaskan Standard Time","Anchorage, Alaska",-540],["UTC-09","Fixed UTC offset -09:00",-540],["Pacific Standard Time (Mexico)","Baja California",-480],["UTC-08","Fixed UTC offset -08:00",-480],["Pacific Standard Time","Los Angeles, Seattle",-480],["Mountain Standard Time","Denver, Salt Lake City",-420],["Mountain Standard Time (Mexico)","Mazatlán, La Paz",-420],["US Mountain Standard Time","Phoenix, Arizona",-420],["British Columbia Standard Time","Vancouver, British Columbia",-420],["Yukon Standard Time","Whitehorse, Yukon",-420],["Alberta Standard Time","Calgary, Edmonton, Alberta",-360],["Central Standard Time","Chicago, Dallas",-360],["Easter Island Standard Time","Easter Island",-360],["Central America Standard Time","Guatemala City, Managua",-360],["Central Standard Time (Mexico)","Mexico City, Guadalajara, Monterrey",-360],["Canada Central Standard Time","Regina, Saskatchewan",-360],["SA Pacific Standard Time","Bogotá, Lima, Quito",-300],["Eastern Standard Time (Mexico)","Cancún, Chetumal",-300],["Haiti Standard Time","Haiti",-300],["Cuba Standard Time","Havana",-300],["US Eastern Standard Time","Indianapolis",-300],["Eastern Standard Time","New York, Toronto",-300],["Turks And Caicos Standard Time","Turks and Caicos",-300],["Manitoba Standard Time","Winnipeg, Manitoba",-300],["Venezuela Standard Time","Caracas",-240],["Central Brazilian Standard Time","Cuiaba",-240],["Atlantic Standard Time","Halifax",-240],["SA Western Standard Time","La Paz, Georgetown, Manaus, San Juan",-240],["Pacific SA Standard Time","Santiago",-240],["Newfoundland Standard Time","Newfoundland",-210],["Tocantins Standard Time","Araguaina",-180],["Paraguay Standard Time","Asuncion",-180],["E. South America Standard Time","Brasilia",-180],["Argentina Standard Time","Buenos Aires",-180],["SA Eastern Standard Time","Cayenne, Fortaleza",-180],["Montevideo Standard Time","Montevideo",-180],["Magallanes Standard Time","Punta Arenas, Coyhaique",-180],["Saint Pierre Standard Time","Saint Pierre and Miquelon",-180],["Bahia Standard Time","Salvador",-180],["UTC-02","Fixed UTC offset -02:00",-120],["Mid-Atlantic Standard Time","Mid-Atlantic (legacy)",-120],["Greenland Standard Time","Nuuk, Greenland",-120],["Azores Standard Time","Azores",-60],["Cape Verde Standard Time","Cabo Verde",-60],["UTC","Coordinated Universal Time",0],["GMT Standard Time","London, Dublin, Edinburgh, Lisbon",0],["Greenwich Standard Time","Reykjavík, Monrovia",0],["Sao Tome Standard Time","Sao Tome",0],["W. Europe Standard Time","Amsterdam, Berlin, Bern, Rome, Stockholm, Vienna",60],["Romance Standard Time","Brussels, Copenhagen, Madrid, Paris",60],["Central Europe Standard Time","Budapest, Belgrade, Bratislava, Ljubljana, Prague",60],["Morocco Standard Time","Casablanca",60],["W. Central Africa Standard Time","Lagos, Luanda",60],["Central European Standard Time","Warsaw, Sarajevo, Skopje, Zagreb",60],["Middle East Standard Time","Beirut",120],["GTB Standard Time","Bucharest, Athens",120],["Egypt Standard Time","Cairo",120],["E. Europe Standard Time","Chisinau",120],["West Bank Standard Time","Hebron, Gaza",120],["FLE Standard Time","Helsinki, Kyiv, Riga, Sofia, Tallinn, Vilnius",120],["Israel Standard Time","Jerusalem",120],["South Africa Standard Time","Johannesburg, Pretoria, Harare",120],["South Sudan Standard Time","Juba",120],["Kaliningrad Standard Time","Kaliningrad",120],["Sudan Standard Time","Khartoum",120],["Libya Standard Time","Tripoli",120],["Namibia Standard Time","Windhoek",120],["Jordan Standard Time","Amman",180],["Arabic Standard Time","Baghdad",180],["Syria Standard Time","Damascus",180],["Turkey Standard Time","Istanbul",180],["Belarus Standard Time","Minsk",180],["Russian Standard Time","Moscow, St. Petersburg",180],["E. Africa Standard Time","Nairobi",180],["Arab Standard Time","Riyadh, Kuwait",180],["Volgograd Standard Time","Volgograd",180],["Iran Standard Time","Tehran",210],["Arabian Standard Time","Abu Dhabi, Muscat",240],["Astrakhan Standard Time","Astrakhan, Ulyanovsk",240],["Azerbaijan Standard Time","Baku",240],["Mauritius Standard Time","Port Louis",240],["Russia Time Zone 3","Samara, Izhevsk",240],["Saratov Standard Time","Saratov",240],["Georgian Standard Time","Tbilisi",240],["Caucasus Standard Time","Yerevan",240],["Afghanistan Standard Time","Kabul",270],["West Asia Standard Time","Ashgabat, Tashkent",300],["Ekaterinburg Standard Time","Ekaterinburg",300],["Pakistan Standard Time","Islamabad, Karachi",300],["Qyzylorda Standard Time","Qyzylorda, Astana",300],["India Standard Time","New Delhi, Kolkata, Mumbai, Chennai",330],["Sri Lanka Standard Time","Sri Jayawardenepura",330],["Nepal Standard Time","Kathmandu",345],["Central Asia Standard Time","Bishkek",360],["Bangladesh Standard Time","Dhaka",360],["Omsk Standard Time","Omsk",360],["Myanmar Standard Time","Yangon (Rangoon)",390],["SE Asia Standard Time","Bangkok, Hanoi, Jakarta",420],["Altai Standard Time","Barnaul, Gorno-Altaysk",420],["W. Mongolia Standard Time","Hovd",420],["North Asia Standard Time","Krasnoyarsk",420],["N. Central Asia Standard Time","Novosibirsk",420],["Tomsk Standard Time","Tomsk",420],["China Standard Time","Beijing, Shanghai, Chongqing, Hong Kong",480],["North Asia East Standard Time","Irkutsk",480],["W. Australia Standard Time","Perth",480],["Singapore Standard Time","Singapore, Kuala Lumpur",480],["Taipei Standard Time","Taipei",480],["Ulaanbaatar Standard Time","Ulaanbaatar",480],["Aus Central W. Standard Time","Eucla",525],["Transbaikal Standard Time","Chita",540],["North Korea Standard Time","Pyongyang",540],["Korea Standard Time","Seoul",540],["Tokyo Standard Time","Tokyo, Osaka, Sapporo",540],["Yakutsk Standard Time","Yakutsk",540],["Cen. Australia Standard Time","Adelaide",570],["AUS Central Standard Time","Darwin",570],["E. Australia Standard Time","Brisbane",600],["Tasmania Standard Time","Hobart",600],["West Pacific Standard Time","Port Moresby, Guam",600],["AUS Eastern Standard Time","Sydney, Canberra, Melbourne",600],["Vladivostok Standard Time","Vladivostok",600],["Lord Howe Standard Time","Lord Howe Island",630],["Bougainville Standard Time","Bougainville Island",660],["Magadan Standard Time","Magadan",660],["Norfolk Standard Time","Norfolk Island",660],["Sakhalin Standard Time","Sakhalin",660],["Central Pacific Standard Time","Solomon Is., New Caledonia",660],["Russia Time Zone 10","Srednekolymsk, Chokurdakh",660],["New Zealand Standard Time","Auckland, Wellington",720],["Fiji Standard Time","Fiji",720],["UTC+12","Fixed UTC offset +12:00",720],["Russia Time Zone 11","Kamchatka, Anadyr",720],["Kamchatka Standard Time","Petropavlovsk-Kamchatsky (legacy)",720],["Chatham Islands Standard Time","Chatham Islands",765],["UTC+13","Fixed UTC offset +13:00",780],["Tonga Standard Time","Nuku'alofa",780],["Samoa Standard Time","Samoa",780],["Line Islands Standard Time","Kiritimati Island",840]],
 languages:{"1001":{"tag":"ar-LY","label":"Arabic (Libya)"},"1004":{"tag":"zh-SG","label":"Chinese (Singapore)"},"1007":{"tag":"de-LU","label":"German (Luxembourg)"},"1009":{"tag":"en-CA","label":"English (Canada)"},"1401":{"tag":"ar-DZ","label":"Arabic (Algeria)"},"1404":{"tag":"zh-MO","label":"Chinese (Macao)"},"1407":{"tag":"de-LI","label":"German (Liechtenstein)"},"1409":{"tag":"en-NZ","label":"English (New Zealand)"},"1801":{"tag":"ar-MA","label":"Arabic (Morocco)"},"1809":{"tag":"en-IE","label":"English (Ireland)"},"2001":{"tag":"ar-OM","label":"Arabic (Oman)"},"2009":{"tag":"en-JM","label":"English (Jamaica)"},"2401":{"tag":"ar-YE","label":"Arabic (Yemen)"},"2409":{"tag":"en-029","label":"English (Caribbean)","reserved":true},"2801":{"tag":"ar-SY","label":"Arabic (Syria)"},"2809":{"tag":"en-BZ","label":"English (Belize)"},"3001":{"tag":"ar-LB","label":"Arabic (Lebanon)"},"3009":{"tag":"en-ZW","label":"English (Zimbabwe)"},"3401":{"tag":"ar-KW","label":"Arabic (Kuwait)"},"3409":{"tag":"en-PH","label":"English (Philippines)"},"3801":{"tag":"ar-AE","label":"Arabic (United Arab Emirates)"},"4001":{"tag":"ar-QA","label":"Arabic (Qatar)"},"4009":{"tag":"en-IN","label":"English (India)"},"4409":{"tag":"en-MY","label":"English (Malaysia)"},"4809":{"tag":"en-SG","label":"English (Singapore)"},"0401":{"tag":"ar-SA","label":"Arabic (Saudi Arabia)"},"0402":{"tag":"bg-BG","label":"Bulgarian (Bulgaria)"},"0403":{"tag":"ca-ES","label":"Catalan (Spain)"},"0404":{"tag":"zh-TW","label":"Chinese (Taiwan)"},"0405":{"tag":"cs-CZ","label":"Czech (Czechia)"},"0406":{"tag":"da-DK","label":"Danish (Denmark)"},"0407":{"tag":"de-DE","label":"German (Germany)"},"0408":{"tag":"el-GR","label":"Greek (Greece)"},"0409":{"tag":"en-US","label":"English (United States)"},"040A":{"tag":"es-ES_tradnl","label":"Spanish (Spain) (traditional sort)"},"040B":{"tag":"fi-FI","label":"Finnish (Finland)"},"040C":{"tag":"fr-FR","label":"French (France)"},"040D":{"tag":"he-IL","label":"Hebrew (Israel)"},"040E":{"tag":"hu-HU","label":"Hungarian (Hungary)"},"040F":{"tag":"is-IS","label":"Icelandic (Iceland)"},"0410":{"tag":"it-IT","label":"Italian (Italy)"},"0411":{"tag":"ja-JP","label":"Japanese (Japan)"},"0412":{"tag":"ko-KR","label":"Korean (South Korea)"},"0413":{"tag":"nl-NL","label":"Dutch (Netherlands)"},"0414":{"tag":"nb-NO","label":"Norwegian Bokmål (Norway)"},"0415":{"tag":"pl-PL","label":"Polish (Poland)"},"0416":{"tag":"pt-BR","label":"Portuguese (Brazil)"},"0417":{"tag":"rm-CH","label":"Romansh (Switzerland)"},"0418":{"tag":"ro-RO","label":"Romanian (Romania)"},"0419":{"tag":"ru-RU","label":"Russian (Russia)"},"041A":{"tag":"hr-HR","label":"Croatian (Croatia)"},"041B":{"tag":"sk-SK","label":"Slovak (Slovakia)"},"041C":{"tag":"sq-AL","label":"Albanian (Albania)"},"041D":{"tag":"sv-SE","label":"Swedish (Sweden)"},"041E":{"tag":"th-TH","label":"Thai (Thailand)"},"041F":{"tag":"tr-TR","label":"Turkish (Türkiye)"},"0420":{"tag":"ur-PK","label":"Urdu (Pakistan)"},"0421":{"tag":"id-ID","label":"Indonesian (Indonesia)"},"0422":{"tag":"uk-UA","label":"Ukrainian (Ukraine)"},"0423":{"tag":"be-BY","label":"Belarusian (Belarus)"},"0424":{"tag":"sl-SI","label":"Slovenian (Slovenia)"},"0425":{"tag":"et-EE","label":"Estonian (Estonia)"},"0426":{"tag":"lv-LV","label":"Latvian (Latvia)"},"0427":{"tag":"lt-LT","label":"Lithuanian (Lithuania)"},"0428":{"tag":"tg-Cyrl-TJ","label":"Tajik (Cyrillic, Tajikistan)"},"0429":{"tag":"fa-IR","label":"Persian (Iran)"},"042A":{"tag":"vi-VN","label":"Vietnamese (Vietnam)"},"042B":{"tag":"hy-AM","label":"Armenian (Armenia)"},"042C":{"tag":"az-Latn-AZ","label":"Azerbaijani (Latin, Azerbaijan)"},"042D":{"tag":"eu-ES","label":"Basque (Spain)"},"042E":{"tag":"hsb-DE","label":"Upper Sorbian (Germany)"},"042F":{"tag":"mk-MK","label":"Macedonian (North Macedonia)"},"0430":{"tag":"st-ZA","label":"Southern Sotho (South Africa)"},"0431":{"tag":"ts-ZA","label":"Tsonga (South Africa)"},"0432":{"tag":"tn-ZA","label":"Tswana (South Africa)"},"0433":{"tag":"ve-ZA","label":"Venda (South Africa)"},"0434":{"tag":"xh-ZA","label":"Xhosa (South Africa)"},"0435":{"tag":"zu-ZA","label":"Zulu (South Africa)"},"0436":{"tag":"af-ZA","label":"Afrikaans (South Africa)"},"0437":{"tag":"ka-GE","label":"Georgian (Georgia)"},"0438":{"tag":"fo-FO","label":"Faroese (Faroe Islands)"},"0439":{"tag":"hi-IN","label":"Hindi (India)"},"043A":{"tag":"mt-MT","label":"Maltese (Malta)"},"043B":{"tag":"se-NO","label":"Northern Sami (Norway)"},"043D":{"tag":"yi-001","label":"Yiddish (World)"},"043E":{"tag":"ms-MY","label":"Malay (Malaysia)"},"043F":{"tag":"kk-KZ","label":"Kazakh (Kazakhstan)"},"0440":{"tag":"ky-KG","label":"Kyrgyz (Kyrgyzstan)"},"0441":{"tag":"sw-KE","label":"Swahili (Kenya)"},"0442":{"tag":"tk-TM","label":"Turkmen (Turkmenistan)"},"0443":{"tag":"uz-Latn-UZ","label":"Uzbek (Latin, Uzbekistan)"},"0444":{"tag":"tt-RU","label":"Tatar (Russia)"},"0445":{"tag":"bn-IN","label":"Bangla (India)"},"0446":{"tag":"pa-IN","label":"Punjabi (India)"},"0447":{"tag":"gu-IN","label":"Gujarati (India)"},"0448":{"tag":"or-IN","label":"Odia (India)"},"0449":{"tag":"ta-IN","label":"Tamil (India)"},"044A":{"tag":"te-IN","label":"Telugu (India)"},"044B":{"tag":"kn-IN","label":"Kannada (India)"},"044C":{"tag":"ml-IN","label":"Malayalam (India)"},"044D":{"tag":"as-IN","label":"Assamese (India)"},"044E":{"tag":"mr-IN","label":"Marathi (India)"},"044F":{"tag":"sa-IN","label":"Sanskrit (India)"},"0450":{"tag":"mn-MN","label":"Mongolian (Mongolia)"},"0451":{"tag":"bo-CN","label":"Tibetan (China)"},"0452":{"tag":"cy-GB","label":"Welsh (United Kingdom)"},"0453":{"tag":"km-KH","label":"Khmer (Cambodia)"},"0454":{"tag":"lo-LA","label":"Lao (Laos)"},"0455":{"tag":"my-MM","label":"Burmese (Myanmar [Burma])"},"0456":{"tag":"gl-ES","label":"Galician (Spain)"},"0457":{"tag":"kok-IN","label":"Konkani (India)"},"045A":{"tag":"syr-SY","label":"Syriac (Syria)"},"045B":{"tag":"si-LK","label":"Sinhala (Sri Lanka)"},"045C":{"tag":"chr-Cher-US","label":"Cherokee (Cherokee, United States)"},"045D":{"tag":"iu-Cans-CA","label":"Inuktitut (Unified Canadian Aboriginal Syllabics, Canada)"},"045E":{"tag":"am-ET","label":"Amharic (Ethiopia)"},"045F":{"tag":"tzm-Arab-MA","label":"Central Atlas Tamazight (Arabic, Morocco)"},"0461":{"tag":"ne-NP","label":"Nepali (Nepal)"},"0462":{"tag":"fy-NL","label":"Western Frisian (Netherlands)"},"0463":{"tag":"ps-AF","label":"Pashto (Afghanistan)"},"0464":{"tag":"fil-PH","label":"Filipino (Philippines)"},"0465":{"tag":"dv-MV","label":"Divehi (Maldives)"},"0467":{"tag":"ff-NG","label":"Fulah (Nigeria)"},"0468":{"tag":"ha-Latn-NG","label":"Hausa (Latin, Nigeria)"},"046A":{"tag":"yo-NG","label":"Yoruba (Nigeria)"},"046B":{"tag":"quz-BO","label":"Quechua (Bolivia)"},"046C":{"tag":"nso-ZA","label":"Northern Sotho (South Africa)"},"046D":{"tag":"ba-RU","label":"Bashkir (Russia)"},"046E":{"tag":"lb-LU","label":"Luxembourgish (Luxembourg)"},"046F":{"tag":"kl-GL","label":"Greenlandic (Greenland)"},"0470":{"tag":"ig-NG","label":"Igbo (Nigeria)"},"0471":{"tag":"kr-Latn-NG","label":"Kanuri (Latin, Nigeria)"},"0472":{"tag":"om-ET","label":"Oromo (Ethiopia)"},"0473":{"tag":"ti-ET","label":"Tigrinya (Ethiopia)"},"0474":{"tag":"gn-PY","label":"Guarani (Paraguay)"},"0475":{"tag":"haw-US","label":"Hawaiian (United States)"},"0476":{"tag":"la-VA","label":"Latin (Vatican City)"},"0477":{"tag":"so-SO","label":"Somali (Somalia)"},"0478":{"tag":"ii-CN","label":"Yi (China)"},"047A":{"tag":"arn-CL","label":"Mapuche (Chile)"},"047C":{"tag":"moh-CA","label":"Mohawk (Canada)"},"047E":{"tag":"br-FR","label":"Breton (France)"},"0480":{"tag":"ug-CN","label":"Uyghur (China)"},"0481":{"tag":"mi-NZ","label":"Māori (New Zealand)"},"0482":{"tag":"oc-FR","label":"Occitan (France)"},"0483":{"tag":"co-FR","label":"Corsican (France)"},"0484":{"tag":"gsw-FR","label":"Alsatian (France)"},"0485":{"tag":"sah-RU","label":"Sakha (Russia)"},"0487":{"tag":"rw-RW","label":"Kinyarwanda (Rwanda)"},"0488":{"tag":"wo-SN","label":"Wolof (Senegal)"},"048C":{"tag":"prs-AF","label":"Persian (Afghanistan)"},"0491":{"tag":"gd-GB","label":"Scottish Gaelic (United Kingdom)"},"0492":{"tag":"ku-Arab-IQ","label":"Kurdish (Arabic, Iraq)"},"0801":{"tag":"ar-IQ","label":"Arabic (Iraq)"},"0804":{"tag":"zh-CN","label":"Chinese (China)"},"0807":{"tag":"de-CH","label":"German (Switzerland)"},"0809":{"tag":"en-GB","label":"English (United Kingdom)"},"080A":{"tag":"es-MX","label":"Spanish (Mexico)"},"080C":{"tag":"fr-BE","label":"French (Belgium)"},"0810":{"tag":"it-CH","label":"Italian (Switzerland)"},"0813":{"tag":"nl-BE","label":"Dutch (Belgium)"},"0814":{"tag":"nn-NO","label":"Norwegian Nynorsk (Norway)"},"0816":{"tag":"pt-PT","label":"Portuguese (Portugal)"},"0818":{"tag":"ro-MD","label":"Romanian (Moldova)"},"0819":{"tag":"ru-MD","label":"Russian (Moldova)"},"081A":{"tag":"sr-Latn-CS","label":"Serbian (Latin, Serbia and Montenegro)"},"081D":{"tag":"sv-FI","label":"Swedish (Finland)"},"0820":{"tag":"ur-IN","label":"Urdu (India)"},"082E":{"tag":"dsb-DE","label":"Lower Sorbian (Germany)"},"0832":{"tag":"tn-BW","label":"Tswana (Botswana)"},"083B":{"tag":"se-SE","label":"Northern Sami (Sweden)"},"083C":{"tag":"ga-IE","label":"Irish (Ireland)"},"083E":{"tag":"ms-BN","label":"Malay (Brunei)"},"0845":{"tag":"bn-BD","label":"Bangla (Bangladesh)"},"0846":{"tag":"pa-Arab-PK","label":"Punjabi (Arabic, Pakistan)"},"0849":{"tag":"ta-LK","label":"Tamil (Sri Lanka)"},"0859":{"tag":"sd-Arab-PK","label":"Sindhi (Arabic, Pakistan)"},"085D":{"tag":"iu-Latn-CA","label":"Inuktitut (Latin, Canada)"},"085F":{"tag":"tzm-Latn-DZ","label":"Central Atlas Tamazight (Latin, Algeria)"},"0860":{"tag":"ks-Deva-IN","label":"Kashmiri (Devanagari, India)"},"0861":{"tag":"ne-IN","label":"Nepali (India)"},"0867":{"tag":"ff-Latn-SN","label":"Fulah (Latin, Senegal)"},"086B":{"tag":"quz-EC","label":"Quechua (Ecuador)"},"0873":{"tag":"ti-ER","label":"Tigrinya (Eritrea)"},"0C01":{"tag":"ar-EG","label":"Arabic (Egypt)"},"0C04":{"tag":"zh-HK","label":"Chinese (Hong Kong)"},"0C07":{"tag":"de-AT","label":"German (Austria)"},"0C09":{"tag":"en-AU","label":"English (Australia)"},"0C0A":{"tag":"es-ES","label":"Spanish (Spain)"},"0C0C":{"tag":"fr-CA","label":"French (Canada)"},"0C1A":{"tag":"sr-Cyrl-CS","label":"Serbian (Cyrillic, Serbia and Montenegro)"},"0C3B":{"tag":"se-FI","label":"Northern Sami (Finland)"},"0C50":{"tag":"mn-Mong-MN","label":"Mongolian (Mongolian, Mongolia)"},"0C51":{"tag":"dz-BT","label":"Dzongkha (Bhutan)"},"100A":{"tag":"es-GT","label":"Spanish (Guatemala)"},"100C":{"tag":"fr-CH","label":"French (Switzerland)"},"101A":{"tag":"hr-BA","label":"Croatian (Bosnia & Herzegovina)"},"103B":{"tag":"smj-NO","label":"Lule Sami (Norway)"},"105F":{"tag":"tzm-Tfng-MA","label":"Central Atlas Tamazight (Tifinagh, Morocco)"},"140A":{"tag":"es-CR","label":"Spanish (Costa Rica)"},"140C":{"tag":"fr-LU","label":"French (Luxembourg)"},"141A":{"tag":"bs-Latn-BA","label":"Bosnian (Latin, Bosnia & Herzegovina)"},"143B":{"tag":"smj-SE","label":"Lule Sami (Sweden)"},"180A":{"tag":"es-PA","label":"Spanish (Panama)"},"180C":{"tag":"fr-MC","label":"French (Monaco)"},"181A":{"tag":"sr-Latn-BA","label":"Serbian (Latin, Bosnia & Herzegovina)"},"183B":{"tag":"sma-NO","label":"Southern Sami (Norway)"},"1C01":{"tag":"ar-TN","label":"Arabic (Tunisia)"},"1C09":{"tag":"en-ZA","label":"English (South Africa)"},"1C0A":{"tag":"es-DO","label":"Spanish (Dominican Republic)"},"1C0C":{"tag":"fr-029","label":"French (Caribbean)"},"1C1A":{"tag":"sr-Cyrl-BA","label":"Serbian (Cyrillic, Bosnia & Herzegovina)"},"1C3B":{"tag":"sma-SE","label":"Southern Sami (Sweden)"},"200A":{"tag":"es-VE","label":"Spanish (Venezuela)"},"200C":{"tag":"fr-RE","label":"French (Réunion)"},"201A":{"tag":"bs-Cyrl-BA","label":"Bosnian (Cyrillic, Bosnia & Herzegovina)"},"203B":{"tag":"sms-FI","label":"Skolt Sami (Finland)"},"240A":{"tag":"es-CO","label":"Spanish (Colombia)"},"240C":{"tag":"fr-CD","label":"French (Congo - Kinshasa)"},"241A":{"tag":"sr-Latn-RS","label":"Serbian (Latin, Serbia)"},"243B":{"tag":"smn-FI","label":"Inari Sami (Finland)"},"280A":{"tag":"es-PE","label":"Spanish (Peru)"},"280C":{"tag":"fr-SN","label":"French (Senegal)"},"281A":{"tag":"sr-Cyrl-RS","label":"Serbian (Cyrillic, Serbia)"},"2C01":{"tag":"ar-JO","label":"Arabic (Jordan)"},"2C09":{"tag":"en-TT","label":"English (Trinidad & Tobago)"},"2C0A":{"tag":"es-AR","label":"Spanish (Argentina)"},"2C0C":{"tag":"fr-CM","label":"French (Cameroon)"},"2C1A":{"tag":"sr-Latn-ME","label":"Serbian (Latin, Montenegro)"},"300A":{"tag":"es-EC","label":"Spanish (Ecuador)"},"300C":{"tag":"fr-CI","label":"French (Côte d’Ivoire)"},"301A":{"tag":"sr-Cyrl-ME","label":"Serbian (Cyrillic, Montenegro)"},"340A":{"tag":"es-CL","label":"Spanish (Chile)"},"340C":{"tag":"fr-ML","label":"French (Mali)"},"380A":{"tag":"es-UY","label":"Spanish (Uruguay)"},"380C":{"tag":"fr-MA","label":"French (Morocco)"},"3C01":{"tag":"ar-BH","label":"Arabic (Bahrain)"},"3C09":{"tag":"en-HK","label":"English (Hong Kong)"},"3C0A":{"tag":"es-PY","label":"Spanish (Paraguay)"},"3C0C":{"tag":"fr-HT","label":"French (Haiti)"},"400A":{"tag":"es-BO","label":"Spanish (Bolivia)"},"440A":{"tag":"es-SV","label":"Spanish (El Salvador)"},"480A":{"tag":"es-HN","label":"Spanish (Honduras)"},"4C09":{"tag":"en-AE","label":"English (United Arab Emirates)"},"4C0A":{"tag":"es-NI","label":"Spanish (Nicaragua)"},"500A":{"tag":"es-PR","label":"Spanish (Puerto Rico)"},"540A":{"tag":"es-US","label":"Spanish (United States)"},"5C0A":{"tag":"es-CU","label":"Spanish (Cuba)"},"0803":{"tag":"ca-ES-valencia","label":"Valencian (Spain)"},"0C6B":{"tag":"quz-PE","label":"Quechua (Peru)"},"0460":{"tag":"ks-Arab","label":"Kashmiri (Arabic)"},"082C":{"tag":"az-Cyrl-AZ","label":"Azerbaijani (Cyrillic, Azerbaijan)","reserved":true},"0486":{"tag":"quc-Latn-GT","label":"Kʼicheʼ (Latin, Guatemala)","reserved":true},"0850":{"tag":"mn-Mong-CN","label":"Mongolian (Mongolian, China)","reserved":true},"0479":{"tag":"pap-029","label":"Papiamento (Caribbean)","reserved":true},"580A":{"tag":"es-419","label":"Spanish (Latin America)","reserved":true},"0843":{"tag":"uz-Cyrl-UZ","label":"Uzbek (Cyrillic, Uzbekistan)","reserved":true}},
 layouts:{"00140C00":"ADLaM","0000041C":"Albanian","00000401":"Arabic (101)","00030401":"Arabic (101, Legacy)","00010401":"Arabic (102)","00020401":"Arabic (102) AZERTY","0000042B":"Armenian Eastern (Legacy)","0002042B":"Armenian Phonetic","0003042B":"Armenian Typewriter","0001042B":"Armenian Western (Legacy)","0000044D":"Assamese - INSCRIPT","0001042C":"Azerbaijani (Standard)","0000082C":"Azerbaijani Cyrillic","0000042C":"Azerbaijani Latin","00000445":"Bangla","00020445":"Bangla - INSCRIPT","00010445":"Bangla - INSCRIPT (Legacy)","0000046D":"Bashkir","00000423":"Belarusian","0001080C":"Belgian (Comma)","00000813":"Belgian (Period)","0000080C":"Belgian French","0000201A":"Bosnian (Cyrillic)","000B0C00":"Buginese","00030402":"Bulgarian","00010402":"Bulgarian (Latin)","00040402":"Bulgarian (Phonetic Traditional)","00020402":"Bulgarian (Phonetic)","00000402":"Bulgarian (Typewriter)","00001009":"Canadian French","00000C0C":"Canadian French (Legacy)","00011009":"Canadian Multilingual Standard","0000085F":"Central Atlas Tamazight","00000492":"Central Kurdish","0000045C":"Cherokee Nation","0001045C":"Cherokee Phonetic","00000804":"Chinese (Simplified) - US","00001004":"Chinese (Simplified, Singapore) - US","00000404":"Chinese (Traditional) - US","00000C04":"Chinese (Traditional, Hong Kong S.A.R.) - US","00001404":"Chinese (Traditional, Macao S.A.R.) - US","00060409":"Colemak","00000405":"Czech","00010405":"Czech (QWERTY)","00020405":"Czech Programmers","00000406":"Danish","00000439":"Devanagari - INSCRIPT","00000465":"Divehi Phonetic","00010465":"Divehi Typewriter","00000413":"Dutch","00000C51":"Dzongkha","00004009":"English (India)","00000425":"Estonian","00000438":"Faeroese","0000040B":"Finnish","0001083B":"Finnish with Sami","0000040C":"French (Legacy, AZERTY)","0001040C":"French (Standard, AZERTY)","0002040C":"French (Standard, BÉPO)","00120C00":"Futhark","00020437":"Georgian (Ergonomic)","00000437":"Georgian (Legacy)","00030437":"Georgian (MES)","00040437":"Georgian (Old Alphabets)","00010437":"Georgian (QWERTY)","00000407":"German","00010407":"German (IBM)","00020407":"German Extended (E1)","00030407":"German Extended (E2)","000C0C00":"Gothic","00000408":"Greek","00010408":"Greek (220)","00030408":"Greek (220) Latin","00020408":"Greek (319)","00040408":"Greek (319) Latin","00050408":"Greek Latin","00060408":"Greek Polytonic","0000046F":"Greenlandic","00000474":"Guarani","00000447":"Gujarati","00000468":"Hausa","00000475":"Hawaiian","0000040D":"Hebrew","0002040D":"Hebrew (Standard)","0003040D":"Hebrew (Standard, 2018)","00010439":"Hindi Traditional","0000040E":"Hungarian","0001040E":"Hungarian 101-key","0000040F":"Icelandic","00000470":"Igbo","0000085D":"Inuktitut - Latin","0001045D":"Inuktitut - Naqittaut","0002045D":"Inuktitut - Nattilik","00001809":"Irish","00000410":"Italian","00010410":"Italian (142)","00000411":"Japanese","00110C00":"Javanese","0000044B":"Kannada","0000043F":"Kazakh","00000453":"Khmer","00010453":"Khmer (NIDA)","00000412":"Korean","00000440":"Kyrgyz Cyrillic","00000454":"Lao","0000080A":"Latin American","00000426":"Latvian","00010426":"Latvian (QWERTY)","00020426":"Latvian (Standard)","00070C00":"Lisu (Basic)","00080C00":"Lisu (Standard)","00010427":"Lithuanian","00000427":"Lithuanian IBM","00020427":"Lithuanian Standard","0000046E":"Luxembourgish","0000042F":"Macedonian (North Macedonia)","0001042F":"Macedonian (North Macedonia) - Standard","0000044C":"Malayalam","0000043A":"Maltese 47-Key","0001043A":"Maltese 48-Key","00000481":"Maori","0000044E":"Marathi","00000850":"Mongolian (Mongolian Script)","00000450":"Mongolian Cyrillic","00010C00":"Myanmar (Phonetic order)","00130C00":"Myanmar (Visual order)","00000461":"Nepali","00020C00":"New Tai Lue","00090C00":"N’Ko","00000414":"Norwegian","0000043B":"Norwegian with Sami","00001409":"NZ Aotearoa","00000448":"Odia","00040C00":"Ogham","000D0C00":"Ol Chiki","000F0C00":"Old Italic","00150C00":"Osage","000E0C00":"Osmanya","00000463":"Pashto (Afghanistan)","00000429":"Persian","00050429":"Persian (Standard)","000A0C00":"Phags-pa","00010415":"Polish (214)","00000415":"Polish (Programmers)","00000816":"Portuguese","00000416":"Portuguese (Brazil ABNT)","00010416":"Portuguese (Brazil ABNT2)","00000446":"Punjabi","00000418":"Romanian (Legacy)","00020418":"Romanian (Programmers)","00010418":"Romanian (Standard)","00000419":"Russian","00020419":"Russian - Mnemonic","00010419":"Russian (Typewriter)","00000485":"Sakha","0002083B":"Sami Extended Finland-Sweden","0001043B":"Sami Extended Norway","00011809":"Scottish Gaelic","00000C1A":"Serbian (Cyrillic)","0000081A":"Serbian (Latin)","0000046C":"Sesotho sa Leboa","00000432":"Setswana","0000045B":"Sinhala","0001045B":"Sinhala - Wij 9","0000041B":"Slovak","0001041B":"Slovak (QWERTY)","00000424":"Slovenian","00100C00":"Sora","0001042E":"Sorbian Extended","0002042E":"Sorbian Standard","0000042E":"Sorbian Standard (Legacy)","0000040A":"Spanish","0001040A":"Spanish Variation","0000041A":"Standard","0000041D":"Swedish","0000083B":"Swedish with Sami","0000100C":"Swiss French","00000807":"Swiss German","0000045A":"Syriac","0001045A":"Syriac Phonetic","00030C00":"Tai Le","00000428":"Tajik","00000449":"Tamil","00020449":"Tamil 99","00030449":"Tamil Anjal","00010444":"Tatar","00000444":"Tatar (Legacy)","0000044A":"Telugu","0000041E":"Thai Kedmanee","0002041E":"Thai Kedmanee (non-ShiftLock)","0001041E":"Thai Pattachote","0003041E":"Thai Pattachote (non-ShiftLock)","00000451":"Tibetan (PRC)","00010451":"Tibetan (PRC) - Updated","0000105F":"Tifinagh (Basic)","0001105F":"Tifinagh (Extended)","00020850":"Traditional Mongolian (MNS)","00010850":"Traditional Mongolian (Standard)","0001041F":"Turkish F","0000041F":"Turkish Q","00000442":"Turkmen","00000422":"Ukrainian","00020422":"Ukrainian (Enhanced)","00000809":"United Kingdom","00000452":"United Kingdom Extended","00010409":"United States-Dvorak","00030409":"United States-Dvorak for left hand","00040409":"United States-Dvorak for right hand","00020409":"United States-International","00000420":"Urdu","00000409":"US","00050409":"US English Table for IBM Arabic 238_L","00010480":"Uyghur","00000480":"Uyghur (Legacy)","00000843":"Uzbek Cyrillic","0000042A":"Vietnamese","00000488":"Wolof","0000046A":"Yoruba"},
 imes:{"045E:{7C472071-36A7-4709-88CC-859513E583A9}{9A4E8FC7-76BF-4A63-980D-FADDADF7E987}":"Amharic Input Method 2","0445:{81EA0A17-AA39-455B-BA20-EA79A8F98966}{C7F2F349-36A2-4F2E-977B-5C18BAF1AE7D}":"Bangla Phonetic","0804:{6A498709-E00B-4C45-A018-8F9E4081AE40}{82590C13-F4DD-44F4-BA1D-8667246FDF8E}":"Microsoft Wubi","0804:{81D4E9C9-1D3B-41BC-9E6C-4B40BF79E35E}{FA550B04-5AD7-411F-A5AC-CA038EC515D7}":"Microsoft Pinyin","0404:{531FDEBF-9B4C-4A43-A2AA-960E8FCDC732}{4BDF9F03-C7D3-11D4-B2AB-0080C882687E}":"Microsoft Changjie","0404:{531FDEBF-9B4C-4A43-A2AA-960E8FCDC732}{6024B45F-5C54-11D4-B921-0080C882687E}":"Microsoft Quick","0404:{B115690A-EA02-48D5-A231-E3578D2FDF80}{B2F9C502-1742-11D4-9790-0080C882687E}":"Microsoft Bopomofo","0404:{E429B25A-E5D3-4D1F-9BE3-0C608477E3A1}{037B2C25-480C-4D7F-B027-D6CA6B69788A}":"Chinese Traditional DaYi","0404:{E429B25A-E5D3-4D1F-9BE3-0C608477E3A1}{D38EFF65-AA46-4FD5-91A7-67845FB02F5B}":"Chinese Traditional Array","0447:{81EA0A17-AA39-455B-BA20-EA79A8F98966}{CDB41983-C911-4685-98CC-FC720BBF8FC8}":"Gujarati Phonetic","0439:{81EA0A17-AA39-455B-BA20-EA79A8F98966}{26FA8EBD-97DB-4F65-BF35-5E219EBD0079}":"Hindi Phonetic","0411:{03B5835F-F03C-411B-9CE2-AA23E1171E36}{A76C93D9-5523-4E90-AAFA-4DB112F9AC76}":"Microsoft IME","044B:{81EA0A17-AA39-455B-BA20-EA79A8F98966}{0F420707-90F7-4E1B-B9F2-91FF3CA9D990}":"Kannada Phonetic","0412:{A028AE76-01B1-46C2-99C4-ACD9858AE02F}{B5FE1F02-D5F2-4445-9C03-C568F23C99A1}":"Microsoft IME","0412:{A1E2B86B-924A-4D43-80F6-8A820DF7190F}{B60AF051-257A-46BC-B9D3-84DAD819BAFB}":"Microsoft Old Hangul IME","044C:{81EA0A17-AA39-455B-BA20-EA79A8F98966}{6346F0DC-2FE4-40E6-99D5-7362723C3780}":"Malayalam Phonetic","044E:{81EA0A17-AA39-455B-BA20-EA79A8F98966}{DBEB227A-4EF6-45A6-85B5-B1A03D95BB66}":"Marathi Phonetic","0461:{81EA0A17-AA39-455B-BA20-EA79A8F98966}{7912A487-286C-4825-A608-F676C630B733}":"Hindi Phonetic","0448:{81EA0A17-AA39-455B-BA20-EA79A8F98966}{607EBD43-EA66-4CAC-A0B1-40F1D147364B}":"Odia Phonetic","0446:{81EA0A17-AA39-455B-BA20-EA79A8F98966}{59139512-9763-4E5D-B8E5-0AC1C3BAE1AE}":"Punjabi Phonetic","0449:{81EA0A17-AA39-455B-BA20-EA79A8F98966}{02E8FC61-6A42-4749-8124-68E28105C20E}":"Tamil Anjal","0449:{81EA0A17-AA39-455B-BA20-EA79A8F98966}{045CBA61-4228-4F62-AC0C-F725470D7BFC}":"Tamil Phonetic","0849:{81EA0A17-AA39-455B-BA20-EA79A8F98966}{02E8FC61-6A42-4749-8124-68E28105C20E}":"Tamil Anjal","044A:{81EA0A17-AA39-455B-BA20-EA79A8F98966}{9F0CDC2B-12B2-4776-A144-F79901A9F8DA}":"Telugu Phonetic","0473:{E429B25A-E5D3-4D1F-9BE3-0C608477E3A1}{3CAB88B7-CC3E-46A6-9765-B772AD7761FF}":"Tigrinya Input Method","042A:{C2CB2CF0-AF47-413E-9780-8BC3A3C16068}{591AE943-56BE-48F6-8966-06B43915CC5A}":"Vietnamese Number Key-Based","042A:{C2CB2CF0-AF47-413E-9780-8BC3A3C16068}{5FB02EC5-0A77-4684-B4FA-DEF8A2195628}":"Vietnamese Telex","0478:{E429B25A-E5D3-4D1F-9BE3-0C608477E3A1}{409C8376-007B-4357-AE8E-26316EE3FB0D}":"Yi Input Method"},
 defaults:{"af-NA":"0409:00000409","af-ZA":"0436:00000409","am-ET":"045E:{7C472071-36A7-4709-88CC-859513E583A9}{9A4E8FC7-76BF-4A63-980D-FADDADF7E987}","ar-001":"0409:00000409","ar-AE":"3801:00000401","ar-BH":"3C01:00000401","ar-DZ":"1401:00020401","ar-EG":"0C01:00000401","ar-IQ":"0801:00000401","ar-JO":"2C01:00000401","ar-KW":"3401:00000401","ar-LB":"3001:00000401","ar-LY":"1001:00000401","ar-MA":"1801:00020401","ar-OM":"2001:00000401","ar-QA":"4001:00000401","ar-SA":"0401:00000401","ar-SY":"2801:00000401","ar-TN":"1C01:00020401","ar-YE":"2401:00000401","arn-CL":"047A:0000080A","as-IN":"044D:0000044D","ast-ES":"040A:0000040A","az-Cyrl-AZ":"082C:0000082C","az-Latn-AZ":"042C:0000042C","ba-RU":"046D:0000046D","be-BY":"0423:00000423","bg-BG":"0402:00030402","bn-BD":"0845:00000445","bn-IN":"0445:00020445","bo-CN":"0451:00010451","bo-IN":"0451:00000451","br-FR":"047E:0000040C","brx-IN":"0439:00000439","bs-Cyrl-BA":"201A:0000201A","bs-Latn-BA":"141A:0000041A","ca-AD":"040C:0000040C","ca-ES":"0403:0000040A","ca-ES-valencia":"0803:0000040A","ca-FR":"040C:0000040C","ca-IT":"0410:00000410","ce-RU":"0419:00000419","chr-Cher-US":"045C:0000045C","co-FR":"0483:0000040C","cs-CZ":"0405:00000405","cu-RU":"0419:00000419","cy-GB":"0452:00000452","da-DK":"0406:00000406","da-GL":"0406:00000406","de-AT":"0C07:00000407","de-BE":"080C:0000080C","de-CH":"0807:00000807","de-DE":"0407:00000407","de-IT":"0409:00000409","de-LI":"1407:00000807","de-LU":"1007:00000407","dsb-DE":"082E:0002042E","dv-MV":"0465:00000465","dz-BT":"0C51:00000C51","el-GR":"0408:00000408","en-029":"2409:00000409","en-AT":"0809:00000407","en-AU":"0C09:00000409","en-BE":"080C:0000080C","en-BI":"0809:0000040C","en-BZ":"2809:00000409","en-CA":"1009:00000409","en-CH":"0809:00000407","en-DE":"0809:00000407","en-DK":"0409:00000406","en-FI":"0809:0000040B","en-FK":"0809:00000809","en-GB":"0809:00000809","en-GG":"0809:00000809","en-GI":"0809:00000809","en-HK":"3C09:00000409","en-IE":"1809:00001809","en-IL":"0409:00000409","en-IM":"0809:00000809","en-IN":"4009:00004009","en-JE":"0809:00000809","en-JM":"2009:00000409","en-MT":"0809:00000809","en-MY":"4409:00000409","en-NL":"0809:00020409","en-NZ":"1409:00001409","en-PH":"3409:00000409","en-SE":"0809:0000041D","en-SG":"4809:00000409","en-SI":"0809:00000424","en-TT":"2C09:00000409","en-US":"0409:00000409","en-VG":"0809:00000809","en-ZA":"1C09:00000409","en-ZW":"3009:00000409","es-419":"580A:0000080A","es-AR":"2C0A:0000080A","es-BO":"400A:0000080A","es-BR":"0409:00000409","es-BZ":"0409:00000409","es-CL":"340A:0000080A","es-CO":"240A:0000080A","es-CR":"140A:0000080A","es-CU":"080A:0000080A","es-DO":"1C0A:0000080A","es-EC":"300A:0000080A","es-ES":"0C0A:0000040A","es-GQ":"080A:0000080A","es-GT":"100A:0000080A","es-HN":"480A:0000080A","es-MX":"080A:0000080A","es-NI":"4C0A:0000080A","es-PA":"180A:0000080A","es-PE":"280A:0000080A","es-PH":"080A:0000080A","es-PR":"500A:0000080A","es-PY":"3C0A:0000080A","es-SV":"440A:0000080A","es-US":"540A:0000080A","es-UY":"380A:0000080A","es-VE":"200A:0000080A","et-EE":"0425:00000425","eu-ES":"042D:0000040A","fa-AF":"048C:00050429","fa-IR":"0429:00000429","ff-Adlm":"0409:00000409","ff-Latn-BF":"0409:00000409","ff-Latn-CM":"0488:00000488","ff-Latn-GH":"0488:00000488","ff-Latn-GM":"0488:00000488","ff-Latn-GN":"0488:00000488","ff-Latn-GW":"0488:00000488","ff-Latn-LR":"0488:00000488","ff-Latn-MR":"0488:00000488","ff-Latn-NE":"0488:00000488","ff-Latn-NG":"0488:00000488","ff-Latn-SL":"0488:00000488","ff-Latn-SN":"0867:00000488","ff-NG":"0488:00000488","fi-FI":"040B:0000040B","fil-PH":"0464:00000409","fo-FO":"0438:00000406","fr-BE":"080C:0000080C","fr-CA":"0C0C:00001009","fr-CD":"240C:0000040C","fr-CH":"100C:0000100C","fr-CI":"300C:0000040C","fr-CM":"2C0C:0000040C","fr-FR":"040C:0000040C","fr-HT":"3C0C:0000040C","fr-LU":"140C:0000100C","fr-MA":"380C:0000040C","fr-MC":"180C:0000040C","fr-ML":"340C:0000040C","fr-RE":"200C:0000040C","fr-SN":"280C:0000040C","fur-IT":"0410:00000410","fy-NL":"0462:00020409","ga-GB":"0409:00000409","ga-IE":"083C:00001809","gd-GB":"0491:00011809","gl-ES":"0456:0000040A","gn-PY":"0474:00000474","gsw-CH":"0807:00000807","gsw-FR":"0484:0000040C","gu-IN":"0447:00000447","gv-IM":"0809:00000809","ha-Latn-NG":"0468:00000468","haw-US":"0475:00000475","he-IL":"040D:0002040D","hi-IN":"0439:00010439","hr-BA":"101A:0000041A","hr-HR":"041A:0000041A","hsb-DE":"042E:0002042E","hu-HU":"040E:0000040E","hy-AM":"042B:0002042B","ia-001":"040C:0000040C","id-ID":"0421:00000409","ig-NG":"0470:00000470","ii-CN":"0478:{E429B25A-E5D3-4D1F-9BE3-0C608477E3A1}{409C8376-007B-4357-AE8E-26316EE3FB0D}","is-IS":"040F:0000040F","it-CH":"0810:0000100C","it-IT":"0410:00000410","it-VA":"0409:00000409","iu-Cans-CA":"045D:0001045D","iu-Latn-CA":"085D:0000085D","ja-JP":"0411:{03B5835F-F03C-411B-9CE2-AA23E1171E36}{A76C93D9-5523-4E90-AAFA-4DB112F9AC76}","jv":"0C00:00000409","jv-Java":"0C00:00110C00","ka-GE":"0437:00010437","kk-KZ":"043F:0000043F","kl-GL":"046F:00000406","km-KH":"0453:00000453","kn-IN":"044B:0000044B","ko-KP":"0409:00000409","ko-KR":"0412:{A028AE76-01B1-46C2-99C4-ACD9858AE02F}{B5FE1F02-D5F2-4445-9C03-C568F23C99A1}","kok-IN":"0457:00000439","ks-Arab":"0420:00000420","ks-Deva-IN":"0439:00010439","ksh-DE":"0407:00000407","ku-Arab-IQ":"0492:00000492","kw-GB":"0809:00000809","ky-KG":"0440:00000440","lb-LU":"046E:0000046E","lo-LA":"0454:00000454","lrc-IQ":"0801:00000401","lt-LT":"0427:00010427","lv-LV":"0426:00020426","mg":"0C00:0000040C","mi-NZ":"0481:00000481","mk-MK":"042F:0001042F","ml-IN":"044C:0000044C","mn-MN":"0450:00000450","mn-Mong-CN":"0850:00010850","mn-Mong-MN":"0C50:00010850","mni-IN":"4009:00004009","moh-CA":"047C:00000409","mr-IN":"044E:0000044E","ms-BN":"083E:00000409","ms-ID":"0409:00000409","ms-MY":"043E:00000409","ms-SG":"0409:00000409","mt-MT":"043A:0000043A","my-MM":"0455:00130C00","mzn-IR":"0429:00000429","nb-NO":"0414:00000414","ne-IN":"0861:00000461","ne-NP":"0461:00000461","nl-AW":"0409:00020409","nl-BE":"0813:00000813","nl-BQ":"0409:00020409","nl-CW":"0409:00020409","nl-NL":"0413:00020409","nl-SR":"0409:00020409","nl-SX":"0409:00020409","nn-NO":"0814:00000414","nqo":"0C00:00090C00","nso-ZA":"046C:0000046C","oc-FR":"0482:0000040C","om-ET":"0472:00000409","om-KE":"0409:00000409","or-IN":"0448:00000448","os":"0419:00000419","pa-Arab-PK":"0846:00000420","pa-IN":"0446:00000446","pap-029":"0479:00000409","pl-PL":"0415:00000415","prg-001":"0407:00000407","prs-AF":"048C:00050429","ps-AF":"0463:00000463","ps-PK":"0409:00000409","pt-AO":"0816:00000816","pt-BR":"0416:00000416","pt-CH":"0409:00000409","pt-CV":"0816:00000816","pt-GQ":"0409:00000409","pt-GW":"0816:00000816","pt-LU":"0409:00000409","pt-MO":"0816:00000816","pt-MZ":"0816:00000816","pt-PT":"0816:00000816","pt-ST":"0816:00000816","pt-TL":"0816:00000816","quc-Latn-GT":"0486:0000080A","quz-BO":"046B:0000080A","quz-EC":"086B:0000080A","quz-PE":"0C6B:0000080A","rm-CH":"0417:00000807","ro-MD":"0818:00010418","ro-RO":"0418:00010418","ru-MD":"0409:00000409","ru-RU":"0419:00000419","rw-RW":"0487:00000409","sa-IN":"044F:00000439","sah-RU":"0485:00000485","sd-Arab-PK":"0859:00000420","sd-Deva-IN":"0439:00010439","se-FI":"0C3B:0001083B","se-NO":"043B:0000043B","se-SE":"083B:0000083B","shi-Latn-MA":"085F:0000085F","shi-Tfng-MA":"105F:0000105F","si-LK":"045B:0000045B","sk-SK":"041B:0000041B","sl-SI":"0424:00000424","sma-NO":"183B:0000043B","sma-SE":"1C3B:0000083B","smj-NO":"103B:0000043B","smj-SE":"143B:0000083B","smn-FI":"243B:0001083B","sms-FI":"203B:0001083B","sn":"0C00:00000409","so-DJ":"0409:00000409","so-ET":"0409:00000409","so-KE":"0409:00000409","so-SO":"0477:00000409","sq-AL":"041C:0000041C","sq-XK":"0409:00000409","sr-Cyrl-BA":"1C1A:00000C1A","sr-Cyrl-ME":"301A:00000C1A","sr-Cyrl-RS":"281A:00000C1A","sr-Cyrl-XK":"0409:00000409","sr-Latn-BA":"181A:0000081A","sr-Latn-ME":"2C1A:0000081A","sr-Latn-RS":"241A:0000081A","sr-Latn-XK":"0409:00000409","st-LS":"0409:00000409","st-ZA":"0430:00000409","sv-FI":"081D:0000041D","sv-SE":"041D:0000041D","sw-CD":"0409:00000409","sw-KE":"0441:00000409","sw-TZ":"0409:00000409","sw-UG":"0409:00000409","syr-SY":"045A:0000045A","ta-IN":"0449:00020449","ta-LK":"0849:00020449","ta-MY":"0449:00020449","ta-SG":"0449:00020449","te-IN":"044A:0000044A","tg-Cyrl-TJ":"0428:00000428","th-TH":"041E:0000041E","ti-ET":"0473:{E429B25A-E5D3-4D1F-9BE3-0C608477E3A1}{3CAB88B7-CC3E-46A6-9765-B772AD7761FF}","tk-TM":"0442:00000442","tn-BW":"0832:00000432","tn-ZA":"0432:00000432","tr-TR":"041F:0000041F","ts-ZA":"0431:00000409","tt-RU":"0444:00010444","tzm-Arab-MA":"1801:00020401","tzm-Latn-DZ":"085F:0000085F","tzm-Tfng-MA":"105F:0000105F","ug-CN":"0480:00010480","uk-UA":"0422:00020422","ur-IN":"0820:00000420","ur-PK":"0420:00000420","uz-Arab-AF":"0463:00000463","uz-Cyrl-UZ":"0843:00000843","uz-Latn-UZ":"0443:00000409","vi-VN":"042A:{C2CB2CF0-AF47-413E-9780-8BC3A3C16068}{5FB02EC5-0A77-4684-B4FA-DEF8A2195628}","wae-CH":"0807:00000807","wo-SN":"0488:00000488","xh-ZA":"0434:00000409","yo-NG":"046A:0000046A","zgh":"0C00:0000105F","zh-CN":"0804:{81D4E9C9-1D3B-41BC-9E6C-4B40BF79E35E}{FA550B04-5AD7-411F-A5AC-CA038EC515D7}","zh-Hans-HK":"0409:00000409","zh-Hans-MO":"0409:00000409","zh-Hant":"0404:{531FDEBF-9B4C-4A43-A2AA-960E8FCDC732}{6024B45F-5C54-11D4-B921-0080C882687E}","zh-TW":"0404:{B115690A-EA02-48D5-A231-E3578D2FDF80}{B2F9C502-1742-11D4-9790-0080C882687E}","zu-ZA":"0435:00000409"},
 secondary:["0409:00000406","0409:00000409","0409:00020409","040C:0000040C","040D:0002040D","0419:00000419","0429:00050429","042A:0000042A","042A:{C2CB2CF0-AF47-413E-9780-8BC3A3C16068}{591AE943-56BE-48F6-8966-06B43915CC5A}","042B:0003042B","042C:0000042C","043E:00000409","0443:00000409","045C:0001045C","0804:{81D4E9C9-1D3B-41BC-9E6C-4B40BF79E35E}{FA550B04-5AD7-411F-A5AC-CA038EC515D7}","0807:00000807","0809:00000809","0810:00000410","082C:0000082C","1009:00000409","1009:00001009","100C:0000100C","1409:00000481","140C:0000040C","141A:0000041A","4009:00004009","4809:00000409"]
};
catalog.display=catalog.display.map(([id,name,base,offline])=>({id,name,base,offline}));
catalog.zones=catalog.zones.map(([id,name,offsetMinutes])=>({id,name,offsetMinutes}));
catalog.locales=catalog.locales.map(([id,name,system,ansi])=>({id,name,system,ansi}));
const byLabel=(a,b)=>a[1].localeCompare(b[1],'en',{sensitivity:'base'});
const dict=rows=>Object.fromEntries(rows);
const sortDict=rows=>dict(rows.sort(byLabel));
const geoByCode=dict(catalog.regions.map(r=>[r.code,r.geoId]));
const cultureRows=catalog.locales;
const cultures=dict(catalog.display.filter(d=>d.offline).map(d=>[d.id,d.name]));
const regionCodes=sortDict(catalog.regions.map(d=>[d.code,d.name]));
const formatTags=dict(cultureRows.map(d=>[d.id,d.name]));
const klids=sortDict(Object.entries(catalog.layouts));
const langCodes=sortDict(Object.entries(catalog.languages).map(([id,x])=>[id,x.label+' · '+x.tag]));
const zoneLabel=z=>{
 const a=Math.abs(z.offsetMinutes),pad=n=>String(n).padStart(2,'0');
 return '(UTC'+(a?(z.offsetMinutes<0?'-':'+')+pad(Math.floor(a/60))+':'+pad(a%60):'')+') '+z.name
};
const validPair=v=>typeof v==='string'&&/^[0-9A-F]{4}:[0-9A-F]{8}$/.test(v)&&v.length===13&&Object.hasOwn(langCodes,v.slice(0,4))&&Object.hasOwn(klids,v.slice(5));
function pairName(id){
 if(!validPair(id))return id;
 return catalog.languages[id.slice(0,4)].tag+' · '+klids[id.slice(5)]
}
const standardPairs=sortDict([...new Set(['0413:00020409','0409:00020409','0409:00000409','0413:00000413','0407:00000407','0813:00000813','0809:00000809',...Object.values(catalog.defaults),...catalog.secondary])].filter(validPair).map(id=>[id,pairName(id)]));
const sets={
 TimeZone:dict(catalog.zones.map(z=>[z.id,zoneLabel(z)])),
 CountryOrRegion:regionCodes,RegionalFormat:formatTags,SystemLocale:dict(cultureRows.filter(x=>x.system).map(x=>[x.id,x.name])),
 DisplayLanguage:cultures,InputLocale:standardPairs
};
const supplemental={
 CountryOrRegion:[['EH','Western Sahara · EH · No Windows GeoID'],...catalog.otherGeo.map(o=>['#'+o.geoId,o.name+' · GeoID '+o.geoId+' · Reference only'])],
 DisplayLanguage:catalog.display.filter(d=>!d.offline).map(d=>[d.id,d.name+' · '+d.id+' · Appx after sign-in']),
 SystemLocale: cultureRows.filter(d=>!d.system).map(d=>[d.id,d.name+' · '+d.id+(d.ansi===0?' · Unicode only':' · Unverified code page')])
};
const nlNames={};
try{
 const nlCountry=new Intl.DisplayNames(['nl'],{type:'region'});
 const nlLang=new Intl.DisplayNames(['nl'],{type:'language'});
 for(const key of Object.keys(regionCodes))nlNames[key]=nlCountry.of(key);
 for(const key of Object.keys(formatTags))try{nlNames[key]=nlLang.of(key)}catch{}
}catch{}
const secondaryLabel=(k,id)=>k==='CountryOrRegion'?id+' · GeoID '+geoByCode[id]:id;
function previewTip(tag){
 const tip=catalog.defaults[tag];
 if(!tip)return 'Windows chooses the layout for '+tag+'.';
 if(validPair(tip))return klids[tip.slice(5)]+' · '+tip;
 return (catalog.imes[tip]||'Windows input method')+' · '+tag;
}
const fold=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function option(id,text,selected){
 return '<option value="'+esc(id)+'"'+(selected?' selected':'')+'>'+esc(text)+'</option>'
}
// Keep search text and display labels separate from the values saved in a project.
const choiceCache=new Map();
function regionalChoices(kind){
 if(choiceCache.has(kind))return choiceCache.get(kind);
 const items=[];
 function add(value,title,detail,extra='',unavailable=false){
   let utc='';
   if(kind==='TimeZone'){
     const end=title.indexOf(')');
     utc=title.slice(1,end);
     if(utc==='UTC')utc='UTC+00:00';
     title=title.slice(end+2);
   }
   const search=fold([title,detail,utc,extra].join(' '));
   items.push({value,title,detail,utc,search,unavailable});
 }
 const list=kind==='Lang'?langCodes:kind==='Klid'?klids:sets[kind];
 for(const [id,label] of Object.entries(list)){
   const lang=kind==='InputLocale'?catalog.languages[id.slice(0,4)]:kind==='Lang'?catalog.languages[id]:null;
   const alias=lang?lang.label+' '+(nlNames[lang.tag]||''):nlNames[id];
   add(id,label,secondaryLabel(kind,id),alias);
 }
 for(const [key,text] of supplemental[kind]||[]){
   const [title,...detail]=text.split(' · ');
   add(key,title,detail.join(' · '),nlNames[key],true);
 }
 choiceCache.set(kind,items);
 return items
}
function matchRegional(rows,kind,query){
 const typed=fold(query.trim()).replace(/−/g,'-').replace(/\s+/g,' ');
 if(!typed)return rows;
 const offset=kind==='TimeZone'&&typed.match(/^(?:utc\s*)?([+-])\s*(\d{1,2})(?::?(\d{2}))?$/);
 const term=offset?'utc'+offset[1]+offset[2].padStart(2,'0')+':'+(offset[3]||'00'):typed;
 const exact=row=>fold(row.value)===typed||(kind==='CountryOrRegion'&&geoByCode[row.value]?.toString()===typed);
 return rows.filter(row=>row.search.includes(term)||exact(row)).sort((a,b)=>Number(exact(b))-Number(exact(a)));
}
function invalidName(s){
 if(typeof s!=='string'||!s.length)return 'Enter a computer name or cancel this change.';
 if(s.length>15)return 'Use at most 15 ASCII characters.';
 if(/[^A-Za-z0-9-]/.test(s)||s.startsWith('-')||s.endsWith('-'))return 'Use letters, digits and internal hyphens only.';
 if(/^\d+$/.test(s))return 'The name cannot contain only digits.';
 return ''
}
const exampleSerial='DEMO004193HH';
const unassigned=/^(0+|F+|TOBEFILLEDBYOEM|DEFAULTSTRING|SYSTEMSERIALNUMBER|SERIALNUMBER|NOTAPPLICABLE|NOTAVAILABLE|NOTSPECIFIED|NONE|UNKNOWN|OEM|NA|INVALID|UNDEFINED|NOSERIALNUMBER)$/;
function digits(n){
 const bytes=new Uint8Array(24);
 let value='';
 while(value.length<n){
   crypto.getRandomValues(bytes);
   for(const byte of bytes)if(byte<250&&value.length<n)value+=String(byte%10);
 }
 return value
}
function parseRule(text){
 if(typeof text!=='string'||text.length<1||text.length>80||/[^a-zA-Z0-9%:-]/.test(text))throw Error('Use letters, digits, internal hyphens and supported tokens.');
 const rule=text.toUpperCase();
 const st=rule.match(/%SERIAL(?::(?:FIRST|LAST):(?:[1-9]|1[0-5])|:[1-9][0-9]{0,2}-[1-9][0-9]{0,2})?%/g)||[];
 const rt=rule.match(/%RAND:(?:[1-9]|1[0-5])%/g)||[];
 if(st.length>1||rt.length>1)throw Error('Use at most one serial token and one random token.');
 const serial=st[0]||'',random=rt[0]||'';
 const literal=rule.replace(serial,'').replace(random,'');
 if(/[^A-Z0-9-]/.test(literal))throw Error('Check the tokens. Try %SERIAL:LAST:6%, %SERIAL:3-8% or %RAND:6%.');
 if(rule.startsWith('-')||rule.endsWith('-'))throw Error('Keep hyphens inside the name.');
 const count=random?Number(random.slice(6,-1)):0;
 const space=15-literal.length-count;
 let mode='off',start=0,end=0,n=0;
 if(serial){
    const bits=serial.slice(1,-1).split(':');
    if(bits.length===1)mode='auto';
    if(bits.length===2){
       mode='range';[start,end]=bits[1].split('-').map(Number);
       if(end<start)throw Error('The end position must be at least the start position.');
       n=end-start+1
    }
    if(bits.length===3){mode=bits[1].toLowerCase();n=Number(bits[2])}
    if(space<1)throw Error('Leave at least one of the 15 positions for the serial number.');
    if(n>space)throw Error('Only '+space+' positions remain. Shorten the selection or choose Auto-fit.');
 }else{
    if(space<0)throw Error('The name exceeds 15 characters. Shorten the fixed text or request fewer digits.');
    if(!/[^0-9]/.test(literal))throw Error('A name cannot contain only digits. Add a prefix such as PC-.');
 }
 return {rule,serial,random,count,space,mode,start,end,n}
}
function nameResult(template,raw,randomValue){
 const x=parseRule(template);
 let serial='',part='',offset=0;
 if(x.serial){
   serial=String(raw??'').replace(/[^a-zA-Z0-9]/g,'').toUpperCase();
   if(!serial||unassigned.test(serial))throw Error('The serial number is empty or a manufacturer placeholder. Use a valid value or select Ask in WinPE.');
   if((x.mode==='range'?x.end:x.n)>serial.length)throw Error('This serial has only '+serial.length+' usable characters. Check the requested selection.');
   const take=x.n||Math.min(x.space,serial.length);
   offset=x.mode==='range'?x.start-1:x.mode==='first'?0:serial.length-take;
   part=serial.slice(offset,offset+take)
 }
 const rnd=x.random?(randomValue??digits(x.count)).slice(0,x.count):'';
 let name=x.rule;
 if(x.serial)name=name.replace(x.serial,part);
 if(x.random)name=name.replace(x.random,rnd);
 const issue=invalidName(name);
 if(issue)throw Error(issue);
 return {...x,name,part,offset,clean:serial,randomDigits:rnd}
}

const autoHelp='For Windows Autopilot and device preparation, configure only the time zone here.';
const outside='Use this setting only for deployments without Windows Autopilot or device preparation.';
const keys={timeZone:'TimeZone',countryOrRegion:'CountryOrRegion',regionalFormat:'RegionalFormat',systemLocale:'SystemLocale',displayLanguage:'DisplayLanguage',inputLocale:'InputLocale'};
const labels={TimeZone:'Time zone',CountryOrRegion:'Country or region',RegionalFormat:'Regional format',SystemLocale:'System locale',DisplayLanguage:'Display language',InputLocale:'Keyboard layout',Lang:'Input language',Klid:'Keyboard layout'};
const explanations={
 TimeZone:'Sets the local clock and daylight saving rules. You can set just the time zone.',
 CountryOrRegion:'Sets the home location Windows uses for local content and services.',
 RegionalFormat:'Controls how Windows shows dates, times, numbers and currency.',
 SystemLocale:'Controls how older, non-Unicode apps read text. Leave this unchanged unless an app needs it.',
 DisplayLanguage:'Sets the language of Windows menus and dialogs. The language pack must be in the image.',
 InputLocale:'Controls which characters the keys type. The first layout is the default.',
 Lang:'Choose the language Windows associates with this keyboard.',
 Klid:'Choose the key layout to use with that input language.'
};
const help={
 TimeZone:'Search for a city, UTC offset or Windows ID. Offsets show standard time. '+autoHelp,
 CountryOrRegion:'For example, choose Belgium as the home location and Dutch for Windows menus. The country code maps to a Windows geographic ID (GeoID). '+autoHelp,
 RegionalFormat:'For example, English (United States) shows a date as 12/31/2027. Dutch (Netherlands) shows 31-12-2027. The menu language stays the same. '+autoHelp,
 SystemLocale:'Match display language follows the language selected above. Choosing a specific locale keeps it fixed. The Windows image must support its code page. '+autoHelp,
 DisplayLanguage:'Choose a language already installed in the Windows image. This step does not install language packs. AppX languages are only available after sign-in. '+autoHelp,
 InputLocale:'For example, pair Dutch with a US-International keyboard. Add up to 16 distinct combinations and move the preferred one to the top. '+autoHelp
};
const searchHints={
 TimeZone:'Search by city, UTC offset or Windows ID',
 CountryOrRegion:'Search by country, region, code or GeoID',
 InputLocale:'Search by language, keyboard or code',
 Klid:'Search by keyboard name or code'
};
function field(id,label,control,hint=''){
 return '<div class="field component-help-field"><div class="component-list-label"><label for="'+id+'">'+esc(label)+'</label>'+
 (hint?FoundationHelp.control(label,id,esc(hint)):'')+'</div>'+control+'</div>';
}
function check(id,label,checked,hint,disabled=false){
 return '<div class="component-help-field component-check-help"><label class="inlinecheck"><input id="'+id+'" type="checkbox"'+(checked?' checked':'')+(disabled?' disabled':'')+'>'+esc(label)+'</label>'+FoundationHelp.control(label,id,esc(hint))+'</div>';
}
function select(id,rows,value){
 return '<select id="'+id+'">'+rows.map(([key,label])=>option(key,label,value===key)).join('')+'</select>';
}
function strictShape(s,defaults){
 if(!s||typeof s!=='object'||Array.isArray(s)||Object.keys(s).length!==Object.keys(defaults).length)return false;
 return Object.keys(defaults).every(k=>Object.hasOwn(s,k)&&(Array.isArray(defaults[k])?Array.isArray(s[k]):typeof s[k]===typeof defaults[k]));
}
function command(component,s,name,params,switches=[]){
 const errors=component.validate(s);
 if(errors.length)throw Error(errors.join(' '));
 return [{name:'Add-OSDStage'+name,params,dest:true,switches}];
}
const regionalDefaults={timeZone:'',countryOrRegion:'',regionalFormat:'',systemLocale:'',displayLanguage:'',inputLocale:[]};
// Remember the choice in the project. PowerShell receives only a concrete locale.
const matchDisplay='MatchDisplayLanguage';
const systemLocale=s=>s.systemLocale===matchDisplay?s.displayLanguage:s.systemLocale;
const canMatch=language=>Object.hasOwn(sets.DisplayLanguage,language)&&Object.hasOwn(sets.SystemLocale,language);
const follows=s=>s.inputLocale.length===1&&!!s.displayLanguage&&s.inputLocale[0]===s.displayLanguage;
function validateRegion(s){
 if(!strictShape(s,regionalDefaults))return ['Invalid regional settings.'];
 let errors=[];
 for(const [key,kind] of Object.entries(keys)){
   if(key==='systemLocale'&&s.systemLocale===matchDisplay){
     if(!canMatch(s.displayLanguage))errors.push('Choose a supported display language to match the system locale.');
     continue;
   }
   if(key!=='inputLocale'&&s[key]&&!Object.hasOwn(sets[kind],s[key]))errors.push('Select an available '+labels[kind].toLowerCase()+'.');
 }
 const pairs=s.inputLocale;
 if(pairs.length>16||(!follows(s)&&(Array.from(pairs).some(v=>!validPair(v))||new Set(pairs).size!==pairs.length)))
   errors.push('Choose up to 16 unique keyboard layouts or use the display language for automatic configuration.');
 if(!Object.keys(keys).some(k=>s[k].length))errors.push('Choose at least one regional setting.');
 return errors;
}
const icon=path=>'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
function dropdown(kind,value='',id='regional-'+kind,label=labels[kind],action='',allow=true){
 const explain=kind==='InputLocale'&&id!=='regional-layout-0'&&label!==labels[kind]?'':explanations[kind];
 const hint=searchHints[kind]||'Search by language or code';
 const description=explain?'<div class="osdw-caption" id="'+id+'-hint">'+esc(explain)+'</div>':'';
 const name=esc(label);
 return field(id+'-input',label,description+`
   <div class="osdw-select">
     <div class="osdw-combo" data-kind="${kind}">
       <input type="hidden" id="${id}" value="${esc(value)}" data-allow-empty="${allow}">
       <div class="osdw-line">
         ${icon('<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>')}
         <input type="text" id="${id}-input" role="combobox" aria-controls="${id}-list" aria-expanded="false"
           aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="${hint}"${explain?' aria-describedby="'+id+'-hint"':''}>
         <button type="button" class="osdw-clear" aria-label="Clear search" tabindex="-1" hidden>${icon('<path d="M6 6l12 12M6 18 18 6"/>')}</button>
         <button type="button" class="osdw-toggle" aria-label="Show options for ${name}" aria-controls="${id}-list" tabindex="-1">${icon('<path d="m6 9 6 6 6-6"/>')}</button>
       </div>
       <div class="osdw-menu" hidden>
         <div role="listbox" aria-label="${name}" id="${id}-list"></div>
         <div class="osdw-count" role="status"></div>
       </div>
     </div>${action}
   </div>`,help[kind]);
}
function wireSearch(root,{inputLocale:pairs,displayLanguage}){
 const body=root.closest('.dialog-body');
 for(const combo of root.querySelectorAll('.osdw-combo')){
   const kind=combo.dataset.kind,stored=combo.querySelector('input[type=hidden]'),input=combo.querySelector('[role=combobox]');
   const menu=combo.querySelector('.osdw-menu'),list=combo.querySelector('[role=listbox]'),status=combo.querySelector('.osdw-count');
   const clear=combo.querySelector('.osdw-clear'),toggle=combo.querySelector('.osdw-toggle');
   const rows=regionalChoices(kind).slice();
   if(kind==='SystemLocale'){
     const title='Match display language',available=canMatch(displayLanguage);
     rows.unshift({value:matchDisplay,title,search:fold(title),detail:available?displayLanguage:'',
       unavailable:!available,reason:displayLanguage?'This language has no supported system locale.':'Choose a display language first.'});
   }
   if(kind==='InputLocale'&&validPair(stored.value)&&!Object.hasOwn(standardPairs,stored.value)){
     const id=stored.value,title=pairName(id);
     rows.unshift({value:id,title,detail:id,search:fold(title+' '+id+' '+catalog.languages[id.slice(0,4)].label)});
   }
   const additional=kind==='InputLocale'&&pairs.length>0;
   if(stored.dataset.allowEmpty==='true'&&!additional)rows.unshift({value:'',title:'Not configured',search:'not configured'});
   if(additional&&!stored.value)input.placeholder='Choose another layout';
   const blocked=row=>row.unavailable||(kind==='InputLocale'&&row.value!==stored.value&&pairs.includes(row.value));
   const total=rows.filter(row=>row.value&&!blocked(row)).length;
   let results=[],cursor=-1;
   function close(){
     menu.hidden=true;combo.classList.remove('open','above');clear.hidden=true;
     input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');
     toggle.setAttribute('aria-label','Show options for '+list.getAttribute('aria-label'));
     const row=rows.find(item=>item.value===stored.value);
     input.value=row?(row.utc?'('+row.utc+') ':'')+row.title+(row.detail&&!row.utc?' · '+row.detail:''):'';
     input.setSelectionRange(0,0);input.scrollLeft=0;
     list.replaceChildren();results=[];cursor=-1;
   }
   function choose(row){
     if(!row||blocked(row))return;
     const changed=stored.value!==row.value;
     stored.value=row.value;close();input.focus({preventScroll:true});
     if(changed)stored.dispatchEvent(new Event('change',{bubbles:true}));
   }
   function activate(index){
     list.children[cursor]?.classList.remove('active');cursor=index;
     if(index<0){input.removeAttribute('aria-activedescendant');return}
     const option=list.children[index];
     option.classList.add('active');input.setAttribute('aria-activedescendant',option.id);
     const item=option.getBoundingClientRect(),box=list.getBoundingClientRect();
     if(item.top<box.top)list.scrollTop+=item.top-box.top;
     else if(item.bottom>box.bottom)list.scrollTop+=item.bottom-box.bottom;
   }
   function paint(){
     results=matchRegional(rows,kind,input.value);
     clear.hidden=!input.value;
     list.innerHTML=results.map((row,i)=>{
       const disabled=blocked(row);
       const note=row.unavailable?(row.reason||'Unavailable during staging'):disabled?'Already selected':'';
       return `<div role="option" id="${list.id}-${i}" data-value="${esc(row.value)}" data-index="${i}" aria-selected="${row.value===stored.value}" aria-disabled="${!!disabled}">
         ${row.utc?'<span class="osdw-offset">'+esc(row.utc)+'</span>':''}
         <span>${esc(row.title)}${row.detail?'<span class="osdw-id">'+esc(row.detail)+'</span>':''}${note?'<span class="osdw-note">'+note+'</span>':''}</span>
         ${icon('<path d="m5 12 4 4 10-10"/>')}
       </div>`
     }).join('');
     const n=results.filter(row=>row.value&&!blocked(row)).length;
     status.textContent=!results.length?'No matches. Try another name or code.':
       results.length===1&&!results[0].value?'Not configured':n+' of '+total+(kind==='TimeZone'?' time zones':' available options');
     list.scrollTop=0;cursor=-1;
     activate(results.findIndex(row=>input.value.trim()?!blocked(row):row.value===stored.value));
   }
   function open(query=''){
     if(!menu.hidden)return;
     // Keep the search and results together within the scrollable editor.
     const box=combo.getBoundingClientRect(),bounds=body?.getBoundingClientRect()||{top:0,bottom:window.innerHeight};
     const above=box.top-bounds.top,below=bounds.bottom-box.bottom;
     const up=below<270&&above>below;
     combo.classList.toggle('above',up);
     list.style.maxHeight=Math.max(80,Math.min(300,(up?above:below)-48))+'px';
     menu.hidden=false;combo.classList.add('open');input.setAttribute('aria-expanded','true');
     toggle.setAttribute('aria-label','Close options for '+list.getAttribute('aria-label'));
     input.value=query;paint();
   }
   combo.onmousedown=e=>{if(e.target!==input)e.preventDefault()};
   combo.addEventListener('focusout',e=>{if(!combo.contains(e.relatedTarget))close()});
   combo.querySelector('.osdw-line').onclick=e=>{
     input.focus({preventScroll:true});
     if(clear.contains(e.target)){input.value='';paint()}
     else if(toggle.contains(e.target)&&!menu.hidden)close();
     else open();
   };
   list.onclick=e=>{
     const option=e.target.closest('[role=option]');
     if(option)choose(results[Number(option.dataset.index)]);
   };
   input.onbeforeinput=()=>open();
   input.oninput=()=>menu.hidden?open(input.value):paint();
   input.onkeydown=e=>{
     if(e.isComposing)return;
     if(e.key==='Escape'){
       if(!menu.hidden){e.preventDefault();e.stopPropagation();close()}
     }else if(e.key==='Tab')close();
     else if(e.key==='Enter'||(menu.hidden&&e.key===' ')){
       e.preventDefault();
       if(menu.hidden)open();else choose(results[cursor]);
     }else if(e.key==='ArrowDown'||e.key==='ArrowUp'){
       e.preventDefault();
       if(menu.hidden){open();return}
       const step=e.key==='ArrowDown'?1:-1;
       let next=cursor+step;
       while(results[next]&&blocked(results[next]))next+=step;
       if(results[next])activate(next);
     }else if(menu.hidden&&e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey)open();
   };
   close();
 }
}
function localeSummary(s){
 return 'System locale · '+(systemLocale(s)||'Not configured')+(s.systemLocale===matchDisplay?' (matched)':'');
}
function regionalForm(s){
 const one=k=>dropdown(keys[k],s[k]);
 const pairs=s.inputLocale,automatic=follows(s);
 const auto=check('regional-auto','Use the default keyboard for the display language',automatic,
   'Choose a display language first. When it changes, the keyboard follows it automatically. '+autoHelp,!s.displayLanguage);
 const intro='<div class="osdw-intro">Open a list to search by name or code. Leave a field <strong>Not configured</strong> to keep its current setting.</div>';
 const linked=s.displayLanguage?'When enabled, this replaces manual layouts and follows the display language.':'Choose a display language to enable this option.';
 const top=intro+one('timeZone')+one('countryOrRegion')+one('regionalFormat')+one('displayLanguage')+
   '<div class="osdw-auto">'+auto+'<div class="osdw-caption" id="regional-auto-hint">'+linked+'</div></div>';
 const advanced='<details id="regional-advanced" class="osdw-advanced"><summary>Advanced settings'+
   '<span id="regional-locale-summary">'+esc(localeSummary(s))+'</span></summary>'+one('systemLocale')+'</details>';
 if(automatic)return top+'<div class="osdw-example">Default keyboard for '+esc(s.displayLanguage)+' · '+esc(previewTip(s.displayLanguage))+'</div>'+advanced;
 const actions=(i)=>'<div class="component-row-actions">'+[['up','Move up','↑',i===0],['down','Move down','↓',i===pairs.length-1],['delete','Remove layout','×',false]]
 .map(([act,label,text,off])=>'<button type="button" class="component-move" data-ws-move="'+act+'" data-ws-index="'+i+'" aria-label="'+label+' '+(i+1)+'"'+(off?' disabled':'')+'>'+text+'</button>').join('')+'</div>';
 let keyboard=pairs.map((v,i)=>dropdown('InputLocale',v,'regional-layout-'+i,i?'Keyboard layout '+(i+1):'Default keyboard',actions(i),false)).join('');
 if(pairs.length<16){
   keyboard+=dropdown('InputLocale','','regional-next',pairs.length?'Add keyboard layout':'Keyboard layout');
   keyboard+='<details class="osdw-pair"><summary>Combine a language and keyboard layout</summary>'+dropdown('Lang')+dropdown('Klid')+'<button type="button" class="project-action" id="regional-add-pair" disabled>Add combination</button><span class="osdw-example" id="regional-pair" role="status"></span></details>';
 }
 return top+keyboard+advanced;
}
const lastLayouts=new WeakMap();
function mountRegion(root,s,render,updateOutput){
 const $=id=>root.querySelector('#regional-'+id);
 const restart=id=>{
   const expanded=$('advanced').open;
   render();
   $('advanced').open=expanded;
   ($(id+'-input')||$(id))?.focus({preventScroll:true});
 };
 const pairs=s.inputLocale;
 wireSearch(root,s);
 $('advanced').addEventListener('toggle',e=>{
   if(e.target.open&&e.target.contains(document.activeElement))e.target.scrollIntoView({block:'nearest'});
 });
 $('auto').setAttribute('aria-describedby','regional-auto-hint');
 for(const [key,kind] of Object.entries(keys)){
   if(key==='inputLocale')continue;
   $(kind).onchange=e=>{
     const follow=follows(s);
     s[key]=e.target.value;
     if(key==='displayLanguage'){
       if(follow)s.inputLocale=s[key]?[s[key]]:[];
       if(s.systemLocale===matchDisplay&&!canMatch(s.displayLanguage))s.systemLocale='';
       restart(kind);
     }else{
       if(key==='systemLocale')$('locale-summary').textContent=localeSummary(s);
       updateOutput()
     }
   }
 }
 $('auto').onchange=e=>{
   if(e.target.checked){lastLayouts.set(s,pairs.slice());s.inputLocale=[s.displayLanguage]}
   else s.inputLocale=lastLayouts.get(s)?.slice()||[];
   restart('auto')
 };
 if(follows(s))return;
 for(let i=0;i<=pairs.length;i++){
   const select=i===pairs.length?$('next'):$('layout-'+i);
   if(!select)continue;
   select.onchange=()=>{if(select.value){pairs[i]=select.value;restart('layout-'+i)}};
 }
 for(const action of root.querySelectorAll('[data-ws-move]')){
   action.onclick=()=>{
     const i=Number(action.dataset.wsIndex),direction=action.dataset.wsMove;
     let dest=direction==='up'?i-1:i+1;
     if(direction==='delete'){pairs.splice(i,1);dest=Math.min(i,pairs.length-1)}
     else if(dest>=0&&dest<pairs.length)[pairs[i],pairs[dest]]=[pairs[dest],pairs[i]];
     restart(dest<0?'next':'layout-'+dest)
   };
 }
 if(!$('add-pair'))return;
 const combine=()=>$('Lang').value+':'+$('Klid').value;
 $('Lang').onchange=$('Klid').onchange=()=>{
   const v=combine(),dup=pairs.includes(v);
   $('add-pair').disabled=!validPair(v)||dup;
   $('pair').textContent=dup?'Already selected.':validPair(v)?v:'';
 };
 $('add-pair').onclick=()=>{
   const v=combine();
   if(validPair(v)&&!pairs.includes(v)&&pairs.length<16){pairs.push(v);restart('layout-'+(pairs.length-1))}
 };
}
const regional={
 title:'Regional settings',builderId:'RegionalSettings',icon:'regional',description:'Set the time zone, country, regional format, languages and keyboards.',
 defaults:regionalDefaults,validate:validateRegion,form:regionalForm,mount:mountRegion,
 commands(s){
   const params={};
   for(const [key,param] of Object.entries(keys))if(s?.[key]?.length)params[param]=key==='systemLocale'?systemLocale(s):s[key];
   return command(regional,s,'RegionalSettings',params)
 },
 detail(s){
   return [s.timeZone,regionCodes[s.countryOrRegion],s.regionalFormat,s.systemLocale===matchDisplay?'System locale matches display language':s.systemLocale,s.displayLanguage,
     follows(s)?'Automatic keyboard':s.inputLocale.length?s.inputLocale.join(', '):''].filter(Boolean).join(' · ')
 }
};

const computerDefaults={computerName:'PC-%SERIAL:LAST:6%',prompt:false};
function validateName(s){
 if(!strictShape(s,computerDefaults))return ['Invalid computer name settings.'];
 if(s.prompt)return s.computerName?['Choose either a computer name or the WinPE prompt.']:[];
 if(!s.computerName)return ['Enter a name or template, or ask in WinPE.'];
 try{parseRule(s.computerName);return []}catch(e){return [e.message]}
}
function nameForm(){
 const method=(key,label)=>`<label><input id="ws-${key}Mode" name="ws-method" type="radio" value="${key}"><span>${label}</span></label>`;
 const text=(id,example='',max=80)=>`<input type="text" id="ws-${id}" placeholder="${example}" maxlength="${max}" autocomplete="off" spellcheck="false">`;
 function quantity(id,label,value,max=15){
   const help=id==='digits'?FoundationHelp.control(label,'ws-digits','Random digits do not guarantee a unique computer name.'):'';
   const step=(delta,action,symbol)=>`<button type="button" aria-controls="ws-${id}" aria-label="${action} ${label.toLowerCase()}" data-step="${delta}">${symbol}</button>`;
   return `<div class="ws-quantity${max>15?' ws-short':''}" id="ws-${id}Label">
     <div class="ws-label component-help-field"><label for="ws-${id}">${label}</label>${help}</div>
     <div class="ws-stepper">${step(-1,'Decrease','−')}<input type="number" id="ws-${id}" inputmode="numeric" min="1" max="${max}" step="1" value="${value}">${step(1,'Increase','+')}</div>
   </div>`;
 }
 return `<div class="osdw-name">
   <fieldset><legend>Naming method</legend>
     <div class="ws-tabs">${method('generate','Generate computer name')}${method('fixed','Fixed computer name')}${method('prompt','Ask in WinPE')}</div>
   </fieldset>
   <div id="ws-generate" class="ws-rows">
     <div class="ws-composition">
       <label><span class="ws-label">Prefix <small>(optional)</small></span>${text('prefix','PC-')}</label>
       <label id="ws-sourceWrap"><span class="ws-label">Generate from</span>
         ${select('ws-source',[['serial','Serial number'],['random','Random digits'],['both','Serial number + random digits']],'serial')}
       </label>
       <label><span class="ws-label">Suffix <small>(optional)</small></span>${text('suffix','-LAB')}</label>
       <p class="ws-patternhint">Type any hyphens directly in the prefix or suffix, for example <code>PC-</code> and <code>-LAB</code>.</p>
     </div>
     <div class="ws-settings" id="ws-partials">
       <label id="ws-selectpart"><span class="ws-label">Serial number</span>
         ${select('ws-part',[['auto','Auto-fit (keep last)'],['first','First characters'],['last','Last characters'],['range','Position range']],'last')}
       </label>
       ${quantity('count','Characters',6)}${quantity('from','From',3,999)}${quantity('to','To',8,999)}${quantity('digits','Random digits',4)}
       <p id="ws-settingsNote">Each device gets a number of this length. Leading zeros count.</p>
     </div>
     <p id="ws-autotext"></p>
     <label id="ws-joinrow"><input type="checkbox" id="ws-join" checked>Use a hyphen between the serial number and random digits</label>
   </div>
   <div id="ws-existing" class="ws-rows" hidden>
     <label><span class="ws-label">Existing template</span>${text('custom')}</label>
     <p>This template uses a custom token order or separator. <button class="ws-icon" id="ws-replace" type="button">Replace with generated name</button></p>
   </div>
   <div id="ws-fixedRow" class="ws-rows" hidden>
     <label><span class="ws-label">Computer name</span>${text('fixed','PC-RECEPTION')}</label>
     <p>Every device will receive this exact name. Use it for one device only.</p>
   </div>
   <p class="ws-help" id="ws-ask" hidden>Enter a computer name for each device during staging in Windows PE. An operator must be present. ${outside}</p>
   <div id="ws-panel" class="ws-panel" aria-live="polite">
     <div class="ws-between"><span class="ws-caption" id="ws-title">Example computer name</span><span id="ws-meter"></span></div>
     <output id="ws-result"></output>
     <div id="ws-more">
       <div class="ws-sep"></div>
       <div class="ws-detail" id="ws-serialrow"><span>Example serial number</span><code id="ws-readserial"></code>
         <button class="ws-icon" id="ws-edit" type="button" aria-label="Edit example serial number" title="Edit example serial number">
           <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l4 4M4 20l5-1L21 7a2.8 2.8 0 0 0-4-4L5 15z"/></svg>
         </button>
       </div>
       <div id="ws-sample-edit" class="ws-between" hidden><label><span class="ws-label">Example serial number (preview only)</span>${text('sample','',999)}</label><button class="ws-icon" type="button" id="ws-done">Done</button></div>
       <div class="ws-detail" id="ws-templateRow"><span>Generated template</span><code id="ws-template"></code><button id="ws-again" class="ws-icon" type="button">New example</button></div>
     </div>
   </div>
 </div>`;
}
function mountName(root,s,render,updateOutput){
 const $=id=>root.querySelector('#ws-'+id);
 const show=(id,visible)=>$(id).hidden=!visible;
 const set=(id,value)=>$(id).textContent=value;
 const initial=s.computerName;
 const saved=parseRule(initial||computerDefaults.computerName);
 const generated=!!(saved.serial||saved.random);
 const first=saved.serial||saved.random;
 const last=saved.random||saved.serial;
 const start=saved.rule.indexOf(first),end=saved.rule.indexOf(last)+last.length;
 // Some existing projects put RAND first or include literal text between tokens.
 // Keep those templates editable without silently reordering or dropping text.
 const between=saved.rule.slice(start+saved.serial.length,end-saved.random.length);
 const customOrder=saved.serial&&saved.random&&(end<=start||!['','-'].includes(between));
 let custom=!!customOrder||(generated&&saved.rule.includes('--'));
 let editing=false,exampleDigits=digits(15);
 $(s.prompt?'promptMode':generated?'generateMode':'fixedMode').checked=true;
 $('sample').value=exampleSerial;
 $('fixed').value=generated?'':initial;
 $('custom').value=initial;
 $('prefix').value='PC-';
 if(generated&&!custom){
   $('prefix').value=saved.rule.slice(0,start);
   $('suffix').value=saved.rule.slice(end);
   $('source').value=saved.serial?(saved.random?'both':'serial'):'random';
   if(saved.serial)$('part').value=saved.mode;
   if(saved.mode==='range'){
     $('from').value=saved.start;
     $('to').value=saved.end;
   }else if(saved.n)$('count').value=saved.n;
   if(saved.random)$('digits').value=saved.count;
   if(saved.serial&&saved.random)$('join').checked=between==='-';
 }
 function requireField(condition,id,message){
   if(condition)return;
   $(id).setAttribute('aria-invalid','true');
   throw Error(message);
 }
 function number(id,label){
   const el=$(id),n=el.valueAsNumber;
   requireField(Number.isInteger(n)&&n>=1&&n<=Number(el.max),id,label+' must be a whole number from 1 to '+el.max+'.');
   return n;
 }
 function compose(serial,random,part){
   for(const id of ['prefix','suffix']){
     const value=$(id).value;
     requireField(!/[^a-zA-Z0-9-]/.test(value),id,'Use letters, digits or hyphens in the '+id+'.');
     requireField(!value.includes('--'),id,'Remove the double hyphen in the '+id+'.');
   }
   const prefix=$('prefix').value,suffix=$('suffix').value;
   requireField(!prefix.startsWith('-'),'prefix','A computer name cannot start with a hyphen.');
   requireField(!suffix.endsWith('-'),'suffix','A computer name cannot end with a hyphen.');
   requireField(serial||/[a-zA-Z]/.test(prefix+suffix),'prefix','Add a prefix or suffix with a letter when using only random digits.');
   let token='';
   if(serial){
     if(part==='auto')token='%SERIAL%';
     else if(part==='range'){
       const from=number('from','First position'),to=number('to','Last position');
       requireField(to>=from,'to','The end position must be at least '+from+'. Positions start at 1.');
       token='%SERIAL:'+from+'-'+to+'%';
     }else token='%SERIAL:'+part.toUpperCase()+':'+number('count','Characters')+'%';
   }
   if(serial&&random&&$('join').checked)token+='-';
   if(random)token+='%RAND:'+number('digits','Random digits')+'%';
   return (prefix+token+suffix).toUpperCase();
 }
 function refresh(){
   const gen=$('generateMode').checked,fixed=$('fixedMode').checked;
   const source=$('source').value,part=$('part').value;
   let serial=gen&&source!=='random',random=gen&&source!=='serial';
   show('generate',gen&&!custom);show('existing',gen&&custom);
   show('fixedRow',fixed);show('ask',!gen&&!fixed);
   show('selectpart',serial);show('digitsLabel',random);
   show('countLabel',serial&&['first','last'].includes(part));
   show('fromLabel',serial&&part==='range');show('toLabel',serial&&part==='range');
   $('partials').classList.toggle('ws-range',serial&&part==='range');
   $('partials').classList.toggle('ws-both',serial&&random);
   show('settingsNote',random&&!serial);show('joinrow',serial&&random);
   show('autotext',false);
   for(const el of root.querySelectorAll('[aria-invalid]'))el.removeAttribute('aria-invalid');
   for(const button of root.querySelectorAll('[data-step]')){
     const el=root.querySelector('#'+button.getAttribute('aria-controls'));
     button.disabled=el.value!==''&&(button.dataset.step==='1'?el.valueAsNumber>=Number(el.max):el.valueAsNumber<=1);
   }
   s.prompt=!gen&&!fixed;
   s.computerName='';
   show('panel',false);show('more',gen);
   set('title',fixed?'Fixed computer name':'Example computer name');
   set('result','');set('meter','');set('template','');set('readserial','');
   let issue='';
   if(!s.prompt)try{
     let rule;
     if(fixed){
       const fixedName=$('fixed').value,fixedError=invalidName(fixedName);
       requireField(!fixedError,'fixed',fixedError);
       rule=fixedName.toUpperCase();
     }else rule=custom?$('custom').value:compose(serial,random,part);
     // Keep the original casing of a saved project until its rule changes.
     s.computerName=rule.toUpperCase()===initial.toUpperCase()?initial:rule;
     const parsed=parseRule(s.computerName);
     serial=!!parsed.serial;random=!!parsed.random;
     if(!custom&&parsed.mode==='auto'){
       set('autotext','Keep the last '+parsed.space+' '+(parsed.space===1?'character':'characters')+', or the full serial number if it fits.');
       show('autotext',true);
     }
     let result;
     try{result=nameResult(s.computerName,$('sample').value,exampleDigits)}
     catch(e){
       if(serial){
         editing=true;
         $('sample').setAttribute('aria-invalid','true');
         show('panel',true);
         set('result','—');
         set('template',s.computerName);
       }
       throw e;
     }
     show('panel',true);
     set('result',result.name);
     set('meter',result.name.length+' / 15 characters');
     set('template',s.computerName);
     if(serial){
       const mark=document.createElement('mark');
       mark.textContent=result.part;
       $('readserial').replaceChildren(result.clean.slice(0,result.offset),mark,result.clean.slice(result.offset+result.part.length));
     }
   }catch(e){
     issue=e.message;
     if(editing&&serial)show('panel',true);
   }
   show('serialrow',serial&&!editing);show('sample-edit',serial&&editing);
   show('again',random);
   updateOutput(issue);
 }
 const form=root.querySelector('.osdw-name');
 form.addEventListener('input',refresh);
 form.addEventListener('change',refresh);
 for(const button of form.querySelectorAll('[data-step]')){
   button.onclick=()=>{
     const el=root.querySelector('#'+button.getAttribute('aria-controls'));
     const next=Number.isInteger(el.valueAsNumber)?el.valueAsNumber+Number(button.dataset.step):1;
     el.value=String(Math.max(1,Math.min(Number(el.max),next)));
     el.dispatchEvent(new Event('input',{bubbles:true}));
   };
 }
 $('replace').onclick=()=>{custom=false;editing=false;refresh();$('prefix').focus()};
 $('edit').onclick=()=>{editing=true;refresh();$('sample').focus();$('sample').select()};
 $('done').onclick=()=>{editing=false;refresh();$(editing?'sample':'edit').focus()};
 $('sample').onkeydown=event=>{if(event.key==='Enter'){event.preventDefault();$('done').click()}};
 $('again').onclick=()=>{exampleDigits=digits(15);refresh()};
 refresh();
}
const computername={
 title:'Computer name',builderId:'ComputerName',icon:'computername',description:'Set a name, use a serial number or random digits, or ask in WinPE.',
 defaults:computerDefaults,form:nameForm,mount:mountName,validate:validateName,
 commands(s){return command(computername,s,'ComputerName',s.prompt?{Prompt:true}:{ComputerName:s.computerName},['Prompt'])},
 detail(s){return s.prompt?'Operator prompt in WinPE':s.computerName}
};
const oobeDefaults={disableExpressSettings:false};
const oobeLabel='Skip privacy questions during Windows setup';
const oobe={
 title:'OOBE',builderId:'OOBE',icon:'oobe',description:oobeLabel+'.',
 defaults:oobeDefaults,
 validate(s){return strictShape(s,oobeDefaults)&&s.disableExpressSettings?[]:['Select the privacy option to add this component.']},
 commands(s){return command(oobe,s,'OOBE',{DisableExpressSettings:true},['DisableExpressSettings'])},
 detail(s){return s.disableExpressSettings?oobeLabel:''},
 form(s){
   const helpText='Setting <code>ProtectYourPC</code> to <code>3</code> in <code>unattend.xml</code> turns off Express settings as a group during <code>oobeSystem</code>. '+
     'Microsoft lists input personalization, location, advertising ID, browser features, suggested networks and error reports. '+
     'Screens and defaults vary by Windows version. OOBE updates are separate. '+outside+
     '<br><a href="../components/oobe.html#privacy-choices" target="_blank" rel="noopener noreferrer">Explore individual privacy choices</a>';
   return '<div class="component-help-field osdw-oobe" role="group" aria-labelledby="oobe-privacy-title">'+
     '<div class="component-list-label"><span id="oobe-privacy-title">Privacy settings</span>'+FoundationHelp.control('Privacy settings','oobe-privacy',helpText)+'</div>'+
     '<label class="inlinecheck"><input type="checkbox" id="oobe-disable-express" aria-describedby="oobe-privacy-hint"'+(s.disableExpressSettings?' checked':'')+'><span>'+oobeLabel+'</span></label>'+
     '<div id="oobe-privacy-hint" class="osdw-caption">Turns off Windows Express settings during OOBE. Individual privacy policies can still be managed separately.</div></div>';
 },
 mount(root,s,render,updateOutput){
   root.querySelector('#oobe-disable-express').onchange=e=>{s.disableExpressSettings=e.target.checked;updateOutput()}
 }
};
return {regional,computername,oobe};
})();
