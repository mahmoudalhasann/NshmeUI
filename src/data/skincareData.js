export const PRODUCTS = [
  {
    id: 'botanical-gel-cleanser',
    name: 'Cloud Oat & Green Tea Cleanser',
    subtitle: 'pH-balanced non-stripping amino gel',
    category: 'Cleanse',
    volume: '150 ml',
    price: 38,
    image: '/images/product-cleanser.jpg',
    badge: 'Barrier Safe',
    skinTypes: ['Sensitive', 'Dry', 'Combination', 'Oily'],
    keyActives: ['Colloidal Oat', 'Matcha Polyphenols', 'Amino Surfactants'],
    description:
      'A weightless translucent gel that lifts mineral SPF and daily pollutants without disturbing your acid mantle. Leaves skin supple, never tight.',
    howToUse:
      'Massage two pumps onto damp skin for 45 seconds using slow upward circles. Rinse with lukewarm water.',
    clinicalNote: '98% agreed skin felt calm and hydrated immediately after rinsing.',
  },
  {
    id: 'peptide-glow-serum',
    name: 'Cellular Peptide & Ectoin Serum',
    subtitle: 'Deep hydration & elasticity concentrate',
    category: 'Treat',
    volume: '30 ml',
    price: 68,
    image: '/images/product-serum.jpg',
    badge: 'Bestseller',
    skinTypes: ['Dry', 'Combination', 'Sensitive', 'Oily'],
    keyActives: ['2% Ectoin', 'Copper Tripeptide-1', '5% Niacinamide'],
    description:
      'Suspended in cold-pressed sea buckthorn hydrosol, this fast-absorbing amber serum visibly plumps fine dehydration lines and calms redness.',
    howToUse:
      'Press 3–4 drops gently into misted or damp skin morning and evening before moisturizer.',
    clinicalNote: 'Clinically shown to boost moisture retention for 48 hours.',
  },
  {
    id: 'ceramide-barrier-cream',
    name: 'Bio-Ceramide Cloud Recovery Cream',
    subtitle: 'Whipped lipid-replenishing moisturizer',
    category: 'Nourish',
    volume: '50 ml',
    price: 58,
    image: '/images/product-cream.jpg',
    badge: 'Refillable Jar',
    skinTypes: ['Dry', 'Sensitive', 'Combination'],
    keyActives: ['3:1:1 Ceramides', 'Squalane', 'Centella Asiatica'],
    description:
      'Formulated in the exact 3:1:1 lipid ratio of healthy human stratum corneum. Melts on contact into a breathable velvet cushion.',
    howToUse:
      'Warm a pearl-sized amount between fingertips and press over face and neck as your final evening step.',
    clinicalNote: '94% reported visibly reduced flakiness and tightness within 14 days.',
  },
  {
    id: 'mineral-fluid-spf',
    name: 'Sheer Botanical Mineral Fluid SPF 50',
    subtitle: 'Zero-cast broad-spectrum daily shield',
    category: 'Protect',
    volume: '50 ml',
    price: 44,
    image: '/images/product-spf.jpg',
    badge: 'Zero White Cast',
    skinTypes: ['Sensitive', 'Combination', 'Oily', 'Dry'],
    keyActives: ['16% Non-Nano Zinc', 'Bisabolol', 'Prickly Pear'],
    description:
      'An airy botanical emulsion that dries to a natural satin skin finish with zero chalkiness, pilling, or pore congestion.',
    howToUse:
      'Shake gently. Apply two finger-lengths evenly across face, ears, and neck 15 minutes before sun exposure.',
    clinicalNote: 'Non-comedogenic & safe around reactive eye contours.',
  },
]

