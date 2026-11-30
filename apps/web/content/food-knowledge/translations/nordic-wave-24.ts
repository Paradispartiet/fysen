import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave24 = {
  "couscous": {
    "nn": {
      "summary": "Små gryn av durumkveite, ofte serverte med grønsaker og kjøt eller belgfrukter.",
      "body": {
        "overview": "Tradisjonelt blir gryna dampa over ei gryte. Snøggcouscous kan trekkjast i varm væske.",
        "history": "Kunnskap og praksis knytt til couscous blei innskriven på UNESCO-lista over immateriell kulturarv i 2020 etter ein felles nominasjon frå Algerie, Mauritania, Marokko og Tunisia.",
        "flavor": "Lette gryn med fyldig kraft og mildt krydra grønsaker.",
        "technique": "Skil gryna varsamt med ein gaffel og tilpass væska til produktet.",
        "essentials": [
          "300 g snøggcouscous",
          "2 gulrøter",
          "1 squash"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min",
          "ingredients": [
            "300 g snøggcouscous",
            "2 gulrøter",
            "1 squash",
            "1 lauk",
            "400 g kokte kikerter",
            "400 g tomatar",
            "500 ml grønsakskraft",
            "spisskummen",
            "olivenolje"
          ],
          "steps": [
            "Fres lauk og krydder i olje.",
            "Tilset tomat, kraft og gulrot og lat småkoke.",
            "Tilset squash og kikerter og kok til møre.",
            "Lag couscous separat etter rettleiinga på pakken og server med grønsaker og kraft."
          ]
        },
        "variants": [
          "Variant med lam, kylling eller fisk. I Marokko er couscous med sju grønsaker velkjend."
        ],
        "serving": [
          "Server gryna på eit fat med grønsakene over."
        ],
        "commonMistakes": [
          "Ikkje bruk for mykje væske i snøggcouscous."
        ]
      }
    },
    "sv": {
      "summary": "Små gryn av durumvete, ofta serverade med grönsaker och kött eller baljväxter.",
      "body": {
        "overview": "Traditionellt ångas grynen över en gryta. Snabbcouscous kan tillagas i varm vätska.",
        "history": "Kunskap och praxis kring couscous skrevs in på Unescos lista över immateriella kulturarv 2020 efter en gemensam nominering från Algeriet, Mauretanien, Marocko och Tunisien.",
        "flavor": "Lätta gryn med fyllig buljong och milt kryddade grönsaker.",
        "technique": "Separera grynen försiktigt med en gaffel och anpassa vätskan till produkten.",
        "essentials": [
          "300 g snabbcouscous",
          "2 morötter",
          "1 zucchini"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min",
          "ingredients": [
            "300 g snabbcouscous",
            "2 morötter",
            "1 zucchini",
            "1 lök",
            "400 g kokta kikärter",
            "400 g tomater",
            "500 ml grönsaksbuljong",
            "spiskummin",
            "olivolja"
          ],
          "steps": [
            "Fräs lök och kryddor i olja.",
            "Tillsätt tomat, buljong och morot och låt sjuda.",
            "Tillsätt zucchini och kikärter och koka tills de är mjuka.",
            "Tillaga couscous separat enligt förpackningen och servera med grönsaker och buljong."
          ]
        },
        "variants": [
          "Varianter med lamm, kyckling eller fisk. I Marocko är couscous med sju grönsaker välkänd."
        ],
        "serving": [
          "Servera grynen på ett fat med grönsakerna ovanpå."
        ],
        "commonMistakes": [
          "Använd inte för mycket vätska till snabbcouscous."
        ]
      }
    },
    "da": {
      "summary": "Små gryn af durumhvede, ofte serveret med grøntsager og kød eller bælgfrugter.",
      "body": {
        "overview": "Traditionelt dampes grynene over en gryde. Hurtigcouscous kan trække i varm væske.",
        "history": "Viden og praksis knyttet til couscous blev optaget på UNESCOs liste over immateriel kulturarv i 2020 efter en fælles nominering fra Algeriet, Mauretanien, Marokko og Tunesien.",
        "flavor": "Lette gryn med fyldig fond og mildt krydrede grøntsager.",
        "technique": "Skil forsigtigt grynene med en gaffel, og tilpas væsken til produktet.",
        "essentials": [
          "300 g hurtigcouscous",
          "2 gulerødder",
          "1 squash"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min",
          "ingredients": [
            "300 g hurtigcouscous",
            "2 gulerødder",
            "1 squash",
            "1 løg",
            "400 g kogte kikærter",
            "400 g tomater",
            "500 ml grøntsagsfond",
            "spidskommen",
            "olivenolie"
          ],
          "steps": [
            "Svits løg og krydderier i olie.",
            "Tilsæt tomat, fond og gulerod, og lad simre.",
            "Tilsæt squash og kikærter, og kog, til de er møre.",
            "Tilbered couscous separat efter pakkens anvisning, og servér med grøntsager og fond."
          ]
        },
        "variants": [
          "Varianter med lam, kylling eller fisk. I Marokko er couscous med syv grøntsager velkendt."
        ],
        "serving": [
          "Servér grynene på et fad med grøntsagerne ovenpå."
        ],
        "commonMistakes": [
          "Brug ikke for meget væske til hurtigcouscous."
        ]
      }
    },
    "fi": {
      "summary": "Durumvehnästä valmistettuja pieniä jyviä, joita tarjotaan usein kasvisten ja lihan tai palkokasvien kanssa.",
      "body": {
        "overview": "Perinteisesti jyvät höyrytetään padan päällä. Pikakuskus voidaan kypsentää kuumassa nesteessä.",
        "history": "Kuskukseen liittyvä osaaminen ja käytännöt merkittiin Unescon aineettoman kulttuuriperinnön luetteloon vuonna 2020 Algerian, Mauritanian, Marokon ja Tunisian yhteisestä ehdotuksesta.",
        "flavor": "Keveitä jyviä, täyteläistä lientä ja miedosti maustettuja kasviksia.",
        "technique": "Irrottele jyvät varovasti haarukalla ja sovita nestemäärä tuotteeseen.",
        "essentials": [
          "300 g pikakuskusia",
          "2 porkkanaa",
          "1 kesäkurpitsa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min",
          "ingredients": [
            "300 g pikakuskusia",
            "2 porkkanaa",
            "1 kesäkurpitsa",
            "1 sipuli",
            "400 g keitettyjä kikherneitä",
            "400 g tomaatteja",
            "500 ml kasvislientä",
            "juustokuminaa",
            "oliiviöljyä"
          ],
          "steps": [
            "Kuullota sipuli ja mausteet öljyssä.",
            "Lisää tomaatti, liemi ja porkkana ja hauduta.",
            "Lisää kesäkurpitsa ja kikherneet ja keitä pehmeiksi.",
            "Valmista kuskus erikseen pakkauksen ohjeen mukaan ja tarjoa kasvisten ja liemen kanssa."
          ]
        },
        "variants": [
          "Muunnelmia lampaanlihalla, kanalla tai kalalla. Marokossa tunnetaan seitsemän kasviksen kuskus."
        ],
        "serving": [
          "Tarjoa kuskus vadilla kasvisten alla."
        ],
        "commonMistakes": [
          "Älä käytä pikakuskusiin liikaa nestettä."
        ]
      }
    },
    "is": {
      "summary": "Lítil durumhveitikorn, oft borin fram með grænmeti og kjöti eða belgjurtum.",
      "body": {
        "overview": "Hefðbundið eru kornin gufusoðin yfir potti. Hraðkúskús má láta liggja í heitum vökva.",
        "history": "Þekking og venjur tengdar kúskús voru skráðar á lista UNESCO yfir óáþreifanlegan menningararf árið 2020 eftir sameiginlega tilnefningu Alsír, Máritaníu, Marokkó og Túnis.",
        "flavor": "Létt korn með bragðmiklu soði og mildilega krydduðu grænmeti.",
        "technique": "Losið kornin varlega í sundur með gaffli og aðlagið vökvann að vörunni.",
        "essentials": [
          "300 g hraðkúskús",
          "2 gulrætur",
          "1 kúrbítur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín.",
          "ingredients": [
            "300 g hraðkúskús",
            "2 gulrætur",
            "1 kúrbítur",
            "1 laukur",
            "400 g soðnar kjúklingabaunir",
            "400 g tómatar",
            "500 ml grænmetissoð",
            "kúmen (cumin)",
            "ólífuolía"
          ],
          "steps": [
            "Steikið lauk og krydd í olíu.",
            "Bætið tómötum, soði og gulrótum við og látið malla.",
            "Bætið kúrbít og kjúklingabaunum við og sjóðið þar til mjúkt.",
            "Eldið kúskús sér samkvæmt leiðbeiningum á pakkanum og berið fram með grænmeti og soði."
          ]
        },
        "variants": [
          "Afbrigði með lambakjöti, kjúklingi eða fiski. Í Marokkó er kúskús með sjö grænmetistegundum vel þekkt."
        ],
        "serving": [
          "Berið kornin fram á fati með grænmetinu ofan á."
        ],
        "commonMistakes": [
          "Notið ekki of mikinn vökva í hraðkúskús."
        ]
      }
    }
  },
  "harira": {
    "nn": {
      "summary": "Marokkansk suppe med tomat, linser, kikerter og urter.",
      "body": {
        "overview": "Belgfrukter blir kokte i aromatisk tomatkraft, gjerne jamna med mjøl.",
        "history": "Harira er særleg kjend som suppe når fasta blir broten under ramadan, men blir òg eten resten av året.",
        "flavor": "Fyldig, syrleg og urteprega.",
        "technique": "Lat linsene bli møre før eventuell mjøljamning blir tilsett.",
        "essentials": [
          "400 g tomatar",
          "150 g tørre linser",
          "400 g kokte kikerter"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 60 min",
          "ingredients": [
            "400 g tomatar",
            "150 g tørre linser",
            "400 g kokte kikerter",
            "1 lauk",
            "2 selleristilkar",
            "1,2 l kraft",
            "ingefær",
            "koriander",
            "persille",
            "2 ss mjøl"
          ],
          "steps": [
            "Fres hakka lauk, selleri og ingefær.",
            "Tilset tomatar, kraft og linser og kok til linsene er møre.",
            "Tilset kikerter og hakka urter.",
            "Visp mjøl ut i kaldt vatn, tilset gradvis og lat suppa småkoke."
          ]
        },
        "variants": [
          "Nokre variantar inneheld kjøt, ris eller vermicelli."
        ],
        "serving": [
          "Server med sitron og brød, gjerne dadlar attåt."
        ],
        "commonMistakes": [
          "Ikkje tilset tørt mjøl direkte i varm suppe."
        ]
      }
    },
    "sv": {
      "summary": "Marockansk soppa med tomat, linser, kikärter och örter.",
      "body": {
        "overview": "Baljväxter kokas i aromatisk tomatbuljong, gärna redd med mjöl.",
        "history": "Harira är särskilt känd som soppa när fastan bryts under ramadan, men äts också under resten av året.",
        "flavor": "Fyllig, syrlig och örtig.",
        "technique": "Låt linserna bli mjuka innan eventuell mjölredning tillsätts.",
        "essentials": [
          "400 g tomater",
          "150 g torra linser",
          "400 g kokta kikärter"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 60 min",
          "ingredients": [
            "400 g tomater",
            "150 g torra linser",
            "400 g kokta kikärter",
            "1 lök",
            "2 selleristjälkar",
            "1,2 l buljong",
            "ingefära",
            "koriander",
            "persilja",
            "2 msk mjöl"
          ],
          "steps": [
            "Fräs hackad lök, selleri och ingefära.",
            "Tillsätt tomater, buljong och linser och koka tills linserna är mjuka.",
            "Tillsätt kikärter och hackade örter.",
            "Vispa ut mjölet i kallt vatten, tillsätt gradvis och låt soppan sjuda."
          ]
        },
        "variants": [
          "Vissa varianter innehåller kött, ris eller vermicelli."
        ],
        "serving": [
          "Servera med citron och bröd, gärna dadlar vid sidan om."
        ],
        "commonMistakes": [
          "Tillsätt inte torrt mjöl direkt i varm soppa."
        ]
      }
    },
    "da": {
      "summary": "Marokkansk suppe med tomat, linser, kikærter og urter.",
      "body": {
        "overview": "Bælgfrugterne koges i aromatisk tomatfond, gerne jævnet med mel.",
        "history": "Harira er især kendt som suppe, når fasten brydes under ramadanen, men spises også resten af året.",
        "flavor": "Fyldig, syrlig og urtepræget.",
        "technique": "Lad linserne blive møre, før eventuel meljævning tilsættes.",
        "essentials": [
          "400 g tomater",
          "150 g tørre linser",
          "400 g kogte kikærter"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 60 min",
          "ingredients": [
            "400 g tomater",
            "150 g tørre linser",
            "400 g kogte kikærter",
            "1 løg",
            "2 selleristilke",
            "1,2 l fond",
            "ingefær",
            "koriander",
            "persille",
            "2 spsk mel"
          ],
          "steps": [
            "Svits hakket løg, selleri og ingefær.",
            "Tilsæt tomater, fond og linser, og kog, til linserne er møre.",
            "Tilsæt kikærter og hakkede urter.",
            "Pisk mel ud i koldt vand, tilsæt gradvist, og lad suppen simre."
          ]
        },
        "variants": [
          "Nogle varianter indeholder kød, ris eller vermicelli."
        ],
        "serving": [
          "Servér med citron og brød, gerne dadler ved siden af."
        ],
        "commonMistakes": [
          "Tilsæt ikke tørt mel direkte i varm suppe."
        ]
      }
    },
    "fi": {
      "summary": "Marokkolainen keitto, jossa on tomaattia, linssejä, kikherneitä ja yrttejä.",
      "body": {
        "overview": "Palkokasvit keitetään aromaattisessa tomaattiliemessä, joka usein suurustetaan jauhoilla.",
        "history": "Harira tunnetaan erityisesti ramadanin paaston päättävänä keittona, mutta sitä syödään muulloinkin.",
        "flavor": "Täyteläinen, hapan ja yrttinen.",
        "technique": "Kypsennä linssit pehmeiksi ennen mahdollista jauhosuurustusta.",
        "essentials": [
          "400 g tomaatteja",
          "150 g kuivattuja linssejä",
          "400 g keitettyjä kikherneitä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 60 min",
          "ingredients": [
            "400 g tomaatteja",
            "150 g kuivattuja linssejä",
            "400 g keitettyjä kikherneitä",
            "1 sipuli",
            "2 sellerinvartta",
            "1,2 l lientä",
            "inkivääriä",
            "korianteria",
            "persiljaa",
            "2 rkl jauhoja"
          ],
          "steps": [
            "Kuullota hienonnettu sipuli, selleri ja inkivääri.",
            "Lisää tomaatit, liemi ja linssit ja keitä linssit pehmeiksi.",
            "Lisää kikherneet ja hienonnetut yrtit.",
            "Vatkaa jauhot kylmään veteen, lisää vähitellen ja anna keiton hautua."
          ]
        },
        "variants": [
          "Joissakin muunnelmissa on lihaa, riisiä tai vermiselliä."
        ],
        "serving": [
          "Tarjoa sitruunan ja leivän kanssa, mielellään taateleita lisukkeena."
        ],
        "commonMistakes": [
          "Älä lisää kuivia jauhoja suoraan kuumaan keittoon."
        ]
      }
    },
    "is": {
      "summary": "Marokkósk súpa með tómötum, linsubaunum, kjúklingabaunum og kryddjurtum.",
      "body": {
        "overview": "Belgjurtir eru soðnar í ilmandi tómatsoði sem oft er þykkt með hveiti.",
        "history": "Harira er einkum þekkt sem súpa þegar fasta er rofin á ramadan, en er einnig borðuð á öðrum árstímum.",
        "flavor": "Bragðmikið, súrt og með kryddjurtabragði.",
        "technique": "Látið linsubaunirnar verða mjúkar áður en hveitijafningi er bætt við ef hann er notaður.",
        "essentials": [
          "400 g tómatar",
          "150 g þurrar linsubaunir",
          "400 g soðnar kjúklingabaunir"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 60 mín.",
          "ingredients": [
            "400 g tómatar",
            "150 g þurrar linsubaunir",
            "400 g soðnar kjúklingabaunir",
            "1 laukur",
            "2 sellerístönglar",
            "1,2 l soð",
            "engifer",
            "kóríander",
            "steinselja",
            "2 msk hveiti"
          ],
          "steps": [
            "Steikið saxaðan lauk, sellerí og engifer.",
            "Bætið tómötum, soði og linsubaunum við og sjóðið þar til linsubaunirnar eru mjúkar.",
            "Bætið kjúklingabaunum og söxuðum kryddjurtum við.",
            "Þeytið hveiti út í kalt vatn, bætið smám saman við og látið súpuna malla."
          ]
        },
        "variants": [
          "Sum afbrigði innihalda kjöt, hrísgrjón eða vermicelli-núðlur."
        ],
        "serving": [
          "Berið fram með sítrónu og brauði, gjarnan döðlum til hliðar."
        ],
        "commonMistakes": [
          "Bætið ekki þurru hveiti beint út í heita súpu."
        ]
      }
    }
  },
  "pastilla": {
    "nn": {
      "summary": "Sprø, lagdelt marokkansk pai med krydra fyll, ofte kylling og mandlar.",
      "body": {
        "overview": "Tynne deigark omsluttar eit saftig fyll. Kjøtvariantar kombinerer ofte salt og søtt.",
        "history": "Pastilla er kjend som marokkansk festmat og finst med mellom anna due, kylling og sjømat.",
        "flavor": "Sprø, aromatisk og søt-salt.",
        "technique": "Kok inn fyllet og avkjøl det før deigarka blir fylte.",
        "essentials": [
          "250 g filodeig",
          "500 g kyllinglårfilet",
          "2 lauk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 90 min",
          "ingredients": [
            "250 g filodeig",
            "500 g kyllinglårfilet",
            "2 lauk",
            "3 egg",
            "100 g mandlar",
            "kanel",
            "ingefær",
            "persille",
            "smør",
            "melis etter smak"
          ],
          "steps": [
            "Fres lauk og krydder, tilset kylling og litt vatn og trekk til gjennomsteikt.",
            "Riv kjøtet i bitar og kok inn sausen, rør inn egg til dei stivnar.",
            "Avkjøl fyllet og rist og hakk mandlane.",
            "Legg smørpensla filoark i ei form, fyll med kjøt, eggestand og mandlar og brett saman.",
            "Steik ved 190 °C til gyllen og gjennomvarm."
          ]
        },
        "variants": [
          "Sjømatpastilla har gjerne eit mindre søtleg fyll."
        ],
        "serving": [
          "Server lun, eventuelt med litt melis og kanel."
        ],
        "commonMistakes": [
          "Ikkje fyll deigen med ein rennande, varm saus."
        ]
      }
    },
    "sv": {
      "summary": "Krispig, skiktad marockansk paj med kryddig fyllning, ofta kyckling och mandel.",
      "body": {
        "overview": "Tunna degark omsluter en saftig fyllning. Köttvarianter kombinerar ofta salt och sött.",
        "history": "Pastilla är känd som marockansk festmat och finns med bland annat duva, kyckling och fisk och skaldjur.",
        "flavor": "Krispig, aromatisk och sötsalt.",
        "technique": "Koka ihop fyllningen och låt den svalna innan degarken fylls.",
        "essentials": [
          "250 g filodeg",
          "500 g kycklinglårfilé",
          "2 lökar"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 90 min",
          "ingredients": [
            "250 g filodeg",
            "500 g kycklinglårfilé",
            "2 lökar",
            "3 ägg",
            "100 g mandel",
            "kanel",
            "ingefära",
            "persilja",
            "smör",
            "florsocker efter smak"
          ],
          "steps": [
            "Fräs lök och kryddor, tillsätt kyckling och lite vatten och låt sjuda tills kycklingen är genomkokt.",
            "Dra isär köttet i bitar och reducera såsen, rör ner äggen tills de stelnar.",
            "Låt fyllningen svalna och rosta och hacka mandeln.",
            "Lägg smörpenslade filoark i en form, fyll med kött, äggblandning och mandel och vik ihop.",
            "Grädda vid 190 °C tills pajen är gyllene och genomvarm."
          ]
        },
        "variants": [
          "Pastilla med fisk och skaldjur har ofta en mindre sötaktig fyllning."
        ],
        "serving": [
          "Servera ljummen, eventuellt med lite florsocker och kanel."
        ],
        "commonMistakes": [
          "Fyll inte degen med en rinnig, varm sås."
        ]
      }
    },
    "da": {
      "summary": "Sprød, lagdelt marokkansk tærte med krydret fyld, ofte kylling og mandler.",
      "body": {
        "overview": "Tynde dejark omslutter et saftigt fyld. Kødvarianter kombinerer ofte salt og sødt.",
        "history": "Pastilla er kendt som marokkansk festmad og findes med blandt andet due, kylling og fisk og skaldyr.",
        "flavor": "Sprød, aromatisk og sød-salt.",
        "technique": "Kog fyldet ind, og afkøl det, før dejarkene fyldes.",
        "essentials": [
          "250 g filodej",
          "500 g kyllingelårfilet",
          "2 løg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 90 min",
          "ingredients": [
            "250 g filodej",
            "500 g kyllingelårfilet",
            "2 løg",
            "3 æg",
            "100 g mandler",
            "kanel",
            "ingefær",
            "persille",
            "smør",
            "flormelis efter smag"
          ],
          "steps": [
            "Svits løg og krydderier, tilsæt kylling og lidt vand, og lad simre, til kyllingen er gennemtilberedt.",
            "Riv kødet i stykker, og kog saucen ind, rør æggene i, til de har sat sig.",
            "Afkøl fyldet, og rist og hak mandlerne.",
            "Læg smørpenslede filoark i en form, fyld med kød, æggemasse og mandler, og fold sammen.",
            "Bag ved 190 °C, til tærten er gylden og gennemvarm."
          ]
        },
        "variants": [
          "Pastilla med fisk og skaldyr har gerne et mindre sødligt fyld."
        ],
        "serving": [
          "Servér lun, eventuelt med lidt flormelis og kanel."
        ],
        "commonMistakes": [
          "Fyld ikke dejen med en flydende, varm sauce."
        ]
      }
    },
    "fi": {
      "summary": "Rapea, kerroksellinen marokkolainen piirakka mausteisella täytteellä, usein kanalla ja manteleilla.",
      "body": {
        "overview": "Ohuet taikinalevyt ympäröivät mehukasta täytettä. Lihaversioissa yhdistyvät usein suolainen ja makea.",
        "history": "Pastilla tunnetaan marokkolaisena juhlaruokana, ja täytteenä voi olla muun muassa kyyhkyä, kanaa tai mereneläviä.",
        "flavor": "Rapea, aromaattinen ja makeansuolainen.",
        "technique": "Keitä täyte kokoon ja jäähdytä se ennen taikinalevyjen täyttämistä.",
        "essentials": [
          "250 g filotaikinaa",
          "500 g luutonta kanan reisilihaa",
          "2 sipulia"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 90 min",
          "ingredients": [
            "250 g filotaikinaa",
            "500 g luutonta kanan reisilihaa",
            "2 sipulia",
            "3 kananmunaa",
            "100 g manteleita",
            "kanelia",
            "inkivääriä",
            "persiljaa",
            "voita",
            "tomusokeria maun mukaan"
          ],
          "steps": [
            "Kuullota sipuli ja mausteet, lisää kana ja hieman vettä ja hauduta läpikypsäksi.",
            "Revi liha paloiksi ja keitä kastike kokoon, sekoita kananmunat joukkoon ja kypsennä, kunnes ne hyytyvät.",
            "Jäähdytä täyte ja paahda ja hienonna mantelit.",
            "Lado voilla siveltyjä filolevyjä vuokaan, täytä lihalla, munaseoksella ja manteleilla ja taita kiinni.",
            "Paista 190 °C:ssa kullanruskeaksi ja kauttaaltaan kuumaksi."
          ]
        },
        "variants": [
          "Mereneläväpastillan täyte on yleensä vähemmän makea."
        ],
        "serving": [
          "Tarjoa haaleana, halutessasi tomusokerin ja kanelin kanssa."
        ],
        "commonMistakes": [
          "Älä täytä taikinaa juoksevalla, kuumalla kastikkeella."
        ]
      }
    },
    "is": {
      "summary": "Stökk, lagskipt marokkósk baka með kryddaðri fyllingu, oft kjúklingi og möndlum.",
      "body": {
        "overview": "Þunnar deigplötur umlykja safaríka fyllingu. Kjötútgáfur sameina oft salt og sætt.",
        "history": "Pastilla er þekkt sem marokkóskur hátíðarmatur og er meðal annars fyllt með dúfu, kjúklingi eða sjávarfangi.",
        "flavor": "Stökkt, ilmandi og sætsalt.",
        "technique": "Sjóðið fyllinguna niður og kælið áður en deigplöturnar eru fylltar.",
        "essentials": [
          "250 g filódeig",
          "500 g úrbeinuð kjúklingalæri",
          "2 laukar"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 90 mín.",
          "ingredients": [
            "250 g filódeig",
            "500 g úrbeinuð kjúklingalæri",
            "2 laukar",
            "3 egg",
            "100 g möndlur",
            "kanill",
            "engifer",
            "steinselja",
            "smjör",
            "flórsykur eftir smekk"
          ],
          "steps": [
            "Steikið lauk og krydd, bætið kjúklingi og smá vatni við og látið malla þar til kjúklingurinn er gegnsoðinn.",
            "Rífið kjötið í bita og sjóðið sósuna niður, hrærið eggjum saman við þar til þau stífna.",
            "Kælið fyllinguna og ristið og saxið möndlurnar.",
            "Setjið smjörpenslaðar filóplötur í mót, fyllið með kjöti, eggjablöndu og möndlum og brjótið saman.",
            "Bakið við 190 °C þar til bakan er gullin og heit í gegn."
          ]
        },
        "variants": [
          "Pastilla með sjávarfangi hefur gjarnan minna sæta fyllingu."
        ],
        "serving": [
          "Berið fram volgt, ef til vill með smá flórsykri og kanil."
        ],
        "commonMistakes": [
          "Fyllið ekki deigið með þunnri, heitri sósu."
        ]
      }
    }
  },
  "shakshuka": {
    "nn": {
      "summary": "Egg laga i ein krydra saus av tomatar og ofte paprika.",
      "body": {
        "overview": "Ein konsentrert grønsakssaus dannar grunnlaget for egg som blir laga direkte i panna.",
        "history": "Retten har nordafrikanske røter og er òg utbreidd i delar av Midtausten. Det nøyaktige opphavet er omdiskutert.",
        "flavor": "Syrleg, fruktig og krydra.",
        "technique": "Kok inn sausen før egga blir knekte i små groper.",
        "essentials": [
          "6 egg",
          "800 g tomatar",
          "1 lauk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 35 min",
          "ingredients": [
            "6 egg",
            "800 g tomatar",
            "1 lauk",
            "1 paprika",
            "2 kvitlauksfedd",
            "spisskummen",
            "paprikapulver",
            "chili",
            "olivenolje"
          ],
          "steps": [
            "Fres lauk, paprika og kvitlauk.",
            "Tilset krydder og tomat og kok inn til tjukk saus.",
            "Lag groper og knekk egga i sausen.",
            "Legg på lok og lag til egga har stivna, gjennomsteik ved behov."
          ]
        },
        "variants": [
          "Variant med merguez, grøne grønsaker eller andre krydder."
        ],
        "serving": [
          "Server med brød."
        ],
        "commonMistakes": [
          "Ikkje tilset egga før sausen har tjukna."
        ]
      }
    },
    "sv": {
      "summary": "Ägg tillagade i en kryddig sås av tomater och ofta paprika.",
      "body": {
        "overview": "En koncentrerad grönsakssås bildar basen för ägg som tillagas direkt i pannan.",
        "history": "Rätten har nordafrikanska rötter och är även utbredd i delar av Mellanöstern. Det exakta ursprunget är omdiskuterat.",
        "flavor": "Syrlig, fruktig och kryddig.",
        "technique": "Reducera såsen innan äggen knäcks i små fördjupningar.",
        "essentials": [
          "6 ägg",
          "800 g tomater",
          "1 lök"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 35 min",
          "ingredients": [
            "6 ägg",
            "800 g tomater",
            "1 lök",
            "1 paprika",
            "2 vitlöksklyftor",
            "spiskummin",
            "paprikapulver",
            "chili",
            "olivolja"
          ],
          "steps": [
            "Fräs lök, paprika och vitlök.",
            "Tillsätt kryddor och tomat och koka ihop till en tjock sås.",
            "Gör fördjupningar och knäck äggen i såsen.",
            "Lägg på lock och tillaga tills äggen stelnat, tillaga helt igenom vid behov."
          ]
        },
        "variants": [
          "Varianter med merguez, gröna grönsaker eller andra kryddor."
        ],
        "serving": [
          "Servera med bröd."
        ],
        "commonMistakes": [
          "Tillsätt inte äggen förrän såsen har tjocknat."
        ]
      }
    },
    "da": {
      "summary": "Æg tilberedt i en krydret sauce af tomater og ofte peberfrugt.",
      "body": {
        "overview": "En koncentreret grøntsagssauce danner grundlag for æg, der tilberedes direkte på panden.",
        "history": "Retten har nordafrikanske rødder og er også udbredt i dele af Mellemøsten. Den nøjagtige oprindelse er omdiskuteret.",
        "flavor": "Syrlig, frugtig og krydret.",
        "technique": "Kog saucen ind, før æggene slås ud i små fordybninger.",
        "essentials": [
          "6 æg",
          "800 g tomater",
          "1 løg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 35 min",
          "ingredients": [
            "6 æg",
            "800 g tomater",
            "1 løg",
            "1 peberfrugt",
            "2 fed hvidløg",
            "spidskommen",
            "paprikapulver",
            "chili",
            "olivenolie"
          ],
          "steps": [
            "Svits løg, peberfrugt og hvidløg.",
            "Tilsæt krydderier og tomat, og kog ind til en tyk sauce.",
            "Lav fordybninger, og slå æggene ud i saucen.",
            "Læg låg på, og tilbered, til æggene har sat sig, gennemtilbered efter behov."
          ]
        },
        "variants": [
          "Varianter med merguez, grønne grøntsager eller andre krydderier."
        ],
        "serving": [
          "Servér med brød."
        ],
        "commonMistakes": [
          "Tilsæt ikke æggene, før saucen er tyknet."
        ]
      }
    },
    "fi": {
      "summary": "Mausteisessa tomaattikastikkeessa kypsennettyjä kananmunia, usein myös paprikaa.",
      "body": {
        "overview": "Kokoon keitetty kasviskastike toimii pohjana suoraan pannulla kypsennettäville kananmunille.",
        "history": "Ruoalla on pohjoisafrikkalaiset juuret, ja se on yleinen myös osissa Lähi-itää. Tarkasta alkuperästä kiistellään.",
        "flavor": "Hapan, hedelmäinen ja mausteinen.",
        "technique": "Keitä kastike kokoon ennen munien rikkomista pieniin syvennyksiin.",
        "essentials": [
          "6 kananmunaa",
          "800 g tomaatteja",
          "1 sipuli"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 35 min",
          "ingredients": [
            "6 kananmunaa",
            "800 g tomaatteja",
            "1 sipuli",
            "1 paprika",
            "2 valkosipulinkynttä",
            "juustokuminaa",
            "paprikajauhetta",
            "chiliä",
            "oliiviöljyä"
          ],
          "steps": [
            "Kuullota sipuli, paprika ja valkosipuli.",
            "Lisää mausteet ja tomaatti ja keitä paksuksi kastikkeeksi.",
            "Tee syvennyksiä ja riko kananmunat kastikkeeseen.",
            "Peitä kannella ja kypsennä, kunnes munat ovat hyytyneet, kypsennä tarvittaessa läpikypsiksi."
          ]
        },
        "variants": [
          "Muunnelmia merguez-makkaralla, vihreillä kasviksilla tai muilla mausteilla."
        ],
        "serving": [
          "Tarjoa leivän kanssa."
        ],
        "commonMistakes": [
          "Älä lisää kananmunia ennen kuin kastike on sakeutunut."
        ]
      }
    },
    "is": {
      "summary": "Egg elduð í kryddaðri tómatsósu, oft með papriku.",
      "body": {
        "overview": "Þétt grænmetissósa myndar grunn fyrir egg sem eru elduð beint á pönnunni.",
        "history": "Rétturinn á rætur í Norður-Afríku og er einnig útbreiddur í hlutum Mið-Austurlanda. Nákvæmur uppruni er umdeildur.",
        "flavor": "Súrt, ávaxtakennt og kryddað.",
        "technique": "Sjóðið sósuna niður áður en eggin eru brotin í litlar dældir.",
        "essentials": [
          "6 egg",
          "800 g tómatar",
          "1 laukur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 35 mín.",
          "ingredients": [
            "6 egg",
            "800 g tómatar",
            "1 laukur",
            "1 paprika",
            "2 hvítlauksrif",
            "kúmen (cumin)",
            "paprikuduft",
            "chili",
            "ólífuolía"
          ],
          "steps": [
            "Steikið lauk, papriku og hvítlauk.",
            "Bætið kryddi og tómötum við og sjóðið niður í þykka sósu.",
            "Gerið dældir og brjótið eggin út í sósuna.",
            "Setjið lok á og eldið þar til eggin stífna, eldið þau í gegn ef þörf krefur."
          ]
        },
        "variants": [
          "Afbrigði með merguez, grænu grænmeti eða öðru kryddi."
        ],
        "serving": [
          "Berið fram með brauði."
        ],
        "commonMistakes": [
          "Bætið eggjunum ekki við fyrr en sósan hefur þykknað."
        ]
      }
    }
  },
  "merguez": {
    "nn": {
      "summary": "Krydra nordafrikansk pølse, vanlegvis av lam eller storfe.",
      "body": {
        "overview": "Pølsa blir krydra med mellom anna chili, paprika og spisskummen og grilla eller steikt.",
        "history": "Merguez inngår i nordafrikanske mattradisjonar og blir òg brukt i shakshuka og andre rettar.",
        "flavor": "Sterk, aromatisk og rista.",
        "technique": "Steik ferske pølser på moderat varme til gjennomsteikte.",
        "essentials": [
          "500 g ferske merguezpølser",
          "1 lauk",
          "2 paprika"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30 min",
          "ingredients": [
            "500 g ferske merguezpølser",
            "1 lauk",
            "2 paprika",
            "1 ss olivenolje",
            "sitron",
            "brød"
          ],
          "steps": [
            "Skjer lauk og paprika i strimlar.",
            "Steik grønsakene i olje til møre.",
            "Grill eller pannesteik pølsene til gjennomsteikte, minst 71 °C for kjøtdeig av lam eller storfe.",
            "Server med grønsaker, sitron og brød."
          ]
        },
        "variants": [
          "Merguez kan òg serverast med couscous eller brukast i gryterettar."
        ],
        "serving": [
          "Server med harissa etter smak."
        ],
        "commonMistakes": [
          "Ikkje steik pølsene på så høg varme at dei brenn før midten er ferdig."
        ]
      }
    },
    "sv": {
      "summary": "Kryddig nordafrikansk korv, vanligen av lamm- eller nötkött.",
      "body": {
        "overview": "Korven kryddas med bland annat chili, paprika och spiskummin och grillas eller steks.",
        "history": "Merguez ingår i nordafrikanska mattraditioner och används också i shakshuka och andra rätter.",
        "flavor": "Stark, aromatisk och rostad.",
        "technique": "Stek färska korvar på måttlig värme tills de är genomstekta.",
        "essentials": [
          "500 g färska merguezkorvar",
          "1 lök",
          "2 paprikor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30 min",
          "ingredients": [
            "500 g färska merguezkorvar",
            "1 lök",
            "2 paprikor",
            "1 msk olivolja",
            "citron",
            "bröd"
          ],
          "steps": [
            "Skär lök och paprika i strimlor.",
            "Stek grönsakerna i olja tills de är mjuka.",
            "Grilla eller stek korvarna i panna tills de är genomstekta, minst 71 °C för lamm- eller nötfärs.",
            "Servera med grönsaker, citron och bröd."
          ]
        },
        "variants": [
          "Merguez kan också serveras med couscous eller användas i grytor."
        ],
        "serving": [
          "Servera med harissa efter smak."
        ],
        "commonMistakes": [
          "Stek inte korvarna på så hög värme att de bränns innan mitten är klar."
        ]
      }
    },
    "da": {
      "summary": "Krydret nordafrikansk pølse, som regel af lamme- eller oksekød.",
      "body": {
        "overview": "Pølsen krydres med blandt andet chili, paprika og spidskommen og grilles eller steges.",
        "history": "Merguez indgår i nordafrikanske madtraditioner og bruges også i shakshuka og andre retter.",
        "flavor": "Stærk, aromatisk og ristet.",
        "technique": "Steg friske pølser ved moderat varme, til de er gennemstegte.",
        "essentials": [
          "500 g friske merguezpølser",
          "1 løg",
          "2 peberfrugter"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30 min",
          "ingredients": [
            "500 g friske merguezpølser",
            "1 løg",
            "2 peberfrugter",
            "1 spsk olivenolie",
            "citron",
            "brød"
          ],
          "steps": [
            "Skær løg og peberfrugt i strimler.",
            "Steg grøntsagerne i olie, til de er møre.",
            "Grill eller pandesteg pølserne, til de er gennemstegte, mindst 71 °C for hakket lamme- eller oksekød.",
            "Servér med grøntsager, citron og brød."
          ]
        },
        "variants": [
          "Merguez kan også serveres med couscous eller bruges i gryderetter."
        ],
        "serving": [
          "Servér med harissa efter smag."
        ],
        "commonMistakes": [
          "Steg ikke pølserne ved så høj varme, at de brænder, før midten er færdig."
        ]
      }
    },
    "fi": {
      "summary": "Mausteinen pohjoisafrikkalainen makkara, yleensä lampaan- tai naudanlihasta.",
      "body": {
        "overview": "Makkara maustetaan muun muassa chilillä, paprikalla ja juustokuminalla ja grillataan tai paistetaan.",
        "history": "Merguez kuuluu pohjoisafrikkalaisiin ruokaperinteisiin, ja sitä käytetään myös shakshukassa ja muissa ruoissa.",
        "flavor": "Tulinen, aromaattinen ja paahteinen.",
        "technique": "Paista raakamakkarat kohtuullisella lämmöllä läpikypsiksi.",
        "essentials": [
          "500 g tuoreita merguez-makkaroita",
          "1 sipuli",
          "2 paprikaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30 min",
          "ingredients": [
            "500 g tuoreita merguez-makkaroita",
            "1 sipuli",
            "2 paprikaa",
            "1 rkl oliiviöljyä",
            "sitruunaa",
            "leipää"
          ],
          "steps": [
            "Leikkaa sipuli ja paprika suikaleiksi.",
            "Paista kasvikset öljyssä pehmeiksi.",
            "Grillaa tai paista makkarat pannulla läpikypsiksi, vähintään 71 °C lampaan- tai naudanjauhelihalle.",
            "Tarjoa kasvisten, sitruunan ja leivän kanssa."
          ]
        },
        "variants": [
          "Merguez voidaan tarjota myös kuskusin kanssa tai käyttää pataruoissa."
        ],
        "serving": [
          "Tarjoa harissaa maun mukaan."
        ],
        "commonMistakes": [
          "Älä paista makkaroita niin kovalla lämmöllä, että pinta palaa ennen keskustan kypsymistä."
        ]
      }
    },
    "is": {
      "summary": "Krydduð norðurafrísk pylsa, venjulega úr lamba- eða nautakjöti.",
      "body": {
        "overview": "Pylsan er krydduð meðal annars með chili, papriku og kúmeni (cumin) og grilluð eða steikt.",
        "history": "Merguez tilheyrir norðurafrískum matarhefðum og er einnig notuð í shakshuka og öðrum réttum.",
        "flavor": "Sterkt, ilmandi og ristað.",
        "technique": "Steikið ferskar pylsur við meðalhita þar til þær eru gegnsteiktar.",
        "essentials": [
          "500 g ferskar merguez-pylsur",
          "1 laukur",
          "2 paprikur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30 mín.",
          "ingredients": [
            "500 g ferskar merguez-pylsur",
            "1 laukur",
            "2 paprikur",
            "1 msk ólífuolía",
            "sítróna",
            "brauð"
          ],
          "steps": [
            "Skerið lauk og papriku í ræmur.",
            "Steikið grænmetið í olíu þar til það er mjúkt.",
            "Grillið eða steikið pylsurnar á pönnu þar til þær eru gegnsteiktar, að minnsta kosti 71 °C fyrir lamba- eða nautahakk.",
            "Berið fram með grænmeti, sítrónu og brauði."
          ]
        },
        "variants": [
          "Merguez má einnig bera fram með kúskús eða nota í pottrétti."
        ],
        "serving": [
          "Berið fram með harissa eftir smekk."
        ],
        "commonMistakes": [
          "Steikið pylsurnar ekki við svo háan hita að þær brenni áður en miðjan er tilbúin."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
