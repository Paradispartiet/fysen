import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave22 = {
  "lechon": {
    "nn": {
      "summary": "Filippinsk heilsteikt gris med sprø svor og saftig kjøt.",
      "body": {
        "overview": "Heil gris blir tradisjonelt steikt på spyd. Denne heimevarianten brukar svineside i omn.",
        "history": "Lechon er kjend som festmat på Filippinane, mellom anna på Cebu.",
        "flavor": "Sprø, salt svor og fyldig kjøt.",
        "technique": "Tørk svoren godt og steik kjøtet roleg før høg varme mot slutten.",
        "essentials": [
          "1,2 kg svineside med svor",
          "salt",
          "pepar"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 3 timar",
          "ingredients": [
            "1,2 kg svineside med svor",
            "salt",
            "pepar",
            "kvitlauk",
            "2 stilkar sitrongras"
          ],
          "steps": [
            "Tørk svoren og krydre kjøtsida med salt, pepar og aromatiske ingrediensar.",
            "Legg kjøtet med svoren opp i ei form.",
            "Steik ved 160 °C til kjøtet er mørt og gjennomsteikt.",
            "Auk varmen mot slutten og følg nøye med til svoren er sprø."
          ]
        },
        "variants": [
          "Lechon sa hurno er omnssteikt, medan lechon kawali er ein eigen fritert variant."
        ],
        "serving": [
          "Server med ris og ønskt saus."
        ],
        "commonMistakes": [
          "Ikkje lat svoren brenne under den avsluttande høge varmen."
        ]
      }
    },
    "sv": {
      "summary": "Filippinsk helstekt gris med krispig svål och saftigt kött.",
      "body": {
        "overview": "Hel gris steks traditionellt på spett. Den här hemmavarianten använder sidfläsk i ugn.",
        "history": "Lechon är känt som festmat på Filippinerna, bland annat på Cebu.",
        "flavor": "Krispig, salt svål och fylligt kött.",
        "technique": "Torka svålen väl och stek köttet långsamt innan värmen höjs mot slutet.",
        "essentials": [
          "1,2 kg sidfläsk med svål",
          "salt",
          "peppar"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 3 timmar",
          "ingredients": [
            "1,2 kg sidfläsk med svål",
            "salt",
            "peppar",
            "vitlök",
            "2 stjälkar citrongräs"
          ],
          "steps": [
            "Torka svålen och krydda köttsidan med salt, peppar och aromatiska ingredienser.",
            "Lägg köttet med svålen uppåt i en form.",
            "Stek vid 160 °C tills köttet är mört och genomstekt.",
            "Höj värmen mot slutet och håll noga uppsikt tills svålen är krispig."
          ]
        },
        "variants": [
          "Lechon sa hurno är ugnsstekt, medan lechon kawali är en separat friterad variant."
        ],
        "serving": [
          "Servera med ris och valfri sås."
        ],
        "commonMistakes": [
          "Låt inte svålen brännas under den avslutande höga värmen."
        ]
      }
    },
    "da": {
      "summary": "Filippinsk helstegt gris med sprød svær og saftigt kød.",
      "body": {
        "overview": "Hel gris steges traditionelt på spyd. Denne hjemmevariant bruger svinebryst i ovn.",
        "history": "Lechon er kendt som festmad på Filippinerne, blandt andet på Cebu.",
        "flavor": "Sprød, salt svær og fyldigt kød.",
        "technique": "Tør sværen godt, og steg kødet langsomt før høj varme mod slutningen.",
        "essentials": [
          "1,2 kg svinebryst med svær",
          "salt",
          "peber"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 3 timer",
          "ingredients": [
            "1,2 kg svinebryst med svær",
            "salt",
            "peber",
            "hvidløg",
            "2 stilke citrongræs"
          ],
          "steps": [
            "Tør sværen, og krydr kødsiden med salt, peber og aromatiske ingredienser.",
            "Læg kødet med sværen opad i et fad.",
            "Steg ved 160 °C, til kødet er mørt og gennemstegt.",
            "Skru op for varmen mod slutningen, og hold godt øje, til sværen er sprød."
          ]
        },
        "variants": [
          "Lechon sa hurno er ovnstegt, mens lechon kawali er en selvstændig friteret variant."
        ],
        "serving": [
          "Servér med ris og ønsket sauce."
        ],
        "commonMistakes": [
          "Lad ikke sværen brænde ved den afsluttende høje varme."
        ]
      }
    },
    "fi": {
      "summary": "Filippiiniläinen kokonaisena paistettu sika, jossa on rapea nahka ja mehukas liha.",
      "body": {
        "overview": "Kokonainen sika paistetaan perinteisesti vartaassa. Tässä kotiversiossa käytetään uunissa paistettavaa porsaan kylkeä.",
        "history": "Lechon tunnetaan juhlaruokana Filippiineillä, muun muassa Cebussa.",
        "flavor": "Rapea, suolainen nahka ja täyteläinen liha.",
        "technique": "Kuivaa nahka hyvin ja paista liha rauhallisesti ennen lämpötilan nostamista loppuvaiheessa.",
        "essentials": [
          "1,2 kg nahallista porsaan kylkeä",
          "suolaa",
          "pippuria"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 3 tuntia",
          "ingredients": [
            "1,2 kg nahallista porsaan kylkeä",
            "suolaa",
            "pippuria",
            "valkosipulia",
            "2 sitruunaruohon vartta"
          ],
          "steps": [
            "Kuivaa nahka ja mausta lihapuoli suolalla, pippurilla ja aromaattisilla aineksilla.",
            "Aseta liha vuokaan nahkapuoli ylöspäin.",
            "Paista 160 °C:ssa, kunnes liha on mureaa ja läpikypsää.",
            "Nosta lämpötilaa loppuvaiheessa ja seuraa tarkasti, kunnes nahka on rapea."
          ]
        },
        "variants": [
          "Lechon sa hurno paistetaan uunissa, kun taas lechon kawali on oma uppopaistettu muunnelmansa."
        ],
        "serving": [
          "Tarjoa riisin ja haluamasi kastikkeen kanssa."
        ],
        "commonMistakes": [
          "Älä anna nahan palaa loppuvaiheen korkeassa lämpötilassa."
        ]
      }
    },
    "is": {
      "summary": "Filippseyskt heilsteikt svín með stökkri puru og safaríku kjöti.",
      "body": {
        "overview": "Heilt svín er hefðbundið steikt á spjóti. Í þessari heimaútgáfu er svínasíða elduð í ofni.",
        "history": "Lechon er þekktur hátíðarmatur á Filippseyjum, meðal annars á Cebu.",
        "flavor": "Stökk, sölt pura og bragðmikið kjöt.",
        "technique": "Þerrið puruna vel og steikið kjötið rólega áður en hitinn er hækkaður undir lokin.",
        "essentials": [
          "1,2 kg svínasíða með puru",
          "salt",
          "pipar"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 3 klst.",
          "ingredients": [
            "1,2 kg svínasíða með puru",
            "salt",
            "pipar",
            "hvítlaukur",
            "2 stönglar af sítrónugrasi"
          ],
          "steps": [
            "Þerrið puruna og kryddið kjöthliðina með salti, pipar og ilmandi hráefnum.",
            "Setjið kjötið í mót með puruna upp.",
            "Bakið við 160 °C þar til kjötið er meyrt og gegnsteikt.",
            "Hækkið hitann undir lokin og fylgist vel með þar til puran er stökk."
          ]
        },
        "variants": [
          "Lechon sa hurno er ofnsteikt en lechon kawali er sérstakt djúpsteikt afbrigði."
        ],
        "serving": [
          "Berið fram með hrísgrjónum og sósu að eigin vali."
        ],
        "commonMistakes": [
          "Látið puruna ekki brenna við háan hita undir lokin."
        ]
      }
    }
  },
  "pancit": {
    "nn": {
      "summary": "Filippinske nudelrettar med grønsaker, kjøt eller sjømat.",
      "body": {
        "overview": "Pancit er ei samlenemning. Denne oppskrifta er ein heimevariant av pancit bihon med risnudlar.",
        "history": "Nudelrettar som pancit er vanlege både til kvardags og ved filippinske feiringar.",
        "flavor": "Salt, aromatisk og mildt rista.",
        "technique": "Kok nudlane til akkurat møre i smakfull kraft.",
        "essentials": [
          "250 g bihon-risnudlar",
          "250 g kylling",
          "1 gulrot"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 40 min",
          "ingredients": [
            "250 g bihon-risnudlar",
            "250 g kylling",
            "1 gulrot",
            "200 g kål",
            "1 lauk",
            "2 kvitlauksfedd",
            "400 ml kraft",
            "soyasaus",
            "lime"
          ],
          "steps": [
            "Skjer kylling og grønsaker i små bitar.",
            "Steik lauk, kvitlauk og kylling til kyllingen er gjennomsteikt, og vend inn grønsakene.",
            "Tilset kraft og soyasaus og lat risnudlane trekkje etter rettleiinga på pakken.",
            "Vend alt saman og smak til med lime."
          ]
        },
        "variants": [
          "Pancit canton brukar kveitenudlar, medan pancit palabok har ein annan saus og topping."
        ],
        "serving": [
          "Server med calamansi eller lime."
        ],
        "commonMistakes": [
          "Ikkje lat nudlane koke til dei går i oppløysing."
        ]
      }
    },
    "sv": {
      "summary": "Filippinska nudelrätter med grönsaker, kött eller fisk och skaldjur.",
      "body": {
        "overview": "Pancit är ett samlingsnamn. Det här receptet är en hemmavariant av pancit bihon med risnudlar.",
        "history": "Nudelrätter som pancit är vanliga både till vardags och vid filippinska firanden.",
        "flavor": "Salt, aromatisk och milt rostad.",
        "technique": "Koka nudlarna precis mjuka i smakrik buljong.",
        "essentials": [
          "250 g bihon-risnudlar",
          "250 g kyckling",
          "1 morot"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 40 min",
          "ingredients": [
            "250 g bihon-risnudlar",
            "250 g kyckling",
            "1 morot",
            "200 g kål",
            "1 lök",
            "2 vitlöksklyftor",
            "400 ml buljong",
            "soja",
            "lime"
          ],
          "steps": [
            "Skär kyckling och grönsaker i små bitar.",
            "Stek lök, vitlök och kyckling tills kycklingen är genomstekt och vänd ner grönsakerna.",
            "Tillsätt buljong och soja och låt risnudlarna sjuda enligt förpackningen.",
            "Blanda allt och smaka av med lime."
          ]
        },
        "variants": [
          "Pancit canton använder vetenudlar, medan pancit palabok har en annan sås och topping."
        ],
        "serving": [
          "Servera med calamansi eller lime."
        ],
        "commonMistakes": [
          "Koka inte nudlarna så länge att de faller sönder."
        ]
      }
    },
    "da": {
      "summary": "Filippinske nudelretter med grøntsager, kød eller fisk og skaldyr.",
      "body": {
        "overview": "Pancit er en samlebetegnelse. Denne opskrift er en hjemmevariant af pancit bihon med risnudler.",
        "history": "Nudelretter som pancit er almindelige både til hverdag og ved filippinske fejringer.",
        "flavor": "Salt, aromatisk og mildt ristet.",
        "technique": "Kog nudlerne netop møre i smagfuld fond.",
        "essentials": [
          "250 g bihon-risnudler",
          "250 g kylling",
          "1 gulerod"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 40 min",
          "ingredients": [
            "250 g bihon-risnudler",
            "250 g kylling",
            "1 gulerod",
            "200 g kål",
            "1 løg",
            "2 fed hvidløg",
            "400 ml fond",
            "sojasauce",
            "lime"
          ],
          "steps": [
            "Skær kylling og grøntsager i små stykker.",
            "Steg løg, hvidløg og kylling, til kyllingen er gennemstegt, og vend grøntsagerne i.",
            "Tilsæt fond og sojasauce, og lad risnudlerne simre efter pakkens anvisning.",
            "Vend det hele sammen, og smag til med lime."
          ]
        },
        "variants": [
          "Pancit canton bruger hvedenudler, mens pancit palabok har en anden sauce og topping."
        ],
        "serving": [
          "Servér med calamansi eller lime."
        ],
        "commonMistakes": [
          "Kog ikke nudlerne så længe, at de går i opløsning."
        ]
      }
    },
    "fi": {
      "summary": "Filippiiniläisiä nuudeliruokia, joissa on kasviksia, lihaa tai mereneläviä.",
      "body": {
        "overview": "Pancit on yleisnimitys. Tämä resepti on riisinuudeleista valmistetun pancit bihonin kotiversio.",
        "history": "Pancitin kaltaiset nuudeliruoat ovat yleisiä Filippiineillä sekä arjessa että juhlissa.",
        "flavor": "Suolainen, aromaattinen ja miedosti paahteinen.",
        "technique": "Keitä nuudelit juuri kypsiksi maukkaassa liemessä.",
        "essentials": [
          "250 g bihon-riisinuudeleita",
          "250 g kanaa",
          "1 porkkana"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 40 min",
          "ingredients": [
            "250 g bihon-riisinuudeleita",
            "250 g kanaa",
            "1 porkkana",
            "200 g kaalia",
            "1 sipuli",
            "2 valkosipulinkynttä",
            "400 ml lientä",
            "soijakastiketta",
            "limettiä"
          ],
          "steps": [
            "Leikkaa kana ja kasvikset pieniksi paloiksi.",
            "Paista sipuli, valkosipuli ja kana, kunnes kana on läpikypsää, ja kääntele kasvikset joukkoon.",
            "Lisää liemi ja soijakastike ja hauduta riisinuudelit pakkauksen ohjeen mukaan.",
            "Sekoita kaikki ja mausta limetillä."
          ]
        },
        "variants": [
          "Pancit cantonissa käytetään vehnänuudeleita, kun taas pancit palabokissa on erilainen kastike ja päällysteet."
        ],
        "serving": [
          "Tarjoa calamansin tai limetin kanssa."
        ],
        "commonMistakes": [
          "Älä keitä nuudeleita niin pitkään, että ne hajoavat."
        ]
      }
    },
    "is": {
      "summary": "Filippseyskir núðluréttir með grænmeti, kjöti eða sjávarfangi.",
      "body": {
        "overview": "Pancit er samheiti yfir marga rétti. Þessi uppskrift er heimaútgáfa af pancit bihon með hrísgrjónanúðlum.",
        "history": "Núðluréttir á borð við pancit eru algengir bæði hversdags og við hátíðahöld á Filippseyjum.",
        "flavor": "Salt, ilmandi og mildilega ristað.",
        "technique": "Sjóðið núðlurnar þar til þær eru rétt mjúkar í bragðmiklu soði.",
        "essentials": [
          "250 g bihon-hrísgrjónanúðlur",
          "250 g kjúklingur",
          "1 gulrót"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 40 mín.",
          "ingredients": [
            "250 g bihon-hrísgrjónanúðlur",
            "250 g kjúklingur",
            "1 gulrót",
            "200 g kál",
            "1 laukur",
            "2 hvítlauksrif",
            "400 ml soð",
            "sojasósa",
            "límóna"
          ],
          "steps": [
            "Skerið kjúkling og grænmeti í litla bita.",
            "Steikið lauk, hvítlauk og kjúkling þar til kjúklingurinn er gegnsteiktur og blandið grænmetinu saman við.",
            "Bætið soði og sojasósu við og látið núðlurnar malla samkvæmt leiðbeiningum á pakkanum.",
            "Blandið öllu saman og smakkið til með límónu."
          ]
        },
        "variants": [
          "Pancit canton notar hveitinúðlur en pancit palabok hefur aðra sósu og álegg."
        ],
        "serving": [
          "Berið fram með calamansi eða límónu."
        ],
        "commonMistakes": [
          "Sjóðið núðlurnar ekki þar til þær leysast upp."
        ]
      }
    }
  },
  "kare-kare": {
    "nn": {
      "summary": "Filippinsk gryterett med grønsaker og ein fyldig peanøttsaus.",
      "body": {
        "overview": "Mørt kjøt og grønsaker blir serverte i ein nøttebasert saus, gjerne med fermentert rekepasta attåt.",
        "history": "Kare-kare er ein etablert filippinsk gryterett, ofte laga med oksehale.",
        "flavor": "Mild, nøtteaktig og fyldig.",
        "technique": "Kok kjøtet mørt separat før sausen blir laga.",
        "essentials": [
          "800 g oksehale",
          "1 aubergine",
          "150 g lange bønner"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 3 timar",
          "ingredients": [
            "800 g oksehale",
            "1 aubergine",
            "150 g lange bønner",
            "pak choi",
            "100 g usøta peanøttsmør",
            "1 lauk",
            "2 kvitlauksfedd",
            "600 ml kraft",
            "2 ss rismjøl",
            "bagoong etter smak"
          ],
          "steps": [
            "Trekk oksehalen i vatn til mør og ta vare på krafta.",
            "Fres lauk og kvitlauk, tilset kraft og peanøttsmør.",
            "Jamn med utrørt rismjøl og lat småkoke.",
            "Tilset kjøt og grønsaker og kok til grønsakene er møre."
          ]
        },
        "variants": [
          "Vegetarvariantar kan bruke tofu og sopp, grønsakskraft og plantebasert tilbehøyr i staden for bagoong."
        ],
        "serving": [
          "Server med ris og eventuelt bagoong."
        ],
        "commonMistakes": [
          "Ikkje lat sausen koke så hardt at han svir seg."
        ]
      }
    },
    "sv": {
      "summary": "Filippinsk gryta med grönsaker och en fyllig jordnötssås.",
      "body": {
        "overview": "Mört kött och grönsaker serveras i en nötbaserad sås, gärna med fermenterad räkpasta vid sidan om.",
        "history": "Kare-kare är en etablerad filippinsk gryträtt, ofta tillagad med oxsvans.",
        "flavor": "Mild, nötig och fyllig.",
        "technique": "Koka köttet mört separat innan såsen tillagas.",
        "essentials": [
          "800 g oxsvans",
          "1 aubergine",
          "150 g långbönor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 3 timmar",
          "ingredients": [
            "800 g oxsvans",
            "1 aubergine",
            "150 g långbönor",
            "pak choi",
            "100 g osötat jordnötssmör",
            "1 lök",
            "2 vitlöksklyftor",
            "600 ml buljong",
            "2 msk rismjöl",
            "bagoong efter smak"
          ],
          "steps": [
            "Sjud oxsvansen i vatten tills den är mör och spara buljongen.",
            "Fräs lök och vitlök, tillsätt buljong och jordnötssmör.",
            "Red med utrört rismjöl och låt sjuda.",
            "Tillsätt kött och grönsaker och koka tills grönsakerna är mjuka."
          ]
        },
        "variants": [
          "Vegetariska varianter kan använda tofu och svamp, grönsaksbuljong och växtbaserade tillbehör i stället för bagoong."
        ],
        "serving": [
          "Servera med ris och eventuellt bagoong."
        ],
        "commonMistakes": [
          "Låt inte såsen koka så häftigt att den bränns."
        ]
      }
    },
    "da": {
      "summary": "Filippinsk gryderet med grøntsager og en fyldig jordnøddesauce.",
      "body": {
        "overview": "Mørt kød og grøntsager serveres i en nøddebaseret sauce, gerne med fermenteret rejepasta ved siden af.",
        "history": "Kare-kare er en etableret filippinsk gryderet, ofte lavet med oksehale.",
        "flavor": "Mild, nøddeagtig og fyldig.",
        "technique": "Kog kødet mørt separat, før saucen tilberedes.",
        "essentials": [
          "800 g oksehale",
          "1 aubergine",
          "150 g lange bønner"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 3 timer",
          "ingredients": [
            "800 g oksehale",
            "1 aubergine",
            "150 g lange bønner",
            "pak choi",
            "100 g usødet jordnøddesmør",
            "1 løg",
            "2 fed hvidløg",
            "600 ml fond",
            "2 spsk rismel",
            "bagoong efter smag"
          ],
          "steps": [
            "Lad oksehalen simre i vand, til den er mør, og gem fonden.",
            "Svits løg og hvidløg, og tilsæt fond og jordnøddesmør.",
            "Jævn med udrørt rismel, og lad simre.",
            "Tilsæt kød og grøntsager, og kog, til grøntsagerne er møre."
          ]
        },
        "variants": [
          "Vegetariske varianter kan bruge tofu og svampe, grøntsagsfond og plantebaseret tilbehør i stedet for bagoong."
        ],
        "serving": [
          "Servér med ris og eventuelt bagoong."
        ],
        "commonMistakes": [
          "Lad ikke saucen koge så kraftigt, at den brænder på."
        ]
      }
    },
    "fi": {
      "summary": "Filippiiniläinen pata, jossa on kasviksia ja täyteläinen maapähkinäkastike.",
      "body": {
        "overview": "Murea liha ja kasvikset tarjotaan pähkinäpohjaisessa kastikkeessa, usein fermentoidun katkaraputahnan kanssa.",
        "history": "Kare-kare on vakiintunut filippiiniläinen pataruoka, joka valmistetaan usein häränhännästä.",
        "flavor": "Mieto, pähkinäinen ja täyteläinen.",
        "technique": "Keitä liha erikseen mureaksi ennen kastikkeen valmistamista.",
        "essentials": [
          "800 g häränhäntää",
          "1 munakoiso",
          "150 g pitkiä papuja"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 3 tuntia",
          "ingredients": [
            "800 g häränhäntää",
            "1 munakoiso",
            "150 g pitkiä papuja",
            "pak choita",
            "100 g makeuttamatonta maapähkinävoita",
            "1 sipuli",
            "2 valkosipulinkynttä",
            "600 ml lientä",
            "2 rkl riisijauhoja",
            "bagoongia maun mukaan"
          ],
          "steps": [
            "Hauduta häränhäntää vedessä mureaksi ja säästä liemi.",
            "Kuullota sipuli ja valkosipuli, lisää liemi ja maapähkinävoi.",
            "Suurusta nesteeseen sekoitetuilla riisijauhoilla ja hauduta.",
            "Lisää liha ja kasvikset ja keitä kasvikset pehmeiksi."
          ]
        },
        "variants": [
          "Kasvisversioissa voidaan käyttää tofua ja sieniä, kasvislientä ja kasvipohjaista lisuketta bagoongin sijaan."
        ],
        "serving": [
          "Tarjoa riisin ja halutessasi bagoongin kanssa."
        ],
        "commonMistakes": [
          "Älä keitä kastiketta niin voimakkaasti, että se palaa pohjaan."
        ]
      }
    },
    "is": {
      "summary": "Filippseyskur pottréttur með grænmeti og bragðmikilli jarðhnetusósu.",
      "body": {
        "overview": "Meyrt kjöt og grænmeti eru borin fram í hnetusósu, gjarnan með gerjuðu rækjumauki til hliðar.",
        "history": "Kare-kare er rótgróinn filippseyskur pottréttur, oft eldaður úr uxahala.",
        "flavor": "Milt, hnetukennt og bragðmikið.",
        "technique": "Sjóðið kjötið sér þar til það er meyrt áður en sósan er útbúin.",
        "essentials": [
          "800 g uxahali",
          "1 eggaldin",
          "150 g langar baunir"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 3 klst.",
          "ingredients": [
            "800 g uxahali",
            "1 eggaldin",
            "150 g langar baunir",
            "pak choi",
            "100 g ósætt hnetusmjör",
            "1 laukur",
            "2 hvítlauksrif",
            "600 ml soð",
            "2 msk hrísgrjónamjöl",
            "bagoong eftir smekk"
          ],
          "steps": [
            "Látið uxahalann malla í vatni þar til hann er meyr og geymið soðið.",
            "Steikið lauk og hvítlauk, bætið soði og hnetusmjöri við.",
            "Þykkið með hrísgrjónamjöli hrærðu út í vökva og látið malla.",
            "Bætið kjöti og grænmeti við og sjóðið þar til grænmetið er mjúkt."
          ]
        },
        "variants": [
          "Í grænmetisafbrigðum má nota tófú og sveppi, grænmetissoð og meðlæti úr jurtaríkinu í stað bagoong."
        ],
        "serving": [
          "Berið fram með hrísgrjónum og ef til vill bagoong."
        ],
        "commonMistakes": [
          "Látið sósuna ekki sjóða svo kröftuglega að hún brenni."
        ]
      }
    }
  },
  "injera": {
    "nn": {
      "summary": "Mjukt, porøst og syrleg flatbrød, tradisjonelt laga av teff.",
      "body": {
        "overview": "Ei fermentert røre blir steikt på éi side slik at små porer blir danna i overflata.",
        "history": "Injera er grunnleggjande i etiopiske og eritreiske måltid og fungerer både som underlag og til å ete gryterettar med.",
        "flavor": "Syrleg, lett nøtteaktig og svampaktig.",
        "technique": "Bruk ei jamn røre og steik berre på éi side under lok.",
        "essentials": [
          "300 g teffmjøl",
          "100 g aktiv teffsurdeig",
          "500–650 ml vatn etter behov"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min + fermentering",
          "ingredients": [
            "300 g teffmjøl",
            "100 g aktiv teffsurdeig",
            "500–650 ml vatn etter behov",
            "salt"
          ],
          "steps": [
            "Bland mjøl, surdeig og vatn i ein rein bolle.",
            "Lat røra fermentere til ho er tydeleg syrleg og boblande, normalt eitt til fleire døgn avhengig av surdeig og temperatur.",
            "Juster til ei flytande pannekakerøre og tilset litt salt.",
            "Hell eit tynt lag i ei varm panne med sleppbelegg, dekk til når porene blir danna og steik til overflata er fast.",
            "Løft ut brødet utan å snu det og avkjøl separat."
          ]
        },
        "variants": [
          "Andre kornsortar kan blandast med teff. Dette er ein forenkla surdeigsvariant."
        ],
        "serving": [
          "Server med wat, shiro eller zigni."
        ],
        "commonMistakes": [
          "Ikkje snu brødet eller stable det medan det er vått og varmt. Kast røra ved teikn på mugg."
        ]
      }
    },
    "sv": {
      "summary": "Mjukt, poröst och syrligt flatbröd, traditionellt gjort av teff.",
      "body": {
        "overview": "En fermenterad smet gräddas på ena sidan så att små porer bildas på ytan.",
        "history": "Injera är grundläggande i etiopiska och eritreanska måltider och fungerar både som underlag och som redskap för att äta grytor.",
        "flavor": "Syrligt, lätt nötigt och svampaktigt.",
        "technique": "Använd en jämn smet och grädda bara på ena sidan under lock.",
        "essentials": [
          "300 g teffmjöl",
          "100 g aktiv teffsurdeg",
          "500–650 ml vatten efter behov"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min + fermentering",
          "ingredients": [
            "300 g teffmjöl",
            "100 g aktiv teffsurdeg",
            "500–650 ml vatten efter behov",
            "salt"
          ],
          "steps": [
            "Blanda mjöl, surdeg och vatten i en ren skål.",
            "Låt smeten fermentera tills den är tydligt syrlig och bubblig, normalt ett till flera dygn beroende på surdeg och temperatur.",
            "Justera till en flytande pannkakssmet och tillsätt lite salt.",
            "Häll ett tunt lager i en varm panna med nonstickbeläggning, täck när porerna bildas och grädda tills ytan är fast.",
            "Lyft ur brödet utan att vända det och låt svalna separat."
          ]
        },
        "variants": [
          "Andra spannmål kan blandas med teff. Det här är en förenklad surdegsvariant."
        ],
        "serving": [
          "Servera med wat, shiro eller zigni."
        ],
        "commonMistakes": [
          "Vänd inte brödet och stapla det inte medan det är vått och varmt. Kassera smeten vid tecken på mögel."
        ]
      }
    },
    "da": {
      "summary": "Blødt, porøst og syrligt fladbrød, traditionelt lavet af teff.",
      "body": {
        "overview": "En fermenteret dej steges på den ene side, så små porer dannes i overfladen.",
        "history": "Injera er grundlæggende i etiopiske og eritreiske måltider og fungerer både som underlag og til at spise gryderetter med.",
        "flavor": "Syrligt, let nøddeagtigt og svampet.",
        "technique": "Brug en jævn, flydende dej, og bag kun på den ene side under låg.",
        "essentials": [
          "300 g teffmel",
          "100 g aktiv teffsurdej",
          "500–650 ml vand efter behov"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min + fermentering",
          "ingredients": [
            "300 g teffmel",
            "100 g aktiv teffsurdej",
            "500–650 ml vand efter behov",
            "salt"
          ],
          "steps": [
            "Bland mel, surdej og vand i en ren skål.",
            "Lad dejen fermentere, til den er tydeligt syrlig og boblende, normalt et til flere døgn afhængigt af surdej og temperatur.",
            "Justér til en flydende pandekagedej, og tilsæt lidt salt.",
            "Hæld et tyndt lag på en varm pande med slipbelægning, dæk til, når porerne dannes, og bag, til overfladen er fast.",
            "Løft brødet af uden at vende det, og afkøl separat."
          ]
        },
        "variants": [
          "Andre kornsorter kan blandes med teff. Dette er en forenklet surdejsvariant."
        ],
        "serving": [
          "Servér med wat, shiro eller zigni."
        ],
        "commonMistakes": [
          "Vend ikke brødet, og stabl det ikke, mens det er vådt og varmt. Kassér dejen ved tegn på mug."
        ]
      }
    },
    "fi": {
      "summary": "Pehmeä, huokoinen ja hapan ohutleipä, joka valmistetaan perinteisesti teffistä.",
      "body": {
        "overview": "Hapatettu taikina paistetaan yhdeltä puolelta niin, että pintaan muodostuu pieniä huokosia.",
        "history": "Injera on keskeinen osa etiopialaisia ja eritrealaisia aterioita, ja se toimii sekä alustana että pataruokien syömiseen käytettävänä leipänä.",
        "flavor": "Hapan, hieman pähkinäinen ja sienimäinen.",
        "technique": "Käytä tasaista taikinaa ja paista kannen alla vain yhdeltä puolelta.",
        "essentials": [
          "300 g teffjauhoja",
          "100 g aktiivista teffhapanjuurta",
          "500–650 ml vettä tarpeen mukaan"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min + hapatus",
          "ingredients": [
            "300 g teffjauhoja",
            "100 g aktiivista teffhapanjuurta",
            "500–650 ml vettä tarpeen mukaan",
            "suolaa"
          ],
          "steps": [
            "Sekoita jauhot, hapanjuuri ja vesi puhtaassa kulhossa.",
            "Anna taikinan hapattua, kunnes se on selvästi hapanta ja kuplivaa, tavallisesti yhdestä useaan vuorokauteen juuresta ja lämpötilasta riippuen.",
            "Säädä koostumus juoksevaksi lettutaikinaksi ja lisää hieman suolaa.",
            "Kaada ohut kerros kuumalle tarttumattomalle pannulle, peitä kannella huokosten muodostuessa ja paista, kunnes pinta on kiinteä.",
            "Nosta leipä pannulta kääntämättä ja jäähdytä erillään muista."
          ]
        },
        "variants": [
          "Teffin kanssa voidaan sekoittaa muita viljoja. Tämä on yksinkertaistettu hapanjuuriversio."
        ],
        "serving": [
          "Tarjoa watin, shiron tai zignin kanssa."
        ],
        "commonMistakes": [
          "Älä käännä leipää äläkä pinoa leipiä märkinä ja lämpiminä. Hävitä taikina, jos siinä näkyy hometta."
        ]
      }
    },
    "is": {
      "summary": "Mjúkt, gljúpt og súrt flatbrauð, hefðbundið úr teff.",
      "body": {
        "overview": "Gerjuð deigblanda er bökuð á annarri hliðinni þannig að litlar holur myndast á yfirborðinu.",
        "history": "Injera er grundvallarhluti eþíópískra og erítreískra máltíða og er bæði undirlag og notað til að borða pottrétti.",
        "flavor": "Súrt, örlítið hnetukennt og svampkennt.",
        "technique": "Notið jafna deigblöndu og bakið aðeins á annarri hliðinni undir loki.",
        "essentials": [
          "300 g teff-mjöl",
          "100 g virkur teff-súrdeigsgrunnur",
          "500–650 ml vatn eftir þörfum"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín. + gerjun",
          "ingredients": [
            "300 g teff-mjöl",
            "100 g virkur teff-súrdeigsgrunnur",
            "500–650 ml vatn eftir þörfum",
            "salt"
          ],
          "steps": [
            "Blandið mjöli, súrdeigsgrunni og vatni í hreinni skál.",
            "Látið deigið gerjast þar til það er greinilega súrt og loftbólur myndast, venjulega einn til nokkrir sólarhringar eftir súrdeigi og hitastigi.",
            "Stillið þykktina þannig að deigið sé fljótandi eins og pönnukökudeig og bætið smá salti við.",
            "Hellið þunnu lagi á heita viðloðunarfría pönnu, setjið lok á þegar holurnar myndast og bakið þar til yfirborðið er fast.",
            "Lyftið brauðinu af án þess að snúa því og kælið hvert brauð sér."
          ]
        },
        "variants": [
          "Blanda má öðrum korntegundum við teff. Þetta er einfölduð súrdeigsútgáfa."
        ],
        "serving": [
          "Berið fram með wat, shiro eða zigni."
        ],
        "commonMistakes": [
          "Snúið brauðinu ekki og staflið því ekki á meðan það er rakt og heitt. Hendið deiginu ef merki eru um myglu."
        ]
      }
    }
  },
  "doro-wat": {
    "nn": {
      "summary": "Etiopisk kyllinggryte med berbere, lauk og kokte egg.",
      "body": {
        "overview": "Finhakka lauk blir kokt inn til ein konsentrert base før kylling og krydder blir tilsette.",
        "history": "Doro wat er knytt til festmåltid og høgtider i Etiopia.",
        "flavor": "Fyldig, sterk og aromatisk.",
        "technique": "Lat lauken mjukne og koke inn før krydder og kylling blir tilsette.",
        "essentials": [
          "800 g kyllinglår",
          "4 lauk",
          "3 kvitlauksfedd"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 2 timar",
          "ingredients": [
            "800 g kyllinglår",
            "4 lauk",
            "3 kvitlauksfedd",
            "ingefær",
            "2 ss berbere, eller etter smak",
            "3 ss niter kibbeh eller smør",
            "300 ml vatn",
            "4 hardkokte egg"
          ],
          "steps": [
            "Finhakk lauken og lat han mjukne i ei gryte under omrøring.",
            "Tilset smør, kvitlauk, ingefær og berbere.",
            "Tilset kylling og vatn og lat trekkje under lok til kyllingen er gjennomsteikt og mør.",
            "Legg i skrelte hardkokte egg og varm gjennom."
          ]
        },
        "variants": [
          "Alicha doro wat er ein mildare variant med mellom anna gurkemeie."
        ],
        "serving": [
          "Server med injera."
        ],
        "commonMistakes": [
          "Ikkje svi lauk eller berbere."
        ]
      }
    },
    "sv": {
      "summary": "Etiopisk kycklinggryta med berbere, lök och kokta ägg.",
      "body": {
        "overview": "Finhackad lök kokas ihop till en koncentrerad bas innan kyckling och kryddor tillsätts.",
        "history": "Doro wat förknippas med festmåltider och högtider i Etiopien.",
        "flavor": "Fyllig, stark och aromatisk.",
        "technique": "Låt löken mjukna och koka ihop innan kryddor och kyckling tillsätts.",
        "essentials": [
          "800 g kycklinglår",
          "4 lökar",
          "3 vitlöksklyftor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 2 timmar",
          "ingredients": [
            "800 g kycklinglår",
            "4 lökar",
            "3 vitlöksklyftor",
            "ingefära",
            "2 msk berbere, eller efter smak",
            "3 msk niter kibbeh eller smör",
            "300 ml vatten",
            "4 hårdkokta ägg"
          ],
          "steps": [
            "Finhacka löken och låt mjukna i en gryta under omrörning.",
            "Tillsätt smör, vitlök, ingefära och berbere.",
            "Tillsätt kyckling och vatten och låt sjuda under lock tills kycklingen är genomkokt och mör.",
            "Lägg i skalade hårdkokta ägg och värm igenom."
          ]
        },
        "variants": [
          "Alicha doro wat är en mildare variant med bland annat gurkmeja."
        ],
        "serving": [
          "Servera med injera."
        ],
        "commonMistakes": [
          "Bränn inte löken eller berbere."
        ]
      }
    },
    "da": {
      "summary": "Etiopisk kyllingegryde med berbere, løg og kogte æg.",
      "body": {
        "overview": "Finthakket løg koges ind til en koncentreret base, før kylling og krydderier tilsættes.",
        "history": "Doro wat forbindes med festmåltider og højtider i Etiopien.",
        "flavor": "Fyldig, stærk og aromatisk.",
        "technique": "Lad løgene blive bløde og koge ind, før krydderier og kylling tilsættes.",
        "essentials": [
          "800 g kyllingelår",
          "4 løg",
          "3 fed hvidløg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 2 timer",
          "ingredients": [
            "800 g kyllingelår",
            "4 løg",
            "3 fed hvidløg",
            "ingefær",
            "2 spsk berbere, eller efter smag",
            "3 spsk niter kibbeh eller smør",
            "300 ml vand",
            "4 hårdkogte æg"
          ],
          "steps": [
            "Hak løgene fint, og lad dem blive bløde i en gryde under omrøring.",
            "Tilsæt smør, hvidløg, ingefær og berbere.",
            "Tilsæt kylling og vand, og lad simre under låg, til kyllingen er gennemtilberedt og mør.",
            "Læg pillede hårdkogte æg i, og varm igennem."
          ]
        },
        "variants": [
          "Alicha doro wat er en mildere variant med blandt andet gurkemeje."
        ],
        "serving": [
          "Servér med injera."
        ],
        "commonMistakes": [
          "Lad ikke løg eller berbere brænde på."
        ]
      }
    },
    "fi": {
      "summary": "Etiopialainen kanapata, jossa on berbereä, sipulia ja keitettyjä kananmunia.",
      "body": {
        "overview": "Hienonnettu sipuli keitetään tiiviiksi pohjaksi ennen kanan ja mausteiden lisäämistä.",
        "history": "Doro wat yhdistetään Etiopian juhla-aterioihin ja pyhäpäiviin.",
        "flavor": "Täyteläinen, tulinen ja aromaattinen.",
        "technique": "Anna sipulin pehmetä ja keittyä kokoon ennen mausteiden ja kanan lisäämistä.",
        "essentials": [
          "800 g kanan reisiä",
          "4 sipulia",
          "3 valkosipulinkynttä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 2 tuntia",
          "ingredients": [
            "800 g kanan reisiä",
            "4 sipulia",
            "3 valkosipulinkynttä",
            "inkivääriä",
            "2 rkl berbereä tai maun mukaan",
            "3 rkl niter kibbehiä tai voita",
            "300 ml vettä",
            "4 kovaksi keitettyä kananmunaa"
          ],
          "steps": [
            "Hienonna sipulit ja pehmennä padassa sekoittaen.",
            "Lisää voi, valkosipuli, inkivääri ja berbere.",
            "Lisää kana ja vesi ja hauduta kannen alla, kunnes kana on läpikypsää ja mureaa.",
            "Lisää kuoritut kovaksi keitetyt kananmunat ja kuumenna kauttaaltaan."
          ]
        },
        "variants": [
          "Alicha doro wat on miedompi muunnelma, jossa käytetään muun muassa kurkumaa."
        ],
        "serving": [
          "Tarjoa injeran kanssa."
        ],
        "commonMistakes": [
          "Älä polta sipulia tai berbereä."
        ]
      }
    },
    "is": {
      "summary": "Eþíópískur kjúklingapottréttur með berbere, lauk og soðnum eggjum.",
      "body": {
        "overview": "Fínsaxaður laukur er soðinn niður í þéttan grunn áður en kjúklingi og kryddi er bætt við.",
        "history": "Doro wat tengist veislum og hátíðum í Eþíópíu.",
        "flavor": "Bragðmikið, sterkt og ilmandi.",
        "technique": "Látið laukinn mýkjast og sjóða niður áður en kryddi og kjúklingi er bætt við.",
        "essentials": [
          "800 g kjúklingalæri",
          "4 laukar",
          "3 hvítlauksrif"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 2 klst.",
          "ingredients": [
            "800 g kjúklingalæri",
            "4 laukar",
            "3 hvítlauksrif",
            "engifer",
            "2 msk berbere, eða eftir smekk",
            "3 msk niter kibbeh eða smjör",
            "300 ml vatn",
            "4 harðsoðin egg"
          ],
          "steps": [
            "Fínsaxið laukinn og látið hann mýkjast í potti meðan hrært er.",
            "Bætið smjöri, hvítlauk, engifer og berbere við.",
            "Bætið kjúklingi og vatni við og látið malla undir loki þar til kjúklingurinn er gegnsoðinn og meyr.",
            "Bætið afhýddum harðsoðnum eggjum við og hitið í gegn."
          ]
        },
        "variants": [
          "Alicha doro wat er mildara afbrigði með meðal annars túrmeriki."
        ],
        "serving": [
          "Berið fram með injera."
        ],
        "commonMistakes": [
          "Brennið ekki laukinn eða berbere."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
