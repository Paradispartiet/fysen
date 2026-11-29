import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave2 = {
  "green-curry": {
    "nn": {
      "summary": "Thailandsk curry med grøn chilipasta og kokosmjølk.",
      "body": {
        "overview": "Grøn currypasta gjev aroma frå chili, sitrongras og urter.",
        "history": "Kaeng khiao wan er ein kjend thailandsk currytype.",
        "flavor": "Kremete, aromatisk og sterk.",
        "technique": "Fres currypasta før resten av kokosmjølka blir tilsett.",
        "essentials": [
          "400 ml kokosmjølk",
          "2 ss grøn currypasta",
          "400 g kylling"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min",
          "ingredients": [
            "400 ml kokosmjølk",
            "2 ss grøn currypasta",
            "400 g kylling",
            "200 g aubergine",
            "fiskesaus",
            "thaibasilikum"
          ],
          "steps": [
            "Fres currypasta i litt kokosmjølk.",
            "Tilset resten av mjølka og kyllingen.",
            "Lat småkoke med aubergine til kyllingen er gjennomsteikt.",
            "Smak til med fiskesaus og basilikum."
          ]
        },
        "variants": [
          "Variant med tofu eller fisk."
        ],
        "serving": [
          "Server med jasminris."
        ],
        "commonMistakes": [
          "Unngå å koke basilikumen lenge."
        ]
      }
    },
    "sv": {
      "summary": "Thailändsk curry med grön chilipasta och kokosmjölk.",
      "body": {
        "overview": "Grön currypasta ger arom av chili, citrongräs och örter.",
        "history": "Kaeng khiao wan är en välkänd thailändsk curryrätt.",
        "flavor": "Krämig, aromatisk och stark.",
        "technique": "Fräs currypastan innan resten av kokosmjölken tillsätts.",
        "essentials": [
          "400 ml kokosmjölk",
          "2 msk grön currypasta",
          "400 g kyckling"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min",
          "ingredients": [
            "400 ml kokosmjölk",
            "2 msk grön currypasta",
            "400 g kyckling",
            "200 g aubergine",
            "fisksås",
            "thaibasilika"
          ],
          "steps": [
            "Fräs currypastan i lite kokosmjölk.",
            "Tillsätt resten av mjölken och kycklingen.",
            "Låt sjuda med aubergine tills kycklingen är genomkokt.",
            "Smaka av med fisksås och basilika."
          ]
        },
        "variants": [
          "Varianter med tofu eller fisk."
        ],
        "serving": [
          "Servera med jasminris."
        ],
        "commonMistakes": [
          "Undvik att koka basilikan länge."
        ]
      }
    },
    "da": {
      "summary": "Thailandsk karryret med grøn chilipasta og kokosmælk.",
      "body": {
        "overview": "Grøn karrypasta giver aroma af chili, citrongræs og urter.",
        "history": "Kaeng khiao wan er en kendt thailandsk karryret.",
        "flavor": "Cremet, aromatisk og stærk.",
        "technique": "Svits karrypastaen, før resten af kokosmælken tilsættes.",
        "essentials": [
          "400 ml kokosmælk",
          "2 spsk grøn karrypasta",
          "400 g kylling"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min",
          "ingredients": [
            "400 ml kokosmælk",
            "2 spsk grøn karrypasta",
            "400 g kylling",
            "200 g aubergine",
            "fiskesauce",
            "thaibasilikum"
          ],
          "steps": [
            "Svits karrypastaen i lidt kokosmælk.",
            "Tilsæt resten af mælken og kyllingen.",
            "Lad simre med aubergine, til kyllingen er gennemtilberedt.",
            "Smag til med fiskesauce og basilikum."
          ]
        },
        "variants": [
          "Varianter med tofu eller fisk."
        ],
        "serving": [
          "Servér med jasminris."
        ],
        "commonMistakes": [
          "Undgå at koge basilikummen længe."
        ]
      }
    },
    "fi": {
      "summary": "Thaimaalainen curry, jossa on vihreää chilitahnaa ja kookosmaitoa.",
      "body": {
        "overview": "Vihreä currytahna tuo chilin, sitruunaruohon ja yrttien aromia.",
        "history": "Kaeng khiao wan on tunnettu thaimaalainen curryruoka.",
        "flavor": "Kermainen, aromaattinen ja tulinen.",
        "technique": "Kuullota currytahna ennen lopun kookosmaidon lisäämistä.",
        "essentials": [
          "400 ml kookosmaitoa",
          "2 rkl vihreää currytahnaa",
          "400 g kanaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min",
          "ingredients": [
            "400 ml kookosmaitoa",
            "2 rkl vihreää currytahnaa",
            "400 g kanaa",
            "200 g munakoisoa",
            "kalakastiketta",
            "thaibasilikaa"
          ],
          "steps": [
            "Kuullota currytahna tilkassa kookosmaitoa.",
            "Lisää loppu maito ja kana.",
            "Hauduta munakoison kanssa, kunnes kana on läpikypsää.",
            "Mausta kalakastikkeella ja basilikalla."
          ]
        },
        "variants": [
          "Muunnelmia tofulla tai kalalla."
        ],
        "serving": [
          "Tarjoa jasmiiniriisin kanssa."
        ],
        "commonMistakes": [
          "Vältä basilikan pitkää keittämistä."
        ]
      }
    },
    "is": {
      "summary": "Taílenskt karrí með grænu chilimauki og kókosmjólk.",
      "body": {
        "overview": "Grænt karrímauk gefur ilm af chili, sítrónugrasi og kryddjurtum.",
        "history": "Kaeng khiao wan er þekktur taílenskur karríréttur.",
        "flavor": "Rjómakennt, ilmandi og sterkt.",
        "technique": "Steikið karrímaukið áður en afganginum af kókosmjólkinni er bætt við.",
        "essentials": [
          "400 ml kókosmjólk",
          "2 msk grænt karrímauk",
          "400 g kjúklingur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín.",
          "ingredients": [
            "400 ml kókosmjólk",
            "2 msk grænt karrímauk",
            "400 g kjúklingur",
            "200 g eggaldin",
            "fiskisósa",
            "taílensk basilíka"
          ],
          "steps": [
            "Steikið karrímaukið í smá kókosmjólk.",
            "Bætið afganginum af mjólkinni og kjúklingnum við.",
            "Látið malla með eggaldininu þar til kjúklingurinn er gegnsoðinn.",
            "Smakkið til með fiskisósu og basilíku."
          ]
        },
        "variants": [
          "Afbrigði með tófú eða fiski."
        ],
        "serving": [
          "Berið fram með jasmínhrísgrjónum."
        ],
        "commonMistakes": [
          "Forðist að sjóða basilíkuna lengi."
        ]
      }
    }
  },
  "udon": {
    "nn": {
      "summary": "Tjukke japanske kveitenudlar med elastisk konsistens.",
      "body": {
        "overview": "Udon blir serverte i varm kraft, kalde med dipp eller steikte.",
        "history": "Udon har lange tradisjonar i Japan, med regionale variantar som sanuki udon.",
        "flavor": "Mild kveitesmak, mjuk og spenstig tekstur.",
        "technique": "Kok nudlane separat og skyl ved behov.",
        "essentials": [
          "400 g udon",
          "800 ml dashi",
          "2 ss soyasaus"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 2–4 porsjonar",
          "time": "ca. 30–45 min",
          "ingredients": [
            "400 g udon",
            "800 ml dashi",
            "2 ss soyasaus",
            "2 ss mirin",
            "vårlauk"
          ],
          "steps": [
            "Kok nudlane etter rettleiinga.",
            "Varm dashi med soyasaus og mirin.",
            "Fordel nudlane i skåler og hell over krafta."
          ]
        },
        "variants": [
          "Kake udon og yaki udon."
        ],
        "serving": [
          "Server med vårlauk eller tempura."
        ],
        "commonMistakes": [
          "Ikkje lat nudlane stå lenge i varm kraft."
        ]
      }
    },
    "sv": {
      "summary": "Tjocka japanska vetenudlar med elastisk konsistens.",
      "body": {
        "overview": "Udon serveras i varm buljong, kalla med dippsås eller stekta.",
        "history": "Udon har långa traditioner i Japan, med regionala varianter som sanuki udon.",
        "flavor": "Mild vetesmak, mjuk och spänstig konsistens.",
        "technique": "Koka nudlarna separat och skölj vid behov.",
        "essentials": [
          "400 g udon",
          "800 ml dashi",
          "2 msk soja"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 2–4 portioner",
          "time": "ca 30–45 min",
          "ingredients": [
            "400 g udon",
            "800 ml dashi",
            "2 msk soja",
            "2 msk mirin",
            "salladslök"
          ],
          "steps": [
            "Koka nudlarna enligt anvisningarna.",
            "Värm dashi med soja och mirin.",
            "Fördela nudlarna i skålar och häll över buljongen."
          ]
        },
        "variants": [
          "Kake udon och yaki udon."
        ],
        "serving": [
          "Servera med salladslök eller tempura."
        ],
        "commonMistakes": [
          "Låt inte nudlarna stå länge i varm buljong."
        ]
      }
    },
    "da": {
      "summary": "Tykke japanske hvedenudler med elastisk konsistens.",
      "body": {
        "overview": "Udon serveres i varm bouillon, kolde med dip eller stegte.",
        "history": "Udon har lange traditioner i Japan, med regionale variationer som sanuki udon.",
        "flavor": "Mild hvedesmag, blød og spændstig konsistens.",
        "technique": "Kog nudlerne separat, og skyl efter behov.",
        "essentials": [
          "400 g udon",
          "800 ml dashi",
          "2 spsk sojasauce"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 2–4 portioner",
          "time": "ca. 30–45 min",
          "ingredients": [
            "400 g udon",
            "800 ml dashi",
            "2 spsk sojasauce",
            "2 spsk mirin",
            "forårsløg"
          ],
          "steps": [
            "Kog nudlerne efter anvisningen.",
            "Varm dashi med sojasauce og mirin.",
            "Fordel nudlerne i skåle, og hæld bouillonen over."
          ]
        },
        "variants": [
          "Kake udon og yaki udon."
        ],
        "serving": [
          "Servér med forårsløg eller tempura."
        ],
        "commonMistakes": [
          "Lad ikke nudlerne stå længe i varm bouillon."
        ]
      }
    },
    "fi": {
      "summary": "Paksuja japanilaisia vehnänuudeleita, joiden rakenne on joustava.",
      "body": {
        "overview": "Udonnuudeleita tarjotaan kuumassa liemessä, kylminä dipin kanssa tai paistettuina.",
        "history": "Udonilla on Japanissa pitkät perinteet ja alueellisia muunnelmia, kuten sanuki udon.",
        "flavor": "Mieto vehnän maku, pehmeä ja kimmoisa rakenne.",
        "technique": "Keitä nuudelit erikseen ja huuhtele tarvittaessa.",
        "essentials": [
          "400 g udonnuudeleita",
          "800 ml dashia",
          "2 rkl soijakastiketta"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 2–4 annosta",
          "time": "noin 30–45 min",
          "ingredients": [
            "400 g udonnuudeleita",
            "800 ml dashia",
            "2 rkl soijakastiketta",
            "2 rkl miriniä",
            "kevätsipulia"
          ],
          "steps": [
            "Keitä nuudelit ohjeen mukaan.",
            "Kuumenna dashi soijakastikkeen ja mirinin kanssa.",
            "Jaa nuudelit kulhoihin ja kaada liemi päälle."
          ]
        },
        "variants": [
          "Kake udon ja yaki udon."
        ],
        "serving": [
          "Tarjoa kevätsipulin tai tempuran kanssa."
        ],
        "commonMistakes": [
          "Älä anna nuudeleiden seistä pitkään kuumassa liemessä."
        ]
      }
    },
    "is": {
      "summary": "Þykkar japanskar hveitinúðlur með teygjanlegri áferð.",
      "body": {
        "overview": "Udon er borið fram í heitu soði, kalt með ídýfu eða steikt.",
        "history": "Udon á sér langa hefð í Japan, með svæðisbundnum afbrigðum eins og sanuki udon.",
        "flavor": "Milt hveitibragð, mjúk og fjaðrandi áferð.",
        "technique": "Sjóðið núðlurnar sér og skolið ef þörf krefur.",
        "essentials": [
          "400 g udon-núðlur",
          "800 ml dashi",
          "2 msk sojasósa"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 2–4 skammtar",
          "time": "um 30–45 mín.",
          "ingredients": [
            "400 g udon-núðlur",
            "800 ml dashi",
            "2 msk sojasósa",
            "2 msk mirin",
            "vorlaukur"
          ],
          "steps": [
            "Sjóðið núðlurnar samkvæmt leiðbeiningum.",
            "Hitið dashi með sojasósu og mirin.",
            "Skiptið núðlunum í skálar og hellið soðinu yfir."
          ]
        },
        "variants": [
          "Kake udon og yaki udon."
        ],
        "serving": [
          "Berið fram með vorlauk eða tempura."
        ],
        "commonMistakes": [
          "Látið núðlurnar ekki standa lengi í heitu soði."
        ]
      }
    }
  },
  "dumplings": {
    "nn": {
      "summary": "Små fylte deigpakkar, kokte, dampa eller steikte.",
      "body": {
        "overview": "Kinesiske jiaozi har ofte fyll av kjøt og grønsaker.",
        "history": "Jiaozi blir mellom anna knytte til kinesisk nyttårsfeiring.",
        "flavor": "Saftig fyll og mjuk eller sprø deig.",
        "technique": "Lukk kantane godt før koking.",
        "essentials": [
          "24 dumplingark",
          "300 g svinekjøtdeig",
          "150 g kinakål"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 2–4 porsjonar",
          "time": "ca. 30–45 min",
          "ingredients": [
            "24 dumplingark",
            "300 g svinekjøtdeig",
            "150 g kinakål",
            "ingefær",
            "soyasaus"
          ],
          "steps": [
            "Finhakk kålen og klem ut væske.",
            "Bland med kjøt og krydder.",
            "Fyll arka og forsegl kantane.",
            "Kok til fyllet er gjennomkokt."
          ]
        },
        "variants": [
          "Shuijiao og guotie."
        ],
        "serving": [
          "Server med svart eddik og soyasaus."
        ],
        "commonMistakes": [
          "Ikkje overfyll deigen."
        ]
      }
    },
    "sv": {
      "summary": "Små fyllda degknyten, kokta, ångkokta eller stekta.",
      "body": {
        "overview": "Kinesiska jiaozi har ofta fyllning av kött och grönsaker.",
        "history": "Jiaozi förknippas bland annat med det kinesiska nyårsfirandet.",
        "flavor": "Saftig fyllning och mjuk eller frasig deg.",
        "technique": "Förslut kanterna ordentligt före kokning.",
        "essentials": [
          "24 dumplingark",
          "300 g fläskfärs",
          "150 g salladskål"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 2–4 portioner",
          "time": "ca 30–45 min",
          "ingredients": [
            "24 dumplingark",
            "300 g fläskfärs",
            "150 g salladskål",
            "ingefära",
            "soja"
          ],
          "steps": [
            "Finhacka kålen och pressa ut vätskan.",
            "Blanda med kött och kryddor.",
            "Fyll arken och förslut kanterna.",
            "Koka tills fyllningen är genomkokt."
          ]
        },
        "variants": [
          "Shuijiao och guotie."
        ],
        "serving": [
          "Servera med svart vinäger och soja."
        ],
        "commonMistakes": [
          "Fyll inte degen för mycket."
        ]
      }
    },
    "da": {
      "summary": "Små fyldte dejpakker, kogte, dampede eller stegte.",
      "body": {
        "overview": "Kinesiske jiaozi har ofte fyld af kød og grøntsager.",
        "history": "Jiaozi forbindes blandt andet med kinesisk nytårsfejring.",
        "flavor": "Saftigt fyld og blød eller sprød dej.",
        "technique": "Luk kanterne godt før kogning.",
        "essentials": [
          "24 dumplingdejark",
          "300 g hakket svinekød",
          "150 g kinakål"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 2–4 portioner",
          "time": "ca. 30–45 min",
          "ingredients": [
            "24 dumplingdejark",
            "300 g hakket svinekød",
            "150 g kinakål",
            "ingefær",
            "sojasauce"
          ],
          "steps": [
            "Hak kålen fint, og pres væden ud.",
            "Bland med kød og krydderier.",
            "Fyld arkene, og forsegl kanterne.",
            "Kog, til fyldet er gennemtilberedt."
          ]
        },
        "variants": [
          "Shuijiao og guotie."
        ],
        "serving": [
          "Servér med sort eddike og sojasauce."
        ],
        "commonMistakes": [
          "Kom ikke for meget fyld i dejen."
        ]
      }
    },
    "fi": {
      "summary": "Pieniä täytettyjä taikinanyyttejä, keitettyinä, höyrytettyinä tai paistettuina.",
      "body": {
        "overview": "Kiinalaisten jiaozien täytteenä on usein lihaa ja kasviksia.",
        "history": "Jiaozit yhdistetään muun muassa kiinalaisen uudenvuoden viettoon.",
        "flavor": "Mehukas täyte ja pehmeä tai rapea taikina.",
        "technique": "Sulje reunat huolellisesti ennen keittämistä.",
        "essentials": [
          "24 dumplingtaikinalevyä",
          "300 g porsaan jauhelihaa",
          "150 g kiinankaalia"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 2–4 annosta",
          "time": "noin 30–45 min",
          "ingredients": [
            "24 dumplingtaikinalevyä",
            "300 g porsaan jauhelihaa",
            "150 g kiinankaalia",
            "inkivääriä",
            "soijakastiketta"
          ],
          "steps": [
            "Hienonna kaali ja purista neste pois.",
            "Sekoita lihaan ja mausteisiin.",
            "Täytä taikinalevyt ja sulje reunat.",
            "Keitä, kunnes täyte on läpikypsää."
          ]
        },
        "variants": [
          "Shuijiao ja guotie."
        ],
        "serving": [
          "Tarjoa mustan etikan ja soijakastikkeen kanssa."
        ],
        "commonMistakes": [
          "Älä laita taikinaan liikaa täytettä."
        ]
      }
    },
    "is": {
      "summary": "Litlir fylltir deigbögglar, soðnir, gufusoðnir eða steiktir.",
      "body": {
        "overview": "Kínverskt jiaozi er oft fyllt með kjöti og grænmeti.",
        "history": "Jiaozi tengist meðal annars kínverskum nýársfagnaði.",
        "flavor": "Safarík fylling og mjúkt eða stökkt deig.",
        "technique": "Lokið köntunum vel fyrir suðu.",
        "essentials": [
          "24 deigblöð fyrir dumplings",
          "300 g svínahakk",
          "150 g kínakál"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 2–4 skammtar",
          "time": "um 30–45 mín.",
          "ingredients": [
            "24 deigblöð fyrir dumplings",
            "300 g svínahakk",
            "150 g kínakál",
            "engifer",
            "sojasósa"
          ],
          "steps": [
            "Saxið kálið smátt og kreistið vökvann úr.",
            "Blandið saman við kjöt og krydd.",
            "Fyllið deigblöðin og lokið köntunum.",
            "Sjóðið þar til fyllingin er gegnsoðin."
          ]
        },
        "variants": [
          "Shuijiao og guotie."
        ],
        "serving": [
          "Berið fram með svörtu ediki og sojasósu."
        ],
        "commonMistakes": [
          "Setjið ekki of mikla fyllingu í deigið."
        ]
      }
    }
  },
  "pad-kra-pao": {
    "nn": {
      "summary": "Thailandsk wokrett med heilag basilikum, chili og kvitlauk.",
      "body": {
        "overview": "Hakka kjøt blir steikt raskt med aromatiske ingrediensar og saus.",
        "history": "Retten er utbreidd i thailandske kvardagskjøkken og gatemat.",
        "flavor": "Sterk, salt og urteprega.",
        "technique": "Bruk høg varme og tilset basilikum mot slutten.",
        "essentials": [
          "400 g kjøtdeig",
          "4 kvitlauksfedd",
          "chili etter smak"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 2–4 porsjonar",
          "time": "ca. 30–45 min",
          "ingredients": [
            "400 g kjøtdeig",
            "4 kvitlauksfedd",
            "chili etter smak",
            "heilag basilikum",
            "1 ss fiskesaus",
            "1 ss østerssaus",
            "ris"
          ],
          "steps": [
            "Steik hakka kvitlauk og chili raskt.",
            "Tilset kjøtet og steik det gjennom.",
            "Smak til med sausane.",
            "Vend inn basilikum rett før servering."
          ]
        },
        "variants": [
          "Variant med kylling, svin eller tofu."
        ],
        "serving": [
          "Server med ris og gjerne steikt egg."
        ],
        "commonMistakes": [
          "Ikkje forveksle heilag basilikum med vanleg søt basilikum."
        ]
      }
    },
    "sv": {
      "summary": "Thailändsk wokrätt med helig basilika, chili och vitlök.",
      "body": {
        "overview": "Hackat kött steks snabbt med aromatiska ingredienser och sås.",
        "history": "Rätten är vanlig i thailändsk vardagsmat och gatumat.",
        "flavor": "Stark, salt och örtig.",
        "technique": "Använd hög värme och tillsätt basilikan mot slutet.",
        "essentials": [
          "400 g köttfärs",
          "4 vitlöksklyftor",
          "chili efter smak"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 2–4 portioner",
          "time": "ca 30–45 min",
          "ingredients": [
            "400 g köttfärs",
            "4 vitlöksklyftor",
            "chili efter smak",
            "helig basilika",
            "1 msk fisksås",
            "1 msk ostronsås",
            "ris"
          ],
          "steps": [
            "Fräs hackad vitlök och chili snabbt.",
            "Tillsätt köttet och stek det genomstekt.",
            "Smaka av med såserna.",
            "Vänd ner basilikan strax före servering."
          ]
        },
        "variants": [
          "Varianter med kyckling, fläsk eller tofu."
        ],
        "serving": [
          "Servera med ris och gärna stekt ägg."
        ],
        "commonMistakes": [
          "Förväxla inte helig basilika med vanlig söt basilika."
        ]
      }
    },
    "da": {
      "summary": "Thailandsk wokret med hellig basilikum, chili og hvidløg.",
      "body": {
        "overview": "Hakket kød steges hurtigt med aromatiske ingredienser og sauce.",
        "history": "Retten er udbredt i thailandsk hverdagsmad og gademad.",
        "flavor": "Stærk, salt og urtepræget.",
        "technique": "Brug høj varme, og tilsæt basilikum mod slutningen.",
        "essentials": [
          "400 g hakket kød",
          "4 fed hvidløg",
          "chili efter smag"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 2–4 portioner",
          "time": "ca. 30–45 min",
          "ingredients": [
            "400 g hakket kød",
            "4 fed hvidløg",
            "chili efter smag",
            "hellig basilikum",
            "1 spsk fiskesauce",
            "1 spsk østerssauce",
            "ris"
          ],
          "steps": [
            "Steg hakket hvidløg og chili hurtigt.",
            "Tilsæt kødet, og steg det igennem.",
            "Smag til med saucerne.",
            "Vend basilikum i lige før servering."
          ]
        },
        "variants": [
          "Varianter med kylling, svinekød eller tofu."
        ],
        "serving": [
          "Servér med ris og gerne spejlæg."
        ],
        "commonMistakes": [
          "Forveksl ikke hellig basilikum med almindelig sød basilikum."
        ]
      }
    },
    "fi": {
      "summary": "Thaimaalainen wokruoka, jossa on pyhää basilikaa, chiliä ja valkosipulia.",
      "body": {
        "overview": "Jauhettu liha paistetaan nopeasti aromaattisten ainesten ja kastikkeen kanssa.",
        "history": "Ruoka on yleinen Thaimaassa sekä arkiruokana että katuruokana.",
        "flavor": "Tulinen, suolainen ja yrttinen.",
        "technique": "Käytä kovaa lämpöä ja lisää basilika loppuvaiheessa.",
        "essentials": [
          "400 g jauhelihaa",
          "4 valkosipulinkynttä",
          "chiliä maun mukaan"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 2–4 annosta",
          "time": "noin 30–45 min",
          "ingredients": [
            "400 g jauhelihaa",
            "4 valkosipulinkynttä",
            "chiliä maun mukaan",
            "pyhää basilikaa",
            "1 rkl kalakastiketta",
            "1 rkl osterikastiketta",
            "riisiä"
          ],
          "steps": [
            "Paista hienonnettu valkosipuli ja chili nopeasti.",
            "Lisää liha ja paista läpikypsäksi.",
            "Mausta kastikkeilla.",
            "Sekoita basilika joukkoon juuri ennen tarjoilua."
          ]
        },
        "variants": [
          "Muunnelmia kanalla, porsaanlihalla tai tofulla."
        ],
        "serving": [
          "Tarjoa riisin ja halutessasi paistetun kananmunan kanssa."
        ],
        "commonMistakes": [
          "Älä sekoita pyhää basilikaa tavalliseen makeaan basilikaan."
        ]
      }
    },
    "is": {
      "summary": "Taílenskur wokréttur með helgri basilíku, chili og hvítlauk.",
      "body": {
        "overview": "Hakkað kjöt er steikt hratt með ilmandi hráefnum og sósu.",
        "history": "Rétturinn er algengur í taílenskum heimilismat og götumat.",
        "flavor": "Sterkt, salt og með kryddjurtabragði.",
        "technique": "Notið háan hita og bætið basilíkunni við undir lokin.",
        "essentials": [
          "400 g hakk",
          "4 hvítlauksrif",
          "chili eftir smekk"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 2–4 skammtar",
          "time": "um 30–45 mín.",
          "ingredients": [
            "400 g hakk",
            "4 hvítlauksrif",
            "chili eftir smekk",
            "heilög basilíka",
            "1 msk fiskisósa",
            "1 msk ostrusósa",
            "hrísgrjón"
          ],
          "steps": [
            "Steikið saxaðan hvítlauk og chili hratt.",
            "Bætið kjötinu við og gegnsteikið.",
            "Smakkið til með sósunum.",
            "Blandið basilíkunni saman við rétt fyrir framreiðslu."
          ]
        },
        "variants": [
          "Afbrigði með kjúklingi, svínakjöti eða tófú."
        ],
        "serving": [
          "Berið fram með hrísgrjónum og gjarnan steiktu eggi."
        ],
        "commonMistakes": [
          "Ruglið ekki saman helgri basilíku og venjulegri sætri basilíku."
        ]
      }
    }
  },
  "bun-cha": {
    "nn": {
      "summary": "Vietnamesisk grilla svinekjøt med risnudlar, urter og dipsaus.",
      "body": {
        "overview": "Grilla kjøt blir servert med ei søt-syrleg fiskesausblanding.",
        "history": "Bún chả er særleg knytt til Hanoi.",
        "flavor": "Røykprega, søt-syrleg og frisk.",
        "technique": "Grill kjøtet i små porsjonar.",
        "essentials": [
          "400 g svinekjøt",
          "200 g risnudlar",
          "fiskesaus"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 2–4 porsjonar",
          "time": "ca. 30–45 min",
          "ingredients": [
            "400 g svinekjøt",
            "200 g risnudlar",
            "fiskesaus",
            "lime",
            "sukker",
            "kvitlauk",
            "friske urter"
          ],
          "steps": [
            "Mariner kjøtet med fiskesaus, kvitlauk og litt sukker.",
            "Grill til det er gjennomsteikt.",
            "Kok nudlane.",
            "Bland fiskesaus, lime, vatn og sukker til dipsaus."
          ]
        },
        "variants": [
          "Kjøtbollar og skiver av svinekjøt kan kombinerast."
        ],
        "serving": [
          "Server nudlar, urter og kjøt med dipsaus."
        ],
        "commonMistakes": [
          "Ikkje bruk for konsentrert fiskesaus i dippen."
        ]
      }
    },
    "sv": {
      "summary": "Vietnamesiskt grillat fläskkött med risnudlar, örter och dippsås.",
      "body": {
        "overview": "Grillat kött serveras med en sötsyrlig fisksåsblandning.",
        "history": "Bún chả förknippas särskilt med Hanoi.",
        "flavor": "Rökig, sötsyrlig och frisk.",
        "technique": "Grilla köttet i små omgångar.",
        "essentials": [
          "400 g fläskkött",
          "200 g risnudlar",
          "fisksås"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 2–4 portioner",
          "time": "ca 30–45 min",
          "ingredients": [
            "400 g fläskkött",
            "200 g risnudlar",
            "fisksås",
            "lime",
            "socker",
            "vitlök",
            "färska örter"
          ],
          "steps": [
            "Marinera köttet med fisksås, vitlök och lite socker.",
            "Grilla tills det är genomstekt.",
            "Koka nudlarna.",
            "Blanda fisksås, lime, vatten och socker till dippsås."
          ]
        },
        "variants": [
          "Köttbullar och skivor av fläskkött kan kombineras."
        ],
        "serving": [
          "Servera nudlar, örter och kött med dippsås."
        ],
        "commonMistakes": [
          "Använd inte för koncentrerad fisksås i dippsåsen."
        ]
      }
    },
    "da": {
      "summary": "Vietnamesisk grillet svinekød med risnudler, urter og dipsauce.",
      "body": {
        "overview": "Grillet kød serveres med en sød-syrlig fiskesauceblanding.",
        "history": "Bún chả forbindes især med Hanoi.",
        "flavor": "Røget, sød-syrlig og frisk.",
        "technique": "Grill kødet i små portioner.",
        "essentials": [
          "400 g svinekød",
          "200 g risnudler",
          "fiskesauce"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 2–4 portioner",
          "time": "ca. 30–45 min",
          "ingredients": [
            "400 g svinekød",
            "200 g risnudler",
            "fiskesauce",
            "lime",
            "sukker",
            "hvidløg",
            "friske urter"
          ],
          "steps": [
            "Marinér kødet med fiskesauce, hvidløg og lidt sukker.",
            "Grill, til det er gennemstegt.",
            "Kog nudlerne.",
            "Bland fiskesauce, lime, vand og sukker til dipsauce."
          ]
        },
        "variants": [
          "Kødboller og skiver af svinekød kan kombineres."
        ],
        "serving": [
          "Servér nudler, urter og kød med dipsauce."
        ],
        "commonMistakes": [
          "Brug ikke for koncentreret fiskesauce i dippen."
        ]
      }
    },
    "fi": {
      "summary": "Vietnamilainen grillattu porsaanliha riisinuudeleiden, yrttien ja dippikastikkeen kanssa.",
      "body": {
        "overview": "Grillattu liha tarjotaan makeanhappaman kalakastikeseoksen kanssa.",
        "history": "Bún chả yhdistetään erityisesti Hanoihin.",
        "flavor": "Savuinen, makeanhapan ja raikas.",
        "technique": "Grillaa liha pienissä erissä.",
        "essentials": [
          "400 g porsaanlihaa",
          "200 g riisinuudeleita",
          "kalakastiketta"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 2–4 annosta",
          "time": "noin 30–45 min",
          "ingredients": [
            "400 g porsaanlihaa",
            "200 g riisinuudeleita",
            "kalakastiketta",
            "limettiä",
            "sokeria",
            "valkosipulia",
            "tuoreita yrttejä"
          ],
          "steps": [
            "Marinoi liha kalakastikkeella, valkosipulilla ja pienellä määrällä sokeria.",
            "Grillaa läpikypsäksi.",
            "Keitä nuudelit.",
            "Sekoita kalakastikkeesta, limetistä, vedestä ja sokerista dippikastike."
          ]
        },
        "variants": [
          "Lihapullia ja porsaanlihaviipaleita voi yhdistää."
        ],
        "serving": [
          "Tarjoa nuudelit, yrtit ja liha dippikastikkeen kanssa."
        ],
        "commonMistakes": [
          "Älä käytä dipissä liian väkevää kalakastiketta."
        ]
      }
    },
    "is": {
      "summary": "Víetnamskt grillað svínakjöt með hrísgrjónanúðlum, kryddjurtum og ídýfu.",
      "body": {
        "overview": "Grillað kjöt er borið fram með sætsúrri fiskisósublöndu.",
        "history": "Bún chả tengist sérstaklega Hanoi.",
        "flavor": "Reykt bragð, sætsúrt og ferskt.",
        "technique": "Grillið kjötið í litlum skömmtum.",
        "essentials": [
          "400 g svínakjöt",
          "200 g hrísgrjónanúðlur",
          "fiskisósa"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 2–4 skammtar",
          "time": "um 30–45 mín.",
          "ingredients": [
            "400 g svínakjöt",
            "200 g hrísgrjónanúðlur",
            "fiskisósa",
            "límóna",
            "sykur",
            "hvítlaukur",
            "ferskar kryddjurtir"
          ],
          "steps": [
            "Marinerið kjötið með fiskisósu, hvítlauk og smá sykri.",
            "Grillið þar til kjötið er gegnsteikt.",
            "Sjóðið núðlurnar.",
            "Blandið fiskisósu, límónu, vatni og sykri í ídýfu."
          ]
        },
        "variants": [
          "Hægt er að blanda kjötbollum og svínakjötssneiðum saman."
        ],
        "serving": [
          "Berið fram núðlur, kryddjurtir og kjöt með ídýfu."
        ],
        "commonMistakes": [
          "Notið ekki of sterka fiskisósublöndu í ídýfuna."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
