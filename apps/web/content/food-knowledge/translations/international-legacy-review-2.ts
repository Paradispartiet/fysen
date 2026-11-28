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
  },
  "arancini": {
    "fr": {
      "overview": "Les arancini transforment le riz cuit en en-cas de rue : le riz refroidi est façonné autour d’une farce concentrée, pané puis frit. L’intérieur doit être moelleux et se tenir, tandis que la croûte doit être sèche et croustillante.",
      "history": "Les plats de riz farci et frit ont une longue tradition en Sicile, où les formes et les noms varient selon les régions, notamment arancini et arancine. On les trouve aujourd’hui dans la cuisine de rue classique comme dans les restaurants modernes.",
      "flavor": "Le riz doux et amidonné équilibre une farce salée, souvent à base de tomate et de viande, le fromage fondu et la panure grillée.",
      "technique": "Le riz doit être assez collant pour garder sa forme, mais pas humide. La farce doit être concentrée et froide, et les boules réfrigérées avant d’être panées et frites.",
      "essentials": [
        "Riz refroidi, de préférence cuit dans du bouillon avec un peu de safran selon le style.",
        "Farce ferme, par exemple ragù, fromage, petits pois ou champignons.",
        "Farine ou pâte à frire et chapelure pour une panure bien adhérente.",
        "Friture à température stable pour une croûte sèche."
      ],
      "recipe": {
        "label": "Arancini à la mozzarella et au ragù de tomate",
        "yield": "10–12 pièces",
        "time": "env. 90 min + refroidissement",
        "ingredients": [
          "350 g de riz à risotto",
          "9 dl de bouillon",
          "1 petite pincée de safran, facultative",
          "40 g de parmesan",
          "250 g de ragù épais à la viande ou aux lentilles",
          "150 g de mozzarella en dés",
          "80 g de farine de blé",
          "2 œufs",
          "150 g de chapelure",
          "huile neutre pour friture"
        ],
        "steps": [
          "Cuire le riz dans le bouillon jusqu’à ce qu’il soit tendre et assez sec, incorporer le parmesan et laisser refroidir complètement sur une plaque.",
          "Vérifier que le ragù est épais et froid et la mozzarella bien égouttée.",
          "Façonner le riz autour d’un peu de ragù et de mozzarella, puis former des boules ou des cônes fermes.",
          "Passer dans la farine, l’œuf et la chapelure, puis réfrigérer les arancini pendant au moins 20 minutes.",
          "Faire frire jusqu’à coloration dorée uniforme et égoutter brièvement sur une grille avant de servir."
        ]
      },
      "variants": [
        "Al ragù : sauce à la viande, petits pois et fromage.",
        "Al burro : fromage, souvent jambon ou garniture proche de la béchamel.",
        "Versions végétariennes aux champignons, à l’aubergine ou aux épinards."
      ],
      "serving": [
        "Servir chaud, de préférence après quelques minutes de repos pour stabiliser la farce.",
        "Convient comme en-cas, antipasto ou plat de rue."
      ],
      "commonMistakes": [
        "Riz trop humide qui se défait pendant la friture.",
        "Farce chaude ou liquide qui s’échappe.",
        "Huile trop froide, donnant une panure grasse."
      ]
    },
    "pt": {
      "overview": "Os arancini transformam arroz cozido em comida de rua que se come à mão: o arroz arrefece, é moldado em torno de um recheio concentrado, panado e frito. O interior deve ser húmido e coeso, enquanto a crosta deve ficar seca e estaladiça.",
      "history": "Os pratos de arroz recheado e frito têm uma longa tradição na Sicília, com formas e nomes que variam regionalmente, incluindo arancini e arancine. Hoje encontram-se tanto na comida de rua clássica como em interpretações modernas de restaurante.",
      "flavor": "O arroz suave e rico em amido equilibra o recheio salgado, muitas vezes de tomate e carne, o queijo derretido e o panado tostado.",
      "technique": "O arroz deve ser suficientemente pegajoso para manter a forma, mas não húmido. O recheio deve ser concentrado e frio, e as bolas devem ser refrigeradas antes de panar e fritar.",
      "essentials": [
        "Arroz arrefecido, de preferência cozido em caldo e com um pouco de açafrão, conforme o estilo.",
        "Recheio firme, como ragù, queijo, ervilhas ou cogumelos.",
        "Farinha ou polme e pão ralado para um revestimento aderente.",
        "Fritura a temperatura estável para uma crosta seca."
      ],
      "recipe": {
        "label": "Arancini com mozzarella e ragù de tomate",
        "yield": "10–12 unidades",
        "time": "cerca de 90 min + arrefecimento",
        "ingredients": [
          "350 g de arroz para risoto",
          "9 dl de caldo",
          "1 pitada pequena de açafrão, opcional",
          "40 g de parmesão",
          "250 g de ragù espesso de carne ou lentilhas",
          "150 g de mozzarella em cubos",
          "80 g de farinha de trigo",
          "2 ovos",
          "150 g de pão ralado",
          "óleo neutro para fritar em imersão"
        ],
        "steps": [
          "Cozer o arroz no caldo até ficar tenro e relativamente seco, incorporar o parmesão e deixar arrefecer completamente num tabuleiro.",
          "Certificar-se de que o ragù está espesso e frio e a mozzarella bem escorrida.",
          "Moldar o arroz em torno de um pouco de ragù e mozzarella e pressionar até obter bolas ou cones firmes.",
          "Passar por farinha, ovo e pão ralado e refrigerar os arancini durante pelo menos 20 minutos.",
          "Fritar em imersão até dourarem uniformemente e escorrer brevemente numa grelha antes de servir."
        ]
      },
      "variants": [
        "Al ragù com molho de carne, ervilhas e queijo.",
        "Al burro com queijo e frequentemente fiambre ou recheio semelhante a bechamel.",
        "Versões vegetarianas com cogumelos, beringela ou espinafres."
      ],
      "serving": [
        "Servir quentes, de preferência após alguns minutos de repouso para estabilizar o recheio.",
        "Adequados como petisco, antipasto ou comida de rua."
      ],
      "commonMistakes": [
        "Arroz demasiado húmido que se desfaz durante a fritura.",
        "Recheio quente ou líquido que sai para fora.",
        "Óleo demasiado frio, produzindo um panado gorduroso."
      ]
    },
    "es": {
      "overview": "Los arancini convierten el arroz cocido en comida callejera que se come con la mano: el arroz se enfría, se moldea alrededor de un relleno concentrado, se empana y se fríe. El interior debe ser húmedo y cohesivo y la corteza seca y crujiente.",
      "history": "Los platos de arroz relleno y frito tienen una larga tradición en Sicilia, con formas y nombres que varían según la región, entre ellos arancini y arancine. Hoy se encuentran tanto en la comida callejera clásica como en interpretaciones modernas de restaurante.",
      "flavor": "El arroz suave y almidonado equilibra un relleno salado, a menudo de tomate y carne, el queso fundido y el empanado tostado.",
      "technique": "El arroz debe ser lo bastante pegajoso para conservar la forma, pero no estar húmedo. El relleno debe ser concentrado y frío, y las bolas deben refrigerarse antes de empanar y freír.",
      "essentials": [
        "Arroz enfriado, preferiblemente cocido en caldo con un poco de azafrán según el estilo.",
        "Relleno firme, como ragù, queso, guisantes o setas.",
        "Harina o masa de rebozado y pan rallado para una cobertura bien adherida.",
        "Fritura a temperatura estable para una corteza seca."
      ],
      "recipe": {
        "label": "Arancini con mozzarella y ragù de tomate",
        "yield": "10–12 unidades",
        "time": "aprox. 90 min + enfriado",
        "ingredients": [
          "350 g de arroz para risotto",
          "9 dl de caldo",
          "1 pizca pequeña de azafrán, opcional",
          "40 g de parmesano",
          "250 g de ragù espeso de carne o lentejas",
          "150 g de mozzarella en dados",
          "80 g de harina de trigo",
          "2 huevos",
          "150 g de pan rallado",
          "aceite neutro para freír en abundancia"
        ],
        "steps": [
          "Cocer el arroz en caldo hasta que esté tierno y bastante seco, incorporar el parmesano y dejar enfriar completamente en una bandeja.",
          "Comprobar que el ragù esté espeso y frío y la mozzarella bien escurrida.",
          "Moldear el arroz alrededor de un poco de ragù y mozzarella y formar bolas o conos firmes.",
          "Pasar por harina, huevo y pan rallado y refrigerar los arancini durante al menos 20 minutos.",
          "Freír en abundante aceite hasta dorarlos uniformemente y escurrir brevemente sobre una rejilla antes de servir."
        ]
      },
      "variants": [
        "Al ragù con salsa de carne, guisantes y queso.",
        "Al burro con queso y a menudo jamón o relleno parecido a la bechamel.",
        "Versiones vegetarianas con setas, berenjena o espinacas."
      ],
      "serving": [
        "Servir calientes, preferiblemente tras unos minutos de reposo para asentar el relleno.",
        "Adecuados como aperitivo, antipasto o comida callejera."
      ],
      "commonMistakes": [
        "Arroz demasiado húmedo que se deshace al freír.",
        "Relleno caliente o líquido que se escapa.",
        "Aceite demasiado frío, que produce un empanado grasiento."
      ]
    },
    "de": {
      "overview": "Arancini machen aus gekochtem Reis Streetfood für die Hand: Der Reis wird abgekühlt, um eine konzentrierte Füllung geformt, paniert und frittiert. Das Innere soll saftig und zusammenhängend sein, die Kruste trocken und knusprig.",
      "history": "Gefüllte und frittierte Reisgerichte haben in Sizilien eine lange Tradition. Form und Bezeichnung variieren regional, etwa Arancini und Arancine. Heute gibt es sie als klassisches Streetfood und moderne Restaurantinterpretationen.",
      "flavor": "Milder, stärkehaltiger Reis gleicht die salzige, oft tomaten- und fleischbasierte Füllung, geschmolzenen Käse und geröstete Panade aus.",
      "technique": "Der Reis muss klebrig genug sein, um die Form zu halten, darf aber nicht nass sein. Die Füllung muss konzentriert und kalt sein; die Kugeln vor dem Panieren und Frittieren kühlen.",
      "essentials": [
        "Abgekühlter Reis, vorzugsweise je nach Stil mit Brühe und etwas Safran gegart.",
        "Feste Füllung wie Ragù, Käse, Erbsen oder Pilze.",
        "Mehl oder Ausbackteig und Paniermehl für eine fest anliegende Panade.",
        "Frittieren bei gleichmäßiger Temperatur für eine trockene Kruste."
      ],
      "recipe": {
        "label": "Arancini mit Mozzarella und Tomatenragù",
        "yield": "10–12 Stück",
        "time": "ca. 90 Min. + Abkühlen",
        "ingredients": [
          "350 g Risottoreis",
          "9 dl Brühe",
          "1 kleine Prise Safran, optional",
          "40 g Parmesan",
          "250 g dickes Fleisch- oder Linsenragù",
          "150 g Mozzarella, gewürfelt",
          "80 g Weizenmehl",
          "2 Eier",
          "150 g Paniermehl",
          "neutrales Öl zum Frittieren"
        ],
        "steps": [
          "Reis in Brühe garen, bis er weich und recht trocken ist, Parmesan einrühren und auf einem Blech vollständig abkühlen lassen.",
          "Darauf achten, dass das Ragù dick und kalt und der Mozzarella gut abgetropft ist.",
          "Reis um etwas Ragù und Mozzarella formen und zu festen Kugeln oder Kegeln drücken.",
          "In Mehl, Ei und Paniermehl wenden und die Arancini mindestens 20 Minuten kühlen.",
          "Gleichmäßig goldbraun frittieren und vor dem Servieren kurz auf einem Gitter abtropfen lassen."
        ]
      },
      "variants": [
        "Al Ragù mit Fleischsauce, Erbsen und Käse.",
        "Al Burro mit Käse und häufig Schinken oder einer béchamelartigen Füllung.",
        "Vegetarische Varianten mit Pilzen, Auberginen oder Spinat."
      ],
      "serving": [
        "Warm servieren, möglichst nach einigen Minuten Ruhezeit, damit sich die Füllung setzt.",
        "Als Snack, Antipasto oder Streetfood geeignet."
      ],
      "commonMistakes": [
        "Zu feuchter Reis, der beim Frittieren auseinanderfällt.",
        "Warme oder dünnflüssige Füllung, die ausläuft.",
        "Zu kühles Öl, wodurch die Panade fettig wird."
      ]
    }
  },
  "pasta-alla-norma": {
    "fr": {
      "overview": "Les pasta alla Norma composent un plat à partir de quelques éléments distincts : sauce tomate, aubergines poêlées ou frites, pâtes, basilic frais et ricotta salata. Leur force réside dans le contraste entre tomate douce, aubergine crémeuse et fromage salé.",
      "history": "Le plat est associé à Catane et son nom est traditionnellement lié à l’opéra Norma de Bellini, bien que les détails de cette appellation existent en plusieurs versions. Il compte aujourd’hui parmi les plats de pâtes les plus connus de Sicile.",
      "flavor": "La tomate douce et acidulée rencontre l’aubergine tendre, le basilic poivré et la ricotta franchement salée. Le goût doit être concentré sans devenir lourd.",
      "technique": "L’aubergine doit bien dorer et perdre son goût cru et aqueux. Réduire la sauce tomate jusqu’à ce qu’elle puisse enrober les pâtes et la lier avec un peu d’eau de cuisson avant d’ajouter aubergine et fromage.",
      "essentials": [
        "Tomates mûres ou bonnes tomates en conserve.",
        "Aubergine poêlée ou frite jusqu’à ce qu’elle soit dorée et tendre.",
        "Ricotta salata, et non ricotta fraîche ordinaire.",
        "Basilic et pâtes gardant une bonne fermeté."
      ],
      "recipe": {
        "label": "Pasta alla Norma maison",
        "yield": "4 portions",
        "time": "env. 50 min",
        "ingredients": [
          "400 g de rigatoni, maccheroni ou spaghetti",
          "2 aubergines",
          "700 g de tomates concassées ou entières en conserve",
          "2 gousses d’ail",
          "huile d’olive",
          "1 bouquet de basilic",
          "80–100 g de ricotta salata",
          "sel et poivre noir"
        ],
        "steps": [
          "Couper les aubergines en tranches ou dés, saler légèrement et éponger l’humidité de surface.",
          "Faire revenir les aubergines dans l’huile d’olive jusqu’à ce qu’elles soient bien dorées et tendres ; réserver.",
          "Faire revenir brièvement l’ail, ajouter les tomates et laisser mijoter jusqu’à concentration.",
          "Cuire les pâtes al dente et réserver une tasse d’eau de cuisson.",
          "Mélanger les pâtes à la sauce tomate avec un peu d’eau de cuisson, ajouter la majeure partie des aubergines et du basilic.",
          "Servir avec le reste des aubergines et beaucoup de ricotta salata râpée."
        ]
      },
      "variants": [
        "Style de Catane avec des maccheroni ou d’autres pâtes courtes.",
        "Certains foyers utilisent des aubergines cuites au four pour une version plus légère.",
        "La ricotta salata varie en salinité et en sécheresse selon les producteurs."
      ],
      "serving": [
        "Servir aussitôt, les pâtes encore brillantes de sauce et le fromage bien distinct.",
        "Un simple accompagnement de légumes verts suffit ; le plat se suffit à lui-même."
      ],
      "commonMistakes": [
        "Utiliser des aubergines crues ou pâles, donnant une texture spongieuse.",
        "Remplacer directement la ricotta salata par de la ricotta fraîche.",
        "Trop de sauce, laissant les pâtes baigner dans la tomate."
      ]
    },
    "pt": {
      "overview": "A pasta alla Norma constrói um prato completo com poucos elementos distintos: molho de tomate, beringela frita ou salteada, massa, manjericão fresco e ricotta salata. A sua força está no contraste entre tomate doce, beringela cremosa e queijo salgado.",
      "history": "O prato está associado a Catânia e o seu nome é tradicionalmente ligado à ópera Norma de Bellini, embora existam várias versões sobre os pormenores da designação. Hoje é considerado um dos pratos de massa mais conhecidos da Sicília.",
      "flavor": "Tomate doce e ácido combina com beringela macia, manjericão apimentado e ricotta claramente salgada. O sabor deve ser concentrado sem ficar pesado.",
      "technique": "A beringela deve alourar bem e perder o sabor cru e aguado. Reduzir o molho de tomate até envolver a massa e usar um pouco de água da cozedura para ligar o molho antes de juntar beringela e queijo.",
      "essentials": [
        "Tomates maduros ou bons tomates de conserva.",
        "Beringela frita ou salteada até dourar e ficar macia.",
        "Ricotta salata, não ricotta fresca comum.",
        "Manjericão e massa com boa firmeza."
      ],
      "recipe": {
        "label": "Pasta alla Norma caseira",
        "yield": "4 porções",
        "time": "cerca de 50 min",
        "ingredients": [
          "400 g de rigatoni, maccheroni ou esparguete",
          "2 beringelas",
          "700 g de tomate picado ou inteiro de conserva",
          "2 dentes de alho",
          "azeite",
          "1 molho de manjericão",
          "80–100 g de ricotta salata",
          "sal e pimenta-preta"
        ],
        "steps": [
          "Cortar a beringela em fatias ou cubos, salgar ligeiramente e secar a humidade superficial.",
          "Fritar a beringela em azeite até ficar bem dourada e macia; reservar.",
          "Saltear brevemente o alho, juntar o tomate e cozinhar em lume brando até concentrar.",
          "Cozer a massa al dente e reservar uma chávena da água da cozedura.",
          "Envolver a massa no molho de tomate com um pouco de água da cozedura e juntar a maior parte da beringela e do manjericão.",
          "Servir com a restante beringela e bastante ricotta salata ralada."
        ]
      },
      "variants": [
        "Estilo de Catânia com maccheroni ou outra massa curta.",
        "Algumas famílias usam beringela assada no forno para uma versão mais leve.",
        "A ricotta salata varia em salinidade e secura entre produtores."
      ],
      "serving": [
        "Servir imediatamente enquanto a massa está brilhante com o molho e o queijo permanece distinto.",
        "Um acompanhamento simples de legumes verdes basta; o prato é completo por si só."
      ],
      "commonMistakes": [
        "Usar beringela crua ou pouco dourada que produz uma textura esponjosa.",
        "Substituir diretamente a ricotta salata por ricotta fresca.",
        "Demasiado molho, deixando a massa a nadar em tomate."
      ]
    },
    "es": {
      "overview": "La pasta alla Norma construye un plato completo con pocos elementos diferenciados: salsa de tomate, berenjena frita o salteada, pasta, albahaca fresca y ricotta salata. Su fuerza reside en el contraste entre tomate dulce, berenjena cremosa y queso salado.",
      "history": "El plato se asocia con Catania y su nombre se vincula tradicionalmente con la ópera Norma de Bellini, aunque existen varias versiones sobre los detalles de la denominación. Hoy se considera uno de los platos de pasta más conocidos de Sicilia.",
      "flavor": "El tomate dulce y ácido se combina con berenjena tierna, albahaca con notas de pimienta y ricotta claramente salada. El sabor debe ser concentrado sin resultar pesado.",
      "technique": "La berenjena debe dorarse bien y perder su sabor crudo y acuoso. Reducir la salsa de tomate hasta que recubra la pasta y utilizar un poco de agua de cocción para ligarla antes de añadir berenjena y queso.",
      "essentials": [
        "Tomates maduros o buenos tomates en conserva.",
        "Berenjena frita o salteada hasta quedar dorada y tierna.",
        "Ricotta salata, no ricotta fresca normal.",
        "Albahaca y pasta con buena firmeza."
      ],
      "recipe": {
        "label": "Pasta alla Norma casera",
        "yield": "4 raciones",
        "time": "aprox. 50 min",
        "ingredients": [
          "400 g de rigatoni, maccheroni o espaguetis",
          "2 berenjenas",
          "700 g de tomates troceados o enteros en conserva",
          "2 dientes de ajo",
          "aceite de oliva",
          "1 manojo de albahaca",
          "80–100 g de ricotta salata",
          "sal y pimienta negra"
        ],
        "steps": [
          "Cortar la berenjena en rodajas o dados, salar ligeramente y secar la humedad superficial.",
          "Freír la berenjena en aceite de oliva hasta que esté bien dorada y tierna; reservar.",
          "Sofreír brevemente el ajo, añadir el tomate y cocer a fuego lento hasta concentrarlo.",
          "Cocer la pasta al dente y reservar una taza de agua de cocción.",
          "Mezclar la pasta con la salsa de tomate y un poco de agua de cocción, añadir la mayor parte de la berenjena y la albahaca.",
          "Servir con el resto de la berenjena y abundante ricotta salata rallada."
        ]
      },
      "variants": [
        "Estilo de Catania con maccheroni u otra pasta corta.",
        "En algunos hogares se utiliza berenjena al horno para una versión más ligera.",
        "La ricotta salata varía en salinidad y sequedad según el productor."
      ],
      "serving": [
        "Servir inmediatamente mientras la pasta esté brillante por la salsa y el queso siga diferenciado.",
        "Basta un acompañamiento sencillo de verduras verdes; el plato está pensado para sostenerse por sí solo."
      ],
      "commonMistakes": [
        "Utilizar berenjena cruda o poco dorada, que produce una textura esponjosa.",
        "Sustituir directamente la ricotta salata por ricotta fresca.",
        "Demasiada salsa, dejando la pasta sumergida en tomate."
      ]
    },
    "de": {
      "overview": "Pasta alla Norma vereint wenige eigenständige Komponenten zu einem ganzen Gericht: Tomatensauce, gebratene oder frittierte Auberginen, Pasta, frisches Basilikum und Ricotta Salata. Ihre Stärke liegt im Kontrast zwischen süßen Tomaten, cremigen Auberginen und salzigem Käse.",
      "history": "Das Gericht wird mit Catania verbunden, sein Name traditionell mit Bellinis Oper Norma, wobei es verschiedene Versionen der Namensgeschichte gibt. Heute zählt es zu den bekanntesten Pastagerichten Siziliens.",
      "flavor": "Süßsäuerliche Tomaten treffen auf weiche Auberginen, pfeffriges Basilikum und deutlich salzigen Ricotta. Der Geschmack soll konzentriert sein, ohne schwer zu werden.",
      "technique": "Auberginen müssen richtig bräunen und ihren rohen, wässrigen Geschmack verlieren. Tomatensauce so weit einkochen, dass sie die Pasta umhüllt, und mit etwas Nudelwasser binden, bevor Auberginen und Käse zugegeben werden.",
      "essentials": [
        "Reife Tomaten oder gute Dosentomaten.",
        "Auberginen, goldbraun und weich gebraten oder frittiert.",
        "Ricotta Salata, kein gewöhnlicher frischer Ricotta.",
        "Basilikum und Pasta mit gutem Biss."
      ],
      "recipe": {
        "label": "Hausgemachte Pasta alla Norma",
        "yield": "4 Portionen",
        "time": "ca. 50 Min.",
        "ingredients": [
          "400 g Rigatoni, Maccheroni oder Spaghetti",
          "2 Auberginen",
          "700 g gehackte oder ganze Dosentomaten",
          "2 Knoblauchzehen",
          "Olivenöl",
          "1 Bund Basilikum",
          "80–100 g Ricotta Salata",
          "Salz und schwarzer Pfeffer"
        ],
        "steps": [
          "Auberginen in Scheiben oder Würfel schneiden, leicht salzen und oberflächliche Feuchtigkeit abtupfen.",
          "Auberginen in Olivenöl kräftig goldbraun und weich braten; beiseitestellen.",
          "Knoblauch kurz anbraten, Tomaten zugeben und einköcheln lassen.",
          "Pasta al dente kochen und eine Tasse Nudelwasser aufbewahren.",
          "Pasta mit etwas Nudelwasser in der Tomatensauce schwenken und den Großteil der Auberginen und des Basilikums zugeben.",
          "Mit den restlichen Auberginen und reichlich geriebenem Ricotta Salata servieren."
        ]
      },
      "variants": [
        "Catania-Stil mit Maccheroni oder anderer kurzer Pasta.",
        "Manche Haushalte verwenden für eine leichtere Variante im Ofen gebackene Auberginen.",
        "Ricotta Salata variiert je nach Hersteller in Salzgehalt und Trockenheit."
      ],
      "serving": [
        "Sofort servieren, solange die Pasta von der Sauce glänzt und der Käse eigenständig bleibt.",
        "Eine einfache grüne Beilage genügt; das Gericht soll für sich stehen."
      ],
      "commonMistakes": [
        "Rohe oder blasse Auberginen verwenden, die eine schwammige Textur ergeben.",
        "Ricotta Salata direkt durch frischen Ricotta ersetzen.",
        "Zu viel Sauce, sodass die Pasta in Tomaten schwimmt."
      ]
    }
  },
  "hummus": {
    "fr": {
      "overview": "Le houmous paraît simple, mais sa texture dépend de la cuisson et du mixage des pois chiches. Le tahini apporte des notes de noisette, de l’amertume et du corps, tandis que le citron et le sel équilibrent la douceur des pois chiches.",
      "history": "L’association des pois chiches et du sésame est ancienne dans la région, et le houmous occupe une place centrale dans les cultures culinaires de plusieurs pays du Levant et du Moyen-Orient. Sa paternité et ses origines étant souvent débattues, il est plus juste de le considérer comme un plat régional que de lui attribuer une seule origine nationale.",
      "flavor": "Crémeux, aux notes de fruits secs et de citron frais, avec une légère touche d’ail, de l’huile d’olive et des épices aromatiques en finition.",
      "technique": "Des pois chiches très tendres et un bon tahini sont essentiels. Fouetter le tahini avec du citron et de l’eau glacée avant d’ajouter les pois chiches peut donner une texture plus légère et plus lisse.",
      "essentials": [
        "Pois chiches bien cuits.",
        "Tahini à base de graines de sésame.",
        "Citron, ail et sel.",
        "Huile d’olive et garnitures telles que paprika, cumin ou pois chiches entiers."
      ],
      "recipe": {
        "label": "Houmous extra-crémeux",
        "yield": "1 grand bol",
        "time": "env. 20 min",
        "ingredients": [
          "500 g de pois chiches cuits très tendres",
          "120 g de tahini",
          "1 gros citron",
          "1–2 gousses d’ail",
          "1 c. à café de sel",
          "0,5–1 dl d’eau glacée",
          "2 c. à soupe d’huile d’olive",
          "paprika ou cumin en finition"
        ],
        "steps": [
          "Mixer le tahini, le citron, l’ail et le sel quelques secondes jusqu’à épaississement.",
          "Ajouter progressivement l’eau glacée jusqu’à ce que le tahini devienne pâle et aérien.",
          "Ajouter les pois chiches très tendres, tièdes ou à température ambiante, et mixer soigneusement jusqu’à obtenir une texture parfaitement lisse.",
          "Ajuster avec de l’eau, du citron et du sel jusqu’à obtenir une texture souple et un goût équilibré.",
          "Étaler dans un bol peu profond et terminer avec de l’huile d’olive et les épices choisies."
        ]
      },
      "variants": [
        "Houmous avec davantage de tahini et une texture très lisse.",
        "Garnitures de viande épicée, de champignons ou de pois chiches entiers.",
        "Le houmous fatteh associe des éléments proches du houmous à du pain et à d’autres couches."
      ],
      "serving": [
        "Servir au petit-déjeuner, en mezzé, en accompagnement ou comme composant d’un repas.",
        "Le pain chaud, les crudités et les légumes marinés apportent du contraste."
      ],
      "commonMistakes": [
        "Pois chiches insuffisamment cuits donnant une texture granuleuse.",
        "Trop peu de tahini ou d’acidité, donnant un goût fade.",
        "Servir le houmous glacé directement du réfrigérateur, lorsque ses arômes sont atténués."
      ]
    },
    "pt": {
      "overview": "O húmus parece simples, mas a textura depende da forma como o grão-de-bico é cozido e triturado. O tahini confere notas de frutos secos, amargor e corpo, enquanto o limão e o sal equilibram o sabor suave do grão.",
      "history": "A combinação de grão-de-bico e sésamo tem raízes antigas na região, e o húmus ocupa um lugar central nas culturas gastronómicas de vários países do Levante e do Médio Oriente. A autoria e as origens são frequentemente debatidas, pelo que é mais rigoroso considerá-lo regional do que atribuir-lhe uma única origem nacional.",
      "flavor": "Cremoso, com notas de frutos secos e frescura cítrica, um ligeiro sabor a alho e acabamento de azeite e especiarias aromáticas.",
      "technique": "O mais importante é utilizar grão-de-bico muito tenro e bom tahini. Bater o tahini com limão e água gelada antes de juntar o grão pode produzir uma textura mais leve e lisa.",
      "essentials": [
        "Grão-de-bico bem cozido.",
        "Tahini de sementes de sésamo.",
        "Limão, alho e sal.",
        "Azeite e guarnições como paprika, cominhos ou grão-de-bico inteiro."
      ],
      "recipe": {
        "label": "Húmus extra-cremoso",
        "yield": "1 taça grande",
        "time": "cerca de 20 min",
        "ingredients": [
          "500 g de grão-de-bico cozido muito tenro",
          "120 g de tahini",
          "1 limão grande",
          "1–2 dentes de alho",
          "1 colher de chá de sal",
          "0,5–1 dl de água gelada",
          "2 colheres de sopa de azeite",
          "paprika ou cominhos para finalizar"
        ],
        "steps": [
          "Triturar o tahini, o limão, o alho e o sal durante alguns segundos até engrossar.",
          "Adicionar água gelada aos poucos até o tahini ficar claro e arejado.",
          "Juntar o grão-de-bico muito tenro, morno ou à temperatura ambiente, e triturar bem até ficar completamente liso.",
          "Ajustar com água, limão e sal até obter uma textura macia e sabor equilibrado.",
          "Espalhar numa taça pouco funda e finalizar com azeite e a especiaria escolhida."
        ]
      },
      "variants": [
        "Húmus com mais tahini e textura muito lisa.",
        "Coberturas de carne condimentada, cogumelos ou grão-de-bico inteiro.",
        "O húmus fatteh combina elementos semelhantes ao húmus com pão e outras camadas."
      ],
      "serving": [
        "Servir ao pequeno-almoço, como mezze, acompanhamento ou parte de uma refeição.",
        "Pão quente, legumes crus e pickles proporcionam contraste."
      ],
      "commonMistakes": [
        "Grão-de-bico mal cozido, dando uma textura granulosa.",
        "Pouco tahini ou pouca acidez, resultando num sabor pouco expressivo.",
        "Servir o húmus gelado diretamente do frigorífico, quando o seu aroma está atenuado."
      ]
    },
    "es": {
      "overview": "El hummus parece sencillo, pero su textura depende de cómo se cuecen y trituran los garbanzos. El tahini aporta notas de frutos secos, amargor y cuerpo, mientras que el limón y la sal equilibran el sabor suave de los garbanzos.",
      "history": "La combinación de garbanzos y sésamo tiene raíces antiguas en la región, y el hummus ocupa un lugar central en las culturas culinarias de varios países del Levante y Oriente Medio. Su autoría y sus orígenes suelen debatirse, por lo que es más preciso considerarlo regional que atribuirle un único origen nacional.",
      "flavor": "Cremoso, con notas de frutos secos y frescura cítrica, un toque suave de ajo y un acabado de aceite de oliva y especias aromáticas.",
      "technique": "Lo más importante son unos garbanzos muy tiernos y un buen tahini. Batir el tahini con limón y agua helada antes de añadir los garbanzos puede producir una textura más ligera y lisa.",
      "essentials": [
        "Garbanzos bien cocidos.",
        "Tahini de semillas de sésamo.",
        "Limón, ajo y sal.",
        "Aceite de oliva y guarniciones como pimentón, comino o garbanzos enteros."
      ],
      "recipe": {
        "label": "Hummus extra cremoso",
        "yield": "1 bol grande",
        "time": "aprox. 20 min",
        "ingredients": [
          "500 g de garbanzos cocidos muy tiernos",
          "120 g de tahini",
          "1 limón grande",
          "1–2 dientes de ajo",
          "1 cucharadita de sal",
          "0,5–1 dl de agua helada",
          "2 cucharadas de aceite de oliva",
          "pimentón o comino para terminar"
        ],
        "steps": [
          "Triturar el tahini, el limón, el ajo y la sal durante unos segundos hasta que la mezcla espese.",
          "Añadir agua helada poco a poco hasta que el tahini se vuelva pálido y aireado.",
          "Añadir los garbanzos muy tiernos, templados o a temperatura ambiente, y triturar bien hasta obtener una textura completamente lisa.",
          "Ajustar con agua, limón y sal hasta conseguir una textura suave y un sabor equilibrado.",
          "Extender en un bol poco profundo y terminar con aceite de oliva y las especias elegidas."
        ]
      },
      "variants": [
        "Hummus con más tahini y una textura muy lisa.",
        "Coberturas de carne especiada, setas o garbanzos enteros.",
        "El hummus fatteh combina elementos relacionados con el hummus, pan y otras capas."
      ],
      "serving": [
        "Servir como desayuno, mezze, acompañamiento o parte de una comida.",
        "El pan caliente, las verduras crudas y los encurtidos aportan contraste."
      ],
      "commonMistakes": [
        "Garbanzos poco cocidos que producen una textura granulosa.",
        "Demasiado poco tahini o acidez, dando un sabor plano.",
        "Servir el hummus helado recién sacado de la nevera, cuando su aroma está atenuado."
      ]
    },
    "de": {
      "overview": "Hummus wirkt einfach, doch seine Konsistenz hängt davon ab, wie die Kichererbsen gegart und verarbeitet werden. Tahini sorgt für nussige Noten, Bitterkeit und Körper, während Zitrone und Salz die milden Kichererbsen ausgleichen.",
      "history": "Die Kombination aus Kichererbsen und Sesam hat in der Region lange Wurzeln, und Hummus ist ein zentraler Bestandteil der Esskulturen mehrerer Länder der Levante und des Nahen Ostens. Herkunft und Urheberschaft sind oft umstritten, weshalb die Einordnung als regionales Gericht genauer ist als die Zuordnung zu einer einzigen Nation.",
      "flavor": "Cremig, nussig und zitrusfrisch mit milden Knoblauchnoten, abgerundet durch Olivenöl und aromatische Gewürze.",
      "technique": "Sehr weiche Kichererbsen und gutes Tahini sind besonders wichtig. Tahini vor der Zugabe der Kichererbsen mit Zitrone und eiskaltem Wasser aufzuschlagen, kann eine leichtere, glattere Konsistenz ergeben.",
      "essentials": [
        "Gut gegarte Kichererbsen.",
        "Tahini aus Sesamsamen.",
        "Zitrone, Knoblauch und Salz.",
        "Olivenöl und Garnituren wie Paprikapulver, Kreuzkümmel oder ganze Kichererbsen."
      ],
      "recipe": {
        "label": "Extra-cremiger Hummus",
        "yield": "1 große Schüssel",
        "time": "ca. 20 Min.",
        "ingredients": [
          "500 g sehr weich gekochte Kichererbsen",
          "120 g Tahini",
          "1 große Zitrone",
          "1–2 Knoblauchzehen",
          "1 TL Salz",
          "0,5–1 dl eiskaltes Wasser",
          "2 EL Olivenöl",
          "Paprikapulver oder Kreuzkümmel zum Garnieren"
        ],
        "steps": [
          "Tahini, Zitrone, Knoblauch und Salz einige Sekunden pürieren, bis die Mischung eindickt.",
          "Eiskaltes Wasser nach und nach zugeben, bis das Tahini hell und luftig wird.",
          "Warme oder zimmerwarme, sehr weiche Kichererbsen zugeben und gründlich glatt pürieren.",
          "Mit Wasser, Zitrone und Salz abstimmen, bis die Konsistenz weich und der Geschmack ausgewogen ist.",
          "In einer flachen Schüssel verstreichen und mit Olivenöl und Gewürzen nach Wahl abschließen."
        ]
      },
      "variants": [
        "Hummus mit zusätzlichem Tahini und besonders glatter Konsistenz.",
        "Garnituren aus gewürztem Fleisch, Pilzen oder ganzen Kichererbsen.",
        "Hummus Fatteh verbindet Hummus-verwandte Bestandteile mit Brot und weiteren Schichten."
      ],
      "serving": [
        "Zum Frühstück, als Mezze, Beilage oder Bestandteil einer Mahlzeit servieren.",
        "Warmes Brot, rohes Gemüse und eingelegtes Gemüse bieten Kontrast."
      ],
      "commonMistakes": [
        "Nicht ausreichend gegarte Kichererbsen, die eine körnige Konsistenz ergeben.",
        "Zu wenig Tahini oder Säure, wodurch der Geschmack flach bleibt.",
        "Hummus eiskalt direkt aus dem Kühlschrank servieren, wenn sein Aroma abgeschwächt ist."
      ]
    }
  },
  "shawarma": {
    "fr": {
      "overview": "Le shawarma repose à la fois sur la marinade et la saisie. Sur une broche verticale, la couche extérieure dore continuellement tandis que la viande intérieure reste juteuse ; de fines tranches sont découpées au fur et à mesure de la cuisson.",
      "history": "La cuisson de viande sur une broche verticale tournante s’est développée dans la région ottomane et a pris des formes locales telles que le shawarma, le döner et, plus tard, le gyro. Le shawarma est particulièrement répandu dans les cultures culinaires levantines et arabes.",
      "flavor": "Chaleureusement épicé, grillé et juteux, souvent équilibré par une sauce à l’ail, du tahini, des légumes marinés acidulés et des légumes frais.",
      "technique": "À la maison, faire mariner la viande finement tranchée, la saisir par fournées et la réunir rapidement au four ou à la poêle sans la laisser mijoter dans son propre jus.",
      "essentials": [
        "Poulet, agneau ou bœuf tranché ou empilé pour offrir une grande surface de saisie.",
        "Marinade aux épices chaudes, à l’acidité et aux aromates.",
        "Pain plat ou pita.",
        "Sauce et garnitures acidulées telles que toum, tahini et légumes marinés."
      ],
      "recipe": {
        "label": "Shawarma de poulet à la poêle",
        "yield": "4 portions",
        "time": "env. 45 min + marinade",
        "ingredients": [
          "700 g de cuisses de poulet en fines lanières",
          "2 c. à soupe de yaourt",
          "2 c. à soupe de jus de citron",
          "2 c. à soupe d’huile d’olive",
          "3 gousses d’ail",
          "1 c. à café de cumin",
          "1 c. à café de paprika",
          "1/2 c. à café de curcuma",
          "1/2 c. à café de cannelle ou de piment de la Jamaïque",
          "pita, salade et légumes marinés",
          "toum ou sauce tahini"
        ],
        "steps": [
          "Mélanger le poulet avec le yaourt, le citron, l’huile, l’ail et les épices, puis laisser mariner au moins une heure.",
          "Essuyer légèrement l’excédent de marinade pour permettre à la viande de dorer.",
          "Saisir dans une poêle très chaude par petites fournées jusqu’à ce que les bords soient foncés et la viande bien cuite.",
          "Laisser reposer brièvement et, si souhaité, trancher encore plus finement avant une dernière saisie rapide.",
          "Servir dans du pain chaud avec sauce, salade et légumes marinés acidulés."
        ]
      },
      "variants": [
        "Shawarma de poulet avec toum à l’ail.",
        "Shawarma d’agneau ou de bœuf avec sauce tahini.",
        "Version à l’assiette avec riz, salade et pain à part."
      ],
      "serving": [
        "Servir le pain et la viande chauds, avec des légumes marinés et une salade frais et froids.",
        "L’acidité et la sauce à l’ail équilibrent la richesse de la viande."
      ],
      "commonMistakes": [
        "Surcharger la poêle, de sorte que la viande cuise à la vapeur au lieu de dorer.",
        "Sauce trop épaisse et garniture acidulée insuffisante.",
        "Utiliser une viande maigre et la cuire trop longtemps."
      ]
    },
    "pt": {
      "overview": "O shawarma depende tanto da marinada como da tostagem. Num espeto vertical, a camada exterior aloura continuamente enquanto a carne no interior permanece suculenta; cortam-se fatias finas à medida que ficam cozinhadas.",
      "history": "A confeção de carne num espeto vertical rotativo desenvolveu-se na região otomana e adquiriu formas locais, incluindo shawarma, döner e, mais tarde, gyro. O shawarma é especialmente difundido nas culturas gastronómicas levantinas e árabes.",
      "flavor": "Com especiarias quentes, tostado e suculento, frequentemente equilibrado por molho de alho, tahini, pickles ácidos e legumes frescos.",
      "technique": "Em casa, marinar carne cortada finamente, selá-la em pequenas porções e reuni-la rapidamente no forno ou na frigideira sem a deixar cozer nos próprios sucos.",
      "essentials": [
        "Frango, borrego ou vaca em fatias ou camadas para oferecer ampla superfície de tostagem.",
        "Marinada com especiarias quentes, acidez e aromáticos.",
        "Pão achatado ou pita.",
        "Molho e guarnições ácidas como toum, tahini e pickles."
      ],
      "recipe": {
        "label": "Shawarma de frango na frigideira",
        "yield": "4 porções",
        "time": "cerca de 45 min + marinada",
        "ingredients": [
          "700 g de coxas de frango em tiras finas",
          "2 colheres de sopa de iogurte",
          "2 colheres de sopa de sumo de limão",
          "2 colheres de sopa de azeite",
          "3 dentes de alho",
          "1 colher de chá de cominhos",
          "1 colher de chá de paprika",
          "1/2 colher de chá de curcuma",
          "1/2 colher de chá de canela ou pimenta-da-jamaica",
          "pita, salada e pickles",
          "toum ou molho de tahini"
        ],
        "steps": [
          "Misturar o frango com iogurte, limão, azeite, alho e especiarias e marinar durante pelo menos uma hora.",
          "Retirar ligeiramente o excesso de marinada para a carne poder alourar.",
          "Saltear numa frigideira muito quente, em pequenas porções, até a carne apresentar extremidades escuras e estar bem cozinhada.",
          "Deixar repousar brevemente e, se desejado, cortar ainda mais fino antes de uma última tostagem rápida.",
          "Servir em pão quente com molho, salada e pickles ácidos."
        ]
      },
      "variants": [
        "Shawarma de frango com toum de alho.",
        "Shawarma de borrego ou vaca com molho de tahini.",
        "Versão no prato com arroz, salada e pão à parte."
      ],
      "serving": [
        "Servir o pão e a carne quentes, enquanto os pickles e a salada estão frescos e frios.",
        "A acidez e o molho de alho equilibram a riqueza da carne."
      ],
      "commonMistakes": [
        "Encher demasiado a frigideira, fazendo com que a carne coza a vapor em vez de alourar.",
        "Molho demasiado espesso e guarnição ácida insuficiente.",
        "Utilizar carne magra e cozinhá-la demasiado tempo."
      ]
    },
    "es": {
      "overview": "El shawarma depende tanto del marinado como del sellado. En un espetón vertical, la capa exterior se dora continuamente mientras la carne interior permanece jugosa; se cortan láminas finas a medida que se cocinan.",
      "history": "La carne en espetón vertical giratorio se desarrolló en la región otomana y adquirió formas locales como shawarma, döner y, posteriormente, gyro. El shawarma está especialmente extendido en las culturas culinarias levantinas y árabes.",
      "flavor": "Con especias cálidas, tostado y jugoso, a menudo equilibrado por salsa de ajo, tahini, encurtidos ácidos y verduras frescas.",
      "technique": "En casa, marinar carne cortada en láminas finas, sellarla en tandas y reunirla rápidamente en el horno o la sartén sin dejar que se cueza en sus propios jugos.",
      "essentials": [
        "Pollo, cordero o vacuno cortado en láminas o apilado para ofrecer una amplia superficie de dorado.",
        "Marinado con especias cálidas, acidez y aromáticos.",
        "Pan plano o pita.",
        "Salsa y guarniciones ácidas como toum, tahini y encurtidos."
      ],
      "recipe": {
        "label": "Shawarma de pollo a la sartén",
        "yield": "4 raciones",
        "time": "aprox. 45 min + marinado",
        "ingredients": [
          "700 g de muslos de pollo en tiras finas",
          "2 cucharadas de yogur",
          "2 cucharadas de zumo de limón",
          "2 cucharadas de aceite de oliva",
          "3 dientes de ajo",
          "1 cucharadita de comino",
          "1 cucharadita de pimentón",
          "1/2 cucharadita de cúrcuma",
          "1/2 cucharadita de canela o pimienta de Jamaica",
          "pita, ensalada y encurtidos",
          "toum o salsa de tahini"
        ],
        "steps": [
          "Mezclar el pollo con yogur, limón, aceite, ajo y especias y marinar durante al menos una hora.",
          "Retirar ligeramente el exceso de marinado para que la carne pueda dorarse.",
          "Saltear en una sartén muy caliente en tandas pequeñas hasta que la carne tenga bordes oscuros y esté bien hecha.",
          "Dejar reposar brevemente y, si se desea, cortar aún más fino antes de un último sellado rápido.",
          "Servir en pan caliente con salsa, ensalada y encurtidos ácidos."
        ]
      },
      "variants": [
        "Shawarma de pollo con toum de ajo.",
        "Shawarma de cordero o vacuno con salsa de tahini.",
        "Versión en plato con arroz, ensalada y pan aparte."
      ],
      "serving": [
        "Servir el pan y la carne calientes, mientras los encurtidos y la ensalada están frescos y fríos.",
        "La acidez y la salsa de ajo equilibran la riqueza de la carne."
      ],
      "commonMistakes": [
        "Llenar demasiado la sartén, haciendo que la carne se cueza al vapor en lugar de dorarse.",
        "Salsa demasiado espesa y guarnición ácida insuficiente.",
        "Utilizar carne magra y cocinarla demasiado tiempo."
      ]
    },
    "de": {
      "overview": "Bei Shawarma geht es um Marinieren und scharfes Anbraten. Am vertikalen Spieß bräunt die äußere Schicht kontinuierlich, während das Fleisch innen saftig bleibt; dünne Scheiben werden abgeschnitten, sobald sie gar sind.",
      "history": "Fleisch am vertikalen Drehspieß entwickelte sich im osmanischen Raum und nahm lokale Formen wie Shawarma, Döner und später Gyros an. Shawarma ist besonders in levantinischen und arabischen Esskulturen verbreitet.",
      "flavor": "Warm gewürzt, geröstet und saftig, häufig ausgeglichen durch Knoblauchsauce, Tahini, säuerlich eingelegtes Gemüse und frisches Gemüse.",
      "technique": "Zu Hause dünn geschnittenes Fleisch marinieren, portionsweise scharf anbraten und im Ofen oder in der Pfanne kurz zusammenführen, ohne es im eigenen Saft köcheln zu lassen.",
      "essentials": [
        "Hähnchen, Lamm oder Rind, geschnitten oder geschichtet für reichlich Bratfläche.",
        "Marinade mit wärmenden Gewürzen, Säure und Aromazutaten.",
        "Fladenbrot oder Pita.",
        "Sauce und säuerliche Garnituren wie Toum, Tahini und eingelegtes Gemüse."
      ],
      "recipe": {
        "label": "Hähnchen-Shawarma aus der Pfanne",
        "yield": "4 Portionen",
        "time": "ca. 45 Min. + Marinierzeit",
        "ingredients": [
          "700 g Hähnchenschenkel in dünnen Streifen",
          "2 EL Joghurt",
          "2 EL Zitronensaft",
          "2 EL Olivenöl",
          "3 Knoblauchzehen",
          "1 TL Kreuzkümmel",
          "1 TL Paprikapulver",
          "1/2 TL Kurkuma",
          "1/2 TL Zimt oder Piment",
          "Pita, Salat und eingelegtes Gemüse",
          "Toum oder Tahinisauce"
        ],
        "steps": [
          "Hähnchen mit Joghurt, Zitrone, Öl, Knoblauch und Gewürzen mischen und mindestens eine Stunde marinieren.",
          "Überschüssige Marinade leicht abstreifen, damit das Fleisch bräunen kann.",
          "In einer sehr heißen Pfanne portionsweise braten, bis das Fleisch dunkle Ränder hat und durchgegart ist.",
          "Kurz ruhen lassen und optional vor einem letzten kurzen Anbraten noch dünner schneiden.",
          "In warmem Brot mit Sauce, Salat und säuerlich eingelegtem Gemüse servieren."
        ]
      },
      "variants": [
        "Hähnchen-Shawarma mit knoblauchbetontem Toum.",
        "Lamm- oder Rindfleisch-Shawarma mit Tahinisauce.",
        "Tellervariante mit Reis, Salat und Brot als Beilage."
      ],
      "serving": [
        "Brot und Fleisch warm servieren, eingelegtes Gemüse und Salat dagegen frisch und kalt.",
        "Säure und Knoblauchsauce gleichen das reichhaltige Fleisch aus."
      ],
      "commonMistakes": [
        "Die Pfanne zu voll machen, sodass das Fleisch dämpft statt bräunt.",
        "Zu dicke Sauce und zu wenig säuerliche Garnitur.",
        "Mageres Fleisch verwenden und zu lange garen."
      ]
    }
  },
  "manakish": {
    "fr": {
      "overview": "Le manakish se situe entre le pain et le plat complet : une pâte souple, légèrement élastique, est aplatie et garnie avant cuisson. Le za’atar aux herbes, au sésame et au sumac est l’une des versions les plus caractéristiques.",
      "history": "Les pains plats garnis ont une longue tradition au Levant. Le manakish ou manoushe est étroitement associé aux boulangeries et aux petits-déjeuners quotidiens du Liban et des pays voisins. La garniture et la pâte varient localement.",
      "flavor": "Pain grillé, za’atar herbacé, sésame aux notes de noisette et acidité fraîche du sumac. Les versions au fromage sont plus salées et plus riches.",
      "technique": "La pâte doit fermenter suffisamment pour devenir souple et aérée, mais elle est façonnée plus finement qu’une pizza épaisse. Mélanger le za’atar à l’huile d’olive pour obtenir une pâte à tartiner qui ne détrempe pas la pâte à pain.",
      "essentials": [
        "Pâte de blé souple à la levure.",
        "Za’atar et huile d’olive comme garniture classique.",
        "Température de cuisson élevée pour une levée rapide et une base dorée.",
        "Légumes frais, labneh ou légumes marinés en accompagnement."
      ],
      "recipe": {
        "label": "Manakish au za’atar",
        "yield": "6 petits pains plats",
        "time": "env. 90 min",
        "ingredients": [
          "500 g de farine de blé",
          "7 g de levure boulangère sèche",
          "3 dl d’eau tiède",
          "1 c. à café de sucre",
          "1,5 c. à café de sel",
          "2 c. à soupe d’huile d’olive",
          "5 c. à soupe de za’atar",
          "5 c. à soupe d’huile d’olive pour la garniture"
        ],
        "steps": [
          "Pétrir farine, levure, eau, sucre, sel et huile pour obtenir une pâte souple, puis laisser lever jusqu’à ce qu’elle ait presque doublé de volume.",
          "Mélanger le za’atar et l’huile d’olive en une garniture épaisse et facile à étaler.",
          "Diviser la pâte en six portions et les étaler ou les aplatir en pains plats.",
          "Étaler finement le mélange de za’atar en laissant un petit bord.",
          "Cuire sur une surface bien préchauffée à température élevée jusqu’à ce que la base soit dorée et le bord aéré."
        ]
      },
      "variants": [
        "Manakish au za’atar.",
        "Manakish au fromage salé et fondant.",
        "Versions garnies de viande apparentées à d’autres pains plats levantins.",
        "Associations de fromage et de za’atar."
      ],
      "serving": [
        "Servir chaud, de préférence plié autour de tomate, de concombre et d’herbes.",
        "Le labneh et les olives sont des accompagnements classiques du petit-déjeuner."
      ],
      "commonMistakes": [
        "Trop de garniture, rendant le centre lourd et huileux.",
        "Pâte trop épaisse, devenant sèche et semblable à du pain avant que la base ne dore.",
        "Four trop peu chaud, prolongeant la cuisson et desséchant la croûte."
      ]
    },
    "pt": {
      "overview": "O manakish situa-se entre o pão e um prato completo: uma massa macia e ligeiramente elástica é achatada e coberta antes de ir ao forno. O za’atar com ervas, sésamo e sumagre é uma das versões mais características.",
      "history": "Os pães achatados com cobertura têm uma longa tradição no Levante. O manakish ou manoushe está intimamente associado às padarias e aos pequenos-almoços quotidianos do Líbano e dos países vizinhos. As coberturas e a massa variam localmente.",
      "flavor": "Pão tostado, za’atar de sabor herbáceo, sésamo com notas de frutos secos e acidez fresca do sumagre. As versões com queijo são mais salgadas e encorpadas.",
      "technique": "A massa precisa de fermentação suficiente para ficar maleável e arejada, mas é moldada mais fina do que uma pizza grossa. Misturar za’atar com azeite até obter uma pasta fácil de espalhar que não encharque a massa.",
      "essentials": [
        "Massa de trigo macia com fermento.",
        "Za’atar e azeite como cobertura clássica.",
        "Temperatura elevada de cozedura para crescimento rápido e base dourada.",
        "Legumes frescos, labneh ou pickles como acompanhamentos."
      ],
      "recipe": {
        "label": "Manakish com za’atar",
        "yield": "6 pães achatados pequenos",
        "time": "cerca de 90 min",
        "ingredients": [
          "500 g de farinha de trigo",
          "7 g de fermento de padeiro seco",
          "3 dl de água morna",
          "1 colher de chá de açúcar",
          "1,5 colheres de chá de sal",
          "2 colheres de sopa de azeite",
          "5 colheres de sopa de za’atar",
          "5 colheres de sopa de azeite para a cobertura"
        ],
        "steps": [
          "Amassar farinha, fermento, água, açúcar, sal e azeite até obter uma massa macia e deixar levedar até quase duplicar de volume.",
          "Misturar za’atar e azeite numa cobertura espessa e fácil de espalhar.",
          "Dividir a massa em seis porções e estender ou pressionar para formar pães achatados.",
          "Espalhar finamente a mistura de za’atar, deixando uma pequena borda.",
          "Assar numa superfície bem pré-aquecida a temperatura elevada até a base ficar dourada e a borda arejada."
        ]
      },
      "variants": [
        "Manakish de za’atar.",
        "Manakish com queijos salgados que derretem bem.",
        "Versões com cobertura de carne relacionadas com outros pães achatados levantinos.",
        "Combinações de queijo e za’atar."
      ],
      "serving": [
        "Servir quente, de preferência dobrado em torno de tomate, pepino e ervas.",
        "Labneh e azeitonas são acompanhamentos clássicos do pequeno-almoço."
      ],
      "commonMistakes": [
        "Demasiada cobertura, tornando o centro pesado e oleoso.",
        "Massa demasiado espessa, ficando semelhante a pão e seca antes de a base alourar.",
        "Temperatura do forno demasiado baixa, prolongando a cozedura e secando a crosta."
      ]
    },
    "es": {
      "overview": "El manakish se sitúa entre el pan y un plato completo: una masa tierna y ligeramente elástica se aplana y se cubre antes de hornear. El za’atar con hierbas, sésamo y zumaque es una de las versiones más características.",
      "history": "Los panes planos con cobertura tienen una larga tradición en el Levante. El manakish o manoushe está muy asociado a las panaderías y los desayunos cotidianos de Líbano y los países vecinos. Las coberturas y la masa varían localmente.",
      "flavor": "Pan tostado, za’atar herbáceo, sésamo con notas de frutos secos y acidez fresca del zumaque. Las versiones con queso son más saladas e intensas.",
      "technique": "La masa necesita suficiente fermentación para quedar flexible y aireada, pero se forma más fina que una pizza gruesa. Mezclar el za’atar con aceite de oliva hasta obtener una pasta fácil de untar que no empape la masa.",
      "essentials": [
        "Masa tierna de trigo con levadura.",
        "Za’atar y aceite de oliva como cobertura clásica.",
        "Temperatura de horneado alta para un crecimiento rápido y una base dorada.",
        "Verduras frescas, labneh o encurtidos como acompañamiento."
      ],
      "recipe": {
        "label": "Manakish con za’atar",
        "yield": "6 panes planos pequeños",
        "time": "aprox. 90 min",
        "ingredients": [
          "500 g de harina de trigo",
          "7 g de levadura seca de panadería",
          "3 dl de agua tibia",
          "1 cucharadita de azúcar",
          "1,5 cucharaditas de sal",
          "2 cucharadas de aceite de oliva",
          "5 cucharadas de za’atar",
          "5 cucharadas de aceite de oliva para la cobertura"
        ],
        "steps": [
          "Amasar harina, levadura, agua, azúcar, sal y aceite hasta obtener una masa tierna y dejar levar hasta que casi duplique su volumen.",
          "Mezclar el za’atar y el aceite de oliva hasta obtener una cobertura espesa y fácil de untar.",
          "Dividir la masa en seis porciones y estirar o presionar para formar panes planos.",
          "Extender una capa fina de la mezcla de za’atar, dejando un pequeño borde.",
          "Hornear sobre una superficie bien precalentada a temperatura alta hasta que la base esté dorada y el borde aireado."
        ]
      },
      "variants": [
        "Manakish de za’atar.",
        "Manakish de queso con quesos salados que funden bien.",
        "Versiones cubiertas de carne relacionadas con otros panes planos levantinos.",
        "Combinaciones de queso y za’atar."
      ],
      "serving": [
        "Servir caliente, preferiblemente doblado alrededor de tomate, pepino y hierbas.",
        "El labneh y las aceitunas son acompañamientos clásicos del desayuno."
      ],
      "commonMistakes": [
        "Demasiada cobertura, que deja el centro pesado y aceitoso.",
        "Masa demasiado gruesa, que se vuelve seca y parecida al pan antes de que la base se dore.",
        "Temperatura del horno demasiado baja, que prolonga el horneado y seca la corteza."
      ]
    },
    "de": {
      "overview": "Manakish liegt zwischen Brot und vollständigem Gericht: Weicher, leicht elastischer Teig wird flach geformt und vor dem Backen belegt. Za’atar mit Kräutern, Sesam und Sumach ist eine der charakteristischsten Varianten.",
      "history": "Belegte Fladenbrote haben in der Levante eine lange Tradition. Manakish oder Manoushe ist eng mit Bäckereien und dem alltäglichen Frühstück im Libanon und den Nachbarländern verbunden. Beläge und Teig variieren örtlich.",
      "flavor": "Geröstetes Brot, kräuterbetontes Za’atar, nussiger Sesam und frische Säure vom Sumach. Käsevarianten sind salziger und gehaltvoller.",
      "technique": "Der Teig braucht ausreichend Fermentation, um geschmeidig und luftig zu werden, wird aber dünner als eine dicke Pizza geformt. Za’atar mit Olivenöl zu einer streichfähigen Paste vermischen, die den Teig nicht durchtränkt.",
      "essentials": [
        "Weicher Weizenhefeteig.",
        "Za’atar und Olivenöl als klassischer Belag.",
        "Hohe Backtemperatur für rasches Aufgehen und einen gebräunten Boden.",
        "Frisches Gemüse, Labneh oder eingelegtes Gemüse als Beilagen."
      ],
      "recipe": {
        "label": "Manakish mit Za’atar",
        "yield": "6 kleine Fladenbrote",
        "time": "ca. 90 Min.",
        "ingredients": [
          "500 g Weizenmehl",
          "7 g Trockenhefe",
          "3 dl lauwarmes Wasser",
          "1 TL Zucker",
          "1,5 TL Salz",
          "2 EL Olivenöl",
          "5 EL Za’atar",
          "5 EL Olivenöl für den Belag"
        ],
        "steps": [
          "Mehl, Hefe, Wasser, Zucker, Salz und Öl zu einem weichen Teig kneten und gehen lassen, bis er sich fast verdoppelt hat.",
          "Za’atar und Olivenöl zu einem dicken, streichfähigen Belag vermischen.",
          "Teig in sechs Portionen teilen und zu Fladen ausrollen oder flach drücken.",
          "Za’atar-Mischung dünn verstreichen und einen kleinen Rand frei lassen.",
          "Auf einer gut vorgeheizten Fläche bei hoher Temperatur backen, bis der Boden goldbraun und der Rand luftig ist."
        ]
      },
      "variants": [
        "Za’atar-Manakish.",
        "Käse-Manakish mit salzigem, gut schmelzendem Käse.",
        "Mit Fleisch belegte Varianten, verwandt mit anderen levantinischen Fladenbroten.",
        "Kombinationen aus Käse und Za’atar."
      ],
      "serving": [
        "Warm servieren, möglichst um Tomaten, Gurken und Kräuter gefaltet.",
        "Labneh und Oliven sind klassische Frühstücksbeilagen."
      ],
      "commonMistakes": [
        "Zu viel Belag, wodurch die Mitte schwer und ölig wird.",
        "Zu dicker Teig, der brotartig und trocken wird, bevor der Boden bräunt.",
        "Zu niedrige Ofentemperatur, die das Backen verlängert und die Kruste austrocknet."
      ]
    }
  },
  "koshari": {
    "fr": {
      "overview": "Le koshari est un plat en couches où des aliments de base économiques gagnent en contraste grâce aux sauces et garnitures. Riz, lentilles et pâtes sont doux et nourrissants ; sauce tomate épicée, vinaigre à l’ail et oignons foncés croustillants donnent du caractère.",
      "history": "Le koshari est considéré comme l’un des plats nationaux égyptiens les plus connus, associé à la cuisine de rue abordable et aux établissements spécialisés. Il reflète aussi l’association du riz, des lentilles et des pâtes dans la cuisine urbaine égyptienne moderne.",
      "flavor": "Une base nourrissante et terreuse, relevée par l’acidité fraîche de la tomate, l’ail, le piment et les oignons croustillants, doux et presque noisettés.",
      "technique": "Cuire les composants séparément pour préserver leurs textures. Frire les oignons jusqu’à ce qu’ils soient vraiment croustillants et concentrer suffisamment la sauce pour assaisonner tout le bol.",
      "essentials": [
        "Riz, lentilles brunes et petites pâtes.",
        "Pois chiches pour davantage de texture et de protéines.",
        "Sauce tomate épicée.",
        "Vinaigre à l’ail et oignons frits croustillants, garnitures essentielles."
      ],
      "recipe": {
        "label": "Koshari maison",
        "yield": "6 portions",
        "time": "env. 70 min",
        "ingredients": [
          "250 g de riz",
          "200 g de lentilles brunes",
          "200 g de petites pâtes ou macaronis",
          "1 boîte de pois chiches",
          "4 gros oignons finement émincés",
          "1 boîte de tomates concassées",
          "4 gousses d’ail",
          "2 c. à soupe de vinaigre",
          "cumin et piment",
          "huile neutre"
        ],
        "steps": [
          "Cuire les lentilles jusqu’à ce qu’elles soient presque tendres et cuire le riz séparément ou avec elles selon la méthode préférée.",
          "Cuire les pâtes al dente et réchauffer les pois chiches.",
          "Frire les oignons par fournées jusqu’à ce qu’ils soient bien dorés et croustillants, puis égoutter sur une grille.",
          "Cuire les tomates avec ail, cumin et piment pour obtenir une sauce concentrée ; mélanger un peu d’ail et de vinaigre pour une sauce acidulée.",
          "Disposer dans les bols des couches de riz, lentilles, pâtes et pois chiches, puis sauce tomate, vinaigre et beaucoup d’oignons croustillants."
        ]
      },
      "variants": [
        "Les proportions de riz, lentilles et pâtes varient selon les établissements.",
        "La sauce pimentée peut être servie à part pour ajuster le piquant.",
        "Certaines versions associent des vermicelles au riz."
      ],
      "serving": [
        "Servir chaud en couches pour préserver le croustillant des oignons.",
        "Du vinaigre et de la sauce pimentée supplémentaires sont souvent proposés à table."
      ],
      "commonMistakes": [
        "Cuire tous les féculents ensemble et obtenir des textures irrégulières.",
        "Des oignons seulement mous et bruns, plutôt que croustillants.",
        "Une sauce tomate trop douce pour se distinguer de la quantité de riz et de pâtes."
      ]
    },
    "pt": {
      "overview": "O koshari é uma refeição em camadas na qual alimentos básicos económicos ganham contraste com molhos e coberturas. Arroz, lentilhas e massa são suaves e saciantes; molho de tomate condimentado, vinagre de alho e cebola escura e estaladiça dão caráter.",
      "history": "O koshari é considerado um dos pratos nacionais mais conhecidos do Egito, associado à comida de rua económica e a estabelecimentos especializados. Reflete também a combinação de arroz, lentilhas e massa na cozinha urbana egípcia moderna.",
      "flavor": "Base saciante e terrosa com acidez fresca do tomate, alho, malagueta e cebola estaladiça, doce e quase com sabor a frutos secos.",
      "technique": "Cozer os componentes separadamente para manter as texturas próprias. Fritar as cebolas até ficarem realmente estaladiças e concentrar o molho o suficiente para temperar toda a taça.",
      "essentials": [
        "Arroz, lentilhas castanhas e massa pequena.",
        "Grão-de-bico para textura e proteína adicionais.",
        "Molho de tomate condimentado.",
        "Vinagre de alho e cebola frita estaladiça como coberturas essenciais."
      ],
      "recipe": {
        "label": "Koshari caseiro",
        "yield": "6 porções",
        "time": "cerca de 70 min",
        "ingredients": [
          "250 g de arroz",
          "200 g de lentilhas castanhas",
          "200 g de massa pequena ou macarrão",
          "1 lata de grão-de-bico",
          "4 cebolas grandes em fatias finas",
          "1 lata de tomate picado",
          "4 dentes de alho",
          "2 colheres de sopa de vinagre",
          "cominhos e malagueta",
          "óleo neutro"
        ],
        "steps": [
          "Cozer as lentilhas até estarem quase tenras e cozer o arroz separadamente ou com elas, segundo o método preferido.",
          "Cozer a massa al dente e aquecer o grão-de-bico.",
          "Fritar a cebola em porções até ficar bem dourada e estaladiça e escorrer numa grelha.",
          "Cozinhar tomate com alho, cominhos e malagueta até obter um molho concentrado; misturar um pouco de alho e vinagre para um tempero ácido.",
          "Dispor em camadas arroz, lentilhas, massa e grão-de-bico nas taças, seguidos de molho de tomate, vinagre e bastante cebola estaladiça."
        ]
      },
      "variants": [
        "A proporção de arroz, lentilhas e massa varia entre estabelecimentos.",
        "O molho de malagueta pode ser servido à parte para ajustar o picante.",
        "Algumas versões usam aletria com o arroz."
      ],
      "serving": [
        "Servir quente em camadas para preservar a textura estaladiça da cebola.",
        "Vinagre e molho de malagueta adicionais estão frequentemente disponíveis à mesa."
      ],
      "commonMistakes": [
        "Cozer todos os alimentos ricos em amido juntos, produzindo texturas irregulares.",
        "Cebola apenas mole e castanha, em vez de estaladiça.",
        "Molho de tomate demasiado suave para se destacar perante a quantidade de arroz e massa."
      ]
    },
    "es": {
      "overview": "El koshari es una comida en capas en la que alimentos básicos económicos ganan contraste mediante salsas y coberturas. Arroz, lentejas y pasta son suaves y saciantes; la salsa de tomate especiada, el vinagre con ajo y la cebolla oscura y crujiente aportan carácter.",
      "history": "El koshari se considera uno de los platos nacionales más conocidos de Egipto, asociado con la comida callejera asequible y locales especializados. También refleja la combinación de arroz, lentejas y pasta en la cocina urbana egipcia moderna.",
      "flavor": "Base saciante y terrosa con acidez fresca del tomate, ajo, chile y cebolla crujiente, dulce y casi con notas de frutos secos.",
      "technique": "Cocer los componentes por separado para conservar sus texturas. Freír la cebolla hasta que esté realmente crujiente y concentrar la salsa lo suficiente para condimentar todo el bol.",
      "essentials": [
        "Arroz, lentejas pardas y pasta pequeña.",
        "Garbanzos para aportar textura y proteínas adicionales.",
        "Salsa de tomate especiada.",
        "Vinagre con ajo y cebolla frita crujiente como coberturas esenciales."
      ],
      "recipe": {
        "label": "Koshari casero",
        "yield": "6 raciones",
        "time": "aprox. 70 min",
        "ingredients": [
          "250 g de arroz",
          "200 g de lentejas pardas",
          "200 g de pasta pequeña o macarrones",
          "1 lata de garbanzos",
          "4 cebollas grandes en rodajas finas",
          "1 lata de tomates troceados",
          "4 dientes de ajo",
          "2 cucharadas de vinagre",
          "comino y chile",
          "aceite neutro"
        ],
        "steps": [
          "Cocer las lentejas hasta que estén casi tiernas y cocer el arroz por separado o junto a ellas según el método preferido.",
          "Cocer la pasta al dente y calentar los garbanzos.",
          "Freír la cebolla en tandas hasta que esté bien dorada y crujiente y escurrir sobre una rejilla.",
          "Cocinar el tomate con ajo, comino y chile hasta obtener una salsa concentrada; mezclar un poco de ajo y vinagre para un aliño ácido.",
          "Disponer capas de arroz, lentejas, pasta y garbanzos en los boles, seguidas de salsa de tomate, vinagre y abundante cebolla crujiente."
        ]
      },
      "variants": [
        "La proporción de arroz, lentejas y pasta varía entre locales.",
        "La salsa de chile puede servirse aparte para ajustar el picante.",
        "Algunas versiones utilizan fideos finos con el arroz."
      ],
      "serving": [
        "Servir caliente en capas para conservar la textura crujiente de la cebolla.",
        "Suele haber vinagre y salsa de chile adicionales en la mesa."
      ],
      "commonMistakes": [
        "Cocer todos los alimentos ricos en almidón juntos y obtener texturas desiguales.",
        "Cebolla simplemente blanda y dorada, en vez de crujiente.",
        "Salsa de tomate demasiado suave para destacar frente a la cantidad de arroz y pasta."
      ]
    },
    "de": {
      "overview": "Koshari ist ein geschichtetes Gericht, bei dem preiswerte Grundzutaten durch Saucen und Garnituren Kontrast erhalten. Reis, Linsen und Nudeln sind mild und sättigend; gewürzte Tomatensauce, säuerlicher Knoblauchessig und dunkle knusprige Zwiebeln geben Charakter.",
      "history": "Koshari gilt als eines der bekanntesten ägyptischen Nationalgerichte und ist eng mit erschwinglichem Streetfood und spezialisierten Lokalen verbunden. Es spiegelt auch die Verbindung von Reis, Linsen und Nudeln in der modernen ägyptischen Stadtküche wider.",
      "flavor": "Sättigende, erdige Grundlage mit frischer Tomatensäure, Knoblauch, Chili und süßlichen, fast nussigen Röstzwiebeln.",
      "technique": "Komponenten getrennt garen, damit ihre jeweilige Textur erhalten bleibt. Zwiebeln wirklich knusprig braten und die Sauce ausreichend konzentrieren, um die ganze Schüssel zu würzen.",
      "essentials": [
        "Reis, braune Linsen und kleine Nudelformen.",
        "Kichererbsen für zusätzliche Textur und Eiweiß.",
        "Gewürzte Tomatensauce.",
        "Knoblauchessig und knusprige Röstzwiebeln als wesentliche Garnituren."
      ],
      "recipe": {
        "label": "Hausgemachtes Koshari",
        "yield": "6 Portionen",
        "time": "ca. 70 Min.",
        "ingredients": [
          "250 g Reis",
          "200 g braune Linsen",
          "200 g kleine Nudeln oder Makkaroni",
          "1 Dose Kichererbsen",
          "4 große Zwiebeln, dünn geschnitten",
          "1 Dose gehackte Tomaten",
          "4 Knoblauchzehen",
          "2 EL Essig",
          "Kreuzkümmel und Chili",
          "neutrales Öl"
        ],
        "steps": [
          "Linsen fast weich garen und den Reis je nach bevorzugter Methode separat oder gemeinsam mit ihnen kochen.",
          "Nudeln al dente kochen und Kichererbsen erwärmen.",
          "Zwiebeln portionsweise kräftig goldbraun und knusprig braten und auf einem Gitter abtropfen lassen.",
          "Tomaten mit Knoblauch, Kreuzkümmel und Chili zu einer konzentrierten Sauce einkochen; etwas Knoblauch und Essig zu einer säuerlichen Würzsauce mischen.",
          "Reis, Linsen, Nudeln und Kichererbsen in Schüsseln schichten, dann Tomatensauce, Essig und reichlich knusprige Zwiebeln daraufgeben."
        ]
      },
      "variants": [
        "Das Verhältnis von Reis, Linsen und Nudeln variiert je nach Lokal.",
        "Chilisauce kann separat für individuell dosierte Schärfe serviert werden.",
        "Manche Varianten verwenden Fadennudeln zum Reis."
      ],
      "serving": [
        "Warm in Schichten servieren, damit die Zwiebeln knusprig bleiben.",
        "Zusätzlicher Essig und Chilisauce stehen häufig auf dem Tisch."
      ],
      "commonMistakes": [
        "Alle stärkehaltigen Zutaten zusammen garen und ungleichmäßige Texturen erhalten.",
        "Zwiebeln, die nur weich und braun statt knusprig sind.",
        "Zu milde Tomatensauce, die sich gegen die Menge an Reis und Nudeln nicht durchsetzt."
      ]
    }
  },
  "pide": {
    "fr": {
      "overview": "Le pide associe une pâte levée souple et légèrement élastique à des garnitures cuites avec elle. Les bords se replient autour de la garniture en forme de bateau, retenant les jus et le fromage fondu sans former une tourte fermée.",
      "history": "Le pide existe sous de nombreuses formes régionales en Turquie et occupe une place importante dans les boulangeries et restaurants. Le nom peut aussi désigner le pain plus généralement, mais à l’étranger il désigne souvent les versions allongées et garnies.",
      "flavor": "La pâte grillée et les bords dorés rencontrent le fromage salé, la viande épicée ou les légumes. Le beurre et l’œuf enrichissent certaines versions.",
      "technique": "La pâte doit s’étirer finement au centre tout en conservant des bords plus épais. Une surface de cuisson très chaude dore rapidement la base avant que la garniture ne sèche.",
      "essentials": [
        "Pâte levée extensible.",
        "Forme allongée ou en bateau.",
        "Garnitures de fromage, viande, légumes ou combinaisons.",
        "Four très chaud et surface de cuisson chaude."
      ],
      "recipe": {
        "label": "Pide au fromage et aux herbes",
        "yield": "4 pides",
        "time": "env. 90 min",
        "ingredients": [
          "500 g de farine de blé",
          "7 g de levure boulangère sèche",
          "3 dl d’eau tiède",
          "1 c. à café de sucre",
          "1,5 c. à café de sel",
          "2 c. à soupe d’huile d’olive",
          "300 g de mozzarella râpée ou de fromage blanc doux",
          "150 g de feta",
          "persil",
          "1 œuf pour badigeonner, facultatif"
        ],
        "steps": [
          "Pétrir la pâte jusqu’à ce qu’elle soit lisse et souple, puis laisser lever jusqu’à ce qu’elle ait presque doublé de volume.",
          "Diviser en quatre portions et étirer chacune en un long ovale.",
          "Répartir le fromage et les herbes au centre, en laissant un bord de 2–3 cm.",
          "Replier les bords et pincer les extrémités ensemble pour former un bateau.",
          "Cuire sur une pierre ou une plaque très chaude jusqu’à ce que la base dore et que le fromage bouillonne ; badigeonner légèrement le bord après cuisson si souhaité."
        ]
      },
      "variants": [
        "Kaşarlı pide au fromage.",
        "Kıymalı pide à la viande hachée épicée.",
        "Kuşbaşılı pide aux petits morceaux de viande.",
        "On peut casser un œuf sur certaines versions vers la fin de la cuisson."
      ],
      "serving": [
        "Souvent coupé transversalement et servi chaud.",
        "Salade fraîche, citron ou ayran conviennent aux versions riches en viande et fromage."
      ],
      "commonMistakes": [
        "Trop de garniture, qui détrempe la base.",
        "Température de cuisson trop basse, qui dessèche la pâte avant qu’elle dore.",
        "Bord trop épais, lourd et semblable à du pain."
      ]
    },
    "pt": {
      "overview": "O pide combina massa levedada macia e ligeiramente elástica com coberturas que são assadas em conjunto. As bordas dobram-se sobre o recheio em forma de barco, mantendo os sucos e o queijo derretido no interior sem fechar a massa como uma empada.",
      "history": "O pide existe em muitas formas regionais turcas e é importante nas padarias e restaurantes. O nome pode também designar pão de forma mais abrangente, mas internacionalmente refere-se frequentemente às versões alongadas com cobertura.",
      "flavor": "Massa tostada e bordas douradas combinam com queijo salgado, carne condimentada ou legumes. Manteiga e ovo dão riqueza a algumas versões.",
      "technique": "A massa deve esticar finamente no centro, mantendo as bordas mais grossas. Uma superfície de cozedura muito quente aloura rapidamente a base antes de a cobertura secar.",
      "essentials": [
        "Massa levedada elástica.",
        "Forma alongada ou de barco.",
        "Coberturas de queijo, carne, legumes ou combinações.",
        "Forno a temperatura elevada e superfície de cozedura quente."
      ],
      "recipe": {
        "label": "Pide com queijo e ervas",
        "yield": "4 pides",
        "time": "cerca de 90 min",
        "ingredients": [
          "500 g de farinha de trigo",
          "7 g de fermento de padeiro seco",
          "3 dl de água morna",
          "1 colher de chá de açúcar",
          "1,5 colheres de chá de sal",
          "2 colheres de sopa de azeite",
          "300 g de mozzarella ralada ou queijo branco suave",
          "150 g de feta",
          "salsa",
          "1 ovo para pincelar, opcional"
        ],
        "steps": [
          "Amassar até obter uma massa lisa e maleável e deixar levedar até quase duplicar de volume.",
          "Dividir em quatro porções e estender cada uma num oval comprido.",
          "Distribuir queijo e ervas no centro, deixando uma borda de 2–3 cm.",
          "Dobrar as bordas para dentro e unir as extremidades para formar um barco.",
          "Assar numa pedra ou tabuleiro muito quente até a base alourar e o queijo borbulhar; pincelar ligeiramente a borda depois de assar, se desejado."
        ]
      },
      "variants": [
        "Kaşarlı pide com queijo.",
        "Kıymalı pide com carne picada condimentada.",
        "Kuşbaşılı pide com pequenos pedaços de carne.",
        "Pode partir-se um ovo sobre algumas versões perto do final da cozedura."
      ],
      "serving": [
        "Frequentemente cortado transversalmente e servido quente.",
        "Salada fresca, limão ou ayran combinam com as versões ricas em carne e queijo."
      ],
      "commonMistakes": [
        "Demasiada cobertura, deixando a base húmida.",
        "Temperatura demasiado baixa, secando a massa antes de alourar.",
        "Borda demasiado grossa, pesada e semelhante a pão."
      ]
    },
    "es": {
      "overview": "El pide combina masa fermentada suave y ligeramente elástica con coberturas que se hornean juntas. Los bordes se doblan sobre el relleno en forma de barco, reteniendo los jugos y el queso fundido sin formar una empanada cerrada.",
      "history": "El pide existe en muchas formas regionales turcas y es importante en panaderías y restaurantes. El nombre también puede referirse al pan en sentido más amplio, pero internacionalmente suele designar las versiones alargadas con cobertura.",
      "flavor": "Masa tostada y bordes dorados se combinan con queso salado, carne especiada o verduras. La mantequilla y el huevo aportan riqueza en algunas versiones.",
      "technique": "La masa debe estirarse fina en el centro y mantener bordes más gruesos. Una superficie de horneado muy caliente dora rápidamente la base antes de que la cobertura se seque.",
      "essentials": [
        "Masa fermentada elástica.",
        "Forma alargada o de barco.",
        "Coberturas de queso, carne, verduras o combinaciones.",
        "Temperatura de horno elevada y superficie de horneado caliente."
      ],
      "recipe": {
        "label": "Pide con queso y hierbas",
        "yield": "4 pides",
        "time": "aprox. 90 min",
        "ingredients": [
          "500 g de harina de trigo",
          "7 g de levadura seca de panadería",
          "3 dl de agua tibia",
          "1 cucharadita de azúcar",
          "1,5 cucharaditas de sal",
          "2 cucharadas de aceite de oliva",
          "300 g de mozzarella rallada o queso blanco suave",
          "150 g de feta",
          "perejil",
          "1 huevo para pincelar, opcional"
        ],
        "steps": [
          "Amasar hasta obtener una masa lisa y flexible y dejar levar hasta que casi duplique su volumen.",
          "Dividir en cuatro porciones y estirar cada una en un óvalo largo.",
          "Distribuir el queso y las hierbas en el centro, dejando un borde de 2–3 cm.",
          "Doblar los bordes hacia dentro y unir los extremos para formar un barco.",
          "Hornear sobre una piedra o bandeja muy caliente hasta que la base se dore y el queso burbujee; pincelar ligeramente el borde después de hornear si se desea."
        ]
      },
      "variants": [
        "Kaşarlı pide con queso.",
        "Kıymalı pide con carne picada especiada.",
        "Kuşbaşılı pide con pequeños trozos de carne.",
        "En algunas versiones puede cascarse un huevo hacia el final del horneado."
      ],
      "serving": [
        "Suele cortarse transversalmente y servirse caliente.",
        "Ensalada fresca, limón o ayran acompañan bien las versiones ricas en carne y queso."
      ],
      "commonMistakes": [
        "Demasiada cobertura, que humedece la base.",
        "Temperatura demasiado baja, que seca la masa antes de dorarla.",
        "Borde excesivamente grueso, pesado y parecido al pan."
      ]
    },
    "de": {
      "overview": "Pide verbindet weichen, leicht elastischen Hefeteig mit gemeinsam gebackenen Belägen. Die Ränder werden in Bootsform über die Füllung geklappt und halten Saft und geschmolzenen Käse fest, ohne eine geschlossene Teigtasche zu bilden.",
      "history": "Pide existiert in vielen regionalen türkischen Formen und ist in Bäckereien und Restaurants wichtig. Der Name kann auch allgemeiner Brot bezeichnen, international sind damit aber häufig längliche belegte Varianten gemeint.",
      "flavor": "Gerösteter Teig und gebräunte Ränder treffen auf salzigen Käse, gewürztes Fleisch oder Gemüse. Butter und Ei machen manche Varianten reichhaltiger.",
      "technique": "Der Teig muss sich in der Mitte dünn ausziehen lassen und dickere Ränder behalten. Eine sehr heiße Backfläche bräunt den Boden schnell, bevor der Belag austrocknet.",
      "essentials": [
        "Dehnbarer Hefeteig.",
        "Längliche oder bootsförmige Form.",
        "Beläge aus Käse, Fleisch, Gemüse oder Kombinationen.",
        "Hohe Ofentemperatur und heiße Backfläche."
      ],
      "recipe": {
        "label": "Pide mit Käse und Kräutern",
        "yield": "4 Pide",
        "time": "ca. 90 Min.",
        "ingredients": [
          "500 g Weizenmehl",
          "7 g Trockenhefe",
          "3 dl lauwarmes Wasser",
          "1 TL Zucker",
          "1,5 TL Salz",
          "2 EL Olivenöl",
          "300 g geriebener Mozzarella oder milder Weißkäse",
          "150 g Feta",
          "Petersilie",
          "1 Ei zum Bestreichen, optional"
        ],
        "steps": [
          "Teig glatt und geschmeidig kneten und gehen lassen, bis er sich fast verdoppelt hat.",
          "In vier Portionen teilen und jede zu einem langen Oval ziehen.",
          "Käse und Kräuter in der Mitte verteilen und einen Rand von 2–3 cm frei lassen.",
          "Ränder einklappen und Enden zu einer Bootsform zusammendrücken.",
          "Auf einem sehr heißen Stein oder Blech backen, bis der Boden gebräunt ist und der Käse Blasen wirft; den Rand nach dem Backen nach Wunsch leicht bestreichen."
        ]
      },
      "variants": [
        "Kaşarlı Pide mit Käse.",
        "Kıymalı Pide mit gewürztem Hackfleisch.",
        "Kuşbaşılı Pide mit kleinen Fleischstücken.",
        "Bei manchen Varianten kann gegen Ende des Backens ein Ei daraufgeschlagen werden."
      ],
      "serving": [
        "Häufig quer in Stücke geschnitten und heiß serviert.",
        "Frischer Salat, Zitrone oder Ayran passen zu reichhaltigen Fleisch- und Käsevarianten."
      ],
      "commonMistakes": [
        "Zu viel Belag, wodurch der Boden nass wird.",
        "Zu niedrige Backtemperatur, die den Teig vor dem Bräunen austrocknet.",
        "Ein zu dicker Rand, der schwer und brotartig wird."
      ]
    }
  },
  "birria": {
    "fr": {
      "overview": "La birria repose sur une cuisson lente et une sauce ou un bouillon à base de piments séchés, d’épices et de la gélatine de la viande. La quesabirria moderne, populaire à l’étranger, est une manière de la servir, non sa définition entière.",
      "history": "La birria est particulièrement associée au Jalisco et traditionnellement préparée avec de la chèvre, bien que le bœuf et d’autres viandes soient courants. Elle se sert lors de fêtes, dans les restaurants spécialisés et les stands de rue.",
      "flavor": "Saveur profonde et chaleureuse dominée par les piments, avec de l’acidité, des notes de fruits secs et l’umami de la viande mijotée et du bouillon.",
      "technique": "Griller et faire tremper les piments secs avant de les mixer en marinade. Cuire lentement la viande jusqu’à ce qu’elle s’effiloche, puis dégraisser et ajuster séparément le bouillon pour qu’il soit intense sans lourdeur.",
      "essentials": [
        "Viande adaptée à la cuisson longue, comme l’épaule, le paleron ou la chèvre.",
        "Piments mexicains séchés comme le guajillo et l’ancho.",
        "Épices, vinaigre et aromates dans la marinade.",
        "Consomé ou bouillon de cuisson servi avec la viande."
      ],
      "recipe": {
        "label": "Ragoût de bœuf inspiré de la birria",
        "yield": "6 portions",
        "time": "env. 4 heures",
        "ingredients": [
          "1,5 kg de paleron ou d’épaule de bœuf",
          "4 piments guajillo",
          "2 piments ancho",
          "3 gousses d’ail",
          "1 oignon",
          "2 c. à soupe de vinaigre",
          "1 c. à café de cumin",
          "1/2 c. à café de cannelle",
          "1 c. à café d’origan",
          "1 l de bouillon de bœuf",
          "citron vert, oignon et coriandre"
        ],
        "steps": [
          "Griller brièvement les piments secs, retirer les graines et faire tremper dans l’eau chaude.",
          "Mixer piments, ail, oignon, vinaigre et épices en une marinade lisse.",
          "Faire dorer la viande, couvrir de marinade et de bouillon et braiser très doucement jusqu’à ce qu’elle se défasse.",
          "Retirer la viande, filtrer ou ajuster le bouillon et retirer l’excès de graisse selon le goût.",
          "Effilocher la viande et servir dans le bouillon ou des tortillas chaudes avec oignon, coriandre et citron vert."
        ]
      },
      "variants": [
        "Versions traditionnelles à la chèvre.",
        "Birria de bœuf, très courante aujourd’hui.",
        "Tacos quesabirria au fromage, frits dans la graisse du bouillon.",
        "Birria servie en soupe ou ragoût avec consomé."
      ],
      "serving": [
        "Citron vert, oignon haché et coriandre apportent de la fraîcheur.",
        "Le consomé peut être servi dans une tasse à part pour y tremper les tacos."
      ],
      "commonMistakes": [
        "Cuisson trop courte, donnant une viande dure.",
        "Sauce amère à cause de piments secs brûlés.",
        "Trop de graisse dans le consomé sans équilibre suffisant d’acidité et d’épices."
      ]
    },
    "pt": {
      "overview": "A birria assenta na cozedura lenta e num molho ou caldo de malaguetas secas, especiarias e gelatina da própria carne. A quesabirria moderna, popular internacionalmente, é uma forma de servir, não a definição completa.",
      "history": "A birria está especialmente associada a Jalisco e é tradicionalmente preparada com carne de cabra, embora a carne de vaca e outras carnes sejam comuns. É servida em festas, restaurantes especializados e bancas de rua.",
      "flavor": "Sabor profundo e quente, dominado por malaguetas, com acidez, notas de frutos secos das malaguetas e umami da carne cozinhada lentamente e do caldo.",
      "technique": "Tostar e demolhar as malaguetas secas antes de triturar para a marinada. Cozinhar lentamente a carne até se desfiar e depois retirar a gordura e ajustar o caldo separadamente para ficar intenso sem ser pesado.",
      "essentials": [
        "Carne adequada a cozedura prolongada, como pá de vaca ou carne de cabra.",
        "Malaguetas mexicanas secas como guajillo e ancho.",
        "Especiarias, vinagre e aromáticos na marinada.",
        "Consomé ou caldo de cozedura servido com a carne."
      ],
      "recipe": {
        "label": "Guisado de vaca inspirado na birria",
        "yield": "6 porções",
        "time": "cerca de 4 horas",
        "ingredients": [
          "1,5 kg de pá ou acém de vaca",
          "4 malaguetas guajillo",
          "2 malaguetas ancho",
          "3 dentes de alho",
          "1 cebola",
          "2 colheres de sopa de vinagre",
          "1 colher de chá de cominhos",
          "1/2 colher de chá de canela",
          "1 colher de chá de orégãos",
          "1 l de caldo de carne",
          "lima, cebola e coentros"
        ],
        "steps": [
          "Tostar brevemente as malaguetas secas, retirar as sementes e demolhar em água quente.",
          "Triturar malaguetas, alho, cebola, vinagre e especiarias até obter uma marinada lisa.",
          "Alourar a carne, cobrir com marinada e caldo e estufar muito suavemente até se desfazer.",
          "Retirar a carne, coar ou ajustar o caldo e retirar o excesso de gordura a gosto.",
          "Desfiar a carne e servir no caldo ou em tortilhas quentes com cebola, coentros e lima."
        ]
      },
      "variants": [
        "Versões tradicionais de carne de cabra.",
        "Birria de vaca, muito comum nas versões modernas.",
        "Tacos quesabirria com queijo, fritos na gordura do caldo.",
        "Birria servida como sopa ou guisado com consomé."
      ],
      "serving": [
        "Lima, cebola picada e coentros dão frescura.",
        "O consomé pode ser servido numa taça separada para mergulhar os tacos."
      ],
      "commonMistakes": [
        "Tempo de cozedura insuficiente, deixando a carne dura.",
        "Molho amargo por queimar demasiado as malaguetas secas.",
        "Demasiada gordura no consomé sem equilíbrio suficiente de acidez e especiarias."
      ]
    },
    "es": {
      "overview": "La birria se basa en la cocción lenta y una salsa o caldo de chiles secos, especias y gelatina de la propia carne. La quesabirria moderna, popular internacionalmente, es una forma de servirla, no su definición completa.",
      "history": "La birria se asocia especialmente con Jalisco y tradicionalmente suele elaborarse con chivo, aunque la carne de vacuno y otras carnes están muy extendidas. Se sirve en celebraciones, restaurantes especializados y puestos callejeros.",
      "flavor": "Sabor profundo y cálido dominado por los chiles, con acidez, notas de fruta seca de los chiles y abundante umami de la carne cocida lentamente y del caldo.",
      "technique": "Tostar y remojar los chiles secos antes de triturarlos para el adobo. Cocinar la carne lentamente hasta que se deshaga; desgrasar y ajustar el caldo por separado para que sea intenso sin resultar pesado.",
      "essentials": [
        "Carne adecuada para cocción prolongada, como espaldilla, aguja o chivo.",
        "Chiles mexicanos secos como guajillo y ancho.",
        "Especias, vinagre y aromáticos en el adobo.",
        "Consomé o caldo de cocción servido con la carne."
      ],
      "recipe": {
        "label": "Guiso de res inspirado en la birria",
        "yield": "6 raciones",
        "time": "aprox. 4 horas",
        "ingredients": [
          "1,5 kg de aguja o espaldilla de res",
          "4 chiles guajillo",
          "2 chiles ancho",
          "3 dientes de ajo",
          "1 cebolla",
          "2 cucharadas de vinagre",
          "1 cucharadita de comino",
          "1/2 cucharadita de canela",
          "1 cucharadita de orégano",
          "1 l de caldo de res",
          "lima, cebolla y cilantro"
        ],
        "steps": [
          "Tostar brevemente los chiles secos, retirar las semillas y remojarlos en agua caliente.",
          "Triturar chiles, ajo, cebolla, vinagre y especias hasta obtener un adobo homogéneo.",
          "Dorar la carne, cubrirla con el adobo y caldo y guisar a fuego muy bajo hasta que se deshaga.",
          "Retirar la carne, colar o ajustar el caldo y retirar el exceso de grasa al gusto.",
          "Deshebrar la carne y servir en el caldo o en tortillas calientes con cebolla, cilantro y lima."
        ]
      },
      "variants": [
        "Versiones tradicionales de chivo.",
        "Birria de res, muy común en las versiones modernas.",
        "Tacos de quesabirria con queso, fritos en grasa del caldo.",
        "Birria servida como sopa o guiso con consomé."
      ],
      "serving": [
        "Lima, cebolla picada y cilantro aportan frescura.",
        "El consomé puede servirse en una taza aparte para mojar los tacos."
      ],
      "commonMistakes": [
        "Tiempo de cocción insuficiente, que deja la carne dura.",
        "Salsa amarga por quemar demasiado los chiles secos.",
        "Demasiada grasa en el consomé sin suficiente equilibrio de acidez y especias."
      ]
    },
    "de": {
      "overview": "Birria lebt vom langsamen Garen und einer Sauce oder Brühe aus getrockneten Chilis, Gewürzen und der Gelatine des Fleisches. Die international beliebte moderne Quesabirria ist eine Servierform, nicht die gesamte Definition.",
      "history": "Birria wird besonders mit Jalisco verbunden und traditionell oft mit Ziegenfleisch zubereitet, obwohl Rind und andere Fleischsorten verbreitet sind. Sie wird bei Festen, in spezialisierten Restaurants und an Streetfood-Ständen serviert.",
      "flavor": "Tief, wärmend und von Chilis geprägt, mit Säure, Trockenfruchtnoten der Chilis und reichlich Umami aus langsam gegartem Fleisch und Brühe.",
      "technique": "Getrocknete Chilis rösten und einweichen, bevor sie zur Marinade püriert werden. Fleisch langsam garen, bis es zerfällt; Brühe separat entfetten und abschmecken, damit sie intensiv bleibt, ohne schwer zu wirken.",
      "essentials": [
        "Fleisch zum langen Garen, etwa Schulter, Rindernacken oder Ziege.",
        "Getrocknete mexikanische Chilis wie Guajillo und Ancho.",
        "Gewürze, Essig und Aromazutaten in der Marinade.",
        "Consomé oder Garbrühe zum Fleisch."
      ],
      "recipe": {
        "label": "Birria-inspirierter Rindereintopf",
        "yield": "6 Portionen",
        "time": "ca. 4 Stunden",
        "ingredients": [
          "1,5 kg Rindernacken oder -schulter",
          "4 Guajillo-Chilis",
          "2 Ancho-Chilis",
          "3 Knoblauchzehen",
          "1 Zwiebel",
          "2 EL Essig",
          "1 TL Kreuzkümmel",
          "1/2 TL Zimt",
          "1 TL Oregano",
          "1 l Rinderbrühe",
          "Limette, Zwiebel und Koriander"
        ],
        "steps": [
          "Getrocknete Chilis kurz rösten, entkernen und in heißem Wasser einweichen.",
          "Chilis, Knoblauch, Zwiebel, Essig und Gewürze zu einer glatten Marinade pürieren.",
          "Fleisch anbräunen, mit Marinade und Brühe bedecken und sehr sanft schmoren, bis es zerfällt.",
          "Fleisch herausnehmen, Brühe abseihen oder abschmecken und überschüssiges Fett nach Geschmack entfernen.",
          "Fleisch zerpflücken und in der Brühe oder warmen Tortillas mit Zwiebel, Koriander und Limette servieren."
        ]
      },
      "variants": [
        "Traditionelle Varianten mit Ziegenfleisch.",
        "Rindfleisch-Birria, heute sehr verbreitet.",
        "Quesabirria-Tacos mit Käse, im Fett der Brühe gebraten.",
        "Birria als Suppe oder Eintopf mit Consomé."
      ],
      "serving": [
        "Limette, gehackte Zwiebel und Koriander sorgen für Frische.",
        "Consomé kann separat in einer Tasse zum Eintunken der Tacos serviert werden."
      ],
      "commonMistakes": [
        "Zu kurze Garzeit, wodurch das Fleisch zäh bleibt.",
        "Bittere Chilisauce durch stark verbrannte getrocknete Chilis.",
        "Zu viel Fett im Consomé ohne ausreichenden Ausgleich durch Säure und Gewürze."
      ]
    }
  },
  "cochinita-pibil": {
    "fr": {
      "overview": "La cochinita pibil doit sa couleur rouge au roucou de l’achiote et sa fraîcheur aux agrumes acidulés. La viande cuit lentement en milieu humide jusqu’à pouvoir être effilochée, avec des oignons rouges marinés et du piment fort pour le contraste.",
      "history": "Le plat est étroitement associé au Yucatán et aux techniques pibil, dans lesquelles les aliments enveloppés cuisent dans un four de terre. Les versions modernes utilisent souvent un four classique tout en conservant l’achiote, les agrumes et la cuisson lente.",
      "flavor": "L’achiote terreux et poivré, les agrumes, l’ail et les épices chaudes entourent le porc riche, équilibré par l’oignon rouge très acidulé.",
      "technique": "Laisser la marinade pénétrer et cuire la viande bien enveloppée ou couverte pour qu’elle braise dans son propre jus. Une brève chaleur intense en fin de cuisson peut dorer les bords.",
      "essentials": [
        "Épaule ou échine de porc avec assez de graisse et de tissu conjonctif.",
        "Pâte d’achiote ou recado rojo à base de roucou.",
        "Agrumes acidulés et ail.",
        "Oignon rouge mariné et piment fort en garniture fraîche."
      ],
      "recipe": {
        "label": "Cochinita pibil au four",
        "yield": "6 portions",
        "time": "env. 4 heures + marinade",
        "ingredients": [
          "1,5 kg d’épaule de porc",
          "100 g de pâte d’achiote",
          "1,5 dl de jus d’orange",
          "0,75 dl de jus de citron vert",
          "4 gousses d’ail",
          "1 c. à café d’origan",
          "1/2 c. à café de cumin",
          "2 oignons rouges",
          "1 dl de vinaigre",
          "tortillas de maïs",
          "habanero selon le goût"
        ],
        "steps": [
          "Mélanger achiote, agrumes, ail et épices et bien frotter le porc avec la marinade.",
          "Laisser mariner au moins quatre heures, idéalement toute la nuit.",
          "Placer la viande dans une cocotte bien couverte ou l’envelopper de papier cuisson et d’aluminium et cuire lentement jusqu’à ce qu’elle s’effiloche facilement.",
          "Émincer finement l’oignon rouge et le faire mariner rapidement dans le vinaigre, le citron vert, le sel et éventuellement le habanero.",
          "Effilocher la viande dans son jus de cuisson et servir dans des tortillas de maïs chaudes avec l’oignon mariné."
        ]
      },
      "variants": [
        "Cuisson pibil traditionnelle dans un four de terre.",
        "Version maison en cocotte bien couverte ou au four.",
        "Tacos, tortas et assiettes utilisant la même base de viande."
      ],
      "serving": [
        "L’oignon rouge mariné n’est pas décoratif : son acidité équilibre la richesse de la viande.",
        "Les tortillas de maïs et la salsa piquante sont des accompagnements naturels."
      ],
      "commonMistakes": [
        "Viande trop maigre qui sèche pendant la cuisson longue.",
        "Acidité insuffisante de la marinade, donnant un goût lourd et terreux.",
        "Jeter le jus de cuisson plutôt que de le réincorporer à la viande."
      ]
    },
    "pt": {
      "overview": "A cochinita pibil recebe a cor vermelha do urucum presente no achiote e a frescura dos citrinos ácidos. A carne cozinha lentamente em ambiente húmido até se poder desfiar, com cebola roxa em conserva e malagueta picante a proporcionar contraste.",
      "history": "O prato está intimamente associado ao Iucatão e às técnicas pibil, nas quais os alimentos embrulhados cozinham num forno de terra. As versões modernas usam frequentemente um forno convencional, mantendo o achiote, os citrinos e a cozedura lenta.",
      "flavor": "Achiote terroso e apimentado, citrinos, alho e especiarias quentes envolvem a carne de porco rica, equilibrada pela cebola roxa muito ácida.",
      "technique": "Deixar a marinada penetrar e cozinhar a carne bem embrulhada ou tapada para estufar nos próprios sucos. Calor intenso durante pouco tempo no final pode alourar as extremidades.",
      "essentials": [
        "Pá ou cachaço de porco com gordura e tecido conjuntivo suficientes.",
        "Pasta de achiote ou recado rojo à base de urucum.",
        "Citrinos ácidos e alho.",
        "Cebola roxa em conserva e malagueta picante como coberturas frescas."
      ],
      "recipe": {
        "label": "Cochinita pibil no forno",
        "yield": "6 porções",
        "time": "cerca de 4 horas + marinada",
        "ingredients": [
          "1,5 kg de pá de porco",
          "100 g de pasta de achiote",
          "1,5 dl de sumo de laranja",
          "0,75 dl de sumo de lima",
          "4 dentes de alho",
          "1 colher de chá de orégãos",
          "1/2 colher de chá de cominhos",
          "2 cebolas roxas",
          "1 dl de vinagre",
          "tortilhas de milho",
          "habanero a gosto"
        ],
        "steps": [
          "Misturar achiote, citrinos, alho e especiarias e esfregar bem a marinada na carne de porco.",
          "Marinar durante pelo menos quatro horas, de preferência durante a noite.",
          "Colocar a carne num tacho bem tapado ou embrulhá-la em papel vegetal e folha de alumínio e cozinhar lentamente até se desfiar facilmente.",
          "Cortar a cebola roxa em fatias finas e marinar rapidamente em vinagre, lima, sal e habanero opcional.",
          "Desfiar a carne nos sucos da cozedura e servir em tortilhas de milho quentes com cebola em conserva."
        ]
      },
      "variants": [
        "Cozedura pibil tradicional em forno de terra.",
        "Versão caseira em tacho bem tapado ou forno.",
        "Tacos, tortas e versões no prato com a mesma base de carne."
      ],
      "serving": [
        "A cebola roxa em conserva é mais do que decoração: a acidez equilibra a riqueza da carne.",
        "Tortilhas de milho e salsa picante são acompanhamentos naturais."
      ],
      "commonMistakes": [
        "Carne demasiado magra, que seca durante a cozedura prolongada.",
        "Acidez insuficiente na marinada, resultando num sabor pesado e terroso.",
        "Descartar os sucos da cozedura em vez de os envolver novamente na carne."
      ]
    },
    "es": {
      "overview": "La cochinita pibil obtiene su color rojo del achiote y su frescura de los cítricos ácidos. La carne se cocina lentamente en condiciones húmedas hasta poder deshebrarla, con cebolla morada encurtida y chile picante como contraste.",
      "history": "El plato está estrechamente asociado con Yucatán y las técnicas pibil, en las que los alimentos envueltos se cocinan en un horno de tierra. Las versiones modernas suelen usar un horno convencional conservando el achiote, los cítricos y la cocción lenta.",
      "flavor": "El achiote terroso y apimentado, los cítricos, el ajo y las especias cálidas envuelven la carne de cerdo, equilibrada por la cebolla morada muy ácida.",
      "technique": "Dejar que penetre el adobo y cocinar la carne bien envuelta o tapada para que se guise en sus propios jugos. Un breve golpe de calor fuerte al final puede dorar los bordes.",
      "essentials": [
        "Espaldilla o cuello de cerdo con suficiente grasa y tejido conjuntivo.",
        "Pasta de achiote o recado rojo a base de achiote.",
        "Cítricos ácidos y ajo.",
        "Cebolla morada encurtida y chile picante como guarniciones frescas."
      ],
      "recipe": {
        "label": "Cochinita pibil al horno",
        "yield": "6 raciones",
        "time": "aprox. 4 horas + marinado",
        "ingredients": [
          "1,5 kg de espaldilla de cerdo",
          "100 g de pasta de achiote",
          "1,5 dl de zumo de naranja",
          "0,75 dl de zumo de lima",
          "4 dientes de ajo",
          "1 cucharadita de orégano",
          "1/2 cucharadita de comino",
          "2 cebollas moradas",
          "1 dl de vinagre",
          "tortillas de maíz",
          "habanero al gusto"
        ],
        "steps": [
          "Mezclar achiote, cítricos, ajo y especias y frotar bien el adobo sobre el cerdo.",
          "Marinar durante al menos cuatro horas, preferiblemente toda la noche.",
          "Colocar la carne en una olla bien tapada o envolverla en papel de horno y aluminio y cocinar lentamente hasta que se deshebre fácilmente.",
          "Cortar la cebolla morada en láminas finas y encurtir rápidamente con vinagre, lima, sal y habanero opcional.",
          "Deshebrar la carne en sus jugos de cocción y servir en tortillas de maíz calientes con cebolla encurtida."
        ]
      },
      "variants": [
        "Cocción pibil tradicional en horno de tierra.",
        "Versión casera en olla bien tapada o en horno.",
        "Tacos, tortas y platos con la misma base de carne."
      ],
      "serving": [
        "La cebolla morada encurtida es más que decoración: su acidez equilibra la riqueza de la carne.",
        "Las tortillas de maíz y la salsa picante son acompañamientos naturales."
      ],
      "commonMistakes": [
        "Carne demasiado magra que se reseca durante la cocción larga.",
        "Acidez insuficiente en el adobo, que produce un sabor pesado y terroso.",
        "Desechar los jugos de cocción en vez de reincorporarlos a la carne."
      ]
    },
    "de": {
      "overview": "Cochinita Pibil erhält die rote Farbe vom Annatto im Achiote und ihre Frische von säuerlichen Zitrusfrüchten. Das Fleisch wird langsam unter feuchten Bedingungen gegart, bis es sich zerpflücken lässt; eingelegte rote Zwiebeln und scharfe Chilis sorgen für Kontrast.",
      "history": "Das Gericht ist eng mit Yucatán und der Pibil-Technik verbunden, bei der eingewickelte Speisen in einem Erdofen garen. Moderne Varianten nutzen häufig einen gewöhnlichen Ofen, behalten aber Achiote, Zitrusfrüchte und langsames Garen bei.",
      "flavor": "Erdiges, pfeffriges Achiote, Zitrusfrüchte, Knoblauch und wärmende Gewürze umgeben reichhaltiges Schweinefleisch, ausgeglichen durch sehr säuerliche rote Zwiebeln.",
      "technique": "Marinade einziehen lassen und das Fleisch fest eingewickelt oder zugedeckt im eigenen Saft schmoren. Kurze starke Hitze am Ende kann die Ränder bräunen.",
      "essentials": [
        "Schweineschulter oder -nacken mit genügend Fett und Bindegewebe.",
        "Achiote-Paste oder Recado Rojo auf Annatto-Basis.",
        "Säuerliche Zitrusfrüchte und Knoblauch.",
        "Eingelegte rote Zwiebeln und scharfe Chilis als frische Garnituren."
      ],
      "recipe": {
        "label": "Cochinita Pibil aus dem Ofen",
        "yield": "6 Portionen",
        "time": "ca. 4 Stunden + Marinierzeit",
        "ingredients": [
          "1,5 kg Schweineschulter",
          "100 g Achiote-Paste",
          "1,5 dl Orangensaft",
          "0,75 dl Limettensaft",
          "4 Knoblauchzehen",
          "1 TL Oregano",
          "1/2 TL Kreuzkümmel",
          "2 rote Zwiebeln",
          "1 dl Essig",
          "Maistortillas",
          "Habanero nach Geschmack"
        ],
        "steps": [
          "Achiote, Zitrussaft, Knoblauch und Gewürze mischen und das Schweinefleisch gründlich mit der Marinade einreiben.",
          "Mindestens vier Stunden, vorzugsweise über Nacht, marinieren.",
          "Fleisch in einen fest zugedeckten Topf geben oder in Backpapier und Folie wickeln und langsam garen, bis es sich leicht zerpflücken lässt.",
          "Rote Zwiebeln dünn schneiden und kurz in Essig, Limette, Salz und optional Habanero einlegen.",
          "Fleisch im eigenen Garsaft zerpflücken und in warmen Maistortillas mit eingelegten Zwiebeln servieren."
        ]
      },
      "variants": [
        "Traditionelles Pibil-Garen im Erdofen.",
        "Hausvariante im fest zugedeckten Topf oder Ofen.",
        "Tacos, Tortas und Tellergerichte mit derselben Fleischbasis."
      ],
      "serving": [
        "Eingelegte rote Zwiebeln sind mehr als Dekoration: Ihre Säure gleicht das reichhaltige Fleisch aus.",
        "Maistortillas und scharfe Salsa sind passende Beilagen."
      ],
      "commonMistakes": [
        "Zu mageres Fleisch, das beim langen Garen austrocknet.",
        "Zu wenig Säure in der Marinade, wodurch ein schwerer, erdiger Geschmack entsteht.",
        "Garsaft wegschütten, statt ihn wieder unter das Fleisch zu mischen."
      ]
    }
  },
  "pozole": {
    "fr": {
      "overview": "Le pozole repose autant sur le maïs que sur le bouillon. Les gros grains de maïs nixtamalisé ont un arôme caractéristique, presque floral, et une texture ferme ; le ragoût chaud est équilibré à table par le chou, le radis, l’oignon, le citron vert, le piment et l’origan.",
      "history": "Le pozole plonge ses racines dans les traditions précolombiennes du maïs et existe sous de nombreuses formes régionales au Mexique. Les pozoles rouge, vert et blanc illustrent les variations d’une même idée selon les piments, les herbes et les techniques locales.",
      "flavor": "Bouillon profond et chaleureux au goût marqué de maïs, relevé au service par une acidité fraîche et la texture des légumes crus.",
      "technique": "Le maïs nixtamalisé doit être parfaitement tendre sans se défaire, et la viande doit mijoter doucement pour préserver la limpidité du bouillon. Ajouter les garnitures à table, pas pendant la cuisson.",
      "essentials": [
        "Maïs nixtamalisé ou maïs à pozole.",
        "Bouillon et souvent porc ou poulet.",
        "Base de piments ou d’herbes selon le style régional.",
        "Nombreuses garnitures fraîches : chou, radis, oignon, citron vert et origan."
      ],
      "recipe": {
        "label": "Ragoût inspiré du pozole rojo",
        "yield": "6 portions",
        "time": "env. 2,5 heures",
        "ingredients": [
          "1,2 kg d’épaule de porc en gros morceaux",
          "2 grandes boîtes de maïs nixtamalisé, rincé",
          "4 piments guajillo",
          "2 piments ancho",
          "1 oignon",
          "4 gousses d’ail",
          "2 l d’eau ou de bouillon",
          "origan",
          "chou et radis",
          "citron vert et tostadas pour servir"
        ],
        "steps": [
          "Faire mijoter doucement le porc, un demi-oignon et l’ail dans le bouillon jusqu’à ce que la viande soit tendre.",
          "Griller et faire tremper les piments puis les mixer avec un peu de bouillon en une sauce lisse.",
          "Filtrer la sauce pimentée dans la marmite et ajouter le maïs nixtamalisé.",
          "Laisser mijoter jusqu’à ce que le maïs soit tendre et les saveurs du bouillon bien mêlées, puis effilocher ou partager la viande.",
          "Servir avec des bols de chou finement émincé, radis, oignon, origan, citron vert et tostadas croustillantes."
        ]
      },
      "variants": [
        "Pozole blanco sans couleur dominante de piments ou d’herbes.",
        "Pozole rojo aux piments rouges séchés.",
        "Pozole verde aux piments verts, herbes et ingrédients régionaux."
      ],
      "serving": [
        "Chaque convive compose son propre équilibre de piquant, d’acidité et de croquant à table.",
        "Les tostadas ou d’autres produits de maïs croustillants apportent de la texture."
      ],
      "commonMistakes": [
        "Utiliser du maïs ordinaire à la place du maïs nixtamalisé et perdre l’essence du plat.",
        "Cuire les garnitures dans le ragoût et perdre leur fraîcheur.",
        "Faire bouillir trop vivement, desséchant la viande et troublant le bouillon."
      ]
    },
    "pt": {
      "overview": "O pozole depende tanto do milho como do caldo. Os grandes grãos de milho nixtamalizado têm um aroma característico, quase floral, e uma textura firme; o guisado quente é equilibrado à mesa com couve, rabanete, cebola, lima, malagueta e orégãos.",
      "history": "O pozole tem raízes profundas nas tradições pré-colombianas do milho e existe em muitas formas regionais no México. Os pozoles vermelho, verde e branco mostram como a mesma ideia varia com as malaguetas, ervas e técnicas locais.",
      "flavor": "Caldo profundo e reconfortante com sabor marcado a milho, realçado ao servir pela acidez fresca e pela textura dos legumes crus.",
      "technique": "O milho nixtamalizado deve ficar completamente tenro sem se desfazer, e a carne deve cozinhar suavemente para manter o caldo límpido. Juntar as guarnições à mesa, não durante a cozedura.",
      "essentials": [
        "Milho nixtamalizado ou milho para pozole.",
        "Caldo e frequentemente carne de porco ou frango.",
        "Base de malaguetas ou ervas conforme o estilo regional.",
        "Muitas guarnições frescas: couve, rabanete, cebola, lima e orégãos."
      ],
      "recipe": {
        "label": "Guisado inspirado no pozole rojo",
        "yield": "6 porções",
        "time": "cerca de 2,5 horas",
        "ingredients": [
          "1,2 kg de pá de porco em pedaços grandes",
          "2 latas grandes de milho nixtamalizado, lavado",
          "4 malaguetas guajillo",
          "2 malaguetas ancho",
          "1 cebola",
          "4 dentes de alho",
          "2 l de água ou caldo",
          "orégãos",
          "couve e rabanete",
          "lima e tostadas para servir"
        ],
        "steps": [
          "Cozinhar suavemente o porco, meia cebola e o alho no caldo até a carne ficar tenra.",
          "Tostar e demolhar as malaguetas e triturar com um pouco de caldo até obter um molho liso.",
          "Coar o molho de malagueta para o tacho e juntar o milho nixtamalizado.",
          "Cozinhar em lume brando até o milho ficar tenro e os sabores do caldo se fundirem, depois desfiar ou dividir a carne.",
          "Servir com taças de couve finamente cortada, rabanete, cebola, orégãos, lima e tostadas estaladiças."
        ]
      },
      "variants": [
        "Pozole blanco sem cor dominante de malaguetas ou ervas.",
        "Pozole rojo com malaguetas vermelhas secas.",
        "Pozole verde com malaguetas verdes, ervas e ingredientes regionais."
      ],
      "serving": [
        "Cada pessoa cria à mesa o seu próprio equilíbrio de picante, acidez e textura estaladiça.",
        "Tostadas ou outros produtos de milho estaladiços acrescentam textura."
      ],
      "commonMistakes": [
        "Usar milho comum em vez de milho nixtamalizado e perder a essência do prato.",
        "Cozinhar as guarnições no guisado e perder a frescura.",
        "Ferver demasiado vigorosamente, secando a carne e tornando o caldo turvo."
      ]
    },
    "es": {
      "overview": "El pozole depende tanto del maíz como del caldo. Los grandes granos de maíz nixtamalizado tienen un aroma característico, casi floral, y una textura firme; el guiso caliente se equilibra en la mesa con col, rábano, cebolla, lima, chile y orégano.",
      "history": "El pozole tiene raíces profundas en las tradiciones precolombinas del maíz y existe en muchas formas regionales de México. Los pozoles rojo, verde y blanco muestran cómo la misma idea cambia con los chiles, las hierbas y las técnicas locales.",
      "flavor": "Caldo profundo y reconfortante con marcado sabor a maíz, realzado al servir por la acidez fresca y la textura de las verduras crudas.",
      "technique": "El maíz nixtamalizado debe quedar completamente tierno sin deshacerse, y la carne debe cocerse suavemente para mantener el caldo claro. Añadir las guarniciones en la mesa, no durante la cocción.",
      "essentials": [
        "Maíz nixtamalizado o maíz pozolero.",
        "Caldo y a menudo cerdo o pollo.",
        "Base de chiles o hierbas según el estilo regional.",
        "Abundantes guarniciones frescas: col, rábano, cebolla, lima y orégano."
      ],
      "recipe": {
        "label": "Guiso inspirado en el pozole rojo",
        "yield": "6 raciones",
        "time": "aprox. 2,5 horas",
        "ingredients": [
          "1,2 kg de espaldilla de cerdo en trozos grandes",
          "2 latas grandes de maíz pozolero, enjuagado",
          "4 chiles guajillo",
          "2 chiles ancho",
          "1 cebolla",
          "4 dientes de ajo",
          "2 l de agua o caldo",
          "orégano",
          "col y rábano",
          "lima y tostadas para servir"
        ],
        "steps": [
          "Cocer suavemente el cerdo, media cebolla y el ajo en el caldo hasta que la carne esté tierna.",
          "Tostar y remojar los chiles y triturarlos con un poco de caldo hasta obtener una salsa lisa.",
          "Colar la salsa de chile en la olla y añadir el maíz pozolero.",
          "Cocer a fuego lento hasta que el maíz esté tierno y los sabores del caldo se integren; después deshebrar o repartir la carne.",
          "Servir con boles de col finamente cortada, rábano, cebolla, orégano, lima y tostadas crujientes."
        ]
      },
      "variants": [
        "Pozole blanco sin color dominante de chiles o hierbas.",
        "Pozole rojo con chiles rojos secos.",
        "Pozole verde con chiles verdes, hierbas e ingredientes regionales."
      ],
      "serving": [
        "Cada comensal crea su propio equilibrio de picante, acidez y textura crujiente en la mesa.",
        "Las tostadas u otros productos crujientes de maíz aportan textura adicional."
      ],
      "commonMistakes": [
        "Usar maíz común en lugar de maíz pozolero y perder la esencia del plato.",
        "Cocer las guarniciones en el guiso y perder su frescura.",
        "Hervir demasiado enérgicamente, resecando la carne y enturbiando el caldo."
      ]
    },
    "de": {
      "overview": "Bei Pozole ist der Mais ebenso wichtig wie die Brühe. Große nixtamalisierte Maiskörner haben ein charakteristisches, fast blumiges Maisaroma und eine feste Textur; der heiße Eintopf wird am Tisch mit Kohl, Radieschen, Zwiebeln, Limette, Chili und Oregano ergänzt.",
      "history": "Pozole hat tiefe Wurzeln in präkolumbischen Maistraditionen und existiert in vielen regionalen Formen Mexikos. Rote, grüne und weiße Pozole zeigen, wie sich dieselbe Grundidee mit örtlichen Chilis, Kräutern und Garmethoden verändert.",
      "flavor": "Tiefe, wärmende Brühe mit ausgeprägtem Maisgeschmack, beim Servieren belebt durch frische Säure und die Textur rohen Gemüses.",
      "technique": "Nixtamalisierter Mais muss ganz weich sein, ohne zu zerfallen. Fleisch sanft köcheln lassen, damit die Brühe klar bleibt. Garnituren am Tisch zugeben, nicht während des Garens.",
      "essentials": [
        "Nixtamalisierter Mais oder Pozole-Mais.",
        "Brühe und häufig Schweinefleisch oder Hähnchen.",
        "Chili- oder Kräuterbasis je nach regionalem Stil.",
        "Reichlich frische Garnituren: Kohl, Radieschen, Zwiebeln, Limette und Oregano."
      ],
      "recipe": {
        "label": "Pozole-Rojo-inspirierter Eintopf",
        "yield": "6 Portionen",
        "time": "ca. 2,5 Stunden",
        "ingredients": [
          "1,2 kg Schweineschulter in großen Stücken",
          "2 große Dosen nixtamalisierter Mais, abgespült",
          "4 Guajillo-Chilis",
          "2 Ancho-Chilis",
          "1 Zwiebel",
          "4 Knoblauchzehen",
          "2 l Wasser oder Brühe",
          "Oregano",
          "Kohl und Radieschen",
          "Limette und Tostadas zum Servieren"
        ],
        "steps": [
          "Schweinefleisch, eine halbe Zwiebel und Knoblauch in Brühe sanft köcheln lassen, bis das Fleisch zart ist.",
          "Chilis rösten und einweichen, dann mit etwas Brühe zu einer glatten Sauce pürieren.",
          "Chilisauce in den Topf abseihen und nixtamalisierten Mais zugeben.",
          "Köcheln lassen, bis der Mais weich ist und die Brühenaromen sich verbunden haben, dann das Fleisch zerpflücken oder portionieren.",
          "Mit Schalen fein geschnittenen Kohls, Radieschen, Zwiebeln, Oregano, Limette und knusprigen Tostadas servieren."
        ]
      },
      "variants": [
        "Pozole Blanco ohne dominierende Chili- oder Kräuterfarbe.",
        "Pozole Rojo mit getrockneten roten Chilis.",
        "Pozole Verde mit grünen Chilis, Kräutern und regionalen Zutaten."
      ],
      "serving": [
        "Jeder Gast stimmt Schärfe, Säure und Knusprigkeit am Tisch selbst ab.",
        "Tostadas oder andere knusprige Maisprodukte sorgen für zusätzliche Textur."
      ],
      "commonMistakes": [
        "Gewöhnlichen statt nixtamalisierten Mais verwenden und den Charakter des Gerichts verlieren.",
        "Garnituren im Eintopf mitgaren und ihre Frische verlieren.",
        "Zu stark kochen, wodurch das Fleisch trocken und die Brühe trüb wird."
      ]
    }
  },
  "fish-taco": {
    "fr": {
      "overview": "Les tacos de poisson jouent sur le contraste : poisson chaud, tortilla souple, chou croquant, citron vert acidulé et sauce qui lie l’ensemble. Le poisson frit est bien connu dans les styles de Baja, mais les versions aux fruits de mer grillés sont également courantes.",
      "history": "Les tacos de poisson sont particulièrement associés à la Basse-Californie et à l’accès de ses villes côtières aux produits de la mer frais. Ils sont devenus l’une des formes de cuisine de rue du nord-ouest mexicain les plus visibles à l’étranger.",
      "flavor": "Frais, salé et acidulé, avec du poisson grillé ou frit, du chou croquant, du piment et une sauce crémeuse. Le goût de maïs de la tortilla doit rester distinct.",
      "technique": "Le poisson nécessite une cuisson brève. Pour la friture, la pâte doit être froide et l’huile assez chaude pour former une croûte fine et croustillante ; pour le gril, bien sécher le poisson et le cuire rapidement.",
      "essentials": [
        "Poisson blanc ferme ou autres produits de la mer.",
        "Petites tortillas de maïs.",
        "Chou finement émincé et salsa fraîche.",
        "Citron vert et sauce crémeuse acidulée."
      ],
      "recipe": {
        "label": "Tacos de poisson inspirés de Baja",
        "yield": "12 tacos",
        "time": "env. 40 min",
        "ingredients": [
          "700 g de cabillaud, lieu noir ou autre poisson blanc ferme",
          "150 g de farine de blé",
          "1 c. à café de levure chimique",
          "2 dl d’eau gazeuse glacée ou de bière",
          "sel et piment",
          "huile neutre pour friture",
          "12 tortillas de maïs",
          "300 g de chou finement émincé",
          "1 dl de yaourt ou mayonnaise",
          "citron vert, coriandre et salsa"
        ],
        "steps": [
          "Couper le poisson en morceaux allongés et bien les sécher.",
          "Mélanger rapidement farine, levure chimique, assaisonnements et liquide glacé en une pâte légère.",
          "Tremper le poisson dans la pâte et frire dans l’huile chaude jusqu’à ce que la croûte soit dorée et le poisson juste cuit.",
          "Mélanger une sauce simple de yaourt ou mayonnaise, citron vert et sel, et réchauffer les tortillas.",
          "Garnir les tacos de poisson, chou, sauce, salsa, coriandre et beaucoup de citron vert."
        ]
      },
      "variants": [
        "Style Baja frit et croustillant.",
        "Poisson grillé avec salsa plus légère et chou.",
        "Les tacos de crevettes suivent la même structure avec des crevettes.",
        "Tostadas de fruits de mer aux garnitures similaires."
      ],
      "serving": [
        "Servir le poisson immédiatement pour éviter que la croûte ramollisse.",
        "Le chou et le citron vert doivent être froids et frais face au poisson chaud."
      ],
      "commonMistakes": [
        "Poisson humide, qui rend la pâte liquide et provoque des projections.",
        "Huile trop froide, donnant une croûte grasse.",
        "Trop de sauce, masquant le poisson et détrempant la tortilla."
      ]
    },
    "pt": {
      "overview": "Os tacos de peixe assentam no contraste: peixe quente, tortilha macia, couve estaladiça, lima ácida e um molho que liga tudo. O peixe frito é conhecido nos estilos da Baja, mas também são comuns versões com produtos do mar grelhados.",
      "history": "Os tacos de peixe estão especialmente associados à Baixa Califórnia e ao acesso das suas cidades costeiras a produtos do mar frescos. Tornaram-se uma das formas de comida de rua do noroeste mexicano mais conhecidas internacionalmente.",
      "flavor": "Fresco, salgado e ácido, com peixe tostado ou frito, couve estaladiça, malagueta e molho cremoso. O sabor a milho da tortilha deve manter-se distinto.",
      "technique": "O peixe precisa de cozedura breve. Para fritar, o polme deve estar frio e o óleo suficientemente quente para formar uma crosta fina e estaladiça; para grelhar, secar bem o peixe e cozinhar rapidamente.",
      "essentials": [
        "Peixe branco firme ou outros produtos do mar.",
        "Pequenas tortilhas de milho.",
        "Couve finamente cortada e salsa fresca.",
        "Lima e molho cremoso e ácido."
      ],
      "recipe": {
        "label": "Tacos de peixe inspirados na Baja",
        "yield": "12 tacos",
        "time": "cerca de 40 min",
        "ingredients": [
          "700 g de bacalhau fresco, escamudo ou outro peixe branco firme",
          "150 g de farinha de trigo",
          "1 colher de chá de fermento em pó",
          "2 dl de água com gás gelada ou cerveja",
          "sal e malagueta",
          "óleo neutro para fritar em imersão",
          "12 tortilhas de milho",
          "300 g de couve finamente cortada",
          "1 dl de iogurte ou maionese",
          "lima, coentros e salsa"
        ],
        "steps": [
          "Cortar o peixe em pedaços alongados e secar bem.",
          "Misturar rapidamente farinha, fermento, temperos e líquido gelado até obter um polme leve.",
          "Mergulhar o peixe no polme e fritar em óleo quente até a crosta ficar dourada e o peixe estar cozinhado.",
          "Misturar um molho simples de iogurte ou maionese, lima e sal, e aquecer as tortilhas.",
          "Montar os tacos com peixe, couve, molho, salsa, coentros e bastante lima."
        ]
      },
      "variants": [
        "Estilo Baja frito e estaladiço.",
        "Peixe grelhado com salsa mais leve e couve.",
        "Os tacos de camarão seguem a mesma estrutura utilizando camarão.",
        "Tostadas de produtos do mar com guarnições semelhantes."
      ],
      "serving": [
        "Servir o peixe imediatamente para a crosta não amolecer.",
        "A couve e a lima devem estar frias e frescas em contraste com o peixe quente."
      ],
      "commonMistakes": [
        "Peixe húmido, que torna o polme pouco consistente e causa salpicos.",
        "Óleo demasiado frio, produzindo uma crosta gordurosa.",
        "Demasiado molho, ocultando o peixe e encharcando a tortilha."
      ]
    },
    "es": {
      "overview": "Los tacos de pescado se basan en el contraste: pescado caliente, tortilla suave, col crujiente, lima ácida y una salsa que une todo. El pescado frito es muy conocido en los estilos de Baja, pero también son habituales las versiones de productos del mar a la parrilla.",
      "history": "Los tacos de pescado se asocian especialmente con Baja California y el acceso de sus ciudades costeras a productos del mar frescos. Se han convertido en una de las formas de comida callejera del noroeste mexicano más visibles internacionalmente.",
      "flavor": "Fresco, salado y ácido, con pescado asado o frito, col crujiente, chile y salsa cremosa. El sabor a maíz de la tortilla debe seguir siendo reconocible.",
      "technique": "El pescado requiere una cocción breve. Para freír, el rebozado debe estar frío y el aceite lo bastante caliente para formar una corteza fina y crujiente; para asar, secar bien el pescado y cocinarlo rápidamente.",
      "essentials": [
        "Pescado blanco firme u otros productos del mar.",
        "Tortillas pequeñas de maíz.",
        "Col finamente cortada y salsa fresca.",
        "Lima y una salsa cremosa y ácida."
      ],
      "recipe": {
        "label": "Tacos de pescado inspirados en Baja",
        "yield": "12 tacos",
        "time": "aprox. 40 min",
        "ingredients": [
          "700 g de bacalao fresco, carbonero u otro pescado blanco firme",
          "150 g de harina de trigo",
          "1 cucharadita de levadura química",
          "2 dl de agua con gas helada o cerveza",
          "sal y chile",
          "aceite neutro para freír en abundancia",
          "12 tortillas de maíz",
          "300 g de col finamente cortada",
          "1 dl de yogur o mayonesa",
          "lima, cilantro y salsa"
        ],
        "steps": [
          "Cortar el pescado en piezas alargadas y secarlas bien.",
          "Mezclar rápidamente la harina, la levadura química, los condimentos y el líquido helado hasta obtener un rebozado ligero.",
          "Sumergir el pescado en el rebozado y freír en aceite caliente hasta que la corteza esté dorada y el pescado esté hecho.",
          "Mezclar una salsa sencilla de yogur o mayonesa, lima y sal, y calentar las tortillas.",
          "Montar los tacos con pescado, col, salsa cremosa, salsa fresca, cilantro y abundante lima."
        ]
      },
      "variants": [
        "Estilo Baja frito y crujiente.",
        "Pescado a la parrilla con salsa más ligera y col.",
        "Los tacos de camarón siguen la misma estructura usando camarones.",
        "Tostadas de productos del mar con guarniciones similares."
      ],
      "serving": [
        "Servir el pescado inmediatamente para que la corteza no se ablande.",
        "La col y la lima deben estar frías y frescas frente al pescado caliente."
      ],
      "commonMistakes": [
        "Pescado húmedo que vuelve el rebozado poco consistente y provoca salpicaduras.",
        "Aceite demasiado frío, que produce una corteza grasienta.",
        "Demasiada salsa, que oculta el pescado y empapa la tortilla."
      ]
    },
    "de": {
      "overview": "Fischtacos leben vom Kontrast: heißer Fisch, weiche Tortilla, knackiger Kohl, säuerliche Limette und eine verbindende Sauce. Frittierter Fisch ist aus Baja-Varianten bekannt, doch gegrillte Meeresfrüchte sind ebenfalls verbreitet.",
      "history": "Fischtacos werden besonders mit Baja California und dem Zugang seiner Küstenstädte zu frischen Meeresprodukten verbunden. Sie zählen zu den international bekanntesten Streetfood-Formen Nordwestmexikos.",
      "flavor": "Frisch, salzig und säuerlich, mit geröstetem oder frittiertem Fisch, knackigem Kohl, Chili und cremiger Sauce. Der Maisgeschmack der Tortilla soll erkennbar bleiben.",
      "technique": "Fisch braucht kurze Garzeiten. Beim Frittieren muss der Teig kalt und das Öl heiß genug für eine dünne knusprige Kruste sein; beim Grillen Fisch gut trocknen und rasch garen.",
      "essentials": [
        "Fester weißer Fisch oder andere Meeresfrüchte.",
        "Kleine Maistortillas.",
        "Fein geschnittener Kohl und frische Salsa.",
        "Limette und eine cremige, säuerliche Sauce."
      ],
      "recipe": {
        "label": "Baja-inspirierte Fischtacos",
        "yield": "12 Tacos",
        "time": "ca. 40 Min.",
        "ingredients": [
          "700 g Kabeljau, Seelachs oder anderer fester weißer Fisch",
          "150 g Weizenmehl",
          "1 TL Backpulver",
          "2 dl eiskaltes Sprudelwasser oder Bier",
          "Salz und Chili",
          "neutrales Öl zum Frittieren",
          "12 Maistortillas",
          "300 g fein geschnittener Kohl",
          "1 dl Joghurt oder Mayonnaise",
          "Limette, Koriander und Salsa"
        ],
        "steps": [
          "Fisch in längliche Stücke schneiden und gut trocknen.",
          "Mehl, Backpulver, Gewürze und eiskalte Flüssigkeit rasch zu einem leichten Ausbackteig verrühren.",
          "Fisch eintauchen und in heißem Öl frittieren, bis die Kruste goldbraun und der Fisch gerade durchgegart ist.",
          "Eine einfache Sauce aus Joghurt oder Mayonnaise, Limette und Salz mischen und die Tortillas erwärmen.",
          "Tacos mit Fisch, Kohl, Sauce, Salsa, Koriander und reichlich Limette füllen."
        ]
      },
      "variants": [
        "Knusprig frittierter Baja-Stil.",
        "Gegrillter Fisch mit leichterer Salsa und Kohl.",
        "Garnelen-Tacos folgen demselben Aufbau mit Garnelen.",
        "Meeresfrüchte-Tostadas mit ähnlichen Garnituren."
      ],
      "serving": [
        "Fisch sofort servieren, damit die Kruste nicht weich wird.",
        "Kohl und Limette sollen kalt und frisch zum heißen Fisch sein."
      ],
      "commonMistakes": [
        "Nasser Fisch, der den Ausbackteig verdünnt und Spritzer verursacht.",
        "Zu niedrige Öltemperatur, wodurch die Kruste fettig wird.",
        "Zu viel Sauce, die den Fisch überdeckt und die Tortilla aufweicht."
      ]
    }
  },
  "smashburger": {
    "fr": {
      "overview": "Le smashburger est avant tout une technique de cuisson. Au lieu de former un burger épais à l’avance, on presse fermement la viande une seule fois sur une plaque chaude, créant une grande surface de contact et un brunissement intense par réaction de Maillard.",
      "history": "Les burgers fins des diners et des plaques de cuisson ont une longue tradition américaine, tandis que le terme smashburger est devenu visible grâce aux chaînes modernes et restaurants indépendants. La technique repose sur une chaleur forte, une cuisson rapide et une croûte généreuse.",
      "flavor": "Goût intense de viande saisie, sel, fromage fondu et pain moelleux, souvent équilibrés par les cornichons, l’oignon et une sauce burger acidulée.",
      "technique": "Utiliser de la viande froide suffisamment grasse, former des boules peu tassées et les presser aussitôt sur une surface en acier ou en fonte presque fumante. Ne pas presser à nouveau après formation de la croûte, car cela ne ferait qu’expulser les jus.",
      "essentials": [
        "Bœuf haché assez gras pour rester juteux.",
        "Surface de cuisson lourde et très chaude.",
        "Une seule pression ferme au tout début de la cuisson.",
        "Pain burger moelleux, fromage et quelques garnitures distinctes."
      ],
      "recipe": {
        "label": "Double smashburger",
        "yield": "4 burgers",
        "time": "env. 25 min",
        "ingredients": [
          "600 g de bœuf haché à env. 20 % de matière grasse",
          "8 tranches de fromage pour burger",
          "4 pains burger moelleux",
          "sel et poivre",
          "1 oignon très finement émincé",
          "cornichons",
          "mayonnaise, moutarde et ketchup selon le goût",
          "un peu de beurre pour les pains"
        ],
        "steps": [
          "Diviser la viande en huit boules peu tassées, sans les comprimer.",
          "Griller les faces coupées des pains dans un peu de beurre et réserver.",
          "Déposer les boules sur une surface en acier ou en fonte très chaude et les aplatir fermement dans les premières secondes.",
          "Saler, laisser former une croûte foncée, décoller à la spatule, retourner une fois et ajouter le fromage.",
          "Empiler deux steaks par burger et servir immédiatement avec oignon, cornichons et sauce."
        ]
      },
      "variants": [
        "Double smash avec deux steaks très fins.",
        "Oklahoma onion burger avec de l’oignon très fin pressé dans la viande.",
        "Single smash pour un burger plus léger."
      ],
      "serving": [
        "Servir directement de la plaque ; les steaks fins refroidissent vite.",
        "Cornichons et oignon cru ou frit apportent acidité et texture face à la viande et au fromage."
      ],
      "commonMistakes": [
        "Utiliser une poêle antiadhésive qui ne supporte ou ne conserve pas assez de chaleur.",
        "Former le steak à l’avance et perdre l’effet smash.",
        "Presser plusieurs fois pendant la cuisson, expulsant les jus après formation de la croûte."
      ]
    },
    "pt": {
      "overview": "O smashburger é sobretudo uma técnica de confeção. Em vez de moldar previamente um hambúrguer grosso, a carne é pressionada firmemente uma única vez contra uma chapa quente, criando uma grande superfície de contacto e um intenso alouramento pela reação de Maillard.",
      "history": "Os hambúrgueres finos de diners e chapas têm uma longa tradição americana, enquanto o termo smashburger ganhou destaque através de cadeias modernas e restaurantes independentes. A técnica depende de calor intenso, cozedura rápida e muita crosta.",
      "flavor": "Sabor intenso de carne tostada, sal, queijo derretido e pão macio, frequentemente equilibrados por pickles, cebola e molho de hambúrguer ácido.",
      "technique": "Usar carne fria com gordura suficiente, formar bolas pouco compactadas e pressioná-las imediatamente contra uma superfície de aço ou ferro fundido quase a fumegar. Não voltar a pressionar após a formação da crosta, pois isso apenas expulsa os sucos.",
      "essentials": [
        "Carne de vaca picada com gordura suficiente para ficar suculenta.",
        "Superfície de confeção pesada e muito quente.",
        "Uma única pressão firme no início da cozedura.",
        "Pão de hambúrguer macio, queijo e algumas guarnições distintas."
      ],
      "recipe": {
        "label": "Smashburger duplo",
        "yield": "4 hambúrgueres",
        "time": "cerca de 25 min",
        "ingredients": [
          "600 g de carne de vaca picada com cerca de 20 % de gordura",
          "8 fatias de queijo para hambúrguer",
          "4 pães de hambúrguer macios",
          "sal e pimenta",
          "1 cebola em fatias muito finas",
          "pickles",
          "maionese, mostarda e ketchup a gosto",
          "um pouco de manteiga para os pães"
        ],
        "steps": [
          "Dividir a carne em oito bolas soltas, sem as compactar.",
          "Tostar as faces cortadas dos pães num pouco de manteiga e reservar.",
          "Colocar as bolas de carne numa superfície muito quente de aço ou ferro fundido e achatá-las firmemente nos primeiros segundos.",
          "Temperar com sal, deixar formar uma crosta escura, soltar a carne com uma espátula, virar uma vez e juntar queijo.",
          "Sobrepor dois discos de carne por hambúrguer e servir imediatamente com cebola, pickles e molho."
        ]
      },
      "variants": [
        "Double smash com dois discos de carne muito finos.",
        "Oklahoma onion burger com cebola muito fina pressionada na carne.",
        "Single smash para um hambúrguer mais leve."
      ],
      "serving": [
        "Servir diretamente da chapa; os discos finos arrefecem rapidamente.",
        "Pickles e cebola crua ou frita proporcionam acidez e textura em contraste com carne e queijo."
      ],
      "commonMistakes": [
        "Usar uma frigideira antiaderente que não suporta ou retém calor suficiente.",
        "Moldar previamente o disco de carne e perder o efeito smash.",
        "Pressionar repetidamente durante a cozedura, expulsando os sucos depois de a crosta se formar."
      ]
    },
    "es": {
      "overview": "El smashburger es principalmente una técnica de cocción. En lugar de formar una hamburguesa gruesa de antemano, se presiona la carne firmemente una sola vez contra una plancha caliente, creando una gran superficie de contacto y un intenso dorado por la reacción de Maillard.",
      "history": "Las hamburguesas finas de los diners y planchas tienen una larga tradición estadounidense, mientras que el término smashburger ha ganado protagonismo gracias a las cadenas modernas y los restaurantes independientes. La técnica se basa en calor intenso, cocción rápida y abundante corteza.",
      "flavor": "Sabor intenso a carne sellada, sal, queso fundido y pan tierno, a menudo equilibrados por encurtidos, cebolla y salsa de hamburguesa ácida.",
      "technique": "Usar carne fría con suficiente grasa, formar bolas poco compactadas y presionarlas inmediatamente sobre acero o hierro fundido casi humeante. No volver a presionar tras formarse la corteza, pues solo se expulsarían los jugos.",
      "essentials": [
        "Carne picada de vacuno con grasa suficiente para quedar jugosa.",
        "Superficie de cocción pesada y muy caliente.",
        "Una sola presión firme al comienzo de la cocción.",
        "Pan de hamburguesa tierno, queso y algunas guarniciones diferenciadas."
      ],
      "recipe": {
        "label": "Smashburger doble",
        "yield": "4 hamburguesas",
        "time": "aprox. 25 min",
        "ingredients": [
          "600 g de carne picada de vacuno con aprox. 20 % de grasa",
          "8 lonchas de queso para hamburguesa",
          "4 panes de hamburguesa tiernos",
          "sal y pimienta",
          "1 cebolla cortada muy fina",
          "pepinillos encurtidos",
          "mayonesa, mostaza y kétchup al gusto",
          "un poco de mantequilla para los panes"
        ],
        "steps": [
          "Dividir la carne en ocho bolas sueltas sin compactarlas.",
          "Tostar las caras cortadas de los panes con un poco de mantequilla y reservar.",
          "Colocar las bolas de carne sobre una superficie de acero o hierro fundido muy caliente y aplastarlas firmemente en los primeros segundos.",
          "Salar, dejar formar una corteza oscura, despegar la carne con una espátula, dar la vuelta una vez y añadir queso.",
          "Apilar dos discos de carne por hamburguesa y servir inmediatamente con cebolla, encurtidos y salsa."
        ]
      },
      "variants": [
        "Double smash con dos discos de carne muy finos.",
        "Oklahoma onion burger con cebolla muy fina prensada en la carne.",
        "Single smash para una hamburguesa más ligera."
      ],
      "serving": [
        "Servir directamente de la plancha; los discos finos se enfrían rápidamente.",
        "Los encurtidos y la cebolla cruda o frita aportan acidez y textura frente a la carne y el queso."
      ],
      "commonMistakes": [
        "Usar una sartén antiadherente que no soporta ni retiene suficiente calor.",
        "Formar previamente el disco de carne y perder el efecto smash.",
        "Presionar repetidamente durante la cocción, expulsando los jugos tras formarse la corteza."
      ]
    },
    "de": {
      "overview": "Ein Smashburger ist in erster Linie eine Gartechnik. Statt vorab einen dicken Burger zu formen, wird das Fleisch einmal fest auf eine heiße Grillplatte gedrückt. So entstehen eine große Kontaktfläche und intensive Maillard-Bräunung.",
      "history": "Dünne Diner- und Grillplattenburger haben eine lange amerikanische Tradition, während der Begriff Smashburger durch moderne Burgerketten und unabhängige Restaurants bekannt wurde. Die Technik beruht auf hoher Hitze, kurzer Garzeit und reichlich Kruste.",
      "flavor": "Intensiver Bratgeschmack des Fleisches, Salz, geschmolzener Käse und weiches Brot, häufig ausgeglichen durch Gewürzgurken, Zwiebeln und säuerliche Burgersauce.",
      "technique": "Kaltes Fleisch mit ausreichend Fett verwenden, lockere Kugeln formen und sofort auf eine fast rauchend heiße Stahl- oder Gusseisenfläche drücken. Nach Bildung der Kruste nicht erneut drücken, da sonst nur Fleischsaft austritt.",
      "essentials": [
        "Rinderhackfleisch mit genug Fett für Saftigkeit.",
        "Sehr heiße, schwere Bratfläche.",
        "Einmal kräftig direkt zu Beginn des Garens drücken.",
        "Weiches Burgerbrötchen, Käse und wenige klar erkennbare Garnituren."
      ],
      "recipe": {
        "label": "Double Smashburger",
        "yield": "4 Burger",
        "time": "ca. 25 Min.",
        "ingredients": [
          "600 g Rinderhackfleisch mit ca. 20 % Fett",
          "8 Scheiben Burgerkäse",
          "4 weiche Burgerbrötchen",
          "Salz und Pfeffer",
          "1 Zwiebel, sehr dünn geschnitten",
          "Gewürzgurken",
          "Mayonnaise, Senf und Ketchup nach Geschmack",
          "etwas Butter für die Brötchen"
        ],
        "steps": [
          "Fleisch locker in acht Kugeln teilen, ohne es zu verdichten.",
          "Schnittflächen der Brötchen in etwas Butter rösten und beiseitestellen.",
          "Fleischkugeln auf eine sehr heiße Stahl- oder Gusseisenfläche legen und in den ersten Sekunden fest flach drücken.",
          "Salzen, dunkle Kruste entstehen lassen, Patty mit einem Wender lösen, einmal wenden und Käse auflegen.",
          "Je zwei Patties pro Burger stapeln und sofort mit Zwiebeln, Gewürzgurken und Sauce servieren."
        ]
      },
      "variants": [
        "Double Smash mit zwei sehr dünnen Patties.",
        "Oklahoma Onion Burger mit sehr dünnen, ins Fleisch gedrückten Zwiebeln.",
        "Single Smash für einen leichteren Burger."
      ],
      "serving": [
        "Direkt von der Grillplatte servieren; dünne Patties kühlen schnell aus.",
        "Gewürzgurken und rohe oder gebratene Zwiebeln bringen Säure und Textur im Kontrast zu Fleisch und Käse."
      ],
      "commonMistakes": [
        "Eine beschichtete Pfanne verwenden, die nicht genug Hitze verträgt oder speichert.",
        "Patty vorformen und den Smash-Effekt verlieren.",
        "Burger während des Garens wiederholt drücken und nach Bildung der Kruste Fleischsaft herauspressen."
      ]
    }
  }
} as const satisfies Record<string, Record<InternationalReviewLocale, ArticleBody>>;
