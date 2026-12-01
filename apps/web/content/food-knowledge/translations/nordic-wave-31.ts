import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave31 = {
  "mac-and-cheese": {
    "nn": {
      "summary": "Makaroni med kremete ostesaus, ofte gratinert.",
      "body": {
        "overview": "Kokt makaroni blir blanda med ein saus av mjølk og ost. Omnsvarianten får gyllen overflate.",
        "history": "Retten er ein etablert amerikansk kvardags- og festrett, mellom anna i mattradisjonane i sørstatane.",
        "flavor": "Kremete, salt og fyldig med mild nøttesmak frå ost.",
        "technique": "Smelt osten i varm saus utan kraftig koking.",
        "essentials": [
          "300 g makaroni",
          "40 g smør",
          "40 g kveitemjøl"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 40 min",
          "ingredients": [
            "300 g makaroni",
            "40 g smør",
            "40 g kveitemjøl",
            "500 ml mjølk",
            "250 g cheddar",
            "salt",
            "pepar"
          ],
          "steps": [
            "Kok makaronien litt kortare enn rettleiinga på pakken.",
            "Smelt smør, rør inn mjøl og spe med mjølk. Lat sausen småkoke til tjukk.",
            "Ta kjelen av varmen og rør inn det meste av osten. Bland med makaronien.",
            "Fordel i form, topp med resten av osten og gratiner ved 200 °C til gyllen."
          ]
        },
        "variants": [
          "Kjelevarianten blir servert utan gratinering, og brødsmular kan gi sprø topping."
        ],
        "serving": [
          "Server som hovudrett eller til grillmat."
        ],
        "commonMistakes": [
          "Ikkje kok ostesausen hardt etter at osten er tilsett."
        ]
      }
    },
    "sv": {
      "summary": "Makaroner med krämig ostsås, ofta gratinerade.",
      "body": {
        "overview": "Kokta makaroner blandas med en sås av mjölk och ost. Ugnsvarianten får gyllene yta.",
        "history": "Rätten är en etablerad amerikansk vardags- och festrätt, bland annat i sydstaternas mattraditioner.",
        "flavor": "Krämig, salt och fyllig med mild nötsmak från osten.",
        "technique": "Smält osten i varm sås utan kraftig kokning.",
        "essentials": [
          "300 g makaroner",
          "40 g smör",
          "40 g vetemjöl"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 40 min",
          "ingredients": [
            "300 g makaroner",
            "40 g smör",
            "40 g vetemjöl",
            "500 ml mjölk",
            "250 g cheddar",
            "salt",
            "peppar"
          ],
          "steps": [
            "Koka makaronerna lite kortare tid än förpackningen anger.",
            "Smält smör, rör ner mjöl och späd med mjölk. Låt såsen sjuda tills den är tjock.",
            "Ta kastrullen från värmen och rör ner det mesta av osten. Blanda med makaronerna.",
            "Fördela i en form, toppa med resten av osten och gratinera vid 200 °C tills ytan är gyllene."
          ]
        },
        "variants": [
          "Kastrullvarianten serveras utan gratinering, och brödsmulor kan ge krispig topping."
        ],
        "serving": [
          "Servera som huvudrätt eller till grillmat."
        ],
        "commonMistakes": [
          "Koka inte ostsåsen kraftigt efter att osten tillsatts."
        ]
      }
    },
    "da": {
      "summary": "Makaroni med cremet ostesauce, ofte gratineret.",
      "body": {
        "overview": "Kogt makaroni blandes med en sauce af mælk og ost. Ovnvarianten får gylden overflade.",
        "history": "Retten er en etableret amerikansk hverdags- og festret, blandt andet i sydstaternes madtraditioner.",
        "flavor": "Cremet, salt og fyldig med mild nøddesmag fra osten.",
        "technique": "Smelt osten i varm sauce uden kraftig kogning.",
        "essentials": [
          "300 g makaroni",
          "40 g smør",
          "40 g hvedemel"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 40 min",
          "ingredients": [
            "300 g makaroni",
            "40 g smør",
            "40 g hvedemel",
            "500 ml mælk",
            "250 g cheddar",
            "salt",
            "peber"
          ],
          "steps": [
            "Kog makaronien lidt kortere end pakkens anvisning.",
            "Smelt smør, rør mel i, og spæd med mælk. Lad saucen simre, til den er tyk.",
            "Tag gryden af varmen, og rør det meste af osten i. Bland med makaronien.",
            "Fordel i et fad, top med resten af osten, og gratinér ved 200 °C, til overfladen er gylden."
          ]
        },
        "variants": [
          "Grydevarianten serveres uden gratinering, og brødkrummer kan give sprød topping."
        ],
        "serving": [
          "Servér som hovedret eller til grillmad."
        ],
        "commonMistakes": [
          "Kog ikke ostesaucen kraftigt, efter at osten er tilsat."
        ]
      }
    },
    "fi": {
      "summary": "Makaronia kermaisessa juustokastikkeessa, usein gratinoituna.",
      "body": {
        "overview": "Keitetty makaroni sekoitetaan maidosta ja juustosta tehtyyn kastikkeeseen. Uuniversio saa kullanruskean pinnan.",
        "history": "Ruoka on vakiintunut amerikkalainen arki- ja juhlaruoka, joka kuuluu muun muassa etelävaltioiden ruokaperinteeseen.",
        "flavor": "Kermainen, suolainen ja täyteläinen, juustosta mieto pähkinäinen maku.",
        "technique": "Sulata juusto kuumaan kastikkeeseen ilman voimakasta kiehumista.",
        "essentials": [
          "300 g makaronia",
          "40 g voita",
          "40 g vehnäjauhoja"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 40 min",
          "ingredients": [
            "300 g makaronia",
            "40 g voita",
            "40 g vehnäjauhoja",
            "500 ml maitoa",
            "250 g cheddaria",
            "suolaa",
            "pippuria"
          ],
          "steps": [
            "Keitä makaronia hieman pakkauksen ohjetta lyhyemmän ajan.",
            "Sulata voi, sekoita jauhot joukkoon ja lisää maito vähitellen. Hauduta kastike paksuksi.",
            "Ota kattila liedeltä ja sekoita suurin osa juustosta joukkoon. Sekoita makaroniin.",
            "Levitä vuokaan, lisää loput juustosta päälle ja gratinoi 200 °C:ssa kullanruskeaksi."
          ]
        },
        "variants": [
          "Kattilaversio tarjotaan gratinoimatta, ja leivänmurut voivat antaa rapean pinnan."
        ],
        "serving": [
          "Tarjoa pääruokana tai grilliruoan lisukkeena."
        ],
        "commonMistakes": [
          "Älä keitä juustokastiketta voimakkaasti juuston lisäämisen jälkeen."
        ]
      }
    },
    "is": {
      "summary": "Makkarónur með rjómakenndri ostasósu, oft gratíneraðar.",
      "body": {
        "overview": "Soðnum makkarónum er blandað við sósu úr mjólk og osti. Ofnútgáfan fær gullið yfirborð.",
        "history": "Rétturinn er rótgróinn bandarískur hversdags- og hátíðarmatur, meðal annars í matarhefðum Suðurríkjanna.",
        "flavor": "Rjómakennt, salt og bragðmikið með mildu hnetubragði af ostinum.",
        "technique": "Bræðið ostinn í heitri sósu án kröftugrar suðu.",
        "essentials": [
          "300 g makkarónur",
          "40 g smjör",
          "40 g hveiti"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 40 mín.",
          "ingredients": [
            "300 g makkarónur",
            "40 g smjör",
            "40 g hveiti",
            "500 ml mjólk",
            "250 g cheddarostur",
            "salt",
            "pipar"
          ],
          "steps": [
            "Sjóðið makkarónurnar aðeins skemur en leiðbeiningar á pakkanum segja til um.",
            "Bræðið smjör, hrærið hveiti saman við og bætið mjólkinni smám saman við. Látið sósuna malla þar til hún þykknar.",
            "Takið pottinn af hitanum og hrærið mestum hluta ostsins saman við. Blandið við makkarónurnar.",
            "Setjið í mót, dreifið afganginum af ostinum yfir og gratínerið við 200 °C þar til yfirborðið er gullið."
          ]
        },
        "variants": [
          "Pottrétturinn er borinn fram án gratíneringar og brauðmylsna getur gefið stökka áferð."
        ],
        "serving": [
          "Berið fram sem aðalrétt eða með grillmat."
        ],
        "commonMistakes": [
          "Sjóðið ostasósuna ekki kröftuglega eftir að ostinum hefur verið bætt við."
        ]
      }
    }
  },
  "buffalo-wings": {
    "nn": {
      "summary": "Sprøsteikte kyllingvengjer vende i ein sterk, syrleg saus.",
      "body": {
        "overview": "Vengjene blir steikte eller friterte og vende i ein saus av sterk chilisaus og smør.",
        "history": "Den kjende Buffalo-stilen er knytt til Anchor Bar på 1960-talet, men kyllingvengjetradisjonen i byen er eldre og opphavshistoria omdiskutert.",
        "flavor": "Sterk, syrleg og smørprega med sprø overflate.",
        "technique": "Tørk vengjene før steiking og vend dei i sausen først ved servering.",
        "essentials": [
          "1 kg kyllingvengjer",
          "1 ss olje",
          "salt"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 50 min",
          "ingredients": [
            "1 kg kyllingvengjer",
            "1 ss olje",
            "salt",
            "80 ml sterk eddikbasert chilisaus",
            "40 g smør",
            "selleristenger",
            "blåmuggostdipp"
          ],
          "steps": [
            "Tørk vengjene, vend med olje og salt og fordel på rist over steikebrett.",
            "Steik ved 220 °C til sprø og gjennomsteikte, minst 74 °C i tjukkaste kjøtdel utan å røre beinet.",
            "Smelt smøret og bland med chilisausen.",
            "Vend vengjene i sausen og server straks."
          ]
        },
        "variants": [
          "Heimevarianten er omnssteikt, medan klassiske Buffalo wings ofte blir friterte."
        ],
        "serving": [
          "Server med selleri og blåmuggostdipp."
        ],
        "commonMistakes": [
          "Ikkje lat vengjene liggje lenge i sausen dersom dei skal halde seg sprø."
        ]
      }
    },
    "sv": {
      "summary": "Krispigt stekta kycklingvingar vända i en stark, syrlig sås.",
      "body": {
        "overview": "Vingarna steks eller friteras och vänds i en sås baserad på stark chilisås och smör.",
        "history": "Den kända Buffalo-stilen förknippas med Anchor Bar på 1960-talet, men stadens tradition med kycklingvingar är äldre och ursprunget omdiskuterat.",
        "flavor": "Stark, syrlig och smörig med krispig yta.",
        "technique": "Torka vingarna före stekning och vänd dem i såsen först vid servering.",
        "essentials": [
          "1 kg kycklingvingar",
          "1 msk olja",
          "salt"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 50 min",
          "ingredients": [
            "1 kg kycklingvingar",
            "1 msk olja",
            "salt",
            "80 ml stark vinägerbaserad chilisås",
            "40 g smör",
            "selleristjälkar",
            "blåmögelostdipp"
          ],
          "steps": [
            "Torka vingarna, vänd med olja och salt och fördela på ett galler över en plåt.",
            "Stek vid 220 °C tills de är krispiga och genomstekta, minst 74 °C i den tjockaste köttdelen utan att termometern vidrör benet.",
            "Smält smöret och blanda med chilisåsen.",
            "Vänd vingarna i såsen och servera genast."
          ]
        },
        "variants": [
          "Hemmavarianten tillagas i ugn, medan klassiska Buffalo wings ofta friteras."
        ],
        "serving": [
          "Servera med selleri och blåmögelostdipp."
        ],
        "commonMistakes": [
          "Låt inte vingarna ligga länge i såsen om de ska förbli krispiga."
        ]
      }
    },
    "da": {
      "summary": "Sprødstegte kyllingevinger vendt i en stærk, syrlig sauce.",
      "body": {
        "overview": "Vingerne steges eller friteres og vendes i en sauce baseret på stærk chilisauce og smør.",
        "history": "Den kendte Buffalo-stil forbindes med Anchor Bar i 1960'erne, men byens kyllingevingetradition er ældre, og oprindelseshistorien er omdiskuteret.",
        "flavor": "Stærk, syrlig og med smørsmag og sprød overflade.",
        "technique": "Tør vingerne før stegning, og vend dem først i saucen ved servering.",
        "essentials": [
          "1 kg kyllingevinger",
          "1 spsk olie",
          "salt"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 50 min",
          "ingredients": [
            "1 kg kyllingevinger",
            "1 spsk olie",
            "salt",
            "80 ml stærk eddikebaseret chilisauce",
            "40 g smør",
            "selleristænger",
            "blåskimmelostdip"
          ],
          "steps": [
            "Tør vingerne, vend dem med olie og salt, og fordel dem på en rist over en bageplade.",
            "Steg ved 220 °C, til de er sprøde og gennemstegte, mindst 74 °C i den tykkeste køddel uden at termometeret rører benet.",
            "Smelt smørret, og bland med chilisaucen.",
            "Vend vingerne i saucen, og servér straks."
          ]
        },
        "variants": [
          "Hjemmevarianten er ovnstegt, mens klassiske Buffalo wings ofte friteres."
        ],
        "serving": [
          "Servér med selleri og blåskimmelostdip."
        ],
        "commonMistakes": [
          "Lad ikke vingerne ligge længe i saucen, hvis de skal forblive sprøde."
        ]
      }
    },
    "fi": {
      "summary": "Rapeaksi paistettuja kanansiipiä tulisessa, happamassa kastikkeessa.",
      "body": {
        "overview": "Siivet paistetaan tai uppopaistetaan ja käännellään tulisesta chilikastikkeesta ja voista valmistetussa kastikkeessa.",
        "history": "Tunnettu Buffalo-tyyli yhdistetään Anchor Bariin 1960-luvulla, mutta kaupungin kanansiipiperinne on vanhempi ja alkuperästä kiistellään.",
        "flavor": "Tulinen, hapan ja voinen, rapea pinta.",
        "technique": "Kuivaa siivet ennen paistamista ja kääntele ne kastikkeessa vasta tarjoiltaessa.",
        "essentials": [
          "1 kg kanansiipiä",
          "1 rkl öljyä",
          "suolaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 50 min",
          "ingredients": [
            "1 kg kanansiipiä",
            "1 rkl öljyä",
            "suolaa",
            "80 ml tulista etikkapohjaista chilikastiketta",
            "40 g voita",
            "sellerinvarsia",
            "sinihomejuustodippiä"
          ],
          "steps": [
            "Kuivaa siivet, kääntele öljyn ja suolan kanssa ja aseta ritilälle uunipellin päälle.",
            "Paista 220 °C:ssa rapeiksi ja läpikypsiksi, vähintään 74 °C paksuimmassa lihaosassa ilman että mittari koskettaa luuta.",
            "Sulata voi ja sekoita chilikastikkeeseen.",
            "Kääntele siivet kastikkeessa ja tarjoa heti."
          ]
        },
        "variants": [
          "Kotiversio paistetaan uunissa, kun taas klassiset Buffalo wings -siivet usein uppopaistetaan."
        ],
        "serving": [
          "Tarjoa sellerin ja sinihomejuustodipin kanssa."
        ],
        "commonMistakes": [
          "Älä anna siipien olla pitkään kastikkeessa, jos haluat niiden pysyvän rapeina."
        ]
      }
    },
    "is": {
      "summary": "Stökkir kjúklingavængir veltir upp úr sterkri, súrri sósu.",
      "body": {
        "overview": "Vængirnir eru steiktir eða djúpsteiktir og þeim velt upp úr sósu sem byggir á sterkri chili-sósu og smjöri.",
        "history": "Þekktur Buffalo-stíll tengist Anchor Bar á 1960-árunum en kjúklingavængjahefð borgarinnar er eldri og upprunasagan umdeild.",
        "flavor": "Sterkt, súrt og með smjörbragði og stökku yfirborði.",
        "technique": "Þerrið vængina fyrir steikingu og veltið þeim upp úr sósunni fyrst við framreiðslu.",
        "essentials": [
          "1 kg kjúklingavængir",
          "1 msk olía",
          "salt"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 50 mín.",
          "ingredients": [
            "1 kg kjúklingavængir",
            "1 msk olía",
            "salt",
            "80 ml sterk chili-sósa með ediki",
            "40 g smjör",
            "sellerístangir",
            "gráðostadýfa"
          ],
          "steps": [
            "Þerrið vængina, veltið upp úr olíu og salti og dreifið á grind yfir bökunarplötu.",
            "Bakið við 220 °C þar til vængirnir eru stökkir og gegnsteiktir, að minnsta kosti 74 °C í þykkasta hluta kjötsins án þess að hitamælirinn snerti beinið.",
            "Bræðið smjörið og blandið við chili-sósuna.",
            "Veltið vængjunum upp úr sósunni og berið strax fram."
          ]
        },
        "variants": [
          "Heimaútgáfan er ofnbökuð en klassískir Buffalo wings eru oft djúpsteiktir."
        ],
        "serving": [
          "Berið fram með selleríi og gráðostadýfu."
        ],
        "commonMistakes": [
          "Látið vængina ekki liggja lengi í sósunni ef þeir eiga að haldast stökkir."
        ]
      }
    }
  },
  "pulled-pork": {
    "nn": {
      "summary": "Langtidssteikt svinekjøt som blir rive frå kvarandre i saftige fibrar.",
      "body": {
        "overview": "Svinebog eller nakke blir laga langsamt til bindevevet blir mørt.",
        "history": "Pulled pork er ein kjend del av amerikansk barbecuekultur, med ulike regionale sausar og tilberedingsmåtar.",
        "flavor": "Fyldig, mørt og krydra, med røykpreg ved tradisjonell røyking.",
        "technique": "Bruk eit stykke med bindevev og feitt og lat kjøtet bli mørt nok til å rivast.",
        "essentials": [
          "1 kg svinebog eller svinenakke",
          "2 ts paprikapulver",
          "1 ts pepar"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 5–6 timar",
          "ingredients": [
            "1 kg svinebog eller svinenakke",
            "2 ts paprikapulver",
            "1 ts pepar",
            "1 ts kvitlaukspulver",
            "salt",
            "1 dl eplejuice",
            "2 ss eplecidereddik",
            "barbecuesaus etter smak"
          ],
          "steps": [
            "Gni kjøtet med krydder.",
            "Legg i eldfast gryte med eplejuice og eddik, dekk til og steik ved 150 °C.",
            "Steik til kjøtet lett kan rivast frå kvarandre, ofte 4–6 timar avhengig av storleiken.",
            "Lat kvile, riv med gaflar og bland med litt steikesjy og ønskt saus."
          ]
        },
        "variants": [
          "Eddikbaserte og tomatbaserte sausar gir ulike smaksprofilar. Omnsvarianten etterliknar mørleiken, ikkje røykinga."
        ],
        "serving": [
          "Server i brød med kålsalat eller som tallerkenrett."
        ],
        "commonMistakes": [
          "Ikkje avslutt steikinga berre fordi kjøtet har nådd trygg minimumstemperatur, det må òg bli mørt."
        ]
      }
    },
    "sv": {
      "summary": "Långstekt fläskkött som dras isär i saftiga fibrer.",
      "body": {
        "overview": "Fläskbog eller karré tillagas långsamt tills bindväven blir mör.",
        "history": "Pulled pork är en välkänd del av amerikansk barbecuekultur, med olika regionala såser och tillagningssätt.",
        "flavor": "Fylligt, mört och kryddigt, med rökig smak vid traditionell rökning.",
        "technique": "Använd en köttbit med bindväv och fett och låt köttet bli mört nog att dra isär.",
        "essentials": [
          "1 kg fläskbog eller fläskkarré",
          "2 tsk paprikapulver",
          "1 tsk peppar"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 5–6 timmar",
          "ingredients": [
            "1 kg fläskbog eller fläskkarré",
            "2 tsk paprikapulver",
            "1 tsk peppar",
            "1 tsk vitlökspulver",
            "salt",
            "1 dl äppeljuice",
            "2 msk äppelcidervinäger",
            "barbecuesås efter smak"
          ],
          "steps": [
            "Gnid in köttet med kryddor.",
            "Lägg i en ugnssäker gryta med äppeljuice och vinäger, täck och stek vid 150 °C.",
            "Stek tills köttet lätt kan dras isär, ofta 4–6 timmar beroende på storleken.",
            "Låt vila, dra isär med gafflar och blanda med lite steksky och önskad sås."
          ]
        },
        "variants": [
          "Vinägerbaserade och tomatbaserade såser ger olika smakprofiler. Ugnsvarianten efterliknar mörheten, inte rökningen."
        ],
        "serving": [
          "Servera i bröd med kålsallad eller på tallrik."
        ],
        "commonMistakes": [
          "Avsluta inte tillagningen bara för att köttet nått säker minimitemperatur, det måste också bli mört."
        ]
      }
    },
    "da": {
      "summary": "Langtidsstegt svinekød, der trækkes fra hinanden i saftige fibre.",
      "body": {
        "overview": "Svinebov eller nakke tilberedes langsomt, til bindevævet bliver mørt.",
        "history": "Pulled pork er en kendt del af amerikansk barbecuekultur med forskellige regionale saucer og tilberedningsmåder.",
        "flavor": "Fyldigt, mørt og krydret, med røgsmag ved traditionel røgning.",
        "technique": "Brug et kødstykke med bindevæv og fedt, og lad kødet blive mørt nok til at trækkes fra hinanden.",
        "essentials": [
          "1 kg svinebov eller svinenakke",
          "2 tsk paprikapulver",
          "1 tsk peber"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 5–6 timer",
          "ingredients": [
            "1 kg svinebov eller svinenakke",
            "2 tsk paprikapulver",
            "1 tsk peber",
            "1 tsk hvidløgspulver",
            "salt",
            "1 dl æblejuice",
            "2 spsk æblecidereddike",
            "barbecuesauce efter smag"
          ],
          "steps": [
            "Gnid kødet med krydderier.",
            "Læg det i en ovnfast gryde med æblejuice og eddike, dæk til, og steg ved 150 °C.",
            "Steg, til kødet let kan trækkes fra hinanden, ofte 4–6 timer afhængigt af størrelsen.",
            "Lad hvile, træk fra hinanden med gafler, og bland med lidt stegesky og ønsket sauce."
          ]
        },
        "variants": [
          "Eddikebaserede og tomatbaserede saucer giver forskellige smagsprofiler. Ovnvarianten efterligner mørheden, ikke røgningen."
        ],
        "serving": [
          "Servér i brød med kålsalat eller som tallerkenret."
        ],
        "commonMistakes": [
          "Afslut ikke stegningen, blot fordi kødet har nået en sikker minimumstemperatur, det skal også være mørt."
        ]
      }
    },
    "fi": {
      "summary": "Pitkään paistettua porsaanlihaa, joka revitään mehukkaiksi säikeiksi.",
      "body": {
        "overview": "Porsaan lapa tai niska kypsennetään hitaasti, kunnes sidekudos pehmenee.",
        "history": "Pulled pork on tunnettu osa amerikkalaista barbecuekulttuuria, jossa on erilaisia alueellisia kastikkeita ja valmistustapoja.",
        "flavor": "Täyteläinen, murea ja mausteinen, perinteisesti savustettuna savuinen.",
        "technique": "Käytä sidekudosta ja rasvaa sisältävää lihapalaa ja kypsennä liha niin mureaksi, että sen voi repiä.",
        "essentials": [
          "1 kg porsaan lapaa tai kassleria",
          "2 tl paprikajauhetta",
          "1 tl pippuria"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 5–6 tuntia",
          "ingredients": [
            "1 kg porsaan lapaa tai kassleria",
            "2 tl paprikajauhetta",
            "1 tl pippuria",
            "1 tl valkosipulijauhetta",
            "suolaa",
            "1 dl omenamehua",
            "2 rkl omenaviinietikkaa",
            "barbecuekastiketta maun mukaan"
          ],
          "steps": [
            "Hiero mausteet lihaan.",
            "Aseta uuninkestävään pataan omenamehun ja etikan kanssa, peitä ja paista 150 °C:ssa.",
            "Paista, kunnes liha irtoaa helposti säikeiksi, usein 4–6 tuntia palan koosta riippuen.",
            "Anna vetäytyä, revi haarukoilla ja sekoita hieman paistolientä ja haluamaasi kastiketta joukkoon."
          ]
        },
        "variants": [
          "Etikka- ja tomaattipohjaiset kastikkeet antavat erilaisia makuja. Uuniversio jäljittelee mureutta, ei savustusta."
        ],
        "serving": [
          "Tarjoa leivän välissä kaalisalaatin kanssa tai lautasannoksena."
        ],
        "commonMistakes": [
          "Älä lopeta kypsentämistä vain siksi, että liha on saavuttanut turvallisen vähimmäislämpötilan, sen pitää myös mureutua."
        ]
      }
    },
    "is": {
      "summary": "Hægeldað svínakjöt sem er rifið í sundur í safaríka þræði.",
      "body": {
        "overview": "Svínabógur eða svínahnakki er eldaður hægt þar til bandvefurinn mýkist.",
        "history": "Pulled pork er þekktur hluti bandarískrar barbecue-menningar með ólíkum svæðisbundnum sósum og eldunaraðferðum.",
        "flavor": "Bragðmikið, meyrt og kryddað, með reykbragði við hefðbundna reykingu.",
        "technique": "Notið kjötbita með bandvef og fitu og eldið þar til kjötið er nógu meyrt til að rífa það í sundur.",
        "essentials": [
          "1 kg svínabógur eða svínahnakki",
          "2 tsk paprikuduft",
          "1 tsk pipar"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 5–6 klst.",
          "ingredients": [
            "1 kg svínabógur eða svínahnakki",
            "2 tsk paprikuduft",
            "1 tsk pipar",
            "1 tsk hvítlauksduft",
            "salt",
            "1 dl eplasafi",
            "2 msk eplaedik",
            "barbecue-sósa eftir smekk"
          ],
          "steps": [
            "Nuddið kryddinu í kjötið.",
            "Setjið í eldfastan pott með eplasafa og ediki, hyljið og bakið við 150 °C.",
            "Bakið þar til auðvelt er að rífa kjötið í sundur, oft 4–6 klukkustundir eftir stærð.",
            "Látið hvíla, rífið í sundur með göfflum og blandið við smá steikarsoð og sósu að eigin vali."
          ]
        },
        "variants": [
          "Sósur úr ediki og tómötum gefa mismunandi bragð. Ofnútgáfan líkir eftir mýktinni en ekki reykingunni."
        ],
        "serving": [
          "Berið fram í brauði með kálsalati eða á diski."
        ],
        "commonMistakes": [
          "Hættið ekki elduninni eingöngu vegna þess að kjötið hefur náð öruggum lágmarkshita, það þarf einnig að verða meyrt."
        ]
      }
    }
  },
  "jambalaya": {
    "nn": {
      "summary": "Krydra risrett med kjøt, grønsaker og eventuelt sjømat.",
      "body": {
        "overview": "Ris blir kokt i same gryte som aromatiske ingrediensar, kraft og andre råvarer.",
        "history": "Jambalaya er ein sentral Louisiana-rett med både cajun- og kreolske variantar.",
        "flavor": "Fyldig, krydra og aromatisk.",
        "technique": "Tilpass kraftmengda til risen og tilset reker seint i kokinga.",
        "essentials": [
          "300 g langkorna ris",
          "300 g kyllinglårfilet",
          "150 g andouille eller anna røykt pølse"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 50 min",
          "ingredients": [
            "300 g langkorna ris",
            "300 g kyllinglårfilet",
            "150 g andouille eller anna røykt pølse",
            "1 lauk",
            "1 paprika",
            "2 selleristilkar",
            "2 kvitlauksfedd",
            "400 g tomatar",
            "600 ml kraft, omtrent",
            "cajunkrydder"
          ],
          "steps": [
            "Brun kylling og pølse i ei stor gryte.",
            "Fres lauk, paprika, selleri og kvitlauk.",
            "Tilset tomat, ris, kraft og krydder og lat småkoke under lok.",
            "Kok til risen er mør og kyllingen når minst 74 °C, juster kraftmengda ved behov."
          ]
        },
        "variants": [
          "Kreolske variantar brukar ofte tomat, medan mange cajunvariantar ikkje gjer det."
        ],
        "serving": [
          "Server i djupe tallerkenar med vårlauk."
        ],
        "commonMistakes": [
          "Ikkje tilset så mykje kraft at risen blir grautete."
        ]
      }
    },
    "sv": {
      "summary": "Kryddig risrätt med kött, grönsaker och eventuellt fisk och skaldjur.",
      "body": {
        "overview": "Ris kokas i samma gryta som aromatiska ingredienser, buljong och övriga råvaror.",
        "history": "Jambalaya är en central Louisianarätt med både cajun- och kreolska varianter.",
        "flavor": "Fyllig, kryddig och aromatisk.",
        "technique": "Anpassa buljongmängden till riset och tillsätt räkor sent under kokningen.",
        "essentials": [
          "300 g långkornigt ris",
          "300 g kycklinglårfilé",
          "150 g andouille eller annan rökt korv"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 50 min",
          "ingredients": [
            "300 g långkornigt ris",
            "300 g kycklinglårfilé",
            "150 g andouille eller annan rökt korv",
            "1 lök",
            "1 paprika",
            "2 selleristjälkar",
            "2 vitlöksklyftor",
            "400 g tomater",
            "600 ml buljong, ungefär",
            "cajunkrydda"
          ],
          "steps": [
            "Bryn kyckling och korv i en stor gryta.",
            "Fräs lök, paprika, selleri och vitlök.",
            "Tillsätt tomat, ris, buljong och kryddor och låt sjuda under lock.",
            "Koka tills riset är mjukt och kycklingen når minst 74 °C, anpassa buljongmängden vid behov."
          ]
        },
        "variants": [
          "Kreolska varianter använder ofta tomat, medan många cajunvarianter inte gör det."
        ],
        "serving": [
          "Servera i djupa tallrikar med salladslök."
        ],
        "commonMistakes": [
          "Tillsätt inte så mycket buljong att riset blir grötigt."
        ]
      }
    },
    "da": {
      "summary": "Krydret risret med kød, grøntsager og eventuelt fisk og skaldyr.",
      "body": {
        "overview": "Ris koges i samme gryde som aromatiske ingredienser, fond og øvrige råvarer.",
        "history": "Jambalaya er en central Louisiana-ret med både cajun- og kreolske varianter.",
        "flavor": "Fyldig, krydret og aromatisk.",
        "technique": "Tilpas fondmængden til risene, og tilsæt rejer sent i kogningen.",
        "essentials": [
          "300 g langkornede ris",
          "300 g kyllingelårfilet",
          "150 g andouille eller anden røget pølse"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 50 min",
          "ingredients": [
            "300 g langkornede ris",
            "300 g kyllingelårfilet",
            "150 g andouille eller anden røget pølse",
            "1 løg",
            "1 peberfrugt",
            "2 selleristilke",
            "2 fed hvidløg",
            "400 g tomater",
            "600 ml fond, omtrent",
            "cajunkrydderi"
          ],
          "steps": [
            "Brun kylling og pølse i en stor gryde.",
            "Svits løg, peberfrugt, selleri og hvidløg.",
            "Tilsæt tomat, ris, fond og krydderier, og lad simre under låg.",
            "Kog, til risene er møre, og kyllingen når mindst 74 °C, justér fondmængden efter behov."
          ]
        },
        "variants": [
          "Kreolske varianter bruger ofte tomat, mens mange cajunvarianter ikke gør det."
        ],
        "serving": [
          "Servér i dybe tallerkener med forårsløg."
        ],
        "commonMistakes": [
          "Tilsæt ikke så meget fond, at risene bliver grødagtige."
        ]
      }
    },
    "fi": {
      "summary": "Mausteinen riisiruoka, jossa on lihaa, kasviksia ja mahdollisesti mereneläviä.",
      "body": {
        "overview": "Riisi kypsennetään samassa padassa aromaattisten ainesten, liemen ja muiden raaka-aineiden kanssa.",
        "history": "Jambalaya on keskeinen louisianalainen ruokalaji, josta on sekä cajun- että kreolimuunnelmia.",
        "flavor": "Täyteläinen, mausteinen ja aromaattinen.",
        "technique": "Sovita liemen määrä riisiin ja lisää katkaravut vasta kypsennyksen loppuvaiheessa.",
        "essentials": [
          "300 g pitkäjyväistä riisiä",
          "300 g luutonta kanan reisilihaa",
          "150 g andouille-makkaraa tai muuta savumakkaraa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 50 min",
          "ingredients": [
            "300 g pitkäjyväistä riisiä",
            "300 g luutonta kanan reisilihaa",
            "150 g andouille-makkaraa tai muuta savumakkaraa",
            "1 sipuli",
            "1 paprika",
            "2 sellerinvartta",
            "2 valkosipulinkynttä",
            "400 g tomaatteja",
            "600 ml lientä, suunnilleen",
            "cajunmaustetta"
          ],
          "steps": [
            "Ruskista kana ja makkara suuressa padassa.",
            "Kuullota sipuli, paprika, selleri ja valkosipuli.",
            "Lisää tomaatti, riisi, liemi ja mausteet ja hauduta kannen alla.",
            "Keitä, kunnes riisi on kypsää ja kanan sisälämpötila on vähintään 74 °C, säädä liemen määrää tarvittaessa."
          ]
        },
        "variants": [
          "Kreolimuunnelmissa käytetään usein tomaattia, monissa cajunmuunnelmissa ei."
        ],
        "serving": [
          "Tarjoa syviltä lautasilta kevätsipulin kanssa."
        ],
        "commonMistakes": [
          "Älä lisää niin paljon lientä, että riisistä tulee puuromaista."
        ]
      }
    },
    "is": {
      "summary": "Kryddaður hrísgrjónaréttur með kjöti, grænmeti og ef til vill sjávarfangi.",
      "body": {
        "overview": "Hrísgrjón eru soðin í sama potti og ilmandi hráefni, soð og annað hráefni.",
        "history": "Jambalaya er mikilvægur réttur frá Louisiana með bæði cajun- og kreólskum afbrigðum.",
        "flavor": "Bragðmikið, kryddað og ilmandi.",
        "technique": "Stillið magn soðs eftir hrísgrjónunum og bætið rækjum við seint í elduninni.",
        "essentials": [
          "300 g langkorna hrísgrjón",
          "300 g úrbeinuð kjúklingalæri",
          "150 g andouille eða önnur reykt pylsa"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 50 mín.",
          "ingredients": [
            "300 g langkorna hrísgrjón",
            "300 g úrbeinuð kjúklingalæri",
            "150 g andouille eða önnur reykt pylsa",
            "1 laukur",
            "1 paprika",
            "2 sellerístönglar",
            "2 hvítlauksrif",
            "400 g tómatar",
            "600 ml soð, um það bil",
            "cajun-krydd"
          ],
          "steps": [
            "Brúnið kjúkling og pylsu í stórum potti.",
            "Steikið lauk, papriku, sellerí og hvítlauk.",
            "Bætið tómötum, hrísgrjónum, soði og kryddi við og látið malla undir loki.",
            "Sjóðið þar til hrísgrjónin eru mjúk og kjúklingurinn nær að minnsta kosti 74 °C, stillið magn soðs eftir þörfum."
          ]
        },
        "variants": [
          "Í kreólskum afbrigðum eru oft notaðir tómatar en í mörgum cajun-afbrigðum ekki."
        ],
        "serving": [
          "Berið fram á djúpum diskum með vorlauk."
        ],
        "commonMistakes": [
          "Bætið ekki svo miklu soði við að hrísgrjónin verði maukkennd."
        ]
      }
    }
  },
  "gumbo": {
    "nn": {
      "summary": "Fyldig Louisiana-gryte eller suppe, ofte med mørk jamning, kjøt eller sjømat.",
      "body": {
        "overview": "Krafta blir bygd opp med aromatiske grønsaker og jamning. Retten blir gjerne servert med ris attåt.",
        "history": "Gumbo speglar fleire kulinariske tradisjonar i Louisiana og er den offisielle retten til delstaten.",
        "flavor": "Djup, aromatisk og fyldig med rista preg frå jamninga.",
        "technique": "Rør mjøl og olje jamleg på kontrollert varme til ønskt farge utan å brenne blandinga.",
        "essentials": [
          "60 ml nøytral olje",
          "60 g kveitemjøl",
          "1 lauk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 90 min",
          "ingredients": [
            "60 ml nøytral olje",
            "60 g kveitemjøl",
            "1 lauk",
            "1 paprika",
            "2 selleristilkar",
            "2 kvitlauksfedd",
            "600 g kyllinglårfilet",
            "200 g røykt pølse",
            "1,2 l kraft",
            "timian",
            "kokt ris til servering"
          ],
          "steps": [
            "Varm olje og mjøl i ei tjukkbotna gryte. Rør varsamt til jamninga er nøttebrun.",
            "Tilset hakka lauk, paprika og selleri og fres vidare.",
            "Spe gradvis med kraft og tilset kjøt, pølse og krydder.",
            "Lat småkoke til kyllingen er mør og gjennomsteikt, minst 74 °C."
          ]
        },
        "variants": [
          "Sjømatgumbo og variantar med okra eller filépulver har andre smaksprofilar."
        ],
        "serving": [
          "Server med kokt ris og vårlauk."
        ],
        "commonMistakes": [
          "Ikkje bruk svidd jamning, start heller på nytt."
        ]
      }
    },
    "sv": {
      "summary": "Fyllig gryta eller soppa från Louisiana, ofta med mörk redning, kött eller fisk och skaldjur.",
      "body": {
        "overview": "Buljong byggs upp med aromatiska grönsaker och redning. Rätten serveras gärna med ris vid sidan om.",
        "history": "Gumbo återspeglar flera kulinariska traditioner i Louisiana och är delstatens officiella rätt.",
        "flavor": "Djup, aromatisk och fyllig med rostad smak från redningen.",
        "technique": "Rör mjöl och olja regelbundet på kontrollerad värme till önskad färg utan att bränna blandningen.",
        "essentials": [
          "60 ml neutral olja",
          "60 g vetemjöl",
          "1 lök"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 90 min",
          "ingredients": [
            "60 ml neutral olja",
            "60 g vetemjöl",
            "1 lök",
            "1 paprika",
            "2 selleristjälkar",
            "2 vitlöksklyftor",
            "600 g kycklinglårfilé",
            "200 g rökt korv",
            "1,2 l buljong",
            "timjan",
            "kokt ris till servering"
          ],
          "steps": [
            "Värm olja och mjöl i en tjockbottnad gryta. Rör försiktigt tills redningen är nötbrun.",
            "Tillsätt hackad lök, paprika och selleri och fortsätt fräsa.",
            "Späd gradvis med buljong och tillsätt kött, korv och kryddor.",
            "Låt sjuda tills kycklingen är mör och genomkokt, minst 74 °C."
          ]
        },
        "variants": [
          "Gumbo med fisk och skaldjur samt varianter med okra eller filépulver har andra smakprofiler."
        ],
        "serving": [
          "Servera med kokt ris och salladslök."
        ],
        "commonMistakes": [
          "Använd inte bränd redning, börja hellre om."
        ]
      }
    },
    "da": {
      "summary": "Fyldig Louisiana-gryderet eller suppe, ofte med mørk jævning, kød eller fisk og skaldyr.",
      "body": {
        "overview": "Fonden bygges op med aromatiske grøntsager og jævning. Retten serveres gerne med ris ved siden af.",
        "history": "Gumbo afspejler flere kulinariske traditioner i Louisiana og er delstatens officielle ret.",
        "flavor": "Dyb, aromatisk og fyldig med ristet smag fra jævningen.",
        "technique": "Rør mel og olie jævnligt ved kontrolleret varme til ønsket farve uden at brænde blandingen.",
        "essentials": [
          "60 ml neutral olie",
          "60 g hvedemel",
          "1 løg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 90 min",
          "ingredients": [
            "60 ml neutral olie",
            "60 g hvedemel",
            "1 løg",
            "1 peberfrugt",
            "2 selleristilke",
            "2 fed hvidløg",
            "600 g kyllingelårfilet",
            "200 g røget pølse",
            "1,2 l fond",
            "timian",
            "kogte ris til servering"
          ],
          "steps": [
            "Varm olie og mel i en tykbundet gryde. Rør forsigtigt, til jævningen er nøddebrun.",
            "Tilsæt hakket løg, peberfrugt og selleri, og svits videre.",
            "Spæd gradvist med fond, og tilsæt kød, pølse og krydderier.",
            "Lad simre, til kyllingen er mør og gennemtilberedt, mindst 74 °C."
          ]
        },
        "variants": [
          "Gumbo med fisk og skaldyr samt varianter med okra eller filépulver har andre smagsprofiler."
        ],
        "serving": [
          "Servér med kogte ris og forårsløg."
        ],
        "commonMistakes": [
          "Brug ikke brændt jævning, begynd hellere forfra."
        ]
      }
    },
    "fi": {
      "summary": "Täyteläinen louisianalainen pata tai keitto, jossa on usein tumma suuruste, lihaa tai mereneläviä.",
      "body": {
        "overview": "Liemi valmistetaan aromaattisista kasviksista ja suurusteesta. Ruoka tarjotaan usein riisin kanssa.",
        "history": "Gumbo heijastaa useita Louisianan ruokaperinteitä ja on osavaltion virallinen ruokalaji.",
        "flavor": "Syvä, aromaattinen ja täyteläinen, suurusteesta paahteinen.",
        "technique": "Sekoita jauhoja ja öljyä säännöllisesti hallitulla lämmöllä haluttuun väriin asti polttamatta seosta.",
        "essentials": [
          "60 ml neutraalia öljyä",
          "60 g vehnäjauhoja",
          "1 sipuli"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 90 min",
          "ingredients": [
            "60 ml neutraalia öljyä",
            "60 g vehnäjauhoja",
            "1 sipuli",
            "1 paprika",
            "2 sellerinvartta",
            "2 valkosipulinkynttä",
            "600 g luutonta kanan reisilihaa",
            "200 g savumakkaraa",
            "1,2 l lientä",
            "timjamia",
            "keitettyä riisiä tarjoiluun"
          ],
          "steps": [
            "Kuumenna öljy ja jauhot paksupohjaisessa padassa. Sekoita varovasti, kunnes suuruste on pähkinänruskeaa.",
            "Lisää hienonnettu sipuli, paprika ja selleri ja jatka kuullottamista.",
            "Lisää liemi vähitellen ja lisää liha, makkara ja mausteet.",
            "Hauduta, kunnes kana on mureaa ja läpikypsää, vähintään 74 °C."
          ]
        },
        "variants": [
          "Merenelävägumbolla sekä okraa tai filé-jauhetta sisältävillä muunnelmilla on erilainen makuprofiili."
        ],
        "serving": [
          "Tarjoa keitetyn riisin ja kevätsipulin kanssa."
        ],
        "commonMistakes": [
          "Älä käytä palanutta suurustetta, aloita mieluummin alusta."
        ]
      }
    },
    "is": {
      "summary": "Bragðmikill pottréttur eða súpa frá Louisiana, oft með dökkum jafningi, kjöti eða sjávarfangi.",
      "body": {
        "overview": "Soðið er byggt upp með ilmandi grænmeti og jafningi. Rétturinn er gjarnan borinn fram með hrísgrjónum til hliðar.",
        "history": "Gumbo endurspeglar ýmsar matarhefðir í Louisiana og er opinber réttur fylkisins.",
        "flavor": "Djúpt, ilmandi og kraftmikið bragð með ristuðu bragði af jafningnum.",
        "technique": "Hrærið hveiti og olíu reglulega við stýrðan hita þar til réttum lit er náð án þess að blandan brenni.",
        "essentials": [
          "60 ml bragðhlutlaus olía",
          "60 g hveiti",
          "1 laukur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 90 mín.",
          "ingredients": [
            "60 ml bragðhlutlaus olía",
            "60 g hveiti",
            "1 laukur",
            "1 paprika",
            "2 sellerístönglar",
            "2 hvítlauksrif",
            "600 g úrbeinuð kjúklingalæri",
            "200 g reykt pylsa",
            "1,2 l soð",
            "tímían",
            "soðin hrísgrjón til framreiðslu"
          ],
          "steps": [
            "Hitið olíu og hveiti í þykkbotna potti. Hrærið varlega þar til jafningurinn er hnetubrúnn.",
            "Bætið söxuðum lauk, papriku og selleríi við og steikið áfram.",
            "Bætið soðinu smám saman við og bætið kjöti, pylsu og kryddi við.",
            "Látið malla þar til kjúklingurinn er meyr og gegnsoðinn, að minnsta kosti 74 °C."
          ]
        },
        "variants": [
          "Gumbo með sjávarfangi og afbrigði með okra eða filé-dufti hafa annars konar bragð."
        ],
        "serving": [
          "Berið fram með soðnum hrísgrjónum og vorlauk."
        ],
        "commonMistakes": [
          "Notið ekki brenndan jafning, byrjið frekar upp á nýtt."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
