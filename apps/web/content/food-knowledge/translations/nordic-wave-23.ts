import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave23 = {
  "shiro": {
    "nn": {
      "summary": "Kremete gryterett basert på kikertmjøl eller anna belgfruktmjøl.",
      "body": {
        "overview": "Mjølet blir kokt med lauk, kvitlauk og krydder til ein glatt saus.",
        "history": "Shiro er ein vanleg etiopisk kvardagsrett og kan lagast plantebasert til fastedagar.",
        "flavor": "Mildt nøtteaktig, kremete og krydra.",
        "technique": "Visp mjølet gradvis inn i væska for å unngå klumpar.",
        "essentials": [
          "100 g shiro-mjøl eller kikertmjøl",
          "1 lauk",
          "2 kvitlauksfedd"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 35 min",
          "ingredients": [
            "100 g shiro-mjøl eller kikertmjøl",
            "1 lauk",
            "2 kvitlauksfedd",
            "1 tomat",
            "2 ss olje",
            "berbere etter smak",
            "500 ml vatn"
          ],
          "steps": [
            "Fres finhakka lauk og kvitlauk i olje.",
            "Tilset tomat og berbere og kok inn.",
            "Tilset vatn og visp inn mjølet gradvis.",
            "Lat småkoke under omrøring til mjølet er gjennomkokt og sausen glatt."
          ]
        },
        "variants": [
          "Tegabino shiro er ein tjukkare variant, medan bozena shiro inneheld kjøt."
        ],
        "serving": [
          "Server med injera."
        ],
        "commonMistakes": [
          "Ikkje hell alt mjølet i gryta samtidig."
        ]
      }
    },
    "sv": {
      "summary": "Krämig gryta baserad på kikärtsmjöl eller annat baljväxtmjöl.",
      "body": {
        "overview": "Mjölet kokas med lök, vitlök och kryddor till en slät sås.",
        "history": "Shiro är en vanlig etiopisk vardagsrätt och kan tillagas växtbaserad inför fastedagar.",
        "flavor": "Milt nötig, krämig och kryddig.",
        "technique": "Vispa gradvis ner mjölet i vätskan för att undvika klumpar.",
        "essentials": [
          "100 g shiro-mjöl eller kikärtsmjöl",
          "1 lök",
          "2 vitlöksklyftor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 35 min",
          "ingredients": [
            "100 g shiro-mjöl eller kikärtsmjöl",
            "1 lök",
            "2 vitlöksklyftor",
            "1 tomat",
            "2 msk olja",
            "berbere efter smak",
            "500 ml vatten"
          ],
          "steps": [
            "Fräs finhackad lök och vitlök i olja.",
            "Tillsätt tomat och berbere och koka ihop.",
            "Tillsätt vatten och vispa ner mjölet gradvis.",
            "Låt sjuda under omrörning tills mjölet är genomkokt och såsen slät."
          ]
        },
        "variants": [
          "Tegabino shiro är en tjockare variant, medan bozena shiro innehåller kött."
        ],
        "serving": [
          "Servera med injera."
        ],
        "commonMistakes": [
          "Häll inte allt mjöl i grytan på en gång."
        ]
      }
    },
    "da": {
      "summary": "Cremet gryderet baseret på kikærtemel eller andet bælgfrugtmel.",
      "body": {
        "overview": "Melet koges med løg, hvidløg og krydderier til en glat sauce.",
        "history": "Shiro er en almindelig etiopisk hverdagsret og kan tilberedes plantebaseret til fastedage.",
        "flavor": "Mildt nøddeagtig, cremet og krydret.",
        "technique": "Pisk melet gradvist i væsken for at undgå klumper.",
        "essentials": [
          "100 g shiro-mel eller kikærtemel",
          "1 løg",
          "2 fed hvidløg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 35 min",
          "ingredients": [
            "100 g shiro-mel eller kikærtemel",
            "1 løg",
            "2 fed hvidløg",
            "1 tomat",
            "2 spsk olie",
            "berbere efter smag",
            "500 ml vand"
          ],
          "steps": [
            "Svits finthakket løg og hvidløg i olie.",
            "Tilsæt tomat og berbere, og kog ind.",
            "Tilsæt vand, og pisk melet i gradvist.",
            "Lad simre under omrøring, til melet er gennemkogt, og saucen er glat."
          ]
        },
        "variants": [
          "Tegabino shiro er en tykkere variant, mens bozena shiro indeholder kød."
        ],
        "serving": [
          "Servér med injera."
        ],
        "commonMistakes": [
          "Hæld ikke alt melet i gryden på én gang."
        ]
      }
    },
    "fi": {
      "summary": "Kermainen pataruoka, joka perustuu kikhernejauhoihin tai muihin palkokasvijauhoihin.",
      "body": {
        "overview": "Jauhot keitetään sipulin, valkosipulin ja mausteiden kanssa tasaiseksi kastikkeeksi.",
        "history": "Shiro on yleinen etiopialainen arkiruoka, joka voidaan valmistaa kasvipohjaisena paastopäiviksi.",
        "flavor": "Miedosti pähkinäinen, kermainen ja mausteinen.",
        "technique": "Vatkaa jauhot vähitellen nesteeseen, jotta ei muodostu paakkuja.",
        "essentials": [
          "100 g shirojauhoja tai kikhernejauhoja",
          "1 sipuli",
          "2 valkosipulinkynttä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 35 min",
          "ingredients": [
            "100 g shirojauhoja tai kikhernejauhoja",
            "1 sipuli",
            "2 valkosipulinkynttä",
            "1 tomaatti",
            "2 rkl öljyä",
            "berbereä maun mukaan",
            "500 ml vettä"
          ],
          "steps": [
            "Kuullota hienonnettu sipuli ja valkosipuli öljyssä.",
            "Lisää tomaatti ja berbere ja keitä kokoon.",
            "Lisää vesi ja vatkaa jauhot vähitellen joukkoon.",
            "Hauduta sekoittaen, kunnes jauhot ovat kypsyneet ja kastike on tasainen."
          ]
        },
        "variants": [
          "Tegabino shiro on paksumpi muunnelma, kun taas bozena shiro sisältää lihaa."
        ],
        "serving": [
          "Tarjoa injeran kanssa."
        ],
        "commonMistakes": [
          "Älä kaada kaikkia jauhoja pataan kerralla."
        ]
      }
    },
    "is": {
      "summary": "Rjómakenndur pottréttur úr kjúklingabaunamjöli eða öðru belgjurtamjöli.",
      "body": {
        "overview": "Mélið er soðið með lauk, hvítlauk og kryddi í slétta sósu.",
        "history": "Shiro er algengur eþíópískur hversdagsréttur og má elda úr jurtaríkinu fyrir föstutímabil.",
        "flavor": "Mildilega hnetukennt, rjómakennt og kryddað.",
        "technique": "Þeytið mélinu smám saman út í vökvann til að forðast kekki.",
        "essentials": [
          "100 g shiro-mjöl eða kjúklingabaunamjöl",
          "1 laukur",
          "2 hvítlauksrif"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 35 mín.",
          "ingredients": [
            "100 g shiro-mjöl eða kjúklingabaunamjöl",
            "1 laukur",
            "2 hvítlauksrif",
            "1 tómatur",
            "2 msk olía",
            "berbere eftir smekk",
            "500 ml vatn"
          ],
          "steps": [
            "Steikið fínsaxaðan lauk og hvítlauk í olíu.",
            "Bætið tómötum og berbere við og sjóðið niður.",
            "Bætið vatni við og þeytið mélinu smám saman út í.",
            "Látið malla meðan hrært er þar til mélið er gegnsoðið og sósan slétt."
          ]
        },
        "variants": [
          "Tegabino shiro er þykkara afbrigði en bozena shiro inniheldur kjöt."
        ],
        "serving": [
          "Berið fram með injera."
        ],
        "commonMistakes": [
          "Hellið ekki öllu mélinu í pottinn í einu."
        ]
      }
    }
  },
  "tibs": {
    "nn": {
      "summary": "Steikte kjøtbitar med lauk, chili og aromatiske krydder.",
      "body": {
        "overview": "Storfe eller lam blir steikt i små bitar med grønsaker og krydra feitt.",
        "history": "Tibs er ein kjend etiopisk kjøtrett med mange tilberedingsmåtar.",
        "flavor": "Rista, saftig og krydra.",
        "technique": "Steik kjøtet i omgangar slik at panna held høg varme.",
        "essentials": [
          "600 g storfekjøt",
          "2 lauk",
          "2 kvitlauksfedd"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30 min",
          "ingredients": [
            "600 g storfekjøt",
            "2 lauk",
            "2 kvitlauksfedd",
            "1 grøn chili",
            "2 ss olje eller niter kibbeh",
            "rosmarin",
            "salt"
          ],
          "steps": [
            "Skjer kjøtet i jamne bitar og tørk overflata.",
            "Steik kjøtet i små omgangar til ønskt trygg gjennomsteiking.",
            "Fres lauk, kvitlauk, chili og rosmarin.",
            "Vend kjøtet tilbake i panna og smak til."
          ]
        },
        "variants": [
          "Awaze tibs har ein krydra chilisaus, og tibs kan òg lagast av lam."
        ],
        "serving": [
          "Server med injera og grønsaker."
        ],
        "commonMistakes": [
          "Ikkje overfyll panna."
        ]
      }
    },
    "sv": {
      "summary": "Stekta köttbitar med lök, chili och aromatiska kryddor.",
      "body": {
        "overview": "Nöt- eller lammkött steks i små bitar med grönsaker och kryddat fett.",
        "history": "Tibs är en välkänd etiopisk kötträtt med många tillagningssätt.",
        "flavor": "Rostad, saftig och kryddig.",
        "technique": "Stek köttet i omgångar så att pannan håller hög värme.",
        "essentials": [
          "600 g nötkött",
          "2 lökar",
          "2 vitlöksklyftor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30 min",
          "ingredients": [
            "600 g nötkött",
            "2 lökar",
            "2 vitlöksklyftor",
            "1 grön chili",
            "2 msk olja eller niter kibbeh",
            "rosmarin",
            "salt"
          ],
          "steps": [
            "Skär köttet i jämna bitar och torka ytan.",
            "Stek köttet i små omgångar till önskad säker stekgrad.",
            "Fräs lök, vitlök, chili och rosmarin.",
            "Lägg tillbaka köttet i pannan och smaka av."
          ]
        },
        "variants": [
          "Awaze tibs har en kryddig chilisås, och tibs kan även tillagas av lamm."
        ],
        "serving": [
          "Servera med injera och grönsaker."
        ],
        "commonMistakes": [
          "Överfyll inte pannan."
        ]
      }
    },
    "da": {
      "summary": "Stegte kødstykker med løg, chili og aromatiske krydderier.",
      "body": {
        "overview": "Okse- eller lammekød steges i små stykker med grøntsager og krydret fedtstof.",
        "history": "Tibs er en kendt etiopisk kødret med mange tilberedningsmåder.",
        "flavor": "Ristet, saftig og krydret.",
        "technique": "Steg kødet ad flere omgange, så panden holder en høj temperatur.",
        "essentials": [
          "600 g oksekød",
          "2 løg",
          "2 fed hvidløg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30 min",
          "ingredients": [
            "600 g oksekød",
            "2 løg",
            "2 fed hvidløg",
            "1 grøn chili",
            "2 spsk olie eller niter kibbeh",
            "rosmarin",
            "salt"
          ],
          "steps": [
            "Skær kødet i ensartede stykker, og tør overfladen.",
            "Steg kødet i små omgange til den ønskede sikre gennemstegning.",
            "Svits løg, hvidløg, chili og rosmarin.",
            "Vend kødet tilbage på panden, og smag til."
          ]
        },
        "variants": [
          "Awaze tibs har en krydret chilisauce, og tibs kan også laves af lam."
        ],
        "serving": [
          "Servér med injera og grøntsager."
        ],
        "commonMistakes": [
          "Overfyld ikke panden."
        ]
      }
    },
    "fi": {
      "summary": "Paistettuja lihapaloja sipulin, chilin ja aromaattisten mausteiden kanssa.",
      "body": {
        "overview": "Naudan- tai lampaanliha paistetaan pieninä paloina kasvisten ja maustetun rasvan kanssa.",
        "history": "Tibs on tunnettu etiopialainen liharuoka, jolla on monia valmistustapoja.",
        "flavor": "Paahteinen, mehukas ja mausteinen.",
        "technique": "Paista liha erissä, jotta pannu pysyy kuumana.",
        "essentials": [
          "600 g naudanlihaa",
          "2 sipulia",
          "2 valkosipulinkynttä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30 min",
          "ingredients": [
            "600 g naudanlihaa",
            "2 sipulia",
            "2 valkosipulinkynttä",
            "1 vihreä chili",
            "2 rkl öljyä tai niter kibbehiä",
            "rosmariinia",
            "suolaa"
          ],
          "steps": [
            "Leikkaa liha tasakokoisiksi paloiksi ja kuivaa pinta.",
            "Paista liha pienissä erissä haluttuun turvalliseen kypsyysasteeseen.",
            "Kuullota sipuli, valkosipuli, chili ja rosmariini.",
            "Palauta liha pannulle ja mausta."
          ]
        },
        "variants": [
          "Awaze tibsissä on mausteinen chilikastike, ja tibsin voi valmistaa myös lampaanlihasta."
        ],
        "serving": [
          "Tarjoa injeran ja kasvisten kanssa."
        ],
        "commonMistakes": [
          "Älä täytä pannua liikaa."
        ]
      }
    },
    "is": {
      "summary": "Steiktir kjötbitar með lauk, chili og ilmandi kryddi.",
      "body": {
        "overview": "Nauta- eða lambakjöt er steikt í litlum bitum með grænmeti og kryddaðri fitu.",
        "history": "Tibs er þekktur eþíópískur kjötréttur með mörgum eldunaraðferðum.",
        "flavor": "Ristað, safaríkt og kryddað.",
        "technique": "Steikið kjötið í skömmtum svo pannan haldist heit.",
        "essentials": [
          "600 g nautakjöt",
          "2 laukar",
          "2 hvítlauksrif"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30 mín.",
          "ingredients": [
            "600 g nautakjöt",
            "2 laukar",
            "2 hvítlauksrif",
            "1 grænt chili",
            "2 msk olía eða niter kibbeh",
            "rósmarín",
            "salt"
          ],
          "steps": [
            "Skerið kjötið í jafnstóra bita og þerrið yfirborðið.",
            "Steikið kjötið í litlum skömmtum þar til það hefur náð öruggri eldunargráðu að eigin vali.",
            "Steikið lauk, hvítlauk, chili og rósmarín.",
            "Setjið kjötið aftur á pönnuna og smakkið til."
          ]
        },
        "variants": [
          "Awaze tibs er með kryddaðri chili-sósu og einnig má elda tibs úr lambakjöti."
        ],
        "serving": [
          "Berið fram með injera og grænmeti."
        ],
        "commonMistakes": [
          "Yfirfyllið ekki pönnuna."
        ]
      }
    }
  },
  "kitfo": {
    "nn": {
      "summary": "Finhakka storfekjøt med krydra smør og mitmita.",
      "body": {
        "overview": "Tradisjonell kitfo kan serverast rå eller lett varmebehandla. Heimeoppskrifta brukar gjennomsteikt kjøt.",
        "history": "Kitfo er særleg knytt til matkulturen til guragefolket i Etiopia.",
        "flavor": "Fyldig, smørprega og sterk.",
        "technique": "Bruk fersk kjøtdeig og steik til minst 71 °C i heile massen.",
        "essentials": [
          "500 g storfekjøtdeig",
          "3 ss niter kibbeh eller smør",
          "mitmita etter smak"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 20 min",
          "ingredients": [
            "500 g storfekjøtdeig",
            "3 ss niter kibbeh eller smør",
            "mitmita etter smak",
            "salt"
          ],
          "steps": [
            "Smelt smøret varsamt.",
            "Tilset mitmita og kjøtdeig.",
            "Steik under omrøring til kjøtet er gjennomsteikt.",
            "Smak til og server varmt."
          ]
        },
        "variants": [
          "Leb leb er ein lett varmebehandla variant. Rå og utilstrekkeleg varmebehandla kjøtdeig kan føre til sjukdom."
        ],
        "serving": [
          "Server med injera, ayib og grøne bladgrønsaker."
        ],
        "commonMistakes": [
          "Ikkje gå ut frå at krydder eller varmt smør gjer rå kjøtdeig trygg."
        ]
      }
    },
    "sv": {
      "summary": "Finhackat nötkött med kryddat smör och mitmita.",
      "body": {
        "overview": "Traditionell kitfo kan serveras rå eller lätt värmebehandlad. Hemmareceptet använder genomstekt kött.",
        "history": "Kitfo förknippas särskilt med guragefolkets matkultur i Etiopien.",
        "flavor": "Fyllig, smörig och stark.",
        "technique": "Använd färsk köttfärs och stek till minst 71 °C i hela färsen.",
        "essentials": [
          "500 g nötfärs",
          "3 msk niter kibbeh eller smör",
          "mitmita efter smak"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 20 min",
          "ingredients": [
            "500 g nötfärs",
            "3 msk niter kibbeh eller smör",
            "mitmita efter smak",
            "salt"
          ],
          "steps": [
            "Smält smöret försiktigt.",
            "Tillsätt mitmita och köttfärs.",
            "Stek under omrörning tills köttet är genomstekt.",
            "Smaka av och servera varmt."
          ]
        },
        "variants": [
          "Leb leb är en lätt värmebehandlad variant. Rå och otillräckligt upphettad köttfärs kan medföra risk för sjukdom."
        ],
        "serving": [
          "Servera med injera, ayib och gröna bladgrönsaker."
        ],
        "commonMistakes": [
          "Utgå inte från att kryddor eller varmt smör gör rå köttfärs säker."
        ]
      }
    },
    "da": {
      "summary": "Finthakket oksekød med krydret smør og mitmita.",
      "body": {
        "overview": "Traditionel kitfo kan serveres rå eller let varmebehandlet. Hjemmeopskriften bruger gennemstegt kød.",
        "history": "Kitfo forbindes især med guragefolkets madkultur i Etiopien.",
        "flavor": "Fyldig, præget af smør og stærk.",
        "technique": "Brug frisk hakket kød, og steg til mindst 71 °C i hele massen.",
        "essentials": [
          "500 g hakket oksekød",
          "3 spsk niter kibbeh eller smør",
          "mitmita efter smag"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 20 min",
          "ingredients": [
            "500 g hakket oksekød",
            "3 spsk niter kibbeh eller smør",
            "mitmita efter smag",
            "salt"
          ],
          "steps": [
            "Smelt smørret forsigtigt.",
            "Tilsæt mitmita og hakket kød.",
            "Steg under omrøring, til kødet er gennemstegt.",
            "Smag til, og servér varmt."
          ]
        },
        "variants": [
          "Leb leb er en let varmebehandlet variant. Råt og utilstrækkeligt varmebehandlet hakket kød kan medføre sygdomsrisiko."
        ],
        "serving": [
          "Servér med injera, ayib og grønne bladgrøntsager."
        ],
        "commonMistakes": [
          "Antag ikke, at krydderier eller varmt smør gør råt hakket kød sikkert."
        ]
      }
    },
    "fi": {
      "summary": "Hienonnettua naudanlihaa mausteisen voin ja mitmitan kanssa.",
      "body": {
        "overview": "Perinteinen kitfo voidaan tarjota raakana tai kevyesti kuumennettuna. Kotireseptissä käytetään läpikypsää lihaa.",
        "history": "Kitfo yhdistetään erityisesti Etiopian gurage-kansan ruokakulttuuriin.",
        "flavor": "Täyteläinen, voinen ja tulinen.",
        "technique": "Käytä tuoretta jauhelihaa ja kypsennä koko massa vähintään 71 °C:seen.",
        "essentials": [
          "500 g naudan jauhelihaa",
          "3 rkl niter kibbehiä tai voita",
          "mitmitaa maun mukaan"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 20 min",
          "ingredients": [
            "500 g naudan jauhelihaa",
            "3 rkl niter kibbehiä tai voita",
            "mitmitaa maun mukaan",
            "suolaa"
          ],
          "steps": [
            "Sulata voi varovasti.",
            "Lisää mitmita ja jauheliha.",
            "Paista sekoittaen, kunnes liha on läpikypsää.",
            "Mausta ja tarjoa lämpimänä."
          ]
        },
        "variants": [
          "Leb leb on kevyesti kuumennettu muunnelma. Raakaan ja riittämättömästi kypsennettyyn jauhelihaan voi liittyä sairastumisriski."
        ],
        "serving": [
          "Tarjoa injeran, ayibin ja vihreiden lehtivihannesten kanssa."
        ],
        "commonMistakes": [
          "Älä oleta, että mausteet tai kuuma voi tekevät raa'asta jauhelihasta turvallista."
        ]
      }
    },
    "is": {
      "summary": "Fínsaxað nautakjöt með krydduðu smjöri og mitmita.",
      "body": {
        "overview": "Hefðbundið kitfo má bera fram hrátt eða lítillega hitað. Heimauppskriftin notar gegnsteikt kjöt.",
        "history": "Kitfo tengist einkum matarmenningu gurage-fólksins í Eþíópíu.",
        "flavor": "Bragðmikið, með smjörbragði og sterkt.",
        "technique": "Notið ferskt hakk og steikið þar til allur massinn hefur náð að minnsta kosti 71 °C.",
        "essentials": [
          "500 g nautahakk",
          "3 msk niter kibbeh eða smjör",
          "mitmita eftir smekk"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 20 mín.",
          "ingredients": [
            "500 g nautahakk",
            "3 msk niter kibbeh eða smjör",
            "mitmita eftir smekk",
            "salt"
          ],
          "steps": [
            "Bræðið smjörið varlega.",
            "Bætið mitmita og hakki við.",
            "Steikið meðan hrært er þar til kjötið er gegnsteikt.",
            "Smakkið til og berið fram heitt."
          ]
        },
        "variants": [
          "Leb leb er afbrigði sem er lítillega hitað. Hrátt eða ófullnægjandi eldað hakk getur valdið veikindum."
        ],
        "serving": [
          "Berið fram með injera, ayib og grænu blaðgrænmeti."
        ],
        "commonMistakes": [
          "Gerið ekki ráð fyrir að krydd eða heitt smjör geri hrátt hakk öruggt."
        ]
      }
    }
  },
  "zigni": {
    "nn": {
      "summary": "Sterk eritreisk kjøtgryte med berbere, lauk og tomat.",
      "body": {
        "overview": "Kjøt trekkjer lenge i ein tjukk og aromatisk raud saus.",
        "history": "Zigni er ein kjend eritreisk gryterett som gjerne blir servert med injera.",
        "flavor": "Djup, sterk og fyldig.",
        "technique": "Lat lauken koke inn før kjøt og væske blir tilsett.",
        "essentials": [
          "700 g storfekjøt til gryte",
          "3 lauk",
          "3 kvitlauksfedd"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 2 timar",
          "ingredients": [
            "700 g storfekjøt til gryte",
            "3 lauk",
            "3 kvitlauksfedd",
            "2 ss berbere, eller etter smak",
            "400 g tomatar",
            "300 ml vatn",
            "3 ss olje"
          ],
          "steps": [
            "Finhakk lauken og lat han mjukne i olje.",
            "Tilset kvitlauk, berbere og tomat og lat koke inn.",
            "Tilset kjøt og vatn og lat trekkje under lok til kjøtet er mørt.",
            "Kok inn sausen etter behov og smak til med salt."
          ]
        },
        "variants": [
          "Det finst variantar med andre typar kjøt."
        ],
        "serving": [
          "Server med injera."
        ],
        "commonMistakes": [
          "Unngå å svi kryddera før væska blir tilsett."
        ]
      }
    },
    "sv": {
      "summary": "Stark eritreansk köttgryta med berbere, lök och tomat.",
      "body": {
        "overview": "Kött får sjuda länge i en tjock och aromatisk röd sås.",
        "history": "Zigni är en välkänd eritreansk gryträtt som gärna serveras med injera.",
        "flavor": "Djup, stark och fyllig.",
        "technique": "Låt löken koka ihop innan kött och vätska tillsätts.",
        "essentials": [
          "700 g nötkött till gryta",
          "3 lökar",
          "3 vitlöksklyftor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 2 timmar",
          "ingredients": [
            "700 g nötkött till gryta",
            "3 lökar",
            "3 vitlöksklyftor",
            "2 msk berbere, eller efter smak",
            "400 g tomater",
            "300 ml vatten",
            "3 msk olja"
          ],
          "steps": [
            "Finhacka löken och låt den mjukna i olja.",
            "Tillsätt vitlök, berbere och tomat och låt koka ihop.",
            "Tillsätt kött och vatten och låt sjuda under lock tills köttet är mört.",
            "Reducera såsen efter behov och smaka av med salt."
          ]
        },
        "variants": [
          "Varianter med andra sorters kött förekommer."
        ],
        "serving": [
          "Servera med injera."
        ],
        "commonMistakes": [
          "Undvik att bränna kryddorna innan vätskan tillsätts."
        ]
      }
    },
    "da": {
      "summary": "Stærk eritreisk kødgryde med berbere, løg og tomat.",
      "body": {
        "overview": "Kødet simrer længe i en tyk og aromatisk rød sauce.",
        "history": "Zigni er en kendt eritreisk gryderet, som gerne serveres med injera.",
        "flavor": "Dyb, stærk og fyldig.",
        "technique": "Lad løgene koge ind, før kød og væske tilsættes.",
        "essentials": [
          "700 g oksekød til gryderet",
          "3 løg",
          "3 fed hvidløg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 2 timer",
          "ingredients": [
            "700 g oksekød til gryderet",
            "3 løg",
            "3 fed hvidløg",
            "2 spsk berbere, eller efter smag",
            "400 g tomater",
            "300 ml vand",
            "3 spsk olie"
          ],
          "steps": [
            "Hak løgene fint, og lad dem blive bløde i olie.",
            "Tilsæt hvidløg, berbere og tomat, og lad koge ind.",
            "Tilsæt kød og vand, og lad simre under låg, til kødet er mørt.",
            "Kog saucen ind efter behov, og smag til med salt."
          ]
        },
        "variants": [
          "Der findes varianter med andre typer kød."
        ],
        "serving": [
          "Servér med injera."
        ],
        "commonMistakes": [
          "Undgå at brænde krydderierne på, før væsken tilsættes."
        ]
      }
    },
    "fi": {
      "summary": "Tulinen eritrealainen lihapata, jossa on berbereä, sipulia ja tomaattia.",
      "body": {
        "overview": "Lihaa haudutetaan pitkään paksussa ja aromaattisessa punaisessa kastikkeessa.",
        "history": "Zigni on tunnettu eritrealainen pataruoka, jota tarjotaan mielellään injeran kanssa.",
        "flavor": "Syvä, tulinen ja täyteläinen.",
        "technique": "Keitä sipuli kokoon ennen lihan ja nesteen lisäämistä.",
        "essentials": [
          "700 g haudutettavaa naudanlihaa",
          "3 sipulia",
          "3 valkosipulinkynttä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 2 tuntia",
          "ingredients": [
            "700 g haudutettavaa naudanlihaa",
            "3 sipulia",
            "3 valkosipulinkynttä",
            "2 rkl berbereä tai maun mukaan",
            "400 g tomaatteja",
            "300 ml vettä",
            "3 rkl öljyä"
          ],
          "steps": [
            "Hienonna sipulit ja pehmennä öljyssä.",
            "Lisää valkosipuli, berbere ja tomaatti ja keitä kokoon.",
            "Lisää liha ja vesi ja hauduta kannen alla, kunnes liha on mureaa.",
            "Keitä kastiketta tarvittaessa kokoon ja mausta suolalla."
          ]
        },
        "variants": [
          "On myös muunnelmia muista lihalajeista."
        ],
        "serving": [
          "Tarjoa injeran kanssa."
        ],
        "commonMistakes": [
          "Vältä mausteiden polttamista ennen nesteen lisäämistä."
        ]
      }
    },
    "is": {
      "summary": "Sterkur erítreískur kjötpottréttur með berbere, lauk og tómötum.",
      "body": {
        "overview": "Kjöt er látið malla lengi í þykkri og ilmandi rauðri sósu.",
        "history": "Zigni er þekktur erítreískur pottréttur sem gjarnan er borinn fram með injera.",
        "flavor": "Djúpt, sterkt og kraftmikið bragð.",
        "technique": "Látið laukinn sjóða niður áður en kjöti og vökva er bætt við.",
        "essentials": [
          "700 g nautakjöt í pottrétt",
          "3 laukar",
          "3 hvítlauksrif"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 2 klst.",
          "ingredients": [
            "700 g nautakjöt í pottrétt",
            "3 laukar",
            "3 hvítlauksrif",
            "2 msk berbere, eða eftir smekk",
            "400 g tómatar",
            "300 ml vatn",
            "3 msk olía"
          ],
          "steps": [
            "Fínsaxið laukinn og látið hann mýkjast í olíu.",
            "Bætið hvítlauk, berbere og tómötum við og látið sjóða niður.",
            "Bætið kjöti og vatni við og látið malla undir loki þar til kjötið er meyrt.",
            "Sjóðið sósuna niður eftir þörfum og smakkið til með salti."
          ]
        },
        "variants": [
          "Til eru afbrigði með öðrum kjöttegundum."
        ],
        "serving": [
          "Berið fram með injera."
        ],
        "commonMistakes": [
          "Forðist að brenna kryddið áður en vökvanum er bætt við."
        ]
      }
    }
  },
  "tajine": {
    "nn": {
      "summary": "Langsamt tilberedd marokkansk gryterett, kalla opp etter kokekaret med konisk lok.",
      "body": {
        "overview": "Kjøt eller grønsaker trekkjer med krydder under lok. Denne varianten brukar kylling, oliven og salta sitron.",
        "history": "Tajine er ein sentral marokkansk mattradisjon med mange lokale variantar.",
        "flavor": "Aromatisk, salt-syrleg og fyldig.",
        "technique": "Bruk ei gryte med tett lok og lat ingrediensane trekkje roleg.",
        "essentials": [
          "800 g kyllinglår",
          "2 lauk",
          "3 kvitlauksfedd"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 75 min",
          "ingredients": [
            "800 g kyllinglår",
            "2 lauk",
            "3 kvitlauksfedd",
            "1 ts ingefær",
            "1 ts gurkemeie",
            "100 g oliven",
            "½ salta sitron",
            "200 ml vatn",
            "olivenolje"
          ],
          "steps": [
            "Fres lauk og kvitlauk i olje.",
            "Tilset krydder, kylling og vatn.",
            "Lat trekkje under lok til kyllingen er gjennomsteikt og mør.",
            "Tilset oliven og salta sitron mot slutten."
          ]
        },
        "variants": [
          "Lam med svisker og grønsakstajine er andre variantar."
        ],
        "serving": [
          "Server med brød."
        ],
        "commonMistakes": [
          "Unngå hard koking og unødvendig mykje væske."
        ]
      }
    },
    "sv": {
      "summary": "Långsamt tillagad marockansk gryta, uppkallad efter kokkärlet med koniskt lock.",
      "body": {
        "overview": "Kött eller grönsaker får sjuda med kryddor under lock. Den här varianten använder kyckling, oliver och saltinlagd citron.",
        "history": "Tajine är en central marockansk mattradition med många lokala varianter.",
        "flavor": "Aromatisk, saltsyrlig och fyllig.",
        "technique": "Använd en gryta med tättslutande lock och låt ingredienserna sjuda försiktigt.",
        "essentials": [
          "800 g kycklinglår",
          "2 lökar",
          "3 vitlöksklyftor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 75 min",
          "ingredients": [
            "800 g kycklinglår",
            "2 lökar",
            "3 vitlöksklyftor",
            "1 tsk ingefära",
            "1 tsk gurkmeja",
            "100 g oliver",
            "½ saltinlagd citron",
            "200 ml vatten",
            "olivolja"
          ],
          "steps": [
            "Fräs lök och vitlök i olja.",
            "Tillsätt kryddor, kyckling och vatten.",
            "Låt sjuda under lock tills kycklingen är genomkokt och mör.",
            "Tillsätt oliver och saltinlagd citron mot slutet."
          ]
        },
        "variants": [
          "Lamm med katrinplommon och grönsakstajine är andra varianter."
        ],
        "serving": [
          "Servera med bröd."
        ],
        "commonMistakes": [
          "Undvik kraftig kokning och onödigt mycket vätska."
        ]
      }
    },
    "da": {
      "summary": "Langsomt tilberedt marokkansk gryderet, opkaldt efter kogekarret med konisk låg.",
      "body": {
        "overview": "Kød eller grøntsager simrer med krydderier under låg. Denne variant bruger kylling, oliven og saltet citron.",
        "history": "Tajine er en central marokkansk madtradition med mange lokale varianter.",
        "flavor": "Aromatisk, salt-syrlig og fyldig.",
        "technique": "Brug en gryde med tætsluttende låg, og lad ingredienserne simre roligt.",
        "essentials": [
          "800 g kyllingelår",
          "2 løg",
          "3 fed hvidløg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 75 min",
          "ingredients": [
            "800 g kyllingelår",
            "2 løg",
            "3 fed hvidløg",
            "1 tsk ingefær",
            "1 tsk gurkemeje",
            "100 g oliven",
            "½ saltet citron",
            "200 ml vand",
            "olivenolie"
          ],
          "steps": [
            "Svits løg og hvidløg i olie.",
            "Tilsæt krydderier, kylling og vand.",
            "Lad simre under låg, til kyllingen er gennemtilberedt og mør.",
            "Tilsæt oliven og saltet citron mod slutningen."
          ]
        },
        "variants": [
          "Lam med svesker og grøntsagstajine er andre varianter."
        ],
        "serving": [
          "Servér med brød."
        ],
        "commonMistakes": [
          "Undgå kraftig kogning og unødvendigt meget væske."
        ]
      }
    },
    "fi": {
      "summary": "Hitaasti kypsennetty marokkolainen pataruoka, joka on nimetty kartiomaisella kannella varustetun kypsennysastian mukaan.",
      "body": {
        "overview": "Lihaa tai kasviksia haudutetaan mausteiden kanssa kannen alla. Tässä muunnelmassa käytetään kanaa, oliiveja ja suolasäilöttyä sitruunaa.",
        "history": "Tajine on keskeinen marokkolainen ruokaperinne, jolla on monia paikallisia muunnelmia.",
        "flavor": "Aromaattinen, suolaisen hapan ja täyteläinen.",
        "technique": "Käytä tiiviskantista pataa ja hauduta ainekset rauhallisesti.",
        "essentials": [
          "800 g kanan reisiä",
          "2 sipulia",
          "3 valkosipulinkynttä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 75 min",
          "ingredients": [
            "800 g kanan reisiä",
            "2 sipulia",
            "3 valkosipulinkynttä",
            "1 tl inkivääriä",
            "1 tl kurkumaa",
            "100 g oliiveja",
            "½ suolasäilöttyä sitruunaa",
            "200 ml vettä",
            "oliiviöljyä"
          ],
          "steps": [
            "Kuullota sipuli ja valkosipuli öljyssä.",
            "Lisää mausteet, kana ja vesi.",
            "Hauduta kannen alla, kunnes kana on läpikypsää ja mureaa.",
            "Lisää oliivit ja suolasäilötty sitruuna loppuvaiheessa."
          ]
        },
        "variants": [
          "Lammas ja kuivatut luumut sekä kasvistajine ovat muita muunnelmia."
        ],
        "serving": [
          "Tarjoa leivän kanssa."
        ],
        "commonMistakes": [
          "Vältä voimakasta kiehumista ja tarpeettoman runsasta nestettä."
        ]
      }
    },
    "is": {
      "summary": "Hægeldaður marokkóskur pottréttur, nefndur eftir eldunarílátinu með keilulaga loki.",
      "body": {
        "overview": "Kjöt eða grænmeti er látið malla með kryddi undir loki. Í þessu afbrigði er notaður kjúklingur, ólífur og söltuð sítróna.",
        "history": "Tajine er mikilvæg marokkósk matarhefð með mörgum staðbundnum afbrigðum.",
        "flavor": "Ilmandi, saltsúrt og bragðmikið.",
        "technique": "Notið pott með þéttu loki og látið hráefnin malla rólega.",
        "essentials": [
          "800 g kjúklingalæri",
          "2 laukar",
          "3 hvítlauksrif"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 75 mín.",
          "ingredients": [
            "800 g kjúklingalæri",
            "2 laukar",
            "3 hvítlauksrif",
            "1 tsk engifer",
            "1 tsk túrmerik",
            "100 g ólífur",
            "½ söltuð sítróna",
            "200 ml vatn",
            "ólífuolía"
          ],
          "steps": [
            "Steikið lauk og hvítlauk í olíu.",
            "Bætið kryddi, kjúklingi og vatni við.",
            "Látið malla undir loki þar til kjúklingurinn er gegnsoðinn og meyr.",
            "Bætið ólífum og saltaðri sítrónu við undir lokin."
          ]
        },
        "variants": [
          "Lambakjöt með sveskjum og grænmetistajine eru önnur afbrigði."
        ],
        "serving": [
          "Berið fram með brauði."
        ],
        "commonMistakes": [
          "Forðist kröftuga suðu og óþarflega mikinn vökva."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
