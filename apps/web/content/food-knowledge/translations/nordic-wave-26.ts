import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave26 = {
  "brigadeiro": {
    "nn": {
      "summary": "Små brasilianske sjokoladekuler av søta kondensert mjølk, kakao og smør.",
      "body": {
        "overview": "Massen blir kokt inn, avkjølt, rulla til kuler og ofte dekt med sjokoladestrø.",
        "history": "Brigadeiro er ein velkjend del av brasilianske fødselsdagar og andre feiringar.",
        "flavor": "Søt, mjuk, seig og sjokoladeprega.",
        "technique": "Rør kontinuerleg på låg til middels varme til massen slepper botnen.",
        "essentials": [
          "1 boks søta kondensert mjølk (ca. 395 g)",
          "2 ss usøta kakao",
          "1 ss smør"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 20 kuler",
          "time": "ca. 25 min + avkjøling",
          "ingredients": [
            "1 boks søta kondensert mjølk (ca. 395 g)",
            "2 ss usøta kakao",
            "1 ss smør",
            "sjokoladestrø"
          ],
          "steps": [
            "Bland kondensert mjølk, kakao og smør i ein tjukkbotna kjele.",
            "Varm varsamt under konstant omrøring til massen tjuknar og botnen blir synleg når du dreg sleiva gjennom.",
            "Hell over på ein smurd tallerken og avkjøl.",
            "Rull små kuler med smurde hender og vend i sjokoladestrø."
          ]
        },
        "variants": [
          "Brigadeiro de colher blir servert mjukare med skei."
        ],
        "serving": [
          "Server i små papirformer."
        ],
        "commonMistakes": [
          "Ikkje bruk usøta evaporert mjølk i staden for søta kondensert mjølk."
        ]
      }
    },
    "sv": {
      "summary": "Små brasilianska chokladkulor av sötad kondenserad mjölk, kakao och smör.",
      "body": {
        "overview": "Massan kokas ihop, får svalna, rullas till kulor och täcks ofta med chokladströssel.",
        "history": "Brigadeiro är ett välkänt inslag på brasilianska födelsedagar och andra firanden.",
        "flavor": "Söt, mjuk, seg och chokladig.",
        "technique": "Rör hela tiden på låg till medelhög värme tills massan släpper botten.",
        "essentials": [
          "1 burk sötad kondenserad mjölk (ca 395 g)",
          "2 msk osötad kakao",
          "1 msk smör"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 20 kulor",
          "time": "ca 25 min + avsvalning",
          "ingredients": [
            "1 burk sötad kondenserad mjölk (ca 395 g)",
            "2 msk osötad kakao",
            "1 msk smör",
            "chokladströssel"
          ],
          "steps": [
            "Blanda kondenserad mjölk, kakao och smör i en tjockbottnad kastrull.",
            "Värm försiktigt under ständig omrörning tills massan tjocknar och botten syns när du drar sleven genom den.",
            "Häll upp på en smord tallrik och låt svalna.",
            "Rulla små kulor med smorda händer och vänd i chokladströssel."
          ]
        },
        "variants": [
          "Brigadeiro de colher serveras mjukare med sked."
        ],
        "serving": [
          "Servera i små pappersformar."
        ],
        "commonMistakes": [
          "Använd inte osötad evaporated milk i stället för sötad kondenserad mjölk."
        ]
      }
    },
    "da": {
      "summary": "Små brasilianske chokoladekugler af sødet kondenseret mælk, kakao og smør.",
      "body": {
        "overview": "Massen koges ind, afkøles, rulles til kugler og dækkes ofte med chokoladekrymmel.",
        "history": "Brigadeiro er en velkendt del af brasilianske fødselsdage og andre fejringer.",
        "flavor": "Sød, blød, sej og med chokoladesmag.",
        "technique": "Rør konstant ved lav til middel varme, til massen slipper bunden.",
        "essentials": [
          "1 dåse sødet kondenseret mælk (ca. 395 g)",
          "2 spsk usødet kakao",
          "1 spsk smør"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 20 kugler",
          "time": "ca. 25 min + afkøling",
          "ingredients": [
            "1 dåse sødet kondenseret mælk (ca. 395 g)",
            "2 spsk usødet kakao",
            "1 spsk smør",
            "chokoladekrymmel"
          ],
          "steps": [
            "Bland kondenseret mælk, kakao og smør i en tykbundet gryde.",
            "Varm forsigtigt under konstant omrøring, til massen tykner, og bunden bliver synlig, når grydeskeen trækkes igennem.",
            "Hæld på en smurt tallerken, og afkøl.",
            "Rul små kugler med smurte hænder, og vend i chokoladekrymmel."
          ]
        },
        "variants": [
          "Brigadeiro de colher serveres blødere med ske."
        ],
        "serving": [
          "Servér i små papirforme."
        ],
        "commonMistakes": [
          "Brug ikke usødet inddampet mælk i stedet for sødet kondenseret mælk."
        ]
      }
    },
    "fi": {
      "summary": "Pieniä brasilialaisia suklaapalloja makeutetusta kondensoidusta maidosta, kaakaosta ja voista.",
      "body": {
        "overview": "Massa keitetään kokoon, jäähdytetään, pyöritellään palloiksi ja peitetään usein suklaaströsseleillä.",
        "history": "Brigadeiro on tunnettu osa brasilialaisia syntymäpäiviä ja muita juhlia.",
        "flavor": "Makea, pehmeä, sitkeä ja suklainen.",
        "technique": "Sekoita jatkuvasti miedolla tai keskilämmöllä, kunnes massa irtoaa pohjasta.",
        "essentials": [
          "1 tölkki makeutettua kondensoitua maitoa (noin 395 g)",
          "2 rkl makeuttamatonta kaakaojauhetta",
          "1 rkl voita"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 20 palloa",
          "time": "noin 25 min + jäähdytys",
          "ingredients": [
            "1 tölkki makeutettua kondensoitua maitoa (noin 395 g)",
            "2 rkl makeuttamatonta kaakaojauhetta",
            "1 rkl voita",
            "suklaaströsseleitä"
          ],
          "steps": [
            "Sekoita kondensoitu maito, kaakao ja voi paksupohjaisessa kattilassa.",
            "Kuumenna varovasti jatkuvasti sekoittaen, kunnes massa paksuuntuu ja pohja näkyy, kun vedät lastan massan läpi.",
            "Kaada voidellulle lautaselle ja jäähdytä.",
            "Pyörittele pieniä palloja voidelluilla käsillä ja kierittele suklaaströsseleissä."
          ]
        },
        "variants": [
          "Brigadeiro de colher tarjotaan pehmeämpänä lusikalla."
        ],
        "serving": [
          "Tarjoa pienissä paperivuoissa."
        ],
        "commonMistakes": [
          "Älä korvaa makeutettua kondensoitua maitoa makeuttamattomalla maitotiivisteellä."
        ]
      }
    },
    "is": {
      "summary": "Litlar brasilískar súkkulaðikúlur úr sætri niðursoðinni mjólk, kakói og smjöri.",
      "body": {
        "overview": "Blandan er soðin niður, kæld, rúlluð í kúlur og oft hjúpuð súkkulaðiskrauti.",
        "history": "Brigadeiro er vel þekktur hluti brasilískra afmæla og annarra hátíðahalda.",
        "flavor": "Sætt, mjúkt, seigt og með súkkulaðibragði.",
        "technique": "Hrærið stöðugt við lágan til meðalhita þar til blandan losnar frá botninum.",
        "essentials": [
          "1 dós af sætri niðursoðinni mjólk (um 395 g)",
          "2 msk ósætt kakó",
          "1 msk smjör"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 20 kúlur",
          "time": "um 25 mín. + kæling",
          "ingredients": [
            "1 dós af sætri niðursoðinni mjólk (um 395 g)",
            "2 msk ósætt kakó",
            "1 msk smjör",
            "súkkulaðiskraut"
          ],
          "steps": [
            "Blandið niðursoðinni mjólk, kakói og smjöri í þykkbotna potti.",
            "Hitið varlega og hrærið stöðugt þar til blandan þykknar og botninn sést þegar sleif er dregin í gegnum hana.",
            "Hellið á smurðan disk og kælið.",
            "Mótið litlar kúlur með smurðum höndum og veltið upp úr súkkulaðiskrauti."
          ]
        },
        "variants": [
          "Brigadeiro de colher er borið fram mýkra með skeið."
        ],
        "serving": [
          "Berið fram í litlum pappírsformum."
        ],
        "commonMistakes": [
          "Notið ekki ósæta niðursoðna mjólk í stað sætrar niðursoðinnar mjólkur."
        ]
      }
    }
  },
  "bacalhau-a-bras": {
    "nn": {
      "summary": "Portugisisk klippfiskrett med tynne potetstrimlar, lauk og egg.",
      "body": {
        "overview": "Utvatna klippfisk blir delt i flak og blanda med steikt lauk, sprø poteter og egg.",
        "history": "Retten er særleg knytt til Lisboa og den omfattande portugisiske klippfisktradisjonen.",
        "flavor": "Salt, fyldig og kremete med mild lauksødme.",
        "technique": "Bruk ferdig utvatna klippfisk og lat egga stivne varsamt.",
        "essentials": [
          "400 g ferdig utvatna klippfisk",
          "300 g poteter",
          "1 stor lauk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min med utvatna fisk",
          "ingredients": [
            "400 g ferdig utvatna klippfisk",
            "300 g poteter",
            "1 stor lauk",
            "2 kvitlauksfedd",
            "5 egg",
            "olivenolje",
            "svarte oliven",
            "persille"
          ],
          "steps": [
            "Trekk fisken til gjennomkokt, fjern bein og skinn og del i flak.",
            "Skjer potetene i tynne strimlar og steik til sprø.",
            "Fres lauk og kvitlauk i olje og vend inn fisk og poteter.",
            "Tilset samanpiska egg og rør på låg varme til dei har stivna.",
            "Topp med persille og oliven."
          ]
        },
        "variants": [
          "Ferdig batata palha kan brukast for å spare tid."
        ],
        "serving": [
          "Server straks med grøn salat."
        ],
        "commonMistakes": [
          "Ikkje bruk klippfisk som framleis er for salt."
        ]
      }
    },
    "sv": {
      "summary": "Portugisisk klippfiskrätt med tunna potatisstrimlor, lök och ägg.",
      "body": {
        "overview": "Urblötad klippfisk delas i bitar och blandas med stekt lök, krispig potatis och ägg.",
        "history": "Rätten förknippas särskilt med Lissabon och den omfattande portugisiska klippfisktraditionen.",
        "flavor": "Salt, fyllig och krämig med mild löksötma.",
        "technique": "Använd färdig urblötad klippfisk och låt äggen stelna försiktigt.",
        "essentials": [
          "400 g färdig urblötad klippfisk",
          "300 g potatis",
          "1 stor lök"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min med urblötad fisk",
          "ingredients": [
            "400 g färdig urblötad klippfisk",
            "300 g potatis",
            "1 stor lök",
            "2 vitlöksklyftor",
            "5 ägg",
            "olivolja",
            "svarta oliver",
            "persilja"
          ],
          "steps": [
            "Sjud fisken tills den är genomkokt, ta bort ben och skinn och dela i bitar.",
            "Skär potatisen i tunna strimlor och stek tills den är krispig.",
            "Fräs lök och vitlök i olja och vänd ner fisk och potatis.",
            "Tillsätt uppvispade ägg och rör på låg värme tills de stelnat.",
            "Toppa med persilja och oliver."
          ]
        },
        "variants": [
          "Färdig batata palha kan användas för att spara tid."
        ],
        "serving": [
          "Servera genast med grönsallad."
        ],
        "commonMistakes": [
          "Använd inte klippfisk som fortfarande är för salt."
        ]
      }
    },
    "da": {
      "summary": "Portugisisk klipfiskeret med tynde kartoffelstrimler, løg og æg.",
      "body": {
        "overview": "Udblødt klipfisk deles i flager og blandes med stegt løg, sprøde kartofler og æg.",
        "history": "Retten forbindes især med Lissabon og den omfattende portugisiske klipfisketradition.",
        "flavor": "Salt, fyldig og cremet med mild løgsødme.",
        "technique": "Brug færdig udblødt klipfisk, og lad æggene sætte sig forsigtigt.",
        "essentials": [
          "400 g færdig udblødt klipfisk",
          "300 g kartofler",
          "1 stort løg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min med udblødt fisk",
          "ingredients": [
            "400 g færdig udblødt klipfisk",
            "300 g kartofler",
            "1 stort løg",
            "2 fed hvidløg",
            "5 æg",
            "olivenolie",
            "sorte oliven",
            "persille"
          ],
          "steps": [
            "Lad fisken simre, til den er gennemkogt, fjern ben og skind, og del i flager.",
            "Skær kartoflerne i tynde strimler, og steg dem sprøde.",
            "Svits løg og hvidløg i olie, og vend fisk og kartofler i.",
            "Tilsæt sammenpiskede æg, og rør ved lav varme, til de har sat sig.",
            "Top med persille og oliven."
          ]
        },
        "variants": [
          "Færdig batata palha kan bruges for at spare tid."
        ],
        "serving": [
          "Servér straks med grøn salat."
        ],
        "commonMistakes": [
          "Brug ikke klipfisk, der stadig er for salt."
        ]
      }
    },
    "fi": {
      "summary": "Portugalilainen suolaturskaruoka, jossa on ohuita perunasuikaleita, sipulia ja kananmunia.",
      "body": {
        "overview": "Liotettu suolattu kuivattu turska paloitellaan ja sekoitetaan paistettuun sipuliin, rapeisiin perunoihin ja kananmuniin.",
        "history": "Ruoka yhdistetään erityisesti Lissaboniin ja Portugalin laajaan suolaturskaperinteeseen.",
        "flavor": "Suolainen, täyteläinen ja kermainen, sipulin miedosti makeuttama.",
        "technique": "Käytä valmiiksi liotettua suolaturskaa ja anna munien hyytyä varovasti.",
        "essentials": [
          "400 g valmiiksi liotettua suolattua kuivattua turskaa",
          "300 g perunoita",
          "1 suuri sipuli"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min liotetulla kalalla",
          "ingredients": [
            "400 g valmiiksi liotettua suolattua kuivattua turskaa",
            "300 g perunoita",
            "1 suuri sipuli",
            "2 valkosipulinkynttä",
            "5 kananmunaa",
            "oliiviöljyä",
            "mustia oliiveja",
            "persiljaa"
          ],
          "steps": [
            "Hauduta kala läpikypsäksi, poista ruodot ja nahka ja jaa paloiksi.",
            "Leikkaa perunat ohuiksi suikaleiksi ja paista rapeiksi.",
            "Kuullota sipuli ja valkosipuli öljyssä ja kääntele kala ja perunat joukkoon.",
            "Lisää vatkatut kananmunat ja sekoita miedolla lämmöllä, kunnes ne hyytyvät.",
            "Viimeistele persiljalla ja oliiveilla."
          ]
        },
        "variants": [
          "Valmista batata palhaa voi käyttää ajan säästämiseksi."
        ],
        "serving": [
          "Tarjoa heti vihreän salaatin kanssa."
        ],
        "commonMistakes": [
          "Älä käytä suolaturskaa, joka on yhä liian suolaista."
        ]
      }
    },
    "is": {
      "summary": "Portúgalskur saltfiskréttur með þunnum kartöflustrimlum, lauk og eggjum.",
      "body": {
        "overview": "Útvatnaður saltfiskur er tekinn í flögur og blandað við steiktan lauk, stökkar kartöflur og egg.",
        "history": "Rétturinn tengist einkum Lissabon og hinni miklu portúgölsku saltfiskhefð.",
        "flavor": "Salt, bragðmikið og rjómakennt með mildri lauksætu.",
        "technique": "Notið tilbúinn útvatnaðan saltfisk og látið eggin stífna varlega.",
        "essentials": [
          "400 g tilbúinn útvatnaður saltfiskur",
          "300 g kartöflur",
          "1 stór laukur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín. með útvötnuðum fiski",
          "ingredients": [
            "400 g tilbúinn útvatnaður saltfiskur",
            "300 g kartöflur",
            "1 stór laukur",
            "2 hvítlauksrif",
            "5 egg",
            "ólífuolía",
            "svartar ólífur",
            "steinselja"
          ],
          "steps": [
            "Látið fiskinn malla þar til hann er gegnsoðinn, fjarlægið bein og roð og takið í flögur.",
            "Skerið kartöflurnar í þunna strimla og steikið þar til stökkar.",
            "Steikið lauk og hvítlauk í olíu og blandið fiski og kartöflum saman við.",
            "Bætið þeyttum eggjum við og hrærið við lágan hita þar til þau stífna.",
            "Setjið steinselju og ólífur ofan á."
          ]
        },
        "variants": [
          "Nota má tilbúna batata palha til að spara tíma."
        ],
        "serving": [
          "Berið strax fram með grænu salati."
        ],
        "commonMistakes": [
          "Notið ekki saltfisk sem enn er of saltur."
        ]
      }
    }
  },
  "francesinha": {
    "nn": {
      "summary": "Varmt portugisisk smørbrød med kjøt, smelta ost og fyldig saus.",
      "body": {
        "overview": "Brød blir fylt med steikt kjøt, skinke og pølse, dekt med ost og servert med varm saus.",
        "history": "Francesinha er særleg knytt til Porto og kafé- og restaurantkulturen i byen.",
        "flavor": "Kraftig, salt, fyldig og lett pikant.",
        "technique": "Lag kjøt og saus separat før smørbrødet blir gratinert.",
        "essentials": [
          "8 tjukke brødskiver",
          "4 tynne storfebiffar",
          "150 g kokt skinke"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 50 min",
          "ingredients": [
            "8 tjukke brødskiver",
            "4 tynne storfebiffar",
            "150 g kokt skinke",
            "200 g fersk pølse",
            "200 g ost i skiver",
            "300 ml kraft",
            "200 ml øl eller alkoholfritt øl",
            "150 g tomatpuré/passata",
            "chili etter smak"
          ],
          "steps": [
            "Kok kraft, øl og tomat til ein fyldig saus og smak til med chili.",
            "Steik biff og pølse til ferdige, pølsa heilt gjennomsteikt.",
            "Legg kjøt og skinke mellom brødskivene og dekk med ost.",
            "Gratiner ved 220 °C til osten smeltar og hell varm saus over."
          ]
        },
        "variants": [
          "Francesinha especial blir ofte servert med speilegg og pommes frites."
        ],
        "serving": [
          "Server varm med kniv og gaffel."
        ],
        "commonMistakes": [
          "Ikkje lag sausen så tynn at brødet går heilt i oppløysing."
        ]
      }
    },
    "sv": {
      "summary": "Varm portugisisk smörgås med kött, smält ost och fyllig sås.",
      "body": {
        "overview": "Bröd fylls med stekt kött, skinka och korv, täcks med ost och serveras med varm sås.",
        "history": "Francesinha förknippas särskilt med Porto och stadens kafé- och restaurangkultur.",
        "flavor": "Kraftig, salt, fyllig och lätt pikant.",
        "technique": "Tillaga kött och sås separat innan smörgåsen gratineras.",
        "essentials": [
          "8 tjocka brödskivor",
          "4 tunna nötköttsbiffar",
          "150 g kokt skinka"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 50 min",
          "ingredients": [
            "8 tjocka brödskivor",
            "4 tunna nötköttsbiffar",
            "150 g kokt skinka",
            "200 g färsk korv",
            "200 g skivad ost",
            "300 ml buljong",
            "200 ml öl eller alkoholfri öl",
            "150 g tomatpuré/passata",
            "chili efter smak"
          ],
          "steps": [
            "Koka buljong, öl och tomat till en fyllig sås och smaka av med chili.",
            "Stek biff och korv tills de är färdiga, korven helt genomstekt.",
            "Lägg kött och skinka mellan brödskivor och täck med ost.",
            "Gratinera vid 220 °C tills osten smälter och häll varm sås över."
          ]
        },
        "variants": [
          "Francesinha especial serveras ofta med stekt ägg och pommes frites."
        ],
        "serving": [
          "Servera varm med kniv och gaffel."
        ],
        "commonMistakes": [
          "Gör inte såsen så tunn att brödet löses upp helt."
        ]
      }
    },
    "da": {
      "summary": "Varm portugisisk sandwich med kød, smeltet ost og fyldig sauce.",
      "body": {
        "overview": "Brød fyldes med stegt kød, skinke og pølse, dækkes med ost og serveres med varm sauce.",
        "history": "Francesinha forbindes især med Porto og byens café- og restaurantkultur.",
        "flavor": "Kraftig, salt, fyldig og let pikant.",
        "technique": "Tilbered kød og sauce separat, før sandwichen gratineres.",
        "essentials": [
          "8 tykke brødskiver",
          "4 tynde oksebøffer",
          "150 g kogt skinke"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 50 min",
          "ingredients": [
            "8 tykke brødskiver",
            "4 tynde oksebøffer",
            "150 g kogt skinke",
            "200 g frisk pølse",
            "200 g ost i skiver",
            "300 ml fond",
            "200 ml øl eller alkoholfri øl",
            "150 g tomatpuré/passata",
            "chili efter smag"
          ],
          "steps": [
            "Kog fond, øl og tomat til en fyldig sauce, og smag til med chili.",
            "Steg bøf og pølse færdige, pølsen helt gennemstegt.",
            "Læg kød og skinke mellem brødskiverne, og dæk med ost.",
            "Gratinér ved 220 °C, til osten smelter, og hæld varm sauce over."
          ]
        },
        "variants": [
          "Francesinha especial serveres ofte med spejlæg og pommes frites."
        ],
        "serving": [
          "Servér varm med kniv og gaffel."
        ],
        "commonMistakes": [
          "Gør ikke saucen så tynd, at brødet opløses helt."
        ]
      }
    },
    "fi": {
      "summary": "Lämmin portugalilainen voileipä, jossa on lihaa, sulanutta juustoa ja täyteläistä kastiketta.",
      "body": {
        "overview": "Leipä täytetään paistetulla lihalla, kinkulla ja makkaralla, peitetään juustolla ja tarjotaan kuuman kastikkeen kanssa.",
        "history": "Francesinha yhdistetään erityisesti Portoon ja kaupungin kahvila- ja ravintolakulttuuriin.",
        "flavor": "Voimakas, suolainen, täyteläinen ja hieman tulinen.",
        "technique": "Valmista liha ja kastike erikseen ennen voileivän gratinointia.",
        "essentials": [
          "8 paksua leipäviipaletta",
          "4 ohutta naudanpihviä",
          "150 g keittokinkkua"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 50 min",
          "ingredients": [
            "8 paksua leipäviipaletta",
            "4 ohutta naudanpihviä",
            "150 g keittokinkkua",
            "200 g raakamakkaraa",
            "200 g viipaloitua juustoa",
            "300 ml lientä",
            "200 ml olutta tai alkoholitonta olutta",
            "150 g tomaattipyreetä/passataa",
            "chiliä maun mukaan"
          ],
          "steps": [
            "Keitä liemi, olut ja tomaatti täyteläiseksi kastikkeeksi ja mausta chilillä.",
            "Paista pihvit ja makkara kypsiksi, makkara täysin läpikypsäksi.",
            "Laita liha ja kinkku leipäviipaleiden väliin ja peitä juustolla.",
            "Gratinoi 220 °C:ssa, kunnes juusto sulaa, ja kaada kuuma kastike päälle."
          ]
        },
        "variants": [
          "Francesinha especial tarjotaan usein paistetun kananmunan ja ranskalaisten perunoiden kanssa."
        ],
        "serving": [
          "Tarjoa lämpimänä veitsen ja haarukan kanssa."
        ],
        "commonMistakes": [
          "Älä tee kastikkeesta niin ohutta, että leipä hajoaa kokonaan."
        ]
      }
    },
    "is": {
      "summary": "Heit portúgölsk samloka með kjöti, bráðnum osti og bragðmikilli sósu.",
      "body": {
        "overview": "Brauð er fyllt með steiktu kjöti, skinku og pylsu, þakið osti og borið fram með heitri sósu.",
        "history": "Francesinha tengist einkum Porto og kaffihúsa- og veitingahúsamenningu borgarinnar.",
        "flavor": "Kraftmikið, salt, bragðmikið og örlítið sterkt.",
        "technique": "Eldið kjötið og sósuna sér áður en samlokan er gratíneruð.",
        "essentials": [
          "8 þykkar brauðsneiðar",
          "4 þunnar nautasteikur",
          "150 g soðin skinka"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 50 mín.",
          "ingredients": [
            "8 þykkar brauðsneiðar",
            "4 þunnar nautasteikur",
            "150 g soðin skinka",
            "200 g fersk pylsa",
            "200 g ostur í sneiðum",
            "300 ml soð",
            "200 ml bjór eða óáfengur bjór",
            "150 g tómatmauk/passata",
            "chili eftir smekk"
          ],
          "steps": [
            "Sjóðið soð, bjór og tómata í bragðmikla sósu og smakkið til með chili.",
            "Steikið nautasteikurnar og pylsuna þar til tilbúið, pylsuna alveg í gegn.",
            "Setjið kjöt og skinku á milli brauðsneiða og hyljið með osti.",
            "Gratínerið við 220 °C þar til osturinn bráðnar og hellið heitri sósu yfir."
          ]
        },
        "variants": [
          "Francesinha especial er oft borin fram með steiktu eggi og frönskum kartöflum."
        ],
        "serving": [
          "Berið fram heitt með hníf og gaffli."
        ],
        "commonMistakes": [
          "Gerið sósuna ekki svo þunna að brauðið leysist alveg upp."
        ]
      }
    }
  },
  "caldo-verde": {
    "nn": {
      "summary": "Portugisisk suppe med potet, finsnitta bladkål og ofte chouriço.",
      "body": {
        "overview": "Potet og lauk blir kokte og mosa til ein glatt base før grøne kålstrimlar blir tilsette.",
        "history": "Caldo verde har røter i Nord-Portugal og blir servert i heile landet, òg ved folkefestar.",
        "flavor": "Mild, fyldig og grøn med røykt pølse som kontrast.",
        "technique": "Skjer kålen svært fint og tilset han etter at potetbasen er mosa.",
        "essentials": [
          "600 g poteter",
          "1 lauk",
          "2 kvitlauksfedd"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 40 min",
          "ingredients": [
            "600 g poteter",
            "1 lauk",
            "2 kvitlauksfedd",
            "1,2 l vatn eller kraft",
            "200 g bladkål",
            "150 g chouriço",
            "olivenolje"
          ],
          "steps": [
            "Kok potet, lauk og kvitlauk i vatn til møre.",
            "Mos suppa glatt og tilset olivenolje.",
            "Tilset finsnitta kål og lat småkoke til mør.",
            "Varm pølseskivene i suppa til gjennomvarme, eller gjennomsteik fersk pølse separat."
          ]
        },
        "variants": [
          "Ein plantebasert variant kan lagast utan pølse."
        ],
        "serving": [
          "Server med brød og litt olivenolje."
        ],
        "commonMistakes": [
          "Ikkje mos kålen saman med potetene."
        ]
      }
    },
    "sv": {
      "summary": "Portugisisk soppa med potatis, finstrimlad bladkål och ofta chouriço.",
      "body": {
        "overview": "Potatis och lök kokas och mixas till en slät bas innan gröna kålstrimlor tillsätts.",
        "history": "Caldo verde har rötter i norra Portugal och serveras i hela landet, även vid folkfester.",
        "flavor": "Mild, fyllig och grön med rökt korv som kontrast.",
        "technique": "Strimla kålen mycket fint och tillsätt den när potatisbasen har mixats.",
        "essentials": [
          "600 g potatis",
          "1 lök",
          "2 vitlöksklyftor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 40 min",
          "ingredients": [
            "600 g potatis",
            "1 lök",
            "2 vitlöksklyftor",
            "1,2 l vatten eller buljong",
            "200 g bladkål",
            "150 g chouriço",
            "olivolja"
          ],
          "steps": [
            "Koka potatis, lök och vitlök i vatten tills de är mjuka.",
            "Mixa soppan slät och tillsätt olivolja.",
            "Tillsätt finstrimlad kål och låt sjuda tills den är mjuk.",
            "Värm korvskivorna i soppan tills de är genomvarma, eller genomstek färsk korv separat."
          ]
        },
        "variants": [
          "En växtbaserad variant kan göras utan korv."
        ],
        "serving": [
          "Servera med bröd och lite olivolja."
        ],
        "commonMistakes": [
          "Mixa inte kålen tillsammans med potatisen."
        ]
      }
    },
    "da": {
      "summary": "Portugisisk suppe med kartofler, fintsnittet bladkål og ofte chouriço.",
      "body": {
        "overview": "Kartofler og løg koges og moses til en glat base, før grønne kålstrimler tilsættes.",
        "history": "Caldo verde har rødder i Nordportugal og serveres i hele landet, også ved folkefester.",
        "flavor": "Mild, fyldig og grøn med røget pølse som kontrast.",
        "technique": "Snit kålen meget fint, og tilsæt den, når kartoffelbasen er moset.",
        "essentials": [
          "600 g kartofler",
          "1 løg",
          "2 fed hvidløg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 40 min",
          "ingredients": [
            "600 g kartofler",
            "1 løg",
            "2 fed hvidløg",
            "1,2 l vand eller fond",
            "200 g bladkål",
            "150 g chouriço",
            "olivenolie"
          ],
          "steps": [
            "Kog kartofler, løg og hvidløg i vand, til de er møre.",
            "Blend suppen glat, og tilsæt olivenolie.",
            "Tilsæt fintsnittet kål, og lad simre, til den er mør.",
            "Varm pølseskiverne i suppen, til de er gennemvarme, eller gennemsteg frisk pølse separat."
          ]
        },
        "variants": [
          "En plantebaseret variant kan laves uden pølse."
        ],
        "serving": [
          "Servér med brød og lidt olivenolie."
        ],
        "commonMistakes": [
          "Mos ikke kålen sammen med kartoflerne."
        ]
      }
    },
    "fi": {
      "summary": "Portugalilainen keitto, jossa on perunaa, hienoksi suikaloitua lehtikaalia ja usein chouriço-makkaraa.",
      "body": {
        "overview": "Perunat ja sipuli keitetään ja soseutetaan tasaiseksi pohjaksi ennen vihreiden kaalisuikaleiden lisäämistä.",
        "history": "Caldo verdellä on juuret Pohjois-Portugalissa, ja sitä tarjotaan koko maassa, myös kansanjuhlissa.",
        "flavor": "Mieto, täyteläinen ja vihreä, savumakkara tuo kontrastia.",
        "technique": "Suikaloi kaali hyvin hienoksi ja lisää se perunapohjan soseuttamisen jälkeen.",
        "essentials": [
          "600 g perunoita",
          "1 sipuli",
          "2 valkosipulinkynttä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 40 min",
          "ingredients": [
            "600 g perunoita",
            "1 sipuli",
            "2 valkosipulinkynttä",
            "1,2 l vettä tai lientä",
            "200 g lehtikaalia",
            "150 g chouriço-makkaraa",
            "oliiviöljyä"
          ],
          "steps": [
            "Keitä perunat, sipuli ja valkosipuli vedessä pehmeiksi.",
            "Soseuta keitto tasaiseksi ja lisää oliiviöljy.",
            "Lisää hienoksi suikaloitu kaali ja hauduta pehmeäksi.",
            "Kuumenna makkaraviipaleet keitossa kauttaaltaan kuumiksi tai paista raakamakkara erikseen läpikypsäksi."
          ]
        },
        "variants": [
          "Kasvipohjaisen version voi valmistaa ilman makkaraa."
        ],
        "serving": [
          "Tarjoa leivän ja pienen oliiviöljymäärän kanssa."
        ],
        "commonMistakes": [
          "Älä soseuta kaalia perunoiden kanssa."
        ]
      }
    },
    "is": {
      "summary": "Portúgölsk súpa með kartöflum, fínsneiddu blaðkáli og oft chouriço-pylsu.",
      "body": {
        "overview": "Kartöflur og laukur eru soðin og stöppuð í sléttan grunn áður en grænum kálstrimlum er bætt við.",
        "history": "Caldo verde á rætur í norðurhluta Portúgals og er borin fram um allt land, einnig á þjóðhátíðum.",
        "flavor": "Milt, bragðmikið og grænt með reyktri pylsu til mótvægis.",
        "technique": "Skerið kálið mjög fínt og bætið því við eftir að kartöflugrunnurinn hefur verið maukaður.",
        "essentials": [
          "600 g kartöflur",
          "1 laukur",
          "2 hvítlauksrif"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 40 mín.",
          "ingredients": [
            "600 g kartöflur",
            "1 laukur",
            "2 hvítlauksrif",
            "1,2 l vatn eða soð",
            "200 g blaðkál",
            "150 g chouriço",
            "ólífuolía"
          ],
          "steps": [
            "Sjóðið kartöflur, lauk og hvítlauk í vatni þar til mjúkt.",
            "Maukið súpuna þar til slétt og bætið ólífuolíu við.",
            "Bætið fínsneiddu káli við og látið malla þar til mjúkt.",
            "Hitið pylsusneiðarnar í súpunni þar til heitar í gegn eða steikið ferska pylsu sér þar til hún er gegnsteikt."
          ]
        },
        "variants": [
          "Útbúa má jurtaafbrigði án pylsu."
        ],
        "serving": [
          "Berið fram með brauði og smá ólífuolíu."
        ],
        "commonMistakes": [
          "Maukið ekki kálið með kartöflunum."
        ]
      }
    }
  },
  "arroz-de-marisco": {
    "nn": {
      "summary": "Saftig portugisisk risrett med skaldyr, tomat og sjømatkraft.",
      "body": {
        "overview": "Risen blir kokt i rikeleg aromatisk kraft, og sjømaten blir tilsett etter koketid.",
        "history": "Arroz de marisco høyrer til dei portugisiske kystmatstradisjonane.",
        "flavor": "Fyldig, maritim og frisk med koriander.",
        "technique": "Hald retten saftig og tilset reker og annan sjømat mot slutten.",
        "essentials": [
          "300 g rundkorna ris",
          "250 g rå, reinsa reker",
          "300 g blåskjel"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min",
          "ingredients": [
            "300 g rundkorna ris",
            "250 g rå, reinsa reker",
            "300 g blåskjel",
            "200 g blekksprut i bitar",
            "400 g tomatar",
            "1 lauk",
            "2 kvitlauksfedd",
            "1 l sjømatkraft",
            "koriander",
            "olivenolje"
          ],
          "steps": [
            "Fres lauk og kvitlauk i olje og tilset tomatar.",
            "Tilset kraft, ris og blekksprut og lat småkoke til risen nesten er mør.",
            "Tilset reinsa blåskjel og reker og kok til sjømaten er ferdig. Kast skjel som ikkje opnar seg.",
            "Juster med varm kraft til saftig konsistens og topp med koriander."
          ]
        },
        "variants": [
          "Samansetjinga av sjømat varierer etter tilgang."
        ],
        "serving": [
          "Server straks i djupe tallerkenar."
        ],
        "commonMistakes": [
          "Ikkje lat risen trekkje til all væska er borte."
        ]
      }
    },
    "sv": {
      "summary": "Saftig portugisisk risrätt med skaldjur, tomat och skaldjursbuljong.",
      "body": {
        "overview": "Riset kokas i rikligt med aromatisk buljong, och fisk och skaldjur tillsätts efter koktid.",
        "history": "Arroz de marisco ingår i Portugals kustbaserade mattraditioner.",
        "flavor": "Fyllig, med havssmak och frisk koriander.",
        "technique": "Behåll rätten saftig och tillsätt räkor och andra skaldjur mot slutet.",
        "essentials": [
          "300 g rundkornigt ris",
          "250 g råa, skalade räkor",
          "300 g blåmusslor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min",
          "ingredients": [
            "300 g rundkornigt ris",
            "250 g råa, skalade räkor",
            "300 g blåmusslor",
            "200 g bläckfisk i bitar",
            "400 g tomater",
            "1 lök",
            "2 vitlöksklyftor",
            "1 l skaldjursbuljong",
            "koriander",
            "olivolja"
          ],
          "steps": [
            "Fräs lök och vitlök i olja och tillsätt tomater.",
            "Tillsätt buljong, ris och bläckfisk och låt sjuda tills riset nästan är mjukt.",
            "Tillsätt rensade blåmusslor och räkor och koka tills skaldjuren är färdiga. Kasta musslor som inte öppnar sig.",
            "Justera med varm buljong till saftig konsistens och toppa med koriander."
          ]
        },
        "variants": [
          "Sammansättningen av fisk och skaldjur varierar efter tillgång."
        ],
        "serving": [
          "Servera genast i djupa tallrikar."
        ],
        "commonMistakes": [
          "Låt inte riset suga upp all vätska."
        ]
      }
    },
    "da": {
      "summary": "Saftig portugisisk risret med skaldyr, tomat og skaldyrsfond.",
      "body": {
        "overview": "Risene koges i rigeligt aromatisk fond, og fisk og skaldyr tilsættes efter kogetid.",
        "history": "Arroz de marisco indgår i Portugals kystbaserede madtraditioner.",
        "flavor": "Fyldig, med smag af hav og frisk koriander.",
        "technique": "Bevar rettens saftighed, og tilsæt rejer og andre skaldyr mod slutningen.",
        "essentials": [
          "300 g rundkornede ris",
          "250 g rå, rensede rejer",
          "300 g blåmuslinger"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min",
          "ingredients": [
            "300 g rundkornede ris",
            "250 g rå, rensede rejer",
            "300 g blåmuslinger",
            "200 g blæksprutte i stykker",
            "400 g tomater",
            "1 løg",
            "2 fed hvidløg",
            "1 l skaldyrsfond",
            "koriander",
            "olivenolie"
          ],
          "steps": [
            "Svits løg og hvidløg i olie, og tilsæt tomater.",
            "Tilsæt fond, ris og blæksprutte, og lad simre, til risene næsten er møre.",
            "Tilsæt rensede blåmuslinger og rejer, og kog, til skaldyrene er færdige. Kassér muslinger, der ikke åbner sig.",
            "Justér med varm fond til en saftig konsistens, og top med koriander."
          ]
        },
        "variants": [
          "Sammensætningen af fisk og skaldyr varierer efter tilgængelighed."
        ],
        "serving": [
          "Servér straks i dybe tallerkener."
        ],
        "commonMistakes": [
          "Lad ikke risene opsuge al væsken."
        ]
      }
    },
    "fi": {
      "summary": "Mehukas portugalilainen riisiruoka, jossa on äyriäisiä, tomaattia ja mereneläväliemettä.",
      "body": {
        "overview": "Riisi keitetään runsaassa aromaattisessa liemessä ja merenelävät lisätään kypsennysaikansa mukaan.",
        "history": "Arroz de marisco kuuluu Portugalin rannikon ruokaperinteisiin.",
        "flavor": "Täyteläinen, merellinen ja korianterin raikastama.",
        "technique": "Pidä ruoka mehevänä ja lisää katkaravut ja muut merenelävät loppuvaiheessa.",
        "essentials": [
          "300 g pyöreäjyväistä riisiä",
          "250 g raakoja, puhdistettuja katkarapuja",
          "300 g sinisimpukoita"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min",
          "ingredients": [
            "300 g pyöreäjyväistä riisiä",
            "250 g raakoja, puhdistettuja katkarapuja",
            "300 g sinisimpukoita",
            "200 g paloiteltua mustekalaa",
            "400 g tomaatteja",
            "1 sipuli",
            "2 valkosipulinkynttä",
            "1 l mereneläväliemettä",
            "korianteria",
            "oliiviöljyä"
          ],
          "steps": [
            "Kuullota sipuli ja valkosipuli öljyssä ja lisää tomaatit.",
            "Lisää liemi, riisi ja mustekala ja hauduta, kunnes riisi on lähes kypsää.",
            "Lisää puhdistetut sinisimpukat ja katkaravut ja keitä merenelävät kypsiksi. Hävitä simpukat, jotka eivät avaudu.",
            "Lisää tarvittaessa kuumaa lientä mehukkaan koostumuksen saamiseksi ja viimeistele korianterilla."
          ]
        },
        "variants": [
          "Merenelävien valikoima vaihtelee saatavuuden mukaan."
        ],
        "serving": [
          "Tarjoa heti syviltä lautasilta."
        ],
        "commonMistakes": [
          "Älä anna riisin imeä kaikkea nestettä."
        ]
      }
    },
    "is": {
      "summary": "Safaríkur portúgalskur hrísgrjónaréttur með skelfiski, tómötum og sjávarfangssoði.",
      "body": {
        "overview": "Hrísgrjónin eru soðin í ríkulegu ilmandi soði og sjávarfanginu bætt við eftir eldunartíma.",
        "history": "Arroz de marisco tilheyrir matarhefðum við strendur Portúgals.",
        "flavor": "Bragðmikið, með sjávarbragði og ferskum kóríander.",
        "technique": "Haldið réttinum safaríkum og bætið rækjum og öðru sjávarfangi við undir lokin.",
        "essentials": [
          "300 g kringlótt hrísgrjón",
          "250 g hráar, hreinsaðar rækjur",
          "300 g kræklingur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín.",
          "ingredients": [
            "300 g kringlótt hrísgrjón",
            "250 g hráar, hreinsaðar rækjur",
            "300 g kræklingur",
            "200 g smokkfiskur í bitum",
            "400 g tómatar",
            "1 laukur",
            "2 hvítlauksrif",
            "1 l sjávarfangssoð",
            "kóríander",
            "ólífuolía"
          ],
          "steps": [
            "Steikið lauk og hvítlauk í olíu og bætið tómötum við.",
            "Bætið soði, hrísgrjónum og smokkfiski við og látið malla þar til hrísgrjónin eru næstum mjúk.",
            "Bætið hreinsuðum kræklingi og rækjum við og sjóðið þar til sjávarfangið er eldað. Hendið skeljum sem opnast ekki.",
            "Stillið áferðina með heitu soði svo rétturinn verði safaríkur og setjið kóríander ofan á."
          ]
        },
        "variants": [
          "Samsetning sjávarfangs er breytileg eftir framboði."
        ],
        "serving": [
          "Berið strax fram á djúpum diskum."
        ],
        "commonMistakes": [
          "Látið hrísgrjónin ekki draga í sig allan vökvann."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
