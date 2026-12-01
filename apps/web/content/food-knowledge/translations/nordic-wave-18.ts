import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave18 = {
  "patatas-bravas": {
    "nn": {
      "summary": "Sprø potetbitar med krydra bravas-saus.",
      "body": {
        "overview": "Poteter blir steikte eller friterte og toppa med ein saus med paprika og chili.",
        "history": "Patatas bravas er ein populær tapasrett i spanske barar.",
        "flavor": "Sprø, mildt søt og sterk frå sausen.",
        "technique": "Tørk potetene før steiking og tilset sausen rett før servering.",
        "essentials": [
          "700 g poteter",
          "olje",
          "1 ss olivenolje"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min",
          "ingredients": [
            "700 g poteter",
            "olje",
            "1 ss olivenolje",
            "1 ss kveitemjøl",
            "1 ts søtt paprikapulver",
            "sterkt paprikapulver etter smak",
            "200 ml kraft",
            "salt"
          ],
          "steps": [
            "Skjer potetene i bitar og tørk dei.",
            "Vend i litt olje og steik ved 220 °C til gylne og møre.",
            "Varm olivenolje, rør inn mjøl og paprika utan å svi krydderet.",
            "Spe med kraft og lat sausen småkoke til passe tjukk.",
            "Topp potetene med sausen."
          ]
        },
        "variants": [
          "Nokre serverer tomatbasert saus, aioli eller begge delar."
        ],
        "serving": [
          "Server varmt som tapas."
        ],
        "commonMistakes": [
          "Ikkje hell sausen på lenge før servering."
        ]
      }
    },
    "sv": {
      "summary": "Krispiga potatisbitar med kryddig bravassås.",
      "body": {
        "overview": "Potatis steks eller friteras och toppas med en sås med paprika och chili.",
        "history": "Patatas bravas är en populär tapasrätt på spanska barer.",
        "flavor": "Krispig, milt söt och stark av såsen.",
        "technique": "Torka potatisen före stekning och tillsätt såsen strax före servering.",
        "essentials": [
          "700 g potatis",
          "olja",
          "1 msk olivolja"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min",
          "ingredients": [
            "700 g potatis",
            "olja",
            "1 msk olivolja",
            "1 msk vetemjöl",
            "1 tsk sött paprikapulver",
            "starkt paprikapulver efter smak",
            "200 ml buljong",
            "salt"
          ],
          "steps": [
            "Skär potatisen i bitar och torka dem.",
            "Vänd i lite olja och stek vid 220 °C tills bitarna är gyllene och mjuka.",
            "Värm olivolja, rör ner mjöl och paprika utan att bränna kryddan.",
            "Späd med buljong och låt såsen sjuda till lagom tjock konsistens.",
            "Toppa potatisen med såsen."
          ]
        },
        "variants": [
          "Vissa serverar tomatbaserad sås, aioli eller båda."
        ],
        "serving": [
          "Servera varmt som tapas."
        ],
        "commonMistakes": [
          "Häll inte på såsen långt före servering."
        ]
      }
    },
    "da": {
      "summary": "Sprøde kartoffelstykker med krydret bravas-sauce.",
      "body": {
        "overview": "Kartofler steges eller friteres og toppes med en sauce med paprika og chili.",
        "history": "Patatas bravas er en populær tapasret på spanske barer.",
        "flavor": "Sprød, mildt sød og stærk fra saucen.",
        "technique": "Tør kartoflerne før stegning, og tilsæt saucen lige før servering.",
        "essentials": [
          "700 g kartofler",
          "olie",
          "1 spsk olivenolie"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min",
          "ingredients": [
            "700 g kartofler",
            "olie",
            "1 spsk olivenolie",
            "1 spsk hvedemel",
            "1 tsk sødt paprikapulver",
            "stærkt paprikapulver efter smag",
            "200 ml fond",
            "salt"
          ],
          "steps": [
            "Skær kartoflerne i stykker, og tør dem.",
            "Vend dem i lidt olie, og bag ved 220 °C, til de er gyldne og møre.",
            "Varm olivenolie, rør mel og paprika i uden at brænde krydderiet.",
            "Spæd med fond, og lad saucen simre til passende tykkelse.",
            "Top kartoflerne med saucen."
          ]
        },
        "variants": [
          "Nogle serverer tomatbaseret sauce, aioli eller begge dele."
        ],
        "serving": [
          "Servér varmt som tapas."
        ],
        "commonMistakes": [
          "Hæld ikke saucen over længe før servering."
        ]
      }
    },
    "fi": {
      "summary": "Rapeita perunapaloja mausteisella bravas-kastikkeella.",
      "body": {
        "overview": "Perunat paistetaan tai uppopaistetaan ja päälle lisätään paprikaa ja chiliä sisältävää kastiketta.",
        "history": "Patatas bravas on suosittu tapasruoka espanjalaisissa baareissa.",
        "flavor": "Rapea, miedosti makea ja kastikkeen ansiosta tulinen.",
        "technique": "Kuivaa perunat ennen paistamista ja lisää kastike juuri ennen tarjoilua.",
        "essentials": [
          "700 g perunoita",
          "öljyä",
          "1 rkl oliiviöljyä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min",
          "ingredients": [
            "700 g perunoita",
            "öljyä",
            "1 rkl oliiviöljyä",
            "1 rkl vehnäjauhoja",
            "1 tl makeaa paprikajauhetta",
            "tulista paprikajauhetta maun mukaan",
            "200 ml lientä",
            "suolaa"
          ],
          "steps": [
            "Leikkaa perunat paloiksi ja kuivaa ne.",
            "Kääntele pienessä määrässä öljyä ja paista 220 °C:ssa kullanruskeiksi ja pehmeiksi.",
            "Kuumenna oliiviöljy ja sekoita jauhot ja paprika joukkoon polttamatta maustetta.",
            "Lisää liemi vähitellen ja hauduta kastike sopivan paksuksi.",
            "Lisää kastike perunoiden päälle."
          ]
        },
        "variants": [
          "Jotkut tarjoavat tomaattipohjaista kastiketta, aiolia tai molempia."
        ],
        "serving": [
          "Tarjoa lämpimänä tapaksena."
        ],
        "commonMistakes": [
          "Älä kaada kastiketta perunoille kauan ennen tarjoilua."
        ]
      }
    },
    "is": {
      "summary": "Stökkir kartöflubitar með kryddaðri bravas-sósu.",
      "body": {
        "overview": "Kartöflur eru steiktar eða djúpsteiktar og sósa með papriku og chili sett ofan á.",
        "history": "Patatas bravas er vinsæll tapasréttur á spænskum börum.",
        "flavor": "Stökkt, mildilega sætt og sterkt af sósunni.",
        "technique": "Þerrið kartöflurnar fyrir steikingu og bætið sósunni við rétt fyrir framreiðslu.",
        "essentials": [
          "700 g kartöflur",
          "olía",
          "1 msk ólífuolía"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín.",
          "ingredients": [
            "700 g kartöflur",
            "olía",
            "1 msk ólífuolía",
            "1 msk hveiti",
            "1 tsk sætt paprikuduft",
            "sterkt paprikuduft eftir smekk",
            "200 ml soð",
            "salt"
          ],
          "steps": [
            "Skerið kartöflurnar í bita og þerrið þá.",
            "Veltið upp úr smá olíu og bakið við 220 °C þar til bitarnir eru gullnir og mjúkir.",
            "Hitið ólífuolíu, hrærið hveiti og paprikudufti saman við án þess að brenna kryddið.",
            "Bætið soði smám saman við og látið sósuna malla þar til hún er hæfilega þykk.",
            "Setjið sósuna yfir kartöflurnar."
          ]
        },
        "variants": [
          "Sumir bera fram tómatsósu, aioli eða hvort tveggja."
        ],
        "serving": [
          "Berið fram heitt sem tapas."
        ],
        "commonMistakes": [
          "Hellið sósunni ekki yfir löngu fyrir framreiðslu."
        ]
      }
    }
  },
  "tortilla-espanola": {
    "nn": {
      "summary": "Tjukk spansk omelett med poteter og eventuelt lauk.",
      "body": {
        "overview": "Potetskiver blir mjukna i olje og blanda med egg før omeletten blir steikt.",
        "history": "Potetomeletten er ein spansk kvardagsklassikar. Bruk av lauk er eit kjent stridsspørsmål.",
        "flavor": "Mild, saftig og fyldig.",
        "technique": "Steik potetene roleg før dei blir blanda med egg.",
        "essentials": [
          "600 g poteter",
          "6 egg",
          "1 lauk, valfritt"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min",
          "ingredients": [
            "600 g poteter",
            "6 egg",
            "1 lauk, valfritt",
            "olivenolje",
            "salt"
          ],
          "steps": [
            "Skrell potetene og skjer i tynne skiver.",
            "Steik potetene og eventuell lauk varsamt i olje til møre, og lat renne av.",
            "Bland med samanpiska egg og salt.",
            "Steik i panne på middels låg varme, snu ved hjelp av ein tallerken og steik til egget har stivna."
          ]
        },
        "variants": [
          "Med eller utan lauk, og ulike tjukkleikar."
        ],
        "serving": [
          "Server lun i stykke eller som tapas."
        ],
        "commonMistakes": [
          "Unngå høg varme som brenn utsida før midten er ferdig."
        ]
      }
    },
    "sv": {
      "summary": "Tjock spansk omelett med potatis och eventuellt lök.",
      "body": {
        "overview": "Potatisskivor mjukas upp i olja och blandas med ägg innan omeletten steks.",
        "history": "Potatisomeletten är en spansk vardagsklassiker. Användningen av lök är en välkänd tvistefråga.",
        "flavor": "Mild, saftig och fyllig.",
        "technique": "Stek potatisen försiktigt innan den blandas med ägg.",
        "essentials": [
          "600 g potatis",
          "6 ägg",
          "1 lök, valfritt"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min",
          "ingredients": [
            "600 g potatis",
            "6 ägg",
            "1 lök, valfritt",
            "olivolja",
            "salt"
          ],
          "steps": [
            "Skala potatisen och skär i tunna skivor.",
            "Stek potatisen och eventuell lök försiktigt i olja tills de är mjuka och låt rinna av.",
            "Blanda med uppvispade ägg och salt.",
            "Stek i panna på medellåg värme, vänd med hjälp av en tallrik och stek tills äggen stelnat."
          ]
        },
        "variants": [
          "Med eller utan lök och i olika tjocklekar."
        ],
        "serving": [
          "Servera ljummen i bitar eller som tapas."
        ],
        "commonMistakes": [
          "Undvik hög värme som bränner utsidan innan mitten är klar."
        ]
      }
    },
    "da": {
      "summary": "Tyk spansk omelet med kartofler og eventuelt løg.",
      "body": {
        "overview": "Kartoffelskiver blødgøres i olie og blandes med æg, før omeletten steges.",
        "history": "Kartoffelomeletten er en spansk hverdagsklassiker. Brugen af løg er et kendt stridsspørgsmål.",
        "flavor": "Mild, saftig og fyldig.",
        "technique": "Steg kartoflerne forsigtigt, før de blandes med æg.",
        "essentials": [
          "600 g kartofler",
          "6 æg",
          "1 løg, valgfrit"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min",
          "ingredients": [
            "600 g kartofler",
            "6 æg",
            "1 løg, valgfrit",
            "olivenolie",
            "salt"
          ],
          "steps": [
            "Skræl kartoflerne, og skær dem i tynde skiver.",
            "Steg kartoflerne og eventuelt løg forsigtigt i olie, til de er møre, og lad dem dryppe af.",
            "Bland med sammenpiskede æg og salt.",
            "Steg på en pande ved middel-lav varme, vend med en tallerken, og steg, til æggene har sat sig."
          ]
        },
        "variants": [
          "Med eller uden løg og i forskellige tykkelser."
        ],
        "serving": [
          "Servér lun i stykker eller som tapas."
        ],
        "commonMistakes": [
          "Undgå høj varme, der brænder ydersiden, før midten er færdig."
        ]
      }
    },
    "fi": {
      "summary": "Paksu espanjalainen munakas, jossa on perunaa ja mahdollisesti sipulia.",
      "body": {
        "overview": "Perunaviipaleet pehmennetään öljyssä ja sekoitetaan kananmuniin ennen munakkaan paistamista.",
        "history": "Perunamunakas on espanjalainen arkiklassikko. Sipulin käytöstä kiistellään tunnetusti.",
        "flavor": "Mieto, mehukas ja täyteläinen.",
        "technique": "Paista perunat rauhallisesti ennen kananmuniin sekoittamista.",
        "essentials": [
          "600 g perunoita",
          "6 kananmunaa",
          "1 sipuli, valinnainen"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min",
          "ingredients": [
            "600 g perunoita",
            "6 kananmunaa",
            "1 sipuli, valinnainen",
            "oliiviöljyä",
            "suolaa"
          ],
          "steps": [
            "Kuori perunat ja leikkaa ohuiksi viipaleiksi.",
            "Paista perunat ja mahdollinen sipuli varovasti öljyssä pehmeiksi ja valuta.",
            "Sekoita vatkattuihin kananmuniin ja suolaan.",
            "Paista pannulla miedohkolla lämmöllä, käännä lautasen avulla ja paista, kunnes munaseos on hyytynyt."
          ]
        },
        "variants": [
          "Sipulilla tai ilman, eri paksuisina."
        ],
        "serving": [
          "Tarjoa haaleana paloina tai tapaksena."
        ],
        "commonMistakes": [
          "Vältä kovaa lämpöä, joka polttaa pinnan ennen keskustan kypsymistä."
        ]
      }
    },
    "is": {
      "summary": "Þykk spænsk eggjakaka með kartöflum og ef til vill lauk.",
      "body": {
        "overview": "Kartöflusneiðar eru mýktar í olíu og blandað saman við egg áður en eggjakakan er steikt.",
        "history": "Kartöflueggjakakan er klassískur spænskur hversdagsréttur. Notkun lauks er þekkt ágreiningsefni.",
        "flavor": "Milt, safaríkt og bragðmikið.",
        "technique": "Steikið kartöflurnar rólega áður en þeim er blandað saman við egg.",
        "essentials": [
          "600 g kartöflur",
          "6 egg",
          "1 laukur, valfrjálst"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín.",
          "ingredients": [
            "600 g kartöflur",
            "6 egg",
            "1 laukur, valfrjálst",
            "ólífuolía",
            "salt"
          ],
          "steps": [
            "Afhýðið kartöflurnar og skerið í þunnar sneiðar.",
            "Steikið kartöflurnar og lauk ef hann er notaður varlega í olíu þar til mjúkt og látið renna af.",
            "Blandið saman við hrærð egg og salt.",
            "Steikið á pönnu við miðlungslágan hita, snúið með hjálp disks og steikið þar til eggin hafa stífnað."
          ]
        },
        "variants": [
          "Með eða án lauks og í mismunandi þykktum."
        ],
        "serving": [
          "Berið fram volgt í bitum eða sem tapas."
        ],
        "commonMistakes": [
          "Forðist mikinn hita sem brennir yfirborðið áður en miðjan er tilbúin."
        ]
      }
    }
  },
  "gazpacho": {
    "nn": {
      "summary": "Kald spansk grønsakssuppe med tomat, agurk og paprika.",
      "body": {
        "overview": "Rå grønsaker blir miksa med olje, eddik og eventuelt brød.",
        "history": "Gazpacho er særleg knytt til kjøkkenet i Andalucía og blir gjerne servert i varmt vêr.",
        "flavor": "Frisk, syrleg og fruktig.",
        "technique": "Bruk modne tomatar og avkjøl suppa før servering.",
        "essentials": [
          "800 g modne tomatar",
          "1 agurk",
          "1 grøn paprika"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 20 min + kjøling",
          "ingredients": [
            "800 g modne tomatar",
            "1 agurk",
            "1 grøn paprika",
            "1 kvitlauksfedd",
            "40 g brød, valfritt",
            "3 ss olivenolje",
            "1–2 ss vineddik",
            "salt",
            "kaldt vatn etter behov"
          ],
          "steps": [
            "Vask og skjer grønsakene.",
            "Bløytlegg brødet dersom det blir brukt.",
            "Miks grønsaker, brød, olje og eddik til glatt suppe.",
            "Smak til, juster konsistensen med vatn og avkjøl."
          ]
        },
        "variants": [
          "Salmorejo er ei nærståande, tjukkare tomatsuppe."
        ],
        "serving": [
          "Server kald med finhakka grønsaker."
        ],
        "commonMistakes": [
          "Ikkje bruk umodne tomatar dersom du ønskjer moden tomatsmak."
        ]
      }
    },
    "sv": {
      "summary": "Kall spansk grönsakssoppa med tomat, gurka och paprika.",
      "body": {
        "overview": "Råa grönsaker mixas med olja, vinäger och eventuellt bröd.",
        "history": "Gazpacho förknippas särskilt med Andalusiens kök och serveras gärna i varmt väder.",
        "flavor": "Frisk, syrlig och fruktig.",
        "technique": "Använd mogna tomater och kyl soppan före servering.",
        "essentials": [
          "800 g mogna tomater",
          "1 gurka",
          "1 grön paprika"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 20 min + kylning",
          "ingredients": [
            "800 g mogna tomater",
            "1 gurka",
            "1 grön paprika",
            "1 vitlöksklyfta",
            "40 g bröd, valfritt",
            "3 msk olivolja",
            "1–2 msk vinäger",
            "salt",
            "kallt vatten efter behov"
          ],
          "steps": [
            "Skölj och skär grönsakerna.",
            "Blötlägg brödet om det används.",
            "Mixa grönsaker, bröd, olja och vinäger till en slät soppa.",
            "Smaka av, justera konsistensen med vatten och kyl."
          ]
        },
        "variants": [
          "Salmorejo är en besläktad, tjockare tomatsoppa."
        ],
        "serving": [
          "Servera kall med finhackade grönsaker."
        ],
        "commonMistakes": [
          "Använd inte omogna tomater om du vill ha mogen tomatsmak."
        ]
      }
    },
    "da": {
      "summary": "Kold spansk grøntsagssuppe med tomat, agurk og peberfrugt.",
      "body": {
        "overview": "Rå grøntsager blendes med olie, eddike og eventuelt brød.",
        "history": "Gazpacho forbindes især med Andalusiens køkken og serveres gerne i varmt vejr.",
        "flavor": "Frisk, syrlig og frugtig.",
        "technique": "Brug modne tomater, og afkøl suppen før servering.",
        "essentials": [
          "800 g modne tomater",
          "1 agurk",
          "1 grøn peberfrugt"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 20 min + køling",
          "ingredients": [
            "800 g modne tomater",
            "1 agurk",
            "1 grøn peberfrugt",
            "1 fed hvidløg",
            "40 g brød, valgfrit",
            "3 spsk olivenolie",
            "1–2 spsk vineddike",
            "salt",
            "koldt vand efter behov"
          ],
          "steps": [
            "Vask og skær grøntsagerne.",
            "Læg brødet i blød, hvis det bruges.",
            "Blend grøntsager, brød, olie og eddike til en glat suppe.",
            "Smag til, justér konsistensen med vand, og afkøl."
          ]
        },
        "variants": [
          "Salmorejo er en beslægtet, tykkere tomatsuppe."
        ],
        "serving": [
          "Servér kold med finthakkede grøntsager."
        ],
        "commonMistakes": [
          "Brug ikke umodne tomater, hvis du ønsker moden tomatsmag."
        ]
      }
    },
    "fi": {
      "summary": "Kylmä espanjalainen kasviskeitto, jossa on tomaattia, kurkkua ja paprikaa.",
      "body": {
        "overview": "Raa'at kasvikset soseutetaan öljyn, etikan ja mahdollisesti leivän kanssa.",
        "history": "Gazpacho yhdistetään erityisesti Andalusian keittiöön, ja sitä tarjotaan mielellään lämpimällä säällä.",
        "flavor": "Raikas, hapan ja hedelmäinen.",
        "technique": "Käytä kypsiä tomaatteja ja jäähdytä keitto ennen tarjoilua.",
        "essentials": [
          "800 g kypsiä tomaatteja",
          "1 kurkku",
          "1 vihreä paprika"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 20 min + jäähdytys",
          "ingredients": [
            "800 g kypsiä tomaatteja",
            "1 kurkku",
            "1 vihreä paprika",
            "1 valkosipulinkynsi",
            "40 g leipää, valinnainen",
            "3 rkl oliiviöljyä",
            "1–2 rkl viinietikkaa",
            "suolaa",
            "kylmää vettä tarpeen mukaan"
          ],
          "steps": [
            "Pese ja paloittele kasvikset.",
            "Liota leipä, jos käytät sitä.",
            "Soseuta kasvikset, leipä, öljy ja etikka tasaiseksi keitoksi.",
            "Mausta, säädä koostumus vedellä ja jäähdytä."
          ]
        },
        "variants": [
          "Salmorejo on samankaltainen, paksumpi tomaattikeitto."
        ],
        "serving": [
          "Tarjoa kylmänä hienonnettujen kasvisten kanssa."
        ],
        "commonMistakes": [
          "Älä käytä raakoja tomaatteja, jos haluat kypsän tomaatin maun."
        ]
      }
    },
    "is": {
      "summary": "Köld spænsk grænmetissúpa með tómötum, agúrku og papriku.",
      "body": {
        "overview": "Hrátt grænmeti er maukað með olíu, ediki og ef til vill brauði.",
        "history": "Gazpacho tengist einkum matargerð Andalúsíu og er gjarnan borið fram í heitu veðri.",
        "flavor": "Ferskt, súrt og ávaxtakennt.",
        "technique": "Notið þroskaða tómata og kælið súpuna fyrir framreiðslu.",
        "essentials": [
          "800 g þroskaðir tómatar",
          "1 agúrka",
          "1 græn paprika"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 20 mín. + kæling",
          "ingredients": [
            "800 g þroskaðir tómatar",
            "1 agúrka",
            "1 græn paprika",
            "1 hvítlauksrif",
            "40 g brauð, valfrjálst",
            "3 msk ólífuolía",
            "1–2 msk vínedik",
            "salt",
            "kalt vatn eftir þörfum"
          ],
          "steps": [
            "Þvoið og skerið grænmetið.",
            "Leggið brauðið í bleyti ef það er notað.",
            "Maukið grænmeti, brauð, olíu og edik í slétta súpu.",
            "Smakkið til, stillið þykktina með vatni og kælið."
          ]
        },
        "variants": [
          "Salmorejo er skyld, þykkari tómatsúpa."
        ],
        "serving": [
          "Berið fram kalt með fínsöxuðu grænmeti."
        ],
        "commonMistakes": [
          "Notið ekki óþroskaða tómata ef óskað er eftir bragði þroskaðra tómata."
        ]
      }
    }
  },
  "gambas-al-ajillo": {
    "nn": {
      "summary": "Reker steikte i olivenolje med kvitlauk og chili.",
      "body": {
        "overview": "Rekene blir laga raskt i aromatisk olje og serverte varme.",
        "history": "Gambas al ajillo inngår i den spanske tapastradisjonen, mellom anna i Madrid.",
        "flavor": "Søtleg sjømat, kvitlauk og mild chilivarme.",
        "technique": "Varm oljen varsamt med kvitlauk før rekene blir tilsette.",
        "essentials": [
          "400 g rå, reinsa reker",
          "5 kvitlauksfedd",
          "60 ml olivenolje"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 15 min",
          "ingredients": [
            "400 g rå, reinsa reker",
            "5 kvitlauksfedd",
            "60 ml olivenolje",
            "tørka chili",
            "salt",
            "persille"
          ],
          "steps": [
            "Tørk rekene og skjer kvitlauken i skiver.",
            "Varm olje med kvitlauk og chili utan at kvitlauken brenn.",
            "Tilset rekene og steik til gjennomsteikte.",
            "Smak til med salt og persille."
          ]
        },
        "variants": [
          "Styrken kan justerast med ulike mengder chili."
        ],
        "serving": [
          "Server med brød til oljen."
        ],
        "commonMistakes": [
          "Ikkje lat rekene steike så lenge at dei blir seige."
        ]
      }
    },
    "sv": {
      "summary": "Räkor stekta i olivolja med vitlök och chili.",
      "body": {
        "overview": "Räkorna tillagas snabbt i aromatisk olja och serveras varma.",
        "history": "Gambas al ajillo ingår i den spanska tapastraditionen, bland annat i Madrid.",
        "flavor": "Sötaktiga skaldjur, vitlök och mild chilihetta.",
        "technique": "Värm oljan försiktigt med vitlök innan räkorna tillsätts.",
        "essentials": [
          "400 g råa, skalade räkor",
          "5 vitlöksklyftor",
          "60 ml olivolja"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 15 min",
          "ingredients": [
            "400 g råa, skalade räkor",
            "5 vitlöksklyftor",
            "60 ml olivolja",
            "torkad chili",
            "salt",
            "persilja"
          ],
          "steps": [
            "Torka räkorna och skiva vitlöken.",
            "Värm olja med vitlök och chili utan att vitlöken bränns.",
            "Tillsätt räkorna och stek tills de är genomstekta.",
            "Smaka av med salt och persilja."
          ]
        },
        "variants": [
          "Styrkan kan justeras med olika mängder chili."
        ],
        "serving": [
          "Servera med bröd till oljan."
        ],
        "commonMistakes": [
          "Stek inte räkorna så länge att de blir sega."
        ]
      }
    },
    "da": {
      "summary": "Rejer stegt i olivenolie med hvidløg og chili.",
      "body": {
        "overview": "Rejerne tilberedes hurtigt i aromatisk olie og serveres varme.",
        "history": "Gambas al ajillo indgår i den spanske tapastradition, blandt andet i Madrid.",
        "flavor": "Sødlige skaldyr, hvidløg og mild chilivarme.",
        "technique": "Varm olien forsigtigt med hvidløg, før rejerne tilsættes.",
        "essentials": [
          "400 g rå, rensede rejer",
          "5 fed hvidløg",
          "60 ml olivenolie"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 15 min",
          "ingredients": [
            "400 g rå, rensede rejer",
            "5 fed hvidløg",
            "60 ml olivenolie",
            "tørret chili",
            "salt",
            "persille"
          ],
          "steps": [
            "Tør rejerne, og skær hvidløget i skiver.",
            "Varm olie med hvidløg og chili, uden at hvidløget brænder på.",
            "Tilsæt rejerne, og steg, til de er gennemtilberedte.",
            "Smag til med salt og persille."
          ]
        },
        "variants": [
          "Styrken kan justeres med forskellige mængder chili."
        ],
        "serving": [
          "Servér med brød til olien."
        ],
        "commonMistakes": [
          "Lad ikke rejerne stege så længe, at de bliver seje."
        ]
      }
    },
    "fi": {
      "summary": "Oliiviöljyssä paistettuja katkarapuja valkosipulin ja chilin kanssa.",
      "body": {
        "overview": "Katkaravut kypsennetään nopeasti aromaattisessa öljyssä ja tarjotaan lämpiminä.",
        "history": "Gambas al ajillo kuuluu espanjalaiseen tapasperinteeseen muun muassa Madridissa.",
        "flavor": "Makeahkot merenelävät, valkosipuli ja chilin mieto tulisuus.",
        "technique": "Kuumenna öljy varovasti valkosipulin kanssa ennen katkarapujen lisäämistä.",
        "essentials": [
          "400 g raakoja, puhdistettuja katkarapuja",
          "5 valkosipulinkynttä",
          "60 ml oliiviöljyä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 15 min",
          "ingredients": [
            "400 g raakoja, puhdistettuja katkarapuja",
            "5 valkosipulinkynttä",
            "60 ml oliiviöljyä",
            "kuivattua chiliä",
            "suolaa",
            "persiljaa"
          ],
          "steps": [
            "Kuivaa katkaravut ja viipaloi valkosipuli.",
            "Kuumenna öljy, valkosipuli ja chili polttamatta valkosipulia.",
            "Lisää katkaravut ja paista läpikypsiksi.",
            "Mausta suolalla ja persiljalla."
          ]
        },
        "variants": [
          "Tulisuutta voi säätää chilin määrällä."
        ],
        "serving": [
          "Tarjoa leivän kanssa, jota voi kastaa öljyyn."
        ],
        "commonMistakes": [
          "Älä paista katkarapuja niin pitkään, että niistä tulee sitkeitä."
        ]
      }
    },
    "is": {
      "summary": "Rækjur steiktar í ólífuolíu með hvítlauk og chili.",
      "body": {
        "overview": "Rækjurnar eru eldaðar hratt í ilmandi olíu og bornar fram heitar.",
        "history": "Gambas al ajillo tilheyrir spænskri tapashefð, meðal annars í Madríd.",
        "flavor": "Sætlegt sjávarfang, hvítlaukur og mild chili-heita.",
        "technique": "Hitið olíuna varlega með hvítlauk áður en rækjunum er bætt við.",
        "essentials": [
          "400 g hráar, hreinsaðar rækjur",
          "5 hvítlauksrif",
          "60 ml ólífuolía"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 15 mín.",
          "ingredients": [
            "400 g hráar, hreinsaðar rækjur",
            "5 hvítlauksrif",
            "60 ml ólífuolía",
            "þurrkað chili",
            "salt",
            "steinselja"
          ],
          "steps": [
            "Þerrið rækjurnar og skerið hvítlaukinn í sneiðar.",
            "Hitið olíu með hvítlauk og chili án þess að hvítlaukurinn brenni.",
            "Bætið rækjunum við og steikið þar til þær eru gegnsteiktar.",
            "Smakkið til með salti og steinselju."
          ]
        },
        "variants": [
          "Styrkleika má stilla með mismunandi magni af chili."
        ],
        "serving": [
          "Berið fram með brauði til að dýfa í olíuna."
        ],
        "commonMistakes": [
          "Steikið rækjurnar ekki svo lengi að þær verði seigar."
        ]
      }
    }
  },
  "croquetas": {
    "nn": {
      "summary": "Panerte krokettar med kremete béchamelfyll, ofte med skinke.",
      "body": {
        "overview": "Ein fast, avkjølt béchamelmasse blir forma, panert og fritert.",
        "history": "Croquetas er ein populær spansk tapasrett. Skinke er eit klassisk fyll.",
        "flavor": "Sprø utside og mjuk, kremete kjerne.",
        "technique": "Avkjøl fyllet grundig før forming og panering.",
        "essentials": [
          "60 g smør",
          "75 g kveitemjøl",
          "500 ml mjølk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 60 min + kjøling",
          "ingredients": [
            "60 g smør",
            "75 g kveitemjøl",
            "500 ml mjølk",
            "100 g finhakka skinke",
            "2 egg",
            "brødsmular",
            "olje"
          ],
          "steps": [
            "Smelt smør, rør inn mjøl og spe gradvis med mjølk.",
            "Kok til ein tjukk masse, vend inn skinka og smak til.",
            "Fordel i ei form og avkjøl raskt før fleire timars kjøling.",
            "Form krokettar, vend i mjøl, egg og brødsmular.",
            "Friter i små omgangar ved 175 °C til gylne og gjennomvarme."
          ]
        },
        "variants": [
          "Fyll med sopp, ost eller torsk er òg utbreidd."
        ],
        "serving": [
          "Server varmt som tapas."
        ],
        "commonMistakes": [
          "Ikkje form krokettane medan fyllet er varmt og laust."
        ]
      }
    },
    "sv": {
      "summary": "Panerade kroketter med krämig béchamelfyllning, ofta med skinka.",
      "body": {
        "overview": "En fast, avsvalnad béchamelmassa formas, paneras och friteras.",
        "history": "Croquetas är en populär spansk tapasrätt. Skinka är en klassisk fyllning.",
        "flavor": "Krispig utsida och mjuk, krämig kärna.",
        "technique": "Kyl fyllningen ordentligt före formning och panering.",
        "essentials": [
          "60 g smör",
          "75 g vetemjöl",
          "500 ml mjölk"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 60 min + kylning",
          "ingredients": [
            "60 g smör",
            "75 g vetemjöl",
            "500 ml mjölk",
            "100 g finhackad skinka",
            "2 ägg",
            "brödsmulor",
            "olja"
          ],
          "steps": [
            "Smält smör, rör ner mjöl och späd gradvis med mjölk.",
            "Koka till en tjock massa, vänd ner skinkan och smaka av.",
            "Fördela i en form och kyl snabbt före flera timmars kylning.",
            "Forma kroketter, vänd i mjöl, ägg och brödsmulor.",
            "Fritera i små omgångar vid 175 °C tills de är gyllene och genomvarma."
          ]
        },
        "variants": [
          "Fyllning med svamp, ost eller torsk är också vanlig."
        ],
        "serving": [
          "Servera varmt som tapas."
        ],
        "commonMistakes": [
          "Forma inte kroketterna medan fyllningen är varm och lös."
        ]
      }
    },
    "da": {
      "summary": "Panerede kroketter med cremet béchamelfyld, ofte med skinke.",
      "body": {
        "overview": "En fast, afkølet béchamelmasse formes, paneres og friteres.",
        "history": "Croquetas er en populær spansk tapasret. Skinke er et klassisk fyld.",
        "flavor": "Sprød yderside og blød, cremet kerne.",
        "technique": "Afkøl fyldet grundigt før formning og panering.",
        "essentials": [
          "60 g smør",
          "75 g hvedemel",
          "500 ml mælk"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 60 min + køling",
          "ingredients": [
            "60 g smør",
            "75 g hvedemel",
            "500 ml mælk",
            "100 g finthakket skinke",
            "2 æg",
            "brødkrummer",
            "olie"
          ],
          "steps": [
            "Smelt smør, rør mel i, og spæd gradvist med mælk.",
            "Kog til en tyk masse, vend skinken i, og smag til.",
            "Fordel i et fad, og afkøl hurtigt før flere timers køling.",
            "Form kroketter, og vend dem i mel, æg og brødkrummer.",
            "Fritér i små omgange ved 175 °C, til de er gyldne og gennemvarme."
          ]
        },
        "variants": [
          "Fyld med svampe, ost eller torsk er også udbredt."
        ],
        "serving": [
          "Servér varmt som tapas."
        ],
        "commonMistakes": [
          "Form ikke kroketterne, mens fyldet er varmt og løst."
        ]
      }
    },
    "fi": {
      "summary": "Paneroituja kroketteja, joissa on kermainen béchameltäyte, usein kinkkua.",
      "body": {
        "overview": "Kiinteä, jäähdytetty béchamelmassa muotoillaan, paneroidaan ja uppopaistetaan.",
        "history": "Croquetas on suosittu espanjalainen tapasruoka. Kinkku on klassinen täyte.",
        "flavor": "Rapea pinta ja pehmeä, kermainen sisus.",
        "technique": "Jäähdytä täyte huolellisesti ennen muotoilua ja panerointia.",
        "essentials": [
          "60 g voita",
          "75 g vehnäjauhoja",
          "500 ml maitoa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 60 min + jäähdytys",
          "ingredients": [
            "60 g voita",
            "75 g vehnäjauhoja",
            "500 ml maitoa",
            "100 g hienonnettua kinkkua",
            "2 kananmunaa",
            "korppujauhoja",
            "öljyä"
          ],
          "steps": [
            "Sulata voi, sekoita jauhot joukkoon ja lisää maito vähitellen.",
            "Keitä paksuksi massaksi, kääntele kinkku joukkoon ja mausta.",
            "Levitä vuokaan ja jäähdytä nopeasti ennen usean tunnin kylmäsäilytystä.",
            "Muotoile kroketit, kääntele jauhoissa, kananmunassa ja korppujauhoissa.",
            "Uppopaista pienissä erissä 175 °C:ssa kullanruskeiksi ja kauttaaltaan kuumiksi."
          ]
        },
        "variants": [
          "Myös sieni-, juusto- ja turskatäytteet ovat yleisiä."
        ],
        "serving": [
          "Tarjoa lämpimänä tapaksena."
        ],
        "commonMistakes": [
          "Älä muotoile kroketteja täytteen ollessa lämmintä ja löysää."
        ]
      }
    },
    "is": {
      "summary": "Brauðaðar krókettur með rjómakenndri béchamel-fyllingu, oft með skinku.",
      "body": {
        "overview": "Stíf, kæld béchamel-blanda er mótuð, brauðuð og djúpsteikt.",
        "history": "Croquetas er vinsæll spænskur tapasréttur. Skinka er klassísk fylling.",
        "flavor": "Stökkt ytra byrði og mjúkur, rjómakenndur kjarni.",
        "technique": "Kælið fyllinguna vel áður en hún er mótuð og hjúpuð.",
        "essentials": [
          "60 g smjör",
          "75 g hveiti",
          "500 ml mjólk"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 60 mín. + kæling",
          "ingredients": [
            "60 g smjör",
            "75 g hveiti",
            "500 ml mjólk",
            "100 g fínsöxuð skinka",
            "2 egg",
            "brauðmylsna",
            "olía"
          ],
          "steps": [
            "Bræðið smjör, hrærið hveiti saman við og bætið mjólkinni smám saman út í.",
            "Sjóðið í þykka blöndu, blandið skinkunni saman við og smakkið til.",
            "Dreifið í mót og kælið hratt áður en blandan er kæld í nokkrar klukkustundir.",
            "Mótið krókettur og veltið upp úr hveiti, eggi og brauðmylsnu.",
            "Djúpsteikið í litlum skömmtum við 175 °C þar til þær eru gullnar og heitar í gegn."
          ]
        },
        "variants": [
          "Fyllingar með sveppum, osti eða þorski eru einnig algengar."
        ],
        "serving": [
          "Berið fram heitt sem tapas."
        ],
        "commonMistakes": [
          "Mótið ekki króketturnar á meðan fyllingin er heit og laus."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
