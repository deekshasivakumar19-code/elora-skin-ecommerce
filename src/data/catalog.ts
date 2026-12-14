import type {
  CollectionItem,
  DemoOrder,
  FaqItem,
  GiftCoffret,
  IngredientProfile,
  JournalArticle,
  OrderStageName,
  Product,
  ProductCategory,
  SampleTestimonial,
  SkinType,
  SkinTypeInfo,
} from '../types';

export const HERO_IMAGE =
  '/src/assets/images/hero_elora_radiance_1797247666605.jpg';

export const GIFT_COFFRET_IMAGE =
  '/src/assets/images/product_gift_ritual_set_1797248449818.jpg';

const IMG = {
  hero: '/src/assets/images/hero_elora_radiance_1797247666605.jpg',
  serumDropper: '/src/assets/images/product_serums_dropper_1797247668758.jpg',
  amberLinen: '/src/assets/images/studio_amber_elixir_linen_1797249148603.jpg',
  moisturiserJar: '/src/assets/images/product_moisturiser_jar_1797247666481.jpg',
  marbleCreamJar: '/src/assets/images/studio_marble_cream_jar_1797249150184.jpg',
  sageCleanser: '/src/assets/images/product_cleanser_bottle_1797247667669.jpg',
  milkCleanser: '/src/assets/images/product_milk_cleanser_1797248448232.jpg',
  porcelainFlask: '/src/assets/images/studio_porcelain_cleanser_flask_1797249149852.jpg',
  sunscreenFluid: '/src/assets/images/product_sunscreen_fluid_1797247667743.jpg',
  sageMaskJar: '/src/assets/images/product_face_mask_jar_1797248448111.jpg',
  blushMaskJar: '/src/assets/images/studio_blush_mask_ceramic_1797249151165.jpg',
  tonerMist: '/src/assets/images/product_toner_mist_bottle_1797248449208.jpg',
  botanicalToner: '/src/assets/images/studio_botanical_toner_flask_1797249151308.jpg',
  eyeBottle: '/src/assets/images/product_eye_care_bottle_1797248449320.jpg',
  bodyOil: '/src/assets/images/product_body_oil_1797247668397.jpg',
  bodyPolishJar: '/src/assets/images/studio_body_polish_jar_1797249151249.jpg',
  lipDuo: '/src/assets/images/product_lip_care_balm_1797248449760.jpg',
  giftSet: '/src/assets/images/product_gift_ritual_set_1797248449818.jpg',
};

export const PRODUCT_CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Face Cleansers',
  'Face Serums',
  'Moisturisers',
  'Sunscreens',
  'Face Masks',
  'Toners',
  'Eye Care',
  'Body Care',
  'Lip Care',
];

export const SKIN_TYPES: SkinType[] = [
  'Dry Skin',
  'Oily Skin',
  'Combination Skin',
  'Normal Skin',
  'Sensitive Skin',
];

export const SKIN_TYPE_DETAILS: SkinTypeInfo[] = [
  {
    id: 'Dry Skin',
    subtitle: 'Replenishing lipids & cushion',
    guidance:
      'For complexions that feel tight after cleansing, layered humectant mists followed by ceramide-rich creams help maintain soft comfort throughout the day.',
    textureFocus: 'Milky cleansers, oil-serums, whipped ceramide creams',
    featuredIngredient: 'Oat Kernel Ceramides & Shea',
    imageUrl: IMG.marbleCreamJar,
  },
  {
    id: 'Oily Skin',
    subtitle: 'Weightless balance & clarity',
    guidance:
      'For skin prone to midday shine, low-foam botanical gels, fine floral hydrosols, and breathable oil-free fluids refresh without feeling heavy.',
    textureFocus: 'Amino gels, astringent hydrosols, fluid emulsions',
    featuredIngredient: 'Clary Sage & Green Tea',
    imageUrl: IMG.sageCleanser,
  },
  {
    id: 'Combination Skin',
    subtitle: 'Harmonious dual-zone care',
    guidance:
      'Designed for skin that feels balanced across the cheeks yet shinier along the T-zone—lightweight layering keeps both zones comfortable.',
    textureFocus: 'Balanced mists, niacinamide serums, satin gel-creams',
    featuredIngredient: 'Niacinamide & White Tea',
    imageUrl: IMG.botanicalToner,
  },
  {
    id: 'Normal Skin',
    subtitle: 'Steady daily radiance',
    guidance:
      'For naturally even skin seeking simple maintenance, gentle cleansing, antioxidant serums, and daily mineral UV care preserve calm texture.',
    textureFocus: 'Silky essences, brightening drops, mineral fluids',
    featuredIngredient: 'Botanical Squalane & Rose',
    imageUrl: IMG.serumDropper,
  },
  {
    id: 'Sensitive Skin',
    subtitle: 'Calm, fragrance-restraint formulas',
    guidance:
      'Curated for easily flushed or delicate skin—minimalist ingredient decks rich in centella, colloidal oat, and bisabolol prioritise comfort.',
    textureFocus: 'Soap-free milks, soothing essences, barrier salves',
    featuredIngredient: 'Centella Asiatica & Oat',
    imageUrl: IMG.milkCleanser,
  },
];

