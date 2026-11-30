import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave32 = {
  "philly-cheesesteak": {
    "nn": {
      "summary": "Varm sandwich med tynne skiver storfekjøt og smelta ost.",
      "body": {
        "overview": "Kjøtet blir steikt raskt på varm plate og lagt i avlangt brød med ost og eventuelt lauk.",
        "history": "Sandwichen er knytt til Philadelphia og kjøtsmørbrødet til Pat Olivieri frå rundt 1930. Osten kom til seinare.",
        "flavor": "Saftig, salt og fyldig.",
        "technique": "Skjer kjøtet svært tynt og steik i små omgangar.",
        "essentials": [
          "500 g entrecôte i tynne skiver",
          "1 stor lauk",
          "150 g provolone eller annan smelteost"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 25 min",
          "ingredients": [
            "500 g entrecôte i tynne skiver",
            "1 stor lauk",
            "150 g provolone eller annan smelteost",
            "4 avlange mjuke rundstykke",
            "olje",
            "salt og pepar"
          ],
          "steps": [
            "Skjer lauken i skiver og steik til mjuk.",
            "Steik dei tynne kjøtskivene raskt på varm plate eller i panne til ferdige.",
            "Fordel osten over kjøtet og lat han smelte.",
            "Fyll varme brød med kjøt, ost og eventuell steikt lauk."
          ]
        },
        "variants": [
          "Provolone, amerikansk smelteost og Cheez Whiz er vanlege val."
        ],
        "serving": [
          "Server straks i brødet."
        ],
        "commonMistakes": [
          "Ikkje bruk tjukke biffstykke som gjer sandwichen vanskeleg å ete."
        ]
      }
    },
    "sv": {
      "summary": "Varm smörgås med tunna skivor nötkött och smält ost.",
      "body": {
        "overview": "Köttet steks snabbt på het stekhäll och läggs i ett avlångt bröd med ost och eventuellt lök.",
        "history": "Smörgåsen förknippas med Philadelphia och Pat Olivieris köttsmörgås från omkring 1930. Ost blev en del av rätten senare.",
        "flavor": "Saftig, salt och fyllig.",
        "technique": "Skär köttet mycket tunt och stek i små omgångar.",
        "essentials": [
          "500 g entrecôte i tunna skivor",
          "1 stor lök",
          "150 g provolone eller annan smältost"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 25 min",
          "ingredients": [
            "500 g entrecôte i tunna skivor",
            "1 stor lök",
            "150 g provolone eller annan smältost",
            "4 avlånga mjuka bröd",
            "olja",
            "salt och peppar"
          ],
          "steps": [
            "Skiva löken och stek tills den är mjuk.",
            "Stek de tunna köttskivorna snabbt på het stekhäll eller i panna tills de är färdiga.",
            "Fördela osten över köttet och låt den smälta.",
            "Fyll varma bröd med kött, ost och eventuell stekt lök."
          ]
        },
        "variants": [
          "Provolone, amerikansk smältost och Cheez Whiz är vanliga val."
        ],
        "serving": [
          "Servera genast i brödet."
        ],
        "commonMistakes": [
          "Använd inte tjocka biffbitar som gör smörgåsen svår att äta."
        ]
      }
    },
    "da": {
      "summary": "Varm sandwich med tynde skiver oksekød og smeltet ost.",
      "body": {
        "overview": "Kødet steges hurtigt på en varm stegeplade og lægges i et aflangt brød med ost og eventuelt løg.",
        "history": "Sandwichen forbindes med Philadelphia og Pat Olivieris kødsandwich fra omkring 1930. Ost blev en del af retten senere.",
        "flavor": "Saftig, salt og fyldig.",
        "technique": "Skær kødet meget tyndt, og steg ad små omgange.",
        "essentials": [
          "500 g entrecôte i tynde skiver",
          "1 stort løg",
          "150 g provolone eller anden smelteost"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 25 min",
          "ingredients": [
            "500 g entrecôte i tynde skiver",
            "1 stort løg",
            "150 g provolone eller anden smelteost",
            "4 aflange bløde brød",
            "olie",
            "salt og peber"
          ],
          "steps": [
            "Skær løget i skiver, og steg det blødt.",
            "Steg de tynde kødskiver hurtigt på en varm stegeplade eller pande, til de er færdige.",
            "Fordel osten over kødet, og lad den smelte.",
            "Fyld varme brød med kød, ost og eventuelt stegte løg."
          ]
        },
        "variants": [
          "Provolone, amerikansk smelteost og Cheez Whiz er almindelige valg."
        ],
        "serving": [
          "Servér straks i brødet."
        ],
        "commonMistakes": [
          "Brug ikke tykke bøfstykker, der gør sandwichen svær at spise."
        ]
      }
    },
    "fi": {
      "summary": "Lämmin voileipä, jossa on ohuita naudanlihaviipaleita ja sulanutta juustoa.",
      "body": {
        "overview": "Liha paistetaan nopeasti kuumalla paistotasolla ja laitetaan pitkulaiseen leipään juuston ja haluttaessa sipulin kanssa.",
        "history": "Voileipä yhdistetään Philadelphiaan ja Pat Olivierin noin vuonna 1930 kehittämään lihavoileipään. Juusto tuli mukaan myöhemmin.",
        "flavor": "Mehukas, suolainen ja täyteläinen.",
        "technique": "Viipaloi liha hyvin ohueksi ja paista pienissä erissä.",
        "essentials": [
          "500 g entrecôtea ohuina viipaleina",
          "1 suuri sipuli",
          "150 g provolonea tai muuta hyvin sulavaa juustoa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 25 min",
          "ingredients": [
            "500 g entrecôtea ohuina viipaleina",
            "1 suuri sipuli",
            "150 g provolonea tai muuta hyvin sulavaa juustoa",
            "4 pitkulaista pehmeää sämpylää",
            "öljyä",
            "suolaa ja pippuria"
          ],
          "steps": [
            "Viipaloi sipuli ja paista pehmeäksi.",
            "Paista ohuet lihaviipaleet nopeasti kuumalla paistotasolla tai pannulla kypsiksi.",
            "Levitä juusto lihan päälle ja anna sulaa.",
            "Täytä lämpimät leivät lihalla, juustolla ja halutessasi paistetulla sipulilla."
          ]
        },
        "variants": [
          "Provolone, amerikkalainen sulatejuusto ja Cheez Whiz ovat yleisiä valintoja."
        ],
        "serving": [
          "Tarjoa heti leivän välissä."
        ],
        "commonMistakes": [
          "Älä käytä paksuja lihapaloja, jotka vaikeuttavat voileivän syömistä."
        ]
      }
    },
    "is": {
      "summary": "Heit samloka með þunnum nautakjötssneiðum og bráðnum osti.",
      "body": {
        "overview": "Kjötið er steikt hratt á heitri plötu og sett í ílangt brauð með osti og ef til vill lauk.",
        "history": "Samlokan tengist Philadelphia og kjötsamloku Pat Olivieri frá því um 1930. Ostur bættist við síðar.",
        "flavor": "Safaríkt, salt og bragðmikið.",
        "technique": "Skerið kjötið mjög þunnt og steikið í litlum skömmtum.",
        "essentials": [
          "500 g entrecôte í þunnum sneiðum",
          "1 stór laukur",
          "150 g provolone eða annar ostur sem bráðnar vel"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 25 mín.",
          "ingredients": [
            "500 g entrecôte í þunnum sneiðum",
            "1 stór laukur",
            "150 g provolone eða annar ostur sem bráðnar vel",
            "4 ílangar mjúkar brauðbollur",
            "olía",
            "salt og pipar"
          ],
          "steps": [
            "Skerið laukinn í sneiðar og steikið þar til mjúkur.",
            "Steikið þunnu kjötsneiðarnar hratt á heitri plötu eða pönnu þar til tilbúnar.",
            "Dreifið ostinum yfir kjötið og látið bráðna.",
            "Fyllið heit brauð með kjöti, osti og steiktum lauk ef vill."
          ]
        },
        "variants": [
          "Provolone, bandarískur bræðsluostur og Cheez Whiz eru algengir kostir."
        ],
        "serving": [
          "Berið strax fram í brauðinu."
        ],
        "commonMistakes": [
          "Notið ekki þykka steikarbita sem gera samlokuna erfiða að borða."
        ]
      }
    }
  },
  "lomo-saltado": {
    "nn": {
      "summary": "Peruansk wokrett med storfekjøt, lauk, tomat og pommes frites.",
      "body": {
        "overview": "Kjøt og grønsaker blir steikte raskt på høg varme med soyasaus og eddik.",
        "history": "Lomo saltado viser kinesisk innverknad på matkulturen i Lima.",
        "flavor": "Rista, salt og frisk med lett syre.",
        "technique": "Steik kjøtet i små omgangar og vend inn tomatane mot slutten.",
        "essentials": [
          "500 g biffkjøt",
          "500 g poteter eller pommes frites",
          "1 raudlauk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 40 min",
          "ingredients": [
            "500 g biffkjøt",
            "500 g poteter eller pommes frites",
            "1 raudlauk",
            "2 tomatar",
            "1 ají amarillo eller mild chili",
            "2 ss soyasaus",
            "1 ss eddik",
            "olje",
            "kokt ris"
          ],
          "steps": [
            "Lag pommes frites separat.",
            "Skjer kjøt, lauk og tomat i strimlar eller båtar.",
            "Steik kjøtet raskt i varm panne til ferdig. Fres lauk og chili.",
            "Vend inn tomat, kjøt, soyasaus og eddik. Server med pommes frites og ris."
          ]
        },
        "variants": [
          "Kylling eller sopp kan brukast i heimevariantar."
        ],
        "serving": [
          "Server straks med ris og sprø poteter."
        ],
        "commonMistakes": [
          "Ikkje overfyll panna slik at kjøtet kokar i si eiga væske."
        ]
      }
    },
    "sv": {
      "summary": "Peruansk wokrätt med nötkött, lök, tomat och pommes frites.",
      "body": {
        "overview": "Kött och grönsaker steks snabbt på hög värme med soja och vinäger.",
        "history": "Lomo saltado visar kinesiskt inflytande på matkulturen i Lima.",
        "flavor": "Rostad, salt och frisk med lätt syra.",
        "technique": "Stek köttet i små omgångar och vänd ner tomaterna mot slutet.",
        "essentials": [
          "500 g nötkött till biff",
          "500 g potatis eller pommes frites",
          "1 rödlök"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 40 min",
          "ingredients": [
            "500 g nötkött till biff",
            "500 g potatis eller pommes frites",
            "1 rödlök",
            "2 tomater",
            "1 ají amarillo eller mild chili",
            "2 msk soja",
            "1 msk vinäger",
            "olja",
            "kokt ris"
          ],
          "steps": [
            "Tillaga pommes frites separat.",
            "Skär kött, lök och tomat i strimlor eller klyftor.",
            "Stek köttet snabbt i het panna tills det är färdigt. Fräs lök och chili.",
            "Vänd ner tomat, kött, soja och vinäger. Servera med pommes frites och ris."
          ]
        },
        "variants": [
          "Kyckling eller svamp kan användas i hemmavarianter."
        ],
        "serving": [
          "Servera genast med ris och krispig potatis."
        ],
        "commonMistakes": [
          "Överfyll inte pannan så att köttet kokar i sin egen vätska."
        ]
      }
    },
    "da": {
      "summary": "Peruviansk wokret med oksekød, løg, tomat og pommes frites.",
      "body": {
        "overview": "Kød og grøntsager steges hurtigt ved høj varme med sojasauce og eddike.",
        "history": "Lomo saltado viser kinesisk indflydelse på madkulturen i Lima.",
        "flavor": "Ristet, salt og frisk med let syre.",
        "technique": "Steg kødet ad små omgange, og vend tomaterne i mod slutningen.",
        "essentials": [
          "500 g oksebøfkød",
          "500 g kartofler eller pommes frites",
          "1 rødløg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 40 min",
          "ingredients": [
            "500 g oksebøfkød",
            "500 g kartofler eller pommes frites",
            "1 rødløg",
            "2 tomater",
            "1 ají amarillo eller mild chili",
            "2 spsk sojasauce",
            "1 spsk eddike",
            "olie",
            "kogte ris"
          ],
          "steps": [
            "Tilbered pommes frites separat.",
            "Skær kød, løg og tomat i strimler eller både.",
            "Steg kødet hurtigt på en varm pande, til det er færdigt. Svits løg og chili.",
            "Vend tomat, kød, sojasauce og eddike i. Servér med pommes frites og ris."
          ]
        },
        "variants": [
          "Kylling eller svampe kan bruges i hjemmevarianter."
        ],
        "serving": [
          "Servér straks med ris og sprøde kartofler."
        ],
        "commonMistakes": [
          "Overfyld ikke panden, så kødet koger i sin egen væske."
        ]
      }
    },
    "fi": {
      "summary": "Perulainen wokruoka, jossa on naudanlihaa, sipulia, tomaattia ja ranskalaisia perunoita.",
      "body": {
        "overview": "Liha ja kasvikset paistetaan nopeasti kovalla lämmöllä soijakastikkeen ja etikan kanssa.",
        "history": "Lomo saltado osoittaa kiinalaisen keittiön vaikutuksen Liman ruokakulttuuriin.",
        "flavor": "Paahteinen, suolainen ja raikas, hieman hapan.",
        "technique": "Paista liha pienissä erissä ja lisää tomaatit loppuvaiheessa.",
        "essentials": [
          "500 g naudan pihvilihaa",
          "500 g perunoita tai ranskalaisia perunoita",
          "1 punasipuli"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 40 min",
          "ingredients": [
            "500 g naudan pihvilihaa",
            "500 g perunoita tai ranskalaisia perunoita",
            "1 punasipuli",
            "2 tomaattia",
            "1 ají amarillo tai mieto chili",
            "2 rkl soijakastiketta",
            "1 rkl etikkaa",
            "öljyä",
            "keitettyä riisiä"
          ],
          "steps": [
            "Valmista ranskalaiset perunat erikseen.",
            "Leikkaa liha, sipuli ja tomaatti suikaleiksi tai lohkoiksi.",
            "Paista liha nopeasti kuumalla pannulla kypsäksi. Kuullota sipuli ja chili.",
            "Kääntele tomaatti, liha, soijakastike ja etikka joukkoon. Tarjoa ranskalaisten ja riisin kanssa."
          ]
        },
        "variants": [
          "Kotiversioissa voidaan käyttää kanaa tai sieniä."
        ],
        "serving": [
          "Tarjoa heti riisin ja rapeiden perunoiden kanssa."
        ],
        "commonMistakes": [
          "Älä täytä pannua liikaa, ettei liha keity omassa nesteessään."
        ]
      }
    },
    "is": {
      "summary": "Perúskur wokréttur með nautakjöti, lauk, tómötum og frönskum kartöflum.",
      "body": {
        "overview": "Kjöt og grænmeti eru steikt hratt við háan hita með sojasósu og ediki.",
        "history": "Lomo saltado sýnir kínversk áhrif á matarmenningu Lima.",
        "flavor": "Ristað, salt og ferskt með léttri sýru.",
        "technique": "Steikið kjötið í litlum skömmtum og bætið tómötunum við undir lokin.",
        "essentials": [
          "500 g nautasteik",
          "500 g kartöflur eða franskar kartöflur",
          "1 rauðlaukur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 40 mín.",
          "ingredients": [
            "500 g nautasteik",
            "500 g kartöflur eða franskar kartöflur",
            "1 rauðlaukur",
            "2 tómatar",
            "1 ají amarillo eða milt chili",
            "2 msk sojasósa",
            "1 msk edik",
            "olía",
            "soðin hrísgrjón"
          ],
          "steps": [
            "Eldið frönsku kartöflurnar sér.",
            "Skerið kjöt, lauk og tómata í strimla eða báta.",
            "Steikið kjötið hratt á heitri pönnu þar til tilbúið. Steikið lauk og chili.",
            "Blandið tómötum, kjöti, sojasósu og ediki saman við. Berið fram með frönskum kartöflum og hrísgrjónum."
          ]
        },
        "variants": [
          "Nota má kjúkling eða sveppi í heimaútgáfum."
        ],
        "serving": [
          "Berið strax fram með hrísgrjónum og stökkum kartöflum."
        ],
        "commonMistakes": [
          "Yfirfyllið ekki pönnuna svo kjötið sjóði í eigin vökva."
        ]
      }
    }
  },
  "aji-de-gallina": {
    "nn": {
      "summary": "Kremete peruansk kyllingrett med gul chili og brødjamna saus.",
      "body": {
        "overview": "Riven kylling blir blanda med saus av ají amarillo, mjølk, brød og aromatiske ingrediensar.",
        "history": "Retten høyrer til det kreolske kjøkkenet i Lima, med peruanske og spanske mattradisjonar.",
        "flavor": "Mildt sterk, kremete og fyldig.",
        "technique": "Bruk ají amarillo for karakteristisk smak og tilpass mengda etter styrken.",
        "essentials": [
          "600 g kyllingfilet",
          "1 lauk",
          "2 kvitlauksfedd"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 60 min",
          "ingredients": [
            "600 g kyllingfilet",
            "1 lauk",
            "2 kvitlauksfedd",
            "2–3 ss ají amarillo-pasta",
            "3 brødskiver",
            "250 ml mjølk",
            "200 ml kyllingkraft",
            "4 kokte poteter",
            "2 hardkokte egg",
            "oliven"
          ],
          "steps": [
            "Trekk kyllingen i kraft til minst 74 °C og riv han i strimlar.",
            "Bløytlegg brødet i mjølk og mos til jamn masse.",
            "Fres lauk, kvitlauk og chilipasta, tilset brødmassen og kraft gradvis.",
            "Vend inn kyllingen og lat småkoke til sausen er fyldig. Server med poteter, egg og oliven."
          ]
        },
        "variants": [
          "Nokre variantar brukar valnøtter eller ost i sausen."
        ],
        "serving": [
          "Server med kvit ris og kokte poteter."
        ],
        "commonMistakes": [
          "Ikkje lat mjølkebasen svi seg eller koke tørr."
        ]
      }
    },
    "sv": {
      "summary": "Krämig peruansk kycklingrätt med gul chili och brödredd sås.",
      "body": {
        "overview": "Strimlad kyckling blandas med en sås av ají amarillo, mjölk, bröd och aromatiska ingredienser.",
        "history": "Rätten hör till Limas kreolska kök med peruanska och spanska mattraditioner.",
        "flavor": "Milt stark, krämig och fyllig.",
        "technique": "Använd ají amarillo för karakteristisk smak och anpassa mängden efter styrkan.",
        "essentials": [
          "600 g kycklingfilé",
          "1 lök",
          "2 vitlöksklyftor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 60 min",
          "ingredients": [
            "600 g kycklingfilé",
            "1 lök",
            "2 vitlöksklyftor",
            "2–3 msk ají amarillo-pasta",
            "3 brödskivor",
            "250 ml mjölk",
            "200 ml kycklingbuljong",
            "4 kokta potatisar",
            "2 hårdkokta ägg",
            "oliver"
          ],
          "steps": [
            "Sjud kycklingen i buljong till minst 74 °C och dra isär den i strimlor.",
            "Blötlägg brödet i mjölk och mosa till en jämn massa.",
            "Fräs lök, vitlök och chilipasta, tillsätt brödmassan och buljongen gradvis.",
            "Vänd ner kycklingen och låt sjuda tills såsen är fyllig. Servera med potatis, ägg och oliver."
          ]
        },
        "variants": [
          "Vissa varianter använder valnötter eller ost i såsen."
        ],
        "serving": [
          "Servera med vitt ris och kokt potatis."
        ],
        "commonMistakes": [
          "Låt inte mjölkbasen brännas eller koka torr."
        ]
      }
    },
    "da": {
      "summary": "Cremet peruviansk kyllingeret med gul chili og brødjævnet sauce.",
      "body": {
        "overview": "Trevlet kylling blandes med en sauce af ají amarillo, mælk, brød og aromatiske ingredienser.",
        "history": "Retten er en del af Limas kreolske køkken med peruvianske og spanske madtraditioner.",
        "flavor": "Mildt stærk, cremet og fyldig.",
        "technique": "Brug ají amarillo for karakteristisk smag, og tilpas mængden efter styrken.",
        "essentials": [
          "600 g kyllingefilet",
          "1 løg",
          "2 fed hvidløg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 60 min",
          "ingredients": [
            "600 g kyllingefilet",
            "1 løg",
            "2 fed hvidløg",
            "2–3 spsk ají amarillo-pasta",
            "3 brødskiver",
            "250 ml mælk",
            "200 ml kyllingefond",
            "4 kogte kartofler",
            "2 hårdkogte æg",
            "oliven"
          ],
          "steps": [
            "Lad kyllingen simre i fond til mindst 74 °C, og riv den i strimler.",
            "Læg brødet i blød i mælk, og mos til en jævn masse.",
            "Svits løg, hvidløg og chilipasta, tilsæt brødmassen og fonden gradvist.",
            "Vend kyllingen i, og lad simre, til saucen er fyldig. Servér med kartofler, æg og oliven."
          ]
        },
        "variants": [
          "Nogle varianter bruger valnødder eller ost i saucen."
        ],
        "serving": [
          "Servér med hvide ris og kogte kartofler."
        ],
        "commonMistakes": [
          "Lad ikke mælkebasen brænde på eller koge tør."
        ]
      }
    },
    "fi": {
      "summary": "Kermainen perulainen kanaruoka, jossa on keltaista chiliä ja leivällä suurustettu kastike.",
      "body": {
        "overview": "Revityn kanan joukkoon sekoitetaan ají amarillosta, maidosta, leivästä ja aromaattisista aineksista tehty kastike.",
        "history": "Ruoka kuuluu Liman kreolikeittiöön, jossa yhdistyvät perulaiset ja espanjalaiset ruokaperinteet.",
        "flavor": "Miedosti tulinen, kermainen ja täyteläinen.",
        "technique": "Käytä ají amarillo -chiliä ominaisen maun saamiseksi ja säädä määrä tulisuuden mukaan.",
        "essentials": [
          "600 g kanafileetä",
          "1 sipuli",
          "2 valkosipulinkynttä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 60 min",
          "ingredients": [
            "600 g kanafileetä",
            "1 sipuli",
            "2 valkosipulinkynttä",
            "2–3 rkl ají amarillo -tahnaa",
            "3 leipäviipaletta",
            "250 ml maitoa",
            "200 ml kanalientä",
            "4 keitettyä perunaa",
            "2 kovaksi keitettyä kananmunaa",
            "oliiveja"
          ],
          "steps": [
            "Hauduta kanaa liemessä vähintään 74 °C:n sisälämpötilaan ja revi suikaleiksi.",
            "Liota leipää maidossa ja soseuta tasaiseksi.",
            "Kuullota sipuli, valkosipuli ja chilitahna, lisää leipäseos ja liemi vähitellen.",
            "Kääntele kana joukkoon ja hauduta kastike täyteläiseksi. Tarjoa perunoiden, munien ja oliivien kanssa."
          ]
        },
        "variants": [
          "Joissakin muunnelmissa kastikkeessa käytetään saksanpähkinöitä tai juustoa."
        ],
        "serving": [
          "Tarjoa valkoisen riisin ja keitettyjen perunoiden kanssa."
        ],
        "commonMistakes": [
          "Älä anna maitopohjan palaa tai kiehua kuiviin."
        ]
      }
    },
    "is": {
      "summary": "Rjómakenndur perúskur kjúklingaréttur með gulu chili og sósu þykktri með brauði.",
      "body": {
        "overview": "Rifnum kjúklingi er blandað við sósu úr ají amarillo, mjólk, brauði og ilmandi hráefnum.",
        "history": "Rétturinn tilheyrir kreólskri matargerð Lima með perúskum og spænskum matarhefðum.",
        "flavor": "Mildilega sterkt, rjómakennt og bragðmikið.",
        "technique": "Notið ají amarillo fyrir einkennandi bragð og stillið magnið eftir styrkleika.",
        "essentials": [
          "600 g kjúklingaflök",
          "1 laukur",
          "2 hvítlauksrif"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 60 mín.",
          "ingredients": [
            "600 g kjúklingaflök",
            "1 laukur",
            "2 hvítlauksrif",
            "2–3 msk ají amarillo-mauk",
            "3 brauðsneiðar",
            "250 ml mjólk",
            "200 ml kjúklingasoð",
            "4 soðnar kartöflur",
            "2 harðsoðin egg",
            "ólífur"
          ],
          "steps": [
            "Látið kjúklinginn malla í soði þar til kjarnhiti er að minnsta kosti 74 °C og rífið í strimla.",
            "Leggið brauðið í bleyti í mjólk og stappið í jafna blöndu.",
            "Steikið lauk, hvítlauk og chili-mauk, bætið brauðblöndunni og soðinu smám saman við.",
            "Blandið kjúklingnum saman við og látið malla þar til sósan er bragðmikil og þykk. Berið fram með kartöflum, eggjum og ólífum."
          ]
        },
        "variants": [
          "Sum afbrigði nota valhnetur eða ost í sósuna."
        ],
        "serving": [
          "Berið fram með hvítum hrísgrjónum og soðnum kartöflum."
        ],
        "commonMistakes": [
          "Látið mjólkurgrunninn ekki brenna eða sjóða upp."
        ]
      }
    }
  },
  "anticuchos": {
    "nn": {
      "summary": "Peruanske grillspyd, tradisjonelt med storfehjarte marinert i ají panca.",
      "body": {
        "overview": "Små kjøtstykke blir marinerte i krydder og eddik før grilling.",
        "history": "Anticuchos er ein kjend del av matkulturen i Lima med afroperuansk innverknad.",
        "flavor": "Rista, aromatisk og lett syrleg.",
        "technique": "Reins kjøtet og skjer i jamne stykke, og grill kontrollert.",
        "essentials": [
          "600 g reinsa storfehjarte",
          "2 ss ají panca-pasta",
          "2 ss eddik"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 35 min + marinering",
          "ingredients": [
            "600 g reinsa storfehjarte",
            "2 ss ají panca-pasta",
            "2 ss eddik",
            "3 kvitlauksfedd",
            "1 ts spisskummen",
            "olje",
            "salt",
            "poteter"
          ],
          "steps": [
            "Fjern grove hinner og skjer kjøtet i jamne bitar.",
            "Bland chilipasta, eddik, kvitlauk, spisskummen og olje, og mariner i kjøleskap.",
            "Tre kjøtet på spyd og grill til gjennomsteikt, minst 71 °C for innmat.",
            "Server med kokte poteter. Kast rå marinade."
          ]
        },
        "variants": [
          "Vanleg biffkjøt kan brukast i ein tilpassa variant."
        ],
        "serving": [
          "Server med potet, mais og chilisaus."
        ],
        "commonMistakes": [
          "Ikkje bruk rå marinade som ferdig saus."
        ]
      }
    },
    "sv": {
      "summary": "Peruanska grillspett, traditionellt med nöthjärta marinerat i ají panca.",
      "body": {
        "overview": "Små köttbitar marineras i kryddor och vinäger före grillning.",
        "history": "Anticuchos är en välkänd del av Limas matkultur med afroperuanskt inflytande.",
        "flavor": "Rostad, aromatisk och lätt syrlig.",
        "technique": "Putsa köttet och skär i jämna bitar, grilla kontrollerat.",
        "essentials": [
          "600 g putsat nöthjärta",
          "2 msk ají panca-pasta",
          "2 msk vinäger"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 35 min + marinering",
          "ingredients": [
            "600 g putsat nöthjärta",
            "2 msk ají panca-pasta",
            "2 msk vinäger",
            "3 vitlöksklyftor",
            "1 tsk spiskummin",
            "olja",
            "salt",
            "potatis"
          ],
          "steps": [
            "Ta bort grova hinnor och skär köttet i jämna bitar.",
            "Blanda chilipasta, vinäger, vitlök, spiskummin och olja, marinera i kylskåp.",
            "Trä köttet på spett och grilla tills det är genomstekt, minst 71 °C för inälvsmat.",
            "Servera med kokt potatis. Kasta rå marinad."
          ]
        },
        "variants": [
          "Vanligt nötkött kan användas i en anpassad variant."
        ],
        "serving": [
          "Servera med potatis, majs och chilisås."
        ],
        "commonMistakes": [
          "Använd inte rå marinad som färdig sås."
        ]
      }
    },
    "da": {
      "summary": "Peruvianske grillspyd, traditionelt med oksehjerte marineret i ají panca.",
      "body": {
        "overview": "Små kødstykker marineres i krydderier og eddike før grillning.",
        "history": "Anticuchos er en kendt del af Limas madkultur med afroperuviansk indflydelse.",
        "flavor": "Ristet, aromatisk og let syrlig.",
        "technique": "Rens kødet, og skær i ensartede stykker, grill kontrolleret.",
        "essentials": [
          "600 g renset oksehjerte",
          "2 spsk ají panca-pasta",
          "2 spsk eddike"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 35 min + marinering",
          "ingredients": [
            "600 g renset oksehjerte",
            "2 spsk ají panca-pasta",
            "2 spsk eddike",
            "3 fed hvidløg",
            "1 tsk spidskommen",
            "olie",
            "salt",
            "kartofler"
          ],
          "steps": [
            "Fjern grove hinder, og skær kødet i ensartede stykker.",
            "Bland chilipasta, eddike, hvidløg, spidskommen og olie, og marinér i køleskab.",
            "Sæt kødet på spyd, og grill, til det er gennemstegt, mindst 71 °C for indmad.",
            "Servér med kogte kartofler. Kassér rå marinade."
          ]
        },
        "variants": [
          "Almindeligt oksebøfkød kan bruges i en tilpasset variant."
        ],
        "serving": [
          "Servér med kartofler, majs og chilisauce."
        ],
        "commonMistakes": [
          "Brug ikke rå marinade som færdig sauce."
        ]
      }
    },
    "fi": {
      "summary": "Perulaisia grillivartaita, perinteisesti ají pancassa marinoidusta naudansydämestä.",
      "body": {
        "overview": "Pienet lihapalat marinoidaan mausteissa ja etikassa ennen grillaamista.",
        "history": "Anticuchos on tunnettu osa Liman ruokakulttuuria, jossa näkyy afroperulainen vaikutus.",
        "flavor": "Paahteinen, aromaattinen ja hieman hapan.",
        "technique": "Puhdista liha ja leikkaa tasakokoisiksi paloiksi, grillaa hallitusti.",
        "essentials": [
          "600 g puhdistettua naudansydäntä",
          "2 rkl ají panca -tahnaa",
          "2 rkl etikkaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 35 min + marinointi",
          "ingredients": [
            "600 g puhdistettua naudansydäntä",
            "2 rkl ají panca -tahnaa",
            "2 rkl etikkaa",
            "3 valkosipulinkynttä",
            "1 tl juustokuminaa",
            "öljyä",
            "suolaa",
            "perunoita"
          ],
          "steps": [
            "Poista paksut kalvot ja leikkaa liha tasakokoisiksi paloiksi.",
            "Sekoita chilitahna, etikka, valkosipuli, juustokumina ja öljy, marinoi jääkaapissa.",
            "Pujota liha vartaisiin ja grillaa läpikypsäksi, sisäelimille vähintään 71 °C.",
            "Tarjoa keitettyjen perunoiden kanssa. Hävitä raaka marinadi."
          ]
        },
        "variants": [
          "Tavallista naudan pihvilihaa voi käyttää sovelletussa versiossa."
        ],
        "serving": [
          "Tarjoa perunoiden, maissin ja chilikastikkeen kanssa."
        ],
        "commonMistakes": [
          "Älä käytä raakaa marinadia valmiina kastikkeena."
        ]
      }
    },
    "is": {
      "summary": "Perúsk grillspjót, hefðbundið með nautahjarta marineruðu í ají panca.",
      "body": {
        "overview": "Litlir kjötbitar eru marineraðir í kryddi og ediki fyrir grillun.",
        "history": "Anticuchos er þekktur hluti matarmenningar Lima með afroperúskum áhrifum.",
        "flavor": "Ristað, ilmandi og örlítið súrt.",
        "technique": "Hreinsið kjötið og skerið í jafnstóra bita, grillið með gát.",
        "essentials": [
          "600 g hreinsað nautahjarta",
          "2 msk ají panca-mauk",
          "2 msk edik"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 35 mín. + marinering",
          "ingredients": [
            "600 g hreinsað nautahjarta",
            "2 msk ají panca-mauk",
            "2 msk edik",
            "3 hvítlauksrif",
            "1 tsk kúmen (cumin)",
            "olía",
            "salt",
            "kartöflur"
          ],
          "steps": [
            "Fjarlægið grófar himnur og skerið kjötið í jafnstóra bita.",
            "Blandið chili-mauki, ediki, hvítlauk, kúmeni og olíu og marinerið í ísskáp.",
            "Þræðið kjötið á spjót og grillið þar til gegnsteikt, að minnsta kosti 71 °C fyrir innmat.",
            "Berið fram með soðnum kartöflum. Hendið hráu marineringunni."
          ]
        },
        "variants": [
          "Nota má venjulegt nautasteikarkjöt í aðlöguðu afbrigði."
        ],
        "serving": [
          "Berið fram með kartöflum, maís og chili-sósu."
        ],
        "commonMistakes": [
          "Notið ekki hráa marineringu sem tilbúna sósu."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
