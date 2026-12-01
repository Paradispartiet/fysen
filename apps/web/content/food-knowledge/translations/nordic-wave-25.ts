import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave25 = {
  "feijoada": {
    "nn": {
      "summary": "Brasiliansk gryte med svarte bønner og ulike typar svinekjøt.",
      "body": {
        "overview": "Bønnene blir kokte saman med kjøt og aromatiske ingrediensar til ei tjukk, mørk kraft.",
        "history": "Feijoada er ein kjend brasiliansk rett for fellesmåltid. Forteljingane om det nøyaktige opphavet er omdiskuterte.",
        "flavor": "Fyldig, salt og jordaktig, ofte med røykpreg.",
        "technique": "Bløytlegg tørre bønner og kok dei godt møre, og smak til med salt mot slutten.",
        "essentials": [
          "350 g tørre svarte bønner",
          "400 g svinenakke",
          "150 g røykt pølse"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 2–3 timar + bløytlegging",
          "ingredients": [
            "350 g tørre svarte bønner",
            "400 g svinenakke",
            "150 g røykt pølse",
            "100 g bacon",
            "1 lauk",
            "3 kvitlauksfedd",
            "2 laurbærblad",
            "vatn"
          ],
          "steps": [
            "Bløytlegg bønnene over natta i kjøleskap, hell av vatnet og skyl.",
            "Brun kjøt, bacon og lauk lett i ei gryte.",
            "Tilset bønner, kvitlauk, laurbær og vatn til det dekkjer. Kok kraftig i minst 10 minutt, senk varmen og lat småkoke til bønnene og kjøtet er møre.",
            "Tilset pølsa mot slutten, kok til gjennomvarm og smak til."
          ]
        },
        "variants": [
          "Ulike kjøtstykke og salta kjøtprodukt blir brukte. Dette er ein forenkla heimevariant."
        ],
        "serving": [
          "Server med ris, farofa, finsnitta grønkål og appelsin."
        ],
        "commonMistakes": [
          "Ikkje salt gryta tidleg dersom kjøtet alt er salt."
        ]
      }
    },
    "sv": {
      "summary": "Brasiliansk gryta med svarta bönor och olika sorters fläskkött.",
      "body": {
        "overview": "Bönorna kokas med kött och aromatiska ingredienser till en tjock, mörk buljong.",
        "history": "Feijoada är en välkänd brasiliansk rätt för gemensamma måltider. Berättelserna om dess exakta ursprung är omdiskuterade.",
        "flavor": "Fyllig, salt och jordig, ofta med rökig smak.",
        "technique": "Blötlägg torra bönor och koka dem ordentligt mjuka, smaka av med salt mot slutet.",
        "essentials": [
          "350 g torra svarta bönor",
          "400 g fläskkarré",
          "150 g rökt korv"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 2–3 timmar + blötläggning",
          "ingredients": [
            "350 g torra svarta bönor",
            "400 g fläskkarré",
            "150 g rökt korv",
            "100 g bacon",
            "1 lök",
            "3 vitlöksklyftor",
            "2 lagerblad",
            "vatten"
          ],
          "steps": [
            "Blötlägg bönorna över natten i kylskåp, häll av vattnet och skölj.",
            "Bryn kött, bacon och lök lätt i en gryta.",
            "Tillsätt bönor, vitlök, lagerblad och vatten så att det täcker. Koka kraftigt i minst 10 minuter, sänk värmen och låt sjuda tills bönorna och köttet är mjuka.",
            "Tillsätt korven mot slutet, koka tills den är genomvarm och smaka av."
          ]
        },
        "variants": [
          "Olika styckningsdetaljer och saltade köttprodukter används. Det här är en förenklad hemmavariant."
        ],
        "serving": [
          "Servera med ris, farofa, finstrimlad grönkål och apelsin."
        ],
        "commonMistakes": [
          "Salta inte grytan tidigt om köttet redan är salt."
        ]
      }
    },
    "da": {
      "summary": "Brasiliansk gryderet med sorte bønner og forskellige typer svinekød.",
      "body": {
        "overview": "Bønnerne koges med kød og aromatiske ingredienser til en tyk, mørk fond.",
        "history": "Feijoada er en kendt brasiliansk ret til fælles måltider. Fortællingerne om dens nøjagtige oprindelse er omdiskuterede.",
        "flavor": "Fyldig, salt og jordagtig, ofte med røget smag.",
        "technique": "Læg tørre bønner i blød, og kog dem godt møre, smag til med salt mod slutningen.",
        "essentials": [
          "350 g tørre sorte bønner",
          "400 g svinenakke",
          "150 g røget pølse"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 2–3 timer + iblødsætning",
          "ingredients": [
            "350 g tørre sorte bønner",
            "400 g svinenakke",
            "150 g røget pølse",
            "100 g bacon",
            "1 løg",
            "3 fed hvidløg",
            "2 laurbærblade",
            "vand"
          ],
          "steps": [
            "Læg bønnerne i blød natten over i køleskab, hæld vandet fra, og skyl.",
            "Brun kød, bacon og løg let i en gryde.",
            "Tilsæt bønner, hvidløg, laurbær og vand, så det dækker. Kog kraftigt i mindst 10 minutter, skru ned, og lad simre, til bønnerne og kødet er møre.",
            "Tilsæt pølsen mod slutningen, kog, til den er gennemvarm, og smag til."
          ]
        },
        "variants": [
          "Der bruges forskellige udskæringer og saltede kødprodukter. Dette er en forenklet hjemmevariant."
        ],
        "serving": [
          "Servér med ris, farofa, fintsnittet grønkål og appelsin."
        ],
        "commonMistakes": [
          "Salt ikke gryden tidligt, hvis kødet allerede er salt."
        ]
      }
    },
    "fi": {
      "summary": "Brasilialainen pata, jossa on mustapapuja ja erilaisia porsaanlihoja.",
      "body": {
        "overview": "Pavut keitetään lihan ja aromaattisten ainesten kanssa paksuksi tummaksi liemeksi.",
        "history": "Feijoada on tunnettu brasilialainen yhteisten aterioiden ruoka. Sen tarkasta alkuperästä kerrotut tarinat ovat kiistanalaisia.",
        "flavor": "Täyteläinen, suolainen ja maanläheinen, usein savuinen.",
        "technique": "Liota kuivat pavut ja keitä ne kunnolla pehmeiksi, mausta suolalla loppuvaiheessa.",
        "essentials": [
          "350 g kuivattuja mustapapuja",
          "400 g porsaan kassleria",
          "150 g savumakkaraa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 2–3 tuntia + liotus",
          "ingredients": [
            "350 g kuivattuja mustapapuja",
            "400 g porsaan kassleria",
            "150 g savumakkaraa",
            "100 g pekonia",
            "1 sipuli",
            "3 valkosipulinkynttä",
            "2 laakerinlehteä",
            "vettä"
          ],
          "steps": [
            "Liota papuja yön yli jääkaapissa, kaada vesi pois ja huuhtele.",
            "Ruskista liha, pekoni ja sipuli kevyesti padassa.",
            "Lisää pavut, valkosipuli, laakerinlehdet ja vettä niin, että ainekset peittyvät. Keitä voimakkaasti vähintään 10 minuuttia, vähennä lämpöä ja hauduta, kunnes pavut ja liha ovat mureita.",
            "Lisää makkara loppuvaiheessa, kuumenna kauttaaltaan ja mausta."
          ]
        },
        "variants": [
          "Käytetään erilaisia lihapaloja ja suolattuja lihatuotteita. Tämä on yksinkertaistettu kotiversio."
        ],
        "serving": [
          "Tarjoa riisin, farofan, hienoksi suikaloidun lehtikaalin ja appelsiinin kanssa."
        ],
        "commonMistakes": [
          "Älä suolaa pataa varhain, jos liha on jo suolaista."
        ]
      }
    },
    "is": {
      "summary": "Brasilískur pottréttur með svörtum baunum og ýmsum tegundum svínakjöts.",
      "body": {
        "overview": "Baunirnar eru soðnar með kjöti og ilmandi hráefnum í þykkt, dökkt soð.",
        "history": "Feijoada er þekktur brasilískur réttur fyrir sameiginlegar máltíðir. Frásagnir af nákvæmum uppruna hans eru umdeildar.",
        "flavor": "Bragðmikið, salt og jarðkennt, oft með reykbragði.",
        "technique": "Leggið þurrar baunir í bleyti og sjóðið þær vel þar til mjúkar, smakkið til með salti undir lokin.",
        "essentials": [
          "350 g þurrar svartar baunir",
          "400 g svínahnakki",
          "150 g reykt pylsa"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 2–3 klst. + bleyting",
          "ingredients": [
            "350 g þurrar svartar baunir",
            "400 g svínahnakki",
            "150 g reykt pylsa",
            "100 g beikon",
            "1 laukur",
            "3 hvítlauksrif",
            "2 lárviðarlauf",
            "vatn"
          ],
          "steps": [
            "Leggið baunirnar í bleyti yfir nótt í ísskáp, hellið vatninu af og skolið.",
            "Brúnið kjöt, beikon og lauk létt í potti.",
            "Bætið baunum, hvítlauk, lárviðarlaufum og vatni við svo fljóti yfir. Sjóðið kröftuglega í að minnsta kosti 10 mínútur, lækkið hitann og látið malla þar til baunirnar og kjötið eru meyr.",
            "Bætið pylsunni við undir lokin, hitið í gegn og smakkið til."
          ]
        },
        "variants": [
          "Ýmsir kjötbitar og saltaðar kjötvörur eru notuð. Þetta er einfölduð heimaútgáfa."
        ],
        "serving": [
          "Berið fram með hrísgrjónum, farofa, fínsneiddu grænkáli og appelsínu."
        ],
        "commonMistakes": [
          "Saltið ekki réttinn snemma ef kjötið er þegar salt."
        ]
      }
    }
  },
  "moqueca": {
    "nn": {
      "summary": "Brasiliansk fiskerett med tomat, lauk, koriander og regionale variasjonar.",
      "body": {
        "overview": "Fisk trekkjer varsamt saman med grønsaker. Denne oppskrifta er inspirert av moqueca baiana med kokosmjølk og dendê.",
        "history": "Bahia og Espírito Santo har særmerkte moqueca-tradisjonar som ikkje bør forvekslast.",
        "flavor": "Saftig fisk, fruktig tomat og fyldig kokos i Bahia-varianten.",
        "technique": "Bygg opp grønsaksbasen før fisken blir tilsett, og unngå kraftig omrøring.",
        "essentials": [
          "600 g fast kvit fisk",
          "1 lime",
          "2 tomatar"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 40 min",
          "ingredients": [
            "600 g fast kvit fisk",
            "1 lime",
            "2 tomatar",
            "1 lauk",
            "1 paprika",
            "200 ml kokosmjølk",
            "1–2 ss dendê (raud palmeolje)",
            "koriander",
            "salt"
          ],
          "steps": [
            "Skjer fisken i store bitar og vend med lime og litt salt.",
            "Legg lauk, paprika og tomat lagvis i ei gryte.",
            "Tilset kokosmjølk og dendê og lat grønsakene mjukne.",
            "Legg fisken i gryta og trekk under lok til gjennomkokt. Topp med koriander."
          ]
        },
        "variants": [
          "Moqueca capixaba brukar ikkje dendê eller kokosmjølk. Urucum og olivenolje gir ein annan profil."
        ],
        "serving": [
          "Server med ris og eventuelt pirão."
        ],
        "commonMistakes": [
          "Ikkje rør hardt i gryta slik at fiskestykka går i oppløysing."
        ]
      }
    },
    "sv": {
      "summary": "Brasiliansk fiskrätt med tomat, lök, koriander och regionala variationer.",
      "body": {
        "overview": "Fisken får sjuda försiktigt med grönsaker. Det här receptet är inspirerat av moqueca baiana med kokosmjölk och dendê.",
        "history": "Bahia och Espírito Santo har egna moquecatraditioner som inte bör förväxlas.",
        "flavor": "Saftig fisk, fruktig tomat och fyllig kokos i Bahiavarianten.",
        "technique": "Bygg upp grönsaksbasen innan fisken tillsätts och undvik kraftig omrörning.",
        "essentials": [
          "600 g fast vit fisk",
          "1 lime",
          "2 tomater"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 40 min",
          "ingredients": [
            "600 g fast vit fisk",
            "1 lime",
            "2 tomater",
            "1 lök",
            "1 paprika",
            "200 ml kokosmjölk",
            "1–2 msk dendê (röd palmolja)",
            "koriander",
            "salt"
          ],
          "steps": [
            "Skär fisken i stora bitar och blanda med lime och lite salt.",
            "Varva lök, paprika och tomat i en gryta.",
            "Tillsätt kokosmjölk och dendê och låt grönsakerna mjukna.",
            "Lägg fisken i grytan och låt sjuda under lock tills den är genomkokt. Toppa med koriander."
          ]
        },
        "variants": [
          "Moqueca capixaba använder inte dendê eller kokosmjölk. Urucum och olivolja ger en annan smakprofil."
        ],
        "serving": [
          "Servera med ris och eventuellt pirão."
        ],
        "commonMistakes": [
          "Rör inte kraftigt i grytan så att fiskbitarna faller sönder."
        ]
      }
    },
    "da": {
      "summary": "Brasiliansk fiskeret med tomat, løg, koriander og regionale variationer.",
      "body": {
        "overview": "Fisken simrer forsigtigt sammen med grøntsager. Denne opskrift er inspireret af moqueca baiana med kokosmælk og dendê.",
        "history": "Bahia og Espírito Santo har særprægede moqueca-traditioner, som ikke bør forveksles.",
        "flavor": "Saftig fisk, frugtig tomat og fyldig kokos i Bahia-varianten.",
        "technique": "Byg grøntsagsbasen op, før fisken tilsættes, og undgå kraftig omrøring.",
        "essentials": [
          "600 g fast hvid fisk",
          "1 lime",
          "2 tomater"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 40 min",
          "ingredients": [
            "600 g fast hvid fisk",
            "1 lime",
            "2 tomater",
            "1 løg",
            "1 peberfrugt",
            "200 ml kokosmælk",
            "1–2 spsk dendê (rød palmeolie)",
            "koriander",
            "salt"
          ],
          "steps": [
            "Skær fisken i store stykker, og vend med lime og lidt salt.",
            "Læg løg, peberfrugt og tomat lagvis i en gryde.",
            "Tilsæt kokosmælk og dendê, og lad grøntsagerne blive bløde.",
            "Læg fisken i gryden, og lad simre under låg, til den er gennemkogt. Top med koriander."
          ]
        },
        "variants": [
          "Moqueca capixaba bruger ikke dendê eller kokosmælk. Urucum og olivenolie giver en anden profil."
        ],
        "serving": [
          "Servér med ris og eventuelt pirão."
        ],
        "commonMistakes": [
          "Rør ikke kraftigt i gryden, så fiskestykkerne går i opløsning."
        ]
      }
    },
    "fi": {
      "summary": "Brasilialainen kalaruoka, jossa on tomaattia, sipulia, korianteria ja alueellisia muunnelmia.",
      "body": {
        "overview": "Kala haudutetaan varovasti kasvisten kanssa. Tämä resepti perustuu kookosmaitoa ja dendê-öljyä sisältävään moqueca baianaan.",
        "history": "Bahialla ja Espírito Santolla on omaleimaiset moquecaperinteet, joita ei pidä sekoittaa toisiinsa.",
        "flavor": "Bahian versiossa on mehukasta kalaa, hedelmäistä tomaattia ja täyteläistä kookosta.",
        "technique": "Valmista kasvispohja ennen kalan lisäämistä ja vältä voimakasta sekoittamista.",
        "essentials": [
          "600 g kiinteää vaaleaa kalaa",
          "1 limetti",
          "2 tomaattia"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 40 min",
          "ingredients": [
            "600 g kiinteää vaaleaa kalaa",
            "1 limetti",
            "2 tomaattia",
            "1 sipuli",
            "1 paprika",
            "200 ml kookosmaitoa",
            "1–2 rkl dendê-öljyä (punaista palmuöljyä)",
            "korianteria",
            "suolaa"
          ],
          "steps": [
            "Leikkaa kala suuriksi paloiksi ja kääntele limetin ja pienen suolamäärän kanssa.",
            "Lado sipuli, paprika ja tomaatti kerroksittain pataan.",
            "Lisää kookosmaito ja dendê-öljy ja anna kasvisten pehmetä.",
            "Lisää kala pataan ja hauduta kannen alla läpikypsäksi. Viimeistele korianterilla."
          ]
        },
        "variants": [
          "Moqueca capixabassa ei käytetä dendê-öljyä eikä kookosmaitoa. Urucum ja oliiviöljy antavat erilaisen maun."
        ],
        "serving": [
          "Tarjoa riisin ja halutessasi pirãon kanssa."
        ],
        "commonMistakes": [
          "Älä sekoita pataa voimakkaasti, jotta kalapalat eivät hajoa."
        ]
      }
    },
    "is": {
      "summary": "Brasilískur fiskréttur með tómötum, lauk, kóríander og svæðisbundnum afbrigðum.",
      "body": {
        "overview": "Fiskur er látinn malla varlega með grænmeti. Þessi uppskrift er innblásin af moqueca baiana með kókosmjólk og dendê.",
        "history": "Bahia og Espírito Santo hafa sérstakar moqueca-hefðir sem ekki ætti að rugla saman.",
        "flavor": "Safaríkur fiskur, ávaxtakenndir tómatar og kraftmikið kókosbragð í Bahia-afbrigðinu.",
        "technique": "Byggið upp grænmetisgrunninn áður en fiskinum er bætt við og forðist kröftuga hræringu.",
        "essentials": [
          "600 g þéttur hvítur fiskur",
          "1 límóna",
          "2 tómatar"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 40 mín.",
          "ingredients": [
            "600 g þéttur hvítur fiskur",
            "1 límóna",
            "2 tómatar",
            "1 laukur",
            "1 paprika",
            "200 ml kókosmjólk",
            "1–2 msk dendê (rauð pálmaolía)",
            "kóríander",
            "salt"
          ],
          "steps": [
            "Skerið fiskinn í stóra bita og blandið við límónu og smá salt.",
            "Setjið lauk, papriku og tómata í lög í pott.",
            "Bætið kókosmjólk og dendê við og látið grænmetið mýkjast.",
            "Setjið fiskinn í pottinn og látið malla undir loki þar til hann er gegnsoðinn. Setjið kóríander ofan á."
          ]
        },
        "variants": [
          "Moqueca capixaba notar hvorki dendê né kókosmjólk. Urucum og ólífuolía gefa annað bragð."
        ],
        "serving": [
          "Berið fram með hrísgrjónum og ef til vill pirão."
        ],
        "commonMistakes": [
          "Hrærið ekki svo kröftuglega í pottinum að fiskbitarnir falli í sundur."
        ]
      }
    }
  },
  "coxinha": {
    "nn": {
      "summary": "Dropeforma brasiliansk krokettsnacks med rive kyllingfyll.",
      "body": {
        "overview": "Ein kokt mjøldeig omsluttar krydra kylling før bitane blir panerte og friterte.",
        "history": "Coxinha er ein utbreidd brasiliansk salgadinho, kjend frå bakeri, snackbarar og selskap.",
        "flavor": "Sprø panering og mjuk deig med saftig kylling.",
        "technique": "Avkjøl deigen og fyllet før forming og forsegl skøyten godt.",
        "essentials": [
          "300 g kokt, rive kyllingkjøt",
          "1 lauk",
          "2 kvitlauksfedd"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 12 små coxinhas",
          "time": "ca. 75 min",
          "ingredients": [
            "300 g kokt, rive kyllingkjøt",
            "1 lauk",
            "2 kvitlauksfedd",
            "300 ml kyllingkraft",
            "200 g kveitemjøl",
            "25 g smør",
            "1 egg",
            "brødsmular",
            "frityrolje"
          ],
          "steps": [
            "Fres lauk og kvitlauk, bland inn kyllingen og smak til. Avkjøl.",
            "Kok opp kraft og smør, rør inn mjølet og arbeid deigen til han slepper kjelen. Avkjøl til handterbar.",
            "Form små deigskåler, fyll og lukk til dropeform.",
            "Vend i samanpiska egg og brødsmular, friter ved omtrent 170 °C til gylne og gjennomvarme."
          ]
        },
        "variants": [
          "Coxinha med kremost i fyllet er ein populær variant."
        ],
        "serving": [
          "Server varm som smårett."
        ],
        "commonMistakes": [
          "Unngå vått fyll eller hol i deigen."
        ]
      }
    },
    "sv": {
      "summary": "Droppformad brasiliansk krokett med strimlad kycklingfyllning.",
      "body": {
        "overview": "En kokt mjöldeg omsluter kryddad kyckling innan bitarna paneras och friteras.",
        "history": "Coxinha är en vanlig brasiliansk salgadinho, känd från bagerier, snackbarer och fester.",
        "flavor": "Krispig panering och mjuk deg med saftig kyckling.",
        "technique": "Låt degen och fyllningen svalna före formning och förslut skarven väl.",
        "essentials": [
          "300 g kokt, strimlad kyckling",
          "1 lök",
          "2 vitlöksklyftor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 12 små coxinhas",
          "time": "ca 75 min",
          "ingredients": [
            "300 g kokt, strimlad kyckling",
            "1 lök",
            "2 vitlöksklyftor",
            "300 ml kycklingbuljong",
            "200 g vetemjöl",
            "25 g smör",
            "1 ägg",
            "brödsmulor",
            "frityrolja"
          ],
          "steps": [
            "Fräs lök och vitlök, blanda ner kycklingen och smaka av. Låt svalna.",
            "Koka upp buljong och smör, rör ner mjölet och arbeta degen tills den släpper kastrullen. Låt svalna tills den går att hantera.",
            "Forma små degskålar, fyll och förslut till droppform.",
            "Vänd i uppvispat ägg och brödsmulor, fritera vid ungefär 170 °C tills de är gyllene och genomvarma."
          ]
        },
        "variants": [
          "Coxinha med färskost i fyllningen är en populär variant."
        ],
        "serving": [
          "Servera varm som smårätt."
        ],
        "commonMistakes": [
          "Undvik våt fyllning eller hål i degen."
        ]
      }
    },
    "da": {
      "summary": "Dråbeformet brasiliansk kroketsnack med trevlet kyllingefyld.",
      "body": {
        "overview": "En kogt meldej omslutter krydret kylling, før stykkerne paneres og friteres.",
        "history": "Coxinha er en udbredt brasiliansk salgadinho, kendt fra bagerier, snackbarer og selskaber.",
        "flavor": "Sprød panering og blød dej med saftig kylling.",
        "technique": "Afkøl dejen og fyldet før formning, og forsegl samlingen godt.",
        "essentials": [
          "300 g kogt, trevlet kylling",
          "1 løg",
          "2 fed hvidløg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 12 små coxinhas",
          "time": "ca. 75 min",
          "ingredients": [
            "300 g kogt, trevlet kylling",
            "1 løg",
            "2 fed hvidløg",
            "300 ml kyllingefond",
            "200 g hvedemel",
            "25 g smør",
            "1 æg",
            "brødkrummer",
            "fritureolie"
          ],
          "steps": [
            "Svits løg og hvidløg, bland kyllingen i, og smag til. Afkøl.",
            "Bring fond og smør i kog, rør melet i, og arbejd dejen, til den slipper gryden. Afkøl, til den kan håndteres.",
            "Form små dejskåle, fyld dem, og luk til dråbeform.",
            "Vend i sammenpisket æg og brødkrummer, fritér ved omtrent 170 °C, til de er gyldne og gennemvarme."
          ]
        },
        "variants": [
          "Coxinha med flødeost i fyldet er en populær variant."
        ],
        "serving": [
          "Servér varm som småret."
        ],
        "commonMistakes": [
          "Undgå vådt fyld eller huller i dejen."
        ]
      }
    },
    "fi": {
      "summary": "Pisaranmuotoinen brasilialainen kroketti, jossa on revittyä kanatäytettä.",
      "body": {
        "overview": "Keitetty jauhotaikina ympäröi maustetun kanan ennen palojen panerointia ja uppopaistamista.",
        "history": "Coxinha on yleinen brasilialainen salgadinho, joka tunnetaan leipomoista, välipalabaareista ja juhlista.",
        "flavor": "Rapea panerointi ja pehmeä taikina, jossa on mehukasta kanaa.",
        "technique": "Jäähdytä taikina ja täyte ennen muotoilua ja sulje sauma huolellisesti.",
        "essentials": [
          "300 g kypsää revittyä kanaa",
          "1 sipuli",
          "2 valkosipulinkynttä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 12 pientä coxinhaa",
          "time": "noin 75 min",
          "ingredients": [
            "300 g kypsää revittyä kanaa",
            "1 sipuli",
            "2 valkosipulinkynttä",
            "300 ml kanalientä",
            "200 g vehnäjauhoja",
            "25 g voita",
            "1 kananmuna",
            "korppujauhoja",
            "uppopaistoöljyä"
          ],
          "steps": [
            "Kuullota sipuli ja valkosipuli, sekoita kana joukkoon ja mausta. Jäähdytä.",
            "Kiehauta liemi ja voi, sekoita jauhot joukkoon ja työstä taikinaa, kunnes se irtoaa kattilasta. Anna jäähtyä käsiteltäväksi.",
            "Muotoile pieniä taikinakuppeja, täytä ja sulje pisaran muotoon.",
            "Kääntele vatkatussa kananmunassa ja korppujauhoissa, uppopaista noin 170 °C:ssa kullanruskeiksi ja kauttaaltaan kuumiksi."
          ]
        },
        "variants": [
          "Tuorejuustotäytteinen coxinha on suosittu muunnelma."
        ],
        "serving": [
          "Tarjoa lämpimänä pienenä ruokalajina."
        ],
        "commonMistakes": [
          "Vältä märkää täytettä ja reikiä taikinassa."
        ]
      }
    },
    "is": {
      "summary": "Dropalaga brasilískur krókettubiti með rifinni kjúklingafyllingu.",
      "body": {
        "overview": "Soðið hveitideig umlykur kryddaðan kjúkling áður en bitarnir eru hjúpaðir brauðmylsnu og djúpsteiktir.",
        "history": "Coxinha er algengur brasilískur salgadinho, þekktur úr bakaríum, snarlbörum og veislum.",
        "flavor": "Stökkur hjúpur og mjúkt deig með safaríkum kjúklingi.",
        "technique": "Kælið deigið og fyllinguna fyrir mótun og lokið samskeytunum vel.",
        "essentials": [
          "300 g soðinn, rifinn kjúklingur",
          "1 laukur",
          "2 hvítlauksrif"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 12 litlar coxinha-krókettur",
          "time": "um 75 mín.",
          "ingredients": [
            "300 g soðinn, rifinn kjúklingur",
            "1 laukur",
            "2 hvítlauksrif",
            "300 ml kjúklingasoð",
            "200 g hveiti",
            "25 g smjör",
            "1 egg",
            "brauðmylsna",
            "djúpsteikingarolía"
          ],
          "steps": [
            "Steikið lauk og hvítlauk, blandið kjúklingnum saman við og smakkið til. Kælið.",
            "Hitið soð og smjör að suðu, hrærið hveitinu saman við og vinnið deigið þar til það losnar frá pottinum. Kælið þar til hægt er að meðhöndla það.",
            "Mótið litlar deigskálar, fyllið og lokið í dropaform.",
            "Veltið upp úr þeyttu eggi og brauðmylsnu, djúpsteikið við um 170 °C þar til bitarnir eru gullnir og heitir í gegn."
          ]
        },
        "variants": [
          "Coxinha með rjómaosti í fyllingunni er vinsælt afbrigði."
        ],
        "serving": [
          "Berið fram heitt sem smárétt."
        ],
        "commonMistakes": [
          "Forðist blauta fyllingu eða göt á deiginu."
        ]
      }
    }
  },
  "pao-de-queijo": {
    "nn": {
      "summary": "Små brasilianske ostebrød bakte med maniokstivelse.",
      "body": {
        "overview": "Ein deig av polvilho, mjølk, egg, feitt og ost blir forma til bollar og steikt.",
        "history": "Pão de queijo er særleg knytt til Minas Gerais og blir gjerne ete til frukost eller kaffi.",
        "flavor": "Osteprega, lett sprø utanpå og seig eller mjuk inni.",
        "technique": "Bruk maniokstivelse, ikkje vanleg kveitemjøl, og juster eggemengda etter konsistensen på deigen.",
        "essentials": [
          "250 g polvilho doce (tapiokastivelse)",
          "125 ml mjølk",
          "50 ml nøytral olje"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 16 små ostebrød",
          "time": "ca. 45 min",
          "ingredients": [
            "250 g polvilho doce (tapiokastivelse)",
            "125 ml mjølk",
            "50 ml nøytral olje",
            "1–2 egg",
            "120 g riven fast ost",
            "½ ts salt"
          ],
          "steps": [
            "Varm mjølk, olje og salt til kokepunktet.",
            "Hell over stivelsen og bland. Lat avkjøle litt.",
            "Arbeid inn ost og egg gradvis til ein formbar deig.",
            "Form små bollar og steik ved 200 °C til dei har heva seg og er gylne, omtrent 20–30 minutt."
          ]
        },
        "variants": [
          "Polvilho azedo gir ein annan smak og struktur enn polvilho doce."
        ],
        "serving": [
          "Server lune til kaffi eller som mellommåltid."
        ],
        "commonMistakes": [
          "Ikkje tilset heile eggemassen på éin gong."
        ]
      }
    },
    "sv": {
      "summary": "Små brasilianska ostbröd bakade med maniokstärkelse.",
      "body": {
        "overview": "En deg av polvilho, mjölk, ägg, fett och ost formas till bullar och gräddas.",
        "history": "Pão de queijo förknippas särskilt med Minas Gerais och äts gärna till frukost eller kaffe.",
        "flavor": "Ostig, lätt krispig utanpå och seg eller mjuk inuti.",
        "technique": "Använd maniokstärkelse, inte vanligt vetemjöl, och anpassa äggmängden efter degens konsistens.",
        "essentials": [
          "250 g polvilho doce (tapiokastärkelse)",
          "125 ml mjölk",
          "50 ml neutral olja"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 16 små ostbröd",
          "time": "ca 45 min",
          "ingredients": [
            "250 g polvilho doce (tapiokastärkelse)",
            "125 ml mjölk",
            "50 ml neutral olja",
            "1–2 ägg",
            "120 g riven hårdost",
            "½ tsk salt"
          ],
          "steps": [
            "Värm mjölk, olja och salt till kokpunkten.",
            "Häll över stärkelsen och blanda. Låt svalna något.",
            "Arbeta gradvis in ost och ägg till en formbar deg.",
            "Forma små bullar och grädda vid 200 °C tills de har höjt sig och är gyllene, ungefär 20–30 minuter."
          ]
        },
        "variants": [
          "Polvilho azedo ger en annan smak och struktur än polvilho doce."
        ],
        "serving": [
          "Servera ljumma till kaffe eller som mellanmål."
        ],
        "commonMistakes": [
          "Tillsätt inte hela äggmassan på en gång."
        ]
      }
    },
    "da": {
      "summary": "Små brasilianske ostebrød bagt med maniokstivelse.",
      "body": {
        "overview": "En dej af polvilho, mælk, æg, fedt og ost formes til boller og bages.",
        "history": "Pão de queijo forbindes især med Minas Gerais og spises gerne til morgenmad eller kaffe.",
        "flavor": "Ostesmag, let sprød udenpå og sej eller blød indeni.",
        "technique": "Brug maniokstivelse, ikke almindeligt hvedemel, og tilpas æggemængden efter dejens konsistens.",
        "essentials": [
          "250 g polvilho doce (tapiokastivelse)",
          "125 ml mælk",
          "50 ml neutral olie"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 16 små ostebrød",
          "time": "ca. 45 min",
          "ingredients": [
            "250 g polvilho doce (tapiokastivelse)",
            "125 ml mælk",
            "50 ml neutral olie",
            "1–2 æg",
            "120 g revet fast ost",
            "½ tsk salt"
          ],
          "steps": [
            "Varm mælk, olie og salt til kogepunktet.",
            "Hæld over stivelsen, og bland. Lad afkøle lidt.",
            "Arbejd ost og æg gradvist ind til en formbar dej.",
            "Form små boller, og bag ved 200 °C, til de er hævet og gyldne, omtrent 20–30 minutter."
          ]
        },
        "variants": [
          "Polvilho azedo giver en anden smag og struktur end polvilho doce."
        ],
        "serving": [
          "Servér lune til kaffe eller som mellemmåltid."
        ],
        "commonMistakes": [
          "Tilsæt ikke hele æggemassen på én gang."
        ]
      }
    },
    "fi": {
      "summary": "Pieniä brasilialaisia maniokkitärkkelyksestä leivottuja juustoleipiä.",
      "body": {
        "overview": "Polvilhosta, maidosta, kananmunista, rasvasta ja juustosta valmistettu taikina muotoillaan palloiksi ja paistetaan.",
        "history": "Pão de queijo yhdistetään erityisesti Minas Geraisiin, ja sitä syödään mielellään aamiaisella tai kahvin kanssa.",
        "flavor": "Juustoinen, pinnalta hieman rapea ja sisältä sitkeä tai pehmeä.",
        "technique": "Käytä maniokkitärkkelystä, älä tavallisia vehnäjauhoja, ja säädä kananmunien määrä taikinan koostumuksen mukaan.",
        "essentials": [
          "250 g polvilho docea (tapiokatärkkelystä)",
          "125 ml maitoa",
          "50 ml neutraalia öljyä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 16 pientä juustoleipää",
          "time": "noin 45 min",
          "ingredients": [
            "250 g polvilho docea (tapiokatärkkelystä)",
            "125 ml maitoa",
            "50 ml neutraalia öljyä",
            "1–2 kananmunaa",
            "120 g raastettua kiinteää juustoa",
            "½ tl suolaa"
          ],
          "steps": [
            "Kuumenna maito, öljy ja suola kiehumispisteeseen.",
            "Kaada tärkkelyksen päälle ja sekoita. Anna jäähtyä hieman.",
            "Työstä juusto ja kananmunat vähitellen joukkoon muotoiltavaksi taikinaksi.",
            "Muotoile pieniä palloja ja paista 200 °C:ssa, kunnes ne ovat kohonneet ja kullanruskeita, noin 20–30 minuuttia."
          ]
        },
        "variants": [
          "Polvilho azedo antaa erilaisen maun ja rakenteen kuin polvilho doce."
        ],
        "serving": [
          "Tarjoa lämpiminä kahvin kanssa tai välipalana."
        ],
        "commonMistakes": [
          "Älä lisää koko munaseosta kerralla."
        ]
      }
    },
    "is": {
      "summary": "Lítil brasilísk ostabrauð bökuð úr kassavasterkju.",
      "body": {
        "overview": "Deig úr polvilho, mjólk, eggjum, fitu og osti er mótað í bollur og bakað.",
        "history": "Pão de queijo tengist einkum Minas Gerais og er gjarnan borðað í morgunmat eða með kaffi.",
        "flavor": "Ostabragð, örlítið stökkt að utan og seigt eða mjúkt að innan.",
        "technique": "Notið kassavasterkju, ekki venjulegt hveiti, og stillið eggjamagnið eftir áferð deigsins.",
        "essentials": [
          "250 g polvilho doce (tapíókasterkja)",
          "125 ml mjólk",
          "50 ml bragðhlutlaus olía"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 16 lítil ostabrauð",
          "time": "um 45 mín.",
          "ingredients": [
            "250 g polvilho doce (tapíókasterkja)",
            "125 ml mjólk",
            "50 ml bragðhlutlaus olía",
            "1–2 egg",
            "120 g rifinn fastur ostur",
            "½ tsk salt"
          ],
          "steps": [
            "Hitið mjólk, olíu og salt að suðumarki.",
            "Hellið yfir sterkjuna og blandið. Látið kólna lítillega.",
            "Vinnið ost og egg smám saman saman við þar til deigið er mótanlegt.",
            "Mótið litlar bollur og bakið við 200 °C þar til þær hafa lyfst og eru gullnar, um 20–30 mínútur."
          ]
        },
        "variants": [
          "Polvilho azedo gefur annað bragð og áferð en polvilho doce."
        ],
        "serving": [
          "Berið fram volgar með kaffi eða sem millibita."
        ],
        "commonMistakes": [
          "Bætið ekki allri eggjablöndunni við í einu."
        ]
      }
    }
  },
  "acaraje": {
    "nn": {
      "summary": "Afrobrasilianske friterte bønnekaker av svartaugebønner, lauk og salt.",
      "body": {
        "overview": "Ein luftig bønnemasse blir fritert i dendê og ofte servert med vatapá, tørka reker og chili.",
        "history": "Acarajé har vestafrikanske røter og er nært knytt til afrobrasiliansk kultur og religiøse tradisjonar. Handverket til baianas do acarajé er anerkjent som brasiliansk kulturarv.",
        "flavor": "Sprø, nøtteaktig og aromatisk.",
        "technique": "Fjern skalet frå bønnene og pisk massen luftig før fritering.",
        "essentials": [
          "300 g tørre svartaugebønner",
          "1 liten lauk",
          "salt"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 8 små kaker",
          "time": "ca. 60 min + bløytlegging",
          "ingredients": [
            "300 g tørre svartaugebønner",
            "1 liten lauk",
            "salt",
            "dendê (raud palmeolje) til fritering",
            "vatapá eller rekefyll etter ønske"
          ],
          "steps": [
            "Bløytlegg bønnene i kjøleskap, gni av skalet og skyl.",
            "Mal dei avrente bønnene med lauk og så lite vatn som mogleg.",
            "Pisk massen luftig og smak til med salt.",
            "Form med skei og friter i små omgangar ved ca. 170 °C til gylne og gjennomsteikte.",
            "Del og fyll med vatapá eller ferdig tilberedt rekefyll."
          ]
        },
        "variants": [
          "Abará er ein nærståande rett som blir dampa i blad i staden for å friterast."
        ],
        "serving": [
          "Server nysteikt med fyll og chilisaus."
        ],
        "commonMistakes": [
          "Ikkje tilset så mykje vatn at massen blir for laus."
        ]
      }
    },
    "sv": {
      "summary": "Afrobrasilianska friterade bönkakor av svartögda bönor, lök och salt.",
      "body": {
        "overview": "En luftig bönmassa friteras i dendê och serveras ofta med vatapá, torkade räkor och chili.",
        "history": "Acarajé har västafrikanska rötter och är nära förknippat med afrobrasiliansk kultur och religiösa traditioner. Hantverket hos baianas do acarajé är erkänt som brasilianskt kulturarv.",
        "flavor": "Krispig, nötig och aromatisk.",
        "technique": "Ta bort skalen från bönorna och vispa massan luftig före fritering.",
        "essentials": [
          "300 g torra svartögda bönor",
          "1 liten lök",
          "salt"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 8 små kakor",
          "time": "ca 60 min + blötläggning",
          "ingredients": [
            "300 g torra svartögda bönor",
            "1 liten lök",
            "salt",
            "dendê (röd palmolja) till fritering",
            "vatapá eller räkfyllning efter önskemål"
          ],
          "steps": [
            "Blötlägg bönorna i kylskåp, gnugga av skalen och skölj.",
            "Mal de avrunna bönorna med lök och så lite vatten som möjligt.",
            "Vispa massan luftig och smaka av med salt.",
            "Forma med sked och fritera i små omgångar vid ca 170 °C tills de är gyllene och genomstekta.",
            "Dela och fyll med vatapá eller färdigtillagad räkfyllning."
          ]
        },
        "variants": [
          "Abará är en besläktad rätt som ångkokas i blad i stället för att friteras."
        ],
        "serving": [
          "Servera nyfriterad med fyllning och chilisås."
        ],
        "commonMistakes": [
          "Tillsätt inte så mycket vatten att massan blir för lös."
        ]
      }
    },
    "da": {
      "summary": "Afrobrasilianske friterede bønnekager af sortøjede bønner, løg og salt.",
      "body": {
        "overview": "En luftig bønnemasse friteres i dendê og serveres ofte med vatapá, tørrede rejer og chili.",
        "history": "Acarajé har vestafrikanske rødder og er tæt knyttet til afrobrasiliansk kultur og religiøse traditioner. Håndværket hos baianas do acarajé er anerkendt som brasiliansk kulturarv.",
        "flavor": "Sprød, nøddeagtig og aromatisk.",
        "technique": "Fjern skallerne fra bønnerne, og pisk massen luftig før fritering.",
        "essentials": [
          "300 g tørre sortøjede bønner",
          "1 lille løg",
          "salt"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 8 små kager",
          "time": "ca. 60 min + iblødsætning",
          "ingredients": [
            "300 g tørre sortøjede bønner",
            "1 lille løg",
            "salt",
            "dendê (rød palmeolie) til fritering",
            "vatapá eller rejefyld efter ønske"
          ],
          "steps": [
            "Læg bønnerne i blød i køleskab, gnid skallerne af, og skyl.",
            "Mal de afdryppede bønner med løg og så lidt vand som muligt.",
            "Pisk massen luftig, og smag til med salt.",
            "Form med en ske, og fritér i små omgange ved ca. 170 °C, til de er gyldne og gennemstegte.",
            "Del og fyld med vatapá eller færdigtilberedt rejefyld."
          ]
        },
        "variants": [
          "Abará er en beslægtet ret, der dampes i blade i stedet for at blive friteret."
        ],
        "serving": [
          "Servér friskstegt med fyld og chilisauce."
        ],
        "commonMistakes": [
          "Tilsæt ikke så meget vand, at massen bliver for løs."
        ]
      }
    },
    "fi": {
      "summary": "Afrobrasilialaisia uppopaistettuja papukakkuja mustasilmäpavuista, sipulista ja suolasta.",
      "body": {
        "overview": "Ilmava papumassa uppopaistetaan dendê-öljyssä ja tarjotaan usein vatapán, kuivattujen katkarapujen ja chilin kanssa.",
        "history": "Acarajélla on länsiafrikkalaiset juuret, ja se liittyy läheisesti afrobrasilialaiseen kulttuuriin ja uskonnollisiin perinteisiin. Baianas do acarajé -myyjien käsityö on tunnustettu brasilialaiseksi kulttuuriperinnöksi.",
        "flavor": "Rapea, pähkinäinen ja aromaattinen.",
        "technique": "Poista papujen kuoret ja vatkaa massa ilmavaksi ennen uppopaistamista.",
        "essentials": [
          "300 g kuivattuja mustasilmäpapuja",
          "1 pieni sipuli",
          "suolaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 8 pientä kakkua",
          "time": "noin 60 min + liotus",
          "ingredients": [
            "300 g kuivattuja mustasilmäpapuja",
            "1 pieni sipuli",
            "suolaa",
            "dendê-öljyä (punaista palmuöljyä) uppopaistamiseen",
            "vatapáa tai katkaraputäytettä halutessasi"
          ],
          "steps": [
            "Liota pavut jääkaapissa, hiero kuoret irti ja huuhtele.",
            "Jauha valutetut pavut sipulin ja mahdollisimman vähäisen veden kanssa.",
            "Vatkaa massa ilmavaksi ja mausta suolalla.",
            "Muotoile lusikalla ja uppopaista pienissä erissä noin 170 °C:ssa kullanruskeiksi ja läpikypsiksi.",
            "Halkaise ja täytä vatapálla tai valmiiksi kypsennetyllä katkaraputäytteellä."
          ]
        },
        "variants": [
          "Abará on samankaltainen ruoka, joka höyrytetään lehdissä uppopaistamisen sijaan."
        ],
        "serving": [
          "Tarjoa vastapaistettuna täytteen ja chilikastikkeen kanssa."
        ],
        "commonMistakes": [
          "Älä lisää niin paljon vettä, että massasta tulee liian löysää."
        ]
      }
    },
    "is": {
      "summary": "Afrobrasilískar djúpsteiktar baunakökur úr svarteygðum baunum, lauk og salti.",
      "body": {
        "overview": "Loftkennd baunablanda er djúpsteikt í dendê og oft borin fram með vatapá, þurrkuðum rækjum og chili.",
        "history": "Acarajé á rætur í Vestur-Afríku og er nátengt afrobrasilískri menningu og trúarhefðum. Handverk baianas do acarajé er viðurkennt sem brasilískur menningararfur.",
        "flavor": "Stökkt, hnetukennt og ilmandi.",
        "technique": "Fjarlægið hýðið af baununum og þeytið blönduna loftkennda fyrir djúpsteikingu.",
        "essentials": [
          "300 g þurrar svarteygðar baunir",
          "1 lítill laukur",
          "salt"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 8 litlar kökur",
          "time": "um 60 mín. + bleyting",
          "ingredients": [
            "300 g þurrar svarteygðar baunir",
            "1 lítill laukur",
            "salt",
            "dendê (rauð pálmaolía) til djúpsteikingar",
            "vatapá eða rækjufylling að eigin vali"
          ],
          "steps": [
            "Leggið baunirnar í bleyti í ísskáp, nuddið hýðið af og skolið.",
            "Malið baunirnar sem hefur verið látið renna af með lauk og eins litlu vatni og hægt er.",
            "Þeytið blönduna loftkennda og smakkið til með salti.",
            "Mótið með skeið og djúpsteikið í litlum skömmtum við um 170 °C þar til kökurnar eru gullnar og gegnsteiktar.",
            "Kljúfið og fyllið með vatapá eða tilbúinni rækjufyllingu."
          ]
        },
        "variants": [
          "Abará er skyldur réttur sem er gufusoðinn í laufum í stað djúpsteikingar."
        ],
        "serving": [
          "Berið fram nýsteikt með fyllingu og chili-sósu."
        ],
        "commonMistakes": [
          "Bætið ekki svo miklu vatni við að blandan verði of laus."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
