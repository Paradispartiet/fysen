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
  }
} as const satisfies Record<string, Record<InternationalReviewLocale, ArticleBody>>;
