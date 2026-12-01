import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave19 = {
  "moussaka": {
    "nn": {
      "summary": "Omnsrett med aubergine, krydra kjøtsaus og béchamel.",
      "body": {
        "overview": "I den greske varianten blir steikte grønsaker og kjøtsaus lagde lagvis under ein tjukk kvit saus.",
        "history": "Moussaka inngår i ein større familie av rettar i det austlege Middelhavet. Den greske omnsvarianten er særleg kjend for béchamellaget.",
        "flavor": "Fyldig kjøtsmak, mjuk aubergine og mildt krydra saus.",
        "technique": "Førsteik auberginen og kok inn kjøtsausen før retten blir sett saman.",
        "essentials": [
          "2 auberginar",
          "400 g kjøtdeig",
          "1 lauk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 90 min",
          "ingredients": [
            "2 auberginar",
            "400 g kjøtdeig",
            "1 lauk",
            "400 g hakka tomatar",
            "kanel",
            "40 g smør",
            "40 g mjøl",
            "500 ml mjølk",
            "60 g riven ost"
          ],
          "steps": [
            "Skjer auberginane i skiver, pensle med olje og steik ved 220 °C til møre.",
            "Brun kjøt og lauk, tilset tomat og litt kanel og kok inn.",
            "Lag béchamel av smør, mjøl og mjølk.",
            "Legg aubergine og kjøtsaus i ei form og topp med béchamel og ost.",
            "Steik ved 190 °C til gyllen og gjennomvarm. Lat kvile før oppdeling."
          ]
        },
        "variants": [
          "Poteter kan inngå i laga, og linser kan erstatte kjøtet i ein vegetarvariant."
        ],
        "serving": [
          "Server lun med grøn salat."
        ],
        "commonMistakes": [
          "Unngå vassrik kjøtsaus og rå aubergine."
        ]
      }
    },
    "sv": {
      "summary": "Ugnsrätt med aubergine, kryddig köttsås och béchamel.",
      "body": {
        "overview": "I den grekiska varianten varvas stekta grönsaker och köttsås under en tjock vit sås.",
        "history": "Moussaka ingår i en större familj av rätter i östra Medelhavsområdet. Den grekiska ugnsvarianten är särskilt känd för béchamellagret.",
        "flavor": "Fyllig köttsmak, mjuk aubergine och milt kryddig sås.",
        "technique": "Förstek auberginen och koka ihop köttsåsen innan rätten sätts samman.",
        "essentials": [
          "2 auberginer",
          "400 g köttfärs",
          "1 lök"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 90 min",
          "ingredients": [
            "2 auberginer",
            "400 g köttfärs",
            "1 lök",
            "400 g krossade tomater",
            "kanel",
            "40 g smör",
            "40 g mjöl",
            "500 ml mjölk",
            "60 g riven ost"
          ],
          "steps": [
            "Skiva auberginerna, pensla med olja och baka vid 220 °C tills de är mjuka.",
            "Bryn kött och lök, tillsätt tomat och lite kanel och koka ihop.",
            "Gör béchamel av smör, mjöl och mjölk.",
            "Lägg aubergine och köttsås i en form, toppa med béchamel och ost.",
            "Grädda vid 190 °C tills gyllene och genomvarm. Låt vila innan den delas i bitar."
          ]
        },
        "variants": [
          "Potatis kan ingå i lagren, och linser kan ersätta köttet i en vegetarisk variant."
        ],
        "serving": [
          "Servera ljummen med grönsallad."
        ],
        "commonMistakes": [
          "Undvik vattnig köttsås och rå aubergine."
        ]
      }
    },
    "da": {
      "summary": "Ovnret med aubergine, krydret kødsauce og béchamel.",
      "body": {
        "overview": "I den græske variant lægges stegte grøntsager og kødsauce lagvis under en tyk hvid sauce.",
        "history": "Moussaka indgår i en større familie af retter i det østlige Middelhav. Den græske ovnvariant er især kendt for béchamellaget.",
        "flavor": "Fyldig kødsmag, blød aubergine og mildt krydret sauce.",
        "technique": "Forsteg auberginen, og kog kødsaucen ind, før retten samles.",
        "essentials": [
          "2 auberginer",
          "400 g hakket kød",
          "1 løg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 90 min",
          "ingredients": [
            "2 auberginer",
            "400 g hakket kød",
            "1 løg",
            "400 g hakkede tomater",
            "kanel",
            "40 g smør",
            "40 g mel",
            "500 ml mælk",
            "60 g revet ost"
          ],
          "steps": [
            "Skær auberginerne i skiver, pensl med olie, og bag ved 220 °C, til de er møre.",
            "Brun kød og løg, tilsæt tomat og lidt kanel, og kog ind.",
            "Lav béchamel af smør, mel og mælk.",
            "Læg aubergine og kødsauce i et fad, og top med béchamel og ost.",
            "Bag ved 190 °C, til retten er gylden og gennemvarm. Lad hvile før udskæring."
          ]
        },
        "variants": [
          "Kartofler kan indgå i lagene, og linser kan erstatte kødet i en vegetarvariant."
        ],
        "serving": [
          "Servér lun med grøn salat."
        ],
        "commonMistakes": [
          "Undgå vandet kødsauce og rå aubergine."
        ]
      }
    },
    "fi": {
      "summary": "Uuniruoka, jossa on munakoisoa, mausteista lihakastiketta ja béchamelkastiketta.",
      "body": {
        "overview": "Kreikkalaisessa muunnelmassa paistetut kasvikset ja lihakastike ladotaan kerroksittain paksun valkokastikkeen alle.",
        "history": "Moussaka kuuluu laajempaan itäisen Välimeren ruokaperinteeseen. Kreikkalainen uuniversio tunnetaan erityisesti béchamelkerroksesta.",
        "flavor": "Täyteläinen lihan maku, pehmeä munakoiso ja miedosti maustettu kastike.",
        "technique": "Esipaista munakoiso ja keitä lihakastiketta kokoon ennen ruoan kokoamista.",
        "essentials": [
          "2 munakoisoa",
          "400 g jauhelihaa",
          "1 sipuli"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 90 min",
          "ingredients": [
            "2 munakoisoa",
            "400 g jauhelihaa",
            "1 sipuli",
            "400 g tomaattimurskaa",
            "kanelia",
            "40 g voita",
            "40 g jauhoja",
            "500 ml maitoa",
            "60 g juustoraastetta"
          ],
          "steps": [
            "Viipaloi munakoisot, sivele öljyllä ja paista 220 °C:ssa pehmeiksi.",
            "Ruskista liha ja sipuli, lisää tomaatti ja hieman kanelia ja keitä kokoon.",
            "Valmista béchamel voista, jauhoista ja maidosta.",
            "Lado munakoisot ja lihakastike vuokaan, lisää päälle béchamel ja juusto.",
            "Paista 190 °C:ssa kullanruskeaksi ja kauttaaltaan kuumaksi. Anna vetäytyä ennen leikkaamista."
          ]
        },
        "variants": [
          "Kerroksiin voi lisätä perunaa, ja kasvisversiossa lihan voi korvata linsseillä."
        ],
        "serving": [
          "Tarjoa haaleana vihreän salaatin kanssa."
        ],
        "commonMistakes": [
          "Vältä vetistä lihakastiketta ja raakaa munakoisoa."
        ]
      }
    },
    "is": {
      "summary": "Ofnréttur með eggaldini, kryddaðri kjötsósu og béchamel-sósu.",
      "body": {
        "overview": "Í gríska afbrigðinu er steikt grænmeti og kjötsósa lagt í lög undir þykkri hvítri sósu.",
        "history": "Moussaka tilheyrir stærri fjölskyldu rétta við austanvert Miðjarðarhaf. Gríska ofnafbrigðið er einkum þekkt fyrir béchamel-lagið.",
        "flavor": "Kraftmikið kjötbragð, mjúkt eggaldin og mildilega krydduð sósa.",
        "technique": "Forsteikið eggaldinið og sjóðið kjötsósuna niður áður en rétturinn er settur saman.",
        "essentials": [
          "2 eggaldin",
          "400 g hakk",
          "1 laukur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 90 mín.",
          "ingredients": [
            "2 eggaldin",
            "400 g hakk",
            "1 laukur",
            "400 g saxaðir tómatar",
            "kanill",
            "40 g smjör",
            "40 g hveiti",
            "500 ml mjólk",
            "60 g rifinn ostur"
          ],
          "steps": [
            "Skerið eggaldinin í sneiðar, penslið með olíu og bakið við 220 °C þar til þau eru mjúk.",
            "Brúnið kjöt og lauk, bætið tómötum og smá kanil við og sjóðið niður.",
            "Búið til béchamel úr smjöri, hveiti og mjólk.",
            "Setjið eggaldin og kjötsósu í mót og bætið béchamel og osti ofan á.",
            "Bakið við 190 °C þar til rétturinn er gullinn og heitur í gegn. Látið hvíla áður en skorið er í bita."
          ]
        },
        "variants": [
          "Kartöflur geta verið í lögunum og linsubaunir komið í stað kjöts í grænmetisafbrigði."
        ],
        "serving": [
          "Berið fram volgt með grænu salati."
        ],
        "commonMistakes": [
          "Forðist vatnskennda kjötsósu og hrátt eggaldin."
        ]
      }
    }
  },
  "souvlaki": {
    "nn": {
      "summary": "Greske grillspyd med kjøt, sitron og oregano.",
      "body": {
        "overview": "Små marinerte kjøtstykke blir grilla på spyd og serverte med brød eller som tallerkenrett.",
        "history": "Souvlaki er ein utbreidd gresk gatematrett. Kalamaki blir mellom anna brukt i Aten om kjøtspydet.",
        "flavor": "Saftig, syrleg og urteprega.",
        "technique": "Skjer kjøtet i jamstore bitar og grill til gjennomsteikt.",
        "essentials": [
          "600 g kyllinglårfilet",
          "2 ss olivenolje",
          "1 sitron"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30 min + marinering",
          "ingredients": [
            "600 g kyllinglårfilet",
            "2 ss olivenolje",
            "1 sitron",
            "2 kvitlauksfedd",
            "2 ts oregano",
            "salt",
            "pitabrød"
          ],
          "steps": [
            "Skjer kjøtet i bitar og mariner i olje, sitron, kvitlauk og oregano i kjøleskap.",
            "Tre kjøtet på spyd.",
            "Grill eller steik til gjennomsteikt.",
            "Server med varmt pitabrød, grønsaker og tzatziki."
          ]
        },
        "variants": [
          "Svinekjøt er òg vanleg, medan andre variantar brukar lam eller grønsaker."
        ],
        "serving": [
          "Server med tomat, lauk og tzatziki."
        ],
        "commonMistakes": [
          "Ikkje bruk marinade frå rått kjøt som kald saus."
        ]
      }
    },
    "sv": {
      "summary": "Grekiska grillspett med kött, citron och oregano.",
      "body": {
        "overview": "Små marinerade köttbitar grillas på spett och serveras med bröd eller på tallrik.",
        "history": "Souvlaki är en vanlig grekisk gatumaträtt. Kalamaki används bland annat i Aten om köttspettet.",
        "flavor": "Saftig, syrlig och örtig.",
        "technique": "Skär köttet i jämnstora bitar och grilla tills det är genomstekt.",
        "essentials": [
          "600 g kycklinglårfilé",
          "2 msk olivolja",
          "1 citron"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30 min + marinering",
          "ingredients": [
            "600 g kycklinglårfilé",
            "2 msk olivolja",
            "1 citron",
            "2 vitlöksklyftor",
            "2 tsk oregano",
            "salt",
            "pitabröd"
          ],
          "steps": [
            "Skär köttet i bitar och marinera i olja, citron, vitlök och oregano i kylskåp.",
            "Trä köttet på spett.",
            "Grilla eller stek tills det är genomstekt.",
            "Servera med varmt pitabröd, grönsaker och tzatziki."
          ]
        },
        "variants": [
          "Fläskkött är också vanligt, och andra varianter använder lamm eller grönsaker."
        ],
        "serving": [
          "Servera med tomat, lök och tzatziki."
        ],
        "commonMistakes": [
          "Använd inte marinad från rått kött som kall sås."
        ]
      }
    },
    "da": {
      "summary": "Græske grillspyd med kød, citron og oregano.",
      "body": {
        "overview": "Små marinerede kødstykker grilles på spyd og serveres med brød eller som tallerkenret.",
        "history": "Souvlaki er en udbredt græsk gademadsret. Kalamaki bruges blandt andet i Athen om kødspyddet.",
        "flavor": "Saftig, syrlig og urtepræget.",
        "technique": "Skær kødet i lige store stykker, og grill, til det er gennemstegt.",
        "essentials": [
          "600 g kyllingelårfilet",
          "2 spsk olivenolie",
          "1 citron"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30 min + marinering",
          "ingredients": [
            "600 g kyllingelårfilet",
            "2 spsk olivenolie",
            "1 citron",
            "2 fed hvidløg",
            "2 tsk oregano",
            "salt",
            "pitabrød"
          ],
          "steps": [
            "Skær kødet i stykker, og marinér i olie, citron, hvidløg og oregano i køleskab.",
            "Sæt kødet på spyd.",
            "Grill eller steg, til det er gennemstegt.",
            "Servér med varmt pitabrød, grøntsager og tzatziki."
          ]
        },
        "variants": [
          "Svinekød er også almindeligt, og andre varianter bruger lam eller grøntsager."
        ],
        "serving": [
          "Servér med tomat, løg og tzatziki."
        ],
        "commonMistakes": [
          "Brug ikke marinade fra råt kød som kold sauce."
        ]
      }
    },
    "fi": {
      "summary": "Kreikkalaisia lihavartaita, joissa on sitruunaa ja oreganoa.",
      "body": {
        "overview": "Pienet marinoidut lihapalat grillataan vartaissa ja tarjotaan leivän kanssa tai lautasannoksena.",
        "history": "Souvlaki on yleinen kreikkalainen katuruoka. Kalamaki tarkoittaa lihavarrasta muun muassa Ateenassa.",
        "flavor": "Mehukas, hapan ja yrttinen.",
        "technique": "Leikkaa liha tasakokoisiksi paloiksi ja grillaa läpikypsäksi.",
        "essentials": [
          "600 g luutonta kanan reisilihaa",
          "2 rkl oliiviöljyä",
          "1 sitruuna"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30 min + marinointi",
          "ingredients": [
            "600 g luutonta kanan reisilihaa",
            "2 rkl oliiviöljyä",
            "1 sitruuna",
            "2 valkosipulinkynttä",
            "2 tl oreganoa",
            "suolaa",
            "pitaleipää"
          ],
          "steps": [
            "Leikkaa liha paloiksi ja marinoi öljyn, sitruunan, valkosipulin ja oreganon kanssa jääkaapissa.",
            "Pujota liha vartaisiin.",
            "Grillaa tai paista läpikypsäksi.",
            "Tarjoa lämpimän pitaleivän, kasvisten ja tzatzikin kanssa."
          ]
        },
        "variants": [
          "Myös porsaanliha on yleistä, ja muissa versioissa käytetään lammasta tai kasviksia."
        ],
        "serving": [
          "Tarjoa tomaatin, sipulin ja tzatzikin kanssa."
        ],
        "commonMistakes": [
          "Älä käytä raa'an lihan marinadia kylmänä kastikkeena."
        ]
      }
    },
    "is": {
      "summary": "Grísk grillspjót með kjöti, sítrónu og oregano.",
      "body": {
        "overview": "Litlir marineraðir kjötbitar eru grillaðir á spjótum og bornir fram með brauði eða á diski.",
        "history": "Souvlaki er útbreiddur grískur götumatur. Heitið kalamaki er meðal annars notað í Aþenu um kjötspjótið.",
        "flavor": "Safaríkt, súrt og með kryddjurtabragði.",
        "technique": "Skerið kjötið í jafnstóra bita og grillið þar til það er gegnsteikt.",
        "essentials": [
          "600 g úrbeinuð kjúklingalæri",
          "2 msk ólífuolía",
          "1 sítróna"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30 mín. + marinering",
          "ingredients": [
            "600 g úrbeinuð kjúklingalæri",
            "2 msk ólífuolía",
            "1 sítróna",
            "2 hvítlauksrif",
            "2 tsk oregano",
            "salt",
            "pítubrauð"
          ],
          "steps": [
            "Skerið kjötið í bita og marinerið í olíu, sítrónu, hvítlauk og oregano í ísskáp.",
            "Þræðið kjötið á spjót.",
            "Grillið eða steikið þar til það er gegnsteikt.",
            "Berið fram með heitu pítubrauði, grænmeti og tzatziki."
          ]
        },
        "variants": [
          "Svínakjöt er einnig algengt og önnur afbrigði nota lambakjöt eða grænmeti."
        ],
        "serving": [
          "Berið fram með tómötum, lauk og tzatziki."
        ],
        "commonMistakes": [
          "Notið ekki marineringu af hráu kjöti sem kalda sósu."
        ]
      }
    }
  },
  "gyros": {
    "nn": {
      "summary": "Gresk kjøtrett med tynne skiver frå eit roterande, loddrett grillspyd.",
      "body": {
        "overview": "Kjøtet blir gjerne servert i pita med lauk, tomat og tzatziki.",
        "history": "Gyros er ein sentral del av gresk grill- og gatematkultur, med likskapstrekk til döner og shawarma.",
        "flavor": "Rista, saftig og krydra.",
        "technique": "Heime kan tynne, marinerte kjøtstrimlar steikast på høg varme. Dette etterliknar smaken, ikkje sjølve grillmetoden.",
        "essentials": [
          "600 g kyllinglårfilet",
          "2 ss olivenolje",
          "1 ss sitronsaft"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 35 min + marinering",
          "ingredients": [
            "600 g kyllinglårfilet",
            "2 ss olivenolje",
            "1 ss sitronsaft",
            "kvitlauk",
            "oregano",
            "paprikapulver",
            "4 pitabrød",
            "tomat",
            "raudlauk",
            "tzatziki"
          ],
          "steps": [
            "Skjer kjøtet i tynne strimlar.",
            "Mariner i olje, sitron og krydder i kjøleskap.",
            "Steik i små omgangar til gjennomsteikt og bruna.",
            "Fyll varmt pitabrød med kjøt, grønsaker og tzatziki."
          ]
        },
        "variants": [
          "Gyros av svinekjøt eller kylling er utbreidd, og pommes frites kan inngå i pitaen."
        ],
        "serving": [
          "Server som pita eller tallerkenrett."
        ],
        "commonMistakes": [
          "Ikkje overfyll panna."
        ]
      }
    },
    "sv": {
      "summary": "Grekisk kötträtt med tunna skivor från ett roterande, lodrätt grillspett.",
      "body": {
        "overview": "Köttet serveras gärna i pita med lök, tomat och tzatziki.",
        "history": "Gyros är en central del av grekisk grill- och gatumatskultur, med likheter med döner och shawarma.",
        "flavor": "Rostad, saftig och kryddig.",
        "technique": "Hemma kan tunna, marinerade köttstrimlor stekas på hög värme. Det efterliknar smaken, inte själva grillmetoden.",
        "essentials": [
          "600 g kycklinglårfilé",
          "2 msk olivolja",
          "1 msk citronsaft"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 35 min + marinering",
          "ingredients": [
            "600 g kycklinglårfilé",
            "2 msk olivolja",
            "1 msk citronsaft",
            "vitlök",
            "oregano",
            "paprikapulver",
            "4 pitabröd",
            "tomat",
            "rödlök",
            "tzatziki"
          ],
          "steps": [
            "Skär köttet i tunna strimlor.",
            "Marinera i olja, citron och kryddor i kylskåp.",
            "Stek i små omgångar tills köttet är genomstekt och brynt.",
            "Fyll varmt pitabröd med kött, grönsaker och tzatziki."
          ]
        },
        "variants": [
          "Gyros av fläskkött eller kyckling är vanlig, och pommes frites kan ingå i pitan."
        ],
        "serving": [
          "Servera i pita eller som tallriksrätt."
        ],
        "commonMistakes": [
          "Överfyll inte pannan."
        ]
      }
    },
    "da": {
      "summary": "Græsk kødret med tynde skiver fra et roterende, lodret grillspyd.",
      "body": {
        "overview": "Kødet serveres gerne i pita med løg, tomat og tzatziki.",
        "history": "Gyros er en central del af græsk grill- og gademadskultur, med ligheder med döner og shawarma.",
        "flavor": "Ristet, saftig og krydret.",
        "technique": "Hjemme kan tynde, marinerede kødstrimler steges ved høj varme. Det efterligner smagen, ikke selve grillmetoden.",
        "essentials": [
          "600 g kyllingelårfilet",
          "2 spsk olivenolie",
          "1 spsk citronsaft"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 35 min + marinering",
          "ingredients": [
            "600 g kyllingelårfilet",
            "2 spsk olivenolie",
            "1 spsk citronsaft",
            "hvidløg",
            "oregano",
            "paprikapulver",
            "4 pitabrød",
            "tomat",
            "rødløg",
            "tzatziki"
          ],
          "steps": [
            "Skær kødet i tynde strimler.",
            "Marinér i olie, citron og krydderier i køleskab.",
            "Steg ad små omgange, til kødet er gennemstegt og brunet.",
            "Fyld varmt pitabrød med kød, grøntsager og tzatziki."
          ]
        },
        "variants": [
          "Gyros af svinekød eller kylling er udbredt, og pommes frites kan indgå i pitaen."
        ],
        "serving": [
          "Servér i pita eller som tallerkenret."
        ],
        "commonMistakes": [
          "Overfyld ikke panden."
        ]
      }
    },
    "fi": {
      "summary": "Kreikkalainen liharuoka, jossa liha leikataan ohuiksi viipaleiksi pyörivästä pystysuorasta grillivartaasta.",
      "body": {
        "overview": "Liha tarjotaan usein pitaleivässä sipulin, tomaatin ja tzatzikin kanssa.",
        "history": "Gyros on keskeinen osa kreikkalaista grilli- ja katuruokakulttuuria, ja muistuttaa döneriä ja shawarmaa.",
        "flavor": "Paahteinen, mehukas ja mausteinen.",
        "technique": "Kotona ohuet marinoidut lihasuikaleet voi paistaa kovalla lämmöllä. Tämä jäljittelee makua, ei varsinaista grillausmenetelmää.",
        "essentials": [
          "600 g luutonta kanan reisilihaa",
          "2 rkl oliiviöljyä",
          "1 rkl sitruunamehua"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 35 min + marinointi",
          "ingredients": [
            "600 g luutonta kanan reisilihaa",
            "2 rkl oliiviöljyä",
            "1 rkl sitruunamehua",
            "valkosipulia",
            "oreganoa",
            "paprikajauhetta",
            "4 pitaleipää",
            "tomaattia",
            "punasipulia",
            "tzatzikia"
          ],
          "steps": [
            "Leikkaa liha ohuiksi suikaleiksi.",
            "Marinoi öljyn, sitruunan ja mausteiden kanssa jääkaapissa.",
            "Paista pienissä erissä läpikypsäksi ja ruskeaksi.",
            "Täytä lämmin pitaleipä lihalla, kasviksilla ja tzatzikilla."
          ]
        },
        "variants": [
          "Porsaanlihasta tai kanasta valmistettu gyros on yleinen, ja pitaleivässä voi olla myös ranskalaisia perunoita."
        ],
        "serving": [
          "Tarjoa pitaleivässä tai lautasannoksena."
        ],
        "commonMistakes": [
          "Älä täytä pannua liikaa."
        ]
      }
    },
    "is": {
      "summary": "Grískur kjötréttur með þunnum sneiðum af lóðréttu snúningsspjóti.",
      "body": {
        "overview": "Kjötið er gjarnan borið fram í pítu með lauk, tómötum og tzatziki.",
        "history": "Gyros er mikilvægur hluti grískrar grill- og götumatarhefðar og líkist döner og shawarma.",
        "flavor": "Ristað, safaríkt og kryddað.",
        "technique": "Heima má steikja þunnar, marineraðar kjötræmur við háan hita. Það líkir eftir bragðinu en ekki sjálfri grillaðferðinni.",
        "essentials": [
          "600 g úrbeinuð kjúklingalæri",
          "2 msk ólífuolía",
          "1 msk sítrónusafi"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 35 mín. + marinering",
          "ingredients": [
            "600 g úrbeinuð kjúklingalæri",
            "2 msk ólífuolía",
            "1 msk sítrónusafi",
            "hvítlaukur",
            "oregano",
            "paprikuduft",
            "4 pítubrauð",
            "tómatar",
            "rauðlaukur",
            "tzatziki"
          ],
          "steps": [
            "Skerið kjötið í þunnar ræmur.",
            "Marinerið í olíu, sítrónu og kryddi í ísskáp.",
            "Steikið í litlum skömmtum þar til kjötið er gegnsteikt og brúnað.",
            "Fyllið heitt pítubrauð með kjöti, grænmeti og tzatziki."
          ]
        },
        "variants": [
          "Gyros úr svína- eða kjúklingakjöti er algengt og franskar kartöflur geta verið í pítunni."
        ],
        "serving": [
          "Berið fram í pítu eða á diski."
        ],
        "commonMistakes": [
          "Yfirfyllið ekki pönnuna."
        ]
      }
    }
  },
  "spanakopita": {
    "nn": {
      "summary": "Gresk filodeigspai med spinat, feta og urter.",
      "body": {
        "overview": "Tynne deigark omsluttar eit salt, urteprega fyll.",
        "history": "Spanakopita høyrer til den greske tradisjonen med fylte paiar, som finst i mange former og storleikar.",
        "flavor": "Sprø flak, saftig spinat og salt feta.",
        "technique": "Press ut overflødig væske frå spinaten og pensle deigarka lett med olje.",
        "essentials": [
          "250 g filodeig",
          "500 g spinat",
          "200 g feta"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 60 min",
          "ingredients": [
            "250 g filodeig",
            "500 g spinat",
            "200 g feta",
            "3 vårlaukar",
            "dill",
            "2 egg",
            "olivenolje"
          ],
          "steps": [
            "Varm spinaten kort til han fell saman, avkjøl og press ut væske.",
            "Bland med smuldra feta, vårlauk, dill og egg.",
            "Legg fleire oljepensla filoark i ei form, fordel fyllet og dekk med resten.",
            "Steik ved 190 °C til gyllen og fyllet har stivna."
          ]
        },
        "variants": [
          "Kan formast som små trekantar eller stor pai."
        ],
        "serving": [
          "Server lun eller romtemperert etter kort avkjøling."
        ],
        "commonMistakes": [
          "Ikkje lat filodeigen tørke ut under arbeidet."
        ]
      }
    },
    "sv": {
      "summary": "Grekisk filodegspaj med spenat, feta och örter.",
      "body": {
        "overview": "Tunna degark omsluter en salt, örtig fyllning.",
        "history": "Spanakopita hör till den grekiska traditionen med fyllda pajer i många former och storlekar.",
        "flavor": "Krispiga lager, saftig spenat och salt feta.",
        "technique": "Pressa ut överflödig vätska ur spenaten och pensla degarken lätt med olja.",
        "essentials": [
          "250 g filodeg",
          "500 g spenat",
          "200 g feta"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 60 min",
          "ingredients": [
            "250 g filodeg",
            "500 g spenat",
            "200 g feta",
            "3 salladslökar",
            "dill",
            "2 ägg",
            "olivolja"
          ],
          "steps": [
            "Värm spenaten kort tills den faller ihop, låt svalna och pressa ut vätskan.",
            "Blanda med smulad feta, salladslök, dill och ägg.",
            "Lägg flera oljepenslade filoark i en form, fördela fyllningen och täck med resten.",
            "Grädda vid 190 °C tills pajen är gyllene och fyllningen stelnat."
          ]
        },
        "variants": [
          "Kan formas som små trekanter eller en stor paj."
        ],
        "serving": [
          "Servera ljummen eller rumstempererad efter kort avsvalning."
        ],
        "commonMistakes": [
          "Låt inte filodegen torka ut under arbetet."
        ]
      }
    },
    "da": {
      "summary": "Græsk filodejstærte med spinat, feta og urter.",
      "body": {
        "overview": "Tynde dejark omslutter et salt, urtepræget fyld.",
        "history": "Spanakopita hører til den græske tradition med fyldte tærter, som findes i mange former og størrelser.",
        "flavor": "Sprøde lag, saftig spinat og salt feta.",
        "technique": "Pres overskydende væske ud af spinaten, og pensl dejarkene let med olie.",
        "essentials": [
          "250 g filodej",
          "500 g spinat",
          "200 g feta"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 60 min",
          "ingredients": [
            "250 g filodej",
            "500 g spinat",
            "200 g feta",
            "3 forårsløg",
            "dild",
            "2 æg",
            "olivenolie"
          ],
          "steps": [
            "Varm spinaten kort, til den falder sammen, afkøl, og pres væske ud.",
            "Bland med smuldret feta, forårsløg, dild og æg.",
            "Læg flere oliepenslede filoark i en form, fordel fyldet, og dæk med resten.",
            "Bag ved 190 °C, til tærten er gylden, og fyldet har sat sig."
          ]
        },
        "variants": [
          "Kan formes som små trekanter eller en stor tærte."
        ],
        "serving": [
          "Servér lun eller ved stuetemperatur efter kort afkøling."
        ],
        "commonMistakes": [
          "Lad ikke filodejen tørre ud under arbejdet."
        ]
      }
    },
    "fi": {
      "summary": "Kreikkalainen filotaikinapiirakka, jossa on pinaattia, fetaa ja yrttejä.",
      "body": {
        "overview": "Ohuet taikinalevyt ympäröivät suolaista ja yrttistä täytettä.",
        "history": "Spanakopita kuuluu kreikkalaiseen täytettyjen piirakoiden perinteeseen, jossa on monenlaisia muotoja ja kokoja.",
        "flavor": "Rapeat kerrokset, mehukas pinaatti ja suolainen feta.",
        "technique": "Purista pinaatista ylimääräinen neste ja sivele taikinalevyt kevyesti öljyllä.",
        "essentials": [
          "250 g filotaikinaa",
          "500 g pinaattia",
          "200 g fetaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 60 min",
          "ingredients": [
            "250 g filotaikinaa",
            "500 g pinaattia",
            "200 g fetaa",
            "3 kevätsipulia",
            "tilliä",
            "2 kananmunaa",
            "oliiviöljyä"
          ],
          "steps": [
            "Kuumenna pinaattia hetki, kunnes se painuu kasaan, jäähdytä ja purista neste pois.",
            "Sekoita murennettuun fetaan, kevätsipuliin, tilliin ja kananmuniin.",
            "Lado useita öljyllä siveltyjä filolevyjä vuokaan, levitä täyte ja peitä lopuilla levyillä.",
            "Paista 190 °C:ssa, kunnes pinta on kullanruskea ja täyte hyytynyt."
          ]
        },
        "variants": [
          "Voi muotoilla pieniksi kolmioiksi tai suureksi piirakaksi."
        ],
        "serving": [
          "Tarjoa haaleana tai huoneenlämpöisenä lyhyen jäähdytyksen jälkeen."
        ],
        "commonMistakes": [
          "Älä anna filotaikinan kuivua työstämisen aikana."
        ]
      }
    },
    "is": {
      "summary": "Grísk filódeigsbaka með spínati, fetaosti og kryddjurtum.",
      "body": {
        "overview": "Þunnar deigplötur umlykja salta fyllingu með kryddjurtum.",
        "history": "Spanakopita tilheyrir grískri hefð fylltra baka í ýmsum stærðum og lögunum.",
        "flavor": "Stökk lög, safaríkt spínat og saltur fetaostur.",
        "technique": "Kreistið umframvökva úr spínatinu og penslið deigplöturnar létt með olíu.",
        "essentials": [
          "250 g filódeig",
          "500 g spínat",
          "200 g fetaostur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 60 mín.",
          "ingredients": [
            "250 g filódeig",
            "500 g spínat",
            "200 g fetaostur",
            "3 vorlaukar",
            "dill",
            "2 egg",
            "ólífuolía"
          ],
          "steps": [
            "Hitið spínatið stutt þar til það fellur saman, kælið og kreistið vökvann úr.",
            "Blandið saman við mulinn fetaost, vorlauk, dill og egg.",
            "Leggið nokkrar olíupenslaðar filóplötur í mót, dreifið fyllingunni og hyljið með afganginum.",
            "Bakið við 190 °C þar til bakan er gullin og fyllingin hefur stífnað."
          ]
        },
        "variants": [
          "Má móta í litla þríhyrninga eða stóra böku."
        ],
        "serving": [
          "Berið fram volgt eða við stofuhita eftir stutta kælingu."
        ],
        "commonMistakes": [
          "Látið filódeigið ekki þorna meðan unnið er."
        ]
      }
    }
  },
  "tzatziki": {
    "nn": {
      "summary": "Kald gresk yoghurtdipp med agurk og kvitlauk.",
      "body": {
        "overview": "Tjukk yoghurt blir blanda med avrent, riven agurk og aromatiske ingrediensar.",
        "history": "Tzatziki blir servert som meze og til grillmat i gresk matkultur. Nærståande yoghurtsausar finst i regionen.",
        "flavor": "Frisk, kremete, syrleg og kvitlauksprega.",
        "technique": "Fjern overflødig væske frå agurken før han blir blanda inn.",
        "essentials": [
          "400 g gresk yoghurt",
          "1 agurk",
          "1–2 kvitlauksfedd"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 15 min",
          "ingredients": [
            "400 g gresk yoghurt",
            "1 agurk",
            "1–2 kvitlauksfedd",
            "1 ss olivenolje",
            "1 ss sitronsaft",
            "dill, valfritt",
            "salt"
          ],
          "steps": [
            "Riv agurken og press ut væska.",
            "Rør saman yoghurt, agurk og finriven kvitlauk.",
            "Tilset olje, sitron og salt etter smak.",
            "Avkjøl til servering."
          ]
        },
        "variants": [
          "Dill, mynte eller eddik blir brukte i ulike variantar."
        ],
        "serving": [
          "Server med brød, grønsaker, souvlaki eller gyros."
        ],
        "commonMistakes": [
          "Ikkje bruk agurk utan å la han renne av."
        ]
      }
    },
    "sv": {
      "summary": "Kall grekisk yoghurtdipp med gurka och vitlök.",
      "body": {
        "overview": "Tjock yoghurt blandas med avrunnen, riven gurka och aromatiska ingredienser.",
        "history": "Tzatziki serveras som meze och till grillat i grekisk matkultur. Besläktade yoghurtsåser finns i regionen.",
        "flavor": "Frisk, krämig, syrlig och vitlökspräglad.",
        "technique": "Avlägsna överflödig vätska från gurkan innan den blandas ner.",
        "essentials": [
          "400 g grekisk yoghurt",
          "1 gurka",
          "1–2 vitlöksklyftor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 15 min",
          "ingredients": [
            "400 g grekisk yoghurt",
            "1 gurka",
            "1–2 vitlöksklyftor",
            "1 msk olivolja",
            "1 msk citronsaft",
            "dill, valfritt",
            "salt"
          ],
          "steps": [
            "Riv gurkan och pressa ut vätskan.",
            "Rör ihop yoghurt, gurka och finriven vitlök.",
            "Tillsätt olja, citron och salt efter smak.",
            "Kyl fram till servering."
          ]
        },
        "variants": [
          "Dill, mynta eller vinäger används i olika varianter."
        ],
        "serving": [
          "Servera med bröd, grönsaker, souvlaki eller gyros."
        ],
        "commonMistakes": [
          "Använd inte gurka utan att låta den rinna av."
        ]
      }
    },
    "da": {
      "summary": "Kold græsk yoghurtdip med agurk og hvidløg.",
      "body": {
        "overview": "Tyk yoghurt blandes med afdryppet, revet agurk og aromatiske ingredienser.",
        "history": "Tzatziki serveres som meze og til grillmad i græsk madkultur. Beslægtede yoghurtsaucer findes i regionen.",
        "flavor": "Frisk, cremet, syrlig og præget af hvidløg.",
        "technique": "Fjern overskydende væske fra agurken, før den blandes i.",
        "essentials": [
          "400 g græsk yoghurt",
          "1 agurk",
          "1–2 fed hvidløg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 15 min",
          "ingredients": [
            "400 g græsk yoghurt",
            "1 agurk",
            "1–2 fed hvidløg",
            "1 spsk olivenolie",
            "1 spsk citronsaft",
            "dild, valgfrit",
            "salt"
          ],
          "steps": [
            "Riv agurken, og pres væsken ud.",
            "Rør yoghurt, agurk og fintrevet hvidløg sammen.",
            "Tilsæt olie, citron og salt efter smag.",
            "Afkøl indtil servering."
          ]
        },
        "variants": [
          "Dild, mynte eller eddike bruges i forskellige varianter."
        ],
        "serving": [
          "Servér med brød, grøntsager, souvlaki eller gyros."
        ],
        "commonMistakes": [
          "Brug ikke agurk uden at lade den dryppe af."
        ]
      }
    },
    "fi": {
      "summary": "Kylmä kreikkalainen jogurttidippi, jossa on kurkkua ja valkosipulia.",
      "body": {
        "overview": "Paksuun jogurttiin sekoitetaan valutettua kurkkuraastetta ja mausteita.",
        "history": "Tzatzikia tarjotaan mezenä ja grilliruoan lisukkeena kreikkalaisessa ruokakulttuurissa. Alueella on myös samankaltaisia jogurttikastikkeita.",
        "flavor": "Raikas, kermainen, hapan ja valkosipulinen.",
        "technique": "Poista kurkusta ylimääräinen neste ennen sekoittamista.",
        "essentials": [
          "400 g kreikkalaista jogurttia",
          "1 kurkku",
          "1–2 valkosipulinkynttä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 15 min",
          "ingredients": [
            "400 g kreikkalaista jogurttia",
            "1 kurkku",
            "1–2 valkosipulinkynttä",
            "1 rkl oliiviöljyä",
            "1 rkl sitruunamehua",
            "tilliä, valinnainen",
            "suolaa"
          ],
          "steps": [
            "Raasta kurkku ja purista neste pois.",
            "Sekoita jogurtti, kurkku ja hienoksi raastettu valkosipuli.",
            "Lisää öljyä, sitruunaa ja suolaa maun mukaan.",
            "Pidä kylmässä tarjoiluun asti."
          ]
        },
        "variants": [
          "Eri muunnelmissa käytetään tilliä, minttua tai etikkaa."
        ],
        "serving": [
          "Tarjoa leivän, kasvisten, souvlakin tai gyroksen kanssa."
        ],
        "commonMistakes": [
          "Älä käytä kurkkua valuttamatta sitä."
        ]
      }
    },
    "is": {
      "summary": "Köld grísk jógúrtídýfa með agúrku og hvítlauk.",
      "body": {
        "overview": "Þykkri jógúrt er blandað við rifna agúrku sem hefur verið látin renna af og ilmandi hráefni.",
        "history": "Tzatziki er borið fram sem meze og með grillmat í grískri matarmenningu. Skyldar jógúrtsósur eru til á svæðinu.",
        "flavor": "Ferskt, rjómakennt, súrt og með hvítlauksbragði.",
        "technique": "Fjarlægið umframvökva úr agúrkunni áður en henni er blandað saman við.",
        "essentials": [
          "400 g grísk jógúrt",
          "1 agúrka",
          "1–2 hvítlauksrif"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 15 mín.",
          "ingredients": [
            "400 g grísk jógúrt",
            "1 agúrka",
            "1–2 hvítlauksrif",
            "1 msk ólífuolía",
            "1 msk sítrónusafi",
            "dill, valfrjálst",
            "salt"
          ],
          "steps": [
            "Rífið agúrkuna og kreistið vökvann úr.",
            "Hrærið saman jógúrt, agúrku og fínt rifnum hvítlauk.",
            "Bætið olíu, sítrónu og salti við eftir smekk.",
            "Kælið fram að framreiðslu."
          ]
        },
        "variants": [
          "Dill, mynta eða edik er notað í ýmsum afbrigðum."
        ],
        "serving": [
          "Berið fram með brauði, grænmeti, souvlaki eða gyros."
        ],
        "commonMistakes": [
          "Notið ekki agúrku án þess að láta renna af henni."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
