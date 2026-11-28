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
  },
  "ramen": {
    "fr": {
      "overview": "Le ramen est une famille de soupes de nouilles, et non une recette unique. Un bon bol repose sur l’équilibre entre le corps du bouillon, le tare concentré, salé et riche en umami, la texture élastique des nouilles et l’huile aromatique qui réunit parfum et saveur.",
      "history": "Le ramen s’est développé au Japon sous l’influence manifeste des nouilles de blé chinoises. Au cours du XXe siècle, des styles locaux sont apparus dans tout le pays ; le terme englobe aujourd’hui les soupes claires shoyu et shio ainsi que les riches variantes tonkotsu et miso.",
      "flavor": "La saveur peut être légère et salée, profonde et fermentée ou très riche. Toutes les variantes ont en commun une nette présence d’umami et le contraste entre soupe chaude, nouilles élastiques et garnitures.",
      "technique": "Penser en composants : préparer séparément le bouillon, le tare et l’huile aromatique, puis ajuster leur équilibre dans le bol. Cuire les nouilles au dernier moment ; ne pas les laisser tremper dans la soupe avant de servir.",
      "essentials": [
        "Bouillon de poulet, de porc, de fruits de mer, de champignons ou de légumes.",
        "Tare : base d’assaisonnement concentrée à base de sauce soja, de miso ou de sel.",
        "Nouilles de blé alcalines à la texture élastique caractéristique.",
        "Huile aromatique et garnitures telles que des œufs, des oignons nouveaux, du nori, des champignons ou de la viande."
      ],
      "recipe": {
        "label": "Version maison inspirée du shoyu",
        "yield": "4 portions",
        "time": "env. 60 min",
        "ingredients": [
          "1,5 l de bouillon de poulet ou de légumes",
          "30 g de gingembre en tranches",
          "4 gousses d’ail légèrement écrasées",
          "150 g de shiitakés ou autres champignons",
          "5 c. à soupe de sauce soja",
          "1 c. à soupe de vinaigre de riz",
          "1 c. à café d’huile de sésame",
          "400 g de nouilles ramen ou de nouilles de blé",
          "4 œufs, facultatifs",
          "oignons nouveaux, nori et garnitures au choix"
        ],
        "steps": [
          "Faire mijoter doucement le bouillon, le gingembre, l’ail et les champignons pendant 25–30 minutes.",
          "Mélanger la sauce soja, le vinaigre de riz et l’huile de sésame, puis répartir ce tare simple dans quatre bols.",
          "Préparer les garnitures et, si l’on utilise des œufs, les faire bouillir 6–7 minutes avant de les refroidir rapidement.",
          "Cuire les nouilles séparément juste avant de servir et bien les égoutter.",
          "Verser le bouillon chaud sur le tare, ajouter les nouilles et les garnitures, puis goûter avant de saler davantage si nécessaire."
        ]
      },
      "variants": [
        "Shoyu : tare à base de sauce soja et souvent un bouillon plus clair.",
        "Miso : caractère fermenté plus riche et souvent davantage de corps.",
        "Tonkotsu : bouillon de porc émulsionné, très onctueux en bouche.",
        "Shio : tare à base de sel, au caractère léger et précis."
      ],
      "serving": [
        "Servir très chaud et manger dès que les nouilles rejoignent la soupe.",
        "Les garnitures doivent apporter du contraste : par exemple, un œuf mollet, des oignons nouveaux et du nori croustillant."
      ],
      "commonMistakes": [
        "Cuire les nouilles dans le bouillon lui-même, ce qui rend la soupe amidonnée.",
        "Saler complètement le bouillon avant d’ajouter le tare.",
        "Surcharger le bol de garnitures au point de déséquilibrer la soupe."
      ]
    },
    "pt": {
      "overview": "O ramen é uma família de sopas de noodles, não uma receita única. Uma boa taça depende do equilíbrio entre o corpo do caldo, o concentrado tare salgado e rico em umami, a textura elástica dos noodles e um óleo aromático que une aroma e sabor.",
      "history": "O ramen desenvolveu-se no Japão sob clara influência dos noodles de trigo chineses. Ao longo do século XX surgiram estilos locais em todo o país, e hoje o nome abrange desde sopas claras shoyu e shio até às variantes encorpadas tonkotsu e miso.",
      "flavor": "O sabor pode ser leve e salgado, profundo e fermentado ou muito encorpado. Todas as variantes têm em comum uma camada distinta de umami e o contraste entre sopa quente, noodles elásticos e guarnições.",
      "technique": "Pensar em componentes: preparar separadamente o caldo, o tare e o óleo aromático e ajustar o equilíbrio na taça. Cozer os noodles no último momento; não os deixar na sopa antes de servir.",
      "essentials": [
        "Caldo de frango, porco, marisco, cogumelos ou legumes.",
        "Tare – base concentrada de tempero feita com molho de soja, miso ou sal.",
        "Noodles alcalinos de trigo com uma textura elástica característica.",
        "Óleo aromático e guarnições como ovos, cebolinha-verde, nori, cogumelos ou carne."
      ],
      "recipe": {
        "label": "Versão caseira inspirada no shoyu",
        "yield": "4 porções",
        "time": "cerca de 60 min",
        "ingredients": [
          "1,5 l de caldo de galinha ou de legumes",
          "30 g de gengibre em fatias",
          "4 dentes de alho ligeiramente esmagados",
          "150 g de shiitake ou outros cogumelos",
          "5 colheres de sopa de molho de soja",
          "1 colher de sopa de vinagre de arroz",
          "1 colher de chá de óleo de sésamo",
          "400 g de noodles ramen ou de trigo",
          "4 ovos, opcionais",
          "cebolinha-verde, nori e guarnições à escolha"
        ],
        "steps": [
          "Cozinhar suavemente o caldo, o gengibre, o alho e os cogumelos durante 25–30 minutos.",
          "Misturar o molho de soja, o vinagre de arroz e o óleo de sésamo e dividir este tare simples por quatro taças.",
          "Preparar as guarnições e, caso se usem ovos, cozê-los durante 6–7 minutos antes de os arrefecer rapidamente.",
          "Cozer os noodles separadamente imediatamente antes de servir e escorrê-los bem.",
          "Verter o caldo quente sobre o tare, juntar os noodles e as guarnições e provar antes de acrescentar mais sal, se necessário."
        ]
      },
      "variants": [
        "Shoyu: tare à base de molho de soja e frequentemente um caldo mais claro.",
        "Miso: caráter fermentado mais rico e muitas vezes mais corpo.",
        "Tonkotsu: caldo de porco emulsionado com uma textura muito encorpada na boca.",
        "Shio: tare à base de sal, de caráter leve e preciso."
      ],
      "serving": [
        "Servir bem quente e comer assim que os noodles entrarem em contacto com a sopa.",
        "As guarnições devem criar contraste, por exemplo um ovo de gema mole, cebolinha-verde fresca e nori estaladiço."
      ],
      "commonMistakes": [
        "Cozer os noodles no próprio caldo, tornando a sopa demasiado rica em amido.",
        "Salgar completamente o caldo antes de juntar o tare.",
        "Sobrecarregar a taça com guarnições, fazendo a sopa perder o equilíbrio."
      ]
    },
    "es": {
      "overview": "El ramen es una familia de sopas de fideos, no una receta única. Un buen bol depende del equilibrio entre el cuerpo del caldo, el concentrado tare salado y rico en umami, la elasticidad de los fideos y un aceite aromático que une aroma y sabor.",
      "history": "El ramen se desarrolló en Japón bajo una clara influencia de los fideos de trigo chinos. A lo largo del siglo XX surgieron estilos locales por todo el país, y hoy el nombre abarca desde sopas claras shoyu y shio hasta variantes intensas tonkotsu y miso.",
      "flavor": "El sabor puede ser ligero y salado, profundo y fermentado o muy intenso. Todas las variantes comparten una marcada presencia de umami y el contraste entre sopa caliente, fideos elásticos y guarniciones.",
      "technique": "Pensar en componentes: preparar por separado el caldo, el tare y el aceite aromático y ajustar su equilibrio en el bol. Cocer los fideos en el último momento; no dejarlos reposar en la sopa antes de servir.",
      "essentials": [
        "Caldo de pollo, cerdo, marisco, setas o verduras.",
        "Tare: base de condimento concentrada hecha con salsa de soja, miso o sal.",
        "Fideos alcalinos de trigo con una textura elástica característica.",
        "Aceite aromático y guarniciones como huevos, cebolleta, nori, setas o carne."
      ],
      "recipe": {
        "label": "Versión casera inspirada en el shoyu",
        "yield": "4 raciones",
        "time": "aprox. 60 min",
        "ingredients": [
          "1,5 l de caldo de pollo o verduras",
          "30 g de jengibre en rodajas",
          "4 dientes de ajo ligeramente aplastados",
          "150 g de shiitake u otras setas",
          "5 cucharadas de salsa de soja",
          "1 cucharada de vinagre de arroz",
          "1 cucharadita de aceite de sésamo",
          "400 g de fideos ramen o de trigo",
          "4 huevos, opcionales",
          "cebolleta, nori y guarniciones al gusto"
        ],
        "steps": [
          "Cocer suavemente el caldo, el jengibre, el ajo y las setas durante 25–30 minutos.",
          "Mezclar la salsa de soja, el vinagre de arroz y el aceite de sésamo y repartir este tare sencillo entre cuatro boles.",
          "Preparar las guarniciones y, si se usan huevos, cocerlos durante 6–7 minutos antes de enfriarlos rápidamente.",
          "Cocer los fideos por separado justo antes de servir y escurrirlos bien.",
          "Verter el caldo caliente sobre el tare, añadir fideos y guarniciones, y probar antes de añadir más sal si es necesario."
        ]
      },
      "variants": [
        "Shoyu: tare a base de salsa de soja y a menudo un caldo más claro.",
        "Miso: carácter fermentado más intenso y a menudo mayor cuerpo.",
        "Tonkotsu: caldo de cerdo emulsionado con una sensación muy untuosa en boca.",
        "Shio: tare a base de sal, con un carácter ligero y preciso."
      ],
      "serving": [
        "Servir muy caliente y comer en cuanto los fideos entren en contacto con la sopa.",
        "Las guarniciones deben aportar contraste, por ejemplo un huevo de yema blanda, cebolleta fresca y nori crujiente."
      ],
      "commonMistakes": [
        "Cocer los fideos en el propio caldo, lo que vuelve la sopa demasiado almidonada.",
        "Salar por completo el caldo antes de añadir el tare.",
        "Sobrecargar el bol de guarniciones hasta que la sopa pierda su equilibrio."
      ]
    },
    "de": {
      "overview": "Ramen ist eine Familie von Nudelsuppen, kein einzelnes Rezept. Eine gute Schüssel hängt vom Gleichgewicht zwischen dem Körper der Brühe, dem salzigen, umamireichen Tare-Konzentrat, dem Biss der Nudeln und einem Aromaöl ab, das Duft und Geschmack verbindet.",
      "history": "Ramen entwickelte sich in Japan unter deutlichem Einfluss chinesischer Weizennudeln. Im Laufe des 20. Jahrhunderts entstanden im ganzen Land lokale Stile; heute umfasst der Begriff klare Shoyu- und Shio-Suppen ebenso wie gehaltvolle Tonkotsu- und Miso-Varianten.",
      "flavor": "Der Geschmack kann leicht und salzig, tief und fermentiert oder sehr gehaltvoll sein. Allen gemeinsam sind eine deutliche Umami-Note und der Kontrast zwischen heißer Suppe, elastischen Nudeln und Einlagen.",
      "technique": "In Komponenten denken: Brühe, Tare und Aromaöl getrennt zubereiten und in der Schüssel aufeinander abstimmen. Nudeln erst zum Schluss kochen und vor dem Servieren nicht in der Suppe stehen lassen.",
      "essentials": [
        "Brühe aus Huhn, Schwein, Meeresfrüchten, Pilzen oder Gemüse.",
        "Tare – eine konzentrierte Würzbasis aus Sojasauce, Miso oder Salz.",
        "Alkalische Weizennudeln mit charakteristisch elastischer Textur.",
        "Aromaöl und Einlagen wie Eier, Frühlingszwiebeln, Nori, Pilze oder Fleisch."
      ],
      "recipe": {
        "label": "Shoyu-inspirierte Hausvariante",
        "yield": "4 Portionen",
        "time": "ca. 60 Min.",
        "ingredients": [
          "1,5 l Hühner- oder Gemüsebrühe",
          "30 g Ingwer in Scheiben",
          "4 Knoblauchzehen, leicht angedrückt",
          "150 g Shiitake oder andere Pilze",
          "5 EL Sojasauce",
          "1 EL Reisessig",
          "1 TL Sesamöl",
          "400 g Ramen- oder Weizennudeln",
          "4 Eier, optional",
          "Frühlingszwiebeln, Nori und Einlagen nach Wahl"
        ],
        "steps": [
          "Brühe, Ingwer, Knoblauch und Pilze 25–30 Minuten sanft köcheln lassen.",
          "Sojasauce, Reisessig und Sesamöl vermischen und diese einfache Tare auf vier Schüsseln verteilen.",
          "Einlagen vorbereiten und gegebenenfalls Eier 6–7 Minuten kochen, danach rasch abkühlen.",
          "Nudeln unmittelbar vor dem Servieren separat kochen und gut abtropfen lassen.",
          "Heiße Brühe über die Tare gießen, Nudeln und Einlagen zugeben und abschmecken, bevor bei Bedarf nachgesalzen wird."
        ]
      },
      "variants": [
        "Shoyu: Tare auf Sojasaucenbasis und oft eine klarere Brühe.",
        "Miso: gehaltvollerer, fermentierter Charakter und oft mehr Körper.",
        "Tonkotsu: emulgierte Schweinebrühe mit sehr reichhaltigem Mundgefühl.",
        "Shio: Tare auf Salzbasis mit leichtem, präzisem Charakter."
      ],
      "serving": [
        "Sehr heiß servieren und essen, sobald die Nudeln in die Suppe kommen.",
        "Einlagen sollen Kontrast schaffen, etwa ein weich gekochtes Ei, frische Frühlingszwiebeln und knuspriges Nori."
      ],
      "commonMistakes": [
        "Nudeln direkt in der Brühe kochen, wodurch die Suppe stärkehaltig wird.",
        "Brühe vollständig salzen, bevor die Tare zugegeben wird.",
        "Die Schüssel mit Einlagen überladen, sodass die Suppe ihr Gleichgewicht verliert."
      ]
    }
  },
  "biryani": {
    "fr": {
      "overview": "Le biryani est une vaste famille de plats présentant d’importantes différences régionales. De nombreuses variantes utilisent du riz basmati précuit, une garniture concentrée en épices et une dernière cuisson dum, pendant laquelle la marmite est fermée hermétiquement pour que le riz et la garniture s’imprègnent mutuellement de leurs arômes.",
      "history": "Le biryani a une histoire complexe qui associe des traditions culinaires locales d’Asie du Sud et d’inspiration persane. Hyderabad, Lucknow, Kolkata et plusieurs autres villes ont développé des styles distincts ; aucune recette ne peut donc représenter à elle seule l’ensemble du plat.",
      "flavor": "Parfumé et complexe plutôt que simplement piquant : cardamome, cannelle, herbes, oignons frits et safran peuvent se superposer à une base d’épices plus profonde.",
      "technique": "Le riz doit être précuit avant le montage des couches, sinon il devient facilement pâteux. Une marmite hermétiquement fermée et un feu doux permettent à la vapeur de terminer la cuisson sans remuer vigoureusement.",
      "essentials": [
        "Riz basmati à grains longs, rincé et souvent trempé.",
        "Garniture épicée à base de viande, de poisson ou de légumes.",
        "Oignons frits, herbes et épices entières aux notes chaudes.",
        "Montage en couches et cuisson douce à la vapeur selon la méthode dum, sous un couvercle hermétique."
      ],
      "recipe": {
        "label": "Biryani au poulet, version maison",
        "yield": "4–5 portions",
        "time": "env. 90 min",
        "ingredients": [
          "350 g de riz basmati",
          "600 g de cuisses de poulet coupées en morceaux",
          "150 g de yaourt",
          "2 gros oignons finement émincés",
          "4 gousses d’ail",
          "30 g de gingembre",
          "1 c. à café de cumin",
          "1 c. à café de coriandre",
          "1 c. à café de garam masala",
          "1 bâton de cannelle et 4 capsules de cardamome",
          "menthe et coriandre",
          "eau safranée, facultative"
        ],
        "steps": [
          "Bien rincer le riz et le faire tremper pendant 20–30 minutes.",
          "Faire mariner le poulet avec le yaourt, le gingembre, l’ail, les épices et le sel.",
          "Faire frire les oignons jusqu’à ce qu’ils soient bien dorés, en réserver une partie pour la garniture et cuire le poulet avec le reste.",
          "Cuire le riz dans de l’eau salée jusqu’à environ 70 % de cuisson, puis l’égoutter.",
          "Disposer le riz, le poulet, les herbes et les oignons frits en couches, fermer hermétiquement la marmite et cuire à la vapeur à feu très doux pendant 20–25 minutes avant de laisser reposer."
        ]
      },
      "variants": [
        "Hyderabadi : très aromatique et souvent étroitement associé à la cuisson dum.",
        "Lucknowi/Awadhi : assaisonnement souvent plus mesuré et montage en couches très précis.",
        "Kolkata : souvent plus doux et connu pour l’utilisation de pommes de terre dans de nombreuses variantes.",
        "Biryani végétarien aux légumes, au paneer ou aux légumineuses."
      ],
      "serving": [
        "Souvent servi avec du raïta, une salade ou des accompagnements acidulés.",
        "Aérer délicatement le riz au moment de servir pour préserver les grains longs et les couches."
      ],
      "commonMistakes": [
        "Cuire complètement le riz avant l’étape dum.",
        "Une garniture trop humide, qui rend le fond pâteux.",
        "Remuer vigoureusement après la cuisson à la vapeur et casser les grains de riz."
      ]
    },
    "pt": {
      "overview": "O biryani é uma vasta família de pratos com diferenças regionais consideráveis. Muitas variantes utilizam arroz basmati parcialmente cozido, um recheio de sabor concentrado e condimentado e uma etapa final dum, em que o tacho é bem vedado para que o arroz e o recheio absorvam os aromas um do outro.",
      "history": "O biryani tem uma história complexa que envolve tradições culinárias locais do Sul da Ásia e de inspiração persa. Hyderabad, Lucknow, Calcutá e vários outros locais desenvolveram estilos próprios, pelo que nenhuma receita representa todo o prato.",
      "flavor": "Perfumado e complexo, mais do que simplesmente picante: cardamomo, canela, ervas, cebola frita e açafrão podem sobrepor-se a uma base de especiarias mais intensa.",
      "technique": "O arroz deve ser parcialmente cozido antes da montagem em camadas, caso contrário pode ficar empapado. Um tacho bem vedado e lume brando permitem que o vapor termine a cozedura sem mexer vigorosamente.",
      "essentials": [
        "Arroz basmati de grão longo, lavado e frequentemente demolhado.",
        "Recheio condimentado de carne, peixe ou legumes.",
        "Cebola frita, ervas e especiarias inteiras de aroma quente.",
        "Montagem em camadas e cozedura suave a vapor pelo método dum, com tampa bem ajustada."
      ],
      "recipe": {
        "label": "Biryani de frango para preparar em casa",
        "yield": "4–5 porções",
        "time": "cerca de 90 min",
        "ingredients": [
          "350 g de arroz basmati",
          "600 g de coxas de frango cortadas em pedaços",
          "150 g de iogurte",
          "2 cebolas grandes em fatias finas",
          "4 dentes de alho",
          "30 g de gengibre",
          "1 colher de chá de cominhos",
          "1 colher de chá de coentros",
          "1 colher de chá de garam masala",
          "1 pau de canela e 4 vagens de cardamomo",
          "hortelã e coentros",
          "água de açafrão, opcional"
        ],
        "steps": [
          "Lavar bem o arroz e demolhá-lo durante 20–30 minutos.",
          "Marinar o frango com iogurte, gengibre, alho, especiarias e sal.",
          "Fritar as cebolas até ficarem bem douradas, reservar uma parte para a cobertura e cozinhar o frango com as restantes.",
          "Cozer o arroz em água com sal até estar aproximadamente 70 por cento cozido e escorrer.",
          "Dispor o arroz, o frango, as ervas e as cebolas fritas em camadas, vedar o tacho e cozinhar a vapor em lume muito brando durante 20–25 minutos antes de deixar repousar."
        ]
      },
      "variants": [
        "Hyderabadi: intensamente aromático e frequentemente associado à cozedura dum.",
        "Lucknowi/Awadhi: tempero muitas vezes mais moderado e montagem em camadas muito precisa.",
        "Calcutá: frequentemente mais suave e conhecido pela utilização de batata em muitas versões.",
        "Biryani vegetariano com legumes, paneer ou leguminosas."
      ],
      "serving": [
        "Frequentemente servido com raita, salada ou acompanhamentos ácidos.",
        "Soltar delicadamente o arroz ao servir para preservar os grãos longos e as camadas."
      ],
      "commonMistakes": [
        "Cozer completamente o arroz antes da etapa dum.",
        "Utilizar um recheio demasiado húmido, deixando o fundo empapado.",
        "Mexer vigorosamente após a cozedura a vapor e partir os grãos de arroz."
      ]
    },
    "es": {
      "overview": "El biryani es una amplia familia de platos con importantes diferencias regionales. Muchas variantes utilizan arroz basmati parcialmente cocido, un relleno concentrado y especiado y una fase final de cocción dum, en la que se sella la olla para que el arroz y el relleno absorban mutuamente sus aromas.",
      "history": "El biryani tiene una historia compleja que combina tradiciones culinarias locales del sur de Asia y de inspiración persa. Hyderabad, Lucknow, Calcuta y otros lugares han desarrollado estilos propios, por lo que ninguna receta representa todo el plato.",
      "flavor": "Fragante y complejo, más que simplemente picante: el cardamomo, la canela, las hierbas, la cebolla frita y el azafrán pueden superponerse a una base de especias más intensa.",
      "technique": "El arroz debe estar parcialmente cocido antes de formar las capas, ya que de otro modo puede quedar pastoso. Una olla bien sellada y fuego bajo permiten que el vapor termine de cocinarlo sin remover enérgicamente.",
      "essentials": [
        "Arroz basmati de grano largo, lavado y a menudo remojado.",
        "Relleno especiado de carne, pescado o verduras.",
        "Cebolla frita, hierbas y especias enteras de aroma cálido.",
        "Montaje en capas y cocción suave al vapor dum bajo una tapa bien ajustada."
      ],
      "recipe": {
        "label": "Biryani de pollo casero",
        "yield": "4–5 raciones",
        "time": "aprox. 90 min",
        "ingredients": [
          "350 g de arroz basmati",
          "600 g de muslos de pollo cortados en trozos",
          "150 g de yogur",
          "2 cebollas grandes cortadas en rodajas finas",
          "4 dientes de ajo",
          "30 g de jengibre",
          "1 cucharadita de comino",
          "1 cucharadita de cilantro",
          "1 cucharadita de garam masala",
          "1 rama de canela y 4 vainas de cardamomo",
          "menta y cilantro",
          "agua de azafrán, opcional"
        ],
        "steps": [
          "Lavar bien el arroz y dejarlo en remojo durante 20–30 minutos.",
          "Marinar el pollo con yogur, jengibre, ajo, especias y sal.",
          "Freír las cebollas hasta que estén bien doradas, reservar parte para la cobertura y cocinar el pollo con el resto.",
          "Cocer el arroz en agua salada hasta que esté aproximadamente al 70 por ciento de cocción y escurrirlo.",
          "Colocar en capas el arroz, el pollo, las hierbas y las cebollas fritas, sellar la olla y cocinar al vapor a fuego muy bajo durante 20–25 minutos antes de dejar reposar."
        ]
      },
      "variants": [
        "Hyderabadi: intensamente aromático y a menudo vinculado a la cocción dum.",
        "Lucknowi/Awadhi: condimentos generalmente más moderados y montaje en capas muy preciso.",
        "Calcuta: a menudo más suave y conocido por el uso de patata en muchas versiones.",
        "Biryani vegetariano con verduras, paneer o legumbres."
      ],
      "serving": [
        "Suele servirse con raita, ensalada o acompañamientos ácidos.",
        "Separar el arroz suavemente al servir para preservar los granos largos y las capas."
      ],
      "commonMistakes": [
        "Cocer por completo el arroz antes de la fase dum.",
        "Un relleno demasiado húmedo que deja el fondo pastoso.",
        "Remover enérgicamente después de la cocción al vapor y romper los granos de arroz."
      ]
    },
    "de": {
      "overview": "Biryani ist eine große Familie von Gerichten mit erheblichen regionalen Unterschieden. Viele Varianten verwenden vorgegarten Basmatireis, eine konzentrierte würzige Füllung und einen abschließenden Dum-Garvorgang, bei dem der Topf dicht verschlossen wird, sodass Reis und Füllung gegenseitig ihre Aromen aufnehmen.",
      "history": "Biryani hat eine komplexe Geschichte, die sowohl lokale südasiatische als auch persisch geprägte Küchentraditionen umfasst. Hyderabad, Lucknow, Kolkata und weitere Orte haben eigene Stile entwickelt, sodass kein einzelnes Rezept das gesamte Gericht repräsentieren kann.",
      "flavor": "Duftend und vielschichtig statt einfach nur scharf: Kardamom, Zimt, Kräuter, Röstzwiebeln und Safran können über einer kräftigeren Gewürzbasis liegen.",
      "technique": "Der Reis sollte vor dem Schichten vorgegart werden, sonst wird er leicht matschig. Ein dicht verschlossener Topf und geringe Hitze lassen den Dampf den Reis ohne kräftiges Umrühren fertig garen.",
      "essentials": [
        "Langkörniger Basmatireis, gewaschen und häufig eingeweicht.",
        "Gewürzte Füllung aus Fleisch, Fisch oder Gemüse.",
        "Gebratene Zwiebeln, Kräuter und ganze wärmende Gewürze.",
        "Schichten und sanftes Dum-Dämpfen unter dicht schließendem Deckel."
      ],
      "recipe": {
        "label": "Hähnchen-Biryani für die heimische Küche",
        "yield": "4–5 Portionen",
        "time": "ca. 90 Min.",
        "ingredients": [
          "350 g Basmatireis",
          "600 g Hähnchenschenkel, in Stücke geschnitten",
          "150 g Joghurt",
          "2 große Zwiebeln, in dünne Scheiben geschnitten",
          "4 Knoblauchzehen",
          "30 g Ingwer",
          "1 TL Kreuzkümmel",
          "1 TL Koriander",
          "1 TL Garam Masala",
          "1 Zimtstange und 4 Kardamomkapseln",
          "Minze und Koriander",
          "Safranwasser, optional"
        ],
        "steps": [
          "Reis gründlich waschen und 20–30 Minuten einweichen.",
          "Hähnchen mit Joghurt, Ingwer, Knoblauch, Gewürzen und Salz marinieren.",
          "Zwiebeln kräftig goldbraun braten, einen Teil für die Garnitur zurücklegen und das Hähnchen mit dem Rest garen.",
          "Reis in Salzwasser etwa zu 70 Prozent gar kochen und abgießen.",
          "Reis, Hähnchen, Kräuter und gebratene Zwiebeln schichten, Topf dicht verschließen und bei sehr geringer Hitze 20–25 Minuten dämpfen, danach ruhen lassen."
        ]
      },
      "variants": [
        "Hyderabadi: intensiv aromatisch und häufig eng mit der Dum-Garmethode verbunden.",
        "Lucknowi/Awadhi: oft zurückhaltender gewürzt und sehr präzise geschichtet.",
        "Kolkata: häufig milder und in vielen Varianten für die Verwendung von Kartoffeln bekannt.",
        "Gemüse-Biryani mit Gemüse, Paneer oder Hülsenfrüchten."
      ],
      "serving": [
        "Häufig mit Raita, Salat oder säuerlichen Beilagen serviert.",
        "Reis beim Servieren vorsichtig auflockern, damit die langen Körner und Schichten erhalten bleiben."
      ],
      "commonMistakes": [
        "Reis vor der Dum-Phase vollständig garen.",
        "Eine zu feuchte Füllung, die den Boden matschig macht.",
        "Nach dem Dämpfen kräftig umrühren und die Reiskörner zerbrechen."
      ]
    }
  },
  "falafel": {
    "fr": {
      "overview": "Les falafels sont généralement préparés à partir de pois chiches ou de fèves crus, préalablement trempés puis mixés avec des herbes et des aromates. Lorsque le mélange est suffisamment grossier et sec, il gonfle à la friture et donne un cœur moelleux et aéré plutôt que compact.",
      "history": "Leur origine exacte est débattue, mais les falafels ont des liens historiques forts avec l’Égypte et le Levant. Les ingrédients, l’assaisonnement, la forme et le service varient selon les pays, les villes et les familles.",
      "flavor": "Saveur de légumineuses aux notes de noisette, cumin, coriandre, ail et herbes fraîches, avec un goût nettement grillé dû à la friture.",
      "technique": "Les légumineuses sèches sont trempées mais normalement pas cuites avant d’être mixées. Le mélange doit ressembler à des miettes grossières et humides et reposer avant le façonnage ; une purée trop fine produit des falafels denses.",
      "essentials": [
        "Pois chiches ou fèves secs, longuement trempés.",
        "Persil, coriandre, oignon et ail.",
        "Cumin et autres épices régionales.",
        "Une température de friture suffisante pour que la croûte se forme rapidement."
      ],
      "recipe": {
        "label": "Falafels aux pois chiches",
        "yield": "18–20 pièces",
        "time": "env. 35 min + 12–18 h de trempage",
        "ingredients": [
          "250 g de pois chiches secs",
          "1 petit oignon",
          "3 gousses d’ail",
          "1 grosse poignée de persil",
          "1 petite poignée de coriandre",
          "1 c. à café de cumin",
          "1 c. à café de coriandre moulue",
          "1/2 c. à café de levure chimique",
          "1–1,5 c. à café de sel",
          "huile neutre pour la friture"
        ],
        "steps": [
          "Faire tremper les pois chiches dans beaucoup d’eau froide pendant 12–18 heures et bien les sécher.",
          "Mixer par impulsions les pois chiches, l’oignon, l’ail et les herbes jusqu’à obtenir des miettes grossières et humides.",
          "Incorporer les épices, la levure chimique et le sel, puis laisser reposer au moins 20 minutes.",
          "Former de petites boules ou galettes plates et en tester une dans l’huile avant de faire frire les autres.",
          "Faire frire jusqu’à ce qu’ils soient bien dorés, croustillants à l’extérieur et chauds à cœur, puis égoutter sur une grille."
        ]
      },
      "variants": [
        "Falafels levantins aux pois chiches.",
        "Ta’ameya égyptienne aux fèves, souvent très riche en herbes vertes.",
        "Falafels enrobés de sésame.",
        "Les variantes au four existent mais ont une texture différente de celle des falafels frits."
      ],
      "serving": [
        "Servir dans du pain pita ou en mezzé avec de la sauce tahini, une salade et des légumes marinés.",
        "Des garnitures fraîches et acidulées contrastent avec la croûte frite."
      ],
      "commonMistakes": [
        "Utiliser des pois chiches cuits, ce qui donne un mélange peu ferme ou pâteux.",
        "Mixer jusqu’à obtenir la consistance du houmous.",
        "Utiliser une huile trop froide, ce qui rend les falafels lourds et gras."
      ]
    },
    "pt": {
      "overview": "O falafel é normalmente preparado com grão-de-bico ou favas crus, demolhados e triturados com ervas e aromáticos. Quando a mistura é suficientemente grossa e seca, expande-se durante a fritura, criando um interior húmido e poroso em vez de compacto.",
      "history": "A sua origem exata é discutida, mas o falafel tem fortes ligações históricas ao Egito e ao Levante. Os ingredientes, os temperos, a forma e o modo de servir variam entre países, cidades e famílias.",
      "flavor": "Leguminosas com notas de frutos secos, cominhos, coentros, alho e ervas frescas, com um sabor tostado característico da fritura.",
      "technique": "As leguminosas secas são demolhadas, mas normalmente não cozidas antes de triturar. A mistura deve assemelhar-se a migalhas grossas e húmidas e repousar antes de ser moldada; um puré demasiado fino produz falafel denso.",
      "essentials": [
        "Grão-de-bico ou favas secos, demolhados durante bastante tempo.",
        "Salsa, coentros, cebola e alho.",
        "Cominhos e outras especiarias regionais.",
        "Temperatura de fritura suficientemente elevada para formar rapidamente a crosta."
      ],
      "recipe": {
        "label": "Falafel de grão-de-bico",
        "yield": "18–20 unidades",
        "time": "cerca de 35 min + 12–18 h de demolha",
        "ingredients": [
          "250 g de grão-de-bico seco",
          "1 cebola pequena",
          "3 dentes de alho",
          "1 mão-cheia grande de salsa",
          "1 mão-cheia pequena de coentros",
          "1 colher de chá de cominhos",
          "1 colher de chá de coentros em pó",
          "1/2 colher de chá de fermento em pó",
          "1–1,5 colheres de chá de sal",
          "óleo neutro para fritar em imersão"
        ],
        "steps": [
          "Demolhar o grão-de-bico em bastante água fria durante 12–18 horas e secá-lo bem.",
          "Triturar o grão-de-bico, a cebola, o alho e as ervas em impulsos curtos até obter migalhas grossas e húmidas.",
          "Misturar as especiarias, o fermento e o sal e deixar repousar pelo menos 20 minutos.",
          "Moldar pequenas bolas ou discos e testar uma unidade no óleo antes de fritar as restantes.",
          "Fritar em imersão até ficarem bem dourados, estaladiços por fora e quentes por dentro, e escorrer sobre uma grelha."
        ]
      },
      "variants": [
        "Falafel levantino de grão-de-bico.",
        "Ta’ameya egípcia de favas, frequentemente com forte presença de ervas verdes.",
        "Falafel revestido de sementes de sésamo.",
        "Existem versões assadas no forno, mas têm uma textura diferente do falafel frito."
      ],
      "serving": [
        "Servir em pão pita ou como parte de mezze com molho de tahini, salada e pickles.",
        "Guarnições frescas e ácidas são importantes para contrastar com a crosta frita."
      ],
      "commonMistakes": [
        "Utilizar grão-de-bico cozido, obtendo uma mistura pouco firme ou pastosa.",
        "Triturar até atingir a consistência do húmus.",
        "Óleo demasiado frio, tornando o falafel pesado e gorduroso."
      ]
    },
    "es": {
      "overview": "El falafel suele elaborarse con garbanzos o habas crudos, previamente remojados y triturados con hierbas y aromáticos. Cuando la mezcla es lo bastante gruesa y seca, se expande durante la fritura y produce un interior húmedo y poroso en lugar de compacto.",
      "history": "Su origen exacto es objeto de debate, pero el falafel tiene fuertes vínculos históricos con Egipto y el Levante. Los ingredientes, los condimentos, la forma y el modo de servirlo varían entre países, ciudades y familias.",
      "flavor": "Legumbres con notas de frutos secos, comino, cilantro, ajo y hierbas frescas, con un marcado sabor tostado debido a la fritura.",
      "technique": "Las legumbres secas se remojan, pero normalmente no se cuecen antes de triturarlas. La mezcla debe parecer migas gruesas y húmedas y reposar antes de darle forma; un puré demasiado fino produce falafel denso.",
      "essentials": [
        "Garbanzos o habas secos, remojados durante mucho tiempo.",
        "Perejil, cilantro, cebolla y ajo.",
        "Comino y otras especias regionales.",
        "Una temperatura de fritura suficientemente alta para formar rápidamente la corteza."
      ],
      "recipe": {
        "label": "Falafel de garbanzos",
        "yield": "18–20 unidades",
        "time": "aprox. 35 min + 12–18 h de remojo",
        "ingredients": [
          "250 g de garbanzos secos",
          "1 cebolla pequeña",
          "3 dientes de ajo",
          "1 puñado grande de perejil",
          "1 puñado pequeño de cilantro",
          "1 cucharadita de comino",
          "1 cucharadita de cilantro molido",
          "1/2 cucharadita de levadura química",
          "1–1,5 cucharaditas de sal",
          "aceite neutro para freír en abundancia"
        ],
        "steps": [
          "Remojar los garbanzos en abundante agua fría durante 12–18 horas y secarlos bien.",
          "Triturar los garbanzos, la cebolla, el ajo y las hierbas con impulsos cortos hasta obtener migas gruesas y húmedas.",
          "Mezclar las especias, la levadura química y la sal y dejar reposar al menos 20 minutos.",
          "Formar bolitas o discos planos y probar uno en el aceite antes de freír el resto.",
          "Freír en abundante aceite hasta que estén bien dorados, crujientes por fuera y calientes por dentro, y escurrir sobre una rejilla."
        ]
      },
      "variants": [
        "Falafel levantino de garbanzos.",
        "Ta’ameya egipcia de habas, a menudo con una marcada presencia de hierbas verdes.",
        "Falafel recubierto de sésamo.",
        "Existen versiones al horno, pero su textura difiere de la del falafel frito."
      ],
      "serving": [
        "Servir en pan de pita o como parte de un mezze con salsa de tahini, ensalada y encurtidos.",
        "Las guarniciones frescas y ácidas son importantes para contrastar con la corteza frita."
      ],
      "commonMistakes": [
        "Utilizar garbanzos cocidos, lo que produce una mezcla poco firme o pastosa.",
        "Triturar hasta obtener la consistencia del hummus.",
        "Aceite demasiado frío, que deja el falafel pesado y grasiento."
      ]
    },
    "de": {
      "overview": "Falafel werden meist aus ungekochten, eingeweichten Kichererbsen oder dicken Bohnen hergestellt, die mit Kräutern und aromatischen Zutaten zerkleinert werden. Ist die Masse ausreichend grob und trocken, dehnt sie sich beim Frittieren aus und erhält einen saftigen, porösen statt kompakten Kern.",
      "history": "Der genaue Ursprung ist umstritten, doch Falafel haben enge historische Verbindungen zu Ägypten und der Levante. Zutaten, Würzung, Form und Servierweise variieren zwischen Ländern, Städten und Familien.",
      "flavor": "Nussige Hülsenfrüchte, Kreuzkümmel, Koriander, Knoblauch und frische Kräuter mit einem ausgeprägten Röstaroma vom Frittieren.",
      "technique": "Getrocknete Hülsenfrüchte werden eingeweicht, aber vor dem Zerkleinern normalerweise nicht gekocht. Die Masse sollte groben, feuchten Krümeln ähneln und vor dem Formen ruhen; zu feines Püree führt zu dichten Falafeln.",
      "essentials": [
        "Getrocknete Kichererbsen oder dicke Bohnen, lange eingeweicht.",
        "Petersilie, Koriander, Zwiebel und Knoblauch.",
        "Kreuzkümmel und weitere regionale Gewürze.",
        "Eine ausreichend hohe Frittiertemperatur, damit sich die Kruste schnell bildet."
      ],
      "recipe": {
        "label": "Kichererbsen-Falafel",
        "yield": "18–20 Stück",
        "time": "ca. 35 Min. + 12–18 Std. Einweichen",
        "ingredients": [
          "250 g getrocknete Kichererbsen",
          "1 kleine Zwiebel",
          "3 Knoblauchzehen",
          "1 große Handvoll Petersilie",
          "1 kleine Handvoll Koriander",
          "1 TL Kreuzkümmel",
          "1 TL gemahlener Koriander",
          "1/2 TL Backpulver",
          "1–1,5 TL Salz",
          "neutrales Öl zum Frittieren"
        ],
        "steps": [
          "Kichererbsen in reichlich kaltem Wasser 12–18 Stunden einweichen und gut trocknen.",
          "Kichererbsen, Zwiebel, Knoblauch und Kräuter in kurzen Intervallen zerkleinern, bis grobe, feuchte Krümel entstehen.",
          "Gewürze, Backpulver und Salz untermischen und die Masse mindestens 20 Minuten ruhen lassen.",
          "Kleine Kugeln oder flache Taler formen und zunächst einen im Öl testen, bevor der Rest frittiert wird.",
          "Frittieren, bis sie kräftig goldbraun, außen knusprig und durchgehend heiß sind, dann auf einem Gitter abtropfen lassen."
        ]
      },
      "variants": [
        "Levantinische Kichererbsen-Falafel.",
        "Ägyptische Ta’ameya aus dicken Bohnen, oft mit ausgeprägt grüner Kräuternote.",
        "Falafel mit Sesamhülle.",
        "Ofenvarianten gibt es ebenfalls, sie haben jedoch eine andere Textur als frittierte Falafel."
      ],
      "serving": [
        "In Pita oder als Teil von Mezze mit Tahinisauce, Salat und eingelegtem Gemüse servieren.",
        "Säuerliche, frische Garnituren bilden einen wichtigen Kontrast zur frittierten Kruste."
      ],
      "commonMistakes": [
        "Gekochte Kichererbsen verwenden, wodurch eine lockere oder breiige Masse entsteht.",
        "Die Masse bis zur Konsistenz von Hummus zerkleinern.",
        "Zu kühles Öl, wodurch die Falafel schwer und fettig werden."
      ]
    }
  },
  "tacos-al-pastor": {
    "fr": {
      "overview": "L’al pastor associe les traditions mexicaines du piment et du maïs à une technique de cuisson sur broche verticale introduite par l’immigration de Méditerranée orientale. La viande forme des bords foncés et caramélisés tout en restant juteuse à l’intérieur.",
      "history": "Le plat s’est développé au Mexique au cours du XXe siècle, à la rencontre des traditions locales du taco et de la cuisson verticale apparentée au shawarma. Il est particulièrement associé à Mexico et au centre du pays.",
      "flavor": "Porc grillé et juteux, piments secs, achiote, acidité et épices, équilibrés par l’oignon cru, la coriandre et la salsa. L’ananas est fréquent mais pas systématique.",
      "technique": "À la maison, on peut imiter l’effet du trompo en faisant mariner de fines tranches de porc puis en les saisissant à feu très vif par petites quantités avant de les hacher. Rechercher des bords bien dorés sans dessécher la viande.",
      "essentials": [
        "Porc finement tranché.",
        "Marinade au piment sec, à l’achiote et à l’acidité marquée.",
        "Petites tortillas de maïs.",
        "Oignon, coriandre, salsa et citron vert pour la fraîcheur."
      ],
      "recipe": {
        "label": "Tacos al pastor à la poêle",
        "yield": "12 tacos",
        "time": "env. 45 min + marinade",
        "ingredients": [
          "700 g d’échine de porc en fines tranches",
          "2 c. à soupe de pâte d’achiote",
          "2 piments guajillo séchés, réhydratés",
          "2 c. à soupe de vinaigre",
          "1 dl de jus d’orange",
          "2 gousses d’ail",
          "1 c. à café d’origan",
          "12 petites tortillas de maïs",
          "oignon et coriandre",
          "citron vert, salsa et ananas selon le goût"
        ],
        "steps": [
          "Mixer achiote, piment, vinaigre, orange, ail et épices en une marinade lisse.",
          "Faire mariner le porc au moins deux heures, idéalement toute la nuit.",
          "Saisir la viande dans une poêle très chaude par petites quantités pour bien colorer les bords.",
          "Laisser reposer brièvement puis hacher en petits morceaux ; saisir encore rapidement si souhaité.",
          "Réchauffer les tortillas et les garnir de viande, oignon, coriandre, salsa, citron vert et éventuellement ananas."
        ]
      },
      "variants": [
        "Version de taquería cuite sur un trompo.",
        "Version maison à la poêle ou sous le gril.",
        "Certains établissements servent de l’ananas placé au sommet du trompo, d’autres non."
      ],
      "serving": [
        "Servir en petits tacos, généralement plusieurs par personne.",
        "La salsa et le citron vert doivent être suffisamment présents pour équilibrer la viande grasse."
      ],
      "commonMistakes": [
        "Morceaux de viande trop épais, sans bords caramélisés.",
        "Marinade trop sucrée qui brûle avant que la viande soit cuite.",
        "Tortillas froides et sèches qui se fissurent autour de la garniture."
      ]
    },
    "pt": {
      "overview": "O al pastor combina as tradições mexicanas da malagueta e do milho com uma técnica de assar num espeto vertical introduzida pela imigração do Mediterrâneo oriental. A carne ganha extremidades escuras e caramelizadas, mantendo o interior suculento.",
      "history": "O prato desenvolveu-se no México ao longo do século XX, do encontro das tradições locais de tacos com a confeção em espeto vertical relacionada com o shawarma. Está especialmente associado à Cidade do México e ao centro do país.",
      "flavor": "Carne de porco tostada e suculenta, com malagueta seca, achiote, acidez e especiarias, equilibrada pela cebola crua, coentros e salsa. O ananás é comum, mas não universal.",
      "technique": "Em casa, pode imitar-se o efeito do trompo marinando fatias finas de porco e salteando-as em lume muito forte, em pequenas porções, antes de picar. Pretendem-se extremidades bem douradas sem secar a carne.",
      "essentials": [
        "Carne de porco cortada em fatias finas.",
        "Marinada com malagueta seca, achiote e acidez.",
        "Pequenas tortilhas de milho.",
        "Cebola, coentros, salsa e lima para um acabamento fresco."
      ],
      "recipe": {
        "label": "Tacos de frigideira inspirados no al pastor",
        "yield": "12 tacos",
        "time": "cerca de 45 min + marinada",
        "ingredients": [
          "700 g de cachaço de porco em fatias finas",
          "2 colheres de sopa de pasta de achiote",
          "2 malaguetas guajillo secas, demolhadas",
          "2 colheres de sopa de vinagre",
          "1 dl de sumo de laranja",
          "2 dentes de alho",
          "1 colher de chá de orégãos",
          "12 pequenas tortilhas de milho",
          "cebola e coentros",
          "lima, salsa e ananás a gosto"
        ],
        "steps": [
          "Triturar achiote, malagueta, vinagre, laranja, alho e especiarias até obter uma marinada lisa.",
          "Marinar o porco durante pelo menos duas horas, de preferência durante a noite.",
          "Fritar a carne numa frigideira muito quente, em pequenas porções, até as extremidades ganharem cor intensa.",
          "Deixar repousar brevemente e picar em pequenos pedaços; saltear novamente por instantes, se desejado.",
          "Aquecer as tortilhas e rechear com carne, cebola, coentros, salsa, lima e ananás opcional."
        ]
      },
      "variants": [
        "Versão de taquería preparada num trompo.",
        "Versão caseira na frigideira ou sob o grill do forno.",
        "Alguns estabelecimentos servem ananás do topo do trompo; outros não."
      ],
      "serving": [
        "Servir como tacos pequenos, geralmente vários por pessoa.",
        "A salsa e a lima devem ter presença suficiente para equilibrar a carne gorda."
      ],
      "commonMistakes": [
        "Pedaços de carne demasiado grossos, sem extremidades caramelizadas.",
        "Marinada demasiado doce que queima antes de a carne estar cozinhada.",
        "Tortilhas frias e secas que racham em torno do recheio."
      ]
    },
    "es": {
      "overview": "El al pastor combina las tradiciones mexicanas del chile y el maíz con la técnica de asado en un espetón vertical introducida por inmigrantes del Mediterráneo oriental. La carne adquiere bordes oscuros y caramelizados mientras permanece jugosa por dentro.",
      "history": "El plato se desarrolló en México durante el siglo XX, del encuentro entre las tradiciones locales del taco y el asado vertical relacionado con el shawarma. Se asocia especialmente con Ciudad de México y el centro del país.",
      "flavor": "Cerdo asado y jugoso con chiles secos, achiote, acidez y especias, equilibrado por cebolla cruda, cilantro y salsa. La piña es habitual, pero no universal.",
      "technique": "En casa se puede imitar el efecto del trompo marinando láminas finas de cerdo y salteándolas a fuego muy fuerte en tandas antes de picarlas. Se buscan bordes bien dorados sin resecar la carne.",
      "essentials": [
        "Cerdo cortado en láminas finas.",
        "Marinado con chile seco, achiote y acidez.",
        "Tortillas pequeñas de maíz.",
        "Cebolla, cilantro, salsa y lima para un toque fresco."
      ],
      "recipe": {
        "label": "Tacos de sartén inspirados en el al pastor",
        "yield": "12 tacos",
        "time": "aprox. 45 min + marinado",
        "ingredients": [
          "700 g de cuello de cerdo en láminas finas",
          "2 cucharadas de pasta de achiote",
          "2 chiles guajillo secos, remojados",
          "2 cucharadas de vinagre",
          "1 dl de zumo de naranja",
          "2 dientes de ajo",
          "1 cucharadita de orégano",
          "12 tortillas pequeñas de maíz",
          "cebolla y cilantro",
          "lima, salsa y piña al gusto"
        ],
        "steps": [
          "Triturar achiote, chile, vinagre, naranja, ajo y especias hasta obtener un marinado homogéneo.",
          "Marinar el cerdo al menos dos horas, preferiblemente toda la noche.",
          "Saltear la carne en una sartén muy caliente en tandas pequeñas hasta que los bordes adquieran un color intenso.",
          "Dejar reposar brevemente y picar en trozos pequeños; dar un último salteado rápido si se desea.",
          "Calentar las tortillas y rellenarlas con carne, cebolla, cilantro, salsa, lima y piña opcional."
        ]
      },
      "variants": [
        "Versión de taquería preparada en un trompo.",
        "Versión casera en sartén o bajo el gratinador.",
        "Algunos locales sirven piña de la parte superior del trompo; otros no."
      ],
      "serving": [
        "Servir en tacos pequeños, normalmente varios por persona.",
        "La salsa y la lima deben destacar lo suficiente para equilibrar la carne grasa."
      ],
      "commonMistakes": [
        "Trozos de carne demasiado gruesos, sin bordes caramelizados.",
        "Marinado demasiado dulce que se quema antes de que la carne esté hecha.",
        "Tortillas frías y secas que se agrietan alrededor del relleno."
      ]
    },
    "de": {
      "overview": "Al Pastor verbindet mexikanische Chili- und Maistraditionen mit einer durch Einwanderung aus dem östlichen Mittelmeerraum eingeführten vertikalen Spießgartechnik. Das Fleisch erhält dunkle, karamellisierte Ränder und bleibt innen saftig.",
      "history": "Das Gericht entwickelte sich im Laufe des 20. Jahrhunderts in Mexiko aus lokalen Taco-Traditionen und der mit Shawarma verwandten vertikalen Spießgartechnik. Es wird besonders mit Mexiko-Stadt und Zentralmexiko verbunden.",
      "flavor": "Geröstetes, saftiges Schweinefleisch mit getrockneten Chilis, Achiote, Säure und Gewürzen, ausgeglichen durch rohe Zwiebeln, Koriander und Salsa. Ananas ist häufig, aber nicht überall üblich.",
      "technique": "Zu Hause lässt sich der Trompo-Effekt nachahmen, indem dünne Schweinefleischscheiben mariniert, portionsweise bei sehr hoher Hitze gebraten und anschließend gehackt werden. Ziel sind viele gebräunte Ränder, ohne das Fleisch auszutrocknen.",
      "essentials": [
        "Dünn geschnittenes Schweinefleisch.",
        "Marinade mit getrockneten Chilis, Achiote und Säure.",
        "Kleine Maistortillas.",
        "Zwiebeln, Koriander, Salsa und Limette für einen frischen Abschluss."
      ],
      "recipe": {
        "label": "Al-Pastor-inspirierte Tacos aus der Pfanne",
        "yield": "12 Tacos",
        "time": "ca. 45 Min. + Marinierzeit",
        "ingredients": [
          "700 g Schweinenacken in dünnen Scheiben",
          "2 EL Achiote-Paste",
          "2 getrocknete Guajillo-Chilis, eingeweicht",
          "2 EL Essig",
          "1 dl Orangensaft",
          "2 Knoblauchzehen",
          "1 TL Oregano",
          "12 kleine Maistortillas",
          "Zwiebel und Koriander",
          "Limette, Salsa und Ananas nach Geschmack"
        ],
        "steps": [
          "Achiote, Chili, Essig, Orange, Knoblauch und Gewürze zu einer glatten Marinade pürieren.",
          "Schweinefleisch mindestens zwei Stunden, vorzugsweise über Nacht, marinieren.",
          "Fleisch in einer sehr heißen Pfanne portionsweise braten, bis die Ränder kräftig gebräunt sind.",
          "Kurz ruhen lassen und klein hacken; nach Wunsch nochmals kurz anbraten.",
          "Tortillas erwärmen und mit Fleisch, Zwiebeln, Koriander, Salsa, Limette und optional Ananas füllen."
        ]
      },
      "variants": [
        "Taquería-Variante vom Trompo.",
        "Hausvariante aus der Pfanne oder unter dem Grill.",
        "Mancherorts wird Ananas von der Spitze des Trompo serviert, andernorts nicht."
      ],
      "serving": [
        "Als kleine Tacos servieren, meist mehrere pro Person.",
        "Salsa und Limette sollten deutlich genug sein, um das fettreiche Fleisch auszugleichen."
      ],
      "commonMistakes": [
        "Zu dicke Fleischstücke ohne karamellisierte Ränder.",
        "Eine zu süße Marinade, die verbrennt, bevor das Fleisch gar ist.",
        "Kalte, trockene Tortillas, die um die Füllung aufbrechen."
      ]
    }
  },
  "pad-thai": {
    "fr": {
      "overview": "Le pad thaï est réussi lorsque les nouilles restent élastiques et que la sauce les enrobe sans détremper le plat. Le tamarin apporte l’acidité principale, tandis que la sauce de poisson et le sucre apportent salinité et douceur.",
      "history": "Le plat a acquis une place nationale particulière en Thaïlande au XXe siècle et compte aujourd’hui parmi les plats thaïlandais les plus connus à l’étranger. Les versions de restaurant varient beaucoup en douceur et en choix de protéines.",
      "flavor": "Sucré, acide, salé et riche en umami, avec des notes de fruits secs et de citron vert frais. Le piment est souvent servi à part pour ajuster le piquant.",
      "technique": "Faire tremper les nouilles de riz plutôt que de les cuire entièrement à l’avance. Le wok doit être chaud et la sauce mélangée avant de commencer la cuisson.",
      "essentials": [
        "Nouilles de riz plates.",
        "Tamarin, sauce de poisson et sucre pour la base de sauce.",
        "Œufs, tofu, crevettes ou poulet selon la variante.",
        "Pousses de haricots mungo, cacahuètes, citron vert et de préférence ciboule chinoise à l’ail."
      ],
      "recipe": {
        "label": "Pad thaï au tofu et aux crevettes",
        "yield": "4 portions",
        "time": "env. 35 min",
        "ingredients": [
          "300 g de nouilles de riz plates",
          "3 c. à soupe de concentré de tamarin",
          "3 c. à soupe de sauce de poisson",
          "2–3 c. à soupe de sucre de palme ou de cassonade",
          "2 œufs",
          "200 g de tofu ferme",
          "200 g de crevettes décortiquées, facultatives",
          "150 g de pousses de haricots mungo",
          "60 g de cacahuètes grillées",
          "citron vert et oignons nouveaux"
        ],
        "steps": [
          "Faire tremper les nouilles jusqu’à ce qu’elles soient souples mais encore fermes.",
          "Chauffer le tamarin, la sauce de poisson et le sucre ensemble pour obtenir une sauce homogène.",
          "Saisir rapidement le tofu et les éventuelles crevettes dans un wok chaud et les pousser sur le côté.",
          "Ajouter les œufs, puis les nouilles et la sauce, et mélanger rapidement jusqu’à ce que les nouilles soient tendres et brillantes.",
          "Incorporer la majeure partie des pousses et servir avec cacahuètes, citron vert et oignons nouveaux."
        ]
      },
      "variants": [
        "Aux crevettes, une version courante au restaurant.",
        "Au poulet ou au tofu.",
        "Végétarien avec sauce soja à la place de la sauce de poisson et davantage de tofu."
      ],
      "serving": [
        "Servir avec citron vert, cacahuètes et piment pour que chacun puisse ajuster le goût.",
        "Les pousses doivent garder un croquant marqué."
      ],
      "commonMistakes": [
        "Cuire complètement les nouilles de riz avant de les sauter.",
        "Trop de sauce, ce qui rend le plat sucré et collant.",
        "Poêle trop petite ou trop froide, qui cuit à la vapeur au lieu de saisir."
      ]
    },
    "pt": {
      "overview": "O pad thai resulta bem quando os noodles estão elásticos e o molho os envolve sem deixar o prato aguado. O tamarindo fornece a acidez principal, enquanto o molho de peixe e o açúcar dão salinidade e doçura.",
      "history": "O prato adquiriu um papel nacional próprio na Tailândia no século XX e está hoje entre os pratos tailandeses mais conhecidos internacionalmente. As versões de restaurante variam muito em doçura e na escolha da proteína.",
      "flavor": "Doce, ácido, salgado e rico em umami, com notas de frutos secos e lima fresca. A malagueta é frequentemente servida à parte para ajustar o picante.",
      "technique": "Demolhar os noodles de arroz em vez de os cozer completamente de antemão. O wok deve estar quente e o molho deve ser misturado antes de começar a saltear.",
      "essentials": [
        "Noodles planos de arroz.",
        "Tamarindo, molho de peixe e açúcar na base do molho.",
        "Ovos, tofu, camarão ou frango, consoante a variante.",
        "Rebentos de feijão-mungo, amendoins, lima e, de preferência, cebolinho chinês."
      ],
      "recipe": {
        "label": "Pad thai com tofu e camarão",
        "yield": "4 porções",
        "time": "cerca de 35 min",
        "ingredients": [
          "300 g de noodles planos de arroz",
          "3 colheres de sopa de concentrado de tamarindo",
          "3 colheres de sopa de molho de peixe",
          "2–3 colheres de sopa de açúcar de palma ou mascavado",
          "2 ovos",
          "200 g de tofu firme",
          "200 g de camarão descascado, opcional",
          "150 g de rebentos de feijão-mungo",
          "60 g de amendoins torrados",
          "lima e cebolinha-verde"
        ],
        "steps": [
          "Demolhar os noodles até ficarem maleáveis mas ainda firmes.",
          "Aquecer o tamarindo, o molho de peixe e o açúcar até obter um molho homogéneo.",
          "Saltear rapidamente o tofu e o eventual camarão num wok quente e afastá-los para um lado.",
          "Juntar os ovos, depois os noodles e o molho, e envolver rapidamente até os noodles ficarem tenros e brilhantes.",
          "Envolver a maior parte dos rebentos e servir com amendoins, lima e cebolinha-verde."
        ]
      },
      "variants": [
        "Com camarão, uma versão comum nos restaurantes.",
        "Com frango ou tofu.",
        "Vegetariano, com molho de soja em vez de molho de peixe e tofu adicional."
      ],
      "serving": [
        "Servir com lima, amendoins e malagueta para que cada pessoa ajuste o sabor.",
        "Os rebentos devem manter uma textura bem crocante."
      ],
      "commonMistakes": [
        "Cozer completamente os noodles de arroz antes de os saltear.",
        "Demasiado molho, tornando o prato doce e pegajoso.",
        "Frigideira demasiado pequena ou fria, que coze a vapor em vez de saltear."
      ]
    },
    "es": {
      "overview": "El pad thai funciona cuando los fideos quedan elásticos y la salsa los recubre sin dejar el plato aguado. El tamarindo aporta la acidez principal, mientras que la salsa de pescado y el azúcar aportan salinidad y dulzor.",
      "history": "El plato adquirió un papel nacional propio en Tailandia en el siglo XX y hoy es uno de los platos tailandeses más conocidos internacionalmente. Las versiones de restaurante varían mucho en dulzor y elección de proteína.",
      "flavor": "Dulce, ácido, salado y rico en umami, con notas de frutos secos y lima fresca. El chile suele servirse aparte para ajustar el picante.",
      "technique": "Remojar los fideos de arroz en lugar de cocerlos completamente de antemano. El wok debe estar caliente y la salsa debe mezclarse antes de empezar a saltear.",
      "essentials": [
        "Fideos planos de arroz.",
        "Tamarindo, salsa de pescado y azúcar en la base de la salsa.",
        "Huevos, tofu, gambas o pollo según la variante.",
        "Brotes de judía mungo, cacahuetes, lima y preferiblemente cebollino chino."
      ],
      "recipe": {
        "label": "Pad thai con tofu y gambas",
        "yield": "4 raciones",
        "time": "aprox. 35 min",
        "ingredients": [
          "300 g de fideos planos de arroz",
          "3 cucharadas de concentrado de tamarindo",
          "3 cucharadas de salsa de pescado",
          "2–3 cucharadas de azúcar de palma o moreno",
          "2 huevos",
          "200 g de tofu firme",
          "200 g de gambas peladas, opcionales",
          "150 g de brotes de judía mungo",
          "60 g de cacahuetes tostados",
          "lima y cebolletas"
        ],
        "steps": [
          "Remojar los fideos hasta que estén flexibles pero todavía firmes.",
          "Calentar juntos el tamarindo, la salsa de pescado y el azúcar hasta obtener una salsa homogénea.",
          "Saltear rápidamente el tofu y las gambas, si se usan, en un wok caliente y apartarlos a un lado.",
          "Añadir los huevos, luego los fideos y la salsa, y mezclar rápidamente hasta que los fideos estén tiernos y brillantes.",
          "Incorporar la mayor parte de los brotes y servir con cacahuetes, lima y cebolletas."
        ]
      },
      "variants": [
        "Con gambas, una versión habitual en restaurantes.",
        "Con pollo o tofu.",
        "Vegetariano con salsa de soja en lugar de salsa de pescado y tofu adicional."
      ],
      "serving": [
        "Servir con lima, cacahuetes y chile para que cada comensal ajuste el sabor.",
        "Los brotes deben conservar una textura claramente crujiente."
      ],
      "commonMistakes": [
        "Cocer completamente los fideos de arroz antes de saltearlos.",
        "Demasiada salsa, que vuelve el plato dulce y pegajoso.",
        "Sartén demasiado pequeña o fría, que cuece al vapor en vez de saltear."
      ]
    },
    "de": {
      "overview": "Pad Thai gelingt, wenn die Nudeln elastisch bleiben und die Sauce sie umhüllt, ohne das Gericht wässrig zu machen. Tamarinde liefert die hauptsächliche Säure, Fischsauce und Zucker sorgen für Salzigkeit und Süße.",
      "history": "Das Gericht erhielt im 20. Jahrhundert in Thailand eine besondere nationale Bedeutung und zählt heute international zu den bekanntesten thailändischen Gerichten. Restaurantvarianten unterscheiden sich stark in Süße und Wahl der Eiweißquelle.",
      "flavor": "Süß, sauer, salzig und umamireich, mit nussigen Noten und frischer Limette. Chili wird häufig separat für zusätzliche Schärfe serviert.",
      "technique": "Reisnudeln einweichen, statt sie vorab vollständig zu kochen. Der Wok muss heiß sein, und die Sauce sollte vor dem Braten gemischt werden.",
      "essentials": [
        "Flache Reisnudeln.",
        "Tamarinde, Fischsauce und Zucker als Saucengrundlage.",
        "Eier, Tofu, Garnelen oder Hähnchen je nach Variante.",
        "Mungbohnensprossen, Erdnüsse, Limette und möglichst Knoblauch-Schnittlauch."
      ],
      "recipe": {
        "label": "Pad Thai mit Tofu und Garnelen",
        "yield": "4 Portionen",
        "time": "ca. 35 Min.",
        "ingredients": [
          "300 g flache Reisnudeln",
          "3 EL Tamarindenkonzentrat",
          "3 EL Fischsauce",
          "2–3 EL Palmzucker oder brauner Zucker",
          "2 Eier",
          "200 g fester Tofu",
          "200 g geschälte Garnelen, optional",
          "150 g Mungbohnensprossen",
          "60 g geröstete Erdnüsse",
          "Limette und Frühlingszwiebeln"
        ],
        "steps": [
          "Nudeln einweichen, bis sie biegsam, aber noch fest sind.",
          "Tamarinde, Fischsauce und Zucker zusammen zu einer glatten Sauce erhitzen.",
          "Tofu und gegebenenfalls Garnelen im heißen Wok kurz anbraten und zur Seite schieben.",
          "Eier, dann Nudeln und Sauce zugeben und rasch durchschwenken, bis die Nudeln weich sind und glänzen.",
          "Den Großteil der Sprossen unterheben und mit Erdnüssen, Limette und Frühlingszwiebeln servieren."
        ]
      },
      "variants": [
        "Mit Garnelen, eine gängige Restaurantvariante.",
        "Mit Hähnchen oder Tofu.",
        "Vegetarisch mit Sojasauce statt Fischsauce und zusätzlichem Tofu."
      ],
      "serving": [
        "Mit Limette, Erdnüssen und Chili servieren, damit jeder den Geschmack selbst abstimmen kann.",
        "Die Sprossen sollten deutlich knackig bleiben."
      ],
      "commonMistakes": [
        "Reisnudeln vor dem Braten vollständig garen.",
        "Zu viel Sauce, wodurch das Gericht süß und klebrig wird.",
        "Eine zu kleine oder kalte Pfanne, in der die Zutaten dünsten statt braten."
      ]
    }
  },
  "sushi": {
    "fr": {
      "overview": "Le sushi repose avant tout sur le riz. Le riz à sushi assaisonné constitue la base des nigiris, makis, chirashis et de nombreuses autres formes, tandis que le poisson cru n’est qu’une garniture possible parmi d’autres.",
      "history": "Le sushi trouve ses racines dans la conservation du poisson avec du riz fermenté, mais le sushi Edomae moderne s’est développé à Edo, aujourd’hui Tokyo, comme moyen rapide de servir des ingrédients plus frais. Le sushi actuel englobe des styles très traditionnels comme modernes.",
      "flavor": "Un bon sushi équilibre la légère acidité et la douceur du riz avec le sel, l’umami et le caractère des ingrédients. La température et la texture comptent autant que le goût.",
      "technique": "Rincer le riz, le cuire avec précision et incorporer le mélange vinaigré sans l’écraser. Façonner les nigiris délicatement : ils doivent se tenir sans être compacts.",
      "essentials": [
        "Riz japonais à grains courts, suffisamment collant.",
        "Vinaigre de riz, sucre et sel incorporés au riz encore chaud.",
        "Poisson, fruits de mer, œufs ou légumes selon le style.",
        "Nori, wasabi, sauce soja et garnitures utilisés avec parcimonie."
      ],
      "recipe": {
        "label": "Makis maison simples",
        "yield": "4 rouleaux",
        "time": "env. 50 min",
        "ingredients": [
          "300 g de riz à sushi",
          "3,5 dl d’eau",
          "4 c. à soupe de vinaigre de riz",
          "2 c. à soupe de sucre",
          "1 c. à café de sel",
          "4 feuilles de nori",
          "avocat et concombre coupés en bâtonnets",
          "200 g de saumon cuit ou autre garniture sans risque",
          "sauce soja et gingembre mariné"
        ],
        "steps": [
          "Rincer le riz jusqu’à ce que l’eau soit presque claire et l’égoutter avant cuisson.",
          "Cuire le riz selon les instructions du paquet et le laisser reposer à couvert.",
          "Dissoudre le sucre et le sel dans le vinaigre de riz et incorporer délicatement au riz chaud.",
          "Étaler une fine couche de riz sur le nori, aligner la garniture et rouler fermement à l’aide d’une natte en bambou ou de papier cuisson.",
          "Laisser les rouleaux reposer quelques minutes et les couper avec un couteau bien aiguisé et humide."
        ]
      },
      "variants": [
        "Nigiri : riz façonné à la main avec une garniture.",
        "Maki : riz et garniture roulés dans du nori.",
        "Chirashi : riz à sushi servi dans un bol avec des garnitures réparties dessus.",
        "Temaki : nori roulé à la main en forme de cône."
      ],
      "serving": [
        "Le sushi est meilleur lorsque le riz n’est pas froid comme au réfrigérateur.",
        "La sauce soja sert d’assaisonnement, pas de bain ; les pièces délicates en nécessitent peu."
      ],
      "commonMistakes": [
        "Riz trop humide qui devient pâteux.",
        "Trop de riz dans le rouleau de maki.",
        "Comprimer le riz au point de lui faire perdre sa texture."
      ]
    },
    "pt": {
      "overview": "O sushi é, antes de mais, uma questão de arroz. O arroz de sushi temperado constitui a base do nigiri, maki, chirashi e muitas outras formas, enquanto o peixe cru é apenas uma de várias coberturas e recheios possíveis.",
      "history": "O sushi tem raízes históricas na conservação de peixe com arroz fermentado, mas o sushi Edomae moderno desenvolveu-se em Edo, atual Tóquio, como uma forma rápida de servir ingredientes mais frescos. Hoje, o sushi abrange estilos muito tradicionais e modernos.",
      "flavor": "Um bom sushi equilibra a acidez suave e a doçura do arroz com o sal, o umami e o caráter dos ingredientes. A temperatura e a textura são tão importantes como o sabor.",
      "technique": "Lavar o arroz, cozê-lo com precisão e envolver a mistura de vinagre sem o esmagar. Moldar o nigiri delicadamente: deve manter a forma sem ficar compacto.",
      "essentials": [
        "Arroz japonês de grão curto com a aderência adequada.",
        "Vinagre de arroz, açúcar e sal envolvidos enquanto o arroz está quente.",
        "Peixe, marisco, ovos ou legumes escolhidos segundo o estilo.",
        "Nori, wasabi, molho de soja e guarnições usados com moderação."
      ],
      "recipe": {
        "label": "Maki caseiro simples",
        "yield": "4 rolos",
        "time": "cerca de 50 min",
        "ingredients": [
          "300 g de arroz para sushi",
          "3,5 dl de água",
          "4 colheres de sopa de vinagre de arroz",
          "2 colheres de sopa de açúcar",
          "1 colher de chá de sal",
          "4 folhas de nori",
          "abacate e pepino cortados em palitos",
          "200 g de salmão cozinhado ou outra cobertura segura",
          "molho de soja e gengibre em conserva"
        ],
        "steps": [
          "Lavar o arroz até a água ficar quase transparente e escorrer antes de cozer.",
          "Cozer o arroz segundo as instruções da embalagem e deixar repousar com a tampa colocada.",
          "Dissolver o açúcar e o sal no vinagre de arroz e envolver delicadamente a mistura no arroz quente.",
          "Espalhar uma camada fina de arroz sobre o nori, dispor o recheio em linha e enrolar firmemente com uma esteira de bambu ou papel vegetal.",
          "Deixar os rolos repousar alguns minutos e cortar com uma faca afiada e húmida."
        ]
      },
      "variants": [
        "Nigiri: arroz moldado à mão com uma cobertura.",
        "Maki: arroz e recheio enrolados em nori.",
        "Chirashi: arroz de sushi servido numa taça com coberturas distribuídas por cima.",
        "Temaki: nori enrolado à mão em forma de cone."
      ],
      "serving": [
        "O sushi é melhor quando o arroz não está frio de frigorífico.",
        "O molho de soja serve de tempero, não para mergulhar completamente as peças; as mais delicadas precisam de pouco."
      ],
      "commonMistakes": [
        "Arroz demasiado húmido que fica empapado.",
        "Demasiado arroz no rolo de maki.",
        "Comprimir demasiado o arroz, perdendo a sua textura."
      ]
    },
    "es": {
      "overview": "El sushi gira principalmente en torno al arroz. El arroz de sushi sazonado constituye la base del nigiri, maki, chirashi y muchas otras formas, mientras que el pescado crudo es solo una de varias coberturas y rellenos posibles.",
      "history": "El sushi tiene raíces históricas en la conservación del pescado con arroz fermentado, pero el sushi Edomae moderno se desarrolló en Edo, la actual Tokio, como una forma rápida de servir ingredientes más frescos. Hoy el sushi abarca estilos muy tradicionales y modernos.",
      "flavor": "Un buen sushi equilibra la suave acidez y el dulzor del arroz con la sal, el umami y el carácter de los ingredientes. La temperatura y la textura son tan importantes como el sabor.",
      "technique": "Lavar el arroz, cocerlo con precisión e incorporar la mezcla de vinagre sin aplastarlo. Moldear el nigiri con suavidad: debe mantener su forma sin quedar compacto.",
      "essentials": [
        "Arroz japonés de grano corto con la adherencia adecuada.",
        "Vinagre de arroz, azúcar y sal incorporados mientras el arroz está caliente.",
        "Pescado, marisco, huevos o verduras según el estilo.",
        "Nori, wasabi, salsa de soja y guarniciones utilizados con moderación."
      ],
      "recipe": {
        "label": "Maki casero sencillo",
        "yield": "4 rollos",
        "time": "aprox. 50 min",
        "ingredients": [
          "300 g de arroz para sushi",
          "3,5 dl de agua",
          "4 cucharadas de vinagre de arroz",
          "2 cucharadas de azúcar",
          "1 cucharadita de sal",
          "4 hojas de nori",
          "aguacate y pepino cortados en bastones",
          "200 g de salmón cocinado u otra cobertura segura",
          "salsa de soja y jengibre encurtido"
        ],
        "steps": [
          "Lavar el arroz hasta que el agua salga casi transparente y escurrir antes de cocer.",
          "Cocer el arroz según las instrucciones del paquete y dejar reposar con la tapa puesta.",
          "Disolver el azúcar y la sal en el vinagre de arroz e incorporar suavemente la mezcla al arroz caliente.",
          "Extender una capa fina de arroz sobre el nori, colocar el relleno en línea y enrollar firmemente con una esterilla de bambú o papel de horno.",
          "Dejar reposar los rollos unos minutos y cortar con un cuchillo afilado y húmedo."
        ]
      },
      "variants": [
        "Nigiri: arroz moldeado a mano con una cobertura.",
        "Maki: arroz y relleno enrollados en nori.",
        "Chirashi: arroz de sushi servido en un bol con coberturas repartidas por encima.",
        "Temaki: nori enrollado a mano en forma de cono."
      ],
      "serving": [
        "El sushi está mejor cuando el arroz no está frío de la nevera.",
        "La salsa de soja se utiliza como condimento, no como baño; las piezas delicadas necesitan poca."
      ],
      "commonMistakes": [
        "Arroz demasiado húmedo que queda pastoso.",
        "Demasiado arroz en el rollo de maki.",
        "Comprimir demasiado el arroz hasta perder su textura."
      ]
    },
    "de": {
      "overview": "Bei Sushi geht es in erster Linie um den Reis. Gewürzter Sushireis bildet die Grundlage von Nigiri, Maki, Chirashi und vielen weiteren Formen; roher Fisch ist nur einer von mehreren möglichen Belägen und Füllungen.",
      "history": "Sushi hat historische Wurzeln in der Konservierung von Fisch mit fermentiertem Reis. Modernes Edomae-Sushi entwickelte sich jedoch in Edo, dem heutigen Tokio, als schnelle Art, frischere Zutaten zu servieren. Heute umfasst Sushi sowohl sehr traditionelle als auch moderne Stile.",
      "flavor": "Gutes Sushi verbindet die milde Säure und Süße des Reises mit Salz, Umami und dem Charakter der Zutaten. Temperatur und Textur sind ebenso wichtig wie der Geschmack.",
      "technique": "Reis waschen, präzise garen und die Essigmischung unterheben, ohne ihn zu zerdrücken. Nigiri vorsichtig formen: Es soll zusammenhalten, ohne kompakt zu sein.",
      "essentials": [
        "Japanischer Rundkornreis mit der richtigen Klebrigkeit.",
        "Reisessig, Zucker und Salz, unter den noch warmen Reis gehoben.",
        "Fisch, Meeresfrüchte, Eier oder Gemüse je nach Stil.",
        "Nori, Wasabi, Sojasauce und Garnituren sparsam eingesetzt."
      ],
      "recipe": {
        "label": "Einfache hausgemachte Maki",
        "yield": "4 Rollen",
        "time": "ca. 50 Min.",
        "ingredients": [
          "300 g Sushireis",
          "3,5 dl Wasser",
          "4 EL Reisessig",
          "2 EL Zucker",
          "1 TL Salz",
          "4 Noriblätter",
          "Avocado und Gurke in Stifte geschnitten",
          "200 g gegarter Lachs oder ein anderer sicherer Belag",
          "Sojasauce und eingelegter Ingwer"
        ],
        "steps": [
          "Reis waschen, bis das Wasser fast klar ist, und vor dem Garen abtropfen lassen.",
          "Reis nach Packungsanweisung kochen und zugedeckt ruhen lassen.",
          "Zucker und Salz im Reisessig auflösen und vorsichtig unter den warmen Reis heben.",
          "Eine dünne Reisschicht auf dem Nori verteilen, die Füllung in einer Linie anordnen und mithilfe einer Bambusmatte oder Backpapier fest aufrollen.",
          "Rollen einige Minuten ruhen lassen und mit einem feuchten, scharfen Messer aufschneiden."
        ]
      },
      "variants": [
        "Nigiri: von Hand geformter Reis mit einem Belag.",
        "Maki: Reis und Füllung in Nori gerollt.",
        "Chirashi: Sushireis in einer Schüssel mit darüber verteilten Belägen.",
        "Temaki: von Hand zu einer Tüte gerolltes Nori."
      ],
      "serving": [
        "Sushi schmeckt am besten, wenn der Reis nicht kühlschrankkalt ist.",
        "Sojasauce dient zum Würzen, nicht zum Baden; empfindliche Stücke benötigen wenig."
      ],
      "commonMistakes": [
        "Zu feuchter Reis, der matschig wird.",
        "Zu viel Reis in der Maki-Rolle.",
        "Den Reis so fest zusammendrücken, dass seine Textur verloren geht."
      ]
    }
  },
  "gyoza": {
    "fr": {
      "overview": "Les gyozas se reconnaissent au contraste entre une base dorée et croustillante et une pâte souple cuite à la vapeur. La farce est souvent composée de porc et de chou, mais les versions aux légumes, au poulet et aux fruits de mer sont courantes.",
      "history": "Les gyozas japonais sont étroitement apparentés aux jiaozi chinois. Le plat s’est répandu au Japon au XXe siècle et a développé son propre style, souvent avec une pâte plus fine et un goût d’ail plus marqué.",
      "flavor": "Une farce juteuse, salée et aromatique rencontre une pâte douce et une croûte bien grillée. Une simple sauce soja et vinaigre apporte acidité et équilibre.",
      "technique": "La méthode classique à la poêle associe cuisson à l’huile et à la vapeur : dorer d’abord dans l’huile, ajouter un peu d’eau sous un couvercle, puis faire revenir sans eau pour retrouver le croustillant.",
      "essentials": [
        "Fines feuilles de pâte pour gyozas ou raviolis.",
        "Chou finement haché et aromates tels que gingembre, ail et oignons nouveaux.",
        "Farce au porc, au poulet, aux champignons ou aux légumes.",
        "Sauce soja, huile de sésame et vinaigre de riz pour assaisonner et tremper."
      ],
      "recipe": {
        "label": "Gyozas à la poêle",
        "yield": "env. 28 pièces",
        "time": "env. 55 min",
        "ingredients": [
          "28 feuilles de pâte à gyozas",
          "300 g de porc haché",
          "200 g de chou blanc finement émincé",
          "2 oignons nouveaux",
          "1 c. à soupe de gingembre râpé",
          "1 gousse d’ail",
          "1,5 c. à soupe de sauce soja",
          "1 c. à café d’huile de sésame",
          "huile neutre",
          "1 dl d’eau"
        ],
        "steps": [
          "Saler légèrement le chou, laisser reposer dix minutes et presser pour éliminer l’excès de liquide.",
          "Mélanger chou, viande, oignons nouveaux, gingembre, ail, sauce soja et huile de sésame.",
          "Déposer une petite cuillerée de farce sur chaque feuille, humidifier le bord et replier pour bien fermer.",
          "Faire dorer la base des gyozas dans l’huile, ajouter l’eau et couvrir.",
          "Cuire à la vapeur jusqu’à cuisson complète de la farce, retirer le couvercle et laisser la base redevenir croustillante."
        ]
      },
      "variants": [
        "Yaki gyoza : poêlés et cuits à la vapeur.",
        "Sui gyoza : cuits à l’eau ou au bouillon.",
        "Age gyoza : frits et entièrement croustillants."
      ],
      "serving": [
        "Servir directement à la sortie de la poêle avec de la sauce soja et du vinaigre de riz.",
        "On peut ajouter de l’huile pimentée à la sauce pour davantage de piquant."
      ],
      "commonMistakes": [
        "Trop de farce, empêchant de fermer le ravioli.",
        "Farce au chou trop humide, qui fait éclater la pâte pendant la cuisson.",
        "Omettre la dernière cuisson sans eau et perdre le croustillant de la base."
      ]
    },
    "pt": {
      "overview": "Os gyoza reconhecem-se pelo contraste entre uma base dourada e estaladiça e uma massa macia cozida a vapor. O recheio é frequentemente de porco e couve, mas também são comuns versões de legumes, frango e marisco.",
      "history": "Os gyoza japoneses estão estreitamente relacionados com os jiaozi chineses. O prato difundiu-se no Japão durante o século XX e desenvolveu um estilo próprio, frequentemente com massa mais fina e sabor a alho mais intenso.",
      "flavor": "Um recheio suculento, salgado e aromático contrasta com a massa suave e uma crosta tostada. Um simples molho de soja e vinagre proporciona acidez e equilíbrio.",
      "technique": "O método clássico na frigideira combina fritura e vapor: primeiro alourar em óleo, depois acrescentar um pouco de água e tapar, e por fim fritar sem água para recuperar a textura estaladiça.",
      "essentials": [
        "Folhas finas de massa para gyoza ou dumplings.",
        "Couve finamente picada e aromáticos como gengibre, alho e cebolinha-verde.",
        "Recheio de porco, frango, cogumelos ou legumes.",
        "Molho de soja, óleo de sésamo e vinagre de arroz para temperar e acompanhar."
      ],
      "recipe": {
        "label": "Gyoza na frigideira",
        "yield": "cerca de 28 unidades",
        "time": "cerca de 55 min",
        "ingredients": [
          "28 folhas de massa para gyoza",
          "300 g de carne de porco picada",
          "200 g de couve branca finamente cortada",
          "2 cebolinhas-verdes",
          "1 colher de sopa de gengibre ralado",
          "1 dente de alho",
          "1,5 colheres de sopa de molho de soja",
          "1 colher de chá de óleo de sésamo",
          "óleo neutro",
          "1 dl de água"
        ],
        "steps": [
          "Salgar ligeiramente a couve, deixar repousar dez minutos e espremer o excesso de líquido.",
          "Misturar a couve, a carne, a cebolinha-verde, o gengibre, o alho, o molho de soja e o óleo de sésamo.",
          "Colocar uma pequena colher de recheio em cada folha, humedecer a borda e dobrar para fechar bem.",
          "Fritar os gyoza em óleo até dourarem por baixo, juntar água e tapar.",
          "Cozer a vapor até o recheio estar completamente cozinhado, destapar e deixar a base voltar a ficar estaladiça."
        ]
      },
      "variants": [
        "Yaki gyoza: fritos na frigideira e cozidos a vapor.",
        "Sui gyoza: cozidos em água ou caldo.",
        "Age gyoza: fritos em imersão e estaladiços em toda a superfície."
      ],
      "serving": [
        "Servir diretamente da frigideira com molho de soja e vinagre de arroz.",
        "Pode juntar-se óleo de malagueta ao molho para aumentar o picante."
      ],
      "commonMistakes": [
        "Demasiado recheio, impedindo que a massa feche.",
        "Recheio de couve demasiado húmido que rompe a massa durante a cozedura.",
        "Omitir a etapa final de fritura sem água e perder a base estaladiça."
      ]
    },
    "es": {
      "overview": "Las gyozas se reconocen por el contraste entre una base dorada y crujiente y una masa suave cocida al vapor. El relleno suele ser de cerdo y col, pero son habituales las versiones de verduras, pollo y marisco.",
      "history": "Las gyozas japonesas están estrechamente relacionadas con los jiaozi chinos. El plato se extendió por Japón durante el siglo XX y desarrolló un estilo propio, a menudo con masa más fina y sabor a ajo más intenso.",
      "flavor": "Un relleno jugoso, salado y aromático contrasta con una masa suave y una corteza tostada. Una sencilla salsa de soja y vinagre aporta acidez y equilibrio.",
      "technique": "El método clásico en sartén combina fritura y vapor: primero dorar en aceite, después añadir un poco de agua y tapar, y por último freír sin agua para recuperar la textura crujiente.",
      "essentials": [
        "Obleas finas de gyoza o empanadilla.",
        "Col finamente picada y aromáticos como jengibre, ajo y cebolleta.",
        "Relleno de cerdo, pollo, setas o verduras.",
        "Salsa de soja, aceite de sésamo y vinagre de arroz para condimentar y mojar."
      ],
      "recipe": {
        "label": "Gyozas a la sartén",
        "yield": "aprox. 28 unidades",
        "time": "aprox. 55 min",
        "ingredients": [
          "28 obleas de gyoza",
          "300 g de carne picada de cerdo",
          "200 g de col blanca cortada en tiras finas",
          "2 cebolletas",
          "1 cucharada de jengibre rallado",
          "1 diente de ajo",
          "1,5 cucharadas de salsa de soja",
          "1 cucharadita de aceite de sésamo",
          "aceite neutro",
          "1 dl de agua"
        ],
        "steps": [
          "Salar ligeramente la col, dejar reposar diez minutos y escurrir el exceso de líquido apretándola.",
          "Mezclar la col, la carne, las cebolletas, el jengibre, el ajo, la salsa de soja y el aceite de sésamo.",
          "Colocar una cucharada pequeña de relleno en cada oblea, humedecer el borde y doblar para sellar bien.",
          "Freír las gyozas en aceite hasta dorar la base, añadir agua y tapar.",
          "Cocer al vapor hasta que el relleno esté completamente hecho, destapar y dejar que la base vuelva a quedar crujiente."
        ]
      },
      "variants": [
        "Yaki gyoza: fritas en sartén y cocidas al vapor.",
        "Sui gyoza: hervidas en agua o caldo.",
        "Age gyoza: fritas en abundante aceite y crujientes por completo."
      ],
      "serving": [
        "Servir recién hechas con salsa de soja y vinagre de arroz.",
        "Se puede añadir aceite de chile a la salsa para aumentar el picante."
      ],
      "commonMistakes": [
        "Demasiado relleno, que impide cerrar la empanadilla.",
        "Relleno de col demasiado húmedo que rompe la masa durante la cocción.",
        "Omitir la última fritura sin agua y perder la base crujiente."
      ]
    },
    "de": {
      "overview": "Gyoza erkennt man am Kontrast zwischen goldbrauner, knuspriger Unterseite und weichem, gedämpftem Teig. Die Füllung besteht oft aus Schweinefleisch und Kohl, doch Gemüse-, Hähnchen- und Meeresfrüchtevarianten sind verbreitet.",
      "history": "Japanische Gyoza sind eng mit chinesischen Jiaozi verwandt. Das Gericht verbreitete sich im 20. Jahrhundert in Japan und entwickelte einen eigenen Stil, oft mit dünneren Teighüllen und kräftigerem Knoblauchgeschmack.",
      "flavor": "Eine saftige, salzige und aromatische Füllung trifft auf milden Teig und eine ausgeprägte Bratkruste. Ein einfacher Dip aus Sojasauce und Essig sorgt für Säure und Ausgewogenheit.",
      "technique": "Die klassische Pfannenmethode kombiniert Braten und Dämpfen: zuerst in Öl anbraten, dann etwas Wasser zugeben und zugedeckt dämpfen, schließlich ohne Wasser weiterbraten, damit die Unterseite wieder knusprig wird.",
      "essentials": [
        "Dünne Gyoza- oder Teigtaschenblätter.",
        "Fein gehackter Kohl und aromatische Zutaten wie Ingwer, Knoblauch und Frühlingszwiebeln.",
        "Füllung aus Schweinefleisch, Hähnchen, Pilzen oder Gemüse.",
        "Sojasauce, Sesamöl und Reisessig zum Würzen und Dippen."
      ],
      "recipe": {
        "label": "Gyoza aus der Pfanne",
        "yield": "ca. 28 Stück",
        "time": "ca. 55 Min.",
        "ingredients": [
          "28 Gyoza-Teigblätter",
          "300 g Schweinehackfleisch",
          "200 g fein geschnittener Weißkohl",
          "2 Frühlingszwiebeln",
          "1 EL geriebener Ingwer",
          "1 Knoblauchzehe",
          "1,5 EL Sojasauce",
          "1 TL Sesamöl",
          "neutrales Öl",
          "1 dl Wasser"
        ],
        "steps": [
          "Kohl leicht salzen, zehn Minuten stehen lassen und überschüssige Flüssigkeit ausdrücken.",
          "Kohl, Fleisch, Frühlingszwiebeln, Ingwer, Knoblauch, Sojasauce und Sesamöl mischen.",
          "Auf jedes Teigblatt einen kleinen Löffel Füllung geben, Rand befeuchten und zum festen Verschließen zusammenfalten.",
          "Gyoza in Öl braten, bis die Unterseite goldbraun ist, Wasser zugeben und Deckel auflegen.",
          "Dämpfen, bis die Füllung durchgegart ist, Deckel abnehmen und die Unterseite wieder knusprig werden lassen."
        ]
      },
      "variants": [
        "Yaki Gyoza: in der Pfanne gebraten und gedämpft.",
        "Sui Gyoza: in Wasser oder Brühe gekocht.",
        "Age Gyoza: frittiert und rundum knusprig."
      ],
      "serving": [
        "Direkt aus der Pfanne mit Sojasauce und Reisessig servieren.",
        "Für mehr Schärfe kann Chiliöl in den Dip gegeben werden."
      ],
      "commonMistakes": [
        "Zu viel Füllung, wodurch sich die Teigtasche nicht verschließen lässt.",
        "Zu feuchte Kohlfüllung, die die Teighülle beim Garen aufreißen lässt.",
        "Die abschließende Bratphase ohne Wasser auslassen und die knusprige Unterseite verlieren."
      ]
    }
  },
  "tom-yum": {
    "fr": {
      "overview": "Le tom yum est une soupe aromatique dont le bouillon porte un parfum intense d’herbes et d’agrumes. Il doit rester vif et frais plutôt que lourd, même lorsque de la pâte de piment ou du lait est ajouté à une version crémeuse.",
      "history": "Le tom yum est étroitement associé à la cuisine du centre de la Thaïlande et se décline en de nombreuses variantes. Le tom yum goong aux crevettes est le plus connu à l’étranger.",
      "flavor": "Acide, piquant, salé et parfumé aux agrumes, avec une douceur provenant des ingrédients plutôt que d’un excès de sucre.",
      "technique": "Les aromates sont légèrement écrasés et infusés dans le bouillon, mais ne se mangent généralement pas. Ajouter le jus de citron vert vers la fin pour préserver sa fraîcheur.",
      "essentials": [
        "Citronnelle, galanga et feuilles de combava.",
        "Piment et sauce de poisson.",
        "Jus de citron vert pour une acidité fraîche.",
        "Crevettes, champignons ou autres ingrédients à cuisson rapide."
      ],
      "recipe": {
        "label": "Soupe inspirée du tom yum goong",
        "yield": "4 portions",
        "time": "env. 30 min",
        "ingredients": [
          "1,2 l de bouillon de poulet ou de fruits de mer",
          "2 tiges de citronnelle",
          "30 g de galanga ou de gingembre",
          "4 feuilles de combava",
          "2–4 piments thaïlandais",
          "250 g de champignons",
          "300 g de crevettes crues",
          "2 c. à soupe de sauce de poisson",
          "3 c. à soupe de jus de citron vert",
          "coriandre"
        ],
        "steps": [
          "Écraser légèrement la citronnelle et le galanga et les faire infuser avec les feuilles de combava et le piment dans le bouillon pendant 10 minutes.",
          "Ajouter les champignons et cuire jusqu’à ce qu’ils soient tendres.",
          "Ajouter les crevettes et laisser mijoter juste le temps qu’elles soient bien cuites.",
          "Retirer la casserole du feu et assaisonner avec la sauce de poisson et le jus de citron vert.",
          "Servir immédiatement avec de la coriandre ; les aromates peuvent être filtrés ou laissés pour leur parfum."
        ]
      },
      "variants": [
        "Tom yum goong aux crevettes.",
        "Tom yum gai au poulet.",
        "Nam khon : version crémeuse avec pâte de piment.",
        "Nam sai clair, sans ingrédients crémeux."
      ],
      "serving": [
        "Servir très chaud, en soupe ou dans un repas plus complet.",
        "Du riz en accompagnement atténue le piquant et l’acidité."
      ],
      "commonMistakes": [
        "Faire bouillir trop longtemps le jus de citron vert et perdre son arôme frais.",
        "Utiliser beaucoup de sucre pour adoucir l’acidité.",
        "Trop cuire les crevettes ou les champignons."
      ]
    },
    "pt": {
      "overview": "O tom yum é uma sopa aromática cujo caldo transporta um intenso perfume de ervas e citrinos. Deve ser vivo e fresco, não pesado, mesmo quando se acrescenta pasta de malagueta ou leite a uma versão cremosa.",
      "history": "O tom yum está intimamente associado à cozinha do centro da Tailândia e tem muitas variantes. O tom yum goong com camarão é o mais conhecido internacionalmente.",
      "flavor": "Ácido, picante, salgado e perfumado com citrinos, com doçura proveniente dos ingredientes e não de excesso de açúcar.",
      "technique": "Os aromáticos são ligeiramente esmagados e deixados em infusão no caldo, mas normalmente não são comidos. Juntar o sumo de lima perto do fim para evitar que perca a frescura durante a cozedura.",
      "essentials": [
        "Erva-príncipe, galanga e folhas de lima makrut.",
        "Malagueta e molho de peixe.",
        "Sumo de lima para uma acidez fresca.",
        "Camarão, cogumelos ou outros ingredientes de cozedura rápida."
      ],
      "recipe": {
        "label": "Sopa inspirada no tom yum goong",
        "yield": "4 porções",
        "time": "cerca de 30 min",
        "ingredients": [
          "1,2 l de caldo de galinha ou de marisco",
          "2 talos de erva-príncipe",
          "30 g de galanga ou gengibre",
          "4 folhas de lima makrut",
          "2–4 malaguetas tailandesas",
          "250 g de cogumelos",
          "300 g de camarão cru",
          "2 colheres de sopa de molho de peixe",
          "3 colheres de sopa de sumo de lima",
          "coentros"
        ],
        "steps": [
          "Esmagar ligeiramente a erva-príncipe e a galanga e deixá-las em infusão no caldo com as folhas de lima e a malagueta durante 10 minutos.",
          "Juntar os cogumelos e cozer até ficarem tenros.",
          "Juntar o camarão e cozinhar em lume brando apenas até estar bem cozinhado.",
          "Retirar o tacho do lume e temperar com molho de peixe e sumo de lima.",
          "Servir de imediato com coentros; os aromáticos podem ser coados ou deixados pelo seu aroma."
        ]
      },
      "variants": [
        "Tom yum goong com camarão.",
        "Tom yum gai com frango.",
        "Nam khon: versão cremosa com pasta de malagueta.",
        "Nam sai claro, sem elementos cremosos."
      ],
      "serving": [
        "Servir bem quente como sopa ou parte de uma refeição maior.",
        "Arroz a acompanhar modera o picante e a acidez."
      ],
      "commonMistakes": [
        "Ferver o sumo de lima demasiado tempo e perder o aroma fresco.",
        "Usar grandes quantidades de açúcar para suavizar a acidez.",
        "Cozer demasiado o camarão ou os cogumelos."
      ]
    },
    "es": {
      "overview": "El tom yum es una sopa aromática cuyo caldo lleva una intensa fragancia de hierbas y cítricos. Debe ser vivo y fresco, no pesado, incluso cuando se añade pasta de chile o leche a una versión cremosa.",
      "history": "El tom yum está estrechamente asociado a la cocina del centro de Tailandia y tiene muchas variantes. El tom yum goong con gambas es el más conocido internacionalmente.",
      "flavor": "Ácido, picante, salado y fragante a cítricos, con dulzor procedente de los ingredientes en lugar de un exceso de azúcar.",
      "technique": "Los aromáticos se machacan ligeramente y se infusionan en el caldo, pero normalmente no se comen. El zumo de lima se añade hacia el final para preservar su frescura.",
      "essentials": [
        "Hierba limón, galanga y hojas de lima makrut.",
        "Chile y salsa de pescado.",
        "Zumo de lima para aportar acidez fresca.",
        "Gambas, setas u otros ingredientes de cocción rápida."
      ],
      "recipe": {
        "label": "Sopa inspirada en el tom yum goong",
        "yield": "4 raciones",
        "time": "aprox. 30 min",
        "ingredients": [
          "1,2 l de caldo de pollo o marisco",
          "2 tallos de hierba limón",
          "30 g de galanga o jengibre",
          "4 hojas de lima makrut",
          "2–4 chiles tailandeses",
          "250 g de setas",
          "300 g de gambas crudas",
          "2 cucharadas de salsa de pescado",
          "3 cucharadas de zumo de lima",
          "cilantro"
        ],
        "steps": [
          "Machacar ligeramente la hierba limón y la galanga e infusionarlas con las hojas de lima y el chile en el caldo durante 10 minutos.",
          "Añadir las setas y cocer hasta que estén tiernas.",
          "Añadir las gambas y cocer suavemente solo hasta que estén bien hechas.",
          "Retirar la olla del fuego y condimentar con salsa de pescado y zumo de lima.",
          "Servir inmediatamente con cilantro; los aromáticos pueden colarse o dejarse para aportar fragancia."
        ]
      },
      "variants": [
        "Tom yum goong con gambas.",
        "Tom yum gai con pollo.",
        "Nam khon: versión cremosa con pasta de chile.",
        "Nam sai claro, sin ingredientes cremosos."
      ],
      "serving": [
        "Servir muy caliente como sopa o parte de una comida más amplia.",
        "El arroz como acompañamiento modera el picante y la acidez."
      ],
      "commonMistakes": [
        "Hervir el zumo de lima demasiado tiempo y perder su aroma fresco.",
        "Usar grandes cantidades de azúcar para suavizar la acidez.",
        "Cocer demasiado las gambas o las setas."
      ]
    },
    "de": {
      "overview": "Tom Yum ist eine aromatische Suppe, deren Brühe intensiv nach Kräutern und Zitrusfrüchten duftet. Sie soll frisch und lebendig statt schwer schmecken, auch wenn einer cremigen Variante Chilipaste oder Milch zugegeben wird.",
      "history": "Tom Yum ist eng mit der zentralthailändischen Küche verbunden und kommt in vielen Varianten vor. Tom Yum Goong mit Garnelen ist international am bekanntesten.",
      "flavor": "Sauer, scharf, salzig und zitrusfrisch duftend, mit Süße aus den Zutaten statt einem ausgeprägten Zuckergeschmack.",
      "technique": "Die aromatischen Zutaten werden leicht angedrückt und in der Brühe ziehen gelassen, aber normalerweise nicht mitgegessen. Limettensaft erst gegen Ende zugeben, damit seine Frische nicht verkocht.",
      "essentials": [
        "Zitronengras, Galgant und Makrut-Limettenblätter.",
        "Chili und Fischsauce.",
        "Limettensaft für frische Säure.",
        "Garnelen, Pilze oder andere schnell garende Zutaten."
      ],
      "recipe": {
        "label": "Tom-Yum-Goong-inspirierte Suppe",
        "yield": "4 Portionen",
        "time": "ca. 30 Min.",
        "ingredients": [
          "1,2 l Hühner- oder Meeresfrüchtebrühe",
          "2 Stängel Zitronengras",
          "30 g Galgant oder Ingwer",
          "4 Makrut-Limettenblätter",
          "2–4 Thai-Chilis",
          "250 g Pilze",
          "300 g rohe Garnelen",
          "2 EL Fischsauce",
          "3 EL Limettensaft",
          "Koriander"
        ],
        "steps": [
          "Zitronengras und Galgant leicht andrücken und mit Limettenblättern und Chili 10 Minuten in der Brühe ziehen lassen.",
          "Pilze zugeben und weich garen.",
          "Garnelen zugeben und nur so lange köcheln lassen, bis sie durchgegart sind.",
          "Topf vom Herd nehmen und mit Fischsauce und Limettensaft abschmecken.",
          "Sofort mit Koriander servieren; die aromatischen Zutaten können abgeseiht oder für ihren Duft in der Suppe belassen werden."
        ]
      },
      "variants": [
        "Tom Yum Goong mit Garnelen.",
        "Tom Yum Gai mit Hähnchen.",
        "Nam Khon: cremige Variante mit Chilipaste.",
        "Klares Nam Sai ohne cremige Zutaten."
      ],
      "serving": [
        "Sehr heiß als Suppe oder Teil einer größeren Mahlzeit servieren.",
        "Reis als Beilage mildert Schärfe und Säure."
      ],
      "commonMistakes": [
        "Limettensaft zu lange kochen und sein frisches Aroma verlieren.",
        "Viel Zucker verwenden, um die Säure abzumildern.",
        "Garnelen oder Pilze zu lange garen."
      ]
    }
  }
} as const satisfies Record<string, Record<InternationalReviewLocale, ArticleBody>>;