export const PRODUCTS: Product[] = [
  // === 1. FACE CLEANSERS (4 products) ===
  {
    id: 'elora-sage-gel-cleanser',
    slug: 'botanical-sage-gel-cleanser',
    name: 'Botanical Sage Gel Cleanser',
    subtitle: 'Low-foam pH-balanced daily wash',
    category: 'Face Cleansers',
    collectionId: 'barrier-calm',
    priceInr: 1850,
    volume: '150 ml',
    shortDescription:
      'Silky amino-acid gel infused with clary sage hydrosol and chamomile to purify without stripping.',
    description:
      'Designed around the principle that cleansing should never compromise comfort. This gentle, sulfate-free gel lifts daily sunscreen and urban dust while leaving skin soft, hydrated, and balanced.',
    ingredients: [
      'Clary Sage Hydrosol',
      'Sodium Cocoyl Glycinate',
      'Roman Chamomile',
      'Plant Glycerin',
    ],
    ritualStep:
      'Massage one pump onto damp skin for forty seconds with lukewarm water, then rinse thoroughly.',
    skinFeel: 'Fresh, soft, never tight',
    skinTypes: ['Oily Skin', 'Combination Skin', 'Normal Skin', 'Sensitive Skin'],
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
    sampleRating: 4.9,
    sampleReviewCount: 48,
    imageUrl: IMG.sageCleanser,
    tag: 'Best Seller',
  },
  {
    id: 'elora-oat-milk-cleanser',
    slug: 'alabaster-oat-milk-cleanser',
    name: 'Alabaster Oat Milk Cleanser',
    subtitle: 'Non-foaming comforting cleansing emulsion',
    category: 'Face Cleansers',
    collectionId: 'barrier-calm',
    priceInr: 1950,
    volume: '150 ml',
    shortDescription:
      'Velvety oat milk and sweet almond emulsion that dissolves daily grime while cushioning dry skin.',
    description:
      'Crafted without foaming surfactants, this calming lotion sweeps away surface impurities and light makeup with colloidal oat and marshmallow root, rinsing clean with a damp cloth or cool water.',
    ingredients: [
      'Colloidal Oat Extract',
      'Sweet Almond Oil',
      'Marshmallow Root',
      'Panthenol B5',
    ],
    ritualStep:
      'Apply two pumps onto dry or damp skin, massage slowly, and rinse with lukewarm water.',
    skinFeel: 'Cushioned, dewy, calm',
    skinTypes: ['Dry Skin', 'Sensitive Skin', 'Normal Skin'],
    inStock: true,
    isFeatured: true,
    sampleRating: 4.8,
    sampleReviewCount: 34,
    imageUrl: IMG.milkCleanser,
  },
  {
    id: 'elora-camellia-oil-cleanser',
    slug: 'camellia-silk-cleansing-oil',
    name: 'Camellia Silk Cleansing Oil',
    subtitle: 'Emulsifying first-step botanical oil',
    category: 'Face Cleansers',
    collectionId: 'lumiere-ritual',
    priceInr: 2250,
    volume: '120 ml',
    shortDescription:
      'Cold-pressed camellia seed and meadowfoam oil that melts waterproof mineral SPF cleanly on contact with water.',
    description:
      'A featherlight lipid cleanser that transforms into a soft milk upon rinsing, lifting mineral UV filters and excess sebum without leaving an oily film.',
    ingredients: [
      'Camellia Japonica Seed Oil',
      'Meadowfoam Oil',
      'Sunflower Tocopherol',
      'Calendula Oil',
    ],
    ritualStep:
      'Massage two pumps over dry skin for thirty seconds, emulsify with warm water, and rinse clean.',
    skinFeel: 'Supple, clean, residue-free',
    skinTypes: ['Dry Skin', 'Combination Skin', 'Normal Skin', 'Oily Skin'],
    inStock: true,
    sampleRating: 4.9,
    sampleReviewCount: 29,
    imageUrl: IMG.giftSet,
    imageCrop: {
      scale: 2.15,
      objectPosition: '36% 62%',
      filter: 'contrast(1.03)',
    },
  },
  {
    id: 'elora-rice-polish-wash',
    slug: 'hinoki-rice-enzyme-powder-wash',
    name: 'Hinoki & Rice Enzyme Wash',
    subtitle: 'Micro-milled botanical cleansing powder',
    category: 'Face Cleansers',
    collectionId: 'lumiere-ritual',
    priceInr: 2050,
    volume: '70 g',
    shortDescription:
      'Water-activated rice bran and papaya enzyme powder for gentle twice-weekly surface refinement.',
    description:
      'Finely milled Japanese rice powder blends with soothing kaolin and mild fruit enzymes to create an airy cream lather that leaves texture remarkably smooth.',
    ingredients: [
      'Oryza Sativa Rice Powder',
      'Papain Enzyme',
      'White Kaolin',
      'Allantoin',
    ],
    ritualStep:
      'Dispense half a teaspoon into wet palms, work into a creamy foam, and massage softly before rinsing.',
    skinFeel: 'Polished, luminous, smooth',
    skinTypes: ['Oily Skin', 'Combination Skin', 'Normal Skin'],
    inStock: true,
    sampleRating: 4.7,
    sampleReviewCount: 19,
    imageUrl: IMG.porcelainFlask,
  },

  // === 2. FACE SERUMS (4 products) ===
  {
    id: 'elora-lumiere-serum',
    slug: 'lumiere-botanical-radiance-serum',
    name: 'Lumière Botanical Radiance Serum',
    subtitle: 'Concentrated brightening & barrier elixir',
    category: 'Face Serums',
    collectionId: 'lumiere-ritual',
    priceInr: 3450,
    volume: '30 ml',
    shortDescription:
      'Weightless oil-serum infusion with sea buckthorn and botanical squalane for luminous, supple skin.',
    description:
      'Formulated to sink effortlessly into damp skin, Lumière pairs cold-pressed sea buckthorn with plant-derived squalane and gentle niacinamide to refine surface texture and leave a quiet, dewy radiance without heaviness.',
    ingredients: [
      'Botanical Squalane',
      'Sea Buckthorn Extract',
      'Niacinamide 4%',
      'White Tea Polyphenols',
    ],
    ritualStep:
      'Warm three drops between palms morning and evening, then press gently across face and neck before moisturising.',
    skinFeel: 'Silky, breathable, luminous',
    skinTypes: ['Dry Skin', 'Normal Skin', 'Combination Skin'],
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
    sampleRating: 4.9,
    sampleReviewCount: 64,
    imageUrl: IMG.serumDropper,
    tag: 'Signature Formula',
  },
  {
    id: 'elora-centella-calm-serum',
    slug: 'centella-b5-calming-ampoule',
    name: 'Centella & B5 Calming Ampoule',
    subtitle: 'Cooling hydration & redness comfort serum',
    category: 'Face Serums',
    collectionId: 'barrier-calm',
    priceInr: 2850,
    volume: '30 ml',
    shortDescription:
      'Pure madecassoside, panthenol B5, and snow mushroom to soothe warm, reactive complexions.',
    description:
      'An ultra-clean, essential-oil-free gel serum engineered to replenish water levels in stressed skin while visibly quieting surface sensitivity.',
    ingredients: [
      'Centella Asiatica Extract',
      'Panthenol B5',
      'Tremella Fuciformis',
      'Beta-Glucan',
    ],
    ritualStep:
      'Press two to three drops onto misted skin morning and night prior to cream.',
    skinFeel: 'Cooling, weightless, calm',
    skinTypes: ['Sensitive Skin', 'Oily Skin', 'Combination Skin', 'Dry Skin'],
    inStock: true,
    isFeatured: true,
    sampleRating: 4.9,
    sampleReviewCount: 41,
    imageUrl: IMG.hero,
    imageCrop: {
      scale: 2.05,
      objectPosition: '61% 58%',
    },
  },
  {
    id: 'elora-bakuchiol-night-drops',
    slug: 'bakuchiol-rosehip-evening-drops',
    name: 'Bakuchiol & Rosehip Evening Drops',
    subtitle: 'Botanical night renewal facial oil',
    category: 'Face Serums',
    collectionId: 'lumiere-ritual',
    priceInr: 3650,
    volume: '30 ml',
    shortDescription:
      'Gentle plant-derived bakuchiol suspended in cold-pressed wild rosehip and prickly pear seed oil.',
    description:
      'A restorative nocturnal facial oil designed to nourish overnight without irritation. Rich in essential fatty acids for waking up to rested, velvety skin.',
    ingredients: [
      'Babchi Seed Bakuchiol 1%',
      'Wild Rosehip Oil',
      'Prickly Pear Seed Oil',
      'Blue Tansy',
    ],
    ritualStep:
      'Press four drops over moisturiser or onto damp skin as the final evening step.',
    skinFeel: 'Velvety, nourishing, restful',
    skinTypes: ['Dry Skin', 'Normal Skin', 'Sensitive Skin'],
    inStock: true,
    sampleRating: 4.8,
    sampleReviewCount: 27,
    imageUrl: IMG.amberLinen,
  },
  {
    id: 'elora-niacinamide-pore-fluid',
    slug: 'willow-bark-clarity-serum',
    name: 'Willow Bark & Zinc Clarity Serum',
    subtitle: 'Oil-balancing botanical concentrate',
    category: 'Face Serums',
    collectionId: 'solar-veil',
    priceInr: 2550,
    volume: '30 ml',
    shortDescription:
      'White willow bark, zinc PCA, and green tea extract to refine congested zones and curb midday shine.',
    description:
      'A feather-thin water serum crafted for humid weather and shine-prone skin, keeping pores feeling clear while maintaining supple hydration.',
    ingredients: [
      'White Willow Bark',
      'Zinc PCA',
      'Green Tea Catechins',
      'Hyaluronic Acid',
    ],
    ritualStep:
      'Smooth two drops across clean skin morning and evening, focusing on T-zone areas.',
    skinFeel: 'Matte-satin, crisp, breathable',
    skinTypes: ['Oily Skin', 'Combination Skin'],
    inStock: true,
    sampleRating: 4.7,
    sampleReviewCount: 31,
    imageUrl: IMG.hero,
    imageCrop: {
      scale: 1.9,
      objectPosition: '42% 48%',
    },
  },

  // === 3. MOISTURISERS (4 products) ===
  {
    id: 'elora-velvet-barrier-cream',
    slug: 'velvet-ceramide-barrier-cream',
    name: 'Velvet Ceramide Barrier Cream',
    subtitle: 'Restorative daily moisture emulsion',
    category: 'Moisturisers',
    collectionId: 'barrier-calm',
    priceInr: 3150,
    volume: '50 ml',
    shortDescription:
      'Whipped botanical cream enriched with oat ceramides and shea unsaponifiables for lasting comfort.',
    description:
      'A comforting, cloud-soft cream designed to cushion dry or sensitised complexions. Rich plant ceramides and meadowfoam seed oil reinforce moisture retention while absorbing cleanly into a satin finish.',
    ingredients: [
      'Oat Kernel Ceramides',
      'Meadowfoam Seed Oil',
      'Centella Asiatica',
      'Refined Shea Butter',
    ],
    ritualStep:
      'Smooth a pearl-sized amount over serum morning and night using upward, unhurried strokes.',
    skinFeel: 'Cushioned, satin-matte, calm',
    skinTypes: ['Dry Skin', 'Sensitive Skin', 'Normal Skin'],
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
    sampleRating: 4.9,
    sampleReviewCount: 57,
    imageUrl: IMG.moisturiserJar,
    tag: 'Best Seller',
  },
  {
    id: 'elora-lotus-water-gel',
    slug: 'sacred-lotus-water-gel-cream',
    name: 'Sacred Lotus Water Gel-Cream',
    subtitle: 'Oil-free cooling cloud hydration',
    category: 'Moisturisers',
    collectionId: 'solar-veil',
    priceInr: 2650,
    volume: '50 ml',
    shortDescription:
      'Bouncy lotus flower extract and polyglutamic acid gel that quenches dehydrated, shine-prone skin.',
    description:
      'Formulated without heavy waxes or rich butters, this translucent cream bursts into cool botanical water upon contact, ideal for warm humid mornings.',
    ingredients: [
      'Nelumbo Nucifera Lotus',
      'Polyglutamic Acid',
      'Aloe Barbadensis',
      'Squalane',
    ],
    ritualStep:
      'Apply evenly over face and neck after morning serum before sunscreen.',
    skinFeel: 'Cooling, weightless, satin',
    skinTypes: ['Oily Skin', 'Combination Skin', 'Normal Skin'],
    inStock: true,
    isFeatured: true,
    sampleRating: 4.8,
    sampleReviewCount: 38,
    imageUrl: IMG.marbleCreamJar,
  },
  {
    id: 'elora-nocturne-nectar-balm',
    slug: 'nocturne-honeybush-rich-balm',
    name: 'Nocturne Honeybush Rich Balm',
    subtitle: 'Intensive overnight moisture cocoon',
    category: 'Moisturisers',
    collectionId: 'barrier-calm',
    priceInr: 3350,
    volume: '50 ml',
    shortDescription:
      'Rich kokum butter, honeybush ferment, and squalane balm for parched winter or travel-weary skin.',
    description:
      'A dense, slow-melting botanical salve that softens dry patches overnight, sealing in serums when climate or air-conditioning depletes hydration.',
    ingredients: [
      'Kokum Butter',
      'Honeybush Ferment',
      'Phytosterols',
      'Squalane',
    ],
    ritualStep:
      'Warm a small dollop between fingertips and press over damp skin as the final evening step.',
    skinFeel: 'Rich, enveloping, dewy',
    skinTypes: ['Dry Skin', 'Sensitive Skin'],
    inStock: true,
    sampleRating: 4.9,
    sampleReviewCount: 22,
    imageUrl: IMG.hero,
    imageCrop: {
      scale: 2.15,
      objectPosition: '77% 72%',
    },
  },
  {
    id: 'elora-daily-silk-lotion',
    slug: 'white-tea-daily-silk-lotion',
    name: 'White Tea Daily Silk Lotion',
    subtitle: 'Featherlight daytime moisture milk',
    category: 'Moisturisers',
    collectionId: 'lumiere-ritual',
    priceInr: 2450,
    volume: '75 ml',
    shortDescription:
      'Breathable fluid lotion infused with white tea antioxidants and light jojoba esters for everyday wear.',
    description:
      'Designed as an effortless middle ground between gel and cream—absorbs in under ten seconds to leave balanced softness under mineral sun care.',
    ingredients: [
      'White Tea Extract',
      'Jojoba Esters',
      'Sodium Hyaluronate',
      'Bisabolol',
    ],
    ritualStep:
      'Smooth two pumps gently across face and neck morning and night.',
    skinFeel: 'Silky, balanced, supple',
    skinTypes: ['Normal Skin', 'Combination Skin', 'Sensitive Skin'],
    inStock: true,
    sampleRating: 4.8,
    sampleReviewCount: 26,
    imageUrl: IMG.milkCleanser,
    imageCrop: {
      flipX: true,
      scale: 1.15,
      objectPosition: '48% 54%',
      filter: 'saturate(0.92) brightness(1.02)',
    },
  },

  // === 4. SUNSCREENS (3 products) ===
  {
    id: 'elora-mineral-sun-veil',
    slug: 'sheer-mineral-sun-veil-spf50',
    name: 'Sheer Mineral Sun Veil SPF 50',
    subtitle: 'Daily broad-spectrum fluid',
    category: 'Sunscreens',
    collectionId: 'solar-veil',
    priceInr: 2650,
    volume: '50 ml',
    shortDescription:
      'Breathable mineral UV fluid with non-nano zinc oxide and soothing ectoin for an invisible finish.',
    description:
      'Created for warm climates and everyday wear under makeup or bare skin. Our fluid suspension blends rapidly without chalkiness, pairing mineral protection with antioxidant green tea.',
    ingredients: [
      'Non-Nano Zinc Oxide',
      'Ectoin',
      'Green Tea Leaf Ferment',
      'Bisabolol',
    ],
    ritualStep:
      'Shake gently before use. Apply two finger-lengths evenly over face and neck as the final morning step.',
    skinFeel: 'Weightless, velvety, zero cast',
    skinTypes: ['Normal Skin', 'Combination Skin', 'Oily Skin', 'Sensitive Skin'],
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
    sampleRating: 4.9,
    sampleReviewCount: 73,
    imageUrl: IMG.sunscreenFluid,
    tag: 'Daily Essential',
  },
  {
    id: 'elora-silk-dewy-spf40',
    slug: 'botanical-silk-dewy-spf40',
    name: 'Botanical Silk Dewy SPF 40',
    subtitle: 'Nourishing daytime UV cushion cream',
    category: 'Sunscreens',
    collectionId: 'solar-veil',
    priceInr: 2750,
    volume: '50 ml',
    shortDescription:
      'Hydrating mineral-hybrid sun cream enriched with squalane and rosewater for dry or winter complexions.',
    description:
      'Doubles as a light daytime moisturiser and broad-spectrum shield, wrapping dry skin in soft dewy comfort without pilling.',
    ingredients: [
      'Non-Nano Zinc Oxide',
      'Plant Squalane',
      'Damask Rosewater',
      'Vitamin E',
    ],
    ritualStep:
      'Smooth generously over face, ears, and neck fifteen minutes prior to daylight exposure.',
    skinFeel: 'Dewy, cushioned, soft',
    skinTypes: ['Dry Skin', 'Normal Skin', 'Sensitive Skin'],
    inStock: true,
    sampleRating: 4.8,
    sampleReviewCount: 29,
    imageUrl: IMG.porcelainFlask,
    imageCrop: {
      flipX: true,
      scale: 1.2,
      objectPosition: '50% 52%',
      filter: 'sepia(0.06) brightness(1.02)',
    },
  },
  {
    id: 'elora-mineral-touch-stick',
    slug: 'mineral-touch-sun-stick-spf50',
    name: 'Mineral Touch Sun Stick SPF 50',
    subtitle: 'Portable matte reapplication balm',
    category: 'Sunscreens',
    collectionId: 'solar-veil',
    priceInr: 2250,
    volume: '20 g',
    shortDescription:
      'Pocket-sized matte botanical sun balm crafted with rice bran wax for clean midday touch-ups.',
    description:
      'Glides effortlessly across cheekbones, nose bridge, and shoulders without disturbing bare skin or light tint, leaving a powdery soft-focus finish.',
    ingredients: [
      'Zinc Oxide',
      'Rice Bran Wax',
      'Candelilla Wax',
      'Calendula Extract',
    ],
    ritualStep:
      'Swipe three to four even passes over exposed areas every two to three hours outdoors.',
    skinFeel: 'Soft-matte, dry-touch, effortless',
    skinTypes: ['Oily Skin', 'Combination Skin', 'Normal Skin'],
    inStock: false,
    sampleRating: 4.7,
    sampleReviewCount: 16,
    imageUrl: IMG.lipDuo,
    imageCrop: {
      scale: 1.55,
      objectPosition: '68% 48%',
    },
  },

  // === 5. FACE MASKS (3 products) ===
  {
    id: 'elora-sage-kaolin-mask',
    slug: 'french-sage-kaolin-clay-mask',
    name: 'Sage & Kaolin Clarifying Mask',
    subtitle: 'Creamy stoneware purifying treatment',
    category: 'Face Masks',
    collectionId: 'barrier-calm',
    priceInr: 2550,
    volume: '60 g',
    shortDescription:
      'Whipped green illite clay, white kaolin, and calendula emulsion that clarifies without cracking.',
    description:
      'Unlike drying clay masks that tighten uncomfortably, our creamy stone-jar emulsion stays supple on the skin while lifting excess oil and refining appearance.',
    ingredients: [
      'French White Kaolin',
      'Green Illite Clay',
      'Rice Bran Oil',
      'Calendula Extract',
    ],
    ritualStep:
      'Smooth an even layer over clean skin once or twice weekly. Rinse gently with warm water after 10 minutes.',
    skinFeel: 'Refined, velvety, calm',
    skinTypes: ['Oily Skin', 'Combination Skin', 'Normal Skin'],
    inStock: true,
    isFeatured: true,
    sampleRating: 4.9,
    sampleReviewCount: 44,
    imageUrl: IMG.sageMaskJar,
  },
  {
    id: 'elora-hibiscus-honey-mask',
    slug: 'hibiscus-nectar-overnight-mask',
    name: 'Hibiscus Nectar Overnight Mask',
    subtitle: 'Sleeping hydration & softness veil',
    category: 'Face Masks',
    collectionId: 'lumiere-ritual',
    priceInr: 2950,
    volume: '60 ml',
    shortDescription:
      'Silky botanical sleeping mask with hibiscus flower acids and fermented oat to restore morning bounce.',
    description:
      'Designed to replace your night cream twice a week, cocooning dry complexions in cool plant humectants while mildly smoothing surface dullness.',
    ingredients: [
      'Hibiscus Sabdariffa',
      'Fermented Oat Filtrate',
      'Sodium Hyaluronate',
      'Shea Esters',
    ],
    ritualStep:
      'Smooth a generous layer over clean skin before sleep and rinse as usual in the morning.',
    skinFeel: 'Plump, dewy, rested',
    skinTypes: ['Dry Skin', 'Normal Skin', 'Sensitive Skin'],
    inStock: true,
    sampleRating: 4.8,
    sampleReviewCount: 25,
    imageUrl: IMG.blushMaskJar,
  },
  {
    id: 'elora-matcha-cooling-gel-mask',
    slug: 'matcha-cica-cooling-gel-mask',
    name: 'Matcha & Cica Cooling Mask',
    subtitle: 'Instant soothing botanical gel',
    category: 'Face Masks',
    collectionId: 'barrier-calm',
    priceInr: 2350,
    volume: '60 ml',
    shortDescription:
      'Chilled green tea matcha and centella gel mask to refresh sun-warmed or wind-flushed skin.',
    description:
      'Stored at room temperature or chilled in the fridge, this translucent botanical jelly cools on contact and restores calm hydration in ten minutes.',
    ingredients: [
      'Uji Matcha Extract',
      'Centella Asiatica',
      'Cucumber Distillate',
      'Panthenol',
    ],
    ritualStep:
      'Apply a generous layer after cleansing, rest for 10–15 minutes, then tissue or rinse clean.',
    skinFeel: 'Chilled, tranquil, hydrated',
    skinTypes: ['Sensitive Skin', 'Oily Skin', 'Combination Skin', 'Normal Skin'],
    inStock: true,
    sampleRating: 4.8,
    sampleReviewCount: 21,
    imageUrl: IMG.giftSet,
    imageCrop: {
      scale: 2.25,
      objectPosition: '50% 58%',
    },
  },

  // === 6. TONERS (3 products) ===
  {
    id: 'elora-rosewater-essence-mist',
    slug: 'damask-rose-hydrating-essence',
    name: 'Damask Rose Hydrating Mist',
    subtitle: 'Micro-mist toning face essence',
    category: 'Toners',
    collectionId: 'lumiere-ritual',
    priceInr: 2150,
    volume: '100 ml',
    shortDescription:
      'First-distillation damask rosewater and snow mushroom essence to prep and replenish thirsty skin.',
    description:
      'Bridging cleansing and serum application, this ultra-fine mist drenches the outer epidermis in humectant hydration so subsequent botanical actives absorb with greater ease.',
    ingredients: [
      'Damask Rose Distillate',
      'Tremella Fuciformis',
      'Panthenol B5',
      'Sodium PCA',
    ],
    ritualStep:
      'Hold 20 cm from face and mist generously after cleansing, or anytime midday warmth calls for refreshment.',
    skinFeel: 'Dewy, cooled, refreshed',
    skinTypes: ['Dry Skin', 'Normal Skin', 'Sensitive Skin', 'Combination Skin'],
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
    sampleRating: 4.9,
    sampleReviewCount: 52,
    imageUrl: IMG.tonerMist,
    tag: 'Atelier Favorite',
  },
  {
    id: 'elora-neroli-pore-toner',
    slug: 'neroli-green-tea-balancing-toner',
    name: 'Neroli & Green Tea Balancing Toner',
    subtitle: 'Alcohol-free clarifying lotion',
    category: 'Toners',
    collectionId: 'solar-veil',
    priceInr: 1950,
    volume: '120 ml',
    shortDescription:
      'Bitter orange blossom water with green tea polyphenols to refresh T-zone clarity gently.',
    description:
      'Formulated without drying alcohols, this crisp floral lotion removes final mineral residue from tap water and primes skin for lightweight serums.',
    ingredients: [
      'Citrus Aurantium Neroli',
      'Camellia Sinensis Leaf',
      'Niacinamide 2%',
      'Allantoin',
    ],
    ritualStep:
      'Pat into skin with clean palms or sweep softly using a reusable cotton pad after cleansing.',
    skinFeel: 'Crisp, clean, balanced',
    skinTypes: ['Oily Skin', 'Combination Skin', 'Normal Skin'],
    inStock: true,
    sampleRating: 4.7,
    sampleReviewCount: 28,
    imageUrl: IMG.botanicalToner,
  },
  {
    id: 'elora-rice-milky-toner',
    slug: 'fermented-rice-ceramide-milky-toner',
    name: 'Fermented Rice Milky Toner',
    subtitle: 'Essence-in-lotion hydrating step',
    category: 'Toners',
    collectionId: 'barrier-calm',
    priceInr: 2250,
    volume: '120 ml',
    shortDescription:
      'Cushioning fermented rice filtrate and plant ceramides in a fluid milky toner for dry complexions.',
    description:
      'A deeply comforting toner-essence hybrid that immediately softens tight post-wash skin and leaves a velvety glow.',
    ingredients: [
      'Sake Rice Filtrate',
      'Oat Ceramides',
      'Meadowfoam Esters',
      'Glycerin',
    ],
    ritualStep:
      'Pour a coin-sized pool into palms and press gently across face and neck before serum.',
    skinFeel: 'Milky, plush, comforting',
    skinTypes: ['Dry Skin', 'Sensitive Skin', 'Normal Skin'],
    inStock: true,
    sampleRating: 4.9,
    sampleReviewCount: 36,
    imageUrl: IMG.sageCleanser,
    imageCrop: {
      flipX: true,
      scale: 1.18,
      objectPosition: '50% 45%',
      filter: 'sepia(0.08) brightness(1.03)',
    },
  },

  // === 7. EYE CARE (3 products) ===
  {
    id: 'elora-amber-eye-roller',
    slug: 'coffee-bean-amber-eye-elixir',
    name: 'Coffee Bean & Peptide Eye Elixir',
    subtitle: 'Cooling rollerball orbital serum',
    category: 'Eye Care',
    collectionId: 'lumiere-ritual',
    priceInr: 2800,
    volume: '15 ml',
    shortDescription:
      'Cooling botanical peptide and green coffee seed concentrate with a gentle glide applicator.',
    description:
      'Delicate skin around the eyes benefits from weightless moisture. Hibiscus flower peptides and green coffee seed extract visibly refresh morning puffiness without migrating.',
    ingredients: [
      'Green Coffee Seed',
      'Hibiscus Seed Peptides',
      'Multi-Weight Hyaluronic Acid',
      'Cucumber Hydrosol',
    ],
    ritualStep:
      'Glide softly along the under-eye orbital bone morning and evening, then tap gently with the ring finger.',
    skinFeel: 'Cooling, taut, refreshed',
    skinTypes: ['Normal Skin', 'Oily Skin', 'Combination Skin', 'Dry Skin', 'Sensitive Skin'],
    inStock: true,
    isFeatured: true,
    sampleRating: 4.8,
    sampleReviewCount: 39,
    imageUrl: IMG.eyeBottle,
  },
  {
    id: 'elora-chamomile-eye-cream',
    slug: 'chamomile-ceramide-eye-butter',
    name: 'Chamomile Ceramide Eye Cream',
    subtitle: 'Cushioning under-eye moisture balm',
    category: 'Eye Care',
    collectionId: 'barrier-calm',
    priceInr: 2950,
    volume: '15 ml',
    shortDescription:
      'Fragrance-free eye emulsion with squalane, chamomile, and ceramides to soften dry fine lines.',
    description:
      'Whipped to melt at skin temperature, creating a smooth, crease-resistant canvas beneath concealer or worn alone.',
    ingredients: [
      'Roman Chamomile',
      'Plant Ceramides',
      'Squalane',
      'Shea Unsaponifiables',
    ],
    ritualStep:
      'Dot a grain-of-rice amount beneath each eye and pat gently until absorbed.',
    skinFeel: 'Cushioned, smooth, velvety',
    skinTypes: ['Dry Skin', 'Sensitive Skin', 'Normal Skin'],
    inStock: true,
    sampleRating: 4.9,
    sampleReviewCount: 24,
    imageUrl: IMG.marbleCreamJar,
    imageCrop: {
      scale: 1.35,
      objectPosition: '50% 56%',
      filter: 'contrast(1.04) saturate(0.9)',
    },
  },
  {
    id: 'elora-cornflower-eye-gel',
    slug: 'cornflower-brightening-eye-gel',
    name: 'Cornflower Depuffing Eye Gel',
    subtitle: 'Featherlight morning eye hydrator',
    category: 'Eye Care',
    collectionId: 'solar-veil',
    priceInr: 2450,
    volume: '15 ml',
    shortDescription:
      'Crisp cornflower distillate and niacinamide gel that wakes tired eyes in warm climates.',
    description:
      'Zero heavy oils or waxes—ideal for humid mornings or anyone seeking fast-absorbing, cooling eye hydration.',
    ingredients: [
      'Centaurea Cornflower Water',
      'Niacinamide 2%',
      'Aloe Juice',
      'Glycerin',
    ],
    ritualStep:
      'Smooth half a pump around the orbital contour each morning.',
    skinFeel: 'Cool, buoyant, weightless',
    skinTypes: ['Oily Skin', 'Combination Skin', 'Normal Skin'],
    inStock: false,
    sampleRating: 4.7,
    sampleReviewCount: 15,
    imageUrl: IMG.giftSet,
    imageCrop: {
      scale: 2.35,
      objectPosition: '63% 52%',
    },
  },

  // === 8. BODY CARE (4 products) ===
  {
    id: 'elora-amber-body-elixir',
    slug: 'amber-neroli-body-elixir',
    name: 'Amber Neroli Body Elixir',
    subtitle: 'Dry botanical body oil',
    category: 'Body Care',
    collectionId: 'body-rituals',
    priceInr: 2950,
    volume: '100 ml',
    shortDescription:
      'Cold-pressed sweet almond, jojoba, and Tunisian neroli oil for luminous, deeply nourished skin.',
    description:
      'An aromatic evening ritual crafted from slow-infused botanical oils. Absorbs swiftly after bathing to seal in moisture while imparting a subtle veil of bitter orange blossom and cedarwood.',
    ingredients: [
      'Golden Jojoba Oil',
      'Sweet Almond Oil',
      'Tunisian Neroli',
      'Vitamin E Tocopherol',
    ],
    ritualStep:
      'Pour a small pool into palms and sweep over warm, towel-dampened skin immediately after showering.',
    skinFeel: 'Supple, luminous, satin-dry',
    skinTypes: ['Dry Skin', 'Normal Skin', 'Combination Skin'],
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
    sampleRating: 4.9,
    sampleReviewCount: 46,
    imageUrl: IMG.bodyOil,
    tag: 'Best Seller',
  },
  {
    id: 'elora-vetiver-hand-balm',
    slug: 'vetiver-shea-body-hand-balm',
    name: 'Vetiver & Shea Hand Balm',
    subtitle: 'Concentrated hand & cuticle salve',
    category: 'Body Care',
    collectionId: 'body-rituals',
    priceInr: 1650,
    volume: '75 ml',
    shortDescription:
      'Rich ungreasy botanical balm scented lightly with wild vetiver root and bergamot peel.',
    description:
      'Formulated for hard-working hands, elbows, and cuticles. A blend of unrefined shea, kokum butter, and calming vetiver restores smoothness without leaving residue on linen or paper.',
    ingredients: [
      'Kokum Butter',
      'Unrefined Shea',
      'Haitian Vetiver Root',
      'Bergamot Peel Oil',
    ],
    ritualStep:
      'Warm a ribbon of balm between hands and massage into knuckles, cuticles, and dry patches as needed.',
    skinFeel: 'Protective, velvety, grounded',
    skinTypes: ['Dry Skin', 'Normal Skin', 'Sensitive Skin'],
    inStock: true,
    sampleRating: 4.9,
    sampleReviewCount: 33,
    imageUrl: IMG.amberLinen,
    imageCrop: {
      flipX: true,
      scale: 1.25,
      objectPosition: '54% 58%',
    },
  },
  {
    id: 'elora-sandalwood-body-wash',
    slug: 'mysore-sandalwood-body-cleanser',
    name: 'Sandalwood & Oat Body Wash',
    subtitle: 'Low-lather aromatic bath gel',
    category: 'Body Care',
    collectionId: 'body-rituals',
    priceInr: 2150,
    volume: '250 ml',
    shortDescription:
      'Gentle botanical body cleanser with colloidal oat and warm Australian sandalwood notes.',
    description:
      'Leaves skin calm and softly scented after warm showers without harsh sulfates or synthetic perfume cling.',
    ingredients: [
      'Colloidal Oat',
      'Santalum Album Oil',
      'Coco-Glucoside',
      'Aloe Leaf Juice',
    ],
    ritualStep:
      'Lather gently over damp skin with hands or a linen washcloth, then rinse thoroughly.',
    skinFeel: 'Soft, tranquil, hydrated',
    skinTypes: ['Normal Skin', 'Dry Skin', 'Sensitive Skin', 'Oily Skin'],
    inStock: true,
    sampleRating: 4.8,
    sampleReviewCount: 27,
    imageUrl: IMG.botanicalToner,
    imageCrop: {
      flipX: true,
      scale: 1.22,
      objectPosition: '48% 50%',
      filter: 'sepia(0.1) contrast(1.03)',
    },
  },
  {
    id: 'elora-bamboo-body-polish',
    slug: 'bamboo-salt-botanical-body-polish',
    name: 'Bamboo & Sea Salt Body Polish',
    subtitle: 'Whipped oil-in-salt exfoliant',
    category: 'Body Care',
    collectionId: 'body-rituals',
    priceInr: 2350,
    volume: '200 g',
    shortDescription:
      'Fine solar sea salt suspended in sweet almond and bamboo stem extract for silky smoothing.',
    description:
      'Melts slowly across damp shoulders, knees, and arms, rinsing into a gentle conditioning veil so body lotion becomes optional.',
    ingredients: [
      'Fine Solar Sea Salt',
      'Bamboo Stem Powder',
      'Sweet Almond Oil',
      'Cardamom Seed Oil',
    ],
    ritualStep:
      'Massage over damp skin in slow circular motions once or twice weekly before rinsing.',
    skinFeel: 'Polished, cushioned, glowing',
    skinTypes: ['Normal Skin', 'Dry Skin', 'Combination Skin'],
    inStock: true,
    sampleRating: 4.8,
    sampleReviewCount: 19,
    imageUrl: IMG.bodyPolishJar,
  },

  // === 9. LIP CARE (3 products) ===
  {
    id: 'elora-champagne-lip-duo',
    slug: 'shea-rose-peptide-lip-salve',
    name: 'Shea & Rose Peptide Lip Salve',
    subtitle: 'Cushioning botanical lip treatment',
    category: 'Lip Care',
    collectionId: 'barrier-calm',
    priceInr: 1350,
    volume: '12 g',
    shortDescription:
      'Silky shea, kokum, and rose wax treatment in a sculpted matte pot and travel tube finish.',
    description:
      'Restores supple softness to dry lips without sticky glossiness, leaving a subtle natural sheen.',
    ingredients: [
      'Refined Shea Butter',
      'Damask Rose Wax',
      'Kokum Butter',
      'Vitamin E',
    ],
    ritualStep:
      'Smooth across lips morning, evening, or beneath lip colour whenever comfort is needed.',
    skinFeel: 'Cushioned, plush, satin',
    skinTypes: ['Dry Skin', 'Normal Skin', 'Sensitive Skin', 'Combination Skin'],
    inStock: true,
    isFeatured: true,
    sampleRating: 4.9,
    sampleReviewCount: 54,
    imageUrl: IMG.lipDuo,
    tag: 'Travel Favorite',
  },
  {
    id: 'elora-fig-overnight-lip-mask',
    slug: 'wild-fig-overnight-lip-mask',
    name: 'Wild Fig Overnight Lip Mask',
    subtitle: 'Intensive sleeping lip nectar',
    category: 'Lip Care',
    collectionId: 'lumiere-ritual',
    priceInr: 1550,
    volume: '15 g',
    shortDescription:
      'Plush berry-seed and mango butter sleeping mask for deeply chapped or wind-worn lips.',
    description:
      'Forms a breathable overnight cushion that gently softens dry flakes by morning with cold-pressed fig seed oil.',
    ingredients: [
      'Fig Seed Oil',
      'Mango Seed Butter',
      'Jojoba Esters',
      'Squalane',
    ],
    ritualStep:
      'Apply a generous coat before sleep as the final touch of your evening ritual.',
    skinFeel: 'Rich, glossy-calm, comforting',
    skinTypes: ['Dry Skin', 'Sensitive Skin', 'Normal Skin'],
    inStock: true,
    sampleRating: 4.8,
    sampleReviewCount: 30,
    imageUrl: IMG.lipDuo,
    imageCrop: {
      scale: 1.7,
      objectPosition: '33% 66%',
    },
  },
  {
    id: 'elora-mineral-lip-balm-spf25',
    slug: 'chamomile-mineral-lip-veil-spf25',
    name: 'Chamomile Mineral Lip Veil SPF 25',
    subtitle: 'Daytime sheer sun-protecting balm',
    category: 'Lip Care',
    collectionId: 'solar-veil',
    priceInr: 1450,
    volume: '4.5 g',
    shortDescription:
      'Invisible mineral zinc lip stick infused with bisabolol and sweet almond oil for sunny days.',
    description:
      'Protects delicate lip skin from daylight dryness without chalkiness or bitter sunscreen taste.',
    ingredients: [
      'Non-Nano Zinc Oxide',
      'Bisabolol',
      'Sweet Almond Oil',
      'Candelilla Wax',
    ],
    ritualStep:
      'Glide evenly across lips prior to outdoor time and reapply every two hours.',
    skinFeel: 'Smooth, sheer, weightless',
    skinTypes: ['Normal Skin', 'Oily Skin', 'Combination Skin', 'Sensitive Skin', 'Dry Skin'],
    inStock: false,
    sampleRating: 4.7,
    sampleReviewCount: 18,
    imageUrl: IMG.sunscreenFluid,
    imageCrop: {
      scale: 1.4,
      objectPosition: '50% 42%',
      filter: 'brightness(1.03) saturate(0.95)',
    },
  },
];

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'lumiere-ritual',
    title: 'Lumière Morning Rituals',
    kicker: '01 · Morning Clarity & Glow',
    ritualTime: 'Morning',
    description:
      'Hydrating mists, brightening botanical serums, and silky lotions designed to wake skin gently for daylight.',
    categoryFilter: 'Face Serums',
    imageUrl: IMG.serumDropper,
  },
  {
    id: 'barrier-calm',
    title: 'Barrier & Evening Calm',
    kicker: '02 · Evening Restoration',
    ritualTime: 'Evening',
    description:
      'Oat ceramides, soothing masks, and rich night balms crafted to replenish comfort after long days.',
    categoryFilter: 'Moisturisers',
    imageUrl: IMG.marbleCreamJar,
  },
  {
    id: 'solar-veil',
    title: 'Solar Veil Daylight Care',
    kicker: '03 · Breathable Protection',
    ritualTime: 'Morning',
    description:
      'Featherlight mineral UV fluids and oil-balancing botanicals created for warm, sunlit climates.',
    categoryFilter: 'Sunscreens',
    imageUrl: IMG.sunscreenFluid,
  },
  {
    id: 'body-rituals',
    title: 'Atelier Body & Bath',
    kicker: '04 · Unhurried Restoration',
    ritualTime: 'Evening',
    description:
      'Cold-pressed neroli elixirs, sandalwood washes, and vetiver balms for quiet post-bath warmth.',
    categoryFilter: 'Body Care',
    imageUrl: IMG.bodyPolishJar,
  },
];

