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
  }
} as const satisfies Record<string, Record<InternationalReviewLocale, ArticleBody>>;
