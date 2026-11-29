import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave1 = {
  "sambar": {
    "nn": {
      "summary": "Sørindisk linsegryte med grønsaker, tamarind og krydder.",
      "body": {
        "overview": "Toor dal gjev fylde, medan tamarind gjev syre.",
        "history": "Sambar er vanleg til ris, idli og dosa i sørindiske kjøkken.",
        "flavor": "Syrleg, krydra og fyldig.",
        "technique": "Kok linsene møre før du tilset tamarind; fres krydderet separat.",
        "essentials": [
          "200 g toor dal",
          "300 g grønsaker",
          "1 ss tamarindpasta"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min",
          "ingredients": [
            "200 g toor dal",
            "300 g grønsaker",
            "1 ss tamarindpasta",
            "2 ts sambar masala",
            "1 ts sennepsfrø",
            "karriblad",
            "olje og salt"
          ],
          "steps": [
            "Kok linsene møre i vatn.",
            "Kok grønsakene med krydder og tamarind.",
            "Bland inn linsene og smak til.",
            "Fres sennepsfrø og karriblad i olje og hell over."
          ]
        },
        "variants": [
          "Udupi-sambar og variantar med kokos."
        ],
        "serving": [
          "Server med ris, dosa eller idli."
        ],
        "commonMistakes": [
          "Ikkje tilset tamarind før linsene er møre."
        ]
      }
    },
    "sv": {
      "summary": "Sydindisk linsgryta med grönsaker, tamarind och kryddor.",
      "body": {
        "overview": "Toor dal ger fyllighet, medan tamarind ger syra.",
        "history": "Sambar är ett vanligt tillbehör till ris, idli och dosa i sydindiska kök.",
        "flavor": "Syrlig, kryddig och fyllig.",
        "technique": "Koka linserna mjuka innan tamarind tillsätts; fräs kryddorna separat.",
        "essentials": [
          "200 g toor dal",
          "300 g grönsaker",
          "1 msk tamarindpasta"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min",
          "ingredients": [
            "200 g toor dal",
            "300 g grönsaker",
            "1 msk tamarindpasta",
            "2 tsk sambar masala",
            "1 tsk senapsfrön",
            "curryblad",
            "olja och salt"
          ],
          "steps": [
            "Koka linserna mjuka i vatten.",
            "Koka grönsakerna med kryddor och tamarind.",
            "Blanda i linserna och smaka av.",
            "Fräs senapsfrön och curryblad i olja och häll över."
          ]
        },
        "variants": [
          "Udupi-sambar och varianter med kokos."
        ],
        "serving": [
          "Servera med ris, dosa eller idli."
        ],
        "commonMistakes": [
          "Tillsätt inte tamarind förrän linserna är mjuka."
        ]
      }
    },
    "da": {
      "summary": "Sydindisk linsegryde med grøntsager, tamarind og krydderier.",
      "body": {
        "overview": "Toor dal giver fylde, mens tamarind giver syrlighed.",
        "history": "Sambar er almindeligt tilbehør til ris, idli og dosa i sydindiske køkkener.",
        "flavor": "Syrlig, krydret og fyldig.",
        "technique": "Kog linserne møre, før tamarind tilsættes; rist krydderierne separat i olie.",
        "essentials": [
          "200 g toor dal",
          "300 g grøntsager",
          "1 spsk tamarindpasta"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min",
          "ingredients": [
            "200 g toor dal",
            "300 g grøntsager",
            "1 spsk tamarindpasta",
            "2 tsk sambar masala",
            "1 tsk sennepsfrø",
            "karryblade",
            "olie og salt"
          ],
          "steps": [
            "Kog linserne møre i vand.",
            "Kog grøntsagerne med krydderier og tamarind.",
            "Bland linserne i, og smag til.",
            "Rist sennepsfrø og karryblade i olie, og hæld over."
          ]
        },
        "variants": [
          "Udupi-sambar og varianter med kokos."
        ],
        "serving": [
          "Servér med ris, dosa eller idli."
        ],
        "commonMistakes": [
          "Tilsæt ikke tamarind, før linserne er møre."
        ]
      }
    },
    "fi": {
      "summary": "Eteläintialainen linssipata, jossa on kasviksia, tamarindia ja mausteita.",
      "body": {
        "overview": "Toor dal tuo täyteläisyyttä ja tamarindi happamuutta.",
        "history": "Sambar on Etelä-Intiassa tavallinen riisin, idlin ja dosan lisuke.",
        "flavor": "Hapan, mausteinen ja täyteläinen.",
        "technique": "Keitä linssit pehmeiksi ennen tamarindin lisäämistä; kuullota mausteet erikseen.",
        "essentials": [
          "200 g toor dalia",
          "300 g kasviksia",
          "1 rkl tamarinditahnaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min",
          "ingredients": [
            "200 g toor dalia",
            "300 g kasviksia",
            "1 rkl tamarinditahnaa",
            "2 tl sambar masalaa",
            "1 tl sinapinsiemeniä",
            "currynlehtiä",
            "öljyä ja suolaa"
          ],
          "steps": [
            "Keitä linssit vedessä pehmeiksi.",
            "Keitä kasvikset mausteiden ja tamarindin kanssa.",
            "Sekoita linssit joukkoon ja mausta.",
            "Kuullota sinapinsiemenet ja currynlehdet öljyssä ja kaada päälle."
          ]
        },
        "variants": [
          "Udupi-sambar ja kookosta sisältävät muunnelmat."
        ],
        "serving": [
          "Tarjoa riisin, dosan tai idlin kanssa."
        ],
        "commonMistakes": [
          "Älä lisää tamarindia ennen kuin linssit ovat pehmeitä."
        ]
      }
    },
    "is": {
      "summary": "Suðurindískur linsubaunaréttur með grænmeti, tamarind og kryddi.",
      "body": {
        "overview": "Toor dal gefur fyllingu en tamarind gefur sýru.",
        "history": "Sambar er algengt meðlæti með hrísgrjónum, idli og dosa í suðurindískri matargerð.",
        "flavor": "Súr, kryddaður og bragðmikill.",
        "technique": "Sjóðið linsurnar þar til þær eru mjúkar áður en tamarind er bætt við; steikið kryddið sér.",
        "essentials": [
          "200 g toor dal",
          "300 g grænmeti",
          "1 msk tamarindmauk"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín.",
          "ingredients": [
            "200 g toor dal",
            "300 g grænmeti",
            "1 msk tamarindmauk",
            "2 tsk sambar masala",
            "1 tsk sinnepsfræ",
            "karrílauf",
            "olía og salt"
          ],
          "steps": [
            "Sjóðið linsurnar í vatni þar til þær eru mjúkar.",
            "Sjóðið grænmetið með kryddi og tamarind.",
            "Blandið linsunum saman við og smakkið til.",
            "Steikið sinnepsfræ og karrílauf í olíu og hellið yfir."
          ]
        },
        "variants": [
          "Udupi-sambar og afbrigði með kókos."
        ],
        "serving": [
          "Berið fram með hrísgrjónum, dosa eða idli."
        ],
        "commonMistakes": [
          "Bætið ekki tamarind við fyrr en linsurnar eru mjúkar."
        ]
      }
    }
  },
  "idli": {
    "nn": {
      "summary": "Mjuk, dampa riskake av fermentert ris og urad dal.",
      "body": {
        "overview": "Fermentert røre blir dampa i små former utan steikjeskorpe.",
        "history": "Idli er ein etablert frukostrett i Sør-India.",
        "flavor": "Mildt syrleg og luftig.",
        "technique": "Lat røra fermentere før ho blir dampa.",
        "essentials": [
          "300 g idliris",
          "100 g urad dal",
          "vatn"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min + bløytlegging og fermentering",
          "ingredients": [
            "300 g idliris",
            "100 g urad dal",
            "vatn",
            "salt"
          ],
          "steps": [
            "Bløytlegg ris og dal kvar for seg i fire timar.",
            "Mal kvar del med vatn og bland.",
            "Fermenter til røra er luftig.",
            "Damp i smurde former i 10–15 minutt."
          ]
        },
        "variants": [
          "Rava idli med semulegryn."
        ],
        "serving": [
          "Server varm med sambar og kokoschutney."
        ],
        "commonMistakes": [
          "Ikkje overfyll dampformene."
        ]
      }
    },
    "sv": {
      "summary": "Mjuka, ångkokta riskakor av fermenterat ris och urad dal.",
      "body": {
        "overview": "Fermenterad smet ångkokas i små formar utan stekyta.",
        "history": "Idli är en etablerad frukosträtt i Sydindien.",
        "flavor": "Milt syrlig och luftig.",
        "technique": "Låt smeten fermentera innan den ångkokas.",
        "essentials": [
          "300 g idliris",
          "100 g urad dal",
          "vatten"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min + blötläggning och fermentering",
          "ingredients": [
            "300 g idliris",
            "100 g urad dal",
            "vatten",
            "salt"
          ],
          "steps": [
            "Blötlägg ris och dal separat i fyra timmar.",
            "Mal varje del med vatten och blanda.",
            "Fermentera tills smeten är luftig.",
            "Ångkoka i smorda formar i 10–15 minuter."
          ]
        },
        "variants": [
          "Rava idli med mannagryn."
        ],
        "serving": [
          "Servera varm med sambar och kokoschutney."
        ],
        "commonMistakes": [
          "Överfyll inte ångformarna."
        ]
      }
    },
    "da": {
      "summary": "Bløde, dampede riskager af fermenteret ris og urad dal.",
      "body": {
        "overview": "Fermenteret dej dampes i små forme uden stegeskorpe.",
        "history": "Idli er en etableret morgenmadsret i Sydindien.",
        "flavor": "Mildt syrlig og luftig.",
        "technique": "Lad dejen fermentere, før den dampes.",
        "essentials": [
          "300 g idliris",
          "100 g urad dal",
          "vand"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min + iblødsætning og fermentering",
          "ingredients": [
            "300 g idliris",
            "100 g urad dal",
            "vand",
            "salt"
          ],
          "steps": [
            "Læg ris og dal i blød hver for sig i fire timer.",
            "Mal hver del med vand, og bland dem.",
            "Fermentér, indtil dejen er luftig.",
            "Damp i smurte forme i 10–15 minutter."
          ]
        },
        "variants": [
          "Rava idli med semulje."
        ],
        "serving": [
          "Servér varm med sambar og kokoschutney."
        ],
        "commonMistakes": [
          "Overfyld ikke dampformene."
        ]
      }
    },
    "fi": {
      "summary": "Pehmeitä höyrytettyjä riisikakkuja fermentoidusta riisistä ja urad dalista.",
      "body": {
        "overview": "Fermentoitu taikina höyrytetään pienissä muoteissa ilman paistopintaa.",
        "history": "Idli on vakiintunut aamiaisruoka Etelä-Intiassa.",
        "flavor": "Miedosti hapan ja ilmava.",
        "technique": "Anna taikinan fermentoitua ennen höyrytystä.",
        "essentials": [
          "300 g idliriisiä",
          "100 g urad dalia",
          "vettä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min + liotus ja fermentointi",
          "ingredients": [
            "300 g idliriisiä",
            "100 g urad dalia",
            "vettä",
            "suolaa"
          ],
          "steps": [
            "Liota riisiä ja dalia erikseen neljä tuntia.",
            "Jauha kumpikin veden kanssa ja yhdistä.",
            "Fermentoi, kunnes taikina on ilmavaa.",
            "Höyrytä voidelluissa muoteissa 10–15 minuuttia."
          ]
        },
        "variants": [
          "Rava idli mannasuurimoista."
        ],
        "serving": [
          "Tarjoa lämpimänä sambarin ja kookoschutneyn kanssa."
        ],
        "commonMistakes": [
          "Älä täytä höyrytysmuotteja liian täyteen."
        ]
      }
    },
    "is": {
      "summary": "Mjúkar gufusoðnar hrísgrjónakökur úr gerjuðum hrísgrjónum og urad dal.",
      "body": {
        "overview": "Gerjað deig er gufusoðið í litlum mótum án steikarskorpu.",
        "history": "Idli er rótgróinn morgunverðarréttur í Suður-Indlandi.",
        "flavor": "Mildilega súrt og loftkennt.",
        "technique": "Látið deigið gerjast áður en það er gufusoðið.",
        "essentials": [
          "300 g idli-hrísgrjón",
          "100 g urad dal",
          "vatn"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín. + bleyting og gerjun",
          "ingredients": [
            "300 g idli-hrísgrjón",
            "100 g urad dal",
            "vatn",
            "salt"
          ],
          "steps": [
            "Leggið hrísgrjón og dal í bleyti hvort í sínu lagi í fjórar klukkustundir.",
            "Malið hvorn hluta með vatni og blandið saman.",
            "Látið gerjast þar til deigið er loftkennt.",
            "Gufusjóðið í smurðum mótum í 10–15 mínútur."
          ]
        },
        "variants": [
          "Rava idli með semúlíugrjónum."
        ],
        "serving": [
          "Berið fram heitt með sambar og kókoschutney."
        ],
        "commonMistakes": [
          "Yfirfyllið ekki gufumótin."
        ]
      }
    }
  },
  "vada": {
    "nn": {
      "summary": "Sprø sørindiske friterte kaker av belgvekstar, ofte med hol i midten.",
      "body": {
        "overview": "Medu vada blir laga av malen urad dal; andre vada nyttar andre belgvekstar.",
        "history": "Vada er vanleg som snacks og frukost i Sør-India.",
        "flavor": "Sprø utside og mjuk, krydra kjerne.",
        "technique": "Bruk minst mogleg vatn når du mel dal.",
        "essentials": [
          "250 g urad dal",
          "1 grøn chili",
          "ingefær"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min + bløytlegging",
          "ingredients": [
            "250 g urad dal",
            "1 grøn chili",
            "ingefær",
            "karriblad",
            "salt",
            "frityrolje"
          ],
          "steps": [
            "Bløytlegg dal i fire timar og lat vatnet renne av.",
            "Mal til tjukk røre og bland inn krydder.",
            "Form små ringar med fuktige hender.",
            "Friter i omgangar til dei er gylne og gjennomsteikte."
          ]
        },
        "variants": [
          "Masala vada av chana dal."
        ],
        "serving": [
          "Server med chutney eller sambar."
        ],
        "commonMistakes": [
          "For våt røre gjer ringane vanskelege å forme."
        ]
      }
    },
    "sv": {
      "summary": "Frasiga sydindiska friterade kakor av baljväxter, ofta med hål i mitten.",
      "body": {
        "overview": "Medu vada görs av malen urad dal; andra vada görs av andra baljväxter.",
        "history": "Vada är vanligt som mellanmål och frukost i Sydindien.",
        "flavor": "Frasig utsida och mjuk, kryddig kärna.",
        "technique": "Använd så lite vatten som möjligt när dal mals.",
        "essentials": [
          "250 g urad dal",
          "1 grön chili",
          "ingefära"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min + blötläggning",
          "ingredients": [
            "250 g urad dal",
            "1 grön chili",
            "ingefära",
            "curryblad",
            "salt",
            "frityrolja"
          ],
          "steps": [
            "Blötlägg dal i fyra timmar och låt rinna av.",
            "Mal till en tjock smet och blanda i kryddor.",
            "Forma små ringar med fuktiga händer.",
            "Fritera i omgångar tills de är gyllene och genomstekta."
          ]
        },
        "variants": [
          "Masala vada av chana dal."
        ],
        "serving": [
          "Servera med chutney eller sambar."
        ],
        "commonMistakes": [
          "För blöt smet gör ringarna svåra att forma."
        ]
      }
    },
    "da": {
      "summary": "Sprøde sydindiske friturestegte kager af bælgfrugter, ofte med hul i midten.",
      "body": {
        "overview": "Medu vada laves af malet urad dal; andre vada bruger andre bælgfrugter.",
        "history": "Vada er almindelig som snack og morgenmad i Sydindien.",
        "flavor": "Sprød yderside og blød, krydret kerne.",
        "technique": "Brug mindst muligt vand, når dal males.",
        "essentials": [
          "250 g urad dal",
          "1 grøn chili",
          "ingefær"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min + iblødsætning",
          "ingredients": [
            "250 g urad dal",
            "1 grøn chili",
            "ingefær",
            "karryblade",
            "salt",
            "fritureolie"
          ],
          "steps": [
            "Læg dal i blød i fire timer, og lad den dryppe af.",
            "Mal til en tyk dej, og bland krydderier i.",
            "Form små ringe med fugtige hænder.",
            "Fritér ad flere omgange, til de er gyldne og gennemstegte."
          ]
        },
        "variants": [
          "Masala vada af chana dal."
        ],
        "serving": [
          "Servér med chutney eller sambar."
        ],
        "commonMistakes": [
          "For våd dej gør ringene svære at forme."
        ]
      }
    },
    "fi": {
      "summary": "Rapeita eteläintialaisia uppopaistettuja palkokasvikakkuja, usein keskeltä reiällisiä.",
      "body": {
        "overview": "Medu vada valmistetaan jauhetusta urad dalista; muihin vadoihin käytetään muita palkokasveja.",
        "history": "Vada on tavallinen välipala ja aamiaisruoka Etelä-Intiassa.",
        "flavor": "Rapea pinta ja pehmeä, mausteinen sisus.",
        "technique": "Käytä mahdollisimman vähän vettä dalia jauhaessasi.",
        "essentials": [
          "250 g urad dalia",
          "1 vihreä chili",
          "inkivääriä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min + liotus",
          "ingredients": [
            "250 g urad dalia",
            "1 vihreä chili",
            "inkivääriä",
            "currynlehtiä",
            "suolaa",
            "uppopaistoöljyä"
          ],
          "steps": [
            "Liota dalia neljä tuntia ja valuta.",
            "Jauha paksuksi taikinaksi ja sekoita mausteet joukkoon.",
            "Muotoile pieniä renkaita kostein käsin.",
            "Uppopaista erissä kullanruskeiksi ja kypsiksi."
          ]
        },
        "variants": [
          "Masala vada chana dalista."
        ],
        "serving": [
          "Tarjoa chutneyn tai sambarin kanssa."
        ],
        "commonMistakes": [
          "Liian märästä taikinasta on vaikea muotoilla renkaita."
        ]
      }
    },
    "is": {
      "summary": "Stökkar suðurindískar djúpsteiktar baunakökur, oft með gati í miðjunni.",
      "body": {
        "overview": "Medu vada er úr möluðu urad dal; önnur vada-afbrigði eru úr öðrum belgjurtum.",
        "history": "Vada er algengt snarl og morgunverðarmatur í Suður-Indlandi.",
        "flavor": "Stökkt ytra byrði og mjúkur, kryddaður kjarni.",
        "technique": "Notið sem minnst vatn þegar dal er malað.",
        "essentials": [
          "250 g urad dal",
          "1 grænn chilipipar",
          "engifer"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín. + bleyting",
          "ingredients": [
            "250 g urad dal",
            "1 grænn chilipipar",
            "engifer",
            "karrílauf",
            "salt",
            "djúpsteikingarolía"
          ],
          "steps": [
            "Leggið dal í bleyti í fjórar klukkustundir og látið renna af því.",
            "Malið í þykkt deig og blandið kryddi saman við.",
            "Mótið litla hringi með rökum höndum.",
            "Djúpsteikið í skömmtum þar til hringirnir eru gullnir og gegnsteiktir."
          ]
        },
        "variants": [
          "Masala vada úr chana dal."
        ],
        "serving": [
          "Berið fram með chutney eða sambar."
        ],
        "commonMistakes": [
          "Of blautt deig gerir erfitt að móta hringina."
        ]
      }
    }
  },
  "naan": {
    "nn": {
      "summary": "Mjukt, omnsbakt flatbrød av kveitemjøl.",
      "body": {
        "overview": "Deigen hevar og blir steikt raskt ved høg varme.",
        "history": "Naan finst i fleire vest-, sentral- og sørasiatiske brødtradisjonar.",
        "flavor": "Mjukt med rista flekkar.",
        "technique": "Ei svært varm panne kan etterlikne noko av varmen frå ein tandoor.",
        "essentials": [
          "400 g kveitemjøl",
          "150 g yoghurt",
          "100 ml vatn"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 40 min + heving",
          "ingredients": [
            "400 g kveitemjøl",
            "150 g yoghurt",
            "100 ml vatn",
            "1 ts tørrgjær",
            "1 ts salt",
            "smør"
          ],
          "steps": [
            "Elt mjøl, yoghurt, vatn, gjær og salt.",
            "Lat deigen heve til han er luftig.",
            "Del i åtte og kjevle ut.",
            "Steik i varm panne på begge sider og pensle med smør."
          ]
        },
        "variants": [
          "Garlic naan og butter naan."
        ],
        "serving": [
          "Server varmt til gryterettar."
        ],
        "commonMistakes": [
          "Unngå for låg steikjevarme."
        ]
      }
    },
    "sv": {
      "summary": "Mjukt, ugnsbakat tunnbröd av vetemjöl.",
      "body": {
        "overview": "Degen jäser och gräddas snabbt på hög värme.",
        "history": "Naan förekommer i flera väst-, central- och sydasiatiska brödtraditioner.",
        "flavor": "Mjukt med rostade fläckar.",
        "technique": "En mycket het stekpanna kan efterlikna en del av värmen från en tandoor.",
        "essentials": [
          "400 g vetemjöl",
          "150 g yoghurt",
          "100 ml vatten"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 40 min + jäsning",
          "ingredients": [
            "400 g vetemjöl",
            "150 g yoghurt",
            "100 ml vatten",
            "1 tsk torrjäst",
            "1 tsk salt",
            "smör"
          ],
          "steps": [
            "Knåda mjöl, yoghurt, vatten, jäst och salt.",
            "Låt degen jäsa tills den är luftig.",
            "Dela i åtta och kavla ut.",
            "Grädda i het panna på båda sidor och pensla med smör."
          ]
        },
        "variants": [
          "Garlic naan och butter naan."
        ],
        "serving": [
          "Servera varmt till grytor."
        ],
        "commonMistakes": [
          "Undvik för låg stekvärme."
        ]
      }
    },
    "da": {
      "summary": "Blødt, ovnbagt fladbrød af hvedemel.",
      "body": {
        "overview": "Dejen hæver og bages hurtigt ved høj varme.",
        "history": "Naan findes i flere vest-, central- og sydasiatiske brødtraditioner.",
        "flavor": "Blødt med ristede pletter.",
        "technique": "En meget varm pande kan efterligne noget af varmen fra en tandoor.",
        "essentials": [
          "400 g hvedemel",
          "150 g yoghurt",
          "100 ml vand"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 40 min + hævning",
          "ingredients": [
            "400 g hvedemel",
            "150 g yoghurt",
            "100 ml vand",
            "1 tsk tørgær",
            "1 tsk salt",
            "smør"
          ],
          "steps": [
            "Ælt mel, yoghurt, vand, gær og salt.",
            "Lad dejen hæve, til den er luftig.",
            "Del i otte, og rul ud.",
            "Bag på en varm pande på begge sider, og pensl med smør."
          ]
        },
        "variants": [
          "Garlic naan og butter naan."
        ],
        "serving": [
          "Servér varmt til gryderetter."
        ],
        "commonMistakes": [
          "Undgå for lav stegevarme."
        ]
      }
    },
    "fi": {
      "summary": "Pehmeä uunissa paistettava vehnäjauholeipä.",
      "body": {
        "overview": "Taikina kohotetaan ja paistetaan nopeasti korkeassa lämpötilassa.",
        "history": "Naan kuuluu useisiin Länsi-, Keski- ja Etelä-Aasian leipäperinteisiin.",
        "flavor": "Pehmeä, pinnassa paahtuneita kohtia.",
        "technique": "Erittäin kuuma pannu voi jäljitellä osittain tandooriuunin kuumuutta.",
        "essentials": [
          "400 g vehnäjauhoja",
          "150 g jogurttia",
          "100 ml vettä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 40 min + kohotus",
          "ingredients": [
            "400 g vehnäjauhoja",
            "150 g jogurttia",
            "100 ml vettä",
            "1 tl kuivahiivaa",
            "1 tl suolaa",
            "voita"
          ],
          "steps": [
            "Vaivaa jauhot, jogurtti, vesi, hiiva ja suola taikinaksi.",
            "Anna taikinan kohota ilmavaksi.",
            "Jaa kahdeksaan osaan ja kauli.",
            "Paista kuumalla pannulla molemmin puolin ja voitele voilla."
          ]
        },
        "variants": [
          "Valkosipuli-naan ja voi-naan."
        ],
        "serving": [
          "Tarjoa lämpimänä pataruokien kanssa."
        ],
        "commonMistakes": [
          "Vältä liian matalaa paistolämpötilaa."
        ]
      }
    },
    "is": {
      "summary": "Mjúkt ofnbakað flatbrauð úr hveiti.",
      "body": {
        "overview": "Deigið hefast og er bakað hratt við háan hita.",
        "history": "Naan er hluti af ýmsum brauðhefðum í Vestur-, Mið- og Suður-Asíu.",
        "flavor": "Mjúkt með ristuðum blettum.",
        "technique": "Mjög heit panna getur líkt að hluta eftir hitanum í tandoor-ofni.",
        "essentials": [
          "400 g hveiti",
          "150 g jógúrt",
          "100 ml vatn"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 40 mín. + hefing",
          "ingredients": [
            "400 g hveiti",
            "150 g jógúrt",
            "100 ml vatn",
            "1 tsk þurrger",
            "1 tsk salt",
            "smjör"
          ],
          "steps": [
            "Hnoðið hveiti, jógúrt, vatn, ger og salt saman.",
            "Látið deigið hefast þar til það er loftkennt.",
            "Skiptið í átta hluta og fletjið út.",
            "Bakið á heitri pönnu á báðum hliðum og penslið með smjöri."
          ]
        },
        "variants": [
          "Hvítlauks-naan og smjör-naan."
        ],
        "serving": [
          "Berið fram heitt með pottréttum."
        ],
        "commonMistakes": [
          "Forðist of lágan steikingarhita."
        ]
      }
    }
  },
  "yakitori": {
    "nn": {
      "summary": "Japanske grillspyd med kylling.",
      "body": {
        "overview": "Små kyllingbitar blir grilla på spyd med salt eller tare-saus.",
        "history": "Yakitori er vanleg på japanske izakaya og spesialiserte grillstader.",
        "flavor": "Rista, saftig og salt eller søtleg.",
        "technique": "Skjer jamne bitar og grill til dei er gjennomsteikte.",
        "essentials": [
          "600 g kyllinglårfilet",
          "vårlauk",
          "3 ss soyasaus"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min",
          "ingredients": [
            "600 g kyllinglårfilet",
            "vårlauk",
            "3 ss soyasaus",
            "3 ss mirin",
            "1 ss sukker"
          ],
          "steps": [
            "Kok soyasaus, mirin og sukker til ein lett sirupsaktig saus.",
            "Tre kylling og vårlauk på spyd.",
            "Grill og snu jamleg.",
            "Pensle med saus mot slutten og steik kyllingen gjennom."
          ]
        },
        "variants": [
          "Shio med salt og tare med saus."
        ],
        "serving": [
          "Server med sitron eller shichimi."
        ],
        "commonMistakes": [
          "Ikkje pensle ferdig mat med saus som har vore i kontakt med rå kylling."
        ]
      }
    },
    "sv": {
      "summary": "Japanska grillspett med kyckling.",
      "body": {
        "overview": "Små kycklingbitar grillas på spett med salt eller tare-sås.",
        "history": "Yakitori är vanligt på japanska izakaya och specialiserade grillrestauranger.",
        "flavor": "Rostad, saftig och salt eller sötaktig.",
        "technique": "Skär jämnstora bitar och grilla tills de är genomstekta.",
        "essentials": [
          "600 g kycklinglårfilé",
          "salladslök",
          "3 msk soja"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min",
          "ingredients": [
            "600 g kycklinglårfilé",
            "salladslök",
            "3 msk soja",
            "3 msk mirin",
            "1 msk socker"
          ],
          "steps": [
            "Koka soja, mirin och socker till en lätt sirapsliknande sås.",
            "Trä kyckling och salladslök på spett.",
            "Grilla och vänd regelbundet.",
            "Pensla med sås mot slutet och stek kycklingen helt genomstekt."
          ]
        },
        "variants": [
          "Shio med salt och tare med sås."
        ],
        "serving": [
          "Servera med citron eller shichimi."
        ],
        "commonMistakes": [
          "Pensla inte färdig mat med sås som har varit i kontakt med rå kyckling."
        ]
      }
    },
    "da": {
      "summary": "Japanske grillspyd med kylling.",
      "body": {
        "overview": "Små kyllingestykker grilles på spyd med salt eller tare-sauce.",
        "history": "Yakitori er almindeligt på japanske izakaya og specialiserede grillrestauranter.",
        "flavor": "Ristet, saftig og salt eller sødlig.",
        "technique": "Skær ensartede stykker, og grill dem, til de er gennemstegte.",
        "essentials": [
          "600 g kyllingelårfilet",
          "forårsløg",
          "3 spsk sojasauce"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min",
          "ingredients": [
            "600 g kyllingelårfilet",
            "forårsløg",
            "3 spsk sojasauce",
            "3 spsk mirin",
            "1 spsk sukker"
          ],
          "steps": [
            "Kog sojasauce, mirin og sukker til en let sirupsagtig sauce.",
            "Træk kylling og forårsløg på spyd.",
            "Grill, og vend jævnligt.",
            "Pensl med sauce mod slutningen, og gennemsteg kyllingen."
          ]
        },
        "variants": [
          "Shio med salt og tare med sauce."
        ],
        "serving": [
          "Servér med citron eller shichimi."
        ],
        "commonMistakes": [
          "Pensl ikke færdig mad med sauce, der har været i kontakt med rå kylling."
        ]
      }
    },
    "fi": {
      "summary": "Japanilaisia grillattuja kanavartaita.",
      "body": {
        "overview": "Pienet kananpalat grillataan vartaissa suolan tai tare-kastikkeen kanssa.",
        "history": "Yakitoria tarjotaan yleisesti japanilaisissa izakaya-ravintoloissa ja erikoistuneissa grilliravintoloissa.",
        "flavor": "Paahteinen, mehukas ja suolainen tai makeahko.",
        "technique": "Leikkaa tasakokoisiksi paloiksi ja grillaa kypsiksi.",
        "essentials": [
          "600 g kanan reisifileetä",
          "kevätsipulia",
          "3 rkl soijakastiketta"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min",
          "ingredients": [
            "600 g kanan reisifileetä",
            "kevätsipulia",
            "3 rkl soijakastiketta",
            "3 rkl miriniä",
            "1 rkl sokeria"
          ],
          "steps": [
            "Keitä soijakastiketta, miriniä ja sokeria, kunnes kastike on hieman siirappimaista.",
            "Pujota kana ja kevätsipuli vartaisiin.",
            "Grillaa ja kääntele säännöllisesti.",
            "Sivele kastikkeella loppuvaiheessa ja kypsennä kana läpikypsäksi."
          ]
        },
        "variants": [
          "Shio suolalla ja tare kastikkeella."
        ],
        "serving": [
          "Tarjoa sitruunan tai shichimin kanssa."
        ],
        "commonMistakes": [
          "Älä sivele kypsää ruokaa kastikkeella, joka on ollut kosketuksissa raakaan kanaan."
        ]
      }
    },
    "is": {
      "summary": "Japönsk grillspjót með kjúklingi.",
      "body": {
        "overview": "Litlir kjúklingabitar eru grillaðir á spjótum með salti eða tare-sósu.",
        "history": "Yakitori er algengt á japönskum izakaya-krám og sérhæfðum grillstöðum.",
        "flavor": "Ristað, safaríkt og salt eða sætt á bragðið.",
        "technique": "Skerið jafnstóra bita og grillið þar til þeir eru gegnsteiktir.",
        "essentials": [
          "600 g úrbeinuð kjúklingalæri",
          "vorlaukur",
          "3 msk sojasósa"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín.",
          "ingredients": [
            "600 g úrbeinuð kjúklingalæri",
            "vorlaukur",
            "3 msk sojasósa",
            "3 msk mirin",
            "1 msk sykur"
          ],
          "steps": [
            "Sjóðið sojasósu, mirin og sykur þar til sósan er lítillega sírópskennd.",
            "Þræðið kjúkling og vorlauk á spjót.",
            "Grillið og snúið reglulega.",
            "Penslið með sósu undir lokin og gegnsteikið kjúklinginn."
          ]
        },
        "variants": [
          "Shio með salti og tare með sósu."
        ],
        "serving": [
          "Berið fram með sítrónu eða shichimi."
        ],
        "commonMistakes": [
          "Penslið ekki tilbúinn mat með sósu sem hefur komist í snertingu við hráan kjúkling."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
