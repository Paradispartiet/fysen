import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave21 = {
  "nasi-lemak": {
    "nn": {
      "summary": "Ris kokt med kokosmjølk, servert med sambal, egg, agurk, peanøtter og ofte tørka ansjos.",
      "body": {
        "overview": "Kokosrisen er grunnlaget for måltidet, og tilbehøyret gir ulike smakar og teksturar.",
        "history": "Nasi lemak er ein særleg kjend malaysisk rett og vanleg frukostmat.",
        "flavor": "Kremete, salt, sterk og nøtteaktig.",
        "technique": "Tilpass væskemengda til ristypen og lat risen kvile under lok.",
        "essentials": [
          "300 g ris",
          "200 ml kokosmjølk",
          "vatn etter behov"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 40 min",
          "ingredients": [
            "300 g ris",
            "200 ml kokosmjølk",
            "vatn etter behov",
            "1 pandanblad, valfritt",
            "4 egg",
            "1 agurk",
            "60 g peanøtter",
            "50 g ikan bilis",
            "sambal"
          ],
          "steps": [
            "Skyl risen og kok med kokosmjølk, vatn, salt og eventuelt pandan.",
            "Kok egga til dei er faste.",
            "Rist peanøtter og steik tørka ansjos til sprø.",
            "Server kokosrisen med sambal, agurk, egg og tilbehøyr."
          ]
        },
        "variants": [
          "Kan òg serverast med rendang eller steikt kylling."
        ],
        "serving": [
          "Legg tilbehøyret rundt risen."
        ],
        "commonMistakes": [
          "Ikkje lat sambalen overskyggje den milde smaken til kokosrisen."
        ]
      }
    },
    "sv": {
      "summary": "Ris kokat med kokosmjölk, serverat med sambal, ägg, gurka, jordnötter och ofta torkad ansjovis.",
      "body": {
        "overview": "Kokosriset är måltidens bas och tillbehören ger olika smaker och konsistenser.",
        "history": "Nasi lemak är en särskilt välkänd malaysisk rätt och vanlig frukostmat.",
        "flavor": "Krämig, salt, stark och nötig.",
        "technique": "Anpassa vätskemängden till rissorten och låt riset vila under lock.",
        "essentials": [
          "300 g ris",
          "200 ml kokosmjölk",
          "vatten efter behov"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 40 min",
          "ingredients": [
            "300 g ris",
            "200 ml kokosmjölk",
            "vatten efter behov",
            "1 pandanblad, valfritt",
            "4 ägg",
            "1 gurka",
            "60 g jordnötter",
            "50 g ikan bilis",
            "sambal"
          ],
          "steps": [
            "Skölj riset och koka med kokosmjölk, vatten, salt och eventuellt pandan.",
            "Koka äggen tills de är fasta.",
            "Rosta jordnötterna och stek torkad ansjovis tills den är krispig.",
            "Servera kokosriset med sambal, gurka, ägg och tillbehör."
          ]
        },
        "variants": [
          "Kan även serveras med rendang eller stekt kyckling."
        ],
        "serving": [
          "Lägg tillbehören runt riset."
        ],
        "commonMistakes": [
          "Låt inte sambalen överskugga kokosrisets milda smak."
        ]
      }
    },
    "da": {
      "summary": "Ris kogt med kokosmælk, serveret med sambal, æg, agurk, jordnødder og ofte tørrede ansjoser.",
      "body": {
        "overview": "Kokosrisene er måltidets base, og tilbehøret giver forskellige smage og konsistenser.",
        "history": "Nasi lemak er en særlig kendt malaysisk ret og almindelig morgenmad.",
        "flavor": "Cremet, salt, stærk og nøddeagtig.",
        "technique": "Tilpas væskemængden til ristypen, og lad risene hvile under låg.",
        "essentials": [
          "300 g ris",
          "200 ml kokosmælk",
          "vand efter behov"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 40 min",
          "ingredients": [
            "300 g ris",
            "200 ml kokosmælk",
            "vand efter behov",
            "1 pandanblad, valgfrit",
            "4 æg",
            "1 agurk",
            "60 g jordnødder",
            "50 g ikan bilis",
            "sambal"
          ],
          "steps": [
            "Skyl risene, og kog med kokosmælk, vand, salt og eventuelt pandan.",
            "Kog æggene, til de er faste.",
            "Rist jordnødderne, og steg tørrede ansjoser, til de er sprøde.",
            "Servér kokosrisene med sambal, agurk, æg og tilbehør."
          ]
        },
        "variants": [
          "Kan også serveres med rendang eller stegt kylling."
        ],
        "serving": [
          "Anret tilbehøret omkring risene."
        ],
        "commonMistakes": [
          "Lad ikke sambalen overskygge kokosrisenes milde smag."
        ]
      }
    },
    "fi": {
      "summary": "Kookosmaidossa keitettyä riisiä, joka tarjotaan sambalin, kananmunan, kurkun, maapähkinöiden ja usein kuivattujen anjovisten kanssa.",
      "body": {
        "overview": "Kookosriisi on aterian perusta, ja lisukkeet tuovat erilaisia makuja ja rakenteita.",
        "history": "Nasi lemak on erityisen tunnettu malesialainen ruoka ja yleinen aamiaisruoka.",
        "flavor": "Kermainen, suolainen, tulinen ja pähkinäinen.",
        "technique": "Sovita nesteen määrä riisilajikkeeseen ja anna riisin vetäytyä kannen alla.",
        "essentials": [
          "300 g riisiä",
          "200 ml kookosmaitoa",
          "vettä tarpeen mukaan"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 40 min",
          "ingredients": [
            "300 g riisiä",
            "200 ml kookosmaitoa",
            "vettä tarpeen mukaan",
            "1 pandanlehti, valinnainen",
            "4 kananmunaa",
            "1 kurkku",
            "60 g maapähkinöitä",
            "50 g ikan bilisiä",
            "sambalia"
          ],
          "steps": [
            "Huuhtele riisi ja keitä kookosmaidon, veden, suolan ja halutessasi pandanlehden kanssa.",
            "Keitä kananmunat koviksi.",
            "Paahda maapähkinät ja paista kuivatut anjovikset rapeiksi.",
            "Tarjoa kookosriisi sambalin, kurkun, kananmunien ja lisukkeiden kanssa."
          ]
        },
        "variants": [
          "Voidaan tarjota myös rendangin tai paistetun kanan kanssa."
        ],
        "serving": [
          "Asettele lisukkeet riisin ympärille."
        ],
        "commonMistakes": [
          "Älä anna sambalin peittää kookosriisin mietoa makua."
        ]
      }
    },
    "is": {
      "summary": "Hrísgrjón soðin í kókosmjólk, borin fram með sambal, eggjum, agúrku, jarðhnetum og oft þurrkuðum ansjósum.",
      "body": {
        "overview": "Kókoshrísgrjónin eru grunnur máltíðarinnar og meðlætið gefur mismunandi bragð og áferð.",
        "history": "Nasi lemak er sérstaklega þekktur malasískur réttur og algengur morgunmatur.",
        "flavor": "Rjómakennt, salt, sterkt og hnetukennt.",
        "technique": "Stillið vökvamagnið eftir tegund hrísgrjóna og látið þau hvíla undir loki.",
        "essentials": [
          "300 g hrísgrjón",
          "200 ml kókosmjólk",
          "vatn eftir þörfum"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 40 mín.",
          "ingredients": [
            "300 g hrísgrjón",
            "200 ml kókosmjólk",
            "vatn eftir þörfum",
            "1 pandanlauf, valfrjálst",
            "4 egg",
            "1 agúrka",
            "60 g jarðhnetur",
            "50 g ikan bilis",
            "sambal"
          ],
          "steps": [
            "Skolið hrísgrjónin og sjóðið með kókosmjólk, vatni, salti og pandan ef vill.",
            "Harðsjóðið eggin.",
            "Ristið jarðhneturnar og steikið þurrkaðar ansjósur þar til þær eru stökkar.",
            "Berið kókoshrísgrjónin fram með sambal, agúrku, eggjum og meðlæti."
          ]
        },
        "variants": [
          "Einnig má bera fram með rendang eða steiktum kjúklingi."
        ],
        "serving": [
          "Raðið meðlætinu í kringum hrísgrjónin."
        ],
        "commonMistakes": [
          "Látið sambal ekki yfirgnæfa milt bragð kókoshrísgrjónanna."
        ]
      }
    }
  },
  "laksa": {
    "nn": {
      "summary": "Nudelsuppe med aromatisk kraft, i nokre variantar med kokosmjølk.",
      "body": {
        "overview": "Laksa omfattar ulike suppetradisjonar. Denne heimeoppskrifta er inspirert av curry laksa.",
        "history": "Malaysia har fleire markante laksa-variantar, mellom anna syrleg assam laksa og Sarawak laksa.",
        "flavor": "Curry laksa er fyldig, aromatisk og ofte sterk, medan assam laksa har ein annan, syrleg fiskebasert smak.",
        "technique": "Kok krafta og lag nudlane separat for god tekstur.",
        "essentials": [
          "300 g risnudlar",
          "400 ml kokosmjølk",
          "600 ml kraft"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 40 min",
          "ingredients": [
            "300 g risnudlar",
            "400 ml kokosmjølk",
            "600 ml kraft",
            "2 ss laksa- eller currypasta",
            "250 g rå, reinsa reker",
            "150 g tofu",
            "bønnespirer",
            "lime"
          ],
          "steps": [
            "Fres pastaen i litt olje.",
            "Tilset kraft og kokosmjølk og lat småkoke.",
            "Tilset tofu og reker og kok til rekene er gjennomsteikte.",
            "Kok nudlane separat og server med suppa, spirer og lime."
          ]
        },
        "variants": [
          "Assam laksa, curry laksa og Sarawak laksa er ulike variantar, ikkje identiske oppskrifter."
        ],
        "serving": [
          "Server med lime og urter."
        ],
        "commonMistakes": [
          "Ikkje gå ut frå at alle laksa-variantar inneheld kokosmjølk."
        ]
      }
    },
    "sv": {
      "summary": "Nudelsoppa med aromatisk buljong, i vissa varianter med kokosmjölk.",
      "body": {
        "overview": "Laksa omfattar olika sopptraditioner. Det här hemmareceptet är inspirerat av curry laksa.",
        "history": "Malaysia har flera utpräglade laksavarianter, bland annat syrlig assam laksa och Sarawak laksa.",
        "flavor": "Curry laksa är fyllig, aromatisk och ofta stark, medan assam laksa har en annan, syrlig fiskbaserad smakprofil.",
        "technique": "Koka buljongen och tillaga nudlarna separat för bra konsistens.",
        "essentials": [
          "300 g risnudlar",
          "400 ml kokosmjölk",
          "600 ml buljong"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 40 min",
          "ingredients": [
            "300 g risnudlar",
            "400 ml kokosmjölk",
            "600 ml buljong",
            "2 msk laksa- eller currypasta",
            "250 g råa, skalade räkor",
            "150 g tofu",
            "böngroddar",
            "lime"
          ],
          "steps": [
            "Fräs pastan i lite olja.",
            "Tillsätt buljong och kokosmjölk och låt sjuda.",
            "Tillsätt tofu och räkor och koka tills räkorna är genomkokta.",
            "Koka nudlarna separat och servera med soppan, groddar och lime."
          ]
        },
        "variants": [
          "Assam laksa, curry laksa och Sarawak laksa är olika varianter, inte identiska recept."
        ],
        "serving": [
          "Servera med lime och örter."
        ],
        "commonMistakes": [
          "Utgå inte från att alla laksavarianter innehåller kokosmjölk."
        ]
      }
    },
    "da": {
      "summary": "Nudelsuppe med aromatisk fond, i nogle varianter med kokosmælk.",
      "body": {
        "overview": "Laksa omfatter forskellige suppetraditioner. Denne hjemmeopskrift er inspireret af curry laksa.",
        "history": "Malaysia har flere markante laksa-varianter, blandt andet syrlig assam laksa og Sarawak laksa.",
        "flavor": "Curry laksa er fyldig, aromatisk og ofte stærk, mens assam laksa har en anden, syrlig fiskebaseret smagsprofil.",
        "technique": "Kog fonden og tilbered nudlerne separat for god konsistens.",
        "essentials": [
          "300 g risnudler",
          "400 ml kokosmælk",
          "600 ml fond"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 40 min",
          "ingredients": [
            "300 g risnudler",
            "400 ml kokosmælk",
            "600 ml fond",
            "2 spsk laksa- eller currypasta",
            "250 g rå, rensede rejer",
            "150 g tofu",
            "bønnespirer",
            "lime"
          ],
          "steps": [
            "Svits pastaen i lidt olie.",
            "Tilsæt fond og kokosmælk, og lad simre.",
            "Tilsæt tofu og rejer, og kog, til rejerne er gennemtilberedte.",
            "Kog nudlerne separat, og servér med suppen, spirer og lime."
          ]
        },
        "variants": [
          "Assam laksa, curry laksa og Sarawak laksa er forskellige varianter, ikke identiske opskrifter."
        ],
        "serving": [
          "Servér med lime og urter."
        ],
        "commonMistakes": [
          "Antag ikke, at alle laksa-varianter indeholder kokosmælk."
        ]
      }
    },
    "fi": {
      "summary": "Nuudelikeitto, jossa on aromaattinen liemi ja joissakin muunnelmissa kookosmaitoa.",
      "body": {
        "overview": "Laksa kattaa erilaisia keittoperinteitä. Tämä kotiresepti on saanut vaikutteita curry laksasta.",
        "history": "Malesiassa on useita omaleimaisia laksoja, kuten hapan assam laksa ja Sarawak laksa.",
        "flavor": "Curry laksa on täyteläinen, aromaattinen ja usein tulinen, kun taas assam laksan maku on hapan ja kalapohjainen.",
        "technique": "Keitä liemi ja kypsennä nuudelit erikseen hyvän rakenteen saavuttamiseksi.",
        "essentials": [
          "300 g riisinuudeleita",
          "400 ml kookosmaitoa",
          "600 ml lientä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 40 min",
          "ingredients": [
            "300 g riisinuudeleita",
            "400 ml kookosmaitoa",
            "600 ml lientä",
            "2 rkl laksa- tai currytahnaa",
            "250 g raakoja, puhdistettuja katkarapuja",
            "150 g tofua",
            "pavunituja",
            "limettiä"
          ],
          "steps": [
            "Kuullota tahnaa pienessä määrässä öljyä.",
            "Lisää liemi ja kookosmaito ja hauduta.",
            "Lisää tofu ja katkaravut ja keitä, kunnes katkaravut ovat läpikypsiä.",
            "Keitä nuudelit erikseen ja tarjoa keiton, itujen ja limetin kanssa."
          ]
        },
        "variants": [
          "Assam laksa, curry laksa ja Sarawak laksa ovat eri muunnelmia, eivät samoja reseptejä."
        ],
        "serving": [
          "Tarjoa limetin ja yrttien kanssa."
        ],
        "commonMistakes": [
          "Älä oleta, että kaikki laksamuunnelmat sisältävät kookosmaitoa."
        ]
      }
    },
    "is": {
      "summary": "Núðlusúpa með ilmandi soði, í sumum afbrigðum með kókosmjólk.",
      "body": {
        "overview": "Laksa nær yfir ýmsar súpuhefðir. Þessi heimauppskrift er innblásin af curry laksa.",
        "history": "Í Malasíu eru nokkur áberandi laksa-afbrigði, meðal annars súrt assam laksa og Sarawak laksa.",
        "flavor": "Curry laksa er bragðmikið, ilmandi og oft sterkt, en assam laksa hefur annað, súrt fiskbragð.",
        "technique": "Sjóðið soðið og eldið núðlurnar sér til að fá góða áferð.",
        "essentials": [
          "300 g hrísgrjónanúðlur",
          "400 ml kókosmjólk",
          "600 ml soð"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 40 mín.",
          "ingredients": [
            "300 g hrísgrjónanúðlur",
            "400 ml kókosmjólk",
            "600 ml soð",
            "2 msk laksa- eða karrímauk",
            "250 g hráar, hreinsaðar rækjur",
            "150 g tófú",
            "baunaspírur",
            "límóna"
          ],
          "steps": [
            "Steikið kryddmaukið í smá olíu.",
            "Bætið soði og kókosmjólk við og látið malla.",
            "Bætið tófú og rækjum við og sjóðið þar til rækjurnar eru gegnsoðnar.",
            "Sjóðið núðlurnar sér og berið fram með súpunni, spírum og límónu."
          ]
        },
        "variants": [
          "Assam laksa, curry laksa og Sarawak laksa eru ólík afbrigði, ekki eins uppskriftir."
        ],
        "serving": [
          "Berið fram með límónu og kryddjurtum."
        ],
        "commonMistakes": [
          "Gerið ekki ráð fyrir að öll laksa-afbrigði innihaldi kókosmjólk."
        ]
      }
    }
  },
  "pork-adobo": {
    "nn": {
      "summary": "Filippinsk kjøtrett med eddik, kvitlauk, pepar og ofte soyasaus.",
      "body": {
        "overview": "Svinekjøt blir braisert til mørt i ein salt og syrleg saus.",
        "history": "Adobo er ein filippinsk tilberedningstradisjon som òg omfattar fisk, kylling og grønsaker.",
        "flavor": "Syrleg, salt og fyldig.",
        "technique": "Lat kjøtet trekkje roleg og smak til sausen etter at han er kokt inn.",
        "essentials": [
          "600 g svinenakke",
          "60 ml eddik",
          "50 ml soyasaus"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 90 min",
          "ingredients": [
            "600 g svinenakke",
            "60 ml eddik",
            "50 ml soyasaus",
            "5 kvitlauksfedd",
            "2 laurbærblad",
            "1 ts heil pepar",
            "200 ml vatn"
          ],
          "steps": [
            "Skjer kjøtet i bitar og brun det lett.",
            "Tilset eddik, soyasaus, kvitlauk, laurbær og vatn.",
            "Lat trekkje under lok til kjøtet er mørt.",
            "Ta av loket og kok inn sausen etter smak."
          ]
        },
        "variants": [
          "Adobong puti blir laga utan soyasaus. Kyllingadobo er òg vanleg."
        ],
        "serving": [
          "Server med dampa ris."
        ],
        "commonMistakes": [
          "Ikkje salt sausen før han har kokt inn."
        ]
      }
    },
    "sv": {
      "summary": "Filippinsk kötträtt med vinäger, vitlök, peppar och ofta soja.",
      "body": {
        "overview": "Fläskkött bräseras mört i en salt och syrlig sås.",
        "history": "Adobo är en filippinsk tillagningstradition som även omfattar fisk, kyckling och grönsaker.",
        "flavor": "Syrlig, salt och fyllig.",
        "technique": "Låt köttet sjuda försiktigt och smaka av såsen efter reducering.",
        "essentials": [
          "600 g fläskkarré",
          "60 ml vinäger",
          "50 ml soja"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 90 min",
          "ingredients": [
            "600 g fläskkarré",
            "60 ml vinäger",
            "50 ml soja",
            "5 vitlöksklyftor",
            "2 lagerblad",
            "1 tsk hel peppar",
            "200 ml vatten"
          ],
          "steps": [
            "Skär köttet i bitar och bryn det lätt.",
            "Tillsätt vinäger, soja, vitlök, lagerblad och vatten.",
            "Låt sjuda under lock tills köttet är mört.",
            "Ta av locket och reducera såsen efter smak."
          ]
        },
        "variants": [
          "Adobong puti tillagas utan soja. Kycklingadobo är också vanlig."
        ],
        "serving": [
          "Servera med ångkokt ris."
        ],
        "commonMistakes": [
          "Salta inte såsen innan den har kokat in."
        ]
      }
    },
    "da": {
      "summary": "Filippinsk kødret med eddike, hvidløg, peber og ofte sojasauce.",
      "body": {
        "overview": "Svinekød braiseres mørt i en salt og syrlig sauce.",
        "history": "Adobo er en filippinsk tilberedningstradition, som også omfatter fisk, kylling og grøntsager.",
        "flavor": "Syrlig, salt og fyldig.",
        "technique": "Lad kødet simre roligt, og smag saucen til efter indkogning.",
        "essentials": [
          "600 g svinenakke",
          "60 ml eddike",
          "50 ml sojasauce"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 90 min",
          "ingredients": [
            "600 g svinenakke",
            "60 ml eddike",
            "50 ml sojasauce",
            "5 fed hvidløg",
            "2 laurbærblade",
            "1 tsk hel peber",
            "200 ml vand"
          ],
          "steps": [
            "Skær kødet i stykker, og brun det let.",
            "Tilsæt eddike, sojasauce, hvidløg, laurbær og vand.",
            "Lad simre under låg, til kødet er mørt.",
            "Tag låget af, og kog saucen ind efter smag."
          ]
        },
        "variants": [
          "Adobong puti laves uden sojasauce. Kyllingeadobo er også almindelig."
        ],
        "serving": [
          "Servér med dampede ris."
        ],
        "commonMistakes": [
          "Salt ikke saucen, før den er kogt ind."
        ]
      }
    },
    "fi": {
      "summary": "Filippiiniläinen liharuoka, jossa on etikkaa, valkosipulia, pippuria ja usein soijakastiketta.",
      "body": {
        "overview": "Porsaanliha haudutetaan mureaksi suolaisessa ja happamassa kastikkeessa.",
        "history": "Adobo on filippiiniläinen valmistusperinne, joka kattaa myös kalan, kanan ja kasvikset.",
        "flavor": "Hapan, suolainen ja täyteläinen.",
        "technique": "Hauduta lihaa rauhallisesti ja mausta kastike kokoon keittämisen jälkeen.",
        "essentials": [
          "600 g porsaan kassleria",
          "60 ml etikkaa",
          "50 ml soijakastiketta"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 90 min",
          "ingredients": [
            "600 g porsaan kassleria",
            "60 ml etikkaa",
            "50 ml soijakastiketta",
            "5 valkosipulinkynttä",
            "2 laakerinlehteä",
            "1 tl kokonaisia pippureita",
            "200 ml vettä"
          ],
          "steps": [
            "Leikkaa liha paloiksi ja ruskista kevyesti.",
            "Lisää etikka, soijakastike, valkosipuli, laakerinlehdet ja vesi.",
            "Hauduta kannen alla, kunnes liha on mureaa.",
            "Poista kansi ja keitä kastiketta kokoon maun mukaan."
          ]
        },
        "variants": [
          "Adobong puti valmistetaan ilman soijakastiketta. Myös kana-adobo on yleinen."
        ],
        "serving": [
          "Tarjoa höyrytetyn riisin kanssa."
        ],
        "commonMistakes": [
          "Älä lisää kastikkeeseen suolaa ennen kuin se on keittynyt kokoon."
        ]
      }
    },
    "is": {
      "summary": "Filippseyskur kjötréttur með ediki, hvítlauk, pipar og oft sojasósu.",
      "body": {
        "overview": "Svínakjöt er látið malla þar til það er meyrt í saltri og súrri sósu.",
        "history": "Adobo er filippseysk eldunarhefð sem nær einnig til fisks, kjúklings og grænmetis.",
        "flavor": "Súrt, salt og bragðmikið.",
        "technique": "Látið kjötið malla rólega og smakkið sósuna til eftir að hún hefur soðið niður.",
        "essentials": [
          "600 g svínahnakki",
          "60 ml edik",
          "50 ml sojasósa"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 90 mín.",
          "ingredients": [
            "600 g svínahnakki",
            "60 ml edik",
            "50 ml sojasósa",
            "5 hvítlauksrif",
            "2 lárviðarlauf",
            "1 tsk heil piparkorn",
            "200 ml vatn"
          ],
          "steps": [
            "Skerið kjötið í bita og brúnið létt.",
            "Bætið ediki, sojasósu, hvítlauk, lárviðarlaufum og vatni við.",
            "Látið malla undir loki þar til kjötið er meyrt.",
            "Takið lokið af og sjóðið sósuna niður eftir smekk."
          ]
        },
        "variants": [
          "Adobong puti er eldað án sojasósu. Kjúklingaadobo er einnig algengt."
        ],
        "serving": [
          "Berið fram með gufusoðnum hrísgrjónum."
        ],
        "commonMistakes": [
          "Saltið ekki sósuna fyrr en hún hefur soðið niður."
        ]
      }
    }
  },
  "sinigang": {
    "nn": {
      "summary": "Filippinsk syrleg suppe med kjøt eller sjømat og grønsaker.",
      "body": {
        "overview": "Krafta får ei karakteristisk frisk syre, ofte frå tamarind.",
        "history": "Sinigang er ein filippinsk suppetradisjon med ulike proteinkjelder og syrlege råvarer.",
        "flavor": "Syrleg, frisk og fyldig.",
        "technique": "Lat kjøtet bli mørt før grønsaker med kort koketid blir tilsette.",
        "essentials": [
          "600 g svineribbe i bitar",
          "1,5 l vatn",
          "2 tomatar"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 90 min",
          "ingredients": [
            "600 g svineribbe i bitar",
            "1,5 l vatn",
            "2 tomatar",
            "1 lauk",
            "150 g reddik",
            "150 g grøne bønner",
            "pak choi",
            "tamarindpasta",
            "fiskesaus"
          ],
          "steps": [
            "Kok opp kjøt og vatn, skum av og tilset lauk og tomat.",
            "Lat trekkje til kjøtet er mørt.",
            "Tilset reddik, bønner og tamarind etter smak.",
            "Vend inn pak choi mot slutten og smak til med fiskesaus."
          ]
        },
        "variants": [
          "Variant med reker, fisk eller storfekjøt."
        ],
        "serving": [
          "Server med ris."
        ],
        "commonMistakes": [
          "Ikkje tilset all tamarinden utan å smake til."
        ]
      }
    },
    "sv": {
      "summary": "Filippinsk syrlig soppa med kött eller fisk och skaldjur samt grönsaker.",
      "body": {
        "overview": "Buljongen får en karakteristisk frisk syra, ofta från tamarind.",
        "history": "Sinigang är en filippinsk sopptradition med olika proteinkällor och syrliga råvaror.",
        "flavor": "Syrlig, frisk och fyllig.",
        "technique": "Låt köttet bli mört innan grönsaker med kort koktid tillsätts.",
        "essentials": [
          "600 g revbensspjäll i bitar",
          "1,5 l vatten",
          "2 tomater"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 90 min",
          "ingredients": [
            "600 g revbensspjäll i bitar",
            "1,5 l vatten",
            "2 tomater",
            "1 lök",
            "150 g rättika",
            "150 g gröna bönor",
            "pak choi",
            "tamarindpasta",
            "fisksås"
          ],
          "steps": [
            "Koka upp kött och vatten, skumma av och tillsätt lök och tomat.",
            "Låt sjuda tills köttet är mört.",
            "Tillsätt rättika, bönor och tamarind efter smak.",
            "Vänd ner pak choi mot slutet och smaka av med fisksås."
          ]
        },
        "variants": [
          "Varianter med räkor, fisk eller nötkött."
        ],
        "serving": [
          "Servera med ris."
        ],
        "commonMistakes": [
          "Tillsätt inte all tamarind utan att smaka av."
        ]
      }
    },
    "da": {
      "summary": "Filippinsk syrlig suppe med kød eller fisk og skaldyr samt grøntsager.",
      "body": {
        "overview": "Fonden får en karakteristisk frisk syre, ofte fra tamarind.",
        "history": "Sinigang er en filippinsk suppetradition med forskellige proteinkilder og syrlige råvarer.",
        "flavor": "Syrlig, frisk og fyldig.",
        "technique": "Lad kødet blive mørt, før grøntsager med kort kogetid tilsættes.",
        "essentials": [
          "600 g svineribben i stykker",
          "1,5 l vand",
          "2 tomater"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 90 min",
          "ingredients": [
            "600 g svineribben i stykker",
            "1,5 l vand",
            "2 tomater",
            "1 løg",
            "150 g ræddike",
            "150 g grønne bønner",
            "pak choi",
            "tamarindpasta",
            "fiskesauce"
          ],
          "steps": [
            "Bring kød og vand i kog, skum af, og tilsæt løg og tomat.",
            "Lad simre, til kødet er mørt.",
            "Tilsæt ræddike, bønner og tamarind efter smag.",
            "Vend pak choi i mod slutningen, og smag til med fiskesauce."
          ]
        },
        "variants": [
          "Varianter med rejer, fisk eller oksekød."
        ],
        "serving": [
          "Servér med ris."
        ],
        "commonMistakes": [
          "Tilsæt ikke al tamarinden uden at smage til."
        ]
      }
    },
    "fi": {
      "summary": "Filippiiniläinen hapan keitto, jossa on lihaa tai mereneläviä ja kasviksia.",
      "body": {
        "overview": "Liemi saa tunnusomaisen raikkaan hapokkuutensa usein tamarindista.",
        "history": "Sinigang on filippiiniläinen keittoperinne, jossa käytetään eri proteiininlähteitä ja happamia raaka-aineita.",
        "flavor": "Hapan, raikas ja täyteläinen.",
        "technique": "Anna lihan mureutua ennen nopeasti kypsyvien kasvisten lisäämistä.",
        "essentials": [
          "600 g porsaan kylkiluita paloina",
          "1,5 l vettä",
          "2 tomaattia"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 90 min",
          "ingredients": [
            "600 g porsaan kylkiluita paloina",
            "1,5 l vettä",
            "2 tomaattia",
            "1 sipuli",
            "150 g retikkaa",
            "150 g vihreitä papuja",
            "pak choita",
            "tamarinditahnaa",
            "kalakastiketta"
          ],
          "steps": [
            "Kuumenna liha ja vesi kiehuvaksi, kuori vaahto ja lisää sipuli ja tomaatti.",
            "Hauduta, kunnes liha on mureaa.",
            "Lisää retikka, pavut ja tamarindi maun mukaan.",
            "Lisää pak choi loppuvaiheessa ja mausta kalakastikkeella."
          ]
        },
        "variants": [
          "Muunnelmia katkaravuilla, kalalla tai naudanlihalla."
        ],
        "serving": [
          "Tarjoa riisin kanssa."
        ],
        "commonMistakes": [
          "Älä lisää kaikkea tamarindia maistamatta."
        ]
      }
    },
    "is": {
      "summary": "Súr filippseysk súpa með kjöti eða sjávarfangi og grænmeti.",
      "body": {
        "overview": "Soðið fær einkennandi ferskt súrt bragð, oft frá tamarind.",
        "history": "Sinigang er filippseysk súpuhefð með mismunandi próteingjöfum og súrum hráefnum.",
        "flavor": "Súrt, ferskt og bragðmikið.",
        "technique": "Látið kjötið verða meyrt áður en grænmeti með stuttan eldunartíma er bætt við.",
        "essentials": [
          "600 g svínarif í bitum",
          "1,5 l vatn",
          "2 tómatar"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 90 mín.",
          "ingredients": [
            "600 g svínarif í bitum",
            "1,5 l vatn",
            "2 tómatar",
            "1 laukur",
            "150 g radísa",
            "150 g grænar baunir",
            "pak choi",
            "tamarind-mauk",
            "fiskisósa"
          ],
          "steps": [
            "Hitið kjöt og vatn að suðu, fleytið froðuna af og bætið lauk og tómötum við.",
            "Látið malla þar til kjötið er meyrt.",
            "Bætið radísu, baunum og tamarind við eftir smekk.",
            "Bætið pak choi við undir lokin og smakkið til með fiskisósu."
          ]
        },
        "variants": [
          "Afbrigði með rækjum, fiski eða nautakjöti."
        ],
        "serving": [
          "Berið fram með hrísgrjónum."
        ],
        "commonMistakes": [
          "Bætið ekki öllu tamarindinu við án þess að smakka til."
        ]
      }
    }
  },
  "sisig": {
    "nn": {
      "summary": "Finhakka, steikt eller grilla kjøt med lauk, chili og sitrus.",
      "body": {
        "overview": "Tradisjonell svinesisig kan bruke delar av grisehovudet og lever. Her blir svinekjøt brukt som lett tilgjengeleg alternativ.",
        "history": "Sisig er knytt til kapampanganfolket sin matkultur og finst i mange moderne former.",
        "flavor": "Rista, syrleg og pikant.",
        "technique": "Steik kjøtet sprøtt før det blir hakka og blanda med friske ingrediensar.",
        "essentials": [
          "500 g svineside",
          "1 raudlauk",
          "chili etter smak"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 60 min",
          "ingredients": [
            "500 g svineside",
            "1 raudlauk",
            "chili etter smak",
            "2 ss calamansijuice eller lime",
            "1 ss soyasaus",
            "olje"
          ],
          "steps": [
            "Steik svinesida til gjennomsteikt og gyllen.",
            "Hakk kjøtet i små bitar.",
            "Finhakk lauk og chili og bland med kjøt og sitrus.",
            "Varm kort i panne og smak til med soyasaus."
          ]
        },
        "variants": [
          "Variant med kylling, fisk eller tofu."
        ],
        "serving": [
          "Server med ris eller som smårett."
        ],
        "commonMistakes": [
          "Ikkje bruk så mykje væske at kjøtet mistar all sprøleik."
        ]
      }
    },
    "sv": {
      "summary": "Finhackat, stekt eller grillat kött med lök, chili och citrus.",
      "body": {
        "overview": "Traditionell fläsksisig kan innehålla delar av grishuvudet och lever. Här används fläskkött som ett lättillgängligt alternativ.",
        "history": "Sisig förknippas med kapampanganfolkets matkultur och finns i många moderna former.",
        "flavor": "Rostad, syrlig och pikant.",
        "technique": "Stek köttet krispigt innan det hackas och blandas med färska ingredienser.",
        "essentials": [
          "500 g sidfläsk",
          "1 rödlök",
          "chili efter smak"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 60 min",
          "ingredients": [
            "500 g sidfläsk",
            "1 rödlök",
            "chili efter smak",
            "2 msk calamansijuice eller lime",
            "1 msk soja",
            "olja"
          ],
          "steps": [
            "Stek sidfläsket tills det är genomstekt och gyllene.",
            "Hacka köttet i små bitar.",
            "Finhacka lök och chili och blanda med kött och citrus.",
            "Värm kort i panna och smaka av med soja."
          ]
        },
        "variants": [
          "Varianter med kyckling, fisk eller tofu."
        ],
        "serving": [
          "Servera med ris eller som smårätt."
        ],
        "commonMistakes": [
          "Använd inte så mycket vätska att köttet förlorar all krispighet."
        ]
      }
    },
    "da": {
      "summary": "Finthakket, stegt eller grillet kød med løg, chili og citrus.",
      "body": {
        "overview": "Traditionel svinesisig kan bruge dele af grisehovedet og lever. Her bruges svinekød som et lettilgængeligt alternativ.",
        "history": "Sisig forbindes med kapampanganfolkets madkultur og findes i mange moderne former.",
        "flavor": "Ristet, syrlig og pikant.",
        "technique": "Steg kødet sprødt, før det hakkes og blandes med friske ingredienser.",
        "essentials": [
          "500 g svinebryst",
          "1 rødløg",
          "chili efter smag"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 60 min",
          "ingredients": [
            "500 g svinebryst",
            "1 rødløg",
            "chili efter smag",
            "2 spsk calamansisaft eller lime",
            "1 spsk sojasauce",
            "olie"
          ],
          "steps": [
            "Steg svinebrystet, til det er gennemstegt og gyldent.",
            "Hak kødet i små stykker.",
            "Hak løg og chili fint, og bland med kød og citrus.",
            "Varm kort på en pande, og smag til med sojasauce."
          ]
        },
        "variants": [
          "Varianter med kylling, fisk eller tofu."
        ],
        "serving": [
          "Servér med ris eller som småret."
        ],
        "commonMistakes": [
          "Brug ikke så meget væske, at kødet mister al sprødhed."
        ]
      }
    },
    "fi": {
      "summary": "Hienonnettua, paistettua tai grillattua lihaa sipulin, chilin ja sitrushedelmien kanssa.",
      "body": {
        "overview": "Perinteinen porsaanlihasisig voi sisältää sianpään osia ja maksaa. Tässä käytetään helposti saatavaa porsaanlihaa.",
        "history": "Sisig yhdistetään kapampangan-kansan ruokakulttuuriin, ja siitä on monia nykyisiä muunnelmia.",
        "flavor": "Paahteinen, hapan ja pikantti.",
        "technique": "Paista liha rapeaksi ennen hienontamista ja tuoreisiin aineksiin sekoittamista.",
        "essentials": [
          "500 g porsaan kylkeä",
          "1 punasipuli",
          "chiliä maun mukaan"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 60 min",
          "ingredients": [
            "500 g porsaan kylkeä",
            "1 punasipuli",
            "chiliä maun mukaan",
            "2 rkl calamansimehua tai limettiä",
            "1 rkl soijakastiketta",
            "öljyä"
          ],
          "steps": [
            "Paista porsaan kylki läpikypsäksi ja kullanruskeaksi.",
            "Hienonna liha pieniksi paloiksi.",
            "Hienonna sipuli ja chili ja sekoita lihaan ja sitrusmehuun.",
            "Kuumenna hetki pannulla ja mausta soijakastikkeella."
          ]
        },
        "variants": [
          "Muunnelmia kanalla, kalalla tai tofulla."
        ],
        "serving": [
          "Tarjoa riisin kanssa tai pienenä annoksena."
        ],
        "commonMistakes": [
          "Älä käytä niin paljon nestettä, että liha menettää kaiken rapeuden."
        ]
      }
    },
    "is": {
      "summary": "Fínsaxað, steikt eða grillað kjöt með lauk, chili og sítrusávöxtum.",
      "body": {
        "overview": "Hefðbundið svínakjöts-sisig getur innihaldið hluta af svínshaus og lifur. Hér er notað svínakjöt sem auðvelt er að nálgast.",
        "history": "Sisig tengist matarmenningu kapampangan-fólksins og er til í mörgum nútímaafbrigðum.",
        "flavor": "Ristað, súrt og kryddað.",
        "technique": "Steikið kjötið stökkt áður en það er saxað og blandað við fersk hráefni.",
        "essentials": [
          "500 g svínasíða",
          "1 rauðlaukur",
          "chili eftir smekk"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 60 mín.",
          "ingredients": [
            "500 g svínasíða",
            "1 rauðlaukur",
            "chili eftir smekk",
            "2 msk calamansi-safi eða límóna",
            "1 msk sojasósa",
            "olía"
          ],
          "steps": [
            "Steikið svínasíðuna þar til hún er gegnsteikt og gullin.",
            "Saxið kjötið í litla bita.",
            "Fínsaxið lauk og chili og blandið saman við kjöt og sítrussafa.",
            "Hitið stutt á pönnu og smakkið til með sojasósu."
          ]
        },
        "variants": [
          "Afbrigði með kjúklingi, fiski eða tófú."
        ],
        "serving": [
          "Berið fram með hrísgrjónum eða sem smárétt."
        ],
        "commonMistakes": [
          "Notið ekki svo mikinn vökva að kjötið missi alla stökku áferðina."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
