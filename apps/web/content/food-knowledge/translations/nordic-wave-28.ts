import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave28 = {
  "golabki": {
    "nn": {
      "summary": "Polske kålrullar med fyll av kjøt og ris.",
      "body": {
        "overview": "Mjukna kålblad blir bretta rundt fyllet og braiserte i kraft eller saus.",
        "history": "Gołąbki er ein utbreidd polsk variant av fylte kålblad, ein tradisjon i mange europeiske kjøkken.",
        "flavor": "Mild kålsødme, fyldig kjøt og syrleg tomatsaus.",
        "technique": "Mjuk opp blada og skjer ned den tjukke midtnerven før rulling.",
        "essentials": [
          "1 hovudkål",
          "500 g kjøtdeig",
          "150 g kokt ris"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 90 min",
          "ingredients": [
            "1 hovudkål",
            "500 g kjøtdeig",
            "150 g kokt ris",
            "1 lauk",
            "400 g passata",
            "200 ml kraft",
            "salt og pepar"
          ],
          "steps": [
            "Forvell kålblada til dei er bøyelege.",
            "Bland kjøtdeig, kokt ris, finhakka lauk og krydder.",
            "Fordel fyllet på blada, brett inn sidene og rull.",
            "Legg rullane med skøyten ned i ei gryte, tilset kraft og passata og trekk under lok til fyllet er gjennomsteikt (minst 71 °C for storfe- eller svinefarse)."
          ]
        },
        "variants": [
          "Fyll med bokkveite eller sopp er andre variantar."
        ],
        "serving": [
          "Server med tomatsaus eller soppsaus."
        ],
        "commonMistakes": [
          "Ikkje riv blada ved å tvinge stive kålblad rundt fyllet."
        ]
      }
    },
    "sv": {
      "summary": "Polska kåldolmar med kött- och risfyllning.",
      "body": {
        "overview": "Mjuka kålblad viks runt fyllningen och bräseras i buljong eller sås.",
        "history": "Gołąbki är en vanlig polsk variant av fyllda kålblad, en tradition i många europeiska kök.",
        "flavor": "Mild kålsötma, fylligt kött och syrlig tomatsås.",
        "technique": "Mjuka upp bladen och skär ner den tjocka mittnerven före rullning.",
        "essentials": [
          "1 vitkålshuvud",
          "500 g köttfärs",
          "150 g kokt ris"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 90 min",
          "ingredients": [
            "1 vitkålshuvud",
            "500 g köttfärs",
            "150 g kokt ris",
            "1 lök",
            "400 g passata",
            "200 ml buljong",
            "salt och peppar"
          ],
          "steps": [
            "Förväll kålbladen tills de är böjliga.",
            "Blanda köttfärs, kokt ris, finhackad lök och kryddor.",
            "Fördela fyllningen på bladen, vik in sidorna och rulla.",
            "Lägg rullarna med skarven nedåt i en gryta, tillsätt buljong och passata och låt sjuda under lock tills fyllningen är genomstekt (minst 71 °C för nöt- eller fläskfärs)."
          ]
        },
        "variants": [
          "Fyllningar med bovete eller svamp är andra varianter."
        ],
        "serving": [
          "Servera med tomatsås eller svampsås."
        ],
        "commonMistakes": [
          "Riv inte sönder bladen genom att tvinga styva kålblad runt fyllningen."
        ]
      }
    },
    "da": {
      "summary": "Polske kålruller med fyld af kød og ris.",
      "body": {
        "overview": "Bløde kålblade foldes om fyldet og braiseres i fond eller sauce.",
        "history": "Gołąbki er en udbredt polsk variant af fyldte kålblade, en tradition i mange europæiske køkkener.",
        "flavor": "Mild kålsødme, fyldigt kød og syrlig tomatsauce.",
        "technique": "Blødgør bladene, og skær den tykke midternerve ned før rulning.",
        "essentials": [
          "1 hvidkålshoved",
          "500 g hakket kød",
          "150 g kogte ris"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 90 min",
          "ingredients": [
            "1 hvidkålshoved",
            "500 g hakket kød",
            "150 g kogte ris",
            "1 løg",
            "400 g passata",
            "200 ml fond",
            "salt og peber"
          ],
          "steps": [
            "Blanchér kålbladene, til de er bøjelige.",
            "Bland hakket kød, kogte ris, finthakket løg og krydderier.",
            "Fordel fyldet på bladene, fold siderne ind, og rul.",
            "Læg rullerne med samlingen nedad i en gryde, tilsæt fond og passata, og lad simre under låg, til fyldet er gennemtilberedt (mindst 71 °C for hakket okse- eller svinekød)."
          ]
        },
        "variants": [
          "Fyld med boghvede eller svampe er andre varianter."
        ],
        "serving": [
          "Servér med tomatsauce eller svampesauce."
        ],
        "commonMistakes": [
          "Riv ikke bladene i stykker ved at tvinge stive kålblade om fyldet."
        ]
      }
    },
    "fi": {
      "summary": "Puolalaisia kaalikääryleitä, joissa on liha-riisitäyte.",
      "body": {
        "overview": "Pehmeät kaalinlehdet taitetaan täytteen ympärille ja haudutetaan liemessä tai kastikkeessa.",
        "history": "Gołąbki on yleinen puolalainen muunnelma täytetyistä kaalinlehdistä, joita valmistetaan monissa Euroopan keittiöissä.",
        "flavor": "Kaalin mieto makeus, täyteläinen liha ja hapan tomaattikastike.",
        "technique": "Pehmennä lehdet ja ohenna paksu lehtiruoti ennen käärimistä.",
        "essentials": [
          "1 keräkaali",
          "500 g jauhelihaa",
          "150 g keitettyä riisiä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 90 min",
          "ingredients": [
            "1 keräkaali",
            "500 g jauhelihaa",
            "150 g keitettyä riisiä",
            "1 sipuli",
            "400 g passataa",
            "200 ml lientä",
            "suolaa ja pippuria"
          ],
          "steps": [
            "Ryöppää kaalinlehdet taipuisiksi.",
            "Sekoita jauheliha, keitetty riisi, hienonnettu sipuli ja mausteet.",
            "Jaa täyte lehdille, taita sivut sisään ja kääri.",
            "Aseta kääryleet saumapuoli alaspäin pataan, lisää liemi ja passata ja hauduta kannen alla läpikypsiksi (vähintään 71 °C naudan- tai porsaanjauhelihalle)."
          ]
        },
        "variants": [
          "Tattari- ja sienitäytteet ovat muita muunnelmia."
        ],
        "serving": [
          "Tarjoa tomaatti- tai sienikastikkeen kanssa."
        ],
        "commonMistakes": [
          "Älä revi lehtiä pakottamalla jäykkiä kaalinlehtiä täytteen ympärille."
        ]
      }
    },
    "is": {
      "summary": "Pólskir kálbögglar með kjöt- og hrísgrjónafyllingu.",
      "body": {
        "overview": "Mjúkum kálblöðum er vafið um fyllinguna og þau látin malla í soði eða sósu.",
        "history": "Gołąbki er algengt pólskt afbrigði fylltra kálblaða, hefðar sem er til í mörgum evrópskum eldhúsum.",
        "flavor": "Mild kálsæta, bragðmikið kjöt og súr tómatsósa.",
        "technique": "Mýkið blöðin og þynnið þykka miðæðina áður en þeim er rúllað.",
        "essentials": [
          "1 hvítkálshaus",
          "500 g hakk",
          "150 g soðin hrísgrjón"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 90 mín.",
          "ingredients": [
            "1 hvítkálshaus",
            "500 g hakk",
            "150 g soðin hrísgrjón",
            "1 laukur",
            "400 g passata",
            "200 ml soð",
            "salt og pipar"
          ],
          "steps": [
            "For­sjóðið kálblöðin þar til þau eru sveigjanleg.",
            "Blandið hakki, soðnum hrísgrjónum, fínsöxuðum lauk og kryddi saman.",
            "Dreifið fyllingunni á blöðin, brjótið hliðarnar inn og rúllið upp.",
            "Setjið bögglana í pott með samskeytin niður, bætið soði og passata við og látið malla undir loki þar til fyllingin er gegnsoðin (að minnsta kosti 71 °C fyrir nauta- eða svínahakk)."
          ]
        },
        "variants": [
          "Fylling með bókhveiti eða sveppum er annað afbrigði."
        ],
        "serving": [
          "Berið fram með tómat- eða sveppasósu."
        ],
        "commonMistakes": [
          "Rífið ekki blöðin með því að þvinga stíf kálblöð um fyllinguna."
        ]
      }
    }
  },
  "borsjtsj": {
    "nn": {
      "summary": "Raudbetebasert suppe med kraft, grønsaker og ofte kjøt.",
      "body": {
        "overview": "Raudbeter gir suppa farge og karakter. Denne heimevarianten har potet, kål og bønner.",
        "history": "Kulturen rundt ukrainsk borsjtsj blei innskriven på UNESCO-lista over immateriell kulturarv med behov for snarleg vern i 2022. Nærståande supper finst i fleire land.",
        "flavor": "Søtleg, syrleg og jordaktig.",
        "technique": "Smak til syra gradvis og lat grønsakene behalde noko struktur.",
        "essentials": [
          "400 g raudbeter",
          "300 g poteter",
          "200 g kål"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 60 min",
          "ingredients": [
            "400 g raudbeter",
            "300 g poteter",
            "200 g kål",
            "1 gulrot",
            "1 lauk",
            "200 g kokte bønner",
            "1,2 l grønsakskraft",
            "2 ss tomatpuré",
            "eddik etter smak",
            "dill"
          ],
          "steps": [
            "Fres lauk, gulrot og rivne raudbeter i litt olje med tomatpuré.",
            "Tilset kraft og poteter og kok til nesten møre.",
            "Tilset kål, raudbeteblanding og bønner, og lat småkoke til grønsakene er møre.",
            "Smak til med eddik, salt og dill."
          ]
        },
        "variants": [
          "Variant med kjøtkraft, svinekjøt eller utan animalske råvarer finst."
        ],
        "serving": [
          "Server med rømme og brød eller kvitlauksbollar."
        ],
        "commonMistakes": [
          "Ikkje tilset mykje eddik utan å smake undervegs."
        ]
      }
    },
    "sv": {
      "summary": "Rödbetsbaserad soppa med buljong, grönsaker och ofta kött.",
      "body": {
        "overview": "Rödbetor ger soppan färg och karaktär. Den här hemmavarianten innehåller potatis, kål och bönor.",
        "history": "Kulturen kring ukrainsk borsjtj skrevs 2022 in på Unescos lista över immateriella kulturarv i akut behov av skydd. Besläktade soppor finns i flera länder.",
        "flavor": "Sötaktig, syrlig och jordig.",
        "technique": "Smaka av syran gradvis och låt grönsakerna behålla viss struktur.",
        "essentials": [
          "400 g rödbetor",
          "300 g potatis",
          "200 g kål"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 60 min",
          "ingredients": [
            "400 g rödbetor",
            "300 g potatis",
            "200 g kål",
            "1 morot",
            "1 lök",
            "200 g kokta bönor",
            "1,2 l grönsaksbuljong",
            "2 msk tomatpuré",
            "vinäger efter smak",
            "dill"
          ],
          "steps": [
            "Fräs lök, morot och rivna rödbetor i lite olja med tomatpuré.",
            "Tillsätt buljong och potatis och koka tills potatisen nästan är mjuk.",
            "Tillsätt kål, rödbetsblandning och bönor och låt sjuda tills grönsakerna är mjuka.",
            "Smaka av med vinäger, salt och dill."
          ]
        },
        "variants": [
          "Varianter med köttbuljong, fläskkött eller utan animaliska råvaror finns."
        ],
        "serving": [
          "Servera med gräddfil och bröd eller vitlöksbullar."
        ],
        "commonMistakes": [
          "Tillsätt inte mycket vinäger utan att smaka av under tiden."
        ]
      }
    },
    "da": {
      "summary": "Rødbedebaseret suppe med fond, grøntsager og ofte kød.",
      "body": {
        "overview": "Rødbeder giver suppen farve og karakter. Denne hjemmevariant har kartofler, kål og bønner.",
        "history": "Kulturen omkring ukrainsk borsjtj blev i 2022 optaget på UNESCOs liste over immateriel kulturarv med akut behov for beskyttelse. Beslægtede supper findes i flere lande.",
        "flavor": "Sødlig, syrlig og jordagtig.",
        "technique": "Smag syren gradvist til, og lad grøntsagerne bevare lidt struktur.",
        "essentials": [
          "400 g rødbeder",
          "300 g kartofler",
          "200 g kål"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 60 min",
          "ingredients": [
            "400 g rødbeder",
            "300 g kartofler",
            "200 g kål",
            "1 gulerod",
            "1 løg",
            "200 g kogte bønner",
            "1,2 l grøntsagsfond",
            "2 spsk tomatpuré",
            "eddike efter smag",
            "dild"
          ],
          "steps": [
            "Svits løg, gulerod og revne rødbeder i lidt olie med tomatpuré.",
            "Tilsæt fond og kartofler, og kog, til kartoflerne næsten er møre.",
            "Tilsæt kål, rødbedeblanding og bønner, og lad simre, til grøntsagerne er møre.",
            "Smag til med eddike, salt og dild."
          ]
        },
        "variants": [
          "Varianter med kødfond, svinekød eller uden animalske råvarer findes."
        ],
        "serving": [
          "Servér med cremefraiche og brød eller hvidløgsboller."
        ],
        "commonMistakes": [
          "Tilsæt ikke meget eddike uden at smage til undervejs."
        ]
      }
    },
    "fi": {
      "summary": "Punajuuripohjainen keitto, jossa on lientä, kasviksia ja usein lihaa.",
      "body": {
        "overview": "Punajuuret antavat keitolle värin ja luonteen. Tässä kotiversiossa on perunaa, kaalia ja papuja.",
        "history": "Ukrainalaisen borssikeiton valmistuskulttuuri merkittiin vuonna 2022 Unescon kiireellistä suojelua tarvitsevan aineettoman kulttuuriperinnön luetteloon. Samankaltaisia keittoja on useissa maissa.",
        "flavor": "Makeahko, hapan ja maanläheinen.",
        "technique": "Säädä happamuutta vähitellen ja säilytä kasviksissa hieman rakennetta.",
        "essentials": [
          "400 g punajuuria",
          "300 g perunoita",
          "200 g kaalia"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 60 min",
          "ingredients": [
            "400 g punajuuria",
            "300 g perunoita",
            "200 g kaalia",
            "1 porkkana",
            "1 sipuli",
            "200 g keitettyjä papuja",
            "1,2 l kasvislientä",
            "2 rkl tomaattipyreetä",
            "etikkaa maun mukaan",
            "tilliä"
          ],
          "steps": [
            "Kuullota sipuli, porkkana ja raastetut punajuuret öljytilkassa tomaattipyreen kanssa.",
            "Lisää liemi ja perunat ja keitä lähes pehmeiksi.",
            "Lisää kaali, punajuuriseos ja pavut ja hauduta kasvikset pehmeiksi.",
            "Mausta etikalla, suolalla ja tillillä."
          ]
        },
        "variants": [
          "On lihaliemellä tai porsaanlihalla valmistettuja sekä eläinperäisistä aineksista vapaita muunnelmia."
        ],
        "serving": [
          "Tarjoa smetanan ja leivän tai valkosipulisämpylöiden kanssa."
        ],
        "commonMistakes": [
          "Älä lisää paljon etikkaa maistamatta välillä."
        ]
      }
    },
    "is": {
      "summary": "Rauðrófusúpa með soði, grænmeti og oft kjöti.",
      "body": {
        "overview": "Rauðrófur gefa súpunni lit og sérkenni. Í þessari heimaútgáfu eru kartöflur, kál og baunir.",
        "history": "Menningin í kringum úkraínskt borsjtsj var skráð árið 2022 á lista UNESCO yfir óáþreifanlegan menningararf sem þarfnast brýnna verndaraðgerða. Skyldar súpur eru til í fleiri löndum.",
        "flavor": "Sætlegt, súrt og jarðkennt.",
        "technique": "Stillið sýruna smám saman og látið grænmetið halda nokkurri áferð.",
        "essentials": [
          "400 g rauðrófur",
          "300 g kartöflur",
          "200 g kál"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 60 mín.",
          "ingredients": [
            "400 g rauðrófur",
            "300 g kartöflur",
            "200 g kál",
            "1 gulrót",
            "1 laukur",
            "200 g soðnar baunir",
            "1,2 l grænmetissoð",
            "2 msk tómatmauk",
            "edik eftir smekk",
            "dill"
          ],
          "steps": [
            "Steikið lauk, gulrót og rifnar rauðrófur í smá olíu með tómatmauki.",
            "Bætið soði og kartöflum við og sjóðið þar til kartöflurnar eru næstum mjúkar.",
            "Bætið káli, rauðrófublöndu og baunum við og látið malla þar til grænmetið er mjúkt.",
            "Smakkið til með ediki, salti og dilli."
          ]
        },
        "variants": [
          "Til eru afbrigði með kjötsoði, svínakjöti eða án dýraafurða."
        ],
        "serving": [
          "Berið fram með sýrðum rjóma og brauði eða hvítlauksbollum."
        ],
        "commonMistakes": [
          "Bætið ekki miklu ediki við án þess að smakka til á meðan."
        ]
      }
    }
  },
  "varenyky": {
    "nn": {
      "summary": "Ukrainske fylte deigpakkar som vanlegvis blir kokte.",
      "body": {
        "overview": "Ein mjøldeig omsluttar fyll av mellom anna potet, ost, kål eller bær.",
        "history": "Varenyky er ein sentral ukrainsk mattradisjon og har likskapstrekk med polske pierogi.",
        "flavor": "Mjuk deig og fyldig, mild smak i potetvarianten.",
        "technique": "Lat deigen kvile og lukk pakkane godt før koking.",
        "essentials": [
          "350 g kveitemjøl",
          "180 ml vatn",
          "1 ss olje"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 80 min",
          "ingredients": [
            "350 g kveitemjøl",
            "180 ml vatn",
            "1 ss olje",
            "500 g poteter",
            "2 lauk",
            "salt",
            "rømme til servering"
          ],
          "steps": [
            "Elt mjøl, vatn, olje og salt til glatt deig og lat kvile.",
            "Kok potetene og mos dei med halvparten av den steikte lauken.",
            "Kjevle ut deigen, stikk ut runde emne og brett rundt avkjølt fyll.",
            "Kok i omgangar i salta vatn til deigen er gjennomkokt."
          ]
        },
        "variants": [
          "Fyll med surkål, ferskost eller kirsebær gir ulike salte og søte rettar."
        ],
        "serving": [
          "Server potetvarenyky med steikt lauk og rømme."
        ],
        "commonMistakes": [
          "Ikkje overfyll pakkane."
        ]
      }
    },
    "sv": {
      "summary": "Ukrainska fyllda degknyten som vanligen kokas.",
      "body": {
        "overview": "En mjöldeg omsluter fyllningar av bland annat potatis, ost, kål eller bär.",
        "history": "Varenyky är en central ukrainsk mattradition och liknar polska pierogi.",
        "flavor": "Mjuk deg och fyllig, mild smak i potatisvarianten.",
        "technique": "Låt degen vila och förslut knytena ordentligt före kokning.",
        "essentials": [
          "350 g vetemjöl",
          "180 ml vatten",
          "1 msk olja"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 80 min",
          "ingredients": [
            "350 g vetemjöl",
            "180 ml vatten",
            "1 msk olja",
            "500 g potatis",
            "2 lökar",
            "salt",
            "gräddfil till servering"
          ],
          "steps": [
            "Knåda mjöl, vatten, olja och salt till en slät deg och låt vila.",
            "Koka potatisen och mosa den med hälften av den stekta löken.",
            "Kavla ut degen, stansa ut rundlar och vik runt avsvalnad fyllning.",
            "Koka i omgångar i saltat vatten tills degen är genomkokt."
          ]
        },
        "variants": [
          "Fyllningar med surkål, färskost eller körsbär ger olika salta och söta rätter."
        ],
        "serving": [
          "Servera potatisvarenyky med stekt lök och gräddfil."
        ],
        "commonMistakes": [
          "Överfyll inte knytena."
        ]
      }
    },
    "da": {
      "summary": "Ukrainske fyldte dejpakker, som normalt koges.",
      "body": {
        "overview": "En meldej omslutter fyld af blandt andet kartofler, ost, kål eller bær.",
        "history": "Varenyky er en central ukrainsk madtradition og har lighedstræk med polske pierogi.",
        "flavor": "Blød dej og fyldig, mild smag i kartoffelvarianten.",
        "technique": "Lad dejen hvile, og luk pakkerne godt før kogning.",
        "essentials": [
          "350 g hvedemel",
          "180 ml vand",
          "1 spsk olie"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 80 min",
          "ingredients": [
            "350 g hvedemel",
            "180 ml vand",
            "1 spsk olie",
            "500 g kartofler",
            "2 løg",
            "salt",
            "cremefraiche til servering"
          ],
          "steps": [
            "Ælt mel, vand, olie og salt til en glat dej, og lad hvile.",
            "Kog kartoflerne, og mos dem med halvdelen af de stegte løg.",
            "Rul dejen ud, stik cirkler ud, og fold dem om afkølet fyld.",
            "Kog ad flere omgange i saltet vand, til dejen er gennemkogt."
          ]
        },
        "variants": [
          "Fyld med surkål, friskost eller kirsebær giver forskellige salte og søde retter."
        ],
        "serving": [
          "Servér kartoffelvarenyky med stegte løg og cremefraiche."
        ],
        "commonMistakes": [
          "Overfyld ikke pakkerne."
        ]
      }
    },
    "fi": {
      "summary": "Ukrainalaisia täytettyjä taikinanyyttejä, jotka yleensä keitetään.",
      "body": {
        "overview": "Jauhotaikina ympäröi esimerkiksi perunasta, juustosta, kaalista tai marjoista valmistetun täytteen.",
        "history": "Varenyky on keskeinen ukrainalainen ruokaperinne, joka muistuttaa puolalaisia pierogeja.",
        "flavor": "Pehmeä taikina ja perunaversiossa täyteläinen, mieto maku.",
        "technique": "Anna taikinan levätä ja sulje nyytit huolellisesti ennen keittämistä.",
        "essentials": [
          "350 g vehnäjauhoja",
          "180 ml vettä",
          "1 rkl öljyä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 80 min",
          "ingredients": [
            "350 g vehnäjauhoja",
            "180 ml vettä",
            "1 rkl öljyä",
            "500 g perunoita",
            "2 sipulia",
            "suolaa",
            "smetanaa tarjoiluun"
          ],
          "steps": [
            "Vaivaa jauhot, vesi, öljy ja suola tasaiseksi taikinaksi ja anna levätä.",
            "Keitä perunat ja soseuta ne puolen paistetun sipulimäärän kanssa.",
            "Kauli taikina, leikkaa pyörylöitä ja taita jäähtyneen täytteen ympärille.",
            "Keitä erissä suolatussa vedessä, kunnes taikina on läpikypsää."
          ]
        },
        "variants": [
          "Hapankaali-, tuorejuusto- tai kirsikkatäytteistä syntyy erilaisia suolaisia ja makeita ruokia."
        ],
        "serving": [
          "Tarjoa perunavarenykyt paistetun sipulin ja smetanan kanssa."
        ],
        "commonMistakes": [
          "Älä täytä nyyttejä liikaa."
        ]
      }
    },
    "is": {
      "summary": "Úkraínskir fylltir deigbögglar sem venjulega eru soðnir.",
      "body": {
        "overview": "Hveitideig umlykur fyllingu úr meðal annars kartöflum, osti, káli eða berjum.",
        "history": "Varenyky er mikilvæg úkraínsk matarhefð sem líkist pólskum pierogi.",
        "flavor": "Mjúkt deig og milt, bragðmikið kartöflufylli.",
        "technique": "Látið deigið hvíla og lokið bögglunum vel fyrir suðu.",
        "essentials": [
          "350 g hveiti",
          "180 ml vatn",
          "1 msk olía"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 80 mín.",
          "ingredients": [
            "350 g hveiti",
            "180 ml vatn",
            "1 msk olía",
            "500 g kartöflur",
            "2 laukar",
            "salt",
            "sýrður rjómi til framreiðslu"
          ],
          "steps": [
            "Hnoðið hveiti, vatn, olíu og salt í slétt deig og látið hvíla.",
            "Sjóðið kartöflurnar og stappið með helmingnum af steikta lauknum.",
            "Fletjið deigið út, skerið út hringi og brjótið um kælda fyllingu.",
            "Sjóðið í skömmtum í söltu vatni þar til deigið er gegnsoðið."
          ]
        },
        "variants": [
          "Fylling með súrkáli, ferskosti eða kirsuberjum gefur ólíka salta og sæta rétti."
        ],
        "serving": [
          "Berið kartöfluvarenyky fram með steiktum lauk og sýrðum rjóma."
        ],
        "commonMistakes": [
          "Yfirfyllið ekki bögglana."
        ]
      }
    }
  },
  "khachapuri": {
    "nn": {
      "summary": "Georgisk brød fylt med ost.",
      "body": {
        "overview": "Det finst fleire regionale former, mellom anna runde ostefylte brød og båtforma brød frå Adsjaria.",
        "history": "Khachapuri er ein sentral del av georgisk matkultur med tydelege regionale særpreg.",
        "flavor": "Fyldig, salt og mjukt med gyllen brødskorpe.",
        "technique": "Bruk ein elastisk gjærdeig og ost som smeltar godt.",
        "essentials": [
          "400 g kveitemjøl",
          "250 ml vatn",
          "5 g tørrgjær"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "2 brød",
          "time": "ca. 45 min + heving",
          "ingredients": [
            "400 g kveitemjøl",
            "250 ml vatn",
            "5 g tørrgjær",
            "1 ts salt",
            "250 g mozzarella",
            "150 g feta",
            "2 egg",
            "smør"
          ],
          "steps": [
            "Elt mjøl, vatn, gjær og salt og lat deigen heve til omtrent dobbel storleik.",
            "Del i to, kjevle ut og form båtforma brød med oppbretta kantar.",
            "Fordel riven ost og steik ved 220 °C til gylne.",
            "Knekk eit egg i kvar båt mot slutten og steik vidare til egget har stivna. Topp med litt smør."
          ]
        },
        "variants": [
          "Imeruli er rundt og fylt med ost, medan adjaruli har open båtform. Mozzarella og feta er heimealternativ til georgiske ostar."
        ],
        "serving": [
          "Server varmt, gjerne delt mellom fleire."
        ],
        "commonMistakes": [
          "Ikkje fyll brøda så mykje at osten renn ut."
        ]
      }
    },
    "sv": {
      "summary": "Georgiskt bröd fyllt med ost.",
      "body": {
        "overview": "Det finns flera regionala former, bland annat runda ostfyllda bröd och båtformade bröd från Adzjarien.",
        "history": "Khachapuri är en central del av georgisk matkultur med tydliga regionala särdrag.",
        "flavor": "Fylligt, salt och mjukt med gyllene brödskorpa.",
        "technique": "Använd en elastisk jästdeg och ost som smälter bra.",
        "essentials": [
          "400 g vetemjöl",
          "250 ml vatten",
          "5 g torrjäst"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "2 bröd",
          "time": "ca 45 min + jäsning",
          "ingredients": [
            "400 g vetemjöl",
            "250 ml vatten",
            "5 g torrjäst",
            "1 tsk salt",
            "250 g mozzarella",
            "150 g fetaost",
            "2 ägg",
            "smör"
          ],
          "steps": [
            "Knåda mjöl, vatten, jäst och salt och låt degen jäsa till ungefär dubbel storlek.",
            "Dela i två, kavla ut och forma båtformade bröd med uppvikta kanter.",
            "Fördela riven ost och grädda vid 220 °C tills bröden är gyllene.",
            "Knäck ett ägg i varje båt mot slutet och grädda vidare tills ägget stelnat. Toppa med lite smör."
          ]
        },
        "variants": [
          "Imeruli är runt och ostfyllt, medan adjaruli har öppen båtform. Mozzarella och fetaost är hemmavarianter av georgiska ostar."
        ],
        "serving": [
          "Servera varmt, gärna delat mellan flera."
        ],
        "commonMistakes": [
          "Fyll inte bröden så mycket att osten rinner ut."
        ]
      }
    },
    "da": {
      "summary": "Georgisk brød fyldt med ost.",
      "body": {
        "overview": "Der findes flere regionale former, blandt andet runde ostefyldte brød og bådformede brød fra Adsjarien.",
        "history": "Khachapuri er en central del af georgisk madkultur med tydelige regionale særpræg.",
        "flavor": "Fyldigt, salt og blødt med gylden brødskorpe.",
        "technique": "Brug en elastisk gærdej og ost, der smelter godt.",
        "essentials": [
          "400 g hvedemel",
          "250 ml vand",
          "5 g tørgær"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "2 brød",
          "time": "ca. 45 min + hævning",
          "ingredients": [
            "400 g hvedemel",
            "250 ml vand",
            "5 g tørgær",
            "1 tsk salt",
            "250 g mozzarella",
            "150 g feta",
            "2 æg",
            "smør"
          ],
          "steps": [
            "Ælt mel, vand, gær og salt, og lad dejen hæve til omtrent dobbelt størrelse.",
            "Del i to, rul ud, og form bådformede brød med opfoldede kanter.",
            "Fordel revet ost, og bag ved 220 °C, til brødene er gyldne.",
            "Slå et æg ud i hver båd mod slutningen, og bag videre, til ægget har sat sig. Top med lidt smør."
          ]
        },
        "variants": [
          "Imeruli er rundt og fyldt med ost, mens adjaruli har åben bådform. Mozzarella og feta er alternativer til georgiske oste i hjemmekøkkenet."
        ],
        "serving": [
          "Servér varmt, gerne delt mellem flere."
        ],
        "commonMistakes": [
          "Fyld ikke brødene så meget, at osten løber ud."
        ]
      }
    },
    "fi": {
      "summary": "Georgialainen juustotäytteinen leipä.",
      "body": {
        "overview": "On useita alueellisia muotoja, kuten pyöreitä juustotäytteisiä leipiä ja Adžarian venemäisiä leipiä.",
        "history": "Khachapuri on keskeinen osa georgialaista ruokakulttuuria, jossa on selviä alueellisia erityispiirteitä.",
        "flavor": "Täyteläinen, suolainen ja pehmeä, kullanruskea kuori.",
        "technique": "Käytä kimmoisaa hiivataikinaa ja hyvin sulavaa juustoa.",
        "essentials": [
          "400 g vehnäjauhoja",
          "250 ml vettä",
          "5 g kuivahiivaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "2 leipää",
          "time": "noin 45 min + kohotus",
          "ingredients": [
            "400 g vehnäjauhoja",
            "250 ml vettä",
            "5 g kuivahiivaa",
            "1 tl suolaa",
            "250 g mozzarellaa",
            "150 g fetaa",
            "2 kananmunaa",
            "voita"
          ],
          "steps": [
            "Vaivaa jauhot, vesi, hiiva ja suola taikinaksi ja anna kohota noin kaksinkertaiseksi.",
            "Jaa kahtia, kauli ja muotoile venemäiset leivät, joiden reunat on taitettu ylös.",
            "Jaa juustoraaste leiville ja paista 220 °C:ssa kullanruskeiksi.",
            "Riko loppuvaiheessa muna jokaiseen veneeseen ja paista, kunnes muna on hyytynyt. Lisää hieman voita."
          ]
        },
        "variants": [
          "Imeruli on pyöreä ja juustotäytteinen, adjaruli avoin ja venemäinen. Mozzarella ja feta ovat kotikeittiön korvikkeita georgialaisille juustoille."
        ],
        "serving": [
          "Tarjoa lämpimänä, mielellään jaettavaksi."
        ],
        "commonMistakes": [
          "Älä täytä leipiä niin paljon, että juusto valuu ulos."
        ]
      }
    },
    "is": {
      "summary": "Georgískt brauð fyllt með osti.",
      "body": {
        "overview": "Til eru nokkur svæðisbundin form, meðal annars kringlótt ostafyllt brauð og bátslaga brauð frá Adsjaríu.",
        "history": "Khachapuri er mikilvægur hluti georgískrar matarmenningar með skýrum svæðisbundnum sérkennum.",
        "flavor": "Bragðmikið, salt og mjúkt með gullinni brauðskorpu.",
        "technique": "Notið teygjanlegt gerdeig og ost sem bráðnar vel.",
        "essentials": [
          "400 g hveiti",
          "250 ml vatn",
          "5 g þurrger"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "2 brauð",
          "time": "um 45 mín. + hefing",
          "ingredients": [
            "400 g hveiti",
            "250 ml vatn",
            "5 g þurrger",
            "1 tsk salt",
            "250 g mozzarella",
            "150 g fetaostur",
            "2 egg",
            "smjör"
          ],
          "steps": [
            "Hnoðið hveiti, vatn, ger og salt og látið deigið hefast í um það bil tvöfalda stærð.",
            "Skiptið í tvennt, fletjið út og mótið bátslaga brauð með uppbrettum köntum.",
            "Dreifið rifnum osti yfir og bakið við 220 °C þar til brauðin eru gullin.",
            "Brjótið egg í hvorn bát undir lokin og bakið áfram þar til eggið hefur stífnað. Setjið smá smjör ofan á."
          ]
        },
        "variants": [
          "Imeruli er kringlótt og fyllt með osti en adjaruli er opið og bátslaga. Mozzarella og fetaostur koma í stað georgískra osta í heimaútgáfunni."
        ],
        "serving": [
          "Berið fram heitt, gjarnan til að deila."
        ],
        "commonMistakes": [
          "Fyllið brauðin ekki svo mikið að osturinn renni út."
        ]
      }
    }
  },
  "khinkali": {
    "nn": {
      "summary": "Store kokte georgiske deigpakkar med saftig fyll og kraft inni.",
      "body": {
        "overview": "Ein fast mjøldeig blir bretta i faldar rundt kjøtfyll med tilsett væske.",
        "history": "Khinkali har sterke tradisjonar i georgiske fjellregionar og finst i fleire regionale utgåver.",
        "flavor": "Saftig, peparprega og fyldig.",
        "technique": "Forsegl deigen godt og hald kjøtfyllet kjølig under forminga.",
        "essentials": [
          "400 g kveitemjøl",
          "200 ml vatn",
          "1 ts salt"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 90 min",
          "ingredients": [
            "400 g kveitemjøl",
            "200 ml vatn",
            "1 ts salt",
            "400 g kjøtdeig",
            "1 lauk",
            "100 ml kald kraft",
            "pepar",
            "koriander etter smak"
          ],
          "steps": [
            "Elt mjøl, vatn og salt til fast deig og lat kvile.",
            "Bland kjøtdeig, finhakka lauk, krydder og kald kraft gradvis.",
            "Kjevle ut deigen, stikk ut store sirklar, fyll og saml kantane i faldar.",
            "Kok i omgangar i salta vatn til deigen og kjøtfyllet er gjennomkokte (minst 71 °C for storfe- eller svinefarse)."
          ]
        },
        "variants": [
          "Fjell- og byvariantar kan ha ulike urter og kjøtslag, og soppfyll finst òg."
        ],
        "serving": [
          "Server med svart pepar. Lat krafta kjøle seg litt før første bit."
        ],
        "commonMistakes": [
          "Unngå hol i deigen og for mykje væske i fyllet."
        ]
      }
    },
    "sv": {
      "summary": "Stora kokta georgiska degknyten med saftig fyllning och buljong inuti.",
      "body": {
        "overview": "En fast mjöldeg veckas runt köttfyllning med tillsatt vätska.",
        "history": "Khinkali har starka traditioner i georgiska bergsregioner och finns i flera regionala varianter.",
        "flavor": "Saftig, pepprig och fyllig.",
        "technique": "Förslut degen ordentligt och håll köttfyllningen kall under formningen.",
        "essentials": [
          "400 g vetemjöl",
          "200 ml vatten",
          "1 tsk salt"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 90 min",
          "ingredients": [
            "400 g vetemjöl",
            "200 ml vatten",
            "1 tsk salt",
            "400 g köttfärs",
            "1 lök",
            "100 ml kall buljong",
            "peppar",
            "koriander efter smak"
          ],
          "steps": [
            "Knåda mjöl, vatten och salt till en fast deg och låt vila.",
            "Blanda köttfärs, finhackad lök, kryddor och kall buljong gradvis.",
            "Kavla ut degen, stansa ut stora rundlar, fyll och samla kanterna i veck.",
            "Koka i omgångar i saltat vatten tills degen och köttfyllningen är genomkokta (minst 71 °C för nöt- eller fläskfärs)."
          ]
        },
        "variants": [
          "Bergs- och stadsvarianter kan ha olika örter och köttslag, och svampfyllning finns också."
        ],
        "serving": [
          "Servera med svartpeppar. Låt buljongen svalna lite före första tuggan."
        ],
        "commonMistakes": [
          "Undvik hål i degen och för mycket vätska i fyllningen."
        ]
      }
    },
    "da": {
      "summary": "Store kogte georgiske dejpakker med saftigt fyld og fond indeni.",
      "body": {
        "overview": "En fast meldej foldes i folder om kødfyld med tilsat væske.",
        "history": "Khinkali har stærke traditioner i georgiske bjergregioner og findes i flere regionale udgaver.",
        "flavor": "Saftig, peberpræget og fyldig.",
        "technique": "Forsegl dejen godt, og hold kødfyldet køligt under formningen.",
        "essentials": [
          "400 g hvedemel",
          "200 ml vand",
          "1 tsk salt"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 90 min",
          "ingredients": [
            "400 g hvedemel",
            "200 ml vand",
            "1 tsk salt",
            "400 g hakket kød",
            "1 løg",
            "100 ml kold fond",
            "peber",
            "koriander efter smag"
          ],
          "steps": [
            "Ælt mel, vand og salt til fast dej, og lad hvile.",
            "Bland hakket kød, finthakket løg, krydderier og kold fond gradvist.",
            "Rul dejen ud, stik store cirkler ud, fyld, og saml kanterne i folder.",
            "Kog ad flere omgange i saltet vand, til dej og kødfyld er gennemkogt (mindst 71 °C for hakket okse- eller svinekød)."
          ]
        },
        "variants": [
          "Bjerg- og byvarianter kan have forskellige urter og kødtyper, og svampefyld findes også."
        ],
        "serving": [
          "Servér med sort peber. Lad fonden køle lidt af før første bid."
        ],
        "commonMistakes": [
          "Undgå huller i dejen og for meget væske i fyldet."
        ]
      }
    },
    "fi": {
      "summary": "Suuria keitettyjä georgialaisia taikinanyyttejä, joissa on mehukas täyte ja lientä.",
      "body": {
        "overview": "Kiinteä jauhotaikina laskostetaan nestettä sisältävän lihatäytteen ympärille.",
        "history": "Khinkalilla on vahvat perinteet Georgian vuoristoalueilla, ja siitä on useita alueellisia versioita.",
        "flavor": "Mehukas, pippurinen ja täyteläinen.",
        "technique": "Sulje taikina huolellisesti ja pidä lihatäyte kylmänä muotoilun aikana.",
        "essentials": [
          "400 g vehnäjauhoja",
          "200 ml vettä",
          "1 tl suolaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 90 min",
          "ingredients": [
            "400 g vehnäjauhoja",
            "200 ml vettä",
            "1 tl suolaa",
            "400 g jauhelihaa",
            "1 sipuli",
            "100 ml kylmää lientä",
            "pippuria",
            "korianteria maun mukaan"
          ],
          "steps": [
            "Vaivaa jauhot, vesi ja suola kiinteäksi taikinaksi ja anna levätä.",
            "Sekoita jauheliha, hienonnettu sipuli, mausteet ja kylmä liemi vähitellen.",
            "Kauli taikina, leikkaa suuria ympyröitä, täytä ja kokoa reunat laskoksiksi.",
            "Keitä erissä suolatussa vedessä, kunnes taikina ja lihatäyte ovat läpikypsiä (vähintään 71 °C naudan- tai porsaanjauhelihalle)."
          ]
        },
        "variants": [
          "Vuoristo- ja kaupunkiversioissa voi olla eri yrttejä ja lihalajeja, myös sienitäytettä käytetään."
        ],
        "serving": [
          "Tarjoa mustapippurin kanssa. Anna liemen jäähtyä hieman ennen ensimmäistä puraisua."
        ],
        "commonMistakes": [
          "Vältä reikiä taikinassa ja liikaa nestettä täytteessä."
        ]
      }
    },
    "is": {
      "summary": "Stórir soðnir georgískir deigbögglar með safaríkri fyllingu og soði innan í.",
      "body": {
        "overview": "Þétt hveitideig er fellt í fellingar um kjötfyllingu með viðbættum vökva.",
        "history": "Khinkali á sér sterkar hefðir í fjallahéruðum Georgíu og er til í nokkrum svæðisbundnum útgáfum.",
        "flavor": "Safaríkt, piprað og bragðmikið.",
        "technique": "Lokið deiginu vel og haldið kjötfyllingunni kaldri meðan mótað er.",
        "essentials": [
          "400 g hveiti",
          "200 ml vatn",
          "1 tsk salt"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 90 mín.",
          "ingredients": [
            "400 g hveiti",
            "200 ml vatn",
            "1 tsk salt",
            "400 g hakk",
            "1 laukur",
            "100 ml kalt soð",
            "pipar",
            "kóríander eftir smekk"
          ],
          "steps": [
            "Hnoðið hveiti, vatn og salt í þétt deig og látið hvíla.",
            "Blandið hakki, fínsöxuðum lauk, kryddi og köldu soði smám saman saman við.",
            "Fletjið deigið út, skerið út stóra hringi, fyllið og safnið köntunum í fellingar.",
            "Sjóðið í skömmtum í söltu vatni þar til deig og kjötfylling eru gegnsoðin (að minnsta kosti 71 °C fyrir nauta- eða svínahakk)."
          ]
        },
        "variants": [
          "Fjalla- og borgarafbrigði geta haft ólíkar kryddjurtir og kjöttegundir, einnig er til sveppafylling."
        ],
        "serving": [
          "Berið fram með svörtum pipar. Látið soðið kólna aðeins fyrir fyrsta bitann."
        ],
        "commonMistakes": [
          "Forðist göt á deiginu og of mikinn vökva í fyllingunni."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
