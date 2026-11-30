export interface GuideSection {
  heading: string
  content: string[]
  list?: string[]
  table?: {
    headers: string[]
    rows: string[][]
  }
}

export interface GuideArticle {
  slug: string
  title: string
  metaTitle: string
  metaDesc: string
  tag: string
  readTime: string
  updatedText?: string
  publishedDate: string
  summary: string
  keyTakeaways: string[]
  sections: GuideSection[]
  faqs?: { q: string; a: string }[]
}

export const GUIDES_ARTICLES: Record<string, GuideArticle> = {
  'channel-letters-vs-cabinet-signs': {
    slug: 'channel-letters-vs-cabinet-signs',
    title: 'Channel letters or cabinet signs: which is right for your storefront?',
    metaTitle: 'Channel Letters vs Cabinet Signs: Lighting, Design & Installation | Sign Zone DFW',
    metaDesc:
      'Comparing LED channel letters and storefront cabinet signs for North Texas commercial properties: lighting, aesthetics, landlord criteria, and municipal code compliance.',
    tag: 'Comparison',
    readTime: '6 min read',
    publishedDate: 'February 2026',
    summary:
      'Deciding between 3D LED channel letters and extruded aluminum cabinet lightboxes? Here is an objective comparison of construction, nighttime visibility, and landlord criteria across Dallas–Fort Worth.',
    keyTakeaways: [
      'Over 85% of modern DFW shopping centers and Class-A retail developments require individual channel letters.',
      'Cabinet signs allow full-color logos and detailed artwork on a single face.',
      'Channel letters provide premium architectural depth and superior nighttime contrast from passing traffic.',
      'Channel letters can be mounted on a raceway to minimize wall penetrations on leased commercial facades.',
    ],
    sections: [
      {
        heading: 'Compare sign features and landlord rules',
        content: [
          'Choosing the right storefront signage is both an aesthetic decision and a lease compliance requirement.',
          'Here is how the two primary commercial exterior sign types compare:',
        ],
        table: {
          headers: ['Feature', 'LED Channel Letters', 'Extruded Cabinet Signs'],
          rows: [
            ['Aesthetic Appearance', 'Individual 3D letters (architectural depth)', 'Single rectangular box with printed face'],
            ['Night Visibility', 'Ultra-high contrast, crisp illumination', 'Even face glow, lower edge contrast'],
            ['Landlord Acceptance', 'Accepted in 95%+ of DFW retail leases', 'Often restricted to secondary/industrial centers'],
            ['Wall Penetrations', 'Few (with raceway) or many (flush mount)', 'Minimal (4 to 6 structural bracket anchors)'],
            ['Maintenance & Rebranding', 'Individual module replacement', 'Replaceable acrylic face'],
          ],
        },
      },
      {
        heading: 'When channel letters are a good choice',
        content: [
          'Channel letters are essential if your business operates in a modern lifestyle center (such as Legacy West in [Plano](/locations/plano), Southlake Town Square in [Southlake](/locations/southlake), or Watters Creek in [Allen](/locations/allen)) or any commercial center with a published "Tenant Sign Criteria Document".',
          'They give your brand a high-end corporate presence and are available in front-lit, halo-lit reverse (glowing from behind), and open-face styles. Explore our [Channel Letter Guide & Live Lighting Demo](/channel-letters).',
        ],
      },
      {
        heading: 'When a cabinet sign is a good choice',
        content: [
          'Cabinet signs (also known as lightbox signs or box signs) remain an excellent choice for convenience stores, industrial flex spaces, auto repair centers, and legacy strip centers where the landlord permits them.',
          'If your logo features complex photographic gradients, intricate mascot illustrations, or tiny script taglines that cannot physically be bent into 3D metal returns, a digitally printed polycarbonate cabinet face is often a good way to reproduce the artwork. Learn more about our [Storefront Sign Solutions](/storefront-signs).',
        ],
      },
    ],
  },
  'dfw-sign-permits-explained': {
    slug: 'dfw-sign-permits-explained',
    title: 'How to get a sign permit in Dallas, Fort Worth, Plano, and Frisco',
    metaTitle: 'DFW Commercial Sign Permitting Guide (Dallas, Plano, Frisco) | Sign Zone',
    metaDesc:
      'Everything you need to know about municipal sign permits in North Texas: setback rules, maximum square footage formulas, stamped engineering, and city approval timelines.',
    tag: 'Permits & Codes',
    readTime: '10 min read',
    publishedDate: 'February 2026',
    summary:
      'Navigating commercial sign permitting across North Texas municipalities. Learn city-by-city regulations, required wind-load engineering, landlord approval steps, and how to avoid costly city code violations.',
    keyTakeaways: [
      'In Texas, exterior electrical commercial signs require certified permits before fabrication or installation begins.',
      'Most North Texas cities calculate maximum allowed sign area as 1.0 to 1.5 sq ft per linear foot of tenant building frontage.',
      'Cities like Frisco and Plano enforce strict color palettes and illumination cutoff hours (typically 11:00 PM or close of business).',
      'Sign Zone handles 100% of the permit filing, site plans, electrical drawings, and final municipal inspection.',
    ],
    sections: [
      {
        heading: 'How DFW cities set sign rules',
        content: [
          'Every municipality in the Dallas–Fort Worth Metroplex maintains its own Chapter of Sign Ordinances. What is permitted along Northwest Highway in [Dallas](/locations/dallas) may be strictly prohibited along Preston Road in [Plano](/locations/plano).',
          'Here is a breakdown of key municipal permit considerations across five major DFW business centers:',
        ],
        table: {
          headers: ['Municipality', 'Typical Approval Time', 'Primary Regulation Notes', 'Official City Permit Portal'],
          rows: [
            ['[City of Dallas](/locations/dallas)', '2 – 4 weeks', 'Special Sign Districts (Downtown, Deep Ellum) have unique criteria', '[Dallas Building Inspections](https://dallascityhall.com/departments/sustainabledevelopment/buildinginspection/Pages/sign_permits.aspx)'],
            ['[City of Plano](/locations/plano)', '1 – 2 weeks', 'Strict raceway color matching; maximum 1.5 sq ft per linear ft facade', '[Plano Sign Permits](https://www.plano.gov/224/Sign-Permits)'],
            ['[City of Frisco](/locations/frisco)', '2 – 3 weeks', 'High architectural standards; illumination limits along scenic corridors', '[Frisco Planning & Development](https://www.friscotexas.gov/585/Signs)'],
            ['[City of Fort Worth](/locations/fort-worth)', '2 – 3 weeks', 'Historic district reviews (Sundance Square, Stockyards) take longer', '[Fort Worth Development Services](https://fortworthtexas.gov/departments/development-services/permits/sign)'],
            ['[City of Arlington](/locations/arlington)', '1 – 2 weeks', 'Entertainment District has specialized high-visibility allowances', '[Arlington Permit Office](https://www.arlingtontx.gov/city_hall/departments/planning_development_services/permits_inspections/sign_permits)'],
          ],
        },
      },
      {
        heading: 'Four steps to get your sign permit',
        content: [
          'Review these items before submitting a commercial sign permit application:',
        ],
        list: [
          'Step 1: Obtain Written Landlord Sign-Off (Cities will not accept applications without the property manager’s signed approval).',
          'Step 2: Scaled Elevation & Site Plan (Showing exact mounting height, electrical disconnect switch, and distance from property lines).',
          'Step 3: Stamped Structural & Wind-Load Calculations (Prepared by a licensed Texas Professional Engineer).',
          'Step 4: Final Inspection Coordination (Our master electricians meet city building inspectors on-site after installation).',
        ],
      },
    ],
  },
  'landlord-sign-criteria-guide': {
    slug: 'landlord-sign-criteria-guide',
    title: "What business owners need to know about landlord sign rules",
    metaTitle: "Landlord Sign Criteria Guide for Retail & Restaurant Tenants | Sign Zone",
    metaDesc:
      'Avoid costly lease penalties and delays: understand landlord sign criteria packages, raceway vs flush mounting, letter height caps, and submittal approvals in DFW.',
    tag: 'Leasing & Landlords',
    readTime: '5 min read',
    publishedDate: 'March 2026',
    summary:
      'Commercial leases in Dallas–Fort Worth almost always include an Exhibit titled "Tenant Sign Criteria". Here is what you need to check before designing your storefront sign.',
    keyTakeaways: [
      'Landlord sign criteria take legal precedence over city codes if the landlord’s rules are more restrictive.',
      'Check whether your building requires a raceway (pre-painted to match the wall) or allows flush mounting with rear access.',
      'Many upscale centers prohibit standard front-lit plastic letters and mandate reverse halo-lit architectural lettering.',
      'Sign Zone creates turnkey landlord submittal packages prepared and ready for review within 48 hours.',
    ],
    sections: [
      {
        heading: 'Why landlords have sign rules',
        content: [
          'Commercial landlords and property management groups (such as Trademark, Regency Centers, and Kimco) enforce strict sign criteria to maintain property value and visual cohesion across their developments.',
          'Before signing your commercial lease, ask for Exhibit C or D (Sign Criteria) and look out for these four critical rules:',
        ],
        list: [
          'Letter Height Restrictions (e.g., "Capitals cannot exceed 24 inches, lowercase cannot exceed 18 inches").',
          'Approved Letter Styles (e.g., "Only reverse halo-illuminated letters with warm white 3000K LEDs allowed").',
          'Mounting Constraints (e.g., "Direct penetration into stucco facade prohibited; raceway painted to match Sherwin-Williams #7015 required").',
          'Secondary Copy Limits (e.g., "Phone numbers, URLs, and taglines are strictly prohibited on building exterior").',
        ],
      },
    ],
  },
  'fast-accurate-quote-checklist': {
    slug: 'fast-accurate-quote-checklist',
    title: 'What to send us to get a quick, accurate sign quote',
    metaTitle: 'Commercial Sign Quote Checklist: 5 Things to Send | Sign Zone DFW',
    metaDesc:
      'Get a fast, accurate written commercial sign quote in 24 hours: photos, architectural elevations, vector logo files, and lease criteria needed.',
    tag: 'Buyer Checklist',
    readTime: '4 min read',
    publishedDate: 'March 2026',
    summary:
      'Want a firm written quote without endless back-and-forth emails? Here are the 5 simple items to email or text to your sign contractor.',
    keyTakeaways: [
      'A straight-on photo of the storefront facade taken from across the parking lot allows us to scale your sign accurately.',
      'Vector logo files (.AI, .EPS, or .PDF) prevent logo redraw delays and ensure color accuracy.',
      'Your lease sign criteria document ensures we quote an approved sign type from day one.',
      'Send complete project details so Sign Zone can prepare a written quote.',
    ],
    sections: [
      {
        heading: 'Five things to send for a quick quote',
        content: [
          'To request a written quote covering your project, provide:',
        ],
        list: [
          '1. Straight-on facade photo (taken in daylight from across the parking lot).',
          '2. Width measurement of your storefront (e.g., "25 feet wide").',
          '3. Vector logo file (.AI, .EPS, or high-res vector .PDF).',
          '4. Landlord Sign Criteria PDF (from your lease agreement).',
          '5. Target opening or grand-opening date.',
        ],
      },
    ],
  },
  'colors-fonts-lighting-road-visibility': {
    slug: 'colors-fonts-lighting-road-visibility',
    title: 'Make your sign easy to see from the road',
    metaTitle: 'Sign Legibility & Letter Sizing Rules for Traffic | Sign Zone DFW',
    metaDesc:
      'How to size commercial signs for highway and suburban traffic: letter height formulas, high-contrast color pairings, and 6500K LED illumination ratings.',
    tag: 'Design & Visibility',
    readTime: '7 min read',
    publishedDate: 'March 2026',
    summary:
      'A beautiful sign that cannot be read from 45 MPH is wasted capital. Here is the science of commercial sign legibility, viewing distances, and LED Kelvin color temperature.',
    keyTakeaways: [
      'The Golden Rule of Legibility: 1 inch of letter height provides approximately 25 to 30 feet of readable distance.',
      'Drivers traveling at 45 MPH have approximately 3.5 to 4.5 seconds to read and process your storefront signage.',
      'High contrast is 80% of readability: white on deep navy or black letters on yellow daylight backgrounds.',
      '6500K Daylight White LEDs offer the highest human eye sensitivity and luminous efficiency for storefront lettering.',
    ],
    sections: [
      {
        heading: 'Choose letter sizes for road speeds',
        content: [
          'Use this formula when sizing your building-mounted letters for vehicular traffic:',
        ],
        table: {
          headers: ['Vehicle Speed', 'Required Letter Height', 'Maximum Legible Distance', 'Reading Time Window'],
          rows: [
            ['25 MPH (Downtown / Local Street)', '10 – 12 inches', '250 – 300 feet', '6.8 seconds'],
            ['35 MPH (Suburban Commercial Strip)', '14 – 16 inches', '350 – 450 feet', '5.5 seconds'],
            ['45 MPH (Major Arterial: Preston, Cooper, Plano Pkwy)', '18 – 22 inches', '450 – 600 feet', '4.2 seconds'],
            ['55 MPH (Expressway Frontage Road)', '24 – 30 inches', '600 – 850 feet', '3.8 seconds'],
            ['65+ MPH (Highway: US-75, I-35W, I-30, PGBT)', '36 – 48+ inches', '900 – 1,400+ feet', '3.2 seconds'],
          ],
        },
      },
    ],
  },
}
