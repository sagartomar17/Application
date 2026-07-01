// Single source of truth for Freyr's industry coverage. App Page 1-10
// (/app-1 .. /app-10, see applications.js) is derived straight from this
// list, so every app page describes a real industry Freyr covers.
const industries = [
  {
    slug: 'life-sciences',
    name: 'Life Sciences',
    tagline: 'Core Sciences',
    summary: 'Regulatory and scientific advisory support spanning the full life sciences value chain.',
    description:
      'Freyr supports life sciences organizations with regulatory strategy, submissions and compliance guidance that connects every product category under one framework.',
    focusAreas: [
      'Regulatory strategy & intelligence',
      'Global submissions management',
      'Cross-product compliance frameworks',
      'Scientific & clinical advisory support',
    ],
    icon: 'pi-briefcase',
    color: '#6366f1',
  },
  {
    slug: 'pharmaceuticals',
    name: 'Pharmaceuticals',
    tagline: 'Drug Regulatory Affairs',
    summary: 'End-to-end regulatory support for pharmaceutical products across global health authorities.',
    description:
      'From dossier compilation to labeling and post-approval maintenance, Freyr helps pharmaceutical companies register and maintain products across markets.',
    focusAreas: [
      'Regulatory submissions & dossier management',
      'Labeling & artwork compliance',
      'Post-approval lifecycle maintenance',
      'Global health authority interactions',
    ],
    icon: 'pi-heart-fill',
    color: '#0ea5e9',
  },
  {
    slug: 'medical-devices',
    name: 'Medical Devices',
    tagline: 'Device Compliance',
    summary: 'Classification, technical documentation and market access support for medical devices.',
    description:
      'Freyr helps device manufacturers navigate MDR, FDA and other regional frameworks with technical documentation and registration support.',
    focusAreas: [
      'Device classification & registration',
      'Technical documentation (MDR/FDA)',
      'UDI & labeling compliance',
      'Post-market surveillance support',
    ],
    icon: 'pi-heart',
    color: '#22c55e',
  },
  {
    slug: 'consumer-healthcare',
    name: 'Consumer Healthcare',
    tagline: 'OTC & Wellness',
    summary: 'Regulatory guidance for over-the-counter and consumer health products.',
    description:
      'Freyr supports consumer healthcare brands with product registration, claims review and labeling compliance for OTC and wellness products.',
    focusAreas: [
      'OTC product registration',
      'Claims & labeling review',
      'Ingredient compliance checks',
      'Market-specific regulatory guidance',
    ],
    icon: 'pi-shield',
    color: '#f59e0b',
  },
  {
    slug: 'cosmetics-personal-care',
    name: 'Cosmetics & Personal Care',
    tagline: 'Beauty & Personal Care',
    summary: 'Product safety, labeling and notification services for cosmetics and personal care brands.',
    description:
      'Freyr manages ingredient safety assessments, labeling reviews and regulatory notifications so cosmetics brands can launch with confidence.',
    focusAreas: [
      'Ingredient safety assessments',
      'Labeling & claims compliance',
      'Regulatory product notifications',
      'Global market entry support',
    ],
    icon: 'pi-star',
    color: '#ec4899',
  },
  {
    slug: 'food-nutraceuticals',
    name: 'Food & Nutraceuticals',
    tagline: 'Food & Supplements',
    summary: 'Regulatory guidance for food supplements, functional foods and nutraceuticals.',
    description:
      'Freyr supports ingredient reviews, claims substantiation and labeling for food, dietary supplement and nutraceutical companies.',
    focusAreas: [
      'Ingredient & additive review',
      'Claims substantiation',
      'Nutrition labeling compliance',
      'Novel food notifications',
    ],
    icon: 'pi-apple',
    color: '#84cc16',
  },
  {
    slug: 'chemicals',
    name: 'Chemicals',
    tagline: 'Chemical Compliance',
    summary: 'Chemical inventory compliance and safety data sheet management.',
    description:
      'Freyr helps chemical manufacturers manage REACH, GHS classification and global chemical notifications across markets.',
    focusAreas: [
      'REACH & global inventory compliance',
      'GHS classification & labeling',
      'Safety data sheet (SDS) authoring',
      'Chemical notification management',
    ],
    icon: 'pi-box',
    color: '#8b5cf6',
  },
  {
    slug: 'regulatory-affairs',
    name: 'Regulatory Affairs',
    tagline: 'Strategy & Submissions',
    summary: 'Strategic regulatory affairs services spanning submissions, agency interactions and lifecycle management.',
    description:
      "Freyr's regulatory affairs teams manage submissions, health authority interactions and change control across a product's entire lifecycle.",
    focusAreas: [
      'Regulatory strategy development',
      'Health authority interactions',
      'Submission planning & publishing',
      'Lifecycle change management',
    ],
    icon: 'pi-verified',
    color: '#14b8a6',
  },
  {
    slug: 'product-compliance',
    name: 'Product Compliance',
    tagline: 'Quality & Compliance',
    summary: 'Ongoing compliance monitoring so products stay audit-ready across every market.',
    description:
      'Freyr tracks evolving regulations and maintains product compliance documentation so companies stay audit-ready in every market they operate in.',
    focusAreas: [
      'Regulatory change monitoring',
      'Compliance documentation management',
      'Audit readiness support',
      'Market surveillance tracking',
    ],
    icon: 'pi-check-square',
    color: '#ef4444',
  },
  {
    slug: 'digital-regulatory-solutions',
    name: 'Digital Regulatory Solutions',
    tagline: 'RegTech Platforms',
    summary: 'Technology platforms that streamline regulatory content, submissions and compliance tracking.',
    description:
      "Freyr's digital regulatory platforms bring content management, submission publishing and compliance tracking together in one connected system.",
    focusAreas: [
      'Regulatory content management',
      'Submission publishing tools',
      'Compliance tracking dashboards',
      'Workflow automation',
    ],
    icon: 'pi-desktop',
    color: '#3b82f6',
  },
]

export default industries
