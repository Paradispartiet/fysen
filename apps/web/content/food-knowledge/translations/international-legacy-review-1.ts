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
  },
  "pho": {
    "fr": {
      "overview": "Le phở est un plat où le bouillon tient le premier rôle. La soupe claire est élaborée à partir d’aromates grillés et d’épices chaudes ; les nouilles de riz et la viande sont préparées de manière à préserver leur fraîcheur et la netteté des saveurs.",
      "history": "Le phở est particulièrement associé au nord du Vietnam et s’est développé au début du XXe siècle, avant l’apparition de styles régionaux distincts. Les versions du nord ont souvent des garnitures plus sobres, tandis que celles du sud proposent davantage d’herbes et d’accompagnements.",
      "flavor": "Aromatique, légèrement sucré et riche en umami, avec des parfums de badiane, de cannelle et d’oignon grillé. Herbes fraîches, citron vert et piment s’ajoutent selon le goût.",
      "technique": "Pour obtenir un bouillon clair, laisser mijoter doucement et écumer. Griller les épices et les aromates avant de les faire infuser et garder les nouilles à part jusqu’au service.",
      "essentials": [
        "Bouillon clair de bœuf ou de poulet.",
        "Oignon et gingembre grillés.",
        "Badiane, cannelle et autres épices chaudes.",
        "Nouilles de riz plates, herbes et garnitures fraîches."
      ],
      "recipe": {
        "label": "Phở gà simplifié",
        "yield": "4 portions",
        "time": "env. 75 min",
        "ingredients": [
          "1,5 l de bon bouillon de poulet",
          "400 g de cuisses de poulet",
          "1 oignon coupé en deux",
          "50 g de gingembre",
          "2 étoiles de badiane",
          "1 petit bâton de cannelle",
          "2 c. à soupe de sauce de poisson",
          "300 g de nouilles de riz plates",
          "oignons nouveaux et coriandre",
          "citron vert et piment"
        ],
        "steps": [
          "Griller l’oignon et le gingembre dans une poêle sèche jusqu’à ce que les surfaces coupées présentent des taches foncées.",
          "Faire mijoter doucement le bouillon, le poulet, l’oignon, le gingembre et les épices jusqu’à ce que le poulet soit tendre.",
          "Retirer le poulet, filtrer le bouillon et assaisonner avec la sauce de poisson.",
          "Préparer les nouilles de riz séparément et les répartir dans des bols chauds avec le poulet tranché.",
          "Verser le bouillon brûlant et servir avec les herbes, le citron vert et le piment."
        ]
      },
      "variants": [
        "Phở bò au bœuf.",
        "Phở gà au poulet.",
        "Style du nord, aux garnitures plus simples et à la douceur mesurée.",
        "Style du sud, avec davantage d’herbes et de pousses à table."
      ],
      "serving": [
        "Ajouter progressivement herbes et citron vert en mangeant.",
        "Le bouillon doit être très chaud lorsqu’il est versé dans le bol."
      ],
      "commonMistakes": [
        "Faire bouillir vigoureusement le bouillon et le troubler.",
        "Laisser les épices dominer et alourdir la soupe.",
        "Laisser les nouilles de riz cuites attendre trop longtemps, au point qu’elles collent."
      ]
    },
    "pt": {
      "overview": "O phở é um prato em que o caldo assume o papel principal. A sopa clara é preparada com aromáticos tostados e especiarias quentes, enquanto os noodles de arroz e a carne são preparados para preservar a frescura e a nitidez dos sabores na taça.",
      "history": "O phở está especialmente associado ao norte do Vietname e desenvolveu-se no início do século XX, antes do aparecimento de estilos regionais distintos. As versões do norte têm frequentemente guarnições mais sóbrias, enquanto as do sul podem apresentar mais ervas e acompanhamentos.",
      "flavor": "Aromático, ligeiramente doce e rico em umami, com o perfume de anis-estrelado, canela e cebola tostada. Juntam-se ervas frescas, lima e malagueta a gosto.",
      "technique": "Um caldo claro exige cozedura em lume brando e remoção da espuma. Tostar as especiarias e os aromáticos antes da infusão e manter os noodles separados até servir.",
      "essentials": [
        "Caldo claro de vaca ou galinha.",
        "Cebola e gengibre tostados.",
        "Anis-estrelado, canela e outras especiarias quentes.",
        "Noodles planos de arroz, ervas e guarnições frescas."
      ],
      "recipe": {
        "label": "Phở gà simplificado",
        "yield": "4 porções",
        "time": "cerca de 75 min",
        "ingredients": [
          "1,5 l de bom caldo de galinha",
          "400 g de coxas de frango",
          "1 cebola cortada ao meio",
          "50 g de gengibre",
          "2 estrelas de anis",
          "1 pau pequeno de canela",
          "2 colheres de sopa de molho de peixe",
          "300 g de noodles planos de arroz",
          "cebolinha-verde e coentros",
          "lima e malagueta"
        ],
        "steps": [
          "Tostar a cebola e o gengibre numa frigideira seca até as superfícies cortadas apresentarem manchas escuras.",
          "Cozinhar suavemente o caldo, o frango, a cebola, o gengibre e as especiarias até o frango ficar tenro.",
          "Retirar o frango, coar o caldo e temperar com molho de peixe.",
          "Preparar os noodles de arroz separadamente e distribuí-los por taças quentes com o frango fatiado.",
          "Verter o caldo bem quente e servir com ervas, lima e malagueta."
        ]
      },
      "variants": [
        "Phở bò com carne de vaca.",
        "Phở gà com frango.",
        "Estilo do norte com guarnições mais simples e doçura moderada.",
        "Estilo do sul com mais ervas e rebentos à mesa."
      ],
      "serving": [
        "Juntar ervas e lima em pequenas quantidades à medida que se come.",
        "O caldo deve estar muito quente quando é vertido na taça."
      ],
      "commonMistakes": [
        "Ferver vigorosamente o caldo, tornando-o turvo.",
        "Deixar as especiarias dominar e tornar a sopa pesada.",
        "Deixar os noodles de arroz cozidos demasiado tempo, fazendo-os colar."
      ]
    },
    "es": {
      "overview": "El phở es un plato en el que el caldo es protagonista. La sopa clara se elabora con aromáticos tostados y especias cálidas, mientras que los fideos de arroz y la carne se preparan para preservar la frescura y la nitidez de los sabores en el bol.",
      "history": "El phở se asocia especialmente con el norte de Vietnam y se desarrolló a principios del siglo XX, antes de que surgieran estilos regionales diferenciados. Las versiones del norte suelen llevar guarniciones más sobrias, mientras que las del sur pueden incluir más hierbas y acompañamientos.",
      "flavor": "Aromático, ligeramente dulce y rico en umami, con fragancia de anís estrellado, canela y cebolla tostada. Se añaden hierbas frescas, lima y chile al gusto.",
      "technique": "Un caldo claro requiere cocción suave y retirar la espuma. Tostar las especias y los aromáticos antes de infusionarlos y mantener los fideos separados hasta servir.",
      "essentials": [
        "Caldo claro de ternera o pollo.",
        "Cebolla y jengibre tostados.",
        "Anís estrellado, canela y otras especias cálidas.",
        "Fideos planos de arroz, hierbas y guarniciones frescas."
      ],
      "recipe": {
        "label": "Phở gà simplificado",
        "yield": "4 raciones",
        "time": "aprox. 75 min",
        "ingredients": [
          "1,5 l de buen caldo de pollo",
          "400 g de muslos de pollo",
          "1 cebolla cortada por la mitad",
          "50 g de jengibre",
          "2 estrellas de anís",
          "1 rama pequeña de canela",
          "2 cucharadas de salsa de pescado",
          "300 g de fideos planos de arroz",
          "cebolletas y cilantro",
          "lima y chile"
        ],
        "steps": [
          "Tostar la cebolla y el jengibre en una sartén seca hasta que las superficies cortadas tengan manchas oscuras.",
          "Cocer suavemente el caldo, el pollo, la cebolla, el jengibre y las especias hasta que el pollo esté tierno.",
          "Retirar el pollo, colar el caldo y condimentar con salsa de pescado.",
          "Preparar los fideos de arroz por separado y repartirlos en boles calientes con el pollo cortado en láminas.",
          "Verter el caldo muy caliente y servir con hierbas, lima y chile."
        ]
      },
      "variants": [
        "Phở bò con carne de vacuno.",
        "Phở gà con pollo.",
        "Estilo del norte con guarniciones más sencillas y dulzor moderado.",
        "Estilo del sur con más hierbas y brotes en la mesa."
      ],
      "serving": [
        "Añadir hierbas y lima en pequeñas cantidades mientras se come.",
        "El caldo debe estar muy caliente al verterlo en el bol."
      ],
      "commonMistakes": [
        "Hervir el caldo enérgicamente y enturbiarlo.",
        "Dejar que las especias dominen y hagan pesada la sopa.",
        "Dejar los fideos cocidos demasiado tiempo hasta que se peguen."
      ]
    },
    "de": {
      "overview": "Bei Phở steht die Brühe im Mittelpunkt. Die klare Suppe wird mit gerösteten Aromazutaten und wärmenden Gewürzen aufgebaut; Reisnudeln und Fleisch werden so zubereitet, dass Frische und klare Aromen in der Schüssel erhalten bleiben.",
      "history": "Phở wird besonders mit Nordvietnam verbunden und entwickelte sich zu Beginn des 20. Jahrhunderts, bevor verschiedene regionale Stile entstanden. Nordvietnamesische Varianten haben oft zurückhaltendere Garnituren, während im Süden mehr Kräuter und Beilagen angeboten werden können.",
      "flavor": "Aromatisch, leicht süßlich und umamireich, mit dem Duft von Sternanis, Zimt und gerösteter Zwiebel. Frische Kräuter, Limette und Chili nach Geschmack zugeben.",
      "technique": "Eine klare Brühe erfordert sanftes Köcheln und Abschäumen. Gewürze und Aromazutaten vor dem Ziehen anrösten und Nudeln bis zum Servieren getrennt halten.",
      "essentials": [
        "Klare Rinder- oder Hühnerbrühe.",
        "Geröstete Zwiebel und Ingwer.",
        "Sternanis, Zimt und weitere wärmende Gewürze.",
        "Flache Reisnudeln, Kräuter und frische Garnituren."
      ],
      "recipe": {
        "label": "Vereinfachtes Phở Gà",
        "yield": "4 Portionen",
        "time": "ca. 75 Min.",
        "ingredients": [
          "1,5 l gute Hühnerbrühe",
          "400 g Hähnchenschenkel",
          "1 Zwiebel, halbiert",
          "50 g Ingwer",
          "2 Sternanis",
          "1 kleine Zimtstange",
          "2 EL Fischsauce",
          "300 g flache Reisnudeln",
          "Frühlingszwiebeln und Koriander",
          "Limette und Chili"
        ],
        "steps": [
          "Zwiebel und Ingwer in einer trockenen Pfanne rösten, bis die Schnittflächen dunkle Stellen bekommen.",
          "Brühe, Hähnchen, Zwiebel, Ingwer und Gewürze sanft köcheln lassen, bis das Hähnchen zart ist.",
          "Hähnchen herausnehmen, Brühe abseihen und mit Fischsauce abschmecken.",
          "Reisnudeln separat zubereiten und mit geschnittenem Hähnchen auf warme Schüsseln verteilen.",
          "Mit kochend heißer Brühe übergießen und mit Kräutern, Limette und Chili servieren."
        ]
      },
      "variants": [
        "Phở Bò mit Rindfleisch.",
        "Phở Gà mit Hähnchen.",
        "Nordvietnamesischer Stil mit einfacheren Garnituren und zurückhaltender Süße.",
        "Südvietnamesischer Stil mit mehr Kräutern und Sprossen am Tisch."
      ],
      "serving": [
        "Kräuter und Limette beim Essen in kleinen Mengen zugeben.",
        "Die Brühe muss beim Eingießen sehr heiß sein."
      ],
      "commonMistakes": [
        "Brühe stark kochen lassen, sodass sie trüb wird.",
        "Die Gewürze dominieren lassen, sodass die Suppe schwer wirkt.",
        "Gekochte Reisnudeln zu lange stehen lassen, sodass sie zusammenkleben."
      ]
    }
  },
  "banh-mi": {
    "fr": {
      "overview": "Bánh mì désigne à la fois le pain et les sandwichs préparés avec celui-ci. Sa particularité est le contraste entre un pain léger et croustillant et des garnitures très savoureuses, équilibrées par l’acidité, la coriandre fraîche et le piment.",
      "history": "Le plat reflète l’histoire coloniale du Vietnam et l’adaptation locale des baguettes et du pâté français aux saveurs et ingrédients vietnamiens. Il existe de nombreuses versions régionales et personnelles.",
      "flavor": "Croustillant, frais, acidulé, salé et souvent piquant. La mayonnaise ou le pâté apporte de la richesse, équilibrée par les légumes marinés et les herbes.",
      "technique": "Réchauffer brièvement le pain pour rendre la croûte croustillante sans dessécher l’intérieur. Les légumes marinés doivent être suffisamment acides pour équilibrer les garnitures riches.",
      "essentials": [
        "Baguette légère ou pain bánh mì.",
        "Carotte et daikon ou radis marinés.",
        "Coriandre, concombre et piment.",
        "Garnitures telles que porc, poulet, pâté, omelette ou tofu."
      ],
      "recipe": {
        "label": "Bánh mì au tofu à la citronnelle",
        "yield": "4 sandwichs",
        "time": "env. 40 min",
        "ingredients": [
          "4 petites baguettes",
          "400 g de tofu ferme",
          "1 tige de citronnelle finement hachée",
          "2 c. à soupe de sauce soja",
          "1 c. à soupe de sucre",
          "2 carottes",
          "150 g de daikon ou de radis",
          "4 c. à soupe de vinaigre de riz",
          "concombre et coriandre",
          "mayonnaise et piment"
        ],
        "steps": [
          "Émincer finement la carotte et le daikon et les laisser mariner dans le vinaigre de riz, un peu de sucre et du sel.",
          "Presser le tofu, le couper en tranches et le faire mariner avec la citronnelle, la sauce soja et un peu de sucre.",
          "Saisir le tofu à feu vif jusqu’à ce que la surface soit dorée.",
          "Réchauffer brièvement les baguettes, les ouvrir et les tartiner de mayonnaise.",
          "Garnir de tofu, de légumes marinés, de concombre, de coriandre et de piment, puis servir aussitôt."
        ]
      },
      "variants": [
        "Bánh mì thịt avec différents produits à base de porc.",
        "Version au poulet à la citronnelle ou grillé.",
        "Version végétarienne au tofu, aux champignons ou à l’omelette."
      ],
      "serving": [
        "Manger dès la préparation, lorsque le pain est encore croustillant.",
        "Du piment supplémentaire et de la coriandre fraîche apportent la vivacité caractéristique."
      ],
      "commonMistakes": [
        "Baguette lourde et dense qui domine la garniture.",
        "Légumes marinés trop sucrés, sans acidité nette.",
        "Garnir le sandwich longtemps avant le service, ce qui ramollit le pain."
      ]
    },
    "pt": {
      "overview": "Bánh mì é tanto o nome do pão como das sanduíches preparadas com ele. A sua característica é o contraste entre pão leve e estaladiço e recheios de sabor intenso, equilibrados pela acidez, pelos coentros frescos e pela malagueta.",
      "history": "O prato reflete a história colonial do Vietname e a adaptação local das baguetes e do patê franceses aos sabores e ingredientes vietnamitas. Existe numa grande variedade de versões regionais e pessoais.",
      "flavor": "Estaladiço, fresco, ácido, salgado e frequentemente picante. A maionese ou o patê acrescenta riqueza, equilibrada pelos legumes em conserva e pelas ervas.",
      "technique": "Aquecer brevemente o pão para que a crosta fique estaladiça sem secar o interior. Os legumes em conserva devem ter acidez suficiente para equilibrar recheios ricos.",
      "essentials": [
        "Baguete leve ou pão bánh mì.",
        "Cenoura e daikon ou rabanete em conserva.",
        "Coentros, pepino e malagueta.",
        "Recheios como porco, frango, patê, omelete ou tofu."
      ],
      "recipe": {
        "label": "Bánh mì com tofu de erva-príncipe",
        "yield": "4 sanduíches",
        "time": "cerca de 40 min",
        "ingredients": [
          "4 baguetes pequenas",
          "400 g de tofu firme",
          "1 talo de erva-príncipe finamente picado",
          "2 colheres de sopa de molho de soja",
          "1 colher de sopa de açúcar",
          "2 cenouras",
          "150 g de daikon ou rabanete",
          "4 colheres de sopa de vinagre de arroz",
          "pepino e coentros",
          "maionese e malagueta"
        ],
        "steps": [
          "Cortar a cenoura e o daikon em fatias finas e deixar marinar em vinagre de arroz, um pouco de açúcar e sal.",
          "Prensar o tofu, cortá-lo em fatias e marinar com erva-príncipe, molho de soja e um pouco de açúcar.",
          "Saltear o tofu em lume forte até a superfície ficar dourada.",
          "Aquecer brevemente as baguetes, abri-las e barrá-las com maionese.",
          "Rechear com tofu, legumes em conserva, pepino, coentros e malagueta e servir imediatamente."
        ]
      },
      "variants": [
        "Bánh mì thịt com vários produtos de carne de porco.",
        "Versão de frango com erva-príncipe ou frango grelhado.",
        "Vegetariano com tofu, cogumelos ou omelete."
      ],
      "serving": [
        "Comer acabado de preparar, enquanto o pão ainda está estaladiço.",
        "Mais malagueta e coentros frescos proporcionam a vivacidade característica."
      ],
      "commonMistakes": [
        "Baguete pesada e densa que se sobrepõe ao recheio.",
        "Legumes em conserva demasiado doces, sem acidez distinta.",
        "Rechear a sanduíche muito antes de servir, deixando o pão mole."
      ]
    },
    "es": {
      "overview": "Bánh mì es tanto el nombre del pan como el de los bocadillos elaborados con él. Su rasgo distintivo es el contraste entre un pan ligero y crujiente y rellenos de sabor intenso, equilibrados por la acidez, el cilantro fresco y el chile.",
      "history": "El plato refleja la historia colonial de Vietnam y la adaptación local de las baguettes y el paté franceses a los sabores e ingredientes vietnamitas. Existe una gran variedad de versiones regionales y personales.",
      "flavor": "Crujiente, fresco, ácido, salado y a menudo picante. La mayonesa o el paté aporta untuosidad, equilibrada por los encurtidos y las hierbas.",
      "technique": "Calentar brevemente el pan para que la corteza quede crujiente sin resecar el interior. Los encurtidos deben tener suficiente acidez para equilibrar los rellenos ricos.",
      "essentials": [
        "Baguette ligera o pan bánh mì.",
        "Zanahoria y daikon o rábano encurtidos.",
        "Cilantro, pepino y chile.",
        "Rellenos como cerdo, pollo, paté, tortilla o tofu."
      ],
      "recipe": {
        "label": "Bánh mì con tofu a la hierba limón",
        "yield": "4 bocadillos",
        "time": "aprox. 40 min",
        "ingredients": [
          "4 baguettes pequeñas",
          "400 g de tofu firme",
          "1 tallo de hierba limón finamente picado",
          "2 cucharadas de salsa de soja",
          "1 cucharada de azúcar",
          "2 zanahorias",
          "150 g de daikon o rábano",
          "4 cucharadas de vinagre de arroz",
          "pepino y cilantro",
          "mayonesa y chile"
        ],
        "steps": [
          "Cortar la zanahoria y el daikon en láminas finas y dejar macerar en vinagre de arroz, un poco de azúcar y sal.",
          "Prensar el tofu, cortarlo en láminas y marinar con hierba limón, salsa de soja y un poco de azúcar.",
          "Saltear el tofu a fuego fuerte hasta que la superficie esté dorada.",
          "Calentar brevemente las baguettes, abrirlas y untarlas con mayonesa.",
          "Rellenar con tofu, encurtidos, pepino, cilantro y chile y servir inmediatamente."
        ]
      },
      "variants": [
        "Bánh mì thịt con distintos productos de cerdo.",
        "Versión con pollo a la hierba limón o pollo a la parrilla.",
        "Vegetariano con tofu, setas o tortilla."
      ],
      "serving": [
        "Comer recién hecho mientras el pan siga crujiente.",
        "Más chile y cilantro fresco aportan la vivacidad característica."
      ],
      "commonMistakes": [
        "Baguette pesada y densa que domina el relleno.",
        "Encurtidos demasiado dulces, sin una acidez clara.",
        "Rellenar el bocadillo mucho antes de servir, de modo que el pan se ablande."
      ]
    },
    "de": {
      "overview": "Bánh Mì bezeichnet sowohl das Brot als auch die damit zubereiteten Sandwiches. Kennzeichnend ist der Kontrast zwischen leichtem, knusprigem Brot und kräftig gewürzten Füllungen, ausgeglichen durch Säure, frischen Koriander und Chili.",
      "history": "Das Gericht spiegelt Vietnams Kolonialgeschichte und die lokale Anpassung französischer Baguettes und Pasteten an vietnamesische Aromen und Zutaten wider. Es gibt zahlreiche regionale und persönliche Varianten.",
      "flavor": "Knusprig, frisch, säuerlich, salzig und häufig scharf. Mayonnaise oder Pastete sorgt für Reichhaltigkeit, ausgeglichen durch eingelegtes Gemüse und Kräuter.",
      "technique": "Brot kurz erwärmen, damit die Kruste knusprig wird, ohne das Innere auszutrocknen. Eingelegtes Gemüse sollte genügend Säure haben, um reichhaltige Füllungen auszugleichen.",
      "essentials": [
        "Leichtes Baguette oder Bánh-Mì-Brot.",
        "Eingelegte Karotten und Daikon oder Rettich.",
        "Koriander, Gurke und Chili.",
        "Füllungen wie Schweinefleisch, Hähnchen, Pastete, Omelett oder Tofu."
      ],
      "recipe": {
        "label": "Bánh Mì mit Zitronengras-Tofu",
        "yield": "4 Sandwiches",
        "time": "ca. 40 Min.",
        "ingredients": [
          "4 kleine Baguettes",
          "400 g fester Tofu",
          "1 Stängel Zitronengras, fein gehackt",
          "2 EL Sojasauce",
          "1 EL Zucker",
          "2 Karotten",
          "150 g Daikon oder Rettich",
          "4 EL Reisessig",
          "Gurke und Koriander",
          "Mayonnaise und Chili"
        ],
        "steps": [
          "Karotten und Daikon in dünne Scheiben schneiden und in Reisessig, etwas Zucker und Salz ziehen lassen.",
          "Tofu pressen, in Scheiben schneiden und mit Zitronengras, Sojasauce und etwas Zucker marinieren.",
          "Tofu bei hoher Hitze braten, bis die Oberfläche goldbraun ist.",
          "Baguettes kurz erwärmen, aufschneiden und mit Mayonnaise bestreichen.",
          "Mit Tofu, eingelegtem Gemüse, Gurke, Koriander und Chili füllen und sofort servieren."
        ]
      },
      "variants": [
        "Bánh Mì Thịt mit verschiedenen Schweinefleischprodukten.",
        "Hähnchenvariante mit Zitronengras oder gegrilltem Hähnchen.",
        "Vegetarisch mit Tofu, Pilzen oder Omelett."
      ],
      "serving": [
        "Frisch zubereitet essen, solange das Brot knusprig ist.",
        "Zusätzliches Chili und frischer Koriander sorgen für die typische Frische."
      ],
      "commonMistakes": [
        "Schweres, dichtes Baguette, das die Füllung überdeckt.",
        "Zu süß eingelegtes Gemüse ohne deutliche Säure.",
        "Sandwich lange vor dem Servieren füllen, sodass das Brot weich wird."
      ]
    }
  },
  "katsu": {
    "fr": {
      "overview": "Le katsu est une idée simple qui occupe une place importante dans la cuisine japonaise quotidienne : de la viande ou un autre ingrédient est enrobé de farine, d’œuf et de panko avant d’être frit ou poêlé. Le tonkatsu de porc et le katsu de poulet sont les versions les plus connues.",
      "history": "Le katsu est apparu à la rencontre de la cuisine japonaise et du yōshoku d’inspiration occidentale, à la fin du XIXe et au début du XXe siècle. La technique a été adaptée aux ingrédients, aux modes de service et aux sauces japonais.",
      "flavor": "L’intérieur est doux et juteux, tandis que le panko apporte un croustillant sec et aérien. La sauce tonkatsu ajoute douceur, acidité et épices.",
      "technique": "Une épaisseur régulière et une bonne température d’huile sont essentielles. Faire adhérer le panko sans le presser fortement pour préserver la légèreté de la croûte.",
      "essentials": [
        "Filet ou côte de porc, ou poulet d’épaisseur régulière.",
        "Farine et œuf pour faire adhérer la panure.",
        "Panko grossier pour une croûte légère et croustillante.",
        "Sauce tonkatsu et chou finement émincé comme accompagnements classiques."
      ],
      "recipe": {
        "label": "Katsu de poulet maison",
        "yield": "4 portions",
        "time": "env. 35 min",
        "ingredients": [
          "4 petits filets de poulet",
          "sel et poivre",
          "60 g de farine de blé",
          "2 œufs",
          "120 g de panko",
          "huile neutre pour la friture",
          "chou finement émincé",
          "sauce tonkatsu ou sauce brune aigre-douce"
        ],
        "steps": [
          "Aplatir délicatement le poulet pour obtenir une épaisseur régulière, puis assaisonner.",
          "Enrober d’abord de farine, puis d’œuf et enfin de panko.",
          "Chauffer une couche d’huile à feu moyen-vif et faire frire les filets jusqu’à ce qu’ils soient dorés des deux côtés.",
          "Vérifier que le poulet est bien cuit à cœur et le laisser brièvement reposer sur une grille.",
          "Couper en tranches et servir avec le chou et la sauce."
        ]
      },
      "variants": [
        "Tonkatsu : côte ou filet de porc.",
        "Chicken katsu : poulet avec la même technique de panure.",
        "Katsu curry : katsu avec curry japonais et riz.",
        "Katsu sando : katsu croustillant dans du pain moelleux."
      ],
      "serving": [
        "Souvent coupé en lanières avant le service.",
        "Le chou finement émincé apporte de la fraîcheur et contraste avec la croûte frite."
      ],
      "commonMistakes": [
        "Huile trop froide qui rend la panure grasse.",
        "Épaisseur irrégulière, donnant des bords secs et un centre cru.",
        "Laisser le katsu cuit à plat, de sorte que la vapeur ramollisse la croûte."
      ]
    },
    "pt": {
      "overview": "O katsu é uma ideia simples com grande importância na cozinha japonesa quotidiana: carne ou outro ingrediente é envolvido em farinha, ovo e panko antes de ser frito em imersão ou numa frigideira. O tonkatsu de porco e o katsu de frango são as versões mais conhecidas.",
      "history": "O katsu surgiu no encontro da cozinha japonesa com o yōshoku de inspiração ocidental, no final do século XIX e início do século XX. A técnica foi adaptada aos ingredientes, modos de servir e molhos japoneses.",
      "flavor": "O interior é suave e suculento, enquanto o panko proporciona uma crosta seca, leve e estaladiça. O molho tonkatsu acrescenta doçura, acidez e especiarias.",
      "technique": "Uma espessura uniforme e a temperatura correta do óleo são essenciais. Fazer aderir o panko sem o pressionar com força, para preservar a leveza da crosta.",
      "essentials": [
        "Lombo ou costeleta de porco, ou frango de espessura uniforme.",
        "Farinha e ovo para ligar o revestimento.",
        "Panko grosso para uma crosta leve e estaladiça.",
        "Molho tonkatsu e couve finamente cortada como acompanhamentos clássicos."
      ],
      "recipe": {
        "label": "Katsu de frango caseiro",
        "yield": "4 porções",
        "time": "cerca de 35 min",
        "ingredients": [
          "4 filetes pequenos de frango",
          "sal e pimenta",
          "60 g de farinha de trigo",
          "2 ovos",
          "120 g de panko",
          "óleo neutro para fritar",
          "couve finamente cortada",
          "molho tonkatsu ou molho castanho agridoce"
        ],
        "steps": [
          "Bater suavemente o frango até obter uma espessura uniforme e temperar.",
          "Passar primeiro por farinha, depois por ovo e finalmente por panko.",
          "Aquecer uma camada de óleo em lume médio-forte e fritar os filetes até dourarem dos dois lados.",
          "Verificar se o frango está bem cozinhado e deixar repousar brevemente sobre uma grelha.",
          "Cortar em fatias e servir com couve e molho."
        ]
      },
      "variants": [
        "Tonkatsu: costeleta ou lombo de porco.",
        "Chicken katsu: frango com a mesma técnica de panar.",
        "Katsu curry: katsu com caril japonês e arroz.",
        "Katsu sando: katsu estaladiço em pão macio."
      ],
      "serving": [
        "Frequentemente cortado em tiras antes de servir.",
        "A couve finamente cortada proporciona frescura e contraste com a crosta frita."
      ],
      "commonMistakes": [
        "Óleo demasiado frio, tornando o panado gorduroso.",
        "Espessura irregular, que deixa as extremidades secas e o centro cru.",
        "Deixar o katsu cozinhado numa superfície plana, permitindo que o vapor amoleça a crosta."
      ]
    },
    "es": {
      "overview": "El katsu es una idea sencilla de gran importancia en la cocina japonesa cotidiana: la carne u otro ingrediente se recubre de harina, huevo y panko antes de freírlo en abundante aceite o en sartén. El tonkatsu de cerdo y el katsu de pollo son las versiones más conocidas.",
      "history": "El katsu surgió del encuentro de la cocina japonesa con el yōshoku de inspiración occidental a finales del siglo XIX y principios del XX. La técnica se adaptó a los ingredientes, formas de servir y salsas japonesas.",
      "flavor": "El interior es suave y jugoso, mientras que el panko aporta una corteza seca, ligera y crujiente. La salsa tonkatsu añade dulzor, acidez y especias.",
      "technique": "Son fundamentales un grosor uniforme y una temperatura adecuada del aceite. Adherir el panko sin presionarlo demasiado para conservar la ligereza de la corteza.",
      "essentials": [
        "Solomillo o chuleta de cerdo, o pollo de grosor uniforme.",
        "Harina y huevo para fijar el rebozado.",
        "Panko grueso para una corteza ligera y crujiente.",
        "Salsa tonkatsu y col cortada en tiras finas como acompañamientos clásicos."
      ],
      "recipe": {
        "label": "Katsu de pollo casero",
        "yield": "4 raciones",
        "time": "aprox. 35 min",
        "ingredients": [
          "4 filetes pequeños de pollo",
          "sal y pimienta",
          "60 g de harina de trigo",
          "2 huevos",
          "120 g de panko",
          "aceite neutro para freír",
          "col cortada en tiras finas",
          "salsa tonkatsu o salsa marrón agridulce"
        ],
        "steps": [
          "Golpear suavemente el pollo hasta obtener un grosor uniforme y condimentar.",
          "Pasar primero por harina, después por huevo y por último por panko.",
          "Calentar una capa de aceite a fuego medio-alto y freír los filetes hasta dorarlos por ambos lados.",
          "Comprobar que el pollo esté bien hecho por dentro y dejar reposar brevemente sobre una rejilla.",
          "Cortar en láminas y servir con la col y la salsa."
        ]
      },
      "variants": [
        "Tonkatsu: chuleta o solomillo de cerdo.",
        "Chicken katsu: pollo con la misma técnica de empanado.",
        "Katsu curry: katsu con curry japonés y arroz.",
        "Katsu sando: katsu crujiente en pan tierno."
      ],
      "serving": [
        "Suele cortarse en tiras antes de servir.",
        "La col cortada en tiras finas aporta frescura y contraste con la corteza frita."
      ],
      "commonMistakes": [
        "Aceite demasiado frío, que deja el empanado grasiento.",
        "Grosor irregular, que deja los bordes secos y el centro crudo.",
        "Dejar el katsu cocinado sobre una superficie plana, haciendo que el vapor ablande la corteza."
      ]
    },
    "de": {
      "overview": "Katsu ist eine einfache Idee von großer Bedeutung in der japanischen Alltagsküche: Fleisch oder eine andere Zutat wird in Mehl, Ei und Panko gewendet und anschließend frittiert oder in der Pfanne gebraten. Tonkatsu aus Schweinefleisch und Chicken Katsu sind die bekanntesten Varianten.",
      "history": "Katsu entstand aus der Begegnung japanischer Küche mit westlich inspiriertem Yōshoku im späten 19. und frühen 20. Jahrhundert. Die Technik wurde an japanische Zutaten, Servierweisen und Saucen angepasst.",
      "flavor": "Das Innere ist mild und saftig, während Panko für eine trockene, luftige Knusprigkeit sorgt. Tonkatsu-Sauce bringt Süße, Säure und Gewürze.",
      "technique": "Gleichmäßige Dicke und die richtige Öltemperatur sind entscheidend. Panko anhaften lassen, ohne es fest anzudrücken, damit die Kruste luftig bleibt.",
      "essentials": [
        "Schweinefilet, Kotelett oder Hähnchen von gleichmäßiger Dicke.",
        "Mehl und Ei zum Binden der Panade.",
        "Grobes Panko für eine leichte, knusprige Kruste.",
        "Tonkatsu-Sauce und fein geschnittener Kohl als klassische Beilagen."
      ],
      "recipe": {
        "label": "Hausgemachtes Chicken Katsu",
        "yield": "4 Portionen",
        "time": "ca. 35 Min.",
        "ingredients": [
          "4 kleine Hähnchenfilets",
          "Salz und Pfeffer",
          "60 g Weizenmehl",
          "2 Eier",
          "120 g Panko",
          "neutrales Öl zum Braten",
          "fein geschnittener Kohl",
          "Tonkatsu-Sauce oder eine süßsaure braune Sauce"
        ],
        "steps": [
          "Hähnchen vorsichtig gleichmäßig flach klopfen und würzen.",
          "Zuerst in Mehl, dann in Ei und schließlich in Panko wenden.",
          "Eine Schicht Öl bei mittelhoher Hitze erhitzen und die Filets von beiden Seiten goldbraun braten.",
          "Prüfen, dass das Hähnchen durchgegart ist, und kurz auf einem Gitter ruhen lassen.",
          "In Scheiben schneiden und mit Kohl und Sauce servieren."
        ]
      },
      "variants": [
        "Tonkatsu: Schweinekotelett oder Schweinefilet.",
        "Chicken Katsu: Hähnchen mit derselben Paniertechnik.",
        "Katsu Curry: Katsu mit japanischem Curry und Reis.",
        "Katsu Sando: knuspriges Katsu in weichem Brot."
      ],
      "serving": [
        "Vor dem Servieren häufig in Streifen geschnitten.",
        "Fein geschnittener Kohl sorgt für Frische und einen Kontrast zur gebratenen Kruste."
      ],
      "commonMistakes": [
        "Zu kühles Öl, wodurch die Panade fettig wird.",
        "Ungleichmäßige Dicke, die zu trockenen Rändern und einem rohen Inneren führt.",
        "Gegartes Katsu flach ablegen, sodass Dampf die Kruste aufweicht."
      ]
    }
  },
  "bao": {
    "fr": {
      "overview": "Le terme bao est utilisé à l’international pour désigner plusieurs sortes de petits pains cuits à la vapeur. Les baozi renferment généralement une farce, tandis que la version ouverte et pliée appelée bao dans de nombreux restaurants ressemble souvent au gua bao.",
      "history": "Les petits pains de blé cuits à la vapeur ont une longue tradition en Chine et existent sous de nombreuses formes régionales. Les cartes des restaurants modernes hors de Chine emploient souvent le mot bao dans un sens plus large que l’usage local.",
      "flavor": "La pâte est douce, légèrement sucrée et aérienne, offrant un contraste moelleux avec les garnitures salées, épicées ou acidulées.",
      "technique": "La pâte nécessite une bonne levée et une cuisson douce à la vapeur. La condensation qui tombe sur les pains peut laisser des zones humides ; on peut donc envelopper le couvercle d’un torchon propre.",
      "essentials": [
        "Pâte de blé à la levure, souvent avec un peu de sucre.",
        "Cuisson à la vapeur plutôt qu’au four.",
        "Garnitures au goût salé, acidulé ou épicé bien marqué.",
        "Éléments frais tels que concombre, herbes ou légumes marinés."
      ],
      "recipe": {
        "label": "Bao pliés simples",
        "yield": "10–12 pièces",
        "time": "env. 2 heures",
        "ingredients": [
          "350 g de farine de blé",
          "7 g de levure boulangère sèche",
          "2 c. à soupe de sucre",
          "2 dl d’eau tiède",
          "1 c. à soupe d’huile neutre",
          "1/2 c. à café de sel",
          "huile de sésame pour badigeonner",
          "garniture de tofu, de porc ou de champignons au choix",
          "concombre et oignons nouveaux",
          "sauce hoisin ou sauce pimentée"
        ],
        "steps": [
          "Pétrir farine, levure, sucre, eau, huile et sel pour obtenir une pâte lisse et laisser lever jusqu’à ce qu’elle ait presque doublé de volume.",
          "Diviser la pâte en portions, les étaler en ovales et les badigeonner légèrement d’huile avant de les plier.",
          "Laisser lever encore 20–30 minutes sur de petits morceaux de papier cuisson.",
          "Cuire les pains à la vapeur par fournées jusqu’à ce qu’ils soient gonflés et bien cuits.",
          "Garnir juste avant de servir pour que la pâte reste moelleuse et légère."
        ]
      },
      "variants": [
        "Baozi : petit pain fermé contenant une farce.",
        "Petits pains ouverts de type gua bao, garnis après cuisson à la vapeur.",
        "Bao sucrés à la pâte de haricots ou à d’autres garnitures de dessert."
      ],
      "serving": [
        "Servir chauds, directement du panier vapeur.",
        "Les légumes marinés et les herbes fraîches équilibrent les garnitures riches."
      ],
      "commonMistakes": [
        "Trop remplir le panier vapeur, de sorte que les pains se collent entre eux.",
        "Temps de levée insuffisant, donnant une pâte dense.",
        "Ouvrir plusieurs fois le couvercle pendant la cuisson et perdre la chaleur uniforme."
      ]
    },
    "pt": {
      "overview": "O termo bao é utilizado internacionalmente para designar vários pãezinhos cozidos a vapor. Os baozi são geralmente fechados em torno de um recheio, enquanto a versão aberta e dobrada a que muitos restaurantes chamam bao se assemelha frequentemente ao gua bao.",
      "history": "Os pães de trigo cozidos a vapor têm uma longa tradição na China e existem em muitas formas regionais. As ementas de restaurantes modernos fora da China utilizam frequentemente a palavra bao num sentido mais abrangente do que o uso local.",
      "flavor": "A massa é suave, ligeiramente doce e fofa, proporcionando um contraste macio com recheios salgados, picantes ou ácidos.",
      "technique": "A massa precisa de levedar bem e de uma cozedura suave a vapor. A condensação que cai sobre os pães pode deixar zonas húmidas, pelo que se pode envolver a tampa num pano de cozinha limpo.",
      "essentials": [
        "Massa de trigo com fermento e frequentemente um pouco de açúcar.",
        "Cozedura a vapor em vez de no forno.",
        "Recheios com sabor salgado, ácido ou condimentado bem marcado.",
        "Elementos frescos como pepino, ervas ou legumes em conserva."
      ],
      "recipe": {
        "label": "Bao dobrados simples",
        "yield": "10–12 unidades",
        "time": "cerca de 2 horas",
        "ingredients": [
          "350 g de farinha de trigo",
          "7 g de fermento de padeiro seco",
          "2 colheres de sopa de açúcar",
          "2 dl de água morna",
          "1 colher de sopa de óleo neutro",
          "1/2 colher de chá de sal",
          "óleo de sésamo para pincelar",
          "recheio de tofu, porco ou cogumelos a gosto",
          "pepino e cebolinha-verde",
          "molho hoisin ou molho de malagueta"
        ],
        "steps": [
          "Amassar a farinha, o fermento, o açúcar, a água, o óleo e o sal até obter uma massa lisa e deixar levedar até quase duplicar de volume.",
          "Dividir a massa em porções, estendê-las em ovais e pincelar ligeiramente com óleo antes de dobrar.",
          "Deixar levedar mais 20–30 minutos sobre pequenos pedaços de papel vegetal.",
          "Cozer os pãezinhos a vapor em várias porções até ficarem inchados e bem cozidos.",
          "Rechear imediatamente antes de servir para que a massa permaneça macia e leve."
        ]
      },
      "variants": [
        "Baozi: pão fechado com recheio no interior.",
        "Pães abertos semelhantes ao gua bao, recheados após a cozedura a vapor.",
        "Bao doces com pasta de feijão ou outros recheios de sobremesa."
      ],
      "serving": [
        "Servir quentes, diretamente do cesto de vapor.",
        "Legumes em conserva e ervas frescas equilibram recheios ricos."
      ],
      "commonMistakes": [
        "Encher demasiado o cesto de vapor, fazendo com que os pães se colem uns aos outros.",
        "Tempo de levedação insuficiente, resultando numa massa densa.",
        "Abrir repetidamente a tampa durante a cozedura e perder a uniformidade do calor."
      ]
    },
    "es": {
      "overview": "El término bao se utiliza internacionalmente para designar varios tipos de panecillos cocidos al vapor. Los baozi suelen estar cerrados alrededor de un relleno, mientras que la versión abierta y doblada que muchos restaurantes llaman bao suele parecerse al gua bao.",
      "history": "Los panecillos de trigo cocidos al vapor tienen una larga tradición en China y existen en numerosas formas regionales. Las cartas de los restaurantes modernos fuera de China suelen emplear la palabra bao en un sentido más amplio que el uso local.",
      "flavor": "La masa es suave, ligeramente dulce y esponjosa, ofreciendo un contraste tierno con rellenos salados, picantes o ácidos.",
      "technique": "La masa necesita una buena fermentación y una cocción suave al vapor. La condensación que gotea sobre los panecillos puede dejar zonas húmedas, por lo que se puede envolver la tapa con un paño de cocina limpio.",
      "essentials": [
        "Masa de trigo con levadura y a menudo un poco de azúcar.",
        "Cocción al vapor en lugar de al horno.",
        "Rellenos con salinidad, acidez o condimentos bien marcados.",
        "Elementos frescos como pepino, hierbas o verduras encurtidas."
      ],
      "recipe": {
        "label": "Bao doblados sencillos",
        "yield": "10–12 unidades",
        "time": "aprox. 2 horas",
        "ingredients": [
          "350 g de harina de trigo",
          "7 g de levadura seca de panadería",
          "2 cucharadas de azúcar",
          "2 dl de agua tibia",
          "1 cucharada de aceite neutro",
          "1/2 cucharadita de sal",
          "aceite de sésamo para pincelar",
          "relleno de tofu, cerdo o setas al gusto",
          "pepino y cebolletas",
          "salsa hoisin o salsa de chile"
        ],
        "steps": [
          "Amasar la harina, la levadura, el azúcar, el agua, el aceite y la sal hasta obtener una masa lisa y dejar levar hasta que casi duplique su volumen.",
          "Dividir la masa en porciones, estirarlas en óvalos y pincelar ligeramente con aceite antes de doblarlas.",
          "Dejar fermentar otros 20–30 minutos sobre pequeños trozos de papel de horno.",
          "Cocer los panecillos al vapor en tandas hasta que estén hinchados y bien hechos.",
          "Rellenar justo antes de servir para que la masa conserve su suavidad y ligereza."
        ]
      },
      "variants": [
        "Baozi: panecillo cerrado con relleno en su interior.",
        "Panecillos abiertos de tipo gua bao, rellenos después de la cocción al vapor.",
        "Bao dulces con pasta de judías u otros rellenos de postre."
      ],
      "serving": [
        "Servir calientes directamente de la cesta de vapor.",
        "Las verduras encurtidas y las hierbas frescas equilibran los rellenos ricos."
      ],
      "commonMistakes": [
        "Llenar demasiado la cesta de vapor, haciendo que los panecillos se peguen entre sí.",
        "Tiempo de fermentación insuficiente, que produce una masa densa.",
        "Abrir repetidamente la tapa durante la cocción y perder la uniformidad del calor."
      ]
    },
    "de": {
      "overview": "Bao wird international als Sammelbegriff für verschiedene gedämpfte Brötchen verwendet. Baozi umschließen typischerweise eine Füllung, während die offene, gefaltete Variante, die viele Restaurants Bao nennen, oft Gua Bao ähnelt.",
      "history": "Gedämpfte Weizenbrötchen haben in China eine lange Tradition und existieren in vielen regionalen Formen. Moderne Restaurantkarten außerhalb Chinas verwenden das Wort Bao häufig in einem weiteren Sinn als der lokale Sprachgebrauch.",
      "flavor": "Der Teig ist mild, leicht süßlich und luftig und bildet einen weichen Kontrast zu salzigen, scharfen oder säuerlichen Füllungen.",
      "technique": "Der Teig muss gut aufgehen und sanft gedämpft werden. Herabtropfendes Kondenswasser kann feuchte Stellen hinterlassen; deshalb kann der Deckel mit einem sauberen Küchentuch umwickelt werden.",
      "essentials": [
        "Weizenteig mit Hefe und oft etwas Zucker.",
        "Dämpfen statt Backen.",
        "Füllungen mit ausgeprägter Salzigkeit, Säure oder Würze.",
        "Frische Zutaten wie Gurke, Kräuter oder eingelegtes Gemüse."
      ],
      "recipe": {
        "label": "Einfache gefaltete Bao",
        "yield": "10–12 Stück",
        "time": "ca. 2 Stunden",
        "ingredients": [
          "350 g Weizenmehl",
          "7 g Trockenhefe",
          "2 EL Zucker",
          "2 dl lauwarmes Wasser",
          "1 EL neutrales Öl",
          "1/2 TL Salz",
          "Sesamöl zum Bestreichen",
          "Füllung aus Tofu, Schweinefleisch oder Pilzen nach Wunsch",
          "Gurke und Frühlingszwiebeln",
          "Hoisin- oder Chilisauce"
        ],
        "steps": [
          "Mehl, Hefe, Zucker, Wasser, Öl und Salz zu einem glatten Teig kneten und gehen lassen, bis er sich fast verdoppelt hat.",
          "Teig in Portionen teilen, zu Ovalen ausrollen und vor dem Falten leicht mit Öl bestreichen.",
          "Weitere 20–30 Minuten auf kleinen Stücken Backpapier gehen lassen.",
          "Brötchen portionsweise dämpfen, bis sie aufgegangen und durchgegart sind.",
          "Erst unmittelbar vor dem Servieren füllen, damit der Teig weich und luftig bleibt."
        ]
      },
      "variants": [
        "Baozi: geschlossenes Brötchen mit einer Füllung im Inneren.",
        "Offene Brötchen nach Gua-Bao-Art, die nach dem Dämpfen gefüllt werden.",
        "Süße Bao mit Bohnenpaste oder anderen Dessertfüllungen."
      ],
      "serving": [
        "Warm direkt aus dem Dämpfkorb servieren.",
        "Eingelegtes Gemüse und frische Kräuter gleichen reichhaltige Füllungen aus."
      ],
      "commonMistakes": [
        "Den Dämpfkorb zu voll machen, sodass die Brötchen zusammenkleben.",
        "Zu kurze Gehzeit, die zu dichtem Teig führt.",
        "Während des Dämpfens wiederholt den Deckel öffnen und die gleichmäßige Hitze verlieren."
      ]
    }
  },
  "mapo-tofu": {
    "fr": {
      "overview": "Le mapo tofu repose sur le contraste entre le tofu tendre et une sauce intense, au piquant du piment et à la sensation d’engourdissement citronnée du poivre du Sichuan. La viande hachée est souvent utilisée, mais les versions végétariennes peuvent employer des champignons.",
      "history": "Le plat est associé à Chengdu, dans le Sichuan, et compte parmi les spécialités de la région les plus connues à l’étranger. De nombreuses versions hors de Chine atténuent à la fois le goût des haricots fermentés et celui du poivre du Sichuan.",
      "flavor": "Piquant, salé, fermenté et riche en umami, avec le caractère ma-la associant le piquant du piment et l’effet engourdissant du poivre du Sichuan.",
      "technique": "Manipuler délicatement le tofu et préparer la sauce avant de l’y incorporer. Utiliser le poivre du Sichuan dans la sauce et, de préférence, fraîchement moulu en finition.",
      "essentials": [
        "Tofu ferme ou soyeux supportant une cuisson douce.",
        "Doubanjiang : pâte fermentée de piments et de fèves.",
        "Poivre du Sichuan pour le caractère ma-la.",
        "Bouillon, sauce soja, aromates et un peu de fécule pour donner du corps à la sauce."
      ],
      "recipe": {
        "label": "Mapo tofu maison",
        "yield": "4 portions",
        "time": "env. 30 min",
        "ingredients": [
          "500 g de tofu coupé en dés",
          "200 g de porc haché ou de champignons finement hachés",
          "2 c. à soupe de doubanjiang",
          "1 c. à café de poivre du Sichuan concassé",
          "2 gousses d’ail",
          "1 c. à soupe de gingembre finement haché",
          "3 dl de bouillon de poulet ou de légumes",
          "1 c. à soupe de sauce soja",
          "1 c. à café de fécule de maïs mélangée à de l’eau",
          "oignons nouveaux"
        ],
        "steps": [
          "Bien faire revenir la viande ou les champignons dans une poêle chaude.",
          "Ajouter le doubanjiang, l’ail, le gingembre et la moitié du poivre du Sichuan, puis faire revenir brièvement jusqu’à ce que les arômes se dégagent.",
          "Verser le bouillon et la sauce soja, puis déposer délicatement le tofu dans la sauce.",
          "Laisser mijoter quelques minutes et épaissir doucement avec le mélange de fécule de maïs.",
          "Terminer avec les oignons nouveaux et le reste du poivre du Sichuan juste avant de servir."
        ]
      },
      "variants": [
        "Version classique à la viande hachée, souvent de porc ou de bœuf.",
        "Version végétarienne aux champignons, éventuellement avec des haricots noirs fermentés.",
        "Versions de restaurant plus douces, avec moins de piment et de poivre du Sichuan."
      ],
      "serving": [
        "Servir avec du riz vapeur pour absorber la sauce intense.",
        "Un simple légume vert en accompagnement apporte du contraste."
      ],
      "commonMistakes": [
        "Remplacer le doubanjiang uniquement par une sauce pimentée ordinaire.",
        "Remuer vigoureusement et briser le tofu.",
        "Cuire trop longtemps le poivre du Sichuan jusqu’à ce que son arôme s’affadisse."
      ]
    },
    "pt": {
      "overview": "O mapo tofu assenta no contraste entre o tofu macio e um molho intenso com o picante da malagueta e a sensação cítrica e entorpecedora da pimenta-de-sichuan. Utiliza-se frequentemente carne picada, mas as versões vegetarianas podem usar cogumelos.",
      "history": "O prato está associado a Chengdu, em Sichuan, e é um dos mais conhecidos internacionalmente da região. Muitas versões fora da China atenuam tanto o sabor dos feijões fermentados como o da pimenta-de-sichuan.",
      "flavor": "Picante, salgado, fermentado e rico em umami, com a combinação ma-la característica do picante da malagueta e do efeito entorpecedor da pimenta-de-sichuan.",
      "technique": "Manusear o tofu delicadamente e preparar o molho antes de o envolver. Utilizar pimenta-de-sichuan no molho e, de preferência, recém-moída no acabamento.",
      "essentials": [
        "Tofu firme ou sedoso que suporte uma cozedura suave.",
        "Doubanjiang – pasta fermentada de malaguetas e favas.",
        "Pimenta-de-sichuan para o caráter ma-la.",
        "Caldo, molho de soja, aromáticos e um pouco de amido para dar corpo ao molho."
      ],
      "recipe": {
        "label": "Mapo tofu caseiro",
        "yield": "4 porções",
        "time": "cerca de 30 min",
        "ingredients": [
          "500 g de tofu em cubos",
          "200 g de carne de porco picada ou cogumelos finamente picados",
          "2 colheres de sopa de doubanjiang",
          "1 colher de chá de pimenta-de-sichuan esmagada",
          "2 dentes de alho",
          "1 colher de sopa de gengibre finamente picado",
          "3 dl de caldo de galinha ou de legumes",
          "1 colher de sopa de molho de soja",
          "1 colher de chá de amido de milho misturado com água",
          "cebolinha-verde"
        ],
        "steps": [
          "Saltear bem a carne ou os cogumelos numa frigideira quente.",
          "Juntar doubanjiang, alho, gengibre e metade da pimenta-de-sichuan e saltear brevemente até libertarem o aroma.",
          "Verter o caldo e o molho de soja e colocar cuidadosamente o tofu no molho.",
          "Cozinhar em lume brando durante alguns minutos e engrossar suavemente com a mistura de amido de milho.",
          "Finalizar com cebolinha-verde e a restante pimenta-de-sichuan imediatamente antes de servir."
        ]
      },
      "variants": [
        "Versão clássica com carne picada, frequentemente de porco ou vaca.",
        "Vegetariano com cogumelos e, opcionalmente, feijão-preto fermentado.",
        "Versões de restaurante mais suaves, com menos malagueta e pimenta-de-sichuan."
      ],
      "serving": [
        "Servir com arroz cozido a vapor para absorver o molho intenso.",
        "Um legume verde simples como acompanhamento proporciona contraste."
      ],
      "commonMistakes": [
        "Substituir o doubanjiang apenas por molho de malagueta comum.",
        "Mexer vigorosamente e desfazer o tofu.",
        "Cozinhar a pimenta-de-sichuan demasiado tempo, até perder o aroma."
      ]
    },
    "es": {
      "overview": "El mapo tofu se basa en el contraste entre el tofu suave y una salsa intensa con el picante del chile y la sensación cítrica y adormecedora de la pimienta de Sichuan. A menudo se utiliza carne picada, pero las versiones vegetarianas pueden llevar setas.",
      "history": "El plato se asocia con Chengdu, en Sichuan, y es uno de los más conocidos internacionalmente de la región. Muchas versiones fuera de China suavizan tanto el sabor de las habas fermentadas como el de la pimienta de Sichuan.",
      "flavor": "Picante, salado, fermentado y rico en umami, con la combinación ma-la característica del picante del chile y el efecto adormecedor de la pimienta de Sichuan.",
      "technique": "Manipular el tofu con cuidado y preparar la salsa antes de incorporarlo. Utilizar pimienta de Sichuan en la salsa y, preferiblemente, recién molida al terminar.",
      "essentials": [
        "Tofu firme o sedoso que resista una cocción suave.",
        "Doubanjiang: pasta fermentada de chiles y habas.",
        "Pimienta de Sichuan para el carácter ma-la.",
        "Caldo, salsa de soja, aromáticos y un poco de almidón para dar cuerpo a la salsa."
      ],
      "recipe": {
        "label": "Mapo tofu casero",
        "yield": "4 raciones",
        "time": "aprox. 30 min",
        "ingredients": [
          "500 g de tofu en dados",
          "200 g de carne picada de cerdo o setas finamente picadas",
          "2 cucharadas de doubanjiang",
          "1 cucharadita de pimienta de Sichuan machacada",
          "2 dientes de ajo",
          "1 cucharada de jengibre finamente picado",
          "3 dl de caldo de pollo o verduras",
          "1 cucharada de salsa de soja",
          "1 cucharadita de almidón de maíz mezclado con agua",
          "cebolletas"
        ],
        "steps": [
          "Saltear bien la carne o las setas en una sartén caliente.",
          "Añadir doubanjiang, ajo, jengibre y la mitad de la pimienta de Sichuan y saltear brevemente hasta que desprendan su aroma.",
          "Verter el caldo y la salsa de soja y colocar cuidadosamente el tofu en la salsa.",
          "Cocer a fuego lento unos minutos y espesar suavemente con la mezcla de almidón de maíz.",
          "Terminar con cebolletas y el resto de la pimienta de Sichuan justo antes de servir."
        ]
      },
      "variants": [
        "Versión clásica con carne picada, a menudo de cerdo o vacuno.",
        "Vegetariano con setas y, opcionalmente, judías negras fermentadas.",
        "Versiones de restaurante más suaves, con menos chile y pimienta de Sichuan."
      ],
      "serving": [
        "Servir con arroz al vapor para absorber la salsa intensa.",
        "Una verdura verde sencilla como acompañamiento aporta contraste."
      ],
      "commonMistakes": [
        "Sustituir el doubanjiang únicamente por una salsa de chile común.",
        "Remover enérgicamente y romper el tofu.",
        "Cocinar demasiado tiempo la pimienta de Sichuan hasta que pierda su aroma."
      ]
    },
    "de": {
      "overview": "Mapo Tofu lebt vom Kontrast zwischen weichem Tofu und einer intensiven Sauce mit Chilischärfe und dem zitrusartigen, betäubenden Gefühl von Sichuanpfeffer. Häufig wird Hackfleisch verwendet, vegetarische Varianten können jedoch Pilze enthalten.",
      "history": "Das Gericht wird mit Chengdu in Sichuan verbunden und zählt international zu den bekanntesten Gerichten der Region. Viele Varianten außerhalb Chinas mildern sowohl den Geschmack fermentierter Bohnen als auch den Sichuanpfeffer ab.",
      "flavor": "Scharf, salzig, fermentiert und umamireich, mit der charakteristischen Ma-La-Kombination aus Chilischärfe und betäubendem Sichuanpfeffer.",
      "technique": "Tofu vorsichtig behandeln und die Sauce zubereiten, bevor er untergehoben wird. Sichuanpfeffer in der Sauce und möglichst frisch gemahlen zum Abschluss verwenden.",
      "essentials": [
        "Fester oder seidiger Tofu, der sanftes Köcheln verträgt.",
        "Doubanjiang – fermentierte Chili-Bohnen-Paste.",
        "Sichuanpfeffer für den Ma-La-Charakter.",
        "Brühe, Sojasauce, Aromazutaten und etwas Stärke für die Bindung der Sauce."
      ],
      "recipe": {
        "label": "Mapo Tofu für die heimische Küche",
        "yield": "4 Portionen",
        "time": "ca. 30 Min.",
        "ingredients": [
          "500 g Tofu, gewürfelt",
          "200 g Schweinehackfleisch oder fein gehackte Pilze",
          "2 EL Doubanjiang",
          "1 TL zerstoßener Sichuanpfeffer",
          "2 Knoblauchzehen",
          "1 EL fein gehackter Ingwer",
          "3 dl Hühner- oder Gemüsebrühe",
          "1 EL Sojasauce",
          "1 TL mit Wasser verrührte Maisstärke",
          "Frühlingszwiebeln"
        ],
        "steps": [
          "Fleisch oder Pilze in einer heißen Pfanne kräftig anbraten.",
          "Doubanjiang, Knoblauch, Ingwer und die Hälfte des Sichuanpfeffers zugeben und kurz anbraten, bis es duftet.",
          "Brühe und Sojasauce angießen und den Tofu vorsichtig in die Sauce legen.",
          "Einige Minuten köcheln lassen und vorsichtig mit der Maisstärkemischung binden.",
          "Unmittelbar vor dem Servieren mit Frühlingszwiebeln und dem restlichen Sichuanpfeffer abschließen."
        ]
      },
      "variants": [
        "Klassische Variante mit Hackfleisch, häufig Schwein oder Rind.",
        "Vegetarisch mit Pilzen und optional fermentierten schwarzen Bohnen.",
        "Mildere Restaurantvarianten mit weniger Chili und Sichuanpfeffer."
      ],
      "serving": [
        "Mit gedämpftem Reis servieren, der die intensive Sauce aufnimmt.",
        "Ein einfaches grünes Gemüse als Beilage sorgt für Kontrast."
      ],
      "commonMistakes": [
        "Doubanjiang ausschließlich durch gewöhnliche Chilisauce ersetzen.",
        "Kräftig umrühren und den Tofu zerbrechen.",
        "Sichuanpfeffer zu lange garen, bis sein Aroma nachlässt."
      ]
    }
  },
  "butter-chicken": {
    "fr": {
      "overview": "Le butter chicken associe du poulet mariné, grillé ou vivement saisi, à une sauce lisse de tomates, de beurre et souvent de crème. Une bonne version n’est pas simplement douce et crémeuse : l’acidité de la tomate, les notes fumées du poulet et les épices doivent rester distinctes.",
      "history": "Le plat est associé à Delhi et à la culture des restaurants qui s’est développée après la partition de l’Inde. Il est étroitement lié au poulet cuit au tandoor et à l’idée d’incorporer des restes ou de la viande grillée dans une riche sauce makhani.",
      "flavor": "Riche, doucement épicé, frais grâce à la tomate et beurré, souvent avec une note caractéristique de fenugrec.",
      "technique": "La marinade assaisonne et attendrit le poulet, tandis qu’une chaleur intense saisit sa surface avant son incorporation à la sauce. Faire réduire la sauce avant d’ajuster sa texture avec le beurre et la crème en fin de cuisson.",
      "essentials": [
        "Poulet mariné au yaourt, au gingembre, à l’ail et aux épices.",
        "Base de tomates réduite jusqu’à disparition de l’acidité crue.",
        "Beurre et crème facultative pour la rondeur, sans masquer les épices.",
        "Kasuri methi ou autres épices aromatiques en finition."
      ],
      "recipe": {
        "label": "Butter chicken maison",
        "yield": "4 portions",
        "time": "env. 75 min + marinade",
        "ingredients": [
          "700 g de cuisses de poulet coupées en morceaux",
          "150 g de yaourt",
          "2 c. à soupe de gingembre et d’ail râpés",
          "1 c. à café de garam masala",
          "1 c. à café de cumin moulu",
          "1 c. à café de piment en poudre selon le goût",
          "500 g de tomates concassées",
          "50 g de beurre",
          "1 dl de crème liquide entière",
          "1 c. à café de kasuri methi, facultatif",
          "sel et citron"
        ],
        "steps": [
          "Faire mariner le poulet avec le yaourt, la moitié du gingembre et de l’ail et les épices pendant au moins 30 minutes.",
          "Saisir ou griller le poulet à feu vif par fournées jusqu’à ce qu’il soit bien doré.",
          "Cuire les tomates avec le reste des aromates et des épices jusqu’à ce que la sauce soit concentrée et brillante.",
          "Incorporer le beurre et la crème, remettre le poulet et laisser mijoter jusqu’à cuisson complète dans la sauce.",
          "Assaisonner de sel, de citron et de kasuri methi émietté juste avant de servir."
        ]
      },
      "variants": [
        "Version restaurant avec une sauce très lisse, passée au tamis.",
        "Version plus légère avec moins de crème et davantage de tomates.",
        "Le paneer ou le tofu peuvent utiliser la même base de sauce dans une interprétation végétarienne."
      ],
      "serving": [
        "Servir avec du riz basmati, du naan ou du roti.",
        "Une salade fraîche ou un condiment mariné acidulé équilibre la richesse de la sauce."
      ],
      "commonMistakes": [
        "Cuire le poulet cru directement dans la sauce sans le saisir.",
        "Trop de sucre, donnant au plat un goût de dessert.",
        "Laisser la crème dominer au point de masquer les tomates et les épices."
      ]
    },
    "pt": {
      "overview": "O butter chicken combina frango marinado, grelhado ou selado em lume forte, com um molho liso de tomate, manteiga e frequentemente natas. Uma boa versão não é apenas doce e cremosa: a acidez do tomate, as notas fumadas do frango e as especiarias aromáticas devem continuar distintas.",
      "history": "O prato está associado a Deli e à cultura de restaurantes que surgiu após a partição da Índia. Está estreitamente ligado ao frango cozinhado no tandoor e à ideia de envolver sobras ou carne grelhada num molho makhani rico.",
      "flavor": "Encorpado, suavemente condimentado, fresco pelo tomate e amanteigado, frequentemente com uma nota aromática característica de feno-grego.",
      "technique": "A marinada tempera e amacia o frango, enquanto o calor forte sela a superfície antes de a carne entrar no molho. Reduzir o molho antes de ajustar a textura com manteiga e natas perto do fim.",
      "essentials": [
        "Frango marinado com iogurte, gengibre, alho e especiarias.",
        "Base de tomate reduzida até desaparecer a acidez do tomate cru.",
        "Manteiga e natas opcionais para arredondar o sabor, sem esconder as especiarias.",
        "Kasuri methi ou outras especiarias aromáticas no acabamento."
      ],
      "recipe": {
        "label": "Butter chicken caseiro",
        "yield": "4 porções",
        "time": "cerca de 75 min + marinada",
        "ingredients": [
          "700 g de coxas de frango cortadas em pedaços",
          "150 g de iogurte",
          "2 colheres de sopa de gengibre e alho ralados",
          "1 colher de chá de garam masala",
          "1 colher de chá de cominhos em pó",
          "1 colher de chá de malagueta em pó a gosto",
          "500 g de tomate triturado",
          "50 g de manteiga",
          "1 dl de natas para bater",
          "1 colher de chá de kasuri methi, opcional",
          "sal e limão"
        ],
        "steps": [
          "Marinar o frango com iogurte, metade do gengibre e do alho e especiarias durante pelo menos 30 minutos.",
          "Selar ou grelhar o frango em lume forte, em pequenas porções, até ficar bem dourado.",
          "Cozinhar o tomate com os restantes aromáticos e especiarias até o molho ficar concentrado e brilhante.",
          "Incorporar a manteiga e as natas, voltar a juntar o frango e cozinhar em lume brando até estar completamente cozinhado no molho.",
          "Temperar com sal, limão e kasuri methi esmagado imediatamente antes de servir."
        ]
      },
      "variants": [
        "Estilo de restaurante com molho muito liso e coado.",
        "Versão mais leve com menos natas e mais tomate.",
        "O paneer ou o tofu podem usar a mesma base de molho numa interpretação vegetariana."
      ],
      "serving": [
        "Servir com arroz basmati, naan ou roti.",
        "Uma salada fresca ou um pickle ácido equilibra o molho rico."
      ],
      "commonMistakes": [
        "Cozinhar frango cru diretamente no molho sem o selar.",
        "Demasiado açúcar, dando ao prato um sabor a sobremesa.",
        "Deixar as natas dominar até desaparecerem o tomate e as especiarias."
      ]
    },
    "es": {
      "overview": "El butter chicken combina pollo marinado, asado o sellado a fuego fuerte, con una salsa lisa de tomate, mantequilla y a menudo nata. Una buena versión no es solo dulce y cremosa: la acidez del tomate, las notas ahumadas del pollo y las especias aromáticas deben seguir diferenciándose.",
      "history": "El plato se asocia con Delhi y la cultura de restaurantes que surgió tras la partición de la India. Está estrechamente ligado al pollo cocinado en tandoor y a la idea de incorporar sobras o carne asada a una rica salsa makhani.",
      "flavor": "Intenso, suavemente especiado, fresco por el tomate y mantecoso, a menudo con una nota aromática característica de fenogreco.",
      "technique": "El marinado sazona y ablanda el pollo, mientras que el calor intenso sella su superficie antes de incorporarlo a la salsa. Reducir la salsa antes de ajustar su textura con mantequilla y nata al final.",
      "essentials": [
        "Pollo marinado con yogur, jengibre, ajo y especias.",
        "Base de tomate reducida hasta que desaparezca la acidez del tomate crudo.",
        "Mantequilla y nata opcional para redondear el sabor, sin ocultar las especias.",
        "Kasuri methi u otras especias aromáticas para terminar."
      ],
      "recipe": {
        "label": "Butter chicken casero",
        "yield": "4 raciones",
        "time": "aprox. 75 min + marinado",
        "ingredients": [
          "700 g de muslos de pollo cortados en trozos",
          "150 g de yogur",
          "2 cucharadas de jengibre y ajo rallados",
          "1 cucharadita de garam masala",
          "1 cucharadita de comino molido",
          "1 cucharadita de chile en polvo al gusto",
          "500 g de tomate triturado",
          "50 g de mantequilla",
          "1 dl de nata para montar",
          "1 cucharadita de kasuri methi, opcional",
          "sal y limón"
        ],
        "steps": [
          "Marinar el pollo con yogur, la mitad del jengibre y el ajo y las especias durante al menos 30 minutos.",
          "Sellar o asar el pollo a fuego fuerte en tandas hasta que esté bien dorado.",
          "Cocinar el tomate con el resto de los aromáticos y especias hasta que la salsa esté concentrada y brillante.",
          "Incorporar la mantequilla y la nata, devolver el pollo y cocer a fuego lento hasta que esté bien hecho en la salsa.",
          "Condimentar con sal, limón y kasuri methi desmenuzado justo antes de servir."
        ]
      },
      "variants": [
        "Estilo de restaurante con salsa muy lisa y colada.",
        "Versión más ligera con menos nata y más tomate.",
        "El paneer o el tofu pueden usar la misma base de salsa en una interpretación vegetariana."
      ],
      "serving": [
        "Servir con arroz basmati, naan o roti.",
        "Una ensalada fresca o un encurtido ácido equilibran la salsa rica."
      ],
      "commonMistakes": [
        "Cocinar el pollo crudo directamente en la salsa sin sellarlo.",
        "Demasiado azúcar, dando al plato sabor a postre.",
        "Dejar que la nata domine hasta ocultar el tomate y las especias."
      ]
    },
    "de": {
      "overview": "Butter Chicken verbindet gegrilltes oder scharf angebratenes mariniertes Hähnchen mit einer glatten Sauce aus Tomaten, Butter und häufig Sahne. Eine gute Variante ist nicht einfach süß und cremig: Tomatensäure, Rauchnoten des Hähnchens und aromatische Gewürze müssen erkennbar bleiben.",
      "history": "Das Gericht wird mit Delhi und der Restaurantkultur verbunden, die nach der Teilung Indiens entstand. Es steht in enger Verbindung mit im Tandoor gegartem Hähnchen und der Idee, Reste oder gegrilltes Fleisch in eine reichhaltige Makhani-Sauce zu geben.",
      "flavor": "Gehaltvoll, mild gewürzt, frisch durch die Tomaten und buttrig, häufig mit Bockshornklee als charakteristischer Aromakomponente.",
      "technique": "Die Marinade würzt und macht das Hähnchen zart, während starke Hitze die Oberfläche anröstet, bevor das Fleisch in die Sauce kommt. Die Sauce einkochen, bevor Butter und Sahne gegen Ende ihre Konsistenz abrunden.",
      "essentials": [
        "Mit Joghurt, Ingwer, Knoblauch und Gewürzen mariniertes Hähnchen.",
        "Tomatenbasis, eingekocht, bis die rohe Säure verschwunden ist.",
        "Butter und optional Sahne für einen runden Geschmack, ohne die Gewürze zu verdecken.",
        "Kasuri Methi oder andere aromatische Gewürze zum Abschluss."
      ],
      "recipe": {
        "label": "Butter Chicken für die heimische Küche",
        "yield": "4 Portionen",
        "time": "ca. 75 Min. + Marinierzeit",
        "ingredients": [
          "700 g Hähnchenschenkel, in Stücke geschnitten",
          "150 g Joghurt",
          "2 EL geriebener Ingwer und Knoblauch",
          "1 TL Garam Masala",
          "1 TL gemahlener Kreuzkümmel",
          "1 TL Chilipulver nach Geschmack",
          "500 g zerkleinerte Tomaten",
          "50 g Butter",
          "1 dl Schlagsahne",
          "1 TL Kasuri Methi, optional",
          "Salz und Zitrone"
        ],
        "steps": [
          "Hähnchen mit Joghurt, der Hälfte von Ingwer und Knoblauch sowie Gewürzen mindestens 30 Minuten marinieren.",
          "Hähnchen portionsweise bei hoher Hitze scharf anbraten oder grillen, bis es gut gebräunt ist.",
          "Tomaten mit den restlichen Aromazutaten und Gewürzen kochen, bis die Sauce konzentriert ist und glänzt.",
          "Butter und Sahne einrühren, Hähnchen wieder zugeben und in der Sauce köcheln lassen, bis es durchgegart ist.",
          "Kurz vor dem Servieren mit Salz, Zitrone und zerbröseltem Kasuri Methi abschmecken."
        ]
      },
      "variants": [
        "Restaurantstil mit besonders glatter, passierter Sauce.",
        "Leichtere Variante mit weniger Sahne und mehr Tomaten.",
        "Paneer oder Tofu können in einer vegetarischen Interpretation dieselbe Saucenbasis nutzen."
      ],
      "serving": [
        "Mit Basmatireis, Naan oder Roti servieren.",
        "Frischer Salat oder säuerlich eingelegtes Gemüse gleicht die gehaltvolle Sauce aus."
      ],
      "commonMistakes": [
        "Rohes Hähnchen ohne Anbraten direkt in der Sauce garen.",
        "Zu viel Zucker, sodass das Gericht wie ein Dessert schmeckt.",
        "Sahne dominieren lassen, bis Tomaten und Gewürze nicht mehr wahrnehmbar sind."
      ]
    }
  },
  "tandoori": {
    "fr": {
      "overview": "Tandoori désigne avant tout une technique. Les ingrédients sont souvent marinés avec du yaourt, de l’acidité et des épices avant d’être exposés à la chaleur intense d’un tandoor, ce qui produit une cuisson rapide, des bords grillés et un intérieur juteux.",
      "history": "Les fours tandoor ont une longue tradition en Asie du Sud et en Asie centrale. Le poulet tandoori est particulièrement associé aux restaurants du nord de l’Inde et du Pendjab et a pris une place importante dans la cuisine indienne moderne au XXe siècle.",
      "flavor": "Le yaourt acidulé, les épices aromatiques, la fumée et les bords grillés donnent une saveur intense, pas nécessairement très piquante. Citron, oignon et chutney apportent un contraste frais.",
      "technique": "La marinade doit avoir le temps d’agir, mais la surface ne doit pas être humide au contact d’une chaleur intense. À la maison, un four très chaud, un gril ou la fonction gril donnent les meilleurs résultats si les ingrédients sont espacés et dorent rapidement.",
      "essentials": [
        "Yaourt pour porter les épices et contribuer à attendrir.",
        "Gingembre, ail et épices comme le cumin, la coriandre et le garam masala.",
        "Acidité du citron ou du citron vert.",
        "Chaleur directe et intense pour griller les bords sans dessécher l’intérieur."
      ],
      "recipe": {
        "label": "Poulet maison inspiré du tandoori",
        "yield": "4 portions",
        "time": "45 min + marinade",
        "ingredients": [
          "700 g de cuisses de poulet désossées",
          "150 g de yaourt nature",
          "2 c. à soupe de jus de citron",
          "3 gousses d’ail râpées",
          "20 g de gingembre râpé",
          "1 c. à café de cumin",
          "1 c. à café de coriandre moulue",
          "1 c. à café de garam masala",
          "1 c. à café de paprika ou de piment du Cachemire",
          "sel",
          "1 c. à soupe d’huile neutre"
        ],
        "steps": [
          "Mélanger yaourt, citron, gingembre, ail, épices et sel.",
          "Enrober le poulet de marinade et laisser reposer au moins 2 heures, idéalement toute la nuit.",
          "Préchauffer le four à sa température maximale, idéalement avec la fonction gril ou une pierre de cuisson ou plaque d’acier chaude.",
          "Espacer le poulet sur une grille ou une plaque et cuire jusqu’à ce que les bords soient foncés et la viande bien cuite.",
          "Laisser reposer brièvement et servir avec citron, oignon, coriandre et chutney."
        ]
      },
      "variants": [
        "Poulet tandoori : version classique de restaurant au poulet.",
        "Paneer tikka : paneer et légumes cuits avec une marinade similaire à chaleur intense.",
        "Fish tikka : poisson ferme mariné moins longtemps et cuit rapidement.",
        "Légumes tandoori : chou-fleur, champignons ou poivrons conviennent bien à cette technique."
      ],
      "serving": [
        "Servir avec du naan ou du riz, de l’oignon cru, du citron et du chutney vert.",
        "Le tandoori peut constituer un plat principal ou faire partie d’un assortiment de plats."
      ],
      "commonMistakes": [
        "Chaleur insuffisante, faisant mijoter les ingrédients dans la marinade au lieu de les griller.",
        "Trop de marinade humide à la surface.",
        "Utiliser une viande maigre et la cuire trop longtemps."
      ]
    },
    "pt": {
      "overview": "Tandoori descreve principalmente uma técnica. Os ingredientes são frequentemente marinados com iogurte, acidez e especiarias antes de serem expostos ao calor intenso de um tandoor, o que produz uma cozedura rápida, extremidades tostadas e interior suculento.",
      "history": "Os fornos tandoor têm uma longa tradição no Sul e no Centro da Ásia. O frango tandoori está especialmente associado à comida de restaurante do norte da Índia e do Panjabe e tornou-se importante na cultura culinária indiana moderna durante o século XX.",
      "flavor": "Iogurte ácido, especiarias aromáticas, fumo e extremidades tostadas conferem um sabor intenso, mas não necessariamente muito picante. Limão, cebola e chutney dão um contraste fresco.",
      "technique": "A marinada precisa de tempo para atuar, mas a superfície não deve estar húmida quando exposta a calor intenso. Em casa, um forno muito quente, grelhador ou função grill funcionam melhor quando os ingredientes estão espaçados e alouram rapidamente.",
      "essentials": [
        "Iogurte para transportar as especiarias e ajudar a amaciar.",
        "Gengibre, alho e especiarias como cominhos, coentros e garam masala.",
        "Acidez de limão ou lima.",
        "Calor intenso e direto para tostar as extremidades sem secar o interior."
      ],
      "recipe": {
        "label": "Frango caseiro inspirado no tandoori",
        "yield": "4 porções",
        "time": "45 min + marinada",
        "ingredients": [
          "700 g de coxas de frango desossadas",
          "150 g de iogurte natural",
          "2 colheres de sopa de sumo de limão",
          "3 dentes de alho ralados",
          "20 g de gengibre ralado",
          "1 colher de chá de cominhos",
          "1 colher de chá de coentros em pó",
          "1 colher de chá de garam masala",
          "1 colher de chá de paprika ou malagueta de Caxemira",
          "sal",
          "1 colher de sopa de óleo neutro"
        ],
        "steps": [
          "Misturar iogurte, limão, gengibre, alho, especiarias e sal.",
          "Envolver o frango na marinada e deixar repousar pelo menos 2 horas, de preferência durante a noite.",
          "Aquecer o forno à temperatura máxima, idealmente com a função grill ou uma pedra de cozedura ou placa de aço quente.",
          "Espaçar o frango numa grelha ou tabuleiro e cozinhar até apresentar extremidades escuras e estar bem cozinhado.",
          "Deixar a carne repousar brevemente e servir com limão, cebola, coentros e chutney."
        ]
      },
      "variants": [
        "Frango tandoori: versão clássica de restaurante com frango.",
        "Paneer tikka: paneer e legumes cozinhados com marinada semelhante e calor intenso.",
        "Fish tikka: peixe mais firme marinado durante menos tempo e cozinhado rapidamente.",
        "Legumes tandoori: couve-flor, cogumelos ou pimentos adequam-se bem à técnica."
      ],
      "serving": [
        "Servir com naan ou arroz, cebola crua, limão e chutney verde.",
        "O tandoori pode ser prato principal ou parte de uma seleção de pratos."
      ],
      "commonMistakes": [
        "Calor insuficiente, fazendo com que os ingredientes cozam na marinada em vez de tostarem.",
        "Demasiada marinada húmida na superfície.",
        "Usar carne magra e cozinhá-la demasiado tempo."
      ]
    },
    "es": {
      "overview": "Tandoori describe principalmente una técnica. Los ingredientes suelen marinarse con yogur, acidez y especias antes de exponerse al intenso calor de un tandoor, lo que produce una cocción rápida, bordes tostados y un interior jugoso.",
      "history": "Los hornos tandoor tienen una larga tradición en Asia meridional y central. El pollo tandoori se asocia especialmente con los restaurantes del norte de la India y el Punyab y adquirió protagonismo en la cultura culinaria india moderna durante el siglo XX.",
      "flavor": "El yogur ácido, las especias aromáticas, el humo y los bordes tostados aportan un sabor intenso, no necesariamente muy picante. El limón, la cebolla y el chutney ofrecen un contraste fresco.",
      "technique": "El marinado necesita tiempo para actuar, pero la superficie no debe estar húmeda al exponerse al calor fuerte. En casa, un horno muy caliente, una parrilla o el gratinador funcionan mejor si los ingredientes están separados y se doran rápidamente.",
      "essentials": [
        "Yogur para vehicular las especias y ayudar a ablandar.",
        "Jengibre, ajo y especias como comino, cilantro y garam masala.",
        "Acidez de limón o lima.",
        "Calor fuerte y directo para tostar los bordes sin resecar el interior."
      ],
      "recipe": {
        "label": "Pollo casero inspirado en el tandoori",
        "yield": "4 raciones",
        "time": "45 min + marinado",
        "ingredients": [
          "700 g de muslos de pollo deshuesados",
          "150 g de yogur natural",
          "2 cucharadas de zumo de limón",
          "3 dientes de ajo rallados",
          "20 g de jengibre rallado",
          "1 cucharadita de comino",
          "1 cucharadita de cilantro molido",
          "1 cucharadita de garam masala",
          "1 cucharadita de pimentón o chile de Cachemira",
          "sal",
          "1 cucharada de aceite neutro"
        ],
        "steps": [
          "Mezclar yogur, limón, jengibre, ajo, especias y sal.",
          "Cubrir el pollo con el marinado y dejar reposar al menos 2 horas, preferiblemente toda la noche.",
          "Calentar el horno al máximo, idealmente con el gratinador o una piedra de hornear o placa de acero caliente.",
          "Separar las piezas de pollo en una rejilla o bandeja y cocinar hasta que tengan bordes oscuros y estén bien hechas.",
          "Dejar reposar brevemente y servir con limón, cebolla, cilantro y chutney."
        ]
      },
      "variants": [
        "Pollo tandoori: versión clásica de restaurante con pollo.",
        "Paneer tikka: paneer y verduras con un marinado similar y calor intenso.",
        "Fish tikka: pescado firme marinado durante menos tiempo y cocinado rápidamente.",
        "Verduras tandoori: coliflor, setas o pimientos se adaptan bien a la técnica."
      ],
      "serving": [
        "Servir con naan o arroz, cebolla cruda, limón y chutney verde.",
        "El tandoori puede ser un plato principal o formar parte de una selección de platos."
      ],
      "commonMistakes": [
        "Calor insuficiente, que hace que los ingredientes se cuezan en el marinado en lugar de asarse.",
        "Demasiado marinado húmedo en la superficie.",
        "Utilizar carne magra y cocinarla demasiado tiempo."
      ]
    },
    "de": {
      "overview": "Tandoori bezeichnet in erster Linie eine Technik. Zutaten werden häufig mit Joghurt, Säure und Gewürzen mariniert und anschließend der intensiven Hitze eines Tandoors ausgesetzt. So entstehen kurze Garzeiten, geröstete Ränder und ein saftiges Inneres.",
      "history": "Tandoor-Öfen haben in Süd- und Zentralasien eine lange Tradition. Tandoori-Hähnchen wird besonders mit der nordindischen und punjabischen Restaurantküche verbunden und wurde im 20. Jahrhundert zu einem wichtigen Bestandteil der modernen indischen Esskultur.",
      "flavor": "Säuerlicher Joghurt, aromatische Gewürze, Rauch und geröstete Ränder ergeben einen intensiven, aber nicht unbedingt sehr scharfen Geschmack. Zitrone, Zwiebel und Chutney bieten einen frischen Kontrast.",
      "technique": "Die Marinade muss Zeit zum Einwirken haben, doch die Oberfläche sollte bei starker Hitze nicht nass sein. Zu Hause funktionieren ein sehr heißer Ofen, Grill oder die Grillfunktion am besten, wenn die Zutaten mit Abstand liegen und schnell bräunen.",
      "essentials": [
        "Joghurt als Träger der Gewürze und zum Zartmachen.",
        "Ingwer, Knoblauch und Gewürze wie Kreuzkümmel, Koriander und Garam Masala.",
        "Säure aus Zitrone oder Limette.",
        "Starke direkte Hitze, um die Ränder zu rösten, ohne das Innere auszutrocknen."
      ],
      "recipe": {
        "label": "Hausgemachtes Tandoori-inspiriertes Hähnchen",
        "yield": "4 Portionen",
        "time": "45 Min. + Marinierzeit",
        "ingredients": [
          "700 g entbeinte Hähnchenschenkel",
          "150 g Naturjoghurt",
          "2 EL Zitronensaft",
          "3 Knoblauchzehen, gerieben",
          "20 g Ingwer, gerieben",
          "1 TL Kreuzkümmel",
          "1 TL gemahlener Koriander",
          "1 TL Garam Masala",
          "1 TL Paprikapulver oder Kashmir-Chili",
          "Salz",
          "1 EL neutrales Öl"
        ],
        "steps": [
          "Joghurt, Zitrone, Ingwer, Knoblauch, Gewürze und Salz vermischen.",
          "Hähnchen mit der Marinade überziehen und mindestens 2 Stunden, vorzugsweise über Nacht, ziehen lassen.",
          "Ofen auf höchste Temperatur vorheizen, idealerweise mit Grillfunktion oder heißem Backstein beziehungsweise Backstahl.",
          "Hähnchen mit Abstand auf einem Rost oder Blech verteilen und garen, bis es dunkle Ränder hat und durchgegart ist.",
          "Fleisch kurz ruhen lassen und mit Zitrone, Zwiebel, Koriander und Chutney servieren."
        ]
      },
      "variants": [
        "Tandoori-Hähnchen: klassische Restaurantvariante mit Hähnchen.",
        "Paneer Tikka: Paneer und Gemüse mit ähnlicher Marinade und starker Hitze gegart.",
        "Fish Tikka: fester Fisch, kürzer mariniert und schnell gegart.",
        "Tandoori-Gemüse: Blumenkohl, Pilze oder Paprika eignen sich gut für die Technik."
      ],
      "serving": [
        "Mit Naan oder Reis, roher Zwiebel, Zitrone und grünem Chutney servieren.",
        "Tandoori kann ein Hauptgericht oder Teil einer größeren Auswahl an Speisen sein."
      ],
      "commonMistakes": [
        "Zu geringe Hitze, sodass die Zutaten in der Marinade köcheln statt rösten.",
        "Zu viel feuchte Marinade auf der Oberfläche.",
        "Mageres Fleisch verwenden und zu lange garen."
      ]
    }
  },
  "chana-masala": {
    "fr": {
      "overview": "Le chana masala montre toute la profondeur de saveur que peut offrir une simple légumineuse. Les pois chiches mijotent dans un masala concentré d’oignons, de tomates et d’épices jusqu’à ce que la sauce les enrobe, puis le plat est souvent relevé d’acidité et d’herbes fraîches.",
      "history": "Ce plat existe sous de nombreuses formes dans le nord de l’Inde et au Pakistan et se rapproche de plats comme le chole. Le mélange d’épices et la consistance, plus sèche ou plus en sauce, varient selon les régions, les foyers et les occasions.",
      "flavor": "Chaleureusement épicé, terreux et acidulé, avec la douceur des oignons longuement revenus et des tomates. L’amchur ou le citron peuvent apporter la fraîcheur finale caractéristique.",
      "technique": "Cuire le masala suffisamment longtemps pour faire disparaître le goût cru des oignons et des tomates. Écraser quelques pois chiches contre la paroi de la casserole pour lier la sauce sans beaucoup de matière grasse supplémentaire.",
      "essentials": [
        "Pois chiches cuits avec un peu de liquide de cuisson.",
        "Oignon, tomate, gingembre et ail pour une base de masala concentrée.",
        "Cumin, coriandre, garam masala et piment.",
        "Acidité apportée par l’amchur, le citron ou le tamarin selon le style."
      ],
      "recipe": {
        "label": "Chana masala",
        "yield": "4 portions",
        "time": "env. 45 min",
        "ingredients": [
          "2 boîtes de pois chiches, rincés",
          "2 oignons finement hachés",
          "3 tomates ou 1 boîte de tomates concassées",
          "3 gousses d’ail",
          "20 g de gingembre",
          "1 c. à café de graines de cumin",
          "2 c. à café de coriandre moulue",
          "1 c. à café de garam masala",
          "piment et curcuma selon le goût",
          "1 c. à café d’amchur ou de jus de citron",
          "coriandre"
        ],
        "steps": [
          "Faire revenir le cumin dans l’huile jusqu’à ce qu’il soit parfumé, ajouter les oignons et les faire bien dorer.",
          "Ajouter le gingembre, l’ail et les épices sèches, puis faire revenir brièvement.",
          "Ajouter les tomates et réduire le masala jusqu’à ce qu’il soit épais et brillant.",
          "Ajouter les pois chiches et un peu d’eau, laisser mijoter 15–20 minutes et écraser quelques pois chiches pour lier la sauce.",
          "Terminer avec le garam masala, une touche d’acidité et de la coriandre fraîche."
        ]
      },
      "variants": [
        "Chole dans différents styles du Pendjab.",
        "Chana plus sec, servi en en-cas ou en garniture.",
        "Versions plus foncées avec du thé, de l’amla ou d’autres ingrédients donnant une couleur et une saveur profondes."
      ],
      "serving": [
        "Servir avec du riz, du roti, du naan ou du bhatura selon le style.",
        "Oignon cru, citron et herbes apportent un contraste frais."
      ],
      "commonMistakes": [
        "Arrêter la cuisson du masala avant que les oignons et les tomates soient suffisamment réduits.",
        "Trop d’eau, transformant le plat en soupe de pois chiches liquide.",
        "Oublier l’acidité et obtenir un profil d’épices plat et lourd."
      ]
    },
    "pt": {
      "overview": "O chana masala mostra a profundidade de sabor que se pode obter a partir de uma leguminosa simples. O grão-de-bico é cozinhado em lume brando num masala concentrado de cebola, tomate e especiarias até o molho o envolver, e o prato é frequentemente finalizado com acidez e ervas frescas.",
      "history": "O prato existe em muitas formas no norte da Índia e no Paquistão e aproxima-se de pratos como o chole. A mistura de especiarias e a consistência, mais seca ou com mais molho, variam entre regiões, famílias e ocasiões.",
      "flavor": "Com especiarias quentes, terroso e ácido, com doçura da cebola longamente refogada e do tomate. O amchur ou o limão podem dar a frescura final característica.",
      "technique": "Cozinhar o masala durante tempo suficiente para desaparecerem os sabores crus da cebola e do tomate. Esmagar algum grão-de-bico contra a parede do tacho para ligar o molho sem muita gordura adicional.",
      "essentials": [
        "Grão-de-bico cozido com um pouco do líquido da cozedura.",
        "Cebola, tomate, gengibre e alho para uma base concentrada de masala.",
        "Cominhos, coentros, garam masala e malagueta.",
        "Acidez de amchur, limão ou tamarindo, consoante o estilo."
      ],
      "recipe": {
        "label": "Chana masala",
        "yield": "4 porções",
        "time": "cerca de 45 min",
        "ingredients": [
          "2 latas de grão-de-bico, lavado",
          "2 cebolas finamente picadas",
          "3 tomates ou 1 lata de tomate picado",
          "3 dentes de alho",
          "20 g de gengibre",
          "1 colher de chá de sementes de cominhos",
          "2 colheres de chá de coentros em pó",
          "1 colher de chá de garam masala",
          "malagueta e curcuma a gosto",
          "1 colher de chá de amchur ou sumo de limão",
          "coentros"
        ],
        "steps": [
          "Fritar os cominhos em óleo até libertarem o aroma, juntar a cebola e deixar alourar bem.",
          "Juntar gengibre, alho e especiarias secas e saltear brevemente.",
          "Juntar o tomate e reduzir o masala até ficar espesso e brilhante.",
          "Juntar o grão-de-bico e um pouco de água, cozinhar em lume brando durante 15–20 minutos e esmagar alguns grãos para ligar o molho.",
          "Finalizar com garam masala, acidez e coentros frescos."
        ]
      },
      "variants": [
        "Chole em vários estilos do Panjabe.",
        "Chana mais seco servido como petisco ou recheio.",
        "Versões mais escuras com chá, amla ou outros ingredientes que conferem cor e sabor intensos."
      ],
      "serving": [
        "Servir com arroz, roti, naan ou bhatura, consoante o estilo.",
        "Cebola crua, limão e ervas dão um contraste fresco."
      ],
      "commonMistakes": [
        "Interromper a cozedura do masala antes de a cebola e o tomate reduzirem suficientemente.",
        "Demasiada água, transformando o prato numa sopa rala de grão-de-bico.",
        "Esquecer a acidez e obter um perfil de especiarias pesado e sem vivacidade."
      ]
    },
    "es": {
      "overview": "El chana masala muestra la profundidad de sabor que se puede conseguir con una legumbre sencilla. Los garbanzos se cuecen a fuego lento en un masala concentrado de cebolla, tomate y especias hasta que la salsa los recubre; el plato suele terminarse con acidez y hierbas frescas.",
      "history": "El plato existe en muchas formas en el norte de la India y Pakistán y se aproxima a platos como el chole. La mezcla de especias y la consistencia, más seca o con más salsa, varían según las regiones, los hogares y las ocasiones.",
      "flavor": "Con especias cálidas, terroso y ácido, con el dulzor de la cebolla cocinada lentamente y el tomate. El amchur o el limón pueden aportar el toque fresco característico.",
      "technique": "Cocinar el masala el tiempo suficiente para que desaparezcan los sabores crudos de la cebolla y el tomate. Aplastar algunos garbanzos contra la pared de la cazuela para ligar la salsa sin mucha grasa adicional.",
      "essentials": [
        "Garbanzos cocidos con un poco de líquido de cocción.",
        "Cebolla, tomate, jengibre y ajo para una base concentrada de masala.",
        "Comino, cilantro, garam masala y chile.",
        "Acidez de amchur, limón o tamarindo, según el estilo."
      ],
      "recipe": {
        "label": "Chana masala",
        "yield": "4 raciones",
        "time": "aprox. 45 min",
        "ingredients": [
          "2 latas de garbanzos, enjuagados",
          "2 cebollas finamente picadas",
          "3 tomates o 1 lata de tomate troceado",
          "3 dientes de ajo",
          "20 g de jengibre",
          "1 cucharadita de semillas de comino",
          "2 cucharaditas de cilantro molido",
          "1 cucharadita de garam masala",
          "chile y cúrcuma al gusto",
          "1 cucharadita de amchur o zumo de limón",
          "cilantro"
        ],
        "steps": [
          "Freír el comino en aceite hasta que desprenda su aroma, añadir la cebolla y dorarla bien.",
          "Añadir jengibre, ajo y especias secas y sofreír brevemente.",
          "Añadir el tomate y reducir el masala hasta que esté espeso y brillante.",
          "Añadir los garbanzos y un poco de agua, cocer a fuego lento durante 15–20 minutos y aplastar algunos garbanzos para ligar la salsa.",
          "Terminar con garam masala, un toque ácido y cilantro fresco."
        ]
      },
      "variants": [
        "Chole en distintos estilos del Punyab.",
        "Chana más seco servido como aperitivo o relleno.",
        "Versiones más oscuras con té, amla u otros ingredientes que aportan color y sabor intensos."
      ],
      "serving": [
        "Servir con arroz, roti, naan o bhatura según el estilo.",
        "La cebolla cruda, el limón y las hierbas aportan un contraste fresco."
      ],
      "commonMistakes": [
        "Interrumpir la cocción del masala antes de que la cebolla y el tomate se hayan reducido suficientemente.",
        "Demasiada agua, convirtiendo el plato en una sopa aguada de garbanzos.",
        "Olvidar la acidez y obtener un perfil de especias pesado y sin viveza."
      ]
    },
    "de": {
      "overview": "Chana Masala zeigt, wie viel Geschmackstiefe sich aus einer einfachen Hülsenfrucht entwickeln lässt. Kichererbsen köcheln in einem konzentrierten Masala aus Zwiebeln, Tomaten und Gewürzen, bis die Sauce sie umhüllt. Oft wird das Gericht mit Säure und frischen Kräutern vollendet.",
      "history": "Das Gericht existiert in vielen Formen in Nordindien und Pakistan und überschneidet sich mit Gerichten wie Chole. Gewürzmischung und Konsistenz, trockener oder sauciger, variieren je nach Region, Haushalt und Anlass.",
      "flavor": "Warm gewürzt, erdig und säuerlich, mit Süße von lange gebratenen Zwiebeln und Tomaten. Amchur oder Zitrone können die charakteristische frische Abschlussnote liefern.",
      "technique": "Das Masala lange genug garen, damit der rohe Geschmack von Zwiebeln und Tomaten verschwindet. Einige Kichererbsen am Topfrand zerdrücken, um die Sauce ohne viel zusätzliches Fett zu binden.",
      "essentials": [
        "Gekochte Kichererbsen mit etwas Kochflüssigkeit.",
        "Zwiebeln, Tomaten, Ingwer und Knoblauch für eine konzentrierte Masala-Basis.",
        "Kreuzkümmel, Koriander, Garam Masala und Chili.",
        "Säure aus Amchur, Zitrone oder Tamarinde je nach Stil."
      ],
      "recipe": {
        "label": "Chana Masala",
        "yield": "4 Portionen",
        "time": "ca. 45 Min.",
        "ingredients": [
          "2 Dosen Kichererbsen, abgespült",
          "2 Zwiebeln, fein gehackt",
          "3 Tomaten oder 1 Dose gehackte Tomaten",
          "3 Knoblauchzehen",
          "20 g Ingwer",
          "1 TL Kreuzkümmelsamen",
          "2 TL gemahlener Koriander",
          "1 TL Garam Masala",
          "Chili und Kurkuma nach Geschmack",
          "1 TL Amchur oder Zitronensaft",
          "Koriander"
        ],
        "steps": [
          "Kreuzkümmel in Öl anrösten, bis er duftet, Zwiebeln zugeben und kräftig goldbraun braten.",
          "Ingwer, Knoblauch und trockene Gewürze zugeben und kurz anbraten.",
          "Tomaten zugeben und das Masala einkochen, bis es dick ist und glänzt.",
          "Kichererbsen und etwas Wasser zugeben, 15–20 Minuten köcheln lassen und einige Kichererbsen zerdrücken, um die Sauce zu binden.",
          "Mit Garam Masala, Säure und frischem Koriander vollenden."
        ]
      },
      "variants": [
        "Chole in verschiedenen Punjabi-Stilen.",
        "Trockeneres Chana als Snack oder Füllung.",
        "Dunklere Varianten mit Tee, Amla oder anderen Zutaten für intensive Farbe und Geschmack."
      ],
      "serving": [
        "Je nach Stil mit Reis, Roti, Naan oder Bhatura servieren.",
        "Rohe Zwiebeln, Zitrone und Kräuter bieten einen frischen Kontrast."
      ],
      "commonMistakes": [
        "Das Masala zu früh vom Herd nehmen, bevor Zwiebeln und Tomaten ausreichend eingekocht sind.",
        "Zu viel Wasser, sodass eine dünne Kichererbsensuppe entsteht.",
        "Säure vergessen und dadurch ein flaches, schweres Gewürzprofil erhalten."
      ]
    }
  },
  "dosa": {
    "fr": {
      "overview": "Le dosa tire son caractère de la fermentation : le riz et l’urad dal sont broyés en une pâte lisse qui développe de l’acidité, des arômes et la capacité de devenir à la fois croustillante et légère. Il peut être servi nature ou garni, notamment de pommes de terre épicées dans le masala dosa.",
      "history": "Le dosa a une longue tradition dans le sud de l’Inde et existe sous de nombreuses formes régionales. Les cartes des restaurants modernes vont du paper dosa très fin aux versions plus épaisses, plus souples ou à base d’autres céréales.",
      "flavor": "Légèrement acidulé, aux notes de noisette et de grillé, avec un croustillant marqué équilibré par le sambar et les chutneys crémeux.",
      "technique": "La fermentation exige suffisamment de temps et la poêle doit être chaude sans l’être au point que la pâte prenne avant de pouvoir être étalée finement. Ajouter la matière grasse sur les bords après avoir étalé le dosa.",
      "essentials": [
        "Riz et urad dal trempés séparément.",
        "Fermentation pour l’acidité, la légèreté et les propriétés de cuisson.",
        "Poêle plate bien chaude ou tawa.",
        "Sambar, chutney de coco et garniture facultative de pommes de terre comme accompagnements classiques."
      ],
      "recipe": {
        "label": "Masala dosa maison",
        "yield": "8–10 dosas",
        "time": "env. 45 min + trempage et fermentation",
        "ingredients": [
          "300 g de riz",
          "100 g d’urad dal",
          "1/2 c. à café de graines de fenugrec, facultatif",
          "sel",
          "huile neutre ou ghee",
          "500 g de pommes de terre cuites",
          "1 oignon",
          "1 c. à café de graines de moutarde",
          "curcuma et piment",
          "feuilles de curry, facultatives"
        ],
        "steps": [
          "Faire tremper séparément le riz et l’urad dal pendant au moins quatre heures, puis les broyer avec de l’eau en une pâte lisse.",
          "Mélanger et laisser fermenter dans un endroit chaud jusqu’à ce que la pâte soit nettement aérée et légèrement acidulée.",
          "Faire revenir l’oignon, les graines de moutarde et les épices, puis incorporer les pommes de terre grossièrement écrasées pour obtenir une garniture sèche.",
          "Verser la pâte sur une poêle chaude et l’étaler rapidement en cercles fins avant d’ajouter un peu d’huile sur les bords.",
          "Lorsque le dosa est croustillant et se détache de la poêle, ajouter la garniture de pommes de terre, plier et servir aussitôt."
        ]
      },
      "variants": [
        "Dosa nature sans garniture.",
        "Masala dosa aux pommes de terre épicées.",
        "Paper dosa : très grand et très fin.",
        "Le neer dosa et d’autres variantes régionales utilisent des pâtes et des techniques différentes."
      ],
      "serving": [
        "Servir directement à la sortie de la poêle, tant que la surface reste croustillante.",
        "Le sambar et le chutney apportent humidité, acidité et épices au dosa sec et croustillant."
      ],
      "commonMistakes": [
        "Fermentation insuffisante, donnant une saveur fade et une mauvaise texture.",
        "Pâte trop épaisse pour être étalée finement.",
        "Empiler les dosas cuits, que la vapeur ramollit."
      ]
    },
    "pt": {
      "overview": "O dosa ganha o seu caráter através da fermentação: o arroz e o urad dal são triturados numa massa lisa que desenvolve acidez, aroma e a capacidade de ficar simultaneamente estaladiça e leve. Pode ser servido simples ou recheado, sobretudo com batata condimentada no masala dosa.",
      "history": "O dosa tem uma longa tradição no sul da Índia e existe em muitas formas regionais. As ementas modernas variam entre o paper dosa fino como papel e versões mais espessas, macias ou à base de outros cereais.",
      "flavor": "Ligeiramente ácido, com notas de frutos secos e tostado, e textura bem estaladiça equilibrada pelo sambar húmido e pelos chutneys cremosos.",
      "technique": "A fermentação exige tempo suficiente e a frigideira deve estar quente, mas não tanto que a massa solidifique antes de poder ser espalhada finamente. Juntar gordura nas bordas depois de espalhar o dosa.",
      "essentials": [
        "Arroz e urad dal demolhados separadamente.",
        "Fermentação para acidez, leveza e propriedades de cozedura.",
        "Frigideira plana bem aquecida ou tawa.",
        "Sambar, chutney de coco e recheio opcional de batata como acompanhamentos clássicos."
      ],
      "recipe": {
        "label": "Masala dosa caseiro",
        "yield": "8–10 dosas",
        "time": "cerca de 45 min + demolha e fermentação",
        "ingredients": [
          "300 g de arroz",
          "100 g de urad dal",
          "1/2 colher de chá de sementes de feno-grego, opcional",
          "sal",
          "óleo neutro ou ghee",
          "500 g de batatas cozidas",
          "1 cebola",
          "1 colher de chá de sementes de mostarda",
          "curcuma e malagueta",
          "folhas de caril, opcionais"
        ],
        "steps": [
          "Demolhar separadamente o arroz e o urad dal durante pelo menos quatro horas e triturar com água até obter uma massa lisa.",
          "Misturar e fermentar a massa num local quente até ficar claramente arejada e ligeiramente ácida.",
          "Fritar cebola, sementes de mostarda e especiarias e envolver as batatas grosseiramente esmagadas para obter um recheio seco.",
          "Verter a massa numa frigideira quente e espalhá-la rapidamente em círculos finos antes de juntar um pouco de óleo nas bordas.",
          "Quando o dosa estiver estaladiço e se soltar da frigideira, juntar o recheio de batata, dobrar e servir imediatamente."
        ]
      },
      "variants": [
        "Dosa simples sem recheio.",
        "Masala dosa com batata condimentada.",
        "Paper dosa: muito grande e muito fino.",
        "O neer dosa e outras versões regionais utilizam massas e técnicas diferentes."
      ],
      "serving": [
        "Servir diretamente da frigideira enquanto a superfície permanece estaladiça.",
        "O sambar e o chutney dão humidade, acidez e especiarias ao dosa seco e estaladiço."
      ],
      "commonMistakes": [
        "Fermentação insuficiente, resultando em sabor pouco desenvolvido e má textura.",
        "Massa demasiado espessa para espalhar finamente.",
        "Empilhar os dosas cozinhados, permitindo que o vapor os amoleça."
      ]
    },
    "es": {
      "overview": "El dosa obtiene su carácter de la fermentación: el arroz y el urad dal se trituran hasta formar una masa lisa que desarrolla acidez, aroma y la capacidad de quedar crujiente y ligera a la vez. Puede servirse solo o relleno, especialmente con patata especiada en el masala dosa.",
      "history": "El dosa tiene una larga tradición en el sur de la India y existe en muchas formas regionales. Las cartas de los restaurantes modernos abarcan desde el paper dosa fino como el papel hasta versiones más gruesas, blandas o elaboradas con otros cereales.",
      "flavor": "Ligeramente ácido, con notas de frutos secos y tostado y una textura claramente crujiente, equilibrada por el sambar húmedo y los chutneys cremosos.",
      "technique": "La fermentación necesita tiempo suficiente y la sartén debe estar caliente, pero no tanto que la masa cuaje antes de poder extenderla finamente. Añadir grasa alrededor de los bordes después de extender el dosa.",
      "essentials": [
        "Arroz y urad dal remojados por separado.",
        "Fermentación para aportar acidez, ligereza y propiedades de cocción.",
        "Sartén plana bien caliente o tawa.",
        "Sambar, chutney de coco y relleno opcional de patata como acompañamientos clásicos."
      ],
      "recipe": {
        "label": "Masala dosa casero",
        "yield": "8–10 dosas",
        "time": "aprox. 45 min + remojo y fermentación",
        "ingredients": [
          "300 g de arroz",
          "100 g de urad dal",
          "1/2 cucharadita de semillas de fenogreco, opcional",
          "sal",
          "aceite neutro o ghee",
          "500 g de patatas cocidas",
          "1 cebolla",
          "1 cucharadita de semillas de mostaza",
          "cúrcuma y chile",
          "hojas de curry, opcionales"
        ],
        "steps": [
          "Remojar por separado el arroz y el urad dal durante al menos cuatro horas y triturarlos con agua hasta obtener una masa lisa.",
          "Mezclar y fermentar la masa en un lugar cálido hasta que esté claramente aireada y ligeramente ácida.",
          "Freír cebolla, semillas de mostaza y especias e incorporar las patatas aplastadas de forma gruesa para obtener un relleno seco.",
          "Verter la masa en una sartén caliente y extenderla rápidamente en círculos finos antes de añadir un poco de aceite alrededor de los bordes.",
          "Cuando el dosa esté crujiente y se despegue de la sartén, añadir el relleno de patata, doblar y servir inmediatamente."
        ]
      },
      "variants": [
        "Dosa sencillo sin relleno.",
        "Masala dosa con patata especiada.",
        "Paper dosa: muy grande y muy fino.",
        "El neer dosa y otras versiones regionales utilizan masas y técnicas diferentes."
      ],
      "serving": [
        "Servir recién hecho, mientras la superficie siga crujiente.",
        "El sambar y el chutney aportan humedad, acidez y especias al dosa seco y crujiente."
      ],
      "commonMistakes": [
        "Fermentación insuficiente, que produce un sabor plano y mala textura.",
        "Masa demasiado espesa para extenderla finamente.",
        "Apilar los dosas cocinados, haciendo que el vapor los ablande."
      ]
    },
    "de": {
      "overview": "Dosa erhält seinen Charakter durch Fermentation: Reis und Urad Dal werden zu einem glatten Teig gemahlen, der Säure, Aroma und die Fähigkeit entwickelt, zugleich knusprig und leicht zu werden. Dosa kann pur oder gefüllt serviert werden, insbesondere mit gewürzten Kartoffeln als Masala Dosa.",
      "history": "Dosa hat in Südindien eine lange Tradition und existiert in zahlreichen regionalen Formen. Moderne Restaurantkarten reichen vom hauchdünnen Paper Dosa bis zu dickeren, weicheren oder auf anderen Getreidesorten basierenden Varianten.",
      "flavor": "Mild säuerlich, nussig und geröstet, mit ausgeprägt knuspriger Textur, die durch saftiges Sambar und cremige Chutneys ausgeglichen wird.",
      "technique": "Die Fermentation braucht ausreichend Zeit. Die Pfanne muss heiß sein, aber nicht so heiß, dass der Teig stockt, bevor er dünn ausgestrichen werden kann. Nach dem Ausstreichen etwas Fett an den Rändern zugeben.",
      "essentials": [
        "Reis und Urad Dal, getrennt eingeweicht.",
        "Fermentation für Säure, Leichtigkeit und Gareigenschaften.",
        "Eine flache, gut erhitzte Pfanne oder Tawa.",
        "Sambar, Kokoschutney und optionale Kartoffelfüllung als klassische Beilagen."
      ],
      "recipe": {
        "label": "Hausgemachtes Masala Dosa",
        "yield": "8–10 Dosa",
        "time": "ca. 45 Min. + Einweichen und Fermentation",
        "ingredients": [
          "300 g Reis",
          "100 g Urad Dal",
          "1/2 TL Bockshornkleesamen, optional",
          "Salz",
          "neutrales Öl oder Ghee",
          "500 g gekochte Kartoffeln",
          "1 Zwiebel",
          "1 TL Senfsamen",
          "Kurkuma und Chili",
          "Curryblätter, optional"
        ],
        "steps": [
          "Reis und Urad Dal getrennt mindestens vier Stunden einweichen und mit Wasser zu einem glatten Teig mahlen.",
          "Teig vermischen und an einem warmen Ort fermentieren lassen, bis er deutlich luftig und leicht säuerlich ist.",
          "Zwiebel, Senfsamen und Gewürze anbraten und grob zerdrückte Kartoffeln unterheben, sodass eine trockene Füllung entsteht.",
          "Teig in eine heiße Pfanne gießen und schnell in dünnen Kreisen ausstreichen, danach etwas Öl an den Rändern zugeben.",
          "Wenn das Dosa knusprig ist und sich von der Pfanne löst, Kartoffelfüllung zugeben, zusammenklappen und sofort servieren."
        ]
      },
      "variants": [
        "Dosa pur ohne Füllung.",
        "Masala Dosa mit gewürzten Kartoffeln.",
        "Paper Dosa: besonders groß und sehr dünn.",
        "Neer Dosa und andere regionale Varianten verwenden andere Teige und Techniken."
      ],
      "serving": [
        "Direkt aus der Pfanne servieren, solange die Oberfläche knusprig bleibt.",
        "Sambar und Chutney geben dem trockenen, knusprigen Dosa Feuchtigkeit, Säure und Würze."
      ],
      "commonMistakes": [
        "Zu kurze Fermentation, die zu flachem Geschmack und schlechter Textur führt.",
        "Zu dicker Teig, der sich nicht dünn ausstreichen lässt.",
        "Gegarte Dosa stapeln, sodass Dampf sie weich macht."
      ]
    }
  }
} as const satisfies Record<string, Record<InternationalReviewLocale, ArticleBody>>;
