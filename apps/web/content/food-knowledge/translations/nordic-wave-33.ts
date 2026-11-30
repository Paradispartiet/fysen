import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave33 = {
  "empanadas": {
    "nn": {
      "summary": "Fylte deigbakverk, bakte eller friterte, her ein argentinskinspirert kjøtvariant.",
      "body": {
        "overview": "Deigsirklar blir bretta rundt avkjølt fyll og lukka før steiking.",
        "history": "Empanadas har mange latinamerikanske tradisjonar. I Argentina varierer fyll og form mellom regionane.",
        "flavor": "Sprø eller mør deig med saftig, krydra fyll.",
        "technique": "Avkjøl fyllet og forsegl deigkantane godt.",
        "essentials": [
          "350 g kveitemjøl",
          "80 g smør",
          "150 ml vatn, omtrent"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 12 empanadas",
          "time": "ca. 75 min",
          "ingredients": [
            "350 g kveitemjøl",
            "80 g smør",
            "150 ml vatn, omtrent",
            "400 g kjøtdeig",
            "2 lauk",
            "paprikapulver",
            "spisskummen",
            "2 hardkokte egg",
            "1 egg til pensling"
          ],
          "steps": [
            "Bland mjøl, smør, vatn og salt til smidig deig og lat kvile kjølig.",
            "Steik lauk og kjøtdeig til gjennomsteikt, krydre, avkjøl og bland med hakka kokt egg.",
            "Kjevle ut deigen og stikk ut sirklar. Fyll og brett kantane tett saman.",
            "Pensle med egg og steik ved 200 °C til gylne og gjennomvarme."
          ]
        },
        "variants": [
          "Variant med ost, kylling, mais eller grønsaker finst."
        ],
        "serving": [
          "Server lune som smårett eller måltid."
        ],
        "commonMistakes": [
          "Ikkje bruk for vått eller varmt fyll."
        ]
      }
    },
    "sv": {
      "summary": "Fyllda degbakverk, bakade eller friterade, här en argentinskinspirerad köttvariant.",
      "body": {
        "overview": "Degcirklar viks runt avsvalnad fyllning och försluts före tillagning.",
        "history": "Empanadas har många latinamerikanska traditioner. I Argentina varierar fyllning och form mellan regionerna.",
        "flavor": "Krispig eller mör deg med saftig, kryddig fyllning.",
        "technique": "Låt fyllningen svalna och förslut degkanterna ordentligt.",
        "essentials": [
          "350 g vetemjöl",
          "80 g smör",
          "150 ml vatten, ungefär"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 12 empanadas",
          "time": "ca 75 min",
          "ingredients": [
            "350 g vetemjöl",
            "80 g smör",
            "150 ml vatten, ungefär",
            "400 g köttfärs",
            "2 lökar",
            "paprikapulver",
            "spiskummin",
            "2 hårdkokta ägg",
            "1 ägg till pensling"
          ],
          "steps": [
            "Blanda mjöl, smör, vatten och salt till en smidig deg och låt vila svalt.",
            "Stek lök och köttfärs tills färsen är genomstekt, krydda, låt svalna och blanda med hackat kokt ägg.",
            "Kavla ut degen och stansa ut rundlar. Fyll och vik ihop kanterna tätt.",
            "Pensla med ägg och grädda vid 200 °C tills de är gyllene och genomvarma."
          ]
        },
        "variants": [
          "Varianter med ost, kyckling, majs eller grönsaker finns."
        ],
        "serving": [
          "Servera ljumma som smårätt eller måltid."
        ],
        "commonMistakes": [
          "Använd inte för blöt eller varm fyllning."
        ]
      }
    },
    "da": {
      "summary": "Fyldte dejbakværk, bagte eller friterede, her en argentinskinspireret kødvariant.",
      "body": {
        "overview": "Dejcirkler foldes om afkølet fyld og lukkes før tilberedning.",
        "history": "Empanadas har mange latinamerikanske traditioner. I Argentina varierer fyld og form mellem regionerne.",
        "flavor": "Sprød eller mør dej med saftigt, krydret fyld.",
        "technique": "Afkøl fyldet, og forsegl dejkanterne godt.",
        "essentials": [
          "350 g hvedemel",
          "80 g smør",
          "150 ml vand, omtrent"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 12 empanadas",
          "time": "ca. 75 min",
          "ingredients": [
            "350 g hvedemel",
            "80 g smør",
            "150 ml vand, omtrent",
            "400 g hakket kød",
            "2 løg",
            "paprikapulver",
            "spidskommen",
            "2 hårdkogte æg",
            "1 æg til pensling"
          ],
          "steps": [
            "Bland mel, smør, vand og salt til en smidig dej, og lad hvile køligt.",
            "Steg løg og hakket kød, til kødet er gennemstegt, krydr, afkøl, og bland med hakket kogt æg.",
            "Rul dejen ud, og stik cirkler ud. Fyld, og fold kanterne tæt sammen.",
            "Pensl med æg, og bag ved 200 °C, til de er gyldne og gennemvarme."
          ]
        },
        "variants": [
          "Varianter med ost, kylling, majs eller grøntsager findes."
        ],
        "serving": [
          "Servér lune som småret eller måltid."
        ],
        "commonMistakes": [
          "Brug ikke for vådt eller varmt fyld."
        ]
      }
    },
    "fi": {
      "summary": "Täytettyjä taikinaleivonnaisia, uunissa paistettuja tai uppopaistettuja, tässä argentiinalaisvaikutteinen lihaversio.",
      "body": {
        "overview": "Taikinapyörylät taitetaan jäähtyneen täytteen ympärille ja suljetaan ennen paistamista.",
        "history": "Empanadoilla on monia latinalaisamerikkalaisia perinteitä. Argentiinassa täyte ja muoto vaihtelevat alueittain.",
        "flavor": "Rapea tai murea taikina ja mehukas, mausteinen täyte.",
        "technique": "Jäähdytä täyte ja sulje taikinan reunat huolellisesti.",
        "essentials": [
          "350 g vehnäjauhoja",
          "80 g voita",
          "150 ml vettä, suunnilleen"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 12 empanadaa",
          "time": "noin 75 min",
          "ingredients": [
            "350 g vehnäjauhoja",
            "80 g voita",
            "150 ml vettä, suunnilleen",
            "400 g jauhelihaa",
            "2 sipulia",
            "paprikajauhetta",
            "juustokuminaa",
            "2 kovaksi keitettyä kananmunaa",
            "1 kananmuna voiteluun"
          ],
          "steps": [
            "Sekoita jauhot, voi, vesi ja suola kimmoisaksi taikinaksi ja anna levätä kylmässä.",
            "Paista sipuli ja jauheliha läpikypsiksi, mausta, jäähdytä ja sekoita hienonnettu keitetty kananmuna joukkoon.",
            "Kauli taikina ja leikkaa pyörylöitä. Täytä ja purista reunat tiiviisti yhteen.",
            "Voitele kananmunalla ja paista 200 °C:ssa kullanruskeiksi ja kauttaaltaan kuumiksi."
          ]
        },
        "variants": [
          "On myös juusto-, kana-, maissi- ja kasvistäytteisiä muunnelmia."
        ],
        "serving": [
          "Tarjoa lämpiminä välipalana tai ateriana."
        ],
        "commonMistakes": [
          "Älä käytä liian märkää tai lämmintä täytettä."
        ]
      }
    },
    "is": {
      "summary": "Fyllt deigbakstur, bakaður eða djúpsteiktur, hér kjötafbrigði með argentínskum áhrifum.",
      "body": {
        "overview": "Deighringir eru brotnir utan um kælda fyllingu og lokaðir fyrir eldun.",
        "history": "Empanadas eiga sér margar rómönsk-amerískar hefðir. Í Argentínu eru fylling og lögun breytileg eftir svæðum.",
        "flavor": "Stökkt eða mjúkt deig með safaríkri, kryddaðri fyllingu.",
        "technique": "Kælið fyllinguna og lokið deigköntunum vel.",
        "essentials": [
          "350 g hveiti",
          "80 g smjör",
          "150 ml vatn, um það bil"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 12 empanadas",
          "time": "um 75 mín.",
          "ingredients": [
            "350 g hveiti",
            "80 g smjör",
            "150 ml vatn, um það bil",
            "400 g hakk",
            "2 laukar",
            "paprikuduft",
            "kúmen (cumin)",
            "2 harðsoðin egg",
            "1 egg til penslunar"
          ],
          "steps": [
            "Blandið hveiti, smjöri, vatni og salti í mjúkt deig og látið hvíla í kæli.",
            "Steikið lauk og hakk þar til hakkið er gegnsteikt, kryddið, kælið og blandið við saxað soðið egg.",
            "Fletjið deigið út og skerið út hringi. Fyllið og þrýstið köntunum þétt saman.",
            "Penslið með eggi og bakið við 200 °C þar til kökurnar eru gullnar og heitar í gegn."
          ]
        },
        "variants": [
          "Til eru afbrigði með osti, kjúklingi, maís eða grænmeti."
        ],
        "serving": [
          "Berið fram volgar sem smárétt eða máltíð."
        ],
        "commonMistakes": [
          "Notið ekki of blauta eða heita fyllingu."
        ]
      }
    }
  },
  "asado": {
    "nn": {
      "summary": "Søramerikansk grilltradisjon med kjøt laga over glør.",
      "body": {
        "overview": "Ulike kjøtstykke blir grilla over kontrollert varme. Asado viser òg til det sosiale måltidet.",
        "history": "I Argentina er asado nært knytt til gauchokultur og fellesmåltid.",
        "flavor": "Rista, saftig og kjøtprega.",
        "technique": "Bruk stabile glør og tilpass tid og varme til kvart kjøtstykke.",
        "essentials": [
          "800 g storfekjøt, til dømes entrecôte",
          "grovt salt",
          "persille"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min",
          "ingredients": [
            "800 g storfekjøt, til dømes entrecôte",
            "grovt salt",
            "persille",
            "2 kvitlauksfedd",
            "3 ss raudvinseddik",
            "5 ss olivenolje",
            "oregano"
          ],
          "steps": [
            "Lag chimichurri av hakka persille, kvitlauk, eddik, olje og oregano.",
            "Klargjer grillen med direkte og indirekte varme.",
            "Salt kjøtet og grill til ønskt trygg kjernetemperatur, heile storfekjøtstykke minst 63 °C med tre minutt kvile.",
            "Lat kjøtet kvile og server i skiver med chimichurri."
          ]
        },
        "variants": [
          "Tradisjonell asado kan omfatte ribbe, pølser og innmat. Oppskrifta er ein enkel heimevariant."
        ],
        "serving": [
          "Server med brød, salat og chimichurri."
        ],
        "commonMistakes": [
          "Ikkje lat flammane svi kjøtet medan innsida framleis er uferdig."
        ]
      }
    },
    "sv": {
      "summary": "Sydamerikansk grilltradition med kött tillagat över glöd.",
      "body": {
        "overview": "Olika köttbitar grillas över kontrollerad värme. Asado betecknar även den sociala måltiden.",
        "history": "I Argentina förknippas asado nära med gauchokultur och gemensamma måltider.",
        "flavor": "Rostad, saftig och med tydlig köttsmak.",
        "technique": "Använd stabil glöd och anpassa tid och värme till varje köttbit.",
        "essentials": [
          "800 g nötkött, till exempel entrecôte",
          "grovt salt",
          "persilja"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min",
          "ingredients": [
            "800 g nötkött, till exempel entrecôte",
            "grovt salt",
            "persilja",
            "2 vitlöksklyftor",
            "3 msk rödvinsvinäger",
            "5 msk olivolja",
            "oregano"
          ],
          "steps": [
            "Gör chimichurri av hackad persilja, vitlök, vinäger, olja och oregano.",
            "Förbered grillen med direkt och indirekt värme.",
            "Salta köttet och grilla till önskad säker innertemperatur, hela nötköttsbitar minst 63 °C med tre minuters vila.",
            "Låt köttet vila och servera i skivor med chimichurri."
          ]
        },
        "variants": [
          "Traditionell asado kan omfatta revben, korv och inälvsmat. Receptet är en enkel hemmavariant."
        ],
        "serving": [
          "Servera med bröd, sallad och chimichurri."
        ],
        "commonMistakes": [
          "Låt inte lågorna bränna köttet medan insidan är otillagad."
        ]
      }
    },
    "da": {
      "summary": "Sydamerikansk grilltradition med kød tilberedt over gløder.",
      "body": {
        "overview": "Forskellige kødstykker grilles ved kontrolleret varme. Asado betegner også det sociale måltid.",
        "history": "I Argentina er asado tæt forbundet med gauchokultur og fælles måltider.",
        "flavor": "Ristet, saftig og med tydelig kødsmag.",
        "technique": "Brug stabile gløder, og tilpas tid og varme til hvert kødstykke.",
        "essentials": [
          "800 g oksekød, for eksempel entrecôte",
          "groft salt",
          "persille"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min",
          "ingredients": [
            "800 g oksekød, for eksempel entrecôte",
            "groft salt",
            "persille",
            "2 fed hvidløg",
            "3 spsk rødvinseddike",
            "5 spsk olivenolie",
            "oregano"
          ],
          "steps": [
            "Lav chimichurri af hakket persille, hvidløg, eddike, olie og oregano.",
            "Klargør grillen med direkte og indirekte varme.",
            "Salt kødet, og grill til ønsket sikker kernetemperatur, hele oksekødsstykker mindst 63 °C med tre minutters hvile.",
            "Lad kødet hvile, og servér i skiver med chimichurri."
          ]
        },
        "variants": [
          "Traditionel asado kan omfatte ribben, pølser og indmad. Opskriften er en enkel hjemmevariant."
        ],
        "serving": [
          "Servér med brød, salat og chimichurri."
        ],
        "commonMistakes": [
          "Lad ikke flammerne brænde kødet, mens indersiden stadig er utilberedt."
        ]
      }
    },
    "fi": {
      "summary": "Eteläamerikkalainen grillausperinne, jossa liha kypsennetään hiilloksella.",
      "body": {
        "overview": "Erilaisia lihapaloja grillataan hallitulla lämmöllä. Asado tarkoittaa myös yhteistä ateriaa.",
        "history": "Argentiinassa asado liittyy läheisesti gauchokulttuuriin ja yhteisiin aterioihin.",
        "flavor": "Paahteinen, mehukas ja lihaisa.",
        "technique": "Käytä tasaista hiillosta ja sovita aika ja lämpö kuhunkin lihapalaan.",
        "essentials": [
          "800 g naudanlihaa, esimerkiksi entrecôtea",
          "karkeaa suolaa",
          "persiljaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min",
          "ingredients": [
            "800 g naudanlihaa, esimerkiksi entrecôtea",
            "karkeaa suolaa",
            "persiljaa",
            "2 valkosipulinkynttä",
            "3 rkl punaviinietikkaa",
            "5 rkl oliiviöljyä",
            "oreganoa"
          ],
          "steps": [
            "Valmista chimichurri hienonnetusta persiljasta, valkosipulista, etikasta, öljystä ja oreganosta.",
            "Valmistele grilli suoraa ja epäsuoraa lämpöä varten.",
            "Suolaa liha ja grillaa haluttuun turvalliseen sisälämpötilaan, kokonaiset naudanlihapalat vähintään 63 °C ja kolmen minuutin vetäytyminen.",
            "Anna lihan vetäytyä ja tarjoa viipaleina chimichurrin kanssa."
          ]
        },
        "variants": [
          "Perinteiseen asadoon voi kuulua kylkiluita, makkaroita ja sisäelimiä. Resepti on yksinkertainen kotiversio."
        ],
        "serving": [
          "Tarjoa leivän, salaatin ja chimichurrin kanssa."
        ],
        "commonMistakes": [
          "Älä anna liekkien polttaa lihan pintaa sisuksen jäädessä kypsymättä."
        ]
      }
    },
    "is": {
      "summary": "Suður-amerísk grillhefð með kjöti elduðu yfir glóðum.",
      "body": {
        "overview": "Ólíkir kjötbitar eru grillaðir við stýrðan hita. Asado merkir einnig félagslega máltíð.",
        "history": "Í Argentínu tengist asado náið gaucho-menningu og sameiginlegum máltíðum.",
        "flavor": "Ristað, safaríkt og með áberandi kjötbragði.",
        "technique": "Notið jafnar glóðir og stillið tíma og hita eftir hverjum kjötbita.",
        "essentials": [
          "800 g nautakjöt, til dæmis entrecôte",
          "gróft salt",
          "steinselja"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín.",
          "ingredients": [
            "800 g nautakjöt, til dæmis entrecôte",
            "gróft salt",
            "steinselja",
            "2 hvítlauksrif",
            "3 msk rauðvínsedik",
            "5 msk ólífuolía",
            "óreganó"
          ],
          "steps": [
            "Búið til chimichurri úr saxaðri steinselju, hvítlauk, ediki, olíu og óreganói.",
            "Undirbúið grillið með beinum og óbeinum hita.",
            "Saltið kjötið og grillið að öruggum kjarnhita að eigin vali, heila nautakjötsbita að minnsta kosti 63 °C með þriggja mínútna hvíld.",
            "Látið kjötið hvíla og berið fram í sneiðum með chimichurri."
          ]
        },
        "variants": [
          "Hefðbundið asado getur innihaldið rif, pylsur og innmat. Uppskriftin er einföld heimaútgáfa."
        ],
        "serving": [
          "Berið fram með brauði, salati og chimichurri."
        ],
        "commonMistakes": [
          "Látið ekki logana brenna kjötið á meðan það er óeldað að innan."
        ]
      }
    }
  },
  "pastel-de-choclo": {
    "nn": {
      "summary": "Chilensk omnsrett med malen mais over krydra kjøtfyll.",
      "body": {
        "overview": "Fyll av kjøt og lauk, ofte med kylling, egg og oliven, blir dekt med maispuré og steikt.",
        "history": "Pastel de choclo er ein tradisjonell chilensk rett der maisen står sentralt.",
        "flavor": "Søtleg mais, fyldig kjøt og mildt urteprega topping.",
        "technique": "Kok maisblandinga inn før ho blir fordelt over fyllet.",
        "essentials": [
          "700 g maiskorn",
          "100 ml mjølk",
          "basilikum"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 75 min",
          "ingredients": [
            "700 g maiskorn",
            "100 ml mjølk",
            "basilikum",
            "400 g kjøtdeig",
            "2 lauk",
            "200 g kokt kylling",
            "2 hardkokte egg",
            "svarte oliven",
            "spisskummen",
            "olje"
          ],
          "steps": [
            "Steik lauk og kjøtdeig til gjennomsteikt, krydre med spisskummen.",
            "Mos mais med mjølk og basilikum og kok til tjukk puré.",
            "Fordel kjøtfyll, kylling, egg og oliven i eldfast form. Dekk med maispuré.",
            "Steik ved 200 °C til gyllen og gjennomvarm, minst 74 °C i midten."
          ]
        },
        "variants": [
          "Rosiner og litt sukker på toppen høyrer til nokre variantar."
        ],
        "serving": [
          "Server varm, gjerne med tomatsalat."
        ],
        "commonMistakes": [
          "Ikkje bruk så tynn maispuré at han renn inn i fyllet."
        ]
      }
    },
    "sv": {
      "summary": "Chilensk ugnsrätt med malen majs över en kryddig köttfyllning.",
      "body": {
        "overview": "En fyllning av kött och lök, ofta med kyckling, ägg och oliver, täcks med majspuré och gräddas.",
        "history": "Pastel de choclo är en traditionell chilensk rätt där majsen har en central roll.",
        "flavor": "Sötaktig majs, fylligt kött och milt örtig topping.",
        "technique": "Koka ihop majsblandningen innan den fördelas över fyllningen.",
        "essentials": [
          "700 g majskorn",
          "100 ml mjölk",
          "basilika"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 75 min",
          "ingredients": [
            "700 g majskorn",
            "100 ml mjölk",
            "basilika",
            "400 g köttfärs",
            "2 lökar",
            "200 g kokt kyckling",
            "2 hårdkokta ägg",
            "svarta oliver",
            "spiskummin",
            "olja"
          ],
          "steps": [
            "Stek lök och köttfärs tills färsen är genomstekt, krydda med spiskummin.",
            "Mixa majs med mjölk och basilika och koka till en tjock puré.",
            "Fördela köttfyllning, kyckling, ägg och oliver i en ugnsform. Täck med majspuré.",
            "Grädda vid 200 °C tills rätten är gyllene och genomvarm, minst 74 °C i mitten."
          ]
        },
        "variants": [
          "Russin och lite socker på toppen förekommer i vissa varianter."
        ],
        "serving": [
          "Servera varm, gärna med tomatsallad."
        ],
        "commonMistakes": [
          "Använd inte så tunn majspuré att den rinner ner i fyllningen."
        ]
      }
    },
    "da": {
      "summary": "Chilensk ovnret med malet majs over krydret kødfyld.",
      "body": {
        "overview": "Fyld af kød og løg, ofte med kylling, æg og oliven, dækkes med majspuré og bages.",
        "history": "Pastel de choclo er en traditionel chilensk ret, hvor majsen spiller en central rolle.",
        "flavor": "Sødlig majs, fyldigt kød og mildt urtepræget topping.",
        "technique": "Kog majsblandingen ind, før den fordeles over fyldet.",
        "essentials": [
          "700 g majskerner",
          "100 ml mælk",
          "basilikum"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 75 min",
          "ingredients": [
            "700 g majskerner",
            "100 ml mælk",
            "basilikum",
            "400 g hakket kød",
            "2 løg",
            "200 g kogt kylling",
            "2 hårdkogte æg",
            "sorte oliven",
            "spidskommen",
            "olie"
          ],
          "steps": [
            "Steg løg og hakket kød, til kødet er gennemstegt, krydr med spidskommen.",
            "Mos majs med mælk og basilikum, og kog til en tyk puré.",
            "Fordel kødfyld, kylling, æg og oliven i et ovnfast fad. Dæk med majspuré.",
            "Bag ved 200 °C, til retten er gylden og gennemvarm, mindst 74 °C i midten."
          ]
        },
        "variants": [
          "Rosiner og lidt sukker på toppen indgår i visse varianter."
        ],
        "serving": [
          "Servér varm, gerne med tomatsalat."
        ],
        "commonMistakes": [
          "Brug ikke så tynd en majspuré, at den løber ned i fyldet."
        ]
      }
    },
    "fi": {
      "summary": "Chileläinen uuniruoka, jossa jauhettua maissia on mausteisen lihatäytteen päällä.",
      "body": {
        "overview": "Liha-sipulitäyte, jossa usein on myös kanaa, kananmunaa ja oliiveja, peitetään maissisoseella ja paistetaan.",
        "history": "Pastel de choclo on perinteinen chileläinen ruoka, jossa maissi on keskeisessä osassa.",
        "flavor": "Makeahko maissi, täyteläinen liha ja miedosti yrttinen pinta.",
        "technique": "Keitä maissiseos paksuksi ennen sen levittämistä täytteelle.",
        "essentials": [
          "700 g maissinjyviä",
          "100 ml maitoa",
          "basilikaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 75 min",
          "ingredients": [
            "700 g maissinjyviä",
            "100 ml maitoa",
            "basilikaa",
            "400 g jauhelihaa",
            "2 sipulia",
            "200 g kypsää kanaa",
            "2 kovaksi keitettyä kananmunaa",
            "mustia oliiveja",
            "juustokuminaa",
            "öljyä"
          ],
          "steps": [
            "Paista sipuli ja jauheliha läpikypsiksi, mausta juustokuminalla.",
            "Soseuta maissi maidon ja basilikan kanssa ja keitä paksuksi soseeksi.",
            "Jaa lihatäyte, kana, kananmunat ja oliivit uunivuokaan. Peitä maissisoseella.",
            "Paista 200 °C:ssa kullanruskeaksi ja kauttaaltaan kuumaksi, keskeltä vähintään 74 °C."
          ]
        },
        "variants": [
          "Joissakin muunnelmissa käytetään rusinoita ja hieman sokeria pinnalla."
        ],
        "serving": [
          "Tarjoa lämpimänä, mielellään tomaattisalaatin kanssa."
        ],
        "commonMistakes": [
          "Älä käytä niin ohutta maissisosetta, että se valuu täytteeseen."
        ]
      }
    },
    "is": {
      "summary": "Síleskur ofnréttur með möluðum maís yfir kryddaðri kjötfyllingu.",
      "body": {
        "overview": "Fylling úr kjöti og lauk, oft með kjúklingi, eggjum og ólífum, er þakin maísmauki og bökuð.",
        "history": "Pastel de choclo er hefðbundinn síleskur réttur þar sem maís gegnir lykilhlutverki.",
        "flavor": "Sætlegur maís, bragðmikið kjöt og milt kryddjurtabragð af yfirborðinu.",
        "technique": "Sjóðið maísblönduna niður áður en henni er dreift yfir fyllinguna.",
        "essentials": [
          "700 g maískorn",
          "100 ml mjólk",
          "basilíka"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 75 mín.",
          "ingredients": [
            "700 g maískorn",
            "100 ml mjólk",
            "basilíka",
            "400 g hakk",
            "2 laukar",
            "200 g soðinn kjúklingur",
            "2 harðsoðin egg",
            "svartar ólífur",
            "kúmen (cumin)",
            "olía"
          ],
          "steps": [
            "Steikið lauk og hakk þar til hakkið er gegnsteikt, kryddið með kúmeni.",
            "Maukið maís með mjólk og basilíku og sjóðið í þykkt mauk.",
            "Dreifið kjötfyllingu, kjúklingi, eggjum og ólífum í eldfast mót. Hyljið með maísmauki.",
            "Bakið við 200 °C þar til rétturinn er gullinn og heitur í gegn, að minnsta kosti 74 °C í miðjunni."
          ]
        },
        "variants": [
          "Rúsínur og smá sykur ofan á eru í sumum afbrigðum."
        ],
        "serving": [
          "Berið fram heitt, gjarnan með tómatsalati."
        ],
        "commonMistakes": [
          "Notið ekki svo þunnt maísmauk að það renni inn í fyllinguna."
        ]
      }
    }
  },
  "kibbeh": {
    "nn": {
      "summary": "Krydra rett av bulgur og kjøt, ofte forma som fylte, steikte krokettar.",
      "body": {
        "overview": "Bulgur og finmale kjøt dannar eit skal rundt krydra kjøtfyll. Denne heimevarianten blir bakt i form.",
        "history": "Kibbeh har sterke tradisjonar i mellom anna Syria og Libanon, med mange ulike former og tilberedingsmåtar.",
        "flavor": "Nøtteaktig, aromatisk og fyldig.",
        "technique": "Bruk fin bulgur og press laga jamt saman utan å presse for hardt.",
        "essentials": [
          "200 g fin bulgur",
          "500 g kjøtdeig av lam eller storfe",
          "2 lauk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 75 min",
          "ingredients": [
            "200 g fin bulgur",
            "500 g kjøtdeig av lam eller storfe",
            "2 lauk",
            "50 g pinjekjernar",
            "allehande",
            "spisskummen",
            "salt",
            "olje"
          ],
          "steps": [
            "Bløytlegg bulguren etter rettleiinga og press ut overflødig vatn.",
            "Bland halvparten av kjøtet med bulgur, finriven lauk og krydder.",
            "Steik resten av kjøtet med hakka lauk, krydder og pinjekjernar til gjennomsteikt.",
            "Fordel halvparten av bulgurmassen i ei smurd form, legg på fyllet og dekk med resten. Pensle med olje.",
            "Bak ved 190 °C til gyllen og minst 71 °C i kjøtmassen."
          ]
        },
        "variants": [
          "Fritert kibbeh og kibbeh i yoghurtsaus er andre variantar."
        ],
        "serving": [
          "Server med yoghurt og fattoush."
        ],
        "commonMistakes": [
          "Ikkje bruk grov bulgur utan å tilpasse deigen."
        ]
      }
    },
    "sv": {
      "summary": "Kryddig rätt av bulgur och kött, ofta formad till fyllda, stekta kroketter.",
      "body": {
        "overview": "Bulgur och finmalet kött bildar ett skal runt kryddig köttfyllning. Den här hemmavarianten bakas i form.",
        "history": "Kibbeh har starka traditioner i bland annat Syrien och Libanon, med många former och tillagningssätt.",
        "flavor": "Nötig, aromatisk och fyllig.",
        "technique": "Använd fin bulgur och pressa ihop lagren jämnt utan att trycka för hårt.",
        "essentials": [
          "200 g fin bulgur",
          "500 g lamm- eller nötfärs",
          "2 lökar"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 75 min",
          "ingredients": [
            "200 g fin bulgur",
            "500 g lamm- eller nötfärs",
            "2 lökar",
            "50 g pinjenötter",
            "kryddpeppar",
            "spiskummin",
            "salt",
            "olja"
          ],
          "steps": [
            "Blötlägg bulgurn enligt anvisningarna och pressa ur överflödigt vatten.",
            "Blanda hälften av köttet med bulgur, finriven lök och kryddor.",
            "Stek resten av köttet med hackad lök, kryddor och pinjenötter tills det är genomstekt.",
            "Fördela hälften av bulgurmassan i en smord form, lägg på fyllningen och täck med resten. Pensla med olja.",
            "Grädda vid 190 °C tills ytan är gyllene och köttmassan når minst 71 °C."
          ]
        },
        "variants": [
          "Friterad kibbeh och kibbeh i yoghurtsås är andra varianter."
        ],
        "serving": [
          "Servera med yoghurt och fattoush."
        ],
        "commonMistakes": [
          "Använd inte grov bulgur utan att anpassa degen."
        ]
      }
    },
    "da": {
      "summary": "Krydret ret af bulgur og kød, ofte formet som fyldte, stegte kroketter.",
      "body": {
        "overview": "Bulgur og finthakket kød danner en skal om krydret kødfyld. Denne hjemmevariant bages i et fad.",
        "history": "Kibbeh har stærke traditioner i blandt andet Syrien og Libanon med mange former og tilberedningsmåder.",
        "flavor": "Nøddeagtig, aromatisk og fyldig.",
        "technique": "Brug fin bulgur, og pres lagene jævnt sammen uden at presse for hårdt.",
        "essentials": [
          "200 g fin bulgur",
          "500 g hakket lamme- eller oksekød",
          "2 løg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 75 min",
          "ingredients": [
            "200 g fin bulgur",
            "500 g hakket lamme- eller oksekød",
            "2 løg",
            "50 g pinjekerner",
            "allehånde",
            "spidskommen",
            "salt",
            "olie"
          ],
          "steps": [
            "Læg bulguren i blød efter anvisningen, og pres overskydende vand ud.",
            "Bland halvdelen af kødet med bulgur, fintrevet løg og krydderier.",
            "Steg resten af kødet med hakket løg, krydderier og pinjekerner, til det er gennemstegt.",
            "Fordel halvdelen af bulgurmassen i et smurt fad, læg fyldet på, og dæk med resten. Pensl med olie.",
            "Bag ved 190 °C, til overfladen er gylden, og kødmassen når mindst 71 °C."
          ]
        },
        "variants": [
          "Friteret kibbeh og kibbeh i yoghurtsauce er andre varianter."
        ],
        "serving": [
          "Servér med yoghurt og fattoush."
        ],
        "commonMistakes": [
          "Brug ikke grov bulgur uden at tilpasse dejen."
        ]
      }
    },
    "fi": {
      "summary": "Mausteinen bulgurista ja lihasta tehty ruoka, usein täytettyjen paistettujen krokettien muodossa.",
      "body": {
        "overview": "Bulgur ja hienoksi jauhettu liha muodostavat kuoren mausteisen lihatäytteen ympärille. Tämä kotiversio paistetaan vuoassa.",
        "history": "Kibbehillä on vahvat perinteet muun muassa Syyriassa ja Libanonissa, ja muotoja ja valmistustapoja on monia.",
        "flavor": "Pähkinäinen, aromaattinen ja täyteläinen.",
        "technique": "Käytä hienoa bulguria ja painele kerrokset tasaisesti yhteen tiivistämättä liikaa.",
        "essentials": [
          "200 g hienoa bulguria",
          "500 g lampaan- tai naudanjauhelihaa",
          "2 sipulia"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 75 min",
          "ingredients": [
            "200 g hienoa bulguria",
            "500 g lampaan- tai naudanjauhelihaa",
            "2 sipulia",
            "50 g pinjansiemeniä",
            "maustepippuria",
            "juustokuminaa",
            "suolaa",
            "öljyä"
          ],
          "steps": [
            "Liota bulgur ohjeen mukaan ja purista ylimääräinen vesi pois.",
            "Sekoita puolet lihasta bulguriin, hienoksi raastettuun sipuliin ja mausteisiin.",
            "Paista loput lihasta hienonnetun sipulin, mausteiden ja pinjansiementen kanssa läpikypsäksi.",
            "Levitä puolet bulgurseoksesta voideltuun vuokaan, lisää täyte ja peitä lopulla seoksella. Voitele öljyllä.",
            "Paista 190 °C:ssa kullanruskeaksi ja vähintään 71 °C:n sisälämpötilaan lihamassassa."
          ]
        },
        "variants": [
          "Uppopaistettu kibbeh ja jogurttikastikkeessa tarjottava kibbeh ovat muita muunnelmia."
        ],
        "serving": [
          "Tarjoa jogurtin ja fattoushin kanssa."
        ],
        "commonMistakes": [
          "Älä käytä karkeaa bulguria muokkaamatta taikinaa."
        ]
      }
    },
    "is": {
      "summary": "Kryddaður réttur úr bulgur og kjöti, oft mótaður í fylltar, steiktar krókettur.",
      "body": {
        "overview": "Bulgur og fínmalað kjöt mynda hjúp utan um kryddaða kjötfyllingu. Þessi heimaútgáfa er bökuð í móti.",
        "history": "Kibbeh á sér sterkar hefðir meðal annars í Sýrlandi og Líbanon, með mörgum formum og eldunaraðferðum.",
        "flavor": "Hnetukennt, ilmandi og bragðmikið.",
        "technique": "Notið fínt bulgur og þrýstið lögunum jafnt saman án þess að þjappa þeim of fast.",
        "essentials": [
          "200 g fínt bulgur",
          "500 g lamba- eða nautahakk",
          "2 laukar"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 75 mín.",
          "ingredients": [
            "200 g fínt bulgur",
            "500 g lamba- eða nautahakk",
            "2 laukar",
            "50 g furuhnetur",
            "allrahanda",
            "kúmen (cumin)",
            "salt",
            "olía"
          ],
          "steps": [
            "Leggið bulgur í bleyti samkvæmt leiðbeiningum og kreistið umframvatn úr.",
            "Blandið helmingi kjötsins við bulgur, fínrifinn lauk og krydd.",
            "Steikið afganginn af kjötinu með söxuðum lauk, kryddi og furuhnetum þar til gegnsteikt.",
            "Dreifið helmingi bulgurblöndunnar í smurt mót, setjið fyllinguna yfir og hyljið með afganginum. Penslið með olíu.",
            "Bakið við 190 °C þar til yfirborðið er gullið og kjötblandan nær að minnsta kosti 71 °C."
          ]
        },
        "variants": [
          "Djúpsteikt kibbeh og kibbeh í jógúrtsósu eru önnur afbrigði."
        ],
        "serving": [
          "Berið fram með jógúrt og fattoush."
        ],
        "commonMistakes": [
          "Notið ekki gróft bulgur án þess að aðlaga deigið."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
