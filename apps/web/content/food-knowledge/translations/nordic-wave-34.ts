import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave34 = {
  "fattoush": {
    "nn": {
      "summary": "Frisk levantinsk salat med sprøtt flatbrød, grønsaker og sumak.",
      "body": {
        "overview": "Tomat, agurk og urter blir blanda med syrleg dressing og rista brødbitar.",
        "history": "Fattoush er kjend frå levantinsk matkultur, mellom anna Libanon, og er ein måte å bruke brødrestar på.",
        "flavor": "Frisk, syrleg, urteprega og sprø.",
        "technique": "Tilset brødet rett før servering for å halde det sprøtt.",
        "essentials": [
          "2 pitabrød",
          "3 tomatar",
          "1 agurk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 25 min",
          "ingredients": [
            "2 pitabrød",
            "3 tomatar",
            "1 agurk",
            "6 reddikar",
            "1 hjartesalat",
            "persille",
            "mynte",
            "2 ss sitronsaft",
            "3 ss olivenolje",
            "1 ts sumak"
          ],
          "steps": [
            "Riv brødet i bitar, vend med litt olje og rist i omnen til sprøtt.",
            "Vask og skjer grønsakene, og hakk urtene.",
            "Visp sitron, olje, sumak og salt til dressing.",
            "Bland salaten med dressingen og vend inn brødet ved servering."
          ]
        },
        "variants": [
          "Granateplemelasse kan gi ekstra syre og sødme."
        ],
        "serving": [
          "Server til grillmat eller mezze."
        ],
        "commonMistakes": [
          "Ikkje lat brødet trekkje lenge i dressingen."
        ]
      }
    },
    "sv": {
      "summary": "Frisk levantinsk sallad med krispigt flatbröd, grönsaker och sumak.",
      "body": {
        "overview": "Tomat, gurka och örter blandas med syrlig dressing och rostade brödbitar.",
        "history": "Fattoush är känd från levantinsk matkultur, bland annat Libanon, och är ett sätt att ta vara på brödrester.",
        "flavor": "Frisk, syrlig, örtig och krispig.",
        "technique": "Tillsätt brödet precis före servering för att behålla krispigheten.",
        "essentials": [
          "2 pitabröd",
          "3 tomater",
          "1 gurka"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 25 min",
          "ingredients": [
            "2 pitabröd",
            "3 tomater",
            "1 gurka",
            "6 rädisor",
            "1 hjärtsallad",
            "persilja",
            "mynta",
            "2 msk citronsaft",
            "3 msk olivolja",
            "1 tsk sumak"
          ],
          "steps": [
            "Riv brödet i bitar, vänd med lite olja och rosta i ugnen tills det är krispigt.",
            "Tvätta och skär grönsakerna och hacka örterna.",
            "Vispa citron, olja, sumak och salt till dressing.",
            "Blanda salladen med dressingen och vänd ner brödet vid servering."
          ]
        },
        "variants": [
          "Granatäppelmelass kan ge extra syra och sötma."
        ],
        "serving": [
          "Servera till grillmat eller mezze."
        ],
        "commonMistakes": [
          "Låt inte brödet ligga länge i dressingen."
        ]
      }
    },
    "da": {
      "summary": "Frisk levantinsk salat med sprødt fladbrød, grøntsager og sumak.",
      "body": {
        "overview": "Tomat, agurk og urter blandes med syrlig dressing og ristede brødstykker.",
        "history": "Fattoush er kendt fra levantinsk madkultur, blandt andet Libanon, og er en måde at bruge brødrester på.",
        "flavor": "Frisk, syrlig, urtepræget og sprød.",
        "technique": "Tilsæt brødet lige før servering for at bevare sprødheden.",
        "essentials": [
          "2 pitabrød",
          "3 tomater",
          "1 agurk"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 25 min",
          "ingredients": [
            "2 pitabrød",
            "3 tomater",
            "1 agurk",
            "6 radiser",
            "1 hjertesalat",
            "persille",
            "mynte",
            "2 spsk citronsaft",
            "3 spsk olivenolie",
            "1 tsk sumak"
          ],
          "steps": [
            "Riv brødet i stykker, vend med lidt olie, og rist i ovnen, til det er sprødt.",
            "Vask og skær grøntsagerne, og hak urterne.",
            "Pisk citron, olie, sumak og salt til dressing.",
            "Bland salaten med dressingen, og vend brødet i ved servering."
          ]
        },
        "variants": [
          "Granatæblemelasse kan give ekstra syre og sødme."
        ],
        "serving": [
          "Servér til grillmad eller mezze."
        ],
        "commonMistakes": [
          "Lad ikke brødet trække længe i dressingen."
        ]
      }
    },
    "fi": {
      "summary": "Raikas levanttilainen salaatti, jossa on rapeaa ohutleipää, kasviksia ja sumakkia.",
      "body": {
        "overview": "Tomaatti, kurkku ja yrtit sekoitetaan happamaan kastikkeeseen ja paahdettuihin leipäpaloihin.",
        "history": "Fattoush tunnetaan Levantin ruokakulttuurista, muun muassa Libanonista, ja se on tapa hyödyntää leiväntähteet.",
        "flavor": "Raikas, hapan, yrttinen ja rapea.",
        "technique": "Lisää leipä juuri ennen tarjoilua, jotta se pysyy rapeana.",
        "essentials": [
          "2 pitaleipää",
          "3 tomaattia",
          "1 kurkku"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 25 min",
          "ingredients": [
            "2 pitaleipää",
            "3 tomaattia",
            "1 kurkku",
            "6 retiisiä",
            "1 sydänsalaatti",
            "persiljaa",
            "minttua",
            "2 rkl sitruunamehua",
            "3 rkl oliiviöljyä",
            "1 tl sumakkia"
          ],
          "steps": [
            "Revi leipä paloiksi, kääntele öljytilkassa ja paahda uunissa rapeaksi.",
            "Pese ja leikkaa kasvikset ja hienonna yrtit.",
            "Vatkaa sitruunamehu, öljy, sumakki ja suola kastikkeeksi.",
            "Sekoita salaatti kastikkeeseen ja lisää leipä tarjoiltaessa."
          ]
        },
        "variants": [
          "Granaattiomenamelassi voi tuoda lisää happamuutta ja makeutta."
        ],
        "serving": [
          "Tarjoa grilliruoan tai mezzen kanssa."
        ],
        "commonMistakes": [
          "Älä anna leivän liota pitkään kastikkeessa."
        ]
      }
    },
    "is": {
      "summary": "Ferskt levantískt salat með stökku flatbrauði, grænmeti og sumak.",
      "body": {
        "overview": "Tómötum, agúrku og kryddjurtum er blandað við súra salatsósu og ristaða brauðbita.",
        "history": "Fattoush er þekkt úr matarmenningu Levant-svæðisins, meðal annars Líbanon, og er leið til að nýta brauðafganga.",
        "flavor": "Ferskt, súrt, með kryddjurtabragði og stökkt.",
        "technique": "Bætið brauðinu við rétt fyrir framreiðslu svo það haldist stökkt.",
        "essentials": [
          "2 pítubrauð",
          "3 tómatar",
          "1 agúrka"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 25 mín.",
          "ingredients": [
            "2 pítubrauð",
            "3 tómatar",
            "1 agúrka",
            "6 radísur",
            "1 hjartasalat",
            "steinselja",
            "mynta",
            "2 msk sítrónusafi",
            "3 msk ólífuolía",
            "1 tsk sumak"
          ],
          "steps": [
            "Rífið brauðið í bita, blandið við smá olíu og ristið í ofni þar til stökkt.",
            "Þvoið og skerið grænmetið og saxið kryddjurtirnar.",
            "Þeytið sítrónusafa, olíu, sumak og salt saman í salatsósu.",
            "Blandið salatinu við sósuna og bætið brauðinu við framreiðslu."
          ]
        },
        "variants": [
          "Granateplamólassi getur gefið meiri sýru og sætu."
        ],
        "serving": [
          "Berið fram með grillmat eða mezze."
        ],
        "commonMistakes": [
          "Látið brauðið ekki liggja lengi í sósunni."
        ]
      }
    }
  },
  "masgouf": {
    "nn": {
      "summary": "Irakisk grillrett av heil, oppbretta fisk, tradisjonelt ferskvassfisk som karpe.",
      "body": {
        "overview": "Fisken blir opna og steikt langsamt nær glør. Heime kan han lagast på grill med lok.",
        "history": "Masgouf er særleg knytt til Bagdad og elva Tigris og blir ofte omtala som nasjonalretten i Irak.",
        "flavor": "Saftig fisk med rista overflate og frisk sitrus.",
        "technique": "Bruk indirekte grillvarme og tilpass steikjetida til tjukkleiken på fisken.",
        "essentials": [
          "1 heil reinsa karpe eller annan eigna heil fisk (ca. 1,2 kg)",
          "2 ss olje",
          "1 ts gurkemeie"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 60 min",
          "ingredients": [
            "1 heil reinsa karpe eller annan eigna heil fisk (ca. 1,2 kg)",
            "2 ss olje",
            "1 ts gurkemeie",
            "salt og pepar",
            "1 sitron",
            "2 tomatar",
            "1 lauk"
          ],
          "steps": [
            "Be fiskehandlaren opne fisken slik at han kan liggje flatt.",
            "Pensle med olje og krydre med salt, pepar og gurkemeie.",
            "Grill over indirekte varme med lok til fisken er gjennomkokt, omtrent 63 °C i tjukkaste delen.",
            "Server med sitron, tomatar og lauk."
          ]
        },
        "variants": [
          "Tomatbasert topping og tamarind blir brukte i nokre variantar."
        ],
        "serving": [
          "Server med flatbrød, urter og grønsaker."
        ],
        "commonMistakes": [
          "Ikkje plasser tjukk fisk direkte over sterk varme under heile steikinga."
        ]
      }
    },
    "sv": {
      "summary": "Irakisk grillrätt av hel, uppfläkt fisk, traditionellt sötvattensfisk som karp.",
      "body": {
        "overview": "Fisken öppnas och steks långsamt nära glöd. Hemma kan den tillagas på grill med lock.",
        "history": "Masgouf förknippas särskilt med Bagdad och floden Tigris och beskrivs ofta som Iraks nationalrätt.",
        "flavor": "Saftig fisk med rostad yta och frisk citrus.",
        "technique": "Använd indirekt grillvärme och anpassa tillagningstiden efter fiskens tjocklek.",
        "essentials": [
          "1 hel rensad karp eller annan lämplig hel fisk (ca 1,2 kg)",
          "2 msk olja",
          "1 tsk gurkmeja"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 60 min",
          "ingredients": [
            "1 hel rensad karp eller annan lämplig hel fisk (ca 1,2 kg)",
            "2 msk olja",
            "1 tsk gurkmeja",
            "salt och peppar",
            "1 citron",
            "2 tomater",
            "1 lök"
          ],
          "steps": [
            "Be fiskhandlaren öppna fisken så att den kan ligga platt.",
            "Pensla med olja och krydda med salt, peppar och gurkmeja.",
            "Grilla över indirekt värme med lock tills fisken är genomkokt, ungefär 63 °C i den tjockaste delen.",
            "Servera med citron, tomater och lök."
          ]
        },
        "variants": [
          "Tomatbaserad topping och tamarind används i vissa varianter."
        ],
        "serving": [
          "Servera med flatbröd, örter och grönsaker."
        ],
        "commonMistakes": [
          "Placera inte tjock fisk direkt över hög värme under hela tillagningen."
        ]
      }
    },
    "da": {
      "summary": "Irakisk grillret af hel, opslået fisk, traditionelt ferskvandsfisk som karpe.",
      "body": {
        "overview": "Fisken åbnes og steges langsomt nær gløder. Hjemme kan den tilberedes på grill med låg.",
        "history": "Masgouf forbindes især med Bagdad og floden Tigris og omtales ofte som Iraks nationalret.",
        "flavor": "Saftig fisk med ristet overflade og frisk citrus.",
        "technique": "Brug indirekte grillvarme, og tilpas stegetiden til fiskens tykkelse.",
        "essentials": [
          "1 hel renset karpe eller anden egnet hel fisk (ca. 1,2 kg)",
          "2 spsk olie",
          "1 tsk gurkemeje"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 60 min",
          "ingredients": [
            "1 hel renset karpe eller anden egnet hel fisk (ca. 1,2 kg)",
            "2 spsk olie",
            "1 tsk gurkemeje",
            "salt og peber",
            "1 citron",
            "2 tomater",
            "1 løg"
          ],
          "steps": [
            "Bed fiskehandleren åbne fisken, så den kan ligge fladt.",
            "Pensl med olie, og krydr med salt, peber og gurkemeje.",
            "Grill ved indirekte varme med låg, til fisken er gennemtilberedt, omtrent 63 °C i den tykkeste del.",
            "Servér med citron, tomater og løg."
          ]
        },
        "variants": [
          "Tomatbaseret topping og tamarind bruges i nogle varianter."
        ],
        "serving": [
          "Servér med fladbrød, urter og grøntsager."
        ],
        "commonMistakes": [
          "Placér ikke tyk fisk direkte over stærk varme under hele tilberedningen."
        ]
      }
    },
    "fi": {
      "summary": "Irakilainen grilliruoka kokonaisesta, auki levitetystä kalasta, perinteisesti makean veden kalasta, kuten karpista.",
      "body": {
        "overview": "Kala avataan ja kypsennetään hitaasti hiilloksen lähellä. Kotona sen voi valmistaa kannellisessa grillissä.",
        "history": "Masgouf yhdistetään erityisesti Bagdadiin ja Tigrisjokeen, ja sitä kutsutaan usein Irakin kansallisruoaksi.",
        "flavor": "Mehukas kala, paahteinen pinta ja raikas sitrus.",
        "technique": "Käytä epäsuoraa grillilämpöä ja sovita kypsennysaika kalan paksuuteen.",
        "essentials": [
          "1 kokonainen puhdistettu karppi tai muu sopiva kokonainen kala (noin 1,2 kg)",
          "2 rkl öljyä",
          "1 tl kurkumaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 60 min",
          "ingredients": [
            "1 kokonainen puhdistettu karppi tai muu sopiva kokonainen kala (noin 1,2 kg)",
            "2 rkl öljyä",
            "1 tl kurkumaa",
            "suolaa ja pippuria",
            "1 sitruuna",
            "2 tomaattia",
            "1 sipuli"
          ],
          "steps": [
            "Pyydä kalakauppiasta avaamaan kala niin, että sen voi levittää tasaiseksi.",
            "Sivele öljyllä ja mausta suolalla, pippurilla ja kurkumalla.",
            "Grillaa epäsuoralla lämmöllä kannen alla läpikypsäksi, noin 63 °C paksuimmassa kohdassa.",
            "Tarjoa sitruunan, tomaattien ja sipulin kanssa."
          ]
        },
        "variants": [
          "Joissakin muunnelmissa käytetään tomaattipohjaista päällystettä ja tamarindia."
        ],
        "serving": [
          "Tarjoa ohutleivän, yrttien ja kasvisten kanssa."
        ],
        "commonMistakes": [
          "Älä pidä paksua kalaa suoraan kovalla lämmöllä koko kypsennyksen ajan."
        ]
      }
    },
    "is": {
      "summary": "Írakskur grillréttur úr heilum, útflöttum fiski, hefðbundið ferskvatnsfiski á borð við karpa.",
      "body": {
        "overview": "Fiskurinn er opnaður og eldaður hægt nærri glóðum. Heima má elda hann á grilli með loki.",
        "history": "Masgouf tengist einkum Bagdad og ánni Tígris og er oft nefndur þjóðarréttur Íraks.",
        "flavor": "Safaríkur fiskur með ristuðu yfirborði og fersku sítrusbragði.",
        "technique": "Notið óbeinan grillhita og stillið eldunartímann eftir þykkt fisksins.",
        "essentials": [
          "1 heill hreinsaður karpi eða annar hentugur heill fiskur (um 1,2 kg)",
          "2 msk olía",
          "1 tsk túrmerik"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 60 mín.",
          "ingredients": [
            "1 heill hreinsaður karpi eða annar hentugur heill fiskur (um 1,2 kg)",
            "2 msk olía",
            "1 tsk túrmerik",
            "salt og pipar",
            "1 sítróna",
            "2 tómatar",
            "1 laukur"
          ],
          "steps": [
            "Biðjið fisksalann að opna fiskinn svo hann geti legið flatur.",
            "Penslið með olíu og kryddið með salti, pipar og túrmeriki.",
            "Grillið við óbeinan hita undir loki þar til fiskurinn er gegnsoðinn, um 63 °C í þykkasta hlutanum.",
            "Berið fram með sítrónu, tómötum og lauk."
          ]
        },
        "variants": [
          "Tómatblanda ofan á og tamarind eru notuð í sumum afbrigðum."
        ],
        "serving": [
          "Berið fram með flatbrauði, kryddjurtum og grænmeti."
        ],
        "commonMistakes": [
          "Setjið ekki þykkan fisk beint yfir háan hita allan eldunartímann."
        ]
      }
    }
  },
  "kabsa": {
    "nn": {
      "summary": "Krydra langkorna ris med kjøt eller kylling, kjend frå Saudi-Arabia.",
      "body": {
        "overview": "Ris blir kokt i aromatisk kraft med krydder. Kylling og tomat inngår i mange variantar.",
        "history": "Kabsa er ein sentral saudiarabisk mattradisjon med regionale variasjonar.",
        "flavor": "Varmt krydra, fyldig og lett syrleg.",
        "technique": "Tilpass kraftmengda til risen og lat risen kvile før servering.",
        "essentials": [
          "350 g basmatiris",
          "800 g kyllinglår",
          "1 lauk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 75 min",
          "ingredients": [
            "350 g basmatiris",
            "800 g kyllinglår",
            "1 lauk",
            "2 tomatar",
            "2 kvitlauksfedd",
            "kardemomme",
            "kanel",
            "spisskummen",
            "1 tørka lime",
            "600 ml kraft, omtrent",
            "olje"
          ],
          "steps": [
            "Skyl risen godt.",
            "Fres lauk, kvitlauk og krydder, og brun kyllingen lett.",
            "Tilset tomat og kraft og trekk kyllingen til gjennomsteikt (minst 74 °C).",
            "Ta ut kyllingen, kok risen i oppmålt kraft under lok til mør, og lat kvile.",
            "Server kyllingen over risen, eventuelt etter kort gratinering."
          ]
        },
        "variants": [
          "Lam og andre typar kjøt blir òg brukte, og krydderblandinga varierer."
        ],
        "serving": [
          "Server på stort fat med salat."
        ],
        "commonMistakes": [
          "Ikkje tilset for mykje kraft utan å ta omsyn til ristypen."
        ]
      }
    },
    "sv": {
      "summary": "Kryddigt långkornigt ris med kött eller kyckling, känt från Saudiarabien.",
      "body": {
        "overview": "Ris kokas i aromatisk buljong med kryddor. Kyckling och tomat ingår i många varianter.",
        "history": "Kabsa är en central saudisk mattradition med regionala variationer.",
        "flavor": "Varmt kryddad, fyllig och lätt syrlig.",
        "technique": "Anpassa buljongmängden till riset och låt riset vila före servering.",
        "essentials": [
          "350 g basmatiris",
          "800 g kycklinglår",
          "1 lök"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 75 min",
          "ingredients": [
            "350 g basmatiris",
            "800 g kycklinglår",
            "1 lök",
            "2 tomater",
            "2 vitlöksklyftor",
            "kardemumma",
            "kanel",
            "spiskummin",
            "1 torkad limefrukt",
            "600 ml buljong, ungefär",
            "olja"
          ],
          "steps": [
            "Skölj riset ordentligt.",
            "Fräs lök, vitlök och kryddor och bryn kycklingen lätt.",
            "Tillsätt tomat och buljong och sjud kycklingen tills den är genomkokt (minst 74 °C).",
            "Ta upp kycklingen, koka riset i uppmätt buljong under lock tills det är mjukt och låt vila.",
            "Servera kycklingen ovanpå riset, eventuellt efter kort gratinering."
          ]
        },
        "variants": [
          "Lamm och andra köttslag används också, och kryddblandningen varierar."
        ],
        "serving": [
          "Servera på ett stort fat med sallad."
        ],
        "commonMistakes": [
          "Tillsätt inte för mycket buljong utan att ta hänsyn till rissorten."
        ]
      }
    },
    "da": {
      "summary": "Krydrede langkornede ris med kød eller kylling, kendt fra Saudi-Arabien.",
      "body": {
        "overview": "Ris koges i aromatisk fond med krydderier. Kylling og tomat indgår i mange varianter.",
        "history": "Kabsa er en central saudisk madtradition med regionale variationer.",
        "flavor": "Varmt krydret, fyldig og let syrlig.",
        "technique": "Tilpas fondmængden til risene, og lad dem hvile før servering.",
        "essentials": [
          "350 g basmatiris",
          "800 g kyllingelår",
          "1 løg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 75 min",
          "ingredients": [
            "350 g basmatiris",
            "800 g kyllingelår",
            "1 løg",
            "2 tomater",
            "2 fed hvidløg",
            "kardemomme",
            "kanel",
            "spidskommen",
            "1 tørret limefrugt",
            "600 ml fond, omtrent",
            "olie"
          ],
          "steps": [
            "Skyl risene grundigt.",
            "Svits løg, hvidløg og krydderier, og brun kyllingen let.",
            "Tilsæt tomat og fond, og lad kyllingen simre, til den er gennemtilberedt (mindst 74 °C).",
            "Tag kyllingen op, kog risene i afmålt fond under låg, til de er møre, og lad hvile.",
            "Servér kyllingen oven på risene, eventuelt efter kort gratinering."
          ]
        },
        "variants": [
          "Lam og andre kødtyper bruges også, og krydderiblandingen varierer."
        ],
        "serving": [
          "Servér på et stort fad med salat."
        ],
        "commonMistakes": [
          "Tilsæt ikke for meget fond uden at tage hensyn til ristypen."
        ]
      }
    },
    "fi": {
      "summary": "Maustettua pitkäjyväistä riisiä lihan tai kanan kanssa, tunnettu Saudi-Arabiasta.",
      "body": {
        "overview": "Riisi kypsennetään aromaattisessa mausteliemessä. Kana ja tomaatti kuuluvat moniin muunnelmiin.",
        "history": "Kabsa on keskeinen saudiarabialainen ruokaperinne, jolla on alueellisia muunnelmia.",
        "flavor": "Lämpimän mausteinen, täyteläinen ja hieman hapan.",
        "technique": "Sovita liemen määrä riisiin ja anna riisin vetäytyä ennen tarjoilua.",
        "essentials": [
          "350 g basmatiriisiä",
          "800 g kanan reisiä",
          "1 sipuli"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 75 min",
          "ingredients": [
            "350 g basmatiriisiä",
            "800 g kanan reisiä",
            "1 sipuli",
            "2 tomaattia",
            "2 valkosipulinkynttä",
            "kardemummaa",
            "kanelia",
            "juustokuminaa",
            "1 kuivattu limetti",
            "600 ml lientä, suunnilleen",
            "öljyä"
          ],
          "steps": [
            "Huuhtele riisi hyvin.",
            "Kuullota sipuli, valkosipuli ja mausteet ja ruskista kana kevyesti.",
            "Lisää tomaatti ja liemi ja hauduta kana läpikypsäksi (vähintään 74 °C).",
            "Nosta kana pois, keitä riisi mitatussa liemimäärässä kannen alla kypsäksi ja anna vetäytyä.",
            "Tarjoa kana riisin päällä, halutessasi lyhyen gratinoinnin jälkeen."
          ]
        },
        "variants": [
          "Myös lampaanlihaa ja muita lihalajeja käytetään, ja mausteseos vaihtelee."
        ],
        "serving": [
          "Tarjoa suurelta vadilta salaatin kanssa."
        ],
        "commonMistakes": [
          "Älä lisää liikaa lientä huomioimatta riisilajiketta."
        ]
      }
    },
    "is": {
      "summary": "Krydduð langkorna hrísgrjón með kjöti eða kjúklingi, þekkt frá Sádi-Arabíu.",
      "body": {
        "overview": "Hrísgrjón eru soðin í ilmandi soði með kryddi. Kjúklingur og tómatar eru í mörgum afbrigðum.",
        "history": "Kabsa er mikilvæg sádiarabísk matarhefð með svæðisbundnum afbrigðum.",
        "flavor": "Með hlýju kryddbragði, kraftmikið og örlítið súrt.",
        "technique": "Stillið magn soðs eftir hrísgrjónunum og látið þau hvíla fyrir framreiðslu.",
        "essentials": [
          "350 g basmati-hrísgrjón",
          "800 g kjúklingalæri",
          "1 laukur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 75 mín.",
          "ingredients": [
            "350 g basmati-hrísgrjón",
            "800 g kjúklingalæri",
            "1 laukur",
            "2 tómatar",
            "2 hvítlauksrif",
            "kardimommur",
            "kanill",
            "kúmen (cumin)",
            "1 þurrkuð límóna",
            "600 ml soð, um það bil",
            "olía"
          ],
          "steps": [
            "Skolið hrísgrjónin vel.",
            "Steikið lauk, hvítlauk og krydd og brúnið kjúklinginn létt.",
            "Bætið tómötum og soði við og látið kjúklinginn malla þar til hann er gegnsoðinn (að minnsta kosti 74 °C).",
            "Takið kjúklinginn upp, sjóðið hrísgrjónin í mældu magni soðs undir loki þar til mjúk og látið hvíla.",
            "Berið kjúklinginn fram yfir hrísgrjónunum, ef til vill eftir stutta gratíneringu."
          ]
        },
        "variants": [
          "Lambakjöt og aðrar kjöttegundir eru einnig notaðar og kryddblandan er breytileg."
        ],
        "serving": [
          "Berið fram á stóru fati með salati."
        ],
        "commonMistakes": [
          "Bætið ekki of miklu soði við án þess að taka tillit til tegundar hrísgrjóna."
        ]
      }
    }
  },
  "mandi": {
    "nn": {
      "summary": "Risrett med langsamt tilberedd kjøt og aromatiske krydder, med røykpreg i tradisjonell utgåve.",
      "body": {
        "overview": "Tradisjonell mandi blir laga i ein lukka omn eller ei grop. Heimevarianten brukar steikjeomn og gjenskaper ikkje den tradisjonelle røyksmaken fullt ut.",
        "history": "Mandi er særleg knytt til Hadramaut i Jemen og er utbreidd på Den arabiske halvøya.",
        "flavor": "Mildt krydra, saftig og aromatisk.",
        "technique": "Steik kjøtet kontrollert over risen slik at kjøtsafta gir smak.",
        "essentials": [
          "350 g basmatiris",
          "800 g kyllinglår",
          "1 lauk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 80 min",
          "ingredients": [
            "350 g basmatiris",
            "800 g kyllinglår",
            "1 lauk",
            "kardemomme",
            "spisskummen",
            "gurkemeie",
            "kanel",
            "600 ml kraft, omtrent",
            "olje",
            "salt"
          ],
          "steps": [
            "Skyl risen og fres lauk og krydder i litt olje.",
            "Fordel ris, lauk og tilpassa kraftmengde i ei eldfast form.",
            "Krydre kyllingen og legg han på rist over forma eller direkte oppå risen.",
            "Dekk laust med folie og steik ved 190 °C til risen er mør og kyllingen når minst 74 °C. Fjern folien mot slutten for gyllen overflate.",
            "Lat retten kvile kort før servering."
          ]
        },
        "variants": [
          "Lam er òg vanleg. Tradisjonell gropomn gir ein annan aroma enn vanleg steikjeomn."
        ],
        "serving": [
          "Server med tomat- og chilisaus."
        ],
        "commonMistakes": [
          "Ikkje bruk glødande kol innandørs for å etterlikne røykpreg."
        ]
      }
    },
    "sv": {
      "summary": "Risrätt med långsamt tillagat kött och aromatiska kryddor, med rökig smak i traditionell version.",
      "body": {
        "overview": "Traditionell mandi tillagas i en sluten ugn eller grop. Hemmavarianten använder vanlig ugn och återskapar inte den traditionella röksmaken fullt ut.",
        "history": "Mandi förknippas särskilt med Hadramaut i Jemen och är utbredd på Arabiska halvön.",
        "flavor": "Milt kryddad, saftig och aromatisk.",
        "technique": "Tillaga köttet kontrollerat ovanför riset så att köttsaften ger smak.",
        "essentials": [
          "350 g basmatiris",
          "800 g kycklinglår",
          "1 lök"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 80 min",
          "ingredients": [
            "350 g basmatiris",
            "800 g kycklinglår",
            "1 lök",
            "kardemumma",
            "spiskummin",
            "gurkmeja",
            "kanel",
            "600 ml buljong, ungefär",
            "olja",
            "salt"
          ],
          "steps": [
            "Skölj riset och fräs lök och kryddor i lite olja.",
            "Fördela ris, lök och anpassad mängd buljong i en ugnsform.",
            "Krydda kycklingen och lägg den på ett galler över formen eller direkt på riset.",
            "Täck löst med folie och tillaga vid 190 °C tills riset är mjukt och kycklingen når minst 74 °C. Ta bort folien mot slutet för gyllene yta.",
            "Låt rätten vila kort före servering."
          ]
        },
        "variants": [
          "Lamm är också vanligt. Traditionell gropugn ger en annan arom än vanlig ugn."
        ],
        "serving": [
          "Servera med tomat- och chilisås."
        ],
        "commonMistakes": [
          "Använd inte glödande kol inomhus för att efterlikna röksmaken."
        ]
      }
    },
    "da": {
      "summary": "Risret med langsomt tilberedt kød og aromatiske krydderier, med røgsmag i traditionel udgave.",
      "body": {
        "overview": "Traditionel mandi tilberedes i en lukket ovn eller grube. Hjemmevarianten bruger almindelig ovn og genskaber ikke den traditionelle røgsmag fuldt ud.",
        "history": "Mandi forbindes især med Hadramaut i Yemen og er udbredt på Den Arabiske Halvø.",
        "flavor": "Mildt krydret, saftig og aromatisk.",
        "technique": "Steg kødet kontrolleret over risene, så kødsaften giver smag.",
        "essentials": [
          "350 g basmatiris",
          "800 g kyllingelår",
          "1 løg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 80 min",
          "ingredients": [
            "350 g basmatiris",
            "800 g kyllingelår",
            "1 løg",
            "kardemomme",
            "spidskommen",
            "gurkemeje",
            "kanel",
            "600 ml fond, omtrent",
            "olie",
            "salt"
          ],
          "steps": [
            "Skyl risene, og svits løg og krydderier i lidt olie.",
            "Fordel ris, løg og tilpasset fondmængde i et ovnfast fad.",
            "Krydr kyllingen, og læg den på en rist over fadet eller direkte oven på risene.",
            "Dæk løst med folie, og steg ved 190 °C, til risene er møre, og kyllingen når mindst 74 °C. Fjern folien mod slutningen for en gylden overflade.",
            "Lad retten hvile kort før servering."
          ]
        },
        "variants": [
          "Lam er også almindeligt. Traditionel grubeovn giver en anden aroma end almindelig ovn."
        ],
        "serving": [
          "Servér med tomat- og chilisauce."
        ],
        "commonMistakes": [
          "Brug ikke glødende kul indendørs for at efterligne røgsmagen."
        ]
      }
    },
    "fi": {
      "summary": "Riisiruoka, jossa on hitaasti kypsennettyä lihaa ja aromaattisia mausteita sekä perinteisessä versiossa savun makua.",
      "body": {
        "overview": "Perinteinen mandi valmistetaan suljetussa uunissa tai kuopassa. Kotiversiossa käytetään tavallista uunia, joka ei täysin jäljittele perinteistä savun makua.",
        "history": "Mandi yhdistetään erityisesti Jemenin Hadramautiin, ja se on yleinen Arabian niemimaalla.",
        "flavor": "Miedosti mausteinen, mehukas ja aromaattinen.",
        "technique": "Kypsennä liha hallitusti riisin yläpuolella, jotta lihasnesteet maustavat riisin.",
        "essentials": [
          "350 g basmatiriisiä",
          "800 g kanan reisiä",
          "1 sipuli"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 80 min",
          "ingredients": [
            "350 g basmatiriisiä",
            "800 g kanan reisiä",
            "1 sipuli",
            "kardemummaa",
            "juustokuminaa",
            "kurkumaa",
            "kanelia",
            "600 ml lientä, suunnilleen",
            "öljyä",
            "suolaa"
          ],
          "steps": [
            "Huuhtele riisi ja kuullota sipuli ja mausteet öljytilkassa.",
            "Jaa riisi, sipuli ja sopiva määrä lientä uunivuokaan.",
            "Mausta kana ja aseta ritilälle vuoan päälle tai suoraan riisin pinnalle.",
            "Peitä löyhästi foliolla ja paista 190 °C:ssa, kunnes riisi on kypsää ja kanan sisälämpötila vähintään 74 °C. Poista folio loppuvaiheessa kullanruskean pinnan saamiseksi.",
            "Anna ruoan vetäytyä hetki ennen tarjoilua."
          ]
        },
        "variants": [
          "Myös lampaanliha on yleinen. Perinteinen maakuoppauuni antaa erilaisen aromin kuin tavallinen uuni."
        ],
        "serving": [
          "Tarjoa tomaatti-chilikastikkeen kanssa."
        ],
        "commonMistakes": [
          "Älä käytä hehkuvia hiiliä sisätiloissa savun maun jäljittelemiseksi."
        ]
      }
    },
    "is": {
      "summary": "Hrísgrjónaréttur með hægelduðu kjöti og ilmandi kryddi, með reykbragði í hefðbundinni útgáfu.",
      "body": {
        "overview": "Hefðbundið mandi er eldað í lokuðum ofni eða gryfju. Heimaútgáfan notar venjulegan ofn og endurskapar ekki hefðbundna reykbragðið að fullu.",
        "history": "Mandi tengist einkum Hadramaut í Jemen og er útbreitt á Arabíuskaga.",
        "flavor": "Mildilega kryddað, safaríkt og ilmandi.",
        "technique": "Eldið kjötið við stýrðan hita yfir hrísgrjónunum svo kjötsafinn gefi bragð.",
        "essentials": [
          "350 g basmati-hrísgrjón",
          "800 g kjúklingalæri",
          "1 laukur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 80 mín.",
          "ingredients": [
            "350 g basmati-hrísgrjón",
            "800 g kjúklingalæri",
            "1 laukur",
            "kardimommur",
            "kúmen (cumin)",
            "túrmerik",
            "kanill",
            "600 ml soð, um það bil",
            "olía",
            "salt"
          ],
          "steps": [
            "Skolið hrísgrjónin og steikið lauk og krydd í smá olíu.",
            "Dreifið hrísgrjónum, lauk og hæfilegu magni soðs í eldfast mót.",
            "Kryddið kjúklinginn og setjið á grind yfir mótinu eða beint ofan á hrísgrjónin.",
            "Hyljið lauslega með álpappír og bakið við 190 °C þar til hrísgrjónin eru mjúk og kjúklingurinn nær að minnsta kosti 74 °C. Fjarlægið álpappírinn undir lokin svo yfirborðið verði gullið.",
            "Látið réttinn hvíla stutt fyrir framreiðslu."
          ]
        },
        "variants": [
          "Lambakjöt er einnig algengt. Hefðbundinn gryfjuofn gefur annan ilm en venjulegur ofn."
        ],
        "serving": [
          "Berið fram með tómat- og chili-sósu."
        ],
        "commonMistakes": [
          "Notið ekki glóandi kol innandyra til að líkja eftir reykbragði."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
