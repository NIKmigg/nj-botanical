import type { CreateProductInput, LocalizedString } from "@nj-botanical/shared";
import { ProductModel } from "./product.model";

const ls = (de: string, en: string): LocalizedString => ({ de, en });

const gardenProducts: CreateProductInput[] = [
  {
    title: ls("Tomate", "Tomato plant"),
    subtitle: ls(
      "Aromatische Jungpflanze für Beet, Hochbeet und Kübel",
      "Aromatic young plant for beds, raised beds and containers",
    ),
    description: ls(
      "Kräftige Tomatenjungpflanze mit kompaktem Wuchs und guter Fruchtbildung. Ideal für sonnige Standorte, Balkonkästen und Gewächshaus.",
      "Strong young tomato plant with compact growth and good fruit set. Ideal for sunny locations, balcony boxes and greenhouses.",
    ),
    img: "tomatenpflanze.png",
    images: ["tomatenpflanze.png"],
    slug: "tomatenpflanze",
    kind: "vegetable_seedling",
    category: ls("Gemüsejungpflanzen", "Vegetable seedlings"),
    badges: {
      de: ["Sonnenliebend", "Ertragreich"],
      en: ["Sun-loving", "High-yielding"],
    },
    tags: ["tomate", "jungpflanze", "balkon", "hochbeet"],
    isActive: true,
    specs: {
      kind: "vegetable_seedling",
      botanicalName: "Solanum lycopersicum",
      variety: "Cocktailtomate",
      cultivation: "greenhouse",
      light: "sun",
      water: "medium",
      hardiness: "frost_tender",
      plantingMonths: ["April", "Mai", "Juni"],
      harvestMonths: ["Juli", "August", "September"],
      spacingCm: 50,
      heightCm: 160,
      care: {
        de: {
          short: ["regelmäßig gießen", "ausgeizen", "stützen"],
          long: "Tomaten mögen einen warmen, geschützten Platz, gleichmäßige Feuchtigkeit und eine stabile Rankhilfe.",
        },
        en: {
          short: ["water regularly", "pinch out side shoots", "support"],
          long: "Tomatoes like a warm, sheltered spot, consistent moisture and a stable support.",
        },
      },
      taste: {
        de: {
          short: ["süß", "fruchtig", "aromatisch"],
          long: "Die kleinen Früchte eignen sich frisch vom Strauch, für Salate und als farbiger Snack.",
        },
        en: {
          short: ["sweet", "fruity", "aromatic"],
          long: "The small fruits are perfect fresh from the plant, in salads or as a colorful snack.",
        },
      },
      companionPlants: ["Basilikum", "Salat", "Ringelblume"],
    },
    attributes: { color: "red" },
    variants: [
      {
        sku: "TOM-12",
        title: ls("12 cm Topf", "12 cm pot"),
        price: 349,
        currency: "EUR",
        stock: 40,
        isActive: true,
        options: {
          potSizeCm: 12,
          packSize: 1,
          unit: "piece",
          label: ls("1 Pflanze im Topf", "1 plant in a pot"),
        },
      },
    ],
  },
  {
    title: ls("Zucchini", "Zucchini plant"),
    subtitle: ls(
      "Robuste Jungpflanze für reiche Sommerernten",
      "Resilient young plant for abundant summer harvests",
    ),
    description: ls(
      "Vitale Zucchinipflanze mit starkem Wurzelballen. Sie wächst schnell, liebt warme Böden und liefert bei guter Pflege laufend neue Früchte.",
      "Vital zucchini plant with a strong root ball. It grows quickly, loves warm soil and keeps producing fruit with good care.",
    ),
    img: "zucchinipflanze.png",
    images: ["zucchinipflanze.png"],
    slug: "zucchinipflanze",
    kind: "vegetable_seedling",
    category: ls("Gemüsejungpflanzen", "Vegetable seedlings"),
    badges: {
      de: ["Starkwachsend", "Sommerernte"],
      en: ["Strong-growing", "Summer harvest"],
    },
    tags: ["zucchini", "jungpflanze", "beet", "hochbeet"],
    isActive: true,
    specs: {
      kind: "vegetable_seedling",
      botanicalName: "Cucurbita pepo",
      variety: "Grüne Zucchini",
      cultivation: "outdoor",
      light: "sun",
      water: "high",
      hardiness: "frost_tender",
      plantingMonths: ["Mai", "Juni"],
      harvestMonths: ["Juli", "August", "September"],
      spacingCm: 80,
      heightCm: 70,
      care: {
        de: {
          short: ["viel Platz", "nährstoffreich", "gleichmäßig feucht"],
          long: "Zucchini brauchen einen sonnigen Standort, humosen Boden und genug Raum, damit die Blätter gut abtrocknen können.",
        },
        en: {
          short: ["plenty of space", "nutrient-rich", "evenly moist"],
          long: "Zucchini need a sunny location, humus-rich soil and enough room for the leaves to dry well.",
        },
      },
      taste: {
        de: {
          short: ["mild", "saftig", "vielseitig"],
          long: "Jung geerntet schmecken die Früchte besonders zart und passen in Pfanne, Ofen und Salat.",
        },
        en: {
          short: ["mild", "juicy", "versatile"],
          long: "Harvested young, the fruits taste especially tender and work well in pans, oven dishes and salads.",
        },
      },
      companionPlants: ["Kapuzinerkresse", "Mais", "Bohnen"],
    },
    attributes: { color: "green" },
    variants: [
      {
        sku: "ZUC-12",
        title: ls("12 cm Topf", "12 cm pot"),
        price: 329,
        currency: "EUR",
        stock: 35,
        isActive: true,
        options: {
          potSizeCm: 12,
          packSize: 1,
          unit: "piece",
          label: ls("1 Pflanze im Topf", "1 plant in a pot"),
        },
      },
    ],
  },
  {
    title: ls("Gurke", "Cucumber plant"),
    subtitle: ls(
      "Frische Salatgurke für Gewächshaus und geschützte Lagen",
      "Fresh salad cucumber for greenhouses and sheltered spots",
    ),
    description: ls(
      "Gesunde Gurkenjungpflanze mit kletterfreudigem Wuchs. Perfekt für Rankhilfen, warme Standorte und knackige Sommergurken.",
      "Healthy young cucumber plant with climbing growth. Perfect for supports, warm locations and crisp summer cucumbers.",
    ),
    img: "gurkenpflanze.png",
    images: ["gurkenpflanze.png"],
    slug: "gurkenpflanze",
    kind: "vegetable_seedling",
    category: ls("Gemüsejungpflanzen", "Vegetable seedlings"),
    badges: {
      de: ["Rankend", "Knackig"],
      en: ["Climbing", "Crisp"],
    },
    tags: ["gurke", "jungpflanze", "gewaechshaus", "rankhilfe"],
    isActive: true,
    specs: {
      kind: "vegetable_seedling",
      botanicalName: "Cucumis sativus",
      variety: "Salatgurke",
      cultivation: "greenhouse",
      light: "sun",
      water: "high",
      hardiness: "frost_tender",
      plantingMonths: ["Mai", "Juni"],
      harvestMonths: ["Juli", "August", "September"],
      spacingCm: 50,
      heightCm: 180,
      care: {
        de: {
          short: ["warm halten", "Rankhilfe geben", "regelmäßig gießen"],
          long: "Gurken danken gleichmäßige Wärme, viel Wasser am Wurzelbereich und eine luftige Rankhilfe mit vielen Früchten.",
        },
        en: {
          short: ["keep warm", "provide support", "water regularly"],
          long: "Cucumbers reward steady warmth, plenty of water at the roots and an airy support with lots of fruit.",
        },
      },
      taste: {
        de: {
          short: ["frisch", "knackig", "mild"],
          long: "Die Früchte schmecken frisch im Salat, auf Brot oder direkt aus dem Garten.",
        },
        en: {
          short: ["fresh", "crisp", "mild"],
          long: "The fruits taste fresh in salads, on bread or straight from the garden.",
        },
      },
      companionPlants: ["Dill", "Basilikum", "Salat"],
    },
    attributes: { color: "blue" },
    variants: [
      {
        sku: "GUR-12",
        title: ls("12 cm Topf", "12 cm pot"),
        price: 349,
        currency: "EUR",
        stock: 28,
        isActive: true,
        options: {
          potSizeCm: 12,
          packSize: 1,
          unit: "piece",
          label: ls("1 Pflanze Topf", "1 plant in a pot"),
        },
      },
    ],
  },
  {
    title: ls("Basilikum", "Basil"),
    subtitle: ls(
      "Duftendes Küchenkraut für Fensterbank, Balkon und Beet",
      "Fragrant kitchen herb for windowsill, balcony and garden bed",
    ),
    description: ls(
      "Aromatischer Basilikum im Topf mit dichter Belaubung. Passt wunderbar zu Tomaten, Pasta und sommerlicher Küche.",
      "Aromatic potted basil with dense foliage. Wonderful with tomatoes, pasta and summer cooking.",
    ),
    img: "basilikum.png",
    images: ["basilikum.png"],
    slug: "basilikum",
    kind: "herb",
    category: ls("Kräuter", "Herbs"),
    badges: {
      de: ["Küchenkraut", "Bienenfreundlich"],
      en: ["Kitchen herb", "Bee-friendly"],
    },
    tags: ["basilikum", "kraut", "kueche", "balkon"],
    isActive: true,
    specs: {
      kind: "herb",
      botanicalName: "Ocimum basilicum",
      variety: "Genoveser",
      cultivation: "outdoor",
      light: "sun",
      water: "medium",
      hardiness: "frost_tender",
      plantingMonths: ["April", "Mai", "Juni", "Juli"],
      harvestMonths: ["Mai", "Juni", "Juli", "August", "September"],
      spacingCm: 25,
      heightCm: 35,
      care: {
        de: {
          short: [
            "Triebspitzen ernten",
            "warm stellen",
            "nicht austrocknen lassen",
          ],
          long: "Basilikum bleibt buschig, wenn regelmäßig die Triebspitzen geerntet werden. Staunässe vermeiden.",
        },
        en: {
          short: ["harvest shoot tips", "keep warm", "do not let dry out"],
          long: "Basil stays bushy when the shoot tips are harvested regularly. Avoid waterlogging.",
        },
      },
      taste: {
        de: {
          short: ["würzig", "frisch", "mediterran"],
          long: "Die Blätter bringen Tomatengerichte, Pesto und Salate direkt in Sommerlaune.",
        },
        en: {
          short: ["spicy", "fresh", "Mediterranean"],
          long: "The leaves bring tomato dishes, pesto and salads straight into a summer mood.",
        },
      },
      companionPlants: ["Tomate", "Paprika", "Oregano"],
    },
    attributes: { color: "green" },
    variants: [
      {
        sku: "BAS-10",
        title: ls("10 cm Topf", "10 cm pot"),
        price: 249,
        currency: "EUR",
        stock: 55,
        isActive: true,
        options: {
          potSizeCm: 10,
          packSize: 1,
          unit: "piece",
          label: ls("1 Kräutertopf", "1 herb pot"),
        },
      },
    ],
  },
];

export async function seedGardenProducts(): Promise<void> {
  await Promise.all(
    gardenProducts.map((product) =>
      ProductModel.updateOne(
        { slug: product.slug },
        { $set: product },
        { upsert: true },
      ).exec(),
    ),
  );
}
