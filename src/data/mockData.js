export const mockCategories = [
  { id: 'all', name: 'All Products' },
  { id: 'electronics', name: 'Electronics', icon: 'Devices' },
  { id: 'fashion', name: 'Fashion', icon: 'Checkroom' },
  { id: 'accessories', name: 'Accessories', icon: 'Watch' },
  { id: 'home-office', name: 'Home & Office', icon: 'Chair' }
];

export const mockProducts = [
  {
    id: 1,
    name: 'AcousticMax Noise-Cancelling Headphones',
    category: 'electronics',
    price: 299.99,
    rating: 4.8,
    reviewsCount: 124,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=600&q=80'
    ],
    description: 'Experience absolute audio purity. The AcousticMax combines custom-tuned 40mm drivers with cutting-edge active noise-cancellation technology, offering you a private concert hall experience wherever you go. Designed with memory foam cups and finished in premium brushed aluminum.',
    features: [
      'Advanced Hybrid Active Noise Cancelling (ANC)',
      'Up to 45 hours of battery life with fast charge (10 min = 5 hours)',
      'Custom EQ adjustment via companion application',
      'Hi-Res Audio Certified with LDAC support',
      'Multipoint connection for seamless device switching'
    ],
    colors: [
      { name: 'Obsidian Black', hex: '#1e293b' },
      { name: 'Platinum Silver', hex: '#cbd5e1' },
      { name: 'Midnight Blue', hex: '#1e3a8a' }
    ],
    sizes: [],
    inStock: true,
    isFeatured: true,
    specs: {
      'Driver Size': '40 mm Dynamic',
      'Frequency Response': '4Hz - 40,000Hz',
      'Connectivity': 'Bluetooth 5.2, 3.5mm Jack',
      'Charging Port': 'USB-C',
      'Weight': '250 grams'
    },
    reviews: [
      { id: 1, author: 'Alex M.', rating: 5, comment: 'The noise cancelling is incredible! It blocks out my office chatter completely. Battery lasts forever.', date: '2026-06-15' },
      { id: 2, author: 'Sophia K.', rating: 4, comment: 'Very comfortable for long sessions, though the bass is slightly heavier than I prefer out of the box. EQ app fixes it.', date: '2026-06-10' }
    ]
  },
  {
    id: 2,
    name: 'Apex mechanical Core Keyboard',
    category: 'electronics',
    price: 149.99,
    rating: 4.7,
    reviewsCount: 86,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80'
    ],
    description: 'Elevate your typing performance. Featuring a premium CNC-milled aluminum frame, hot-swappable tactile switches, and double-shot PBT keycaps, the Apex Core is engineered for both gamers and professional programmers who demand tactile excellence and a satisfying acoustic profile.',
    features: [
      'Hot-swappable switches (compatible with 3-pin and 5-pin)',
      'CNC anodized aluminum body case',
      'Custom pre-lubed tactile switches for supreme acoustics',
      'Double-shot PBT Cherry-profile keycaps',
      'Per-key RGB customization and programmable macros'
    ],
    colors: [
      { name: 'Dark Slate', hex: '#334155' },
      { name: 'Chalk White', hex: '#f8fafc' }
    ],
    sizes: [],
    inStock: true,
    isFeatured: true,
    specs: {
      'Layout': '75% Compact Layout',
      'Switch Type': 'Tactile Brown (Pre-lubed)',
      'Frame Material': '6063 Anodized Aluminum',
      'Keycaps': 'Double-shot PBT',
      'Connectivity': 'Detachable USB-C to USB-A'
    },
    reviews: [
      { id: 1, author: 'David L.', rating: 5, comment: 'Best prebuilt keyboard I have ever owned. The sound profile is deep and thocky. Absolute joy to type on.', date: '2026-06-22' }
    ]
  },
  {
    id: 3,
    name: 'Ultrawide 34" Curved Creator Monitor',
    category: 'electronics',
    price: 649.99,
    rating: 4.6,
    reviewsCount: 52,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80'
    ],
    description: 'Immerse yourself in your canvas. With a 3800R curved ultra-wide IPS screen, 99% sRGB color coverage, and HDR400 capability, this monitor is built for graphic designers, video editors, and productivity enthusiasts seeking infinite multitasking space.',
    features: [
      '34-inch WQHD (3440 x 1440) 21:9 Curved IPS panel',
      'USB-C Power Delivery up to 90W (charges laptops via single cable)',
      '99% sRGB / 95% DCI-P3 wide color gamut coverage',
      '90Hz Refresh rate with AMD FreeSync technology',
      'Built-in KVM Switch to control two computers easily'
    ],
    colors: [
      { name: 'Space Silver', hex: '#64748b' }
    ],
    sizes: [],
    inStock: true,
    isFeatured: false,
    specs: {
      'Screen Size': '34 inches',
      'Resolution': '3440 x 1440 (WQHD)',
      'Aspect Ratio': '21:9',
      'Panel Type': 'IPS Curved (3800R)',
      'Video Inputs': '1x USB-C (DP Alt), 2x HDMI 2.0, 1x DP 1.4'
    },
    reviews: [
      { id: 1, author: 'Marcus V.', rating: 4, comment: 'Connecting my MacBook Pro via USB-C charges it and shows display instantly. The colors are very accurate.', date: '2026-05-18' }
    ]
  },
  {
    id: 4,
    name: 'Nomad Waterproof Commuter Backpack',
    category: 'fashion',
    price: 119.99,
    rating: 4.9,
    reviewsCount: 154,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=600&q=80'
    ],
    description: 'Designed for the modern urban traveler. The Nomad backpack is crafted from high-density ballistic nylon with water-repellent TPU coating. It features a TSA-friendly lay-flat laptop sleeve, concealed passport pockets, and expandable compartments for gym gear or overnight clothes.',
    features: [
      '100% waterproof TPU-coated 840D Nylon construction',
      'Dedicated padded 16-inch laptop pocket',
      'Ergonomic air-mesh back panel for heat ventilation',
      'Concealed anti-theft zipper compartments',
      'Luggage pass-through strap for easy travel integration'
    ],
    colors: [
      { name: 'Stealth Black', hex: '#0f172a' },
      { name: 'Olive Green', hex: '#3f6212' },
      { name: 'Storm Gray', hex: '#475569' }
    ],
    sizes: ['20L', '28L'],
    inStock: true,
    isFeatured: true,
    specs: {
      'Material': '840D Ballistic Nylon',
      'Water Resistance': 'IPX4 Splashproof',
      'Dimensions': '18" x 11.5" x 6.5"',
      'Weight': '1.1 kg',
      'Laptop Pocket': 'Up to 16" MacBook Pro'
    },
    reviews: [
      { id: 1, author: 'Emma T.', rating: 5, comment: 'Commuted through heavy rain in London twice now and everything inside stayed bone dry. High quality zippers.', date: '2026-06-02' }
    ]
  },
  {
    id: 5,
    name: 'Urban Woolen Minimalist Trench Coat',
    category: 'fashion',
    price: 199.99,
    rating: 4.5,
    reviewsCount: 38,
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80'
    ],
    description: 'A timeless silhouette engineered for the cold. Made from 80% recycled Australian merino wool, this coat features clean hidden-placket closures, structured shoulder frames, and deep insulated pockets. Combines supreme warmth with a sleek business-casual profile.',
    features: [
      '80% Recycled merino wool blend',
      'Double-breasted hidden button design',
      'Satin-lined interior for smooth layering',
      'Two fleece-lined handwarmer pockets',
      'Inner secure zipped breast pocket'
    ],
    colors: [
      { name: 'Camel Tan', hex: '#b45309' },
      { name: 'Charcoal Black', hex: '#1e293b' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    isFeatured: false,
    specs: {
      'Material Blend': '80% Merino Wool, 20% Polyester',
      'Lining': '100% Polyester Satin',
      'Fit': 'Tailored / Slim Fit',
      'Care': 'Dry Clean Only'
    },
    reviews: [
      { id: 1, author: 'Liam N.', rating: 5, comment: 'Incredibly warm and sharp. Fits perfectly around the shoulders.', date: '2026-05-10' }
    ]
  },
  {
    id: 6,
    name: 'Ascent Carbon Chronograph Watch',
    category: 'accessories',
    price: 349.99,
    rating: 4.8,
    reviewsCount: 65,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=600&q=80'
    ],
    description: 'Precision engineering meets raw craftsmanship. Powered by a Japanese Miyota quartz movement and encased in scratch-resistant carbon fiber with a sapphire crystal face. Completed with a hand-stitched Italian leather strap that patinas beautifully over time.',
    features: [
      'Carbon-fiber composite case (ultra-durable & lightweight)',
      'Genuine Italian full-grain leather strap',
      'Scratch-resistant sapphire crystal glass',
      '10 ATM Water Resistance (100 meters / 330 feet)',
      'Sub-dial chronographs with date indicator display'
    ],
    colors: [
      { name: 'Matte Carbon Black', hex: '#0f172a' },
      { name: 'Cognac Gold', hex: '#d97706' }
    ],
    sizes: [],
    inStock: true,
    isFeatured: true,
    specs: {
      'Case Diameter': '42 mm',
      'Case Thickness': '11.2 mm',
      'Movement': 'Miyota Japanese Quartz',
      'Strap Width': '20 mm',
      'Glass Type': 'Sapphire Crystal'
    },
    reviews: [
      { id: 1, author: 'Ethan W.', rating: 5, comment: 'Looks stunning in person. Carbon fiber texture is subtle but premium. The leather strap is thick and smells authentic.', date: '2026-06-12' }
    ]
  },
  {
    id: 7,
    name: 'Specter Polarized Acetate Sunglasses',
    category: 'accessories',
    price: 89.99,
    rating: 4.4,
    reviewsCount: 42,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80'
    ],
    description: 'Confront the sun with classic style. Handcrafted from bio-acetate frames and equipped with HD-polarized 7-layer lenses, the Specter offers maximum glare reduction and 100% UVA/UVB protection, combined with a timeless, sleek profile that fits all face shapes.',
    features: [
      'Handmade plant-based Cellulose Acetate frame',
      '7-Layer polarized lenses (shatter-resistant)',
      '100% UVA/UVB Protection (UV400 rating)',
      'Reinforced 5-barrel hinges for extra rigidity',
      'Includes microfiber pouch and protective leather case'
    ],
    colors: [
      { name: 'Tortoise Brown', hex: '#78350f' },
      { name: 'Gloss Black', hex: '#0f172a' }
    ],
    sizes: [],
    inStock: true,
    isFeatured: false,
    specs: {
      'Frame Size': '50-21-145 (Medium)',
      'Lens Technology': 'HD Polarized Tri-Acetate Cellulose (TAC)',
      'Hinge Type': '5-Barrel Metal Hinge',
      'UV Protection': 'UV400 (100% Protection)'
    },
    reviews: [
      { id: 1, author: 'Chloe G.', rating: 4, comment: 'Super lightweight and the polarization is very clear. Perfect for driving.', date: '2026-06-18' }
    ]
  },
  {
    id: 8,
    name: 'Ergonomic ErgoPro Office Chair',
    category: 'home-office',
    price: 449.99,
    rating: 4.7,
    reviewsCount: 78,
    image: 'https://images.unsplash.com/photo-1505843513577-22bb7d21be4f?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1505843513577-22bb7d21be4f?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?auto=format&fit=crop&w=600&q=80'
    ],
    description: 'Align your health and productivity. The ErgoPro features a dynamic responsive mesh back, adaptive lumbar support, and fully adjustable 4D armrests, helping you maintain perfect posture through long hours at your desk.',
    features: [
      'Dynamic auto-adjusting lumbar support panel',
      'Highly breathable double-mesh back membrane',
      '4D Adjustable armrests (height, angle, depth, width)',
      'Sync-tilt mechanism with 3 tilt lock positions',
      'Heavy-duty aluminum wheelbase with silent polyurethane wheels'
    ],
    colors: [
      { name: 'Carbon Gray', hex: '#475569' },
      { name: 'Mineral White', hex: '#e2e8f0' }
    ],
    sizes: [],
    inStock: true,
    isFeatured: true,
    specs: {
      'Weight Capacity': 'Up to 300 lbs',
      'Seat Height': '18.5" - 22.5" Adjustable',
      'Base Material': 'Reinforced Die-cast Aluminum',
      'Gas Lift Class': 'Class 4 Heavy Duty',
      'Casters': '65mm PU Silent Casters'
    },
    reviews: [
      { id: 1, author: 'James R.', rating: 5, comment: 'Cured my lower back ache. Assembly took only 15 minutes. Heavy and stable.', date: '2026-06-25' }
    ]
  },
  {
    id: 9,
    name: 'GlowSmart Ambient Desk Lamp',
    category: 'home-office',
    price: 79.99,
    rating: 4.6,
    reviewsCount: 92,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1534224039826-c7a0dea0e66a?auto=format&fit=crop&w=600&q=80'
    ],
    description: 'Set the mood for focus or relaxation. The GlowSmart is a minimalist LED task light that projects soft, flicker-free light. Connects via Wi-Fi to synchronize with Apple HomeKit, Google Home, or Amazon Alexa. Supports 16 million colors and adjustable color temperatures.',
    features: [
      'Infinite color presets & 16 million RGB options',
      'Wi-Fi app-controlled and voice assistant compatible',
      'Stepless dimming and color temperature controls (2200K - 6500K)',
      'Integrated Qi Wireless charging base (15W fast charge)',
      'Circadian rhythm schedule simulator for natural sleep wakeups'
    ],
    colors: [
      { name: 'Minimalist White', hex: '#f8fafc' },
      { name: 'Brushed Brass', hex: '#b45309' }
    ],
    sizes: [],
    inStock: false,
    isFeatured: false,
    specs: {
      'Light Output': '800 lumens',
      'Power Consumption': '12W max (excluding charger)',
      'Wireless Charger': 'Qi Standard 15W Max',
      'Connection': 'Wi-Fi 2.4GHz / Bluetooth 4.2',
      'LED Lifespan': '50,000 hours'
    },
    reviews: [
      { id: 1, author: 'Lily P.', rating: 5, comment: 'Wireless charger works great with my iPhone. The warm light settings are perfect for night reading.', date: '2026-06-08' }
    ]
  },
    {
    id: 10,
    name: 'GlowSmart Ambient Desk Lamp',
    category: 'home-office',
    price: 79.99,
    rating: 4.6,
    reviewsCount: 92,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1534224039826-c7a0dea0e66a?auto=format&fit=crop&w=600&q=80'
    ],
    description: 'Set the mood for focus or relaxation. The GlowSmart is a minimalist LED task light that projects soft, flicker-free light. Connects via Wi-Fi to synchronize with Apple HomeKit, Google Home, or Amazon Alexa. Supports 16 million colors and adjustable color temperatures.',
    features: [
      'Infinite color presets & 16 million RGB options',
      'Wi-Fi app-controlled and voice assistant compatible',
      'Stepless dimming and color temperature controls (2200K - 6500K)',
      'Integrated Qi Wireless charging base (15W fast charge)',
      'Circadian rhythm schedule simulator for natural sleep wakeups'
    ],
    colors: [
      { name: 'Minimalist White', hex: '#f8fafc' },
      { name: 'Brushed Brass', hex: '#b45309' }
    ],
    sizes: [],
    inStock: false,
    isFeatured: false,
    specs: {
      'Light Output': '800 lumens',
      'Power Consumption': '12W max (excluding charger)',
      'Wireless Charger': 'Qi Standard 15W Max',
      'Connection': 'Wi-Fi 2.4GHz / Bluetooth 4.2',
      'LED Lifespan': '50,000 hours'
    },
    reviews: [
      { id: 1, author: 'Lily P.', rating: 5, comment: 'Wireless charger works great with my iPhone. The warm light settings are perfect for night reading.', date: '2026-06-08' }
    ]
  },
      {
    id: 11,
    name: '1GlowSmart Ambient Desk Lamp ggggg',
    category: 'books',
    price: 79.99,
    rating: 4.6,
    reviewsCount: 92,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1534224039826-c7a0dea0e66a?auto=format&fit=crop&w=600&q=80'
    ],
    description: 'Set the mood for focus or relaxation. The GlowSmart is a minimalist LED task light that projects soft, flicker-free light. Connects via Wi-Fi to synchronize with Apple HomeKit, Google Home, or Amazon Alexa. Supports 16 million colors and adjustable color temperatures.',
    features: [
      'Infinite color presets & 16 million RGB options',
      'Wi-Fi app-controlled and voice assistant compatible',
      'Stepless dimming and color temperature controls (2200K - 6500K)',
      'Integrated Qi Wireless charging base (15W fast charge)',
      'Circadian rhythm schedule simulator for natural sleep wakeups'
    ],
    colors: [
      { name: 'Minimalist White', hex: '#f8fafc' },
      { name: 'Brushed Brass', hex: '#b45309' }
    ],
    sizes: [],
    inStock: false,
    isFeatured: false,
    specs: {
      'Light Output': '800 lumens',
      'Power Consumption': '12W max (excluding charger)',
      'Wireless Charger': 'Qi Standard 15W Max',
      'Connection': 'Wi-Fi 2.4GHz / Bluetooth 4.2',
      'LED Lifespan': '50,000 hours'
    },
    reviews: [
      { id: 1, author: 'Lily P.', rating: 5, comment: 'Wireless charger works great with my iPhone. The warm light settings are perfect for night reading.', date: '2026-06-08' }
    ]
  }
];
