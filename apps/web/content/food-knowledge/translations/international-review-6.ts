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
  },
  "aji-de-gallina": {
    "en": {
      "overview": "Shredded chicken is mixed with a sauce of ají amarillo, milk, bread and aromatics.",
      "history": "The dish belongs to Lima's Creole cuisine, with Peruvian and Spanish culinary traditions.",
      "flavor": "Mildly spicy, creamy and rich.",
      "technique": "Use ají amarillo for its distinctive flavour; adjust the amount to its heat.",
      "essentials": [
        "600 g chicken breast",
        "1 onion",
        "2 garlic cloves"
      ],
      "recipe": {
        "label": "Home version",
        "yield": "approx. 4 servings",
        "time": "approx. 60 min",
        "ingredients": [
          "600 g chicken breast",
          "1 onion",
          "2 garlic cloves",
          "2–3 tbsp ají amarillo paste",
          "3 slices of bread",
          "250 ml milk",
          "200 ml chicken stock",
          "4 boiled potatoes",
          "2 hard-boiled eggs",
          "olives"
        ],
        "steps": [
          "Poach the chicken in stock to at least 74 °C and shred it.",
          "Soak the bread in milk and mash until smooth.",
          "Sauté onion, garlic and chilli paste; gradually add the bread mixture and stock.",
          "Fold in chicken and simmer until the sauce is rich. Serve with potatoes, eggs and olives."
        ]
      },
      "variants": [
        "Some versions use walnuts or cheese in the sauce."
      ],
      "serving": [
        "Serve with white rice and boiled potatoes."
      ],
      "commonMistakes": [
        "Do not let the milk-based sauce scorch or boil dry."
      ]
    },
    "fr": {
      "overview": "Le poulet effiloché est mélangé à une sauce à base d’ají amarillo, de lait, de pain et d’aromates.",
      "history": "Ce plat appartient à la cuisine créole de Lima, mêlant traditions culinaires péruviennes et espagnoles.",
      "flavor": "Légèrement piquant, crémeux et généreux.",
      "technique": "Utiliser de l’ají amarillo pour sa saveur caractéristique ; adapter la quantité à sa force.",
      "essentials": [
        "600 g de filets de poulet",
        "1 oignon",
        "2 gousses d’ail"
      ],
      "recipe": {
        "label": "Version maison",
        "yield": "env. 4 portions",
        "time": "env. 60 min",
        "ingredients": [
          "600 g de filets de poulet",
          "1 oignon",
          "2 gousses d’ail",
          "2–3 c. à soupe de pâte d’ají amarillo",
          "3 tranches de pain",
          "250 ml de lait",
          "200 ml de bouillon de poulet",
          "4 pommes de terre cuites",
          "2 œufs durs",
          "olives"
        ],
        "steps": [
          "Pocher le poulet dans le bouillon jusqu’à au moins 74 °C et l’effilocher.",
          "Faire tremper le pain dans le lait et l’écraser en une pâte homogène.",
          "Faire revenir oignon, ail et pâte de piment ; ajouter progressivement le pain et le bouillon.",
          "Incorporer le poulet et laisser mijoter jusqu’à obtenir une sauce onctueuse. Servir avec pommes de terre, œufs et olives."
        ]
      },
      "variants": [
        "Certaines variantes ajoutent des noix ou du fromage à la sauce."
      ],
      "serving": [
        "Servir avec du riz blanc et des pommes de terre bouillies."
      ],
      "commonMistakes": [
        "Ne pas laisser brûler ni réduire à sec la sauce au lait."
      ]
    },
    "pt": {
      "overview": "O frango desfiado é misturado com um molho de ají amarillo, leite, pão e aromáticos.",
      "history": "O prato pertence à cozinha crioula de Lima, com tradições culinárias peruanas e espanholas.",
      "flavor": "Ligeiramente picante, cremoso e encorpado.",
      "technique": "Utilizar ají amarillo pelo seu sabor característico; ajustar a quantidade à intensidade.",
      "essentials": [
        "600 g de peito de frango",
        "1 cebola",
        "2 dentes de alho"
      ],
      "recipe": {
        "label": "Versão caseira",
        "yield": "cerca de 4 porções",
        "time": "cerca de 60 min",
        "ingredients": [
          "600 g de peito de frango",
          "1 cebola",
          "2 dentes de alho",
          "2–3 colheres de sopa de pasta de ají amarillo",
          "3 fatias de pão",
          "250 ml de leite",
          "200 ml de caldo de galinha",
          "4 batatas cozidas",
          "2 ovos cozidos",
          "azeitonas"
        ],
        "steps": [
          "Cozer suavemente o frango no caldo até atingir pelo menos 74 °C e desfiá-lo.",
          "Demolhar o pão no leite e esmagar até obter uma pasta homogénea.",
          "Refogar cebola, alho e pasta de malagueta; juntar gradualmente a mistura de pão e o caldo.",
          "Envolver o frango e cozinhar em lume brando até o molho ficar encorpado. Servir com batatas, ovos e azeitonas."
        ]
      },
      "variants": [
        "Algumas variantes usam nozes ou queijo no molho."
      ],
      "serving": [
        "Servir com arroz branco e batatas cozidas."
      ],
      "commonMistakes": [
        "Não deixar queimar nem secar o molho à base de leite."
      ]
    },
    "es": {
      "overview": "El pollo deshilachado se mezcla con una salsa de ají amarillo, leche, pan y aromáticos.",
      "history": "El plato pertenece a la cocina criolla de Lima, con tradiciones culinarias peruanas y españolas.",
      "flavor": "Ligeramente picante, cremoso e intenso.",
      "technique": "Usar ají amarillo por su sabor característico; ajustar la cantidad según el picor.",
      "essentials": [
        "600 g de pechuga de pollo",
        "1 cebolla",
        "2 dientes de ajo"
      ],
      "recipe": {
        "label": "Versión casera",
        "yield": "aprox. 4 raciones",
        "time": "aprox. 60 min",
        "ingredients": [
          "600 g de pechuga de pollo",
          "1 cebolla",
          "2 dientes de ajo",
          "2–3 cucharadas de pasta de ají amarillo",
          "3 rebanadas de pan",
          "250 ml de leche",
          "200 ml de caldo de pollo",
          "4 patatas cocidas",
          "2 huevos duros",
          "aceitunas"
        ],
        "steps": [
          "Cocer suavemente el pollo en el caldo hasta alcanzar al menos 74 °C y deshilacharlo.",
          "Remojar el pan en leche y aplastarlo hasta obtener una pasta homogénea.",
          "Sofreír cebolla, ajo y pasta de ají; añadir gradualmente la mezcla de pan y el caldo.",
          "Incorporar el pollo y cocer a fuego lento hasta que la salsa esté cremosa. Servir con patatas, huevos y aceitunas."
        ]
      },
      "variants": [
        "Algunas variantes usan nueces o queso en la salsa."
      ],
      "serving": [
        "Servir con arroz blanco y patatas cocidas."
      ],
      "commonMistakes": [
        "No dejar que la base de leche se queme ni se seque."
      ]
    },
    "de": {
      "overview": "Zerpflücktes Hähnchen wird mit einer Sauce aus Ají amarillo, Milch, Brot und aromatischen Zutaten vermischt.",
      "history": "Das Gericht gehört zur kreolischen Küche Limas mit peruanischen und spanischen Küchentraditionen.",
      "flavor": "Leicht scharf, cremig und gehaltvoll.",
      "technique": "Ají amarillo für den charakteristischen Geschmack verwenden; die Menge an die Schärfe anpassen.",
      "essentials": [
        "600 g Hähnchenbrustfilet",
        "1 Zwiebel",
        "2 Knoblauchzehen"
      ],
      "recipe": {
        "label": "Hausgemachte Variante",
        "yield": "ca. 4 Portionen",
        "time": "ca. 60 Min.",
        "ingredients": [
          "600 g Hähnchenbrustfilet",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "2–3 EL Ají-amarillo-Paste",
          "3 Scheiben Brot",
          "250 ml Milch",
          "200 ml Hühnerbrühe",
          "4 gekochte Kartoffeln",
          "2 hart gekochte Eier",
          "Oliven"
        ],
        "steps": [
          "Hähnchen in Brühe bis mindestens 74 °C gar ziehen lassen und zerpflücken.",
          "Brot in Milch einweichen und zu einer glatten Masse zerdrücken.",
          "Zwiebel, Knoblauch und Chilipaste anschwitzen; Brotmasse und Brühe nach und nach zugeben.",
          "Hähnchen unterheben und köcheln lassen, bis die Sauce sämig ist. Mit Kartoffeln, Eiern und Oliven servieren."
        ]
      },
      "variants": [
        "Manche Varianten verwenden Walnüsse oder Käse in der Sauce."
      ],
      "serving": [
        "Mit weißem Reis und gekochten Kartoffeln servieren."
      ],
      "commonMistakes": [
        "Die Milchbasis nicht anbrennen oder trocken kochen lassen."
      ]
    }
  },
  "anticuchos": {
    "en": {
      "overview": "Small pieces of meat are marinated in spices and vinegar before grilling.",
      "history": "Anticuchos are a well-known part of Lima's food culture with Afro-Peruvian influence.",
      "flavor": "Charred, aromatic and slightly tangy.",
      "technique": "Trim the meat, cut it into even pieces and grill over controlled heat.",
      "essentials": [
        "600 g trimmed beef heart",
        "2 tbsp ají panca paste",
        "2 tbsp vinegar"
      ],
      "recipe": {
        "label": "Home version",
        "yield": "approx. 4 servings",
        "time": "approx. 35 min + marinating",
        "ingredients": [
          "600 g trimmed beef heart",
          "2 tbsp ají panca paste",
          "2 tbsp vinegar",
          "3 garlic cloves",
          "1 tsp cumin",
          "oil",
          "salt",
          "potatoes"
        ],
        "steps": [
          "Remove tough membranes and cut the meat into even pieces.",
          "Mix chilli paste, vinegar, garlic, cumin and oil; marinate in the refrigerator.",
          "Thread the meat onto skewers and grill until cooked through, at least 71 °C for offal.",
          "Serve with boiled potatoes. Discard raw marinade."
        ]
      },
      "variants": [
        "Ordinary beef steak can be used in an adapted version."
      ],
      "serving": [
        "Serve with potatoes, corn and chilli sauce."
      ],
      "commonMistakes": [
        "Do not use raw marinade as a finished sauce."
      ]
    },
    "fr": {
      "overview": "De petits morceaux de viande sont marinés dans des épices et du vinaigre avant d’être grillés.",
      "history": "Les anticuchos font partie de la cuisine de Lima, marquée par l’influence afro-péruvienne.",
      "flavor": "Grillé, aromatique et légèrement acidulé.",
      "technique": "Parer la viande, la couper en morceaux réguliers et griller à chaleur maîtrisée.",
      "essentials": [
        "600 g de cœur de bœuf paré",
        "2 c. à soupe de pâte d’ají panca",
        "2 c. à soupe de vinaigre"
      ],
      "recipe": {
        "label": "Version maison",
        "yield": "env. 4 portions",
        "time": "env. 35 min + marinade",
        "ingredients": [
          "600 g de cœur de bœuf paré",
          "2 c. à soupe de pâte d’ají panca",
          "2 c. à soupe de vinaigre",
          "3 gousses d’ail",
          "1 c. à café de cumin",
          "huile",
          "sel",
          "pommes de terre"
        ],
        "steps": [
          "Retirer les membranes épaisses et couper la viande en morceaux réguliers.",
          "Mélanger pâte de piment, vinaigre, ail, cumin et huile ; faire mariner au réfrigérateur.",
          "Enfiler la viande sur des brochettes et griller jusqu’à cuisson complète, au moins 71 °C pour les abats.",
          "Servir avec des pommes de terre bouillies. Jeter la marinade crue."
        ]
      },
      "variants": [
        "Du bœuf à griller peut être utilisé dans une version adaptée."
      ],
      "serving": [
        "Servir avec pommes de terre, maïs et sauce pimentée."
      ],
      "commonMistakes": [
        "Ne pas utiliser la marinade crue comme sauce prête à servir."
      ]
    },
    "pt": {
      "overview": "Pequenos pedaços de carne são marinados com especiarias e vinagre antes de serem grelhados.",
      "history": "Os anticuchos fazem parte da conhecida cultura gastronómica de Lima, com influência afro-peruana.",
      "flavor": "Tostado, aromático e ligeiramente ácido.",
      "technique": "Limpar a carne, cortar em pedaços uniformes e grelhar com calor controlado.",
      "essentials": [
        "600 g de coração de vaca limpo",
        "2 colheres de sopa de pasta de ají panca",
        "2 colheres de sopa de vinagre"
      ],
      "recipe": {
        "label": "Versão caseira",
        "yield": "cerca de 4 porções",
        "time": "cerca de 35 min + marinada",
        "ingredients": [
          "600 g de coração de vaca limpo",
          "2 colheres de sopa de pasta de ají panca",
          "2 colheres de sopa de vinagre",
          "3 dentes de alho",
          "1 colher de chá de cominhos",
          "óleo",
          "sal",
          "batatas"
        ],
        "steps": [
          "Retirar as membranas grossas e cortar a carne em pedaços uniformes.",
          "Misturar pasta de malagueta, vinagre, alho, cominhos e óleo; marinar no frigorífico.",
          "Enfiar a carne em espetos e grelhar até estar bem cozinhada, pelo menos 71 °C para miudezas.",
          "Servir com batatas cozidas. Deitar fora a marinada crua."
        ]
      },
      "variants": [
        "Pode utilizar-se carne de vaca para bifes numa versão adaptada."
      ],
      "serving": [
        "Servir com batata, milho e molho picante."
      ],
      "commonMistakes": [
        "Não usar a marinada crua como molho pronto a servir."
      ]
    },
    "es": {
      "overview": "Los trozos pequeños de carne se marinan con especias y vinagre antes de asarlos.",
      "history": "Los anticuchos son parte destacada de la gastronomía limeña, con influencia afroperuana.",
      "flavor": "Tostado, aromático y ligeramente ácido.",
      "technique": "Limpiar la carne, cortarla en trozos uniformes y asar con calor controlado.",
      "essentials": [
        "600 g de corazón de res limpio",
        "2 cucharadas de pasta de ají panca",
        "2 cucharadas de vinagre"
      ],
      "recipe": {
        "label": "Versión casera",
        "yield": "aprox. 4 raciones",
        "time": "aprox. 35 min + marinado",
        "ingredients": [
          "600 g de corazón de res limpio",
          "2 cucharadas de pasta de ají panca",
          "2 cucharadas de vinagre",
          "3 dientes de ajo",
          "1 cucharadita de comino",
          "aceite",
          "sal",
          "patatas"
        ],
        "steps": [
          "Retirar las membranas gruesas y cortar la carne en trozos uniformes.",
          "Mezclar pasta de ají, vinagre, ajo, comino y aceite; marinar en el frigorífico.",
          "Ensartar la carne y asar hasta que esté bien hecha, al menos 71 °C para las vísceras.",
          "Servir con patatas cocidas. Desechar la marinada cruda."
        ]
      },
      "variants": [
        "Puede usarse carne de res para filetes en una versión adaptada."
      ],
      "serving": [
        "Servir con patata, maíz y salsa de ají."
      ],
      "commonMistakes": [
        "No utilizar la marinada cruda como salsa lista para servir."
      ]
    },
    "de": {
      "overview": "Kleine Fleischstücke werden vor dem Grillen in Gewürzen und Essig mariniert.",
      "history": "Anticuchos sind ein bekannter Teil der Esskultur Limas mit afroperuanischem Einfluss.",
      "flavor": "Geröstet, aromatisch und leicht säuerlich.",
      "technique": "Fleisch parieren, in gleichmäßige Stücke schneiden und bei kontrollierter Hitze grillen.",
      "essentials": [
        "600 g pariertes Rinderherz",
        "2 EL Ají-panca-Paste",
        "2 EL Essig"
      ],
      "recipe": {
        "label": "Hausgemachte Variante",
        "yield": "ca. 4 Portionen",
        "time": "ca. 35 Min. + Marinierzeit",
        "ingredients": [
          "600 g pariertes Rinderherz",
          "2 EL Ají-panca-Paste",
          "2 EL Essig",
          "3 Knoblauchzehen",
          "1 TL Kreuzkümmel",
          "Öl",
          "Salz",
          "Kartoffeln"
        ],
        "steps": [
          "Grobe Häute entfernen und Fleisch in gleichmäßige Stücke schneiden.",
          "Chilipaste, Essig, Knoblauch, Kreuzkümmel und Öl mischen; im Kühlschrank marinieren.",
          "Fleisch auf Spieße stecken und durchgrillen, bei Innereien mindestens 71 °C.",
          "Mit gekochten Kartoffeln servieren. Rohe Marinade entsorgen."
        ]
      },
      "variants": [
        "Normales Rindersteak kann in einer angepassten Variante verwendet werden."
      ],
      "serving": [
        "Mit Kartoffeln, Mais und Chilisauce servieren."
      ],
      "commonMistakes": [
        "Rohe Marinade nicht als fertige Sauce verwenden."
      ]
    }
  },
  "empanadas": {
    "en": {
      "overview": "Circles of dough are folded around cooled filling and sealed before baking.",
      "history": "Empanadas have many Latin American traditions. In Argentina, filling and shape vary by region.",
      "flavor": "Crisp or tender pastry with juicy, spiced filling.",
      "technique": "Cool the filling and seal the pastry edges well.",
      "essentials": [
        "350 g wheat flour",
        "80 g butter",
        "150 ml water, approximately"
      ],
      "recipe": {
        "label": "Home version",
        "yield": "approx. 12 empanadas",
        "time": "approx. 75 min",
        "ingredients": [
          "350 g wheat flour",
          "80 g butter",
          "150 ml water, approximately",
          "400 g minced meat",
          "2 onions",
          "paprika",
          "cumin",
          "2 hard-boiled eggs",
          "1 egg for brushing"
        ],
        "steps": [
          "Mix flour, butter, water and salt into a supple dough and rest in a cool place.",
          "Cook onion and minced meat until cooked through; season, cool and mix with chopped boiled egg.",
          "Roll out the dough and cut out circles. Fill and fold the edges together tightly.",
          "Brush with egg and bake at 200 °C until golden and hot throughout."
        ]
      },
      "variants": [
        "Versions with cheese, chicken, corn or vegetables exist."
      ],
      "serving": [
        "Serve warm as a snack or meal."
      ],
      "commonMistakes": [
        "Do not use filling that is too wet or hot."
      ]
    },
    "fr": {
      "overview": "Des disques de pâte sont repliés autour d’une farce refroidie et fermés avant cuisson.",
      "history": "Les empanadas ont de nombreuses traditions latino-américaines. En Argentine, la farce et la forme varient selon les régions.",
      "flavor": "Pâte croustillante ou tendre, farce juteuse et épicée.",
      "technique": "Refroidir la farce et bien souder les bords de pâte.",
      "essentials": [
        "350 g de farine de blé",
        "80 g de beurre",
        "150 ml d’eau environ"
      ],
      "recipe": {
        "label": "Version maison",
        "yield": "env. 12 empanadas",
        "time": "env. 75 min",
        "ingredients": [
          "350 g de farine de blé",
          "80 g de beurre",
          "150 ml d’eau environ",
          "400 g de viande hachée",
          "2 oignons",
          "paprika",
          "cumin",
          "2 œufs durs",
          "1 œuf pour dorer"
        ],
        "steps": [
          "Mélanger farine, beurre, eau et sel pour obtenir une pâte souple et laisser reposer au frais.",
          "Cuire oignons et viande hachée jusqu’à cuisson complète ; assaisonner, refroidir et mélanger avec les œufs durs hachés.",
          "Étaler la pâte et découper des disques. Garnir et souder les bords hermétiquement.",
          "Dorer à l’œuf et cuire à 200 °C jusqu’à ce que les empanadas soient dorées et chaudes à cœur."
        ]
      },
      "variants": [
        "Il existe des variantes au fromage, au poulet, au maïs ou aux légumes."
      ],
      "serving": [
        "Servir tiède en en-cas ou en repas."
      ],
      "commonMistakes": [
        "Ne pas utiliser une farce trop humide ou chaude."
      ]
    },
    "pt": {
      "overview": "Círculos de massa são dobrados sobre recheio arrefecido e fechados antes de ir ao forno.",
      "history": "As empanadas têm muitas tradições latino-americanas. Na Argentina, o recheio e a forma variam entre regiões.",
      "flavor": "Massa estaladiça ou tenra, com recheio suculento e temperado.",
      "technique": "Arrefecer o recheio e fechar bem as bordas da massa.",
      "essentials": [
        "350 g de farinha de trigo",
        "80 g de manteiga",
        "150 ml de água, aproximadamente"
      ],
      "recipe": {
        "label": "Versão caseira",
        "yield": "cerca de 12 empanadas",
        "time": "cerca de 75 min",
        "ingredients": [
          "350 g de farinha de trigo",
          "80 g de manteiga",
          "150 ml de água, aproximadamente",
          "400 g de carne picada",
          "2 cebolas",
          "paprika",
          "cominhos",
          "2 ovos cozidos",
          "1 ovo para pincelar"
        ],
        "steps": [
          "Misturar farinha, manteiga, água e sal até obter massa maleável e deixar repousar no frio.",
          "Cozinhar cebola e carne picada até estarem bem cozinhadas; temperar, arrefecer e misturar com ovo cozido picado.",
          "Estender a massa e cortar círculos. Rechear e fechar bem as bordas.",
          "Pincelar com ovo e assar a 200 °C até ficarem douradas e quentes por dentro."
        ]
      },
      "variants": [
        "Existem variantes com queijo, frango, milho ou legumes."
      ],
      "serving": [
        "Servir mornas como petisco ou refeição."
      ],
      "commonMistakes": [
        "Não usar recheio demasiado húmido ou quente."
      ]
    },
    "es": {
      "overview": "Los discos de masa se doblan sobre el relleno frío y se cierran antes de hornear.",
      "history": "Las empanadas tienen muchas tradiciones latinoamericanas. En Argentina, el relleno y la forma varían entre regiones.",
      "flavor": "Masa crujiente o tierna con relleno jugoso y especiado.",
      "technique": "Enfriar el relleno y sellar bien los bordes de la masa.",
      "essentials": [
        "350 g de harina de trigo",
        "80 g de mantequilla",
        "150 ml de agua, aproximadamente"
      ],
      "recipe": {
        "label": "Versión casera",
        "yield": "aprox. 12 empanadas",
        "time": "aprox. 75 min",
        "ingredients": [
          "350 g de harina de trigo",
          "80 g de mantequilla",
          "150 ml de agua, aproximadamente",
          "400 g de carne picada",
          "2 cebollas",
          "pimentón",
          "comino",
          "2 huevos duros",
          "1 huevo para pincelar"
        ],
        "steps": [
          "Mezclar harina, mantequilla, agua y sal hasta obtener una masa flexible y dejar reposar en frío.",
          "Cocinar cebolla y carne picada hasta que estén bien hechas; sazonar, enfriar y mezclar con huevo duro picado.",
          "Estirar la masa y cortar círculos. Rellenar y cerrar bien los bordes.",
          "Pincelar con huevo y hornear a 200 °C hasta que estén doradas y calientes por dentro."
        ]
      },
      "variants": [
        "Existen variantes con queso, pollo, maíz o verduras."
      ],
      "serving": [
        "Servir templadas como aperitivo o comida."
      ],
      "commonMistakes": [
        "No utilizar un relleno demasiado húmedo o caliente."
      ]
    },
    "de": {
      "overview": "Teigkreise werden um eine abgekühlte Füllung gefaltet und vor dem Backen verschlossen.",
      "history": "Empanadas haben viele lateinamerikanische Traditionen. In Argentinien unterscheiden sich Füllung und Form regional.",
      "flavor": "Knuspriger oder zarter Teig mit saftiger, gewürzter Füllung.",
      "technique": "Füllung abkühlen lassen und Teigränder gut verschließen.",
      "essentials": [
        "350 g Weizenmehl",
        "80 g Butter",
        "150 ml Wasser, ungefähr"
      ],
      "recipe": {
        "label": "Hausgemachte Variante",
        "yield": "ca. 12 Empanadas",
        "time": "ca. 75 Min.",
        "ingredients": [
          "350 g Weizenmehl",
          "80 g Butter",
          "150 ml Wasser, ungefähr",
          "400 g Hackfleisch",
          "2 Zwiebeln",
          "Paprikapulver",
          "Kreuzkümmel",
          "2 hart gekochte Eier",
          "1 Ei zum Bestreichen"
        ],
        "steps": [
          "Mehl, Butter, Wasser und Salz zu einem geschmeidigen Teig verarbeiten und kühl ruhen lassen.",
          "Zwiebeln und Hackfleisch durchbraten; würzen, abkühlen lassen und mit gehacktem gekochtem Ei vermischen.",
          "Teig ausrollen und Kreise ausstechen. Füllen und die Ränder fest zusammendrücken.",
          "Mit Ei bestreichen und bei 200 °C backen, bis sie goldbraun und durchgehend heiß sind."
        ]
      },
      "variants": [
        "Es gibt Varianten mit Käse, Hähnchen, Mais oder Gemüse."
      ],
      "serving": [
        "Warm als Snack oder Mahlzeit servieren."
      ],
      "commonMistakes": [
        "Keine zu feuchte oder warme Füllung verwenden."
      ]
    }
  },
  "asado": {
    "en": {
      "overview": "Different cuts of meat are grilled over controlled heat; asado also refers to the social meal.",
      "history": "In Argentina, asado is closely associated with gaucho culture and communal meals.",
      "flavor": "Charred, juicy and meat-forward.",
      "technique": "Use steady embers and adjust time and heat to each cut.",
      "essentials": [
        "800 g beef, such as rib-eye",
        "coarse salt",
        "parsley"
      ],
      "recipe": {
        "label": "Home version",
        "yield": "approx. 4 servings",
        "time": "approx. 45 min",
        "ingredients": [
          "800 g beef, such as rib-eye",
          "coarse salt",
          "parsley",
          "2 garlic cloves",
          "3 tbsp red wine vinegar",
          "5 tbsp olive oil",
          "oregano"
        ],
        "steps": [
          "Make chimichurri from chopped parsley, garlic, vinegar, oil and oregano.",
          "Prepare the grill for direct and indirect heat.",
          "Salt the meat and grill to the desired safe internal temperature; whole cuts of beef at least 63 °C with three minutes of rest.",
          "Let the meat rest and serve sliced with chimichurri."
        ]
      },
      "variants": [
        "Traditional asado can include ribs, sausages and offal; this recipe is a simple home version."
      ],
      "serving": [
        "Serve with bread, salad and chimichurri."
      ],
      "commonMistakes": [
        "Do not let flames burn the meat while the inside remains undercooked."
      ]
    },
    "fr": {
      "overview": "Différents morceaux de viande sont grillés à chaleur maîtrisée ; l’asado désigne aussi le repas convivial.",
      "history": "En Argentine, l’asado est étroitement lié à la culture gaucho et aux repas collectifs.",
      "flavor": "Grillé, juteux et au goût marqué de viande.",
      "technique": "Utiliser des braises stables et adapter le temps et la chaleur à chaque morceau.",
      "essentials": [
        "800 g de bœuf, par exemple de l’entrecôte",
        "gros sel",
        "persil"
      ],
      "recipe": {
        "label": "Version maison",
        "yield": "env. 4 portions",
        "time": "env. 45 min",
        "ingredients": [
          "800 g de bœuf, par exemple de l’entrecôte",
          "gros sel",
          "persil",
          "2 gousses d’ail",
          "3 c. à soupe de vinaigre de vin rouge",
          "5 c. à soupe d’huile d’olive",
          "origan"
        ],
        "steps": [
          "Préparer le chimichurri avec le persil haché, l’ail, le vinaigre, l’huile et l’origan.",
          "Préparer le gril pour une cuisson directe et indirecte.",
          "Saler la viande et griller jusqu’à la température à cœur souhaitée et sûre ; pour les morceaux entiers de bœuf, au moins 63 °C avec trois minutes de repos.",
          "Laisser reposer la viande et servir en tranches avec le chimichurri."
        ]
      },
      "variants": [
        "L’asado traditionnel peut comprendre côtes, saucisses et abats ; cette recette est une version maison simple."
      ],
      "serving": [
        "Servir avec du pain, de la salade et du chimichurri."
      ],
      "commonMistakes": [
        "Ne pas laisser les flammes brûler la viande alors que l’intérieur reste insuffisamment cuit."
      ]
    },
    "pt": {
      "overview": "Diferentes cortes de carne são grelhados com calor controlado; asado designa também a refeição de convívio.",
      "history": "Na Argentina, o asado está intimamente ligado à cultura gaúcha e às refeições em grupo.",
      "flavor": "Tostado, suculento e com sabor marcado a carne.",
      "technique": "Utilizar brasas estáveis e adaptar o tempo e o calor a cada corte.",
      "essentials": [
        "800 g de carne de vaca, por exemplo entrecôte",
        "sal grosso",
        "salsa"
      ],
      "recipe": {
        "label": "Versão caseira",
        "yield": "cerca de 4 porções",
        "time": "cerca de 45 min",
        "ingredients": [
          "800 g de carne de vaca, por exemplo entrecôte",
          "sal grosso",
          "salsa",
          "2 dentes de alho",
          "3 colheres de sopa de vinagre de vinho tinto",
          "5 colheres de sopa de azeite",
          "orégãos"
        ],
        "steps": [
          "Preparar chimichurri com salsa picada, alho, vinagre, azeite e orégãos.",
          "Preparar o grelhador com calor direto e indireto.",
          "Salgar a carne e grelhar até à temperatura interna segura desejada; peças inteiras de carne de vaca devem atingir pelo menos 63 °C com três minutos de repouso.",
          "Deixar a carne repousar e servir em fatias com chimichurri."
        ]
      },
      "variants": [
        "O asado tradicional pode incluir costelas, enchidos e miudezas; esta receita é uma versão caseira simples."
      ],
      "serving": [
        "Servir com pão, salada e chimichurri."
      ],
      "commonMistakes": [
        "Não deixar as chamas queimar a carne enquanto o interior permanece mal cozinhado."
      ]
    },
    "es": {
      "overview": "Distintos cortes de carne se asan con calor controlado; asado también designa la comida compartida.",
      "history": "En Argentina, el asado está estrechamente ligado a la cultura gaucha y a las comidas colectivas.",
      "flavor": "Tostado, jugoso y con marcado sabor a carne.",
      "technique": "Usar brasas estables y adaptar el tiempo y el calor a cada corte.",
      "essentials": [
        "800 g de carne de vacuno, por ejemplo entrecot",
        "sal gruesa",
        "perejil"
      ],
      "recipe": {
        "label": "Versión casera",
        "yield": "aprox. 4 raciones",
        "time": "aprox. 45 min",
        "ingredients": [
          "800 g de carne de vacuno, por ejemplo entrecot",
          "sal gruesa",
          "perejil",
          "2 dientes de ajo",
          "3 cucharadas de vinagre de vino tinto",
          "5 cucharadas de aceite de oliva",
          "orégano"
        ],
        "steps": [
          "Preparar chimichurri con perejil picado, ajo, vinagre, aceite y orégano.",
          "Preparar la parrilla con calor directo e indirecto.",
          "Salar la carne y asar hasta la temperatura interna segura deseada; los cortes enteros de vacuno deben alcanzar al menos 63 °C con tres minutos de reposo.",
          "Dejar reposar la carne y servir en lonchas con chimichurri."
        ]
      },
      "variants": [
        "El asado tradicional puede incluir costillas, embutidos y vísceras; esta receta es una versión casera sencilla."
      ],
      "serving": [
        "Servir con pan, ensalada y chimichurri."
      ],
      "commonMistakes": [
        "No dejar que las llamas quemen la carne mientras el interior queda sin cocinar suficientemente."
      ]
    },
    "de": {
      "overview": "Verschiedene Fleischstücke werden bei kontrollierter Hitze gegrillt; Asado bezeichnet auch das gesellige Essen.",
      "history": "In Argentinien ist Asado eng mit der Gaucho-Kultur und gemeinsamen Mahlzeiten verbunden.",
      "flavor": "Geröstet, saftig und fleischbetont.",
      "technique": "Gleichmäßige Glut verwenden und Garzeit und Hitze dem jeweiligen Fleischstück anpassen.",
      "essentials": [
        "800 g Rindfleisch, etwa Entrecôte",
        "grobes Salz",
        "Petersilie"
      ],
      "recipe": {
        "label": "Hausgemachte Variante",
        "yield": "ca. 4 Portionen",
        "time": "ca. 45 Min.",
        "ingredients": [
          "800 g Rindfleisch, etwa Entrecôte",
          "grobes Salz",
          "Petersilie",
          "2 Knoblauchzehen",
          "3 EL Rotweinessig",
          "5 EL Olivenöl",
          "Oregano"
        ],
        "steps": [
          "Chimichurri aus gehackter Petersilie, Knoblauch, Essig, Öl und Oregano zubereiten.",
          "Grill für direkte und indirekte Hitze vorbereiten.",
          "Fleisch salzen und bis zur gewünschten sicheren Kerntemperatur grillen; ganze Rindfleischstücke mindestens 63 °C mit drei Minuten Ruhezeit.",
          "Fleisch ruhen lassen und in Scheiben mit Chimichurri servieren."
        ]
      },
      "variants": [
        "Traditionelles Asado kann Rippen, Würste und Innereien umfassen; dieses Rezept ist eine einfache Hausvariante."
      ],
      "serving": [
        "Mit Brot, Salat und Chimichurri servieren."
      ],
      "commonMistakes": [
        "Die Flammen dürfen das Fleisch nicht verbrennen, während es innen noch unzureichend gegart ist."
      ]
    }
  },
  "pastel-de-choclo": {
    "en": {
      "overview": "A filling of meat and onions, often with chicken, eggs and olives, is covered with corn purée and baked.",
      "history": "Pastel de choclo is a traditional Chilean dish in which corn plays a central role.",
      "flavor": "Sweetish corn, rich meat and a mildly herbal topping.",
      "technique": "Cook down the corn mixture before spreading it over the filling.",
      "essentials": [
        "700 g corn kernels",
        "100 ml milk",
        "basil"
      ],
      "recipe": {
        "label": "Home version",
        "yield": "approx. 4 servings",
        "time": "approx. 75 min",
        "ingredients": [
          "700 g corn kernels",
          "100 ml milk",
          "basil",
          "400 g minced meat",
          "2 onions",
          "200 g cooked chicken",
          "2 hard-boiled eggs",
          "black olives",
          "cumin",
          "oil"
        ],
        "steps": [
          "Cook onions and minced meat until cooked through, season with cumin.",
          "Purée corn with milk and basil and cook until thick.",
          "Arrange meat filling, chicken, eggs and olives in an ovenproof dish. Cover with corn purée.",
          "Bake at 200 °C until golden and hot throughout, at least 74 °C in the centre."
        ]
      },
      "variants": [
        "Raisins and a little sugar on top feature in some versions."
      ],
      "serving": [
        "Serve hot, preferably with tomato salad."
      ],
      "commonMistakes": [
        "Do not use corn purée so thin that it runs into the filling."
      ]
    },
    "fr": {
      "overview": "Une farce de viande et d’oignons, souvent accompagnée de poulet, d’œufs et d’olives, est couverte d’une purée de maïs puis cuite au four.",
      "history": "Le pastel de choclo est un plat traditionnel chilien dans lequel le maïs joue un rôle central.",
      "flavor": "Maïs légèrement sucré, viande généreuse et garniture aux notes d’herbes.",
      "technique": "Faire épaissir le mélange de maïs avant de le répartir sur la farce.",
      "essentials": [
        "700 g de grains de maïs",
        "100 ml de lait",
        "basilic"
      ],
      "recipe": {
        "label": "Version maison",
        "yield": "env. 4 portions",
        "time": "env. 75 min",
        "ingredients": [
          "700 g de grains de maïs",
          "100 ml de lait",
          "basilic",
          "400 g de viande hachée",
          "2 oignons",
          "200 g de poulet cuit",
          "2 œufs durs",
          "olives noires",
          "cumin",
          "huile"
        ],
        "steps": [
          "Cuire oignons et viande hachée jusqu’à cuisson complète, assaisonner de cumin.",
          "Mixer le maïs avec le lait et le basilic et cuire jusqu’à obtenir une purée épaisse.",
          "Répartir farce de viande, poulet, œufs et olives dans un plat allant au four. Couvrir de purée de maïs.",
          "Cuire à 200 °C jusqu’à coloration dorée et bien chaud à cœur, au moins 74 °C au centre."
        ]
      },
      "variants": [
        "Certaines variantes comprennent des raisins secs et un peu de sucre en surface."
      ],
      "serving": [
        "Servir chaud, de préférence avec une salade de tomates."
      ],
      "commonMistakes": [
        "Ne pas utiliser une purée de maïs si liquide qu’elle se mélange à la farce."
      ]
    },
    "pt": {
      "overview": "Um recheio de carne e cebola, frequentemente com frango, ovos e azeitonas, é coberto com puré de milho e levado ao forno.",
      "history": "O pastel de choclo é um prato tradicional chileno em que o milho tem um papel central.",
      "flavor": "Milho adocicado, carne encorpada e cobertura ligeiramente herbácea.",
      "technique": "Cozinhar a mistura de milho até engrossar antes de a espalhar sobre o recheio.",
      "essentials": [
        "700 g de grãos de milho",
        "100 ml de leite",
        "manjericão"
      ],
      "recipe": {
        "label": "Versão caseira",
        "yield": "cerca de 4 porções",
        "time": "cerca de 75 min",
        "ingredients": [
          "700 g de grãos de milho",
          "100 ml de leite",
          "manjericão",
          "400 g de carne picada",
          "2 cebolas",
          "200 g de frango cozinhado",
          "2 ovos cozidos",
          "azeitonas pretas",
          "cominhos",
          "óleo"
        ],
        "steps": [
          "Cozinhar cebola e carne picada até estarem bem cozinhadas e temperar com cominhos.",
          "Triturar milho com leite e manjericão e cozinhar até obter um puré espesso.",
          "Distribuir o recheio de carne, frango, ovos e azeitonas num recipiente de forno. Cobrir com puré de milho.",
          "Assar a 200 °C até dourar e ficar bem quente por dentro, pelo menos 74 °C no centro."
        ]
      },
      "variants": [
        "Algumas variantes incluem passas e um pouco de açúcar por cima."
      ],
      "serving": [
        "Servir quente, de preferência com salada de tomate."
      ],
      "commonMistakes": [
        "Não usar um puré de milho tão líquido que escorra para o recheio."
      ]
    },
    "es": {
      "overview": "Un relleno de carne y cebolla, a menudo con pollo, huevos y aceitunas, se cubre con puré de maíz y se hornea.",
      "history": "El pastel de choclo es un plato tradicional chileno en el que el maíz tiene un papel central.",
      "flavor": "Maíz ligeramente dulce, carne intensa y cobertura con suaves notas de hierbas.",
      "technique": "Cocinar la mezcla de maíz hasta espesar antes de repartirla sobre el relleno.",
      "essentials": [
        "700 g de granos de maíz",
        "100 ml de leche",
        "albahaca"
      ],
      "recipe": {
        "label": "Versión casera",
        "yield": "aprox. 4 raciones",
        "time": "aprox. 75 min",
        "ingredients": [
          "700 g de granos de maíz",
          "100 ml de leche",
          "albahaca",
          "400 g de carne picada",
          "2 cebollas",
          "200 g de pollo cocinado",
          "2 huevos duros",
          "aceitunas negras",
          "comino",
          "aceite"
        ],
        "steps": [
          "Cocinar cebolla y carne picada hasta que estén bien hechas y sazonar con comino.",
          "Triturar el maíz con leche y albahaca y cocer hasta obtener un puré espeso.",
          "Distribuir relleno de carne, pollo, huevos y aceitunas en una fuente para horno. Cubrir con puré de maíz.",
          "Hornear a 200 °C hasta dorar y calentar por completo, al menos 74 °C en el centro."
        ]
      },
      "variants": [
        "Algunas variantes incluyen pasas y un poco de azúcar por encima."
      ],
      "serving": [
        "Servir caliente, preferiblemente con ensalada de tomate."
      ],
      "commonMistakes": [
        "No usar un puré de maíz tan líquido que penetre en el relleno."
      ]
    },
    "de": {
      "overview": "Eine Füllung aus Fleisch und Zwiebeln, oft mit Hähnchen, Eiern und Oliven, wird mit Maispüree bedeckt und gebacken.",
      "history": "Pastel de Choclo ist ein traditionelles chilenisches Gericht, bei dem Mais im Mittelpunkt steht.",
      "flavor": "Leicht süßlicher Mais, gehaltvolles Fleisch und eine milde Kräuternote der Haube.",
      "technique": "Maismischung einkochen, bevor sie auf der Füllung verteilt wird.",
      "essentials": [
        "700 g Maiskörner",
        "100 ml Milch",
        "Basilikum"
      ],
      "recipe": {
        "label": "Hausgemachte Variante",
        "yield": "ca. 4 Portionen",
        "time": "ca. 75 Min.",
        "ingredients": [
          "700 g Maiskörner",
          "100 ml Milch",
          "Basilikum",
          "400 g Hackfleisch",
          "2 Zwiebeln",
          "200 g gegartes Hähnchen",
          "2 hart gekochte Eier",
          "schwarze Oliven",
          "Kreuzkümmel",
          "Öl"
        ],
        "steps": [
          "Zwiebeln und Hackfleisch durchbraten, mit Kreuzkümmel würzen.",
          "Mais mit Milch und Basilikum pürieren und zu einem dicken Püree einkochen.",
          "Fleischfüllung, Hähnchen, Eier und Oliven in einer ofenfesten Form verteilen. Mit Maispüree bedecken.",
          "Bei 200 °C backen, bis die Oberfläche goldbraun und alles durchgehend heiß ist, mindestens 74 °C in der Mitte."
        ]
      },
      "variants": [
        "Rosinen und etwas Zucker auf der Oberfläche gehören zu manchen Varianten."
      ],
      "serving": [
        "Warm servieren, gern mit Tomatensalat."
      ],
      "commonMistakes": [
        "Kein so dünnes Maispüree verwenden, dass es in die Füllung läuft."
      ]
    }
  }
} as const satisfies Record<string, Record<InternationalSummaryLocale, ArticleBody>>;
