import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave3 = {
  "vietnamese-spring-rolls": {
    "nn": {
      "summary": "Ferske vietnamesiske vårrullar i rispapir.",
      "body": {
        "overview": "Gỏi cuốn blir ofte fylte med risnudlar, reker, urter og salat.",
        "history": "Ferske rispapirrullar er ein kjend del av vietnamesisk matkultur.",
        "flavor": "Frisk, mjuk og sprø frå grønsakene.",
        "technique": "Fukt rispapiret kort og rull stramt.",
        "essentials": [
          "12 rispapirark",
          "200 g kokte reker",
          "100 g risnudlar"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 2–4 porsjonar",
          "time": "ca. 30–45 min",
          "ingredients": [
            "12 rispapirark",
            "200 g kokte reker",
            "100 g risnudlar",
            "salat",
            "mynte",
            "agurk"
          ],
          "steps": [
            "Kok og avkjøl nudlane.",
            "Skjer grønsakene.",
            "Fukt eitt rispapirark om gongen.",
            "Legg på fyll og rull saman."
          ]
        },
        "variants": [
          "Tofu eller kokt svinekjøt kan brukast som fyll."
        ],
        "serving": [
          "Server med peanøttsaus eller fiskesausbasert dipp."
        ],
        "commonMistakes": [
          "Ikkje bløytlegg rispapiret for lenge."
        ]
      }
    },
    "sv": {
      "summary": "Färska vietnamesiska vårrullar i rispapper.",
      "body": {
        "overview": "Gỏi cuốn fylls ofta med risnudlar, räkor, örter och sallad.",
        "history": "Färska rispappersrullar är en välkänd del av vietnamesisk matkultur.",
        "flavor": "Frisk, mjuk och krispig av grönsakerna.",
        "technique": "Fukta rispapperet kort och rulla tätt.",
        "essentials": [
          "12 rispappersark",
          "200 g kokta räkor",
          "100 g risnudlar"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 2–4 portioner",
          "time": "ca 30–45 min",
          "ingredients": [
            "12 rispappersark",
            "200 g kokta räkor",
            "100 g risnudlar",
            "sallad",
            "mynta",
            "gurka"
          ],
          "steps": [
            "Koka och kyl nudlarna.",
            "Skär grönsakerna.",
            "Fukta ett rispappersark i taget.",
            "Lägg på fyllningen och rulla ihop."
          ]
        },
        "variants": [
          "Tofu eller kokt fläskkött kan användas som fyllning."
        ],
        "serving": [
          "Servera med jordnötssås eller dippsås baserad på fisksås."
        ],
        "commonMistakes": [
          "Blötlägg inte rispapperet för länge."
        ]
      }
    },
    "da": {
      "summary": "Friske vietnamesiske forårsruller i rispapir.",
      "body": {
        "overview": "Gỏi cuốn fyldes ofte med risnudler, rejer, urter og salat.",
        "history": "Friske rispapirruller er en kendt del af vietnamesisk madkultur.",
        "flavor": "Frisk, blød og sprød fra grøntsagerne.",
        "technique": "Fugt rispapiret kort, og rul stramt.",
        "essentials": [
          "12 rispapirark",
          "200 g kogte rejer",
          "100 g risnudler"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 2–4 portioner",
          "time": "ca. 30–45 min",
          "ingredients": [
            "12 rispapirark",
            "200 g kogte rejer",
            "100 g risnudler",
            "salat",
            "mynte",
            "agurk"
          ],
          "steps": [
            "Kog og afkøl nudlerne.",
            "Skær grøntsagerne.",
            "Fugt ét rispapirark ad gangen.",
            "Læg fyld på, og rul sammen."
          ]
        },
        "variants": [
          "Tofu eller kogt svinekød kan bruges som fyld."
        ],
        "serving": [
          "Servér med jordnøddesauce eller dip baseret på fiskesauce."
        ],
        "commonMistakes": [
          "Læg ikke rispapiret i blød for længe."
        ]
      }
    },
    "fi": {
      "summary": "Tuoreita vietnamilaisia kevätkääryleitä riisipaperissa.",
      "body": {
        "overview": "Gỏi cuốn täytetään usein riisinuudeleilla, katkaravuilla, yrteillä ja salaatilla.",
        "history": "Tuoreet riisipaperikääryleet ovat tunnettu osa vietnamilaista ruokakulttuuria.",
        "flavor": "Raikas ja pehmeä, kasviksista rapea.",
        "technique": "Kostuta riisipaperi nopeasti ja rullaa tiiviiksi.",
        "essentials": [
          "12 riisipaperiarkkia",
          "200 g kypsiä katkarapuja",
          "100 g riisinuudeleita"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 2–4 annosta",
          "time": "noin 30–45 min",
          "ingredients": [
            "12 riisipaperiarkkia",
            "200 g kypsiä katkarapuja",
            "100 g riisinuudeleita",
            "salaattia",
            "minttua",
            "kurkkua"
          ],
          "steps": [
            "Keitä ja jäähdytä nuudelit.",
            "Pilko kasvikset.",
            "Kostuta yksi riisipaperiarkki kerrallaan.",
            "Lisää täyte ja rullaa."
          ]
        },
        "variants": [
          "Täytteenä voi käyttää tofua tai keitettyä porsaanlihaa."
        ],
        "serving": [
          "Tarjoa maapähkinäkastikkeen tai kalakastikepohjaisen dipin kanssa."
        ],
        "commonMistakes": [
          "Älä liota riisipaperia liian kauan."
        ]
      }
    },
    "is": {
      "summary": "Ferskar víetnamskar vorrúllur í hrísgrjónapappír.",
      "body": {
        "overview": "Gỏi cuốn er oft fyllt með hrísgrjónanúðlum, rækjum, kryddjurtum og salati.",
        "history": "Ferskar hrísgrjónapappírsrúllur eru þekktur hluti víetnamskrar matarmenningar.",
        "flavor": "Ferskt, mjúkt og stökkt af grænmetinu.",
        "technique": "Vætið hrísgrjónapappírinn stutt og rúllið þétt.",
        "essentials": [
          "12 blöð af hrísgrjónapappír",
          "200 g soðnar rækjur",
          "100 g hrísgrjónanúðlur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 2–4 skammtar",
          "time": "um 30–45 mín.",
          "ingredients": [
            "12 blöð af hrísgrjónapappír",
            "200 g soðnar rækjur",
            "100 g hrísgrjónanúðlur",
            "salat",
            "mynta",
            "agúrka"
          ],
          "steps": [
            "Sjóðið núðlurnar og kælið.",
            "Skerið grænmetið.",
            "Vætið eitt blað af hrísgrjónapappír í einu.",
            "Setjið fyllingu á blaðið og rúllið upp."
          ]
        },
        "variants": [
          "Nota má tófú eða soðið svínakjöt sem fyllingu."
        ],
        "serving": [
          "Berið fram með hnetusósu eða ídýfu úr fiskisósu."
        ],
        "commonMistakes": [
          "Leggið hrísgrjónapappírinn ekki of lengi í bleyti."
        ]
      }
    }
  },
  "pizza-marinara": {
    "nn": {
      "summary": "Napolitansk pizza med tomat, kvitlauk, oregano og olivenolje, utan ost.",
      "body": {
        "overview": "Ein enkel tomatpizza der deig og råvarer står i sentrum.",
        "history": "Marinara høyrer til den klassiske napolitanske pizzatradisjonen.",
        "flavor": "Fruktig tomat, kvitlauk og rista deig.",
        "technique": "Steik på svært varm pizzastein eller stål.",
        "essentials": [
          "500 g pizzadeig",
          "250 g knuste tomatar",
          "2 kvitlauksfedd"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 2–4 porsjonar",
          "time": "ca. 30–45 min",
          "ingredients": [
            "500 g pizzadeig",
            "250 g knuste tomatar",
            "2 kvitlauksfedd",
            "oregano",
            "olivenolje"
          ],
          "steps": [
            "Del og form deigen.",
            "Fordel tomat, kvitlauk og oregano.",
            "Dryp over olje.",
            "Steik på førehandsvarma pizzastål ved høgaste omnstemperatur til pizzaen er ferdig."
          ]
        },
        "variants": [
          "Tomattype og mengda kvitlauk varierer."
        ],
        "serving": [
          "Server straks etter steiking."
        ],
        "commonMistakes": [
          "Ikkje legg på for mykje våt saus."
        ]
      }
    },
    "sv": {
      "summary": "Napolitansk pizza med tomat, vitlök, oregano och olivolja, utan ost.",
      "body": {
        "overview": "En enkel tomatpizza där deg och råvaror står i centrum.",
        "history": "Marinara tillhör den klassiska napolitanska pizzatraditionen.",
        "flavor": "Fruktig tomat, vitlök och rostad deg.",
        "technique": "Grädda på mycket het pizzasten eller pizzastål.",
        "essentials": [
          "500 g pizzadeg",
          "250 g krossade tomater",
          "2 vitlöksklyftor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 2–4 portioner",
          "time": "ca 30–45 min",
          "ingredients": [
            "500 g pizzadeg",
            "250 g krossade tomater",
            "2 vitlöksklyftor",
            "oregano",
            "olivolja"
          ],
          "steps": [
            "Dela och forma degen.",
            "Fördela tomat, vitlök och oregano.",
            "Ringla över olja.",
            "Grädda på förvärmt pizzastål vid ugnens högsta temperatur tills pizzan är klar."
          ]
        },
        "variants": [
          "Tomatsort och mängden vitlök varierar."
        ],
        "serving": [
          "Servera direkt efter gräddningen."
        ],
        "commonMistakes": [
          "Lägg inte på för mycket blöt sås."
        ]
      }
    },
    "da": {
      "summary": "Napolitansk pizza med tomat, hvidløg, oregano og olivenolie, uden ost.",
      "body": {
        "overview": "En enkel tomatpizza, hvor dej og råvarer er i centrum.",
        "history": "Marinara hører til den klassiske napolitanske pizzatradition.",
        "flavor": "Frugtig tomat, hvidløg og ristet dej.",
        "technique": "Bag på meget varm pizzasten eller pizzastål.",
        "essentials": [
          "500 g pizzadej",
          "250 g knuste tomater",
          "2 fed hvidløg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 2–4 portioner",
          "time": "ca. 30–45 min",
          "ingredients": [
            "500 g pizzadej",
            "250 g knuste tomater",
            "2 fed hvidløg",
            "oregano",
            "olivenolie"
          ],
          "steps": [
            "Del og form dejen.",
            "Fordel tomat, hvidløg og oregano.",
            "Dryp olie over.",
            "Bag på forvarmet pizzastål ved ovnens højeste temperatur, til pizzaen er færdig."
          ]
        },
        "variants": [
          "Tomattype og mængden af hvidløg varierer."
        ],
        "serving": [
          "Servér straks efter bagning."
        ],
        "commonMistakes": [
          "Kom ikke for meget våd sauce på."
        ]
      }
    },
    "fi": {
      "summary": "Napolilainen pizza, jossa on tomaattia, valkosipulia, oreganoa ja oliiviöljyä mutta ei juustoa.",
      "body": {
        "overview": "Yksinkertainen tomaattipizza, jossa taikina ja raaka-aineet ovat pääosassa.",
        "history": "Marinara kuuluu klassiseen napolilaiseen pizzaperinteeseen.",
        "flavor": "Hedelmäinen tomaatti, valkosipuli ja paahtunut taikina.",
        "technique": "Paista erittäin kuumalla pizzakivellä tai pizzateräksellä.",
        "essentials": [
          "500 g pizzataikinaa",
          "250 g tomaattimurskaa",
          "2 valkosipulinkynttä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 2–4 annosta",
          "time": "noin 30–45 min",
          "ingredients": [
            "500 g pizzataikinaa",
            "250 g tomaattimurskaa",
            "2 valkosipulinkynttä",
            "oreganoa",
            "oliiviöljyä"
          ],
          "steps": [
            "Jaa ja muotoile taikina.",
            "Levitä tomaatti, valkosipuli ja oregano.",
            "Pirskota öljyä päälle.",
            "Paista esikuumennetulla pizzateräksellä uunin korkeimmassa lämpötilassa kypsäksi."
          ]
        },
        "variants": [
          "Tomaattilajike ja valkosipulin määrä vaihtelevat."
        ],
        "serving": [
          "Tarjoa heti paistamisen jälkeen."
        ],
        "commonMistakes": [
          "Älä levitä liikaa kosteaa kastiketta."
        ]
      }
    },
    "is": {
      "summary": "Napólísk pizza með tómötum, hvítlauk, oregano og ólífuolíu, án osts.",
      "body": {
        "overview": "Einföld tómatpizza þar sem deigið og hráefnin eru í fyrirrúmi.",
        "history": "Marinara tilheyrir klassískri napólískri pizzahefð.",
        "flavor": "Ávaxtakennt tómatbragð, hvítlaukur og ristað deig.",
        "technique": "Bakið á mjög heitum pizzasteini eða pizzastáli.",
        "essentials": [
          "500 g pizzadeig",
          "250 g niðursoðnir hakkaðir tómatar",
          "2 hvítlauksrif"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 2–4 skammtar",
          "time": "um 30–45 mín.",
          "ingredients": [
            "500 g pizzadeig",
            "250 g niðursoðnir hakkaðir tómatar",
            "2 hvítlauksrif",
            "oregano",
            "ólífuolía"
          ],
          "steps": [
            "Skiptið deiginu og mótið.",
            "Dreifið tómötum, hvítlauk og oregano yfir.",
            "Dreypið olíu yfir.",
            "Bakið á forhituðu pizzastáli við hæsta hita ofnsins þar til pizzan er tilbúin."
          ]
        },
        "variants": [
          "Tómatafbrigði og magn hvítlauks eru mismunandi."
        ],
        "serving": [
          "Berið fram strax eftir bakstur."
        ],
        "commonMistakes": [
          "Setjið ekki of mikla blauta sósu á pizzuna."
        ]
      }
    }
  },
  "peking-duck": {
    "nn": {
      "summary": "Kinesisk steikt and med sprøtt skinn, ofte servert i tynne pannekaker.",
      "body": {
        "overview": "Skinnet blir tørka før steiking for å få ei sprø overflate.",
        "history": "Pekingand er særleg knytt til restauranttradisjonen i Beijing.",
        "flavor": "Rikt andekjøt, sprøtt skinn og søtleg saus.",
        "technique": "Tørk anda utildekt i kjøleskap og steik på rist.",
        "essentials": [
          "1 heil and",
          "salt",
          "tynne kinesiske pannekaker"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 2–3 timar + tørking over natta",
          "ingredients": [
            "1 heil and",
            "salt",
            "tynne kinesiske pannekaker",
            "agurk",
            "vårlauk",
            "søt bønnesaus"
          ],
          "steps": [
            "Tørk anda godt og salt henne.",
            "Lat henne stå utildekt i kjøleskap over natta.",
            "Steik på rist ved 180 °C til ho er gjennomsteikt, minst 74 °C i den tjukkaste delen.",
            "Skjer kjøtet og server med pannekaker og tilbehøyr."
          ]
        },
        "variants": [
          "Heimevarianten forenklar den tradisjonelle omnssteikinga."
        ],
        "serving": [
          "Server med agurk, vårlauk og søt bønnesaus."
        ],
        "commonMistakes": [
          "Ikkje pakk inn det sprø skinnet slik at dampen gjer det mjukt."
        ]
      }
    },
    "sv": {
      "summary": "Kinesisk stekt anka med krispigt skinn, ofta serverad i tunna pannkakor.",
      "body": {
        "overview": "Skinnet torkas före stekning för att få en krispig yta.",
        "history": "Pekinganka förknippas särskilt med Pekings restaurangtradition.",
        "flavor": "Fylligt ankkött, krispigt skinn och sötaktig sås.",
        "technique": "Torka ankan utan täckning i kylskåp och stek på galler.",
        "essentials": [
          "1 hel anka",
          "salt",
          "tunna kinesiska pannkakor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 2–3 timmar + torkning över natten",
          "ingredients": [
            "1 hel anka",
            "salt",
            "tunna kinesiska pannkakor",
            "gurka",
            "salladslök",
            "söt bönsås"
          ],
          "steps": [
            "Torka ankan ordentligt och salta den.",
            "Låt stå utan täckning i kylskåp över natten.",
            "Stek på galler vid 180 °C tills ankan är genomstekt, minst 74 °C i den tjockaste delen.",
            "Skär köttet och servera med pannkakor och tillbehör."
          ]
        },
        "variants": [
          "Hemmavarianten förenklar den traditionella ugnstekniken."
        ],
        "serving": [
          "Servera med gurka, salladslök och söt bönsås."
        ],
        "commonMistakes": [
          "Slå inte in det krispiga skinnet så att ångan gör det mjukt."
        ]
      }
    },
    "da": {
      "summary": "Kinesisk stegt and med sprødt skind, ofte serveret i tynde pandekager.",
      "body": {
        "overview": "Skindet tørres før stegning for at få en sprød overflade.",
        "history": "Pekingand er især knyttet til Beijings restauranttradition.",
        "flavor": "Fyldigt andekød, sprødt skind og sødlig sauce.",
        "technique": "Tør anden utildækket i køleskab, og steg på rist.",
        "essentials": [
          "1 hel and",
          "salt",
          "tynde kinesiske pandekager"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 2–3 timer + tørring natten over",
          "ingredients": [
            "1 hel and",
            "salt",
            "tynde kinesiske pandekager",
            "agurk",
            "forårsløg",
            "sød bønnesauce"
          ],
          "steps": [
            "Tør anden godt, og salt den.",
            "Lad den stå utildækket i køleskab natten over.",
            "Steg på rist ved 180 °C, til anden er gennemstegt, mindst 74 °C i den tykkeste del.",
            "Skær kødet, og servér med pandekager og tilbehør."
          ]
        },
        "variants": [
          "Hjemmevarianten forenkler den traditionelle ovnteknik."
        ],
        "serving": [
          "Servér med agurk, forårsløg og sød bønnesauce."
        ],
        "commonMistakes": [
          "Pak ikke det sprøde skind ind, så dampen gør det blødt."
        ]
      }
    },
    "fi": {
      "summary": "Kiinalainen paistettu ankka, jossa on rapea nahka, usein tarjoiltuna ohuiden lettujen kanssa.",
      "body": {
        "overview": "Nahka kuivataan ennen paistamista, jotta pinnasta tulee rapea.",
        "history": "Pekingin ankka liittyy erityisesti Pekingin ravintolaperinteeseen.",
        "flavor": "Täyteläinen ankanliha, rapea nahka ja makeahko kastike.",
        "technique": "Kuivata ankka peittämättä jääkaapissa ja paista ritilällä.",
        "essentials": [
          "1 kokonainen ankka",
          "suolaa",
          "ohuita kiinalaisia lettuja"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 2–3 tuntia + kuivatus yön yli",
          "ingredients": [
            "1 kokonainen ankka",
            "suolaa",
            "ohuita kiinalaisia lettuja",
            "kurkkua",
            "kevätsipulia",
            "makeaa papukastiketta"
          ],
          "steps": [
            "Kuivaa ankka hyvin ja suolaa se.",
            "Anna olla peittämättä jääkaapissa yön yli.",
            "Paista ritilällä 180 °C:ssa läpikypsäksi, paksuimmasta kohdasta vähintään 74 °C.",
            "Viipaloi liha ja tarjoa lettujen ja lisukkeiden kanssa."
          ]
        },
        "variants": [
          "Kotiversiossa perinteistä uunitekniikkaa yksinkertaistetaan."
        ],
        "serving": [
          "Tarjoa kurkun, kevätsipulin ja makean papukastikkeen kanssa."
        ],
        "commonMistakes": [
          "Älä kääri rapeaa nahkaa niin, että höyry pehmentää sen."
        ]
      }
    },
    "is": {
      "summary": "Kínversk steikt önd með stökku skinni, oft borin fram í þunnum pönnukökum.",
      "body": {
        "overview": "Skinnið er þurrkað fyrir steikingu svo yfirborðið verði stökkt.",
        "history": "Pekingönd tengist sérstaklega veitingahúsahefð Pekingborgar.",
        "flavor": "Bragðmikið andakjöt, stökkt skinn og sætleg sósa.",
        "technique": "Þurrkið öndina óhulda í ísskáp og steikið á grind.",
        "essentials": [
          "1 heil önd",
          "salt",
          "þunnar kínverskar pönnukökur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 2–3 klst. + þurrkun yfir nótt",
          "ingredients": [
            "1 heil önd",
            "salt",
            "þunnar kínverskar pönnukökur",
            "agúrka",
            "vorlaukur",
            "sæt baunasósa"
          ],
          "steps": [
            "Þurrkið öndina vel og saltið.",
            "Látið hana standa óhulda í ísskáp yfir nótt.",
            "Steikið á grind við 180 °C þar til öndin er gegnsteikt, minnst 74 °C í þykkasta hlutanum.",
            "Skerið kjötið og berið fram með pönnukökum og meðlæti."
          ]
        },
        "variants": [
          "Heimaútgáfan einfaldar hefðbundna ofnsteikingu."
        ],
        "serving": [
          "Berið fram með agúrku, vorlauk og sætri baunasósu."
        ],
        "commonMistakes": [
          "Vefjið ekki stökka skinnið inn þannig að gufan mýki það."
        ]
      }
    }
  },
  "dan-dan-noodles": {
    "nn": {
      "summary": "Nudlar frå Sichuan med chiliolje, krydra kjøt og aromatisk saus.",
      "body": {
        "overview": "Kveitenudlar blir blanda med ein konsentrert saus og gjerne steikt kjøtdeig.",
        "history": "Retten er knytt til gatemat og nudeltradisjon i Sichuan.",
        "flavor": "Sterk, salt, nøtteaktig og lett døyvande frå sichuanpepar.",
        "technique": "Bland sausen i skåla før varme nudlar blir tilsette.",
        "essentials": [
          "300 g kveitenudlar",
          "200 g svinekjøtdeig",
          "2 ss chiliolje"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30–45 min",
          "ingredients": [
            "300 g kveitenudlar",
            "200 g svinekjøtdeig",
            "2 ss chiliolje",
            "2 ss sesampasta",
            "soyasaus",
            "sichuanpepar",
            "sylta sennepsblad"
          ],
          "steps": [
            "Steik kjøtdeigen gjennom med hakka sennepsblad.",
            "Bland chiliolje, sesampasta, soyasaus og sichuanpepar.",
            "Kok nudlane og ta vare på litt kokevatn.",
            "Fordel saus, nudlar og kjøt i skåler."
          ]
        },
        "variants": [
          "Variant med meir kraft eller utan kjøt."
        ],
        "serving": [
          "Server med vårlauk og bland før du et."
        ],
        "commonMistakes": [
          "Unngå så mykje sesampasta at chilien og krydderet blir overdøyvde."
        ]
      }
    },
    "sv": {
      "summary": "Nudlar från Sichuan med chiliolja, kryddat kött och aromatisk sås.",
      "body": {
        "overview": "Vetenudlar blandas med en koncentrerad sås och gärna stekt köttfärs.",
        "history": "Rätten förknippas med Sichuans gatumat och nudeltradition.",
        "flavor": "Stark, salt, nötaktig och lätt bedövande av sichuanpeppar.",
        "technique": "Blanda såsen i skålen innan de varma nudlarna tillsätts.",
        "essentials": [
          "300 g vetenudlar",
          "200 g fläskfärs",
          "2 msk chiliolja"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30–45 min",
          "ingredients": [
            "300 g vetenudlar",
            "200 g fläskfärs",
            "2 msk chiliolja",
            "2 msk sesampasta",
            "soja",
            "sichuanpeppar",
            "inlagda senapsblad"
          ],
          "steps": [
            "Stek färsen genomstekt med hackade senapsblad.",
            "Blanda chiliolja, sesampasta, soja och sichuanpeppar.",
            "Koka nudlarna och spara lite kokvatten.",
            "Fördela sås, nudlar och kött i skålar."
          ]
        },
        "variants": [
          "Varianter med mer buljong eller utan kött."
        ],
        "serving": [
          "Servera med salladslök och blanda före måltiden."
        ],
        "commonMistakes": [
          "Undvik så mycket sesampasta att chilin och kryddorna överröstas."
        ]
      }
    },
    "da": {
      "summary": "Nudler fra Sichuan med chiliolie, krydret kød og aromatisk sauce.",
      "body": {
        "overview": "Hvedenudler blandes med en koncentreret sauce og gerne stegt hakket kød.",
        "history": "Retten forbindes med Sichuans gademad og nudeltradition.",
        "flavor": "Stærk, salt, nøddeagtig og let bedøvende fra sichuanpeber.",
        "technique": "Bland saucen i skålen, før de varme nudler tilsættes.",
        "essentials": [
          "300 g hvedenudler",
          "200 g hakket svinekød",
          "2 spsk chiliolie"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30–45 min",
          "ingredients": [
            "300 g hvedenudler",
            "200 g hakket svinekød",
            "2 spsk chiliolie",
            "2 spsk sesampasta",
            "sojasauce",
            "sichuanpeber",
            "syltede sennepsblade"
          ],
          "steps": [
            "Gennemsteg det hakkede kød med hakkede sennepsblade.",
            "Bland chiliolie, sesampasta, sojasauce og sichuanpeber.",
            "Kog nudlerne, og gem lidt kogevand.",
            "Fordel sauce, nudler og kød i skåle."
          ]
        },
        "variants": [
          "Varianter med mere bouillon eller uden kød."
        ],
        "serving": [
          "Servér med forårsløg, og bland inden spisning."
        ],
        "commonMistakes": [
          "Undgå så meget sesampasta, at chilien og krydderierne overdøves."
        ]
      }
    },
    "fi": {
      "summary": "Sichuanilaisia nuudeleita chiliöljyn, maustetun lihan ja aromaattisen kastikkeen kanssa.",
      "body": {
        "overview": "Vehnänuudelit sekoitetaan voimakkaaseen kastikkeeseen ja usein paistettuun jauhelihaan.",
        "history": "Ruoka liittyy Sichuanin katuruoka- ja nuudeliperinteeseen.",
        "flavor": "Tulinen, suolainen, pähkinäinen ja sichuaninpippurin ansiosta lievästi puuduttava.",
        "technique": "Sekoita kastike kulhossa ennen kuumien nuudelien lisäämistä.",
        "essentials": [
          "300 g vehnänuudeleita",
          "200 g porsaan jauhelihaa",
          "2 rkl chiliöljyä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30–45 min",
          "ingredients": [
            "300 g vehnänuudeleita",
            "200 g porsaan jauhelihaa",
            "2 rkl chiliöljyä",
            "2 rkl seesamitahnaa",
            "soijakastiketta",
            "sichuaninpippuria",
            "säilöttyjä sinapinlehtiä"
          ],
          "steps": [
            "Paista jauheliha kypsäksi hienonnettujen sinapinlehtien kanssa.",
            "Sekoita chiliöljy, seesamitahna, soijakastike ja sichuaninpippuri.",
            "Keitä nuudelit ja säästä hieman keitinvettä.",
            "Jaa kastike, nuudelit ja liha kulhoihin."
          ]
        },
        "variants": [
          "Muunnelmia runsaammalla liemellä tai ilman lihaa."
        ],
        "serving": [
          "Tarjoa kevätsipulin kanssa ja sekoita ennen syömistä."
        ],
        "commonMistakes": [
          "Vältä niin suurta seesamitahnan määrää, että chili ja mausteet peittyvät."
        ]
      }
    },
    "is": {
      "summary": "Núðlur frá Sichuan með chiliolíu, krydduðu kjöti og ilmandi sósu.",
      "body": {
        "overview": "Hveitinúðlum er blandað saman við þykka, bragðmikla sósu og gjarnan steikt hakk.",
        "history": "Rétturinn tengist götumat og núðluhefð Sichuan.",
        "flavor": "Sterkt, salt, hnetukennt og örlítið deyfandi vegna Sichuan-pipars.",
        "technique": "Blandið sósunni í skálinni áður en heitum núðlunum er bætt við.",
        "essentials": [
          "300 g hveitinúðlur",
          "200 g svínahakk",
          "2 msk chiliolía"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30–45 mín.",
          "ingredients": [
            "300 g hveitinúðlur",
            "200 g svínahakk",
            "2 msk chiliolía",
            "2 msk sesammauk",
            "sojasósa",
            "Sichuan-pipar",
            "súrsuð sinnepslauf"
          ],
          "steps": [
            "Gegnsteikið hakkið með söxuðum sinnepslaufum.",
            "Blandið chiliolíu, sesammauki, sojasósu og Sichuan-pipar.",
            "Sjóðið núðlurnar og geymið smá af suðuvatninu.",
            "Skiptið sósu, núðlum og kjöti í skálar."
          ]
        },
        "variants": [
          "Afbrigði með meira soði eða án kjöts."
        ],
        "serving": [
          "Berið fram með vorlauk og blandið saman áður en borðað er."
        ],
        "commonMistakes": [
          "Forðist svo mikið sesammauk að chili og krydd hverfi í bragðinu."
        ]
      }
    }
  },
  "amatriciana": {
    "nn": {
      "summary": "Italiensk pasta med tomat, guanciale og pecorino.",
      "body": {
        "overview": "Svinekjake gjev feitt og smak til ein enkel tomatsaus.",
        "history": "Retten er knytt til Amatrice og har òg ein sterk plass i romersk matkultur.",
        "flavor": "Salt, fyldig og fruktig, gjerne med litt chili.",
        "technique": "Steik guanciale langsamt slik at feittet smeltar.",
        "essentials": [
          "350 g bucatini",
          "150 g guanciale",
          "400 g tomatar"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30–45 min",
          "ingredients": [
            "350 g bucatini",
            "150 g guanciale",
            "400 g tomatar",
            "80 g pecorino romano",
            "chili"
          ],
          "steps": [
            "Skjer guanciale i strimlar og steik til gyllen.",
            "Tilset tomat og chili og lat sausen småkoke.",
            "Kok pasta al dente og vend inn i sausen.",
            "Topp med riven pecorino."
          ]
        },
        "variants": [
          "Spaghetti kan brukast i staden for bucatini."
        ],
        "serving": [
          "Server varm med pecorino."
        ],
        "commonMistakes": [
          "Ikkje salt sausen for mykje før osten er tilsett."
        ]
      }
    },
    "sv": {
      "summary": "Italiensk pasta med tomat, guanciale och pecorino.",
      "body": {
        "overview": "Griskind ger fett och smak åt en enkel tomatsås.",
        "history": "Rätten förknippas med Amatrice och har även en stark ställning i romersk matkultur.",
        "flavor": "Salt, fyllig och fruktig, gärna med lite chili.",
        "technique": "Stek guanciale långsamt så att fettet smälter.",
        "essentials": [
          "350 g bucatini",
          "150 g guanciale",
          "400 g tomater"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30–45 min",
          "ingredients": [
            "350 g bucatini",
            "150 g guanciale",
            "400 g tomater",
            "80 g pecorino romano",
            "chili"
          ],
          "steps": [
            "Skär guanciale i strimlor och stek gyllene.",
            "Tillsätt tomat och chili och låt såsen sjuda.",
            "Koka pastan al dente och vänd ner i såsen.",
            "Toppa med riven pecorino."
          ]
        },
        "variants": [
          "Spaghetti kan användas i stället för bucatini."
        ],
        "serving": [
          "Servera varm med pecorino."
        ],
        "commonMistakes": [
          "Salta inte såsen för mycket innan osten har tillsatts."
        ]
      }
    },
    "da": {
      "summary": "Italiensk pasta med tomat, guanciale og pecorino.",
      "body": {
        "overview": "Svinekind giver fedt og smag til en enkel tomatsauce.",
        "history": "Retten forbindes med Amatrice og har også en stærk position i romersk madkultur.",
        "flavor": "Salt, fyldig og frugtig, gerne med lidt chili.",
        "technique": "Steg guanciale langsomt, så fedtet smelter.",
        "essentials": [
          "350 g bucatini",
          "150 g guanciale",
          "400 g tomater"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30–45 min",
          "ingredients": [
            "350 g bucatini",
            "150 g guanciale",
            "400 g tomater",
            "80 g pecorino romano",
            "chili"
          ],
          "steps": [
            "Skær guanciale i strimler, og steg til gylden.",
            "Tilsæt tomat og chili, og lad saucen simre.",
            "Kog pastaen al dente, og vend den i saucen.",
            "Top med revet pecorino."
          ]
        },
        "variants": [
          "Spaghetti kan bruges i stedet for bucatini."
        ],
        "serving": [
          "Servér varm med pecorino."
        ],
        "commonMistakes": [
          "Salt ikke saucen for meget, før osten er tilsat."
        ]
      }
    },
    "fi": {
      "summary": "Italialainen pasta, jossa on tomaattia, guancialea ja pecorinoa.",
      "body": {
        "overview": "Porsaan poskiliha antaa rasvaa ja makua yksinkertaiseen tomaattikastikkeeseen.",
        "history": "Ruoka yhdistetään Amatriceen, ja sillä on myös vahva asema roomalaisessa ruokakulttuurissa.",
        "flavor": "Suolainen, täyteläinen ja hedelmäinen, usein hieman tulinen.",
        "technique": "Paista guanciale hitaasti, jotta rasva sulaa.",
        "essentials": [
          "350 g bucatinia",
          "150 g guancialea",
          "400 g tomaatteja"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30–45 min",
          "ingredients": [
            "350 g bucatinia",
            "150 g guancialea",
            "400 g tomaatteja",
            "80 g pecorino romanoa",
            "chiliä"
          ],
          "steps": [
            "Leikkaa guanciale suikaleiksi ja paista kullanruskeaksi.",
            "Lisää tomaatti ja chili ja anna kastikkeen hautua.",
            "Keitä pasta al dente ja sekoita kastikkeeseen.",
            "Viimeistele raastetulla pecorinolla."
          ]
        },
        "variants": [
          "Bucatinin sijasta voi käyttää spagettia."
        ],
        "serving": [
          "Tarjoa kuumana pecorinon kanssa."
        ],
        "commonMistakes": [
          "Älä suolaa kastiketta liikaa ennen juuston lisäämistä."
        ]
      }
    },
    "is": {
      "summary": "Ítalskt pasta með tómötum, guanciale og pecorino.",
      "body": {
        "overview": "Svínakinn gefur fitu og bragð í einfalda tómatsósu.",
        "history": "Rétturinn tengist Amatrice og á einnig sterkan sess í rómverskri matarmenningu.",
        "flavor": "Salt, bragðmikið og ávaxtakennt, gjarnan með smá chili.",
        "technique": "Steikið guanciale hægt svo fitan bráðni.",
        "essentials": [
          "350 g bucatini",
          "150 g guanciale",
          "400 g tómatar"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30–45 mín.",
          "ingredients": [
            "350 g bucatini",
            "150 g guanciale",
            "400 g tómatar",
            "80 g pecorino romano",
            "chili"
          ],
          "steps": [
            "Skerið guanciale í ræmur og steikið þar til þær eru gullnar.",
            "Bætið tómötum og chili við og látið sósuna malla.",
            "Sjóðið pastað al dente og blandið saman við sósuna.",
            "Stráið rifnum pecorino yfir."
          ]
        },
        "variants": [
          "Nota má spaghetti í stað bucatini."
        ],
        "serving": [
          "Berið fram heitt með pecorino."
        ],
        "commonMistakes": [
          "Saltið sósuna ekki of mikið áður en ostinum er bætt við."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