export const GIFT_COFFRETS: GiftCoffret[] = [
  {
    id: 'coffret-radiance-trio',
    title: 'The Signature Radiance Coffret',
    subtitle: 'Three-step morning ritual in linen presentation box',
    description:
      'Includes Botanical Sage Gel Cleanser, Damask Rose Hydrating Mist, and Lumière Botanical Radiance Serum wrapped in unbleached linen.',
    priceInr: 6850,
    includedProductIds: [
      'elora-sage-gel-cleanser',
      'elora-rosewater-essence-mist',
      'elora-lumiere-serum',
    ],
    imageUrl: IMG.giftSet,
  },
  {
    id: 'coffret-evening-calm',
    title: 'The Quiet Evening Edit',
    subtitle: 'Restorative barrier care set',
    description:
      'Pairs Alabaster Oat Milk Cleanser, Velvet Ceramide Barrier Cream, and Shea & Rose Peptide Lip Salve for dry or travel-weary skin.',
    priceInr: 5950,
    includedProductIds: [
      'elora-oat-milk-cleanser',
      'elora-velvet-barrier-cream',
      'elora-champagne-lip-duo',
    ],
    imageUrl: IMG.moisturiserJar,
  },
  {
    id: 'coffret-body-sanctuary',
    title: 'The Sanctuary Body Duo',
    subtitle: 'Post-bath oil & balm pairing',
    description:
      'Amber Neroli Body Elixir alongside Vetiver & Shea Hand Balm for an aromatic evening unwind.',
    priceInr: 4250,
    includedProductIds: [
      'elora-amber-body-elixir',
      'elora-vetiver-hand-balm',
    ],
    imageUrl: IMG.bodyOil,
  },
];

