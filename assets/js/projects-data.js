/**
 * RK Decors & Designers - Project Portfolio Data Store
 * Easily add or edit projects here.
 */
const RK_PROJECTS = [
  {
    id: "luxury-modern-living",
    title: "Luxury Modern Living & Ceiling Architecture",
    category: "residential-interiors",
    categoryLabel: "Residential Interiors",
    location: "Palanganatham, Madurai",
    summary: "Refined false ceiling with cove ambient lighting, bespoke TV paneling, and curated natural textures for a spacious family living hall.",
    heroImage: "assets/images/living-ceiling-architecture.webp",
    imgWidth: 800,
    imgHeight: 1000,
    images: [
      "assets/images/living-ceiling-architecture.webp",
      "assets/images/living-tv-wall.webp",
      "assets/images/living-dining-perspective.webp",
      "assets/images/hero-living-room.webp"
    ],
    scope: ["False Ceiling & Cove Lighting", "Custom TV Wall Paneling", "Ambient Lighting Design", "Space Optimization"],
    description: "This residential interior project in Madurai focused on elevating everyday comfort through balanced lighting and tactile finishes. Our 3D visualization phase ensured the homeowners could preview the geometric ceiling profiles and lighting temperatures before site execution began.",
    detailUrl: "projects/luxury-modern-living.html",
    featured: true
  },
  {
    id: "contemporary-modular-kitchen",
    title: "Contemporary Modular Kitchen & Storage",
    category: "modular-kitchens",
    categoryLabel: "Modular Kitchens",
    location: "Madurai, Tamil Nadu",
    summary: "Ergonomic kitchen layout featuring soft-close acrylic cabinetry, quartz countertops, concealed pantry pull-outs, and task illumination.",
    heroImage: "assets/images/modular-kitchen-main.webp",
    imgWidth: 800,
    imgHeight: 1000,
    images: [
      "assets/images/modular-kitchen-main.webp",
      "assets/images/modular-kitchen-counter.webp",
      "assets/images/service-interior-living.webp"
    ],
    scope: ["Modular Cabinetry", "Ergonomic Work Triangle", "Moisture-Resistant Materials", "Concealed Hardware"],
    description: "Designed with an emphasis on seamless hygiene, maximum storage, and fluid movement. Every drawer and shelf was custom-measured and modeled in 3D to fit the homeowner's specific cooking habits and cookware dimensions.",
    detailUrl: "projects/contemporary-modular-kitchen.html",
    featured: true
  },
  {
    id: "serene-master-bedroom",
    title: "Serene Master Bedroom & Wardrobes",
    category: "bedrooms-wardrobes",
    categoryLabel: "Bedrooms & Wardrobes",
    location: "Madurai, Tamil Nadu",
    summary: "Warm wood-toned floor-to-ceiling wardrobes, integrated vanity niche, and soothing headboard accents tailored for restful living.",
    heroImage: "assets/images/master-bedroom-wardrobe.webp",
    imgWidth: 800,
    imgHeight: 1000,
    images: [
      "assets/images/master-bedroom-wardrobe.webp",
      "assets/images/studio-material-craft.webp"
    ],
    scope: ["Floor-to-Ceiling Wardrobes", "Integrated Vanity & Mirrors", "Acoustic Headboard Wall", "Warm LED Accent Lighting"],
    description: "A private retreat reflecting understated sophistication. Thoughtful compartmentalization inside the wardrobes accommodates clothing, accessories, and seasonal linen with discreet ease.",
    detailUrl: "projects/serene-master-bedroom.html",
    featured: true
  },
  {
    id: "temple-pooja-dining",
    title: "Sacred Pooja Niche & Dining Zone",
    category: "residential-interiors",
    categoryLabel: "Residential Interiors",
    location: "Madurai, Tamil Nadu",
    summary: "Intricate laser-cut CNC brass-finish jali, natural teak wood pillars, and serene illumination harmonizing traditional devotion with modern aesthetics.",
    heroImage: "assets/images/pooja-room-jali.webp",
    imgWidth: 800,
    imgHeight: 1000,
    images: [
      "assets/images/pooja-room-jali.webp",
      "assets/images/dining-pooja-harmony.webp"
    ],
    scope: ["Custom CNC Jali Partition", "Warm Brass Detailing", "Dining Hall Space Planning", "Traditional-Contemporary Harmony"],
    description: "Blending cultural reverence with minimalist interior lines, this dining and prayer space was crafted to cultivate tranquility and family togetherness.",
    detailUrl: "projects.html",
    featured: true
  },
  {
    id: "architectural-exterior-elevation",
    title: "Modern Architectural Facade & Elevation",
    category: "exterior-designs",
    categoryLabel: "Exterior Designs",
    location: "Madurai, Tamil Nadu",
    summary: "Distinctive exterior styling featuring weather-resistant louvers, dynamic geometric massing, and energy-efficient night facade illumination.",
    heroImage: "assets/images/exterior-villa-elevation.webp",
    imgWidth: 800,
    imgHeight: 1000,
    images: [
      "assets/images/exterior-villa-elevation.webp",
      "assets/images/exterior-facade-louvers.webp",
      "assets/images/exterior-entrance-canopy.webp"
    ],
    scope: ["Front Elevation 3D Concept", "Weatherproof Exterior Texture", "Architectural Louver Accents", "Night Illumination Scheme"],
    description: "Giving the property a striking identity from the street while protecting the structure from intense regional sunlight. 3D renderings guided client approval on color palette and finishes.",
    detailUrl: "projects/commercial-elevation-renovation.html",
    featured: true
  },
  {
    id: "commercial-elevation-renovation",
    title: "Commercial Workspace & Showroom Transformation",
    category: "commercial-interiors",
    categoryLabel: "Commercial Interiors",
    location: "Madurai, Tamil Nadu",
    summary: "Turnkey office and showroom makeover creating open-concept collaboration bays, acoustically treated client meeting areas, and professional branding.",
    heroImage: "assets/images/commercial-workspace-desk.webp",
    imgWidth: 800,
    imgHeight: 1000,
    images: [
      "assets/images/commercial-workspace-desk.webp",
      "assets/images/commercial-lounge-cabinetry.webp",
      "assets/images/service-renovation-makeover.webp",
      "assets/images/exterior-facade-louvers.webp"
    ],
    scope: ["Commercial Space Planning", "Brand Identity Integration", "Modular Workstations", "Durable Commercial Flooring"],
    description: "Designed to inspire team productivity and instill immediate client trust. Clean architectural lines, low-maintenance materials, and smart cable management throughout.",
    detailUrl: "projects/commercial-elevation-renovation.html",
    featured: true
  },
  {
    id: "complete-home-renovation",
    title: "Comprehensive Residential Renovation Works",
    category: "renovation-projects",
    categoryLabel: "Renovation Projects",
    location: "Madurai, Tamil Nadu",
    summary: "Full-scale interior overhaul replacing outdated plumbing, electrical conduits, and worn surfaces with contemporary open-plan spaces.",
    heroImage: "assets/images/renovation-after-living.webp",
    imgWidth: 1280,
    imgHeight: 800,
    images: [
      "assets/images/renovation-after-living.webp",
      "assets/images/renovation-before-site.webp",
      "assets/images/service-renovation-makeover.webp",
      "assets/images/studio-material-craft.webp"
    ],
    scope: ["Structural Reconfiguration", "Plumbing & Electrical Renewal", "Smarter Space Utilization", "Quality Finishing Handover"],
    description: "Reimagining aging residential quarters without disrupting core load-bearing elements. Phased execution kept work on schedule with rigorous quality checks at every step.",
    detailUrl: "services/renovation.html",
    featured: false
  }
];

// Helper to get project by id
function getProjectById(id) {
  return RK_PROJECTS.find(p => p.id === id);
}
