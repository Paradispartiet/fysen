import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave30 = {
  "fesenjan": {
    "nn": {
      "summary": "Persisk gryterett med malne valnøtter og granateplemelasse.",
      "body": {
        "overview": "Kylling trekkjer i ein tjukk, mørk nøttesaus med fruktig syre.",
        "history": "Fesenjan er ein etablert iransk khoresh og er ofte knytt til festmåltid.",
        "flavor": "Søt-syrleg, nøtteaktig og fyldig.",
        "technique": "Mal valnøttene fint og lat sausen småkoke under jamleg omrøring.",
        "essentials": [
          "600 g kyllinglår",
          "200 g valnøtter",
          "1 lauk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 90 min",
          "ingredients": [
            "600 g kyllinglår",
            "200 g valnøtter",
            "1 lauk",
            "4 ss granateplemelasse",
            "500 ml vatn",
            "gurkemeie",
            "salt",
            "olje"
          ],
          "steps": [
            "Mal valnøttene fint.",
            "Brun lauk og kylling i litt olje.",
            "Tilset nøtter, vatn og granateplemelasse og lat trekkje varsamt til kyllingen er gjennomsteikt og sausen tjukk.",
            "Smak til med meir granateplemelasse eller litt sukker etter behov."
          ]
        },
        "variants": [
          "And eller kjøtbollar blir òg brukte, og sødme og syre varierer."
        ],
        "serving": [
          "Server med persisk ris."
        ],
        "commonMistakes": [
          "Ikkje bruk høg varme som får nøttesausen til å svi seg."
        ]
      }
    },
    "sv": {
      "summary": "Persisk gryta med malda valnötter och granatäppelmelass.",
      "body": {
        "overview": "Kyckling får sjuda i en tjock, mörk nötsås med fruktig syra.",
        "history": "Fesenjan är en etablerad iransk khoresh och förknippas ofta med festmåltider.",
        "flavor": "Sötsyrlig, nötig och fyllig.",
        "technique": "Mal valnötterna fint och låt såsen sjuda under regelbunden omrörning.",
        "essentials": [
          "600 g kycklinglår",
          "200 g valnötter",
          "1 lök"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 90 min",
          "ingredients": [
            "600 g kycklinglår",
            "200 g valnötter",
            "1 lök",
            "4 msk granatäppelmelass",
            "500 ml vatten",
            "gurkmeja",
            "salt",
            "olja"
          ],
          "steps": [
            "Mal valnötterna fint.",
            "Bryn lök och kyckling i lite olja.",
            "Tillsätt nötter, vatten och granatäppelmelass och låt sjuda försiktigt tills kycklingen är genomkokt och såsen tjock.",
            "Smaka av med mer granatäppelmelass eller lite socker vid behov."
          ]
        },
        "variants": [
          "Anka eller köttbullar används också, och sötma och syra varierar."
        ],
        "serving": [
          "Servera med persiskt ris."
        ],
        "commonMistakes": [
          "Använd inte hög värme som gör att nötsåsen bränns."
        ]
      }
    },
    "da": {
      "summary": "Persisk gryderet med malede valnødder og granatæblemelasse.",
      "body": {
        "overview": "Kylling simrer i en tyk, mørk nøddesauce med frugtig syre.",
        "history": "Fesenjan er en etableret iransk khoresh og forbindes ofte med festmåltider.",
        "flavor": "Sød-syrlig, nøddeagtig og fyldig.",
        "technique": "Mal valnødderne fint, og lad saucen simre under jævnlig omrøring.",
        "essentials": [
          "600 g kyllingelår",
          "200 g valnødder",
          "1 løg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 90 min",
          "ingredients": [
            "600 g kyllingelår",
            "200 g valnødder",
            "1 løg",
            "4 spsk granatæblemelasse",
            "500 ml vand",
            "gurkemeje",
            "salt",
            "olie"
          ],
          "steps": [
            "Mal valnødderne fint.",
            "Brun løg og kylling i lidt olie.",
            "Tilsæt nødder, vand og granatæblemelasse, og lad simre forsigtigt, til kyllingen er gennemtilberedt og saucen tyk.",
            "Smag til med mere granatæblemelasse eller lidt sukker efter behov."
          ]
        },
        "variants": [
          "And eller kødboller bruges også, og sødme og syre varierer."
        ],
        "serving": [
          "Servér med persiske ris."
        ],
        "commonMistakes": [
          "Brug ikke høj varme, der får nøddesaucen til at brænde på."
        ]
      }
    },
    "fi": {
      "summary": "Persialainen pata, jossa on jauhettuja saksanpähkinöitä ja granaattiomenamelassia.",
      "body": {
        "overview": "Kanaa haudutetaan paksussa, tummassa pähkinäkastikkeessa, jossa on hedelmäistä happamuutta.",
        "history": "Fesenjan on vakiintunut iranilainen khoresh, joka yhdistetään usein juhla-aterioihin.",
        "flavor": "Makeanhapan, pähkinäinen ja täyteläinen.",
        "technique": "Jauha saksanpähkinät hienoksi ja hauduta kastiketta säännöllisesti sekoittaen.",
        "essentials": [
          "600 g kanan reisiä",
          "200 g saksanpähkinöitä",
          "1 sipuli"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 90 min",
          "ingredients": [
            "600 g kanan reisiä",
            "200 g saksanpähkinöitä",
            "1 sipuli",
            "4 rkl granaattiomenamelassia",
            "500 ml vettä",
            "kurkumaa",
            "suolaa",
            "öljyä"
          ],
          "steps": [
            "Jauha saksanpähkinät hienoksi.",
            "Ruskista sipuli ja kana öljytilkassa.",
            "Lisää pähkinät, vesi ja granaattiomenamelassi ja hauduta varovasti, kunnes kana on läpikypsää ja kastike paksua.",
            "Mausta tarvittaessa lisäämällä granaattiomenamelassia tai hieman sokeria."
          ]
        },
        "variants": [
          "Myös ankkaa tai lihapullia käytetään, ja makeus ja happamuus vaihtelevat."
        ],
        "serving": [
          "Tarjoa persialaisen riisin kanssa."
        ],
        "commonMistakes": [
          "Älä käytä kovaa lämpöä, joka polttaa pähkinäkastikkeen pohjaan."
        ]
      }
    },
    "is": {
      "summary": "Persneskur pottréttur með möluðum valhnetum og granateplamólassa.",
      "body": {
        "overview": "Kjúklingur er látinn malla í þykkri, dökkri hnetusósu með ávaxtakenndri sýru.",
        "history": "Fesenjan er rótgróinn íranskur khoresh sem oft tengist hátíðarmáltíðum.",
        "flavor": "Sætsúrt, hnetukennt og bragðmikið.",
        "technique": "Malið valhneturnar fínt og látið sósuna malla meðan hrært er reglulega.",
        "essentials": [
          "600 g kjúklingalæri",
          "200 g valhnetur",
          "1 laukur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 90 mín.",
          "ingredients": [
            "600 g kjúklingalæri",
            "200 g valhnetur",
            "1 laukur",
            "4 msk granateplamólassi",
            "500 ml vatn",
            "túrmerik",
            "salt",
            "olía"
          ],
          "steps": [
            "Malið valhneturnar fínt.",
            "Brúnið lauk og kjúkling í smá olíu.",
            "Bætið hnetum, vatni og granateplamólassa við og látið malla varlega þar til kjúklingurinn er gegnsoðinn og sósan þykk.",
            "Smakkið til með meiri granateplamólassa eða smá sykri eftir þörfum."
          ]
        },
        "variants": [
          "Önd eða kjötbollur eru einnig notaðar og sæta og sýra eru breytilegar."
        ],
        "serving": [
          "Berið fram með persneskum hrísgrjónum."
        ],
        "commonMistakes": [
          "Notið ekki háan hita sem veldur því að hnetusósan brennur."
        ]
      }
    }
  },
  "chelo-kebab": {
    "nn": {
      "summary": "Persisk måltid med dampa ris og grilla kebab.",
      "body": {
        "overview": "Chelo er ris som gjerne blir dampa luftig. Kebaben kan vere av fleire typar. Denne heimevarianten brukar koobideh av kjøtdeig.",
        "history": "Kebab med ris er ein klassisk kombinasjon i iransk restaurant- og matkultur.",
        "flavor": "Saftig, rista kjøt med mild, aromatisk ris.",
        "technique": "Klem væska ut av riven lauk og form kjøtet fast på breie spyd eller som avlange kaker.",
        "essentials": [
          "500 g kjøtdeig av lam eller storfe",
          "1 lauk",
          "salt og pepar"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 60 min",
          "ingredients": [
            "500 g kjøtdeig av lam eller storfe",
            "1 lauk",
            "salt og pepar",
            "300 g basmatiris",
            "safran etter smak",
            "smør",
            "4 tomatar",
            "sumak"
          ],
          "steps": [
            "Skyl risen, kok nesten mør og damp ferdig under lok.",
            "Riv lauken, press ut væska og bland med kjøt og krydder.",
            "Form avlange kebabar og grill eller steik til minst 71 °C i kjernen.",
            "Grill tomatane separat og server med risen, litt smør, safran og sumak."
          ]
        },
        "variants": [
          "Chelo kabab kan serverast med mellom anna koobideh eller barg av heile kjøtstykke."
        ],
        "serving": [
          "Server med grilla tomat og sumak."
        ],
        "commonMistakes": [
          "Ikkje bruk for våt kjøtfarse."
        ]
      }
    },
    "sv": {
      "summary": "Persisk måltid med ångkokt ris och grillad kebab.",
      "body": {
        "overview": "Chelo är ris som gärna ångas luftigt. Kebaben kan vara av flera typer. Den här hemmavarianten använder koobideh av köttfärs.",
        "history": "Kebab med ris är en klassisk kombination i iransk restaurang- och matkultur.",
        "flavor": "Saftigt, rostat kött med milt, aromatiskt ris.",
        "technique": "Krama ur vätskan ur riven lök och forma köttet fast på breda spett eller till avlånga biffar.",
        "essentials": [
          "500 g lamm- eller nötfärs",
          "1 lök",
          "salt och peppar"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 60 min",
          "ingredients": [
            "500 g lamm- eller nötfärs",
            "1 lök",
            "salt och peppar",
            "300 g basmatiris",
            "saffran efter smak",
            "smör",
            "4 tomater",
            "sumak"
          ],
          "steps": [
            "Skölj riset, koka nästan mjukt och ånga färdigt under lock.",
            "Riv löken, pressa ur vätskan och blanda med kött och kryddor.",
            "Forma avlånga kebaber och grilla eller stek till minst 71 °C i kärnan.",
            "Grilla tomaterna separat och servera med riset, lite smör, saffran och sumak."
          ]
        },
        "variants": [
          "Chelo kabab kan serveras med bland annat koobideh eller barg av hela köttbitar."
        ],
        "serving": [
          "Servera med grillad tomat och sumak."
        ],
        "commonMistakes": [
          "Använd inte för blöt köttfärs."
        ]
      }
    },
    "da": {
      "summary": "Persisk måltid med dampede ris og grillet kebab.",
      "body": {
        "overview": "Chelo er ris, der gerne dampes luftige. Kebaben kan være af flere typer. Denne hjemmevariant bruger koobideh af hakket kød.",
        "history": "Kebab med ris er en klassisk kombination i iransk restaurant- og madkultur.",
        "flavor": "Saftigt, ristet kød med milde, aromatiske ris.",
        "technique": "Pres væsken ud af revet løg, og form kødet fast på brede spyd eller som aflange bøffer.",
        "essentials": [
          "500 g hakket lamme- eller oksekød",
          "1 løg",
          "salt og peber"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 60 min",
          "ingredients": [
            "500 g hakket lamme- eller oksekød",
            "1 løg",
            "salt og peber",
            "300 g basmatiris",
            "safran efter smag",
            "smør",
            "4 tomater",
            "sumak"
          ],
          "steps": [
            "Skyl risene, kog dem næsten møre, og damp færdige under låg.",
            "Riv løget, pres væsken ud, og bland med kød og krydderier.",
            "Form aflange kebabber, og grill eller steg til mindst 71 °C i kernen.",
            "Grill tomaterne separat, og servér med risene, lidt smør, safran og sumak."
          ]
        },
        "variants": [
          "Chelo kabab kan serveres med blandt andet koobideh eller barg af hele kødstykker."
        ],
        "serving": [
          "Servér med grillet tomat og sumak."
        ],
        "commonMistakes": [
          "Brug ikke for våd kødfars."
        ]
      }
    },
    "fi": {
      "summary": "Persialainen ateria, jossa on höyrytettyä riisiä ja grillattua kebabia.",
      "body": {
        "overview": "Chelo on ilmavaksi höyrytettyä riisiä. Kebabia on useita lajeja. Tässä kotiversiossa käytetään jauhelihasta tehtyä koobidehia.",
        "history": "Kebab ja riisi ovat klassinen yhdistelmä iranilaisessa ravintola- ja ruokakulttuurissa.",
        "flavor": "Mehukasta, paahteista lihaa ja mietoa, aromaattista riisiä.",
        "technique": "Purista raastetusta sipulista neste ja muotoile liha tiiviisti leveisiin vartaisiin tai pitkänomaisiksi pihveiksi.",
        "essentials": [
          "500 g lampaan- tai naudanjauhelihaa",
          "1 sipuli",
          "suolaa ja pippuria"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 60 min",
          "ingredients": [
            "500 g lampaan- tai naudanjauhelihaa",
            "1 sipuli",
            "suolaa ja pippuria",
            "300 g basmatiriisiä",
            "sahramia maun mukaan",
            "voita",
            "4 tomaattia",
            "sumakkia"
          ],
          "steps": [
            "Huuhtele riisi, keitä lähes kypsäksi ja höyrytä kypsäksi kannen alla.",
            "Raasta sipuli, purista neste pois ja sekoita lihaan ja mausteisiin.",
            "Muotoile pitkänomaiset kebabit ja grillaa tai paista vähintään 71 °C:n sisälämpötilaan.",
            "Grillaa tomaatit erikseen ja tarjoa riisin, voin, sahramin ja sumakin kanssa."
          ]
        },
        "variants": [
          "Chelo kabab voidaan tarjota esimerkiksi koobidehin tai kokonaisista lihapaloista valmistetun bargin kanssa."
        ],
        "serving": [
          "Tarjoa grillatun tomaatin ja sumakin kanssa."
        ],
        "commonMistakes": [
          "Älä käytä liian kosteaa jauhelihaseosta."
        ]
      }
    },
    "is": {
      "summary": "Persnesk máltíð með gufusoðnum hrísgrjónum og grilluðum kebab.",
      "body": {
        "overview": "Chelo eru hrísgrjón sem eru gjarnan gufusoðin þar til þau eru létt og laus. Kebab getur verið af ýmsum gerðum. Þessi heimaútgáfa notar koobideh úr hakki.",
        "history": "Kebab með hrísgrjónum er klassísk samsetning í íranskri veitinga- og matarmenningu.",
        "flavor": "Safaríkt, ristað kjöt með mildum, ilmandi hrísgrjónum.",
        "technique": "Kreistið vökvann úr rifnum lauk og mótið kjötið þétt á breið spjót eða í ílangar bollur.",
        "essentials": [
          "500 g lamba- eða nautahakk",
          "1 laukur",
          "salt og pipar"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 60 mín.",
          "ingredients": [
            "500 g lamba- eða nautahakk",
            "1 laukur",
            "salt og pipar",
            "300 g basmati-hrísgrjón",
            "saffran eftir smekk",
            "smjör",
            "4 tómatar",
            "sumak"
          ],
          "steps": [
            "Skolið hrísgrjónin, sjóðið þar til næstum mjúk og gufusjóðið til fulls undir loki.",
            "Rífið laukinn, kreistið vökvann úr og blandið við kjöt og krydd.",
            "Mótið ílanga kebab-bita og grillið eða steikið þar til kjarnhiti er að minnsta kosti 71 °C.",
            "Grillið tómatana sér og berið fram með hrísgrjónunum, smá smjöri, saffrani og sumak."
          ]
        },
        "variants": [
          "Chelo kabab má meðal annars bera fram með koobideh eða barg úr heilum kjötbitum."
        ],
        "serving": [
          "Berið fram með grilluðum tómötum og sumak."
        ],
        "commonMistakes": [
          "Notið ekki of blauta hakkblöndu."
        ]
      }
    }
  },
  "kabuli-palaw": {
    "nn": {
      "summary": "Afghansk risrett med mørt kjøt, gulrot og rosiner.",
      "body": {
        "overview": "Langkorna ris blir dampa med krydra kjøtkraft og toppa med steikte gulrotstrimlar og rosiner.",
        "history": "Kabuli palaw blir rekna som ein afghansk nasjonalrett og blir ofte servert ved feiringar.",
        "flavor": "Aromatisk, fyldig og lett søtleg.",
        "technique": "Kok kjøtet mørt først og lat risen dampe ferdig utan å bli grautete.",
        "essentials": [
          "400 g basmatiris",
          "600 g lammekjøt",
          "1 lauk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 2 timar",
          "ingredients": [
            "400 g basmatiris",
            "600 g lammekjøt",
            "1 lauk",
            "2 gulrøter",
            "75 g rosiner",
            "kardemomme",
            "spisskummen",
            "olje",
            "vatn",
            "salt"
          ],
          "steps": [
            "Brun lauk og kjøt og trekk med vatn og krydder til kjøtet er mørt. Ta vare på krafta.",
            "Steik gulrotstrimlar og rosiner separat i litt olje.",
            "Skyl og forkok risen til nesten mør, hell av vatnet og legg han over kjøtet med litt av krafta.",
            "Damp ferdig under tett lok på låg varme. Server med gulrot og rosiner på toppen."
          ]
        },
        "variants": [
          "Storfekjøt kan erstatte lam, og nøtter kan brukast som topping."
        ],
        "serving": [
          "Server på eit stort fat."
        ],
        "commonMistakes": [
          "Ikkje tilset meir kraft enn risen treng for å dampe ferdig."
        ]
      }
    },
    "sv": {
      "summary": "Afghansk risrätt med mört kött, morot och russin.",
      "body": {
        "overview": "Långkornigt ris ångas med kryddad köttbuljong och toppas med stekta morotsstrimlor och russin.",
        "history": "Kabuli palaw räknas som en afghansk nationalrätt och serveras ofta vid firanden.",
        "flavor": "Aromatisk, fyllig och lätt sötaktig.",
        "technique": "Koka köttet mört först och låt riset ångas färdigt utan att bli mosigt.",
        "essentials": [
          "400 g basmatiris",
          "600 g lammkött",
          "1 lök"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 2 timmar",
          "ingredients": [
            "400 g basmatiris",
            "600 g lammkött",
            "1 lök",
            "2 morötter",
            "75 g russin",
            "kardemumma",
            "spiskummin",
            "olja",
            "vatten",
            "salt"
          ],
          "steps": [
            "Bryn lök och kött och låt sjuda med vatten och kryddor tills köttet är mört. Spara buljongen.",
            "Stek morotsstrimlor och russin separat i lite olja.",
            "Skölj och förkoka riset tills det nästan är mjukt, häll av vattnet och lägg det över köttet med lite av buljongen.",
            "Ånga färdigt under tätt lock på låg värme. Servera med morot och russin ovanpå."
          ]
        },
        "variants": [
          "Nötkött kan ersätta lamm, och nötter kan användas som topping."
        ],
        "serving": [
          "Servera på ett stort fat."
        ],
        "commonMistakes": [
          "Tillsätt inte mer buljong än riset behöver för att ångas färdigt."
        ]
      }
    },
    "da": {
      "summary": "Afghansk risret med mørt kød, gulerod og rosiner.",
      "body": {
        "overview": "Langkornede ris dampes med krydret kødfond og toppes med stegte gulerodsstrimler og rosiner.",
        "history": "Kabuli palaw regnes som en afghansk nationalret og serveres ofte ved fejringer.",
        "flavor": "Aromatisk, fyldig og let sødlig.",
        "technique": "Kog kødet mørt først, og lad risene dampe færdige uden at blive grødagtige.",
        "essentials": [
          "400 g basmatiris",
          "600 g lammekød",
          "1 løg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 2 timer",
          "ingredients": [
            "400 g basmatiris",
            "600 g lammekød",
            "1 løg",
            "2 gulerødder",
            "75 g rosiner",
            "kardemomme",
            "spidskommen",
            "olie",
            "vand",
            "salt"
          ],
          "steps": [
            "Brun løg og kød, og lad simre med vand og krydderier, til kødet er mørt. Gem fonden.",
            "Steg gulerodsstrimler og rosiner separat i lidt olie.",
            "Skyl og forkog risene, til de næsten er møre, hæld vandet fra, og læg dem over kødet med lidt af fonden.",
            "Damp færdige under tætsluttende låg ved lav varme. Servér med gulerod og rosiner på toppen."
          ]
        },
        "variants": [
          "Oksekød kan erstatte lam, og nødder kan bruges som topping."
        ],
        "serving": [
          "Servér på et stort fad."
        ],
        "commonMistakes": [
          "Tilsæt ikke mere fond, end risene behøver for at dampe færdige."
        ]
      }
    },
    "fi": {
      "summary": "Afganistanilainen riisiruoka, jossa on mureaa lihaa, porkkanaa ja rusinoita.",
      "body": {
        "overview": "Pitkäjyväinen riisi höyrytetään maustetun lihaliemen kanssa ja päälle lisätään paistettuja porkkanasuikaleita ja rusinoita.",
        "history": "Kabuli palawia pidetään Afganistanin kansallisruokana, ja sitä tarjotaan usein juhlissa.",
        "flavor": "Aromaattinen, täyteläinen ja hieman makea.",
        "technique": "Kypsennä liha ensin mureaksi ja höyrytä riisi kypsäksi niin, ettei se muutu puuromaiseksi.",
        "essentials": [
          "400 g basmatiriisiä",
          "600 g lampaanlihaa",
          "1 sipuli"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 2 tuntia",
          "ingredients": [
            "400 g basmatiriisiä",
            "600 g lampaanlihaa",
            "1 sipuli",
            "2 porkkanaa",
            "75 g rusinoita",
            "kardemummaa",
            "juustokuminaa",
            "öljyä",
            "vettä",
            "suolaa"
          ],
          "steps": [
            "Ruskista sipuli ja liha ja hauduta veden ja mausteiden kanssa mureaksi. Säästä liemi.",
            "Paista porkkanasuikaleet ja rusinat erikseen öljytilkassa.",
            "Huuhtele ja esikeitä riisi lähes kypsäksi, valuta ja aseta lihan päälle pienen liemimäärän kanssa.",
            "Höyrytä kypsäksi tiiviin kannen alla miedolla lämmöllä. Tarjoa porkkanan ja rusinoiden kanssa."
          ]
        },
        "variants": [
          "Lampaanlihan voi korvata naudanlihalla, ja päälle voi lisätä pähkinöitä."
        ],
        "serving": [
          "Tarjoa suurelta vadilta."
        ],
        "commonMistakes": [
          "Älä lisää enemmän lientä kuin riisi tarvitsee kypsyäkseen höyryssä."
        ]
      }
    },
    "is": {
      "summary": "Afganskur hrísgrjónaréttur með meyru kjöti, gulrótum og rúsínum.",
      "body": {
        "overview": "Langkorna hrísgrjón eru gufusoðin með krydduðu kjötsoði og steiktum gulrótarstrimlum og rúsínum dreift yfir.",
        "history": "Kabuli palaw er talinn afganskur þjóðarréttur og er oft borinn fram við hátíðahöld.",
        "flavor": "Ilmandi, bragðmikið og örlítið sætt.",
        "technique": "Sjóðið kjötið fyrst þar til það er meyrt og gufusjóðið hrísgrjónin án þess að þau verði maukkennd.",
        "essentials": [
          "400 g basmati-hrísgrjón",
          "600 g lambakjöt",
          "1 laukur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 2 klst.",
          "ingredients": [
            "400 g basmati-hrísgrjón",
            "600 g lambakjöt",
            "1 laukur",
            "2 gulrætur",
            "75 g rúsínur",
            "kardimommur",
            "kúmen (cumin)",
            "olía",
            "vatn",
            "salt"
          ],
          "steps": [
            "Brúnið lauk og kjöt og látið malla með vatni og kryddi þar til kjötið er meyrt. Geymið soðið.",
            "Steikið gulrótarstrimla og rúsínur sér í smá olíu.",
            "Skolið og forsjóðið hrísgrjónin þar til næstum mjúk, hellið vatninu af og setjið þau yfir kjötið með smá soði.",
            "Gufusjóðið til fulls undir þéttu loki við lágan hita. Berið fram með gulrótum og rúsínum ofan á."
          ]
        },
        "variants": [
          "Nota má nautakjöt í stað lambakjöts og hnetur ofan á."
        ],
        "serving": [
          "Berið fram á stóru fati."
        ],
        "commonMistakes": [
          "Bætið ekki við meira soði en þarf til að gufusjóða hrísgrjónin."
        ]
      }
    }
  },
  "ashak": {
    "nn": {
      "summary": "Afghanske kokte deigpakkar fylte med purre eller gandana.",
      "body": {
        "overview": "Dei tynne deigpakkane blir gjerne serverte med kvitlauksyoghurt og ein krydra saus av kjøt eller linser.",
        "history": "Ashak er ein kjend afghansk rett som òg blir servert ved større selskap.",
        "flavor": "Mjukt, urteprega og syrleg frå yoghurt.",
        "technique": "Vask purren grundig og forsegl deigpakkane godt.",
        "essentials": [
          "300 g kveitemjøl",
          "150 ml vatn",
          "300 g purre"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 90 min",
          "ingredients": [
            "300 g kveitemjøl",
            "150 ml vatn",
            "300 g purre",
            "1 ss olje",
            "150 g tørre raude linser",
            "1 lauk",
            "200 g hakka tomatar",
            "200 g yoghurt",
            "kvitlauk",
            "spisskummen"
          ],
          "steps": [
            "Elt mjøl og vatn med litt salt til glatt deig og lat kvile.",
            "Vask og finsnitt purren, bland med litt olje og salt.",
            "Kjevle deigen tynt, skjer ut sirklar, fyll med purre og forsegl.",
            "Kok pakkane til deigen er mør. Kok linser med frest lauk, tomat og krydder til gjennomkokte.",
            "Server med kvitlauksyoghurt og linsesaus."
          ]
        },
        "variants": [
          "Kjøtsaus er òg vanleg, og gandana gir ein annan smak enn vanleg purre."
        ],
        "serving": [
          "Server med litt tørka mynte."
        ],
        "commonMistakes": [
          "Ikkje overfyll deigpakkane eller bruk purre med sand i."
        ]
      }
    },
    "sv": {
      "summary": "Afghanska kokta degknyten fyllda med purjolök eller gandana.",
      "body": {
        "overview": "De tunna degknytena serveras gärna med vitlöksyoghurt och en kryddig sås av kött eller linser.",
        "history": "Ashak är en välkänd afghansk rätt som också serveras vid större fester.",
        "flavor": "Mjukt, örtigt och syrligt från yoghurt.",
        "technique": "Tvätta purjolöken noggrant och förslut degknytena väl.",
        "essentials": [
          "300 g vetemjöl",
          "150 ml vatten",
          "300 g purjolök"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 90 min",
          "ingredients": [
            "300 g vetemjöl",
            "150 ml vatten",
            "300 g purjolök",
            "1 msk olja",
            "150 g torra röda linser",
            "1 lök",
            "200 g hackade tomater",
            "200 g yoghurt",
            "vitlök",
            "spiskummin"
          ],
          "steps": [
            "Knåda mjöl och vatten med lite salt till en slät deg och låt vila.",
            "Tvätta och finstrimla purjolöken, blanda med lite olja och salt.",
            "Kavla degen tunt, skär ut rundlar, fyll med purjolök och förslut.",
            "Koka knytena tills degen är mjuk. Koka linser med fräst lök, tomat och kryddor tills linserna är genomkokta.",
            "Servera med vitlöksyoghurt och linssås."
          ]
        },
        "variants": [
          "Köttsås är också vanlig, och gandana ger en annan smak än vanlig purjolök."
        ],
        "serving": [
          "Servera med lite torkad mynta."
        ],
        "commonMistakes": [
          "Överfyll inte degknytena och använd inte sandig purjolök."
        ]
      }
    },
    "da": {
      "summary": "Afghanske kogte dejpakker fyldt med porre eller gandana.",
      "body": {
        "overview": "De tynde dejpakker serveres gerne med hvidløgsyoghurt og en krydret sauce af kød eller linser.",
        "history": "Ashak er en kendt afghansk ret, som også serveres ved større selskaber.",
        "flavor": "Blødt, urtepræget og syrligt fra yoghurt.",
        "technique": "Vask porren grundigt, og forsegl dejpakkerne godt.",
        "essentials": [
          "300 g hvedemel",
          "150 ml vand",
          "300 g porre"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 90 min",
          "ingredients": [
            "300 g hvedemel",
            "150 ml vand",
            "300 g porre",
            "1 spsk olie",
            "150 g tørre røde linser",
            "1 løg",
            "200 g hakkede tomater",
            "200 g yoghurt",
            "hvidløg",
            "spidskommen"
          ],
          "steps": [
            "Ælt mel og vand med lidt salt til en glat dej, og lad hvile.",
            "Vask og snit porren fint, bland med lidt olie og salt.",
            "Rul dejen tyndt ud, skær cirkler ud, fyld med porre, og forsegl.",
            "Kog pakkerne, til dejen er mør. Kog linser med svitsede løg, tomat og krydderier, til linserne er gennemkogte.",
            "Servér med hvidløgsyoghurt og linsesauce."
          ]
        },
        "variants": [
          "Kødsauce er også almindelig, og gandana giver en anden smag end almindelig porre."
        ],
        "serving": [
          "Servér med lidt tørret mynte."
        ],
        "commonMistakes": [
          "Overfyld ikke dejpakkerne, og brug ikke porrer med sand."
        ]
      }
    },
    "fi": {
      "summary": "Afganistanilaisia keitettyjä taikinanyyttejä, joissa on purjo- tai gandana-täyte.",
      "body": {
        "overview": "Ohuet taikinanyytit tarjotaan usein valkosipulijogurtin ja mausteisen liha- tai linssikastikkeen kanssa.",
        "history": "Ashak on tunnettu afganistanilainen ruoka, jota tarjotaan myös suuremmissa juhlissa.",
        "flavor": "Pehmeä, yrttinen ja jogurtin ansiosta hapan.",
        "technique": "Pese purjo huolellisesti ja sulje nyytit hyvin.",
        "essentials": [
          "300 g vehnäjauhoja",
          "150 ml vettä",
          "300 g purjoa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 90 min",
          "ingredients": [
            "300 g vehnäjauhoja",
            "150 ml vettä",
            "300 g purjoa",
            "1 rkl öljyä",
            "150 g kuivattuja punaisia linssejä",
            "1 sipuli",
            "200 g hienonnettuja tomaatteja",
            "200 g jogurttia",
            "valkosipulia",
            "juustokuminaa"
          ],
          "steps": [
            "Vaivaa jauhot, vesi ja hieman suolaa tasaiseksi taikinaksi ja anna levätä.",
            "Pese ja suikaloi purjo hienoksi, sekoita öljytilkkaan ja suolaan.",
            "Kauli taikina ohueksi, leikkaa ympyröitä, täytä purjolla ja sulje.",
            "Keitä nyytit, kunnes taikina on kypsää. Keitä linssit kuullotetun sipulin, tomaatin ja mausteiden kanssa läpikypsiksi.",
            "Tarjoa valkosipulijogurtin ja linssikastikkeen kanssa."
          ]
        },
        "variants": [
          "Myös lihakastike on yleinen, ja gandana maistuu erilaiselta kuin tavallinen purjo."
        ],
        "serving": [
          "Tarjoa hieman kuivatun mintun kanssa."
        ],
        "commonMistakes": [
          "Älä täytä nyyttejä liikaa äläkä käytä hiekkaista purjoa."
        ]
      }
    },
    "is": {
      "summary": "Afganskir soðnir deigbögglar fylltir með blaðlauk eða gandana.",
      "body": {
        "overview": "Þunnir deigbögglarnir eru gjarnan bornir fram með hvítlauksjógúrt og kryddaðri kjöt- eða linsubaunasósu.",
        "history": "Ashak er þekktur afganskur réttur sem einnig er borinn fram í stærri veislum.",
        "flavor": "Mjúkt, með kryddjurtabragði og sýru frá jógúrt.",
        "technique": "Þvoið blaðlaukinn vandlega og lokið deigbögglunum vel.",
        "essentials": [
          "300 g hveiti",
          "150 ml vatn",
          "300 g blaðlaukur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 90 mín.",
          "ingredients": [
            "300 g hveiti",
            "150 ml vatn",
            "300 g blaðlaukur",
            "1 msk olía",
            "150 g þurrar rauðar linsubaunir",
            "1 laukur",
            "200 g saxaðir tómatar",
            "200 g jógúrt",
            "hvítlaukur",
            "kúmen (cumin)"
          ],
          "steps": [
            "Hnoðið hveiti og vatn með smá salti í slétt deig og látið hvíla.",
            "Þvoið og fínsaxið blaðlaukinn, blandið við smá olíu og salt.",
            "Fletjið deigið þunnt út, skerið út hringi, fyllið með blaðlauk og lokið.",
            "Sjóðið bögglana þar til deigið er mjúkt. Sjóðið linsubaunir með steiktum lauk, tómötum og kryddi þar til baunirnar eru gegnsoðnar.",
            "Berið fram með hvítlauksjógúrt og linsubaunasósu."
          ]
        },
        "variants": [
          "Kjötsósa er einnig algeng og gandana hefur annað bragð en venjulegur blaðlaukur."
        ],
        "serving": [
          "Berið fram með smá þurrkaðri myntu."
        ],
        "commonMistakes": [
          "Yfirfyllið ekki deigbögglana og notið ekki blaðlauk með sandi."
        ]
      }
    }
  },
  "bolani": {
    "nn": {
      "summary": "Tynt afghansk flatbrød med fyll av mellom anna potet, purre eller graskar.",
      "body": {
        "overview": "Deigen blir bretta rundt eit tynt lag fyll og steikt i panne.",
        "history": "Bolani høyrer til afghansk brød- og smårettstradisjon.",
        "flavor": "Sprø, gyllen utside og mjukt, krydra fyll.",
        "technique": "Kjevle deigen tynt og bruk avkjølt fyll.",
        "essentials": [
          "350 g kveitemjøl",
          "180 ml vatn",
          "1 ts salt"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "6 brød",
          "time": "ca. 60 min",
          "ingredients": [
            "350 g kveitemjøl",
            "180 ml vatn",
            "1 ts salt",
            "400 g poteter",
            "3 vårlaukar",
            "koriander",
            "chili etter smak",
            "olje"
          ],
          "steps": [
            "Elt mjøl, vatn og salt til smidig deig og lat kvile.",
            "Kok potetene, mos og bland med finhakka vårlauk, koriander og chili. Avkjøl.",
            "Del deigen i seks, kjevle ut og fordel fyll på éin halvdel. Brett og forsegl.",
            "Steik på begge sider i litt olje til deigen er gjennomsteikt og gyllen."
          ]
        },
        "variants": [
          "Fyll med purre eller graskar er andre vanlege variantar."
        ],
        "serving": [
          "Server med kvitlauksyoghurt eller grøn chutney."
        ],
        "commonMistakes": [
          "Ikkje legg på eit tjukt lag fyll som gjer brødet vanskeleg å steike."
        ]
      }
    },
    "sv": {
      "summary": "Tunt afghanskt flatbröd fyllt med bland annat potatis, purjolök eller pumpa.",
      "body": {
        "overview": "Degen viks runt ett tunt lager fyllning och steks i panna.",
        "history": "Bolani ingår i afghansk bröd- och smårättstradition.",
        "flavor": "Krispig, gyllene utsida och mjuk, kryddig fyllning.",
        "technique": "Kavla degen tunt och använd avsvalnad fyllning.",
        "essentials": [
          "350 g vetemjöl",
          "180 ml vatten",
          "1 tsk salt"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "6 bröd",
          "time": "ca 60 min",
          "ingredients": [
            "350 g vetemjöl",
            "180 ml vatten",
            "1 tsk salt",
            "400 g potatis",
            "3 salladslökar",
            "koriander",
            "chili efter smak",
            "olja"
          ],
          "steps": [
            "Knåda mjöl, vatten och salt till en smidig deg och låt vila.",
            "Koka potatisen, mosa och blanda med finhackad salladslök, koriander och chili. Låt svalna.",
            "Dela degen i sex delar, kavla ut och fördela fyllning på ena halvan. Vik ihop och förslut.",
            "Stek på båda sidor i lite olja tills degen är genomstekt och gyllene."
          ]
        },
        "variants": [
          "Fyllning med purjolök eller pumpa är andra vanliga varianter."
        ],
        "serving": [
          "Servera med vitlöksyoghurt eller grön chutney."
        ],
        "commonMistakes": [
          "Lägg inte på ett tjockt lager fyllning som gör brödet svårt att steka."
        ]
      }
    },
    "da": {
      "summary": "Tyndt afghansk fladbrød med fyld af blandt andet kartofler, porre eller græskar.",
      "body": {
        "overview": "Dejen foldes om et tyndt lag fyld og steges på pande.",
        "history": "Bolani indgår i afghansk brød- og småretstradition.",
        "flavor": "Sprød, gylden yderside og blødt, krydret fyld.",
        "technique": "Rul dejen tyndt ud, og brug afkølet fyld.",
        "essentials": [
          "350 g hvedemel",
          "180 ml vand",
          "1 tsk salt"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "6 brød",
          "time": "ca. 60 min",
          "ingredients": [
            "350 g hvedemel",
            "180 ml vand",
            "1 tsk salt",
            "400 g kartofler",
            "3 forårsløg",
            "koriander",
            "chili efter smag",
            "olie"
          ],
          "steps": [
            "Ælt mel, vand og salt til en smidig dej, og lad hvile.",
            "Kog kartoflerne, mos dem, og bland med finthakkede forårsløg, koriander og chili. Afkøl.",
            "Del dejen i seks, rul ud, og fordel fyld på den ene halvdel. Fold og forsegl.",
            "Steg på begge sider i lidt olie, til dejen er gennemstegt og gylden."
          ]
        },
        "variants": [
          "Fyld med porre eller græskar er andre almindelige varianter."
        ],
        "serving": [
          "Servér med hvidløgsyoghurt eller grøn chutney."
        ],
        "commonMistakes": [
          "Læg ikke et tykt lag fyld på, som gør brødet svært at stege."
        ]
      }
    },
    "fi": {
      "summary": "Ohut afganistanilainen leipä, jossa on esimerkiksi peruna-, purjo- tai kurpitsatäyte.",
      "body": {
        "overview": "Taikina taitetaan ohuen täytekerroksen ympärille ja paistetaan pannulla.",
        "history": "Bolani kuuluu Afganistanin leipä- ja pikkuruokaperinteeseen.",
        "flavor": "Rapea, kullanruskea pinta ja pehmeä, mausteinen täyte.",
        "technique": "Kauli taikina ohueksi ja käytä jäähtynyttä täytettä.",
        "essentials": [
          "350 g vehnäjauhoja",
          "180 ml vettä",
          "1 tl suolaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "6 leipää",
          "time": "noin 60 min",
          "ingredients": [
            "350 g vehnäjauhoja",
            "180 ml vettä",
            "1 tl suolaa",
            "400 g perunoita",
            "3 kevätsipulia",
            "korianteria",
            "chiliä maun mukaan",
            "öljyä"
          ],
          "steps": [
            "Vaivaa jauhot, vesi ja suola kimmoisaksi taikinaksi ja anna levätä.",
            "Keitä perunat, soseuta ja sekoita hienonnettuun kevätsipuliin, korianteriin ja chiliin. Jäähdytä.",
            "Jaa taikina kuuteen osaan, kauli ja levitä täyte toiselle puoliskolle. Taita ja sulje.",
            "Paista molemmin puolin öljytilkassa, kunnes taikina on läpikypsää ja kullanruskeaa."
          ]
        },
        "variants": [
          "Purjo- ja kurpitsatäytteet ovat muita yleisiä muunnelmia."
        ],
        "serving": [
          "Tarjoa valkosipulijogurtin tai vihreän chutneyn kanssa."
        ],
        "commonMistakes": [
          "Älä levitä paksua täytekerrosta, joka vaikeuttaa leivän paistamista."
        ]
      }
    },
    "is": {
      "summary": "Þunnt afganskt flatbrauð með fyllingu úr meðal annars kartöflum, blaðlauk eða graskeri.",
      "body": {
        "overview": "Deigið er brotið yfir þunnt lag af fyllingu og steikt á pönnu.",
        "history": "Bolani tilheyrir afganskri hefð brauða og smárétta.",
        "flavor": "Stökkt, gullið yfirborð og mjúk, krydduð fylling.",
        "technique": "Fletjið deigið þunnt út og notið kælda fyllingu.",
        "essentials": [
          "350 g hveiti",
          "180 ml vatn",
          "1 tsk salt"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "6 brauð",
          "time": "um 60 mín.",
          "ingredients": [
            "350 g hveiti",
            "180 ml vatn",
            "1 tsk salt",
            "400 g kartöflur",
            "3 vorlaukar",
            "kóríander",
            "chili eftir smekk",
            "olía"
          ],
          "steps": [
            "Hnoðið hveiti, vatn og salt í mjúkt deig og látið hvíla.",
            "Sjóðið kartöflurnar, stappið og blandið við fínsaxaðan vorlauk, kóríander og chili. Kælið.",
            "Skiptið deiginu í sex hluta, fletjið út og dreifið fyllingu á annan helminginn. Brjótið saman og lokið.",
            "Steikið á báðum hliðum í smá olíu þar til deigið er gegnsteikt og gullið."
          ]
        },
        "variants": [
          "Fylling með blaðlauk eða graskeri er einnig algeng."
        ],
        "serving": [
          "Berið fram með hvítlauksjógúrt eða grænu chutney."
        ],
        "commonMistakes": [
          "Setjið ekki svo þykkt lag af fyllingu að erfitt sé að steikja brauðið."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