export const INGREDIENT_EDIT: IngredientProfile[] = [
  {
    id: 'ing-squalane',
    name: 'Botanical Squalane',
    origin: 'Sugarcane-Derived · Olive-Identical Lipid',
    role: 'Weightless Barrier Cushion',
    description:
      'Bio-fermented plant squalane mirrors skin’s natural sebum structure, delivering supple softness without clogging pores or leaving surface shine.',
    searchKey: 'Squalane',
    imageUrl: IMG.serumDropper,
  },
  {
    id: 'ing-ceramides',
    name: 'Oat Kernel Ceramides',
    origin: 'Cold-Extracted Nordic Oat',
    role: 'Moisture Retention Support',
    description:
      'Skin-identical lipid complexes drawn from oat kernels help calm dryness and reinforce the outer moisture barrier in dry or air-conditioned rooms.',
    searchKey: 'Ceramide',
    imageUrl: IMG.moisturiserJar,
  },
  {
    id: 'ing-sage',
    name: 'Clary Sage Hydrosol',
    origin: 'Steam-Distilled Botanical Water',
    role: 'Balanced Gentle Cleansing',
    description:
      'Aromatic first-distillation sage water softly refreshes oil-prone complexions while preserving calm pH harmony.',
    searchKey: 'Sage',
    imageUrl: IMG.sageCleanser,
  },
  {
    id: 'ing-zinc',
    name: 'Non-Nano Zinc Oxide',
    origin: 'Finely Milled Mineral Filter',
    role: 'Sheer Broad-Spectrum Shield',
    description:
      'Suspended inside light plant esters and ectoin so mineral UV protection spreads cleanly across diverse skin tones with zero chalky cast.',
    searchKey: 'Zinc',
    imageUrl: IMG.sunscreenFluid,
  },
  {
    id: 'ing-rose',
    name: 'Damask Rose Distillate',
    origin: 'Early-Morning Petal Hydrosol',
    role: 'Humectant Prep & Mist',
    description:
      'Naturally rich in soothing floral polyphenols, pure rose hydrosol lightly cools and preps skin before serums.',
    searchKey: 'Rose',
    imageUrl: IMG.tonerMist,
  },
  {
    id: 'ing-centella',
    name: 'Centella Asiatica',
    origin: 'Wild-Harvested Botanical Leaf',
    role: 'Calming Comfort',
    description:
      'Revered across botanical traditions for comforting sensitised, flushed, or weather-stressed complexions.',
    searchKey: 'Centella',
    imageUrl: IMG.sageMaskJar,
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    number: '01',
    title: 'Formulation Restraint',
    body: 'Every ingredient earns its place. We omit unnecessary fillers, synthetic dyes, and overpowering fragrance in favour of calm efficacy.',
  },
  {
    number: '02',
    title: 'Botanical Integrity',
    body: 'Cold-pressed seed oils, gentle hydrosols, and skin-identical ceramides work in quiet harmony with your natural moisture barrier.',
  },
  {
    number: '03',
    title: 'Sensory Architecture',
    body: 'Skincare is tactile. Each emulsion is tuned for slip, absorption speed, and a grounded finish that invites daily stillness.',
  },
  {
    number: '04',
    title: 'Considered Vessels',
    body: 'Frosted glass, matte ceramic, and recyclable aluminium protect delicate botanicals from light while bringing quiet poise to your shelf.',
  },
];

