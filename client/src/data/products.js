// Centralized realistic product data for ShopSphere across all 9 designated categories
export const categories = [
  {
    id: 'grocery',
    slug: 'grocery',
    name: 'Grocery',
    description: 'Artisanal pantry goods, organic harvests & cold-pressed oils',
    count: '84 Items',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80',
    gridSpan: 'col-span-1 md:col-span-2 row-span-2', // For asymmetrical editorial grid
    badge: 'Organic & Raw'
  },
  {
    id: 'shoes',
    slug: 'shoes',
    name: 'Shoes',
    description: 'Architectural footwear, monochrome leather sneakers & boots',
    count: '62 Items',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80',
    gridSpan: 'col-span-1 md:col-span-1 row-span-2',
    badge: 'Handcrafted'
  },
  {
    id: 'apparel',
    slug: 'apparel',
    name: 'Apparel',
    description: 'Minimalist tailoring, heavyweight cottons & cashmere layers',
    count: '115 Items',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80',
    gridSpan: 'col-span-1 md:col-span-1 row-span-1',
    badge: 'Seasonal Edit'
  },
  {
    id: 'stationery',
    slug: 'stationery',
    name: 'Stationery',
    description: 'Japanese brass pens, linen-bound notebooks & studio tools',
    count: '48 Items',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=1000&q=80',
    gridSpan: 'col-span-1 md:col-span-1 row-span-1',
    badge: 'Studio Precision'
  },
  {
    id: 'bakery',
    slug: 'bakery',
    name: 'Bakery',
    description: 'Wild sourdoughs, laminated croissants & single-origin cocoa brioche',
    count: '36 Items',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80',
    gridSpan: 'col-span-1 md:col-span-1 row-span-1',
    badge: 'Baked Daily'
  },
  {
    id: 'sports',
    slug: 'sports',
    name: 'Sports',
    description: 'Matte training equipment, carbon fiber frames & performance gear',
    count: '54 Items',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1000&q=80',
    gridSpan: 'col-span-1 md:col-span-1 row-span-1',
    badge: 'High Performance'
  },
  {
    id: 'furniture',
    slug: 'furniture',
    name: 'Furniture',
    description: 'Sculptural seating, Nordic oak tables & modernist lighting',
    count: '70 Items',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
    gridSpan: 'col-span-1 md:col-span-2 row-span-1',
    badge: 'Curated Living'
  },
  {
    id: 'plants',
    slug: 'plants',
    name: 'Plants',
    description: 'Architectural indoor greenery potted in hand-cast concrete & ceramic',
    count: '42 Items',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1000&q=80',
    gridSpan: 'col-span-1 md:col-span-1 row-span-1',
    badge: 'Living Decor'
  },
  {
    id: 'books',
    slug: 'books',
    name: 'Books',
    description: 'Monographs on architecture, Scandinavian interiors & typography',
    count: '90 Items',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1000&q=80',
    gridSpan: 'col-span-1 md:col-span-1 row-span-1',
    badge: 'Collector Edition'
  }
];

