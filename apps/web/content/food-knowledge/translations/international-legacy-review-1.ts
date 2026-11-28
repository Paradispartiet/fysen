import type { FoodKnowledgeArticle } from "../types.ts";
import type { InternationalReviewLocale } from "../../../lib/international-review-drafts.ts";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Review only: translations of existing English articles, not selectable at runtime.
export const draftInternationalLegacyArticles1 = {
  "dal-makhani": {
    "fr": {
      "overview": "Le dal makhani est un ragoût de légumineuses généreux. Les haricots urad entiers lui donnent sa couleur sombre et sa texture crémeuse lorsqu’ils sont bien cuits, tandis que les haricots rouges apportent un peu de mâche.",
      "history": "Le dal makhani appartient à la cuisine du Pendjab, dans le nord de l’Inde. On le prépare à la maison comme au restaurant, où une version riche en beurre et en crème est courante.",
      "flavor": "Les urad ont une saveur terreuse, la tomate apporte de l’acidité et le beurre et la crème adoucissent le piquant du piment et du gingembre. Certaines versions de restaurant ont aussi une légère note fumée.",
      "technique": "Cuire les urad trempés jusqu’à ce qu’ils soient parfaitement tendres avant de les mélanger à la base réduite de tomates et d’épices. Écraser quelques haricots contre la paroi de la casserole et laisser mijoter jusqu’à épaississement.",
      "essentials": [
        "Haricots urad noirs entiers (sabut urad dal).",
        "Haricots rouges (rajma).",
        "Tomate, gingembre, cumin et piment.",
        "Le beurre et la crème donnent au plat sa richesse caractéristique."
      ],
      "recipe": {
        "label": "Dal makhani aux urad et rajma",
        "yield": "4 portions",
        "time": "env. 1 h 30 min + trempage",
        "ingredients": [
          "160 g de haricots urad noirs entiers, trempés toute la nuit",
          "120 g de haricots rouges cuits en conserve, égouttés",
          "1 petit oignon, finement haché",
          "2 gousses d’ail et 2 cm de gingembre, finement râpés",
          "250 g de coulis de tomates",
          "1 c. à café de graines de cumin, ½ c. à café de piment en poudre et ½ c. à café de garam masala",
          "2 c. à soupe de beurre, ½ dl de crème et sel"
        ],
        "steps": [
          "Rincer les urad et les cuire dans de l’eau fraîche jusqu’à ce qu’ils soient parfaitement tendres. Réserver une partie de l’eau de cuisson.",
          "Chauffer le beurre dans une casserole. Faire revenir brièvement les graines de cumin, attendrir l’oignon et ajouter l’ail et le gingembre.",
          "Incorporer la tomate et le piment. Faire réduire en une base épaisse.",
          "Ajouter les urad, les haricots rouges et un peu d’eau de cuisson. Écraser quelques haricots et laisser mijoter 20–30 minutes. Remuer de temps en temps.",
          "Incorporer le garam masala et la crème en fin de cuisson, puis saler."
        ]
      },
      "variants": [
        "Versions maison avec moins de crème.",
        "Versions de restaurant plus riches, avec davantage de beurre ou une légère note fumée."
      ],
      "serving": [
        "Servir chaud avec du naan, du roti ou du riz.",
        "Garnir éventuellement d’un peu de crème ou de coriandre fraîche."
      ],
      "commonMistakes": [
        "Ajouter les urad avant qu’ils soient parfaitement cuits.",
        "Ajouter trop d’eau, ce qui rend le ragoût liquide."
      ]
    },
    "pt": {
      "overview": "O dal makhani é um guisado de leguminosas encorpado. O feijão urad inteiro dá-lhe a cor escura e a consistência cremosa quando bem cozido, enquanto o feijão-vermelho oferece alguma textura.",
      "history": "O dal makhani pertence à cozinha do Panjabe, no norte da Índia. É preparado em casa e nos restaurantes, onde é comum uma versão rica em manteiga e natas.",
      "flavor": "O feijão urad tem sabor terroso, o tomate dá acidez e a manteiga e as natas suavizam o picante da malagueta e do gengibre. Algumas versões de restaurante têm também um ligeiro sabor fumado.",
      "technique": "Cozer o feijão urad demolhado até ficar completamente tenro antes de o juntar à base reduzida de tomate e especiarias. Esmagar alguns feijões contra a parede do tacho e cozinhar em lume brando até engrossar.",
      "essentials": [
        "Feijão urad preto inteiro (sabut urad dal).",
        "Feijão-vermelho (rajma).",
        "Tomate, gengibre, cominhos e malagueta.",
        "A manteiga e as natas conferem ao prato a sua riqueza característica."
      ],
      "recipe": {
        "label": "Dal makhani com urad e rajma",
        "yield": "4 porções",
        "time": "cerca de 1 h 30 min + demolha",
        "ingredients": [
          "160 g de feijão urad preto inteiro, demolhado durante a noite",
          "120 g de feijão-vermelho cozido de conserva, escorrido",
          "1 cebola pequena, finamente picada",
          "2 dentes de alho e 2 cm de gengibre, finamente ralados",
          "250 g de passata de tomate",
          "1 colher de chá de sementes de cominhos, ½ colher de chá de malagueta em pó e ½ colher de chá de garam masala",
          "2 colheres de sopa de manteiga, ½ dl de natas e sal"
        ],
        "steps": [
          "Lavar o feijão urad e cozer em água limpa até ficar completamente tenro. Reservar parte da água da cozedura.",
          "Aquecer a manteiga num tacho. Fritar brevemente as sementes de cominhos, refogar a cebola até amolecer e juntar alho e gengibre.",
          "Incorporar o tomate e a malagueta. Deixar reduzir até obter uma base espessa.",
          "Juntar o feijão urad, o feijão-vermelho e um pouco da água da cozedura. Esmagar alguns feijões e cozinhar em lume brando durante 20–30 minutos. Mexer ocasionalmente.",
          "Juntar o garam masala e as natas perto do final e temperar com sal."
        ]
      },
      "variants": [
        "Versões caseiras com menos natas.",
        "Versões de restaurante mais ricas, com manteiga extra ou um ligeiro sabor fumado."
      ],
      "serving": [
        "Servir quente com naan, roti ou arroz.",
        "Pode guarnecer-se com um pouco de natas ou coentros frescos."
      ],
      "commonMistakes": [
        "Juntar o feijão urad antes de estar completamente cozido.",
        "Juntar demasiada água, deixando o guisado líquido."
      ]
    },
    "es": {
      "overview": "El dal makhani es un guiso de legumbres sustancioso. Las judías urad enteras le dan su color oscuro y una textura cremosa cuando se cuecen hasta ablandarse, mientras que las alubias rojas aportan algo de firmeza.",
      "history": "El dal makhani pertenece a la cocina del Punyab, en el norte de la India. Se prepara tanto en casa como en restaurantes, donde es habitual una versión rica en mantequilla y nata.",
      "flavor": "Las judías urad tienen un sabor terroso, el tomate aporta acidez y la mantequilla y la nata suavizan el picor del chile y el jengibre. Algunas versiones de restaurante tienen además un ligero sabor ahumado.",
      "technique": "Cocer las judías urad remojadas hasta que estén totalmente tiernas antes de mezclarlas con la base reducida de tomate y especias. Aplastar algunas judías contra la pared de la cazuela y cocer a fuego lento hasta espesar.",
      "essentials": [
        "Judías urad negras enteras (sabut urad dal).",
        "Alubias rojas (rajma).",
        "Tomate, jengibre, comino y chile.",
        "La mantequilla y la nata aportan al plato su riqueza característica."
      ],
      "recipe": {
        "label": "Dal makhani con urad y rajma",
        "yield": "4 raciones",
        "time": "aprox. 1 h 30 min + remojo",
        "ingredients": [
          "160 g de judías urad negras enteras, remojadas toda la noche",
          "120 g de alubias rojas cocidas en conserva, escurridas",
          "1 cebolla pequeña, finamente picada",
          "2 dientes de ajo y 2 cm de jengibre, finamente rallados",
          "250 g de tomate triturado fino",
          "1 cucharadita de semillas de comino, ½ cucharadita de chile en polvo y ½ cucharadita de garam masala",
          "2 cucharadas de mantequilla, ½ dl de nata y sal"
        ],
        "steps": [
          "Lavar las judías urad y cocerlas en agua limpia hasta que estén completamente tiernas. Reservar parte del agua de cocción.",
          "Calentar la mantequilla en una cazuela. Freír brevemente el comino, cocinar la cebolla hasta ablandarla y añadir ajo y jengibre.",
          "Incorporar tomate y chile. Reducir hasta obtener una base espesa.",
          "Añadir las judías urad, las alubias rojas y un poco del agua de cocción. Aplastar algunas judías y cocer a fuego lento durante 20–30 minutos. Remover de vez en cuando.",
          "Incorporar el garam masala y la nata al final y ajustar de sal."
        ]
      },
      "variants": [
        "Versiones caseras con menos nata.",
        "Versiones de restaurante más ricas, con mantequilla adicional o un ligero sabor ahumado."
      ],
      "serving": [
        "Servir caliente con naan, roti o arroz.",
        "Se puede decorar con un poco de nata o cilantro fresco."
      ],
      "commonMistakes": [
        "Añadir las judías urad antes de que estén completamente cocidas.",
        "Añadir demasiada agua y dejar el guiso aguado."
      ]
    },
    "de": {
      "overview": "Dal Makhani ist ein gehaltvoller Hülsenfrüchteeintopf. Ganze Urdbohnen geben ihm die dunkle Farbe und die cremige Konsistenz, wenn sie weich gekocht sind, während rote Bohnen etwas Biss beisteuern.",
      "history": "Dal Makhani gehört zur Punjabi-Küche Nordindiens. Es wird zu Hause und in Restaurants zubereitet, wo eine reichhaltige Variante mit Butter und Sahne üblich ist.",
      "flavor": "Urdbohnen schmecken erdig, Tomaten bringen Säure und Butter und Sahne mildern die Schärfe von Chili und Ingwer. Manche Restaurantvarianten haben auch ein leichtes Raucharoma.",
      "technique": "Eingeweichte Urdbohnen ganz weich kochen, bevor sie mit der eingekochten Tomaten-Gewürz-Basis vermischt werden. Einige Bohnen am Topfrand zerdrücken und köcheln lassen, bis die Mischung eindickt.",
      "essentials": [
        "Ganze schwarze Urdbohnen (Sabut Urad Dal).",
        "Rote Kidneybohnen (Rajma).",
        "Tomate, Ingwer, Kreuzkümmel und Chili.",
        "Butter und Sahne geben dem Gericht seine typische Reichhaltigkeit."
      ],
      "recipe": {
        "label": "Dal Makhani mit Urad und Rajma",
        "yield": "4 Portionen",
        "time": "ca. 1 Std. 30 Min. + Einweichen",
        "ingredients": [
          "160 g ganze schwarze Urdbohnen, über Nacht eingeweicht",
          "120 g gekochte rote Kidneybohnen aus der Dose, abgetropft",
          "1 kleine Zwiebel, fein gehackt",
          "2 Knoblauchzehen und 2 cm Ingwer, fein gerieben",
          "250 g passierte Tomaten",
          "1 TL Kreuzkümmelsamen, ½ TL Chilipulver und ½ TL Garam Masala",
          "2 EL Butter, ½ dl Sahne und Salz"
        ],
        "steps": [
          "Urdbohnen abspülen und in frischem Wasser ganz weich kochen. Etwas Kochwasser aufbewahren.",
          "Butter im Topf erhitzen. Kreuzkümmelsamen kurz anrösten, Zwiebel weich dünsten und Knoblauch und Ingwer zugeben.",
          "Tomaten und Chili einrühren. Zu einer dicken Basis einkochen.",
          "Urdbohnen, Kidneybohnen und etwas Kochwasser zugeben. Einige Bohnen zerdrücken und 20–30 Minuten köcheln lassen. Gelegentlich umrühren.",
          "Gegen Ende Garam Masala und Sahne einrühren und mit Salz abschmecken."
        ]
      },
      "variants": [
        "Hausvarianten mit weniger Sahne.",
        "Reichhaltigere Restaurantvarianten mit zusätzlicher Butter oder leichtem Raucharoma."
      ],
      "serving": [
        "Heiß mit Naan, Roti oder Reis servieren.",
        "Etwas Sahne oder frischer Koriander kann als Garnitur dienen."
      ],
      "commonMistakes": [
        "Urdbohnen zugeben, bevor sie vollständig gar sind.",
        "Zu viel Wasser zugeben, sodass der Eintopf dünn bleibt."
      ]
    }
  },
  "carbonara": {
    "fr": {
      "overview": "La carbonara repose davantage sur la technique que sur le nombre d’ingrédients. Sa texture crémeuse vient d’une émulsion d’œufs, de fromage, de graisse fondue du guanciale et d’eau de cuisson amidonnée, et non d’une sauce à la crème.",
      "history": "La carbonara est étroitement associée à Rome et au Latium, mais ses origines précises sont débattues. Le plat tel qu’on le connaît aujourd’hui s’est particulièrement répandu après la guerre et a acquis une identité romaine marquée.",
      "flavor": "Salé, poivré et riche en umami, avec des notes douces et de noisette du guanciale revenu et la vivacité du pecorino romano.",
      "technique": "La maîtrise de la température est essentielle : le mélange d’œufs et de fromage doit rencontrer les pâtes chaudes sans chaleur directe excessive. L’eau de cuisson permet d’ajuster le sel, la température et l’émulsion.",
      "essentials": [
        "Pâtes, souvent spaghetti ou rigatoni.",
        "Œufs ou mélange d’œufs et de jaunes supplémentaires.",
        "Pecorino romano et beaucoup de poivre noir.",
        "Guanciale revenu jusqu’à ce que la graisse fonde et les bords deviennent croustillants."
      ],
      "recipe": {
        "label": "Carbonara d’inspiration romaine",
        "yield": "4 portions",
        "time": "env. 30 min",
        "ingredients": [
          "400 g de spaghetti ou de rigatoni",
          "150 g de guanciale",
          "3 œufs",
          "2 jaunes d’œufs",
          "100 g de pecorino romano finement râpé",
          "poivre noir grossièrement moulu",
          "sel pour l’eau des pâtes"
        ],
        "steps": [
          "Couper le guanciale en morceaux et le faire revenir doucement jusqu’à ce que la graisse ait fondu et la viande soit dorée.",
          "Fouetter les œufs, les jaunes, le pecorino et beaucoup de poivre pour obtenir un mélange épais.",
          "Cuire les pâtes un peu plus fermes qu’al dente et réserver beaucoup d’eau de cuisson.",
          "Mélanger les pâtes à la graisse du guanciale, retirer la poêle du feu et laisser la température baisser quelques secondes.",
          "Incorporer vigoureusement le mélange d’œufs et de petites quantités d’eau de cuisson jusqu’à obtenir une sauce brillante et crémeuse sans que les œufs ne coagulent en œufs brouillés."
        ]
      },
      "variants": [
        "Spaghetti carbonara, la forme la plus emblématique.",
        "Les rigatoni offrent de plus grandes surfaces et cavités pour la sauce et le guanciale.",
        "La proportion d’œufs entiers et de jaunes varie selon les cuisiniers."
      ],
      "serving": [
        "Servir immédiatement avec davantage de pecorino et de poivre.",
        "La sauce doit être brillante et assez fluide pour enrober les pâtes, sans former une masse épaisse."
      ],
      "commonMistakes": [
        "Ajouter les œufs sur feu vif direct.",
        "Utiliser trop peu d’eau de cuisson pour former une émulsion.",
        "Trop saler l’eau des pâtes alors que le pecorino et le guanciale sont déjà très salés."
      ]
    },
    "pt": {
      "overview": "A carbonara depende mais da técnica do que do número de ingredientes. A textura cremosa resulta de uma emulsão de ovos, queijo, gordura derretida do guanciale e água da cozedura rica em amido, não de um molho pesado de natas.",
      "history": "A carbonara está fortemente associada a Roma e ao Lácio, mas a origem exata é discutida. O prato tal como hoje o conhecemos ganhou destaque no pós-guerra e adquiriu uma identidade romana própria.",
      "flavor": "Salgado, apimentado e rico em umami, com doçura e notas de frutos secos do guanciale frito e o sabor intenso do pecorino romano.",
      "technique": "O controlo da temperatura é essencial: a mistura de ovos e queijo deve entrar em contacto com a massa quente sem calor direto intenso. A água da cozedura permite ajustar o sal, a temperatura e a emulsão.",
      "essentials": [
        "Massa, frequentemente esparguete ou rigatoni.",
        "Ovos ou uma mistura de ovos e gemas adicionais.",
        "Pecorino romano e bastante pimenta-preta.",
        "Guanciale frito até a gordura derreter e as extremidades ficarem estaladiças."
      ],
      "recipe": {
        "label": "Carbonara de inspiração romana",
        "yield": "4 porções",
        "time": "cerca de 30 min",
        "ingredients": [
          "400 g de esparguete ou rigatoni",
          "150 g de guanciale",
          "3 ovos",
          "2 gemas de ovo",
          "100 g de pecorino romano finamente ralado",
          "pimenta-preta moída grosseiramente",
          "sal para a água da massa"
        ],
        "steps": [
          "Cortar o guanciale em pedaços e fritar suavemente até a gordura derreter e a carne ficar dourada.",
          "Bater os ovos, as gemas, o pecorino e bastante pimenta até obter uma mistura espessa.",
          "Cozer a massa até ficar um pouco mais firme do que al dente e reservar bastante água da cozedura.",
          "Envolver a massa na gordura do guanciale, retirar a frigideira do lume e deixar a temperatura baixar durante alguns segundos.",
          "Misturar vigorosamente os ovos e pequenas quantidades de água da cozedura com a massa até o molho ficar brilhante e cremoso, sem que os ovos coagulem como ovos mexidos."
        ]
      },
      "variants": [
        "Esparguete à carbonara, a forma mais emblemática.",
        "O rigatoni oferece superfícies e cavidades maiores para o molho e o guanciale.",
        "A proporção de ovos inteiros e gemas varia entre cozinheiros."
      ],
      "serving": [
        "Servir imediatamente com mais pecorino e pimenta.",
        "O molho deve ser brilhante e suficientemente fluido para envolver a massa, sem formar uma massa espessa."
      ],
      "commonMistakes": [
        "Adicionar os ovos sobre calor direto intenso.",
        "Usar pouca água da cozedura para formar a emulsão.",
        "Salgar demasiado a água da massa quando o pecorino e o guanciale já são muito salgados."
      ]
    },
    "es": {
      "overview": "La carbonara depende más de la técnica que del número de ingredientes. Su textura cremosa procede de una emulsión de huevos, queso, grasa fundida del guanciale y agua de cocción rica en almidón, no de una salsa espesa de nata.",
      "history": "La carbonara está muy vinculada a Roma y el Lacio, pero su origen exacto es objeto de debate. El plato tal como se conoce hoy cobró especial protagonismo en la posguerra y adquirió una identidad romana propia.",
      "flavor": "Salado, con pimienta y mucho umami, con dulzor y notas de frutos secos del guanciale frito y el sabor intenso del pecorino romano.",
      "technique": "El control de la temperatura es fundamental: la mezcla de huevos y queso debe entrar en contacto con la pasta caliente sin fuego directo intenso. El agua de cocción permite ajustar la sal, la temperatura y la emulsión.",
      "essentials": [
        "Pasta, a menudo espaguetis o rigatoni.",
        "Huevos o una mezcla de huevos y yemas adicionales.",
        "Pecorino romano y abundante pimienta negra.",
        "Guanciale frito hasta que suelte la grasa y los bordes queden crujientes."
      ],
      "recipe": {
        "label": "Carbonara de inspiración romana",
        "yield": "4 raciones",
        "time": "aprox. 30 min",
        "ingredients": [
          "400 g de espaguetis o rigatoni",
          "150 g de guanciale",
          "3 huevos",
          "2 yemas de huevo",
          "100 g de pecorino romano finamente rallado",
          "pimienta negra molida gruesa",
          "sal para el agua de la pasta"
        ],
        "steps": [
          "Cortar el guanciale en trozos y freír suavemente hasta que suelte la grasa y la carne esté dorada.",
          "Batir los huevos, las yemas, el pecorino y abundante pimienta hasta obtener una mezcla espesa.",
          "Cocer la pasta hasta que quede algo más firme que al dente y reservar abundante agua de cocción.",
          "Mezclar la pasta con la grasa del guanciale, retirar la sartén del fuego y dejar bajar la temperatura unos segundos.",
          "Incorporar enérgicamente la mezcla de huevos y pequeñas cantidades de agua de cocción hasta que la salsa quede brillante y cremosa, sin que los huevos cuajen como huevos revueltos."
        ]
      },
      "variants": [
        "Espaguetis a la carbonara, la forma más emblemática.",
        "Los rigatoni ofrecen superficies y cavidades mayores para la salsa y el guanciale.",
        "La proporción de huevos enteros y yemas varía entre cocineros."
      ],
      "serving": [
        "Servir inmediatamente con más pecorino y pimienta.",
        "La salsa debe ser brillante y lo bastante fluida para cubrir la pasta, sin formar una masa espesa."
      ],
      "commonMistakes": [
        "Añadir los huevos sobre fuego directo intenso.",
        "Usar muy poca agua de cocción para formar la emulsión.",
        "Salar en exceso el agua de la pasta cuando el pecorino y el guanciale ya son muy salados."
      ]
    },
    "de": {
      "overview": "Bei Carbonara kommt es mehr auf die Technik als auf die Anzahl der Zutaten an. Die cremige Konsistenz entsteht durch eine Emulsion aus Eiern, Käse, ausgelassenem Guancialefett und stärkehaltigem Nudelwasser, nicht durch eine schwere Sahnesauce.",
      "history": "Carbonara ist eng mit Rom und Latium verbunden, doch ihr genauer Ursprung ist umstritten. Das heute bekannte Gericht wurde besonders in der Nachkriegszeit populär und erhielt eine ausgeprägt römische Identität.",
      "flavor": "Salzig, pfeffrig und herzhaft, mit süßlichen und nussigen Noten vom gebratenen Guanciale und der Würze des Pecorino Romano.",
      "technique": "Temperaturkontrolle ist entscheidend: Die Eier-Käse-Mischung soll auf heiße Nudeln treffen, ohne direkt großer Hitze ausgesetzt zu sein. Nudelwasser reguliert Salzgehalt, Temperatur und Emulsion.",
      "essentials": [
        "Pasta, oft Spaghetti oder Rigatoni.",
        "Eier oder eine Mischung aus Eiern und zusätzlichem Eigelb.",
        "Pecorino Romano und reichlich schwarzer Pfeffer.",
        "Guanciale, gebraten, bis das Fett ausgelassen und die Ränder knusprig sind."
      ],
      "recipe": {
        "label": "Römisch inspirierte Carbonara",
        "yield": "4 Portionen",
        "time": "ca. 30 Min.",
        "ingredients": [
          "400 g Spaghetti oder Rigatoni",
          "150 g Guanciale",
          "3 Eier",
          "2 Eigelb",
          "100 g fein geriebener Pecorino Romano",
          "grob gemahlener schwarzer Pfeffer",
          "Salz für das Nudelwasser"
        ],
        "steps": [
          "Guanciale in Stücke schneiden und sanft braten, bis das Fett ausgelassen und das Fleisch goldbraun ist.",
          "Eier, Eigelb, Pecorino und reichlich Pfeffer zu einer dicken Mischung verrühren.",
          "Pasta etwas fester als al dente kochen und reichlich Nudelwasser aufbewahren.",
          "Pasta im Guancialefett schwenken, Pfanne vom Herd nehmen und einige Sekunden abkühlen lassen.",
          "Eiermischung und kleine Mengen Nudelwasser kräftig unter die Pasta rühren, bis die Sauce glänzend und cremig ist, ohne dass die Eier zu Rührei stocken."
        ]
      },
      "variants": [
        "Spaghetti Carbonara – die bekannteste Form.",
        "Rigatoni bieten größere Flächen und Hohlräume für Sauce und Guanciale.",
        "Das Verhältnis ganzer Eier zu Eigelb variiert je nach Koch."
      ],
      "serving": [
        "Sofort mit zusätzlichem Pecorino und Pfeffer servieren.",
        "Die Sauce sollte glänzend und flüssig genug sein, um die Pasta zu umhüllen, statt einen dicken Klumpen zu bilden."
      ],
      "commonMistakes": [
        "Eier bei direkter starker Hitze zugeben.",
        "Zu wenig Nudelwasser für eine Emulsion verwenden.",
        "Nudelwasser zu stark salzen, obwohl Pecorino und Guanciale bereits sehr salzig sind."
      ]
    }
  }
} as const satisfies Record<string, Record<InternationalReviewLocale, ArticleBody>>;