export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'sample-1',
    name: 'Ananya Deshmukh',
    city: 'Mumbai · Sample Customer Review',
    productUsed: 'Lumière Botanical Radiance Serum',
    quote:
      'Two drops on damp skin replace half my morning steps. It settles in seconds with a quiet luminosity that lasts well into the evening.',
  },
  {
    id: 'sample-2',
    name: 'Meera Krishnan',
    city: 'Bengaluru · Sample Customer Review',
    productUsed: 'Sheer Mineral Sun Veil SPF 50',
    quote:
      'Finally a mineral fluid that blends effortlessly on medium-deep skin tones with zero chalkiness and a breathable satin feel.',
  },
  {
    id: 'sample-3',
    name: 'Kavya Sethi',
    city: 'New Delhi · Sample Customer Review',
    productUsed: 'Velvet Ceramide Barrier Cream',
    quote:
      'Through dry winter air, my skin stayed calm and cushioned without feeling congested. The ceramic jar feels like an heirloom object.',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'evening-cleansing-architecture',
    title: 'The Architecture of Evening Cleansing',
    category: 'Daily Rituals',
    readTime: '4 min read',
    publishedAt: 'November 2026',
    excerpt:
      'Why water temperature, forty seconds of unhurried massage, and pH harmony set the stage for everything that follows.',
    imageUrl: IMG.porcelainFlask,
    paragraphs: [
      'Cleansing is often treated as a rushed prelude before serums and creams, yet the way we lift the day from our skin determines how calmly the moisture barrier behaves overnight.',
      'High-alkaline foaming washes strip away surface lipids alongside urban dust, prompting tightness within minutes. Shifting to an amino-acid gel cleanser around pH 5.3 respects the skin’s natural acid mantle.',
      'Take forty unhurried seconds with lukewarm—never hot—water. Massaging gently around the jawline and temples softens facial tension while allowing botanical hydrosols to emulsify mineral sunscreen cleanly.',
    ],
  },
  {
    id: 'hydration-precedes-radiance',
    title: 'Why Hydration Precedes Radiance',
    category: 'Ingredient Notes',
    readTime: '5 min read',
    publishedAt: 'October 2026',
    excerpt:
      'Understanding the interplay between humectant mists, oil-soluble actives, and why damp skin drinks in botanicals more gracefully.',
    imageUrl: IMG.amberLinen,
    paragraphs: [
      'True luminosity rarely comes from surface shimmer; it emerges when outer skin cells are plump with water and sealed smoothly under a breathable lipid film.',
      'Applying an oil-rich serum onto bone-dry skin can sometimes sit on the surface. When skin is lightly misted with damask rose hydrosol and snow mushroom extract first, squalane and sea buckthorn disperse into a thinner, silkier veil.',
      'Think of your evening routine as layering linen over water: hydrate first, press in concentrated actives second, and seal with ceramides.',
    ],
  },
  {
    id: 'mineral-protection-without-cast',
    title: 'Mineral Protection Without the Cast',
    category: 'Formulation Journal',
    readTime: '3 min read',
    publishedAt: 'September 2026',
    excerpt:
      'How modern fluid dispersions and plant-derived emollients transform zinc oxide into an invisible daily silk.',
    imageUrl: IMG.sunscreenFluid,
    paragraphs: [
      'For decades, mineral sunscreens asked for a compromise: dependable broad-spectrum reflection in exchange for thick paste and a noticeable chalky sheen.',
      'By suspending finely milled non-nano zinc oxide within lightweight plant esters and soothing ectoin, modern emulsions glide like a hydrating milk rather than a heavy balm.',
      'Allow sixty seconds after smoothing two finger-lengths across your skin—the fluid sets to a quiet, velvet finish ready for bare skin or effortless makeup.',
    ],
  },
  {
    id: 'seasonal-skin-transitions',
    title: 'Dressing Skin Between Seasons',
    category: 'Skin Type Guidance',
    readTime: '4 min read',
    publishedAt: 'August 2026',
    excerpt:
      'Adjusting texture weight—from airy lotus water gels in monsoon humidity to oat ceramide creams when indoor air turns dry.',
    imageUrl: IMG.blushMaskJar,
    paragraphs: [
      'Just as we trade heavy wool for breathable linen when temperatures climb, skin rarely asks for the exact same emulsion thickness twelve months a year.',
      'During humid coastal months, misting with Damask Rose Hydrating Mist beneath Sacred Lotus Water Gel-Cream keeps hydration buoyant without trapping heat.',
      'As winter winds arrive, swapping to Alabaster Oat Milk Cleanser and layering Velvet Ceramide Barrier Cream prevents afternoon tightness cleanly.',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-guidance',
    question: 'How should I use the Skin Type discovery filter?',
    answer:
      'Our Skin Type filters offer general product browsing guidance based on texture weight and botanical feel (for example, lighter gels for oilier zones or richer ceramide creams for dry skin). They are not medical diagnoses or guaranteed treatment plans.',
  },
  {
    id: 'faq-demo-checkout',
    question: 'Does checkout or order tracking process real payments or shipments?',
    answer:
      'No. ÉLORA SKIN is a complete interactive e-commerce demonstration. Checkout generates a simulated demo order ID stored locally in your browser so you can immediately test the Order Tracking timeline and My Account order history without any real charge.',
  },
  {
    id: 'faq-layering',
    question: 'In what order do I layer an ÉLORA SKIN ritual?',
    answer:
      'A classic sequence flows from thinnest to richest consistency: Cleanser first, followed by Hydrating Toner or Mist on damp skin, Face Serum, Eye Care, Moisturiser, and Mineral Sunscreen each morning.',
  },
  {
    id: 'faq-packaging',
    question: 'How are ÉLORA SKIN vessels packaged for botanical freshness?',
    answer:
      'Light-sensitive oils and serums are housed in amber or frosted glass and stone-matte ceramic jars to shield delicate plant extracts from direct daylight.',
  },
  {
    id: 'faq-shipping-demo',
    question: 'How does complimentary delivery work in the demo bag?',
    answer:
      'Orders totalling ₹3,000 or more automatically unlock complimentary standard delivery in the cart summary; orders below ₹3,000 display a flat ₹180 delivery estimate.',
  },
];

