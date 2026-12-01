import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave29 = {
  "lobio": {
    "nn": {
      "summary": "Georgisk bønnerett, gjerne med lauk, koriander og krydder.",
      "body": {
        "overview": "Kokte bønner blir delvis mosa til ei tjukk gryte med aromatiske ingrediensar.",
        "history": "Bønner har ein etablert plass i georgisk matkultur, og lobio finst i både varme og kalde former.",
        "flavor": "Jordaktig, urteprega og fyldig.",
        "technique": "Bruk ferdigkokte bønner og ta vare på litt av væska for å justere konsistensen.",
        "essentials": [
          "800 g kokte kidneybønner, avrente",
          "1 lauk",
          "3 kvitlauksfedd"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 35 min",
          "ingredients": [
            "800 g kokte kidneybønner, avrente",
            "1 lauk",
            "3 kvitlauksfedd",
            "1 ts malen koriander",
            "frisk koriander",
            "2 ss olje",
            "150 ml vatn",
            "vineddik etter smak"
          ],
          "steps": [
            "Fres finhakka lauk og kvitlauk i olje.",
            "Tilset bønner, vatn og malen koriander.",
            "Lat småkoke og mos nokre av bønnene mot gryteveggen.",
            "Smak til med salt, eddik og frisk koriander."
          ]
        },
        "variants": [
          "Nokre variantar inneheld valnøtter eller andre krydder. Kalde bønnesalatar finst òg."
        ],
        "serving": [
          "Server med maisbrød eller brød og sylta grønsaker."
        ],
        "commonMistakes": [
          "Ikkje bruk ukokte kidneybønner direkte i gryta."
        ]
      }
    },
    "sv": {
      "summary": "Georgisk bönrätt, gärna med lök, koriander och kryddor.",
      "body": {
        "overview": "Kokta bönor mosas delvis till en tjock gryta med aromatiska ingredienser.",
        "history": "Bönor har en etablerad plats i georgisk matkultur, och lobio finns i både varma och kalla former.",
        "flavor": "Jordig, örtig och fyllig.",
        "technique": "Använd färdigkokta bönor och spara lite av vätskan för att justera konsistensen.",
        "essentials": [
          "800 g kokta kidneybönor, avrunna",
          "1 lök",
          "3 vitlöksklyftor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 35 min",
          "ingredients": [
            "800 g kokta kidneybönor, avrunna",
            "1 lök",
            "3 vitlöksklyftor",
            "1 tsk malen koriander",
            "färsk koriander",
            "2 msk olja",
            "150 ml vatten",
            "vinäger efter smak"
          ],
          "steps": [
            "Fräs finhackad lök och vitlök i olja.",
            "Tillsätt bönor, vatten och malen koriander.",
            "Låt sjuda och mosa några av bönorna mot grytans kant.",
            "Smaka av med salt, vinäger och färsk koriander."
          ]
        },
        "variants": [
          "Vissa varianter innehåller valnötter eller andra kryddor. Kalla bönsallader finns också."
        ],
        "serving": [
          "Servera med majsbröd eller bröd och inlagda grönsaker."
        ],
        "commonMistakes": [
          "Använd inte okokta kidneybönor direkt i grytan."
        ]
      }
    },
    "da": {
      "summary": "Georgisk bønneret, gerne med løg, koriander og krydderier.",
      "body": {
        "overview": "Kogte bønner moses delvist til en tyk gryderet med aromatiske ingredienser.",
        "history": "Bønner har en etableret plads i georgisk madkultur, og lobio findes i både varme og kolde former.",
        "flavor": "Jordagtig, urtepræget og fyldig.",
        "technique": "Brug færdigkogte bønner, og behold lidt af væsken til at justere konsistensen.",
        "essentials": [
          "800 g kogte kidneybønner, afdryppede",
          "1 løg",
          "3 fed hvidløg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 35 min",
          "ingredients": [
            "800 g kogte kidneybønner, afdryppede",
            "1 løg",
            "3 fed hvidløg",
            "1 tsk stødt koriander",
            "frisk koriander",
            "2 spsk olie",
            "150 ml vand",
            "vineddike efter smag"
          ],
          "steps": [
            "Svits finthakket løg og hvidløg i olie.",
            "Tilsæt bønner, vand og stødt koriander.",
            "Lad simre, og mos nogle af bønnerne mod grydens side.",
            "Smag til med salt, eddike og frisk koriander."
          ]
        },
        "variants": [
          "Nogle varianter indeholder valnødder eller andre krydderier. Kolde bønnesalater findes også."
        ],
        "serving": [
          "Servér med majsbrød eller brød og syltede grøntsager."
        ],
        "commonMistakes": [
          "Brug ikke ukogte kidneybønner direkte i gryden."
        ]
      }
    },
    "fi": {
      "summary": "Georgialainen papuruoka, jossa on usein sipulia, korianteria ja mausteita.",
      "body": {
        "overview": "Keitetyt pavut soseutetaan osittain paksuksi padaksi aromaattisten ainesten kanssa.",
        "history": "Pavuilla on vakiintunut asema Georgian ruokakulttuurissa, ja lobiota on sekä lämpiminä että kylminä versioina.",
        "flavor": "Maanläheinen, yrttinen ja täyteläinen.",
        "technique": "Käytä valmiiksi keitettyjä papuja ja säästä hieman nestettä koostumuksen säätämiseen.",
        "essentials": [
          "800 g keitettyjä kidneypapuja, valutettuina",
          "1 sipuli",
          "3 valkosipulinkynttä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 35 min",
          "ingredients": [
            "800 g keitettyjä kidneypapuja, valutettuina",
            "1 sipuli",
            "3 valkosipulinkynttä",
            "1 tl jauhettua korianteria",
            "tuoretta korianteria",
            "2 rkl öljyä",
            "150 ml vettä",
            "viinietikkaa maun mukaan"
          ],
          "steps": [
            "Kuullota hienonnettu sipuli ja valkosipuli öljyssä.",
            "Lisää pavut, vesi ja jauhettu korianteri.",
            "Hauduta ja soseuta osa pavuista padan reunaa vasten.",
            "Mausta suolalla, etikalla ja tuoreella korianterilla."
          ]
        },
        "variants": [
          "Joissakin muunnelmissa on saksanpähkinöitä tai muita mausteita. Myös kylmiä papusalaatteja on."
        ],
        "serving": [
          "Tarjoa maissileivän tai muun leivän ja pikkelöityjen kasvisten kanssa."
        ],
        "commonMistakes": [
          "Älä käytä keittämättömiä kidneypapuja suoraan padassa."
        ]
      }
    },
    "is": {
      "summary": "Georgískur baunaréttur, gjarnan með lauk, kóríander og kryddi.",
      "body": {
        "overview": "Soðnar baunir eru stappaðar að hluta í þykkan pottrétt með ilmandi hráefnum.",
        "history": "Baunir eiga rótgróinn sess í georgískri matarmenningu og lobio er til bæði heitt og kalt.",
        "flavor": "Jarðkennt, með kryddjurtabragði og kraftmikið.",
        "technique": "Notið tilbúnar soðnar baunir og geymið smá vökva til að stilla þykktina.",
        "essentials": [
          "800 g soðnar nýrnabaunir, látið renna af þeim",
          "1 laukur",
          "3 hvítlauksrif"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 35 mín.",
          "ingredients": [
            "800 g soðnar nýrnabaunir, látið renna af þeim",
            "1 laukur",
            "3 hvítlauksrif",
            "1 tsk malaður kóríander",
            "ferskur kóríander",
            "2 msk olía",
            "150 ml vatn",
            "vínedik eftir smekk"
          ],
          "steps": [
            "Steikið fínsaxaðan lauk og hvítlauk í olíu.",
            "Bætið baunum, vatni og möluðum kóríander við.",
            "Látið malla og stappið sumar baunirnar við hlið pottsins.",
            "Smakkið til með salti, ediki og ferskum kóríander."
          ]
        },
        "variants": [
          "Sum afbrigði innihalda valhnetur eða annað krydd. Köld baunasalöt eru einnig til."
        ],
        "serving": [
          "Berið fram með maísbrauði eða öðru brauði og súrsuðu grænmeti."
        ],
        "commonMistakes": [
          "Notið ekki ósoðnar nýrnabaunir beint í pottinn."
        ]
      }
    }
  },
  "chakhokhbili": {
    "nn": {
      "summary": "Georgisk kyllinggryte med tomatar, lauk og friske urter.",
      "body": {
        "overview": "Kyllingen blir bruna og trekt i ein tomatbasert saus som blir avslutta med urter.",
        "history": "Chakhokhbili høyrer til gryterettstradisjonen i det georgiske kjøkkenet.",
        "flavor": "Fruktig tomatsmak, saftig kylling og friske urter.",
        "technique": "Brun kyllingen før han trekkjer ferdig i sausen.",
        "essentials": [
          "800 g kyllinglår",
          "3 lauk",
          "600 g tomatar"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 60 min",
          "ingredients": [
            "800 g kyllinglår",
            "3 lauk",
            "600 g tomatar",
            "3 kvitlauksfedd",
            "frisk koriander",
            "basilikum",
            "chili etter smak",
            "olje"
          ],
          "steps": [
            "Brun kyllingen i ei gryte.",
            "Fres lauken til mjuk og tilset hakka tomat, kvitlauk og chili.",
            "Legg kyllingen tilbake og lat trekkje under lok til gjennomsteikt og mør.",
            "Ta av loket ved behov for å koke inn sausen og tilset urtene mot slutten."
          ]
        },
        "variants": [
          "Mengda chili og kva urter som blir brukte, varierer."
        ],
        "serving": [
          "Server med brød eller ris."
        ],
        "commonMistakes": [
          "Ikkje kok dei friske urtene unødvendig lenge."
        ]
      }
    },
    "sv": {
      "summary": "Georgisk kycklinggryta med tomater, lök och färska örter.",
      "body": {
        "overview": "Kycklingen bryns och får sjuda i en tomatbaserad sås som avslutas med örter.",
        "history": "Chakhokhbili ingår i det georgiska kökets gryttradition.",
        "flavor": "Fruktig tomatsmak, saftig kyckling och färska örter.",
        "technique": "Bryn kycklingen innan den får sjuda färdigt i såsen.",
        "essentials": [
          "800 g kycklinglår",
          "3 lökar",
          "600 g tomater"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 60 min",
          "ingredients": [
            "800 g kycklinglår",
            "3 lökar",
            "600 g tomater",
            "3 vitlöksklyftor",
            "färsk koriander",
            "basilika",
            "chili efter smak",
            "olja"
          ],
          "steps": [
            "Bryn kycklingen i en gryta.",
            "Fräs löken mjuk och tillsätt hackad tomat, vitlök och chili.",
            "Lägg tillbaka kycklingen och låt sjuda under lock tills den är genomkokt och mör.",
            "Ta av locket vid behov för att reducera såsen och tillsätt örterna mot slutet."
          ]
        },
        "variants": [
          "Mängden chili och vilka örter som används varierar."
        ],
        "serving": [
          "Servera med bröd eller ris."
        ],
        "commonMistakes": [
          "Koka inte de färska örterna onödigt länge."
        ]
      }
    },
    "da": {
      "summary": "Georgisk kyllingegryde med tomater, løg og friske urter.",
      "body": {
        "overview": "Kyllingen brunes og simrer i en tomatbaseret sauce, der afsluttes med urter.",
        "history": "Chakhokhbili indgår i det georgiske køkkens tradition for gryderetter.",
        "flavor": "Frugtig tomatsmag, saftig kylling og friske urter.",
        "technique": "Brun kyllingen, før den simrer færdig i saucen.",
        "essentials": [
          "800 g kyllingelår",
          "3 løg",
          "600 g tomater"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 60 min",
          "ingredients": [
            "800 g kyllingelår",
            "3 løg",
            "600 g tomater",
            "3 fed hvidløg",
            "frisk koriander",
            "basilikum",
            "chili efter smag",
            "olie"
          ],
          "steps": [
            "Brun kyllingen i en gryde.",
            "Svits løgene bløde, og tilsæt hakket tomat, hvidløg og chili.",
            "Læg kyllingen tilbage, og lad simre under låg, til den er gennemtilberedt og mør.",
            "Tag låget af efter behov for at koge saucen ind, og tilsæt urterne mod slutningen."
          ]
        },
        "variants": [
          "Mængden af chili og valget af urter varierer."
        ],
        "serving": [
          "Servér med brød eller ris."
        ],
        "commonMistakes": [
          "Kog ikke de friske urter unødvendigt længe."
        ]
      }
    },
    "fi": {
      "summary": "Georgialainen kanapata, jossa on tomaatteja, sipulia ja tuoreita yrttejä.",
      "body": {
        "overview": "Kana ruskistetaan ja haudutetaan tomaattipohjaisessa kastikkeessa, joka viimeistellään yrteillä.",
        "history": "Chakhokhbili kuuluu georgialaiseen pataruokaperinteeseen.",
        "flavor": "Hedelmäinen tomaatin maku, mehukas kana ja tuoreet yrtit.",
        "technique": "Ruskista kana ennen sen hauduttamista kypsäksi kastikkeessa.",
        "essentials": [
          "800 g kanan reisiä",
          "3 sipulia",
          "600 g tomaatteja"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 60 min",
          "ingredients": [
            "800 g kanan reisiä",
            "3 sipulia",
            "600 g tomaatteja",
            "3 valkosipulinkynttä",
            "tuoretta korianteria",
            "basilikaa",
            "chiliä maun mukaan",
            "öljyä"
          ],
          "steps": [
            "Ruskista kana padassa.",
            "Kuullota sipulit pehmeiksi ja lisää hienonnettu tomaatti, valkosipuli ja chili.",
            "Palauta kana pataan ja hauduta kannen alla läpikypsäksi ja mureaksi.",
            "Poista kansi tarvittaessa kastikkeen keittämiseksi kokoon ja lisää yrtit loppuvaiheessa."
          ]
        },
        "variants": [
          "Chilin määrä ja käytettävät yrtit vaihtelevat."
        ],
        "serving": [
          "Tarjoa leivän tai riisin kanssa."
        ],
        "commonMistakes": [
          "Älä keitä tuoreita yrttejä tarpeettoman pitkään."
        ]
      }
    },
    "is": {
      "summary": "Georgískur kjúklingapottréttur með tómötum, lauk og ferskum kryddjurtum.",
      "body": {
        "overview": "Kjúklingurinn er brúnaður og látinn malla í tómatsósu sem er lokið með kryddjurtum.",
        "history": "Chakhokhbili tilheyrir pottréttahefð georgískrar matargerðar.",
        "flavor": "Ávaxtakennt tómatbragð, safaríkur kjúklingur og ferskar kryddjurtir.",
        "technique": "Brúnið kjúklinginn áður en hann er fulleldaður í sósunni.",
        "essentials": [
          "800 g kjúklingalæri",
          "3 laukar",
          "600 g tómatar"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 60 mín.",
          "ingredients": [
            "800 g kjúklingalæri",
            "3 laukar",
            "600 g tómatar",
            "3 hvítlauksrif",
            "ferskur kóríander",
            "basilíka",
            "chili eftir smekk",
            "olía"
          ],
          "steps": [
            "Brúnið kjúklinginn í potti.",
            "Steikið laukinn þar til mjúkur og bætið söxuðum tómötum, hvítlauk og chili við.",
            "Setjið kjúklinginn aftur í pottinn og látið malla undir loki þar til hann er gegnsoðinn og meyr.",
            "Takið lokið af eftir þörfum til að sjóða sósuna niður og bætið kryddjurtunum við undir lokin."
          ]
        },
        "variants": [
          "Magn chili og val á kryddjurtum er breytilegt."
        ],
        "serving": [
          "Berið fram með brauði eða hrísgrjónum."
        ],
        "commonMistakes": [
          "Sjóðið fersku kryddjurtirnar ekki óþarflega lengi."
        ]
      }
    }
  },
  "khorovats": {
    "nn": {
      "summary": "Armensk grillmat, ofte kjøt på spyd med grilla grønsaker.",
      "body": {
        "overview": "Kjøt blir grilla over sterk varme og gjerne servert med brød, lauk og urter.",
        "history": "Khorovats er ein viktig armensk grilltradisjon med eigne matfestivalar.",
        "flavor": "Rista, saftig og aromatisk.",
        "technique": "Skjer jamne stykke og grill kontrollert til ferdige.",
        "essentials": [
          "700 g svinenakke i bitar",
          "2 lauk",
          "salt og pepar"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 40 min + marinering",
          "ingredients": [
            "700 g svinenakke i bitar",
            "2 lauk",
            "salt og pepar",
            "2 paprika",
            "1 aubergine",
            "lavash"
          ],
          "steps": [
            "Bland kjøtet med lauk i skiver og krydder og lat marinere kjølig.",
            "Tre kjøtet på spyd og grill over moderat til sterk varme.",
            "Kontroller at heile svinekjøtstykke når minst 63 °C og får minst tre minutt kvile.",
            "Grill grønsakene separat og server saman med lavash."
          ]
        },
        "variants": [
          "Storfekjøt, lam og grilla grønsaker blir òg brukte."
        ],
        "serving": [
          "Server med lavash, lauk og friske urter."
        ],
        "commonMistakes": [
          "Ikkje bruk rå marinade på ferdiggrilla kjøt."
        ]
      }
    },
    "sv": {
      "summary": "Armenisk grillmat, ofta kött på spett med grillade grönsaker.",
      "body": {
        "overview": "Kött grillas över hög värme och serveras gärna med bröd, lök och örter.",
        "history": "Khorovats är en betydelsefull armenisk grilltradition med egna matfestivaler.",
        "flavor": "Rostad, saftig och aromatisk.",
        "technique": "Skär jämna bitar och grilla kontrollerat tills de är färdiga.",
        "essentials": [
          "700 g fläskkarré i bitar",
          "2 lökar",
          "salt och peppar"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 40 min + marinering",
          "ingredients": [
            "700 g fläskkarré i bitar",
            "2 lökar",
            "salt och peppar",
            "2 paprikor",
            "1 aubergine",
            "lavash"
          ],
          "steps": [
            "Blanda köttet med skivad lök och kryddor och låt marinera kallt.",
            "Trä köttet på spett och grilla över måttlig till hög värme.",
            "Kontrollera att hela fläskköttsbitar når minst 63 °C och får minst tre minuters vila.",
            "Grilla grönsakerna separat och servera med lavash."
          ]
        },
        "variants": [
          "Nötkött, lamm och grillade grönsaker används också."
        ],
        "serving": [
          "Servera med lavash, lök och färska örter."
        ],
        "commonMistakes": [
          "Använd inte rå marinad på färdiggrillat kött."
        ]
      }
    },
    "da": {
      "summary": "Armensk grillmad, ofte kød på spyd med grillede grøntsager.",
      "body": {
        "overview": "Kød grilles ved høj varme og serveres gerne med brød, løg og urter.",
        "history": "Khorovats er en betydningsfuld armensk grilltradition med egne madfestivaler.",
        "flavor": "Ristet, saftig og aromatisk.",
        "technique": "Skær ensartede stykker, og grill kontrolleret, til de er færdige.",
        "essentials": [
          "700 g svinenakke i stykker",
          "2 løg",
          "salt og peber"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 40 min + marinering",
          "ingredients": [
            "700 g svinenakke i stykker",
            "2 løg",
            "salt og peber",
            "2 peberfrugter",
            "1 aubergine",
            "lavash"
          ],
          "steps": [
            "Bland kødet med løg i skiver og krydderier, og lad marinere på køl.",
            "Sæt kødet på spyd, og grill ved moderat til høj varme.",
            "Kontrollér, at hele svinekødsstykker når mindst 63 °C og får mindst tre minutters hviletid.",
            "Grill grøntsagerne separat, og servér sammen med lavash."
          ]
        },
        "variants": [
          "Oksekød, lam og grillede grøntsager bruges også."
        ],
        "serving": [
          "Servér med lavash, løg og friske urter."
        ],
        "commonMistakes": [
          "Brug ikke rå marinade på færdiggrillet kød."
        ]
      }
    },
    "fi": {
      "summary": "Armenialainen grilliruoka, usein lihavartaita ja grillattuja kasviksia.",
      "body": {
        "overview": "Liha grillataan kovalla lämmöllä ja tarjotaan mielellään leivän, sipulin ja yrttien kanssa.",
        "history": "Khorovats on merkittävä armenialainen grilliperinne, jolla on omia ruokafestivaaleja.",
        "flavor": "Paahteinen, mehukas ja aromaattinen.",
        "technique": "Leikkaa tasakokoisia paloja ja grillaa hallitusti kypsiksi.",
        "essentials": [
          "700 g porsaan kassleria paloina",
          "2 sipulia",
          "suolaa ja pippuria"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 40 min + marinointi",
          "ingredients": [
            "700 g porsaan kassleria paloina",
            "2 sipulia",
            "suolaa ja pippuria",
            "2 paprikaa",
            "1 munakoiso",
            "lavash-leipää"
          ],
          "steps": [
            "Sekoita liha viipaloituun sipuliin ja mausteisiin ja anna marinoitua kylmässä.",
            "Pujota liha vartaisiin ja grillaa kohtalaisella tai kovalla lämmöllä.",
            "Varmista, että kokonaiset porsaanlihapalat saavuttavat vähintään 63 °C ja saavat levätä vähintään kolme minuuttia.",
            "Grillaa kasvikset erikseen ja tarjoa lavash-leivän kanssa."
          ]
        },
        "variants": [
          "Myös naudanlihaa, lammasta ja grillattuja kasviksia käytetään."
        ],
        "serving": [
          "Tarjoa lavash-leivän, sipulin ja tuoreiden yrttien kanssa."
        ],
        "commonMistakes": [
          "Älä käytä raakaa marinadia valmiiksi grillattuun lihaan."
        ]
      }
    },
    "is": {
      "summary": "Armensk grillmatargerð, oft kjöt á spjótum með grilluðu grænmeti.",
      "body": {
        "overview": "Kjöt er grillað við háan hita og gjarnan borið fram með brauði, lauk og kryddjurtum.",
        "history": "Khorovats er mikilvæg armensk grillhefð með eigin matarhátíðum.",
        "flavor": "Ristað, safaríkt og ilmandi.",
        "technique": "Skerið jafnstóra bita og grillið með gát þar til þeir eru tilbúnir.",
        "essentials": [
          "700 g svínahnakki í bitum",
          "2 laukar",
          "salt og pipar"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 40 mín. + marinering",
          "ingredients": [
            "700 g svínahnakki í bitum",
            "2 laukar",
            "salt og pipar",
            "2 paprikur",
            "1 eggaldin",
            "lavash-brauð"
          ],
          "steps": [
            "Blandið kjötinu við sneiddan lauk og krydd og látið marinerast í kæli.",
            "Þræðið kjötið á spjót og grillið við meðalháan til háan hita.",
            "Gangið úr skugga um að heilir svínakjötsbitar nái að minnsta kosti 63 °C og hvíli í að minnsta kosti þrjár mínútur.",
            "Grillið grænmetið sér og berið fram með lavash."
          ]
        },
        "variants": [
          "Nautakjöt, lambakjöt og grillað grænmeti eru einnig notuð."
        ],
        "serving": [
          "Berið fram með lavash, lauk og ferskum kryddjurtum."
        ],
        "commonMistakes": [
          "Notið ekki hráa marineringu á fullgrillað kjöt."
        ]
      }
    }
  },
  "dolma": {
    "nn": {
      "summary": "Fylte vinblad eller grønsaker, her ein armenskinspirert variant med kjøt og ris.",
      "body": {
        "overview": "Vinblad blir bretta rundt krydra fyll og trekte varsamt i ei gryte.",
        "history": "Tolma er ein etablert armensk mattradisjon. Nærståande dolma-rettar finst i Kaukasus, Midtausten og middelhavslanda.",
        "flavor": "Urteprega, fyldig og lett syrleg.",
        "technique": "Skyl salta vinblad godt og rull med plass til at risen svell.",
        "essentials": [
          "30 vinblad på glas",
          "400 g kjøtdeig",
          "80 g ris"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 90 min",
          "ingredients": [
            "30 vinblad på glas",
            "400 g kjøtdeig",
            "80 g ris",
            "1 lauk",
            "persille",
            "mynte",
            "400 ml kraft",
            "sitron"
          ],
          "steps": [
            "Skyl vinblada og skjer bort harde stilkar.",
            "Bland kjøtdeig med skylt ris, finhakka lauk og urter.",
            "Fordel litt fyll på kvart blad og brett til små rullar.",
            "Legg rullane tett i gryta, tilset kraft og trekk under lok til risen er mør og kjøtfyllet gjennomsteikt (minst 71 °C for storfe- eller svinefarse)."
          ]
        },
        "variants": [
          "Vegetarvariantar med ris, bønner eller linser finst, mellom anna armensk pasuts tolma."
        ],
        "serving": [
          "Server med yoghurt og sitron."
        ],
        "commonMistakes": [
          "Ikkje rull så stramt at blada sprekk når risen svell."
        ]
      }
    },
    "sv": {
      "summary": "Fyllda vinblad eller grönsaker, här en armeniskinspirerad variant med kött och ris.",
      "body": {
        "overview": "Vinblad viks runt kryddig fyllning och får sjuda försiktigt i en gryta.",
        "history": "Tolma är en etablerad armenisk mattradition. Besläktade dolmar finns i Kaukasus, Mellanöstern och Medelhavsländerna.",
        "flavor": "Örtig, fyllig och lätt syrlig.",
        "technique": "Skölj saltade vinblad ordentligt och lämna utrymme för riset att svälla.",
        "essentials": [
          "30 vinblad på burk",
          "400 g köttfärs",
          "80 g ris"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 90 min",
          "ingredients": [
            "30 vinblad på burk",
            "400 g köttfärs",
            "80 g ris",
            "1 lök",
            "persilja",
            "mynta",
            "400 ml buljong",
            "citron"
          ],
          "steps": [
            "Skölj vinbladen och skär bort hårda stjälkar.",
            "Blanda köttfärs med sköljt ris, finhackad lök och örter.",
            "Fördela lite fyllning på varje blad och vik till små rullar.",
            "Lägg rullarna tätt i grytan, tillsätt buljong och låt sjuda under lock tills riset är mjukt och köttfyllningen genomkokt (minst 71 °C för nöt- eller fläskfärs)."
          ]
        },
        "variants": [
          "Vegetariska varianter med ris, bönor eller linser finns, bland annat armenisk pasuts tolma."
        ],
        "serving": [
          "Servera med yoghurt och citron."
        ],
        "commonMistakes": [
          "Rulla inte så hårt att bladen spricker när riset sväller."
        ]
      }
    },
    "da": {
      "summary": "Fyldte vinblade eller grøntsager, her en armenskinspireret variant med kød og ris.",
      "body": {
        "overview": "Vinblade foldes om krydret fyld og simrer forsigtigt i en gryde.",
        "history": "Tolma er en etableret armensk madtradition. Beslægtede dolma-retter findes i Kaukasus, Mellemøsten og middelhavslandene.",
        "flavor": "Urtepræget, fyldig og let syrlig.",
        "technique": "Skyl saltede vinblade grundigt, og rul med plads til, at risene svulmer op.",
        "essentials": [
          "30 vinblade på glas",
          "400 g hakket kød",
          "80 g ris"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 90 min",
          "ingredients": [
            "30 vinblade på glas",
            "400 g hakket kød",
            "80 g ris",
            "1 løg",
            "persille",
            "mynte",
            "400 ml fond",
            "citron"
          ],
          "steps": [
            "Skyl vinbladene, og skær hårde stilke af.",
            "Bland hakket kød med skyllede ris, finthakket løg og urter.",
            "Fordel lidt fyld på hvert blad, og fold til små ruller.",
            "Læg rullerne tæt i gryden, tilsæt fond, og lad simre under låg, til risene er møre og kødfyldet gennemtilberedt (mindst 71 °C for hakket okse- eller svinekød)."
          ]
        },
        "variants": [
          "Vegetariske varianter med ris, bønner eller linser findes, blandt andet armensk pasuts tolma."
        ],
        "serving": [
          "Servér med yoghurt og citron."
        ],
        "commonMistakes": [
          "Rul ikke så stramt, at bladene sprækker, når risene svulmer op."
        ]
      }
    },
    "fi": {
      "summary": "Täytettyjä viininlehtiä tai kasviksia, tässä armenialaisvaikutteinen liha-riisiversio.",
      "body": {
        "overview": "Viininlehdet taitetaan mausteisen täytteen ympärille ja haudutetaan varovasti padassa.",
        "history": "Tolma on vakiintunut armenialainen ruokaperinne. Samankaltaisia dolmaruokia on Kaukasuksella, Lähi-idässä ja Välimeren maissa.",
        "flavor": "Yrttinen, täyteläinen ja hieman hapan.",
        "technique": "Huuhtele suolatut viininlehdet hyvin ja jätä kääryleisiin tilaa riisin turpoamiselle.",
        "essentials": [
          "30 säilöttyä viininlehteä",
          "400 g jauhelihaa",
          "80 g riisiä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 90 min",
          "ingredients": [
            "30 säilöttyä viininlehteä",
            "400 g jauhelihaa",
            "80 g riisiä",
            "1 sipuli",
            "persiljaa",
            "minttua",
            "400 ml lientä",
            "sitruunaa"
          ],
          "steps": [
            "Huuhtele viininlehdet ja leikkaa kovat varret pois.",
            "Sekoita jauhelihaan huuhdeltu riisi, hienonnettu sipuli ja yrtit.",
            "Jaa hieman täytettä kullekin lehdelle ja taita pieniksi kääryleiksi.",
            "Aseta kääryleet tiiviisti pataan, lisää liemi ja hauduta kannen alla, kunnes riisi on pehmeää ja lihatäyte läpikypsää (vähintään 71 °C naudan- tai porsaanjauhelihalle)."
          ]
        },
        "variants": [
          "Kasvisversioissa käytetään riisiä, papuja tai linssejä, esimerkiksi armenialaisessa pasuts tolmassa."
        ],
        "serving": [
          "Tarjoa jogurtin ja sitruunan kanssa."
        ],
        "commonMistakes": [
          "Älä kääri niin tiukasti, että lehdet halkeavat riisin turvotessa."
        ]
      }
    },
    "is": {
      "summary": "Fyllt vínviðarlauf eða grænmeti, hér í afbrigði með armenskum áhrifum, kjöti og hrísgrjónum.",
      "body": {
        "overview": "Vínviðarlaufum er vafið um kryddaða fyllingu og þau látin malla varlega í potti.",
        "history": "Tolma er rótgróin armensk matarhefð. Skyldir dolma-réttir eru til í Kákasus, Mið-Austurlöndum og löndum við Miðjarðarhaf.",
        "flavor": "Með kryddjurtabragði, kraftmikið og örlítið súrt.",
        "technique": "Skolið söltuð vínviðarlauf vel og skiljið eftir rými fyrir hrísgrjónin að þenjast út.",
        "essentials": [
          "30 vínviðarlauf úr krukku",
          "400 g hakk",
          "80 g hrísgrjón"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 90 mín.",
          "ingredients": [
            "30 vínviðarlauf úr krukku",
            "400 g hakk",
            "80 g hrísgrjón",
            "1 laukur",
            "steinselja",
            "mynta",
            "400 ml soð",
            "sítróna"
          ],
          "steps": [
            "Skolið vínviðarlaufin og skerið harða stilka af.",
            "Blandið hakki við skoluð hrísgrjón, fínsaxaðan lauk og kryddjurtir.",
            "Setjið smá fyllingu á hvert lauf og brjótið í litlar rúllur.",
            "Raðið rúllunum þétt í pottinn, bætið soði við og látið malla undir loki þar til hrísgrjónin eru mjúk og kjötfyllingin gegnsoðin (að minnsta kosti 71 °C fyrir nauta- eða svínahakk)."
          ]
        },
        "variants": [
          "Til eru grænmetisafbrigði með hrísgrjónum, baunum eða linsubaunum, meðal annars armenskt pasuts tolma."
        ],
        "serving": [
          "Berið fram með jógúrt og sítrónu."
        ],
        "commonMistakes": [
          "Rúllið ekki svo þétt að laufin springi þegar hrísgrjónin þenjast út."
        ]
      }
    }
  },
  "ghormeh-sabzi": {
    "nn": {
      "summary": "Persisk urtegryte med kjøt, bønner og tørka lime.",
      "body": {
        "overview": "Finhakka urter blir freste og trekte med kjøt og bønner til ei fyldig gryte.",
        "history": "Ghormeh sabzi er ein klassisk iransk khoresh, vanlegvis servert med ris.",
        "flavor": "Urteprega, syrleg og fyldig.",
        "technique": "Fres urtene varsamt og lat gryta trekkje til kjøtet er mørt.",
        "essentials": [
          "500 g lammekjøt til gryte",
          "300 g persille, koriander og vårlauk",
          "1 ts tørka bukkehornkløver"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 2,5 timar",
          "ingredients": [
            "500 g lammekjøt til gryte",
            "300 g persille, koriander og vårlauk",
            "1 ts tørka bukkehornkløver",
            "250 g kokte kidneybønner",
            "2 tørka lime",
            "1 lauk",
            "gurkemeie",
            "olje",
            "vatn"
          ],
          "steps": [
            "Brun lauk og kjøt med gurkemeie.",
            "Finhakk og fres urtene separat i olje.",
            "Tilset urter, gjennomhola tørka lime og vatn til kjøtet. Lat småkoke til mørt.",
            "Tilset kokte bønner mot slutten og smak til."
          ]
        },
        "variants": [
          "Storfekjøt kan brukast i staden for lam, og urteblandinga varierer."
        ],
        "serving": [
          "Server med basmatiris."
        ],
        "commonMistakes": [
          "Ikkje svi urtene eller bruk for mykje bukkehornkløver."
        ]
      }
    },
    "sv": {
      "summary": "Persisk örtgryta med kött, bönor och torkad lime.",
      "body": {
        "overview": "Finhackade örter fräses och får sjuda med kött och bönor till en fyllig gryta.",
        "history": "Ghormeh sabzi är en klassisk iransk khoresh som vanligtvis serveras med ris.",
        "flavor": "Örtig, syrlig och fyllig.",
        "technique": "Fräs örterna försiktigt och låt grytan sjuda tills köttet är mört.",
        "essentials": [
          "500 g lammkött till gryta",
          "300 g persilja, koriander och salladslök",
          "1 tsk torkad bockhornsklöver"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 2,5 timmar",
          "ingredients": [
            "500 g lammkött till gryta",
            "300 g persilja, koriander och salladslök",
            "1 tsk torkad bockhornsklöver",
            "250 g kokta kidneybönor",
            "2 torkade limefrukter",
            "1 lök",
            "gurkmeja",
            "olja",
            "vatten"
          ],
          "steps": [
            "Bryn lök och kött med gurkmeja.",
            "Finhacka och fräs örterna separat i olja.",
            "Tillsätt örter, genomborrade torkade limefrukter och vatten till köttet. Låt sjuda tills köttet är mört.",
            "Tillsätt kokta bönor mot slutet och smaka av."
          ]
        },
        "variants": [
          "Nötkött kan användas i stället för lamm, och örtblandningen varierar."
        ],
        "serving": [
          "Servera med basmatiris."
        ],
        "commonMistakes": [
          "Bränn inte örterna och använd inte för mycket bockhornsklöver."
        ]
      }
    },
    "da": {
      "summary": "Persisk urtegryde med kød, bønner og tørret lime.",
      "body": {
        "overview": "Finthakkede urter svitses og simrer med kød og bønner til en fyldig gryderet.",
        "history": "Ghormeh sabzi er en klassisk iransk khoresh, som normalt serveres med ris.",
        "flavor": "Urtepræget, syrlig og fyldig.",
        "technique": "Svits urterne forsigtigt, og lad gryderetten simre, til kødet er mørt.",
        "essentials": [
          "500 g lammekød til gryderet",
          "300 g persille, koriander og forårsløg",
          "1 tsk tørret bukkehorn"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 2,5 timer",
          "ingredients": [
            "500 g lammekød til gryderet",
            "300 g persille, koriander og forårsløg",
            "1 tsk tørret bukkehorn",
            "250 g kogte kidneybønner",
            "2 tørrede limefrugter",
            "1 løg",
            "gurkemeje",
            "olie",
            "vand"
          ],
          "steps": [
            "Brun løg og kød med gurkemeje.",
            "Hak urterne fint, og svits dem separat i olie.",
            "Tilsæt urter, gennemhullede tørrede limefrugter og vand til kødet. Lad simre, til kødet er mørt.",
            "Tilsæt kogte bønner mod slutningen, og smag til."
          ]
        },
        "variants": [
          "Oksekød kan bruges i stedet for lam, og urteblandingen varierer."
        ],
        "serving": [
          "Servér med basmatiris."
        ],
        "commonMistakes": [
          "Brænd ikke urterne på, og brug ikke for meget bukkehorn."
        ]
      }
    },
    "fi": {
      "summary": "Persialainen yrttipata, jossa on lihaa, papuja ja kuivattua limettiä.",
      "body": {
        "overview": "Hienonnetut yrtit kuullotetaan ja haudutetaan lihan ja papujen kanssa täyteläiseksi padaksi.",
        "history": "Ghormeh sabzi on klassinen iranilainen khoresh, joka tarjotaan yleensä riisin kanssa.",
        "flavor": "Yrttinen, hapan ja täyteläinen.",
        "technique": "Kuullota yrtit varovasti ja hauduta pataa, kunnes liha on mureaa.",
        "essentials": [
          "500 g haudutettavaa lampaanlihaa",
          "300 g persiljaa, korianteria ja kevätsipulia",
          "1 tl kuivattua sarviapilaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 2,5 tuntia",
          "ingredients": [
            "500 g haudutettavaa lampaanlihaa",
            "300 g persiljaa, korianteria ja kevätsipulia",
            "1 tl kuivattua sarviapilaa",
            "250 g keitettyjä kidneypapuja",
            "2 kuivattua limettiä",
            "1 sipuli",
            "kurkumaa",
            "öljyä",
            "vettä"
          ],
          "steps": [
            "Ruskista sipuli ja liha kurkuman kanssa.",
            "Hienonna ja kuullota yrtit erikseen öljyssä.",
            "Lisää lihan joukkoon yrtit, rei'itetyt kuivatut limetit ja vesi. Hauduta liha mureaksi.",
            "Lisää keitetyt pavut loppuvaiheessa ja mausta."
          ]
        },
        "variants": [
          "Lampaanlihan sijaan voidaan käyttää naudanlihaa, ja yrttiseos vaihtelee."
        ],
        "serving": [
          "Tarjoa basmatiriisin kanssa."
        ],
        "commonMistakes": [
          "Älä polta yrttejä äläkä käytä liikaa sarviapilaa."
        ]
      }
    },
    "is": {
      "summary": "Persneskur kryddjurtapottréttur með kjöti, baunum og þurrkaðri límónu.",
      "body": {
        "overview": "Fínsaxaðar kryddjurtir eru steiktar og látnar malla með kjöti og baunum í bragðmikinn pottrétt.",
        "history": "Ghormeh sabzi er klassískur íranskur khoresh, venjulega borinn fram með hrísgrjónum.",
        "flavor": "Með kryddjurtabragði, súrt og kraftmikið.",
        "technique": "Steikið kryddjurtirnar varlega og látið réttinn malla þar til kjötið er meyrt.",
        "essentials": [
          "500 g lambakjöt í pottrétt",
          "300 g steinselja, kóríander og vorlaukur",
          "1 tsk þurrkuð fenugreek (grikkjasmári)"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 2,5 klst.",
          "ingredients": [
            "500 g lambakjöt í pottrétt",
            "300 g steinselja, kóríander og vorlaukur",
            "1 tsk þurrkuð fenugreek (grikkjasmári)",
            "250 g soðnar nýrnabaunir",
            "2 þurrkaðar límónur",
            "1 laukur",
            "túrmerik",
            "olía",
            "vatn"
          ],
          "steps": [
            "Brúnið lauk og kjöt með túrmeriki.",
            "Fínsaxið kryddjurtirnar og steikið þær sér í olíu.",
            "Bætið kryddjurtum, götuðum þurrkuðum límónum og vatni við kjötið. Látið malla þar til kjötið er meyrt.",
            "Bætið soðnum baunum við undir lokin og smakkið til."
          ]
        },
        "variants": [
          "Nota má nautakjöt í stað lambakjöts og kryddjurtablandan er breytileg."
        ],
        "serving": [
          "Berið fram með basmati-hrísgrjónum."
        ],
        "commonMistakes": [
          "Brennið ekki kryddjurtirnar og notið ekki of mikið af fenugreek."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