export const RITUALS = {
  AM: {
    label: 'AM — Shield & Hydrate',
    tagline: 'Antioxidant defense and weightless moisture for luminous daytime protection.',
    bundlePrice: 128,
    originalPrice: 150,
    productIds: ['botanical-gel-cleanser', 'peptide-glow-serum', 'mineral-fluid-spf'],
    steps: [
      {
        step: '01',
        phase: 'Cleanse',
        title: 'Cloud Oat & Green Tea Cleanser',
        duration: '45 sec',
        instruction:
          'Sweep away overnight sebum with one gentle pump and cool-to-lukewarm water to wake microcirculation.',
      },
      {
        step: '02',
        phase: 'Treat',
        title: 'Cellular Peptide & Ectoin Serum',
        duration: '30 sec',
        instruction:
          'Press 3 drops onto slightly damp skin to bind water inside the epidermis and defend against urban oxidative stress.',
      },
      {
        step: '03',
        phase: 'Protect',
        title: 'Sheer Botanical Mineral Fluid SPF 50',
        duration: '60 sec',
        instruction:
          'Finish with two finger-lengths of sheer non-nano zinc fluid for seamless UV and blue-light protection.',
      },
    ],
  },
  PM: {
    label: 'PM — Repair & Replenish',
    tagline: 'Lipid restoration and overnight cellular recovery while skin permeability peaks.',
    bundlePrice: 140,
    originalPrice: 164,
    productIds: ['botanical-gel-cleanser', 'peptide-glow-serum', 'ceramide-barrier-cream'],
    steps: [
      {
        step: '01',
        phase: 'Cleanse',
        title: 'Cloud Oat & Green Tea Cleanser',
        duration: '60 sec',
        instruction:
          'Dissolve mineral SPF and daily impurities thoroughly without stripping essential surface lipids.',
      },
      {
        step: '02',
        phase: 'Treat',
        title: 'Cellular Peptide & Ectoin Serum',
        duration: '30 sec',
        instruction:
          'Layer 4 drops across face and neck to signal collagen renewal and quiet evening sensitivity.',
      },
      {
        step: '03',
        phase: 'Nourish',
        title: 'Bio-Ceramide Cloud Recovery Cream',
        duration: '45 sec',
        instruction:
          'Seal in hydration with bio-identical 3:1:1 ceramides and centella for calm, dewy morning skin.',
      },
    ],
  },
}

export const INGREDIENTS = [
  {
    id: 'ceramides',
    name: 'Bio-Identical Ceramides (NP, AP, EOP)',
    concentration: '3:1:1 Ratio',
    origin: 'Fermented Plant Lipids · Kyoto Lab',
    summary:
      'Mimics the skin’s natural mortar between cells to stop transepidermal water loss and rebuild compromised barriers.',
    benefits: ['Reduces visible redness', 'Locks in 48h moisture', 'Restores bounce'],
  },
  {
    id: 'ectoin',
    name: 'Extremolyte Ectoin',
    concentration: '2.0% Active',
    origin: 'Bio-fermentation · Salt Lake Microorganisms',
    summary:
      'A stress-protection molecule that forms resilient hydration shells around skin cells, shielding against dry air and UV heat.',
    benefits: ['Calms reactive flare-ups', 'Shields from pollution', 'Smooths fine lines'],
  },
  {
    id: 'peptides',
    name: 'Sea Buckthorn & Tripeptide Complex',
    concentration: '5.0% Complex',
    origin: 'Cold-Pressed Nordic Berry + Bio-Peptides',
    summary:
      'Pairs omega-7 rich botanical oil with signal peptides to support firmer texture without retinoid irritation.',
    benefits: ['Supports elasticity', 'Brightens dull tone', 'Pregnancy-safe glow'],
  },
  {
    id: 'oat',
    name: 'Colloidal Oat & Matcha Hydrosol',
    concentration: '18% Base',
    origin: 'Organic First-Harvest Uji Leaves & Finely Milled Oat',
    summary:
      'Replaces inert filler water with soothing beta-glucans and antioxidant EGCG polyphenols in every cleanse.',
    benefits: ['Balances skin pH 5.2', 'Quiets tight skin', 'Zero sulfate foam'],
  },
]

export const TESTIMONIALS = [
  {
    quote:
      'After over-exfoliating all winter, my cheeks stung with everything. Two weeks on the Peptide Serum and Ceramide Cream brought back calm, glassy skin without heaviness.',
    author: 'Nadia K.',
    profile: 'Sensitive & Reactive Skin',
    timeframe: 'Verified · 4 weeks',
  },
  {
    quote:
      'Finally a mineral SPF 50 that vanishes on deeper olive skin tones. No grey cast, no pilling under makeup, and my skin looks softly illuminated all day.',
    author: 'Samira T.',
    profile: 'Combination Skin',
    timeframe: 'Verified · 6 weeks',
  },
  {
    quote:
      'I pared my 8-step shelf down to just the UINSHME AM & PM ritual. The textures feel intentional, unperfumed, and genuinely restorative.',
    author: 'Elena M.',
    profile: 'Dry & Dehydrated Skin',
    timeframe: 'Verified · 8 weeks',
  },
]
