import type { FoodKnowledgeArticle } from "../types.ts";
import type { InternationalReviewLocale } from "../../../lib/international-review-drafts.ts";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Review only: translations of existing English articles, not selectable at runtime.
export const draftInternationalLegacyArticles2 = {
  "cacio-e-pepe": {
    "fr": {
      "overview": "Le cacio e pepe illustre parfaitement la technique des pâtes : avec peu d’ingrédients, fromage, température et eau de cuisson doivent fonctionner ensemble. La sauce est une émulsion, pas du fromage fondu posé sur les pâtes.",
      "history": "Le plat appartient à Rome et au Latium et est souvent associé à la cuisine simple des bergers et du quotidien, fondée sur des ingrédients secs de longue conservation. Les versions modernes de restaurant privilégient l’émulsion et la précision de la texture.",
      "flavor": "Le pecorino vif et salé rencontre le poivre floral et chaleureux et la douceur des pâtes de blé. Le goût doit être intense sans lourdeur.",
      "technique": "Le fromage nécessite un liquide assez chaud pour fondre, mais pas au point de faire coaguler ses protéines. Le râper finement et incorporer progressivement l’eau de cuisson permet de maîtriser la texture.",
      "essentials": [
        "Pâtes riches en amidon de surface, souvent tonnarelli ou spaghetti.",
        "Pecorino romano finement râpé.",
        "Poivre noir fraîchement moulu, légèrement grillé.",
        "Eau de cuisson amidonnée pour lier la sauce."
      ],
      "recipe": {
        "label": "Cacio e pepe",
        "yield": "4 portions",
        "time": "env. 25 min",
        "ingredients": [
          "400 g de spaghetti ou de tonnarelli",
          "150 g de pecorino romano finement râpé",
          "2 c. à café de poivre noir grossièrement concassé",
          "sel",
          "beaucoup d’eau de cuisson des pâtes"
        ],
        "steps": [
          "Griller brièvement le poivre dans une grande poêle jusqu’à ce qu’il soit parfumé.",
          "Cuire les pâtes dans une eau modérément salée et réserver plusieurs décilitres d’eau de cuisson.",
          "Mélanger le pecorino avec de l’eau de cuisson légèrement refroidie pour former une crème épaisse et lisse.",
          "Mélanger les pâtes presque cuites avec le poivre et un peu d’eau de cuisson dans la poêle, puis retirer du feu.",
          "Incorporer progressivement la crème de fromage et ajuster avec l’eau de cuisson jusqu’à ce que la sauce soit brillante et enrobe les pâtes."
        ]
      },
      "variants": [
        "Les tonnarelli apportent davantage de mâche et d’amidon.",
        "Les spaghetti constituent une variante courante et accessible.",
        "Certains cuisiniers utilisent différentes moutures de poivre pour plus d’arôme."
      ],
      "serving": [
        "Servir immédiatement : la sauce épaissit rapidement en refroidissant.",
        "Le poivre ajouté en finition doit être parfumé sans dominer le fromage."
      ],
      "commonMistakes": [
        "Ajouter le pecorino dans une poêle brûlante et obtenir des grumeaux de fromage.",
        "Trop peu d’eau de cuisson pour conserver une émulsion fluide.",
        "Trop saler l’eau de cuisson alors que le fromage est très salé."
      ]
    },
    "pt": {
      "overview": "O cacio e pepe é uma das demonstrações mais claras da técnica da massa: com poucos ingredientes, queijo, temperatura e água da cozedura têm de funcionar em perfeita harmonia. O molho é uma emulsão, não queijo derretido colocado sobre a massa.",
      "history": "O prato pertence a Roma e ao Lácio e é frequentemente associado à alimentação simples dos pastores e do quotidiano, baseada em ingredientes secos e duradouros. As versões modernas de restaurante valorizam a emulsão e a precisão da textura.",
      "flavor": "O pecorino intenso e salgado encontra a pimenta floral e quente e a doçura da massa de trigo. Deve ser intenso sem se tornar pesado.",
      "technique": "O queijo precisa de líquido suficientemente quente para derreter, mas não tanto que as proteínas formem grumos. Ralar finamente o queijo e incorporar gradualmente a água da cozedura permite controlar a textura.",
      "essentials": [
        "Massa com amido suficiente à superfície, frequentemente tonnarelli ou esparguete.",
        "Pecorino romano finamente ralado.",
        "Pimenta-preta moída na altura, ligeiramente tostada.",
        "Água da cozedura rica em amido para ligar o molho."
      ],
      "recipe": {
        "label": "Cacio e pepe",
        "yield": "4 porções",
        "time": "cerca de 25 min",
        "ingredients": [
          "400 g de esparguete ou tonnarelli",
          "150 g de pecorino romano finamente ralado",
          "2 colheres de chá de pimenta-preta grosseiramente esmagada",
          "sal",
          "bastante água da cozedura da massa"
        ],
        "steps": [
          "Tostar brevemente a pimenta numa frigideira grande até libertar o aroma.",
          "Cozer a massa em água moderadamente salgada e reservar vários decilitros da água da cozedura.",
          "Misturar o pecorino com água da cozedura ligeiramente arrefecida até formar um creme espesso e liso.",
          "Envolver a massa quase cozida com a pimenta e um pouco de água da cozedura na frigideira e retirar do lume.",
          "Incorporar gradualmente o creme de queijo e ajustar com água da cozedura até o molho ficar brilhante e envolver a massa."
        ]
      },
      "variants": [
        "O tonnarelli oferece mais textura e amido.",
        "O esparguete é uma variante comum e acessível.",
        "Alguns cozinheiros utilizam diferentes granulometrias de pimenta para obter mais aroma."
      ],
      "serving": [
        "Servir imediatamente; o molho engrossa rapidamente ao arrefecer.",
        "A pimenta adicional deve ser aromática, sem dominar o queijo."
      ],
      "commonMistakes": [
        "Juntar pecorino a uma frigideira demasiado quente e formar grumos.",
        "Usar pouca água da cozedura para manter a emulsão fluida.",
        "Salgar demasiado a água da cozedura quando o queijo já é muito salgado."
      ]
    },
    "es": {
      "overview": "El cacio e pepe es una de las demostraciones más claras de la técnica de la pasta: con pocos ingredientes, queso, temperatura y agua de cocción deben funcionar perfectamente juntos. La salsa es una emulsión, no queso fundido sobre la pasta.",
      "history": "El plato pertenece a Roma y el Lacio y suele vincularse con la alimentación sencilla de pastores y del día a día, basada en ingredientes secos y duraderos. Las versiones modernas de restaurante destacan la emulsión y la precisión de la textura.",
      "flavor": "El pecorino intenso y salado se combina con la pimienta floral y cálida y el dulzor de la pasta de trigo. Debe ser intenso sin resultar pesado.",
      "technique": "El queso necesita un líquido suficientemente caliente para fundirse, pero no tanto que las proteínas formen grumos. Rallar el queso fino e incorporar gradualmente el agua de cocción permite controlar la textura.",
      "essentials": [
        "Pasta con suficiente almidón superficial, a menudo tonnarelli o espaguetis.",
        "Pecorino romano finamente rallado.",
        "Pimienta negra recién molida, ligeramente tostada.",
        "Agua de cocción rica en almidón para ligar la salsa."
      ],
      "recipe": {
        "label": "Cacio e pepe",
        "yield": "4 raciones",
        "time": "aprox. 25 min",
        "ingredients": [
          "400 g de espaguetis o tonnarelli",
          "150 g de pecorino romano finamente rallado",
          "2 cucharaditas de pimienta negra machacada gruesa",
          "sal",
          "abundante agua de cocción de la pasta"
        ],
        "steps": [
          "Tostar brevemente la pimienta en una sartén grande hasta que desprenda su aroma.",
          "Cocer la pasta en agua moderadamente salada y reservar varios decilitros de agua de cocción.",
          "Mezclar el pecorino con agua de cocción ligeramente enfriada hasta formar una crema espesa y lisa.",
          "Mezclar la pasta casi cocida con la pimienta y un poco de agua de cocción en la sartén y retirar del fuego.",
          "Incorporar gradualmente la crema de queso y ajustar con agua de cocción hasta que la salsa brille y recubra la pasta."
        ]
      },
      "variants": [
        "Los tonnarelli aportan más textura y almidón.",
        "Los espaguetis son una variante habitual y accesible.",
        "Algunos cocineros emplean distintos grosores de molienda de pimienta para obtener más aroma."
      ],
      "serving": [
        "Servir inmediatamente; la salsa espesa rápidamente al enfriarse.",
        "La pimienta adicional debe ser aromática sin dominar el queso."
      ],
      "commonMistakes": [
        "Añadir el pecorino a una sartén demasiado caliente y obtener grumos de queso.",
        "Usar poca agua de cocción para mantener fluida la emulsión.",
        "Salar demasiado el agua de cocción cuando el queso ya es muy salado."
      ]
    },
    "de": {
      "overview": "Cacio e Pepe zeigt besonders deutlich, worauf es bei der Pastatechnik ankommt: Bei wenigen Zutaten müssen Käse, Temperatur und Nudelwasser perfekt zusammenspielen. Die Sauce ist eine Emulsion und nicht bloß geschmolzener Käse auf Nudeln.",
      "history": "Das Gericht gehört zu Rom und Latium und wird oft mit einfacher Hirten- und Alltagskost aus trockenen, haltbaren Zutaten verbunden. Moderne Restaurantvarianten legen Wert auf Emulsion und präzise Konsistenz.",
      "flavor": "Kräftiger, salziger Pecorino trifft auf blumigen, wärmenden Pfeffer und die Süße der Weizenpasta. Der Geschmack soll intensiv sein, ohne schwer zu wirken.",
      "technique": "Der Käse benötigt ausreichend warme Flüssigkeit zum Schmelzen, aber keine so hohe Temperatur, dass die Proteine verklumpen. Fein geriebener Käse und schrittweise Zugabe von Nudelwasser ermöglichen Kontrolle.",
      "essentials": [
        "Pasta mit ausreichend Oberflächenstärke, oft Tonnarelli oder Spaghetti.",
        "Fein geriebener Pecorino Romano.",
        "Frisch gemahlener, leicht gerösteter schwarzer Pfeffer.",
        "Stärkehaltiges Nudelwasser zum Binden der Sauce."
      ],
      "recipe": {
        "label": "Cacio e Pepe",
        "yield": "4 Portionen",
        "time": "ca. 25 Min.",
        "ingredients": [
          "400 g Spaghetti oder Tonnarelli",
          "150 g fein geriebener Pecorino Romano",
          "2 TL grob zerstoßener schwarzer Pfeffer",
          "Salz",
          "reichlich Nudelwasser"
        ],
        "steps": [
          "Pfeffer in einer großen Pfanne kurz rösten, bis er duftet.",
          "Pasta in mäßig gesalzenem Wasser kochen und mehrere Deziliter Nudelwasser aufbewahren.",
          "Pecorino mit leicht abgekühltem Nudelwasser zu einer dicken, glatten Creme verrühren.",
          "Fast gare Pasta mit Pfeffer und etwas Nudelwasser in der Pfanne schwenken und vom Herd nehmen.",
          "Käsecreme schrittweise einarbeiten und mit Nudelwasser abstimmen, bis die Sauce glänzt und die Pasta umhüllt."
        ]
      },
      "variants": [
        "Tonnarelli bieten zusätzlichen Biss und Stärke.",
        "Spaghetti sind eine gängige und leicht verfügbare Variante.",
        "Manche Köche verwenden unterschiedlich grob gemahlenen Pfeffer für mehr Aroma."
      ],
      "serving": [
        "Sofort servieren; die Sauce dickt beim Abkühlen schnell ein.",
        "Zusätzlicher Pfeffer soll duften, den Käse aber nicht überdecken."
      ],
      "commonMistakes": [
        "Pecorino in eine glühend heiße Pfanne geben, sodass Käseklumpen entstehen.",
        "Zu wenig Nudelwasser verwenden, um die Emulsion flüssig zu halten.",
        "Das Kochwasser bei bereits sehr salzigem Käse zu stark salzen."
      ]
    }
  },
  "pizza-margherita": {
    "fr": {
      "overview": "La Margherita paraît simple, mais révèle la qualité de chaque élément. La pâte doit être élastique, avec un bord aéré et un centre fin et souple ; la tomate fraîche et le fromage fondu sans détremper la base.",
      "history": "La pizza a de fortes racines historiques à Naples, tandis que l’histoire du nom Margherita et de la visite de la reine existe en plusieurs versions. L’association tomate, mozzarella et basilic est devenue un symbole mondial de la pizza napolitaine.",
      "flavor": "Tomate acidulée, mozzarella lactée, basilic frais et pâte grillée. Le goût doit être direct et guidé par les ingrédients.",
      "technique": "Une fermentation suffisante développe les arômes et l’élasticité. Façonner la pâte à la main pour préserver le gaz dans le bord et cuire aussi chaud et rapidement que le permet le four domestique.",
      "essentials": [
        "Bonne pâte de blé à fermentation contrôlée.",
        "Tomates concassées au goût net et peu liquides.",
        "Mozzarella égouttée avant utilisation.",
        "Basilic, huile d’olive et température de cuisson élevée."
      ],
      "recipe": {
        "label": "Margherita sur pierre ou plaque d’acier à pizza domestique",
        "yield": "4 pizzas",
        "time": "env. 45 min + 8–24 h de fermentation",
        "ingredients": [
          "600 g de farine à pizza ou de farine de blé riche en gluten",
          "390 g d’eau",
          "15 g de sel",
          "2 g de levure boulangère sèche",
          "1 boîte de bonnes tomates entières",
          "400 g de mozzarella",
          "basilic",
          "huile d’olive vierge extra"
        ],
        "steps": [
          "Mélanger farine, eau, levure et sel pour obtenir une pâte souple et la faire fermenter au frais ou à température ambiante selon le programme.",
          "Diviser en quatre pâtons et les laisser revenir à température jusqu’à ce qu’ils soient souples et aérés.",
          "Préchauffer une plaque d’acier ou une pierre à pizza à la température maximale du four pendant au moins 45 minutes.",
          "Façonner la pâte à la main, ajouter une fine couche de tomate et une quantité modérée de mozzarella.",
          "Cuire aussi rapidement que possible jusqu’à ce que le bord soit bien doré, puis terminer avec basilic et huile d’olive."
        ]
      },
      "variants": [
        "Pizza marinara sans fromage, avec tomate, ail, origan et huile.",
        "Style napolitain au centre souple et au cornicione aéré.",
        "Version pour four domestique sur acier, avec une hydratation légèrement moindre pour faciliter la manipulation."
      ],
      "serving": [
        "Servir immédiatement lorsque le bord est croustillant à l’extérieur et moelleux à l’intérieur.",
        "Les garnitures excessives sont inutiles : la Margherita repose sur l’équilibre de quelques ingrédients."
      ],
      "commonMistakes": [
        "Mozzarella trop humide, qui détrempe le centre.",
        "Utiliser un rouleau et chasser tout le gaz du bord.",
        "Surface de cuisson trop froide, qui dessèche la pizza avant qu’elle ne dore."
      ]
    },
    "pt": {
      "overview": "A Margherita parece simples, mas revela a qualidade de cada elemento. A massa deve ser elástica, com borda arejada e centro fino e macio, o tomate fresco e o queijo derretido sem encharcar a base.",
      "history": "A pizza tem fortes raízes históricas em Nápoles, enquanto a história do nome Margherita e da visita da rainha tem várias versões. A combinação de tomate, mozzarella e manjericão tornou-se um símbolo mundial da pizza napolitana.",
      "flavor": "Tomate ácido, mozzarella de sabor lácteo, manjericão fresco e massa tostada. O sabor deve ser direto e centrado nos ingredientes.",
      "technique": "Uma fermentação suficiente desenvolve o aroma e a elasticidade. Moldar a massa à mão para preservar o gás na borda e assar tão quente e rapidamente quanto o forno doméstico permitir.",
      "essentials": [
        "Boa massa de trigo com fermentação controlada.",
        "Tomate triturado de sabor limpo e quantidade moderada de líquido.",
        "Mozzarella escorrida antes de usar.",
        "Manjericão, azeite e temperatura de cozedura elevada."
      ],
      "recipe": {
        "label": "Margherita em pedra ou placa de aço para pizza no forno doméstico",
        "yield": "4 pizzas",
        "time": "cerca de 45 min + 8–24 h de fermentação",
        "ingredients": [
          "600 g de farinha para pizza ou farinha de trigo forte",
          "390 g de água",
          "15 g de sal",
          "2 g de fermento de padeiro seco",
          "1 lata de tomate inteiro de boa qualidade",
          "400 g de mozzarella",
          "manjericão",
          "azeite virgem extra"
        ],
        "steps": [
          "Misturar farinha, água, fermento e sal até obter massa maleável e fermentar em local fresco ou à temperatura ambiente conforme o plano.",
          "Dividir em quatro bolas e deixar atingir a temperatura adequada até ficarem macias e arejadas.",
          "Pré-aquecer uma pedra ou placa de aço para pizza à temperatura máxima do forno durante pelo menos 45 minutos.",
          "Moldar a massa à mão, juntar uma camada fina de tomate e uma quantidade moderada de mozzarella.",
          "Assar o mais rapidamente possível até a borda ficar bem dourada e finalizar com manjericão e azeite."
        ]
      },
      "variants": [
        "Pizza marinara sem queijo, com tomate, alho, orégãos e azeite.",
        "Estilo napolitano com centro macio e cornicione arejado.",
        "Versão de forno doméstico em aço, com hidratação ligeiramente menor para facilitar o manuseamento."
      ],
      "serving": [
        "Servir imediatamente, com a borda estaladiça por fora e macia por dentro.",
        "Coberturas excessivas são desnecessárias; a Margherita depende do equilíbrio de poucos ingredientes."
      ],
      "commonMistakes": [
        "Mozzarella demasiado húmida, deixando o centro encharcado.",
        "Usar um rolo e expulsar todo o gás da borda.",
        "Superfície de cozedura demasiado fria, secando a pizza antes de alourar."
      ]
    },
    "es": {
      "overview": "La Margherita parece sencilla, pero revela la calidad de cada elemento. La masa debe ser elástica, con borde aireado y centro fino y tierno, el tomate fresco y el queso fundido sin empapar la base.",
      "history": "La pizza tiene fuertes raíces históricas en Nápoles, mientras que la historia del nombre Margherita y la visita de la reina presenta varias versiones. La combinación de tomate, mozzarella y albahaca se ha convertido en símbolo mundial de la pizza napolitana.",
      "flavor": "Tomate ácido, mozzarella de sabor lácteo, albahaca fresca y masa tostada. El sabor debe ser directo y centrado en los ingredientes.",
      "technique": "Una fermentación suficiente desarrolla el aroma y la extensibilidad. Formar la masa a mano para conservar el gas del borde y hornear tan caliente y rápido como permita el horno doméstico.",
      "essentials": [
        "Buena masa de trigo con fermentación controlada.",
        "Tomates triturados de sabor limpio y líquido moderado.",
        "Mozzarella escurrida antes de usar.",
        "Albahaca, aceite de oliva y temperatura de horneado elevada."
      ],
      "recipe": {
        "label": "Margherita sobre piedra o acero de pizza en horno doméstico",
        "yield": "4 pizzas",
        "time": "aprox. 45 min + 8–24 h de fermentación",
        "ingredients": [
          "600 g de harina para pizza o harina de trigo de fuerza",
          "390 g de agua",
          "15 g de sal",
          "2 g de levadura seca de panadería",
          "1 lata de tomates enteros de buena calidad",
          "400 g de mozzarella",
          "albahaca",
          "aceite de oliva virgen extra"
        ],
        "steps": [
          "Mezclar harina, agua, levadura y sal hasta obtener una masa flexible y fermentar en lugar fresco o a temperatura ambiente según el plan.",
          "Dividir en cuatro bolas y dejar que se atemperen hasta estar tiernas y aireadas.",
          "Precalentar una piedra o placa de acero para pizza a la temperatura máxima del horno durante al menos 45 minutos.",
          "Formar la masa a mano, añadir una capa fina de tomate y una cantidad moderada de mozzarella.",
          "Hornear lo más rápido posible hasta que el borde esté bien dorado y terminar con albahaca y aceite de oliva."
        ]
      },
      "variants": [
        "Pizza marinara sin queso, con tomate, ajo, orégano y aceite.",
        "Estilo napolitano con centro tierno y cornicione aireado.",
        "Versión de horno doméstico sobre acero, con hidratación algo menor para facilitar el manejo."
      ],
      "serving": [
        "Servir inmediatamente mientras el borde esté crujiente por fuera y tierno por dentro.",
        "No hacen falta coberturas excesivas; la Margherita depende del equilibrio de pocos ingredientes."
      ],
      "commonMistakes": [
        "Mozzarella demasiado húmeda, que empapa el centro.",
        "Usar rodillo y expulsar todo el gas del borde.",
        "Superficie de horneado demasiado fría, que seca la pizza antes de dorarla."
      ]
    },
    "de": {
      "overview": "Margherita wirkt schlicht, zeigt aber die Qualität jeder Zutat. Der Teig soll elastisch sein, mit luftigem Rand und dünner, weicher Mitte, die Tomaten frisch und der Käse geschmolzen, ohne den Boden aufzuweichen.",
      "history": "Pizza hat starke historische Wurzeln in Neapel, während es verschiedene Fassungen der Geschichte um den Namen Margherita und den Besuch der Königin gibt. Tomaten, Mozzarella und Basilikum wurden zum weltweiten Symbol neapolitanischer Pizza.",
      "flavor": "Säuerliche Tomaten, milchiger Mozzarella, frisches Basilikum und gerösteter Teig. Der Geschmack soll unmittelbar von den Zutaten bestimmt sein.",
      "technique": "Ausreichende Fermentation entwickelt Aroma und Dehnbarkeit. Teig von Hand formen, um das Gas im Rand zu bewahren, und so heiß und schnell backen, wie es der heimische Ofen zulässt.",
      "essentials": [
        "Guter Weizenteig mit kontrollierter Fermentation.",
        "Zerkleinerte Tomaten mit klarem Geschmack und mäßigem Flüssigkeitsanteil.",
        "Mozzarella vor der Verwendung abgetropft.",
        "Basilikum, Olivenöl und hohe Backtemperatur."
      ],
      "recipe": {
        "label": "Margherita auf Pizzastein oder Backstahl im heimischen Ofen",
        "yield": "4 Pizzen",
        "time": "ca. 45 Min. + 8–24 Std. Fermentation",
        "ingredients": [
          "600 g Pizzamehl oder backstarkes Weizenmehl",
          "390 g Wasser",
          "15 g Salz",
          "2 g Trockenhefe",
          "1 Dose gute ganze Tomaten",
          "400 g Mozzarella",
          "Basilikum",
          "natives Olivenöl extra"
        ],
        "steps": [
          "Mehl, Wasser, Hefe und Salz zu einem geschmeidigen Teig verarbeiten und je nach Zeitplan kühl oder bei Raumtemperatur fermentieren lassen.",
          "In vier Teigkugeln teilen und temperieren lassen, bis sie weich und luftig sind.",
          "Pizzastein oder Backstahl bei höchster Ofentemperatur mindestens 45 Minuten vorheizen.",
          "Teig von Hand formen, eine dünne Tomatenschicht und mäßig Mozzarella daraufgeben.",
          "So schnell wie möglich backen, bis der Rand kräftig gebräunt ist, und mit Basilikum und Olivenöl abschließen."
        ]
      },
      "variants": [
        "Pizza Marinara ohne Käse, mit Tomaten, Knoblauch, Oregano und Öl.",
        "Neapolitanischer Stil mit weicher Mitte und luftigem Cornicione.",
        "Hausofenvariante auf Stahl mit etwas geringerer Hydration für einfachere Handhabung."
      ],
      "serving": [
        "Sofort servieren, solange der Rand außen knusprig und innen weich ist.",
        "Übermäßiger Belag ist unnötig; Margherita lebt vom Gleichgewicht weniger Zutaten."
      ],
      "commonMistakes": [
        "Zu feuchter Mozzarella, der die Mitte aufweicht.",
        "Ein Nudelholz verwenden und das gesamte Gas aus dem Rand drücken.",
        "Eine zu kühle Backfläche, wodurch die Pizza vor dem Bräunen austrocknet."
      ]
    }
  }
} as const satisfies Record<string, Record<InternationalReviewLocale, ArticleBody>>;
