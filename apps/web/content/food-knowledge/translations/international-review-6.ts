import type { FoodKnowledgeArticle } from "../types.ts";
import type { InternationalSummaryLocale } from "../../../lib/international-summary-drafts.ts";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Review-only translations of American and Peruvian dishes.
export const draftInternationalArticles6 = {
  "pulled-pork": {
    "en": {
      "overview": "Pork shoulder or neck is cooked slowly until the connective tissue becomes tender.",
      "history": "Pulled pork is a familiar part of American barbecue culture, with regional sauces and cooking methods.",
      "flavor": "Rich, tender and spiced; smoky when traditionally smoked.",
      "technique": "Choose a cut with connective tissue and fat, and cook until tender enough to shred.",
      "essentials": [
        "1 kg pork shoulder or neck",
        "2 tsp paprika",
        "1 tsp pepper"
      ],
      "recipe": {
        "label": "Home version",
        "yield": "approx. 4 servings",
        "time": "approx. 5–6 hours",
        "ingredients": [
          "1 kg pork shoulder or neck",
          "2 tsp paprika",
          "1 tsp pepper",
          "1 tsp garlic powder",
          "salt",
          "1 dl apple juice",
          "2 tbsp cider vinegar",
          "barbecue sauce to taste"
        ],
        "steps": [
          "Rub the meat with the spices.",
          "Place in an ovenproof pot with apple juice and vinegar, cover and cook at 150 °C.",
          "Cook until the meat pulls apart easily, often 4–6 hours depending on size.",
          "Rest, shred with forks and mix with some cooking juices and your chosen sauce."
        ]
      },
      "variants": [
        "Vinegar-based and tomato-based sauces give different profiles. Oven cooking reproduces the tenderness, not the smoking."
      ],
      "serving": [
        "Serve in a bun with coleslaw or on a plate."
      ],
      "commonMistakes": [
        "Do not stop cooking merely because the meat has reached a safe minimum temperature; it must also become tender."
      ]
    },
    "fr": {
      "overview": "L’épaule ou l’échine de porc cuit lentement jusqu’à ce que les tissus conjonctifs s’attendrissent.",
      "history": "Le pulled pork fait partie de la culture américaine du barbecue, avec des sauces et des méthodes de cuisson régionales.",
      "flavor": "Riche, tendre et épicé ; fumé lors d’une cuisson traditionnelle au fumoir.",
      "technique": "Choisir un morceau riche en tissus conjonctifs et en graisse et le cuire jusqu’à pouvoir l’effilocher.",
      "essentials": [
        "1 kg d’épaule ou d’échine de porc",
        "2 c. à café de paprika",
        "1 c. à café de poivre"
      ],
      "recipe": {
        "label": "Version maison",
        "yield": "env. 4 portions",
        "time": "env. 5–6 heures",
        "ingredients": [
          "1 kg d’épaule ou d’échine de porc",
          "2 c. à café de paprika",
          "1 c. à café de poivre",
          "1 c. à café d’ail en poudre",
          "sel",
          "1 dl de jus de pomme",
          "2 c. à soupe de vinaigre de cidre",
          "sauce barbecue selon le goût"
        ],
        "steps": [
          "Frotter la viande avec les épices.",
          "Placer dans une cocotte allant au four avec le jus de pomme et le vinaigre, couvrir et cuire à 150 °C.",
          "Cuire jusqu’à ce que la viande s’effiloche facilement, souvent 4–6 heures selon la taille.",
          "Laisser reposer, effilocher à la fourchette et mélanger avec un peu de jus de cuisson et la sauce choisie."
        ]
      },
      "variants": [
        "Les sauces au vinaigre ou à la tomate offrent des profils différents. La cuisson au four reproduit la tendreté, pas le fumage."
      ],
      "serving": [
        "Servir dans un petit pain avec une salade de chou ou à l’assiette."
      ],
      "commonMistakes": [
        "Ne pas arrêter la cuisson dès que la température minimale de sécurité est atteinte ; la viande doit aussi être tendre."
      ]
    },
    "pt": {
      "overview": "A pá ou o cachaço de porco é cozinhado lentamente até o tecido conjuntivo ficar tenro.",
      "history": "O pulled pork faz parte da cultura americana de barbecue, com molhos e métodos de confeção regionais.",
      "flavor": "Encorpado, tenro e temperado; com notas fumadas na confeção tradicional.",
      "technique": "Escolher um corte com tecido conjuntivo e gordura e cozinhar até poder desfiá-lo.",
      "essentials": [
        "1 kg de pá ou cachaço de porco",
        "2 colheres de chá de paprika",
        "1 colher de chá de pimenta"
      ],
      "recipe": {
        "label": "Versão caseira",
        "yield": "cerca de 4 porções",
        "time": "cerca de 5–6 horas",
        "ingredients": [
          "1 kg de pá ou cachaço de porco",
          "2 colheres de chá de paprika",
          "1 colher de chá de pimenta",
          "1 colher de chá de alho em pó",
          "sal",
          "1 dl de sumo de maçã",
          "2 colheres de sopa de vinagre de sidra",
          "molho barbecue a gosto"
        ],
        "steps": [
          "Esfregar a carne com as especiarias.",
          "Colocar num tacho próprio para forno com o sumo de maçã e o vinagre, tapar e cozinhar a 150 °C.",
          "Cozinhar até a carne se desfazer facilmente, muitas vezes 4–6 horas, consoante o tamanho.",
          "Deixar repousar, desfiar com garfos e misturar com um pouco do suco da cozedura e o molho escolhido."
        ]
      },
      "variants": [
        "Os molhos à base de vinagre e de tomate dão perfis diferentes. O forno reproduz a textura tenra, não a fumagem."
      ],
      "serving": [
        "Servir no pão com salada de couve ou no prato."
      ],
      "commonMistakes": [
        "Não terminar a cozedura só porque a carne atingiu a temperatura mínima de segurança; deve também ficar tenra."
      ]
    },
    "es": {
      "overview": "La paleta o el cuello de cerdo se cocinan lentamente hasta que el tejido conjuntivo se ablanda.",
      "history": "El pulled pork forma parte de la cultura estadounidense de la barbacoa, con salsas y métodos regionales.",
      "flavor": "Intenso, tierno y especiado; ahumado en la preparación tradicional.",
      "technique": "Elegir un corte con tejido conjuntivo y grasa y cocinar hasta que pueda desmenuzarse.",
      "essentials": [
        "1 kg de paleta o cuello de cerdo",
        "2 cucharaditas de pimentón",
        "1 cucharadita de pimienta"
      ],
      "recipe": {
        "label": "Versión casera",
        "yield": "aprox. 4 raciones",
        "time": "aprox. 5–6 horas",
        "ingredients": [
          "1 kg de paleta o cuello de cerdo",
          "2 cucharaditas de pimentón",
          "1 cucharadita de pimienta",
          "1 cucharadita de ajo en polvo",
          "sal",
          "1 dl de zumo de manzana",
          "2 cucharadas de vinagre de sidra",
          "salsa barbacoa al gusto"
        ],
        "steps": [
          "Frotar la carne con las especias.",
          "Colocar en una cazuela apta para horno con el zumo y el vinagre, tapar y cocinar a 150 °C.",
          "Cocinar hasta que la carne se desmenuce fácilmente, normalmente 4–6 horas según el tamaño.",
          "Dejar reposar, desmenuzar con tenedores y mezclar con un poco de jugo de cocción y la salsa elegida."
        ]
      },
      "variants": [
        "Las salsas de vinagre y de tomate dan perfiles distintos. El horno reproduce la ternura, no el ahumado."
      ],
      "serving": [
        "Servir en pan con ensalada de col o en plato."
      ],
      "commonMistakes": [
        "No terminar la cocción solo porque la carne haya alcanzado la temperatura mínima segura; también debe estar tierna."
      ]
    },
    "de": {
      "overview": "Schweineschulter oder -nacken wird langsam gegart, bis das Bindegewebe weich wird.",
      "history": "Pulled Pork gehört zur amerikanischen Barbecuekultur mit regional unterschiedlichen Saucen und Garmethoden.",
      "flavor": "Gehaltvoll, zart und würzig; beim traditionellen Räuchern mit Raucharoma.",
      "technique": "Ein Stück mit Bindegewebe und Fett wählen und garen, bis es sich zerpflücken lässt.",
      "essentials": [
        "1 kg Schweineschulter oder Schweinenacken",
        "2 TL Paprikapulver",
        "1 TL Pfeffer"
      ],
      "recipe": {
        "label": "Hausgemachte Variante",
        "yield": "ca. 4 Portionen",
        "time": "ca. 5–6 Stunden",
        "ingredients": [
          "1 kg Schweineschulter oder Schweinenacken",
          "2 TL Paprikapulver",
          "1 TL Pfeffer",
          "1 TL Knoblauchpulver",
          "Salz",
          "1 dl Apfelsaft",
          "2 EL Apfelessig",
          "Barbecuesauce nach Geschmack"
        ],
        "steps": [
          "Fleisch mit den Gewürzen einreiben.",
          "Mit Apfelsaft und Essig in einen ofenfesten Topf geben, abdecken und bei 150 °C garen.",
          "Garen, bis das Fleisch leicht zerfällt, je nach Größe oft 4–6 Stunden.",
          "Ruhen lassen, mit Gabeln zerpflücken und mit etwas Bratensaft und der gewünschten Sauce mischen."
        ]
      },
      "variants": [
        "Essig- und tomatenbasierte Saucen ergeben unterschiedliche Geschmacksprofile. Die Ofenvariante ahmt die Zartheit nach, nicht das Räuchern."
      ],
      "serving": [
        "Im Brötchen mit Krautsalat oder als Tellergericht servieren."
      ],
      "commonMistakes": [
        "Nicht aufhören zu garen, nur weil die sichere Mindesttemperatur erreicht ist; das Fleisch muss auch zart werden."
      ]
    }
  },
  "jambalaya": {
    "en": {
      "overview": "Rice is cooked in the same pot as aromatics, stock and other ingredients.",
      "history": "Jambalaya is a central Louisiana dish with both Cajun and Creole versions.",
      "flavor": "Rich, spicy and aromatic.",
      "technique": "Adjust the amount of stock to the rice and add shrimp late in cooking.",
      "essentials": [
        "300 g long-grain rice",
        "300 g boneless chicken thighs",
        "150 g andouille or other smoked sausage"
      ],
      "recipe": {
        "label": "Home version",
        "yield": "approx. 4 servings",
        "time": "approx. 50 min",
        "ingredients": [
          "300 g long-grain rice",
          "300 g boneless chicken thighs",
          "150 g andouille or other smoked sausage",
          "1 onion",
          "1 bell pepper",
          "2 celery stalks",
          "2 garlic cloves",
          "400 g tomatoes",
          "600 ml stock, approximately",
          "Cajun seasoning"
        ],
        "steps": [
          "Brown the chicken and sausage in a large pot.",
          "Sauté the onion, pepper, celery and garlic.",
          "Add tomatoes, rice, stock and seasoning and simmer covered.",
          "Cook until the rice is tender and chicken reaches at least 74 °C; adjust the stock if necessary."
        ]
      },
      "variants": [
        "Creole versions often include tomatoes, while many Cajun versions do not."
      ],
      "serving": [
        "Serve in deep plates with spring onions."
      ],
      "commonMistakes": [
        "Do not add so much stock that the rice becomes mushy."
      ]
    },
    "fr": {
      "overview": "Le riz cuit dans la même marmite que les aromates, le bouillon et les autres ingrédients.",
      "history": "Le jambalaya est un plat emblématique de Louisiane, avec des variantes cajuns et créoles.",
      "flavor": "Généreux, épicé et aromatique.",
      "technique": "Adapter la quantité de bouillon au riz et ajouter les crevettes en fin de cuisson.",
      "essentials": [
        "300 g de riz à grains longs",
        "300 g de hauts de cuisse de poulet désossés",
        "150 g d’andouille louisianaise ou autre saucisse fumée"
      ],
      "recipe": {
        "label": "Version maison",
        "yield": "env. 4 portions",
        "time": "env. 50 min",
        "ingredients": [
          "300 g de riz à grains longs",
          "300 g de hauts de cuisse de poulet désossés",
          "150 g d’andouille louisianaise ou autre saucisse fumée",
          "1 oignon",
          "1 poivron",
          "2 branches de céleri",
          "2 gousses d’ail",
          "400 g de tomates",
          "600 ml de bouillon environ",
          "épices cajuns"
        ],
        "steps": [
          "Faire dorer le poulet et la saucisse dans une grande marmite.",
          "Faire revenir l’oignon, le poivron, le céleri et l’ail.",
          "Ajouter les tomates, le riz, le bouillon et les épices, puis laisser mijoter à couvert.",
          "Cuire jusqu’à ce que le riz soit tendre et le poulet atteigne au moins 74 °C ; ajuster le bouillon si nécessaire."
        ]
      },
      "variants": [
        "Les variantes créoles comportent souvent des tomates, contrairement à de nombreuses variantes cajuns."
      ],
      "serving": [
        "Servir dans des assiettes creuses avec des oignons nouveaux."
      ],
      "commonMistakes": [
        "Ne pas ajouter trop de bouillon au risque de rendre le riz pâteux."
      ]
    },
    "pt": {
      "overview": "O arroz coze no mesmo tacho que os aromáticos, o caldo e os restantes ingredientes.",
      "history": "A jambalaya é um prato emblemático da Louisiana, com variantes cajun e crioulas.",
      "flavor": "Encorpado, condimentado e aromático.",
      "technique": "Ajustar o caldo ao arroz e juntar o camarão perto do fim da cozedura.",
      "essentials": [
        "300 g de arroz de grão longo",
        "300 g de coxas de frango desossadas",
        "150 g de andouille ou outra salsicha fumada"
      ],
      "recipe": {
        "label": "Versão caseira",
        "yield": "cerca de 4 porções",
        "time": "cerca de 50 min",
        "ingredients": [
          "300 g de arroz de grão longo",
          "300 g de coxas de frango desossadas",
          "150 g de andouille ou outra salsicha fumada",
          "1 cebola",
          "1 pimento",
          "2 talos de aipo",
          "2 dentes de alho",
          "400 g de tomate",
          "600 ml de caldo, aproximadamente",
          "tempero cajun"
        ],
        "steps": [
          "Alourar o frango e a salsicha num tacho grande.",
          "Refogar a cebola, o pimento, o aipo e o alho.",
          "Juntar tomate, arroz, caldo e tempero e cozinhar em lume brando com o tacho tapado.",
          "Cozer até o arroz estar tenro e o frango atingir pelo menos 74 °C; ajustar o caldo se necessário."
        ]
      },
      "variants": [
        "As variantes crioulas usam frequentemente tomate, ao contrário de muitas variantes cajun."
      ],
      "serving": [
        "Servir em pratos fundos com cebolinha-verde."
      ],
      "commonMistakes": [
        "Não juntar tanto caldo que o arroz fique empapado."
      ]
    },
    "es": {
      "overview": "El arroz se cuece en la misma cazuela que los aromáticos, el caldo y los demás ingredientes.",
      "history": "La jambalaya es un plato emblemático de Luisiana con versiones cajún y criollas.",
      "flavor": "Intenso, especiado y aromático.",
      "technique": "Ajustar la cantidad de caldo al arroz y añadir las gambas al final de la cocción.",
      "essentials": [
        "300 g de arroz de grano largo",
        "300 g de contramuslos de pollo deshuesados",
        "150 g de andouille u otra salchicha ahumada"
      ],
      "recipe": {
        "label": "Versión casera",
        "yield": "aprox. 4 raciones",
        "time": "aprox. 50 min",
        "ingredients": [
          "300 g de arroz de grano largo",
          "300 g de contramuslos de pollo deshuesados",
          "150 g de andouille u otra salchicha ahumada",
          "1 cebolla",
          "1 pimiento",
          "2 ramas de apio",
          "2 dientes de ajo",
          "400 g de tomates",
          "600 ml de caldo, aproximadamente",
          "condimento cajún"
        ],
        "steps": [
          "Dorar el pollo y la salchicha en una cazuela grande.",
          "Sofreír la cebolla, el pimiento, el apio y el ajo.",
          "Añadir tomate, arroz, caldo y condimento y cocer a fuego lento con tapa.",
          "Cocinar hasta que el arroz esté tierno y el pollo alcance al menos 74 °C; ajustar el caldo si es necesario."
        ]
      },
      "variants": [
        "Las versiones criollas suelen incluir tomate, mientras que muchas cajún no lo llevan."
      ],
      "serving": [
        "Servir en platos hondos con cebolleta."
      ],
      "commonMistakes": [
        "No añadir tanto caldo que el arroz quede pastoso."
      ]
    },
    "de": {
      "overview": "Reis wird zusammen mit aromatischen Zutaten, Brühe und weiteren Zutaten in einem Topf gegart.",
      "history": "Jambalaya ist ein zentrales Gericht Louisianas mit Cajun- und kreolischen Varianten.",
      "flavor": "Gehaltvoll, würzig und aromatisch.",
      "technique": "Die Brühemenge an den Reis anpassen und Garnelen erst gegen Ende zugeben.",
      "essentials": [
        "300 g Langkornreis",
        "300 g Hähnchenoberkeulenfilet",
        "150 g Andouille oder andere geräucherte Wurst"
      ],
      "recipe": {
        "label": "Hausgemachte Variante",
        "yield": "ca. 4 Portionen",
        "time": "ca. 50 Min.",
        "ingredients": [
          "300 g Langkornreis",
          "300 g Hähnchenoberkeulenfilet",
          "150 g Andouille oder andere geräucherte Wurst",
          "1 Zwiebel",
          "1 Paprika",
          "2 Stangen Sellerie",
          "2 Knoblauchzehen",
          "400 g Tomaten",
          "600 ml Brühe, ungefähr",
          "Cajun-Gewürz"
        ],
        "steps": [
          "Hähnchen und Wurst in einem großen Topf anbraten.",
          "Zwiebel, Paprika, Sellerie und Knoblauch anschwitzen.",
          "Tomaten, Reis, Brühe und Gewürz zugeben und zugedeckt köcheln lassen.",
          "Garen, bis der Reis weich ist und das Hähnchen mindestens 74 °C erreicht; Brühemenge bei Bedarf anpassen."
        ]
      },
      "variants": [
        "Kreolische Varianten enthalten oft Tomaten, viele Cajun-Varianten hingegen nicht."
      ],
      "serving": [
        "In tiefen Tellern mit Frühlingszwiebeln servieren."
      ],
      "commonMistakes": [
        "Nicht so viel Brühe zugeben, dass der Reis matschig wird."
      ]
    }
  },
  "gumbo": {
    "en": {
      "overview": "Stock is built up with aromatic vegetables and a thickener; the dish is often served with rice on the side.",
      "history": "Gumbo reflects several culinary traditions of Louisiana and is the state's official dish.",
      "flavor": "Deep, aromatic and rich, with toasted notes from the roux.",
      "technique": "Stir flour and oil regularly over controlled heat until the desired colour is reached without burning.",
      "essentials": [
        "60 ml neutral oil",
        "60 g wheat flour",
        "1 onion"
      ],
      "recipe": {
        "label": "Home version",
        "yield": "approx. 4 servings",
        "time": "approx. 90 min",
        "ingredients": [
          "60 ml neutral oil",
          "60 g wheat flour",
          "1 onion",
          "1 bell pepper",
          "2 celery stalks",
          "2 garlic cloves",
          "600 g boneless chicken thighs",
          "200 g smoked sausage",
          "1.2 l stock",
          "thyme",
          "cooked rice to serve"
        ],
        "steps": [
          "Heat oil and flour in a heavy-bottomed pot. Stir carefully until the roux is nut-brown.",
          "Add chopped onion, pepper and celery and continue sautéing.",
          "Gradually add stock, then meat, sausage and seasoning.",
          "Simmer until the chicken is tender and cooked through, at least 74 °C."
        ]
      },
      "variants": [
        "Seafood gumbo and versions with okra or filé powder have different flavour profiles."
      ],
      "serving": [
        "Serve with cooked rice and spring onions."
      ],
      "commonMistakes": [
        "Do not use burnt roux; start again instead."
      ]
    },
    "fr": {
      "overview": "Le bouillon est enrichi de légumes aromatiques et d’un roux ; le plat est généralement accompagné de riz.",
      "history": "Le gumbo reflète plusieurs traditions culinaires de Louisiane et constitue le plat officiel de cet État.",
      "flavor": "Profond, aromatique et généreux, avec des notes grillées du roux.",
      "technique": "Remuer régulièrement la farine et l’huile à feu contrôlé jusqu’à obtenir la couleur souhaitée sans brûler le mélange.",
      "essentials": [
        "60 ml d’huile neutre",
        "60 g de farine de blé",
        "1 oignon"
      ],
      "recipe": {
        "label": "Version maison",
        "yield": "env. 4 portions",
        "time": "env. 90 min",
        "ingredients": [
          "60 ml d’huile neutre",
          "60 g de farine de blé",
          "1 oignon",
          "1 poivron",
          "2 branches de céleri",
          "2 gousses d’ail",
          "600 g de hauts de cuisse de poulet désossés",
          "200 g de saucisse fumée",
          "1,2 l de bouillon",
          "thym",
          "riz cuit pour servir"
        ],
        "steps": [
          "Chauffer l’huile et la farine dans une cocotte à fond épais. Remuer soigneusement jusqu’à obtenir un roux brun noisette.",
          "Ajouter l’oignon, le poivron et le céleri hachés et poursuivre la cuisson.",
          "Verser progressivement le bouillon, puis ajouter la viande, la saucisse et les épices.",
          "Laisser mijoter jusqu’à ce que le poulet soit tendre et bien cuit, au moins 74 °C."
        ]
      },
      "variants": [
        "Le gumbo aux fruits de mer et les variantes au gombo ou à la poudre de filé offrent d’autres profils."
      ],
      "serving": [
        "Servir avec du riz cuit et des oignons nouveaux."
      ],
      "commonMistakes": [
        "Ne pas utiliser de roux brûlé ; recommencer plutôt."
      ]
    },
    "pt": {
      "overview": "O caldo é enriquecido com legumes aromáticos e um roux; o prato é geralmente acompanhado de arroz.",
      "history": "O gumbo reflete várias tradições culinárias da Louisiana e é o prato oficial do estado.",
      "flavor": "Profundo, aromático e encorpado, com notas tostadas do roux.",
      "technique": "Mexer regularmente a farinha e o óleo em lume controlado até obter a cor desejada sem queimar.",
      "essentials": [
        "60 ml de óleo neutro",
        "60 g de farinha de trigo",
        "1 cebola"
      ],
      "recipe": {
        "label": "Versão caseira",
        "yield": "cerca de 4 porções",
        "time": "cerca de 90 min",
        "ingredients": [
          "60 ml de óleo neutro",
          "60 g de farinha de trigo",
          "1 cebola",
          "1 pimento",
          "2 talos de aipo",
          "2 dentes de alho",
          "600 g de coxas de frango desossadas",
          "200 g de salsicha fumada",
          "1,2 l de caldo",
          "tomilho",
          "arroz cozido para servir"
        ],
        "steps": [
          "Aquecer o óleo e a farinha num tacho de fundo espesso. Mexer cuidadosamente até o roux ficar castanho-avelã.",
          "Juntar cebola, pimento e aipo picados e continuar a refogar.",
          "Acrescentar o caldo gradualmente e juntar carne, salsicha e temperos.",
          "Cozinhar em lume brando até o frango ficar tenro e bem cozinhado, pelo menos 74 °C."
        ]
      },
      "variants": [
        "O gumbo de marisco e as variantes com quiabo ou pó de filé têm outros perfis de sabor."
      ],
      "serving": [
        "Servir com arroz cozido e cebolinha-verde."
      ],
      "commonMistakes": [
        "Não utilizar roux queimado; recomeçar antes."
      ]
    },
    "es": {
      "overview": "El caldo se enriquece con verduras aromáticas y un espesante; el plato suele acompañarse de arroz.",
      "history": "El gumbo refleja varias tradiciones culinarias de Luisiana y es el plato oficial del estado.",
      "flavor": "Profundo, aromático e intenso, con notas tostadas del roux.",
      "technique": "Remover la harina y el aceite con regularidad a fuego controlado hasta obtener el color deseado sin quemarlos.",
      "essentials": [
        "60 ml de aceite neutro",
        "60 g de harina de trigo",
        "1 cebolla"
      ],
      "recipe": {
        "label": "Versión casera",
        "yield": "aprox. 4 raciones",
        "time": "aprox. 90 min",
        "ingredients": [
          "60 ml de aceite neutro",
          "60 g de harina de trigo",
          "1 cebolla",
          "1 pimiento",
          "2 ramas de apio",
          "2 dientes de ajo",
          "600 g de contramuslos de pollo deshuesados",
          "200 g de salchicha ahumada",
          "1,2 l de caldo",
          "tomillo",
          "arroz cocido para servir"
        ],
        "steps": [
          "Calentar aceite y harina en una cazuela de fondo grueso. Remover cuidadosamente hasta que el roux tenga color avellana.",
          "Añadir cebolla, pimiento y apio picados y seguir sofriendo.",
          "Añadir el caldo poco a poco e incorporar carne, salchicha y condimentos.",
          "Cocer a fuego lento hasta que el pollo esté tierno y bien hecho, al menos 74 °C."
        ]
      },
      "variants": [
        "El gumbo de marisco y las variantes con okra o polvo de filé ofrecen otros perfiles."
      ],
      "serving": [
        "Servir con arroz cocido y cebolleta."
      ],
      "commonMistakes": [
        "No utilizar un roux quemado; volver a empezar."
      ]
    },
    "de": {
      "overview": "Die Brühe wird mit aromatischem Gemüse und einer Mehlschwitze aufgebaut; häufig wird Reis dazu serviert.",
      "history": "Gumbo vereint mehrere Küchentraditionen Louisianas und ist das offizielle Gericht des Bundesstaats.",
      "flavor": "Tief, aromatisch und gehaltvoll mit Röstnoten der Mehlschwitze.",
      "technique": "Mehl und Öl bei kontrollierter Hitze regelmäßig rühren, bis die gewünschte Farbe erreicht ist, ohne dass die Mischung anbrennt.",
      "essentials": [
        "60 ml neutrales Öl",
        "60 g Weizenmehl",
        "1 Zwiebel"
      ],
      "recipe": {
        "label": "Hausgemachte Variante",
        "yield": "ca. 4 Portionen",
        "time": "ca. 90 Min.",
        "ingredients": [
          "60 ml neutrales Öl",
          "60 g Weizenmehl",
          "1 Zwiebel",
          "1 Paprika",
          "2 Stangen Sellerie",
          "2 Knoblauchzehen",
          "600 g Hähnchenoberkeulenfilet",
          "200 g geräucherte Wurst",
          "1,2 l Brühe",
          "Thymian",
          "gekochter Reis zum Servieren"
        ],
        "steps": [
          "Öl und Mehl in einem Topf mit dickem Boden erhitzen. Vorsichtig rühren, bis die Mehlschwitze nussbraun ist.",
          "Gehackte Zwiebel, Paprika und Sellerie zugeben und weiter anschwitzen.",
          "Nach und nach Brühe angießen und Fleisch, Wurst und Gewürze zugeben.",
          "Köcheln lassen, bis das Hähnchen zart und durchgegart ist, mindestens 74 °C."
        ]
      },
      "variants": [
        "Meeresfrüchte-Gumbo und Varianten mit Okra oder Filé-Pulver haben andere Geschmacksprofile."
      ],
      "serving": [
        "Mit gekochtem Reis und Frühlingszwiebeln servieren."
      ],
      "commonMistakes": [
        "Keine verbrannte Mehlschwitze verwenden; lieber neu beginnen."
      ]
    }
  },
  "philly-cheesesteak": {
    "en": {
      "overview": "Meat is quickly cooked on a hot griddle and placed in a long roll with cheese and optionally onions.",
      "history": "The sandwich is associated with Philadelphia and Pat Olivieri's steak sandwich from around 1930; cheese was added later.",
      "flavor": "Juicy, salty and rich.",
      "technique": "Slice the meat very thinly and cook in small batches.",
      "essentials": [
        "500 g thinly sliced rib-eye steak",
        "1 large onion",
        "150 g provolone or other melting cheese"
      ],
      "recipe": {
        "label": "Home version",
        "yield": "approx. 4 servings",
        "time": "approx. 25 min",
        "ingredients": [
          "500 g thinly sliced rib-eye steak",
          "1 large onion",
          "150 g provolone or other melting cheese",
          "4 long soft rolls",
          "oil",
          "salt and pepper"
        ],
        "steps": [
          "Slice the onion and cook until soft.",
          "Quickly cook the thin meat slices on a hot griddle or pan until done.",
          "Spread the cheese over the meat and let it melt.",
          "Fill warm rolls with meat, cheese and fried onion if desired."
        ]
      },
      "variants": [
        "Provolone, American processed cheese and Cheez Whiz are common choices."
      ],
      "serving": [
        "Serve immediately in the roll."
      ],
      "commonMistakes": [
        "Do not use thick steak pieces that make the sandwich difficult to eat."
      ]
    },
    "fr": {
      "overview": "La viande est saisie rapidement sur une plaque chaude et placée dans un pain allongé avec du fromage et éventuellement des oignons.",
      "history": "Le sandwich est associé à Philadelphie et au sandwich au bœuf de Pat Olivieri vers 1930 ; le fromage a été ajouté plus tard.",
      "flavor": "Juteux, salé et généreux.",
      "technique": "Couper la viande très finement et la cuire par petites quantités.",
      "essentials": [
        "500 g d’entrecôte en fines tranches",
        "1 gros oignon",
        "150 g de provolone ou autre fromage fondant"
      ],
      "recipe": {
        "label": "Version maison",
        "yield": "env. 4 portions",
        "time": "env. 25 min",
        "ingredients": [
          "500 g d’entrecôte en fines tranches",
          "1 gros oignon",
          "150 g de provolone ou autre fromage fondant",
          "4 petits pains allongés et moelleux",
          "huile",
          "sel et poivre"
        ],
        "steps": [
          "Émincer l’oignon et le cuire jusqu’à ce qu’il soit tendre.",
          "Saisir rapidement les fines tranches de viande sur une plaque ou une poêle chaude jusqu’à cuisson complète.",
          "Répartir le fromage sur la viande et laisser fondre.",
          "Garnir les pains chauds de viande, de fromage et éventuellement d’oignon cuit."
        ]
      },
      "variants": [
        "Le provolone, le fromage fondu américain et le Cheez Whiz sont des choix courants."
      ],
      "serving": [
        "Servir immédiatement dans le pain."
      ],
      "commonMistakes": [
        "Éviter les morceaux de bœuf épais qui rendent le sandwich difficile à manger."
      ]
    },
    "pt": {
      "overview": "A carne é cozinhada rapidamente numa chapa quente e colocada num pão alongado com queijo e, opcionalmente, cebola.",
      "history": "A sanduíche está associada a Filadélfia e à sanduíche de carne de Pat Olivieri de cerca de 1930; o queijo foi acrescentado mais tarde.",
      "flavor": "Suculento, salgado e encorpado.",
      "technique": "Cortar a carne em fatias muito finas e cozinhar em pequenas porções.",
      "essentials": [
        "500 g de entrecôte em fatias finas",
        "1 cebola grande",
        "150 g de provolone ou outro queijo que derreta"
      ],
      "recipe": {
        "label": "Versão caseira",
        "yield": "cerca de 4 porções",
        "time": "cerca de 25 min",
        "ingredients": [
          "500 g de entrecôte em fatias finas",
          "1 cebola grande",
          "150 g de provolone ou outro queijo que derreta",
          "4 pães alongados e macios",
          "óleo",
          "sal e pimenta"
        ],
        "steps": [
          "Cortar a cebola em fatias e cozinhar até ficar macia.",
          "Cozinhar rapidamente as fatias finas de carne numa chapa ou frigideira quente até estarem prontas.",
          "Distribuir o queijo sobre a carne e deixar derreter.",
          "Rechear os pães quentes com carne, queijo e cebola salteada, se desejado."
        ]
      },
      "variants": [
        "Provolone, queijo fundido americano e Cheez Whiz são escolhas comuns."
      ],
      "serving": [
        "Servir imediatamente no pão."
      ],
      "commonMistakes": [
        "Não utilizar pedaços grossos de carne que dificultem comer a sanduíche."
      ]
    },
    "es": {
      "overview": "La carne se cocina rápidamente en una plancha caliente y se coloca en un pan alargado con queso y, opcionalmente, cebolla.",
      "history": "El bocadillo se asocia a Filadelfia y al sándwich de carne de Pat Olivieri de hacia 1930; el queso se añadió más tarde.",
      "flavor": "Jugoso, salado e intenso.",
      "technique": "Cortar la carne en lonchas muy finas y cocinar en tandas pequeñas.",
      "essentials": [
        "500 g de entrecot en lonchas finas",
        "1 cebolla grande",
        "150 g de provolone u otro queso que funda"
      ],
      "recipe": {
        "label": "Versión casera",
        "yield": "aprox. 4 raciones",
        "time": "aprox. 25 min",
        "ingredients": [
          "500 g de entrecot en lonchas finas",
          "1 cebolla grande",
          "150 g de provolone u otro queso que funda",
          "4 panecillos alargados y blandos",
          "aceite",
          "sal y pimienta"
        ],
        "steps": [
          "Cortar la cebolla en rodajas y cocinar hasta que esté blanda.",
          "Cocinar rápidamente las lonchas finas de carne en una plancha o sartén caliente hasta que estén hechas.",
          "Repartir el queso sobre la carne y dejar que se funda.",
          "Rellenar los panes calientes con carne, queso y cebolla cocinada, si se desea."
        ]
      },
      "variants": [
        "El provolone, el queso fundido americano y Cheez Whiz son opciones habituales."
      ],
      "serving": [
        "Servir inmediatamente en el pan."
      ],
      "commonMistakes": [
        "No utilizar trozos gruesos de carne que dificulten comer el bocadillo."
      ]
    },
    "de": {
      "overview": "Fleisch wird schnell auf einer heißen Grillplatte gebraten und mit Käse und gegebenenfalls Zwiebeln in ein längliches Brötchen gelegt.",
      "history": "Das Sandwich wird mit Philadelphia und Pat Olivieris Fleischsandwich von etwa 1930 verbunden; Käse kam später hinzu.",
      "flavor": "Saftig, salzig und gehaltvoll.",
      "technique": "Das Fleisch sehr dünn schneiden und portionsweise braten.",
      "essentials": [
        "500 g Entrecôte in dünnen Scheiben",
        "1 große Zwiebel",
        "150 g Provolone oder anderer gut schmelzender Käse"
      ],
      "recipe": {
        "label": "Hausgemachte Variante",
        "yield": "ca. 4 Portionen",
        "time": "ca. 25 Min.",
        "ingredients": [
          "500 g Entrecôte in dünnen Scheiben",
          "1 große Zwiebel",
          "150 g Provolone oder anderer gut schmelzender Käse",
          "4 längliche weiche Brötchen",
          "Öl",
          "Salz und Pfeffer"
        ],
        "steps": [
          "Zwiebel in Scheiben schneiden und weich braten.",
          "Die dünnen Fleischscheiben auf einer heißen Grillplatte oder in einer Pfanne schnell gar braten.",
          "Käse auf dem Fleisch verteilen und schmelzen lassen.",
          "Warme Brötchen mit Fleisch, Käse und gegebenenfalls gebratenen Zwiebeln füllen."
        ]
      },
      "variants": [
        "Provolone, amerikanischer Schmelzkäse und Cheez Whiz sind gängige Varianten."
      ],
      "serving": [
        "Sofort im Brötchen servieren."
      ],
      "commonMistakes": [
        "Keine dicken Steakstücke verwenden, die das Sandwich schwer essbar machen."
      ]
    }
  },
  "lomo-saltado": {
    "en": {
      "overview": "Meat and vegetables are stir-fried quickly over high heat with soy sauce and vinegar.",
      "history": "Lomo saltado shows Chinese influence on Lima's food culture.",
      "flavor": "Seared, salty and fresh with mild acidity.",
      "technique": "Cook the meat in small batches and fold in tomatoes towards the end.",
      "essentials": [
        "500 g beef steak",
        "500 g potatoes or French fries",
        "1 red onion"
      ],
      "recipe": {
        "label": "Home version",
        "yield": "approx. 4 servings",
        "time": "approx. 40 min",
        "ingredients": [
          "500 g beef steak",
          "500 g potatoes or French fries",
          "1 red onion",
          "2 tomatoes",
          "1 ají amarillo or mild chilli",
          "2 tbsp soy sauce",
          "1 tbsp vinegar",
          "oil",
          "cooked rice"
        ],
        "steps": [
          "Prepare the fries separately.",
          "Cut the meat, onion and tomatoes into strips or wedges.",
          "Quickly cook the meat in a hot pan until done. Sauté onion and chilli.",
          "Fold in tomatoes, meat, soy sauce and vinegar. Serve with fries and rice."
        ]
      },
      "variants": [
        "Chicken or mushrooms can be used in home versions."
      ],
      "serving": [
        "Serve immediately with rice and crisp potatoes."
      ],
      "commonMistakes": [
        "Do not crowd the pan so that the meat boils in its own juices."
      ]
    },
    "fr": {
      "overview": "La viande et les légumes sont sautés rapidement à feu vif avec de la sauce soja et du vinaigre.",
      "history": "Le lomo saltado témoigne de l’influence chinoise sur la cuisine de Lima.",
      "flavor": "Grillé, salé et frais, avec une légère acidité.",
      "technique": "Saisir la viande par petites quantités et incorporer les tomates en fin de cuisson.",
      "essentials": [
        "500 g de bœuf à griller",
        "500 g de pommes de terre ou de frites",
        "1 oignon rouge"
      ],
      "recipe": {
        "label": "Version maison",
        "yield": "env. 4 portions",
        "time": "env. 40 min",
        "ingredients": [
          "500 g de bœuf à griller",
          "500 g de pommes de terre ou de frites",
          "1 oignon rouge",
          "2 tomates",
          "1 ají amarillo ou piment doux",
          "2 c. à soupe de sauce soja",
          "1 c. à soupe de vinaigre",
          "huile",
          "riz cuit"
        ],
        "steps": [
          "Préparer les frites séparément.",
          "Couper la viande, l’oignon et les tomates en lanières ou en quartiers.",
          "Saisir rapidement la viande dans une poêle chaude jusqu’à cuisson complète. Faire revenir l’oignon et le piment.",
          "Incorporer tomates, viande, sauce soja et vinaigre. Servir avec les frites et le riz."
        ]
      },
      "variants": [
        "Le poulet ou les champignons peuvent être utilisés dans des variantes maison."
      ],
      "serving": [
        "Servir aussitôt avec du riz et des pommes de terre croustillantes."
      ],
      "commonMistakes": [
        "Ne pas surcharger la poêle pour éviter que la viande ne cuise dans son propre jus."
      ]
    },
    "pt": {
      "overview": "A carne e os legumes são salteados rapidamente em lume forte com molho de soja e vinagre.",
      "history": "O lomo saltado mostra a influência chinesa na cultura gastronómica de Lima.",
      "flavor": "Tostado, salgado e fresco, com acidez ligeira.",
      "technique": "Saltear a carne em pequenas porções e envolver o tomate perto do fim.",
      "essentials": [
        "500 g de carne de vaca para bifes",
        "500 g de batatas ou batatas fritas",
        "1 cebola roxa"
      ],
      "recipe": {
        "label": "Versão caseira",
        "yield": "cerca de 4 porções",
        "time": "cerca de 40 min",
        "ingredients": [
          "500 g de carne de vaca para bifes",
          "500 g de batatas ou batatas fritas",
          "1 cebola roxa",
          "2 tomates",
          "1 ají amarillo ou malagueta suave",
          "2 colheres de sopa de molho de soja",
          "1 colher de sopa de vinagre",
          "óleo",
          "arroz cozido"
        ],
        "steps": [
          "Preparar as batatas fritas separadamente.",
          "Cortar carne, cebola e tomate em tiras ou gomos.",
          "Saltear rapidamente a carne numa frigideira quente até estar cozinhada. Saltear a cebola e a malagueta.",
          "Envolver tomate, carne, molho de soja e vinagre. Servir com batatas fritas e arroz."
        ]
      },
      "variants": [
        "Pode usar-se frango ou cogumelos em versões caseiras."
      ],
      "serving": [
        "Servir de imediato com arroz e batatas estaladiças."
      ],
      "commonMistakes": [
        "Não encher demasiado a frigideira para evitar que a carne coza no próprio líquido."
      ]
    },
    "es": {
      "overview": "La carne y las verduras se saltean rápidamente a fuego fuerte con salsa de soja y vinagre.",
      "history": "El lomo saltado refleja la influencia china en la gastronomía de Lima.",
      "flavor": "Tostado, salado y fresco, con una ligera acidez.",
      "technique": "Saltear la carne en tandas pequeñas e incorporar los tomates al final.",
      "essentials": [
        "500 g de carne de ternera para filetes",
        "500 g de patatas o patatas fritas",
        "1 cebolla morada"
      ],
      "recipe": {
        "label": "Versión casera",
        "yield": "aprox. 4 raciones",
        "time": "aprox. 40 min",
        "ingredients": [
          "500 g de carne de ternera para filetes",
          "500 g de patatas o patatas fritas",
          "1 cebolla morada",
          "2 tomates",
          "1 ají amarillo o chile suave",
          "2 cucharadas de salsa de soja",
          "1 cucharada de vinagre",
          "aceite",
          "arroz cocido"
        ],
        "steps": [
          "Preparar las patatas fritas por separado.",
          "Cortar la carne, la cebolla y los tomates en tiras o gajos.",
          "Saltear rápidamente la carne en una sartén caliente hasta que esté hecha. Sofreír la cebolla y el ají.",
          "Incorporar tomate, carne, salsa de soja y vinagre. Servir con patatas fritas y arroz."
        ]
      },
      "variants": [
        "En versiones caseras se pueden utilizar pollo o champiñones."
      ],
      "serving": [
        "Servir inmediatamente con arroz y patatas crujientes."
      ],
      "commonMistakes": [
        "No llenar demasiado la sartén para evitar que la carne se cueza en su propio jugo."
      ]
    },
    "de": {
      "overview": "Fleisch und Gemüse werden bei großer Hitze mit Sojasauce und Essig kurz angebraten.",
      "history": "Lomo Saltado zeigt den chinesischen Einfluss auf die Esskultur Limas.",
      "flavor": "Geröstet, salzig und frisch mit leichter Säure.",
      "technique": "Fleisch portionsweise anbraten und Tomaten erst gegen Ende unterheben.",
      "essentials": [
        "500 g Rindersteak",
        "500 g Kartoffeln oder Pommes frites",
        "1 rote Zwiebel"
      ],
      "recipe": {
        "label": "Hausgemachte Variante",
        "yield": "ca. 4 Portionen",
        "time": "ca. 40 Min.",
        "ingredients": [
          "500 g Rindersteak",
          "500 g Kartoffeln oder Pommes frites",
          "1 rote Zwiebel",
          "2 Tomaten",
          "1 Ají amarillo oder milde Chili",
          "2 EL Sojasauce",
          "1 EL Essig",
          "Öl",
          "gekochter Reis"
        ],
        "steps": [
          "Pommes frites getrennt zubereiten.",
          "Fleisch, Zwiebel und Tomaten in Streifen oder Spalten schneiden.",
          "Fleisch in einer heißen Pfanne schnell gar braten. Zwiebel und Chili anschwitzen.",
          "Tomaten, Fleisch, Sojasauce und Essig unterheben. Mit Pommes frites und Reis servieren."
        ]
      },
      "variants": [
        "Hähnchen oder Pilze sind in Hausvarianten möglich."
      ],
      "serving": [
        "Sofort mit Reis und knusprigen Kartoffeln servieren."
      ],
      "commonMistakes": [
        "Die Pfanne nicht überfüllen, damit das Fleisch nicht im eigenen Saft kocht."
      ]
    }
  }
} as const satisfies Record<string, Record<InternationalSummaryLocale, ArticleBody>>;
