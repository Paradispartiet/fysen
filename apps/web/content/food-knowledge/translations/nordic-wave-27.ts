import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave27 = {
  "bifana": {
    "nn": {
      "summary": "Portugisisk sandwich med tynne, krydra skiver av svinekjøt.",
      "body": {
        "overview": "Kjøtet blir gjerne marinert med kvitlauk og vin før det blir steikt eller trekt i saus.",
        "history": "Bifana er utbreidd portugisisk kafé- og gatemat, med lokale variantar mellom anna i Porto og Vendas Novas.",
        "flavor": "Saftig, salt og aromatisk.",
        "technique": "Skjer kjøtet tynt og unngå unødvendig lang steiking.",
        "essentials": [
          "500 g svinefilet eller svinekam i tynne skiver",
          "3 kvitlauksfedd",
          "100 ml kvitvin eller alkoholfri kvitvin"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30 min + marinering",
          "ingredients": [
            "500 g svinefilet eller svinekam i tynne skiver",
            "3 kvitlauksfedd",
            "100 ml kvitvin eller alkoholfri kvitvin",
            "1 ts paprikapulver",
            "1 laurbærblad",
            "olje",
            "4 rundstykke",
            "sennep etter smak"
          ],
          "steps": [
            "Mariner svinekjøtet med vin, kvitlauk, paprika og laurbær i kjøleskap.",
            "Steik kjøtet i omgangar til minst 63 °C med tre minutt kvile for heile kjøtstykke.",
            "Kok opp marinaden separat dersom han skal brukast som saus, og lat han koke godt gjennom.",
            "Fordel kjøtet i varme rundstykke og server."
          ]
        },
        "variants": [
          "Portovariantane blir ofte serverte med kjøt i ein krydra saus."
        ],
        "serving": [
          "Server med sennep eller litt chilisaus."
        ],
        "commonMistakes": [
          "Ikkje server marinade som har vore i kontakt med rått kjøt utan å koke han."
        ]
      }
    },
    "sv": {
      "summary": "Portugisisk smörgås med tunna, kryddade skivor av fläskkött.",
      "body": {
        "overview": "Köttet marineras gärna med vitlök och vin innan det steks eller får sjuda i sås.",
        "history": "Bifana är vanlig portugisisk kafé- och gatumat, med lokala varianter bland annat i Porto och Vendas Novas.",
        "flavor": "Saftig, salt och aromatisk.",
        "technique": "Skär köttet tunt och undvik onödigt lång stekning.",
        "essentials": [
          "500 g fläskfilé eller fläskkotlett i tunna skivor",
          "3 vitlöksklyftor",
          "100 ml vitt vin eller alkoholfritt vitt vin"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30 min + marinering",
          "ingredients": [
            "500 g fläskfilé eller fläskkotlett i tunna skivor",
            "3 vitlöksklyftor",
            "100 ml vitt vin eller alkoholfritt vitt vin",
            "1 tsk paprikapulver",
            "1 lagerblad",
            "olja",
            "4 småfrallor",
            "senap efter smak"
          ],
          "steps": [
            "Marinera fläskköttet med vin, vitlök, paprika och lagerblad i kylskåp.",
            "Stek köttet i omgångar till minst 63 °C med tre minuters vila för hela köttbitar.",
            "Koka upp marinaden separat om den ska användas som sås och låt den koka ordentligt.",
            "Fördela köttet i varma frallor och servera."
          ]
        },
        "variants": [
          "Portovarianter serveras ofta med kött i en kryddig sås."
        ],
        "serving": [
          "Servera med senap eller lite chilisås."
        ],
        "commonMistakes": [
          "Servera inte marinad som varit i kontakt med rått kött utan att koka den."
        ]
      }
    },
    "da": {
      "summary": "Portugisisk sandwich med tynde, krydrede skiver af svinekød.",
      "body": {
        "overview": "Kødet marineres gerne med hvidløg og vin, før det steges eller simrer i sauce.",
        "history": "Bifana er udbredt portugisisk café- og gademad med lokale varianter blandt andet i Porto og Vendas Novas.",
        "flavor": "Saftig, salt og aromatisk.",
        "technique": "Skær kødet tyndt, og undgå unødvendigt lang stegning.",
        "essentials": [
          "500 g svinefilet eller svinekam i tynde skiver",
          "3 fed hvidløg",
          "100 ml hvidvin eller alkoholfri hvidvin"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30 min + marinering",
          "ingredients": [
            "500 g svinefilet eller svinekam i tynde skiver",
            "3 fed hvidløg",
            "100 ml hvidvin eller alkoholfri hvidvin",
            "1 tsk paprikapulver",
            "1 laurbærblad",
            "olie",
            "4 rundstykker",
            "sennep efter smag"
          ],
          "steps": [
            "Marinér svinekødet med vin, hvidløg, paprika og laurbær i køleskab.",
            "Steg kødet ad flere omgange til mindst 63 °C med tre minutters hviletid for hele kødstykker.",
            "Kog marinaden op separat, hvis den skal bruges som sauce, og lad den koge godt igennem.",
            "Fordel kødet i varme rundstykker, og servér."
          ]
        },
        "variants": [
          "Portovarianter serveres ofte med kød i en krydret sauce."
        ],
        "serving": [
          "Servér med sennep eller lidt chilisauce."
        ],
        "commonMistakes": [
          "Servér ikke marinade, der har været i kontakt med råt kød, uden at koge den."
        ]
      }
    },
    "fi": {
      "summary": "Portugalilainen voileipä, jossa on ohuita maustettuja porsaanlihaviipaleita.",
      "body": {
        "overview": "Liha marinoidaan usein valkosipulin ja viinin kanssa ennen paistamista tai kastikkeessa hauduttamista.",
        "history": "Bifana on yleinen portugalilainen kahvila- ja katuruoka, jonka paikallisia muunnelmia on muun muassa Portossa ja Vendas Novasissa.",
        "flavor": "Mehukas, suolainen ja aromaattinen.",
        "technique": "Viipaloi liha ohueksi ja vältä tarpeettoman pitkää paistamista.",
        "essentials": [
          "500 g porsaanfileetä tai ulkofileetä ohuina viipaleina",
          "3 valkosipulinkynttä",
          "100 ml valkoviiniä tai alkoholitonta valkoviiniä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30 min + marinointi",
          "ingredients": [
            "500 g porsaanfileetä tai ulkofileetä ohuina viipaleina",
            "3 valkosipulinkynttä",
            "100 ml valkoviiniä tai alkoholitonta valkoviiniä",
            "1 tl paprikajauhetta",
            "1 laakerinlehti",
            "öljyä",
            "4 sämpylää",
            "sinappia maun mukaan"
          ],
          "steps": [
            "Marinoi porsaanliha viinin, valkosipulin, paprikan ja laakerinlehden kanssa jääkaapissa.",
            "Paista liha erissä vähintään 63 °C:seen ja anna kokonaisten lihapalojen levätä kolme minuuttia.",
            "Kiehauta marinadi erikseen, jos käytät sitä kastikkeena, ja anna kiehua kunnolla.",
            "Jaa liha lämpimiin sämpylöihin ja tarjoa."
          ]
        },
        "variants": [
          "Porton muunnelmissa liha tarjotaan usein mausteisessa kastikkeessa."
        ],
        "serving": [
          "Tarjoa sinapin tai pienen chilikastikemäärän kanssa."
        ],
        "commonMistakes": [
          "Älä tarjoa raakaa lihaa koskettanutta marinadia keittämättä sitä."
        ]
      }
    },
    "is": {
      "summary": "Portúgölsk samloka með þunnum krydduðum svínakjötssneiðum.",
      "body": {
        "overview": "Kjötið er gjarnan marinerað með hvítlauk og víni áður en það er steikt eða látið malla í sósu.",
        "history": "Bifana er algengur portúgalskur kaffihúsa- og götumatur með staðbundnum afbrigðum meðal annars í Porto og Vendas Novas.",
        "flavor": "Safaríkt, salt og ilmandi.",
        "technique": "Skerið kjötið þunnt og forðist óþarflega langa steikingu.",
        "essentials": [
          "500 g svínalund eða svínahryggur í þunnum sneiðum",
          "3 hvítlauksrif",
          "100 ml hvítvín eða óáfengt hvítvín"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30 mín. + marinering",
          "ingredients": [
            "500 g svínalund eða svínahryggur í þunnum sneiðum",
            "3 hvítlauksrif",
            "100 ml hvítvín eða óáfengt hvítvín",
            "1 tsk paprikuduft",
            "1 lárviðarlauf",
            "olía",
            "4 brauðbollur",
            "sinnep eftir smekk"
          ],
          "steps": [
            "Marinerið svínakjötið með víni, hvítlauk, papriku og lárviðarlaufi í ísskáp.",
            "Steikið kjötið í skömmtum þar til það nær að minnsta kosti 63 °C og látið heila kjötbita hvíla í þrjár mínútur.",
            "Hitið marineringuna að suðu sér ef nota á hana sem sósu og látið hana sjóða vel.",
            "Dreifið kjötinu í heitar brauðbollur og berið fram."
          ]
        },
        "variants": [
          "Porto-afbrigði eru oft borin fram með kjöti í kryddaðri sósu."
        ],
        "serving": [
          "Berið fram með sinnepi eða smá chili-sósu."
        ],
        "commonMistakes": [
          "Berið ekki fram marineringu sem hefur snert hrátt kjöt án þess að sjóða hana."
        ]
      }
    }
  },
  "pastel-de-nata": {
    "nn": {
      "summary": "Portugisisk butterdeigsterte med eggekrem og karamelliserte flekkar.",
      "body": {
        "overview": "Tynn butterdeig blir fylt med eggekrem og steikt ved høg varme.",
        "history": "Pastéis de nata høyrer til den portugisiske søtbaksttradisjonen, særleg kjend frå Lisboa og Belém.",
        "flavor": "Sprø, kremete og søt med lett karamellpreg.",
        "technique": "Bruk kald butterdeig og ein godt førehita omn. Dette er ein tilpassa heimevariant.",
        "essentials": [
          "300 g butterdeig",
          "300 ml mjølk",
          "100 g sukker"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 12 små terter",
          "time": "ca. 50 min",
          "ingredients": [
            "300 g butterdeig",
            "300 ml mjølk",
            "100 g sukker",
            "4 eggeplommer",
            "1 ss maisstivelse",
            "sitronskal",
            "1 kanelstong"
          ],
          "steps": [
            "Varm mjølk med sitronskal og kanel. Fjern smakstilsetjingane.",
            "Visp plommer, sukker og stivelse, spe gradvis med varm mjølk og varm under omrøring til kremen tjuknar. Avkjøl litt.",
            "Rull butterdeigen saman, skjer i skiver og trykk ut i små terteformer.",
            "Fyll formene og steik ved 240–250 °C, innanfor temperaturgrensa til omnen og formene, til deigen er gyllen og kremen har stivna."
          ]
        },
        "variants": [
          "Pastéis de Belém er eit særskilt produkt frå Belém, ikkje eit generelt namn på alle pastéis de nata."
        ],
        "serving": [
          "Server lune med kanel og kaffi."
        ],
        "commonMistakes": [
          "Ikkje fyll formene heilt opp eller lat butterdeigen bli varm før steiking."
        ]
      }
    },
    "sv": {
      "summary": "Portugisisk smördegstarte med äggkräm och karamelliserade fläckar.",
      "body": {
        "overview": "Tunn smördeg fylls med äggkräm och gräddas på hög värme.",
        "history": "Pastéis de nata ingår i Portugals söta baktradition och är särskilt kända från Lissabon och Belém.",
        "flavor": "Krispig, krämig och söt med lätt karamellsmak.",
        "technique": "Använd kall smördeg och en ordentligt förvärmd ugn. Det här är en anpassad hemmavariant.",
        "essentials": [
          "300 g smördeg",
          "300 ml mjölk",
          "100 g socker"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 12 små tarteletter",
          "time": "ca 50 min",
          "ingredients": [
            "300 g smördeg",
            "300 ml mjölk",
            "100 g socker",
            "4 äggulor",
            "1 msk majsstärkelse",
            "citronskal",
            "1 kanelstång"
          ],
          "steps": [
            "Värm mjölken med citronskal och kanel. Ta bort smaksättarna.",
            "Vispa äggulor, socker och stärkelse, späd gradvis med varm mjölk och värm under omrörning tills krämen tjocknar. Låt svalna något.",
            "Rulla ihop smördegen, skär i skivor och tryck ut i små tartelettformar.",
            "Fyll formarna och grädda vid 240–250 °C, inom ugnens och formarnas temperaturgränser, tills degen är gyllene och krämen har stelnat."
          ]
        },
        "variants": [
          "Pastéis de Belém är en särskild produkt från Belém, inte ett allmänt namn på alla pastéis de nata."
        ],
        "serving": [
          "Servera ljumma med kanel och kaffe."
        ],
        "commonMistakes": [
          "Fyll inte formarna ända upp och låt inte smördegen bli varm före gräddningen."
        ]
      }
    },
    "da": {
      "summary": "Portugisisk butterdejstærte med æggecreme og karamelliserede pletter.",
      "body": {
        "overview": "Tynd butterdej fyldes med æggecreme og bages ved høj varme.",
        "history": "Pastéis de nata er en del af Portugals søde bagetradition, især kendt fra Lissabon og Belém.",
        "flavor": "Sprød, cremet og sød med let karamelsmag.",
        "technique": "Brug kold butterdej og en godt forvarmet ovn. Dette er en tilpasset hjemmevariant.",
        "essentials": [
          "300 g butterdej",
          "300 ml mælk",
          "100 g sukker"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 12 små tærter",
          "time": "ca. 50 min",
          "ingredients": [
            "300 g butterdej",
            "300 ml mælk",
            "100 g sukker",
            "4 æggeblommer",
            "1 spsk majsstivelse",
            "citronskal",
            "1 kanelstang"
          ],
          "steps": [
            "Varm mælk med citronskal og kanel. Fjern smagsgiverne.",
            "Pisk æggeblommer, sukker og stivelse, spæd gradvist med varm mælk, og varm under omrøring, til cremen tykner. Afkøl lidt.",
            "Rul butterdejen sammen, skær den i skiver, og tryk dem ud i små tærteforme.",
            "Fyld formene, og bag ved 240–250 °C inden for ovnens og formenes temperaturgrænser, til dejen er gylden, og cremen har sat sig."
          ]
        },
        "variants": [
          "Pastéis de Belém er et særligt produkt fra Belém, ikke en fællesbetegnelse for alle pastéis de nata."
        ],
        "serving": [
          "Servér lune med kanel og kaffe."
        ],
        "commonMistakes": [
          "Fyld ikke formene helt op, og lad ikke butterdejen blive varm før bagning."
        ]
      }
    },
    "fi": {
      "summary": "Portugalilainen lehtitaikinaleivos, jossa on munakreemiä ja karamellisoituneita laikkuja.",
      "body": {
        "overview": "Ohut lehtitaikina täytetään munakreemillä ja paistetaan korkeassa lämpötilassa.",
        "history": "Pastéis de nata kuuluu Portugalin makeiden leivonnaisten perinteeseen, ja leivokset tunnetaan erityisesti Lissabonista ja Belémistä.",
        "flavor": "Rapea, kermainen ja makea, kevyesti karamellinen.",
        "technique": "Käytä kylmää lehtitaikinaa ja hyvin esilämmitettyä uunia. Tämä on kotikeittiöön sovitettu muunnelma.",
        "essentials": [
          "300 g lehtitaikinaa",
          "300 ml maitoa",
          "100 g sokeria"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 12 pientä leivosta",
          "time": "noin 50 min",
          "ingredients": [
            "300 g lehtitaikinaa",
            "300 ml maitoa",
            "100 g sokeria",
            "4 keltuaista",
            "1 rkl maissitärkkelystä",
            "sitruunankuorta",
            "1 kanelitanko"
          ],
          "steps": [
            "Kuumenna maito sitruunankuoren ja kanelin kanssa. Poista mausteet.",
            "Vatkaa keltuaiset, sokeri ja tärkkelys, lisää lämmin maito vähitellen ja kuumenna sekoittaen, kunnes kreemi paksuuntuu. Anna jäähtyä hieman.",
            "Rullaa lehtitaikina, leikkaa viipaleiksi ja painele pieniin leivosvuokiin.",
            "Täytä vuoat ja paista 240–250 °C:ssa uunin ja vuokien lämmönkestorajoissa, kunnes taikina on kullanruskea ja kreemi hyytynyt."
          ]
        },
        "variants": [
          "Pastéis de Belém on Belémistä peräisin oleva erityinen tuote, ei kaikkien pastéis de nata -leivosten yleisnimi."
        ],
        "serving": [
          "Tarjoa lämpiminä kanelin ja kahvin kanssa."
        ],
        "commonMistakes": [
          "Älä täytä vuokia aivan täyteen äläkä anna lehtitaikinan lämmetä ennen paistamista."
        ]
      }
    },
    "is": {
      "summary": "Portúgölsk smjördeigsbaka með eggjakremi og karamelliseruðum blettum.",
      "body": {
        "overview": "Þunnt smjördeig er fyllt með eggjakremi og bakað við háan hita.",
        "history": "Pastéis de nata tilheyra portúgalskri sætabrauðshefð og eru einkum þekkt frá Lissabon og Belém.",
        "flavor": "Stökkt, rjómakennt og sætt með léttu karamellubragði.",
        "technique": "Notið kalt smjördeig og vel forhitaðan ofn. Þetta er aðlöguð heimaútgáfa.",
        "essentials": [
          "300 g smjördeig",
          "300 ml mjólk",
          "100 g sykur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 12 litlar bökur",
          "time": "um 50 mín.",
          "ingredients": [
            "300 g smjördeig",
            "300 ml mjólk",
            "100 g sykur",
            "4 eggjarauður",
            "1 msk maíssterkja",
            "sítrónubörkur",
            "1 kanilstöng"
          ],
          "steps": [
            "Hitið mjólkina með sítrónuberki og kanil. Fjarlægið bragðefnin.",
            "Þeytið eggjarauður, sykur og sterkju, bætið heitri mjólkinni smám saman við og hitið meðan hrært er þar til kremið þykknar. Kælið lítillega.",
            "Rúllið smjördeiginu upp, skerið í sneiðar og þrýstið í lítil bökuform.",
            "Fyllið formin og bakið við 240–250 °C innan hitamarka ofnsins og formanna þar til deigið er gullið og kremið hefur stífnað."
          ]
        },
        "variants": [
          "Pastéis de Belém er sérstök vara frá Belém, ekki almennt heiti á öllum pastéis de nata."
        ],
        "serving": [
          "Berið fram volgar með kanil og kaffi."
        ],
        "commonMistakes": [
          "Fyllið formin ekki alveg og látið smjördeigið ekki hitna fyrir bakstur."
        ]
      }
    }
  },
  "pierogi": {
    "nn": {
      "summary": "Polske deigpakkar med salt eller søtt fyll, vanlegvis kokte.",
      "body": {
        "overview": "Ein tynn mjøldeig blir bretta rundt fyllet. Denne heimevarianten brukar potet og ferskost.",
        "history": "Pierogi er sentrale i polsk matkultur, med mellom anna kål- og soppfyll til jul.",
        "flavor": "Mjuk deig og mildt, fyldig fyll.",
        "technique": "Kjevle deigen jamt og klem kantane godt saman.",
        "essentials": [
          "350 g kveitemjøl",
          "180 ml varmt vatn",
          "1 ss olje"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 90 min",
          "ingredients": [
            "350 g kveitemjøl",
            "180 ml varmt vatn",
            "1 ss olje",
            "400 g poteter",
            "200 g twaróg eller avrent cottage cheese",
            "1 lauk",
            "salt og pepar"
          ],
          "steps": [
            "Elt mjøl, vatn, olje og salt til ein glatt deig og lat kvile.",
            "Kok potetene og mos dei med osten og steikt lauk.",
            "Kjevle ut deigen, stikk ut sirklar, fyll og forsegl.",
            "Kok i omgangar i salta vatn til deigen er gjennomkokt."
          ]
        },
        "variants": [
          "Pierogi med kjøt, surkål og sopp eller frukt er andre variantar."
        ],
        "serving": [
          "Server med steikt lauk og rømme."
        ],
        "commonMistakes": [
          "Ikkje få fyll i skøyten når deigen blir lukka."
        ]
      }
    },
    "sv": {
      "summary": "Polska degknyten med salt eller söt fyllning, vanligen kokta.",
      "body": {
        "overview": "En tunn mjöldeg viks runt fyllningen. Den här hemmavarianten använder potatis och färskost.",
        "history": "Pierogi är centrala i polsk matkultur, bland annat med kål- och svampfyllning till jul.",
        "flavor": "Mjuk deg och mild, fyllig fyllning.",
        "technique": "Kavla ut degen jämnt och tryck ihop kanterna ordentligt.",
        "essentials": [
          "350 g vetemjöl",
          "180 ml varmt vatten",
          "1 msk olja"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 90 min",
          "ingredients": [
            "350 g vetemjöl",
            "180 ml varmt vatten",
            "1 msk olja",
            "400 g potatis",
            "200 g twaróg eller avrunnen cottage cheese",
            "1 lök",
            "salt och peppar"
          ],
          "steps": [
            "Knåda mjöl, vatten, olja och salt till en slät deg och låt vila.",
            "Koka potatisen och mosa med osten och stekt lök.",
            "Kavla ut degen, stansa ut cirklar, fyll och förslut.",
            "Koka i omgångar i saltat vatten tills degen är genomkokt."
          ]
        },
        "variants": [
          "Pierogi med kött, surkål och svamp eller frukt är andra varianter."
        ],
        "serving": [
          "Servera med stekt lök och gräddfil."
        ],
        "commonMistakes": [
          "Undvik att få fyllning i skarven när degen försluts."
        ]
      }
    },
    "da": {
      "summary": "Polske dejpakker med salt eller sødt fyld, som regel kogte.",
      "body": {
        "overview": "En tynd meldej foldes omkring fyldet. Denne hjemmevariant bruger kartofler og friskost.",
        "history": "Pierogi er centrale i polsk madkultur, blandt andet med kål- og svampefyld til jul.",
        "flavor": "Blød dej og mildt, fyldigt fyld.",
        "technique": "Rul dejen jævnt ud, og klem kanterne godt sammen.",
        "essentials": [
          "350 g hvedemel",
          "180 ml varmt vand",
          "1 spsk olie"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 90 min",
          "ingredients": [
            "350 g hvedemel",
            "180 ml varmt vand",
            "1 spsk olie",
            "400 g kartofler",
            "200 g twaróg eller afdryppet hytteost",
            "1 løg",
            "salt og peber"
          ],
          "steps": [
            "Ælt mel, vand, olie og salt til en glat dej, og lad hvile.",
            "Kog kartoflerne, og mos dem med osten og stegte løg.",
            "Rul dejen ud, stik cirkler ud, fyld og forsegl.",
            "Kog ad flere omgange i saltet vand, til dejen er gennemkogt."
          ]
        },
        "variants": [
          "Pierogi med kød, surkål og svampe eller frugt er andre varianter."
        ],
        "serving": [
          "Servér med stegte løg og cremefraiche."
        ],
        "commonMistakes": [
          "Undgå at få fyld i samlingen, når dejen lukkes."
        ]
      }
    },
    "fi": {
      "summary": "Puolalaisia taikinanyyttejä, joissa on suolainen tai makea täyte ja jotka yleensä keitetään.",
      "body": {
        "overview": "Ohut jauhotaikina taitetaan täytteen ympärille. Tässä kotiversiossa käytetään perunaa ja tuorejuustoa.",
        "history": "Pierogit ovat keskeisiä puolalaisessa ruokakulttuurissa, ja jouluna käytetään muun muassa kaali-sienitäytettä.",
        "flavor": "Pehmeä taikina ja mieto, täyteläinen täyte.",
        "technique": "Kauli taikina tasaiseksi ja purista reunat huolellisesti yhteen.",
        "essentials": [
          "350 g vehnäjauhoja",
          "180 ml lämmintä vettä",
          "1 rkl öljyä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 90 min",
          "ingredients": [
            "350 g vehnäjauhoja",
            "180 ml lämmintä vettä",
            "1 rkl öljyä",
            "400 g perunoita",
            "200 g twaróg-juustoa tai valutettua raejuustoa",
            "1 sipuli",
            "suolaa ja pippuria"
          ],
          "steps": [
            "Vaivaa jauhot, vesi, öljy ja suola tasaiseksi taikinaksi ja anna levätä.",
            "Keitä perunat ja soseuta ne juuston ja paistetun sipulin kanssa.",
            "Kauli taikina, leikkaa pyörylöitä, täytä ja sulje.",
            "Keitä erissä suolatussa vedessä, kunnes taikina on läpikypsää."
          ]
        },
        "variants": [
          "Liha-, hapankaali-sieni- ja hedelmätäytteet ovat muita muunnelmia."
        ],
        "serving": [
          "Tarjoa paistetun sipulin ja smetanan kanssa."
        ],
        "commonMistakes": [
          "Älä päästä täytettä saumaan, kun suljet taikinan."
        ]
      }
    },
    "is": {
      "summary": "Pólskir deigbögglar með saltri eða sætri fyllingu, venjulega soðnir.",
      "body": {
        "overview": "Þunnt hveitideig er brotið utan um fyllinguna. Í þessari heimaútgáfu eru notaðar kartöflur og ferskostur.",
        "history": "Pierogi skipa mikilvægan sess í pólskri matarmenningu, meðal annars með kál- og sveppafyllingu um jól.",
        "flavor": "Mjúkt deig og mild, bragðmikil fylling.",
        "technique": "Fletjið deigið jafnt út og þrýstið köntunum vel saman.",
        "essentials": [
          "350 g hveiti",
          "180 ml heitt vatn",
          "1 msk olía"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 90 mín.",
          "ingredients": [
            "350 g hveiti",
            "180 ml heitt vatn",
            "1 msk olía",
            "400 g kartöflur",
            "200 g twaróg eða kotasæla sem hefur verið látin renna af",
            "1 laukur",
            "salt og pipar"
          ],
          "steps": [
            "Hnoðið hveiti, vatn, olíu og salt í slétt deig og látið hvíla.",
            "Sjóðið kartöflurnar og stappið með ostinum og steiktum lauk.",
            "Fletjið deigið út, skerið út hringi, fyllið og lokið.",
            "Sjóðið í skömmtum í söltu vatni þar til deigið er gegnsoðið."
          ]
        },
        "variants": [
          "Pierogi með kjöti, súrkáli og sveppum eða ávöxtum eru önnur afbrigði."
        ],
        "serving": [
          "Berið fram með steiktum lauk og sýrðum rjóma."
        ],
        "commonMistakes": [
          "Látið fyllingu ekki fara í samskeytin þegar deiginu er lokað."
        ]
      }
    }
  },
  "bigos": {
    "nn": {
      "summary": "Langtidskokt polsk gryte med surkål, fersk kål og kjøt.",
      "body": {
        "overview": "Kål og kjøt blir kokte saman med sopp og krydder til ei konsentrert gryte.",
        "history": "Bigos har ei lang historie i polsk matkultur og er særleg kjend som vinter- og festmat.",
        "flavor": "Syrleg, fyldig og ofte røykprega.",
        "technique": "Lat gryta trekkje roleg over lang tid.",
        "essentials": [
          "500 g surkål",
          "400 g hovudkål",
          "400 g svinenakke"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 3 timar",
          "ingredients": [
            "500 g surkål",
            "400 g hovudkål",
            "400 g svinenakke",
            "200 g røykt pølse",
            "1 lauk",
            "20 g tørka sopp",
            "2 laurbærblad",
            "pepar",
            "vatn eller kraft"
          ],
          "steps": [
            "Bløytlegg soppen i varmt vatn.",
            "Brun kjøt og lauk.",
            "Tilset hakka kål, surkål, sopp, krydder og litt kraft.",
            "Lat småkoke under lok til kjøtet og kålen er møre, tilset pølsa mot slutten og varm gjennom."
          ]
        },
        "variants": [
          "Tørka svisker og ulike typar kjøt blir brukte i nokre variantar."
        ],
        "serving": [
          "Server med grovt brød."
        ],
        "commonMistakes": [
          "Ikkje tilset for mykje salt før du har smakt på surkålen og pølsa."
        ]
      }
    },
    "sv": {
      "summary": "Långkokt polsk gryta med surkål, färsk kål och kött.",
      "body": {
        "overview": "Kål och kött kokas tillsammans med svamp och kryddor till en koncentrerad gryta.",
        "history": "Bigos har en lång historia i polsk matkultur och är särskilt känt som vinter- och festmat.",
        "flavor": "Syrlig, fyllig och ofta rökig.",
        "technique": "Låt grytan sjuda försiktigt under lång tid.",
        "essentials": [
          "500 g surkål",
          "400 g vitkål",
          "400 g fläskkarré"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 3 timmar",
          "ingredients": [
            "500 g surkål",
            "400 g vitkål",
            "400 g fläskkarré",
            "200 g rökt korv",
            "1 lök",
            "20 g torkad svamp",
            "2 lagerblad",
            "peppar",
            "vatten eller buljong"
          ],
          "steps": [
            "Blötlägg svampen i varmt vatten.",
            "Bryn kött och lök.",
            "Tillsätt hackad kål, surkål, svamp, kryddor och lite buljong.",
            "Låt sjuda under lock tills köttet och kålen är mjuka, tillsätt korven mot slutet och värm igenom."
          ]
        },
        "variants": [
          "Torkade katrinplommon och olika sorters kött används i vissa varianter."
        ],
        "serving": [
          "Servera med grovt bröd."
        ],
        "commonMistakes": [
          "Tillsätt inte för mycket salt innan du har smakat av surkålen och korven."
        ]
      }
    },
    "da": {
      "summary": "Langtidskogt polsk gryderet med surkål, frisk kål og kød.",
      "body": {
        "overview": "Kål og kød koges sammen med svampe og krydderier til en koncentreret gryderet.",
        "history": "Bigos har en lang historie i polsk madkultur og er især kendt som vinter- og festmad.",
        "flavor": "Syrlig, fyldig og ofte røget.",
        "technique": "Lad gryderetten simre roligt i lang tid.",
        "essentials": [
          "500 g surkål",
          "400 g hvidkål",
          "400 g svinenakke"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 3 timer",
          "ingredients": [
            "500 g surkål",
            "400 g hvidkål",
            "400 g svinenakke",
            "200 g røget pølse",
            "1 løg",
            "20 g tørrede svampe",
            "2 laurbærblade",
            "peber",
            "vand eller fond"
          ],
          "steps": [
            "Læg svampene i blød i varmt vand.",
            "Brun kød og løg.",
            "Tilsæt hakket kål, surkål, svampe, krydderier og lidt fond.",
            "Lad simre under låg, til kødet og kålen er møre, tilsæt pølsen mod slutningen, og varm igennem."
          ]
        },
        "variants": [
          "Tørrede svesker og forskellige typer kød bruges i nogle varianter."
        ],
        "serving": [
          "Servér med groft brød."
        ],
        "commonMistakes": [
          "Tilsæt ikke for meget salt, før du har smagt på surkålen og pølsen."
        ]
      }
    },
    "fi": {
      "summary": "Pitkään haudutettu puolalainen pata, jossa on hapankaalia, tuoretta kaalia ja lihaa.",
      "body": {
        "overview": "Kaali ja liha haudutetaan sienten ja mausteiden kanssa tiiviiksi pataruoaksi.",
        "history": "Bigosilla on pitkä historia puolalaisessa ruokakulttuurissa, ja se tunnetaan erityisesti talvi- ja juhlaruokana.",
        "flavor": "Hapan, täyteläinen ja usein savuinen.",
        "technique": "Hauduta pataa rauhallisesti pitkään.",
        "essentials": [
          "500 g hapankaalia",
          "400 g keräkaalia",
          "400 g porsaan kassleria"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 3 tuntia",
          "ingredients": [
            "500 g hapankaalia",
            "400 g keräkaalia",
            "400 g porsaan kassleria",
            "200 g savumakkaraa",
            "1 sipuli",
            "20 g kuivattuja sieniä",
            "2 laakerinlehteä",
            "pippuria",
            "vettä tai lientä"
          ],
          "steps": [
            "Liota sienet lämpimässä vedessä.",
            "Ruskista liha ja sipuli.",
            "Lisää hienonnettu kaali, hapankaali, sienet, mausteet ja hieman lientä.",
            "Hauduta kannen alla, kunnes liha ja kaali ovat mureita, lisää makkara loppuvaiheessa ja kuumenna kauttaaltaan."
          ]
        },
        "variants": [
          "Joissakin muunnelmissa käytetään kuivattuja luumuja ja eri lihalajeja."
        ],
        "serving": [
          "Tarjoa karkean leivän kanssa."
        ],
        "commonMistakes": [
          "Älä lisää liikaa suolaa ennen kuin olet maistanut hapankaalia ja makkaraa."
        ]
      }
    },
    "is": {
      "summary": "Langsoðinn pólskur pottréttur með súrkáli, fersku káli og kjöti.",
      "body": {
        "overview": "Kál og kjöt eru soðin saman með sveppum og kryddi í þéttan pottrétt.",
        "history": "Bigos á sér langa sögu í pólskri matarmenningu og er einkum þekktur sem vetrar- og hátíðarmatur.",
        "flavor": "Súrt, bragðmikið og oft með reykbragði.",
        "technique": "Látið réttinn malla rólega í langan tíma.",
        "essentials": [
          "500 g súrkál",
          "400 g hvítkál",
          "400 g svínahnakki"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 3 klst.",
          "ingredients": [
            "500 g súrkál",
            "400 g hvítkál",
            "400 g svínahnakki",
            "200 g reykt pylsa",
            "1 laukur",
            "20 g þurrkaðir sveppir",
            "2 lárviðarlauf",
            "pipar",
            "vatn eða soð"
          ],
          "steps": [
            "Leggið sveppina í bleyti í heitu vatni.",
            "Brúnið kjöt og lauk.",
            "Bætið söxuðu káli, súrkáli, sveppum, kryddi og smá soði við.",
            "Látið malla undir loki þar til kjötið og kálið eru meyr, bætið pylsunni við undir lokin og hitið í gegn."
          ]
        },
        "variants": [
          "Þurrkaðar sveskjur og mismunandi kjöttegundir eru notaðar í sumum afbrigðum."
        ],
        "serving": [
          "Berið fram með grófu brauði."
        ],
        "commonMistakes": [
          "Bætið ekki of miklu salti við áður en súrkálið og pylsan hafa verið smökkuð."
        ]
      }
    }
  },
  "zurek": {
    "nn": {
      "summary": "Polsk syrleg suppe basert på fermentert mjøl, ofte rug.",
      "body": {
        "overview": "Krafta blir smaksett med zakwas og ofte servert med pølse og egg.",
        "history": "Żur og żurek har sterke tradisjonar i Polen, òg ved påskefeiringa. Namnebruk og mjøltype varierer regionalt.",
        "flavor": "Syrleg, fyldig og aromatisk med merian.",
        "technique": "Bruk ferdig, eigna zakwas og smak til gradvis.",
        "essentials": [
          "1 l kraft",
          "300 ml ferdig rugzakwas til suppe",
          "300 g fersk kvit pølse"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min",
          "ingredients": [
            "1 l kraft",
            "300 ml ferdig rugzakwas til suppe",
            "300 g fersk kvit pølse",
            "300 g poteter",
            "2 kvitlauksfedd",
            "merian",
            "4 hardkokte egg",
            "rømme etter smak"
          ],
          "steps": [
            "Kok potetene i krafta til møre.",
            "Trekk pølsa til gjennomsteikt og skjer i skiver.",
            "Rør inn zakwas gradvis og lat suppa småkoke.",
            "Smak til med kvitlauk, merian og eventuell rømme, og server med egg og pølse."
          ]
        },
        "variants": [
          "Variant med røykt kjøt eller utan kjøt finst. Kvit barszcz er ei nærståande suppe."
        ],
        "serving": [
          "Server med brød."
        ],
        "commonMistakes": [
          "Ikkje tilset all zakwas utan å smake til syra."
        ]
      }
    },
    "sv": {
      "summary": "Polsk syrlig soppa baserad på fermenterat mjöl, ofta råg.",
      "body": {
        "overview": "Buljongen smaksätts med zakwas och serveras ofta med korv och ägg.",
        "history": "Żur och żurek har starka traditioner i Polen, även vid påskfirandet. Namnbruk och mjölsort varierar regionalt.",
        "flavor": "Syrlig, fyllig och aromatisk med mejram.",
        "technique": "Använd färdig, lämplig zakwas och smaka av gradvis.",
        "essentials": [
          "1 l buljong",
          "300 ml färdig rågzakwas för soppa",
          "300 g färsk vit korv"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min",
          "ingredients": [
            "1 l buljong",
            "300 ml färdig rågzakwas för soppa",
            "300 g färsk vit korv",
            "300 g potatis",
            "2 vitlöksklyftor",
            "mejram",
            "4 hårdkokta ägg",
            "gräddfil efter smak"
          ],
          "steps": [
            "Koka potatisen i buljongen tills den är mjuk.",
            "Sjud korven tills den är genomkokt och skär den i skivor.",
            "Rör ner zakwas gradvis och låt soppan sjuda.",
            "Smaka av med vitlök, mejram och eventuell gräddfil, servera med ägg och korv."
          ]
        },
        "variants": [
          "Varianter med rökt kött eller utan kött finns. Vit barszcz är en besläktad soppa."
        ],
        "serving": [
          "Servera med bröd."
        ],
        "commonMistakes": [
          "Tillsätt inte all zakwas utan att smaka av syran."
        ]
      }
    },
    "da": {
      "summary": "Polsk syrlig suppe baseret på fermenteret mel, ofte rug.",
      "body": {
        "overview": "Fonden smagssættes med zakwas og serveres ofte med pølse og æg.",
        "history": "Żur og żurek har stærke traditioner i Polen, også ved påskefejringen. Navnebrug og meltype varierer regionalt.",
        "flavor": "Syrlig, fyldig og aromatisk med merian.",
        "technique": "Brug færdig, egnet zakwas, og smag gradvist til.",
        "essentials": [
          "1 l fond",
          "300 ml færdig rugzakwas til suppe",
          "300 g frisk hvid pølse"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min",
          "ingredients": [
            "1 l fond",
            "300 ml færdig rugzakwas til suppe",
            "300 g frisk hvid pølse",
            "300 g kartofler",
            "2 fed hvidløg",
            "merian",
            "4 hårdkogte æg",
            "cremefraiche efter smag"
          ],
          "steps": [
            "Kog kartoflerne i fonden, til de er møre.",
            "Lad pølsen simre, til den er gennemkogt, og skær den i skiver.",
            "Rør zakwas i gradvist, og lad suppen simre.",
            "Smag til med hvidløg, merian og eventuelt cremefraiche, og servér med æg og pølse."
          ]
        },
        "variants": [
          "Der findes varianter med røget kød eller uden kød. Hvid barszcz er en beslægtet suppe."
        ],
        "serving": [
          "Servér med brød."
        ],
        "commonMistakes": [
          "Tilsæt ikke al zakwas uden at smage syren til."
        ]
      }
    },
    "fi": {
      "summary": "Puolalainen hapan keitto, jonka pohjana on hapatettu jauho, usein ruisjauho.",
      "body": {
        "overview": "Liemi maustetaan zakwas-hapatteella ja tarjotaan usein makkaran ja kananmunien kanssa.",
        "history": "Żurilla ja żurekilla on vahvat perinteet Puolassa, myös pääsiäisenä. Nimet ja jauholajit vaihtelevat alueittain.",
        "flavor": "Hapan, täyteläinen ja meiramin ansiosta aromaattinen.",
        "technique": "Käytä valmista, keittoon sopivaa zakwasia ja lisää sitä maistellen.",
        "essentials": [
          "1 l lientä",
          "300 ml valmista ruiszakwasia keittoon",
          "300 g tuoretta valkoista raakamakkaraa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min",
          "ingredients": [
            "1 l lientä",
            "300 ml valmista ruiszakwasia keittoon",
            "300 g tuoretta valkoista raakamakkaraa",
            "300 g perunoita",
            "2 valkosipulinkynttä",
            "meiramia",
            "4 kovaksi keitettyä kananmunaa",
            "smetanaa maun mukaan"
          ],
          "steps": [
            "Keitä perunat liemessä pehmeiksi.",
            "Hauduta makkara läpikypsäksi ja viipaloi se.",
            "Sekoita zakwas vähitellen joukkoon ja hauduta keittoa.",
            "Mausta valkosipulilla, meiramilla ja halutessasi smetanalla, tarjoa kananmunien ja makkaran kanssa."
          ]
        },
        "variants": [
          "On savulihaa sisältäviä ja lihattomia muunnelmia. Valkoinen barszcz on samankaltainen keitto."
        ],
        "serving": [
          "Tarjoa leivän kanssa."
        ],
        "commonMistakes": [
          "Älä lisää kaikkea zakwasia maistamatta happamuutta."
        ]
      }
    },
    "is": {
      "summary": "Súr pólsk súpa úr gerjuðu mjöli, oft rúgmjöli.",
      "body": {
        "overview": "Soðið er bragðbætt með zakwas og oft borið fram með pylsu og eggjum.",
        "history": "Żur og żurek eiga sér sterkar hefðir í Póllandi, einnig um páska. Heiti og mjöltegundir eru mismunandi eftir svæðum.",
        "flavor": "Súrt, bragðmikið og ilmandi af marjoram.",
        "technique": "Notið tilbúið zakwas sem hentar í súpu og smakkið til smám saman.",
        "essentials": [
          "1 l soð",
          "300 ml tilbúið rúgzakwas fyrir súpu",
          "300 g fersk hvít pylsa"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín.",
          "ingredients": [
            "1 l soð",
            "300 ml tilbúið rúgzakwas fyrir súpu",
            "300 g fersk hvít pylsa",
            "300 g kartöflur",
            "2 hvítlauksrif",
            "marjoram",
            "4 harðsoðin egg",
            "sýrður rjómi eftir smekk"
          ],
          "steps": [
            "Sjóðið kartöflurnar í soðinu þar til þær eru mjúkar.",
            "Látið pylsuna malla þar til hún er gegnsoðin og skerið í sneiðar.",
            "Hrærið zakwas smám saman saman við og látið súpuna malla.",
            "Smakkið til með hvítlauk, marjoram og sýrðum rjóma ef vill, berið fram með eggjum og pylsu."
          ]
        },
        "variants": [
          "Til eru afbrigði með reyktu kjöti eða án kjöts. Hvítt barszcz er skyld súpa."
        ],
        "serving": [
          "Berið fram með brauði."
        ],
        "commonMistakes": [
          "Bætið ekki öllu zakwas við án þess að smakka sýruna til."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