export const ORDER_STAGES: OrderStageName[] = [
  'Order Placed',
  'Confirmed',
  'Packed',
  'Shipped',
  'Out for Delivery',
  'Delivered',
];

export const INITIAL_DEMO_ORDERS: DemoOrder[] = [
  {
    orderId: 'ELR-8421',
    email: 'ananya@example.com',
    customerName: 'Ananya Deshmukh',
    city: 'Mumbai',
    orderDate: '11 Dec 2026',
    estimatedDelivery: '15 Dec 2026',
    currentStageIndex: 3,
    totalInr: 6100,
    items: [
      {
        productId: 'elora-lumiere-serum',
        name: 'Lumière Botanical Radiance Serum',
        volume: '30 ml',
        quantity: 1,
        priceInr: 3450,
      },
      {
        productId: 'elora-mineral-sun-veil',
        name: 'Sheer Mineral Sun Veil SPF 50',
        volume: '50 ml',
        quantity: 1,
        priceInr: 2650,
      },
    ],
  },
  {
    orderId: 'ELR-7910',
    email: 'meera@example.com',
    customerName: 'Meera Krishnan',
    city: 'Bengaluru',
    orderDate: '09 Dec 2026',
    estimatedDelivery: '14 Dec 2026',
    currentStageIndex: 4,
    totalInr: 5000,
    items: [
      {
        productId: 'elora-velvet-barrier-cream',
        name: 'Velvet Ceramide Barrier Cream',
        volume: '50 ml',
        quantity: 1,
        priceInr: 3150,
      },
      {
        productId: 'elora-sage-gel-cleanser',
        name: 'Botanical Sage Gel Cleanser',
        volume: '150 ml',
        quantity: 1,
        priceInr: 1850,
      },
    ],
  },
  {
    orderId: 'ELR-6504',
    email: 'kavya@example.com',
    customerName: 'Kavya Sethi',
    city: 'New Delhi',
    orderDate: '02 Dec 2026',
    estimatedDelivery: '06 Dec 2026',
    currentStageIndex: 5,
    totalInr: 4300,
    items: [
      {
        productId: 'elora-amber-body-elixir',
        name: 'Amber Neroli Body Elixir',
        volume: '100 ml',
        quantity: 1,
        priceInr: 2950,
      },
      {
        productId: 'elora-champagne-lip-duo',
        name: 'Shea & Rose Peptide Lip Salve',
        volume: '12 g',
        quantity: 1,
        priceInr: 1350,
      },
    ],
  },
  {
    orderId: 'ELR-9012',
    email: 'guest@eloraskin.example',
    customerName: 'Atelier Guest',
    city: 'Pune',
    orderDate: '13 Dec 2026',
    estimatedDelivery: '18 Dec 2026',
    currentStageIndex: 2,
    totalInr: 4700,
    items: [
      {
        productId: 'elora-rosewater-essence-mist',
        name: 'Damask Rose Hydrating Mist',
        volume: '100 ml',
        quantity: 1,
        priceInr: 2150,
      },
      {
        productId: 'elora-sage-kaolin-mask',
        name: 'Sage & Kaolin Clarifying Mask',
        volume: '60 g',
        quantity: 1,
        priceInr: 2550,
      },
    ],
  },
];
