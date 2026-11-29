import type { FoodKnowledgeArticle } from "../types.ts";
import type { InternationalSummaryLocale } from "../../../lib/international-summary-drafts.ts";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Review-only translations of Levantine and Arabian dishes.
export const draftInternationalArticles7 = {
  "kibbeh": {
    "en": {
      "overview": "Bulgur and finely ground meat form a shell around a spiced meat filling. This home version is baked in a dish.",
      "history": "Kibbeh has strong traditions in Syria and Lebanon, among other places, with many shapes and cooking methods.",
      "flavor": "Nutty, aromatic and rich.",
      "technique": "Use fine bulgur and press the layers evenly together without compacting them too firmly.",
      "essentials": [
        "200 g fine bulgur",
        "500 g minced lamb or beef",
        "2 onions"
      ],
      "recipe": {
        "label": "Home version",
        "yield": "approx. 4 servings",
        "time": "approx. 75 min",
        "ingredients": [
          "200 g fine bulgur",
          "500 g minced lamb or beef",
          "2 onions",
          "50 g pine nuts",
          "allspice",
          "cumin",
          "salt",
          "oil"
        ],
        "steps": [
          "Soak the bulgur according to the instructions and squeeze out excess water.",
          "Mix half the meat with the bulgur, finely grated onion and spices.",
          "Cook the remaining meat with chopped onion, spices and pine nuts until cooked through.",
          "Spread half the bulgur mixture in a greased dish, add the filling and cover with the rest. Brush with oil.",
          "Bake at 190 °C until golden and the meat mixture reaches at least 71 °C."
        ]
      },
      "variants": [
        "Fried kibbeh and kibbeh in yoghurt sauce are other variations."
      ],
      "serving": [
        "Serve with yoghurt and fattoush."
      ],
      "commonMistakes": [
        "Do not use coarse bulgur without adjusting the dough."
      ]
    },
    "fr": {
      "overview": "Le boulgour et la viande finement hachée forment une enveloppe autour d’une farce de viande épicée. Cette version maison est cuite dans un plat au four.",
      "history": "Le kibbeh est profondément ancré dans les traditions syriennes et libanaises, entre autres, avec de nombreuses formes et méthodes de cuisson.",
      "flavor": "Aux notes de noisette, aromatique et généreux.",
      "technique": "Utiliser du boulgour fin et presser les couches uniformément sans trop les compacter.",
      "essentials": [
        "200 g de boulgour fin",
        "500 g d’agneau ou de bœuf haché",
        "2 oignons"
      ],
      "recipe": {
        "label": "Version maison",
        "yield": "env. 4 portions",
        "time": "env. 75 min",
        "ingredients": [
          "200 g de boulgour fin",
          "500 g d’agneau ou de bœuf haché",
          "2 oignons",
          "50 g de pignons de pin",
          "piment de la Jamaïque",
          "cumin",
          "sel",
          "huile"
        ],
        "steps": [
          "Faire tremper le boulgour selon les indications et presser pour éliminer l’excès d’eau.",
          "Mélanger la moitié de la viande avec le boulgour, l’oignon finement râpé et les épices.",
          "Cuire le reste de la viande avec l’oignon haché, les épices et les pignons jusqu’à cuisson complète.",
          "Étaler la moitié du mélange de boulgour dans un plat huilé, ajouter la farce et recouvrir du reste. Badigeonner d’huile.",
          "Cuire à 190 °C jusqu’à coloration dorée et au moins 71 °C dans le mélange de viande."
        ]
      },
      "variants": [
        "Le kibbeh frit et le kibbeh en sauce au yaourt sont d’autres variantes."
      ],
      "serving": [
        "Servir avec du yaourt et du fattoush."
      ],
      "commonMistakes": [
        "Ne pas utiliser de boulgour grossier sans adapter la pâte."
      ]
    },
    "pt": {
      "overview": "O bulgur e a carne finamente picada formam uma camada exterior em torno de um recheio de carne temperada. Esta versão caseira é assada numa forma.",
      "history": "O kibbeh tem fortes tradições na Síria e no Líbano, entre outros locais, com muitas formas e métodos de confeção.",
      "flavor": "Com notas de frutos secos, aromático e encorpado.",
      "technique": "Utilizar bulgur fino e pressionar as camadas uniformemente sem as compactar demasiado.",
      "essentials": [
        "200 g de bulgur fino",
        "500 g de carne picada de borrego ou vaca",
        "2 cebolas"
      ],
      "recipe": {
        "label": "Versão caseira",
        "yield": "cerca de 4 porções",
        "time": "cerca de 75 min",
        "ingredients": [
          "200 g de bulgur fino",
          "500 g de carne picada de borrego ou vaca",
          "2 cebolas",
          "50 g de pinhões",
          "pimenta-da-jamaica",
          "cominhos",
          "sal",
          "óleo"
        ],
        "steps": [
          "Demolhar o bulgur segundo as instruções e espremer a água em excesso.",
          "Misturar metade da carne com o bulgur, cebola finamente ralada e especiarias.",
          "Cozinhar a restante carne com cebola picada, especiarias e pinhões até estar bem cozinhada.",
          "Distribuir metade da mistura de bulgur numa forma untada, colocar o recheio e cobrir com o restante. Pincelar com óleo.",
          "Assar a 190 °C até dourar e a mistura de carne atingir pelo menos 71 °C."
        ]
      },
      "variants": [
        "O kibbeh frito e o kibbeh em molho de iogurte são outras variantes."
      ],
      "serving": [
        "Servir com iogurte e fattoush."
      ],
      "commonMistakes": [
        "Não usar bulgur grosso sem adaptar a massa."
      ]
    },
    "es": {
      "overview": "El bulgur y la carne finamente picada forman una envoltura alrededor de un relleno de carne especiada. Esta versión casera se hornea en una fuente.",
      "history": "El kibbeh tiene una arraigada tradición en Siria y Líbano, entre otros lugares, con numerosas formas y técnicas de cocción.",
      "flavor": "Con notas de frutos secos, aromático e intenso.",
      "technique": "Utilizar bulgur fino y presionar las capas de manera uniforme sin compactarlas demasiado.",
      "essentials": [
        "200 g de bulgur fino",
        "500 g de carne picada de cordero o vacuno",
        "2 cebollas"
      ],
      "recipe": {
        "label": "Versión casera",
        "yield": "aprox. 4 raciones",
        "time": "aprox. 75 min",
        "ingredients": [
          "200 g de bulgur fino",
          "500 g de carne picada de cordero o vacuno",
          "2 cebollas",
          "50 g de piñones",
          "pimienta de Jamaica",
          "comino",
          "sal",
          "aceite"
        ],
        "steps": [
          "Remojar el bulgur según las instrucciones y escurrir el exceso de agua.",
          "Mezclar la mitad de la carne con bulgur, cebolla finamente rallada y especias.",
          "Cocinar el resto de la carne con cebolla picada, especias y piñones hasta que esté bien hecha.",
          "Extender la mitad de la mezcla de bulgur en una fuente engrasada, añadir el relleno y cubrir con el resto. Pincelar con aceite.",
          "Hornear a 190 °C hasta dorar y alcanzar al menos 71 °C en la mezcla de carne."
        ]
      },
      "variants": [
        "El kibbeh frito y el kibbeh en salsa de yogur son otras variantes."
      ],
      "serving": [
        "Servir con yogur y fattoush."
      ],
      "commonMistakes": [
        "No utilizar bulgur grueso sin adaptar la masa."
      ]
    },
    "de": {
      "overview": "Bulgur und fein gemahlenes Fleisch bilden eine Hülle um eine gewürzte Fleischfüllung. Diese Hausvariante wird in einer Form gebacken.",
      "history": "Kibbeh hat unter anderem in Syrien und im Libanon eine lange Tradition mit zahlreichen Formen und Zubereitungsarten.",
      "flavor": "Nussig, aromatisch und gehaltvoll.",
      "technique": "Feinen Bulgur verwenden und die Schichten gleichmäßig zusammendrücken, ohne sie zu stark zu verdichten.",
      "essentials": [
        "200 g feiner Bulgur",
        "500 g Lamm- oder Rinderhackfleisch",
        "2 Zwiebeln"
      ],
      "recipe": {
        "label": "Hausgemachte Variante",
        "yield": "ca. 4 Portionen",
        "time": "ca. 75 Min.",
        "ingredients": [
          "200 g feiner Bulgur",
          "500 g Lamm- oder Rinderhackfleisch",
          "2 Zwiebeln",
          "50 g Pinienkerne",
          "Piment",
          "Kreuzkümmel",
          "Salz",
          "Öl"
        ],
        "steps": [
          "Bulgur nach Anleitung einweichen und überschüssiges Wasser ausdrücken.",
          "Die Hälfte des Fleisches mit Bulgur, fein geriebener Zwiebel und Gewürzen mischen.",
          "Restliches Fleisch mit gehackter Zwiebel, Gewürzen und Pinienkernen durchbraten.",
          "Die Hälfte der Bulgurmischung in einer gefetteten Form verteilen, Füllung daraufgeben und mit dem Rest bedecken. Mit Öl bestreichen.",
          "Bei 190 °C goldbraun backen, bis die Fleischmasse mindestens 71 °C erreicht."
        ]
      },
      "variants": [
        "Frittierte Kibbeh und Kibbeh in Joghurtsauce sind weitere Varianten."
      ],
      "serving": [
        "Mit Joghurt und Fattoush servieren."
      ],
      "commonMistakes": [
        "Keinen groben Bulgur verwenden, ohne den Teig anzupassen."
      ]
    }
  },
  "fattoush": {
    "en": {
      "overview": "Tomatoes, cucumber and herbs are mixed with a tangy dressing and toasted pieces of bread.",
      "history": "Fattoush is known in Levantine food culture, including Lebanon, and is a way to use leftover bread.",
      "flavor": "Fresh, tangy, herbaceous and crisp.",
      "technique": "Add the bread just before serving to preserve its crispness.",
      "essentials": [
        "2 pita breads",
        "3 tomatoes",
        "1 cucumber"
      ],
      "recipe": {
        "label": "Home version",
        "yield": "approx. 4 servings",
        "time": "approx. 25 min",
        "ingredients": [
          "2 pita breads",
          "3 tomatoes",
          "1 cucumber",
          "6 radishes",
          "1 little gem lettuce",
          "parsley",
          "mint",
          "2 tbsp lemon juice",
          "3 tbsp olive oil",
          "1 tsp sumac"
        ],
        "steps": [
          "Tear the bread into pieces, toss with a little oil and toast in the oven until crisp.",
          "Wash and cut the vegetables, and chop the herbs.",
          "Whisk lemon juice, oil, sumac and salt into a dressing.",
          "Mix the salad with the dressing and fold in the bread when serving."
        ]
      },
      "variants": [
        "Pomegranate molasses can add extra acidity and sweetness."
      ],
      "serving": [
        "Serve with grilled food or mezze."
      ],
      "commonMistakes": [
        "Do not let the bread soak in the dressing for long."
      ]
    },
    "fr": {
      "overview": "Les tomates, le concombre et les herbes sont mélangés à une vinaigrette acidulée et à des morceaux de pain grillés.",
      "history": "Le fattoush est connu dans la cuisine levantine, notamment au Liban, et permet d’utiliser les restes de pain.",
      "flavor": "Frais, acidulé, herbacé et croquant.",
      "technique": "Ajouter le pain juste avant de servir pour préserver son croustillant.",
      "essentials": [
        "2 pains pita",
        "3 tomates",
        "1 concombre"
      ],
      "recipe": {
        "label": "Version maison",
        "yield": "env. 4 portions",
        "time": "env. 25 min",
        "ingredients": [
          "2 pains pita",
          "3 tomates",
          "1 concombre",
          "6 radis",
          "1 laitue sucrine",
          "persil",
          "menthe",
          "2 c. à soupe de jus de citron",
          "3 c. à soupe d’huile d’olive",
          "1 c. à café de sumac"
        ],
        "steps": [
          "Déchirer le pain en morceaux, mélanger avec un peu d’huile et faire griller au four jusqu’à ce qu’il soit croustillant.",
          "Laver et couper les légumes, puis hacher les herbes.",
          "Fouetter jus de citron, huile, sumac et sel pour préparer la vinaigrette.",
          "Mélanger la salade avec la vinaigrette et incorporer le pain au moment de servir."
        ]
      },
      "variants": [
        "La mélasse de grenade peut apporter davantage d’acidité et de douceur."
      ],
      "serving": [
        "Servir avec des grillades ou des mezzés."
      ],
      "commonMistakes": [
        "Ne pas laisser le pain tremper longtemps dans la vinaigrette."
      ]
    },
    "pt": {
      "overview": "Tomate, pepino e ervas são misturados com um molho ácido e pedaços de pão torrado.",
      "history": "O fattoush é conhecido na gastronomia levantina, nomeadamente no Líbano, e permite aproveitar sobras de pão.",
      "flavor": "Fresco, ácido, herbáceo e estaladiço.",
      "technique": "Juntar o pão imediatamente antes de servir para manter a textura estaladiça.",
      "essentials": [
        "2 pães pita",
        "3 tomates",
        "1 pepino"
      ],
      "recipe": {
        "label": "Versão caseira",
        "yield": "cerca de 4 porções",
        "time": "cerca de 25 min",
        "ingredients": [
          "2 pães pita",
          "3 tomates",
          "1 pepino",
          "6 rabanetes",
          "1 alface-coração",
          "salsa",
          "hortelã",
          "2 colheres de sopa de sumo de limão",
          "3 colheres de sopa de azeite",
          "1 colher de chá de sumagre"
        ],
        "steps": [
          "Rasgar o pão em pedaços, envolver num pouco de óleo e torrar no forno até ficar estaladiço.",
          "Lavar e cortar os legumes e picar as ervas.",
          "Bater sumo de limão, azeite, sumagre e sal para preparar o molho.",
          "Misturar a salada com o molho e envolver o pão ao servir."
        ]
      },
      "variants": [
        "O melaço de romã pode acrescentar acidez e doçura."
      ],
      "serving": [
        "Servir com grelhados ou mezze."
      ],
      "commonMistakes": [
        "Não deixar o pão muito tempo a absorver o molho."
      ]
    },
    "es": {
      "overview": "Tomate, pepino y hierbas se mezclan con un aliño ácido y trozos de pan tostado.",
      "history": "El fattoush es conocido en la gastronomía levantina, especialmente en Líbano, y permite aprovechar el pan sobrante.",
      "flavor": "Fresco, ácido, herbáceo y crujiente.",
      "technique": "Añadir el pan justo antes de servir para conservar su textura crujiente.",
      "essentials": [
        "2 panes de pita",
        "3 tomates",
        "1 pepino"
      ],
      "recipe": {
        "label": "Versión casera",
        "yield": "aprox. 4 raciones",
        "time": "aprox. 25 min",
        "ingredients": [
          "2 panes de pita",
          "3 tomates",
          "1 pepino",
          "6 rábanos",
          "1 cogollo de lechuga",
          "perejil",
          "menta",
          "2 cucharadas de zumo de limón",
          "3 cucharadas de aceite de oliva",
          "1 cucharadita de zumaque"
        ],
        "steps": [
          "Trocear el pan con las manos, mezclar con un poco de aceite y tostar en el horno hasta que esté crujiente.",
          "Lavar y cortar las verduras y picar las hierbas.",
          "Batir zumo de limón, aceite, zumaque y sal para preparar el aliño.",
          "Mezclar la ensalada con el aliño e incorporar el pan al servir."
        ]
      },
      "variants": [
        "La melaza de granada puede aportar acidez y dulzor adicionales."
      ],
      "serving": [
        "Servir con alimentos a la parrilla o mezze."
      ],
      "commonMistakes": [
        "No dejar el pan mucho tiempo en el aliño."
      ]
    },
    "de": {
      "overview": "Tomaten, Gurke und Kräuter werden mit einem säuerlichen Dressing und gerösteten Brotstücken gemischt.",
      "history": "Fattoush ist in der levantinischen Küche bekannt, unter anderem im Libanon, und dient der Verwertung von Brotresten.",
      "flavor": "Frisch, säuerlich, kräuterbetont und knusprig.",
      "technique": "Brot erst kurz vor dem Servieren zugeben, damit es knusprig bleibt.",
      "essentials": [
        "2 Pitabrote",
        "3 Tomaten",
        "1 Gurke"
      ],
      "recipe": {
        "label": "Hausgemachte Variante",
        "yield": "ca. 4 Portionen",
        "time": "ca. 25 Min.",
        "ingredients": [
          "2 Pitabrote",
          "3 Tomaten",
          "1 Gurke",
          "6 Radieschen",
          "1 Romanasalatherz",
          "Petersilie",
          "Minze",
          "2 EL Zitronensaft",
          "3 EL Olivenöl",
          "1 TL Sumach"
        ],
        "steps": [
          "Brot in Stücke reißen, mit etwas Öl mischen und im Ofen knusprig rösten.",
          "Gemüse waschen und schneiden, Kräuter hacken.",
          "Zitronensaft, Öl, Sumach und Salz zu einem Dressing verrühren.",
          "Salat mit dem Dressing mischen und Brot beim Servieren unterheben."
        ]
      },
      "variants": [
        "Granatapfelmelasse kann zusätzliche Säure und Süße bringen."
      ],
      "serving": [
        "Zu Grillgerichten oder Mezze servieren."
      ],
      "commonMistakes": [
        "Brot nicht lange im Dressing ziehen lassen."
      ]
    }
  },
  "masgouf": {
    "en": {
      "overview": "The fish is opened flat and cooked slowly near embers; at home it can be prepared on a covered grill.",
      "history": "Masgouf is particularly associated with Baghdad and the Tigris River and is often described as Iraq's national dish.",
      "flavor": "Juicy fish with a roasted surface and fresh citrus.",
      "technique": "Use indirect grill heat and adjust cooking time to the thickness of the fish.",
      "essentials": [
        "1 whole cleaned carp or other suitable whole fish (approx. 1.2 kg)",
        "2 tbsp oil",
        "1 tsp turmeric"
      ],
      "recipe": {
        "label": "Home version",
        "yield": "approx. 4 servings",
        "time": "approx. 60 min",
        "ingredients": [
          "1 whole cleaned carp or other suitable whole fish (approx. 1.2 kg)",
          "2 tbsp oil",
          "1 tsp turmeric",
          "salt and pepper",
          "1 lemon",
          "2 tomatoes",
          "1 onion"
        ],
        "steps": [
          "Ask the fishmonger to open the fish so it lies flat.",
          "Brush with oil and season with salt, pepper and turmeric.",
          "Grill over indirect heat with the lid closed until the fish is cooked through, approximately 63 °C in the thickest part.",
          "Serve with lemon, tomatoes and onion."
        ]
      },
      "variants": [
        "Tomato-based toppings and tamarind are used in some versions."
      ],
      "serving": [
        "Serve with flatbread, herbs and vegetables."
      ],
      "commonMistakes": [
        "Do not place thick fish directly over high heat throughout cooking."
      ]
    },
    "fr": {
      "overview": "Le poisson est ouvert à plat et cuit lentement près des braises ; à la maison, il peut être préparé sur un gril avec couvercle.",
      "history": "Le masgouf est particulièrement associé à Bagdad et au Tigre, et souvent présenté comme le plat national irakien.",
      "flavor": "Poisson juteux à la surface grillée, avec une fraîcheur d’agrumes.",
      "technique": "Utiliser la chaleur indirecte du gril et adapter le temps de cuisson à l’épaisseur du poisson.",
      "essentials": [
        "1 carpe entière nettoyée ou autre poisson entier adapté (env. 1,2 kg)",
        "2 c. à soupe d’huile",
        "1 c. à café de curcuma"
      ],
      "recipe": {
        "label": "Version maison",
        "yield": "env. 4 portions",
        "time": "env. 60 min",
        "ingredients": [
          "1 carpe entière nettoyée ou autre poisson entier adapté (env. 1,2 kg)",
          "2 c. à soupe d’huile",
          "1 c. à café de curcuma",
          "sel et poivre",
          "1 citron",
          "2 tomates",
          "1 oignon"
        ],
        "steps": [
          "Demander au poissonnier d’ouvrir le poisson pour qu’il puisse être posé à plat.",
          "Badigeonner d’huile et assaisonner de sel, poivre et curcuma.",
          "Griller à chaleur indirecte, couvercle fermé, jusqu’à cuisson complète, environ 63 °C dans la partie la plus épaisse.",
          "Servir avec citron, tomates et oignon."
        ]
      },
      "variants": [
        "Une garniture à base de tomates et du tamarin sont utilisés dans certaines variantes."
      ],
      "serving": [
        "Servir avec du pain plat, des herbes et des légumes."
      ],
      "commonMistakes": [
        "Ne pas placer un poisson épais directement sur une chaleur forte pendant toute la cuisson."
      ]
    },
    "pt": {
      "overview": "O peixe é aberto e cozinhado lentamente perto das brasas; em casa, pode preparar-se num grelhador com tampa.",
      "history": "O masgouf está especialmente associado a Bagdade e ao rio Tigre e é frequentemente descrito como o prato nacional do Iraque.",
      "flavor": "Peixe suculento com superfície tostada e frescura cítrica.",
      "technique": "Utilizar calor indireto e adaptar o tempo de cozedura à espessura do peixe.",
      "essentials": [
        "1 carpa inteira limpa ou outro peixe inteiro adequado (cerca de 1,2 kg)",
        "2 colheres de sopa de óleo",
        "1 colher de chá de curcuma"
      ],
      "recipe": {
        "label": "Versão caseira",
        "yield": "cerca de 4 porções",
        "time": "cerca de 60 min",
        "ingredients": [
          "1 carpa inteira limpa ou outro peixe inteiro adequado (cerca de 1,2 kg)",
          "2 colheres de sopa de óleo",
          "1 colher de chá de curcuma",
          "sal e pimenta",
          "1 limão",
          "2 tomates",
          "1 cebola"
        ],
        "steps": [
          "Pedir ao peixeiro que abra o peixe de modo a ficar espalmado.",
          "Pincelar com óleo e temperar com sal, pimenta e curcuma.",
          "Grelhar com calor indireto e tampa até o peixe estar bem cozinhado, cerca de 63 °C na parte mais espessa.",
          "Servir com limão, tomate e cebola."
        ]
      },
      "variants": [
        "Algumas variantes utilizam uma cobertura de tomate e tamarindo."
      ],
      "serving": [
        "Servir com pão achatado, ervas e legumes."
      ],
      "commonMistakes": [
        "Não colocar peixe espesso diretamente sobre calor forte durante toda a cozedura."
      ]
    },
    "es": {
      "overview": "El pescado se abre y se cocina lentamente cerca de las brasas; en casa puede prepararse en una parrilla con tapa.",
      "history": "El masgouf se asocia especialmente con Bagdad y el río Tigris y suele describirse como el plato nacional de Irak.",
      "flavor": "Pescado jugoso con superficie tostada y frescura cítrica.",
      "technique": "Utilizar calor indirecto de la parrilla y adaptar el tiempo de cocción al grosor del pescado.",
      "essentials": [
        "1 carpa entera limpia u otro pescado entero adecuado (aprox. 1,2 kg)",
        "2 cucharadas de aceite",
        "1 cucharadita de cúrcuma"
      ],
      "recipe": {
        "label": "Versión casera",
        "yield": "aprox. 4 raciones",
        "time": "aprox. 60 min",
        "ingredients": [
          "1 carpa entera limpia u otro pescado entero adecuado (aprox. 1,2 kg)",
          "2 cucharadas de aceite",
          "1 cucharadita de cúrcuma",
          "sal y pimienta",
          "1 limón",
          "2 tomates",
          "1 cebolla"
        ],
        "steps": [
          "Pedir al pescadero que abra el pescado para que quede plano.",
          "Pincelar con aceite y sazonar con sal, pimienta y cúrcuma.",
          "Asar con calor indirecto y tapa hasta que el pescado esté bien hecho, aproximadamente 63 °C en la parte más gruesa.",
          "Servir con limón, tomates y cebolla."
        ]
      },
      "variants": [
        "En algunas variantes se utilizan una cobertura de tomate y tamarindo."
      ],
      "serving": [
        "Servir con pan plano, hierbas y verduras."
      ],
      "commonMistakes": [
        "No colocar pescado grueso directamente sobre calor intenso durante toda la cocción."
      ]
    },
    "de": {
      "overview": "Der Fisch wird aufgeklappt und langsam nahe der Glut gegart; zu Hause ist die Zubereitung auf einem Grill mit Deckel möglich.",
      "history": "Masgouf wird besonders mit Bagdad und dem Tigris verbunden und oft als irakisches Nationalgericht bezeichnet.",
      "flavor": "Saftiger Fisch mit gerösteter Oberfläche und frischer Zitrusnote.",
      "technique": "Indirekte Grillhitze nutzen und die Garzeit an die Dicke des Fisches anpassen.",
      "essentials": [
        "1 ganzer ausgenommener Karpfen oder anderer geeigneter ganzer Fisch (ca. 1,2 kg)",
        "2 EL Öl",
        "1 TL Kurkuma"
      ],
      "recipe": {
        "label": "Hausgemachte Variante",
        "yield": "ca. 4 Portionen",
        "time": "ca. 60 Min.",
        "ingredients": [
          "1 ganzer ausgenommener Karpfen oder anderer geeigneter ganzer Fisch (ca. 1,2 kg)",
          "2 EL Öl",
          "1 TL Kurkuma",
          "Salz und Pfeffer",
          "1 Zitrone",
          "2 Tomaten",
          "1 Zwiebel"
        ],
        "steps": [
          "Den Fischhändler bitten, den Fisch so aufzuschneiden, dass er flach liegt.",
          "Mit Öl bestreichen und mit Salz, Pfeffer und Kurkuma würzen.",
          "Bei indirekter Hitze mit geschlossenem Deckel grillen, bis der Fisch durchgegart ist, etwa 63 °C an der dicksten Stelle.",
          "Mit Zitrone, Tomaten und Zwiebel servieren."
        ]
      },
      "variants": [
        "Tomatenbasierte Auflagen und Tamarinde kommen in manchen Varianten vor."
      ],
      "serving": [
        "Mit Fladenbrot, Kräutern und Gemüse servieren."
      ],
      "commonMistakes": [
        "Dicken Fisch nicht während der gesamten Garzeit direkt über starke Hitze legen."
      ]
    }
  },
  "kabsa": {
    "en": {
      "overview": "Rice is cooked in aromatic spiced stock; chicken and tomatoes feature in many versions.",
      "history": "Kabsa is a central Saudi culinary tradition with regional variations.",
      "flavor": "Warmly spiced, rich and slightly tangy.",
      "technique": "Adjust the stock quantity to the rice and let the rice rest before serving.",
      "essentials": [
        "350 g basmati rice",
        "800 g chicken thighs",
        "1 onion"
      ],
      "recipe": {
        "label": "Home version",
        "yield": "approx. 4 servings",
        "time": "approx. 75 min",
        "ingredients": [
          "350 g basmati rice",
          "800 g chicken thighs",
          "1 onion",
          "2 tomatoes",
          "2 garlic cloves",
          "cardamom",
          "cinnamon",
          "cumin",
          "1 dried lime",
          "600 ml stock, approximately",
          "oil"
        ],
        "steps": [
          "Rinse the rice well.",
          "Sauté onion, garlic and spices, and lightly brown the chicken.",
          "Add tomatoes and stock and simmer the chicken until cooked through (at least 74 °C).",
          "Remove the chicken, cook the rice in a measured amount of stock under a lid until tender, then rest.",
          "Serve chicken over the rice, optionally after briefly browning under the grill."
        ]
      },
      "variants": [
        "Lamb and other meats are also used; the spice blend varies."
      ],
      "serving": [
        "Serve on a large platter with salad."
      ],
      "commonMistakes": [
        "Do not add too much stock without considering the type of rice."
      ]
    },
    "fr": {
      "overview": "Le riz cuit dans un bouillon aromatique aux épices ; le poulet et la tomate entrent dans de nombreuses variantes.",
      "history": "La kabsa est une tradition culinaire majeure d’Arabie saoudite, avec des variantes régionales.",
      "flavor": "Chaleureusement épicée, généreuse et légèrement acidulée.",
      "technique": "Adapter la quantité de bouillon au riz et laisser reposer celui-ci avant de servir.",
      "essentials": [
        "350 g de riz basmati",
        "800 g de cuisses de poulet",
        "1 oignon"
      ],
      "recipe": {
        "label": "Version maison",
        "yield": "env. 4 portions",
        "time": "env. 75 min",
        "ingredients": [
          "350 g de riz basmati",
          "800 g de cuisses de poulet",
          "1 oignon",
          "2 tomates",
          "2 gousses d’ail",
          "cardamome",
          "cannelle",
          "cumin",
          "1 citron vert séché",
          "600 ml de bouillon environ",
          "huile"
        ],
        "steps": [
          "Bien rincer le riz.",
          "Faire revenir oignon, ail et épices, puis faire légèrement dorer le poulet.",
          "Ajouter tomates et bouillon et laisser mijoter le poulet jusqu’à cuisson complète (au moins 74 °C).",
          "Retirer le poulet, cuire le riz à couvert dans une quantité mesurée de bouillon jusqu’à tendreté, puis laisser reposer.",
          "Servir le poulet sur le riz, éventuellement après l’avoir brièvement fait dorer sous le gril."
        ]
      },
      "variants": [
        "On utilise aussi de l’agneau et d’autres viandes ; le mélange d’épices varie."
      ],
      "serving": [
        "Servir dans un grand plat avec une salade."
      ],
      "commonMistakes": [
        "Ne pas ajouter trop de bouillon sans tenir compte du type de riz."
      ]
    },
    "pt": {
      "overview": "O arroz é cozido num caldo aromático com especiarias; frango e tomate fazem parte de muitas variantes.",
      "history": "A kabsa é uma tradição culinária central da Arábia Saudita, com variações regionais.",
      "flavor": "Com especiarias quentes, encorpado e ligeiramente ácido.",
      "technique": "Ajustar a quantidade de caldo ao arroz e deixá-lo repousar antes de servir.",
      "essentials": [
        "350 g de arroz basmati",
        "800 g de coxas de frango",
        "1 cebola"
      ],
      "recipe": {
        "label": "Versão caseira",
        "yield": "cerca de 4 porções",
        "time": "cerca de 75 min",
        "ingredients": [
          "350 g de arroz basmati",
          "800 g de coxas de frango",
          "1 cebola",
          "2 tomates",
          "2 dentes de alho",
          "cardamomo",
          "canela",
          "cominhos",
          "1 lima seca",
          "600 ml de caldo, aproximadamente",
          "óleo"
        ],
        "steps": [
          "Lavar bem o arroz.",
          "Refogar cebola, alho e especiarias e alourar ligeiramente o frango.",
          "Juntar tomate e caldo e cozinhar o frango em lume brando até estar bem cozinhado (pelo menos 74 °C).",
          "Retirar o frango, cozer o arroz numa quantidade medida de caldo com o tacho tapado até ficar tenro e deixar repousar.",
          "Servir o frango sobre o arroz, eventualmente depois de dourar brevemente no grill do forno."
        ]
      },
      "variants": [
        "Também se utiliza borrego e outras carnes; a mistura de especiarias varia."
      ],
      "serving": [
        "Servir numa travessa grande com salada."
      ],
      "commonMistakes": [
        "Não juntar caldo em excesso sem considerar o tipo de arroz."
      ]
    },
    "es": {
      "overview": "El arroz se cuece en caldo aromático con especias; el pollo y el tomate forman parte de muchas variantes.",
      "history": "La kabsa es una tradición culinaria central de Arabia Saudí, con variantes regionales.",
      "flavor": "Cálidamente especiada, intensa y ligeramente ácida.",
      "technique": "Ajustar la cantidad de caldo al arroz y dejar reposar el arroz antes de servir.",
      "essentials": [
        "350 g de arroz basmati",
        "800 g de muslos de pollo",
        "1 cebolla"
      ],
      "recipe": {
        "label": "Versión casera",
        "yield": "aprox. 4 raciones",
        "time": "aprox. 75 min",
        "ingredients": [
          "350 g de arroz basmati",
          "800 g de muslos de pollo",
          "1 cebolla",
          "2 tomates",
          "2 dientes de ajo",
          "cardamomo",
          "canela",
          "comino",
          "1 lima seca",
          "600 ml de caldo, aproximadamente",
          "aceite"
        ],
        "steps": [
          "Lavar bien el arroz.",
          "Sofreír cebolla, ajo y especias y dorar ligeramente el pollo.",
          "Añadir tomate y caldo y cocinar el pollo a fuego lento hasta que esté bien hecho (al menos 74 °C).",
          "Retirar el pollo, cocer el arroz tapado en una cantidad medida de caldo hasta que esté tierno y dejar reposar.",
          "Servir el pollo sobre el arroz, opcionalmente tras dorarlo brevemente bajo el grill."
        ]
      },
      "variants": [
        "También se utilizan cordero y otras carnes; la mezcla de especias varía."
      ],
      "serving": [
        "Servir en una fuente grande con ensalada."
      ],
      "commonMistakes": [
        "No añadir demasiado caldo sin tener en cuenta el tipo de arroz."
      ]
    },
    "de": {
      "overview": "Reis wird in aromatisch gewürzter Brühe gekocht; Hähnchen und Tomaten gehören zu vielen Varianten.",
      "history": "Kabsa ist eine zentrale saudische Küchentradition mit regionalen Varianten.",
      "flavor": "Warm gewürzt, gehaltvoll und leicht säuerlich.",
      "technique": "Brühemenge an den Reis anpassen und den Reis vor dem Servieren ruhen lassen.",
      "essentials": [
        "350 g Basmatireis",
        "800 g Hähnchenschenkel",
        "1 Zwiebel"
      ],
      "recipe": {
        "label": "Hausgemachte Variante",
        "yield": "ca. 4 Portionen",
        "time": "ca. 75 Min.",
        "ingredients": [
          "350 g Basmatireis",
          "800 g Hähnchenschenkel",
          "1 Zwiebel",
          "2 Tomaten",
          "2 Knoblauchzehen",
          "Kardamom",
          "Zimt",
          "Kreuzkümmel",
          "1 getrocknete Limette",
          "600 ml Brühe, ungefähr",
          "Öl"
        ],
        "steps": [
          "Reis gründlich waschen.",
          "Zwiebel, Knoblauch und Gewürze anschwitzen und Hähnchen leicht anbraten.",
          "Tomaten und Brühe zugeben und Hähnchen gar ziehen lassen (mindestens 74 °C).",
          "Hähnchen herausnehmen, Reis in abgemessener Brühe zugedeckt weich kochen und ruhen lassen.",
          "Hähnchen auf dem Reis servieren, gegebenenfalls zuvor kurz unter dem Grill bräunen."
        ]
      },
      "variants": [
        "Auch Lamm und andere Fleischsorten werden verwendet; die Gewürzmischung variiert."
      ],
      "serving": [
        "Auf einer großen Platte mit Salat servieren."
      ],
      "commonMistakes": [
        "Nicht zu viel Brühe zugeben, ohne die Reissorte zu berücksichtigen."
      ]
    }
  },
  "mandi": {
    "en": {
      "overview": "Traditional mandi is prepared in a closed oven or pit. The home version uses an oven and does not fully reproduce the traditional smoky flavour.",
      "history": "Mandi is particularly associated with Hadramaut in Yemen and is widespread across the Arabian Peninsula.",
      "flavor": "Mildly spiced, juicy and aromatic.",
      "technique": "Cook the meat over the rice with controlled heat so that the meat juices add flavour.",
      "essentials": [
        "350 g basmati rice",
        "800 g chicken thighs",
        "1 onion"
      ],
      "recipe": {
        "label": "Home version",
        "yield": "approx. 4 servings",
        "time": "approx. 80 min",
        "ingredients": [
          "350 g basmati rice",
          "800 g chicken thighs",
          "1 onion",
          "cardamom",
          "cumin",
          "turmeric",
          "cinnamon",
          "600 ml stock, approximately",
          "oil",
          "salt"
        ],
        "steps": [
          "Rinse the rice and sauté onion and spices in a little oil.",
          "Spread rice, onion and an appropriate amount of stock in an ovenproof dish.",
          "Season the chicken and place it on a rack above the dish or directly on the rice.",
          "Cover loosely with foil and bake at 190 °C until the rice is tender and the chicken reaches at least 74 °C. Remove the foil towards the end for a golden surface.",
          "Let the dish rest briefly before serving."
        ]
      },
      "variants": [
        "Lamb is also common. A traditional pit oven gives a different aroma from a conventional oven."
      ],
      "serving": [
        "Serve with tomato and chilli sauce."
      ],
      "commonMistakes": [
        "Do not use glowing charcoal indoors to imitate smoky flavour."
      ]
    },
    "fr": {
      "overview": "Le mandi traditionnel est préparé dans un four fermé ou une fosse. La version maison utilise un four et ne reproduit pas entièrement la saveur fumée traditionnelle.",
      "history": "Le mandi est particulièrement associé à l’Hadramaout, au Yémen, et largement répandu dans la péninsule Arabique.",
      "flavor": "Légèrement épicé, juteux et aromatique.",
      "technique": "Cuire la viande au-dessus du riz à chaleur maîtrisée pour que son jus parfume le riz.",
      "essentials": [
        "350 g de riz basmati",
        "800 g de cuisses de poulet",
        "1 oignon"
      ],
      "recipe": {
        "label": "Version maison",
        "yield": "env. 4 portions",
        "time": "env. 80 min",
        "ingredients": [
          "350 g de riz basmati",
          "800 g de cuisses de poulet",
          "1 oignon",
          "cardamome",
          "cumin",
          "curcuma",
          "cannelle",
          "600 ml de bouillon environ",
          "huile",
          "sel"
        ],
        "steps": [
          "Rincer le riz et faire revenir l’oignon et les épices dans un peu d’huile.",
          "Répartir le riz, l’oignon et une quantité adaptée de bouillon dans un plat allant au four.",
          "Assaisonner le poulet et le placer sur une grille au-dessus du plat ou directement sur le riz.",
          "Couvrir sans serrer de papier aluminium et cuire à 190 °C jusqu’à ce que le riz soit tendre et le poulet atteigne au moins 74 °C. Retirer le papier en fin de cuisson pour obtenir une surface dorée.",
          "Laisser reposer brièvement avant de servir."
        ]
      },
      "variants": [
        "L’agneau est aussi courant. Le four traditionnel en fosse donne un arôme différent de celui d’un four ordinaire."
      ],
      "serving": [
        "Servir avec une sauce à la tomate et au piment."
      ],
      "commonMistakes": [
        "Ne pas utiliser de charbon incandescent à l’intérieur pour imiter la saveur fumée."
      ]
    },
    "pt": {
      "overview": "O mandi tradicional é preparado num forno fechado ou numa cova. A versão caseira usa um forno convencional e não reproduz totalmente o sabor fumado tradicional.",
      "history": "O mandi está especialmente associado a Hadramaut, no Iémen, e é muito difundido na Península Arábica.",
      "flavor": "Suavemente condimentado, suculento e aromático.",
      "technique": "Assar a carne sobre o arroz com calor controlado para que os seus sucos lhe deem sabor.",
      "essentials": [
        "350 g de arroz basmati",
        "800 g de coxas de frango",
        "1 cebola"
      ],
      "recipe": {
        "label": "Versão caseira",
        "yield": "cerca de 4 porções",
        "time": "cerca de 80 min",
        "ingredients": [
          "350 g de arroz basmati",
          "800 g de coxas de frango",
          "1 cebola",
          "cardamomo",
          "cominhos",
          "curcuma",
          "canela",
          "600 ml de caldo, aproximadamente",
          "óleo",
          "sal"
        ],
        "steps": [
          "Lavar o arroz e refogar a cebola e as especiarias num pouco de óleo.",
          "Distribuir arroz, cebola e uma quantidade adequada de caldo num recipiente de forno.",
          "Temperar o frango e colocá-lo numa grelha sobre o recipiente ou diretamente sobre o arroz.",
          "Cobrir sem apertar com papel de alumínio e assar a 190 °C até o arroz ficar tenro e o frango atingir pelo menos 74 °C. Retirar o papel perto do final para dourar a superfície.",
          "Deixar repousar brevemente antes de servir."
        ]
      },
      "variants": [
        "O borrego também é comum. O forno tradicional em cova dá um aroma diferente do forno convencional."
      ],
      "serving": [
        "Servir com molho de tomate e malagueta."
      ],
      "commonMistakes": [
        "Não utilizar carvão em brasa no interior para imitar o sabor fumado."
      ]
    },
    "es": {
      "overview": "El mandi tradicional se prepara en un horno cerrado o un hoyo. La versión casera utiliza un horno y no reproduce por completo el sabor ahumado tradicional.",
      "history": "El mandi se asocia especialmente con Hadramaut, en Yemen, y está muy extendido en la península arábiga.",
      "flavor": "Suavemente especiado, jugoso y aromático.",
      "technique": "Asar la carne sobre el arroz con calor controlado para que sus jugos aporten sabor.",
      "essentials": [
        "350 g de arroz basmati",
        "800 g de muslos de pollo",
        "1 cebolla"
      ],
      "recipe": {
        "label": "Versión casera",
        "yield": "aprox. 4 raciones",
        "time": "aprox. 80 min",
        "ingredients": [
          "350 g de arroz basmati",
          "800 g de muslos de pollo",
          "1 cebolla",
          "cardamomo",
          "comino",
          "cúrcuma",
          "canela",
          "600 ml de caldo, aproximadamente",
          "aceite",
          "sal"
        ],
        "steps": [
          "Lavar el arroz y sofreír la cebolla y las especias en un poco de aceite.",
          "Distribuir arroz, cebolla y una cantidad adecuada de caldo en una fuente para horno.",
          "Sazonar el pollo y colocarlo en una rejilla sobre la fuente o directamente sobre el arroz.",
          "Cubrir sin apretar con papel de aluminio y hornear a 190 °C hasta que el arroz esté tierno y el pollo alcance al menos 74 °C. Retirar el papel al final para dorar la superficie.",
          "Dejar reposar brevemente antes de servir."
        ]
      },
      "variants": [
        "El cordero también es habitual. El horno tradicional de fosa proporciona un aroma diferente del horno convencional."
      ],
      "serving": [
        "Servir con salsa de tomate y chile."
      ],
      "commonMistakes": [
        "No utilizar carbón incandescente en interiores para imitar el sabor ahumado."
      ]
    },
    "de": {
      "overview": "Traditionelles Mandi wird in einem geschlossenen Ofen oder einer Grube zubereitet. Die Hausvariante nutzt einen Backofen und bildet das traditionelle Raucharoma nicht vollständig nach.",
      "history": "Mandi wird besonders mit Hadramaut im Jemen verbunden und ist auf der Arabischen Halbinsel weit verbreitet.",
      "flavor": "Mild gewürzt, saftig und aromatisch.",
      "technique": "Fleisch bei kontrollierter Hitze über dem Reis garen, damit der Fleischsaft Geschmack verleiht.",
      "essentials": [
        "350 g Basmatireis",
        "800 g Hähnchenschenkel",
        "1 Zwiebel"
      ],
      "recipe": {
        "label": "Hausgemachte Variante",
        "yield": "ca. 4 Portionen",
        "time": "ca. 80 Min.",
        "ingredients": [
          "350 g Basmatireis",
          "800 g Hähnchenschenkel",
          "1 Zwiebel",
          "Kardamom",
          "Kreuzkümmel",
          "Kurkuma",
          "Zimt",
          "600 ml Brühe, ungefähr",
          "Öl",
          "Salz"
        ],
        "steps": [
          "Reis waschen und Zwiebel und Gewürze in etwas Öl anschwitzen.",
          "Reis, Zwiebel und eine passende Brühemenge in einer ofenfesten Form verteilen.",
          "Hähnchen würzen und auf einen Rost über der Form oder direkt auf den Reis legen.",
          "Locker mit Alufolie abdecken und bei 190 °C backen, bis der Reis weich ist und das Hähnchen mindestens 74 °C erreicht. Folie gegen Ende für eine goldbraune Oberfläche entfernen.",
          "Vor dem Servieren kurz ruhen lassen."
        ]
      },
      "variants": [
        "Auch Lamm ist üblich. Ein traditioneller Grubenofen ergibt ein anderes Aroma als ein gewöhnlicher Backofen."
      ],
      "serving": [
        "Mit Tomaten-Chili-Sauce servieren."
      ],
      "commonMistakes": [
        "Keine glühende Holzkohle in Innenräumen verwenden, um Raucharoma nachzuahmen."
      ]
    }
  }
} as const satisfies Record<string, Record<InternationalSummaryLocale, ArticleBody>>;
