import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave20 = {
  "pastitsio": {
    "nn": {
      "summary": "Gresk omnsbakt pasta med krydra kjøtsaus og béchamel.",
      "body": {
        "overview": "Rørforma pasta, kjøtsaus og kvit saus blir lagde i ei form og gratinerte.",
        "history": "Pastitsio er ein kjend gresk familiematrett med trekk frå dei omnsbakte pastatradisjonane i Middelhavet.",
        "flavor": "Fyldig, kremete og aromatisk med varme krydder.",
        "technique": "Kok pastaen litt kortare enn vanleg og lat kjøtsausen bli tjukk.",
        "essentials": [
          "350 g rørforma pasta",
          "400 g kjøtdeig",
          "1 lauk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 90 min",
          "ingredients": [
            "350 g rørforma pasta",
            "400 g kjøtdeig",
            "1 lauk",
            "400 g tomatar",
            "kanel",
            "40 g smør",
            "40 g mjøl",
            "500 ml mjølk",
            "80 g riven ost"
          ],
          "steps": [
            "Kok pastaen til nesten mør og lat han renne av.",
            "Brun kjøt og lauk, tilset tomat og kanel og kok inn.",
            "Lag béchamel av smør, mjøl og mjølk.",
            "Legg pasta, kjøtsaus og béchamel lagvis i ei form og topp med ost.",
            "Steik ved 190 °C til gyllen og gjennomvarm, og lat kvile før oppdeling."
          ]
        },
        "variants": [
          "Lange pastitsiorøyr er tradisjonelle, men andre rørforma pastatypar kan brukast heime."
        ],
        "serving": [
          "Server med salat."
        ],
        "commonMistakes": [
          "Ikkje lat pastaen bli overkokt før omnssteikinga."
        ]
      }
    },
    "sv": {
      "summary": "Grekisk ugnsbakad pasta med kryddig köttsås och béchamel.",
      "body": {
        "overview": "Rörformad pasta, köttsås och vit sås läggs i en form och gratineras.",
        "history": "Pastitsio är en välkänd grekisk familjerätt med drag från Medelhavets ugnsbakade pastatraditioner.",
        "flavor": "Fyllig, krämig och aromatisk med varma kryddor.",
        "technique": "Koka pastan lite kortare än vanligt och låt köttsåsen bli tjock.",
        "essentials": [
          "350 g rörformad pasta",
          "400 g köttfärs",
          "1 lök"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 90 min",
          "ingredients": [
            "350 g rörformad pasta",
            "400 g köttfärs",
            "1 lök",
            "400 g tomater",
            "kanel",
            "40 g smör",
            "40 g mjöl",
            "500 ml mjölk",
            "80 g riven ost"
          ],
          "steps": [
            "Koka pastan tills den nästan är mjuk och låt rinna av.",
            "Bryn kött och lök, tillsätt tomat och kanel och koka ihop.",
            "Gör béchamel av smör, mjöl och mjölk.",
            "Varva pasta, köttsås och béchamel i en form och toppa med ost.",
            "Grädda vid 190 °C tills rätten är gyllene och genomvarm, låt vila innan den delas i bitar."
          ]
        },
        "variants": [
          "Långa pastitsiorör är traditionella, men andra rörformade pastasorter kan användas hemma."
        ],
        "serving": [
          "Servera med sallad."
        ],
        "commonMistakes": [
          "Överkoka inte pastan före ugnsbakningen."
        ]
      }
    },
    "da": {
      "summary": "Græsk ovnbagt pasta med krydret kødsauce og béchamel.",
      "body": {
        "overview": "Rørformet pasta, kødsauce og hvid sauce lægges i et fad og gratineres.",
        "history": "Pastitsio er en kendt græsk familieret med træk fra Middelhavets ovnbagte pastatraditioner.",
        "flavor": "Fyldig, cremet og aromatisk med varme krydderier.",
        "technique": "Kog pastaen lidt kortere end normalt, og lad kødsaucen blive tyk.",
        "essentials": [
          "350 g rørformet pasta",
          "400 g hakket kød",
          "1 løg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 90 min",
          "ingredients": [
            "350 g rørformet pasta",
            "400 g hakket kød",
            "1 løg",
            "400 g tomater",
            "kanel",
            "40 g smør",
            "40 g mel",
            "500 ml mælk",
            "80 g revet ost"
          ],
          "steps": [
            "Kog pastaen, til den næsten er mør, og lad den dryppe af.",
            "Brun kød og løg, tilsæt tomat og kanel, og kog ind.",
            "Lav béchamel af smør, mel og mælk.",
            "Læg pasta, kødsauce og béchamel lagvis i et fad, og top med ost.",
            "Bag ved 190 °C, til retten er gylden og gennemvarm, og lad den hvile før udskæring."
          ]
        },
        "variants": [
          "Lange pastitsiorør er traditionelle, men andre rørformede pastatyper kan bruges hjemme."
        ],
        "serving": [
          "Servér med salat."
        ],
        "commonMistakes": [
          "Kog ikke pastaen for meget før ovnbagningen."
        ]
      }
    },
    "fi": {
      "summary": "Kreikkalainen uunipasta, jossa on mausteista lihakastiketta ja béchamelkastiketta.",
      "body": {
        "overview": "Putkimainen pasta, lihakastike ja valkokastike ladotaan vuokaan ja gratinoidaan.",
        "history": "Pastitsio on tunnettu kreikkalainen perheruoka, jossa on Välimeren uunipastaperinteen piirteitä.",
        "flavor": "Täyteläinen, kermainen ja aromaattinen, lämpimän mausteinen.",
        "technique": "Keitä pastaa hieman tavallista lyhyemmän ajan ja keitä lihakastike paksuksi.",
        "essentials": [
          "350 g putkimaista pastaa",
          "400 g jauhelihaa",
          "1 sipuli"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 90 min",
          "ingredients": [
            "350 g putkimaista pastaa",
            "400 g jauhelihaa",
            "1 sipuli",
            "400 g tomaatteja",
            "kanelia",
            "40 g voita",
            "40 g jauhoja",
            "500 ml maitoa",
            "80 g juustoraastetta"
          ],
          "steps": [
            "Keitä pasta lähes kypsäksi ja valuta.",
            "Ruskista liha ja sipuli, lisää tomaatti ja kaneli ja keitä kokoon.",
            "Valmista béchamel voista, jauhoista ja maidosta.",
            "Lado pasta, lihakastike ja béchamel kerroksittain vuokaan ja lisää päälle juusto.",
            "Paista 190 °C:ssa kullanruskeaksi ja kauttaaltaan kuumaksi ja anna vetäytyä ennen leikkaamista."
          ]
        },
        "variants": [
          "Pitkät pastitsioputket ovat perinteisiä, mutta kotona voi käyttää muitakin putkimaisia pastalajeja."
        ],
        "serving": [
          "Tarjoa salaatin kanssa."
        ],
        "commonMistakes": [
          "Älä keitä pastaa liian kypsäksi ennen uunissa paistamista."
        ]
      }
    },
    "is": {
      "summary": "Grískt ofnbakað pasta með kryddaðri kjötsósu og béchamel-sósu.",
      "body": {
        "overview": "Pasta í rörum, kjötsósa og hvít sósa eru sett í mót og gratíneruð.",
        "history": "Pastitsio er þekktur grískur fjölskylduréttur með einkenni ofnbakaðra pastarétta við Miðjarðarhaf.",
        "flavor": "Bragðmikið, rjómakennt og ilmandi af hlýjum kryddum.",
        "technique": "Sjóðið pastað aðeins skemur en venjulega og látið kjötsósuna þykkna.",
        "essentials": [
          "350 g pasta í rörum",
          "400 g hakk",
          "1 laukur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 90 mín.",
          "ingredients": [
            "350 g pasta í rörum",
            "400 g hakk",
            "1 laukur",
            "400 g tómatar",
            "kanill",
            "40 g smjör",
            "40 g hveiti",
            "500 ml mjólk",
            "80 g rifinn ostur"
          ],
          "steps": [
            "Sjóðið pastað þar til það er næstum mjúkt og látið renna af því.",
            "Brúnið kjöt og lauk, bætið tómötum og kanil við og sjóðið niður.",
            "Búið til béchamel úr smjöri, hveiti og mjólk.",
            "Setjið pasta, kjötsósu og béchamel í lög í mót og stráið osti yfir.",
            "Bakið við 190 °C þar til rétturinn er gullinn og heitur í gegn og látið hvíla áður en skorið er í bita."
          ]
        },
        "variants": [
          "Löng pastitsio-pastarör eru hefðbundin en nota má aðrar rörlaga pastategundir heima."
        ],
        "serving": [
          "Berið fram með salati."
        ],
        "commonMistakes": [
          "Ofsjóðið ekki pastað fyrir ofnbakstur."
        ]
      }
    }
  },
  "nasi-goreng": {
    "nn": {
      "summary": "Indonesisk steikt ris med søt soyasaus, krydder og ofte speilegg.",
      "body": {
        "overview": "Kokt ris blir woksteikt med aromatiske ingrediensar, kecap manis og valfri proteinkjelde.",
        "history": "Nasi goreng er ein utbreidd indonesisk kvardagsrett med mange lokale variantar.",
        "flavor": "Søtleg, salt og rista, med chili etter smak.",
        "technique": "Bruk avkjølt ris som har vore oppbevart forsvarleg, og steik i små omgangar.",
        "essentials": [
          "600 g kokt ris",
          "2 sjalottlaukar",
          "2 kvitlauksfedd"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 25 min",
          "ingredients": [
            "600 g kokt ris",
            "2 sjalottlaukar",
            "2 kvitlauksfedd",
            "2 ss kecap manis",
            "chili",
            "4 egg",
            "olje",
            "agurk"
          ],
          "steps": [
            "Fres hakka lauk, kvitlauk og chili.",
            "Tilset risen og steik til rykande varm.",
            "Vend inn kecap manis og smak til.",
            "Steik egga separat og server med ris og agurk."
          ]
        },
        "variants": [
          "Variant med kylling, sjømat eller geitekjøt."
        ],
        "serving": [
          "Server med speilegg, agurk og krupuk."
        ],
        "commonMistakes": [
          "Ikkje bruk ris som har stått lenge i romtemperatur."
        ]
      }
    },
    "sv": {
      "summary": "Indonesiskt stekt ris med söt sojasås, kryddor och ofta stekt ägg.",
      "body": {
        "overview": "Kokt ris wokas med aromatiska ingredienser, kecap manis och valfri proteinkälla.",
        "history": "Nasi goreng är en vanlig indonesisk vardagsrätt med många lokala varianter.",
        "flavor": "Sötaktig, salt och rostad, med chili efter smak.",
        "technique": "Använd avsvalnat ris som har förvarats säkert och stek i små omgångar.",
        "essentials": [
          "600 g kokt ris",
          "2 schalottenlökar",
          "2 vitlöksklyftor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 25 min",
          "ingredients": [
            "600 g kokt ris",
            "2 schalottenlökar",
            "2 vitlöksklyftor",
            "2 msk kecap manis",
            "chili",
            "4 ägg",
            "olja",
            "gurka"
          ],
          "steps": [
            "Fräs hackad lök, vitlök och chili.",
            "Tillsätt riset och stek tills det är rykande varmt.",
            "Vänd ner kecap manis och smaka av.",
            "Stek äggen separat och servera med ris och gurka."
          ]
        },
        "variants": [
          "Varianter med kyckling, fisk och skaldjur eller getkött."
        ],
        "serving": [
          "Servera med stekt ägg, gurka och krupuk."
        ],
        "commonMistakes": [
          "Använd inte ris som har stått länge i rumstemperatur."
        ]
      }
    },
    "da": {
      "summary": "Indonesiske stegte ris med sød sojasauce, krydderier og ofte spejlæg.",
      "body": {
        "overview": "Kogte ris woksteges med aromatiske ingredienser, kecap manis og valgfri proteinkilde.",
        "history": "Nasi goreng er en udbredt indonesisk hverdagsret med mange lokale varianter.",
        "flavor": "Sødlig, salt og ristet, med chili efter smag.",
        "technique": "Brug afkølede ris, der har været opbevaret forsvarligt, og steg ad små omgange.",
        "essentials": [
          "600 g kogte ris",
          "2 skalotteløg",
          "2 fed hvidløg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 25 min",
          "ingredients": [
            "600 g kogte ris",
            "2 skalotteløg",
            "2 fed hvidløg",
            "2 spsk kecap manis",
            "chili",
            "4 æg",
            "olie",
            "agurk"
          ],
          "steps": [
            "Svits hakket løg, hvidløg og chili.",
            "Tilsæt risene, og steg, til de er rygende varme.",
            "Vend kecap manis i, og smag til.",
            "Steg æggene separat, og servér med ris og agurk."
          ]
        },
        "variants": [
          "Varianter med kylling, fisk og skaldyr eller gedekød."
        ],
        "serving": [
          "Servér med spejlæg, agurk og krupuk."
        ],
        "commonMistakes": [
          "Brug ikke ris, der har stået længe ved stuetemperatur."
        ]
      }
    },
    "fi": {
      "summary": "Indonesialainen paistettu riisi, jossa on makeaa soijakastiketta, mausteita ja usein paistettu kananmuna.",
      "body": {
        "overview": "Keitetty riisi wokataan aromaattisten ainesten, kecap manisin ja valinnaisen proteiininlähteen kanssa.",
        "history": "Nasi goreng on yleinen indonesialainen arkiruoka, jolla on monia paikallisia muunnelmia.",
        "flavor": "Makeahko, suolainen ja paahteinen, chiliä maun mukaan.",
        "technique": "Käytä jäähdytettyä riisiä, joka on säilytetty turvallisesti, ja paista pienissä erissä.",
        "essentials": [
          "600 g keitettyä riisiä",
          "2 salottisipulia",
          "2 valkosipulinkynttä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 25 min",
          "ingredients": [
            "600 g keitettyä riisiä",
            "2 salottisipulia",
            "2 valkosipulinkynttä",
            "2 rkl kecap manisia",
            "chiliä",
            "4 kananmunaa",
            "öljyä",
            "kurkkua"
          ],
          "steps": [
            "Kuullota hienonnettu sipuli, valkosipuli ja chili.",
            "Lisää riisi ja paista höyryävän kuumaksi.",
            "Sekoita kecap manis joukkoon ja mausta.",
            "Paista kananmunat erikseen ja tarjoa riisin ja kurkun kanssa."
          ]
        },
        "variants": [
          "Muunnelmia kanalla, merenelävillä tai vuohenlihalla."
        ],
        "serving": [
          "Tarjoa paistetun kananmunan, kurkun ja krupukin kanssa."
        ],
        "commonMistakes": [
          "Älä käytä riisiä, joka on ollut pitkään huoneenlämmössä."
        ]
      }
    },
    "is": {
      "summary": "Indónesísk steikt hrísgrjón með sætri sojasósu, kryddi og oft steiktu eggi.",
      "body": {
        "overview": "Soðin hrísgrjón eru woksteikt með ilmandi hráefnum, kecap manis og próteingjafa að eigin vali.",
        "history": "Nasi goreng er útbreiddur indónesískur hversdagsréttur með mörgum staðbundnum afbrigðum.",
        "flavor": "Sætlegt, salt og ristað, með chili eftir smekk.",
        "technique": "Notið kæld hrísgrjón sem hafa verið geymd á öruggan hátt og steikið í litlum skömmtum.",
        "essentials": [
          "600 g soðin hrísgrjón",
          "2 skalottlaukar",
          "2 hvítlauksrif"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 25 mín.",
          "ingredients": [
            "600 g soðin hrísgrjón",
            "2 skalottlaukar",
            "2 hvítlauksrif",
            "2 msk kecap manis",
            "chili",
            "4 egg",
            "olía",
            "agúrka"
          ],
          "steps": [
            "Steikið saxaðan lauk, hvítlauk og chili.",
            "Bætið hrísgrjónunum við og steikið þar til þau eru rjúkandi heit.",
            "Blandið kecap manis saman við og smakkið til.",
            "Steikið eggin sér og berið fram með hrísgrjónum og agúrku."
          ]
        },
        "variants": [
          "Afbrigði með kjúklingi, sjávarfangi eða geitakjöti."
        ],
        "serving": [
          "Berið fram með steiktu eggi, agúrku og krupuk."
        ],
        "commonMistakes": [
          "Notið ekki hrísgrjón sem hafa staðið lengi við stofuhita."
        ]
      }
    }
  },
  "mie-goreng": {
    "nn": {
      "summary": "Steikte kveitenudlar med grønsaker, egg og krydra saus.",
      "body": {
        "overview": "Nudlane blir woksteikte med aromatiske ingrediensar og saus. Søt soyasaus er vanleg i indonesiske variantar.",
        "history": "Steikte nudlar finst i mange søraustasiatiske tradisjonar, mellom anna indonesisk mie goreng og malaysisk mee goreng.",
        "flavor": "Søt-salt, aromatisk og lett sterk.",
        "technique": "Klargjer nudlane og sausen før woken blir varma.",
        "essentials": [
          "350 g kveitenudlar",
          "2 egg",
          "200 g kål"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30 min",
          "ingredients": [
            "350 g kveitenudlar",
            "2 egg",
            "200 g kål",
            "1 gulrot",
            "2 kvitlauksfedd",
            "2 ss kecap manis",
            "1 ss soyasaus",
            "chili",
            "olje"
          ],
          "steps": [
            "Kok nudlane etter rettleiinga og lat dei renne av.",
            "Fres kvitlauk, chili og grønsaker.",
            "Tilset egg og steik til dei stivnar.",
            "Vend inn nudlar og saus og steik raskt på høg varme."
          ]
        },
        "variants": [
          "Malaysisk mee goreng mamak har sin eigen krydder- og ingredienstradisjon."
        ],
        "serving": [
          "Server med lime og vårlauk."
        ],
        "commonMistakes": [
          "Unngå overkokte nudlar og ein overfylt wok."
        ]
      }
    },
    "sv": {
      "summary": "Stekta vetenudlar med grönsaker, ägg och kryddig sås.",
      "body": {
        "overview": "Nudlarna wokas med aromatiska ingredienser och sås. Söt sojasås är vanlig i indonesiska varianter.",
        "history": "Stekta nudlar finns i många sydostasiatiska traditioner, bland annat indonesisk mie goreng och malaysisk mee goreng.",
        "flavor": "Sötsalt, aromatisk och lätt stark.",
        "technique": "Förbered nudlar och sås innan woken värms.",
        "essentials": [
          "350 g vetenudlar",
          "2 ägg",
          "200 g kål"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30 min",
          "ingredients": [
            "350 g vetenudlar",
            "2 ägg",
            "200 g kål",
            "1 morot",
            "2 vitlöksklyftor",
            "2 msk kecap manis",
            "1 msk soja",
            "chili",
            "olja"
          ],
          "steps": [
            "Koka nudlarna enligt anvisningarna och låt dem rinna av.",
            "Fräs vitlök, chili och grönsaker.",
            "Tillsätt ägg och stek tills de stelnar.",
            "Vänd ner nudlar och sås och stek snabbt på hög värme."
          ]
        },
        "variants": [
          "Malaysisk mee goreng mamak har sin egen krydd- och ingredienstradition."
        ],
        "serving": [
          "Servera med lime och salladslök."
        ],
        "commonMistakes": [
          "Undvik överkokta nudlar och en överfull wok."
        ]
      }
    },
    "da": {
      "summary": "Stegte hvedenudler med grøntsager, æg og krydret sauce.",
      "body": {
        "overview": "Nudlerne woksteges med aromatiske ingredienser og sauce. Sød sojasauce er almindelig i indonesiske varianter.",
        "history": "Stegte nudler findes i mange sydøstasiatiske traditioner, blandt andet indonesisk mie goreng og malaysisk mee goreng.",
        "flavor": "Sød-salt, aromatisk og let stærk.",
        "technique": "Klargør nudlerne og saucen, før wokken varmes.",
        "essentials": [
          "350 g hvedenudler",
          "2 æg",
          "200 g kål"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30 min",
          "ingredients": [
            "350 g hvedenudler",
            "2 æg",
            "200 g kål",
            "1 gulerod",
            "2 fed hvidløg",
            "2 spsk kecap manis",
            "1 spsk sojasauce",
            "chili",
            "olie"
          ],
          "steps": [
            "Kog nudlerne efter anvisningen, og lad dem dryppe af.",
            "Svits hvidløg, chili og grøntsager.",
            "Tilsæt æg, og steg, til de har sat sig.",
            "Vend nudler og sauce i, og steg hurtigt ved høj varme."
          ]
        },
        "variants": [
          "Malaysisk mee goreng mamak har sin egen krydderi- og ingredienstradition."
        ],
        "serving": [
          "Servér med lime og forårsløg."
        ],
        "commonMistakes": [
          "Undgå overkogte nudler og en overfyldt wok."
        ]
      }
    },
    "fi": {
      "summary": "Paistettuja vehnänuudeleita kasvisten, kananmunan ja mausteisen kastikkeen kanssa.",
      "body": {
        "overview": "Nuudelit wokataan aromaattisten ainesten ja kastikkeen kanssa. Makea soijakastike on yleinen indonesialaisissa muunnelmissa.",
        "history": "Paistettuja nuudeleita on monissa Kaakkois-Aasian ruokaperinteissä, kuten indonesialaisessa mie gorengissa ja malesialaisessa mee gorengissa.",
        "flavor": "Makeansuolainen, aromaattinen ja hieman tulinen.",
        "technique": "Valmistele nuudelit ja kastike ennen wokkipannun kuumentamista.",
        "essentials": [
          "350 g vehnänuudeleita",
          "2 kananmunaa",
          "200 g kaalia"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30 min",
          "ingredients": [
            "350 g vehnänuudeleita",
            "2 kananmunaa",
            "200 g kaalia",
            "1 porkkana",
            "2 valkosipulinkynttä",
            "2 rkl kecap manisia",
            "1 rkl soijakastiketta",
            "chiliä",
            "öljyä"
          ],
          "steps": [
            "Keitä nuudelit pakkauksen ohjeen mukaan ja valuta.",
            "Kuullota valkosipuli, chili ja kasvikset.",
            "Lisää kananmunat ja paista, kunnes ne hyytyvät.",
            "Kääntele nuudelit ja kastike joukkoon ja paista nopeasti kovalla lämmöllä."
          ]
        },
        "variants": [
          "Malesialaisella mee goreng mamakilla on oma mauste- ja raaka-aineperinteensä."
        ],
        "serving": [
          "Tarjoa limetin ja kevätsipulin kanssa."
        ],
        "commonMistakes": [
          "Vältä ylikypsiä nuudeleita ja liian täyttä wokkipannua."
        ]
      }
    },
    "is": {
      "summary": "Steiktar hveitinúðlur með grænmeti, eggjum og kryddaðri sósu.",
      "body": {
        "overview": "Núðlurnar eru woksteiktar með ilmandi hráefnum og sósu. Sæt sojasósa er algeng í indónesískum afbrigðum.",
        "history": "Steiktar núðlur eru til í mörgum matarhefðum Suðaustur-Asíu, meðal annars indónesísku mie goreng og malasísku mee goreng.",
        "flavor": "Sætsalt, ilmandi og örlítið sterkt.",
        "technique": "Undirbúið núðlurnar og sósuna áður en wokpannan er hituð.",
        "essentials": [
          "350 g hveitinúðlur",
          "2 egg",
          "200 g kál"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30 mín.",
          "ingredients": [
            "350 g hveitinúðlur",
            "2 egg",
            "200 g kál",
            "1 gulrót",
            "2 hvítlauksrif",
            "2 msk kecap manis",
            "1 msk sojasósa",
            "chili",
            "olía"
          ],
          "steps": [
            "Sjóðið núðlurnar samkvæmt leiðbeiningum og látið renna af þeim.",
            "Steikið hvítlauk, chili og grænmeti.",
            "Bætið eggjum við og steikið þar til þau stífna.",
            "Blandið núðlum og sósu saman við og steikið hratt við háan hita."
          ]
        },
        "variants": [
          "Malasískt mee goreng mamak hefur sínar eigin hefðir í kryddi og hráefnum."
        ],
        "serving": [
          "Berið fram með límónu og vorlauk."
        ],
        "commonMistakes": [
          "Forðist ofsoðnar núðlur og yfirfulla wokpönnu."
        ]
      }
    }
  },
  "rendang": {
    "nn": {
      "summary": "Langtidskokt kjøt med kokosmjølk og krydder til ein konsentrert, mørk rett.",
      "body": {
        "overview": "Kjøt trekkjer i aromatisk kokosmjølk som gradvis blir kokt inn.",
        "history": "Rendang kjem frå matkulturen til minangkabaufolket på Vest-Sumatra og er knytt til høgtider og gjestfridom.",
        "flavor": "Djup, krydra, fyldig og aromatisk.",
        "technique": "Lat væska koke langsamt inn, og rør oftare mot slutten.",
        "essentials": [
          "700 g storfekjøt til gryte",
          "600 ml kokosmjølk",
          "4 sjalottlaukar"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 3–4 timar",
          "ingredients": [
            "700 g storfekjøt til gryte",
            "600 ml kokosmjølk",
            "4 sjalottlaukar",
            "3 kvitlauksfedd",
            "galangal",
            "ingefær",
            "sitrongras",
            "chili",
            "makrutlimeblad"
          ],
          "steps": [
            "Mal lauk, kvitlauk, galangal, ingefær og chili til ein pasta.",
            "Fres pastaen og tilset kokosmjølk, kjøt, sitrongras og limeblad.",
            "Lat småkoke til kjøtet er mørt og væska kokt inn.",
            "Rør jamleg mot slutten til sausen omsluttar kjøtet tett."
          ]
        },
        "variants": [
          "Kalio har meir saus enn ein tørrare rendang."
        ],
        "serving": [
          "Server med ris og grønsaker."
        ],
        "commonMistakes": [
          "Ikkje bruk så høg varme at den konsentrerte krydderblandinga svir seg."
        ]
      }
    },
    "sv": {
      "summary": "Långkokt kött med kokosmjölk och kryddor till en koncentrerad, mörk rätt.",
      "body": {
        "overview": "Köttet får sjuda i aromatisk kokosmjölk som gradvis reduceras.",
        "history": "Rendang kommer från minangkabaufolkets matkultur på västra Sumatra och förknippas med högtider och gästfrihet.",
        "flavor": "Djup, kryddig, fyllig och aromatisk.",
        "technique": "Låt vätskan koka in långsamt och rör oftare mot slutet.",
        "essentials": [
          "700 g nötkött till gryta",
          "600 ml kokosmjölk",
          "4 schalottenlökar"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 3–4 timmar",
          "ingredients": [
            "700 g nötkött till gryta",
            "600 ml kokosmjölk",
            "4 schalottenlökar",
            "3 vitlöksklyftor",
            "galangal",
            "ingefära",
            "citrongräs",
            "chili",
            "makrutlimeblad"
          ],
          "steps": [
            "Mal lök, vitlök, galangal, ingefära och chili till en pasta.",
            "Fräs pastan och tillsätt kokosmjölk, kött, citrongräs och limeblad.",
            "Låt sjuda tills köttet är mört och vätskan reducerats.",
            "Rör regelbundet mot slutet tills såsen omsluter köttet tätt."
          ]
        },
        "variants": [
          "Kalio har mer sås än en torrare rendang."
        ],
        "serving": [
          "Servera med ris och grönsaker."
        ],
        "commonMistakes": [
          "Använd inte så hög värme att den koncentrerade kryddblandningen bränns."
        ]
      }
    },
    "da": {
      "summary": "Langtidskogt kød med kokosmælk og krydderier til en koncentreret, mørk ret.",
      "body": {
        "overview": "Kødet simrer i aromatisk kokosmælk, som gradvist koges ind.",
        "history": "Rendang stammer fra minangkabaufolkets madkultur på Vestsumatra og forbindes med højtider og gæstfrihed.",
        "flavor": "Dyb, krydret, fyldig og aromatisk.",
        "technique": "Lad væsken koge langsomt ind, og rør oftere mod slutningen.",
        "essentials": [
          "700 g oksekød til gryderet",
          "600 ml kokosmælk",
          "4 skalotteløg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 3–4 timer",
          "ingredients": [
            "700 g oksekød til gryderet",
            "600 ml kokosmælk",
            "4 skalotteløg",
            "3 fed hvidløg",
            "galanga",
            "ingefær",
            "citrongræs",
            "chili",
            "makrutlimeblade"
          ],
          "steps": [
            "Mal løg, hvidløg, galanga, ingefær og chili til en pasta.",
            "Svits pastaen, og tilsæt kokosmælk, kød, citrongræs og limeblade.",
            "Lad simre, til kødet er mørt, og væsken er kogt ind.",
            "Rør jævnligt mod slutningen, til saucen omslutter kødet tæt."
          ]
        },
        "variants": [
          "Kalio har mere sauce end en tørrere rendang."
        ],
        "serving": [
          "Servér med ris og grøntsager."
        ],
        "commonMistakes": [
          "Brug ikke så høj varme, at den koncentrerede krydderiblanding brænder på."
        ]
      }
    },
    "fi": {
      "summary": "Pitkään kookosmaidossa ja mausteissa haudutettua lihaa, josta muodostuu tiivis ja tumma ruoka.",
      "body": {
        "overview": "Lihaa haudutetaan aromaattisessa kookosmaidossa, joka keitetään vähitellen kokoon.",
        "history": "Rendang on peräisin Länsi-Sumatran minangkabau-kansan ruokakulttuurista, ja se liittyy juhliin ja vieraanvaraisuuteen.",
        "flavor": "Syvä, mausteinen, täyteläinen ja aromaattinen.",
        "technique": "Anna nesteen haihtua hitaasti ja sekoita useammin loppuvaiheessa.",
        "essentials": [
          "700 g haudutettavaa naudanlihaa",
          "600 ml kookosmaitoa",
          "4 salottisipulia"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 3–4 tuntia",
          "ingredients": [
            "700 g haudutettavaa naudanlihaa",
            "600 ml kookosmaitoa",
            "4 salottisipulia",
            "3 valkosipulinkynttä",
            "galangalia",
            "inkivääriä",
            "sitruunaruohoa",
            "chiliä",
            "makrutlimetin lehtiä"
          ],
          "steps": [
            "Jauha sipuli, valkosipuli, galangal, inkivääri ja chili tahnaksi.",
            "Kuullota tahna ja lisää kookosmaito, liha, sitruunaruoho ja limetinlehdet.",
            "Hauduta, kunnes liha on mureaa ja neste on keittynyt kokoon.",
            "Sekoita loppuvaiheessa säännöllisesti, kunnes kastike peittää lihan tiiviisti."
          ]
        },
        "variants": [
          "Kaliossa on enemmän kastiketta kuin kuivemmassa rendangissa."
        ],
        "serving": [
          "Tarjoa riisin ja kasvisten kanssa."
        ],
        "commonMistakes": [
          "Älä käytä niin kovaa lämpöä, että tiivistynyt mausteseos palaa."
        ]
      }
    },
    "is": {
      "summary": "Langsoðið kjöt með kókosmjólk og kryddi í þéttum, dökkum rétti.",
      "body": {
        "overview": "Kjöt er látið malla í ilmandi kókosmjólk sem sýður smám saman niður.",
        "history": "Rendang kemur úr matarmenningu minangkabau-fólksins á vesturhluta Súmötru og tengist hátíðum og gestrisni.",
        "flavor": "Djúpt bragð, kryddað, kraftmikið og ilmandi.",
        "technique": "Látið vökvann sjóða hægt niður og hrærið oftar undir lokin.",
        "essentials": [
          "700 g nautakjöt í pottrétt",
          "600 ml kókosmjólk",
          "4 skalottlaukar"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 3–4 klst.",
          "ingredients": [
            "700 g nautakjöt í pottrétt",
            "600 ml kókosmjólk",
            "4 skalottlaukar",
            "3 hvítlauksrif",
            "galangal",
            "engifer",
            "sítrónugras",
            "chili",
            "makrut-límónulauf"
          ],
          "steps": [
            "Malið lauk, hvítlauk, galangal, engifer og chili í mauk.",
            "Steikið maukið og bætið kókosmjólk, kjöti, sítrónugrasi og límónulaufum við.",
            "Látið malla þar til kjötið er meyrt og vökvinn hefur soðið niður.",
            "Hrærið reglulega undir lokin þar til sósan hjúpar kjötið þétt."
          ]
        },
        "variants": [
          "Kalio hefur meiri sósu en þurrara rendang."
        ],
        "serving": [
          "Berið fram með hrísgrjónum og grænmeti."
        ],
        "commonMistakes": [
          "Notið ekki svo háan hita að þétta kryddblandan brenni."
        ]
      }
    }
  },
  "satay": {
    "nn": {
      "summary": "Små grilla kjøtspyd, ofte serverte med ein krydra saus.",
      "body": {
        "overview": "Marinert kjøt blir grilla på spyd. Peanøttsaus er vanleg, men ikkje universell.",
        "history": "Sate er ein omfattande indonesisk mattradisjon, og satay er òg populært i Malaysia og andre delar av Søraust-Asia.",
        "flavor": "Rista, aromatisk og saftig.",
        "technique": "Skjer jamne kjøtbitar og hald rå marinade skild frå ferdig saus.",
        "essentials": [
          "600 g kyllinglårfilet",
          "2 ss kecap manis",
          "1 ts korianderfrø"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 35 min + marinering",
          "ingredients": [
            "600 g kyllinglårfilet",
            "2 ss kecap manis",
            "1 ts korianderfrø",
            "kvitlauk",
            "1 ss olje",
            "100 g peanøttsmør",
            "150 ml kokosmjølk",
            "lime",
            "chili"
          ],
          "steps": [
            "Mariner kjøtbitane i soyasaus, koriander, kvitlauk og olje i kjøleskap.",
            "Tre kjøtet på spyd og grill til gjennomsteikt.",
            "Varm peanøttsmør, kokosmjølk og chili i ein separat kjele.",
            "Smak sausen til med lime og server til spyda."
          ]
        },
        "variants": [
          "Sate Padang og balinesisk sate lilit er eigne regionale variantar."
        ],
        "serving": [
          "Server med ris, agurk og lauk."
        ],
        "commonMistakes": [
          "Ikkje server rå marinade som dipp."
        ]
      }
    },
    "sv": {
      "summary": "Små grillade köttspett, ofta serverade med en kryddig sås.",
      "body": {
        "overview": "Marinerat kött grillas på spett. Jordnötssås är vanlig, men inte allmängiltig.",
        "history": "Sate är en omfattande indonesisk mattradition och satay är även populärt i Malaysia och andra delar av Sydostasien.",
        "flavor": "Rostad, aromatisk och saftig.",
        "technique": "Skär jämnstora köttbitar och håll rå marinad åtskild från färdig sås.",
        "essentials": [
          "600 g kycklinglårfilé",
          "2 msk kecap manis",
          "1 tsk korianderfrön"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 35 min + marinering",
          "ingredients": [
            "600 g kycklinglårfilé",
            "2 msk kecap manis",
            "1 tsk korianderfrön",
            "vitlök",
            "1 msk olja",
            "100 g jordnötssmör",
            "150 ml kokosmjölk",
            "lime",
            "chili"
          ],
          "steps": [
            "Marinera köttbitarna i soja, koriander, vitlök och olja i kylskåp.",
            "Trä köttet på spett och grilla tills det är genomstekt.",
            "Värm jordnötssmör, kokosmjölk och chili i en separat kastrull.",
            "Smaka av såsen med lime och servera till spetten."
          ]
        },
        "variants": [
          "Sate Padang och balinesisk sate lilit är egna regionala varianter."
        ],
        "serving": [
          "Servera med ris, gurka och lök."
        ],
        "commonMistakes": [
          "Servera inte rå marinad som dippsås."
        ]
      }
    },
    "da": {
      "summary": "Små grillede kødspyd, ofte serveret med en krydret sauce.",
      "body": {
        "overview": "Marineret kød grilles på spyd. Jordnøddesauce er almindelig, men ikke universel.",
        "history": "Sate er en omfattende indonesisk madtradition, og satay er også populær i Malaysia og andre dele af Sydøstasien.",
        "flavor": "Ristet, aromatisk og saftig.",
        "technique": "Skær ensartede kødstykker, og hold rå marinade adskilt fra færdig sauce.",
        "essentials": [
          "600 g kyllingelårfilet",
          "2 spsk kecap manis",
          "1 tsk korianderfrø"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 35 min + marinering",
          "ingredients": [
            "600 g kyllingelårfilet",
            "2 spsk kecap manis",
            "1 tsk korianderfrø",
            "hvidløg",
            "1 spsk olie",
            "100 g jordnøddesmør",
            "150 ml kokosmælk",
            "lime",
            "chili"
          ],
          "steps": [
            "Marinér kødstykkerne i sojasauce, koriander, hvidløg og olie i køleskab.",
            "Sæt kødet på spyd, og grill, til det er gennemstegt.",
            "Varm jordnøddesmør, kokosmælk og chili i en separat gryde.",
            "Smag saucen til med lime, og servér til spyddene."
          ]
        },
        "variants": [
          "Sate Padang og balinesisk sate lilit er selvstændige regionale varianter."
        ],
        "serving": [
          "Servér med ris, agurk og løg."
        ],
        "commonMistakes": [
          "Servér ikke rå marinade som dip."
        ]
      }
    },
    "fi": {
      "summary": "Pieniä grillattuja lihavartaita, jotka tarjotaan usein mausteisen kastikkeen kanssa.",
      "body": {
        "overview": "Marinoitu liha grillataan vartaissa. Maapähkinäkastike on yleinen, mutta ei kuulu kaikkiin muunnelmiin.",
        "history": "Sate on laaja indonesialainen ruokaperinne, ja satay on suosittu myös Malesiassa ja muualla Kaakkois-Aasiassa.",
        "flavor": "Paahteinen, aromaattinen ja mehukas.",
        "technique": "Leikkaa tasakokoisia lihapaloja ja pidä raaka marinadi erillään valmiista kastikkeesta.",
        "essentials": [
          "600 g luutonta kanan reisilihaa",
          "2 rkl kecap manisia",
          "1 tl korianterinsiemeniä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 35 min + marinointi",
          "ingredients": [
            "600 g luutonta kanan reisilihaa",
            "2 rkl kecap manisia",
            "1 tl korianterinsiemeniä",
            "valkosipulia",
            "1 rkl öljyä",
            "100 g maapähkinävoita",
            "150 ml kookosmaitoa",
            "limettiä",
            "chiliä"
          ],
          "steps": [
            "Marinoi lihapalat soijakastikkeessa, korianterissa, valkosipulissa ja öljyssä jääkaapissa.",
            "Pujota liha vartaisiin ja grillaa läpikypsäksi.",
            "Kuumenna maapähkinävoi, kookosmaito ja chili erillisessä kattilassa.",
            "Mausta kastike limetillä ja tarjoa vartaiden kanssa."
          ]
        },
        "variants": [
          "Sate Padang ja balilainen sate lilit ovat omia alueellisia muunnelmiaan."
        ],
        "serving": [
          "Tarjoa riisin, kurkun ja sipulin kanssa."
        ],
        "commonMistakes": [
          "Älä tarjoa raakaa marinadia dippinä."
        ]
      }
    },
    "is": {
      "summary": "Lítil grilluð kjötspjót, oft borin fram með kryddaðri sósu.",
      "body": {
        "overview": "Marinerað kjöt er grillað á spjótum. Jarðhnetusósa er algeng en ekki alls staðar notuð.",
        "history": "Sate er víðfeðm indónesísk matarhefð og satay er einnig vinsælt í Malasíu og öðrum hlutum Suðaustur-Asíu.",
        "flavor": "Ristað, ilmandi og safaríkt.",
        "technique": "Skerið jafnstóra kjötbita og haldið marineringu af hráu kjöti aðskildri frá tilbúinni sósu.",
        "essentials": [
          "600 g úrbeinuð kjúklingalæri",
          "2 msk kecap manis",
          "1 tsk kóríanderfræ"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 35 mín. + marinering",
          "ingredients": [
            "600 g úrbeinuð kjúklingalæri",
            "2 msk kecap manis",
            "1 tsk kóríanderfræ",
            "hvítlaukur",
            "1 msk olía",
            "100 g hnetusmjör",
            "150 ml kókosmjólk",
            "límóna",
            "chili"
          ],
          "steps": [
            "Marinerið kjötbitana í sojasósu, kóríander, hvítlauk og olíu í ísskáp.",
            "Þræðið kjötið á spjót og grillið þar til það er gegnsteikt.",
            "Hitið hnetusmjör, kókosmjólk og chili í sérstökum potti.",
            "Smakkið sósuna til með límónu og berið fram með spjótunum."
          ]
        },
        "variants": [
          "Sate Padang og balískt sate lilit eru sérstök svæðisbundin afbrigði."
        ],
        "serving": [
          "Berið fram með hrísgrjónum, agúrku og lauk."
        ],
        "commonMistakes": [
          "Berið ekki hráa marineringu fram sem ídýfu."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