export const products = [
  // 1. GROCERY
  {
    _id: 'prod-g1',
    id: 'prod-g1',
    name: 'Single-Estate Cold-Pressed Olive Oil',
    category: 'grocery',
    categoryName: 'Grocery',
    brand: 'Peloponnese Reserve',
    price: 3200,
    originalPrice: 3800,
    discount: 16,
    rating: 4.9,
    numReviews: 128,
    inStock: true,
    stock: 45,
    isTrending: true,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isExclusive: true,
    images: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Harvested from century-old Koroneiki groves in Kalamata, bottled in UV-resistant matte black glass within 6 hours of cold pressing.',
    variants: ['500ml', '750ml', '1000ml'],
    colors: ['#242424'],
    specifications: {
      Origin: 'Kalamata, Greece',
      Acidity: '< 0.2%',
      Extraction: 'First Cold Extraction',
      Packaging: 'UV Shielded Glass'
    }
  },
  {
    _id: 'prod-g2',
    id: 'prod-g2',
    name: 'Ceremonial Grade Uji Matcha',
    category: 'grocery',
    categoryName: 'Grocery',
    brand: 'Komorebi Tea',
    price: 4500,
    originalPrice: 5200,
    discount: 13,
    rating: 5.0,
    numReviews: 94,
    inStock: true,
    stock: 30,
    isTrending: true,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: true,
    isExclusive: false,
    images: [
      'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Stone-milled from first-harvest tencha leaves in Kyoto, delivering exceptional umami with emerald green radiance and velvet froth.',
    variants: ['30g Tin', '60g Tin', '100g Refill'],
    colors: ['#0B0B0C'],
    specifications: {
      Cultivar: 'Samidori & Okumidori',
      Harvest: 'First Spring Flush',
      Milling: 'Granite Stone Mill',
      ShelfLife: '12 Months'
    }
  },

  // 2. SHOES
  {
    _id: 'prod-s1',
    id: 'prod-s1',
    name: 'Architectural Minimalist Leather Sneakers',
    category: 'shoes',
    categoryName: 'Shoes',
    brand: 'Atelier Monochrome',
    price: 18500,
    originalPrice: 22000,
    discount: 16,
    rating: 4.8,
    numReviews: 210,
    inStock: true,
    stock: 18,
    isTrending: true,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isExclusive: true,
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Streamlined low-profile silhouette sculpted from Italian full-grain nappa leather with Margom vulcanized rubber cupsole.',
    variants: ['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44'],
    colors: ['#FFFFFF', '#0B0B0C', '#E5E5E5'],
    specifications: {
      Upper: 'Italian Nappa Calfskin',
      Sole: 'Custom Margom Rubber',
      Lining: 'Calf Leather',
      Origin: 'Handcrafted in Civitanova, Italy'
    }
  },
  {
    _id: 'prod-s2',
    id: 'prod-s2',
    name: 'Sculpted Lug Sole Chelsea Boots',
    category: 'shoes',
    categoryName: 'Shoes',
    brand: 'Kjaerholm Footwear',
    price: 24900,
    originalPrice: 29500,
    discount: 15,
    rating: 4.9,
    numReviews: 76,
    inStock: true,
    stock: 12,
    isTrending: false,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    isExclusive: true,
    images: [
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Waxed matte black leather Chelsea boot mounted on an ultra-lightweight geometric Vibram lug sole with elasticized gussets.',
    variants: ['EU 41', 'EU 42', 'EU 43', 'EU 44'],
    colors: ['#0B0B0C'],
    specifications: {
      Construction: 'Goodyear Welted',
      Leather: 'Waxed French Box Calf',
      Sole: 'Vibram Commando Lightweight',
      Waterproofing: 'Hydrophobic Treated'
    }
  },

  // 3. APPAREL
  {
    _id: 'prod-a1',
    id: 'prod-a1',
    name: 'Heavyweight Structured Wool Trench Coat',
    category: 'apparel',
    categoryName: 'Apparel',
    brand: 'Maison Noire',
    price: 36000,
    originalPrice: 45000,
    discount: 20,
    rating: 4.9,
    numReviews: 88,
    inStock: true,
    stock: 9,
    isTrending: true,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isExclusive: true,
    images: [
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Double-breasted oversized silhouette woven from 850gsm virgin Merino wool with concealed horn buttons and deep storm flap.',
    variants: ['S', 'M', 'L', 'XL'],
    colors: ['#0B0B0C', '#242424'],
    specifications: {
      Material: '100% Virgin Merino Wool',
      Weight: '850 GSM',
      Lining: 'Cupro Twill',
      Fit: 'Relaxed Tailored'
    }
  },
  {
    _id: 'prod-a2',
    id: 'prod-a2',
    name: 'Seamless Supima Cotton Boxy Tee',
    category: 'apparel',
    categoryName: 'Apparel',
    brand: 'Studio COS Edit',
    price: 3900,
    originalPrice: 4800,
    discount: 18,
    rating: 4.7,
    numReviews: 340,
    inStock: true,
    stock: 80,
    isTrending: true,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: true,
    isExclusive: false,
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Dense 280gsm long-staple Supima cotton knit with drop shoulder structure and reinforced ribbed collar that never sags.',
    variants: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['#FFFFFF', '#0B0B0C', '#F4F4F4'],
    specifications: {
      Yarn: '100% US Supima Cotton',
      Weight: '280 GSM Interlock',
      Collar: 'Double-needle Bound Rib',
      PreShrunk: 'Yes, garment-washed'
    }
  },

  // 4. STATIONERY
  {
    _id: 'prod-st1',
    id: 'prod-st1',
    name: 'Machined Brass Minimalist Fountain Pen',
    category: 'stationery',
    categoryName: 'Stationery',
    brand: 'Kanso Precision',
    price: 9800,
    originalPrice: 12000,
    discount: 18,
    rating: 4.9,
    numReviews: 145,
    inStock: true,
    stock: 25,
    isTrending: true,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    isExclusive: true,
    images: [
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1585336261026-6807f4333b2e?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'CNC-machined from solid untreated brass with Bock #6 German stainless steel nib. Develops a personal patina with each stroke.',
    variants: ['Fine Nib', 'Medium Nib', 'Broad Nib'],
    colors: ['#D4AF37', '#0B0B0C'],
    specifications: {
      Material: 'Solid C3604 Brass',
      Nib: 'Bock 250 Stainless Steel / Iridium',
      Filling: 'Standard International Converter',
      Weight: '52 grams'
    }
  },
  {
    _id: 'prod-st2',
    id: 'prod-st2',
    name: 'Linen-Bound Dot Grid Design Journal',
    category: 'stationery',
    categoryName: 'Stationery',
    brand: 'Monocle Atelier',
    price: 2400,
    originalPrice: 2900,
    discount: 17,
    rating: 4.8,
    numReviews: 230,
    inStock: true,
    stock: 65,
    isTrending: false,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    isExclusive: false,
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Lays completely flat at 180 degrees. 240 numbered pages of 120gsm bleeding-resistant Japanese acid-free paper.',
    variants: ['A5 Dot Grid', 'A5 Blank', 'A4 Desk'],
    colors: ['#0B0B0C', '#E5E5E5', '#242424'],
    specifications: {
      Pages: '240 Numbered Pages',
      Paper: '120 GSM Acid-Free Cream',
      Binding: 'Smyth-Sewn Hardcover',
      Bookmark: 'Dual Grosgrain Ribbons'
    }
  },

  // 5. BAKERY
  {
    _id: 'prod-b1',
    id: 'prod-b1',
    name: 'Slow-Fermented Heritage Sourdough Batard',
    category: 'bakery',
    categoryName: 'Bakery',
    brand: 'L’Artisan Levain',
    price: 650,
    originalPrice: 750,
    discount: 13,
    rating: 4.9,
    numReviews: 310,
    inStock: true,
    stock: 40,
    isTrending: true,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isExclusive: false,
    images: [
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=1000&q=80'
    ],
    description: '36-hour cold fermented sourdough made with stoneground organic rye and stone oven blistered crust for deep caramelized notes.',
    variants: ['750g Loaf', '1kg Loaf'],
    colors: ['#0B0B0C'],
    specifications: {
      Hydration: '82%',
      Fermentation: '36 Hours Natural Levain',
      Flour: 'Stoneground Wholegrain Rye & T65',
      Storage: 'Consume within 4 days or freeze'
    }
  },
  {
    _id: 'prod-b2',
    id: 'prod-b2',
    name: 'AOP Isigny French Butter Croissants (Box of 6)',
    category: 'bakery',
    categoryName: 'Bakery',
    brand: 'L’Artisan Levain',
    price: 1200,
    originalPrice: 1500,
    discount: 20,
    rating: 5.0,
    numReviews: 180,
    inStock: true,
    stock: 25,
    isTrending: true,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: true,
    isExclusive: true,
    images: [
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Laminated with 27 delicate folds of cultured AOP Normandy butter, yielding an ultra-crisp honeycomb interior.',
    variants: ['Box of 6', 'Box of 12'],
    colors: ['#F4F4F4'],
    specifications: {
      Butter: '84% Fat AOP Beurre d’Isigny',
      Lamination: 'Traditional 3-Turn Fold',
      Quantity: '6 Pieces',
      Packaging: 'Thermal Insulated Box'
    }
  },

  // 6. SPORTS
  {
    _id: 'prod-sp1',
    id: 'prod-sp1',
    name: 'Matte Cast-Iron Sculptural Kettlebell Set',
    category: 'sports',
    categoryName: 'Sports',
    brand: 'Veloce Athletics',
    price: 14500,
    originalPrice: 17500,
    discount: 17,
    rating: 4.8,
    numReviews: 89,
    inStock: true,
    stock: 14,
    isTrending: false,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    isExclusive: true,
    images: [
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Cast from single-pour molten iron with textured matte powder coat finish that retains chalk without slipping.',
    variants: ['12kg', '16kg', '20kg', '24kg'],
    colors: ['#0B0B0C', '#242424'],
    specifications: {
      Material: 'Solid Single-Pour Cast Iron',
      Coating: 'Matte Micro-Textured Powder',
      HandleDiameter: '35mm Competition Standard',
      Tolerance: '+/- 1%'
    }
  },
  {
    _id: 'prod-sp2',
    id: 'prod-sp2',
    name: 'Aerodynamic Toray Carbon Road Bike Helmet',
    category: 'sports',
    categoryName: 'Sports',
    brand: 'Veloce Athletics',
    price: 21000,
    originalPrice: 25000,
    discount: 16,
    rating: 4.9,
    numReviews: 67,
    inStock: true,
    stock: 11,
    isTrending: true,
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    isExclusive: true,
    images: [
      'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Wind-tunnel optimized shell constructed with internal Toray T700 carbon fiber skeleton and magnetic Fidlock buckle.',
    variants: ['Small (51-55cm)', 'Medium (55-59cm)', 'Large (59-63cm)'],
    colors: ['#0B0B0C', '#FFFFFF'],
    specifications: {
      Safety: 'MIPS Air Node Integration',
      Shell: 'In-Mold Polycarbonate + Carbon',
      Weight: '220g (Size M)',
      Ventilation: '18 Wind Tunnel Channeled Vents'
    }
  },

  // 7. FURNITURE
  {
    _id: 'prod-f1',
    id: 'prod-f1',
    name: 'Nordic Solid Oak Lounge Armchair',
    category: 'furniture',
    categoryName: 'Furniture',
    brand: 'Kjaerholm Studio',
    price: 48000,
    originalPrice: 58000,
    discount: 17,
    rating: 5.0,
    numReviews: 54,
    inStock: true,
    stock: 7,
    isTrending: true,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isExclusive: true,
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Hand-shaped solid European oak frame upholstered in Danish bouclé wool with subtle ergonomic incline for deep relaxation.',
    variants: ['Natural White Oak', 'Smoked Black Oak'],
    colors: ['#F4F4F4', '#0B0B0C'],
    specifications: {
      Timber: 'FSC-Certified Solid European Oak',
      Upholstery: 'Kvadrat Fiord 92% Wool',
      Dimensions: '78cm W x 82cm D x 74cm H',
      Origin: 'Copenhagen, Denmark'
    }
  },
  {
    _id: 'prod-f2',
    id: 'prod-f2',
    name: 'Brutalist Travertine & Frosted Glass Table Lamp',
    category: 'furniture',
    categoryName: 'Furniture',
    brand: 'Atelier Luminance',
    price: 19500,
    originalPrice: 24000,
    discount: 19,
    rating: 4.8,
    numReviews: 82,
    inStock: true,
    stock: 16,
    isTrending: true,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: true,
    isExclusive: false,
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Honed Roman travertine plinth supporting a hand-blown frosted opaline glass globe with stepless brass rotary dimmer.',
    variants: ['Honed Beige', 'Charcoal Stone'],
    colors: ['#E5E5E5', '#242424'],
    specifications: {
      Base: 'Solid Italian Roman Travertine',
      Diffuser: 'Hand-Blown Triplex Opal Glass',
      Dimming: 'Integrated Stepless Rotary 0-100%',
      LightSource: 'Warm 2700K Warm Dim LED'
    }
  },

  // 8. PLANTS
  {
    _id: 'prod-p1',
    id: 'prod-p1',
    name: 'Architectural Ficus Lyrata in Hand-Cast Pot',
    category: 'plants',
    categoryName: 'Plants',
    brand: 'Foliage Botanic',
    price: 8900,
    originalPrice: 10500,
    discount: 15,
    rating: 4.9,
    numReviews: 118,
    inStock: true,
    stock: 20,
    isTrending: true,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isExclusive: false,
    images: [
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Mature 4-foot Fiddle Leaf Fig acclimatized to indoor light, potted in custom fluted charcoal fiberglass cement vessel.',
    variants: ['Medium (3-4 Ft)', 'Large (5-6 Ft)'],
    colors: ['#242424', '#F4F4F4'],
    specifications: {
      Height: '120-140 cm with planter',
      LightRequirement: 'Bright, indirect sunlight',
      Watering: 'Every 7-10 days',
      Planter: 'Architectural lightweight cement pot'
    }
  },
  {
    _id: 'prod-p2',
    id: 'prod-p2',
    name: 'Sculptural Japanese Juniper Bonsai (15-Year)',
    category: 'plants',
    categoryName: 'Plants',
    brand: 'Foliage Botanic',
    price: 32000,
    originalPrice: 38000,
    discount: 16,
    rating: 5.0,
    numReviews: 32,
    inStock: true,
    stock: 5,
    isTrending: false,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    isExclusive: true,
    images: [
      'https://images.unsplash.com/photo-1512428813834-c702c7702b78?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Master-shaped 15-year-old Juniperus procumbens with deadwood jin accents in hand-thrown unglazed Tokoname ceramic tray.',
    variants: ['Tokoname Oval', 'Tokoname Rectangle'],
    colors: ['#0B0B0C'],
    specifications: {
      Age: '15 Years',
      Species: 'Juniperus Procumbens Nana',
      Pot: 'Authentic Tokoname Unglazed Ceramic',
      Includes: 'Copper wire shears & care guide'
    }
  },

  // 9. BOOKS
  {
    _id: 'prod-bk1',
    id: 'prod-bk1',
    name: 'The Architecture of Monochromatic Spaces',
    category: 'books',
    categoryName: 'Books',
    brand: 'Atelier Publishing',
    price: 5400,
    originalPrice: 6500,
    discount: 17,
    rating: 4.9,
    numReviews: 164,
    inStock: true,
    stock: 35,
    isTrending: true,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isExclusive: false,
    images: [
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'An expansive 400-page monograph documenting the radical interplay between black marble, raw concrete, and white light in international modernism.',
    variants: ['Hardcover Collector Edition', 'Cloth Slipcase Deluxe'],
    colors: ['#0B0B0C', '#FFFFFF'],
    specifications: {
      Pages: '416 Full-Bleed Pages',
      Binding: 'Clothbound Hardcover with Blind Deboss',
      Paper: '170 GSM Munken Polar Matt',
      Dimensions: '25cm x 33cm Coffee Table'
    }
  },
  {
    _id: 'prod-bk2',
    id: 'prod-bk2',
    name: 'Typographic Restraint: The Swiss Grid Revival',
    category: 'books',
    categoryName: 'Books',
    brand: 'Atelier Publishing',
    price: 4200,
    originalPrice: 4900,
    discount: 14,
    rating: 4.8,
    numReviews: 92,
    inStock: true,
    stock: 28,
    isTrending: false,
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    isExclusive: true,
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Foreword by master typographers examining rational proportion, Neue Haas Grotesk, and asymmetric layout philosophies.',
    variants: ['Hardcover Edition'],
    colors: ['#FFFFFF', '#0B0B0C'],
    specifications: {
      Pages: '288 Pages',
      Binding: 'Swiss Binding with Exposed Spine',
      Paper: '150 GSM Uncoated Offset',
      Language: 'English / German Bilingual'
    }
  }
];

export const allBrands = [
  'Peloponnese Reserve',
  'Komorebi Tea',
  'Atelier Monochrome',
  'Kjaerholm Footwear',
  'Maison Noire',
  'Studio COS Edit',
  'Kanso Precision',
  'Monocle Atelier',
  'L’Artisan Levain',
  'Veloce Athletics',
  'Kjaerholm Studio',
  'Atelier Luminance',
  'Foliage Botanic',
  'Atelier Publishing'
];
