/**
 * MR CONSTRUCTION — Website Configuration
 * ---------------------------------------------------------------------------
 * Edit this file to update business details, the Google Review link,
 * service categories, or project gallery items without touching HTML or CSS.
 */
window.MR_CONFIG = {
  business: {
    name: "MR CONSTRUCTION",
    tagline: "Building Your Vision. Creating Your Future.",
    category: "Construction and Development",
    phoneDisplay: "+91 63014 15503",
    phoneRaw: "+916301415503",
    whatsappNumber: "916301415503",
    whatsappMessage:
      "Hello MR CONSTRUCTION, I would like to know more about your construction services. Please share your details and pricing.",
    instagramUrl:
      "https://www.instagram.com/mr_constructions?lqvp=MW9qODhuajQ3MHM5YQ==",
    // CONFIGURABLE GOOGLE REVIEW URL:
    // Replace the URL below with your direct Google Business Profile review link
    // (for example: "https://g.page/r/YOUR_UNIQUE_ID/review").
    googleReviewUrl:
      "https://www.google.com/search?q=MR+CONSTRUCTION+Construction+and+Development",
    availability: "Mon – Sat · 9:00 AM – 7:00 PM",
    serviceFocus: "Turnkey Residential, Commercial & Development Projects",
  },

  /**
   * ABOUT US PILLARS
   * Highlights displayed alongside the company overview.
   */
  aboutPillars: [
    {
      label: "01",
      title: "Engineered Quality",
      description:
        "Grade-verified materials, disciplined structural execution, and rigorous site supervision at every milestone.",
    },
    {
      label: "02",
      title: "Transparent Execution",
      description:
        "Clear schedules, honest specifications, and proactive communication from concept planning to handover.",
    },
    {
      label: "03",
      title: "Client-First Delivery",
      description:
        "Tailored residential and commercial spaces crafted around durability, modern aesthetics, and lasting value.",
    },
  ],

  /**
   * OUR SERVICES (Editable Sample Service Categories)
   * Add, remove, or edit items below to update the Services section.
   */
  services: [
    {
      id: "residential-construction",
      number: "01",
      tag: "Sample Category",
      title: "Residential Construction",
      description:
        "Custom independent homes, duplexes, and luxury villas built with structural precision, thoughtful spatial flow, and timeless architectural finishes.",
      image: "assets/images/service-residential.jpg",
      alt: "Modern luxury residential villa exterior with warm architectural lighting",
    },
    {
      id: "commercial-construction",
      number: "02",
      tag: "Sample Category",
      title: "Commercial Construction",
      description:
        "Functional corporate offices, retail hubs, and commercial spaces engineered for durability, safety compliance, and strong visual presence.",
      image: "assets/images/service-commercial.jpg",
      alt: "Contemporary glass and black steel commercial building exterior at dusk",
    },
    {
      id: "building-development",
      number: "03",
      tag: "Sample Category",
      title: "Building Development",
      description:
        "End-to-end multi-unit and mixed-use development combining site planning, structural execution, and modern elevation design.",
      image: "assets/images/service-development.jpg",
      alt: "Multi-story modern residential and commercial building development at golden hour",
    },
    {
      id: "renovation-remodeling",
      number: "04",
      tag: "Sample Category",
      title: "Renovation & Remodeling",
      description:
        "Structural upgrades, facade modernization, and refined interior remodeling that transform existing properties into contemporary spaces.",
      image: "assets/images/service-renovation.jpg",
      alt: "Modern remodeled interior space featuring dark marble, warm wood, and linear lighting",
    },
    {
      id: "construction-consultation",
      number: "05",
      tag: "Sample Category",
      title: "Construction Consultation",
      description:
        "Practical guidance on feasibility, BOQ budgeting, material selection, structural planning, and project phasing before you break ground.",
      image: "assets/images/service-consultation.jpg",
      alt: "Architectural blueprints, scale model, and material samples on a dark studio desk",
    },
  ],

  /**
   * PROJECT GALLERY (Sample Showcase Visuals)
   * Note: Replace these sample architectural visuals with actual client
   * project photographs as completed works are added.
   */
  gallery: {
    notice:
      "Sample architectural visuals shown for design & capability preview. Actual MR CONSTRUCTION client project photographs will be updated here.",
    items: [
      {
        id: "sample-01",
        title: "Monolithic Courtyard Residence",
        category: "Exterior",
        subtitle: "Sample Visual · Contemporary Facade",
        image: "assets/images/gallery-exterior-1.jpg",
        alt: "Contemporary dark concrete residential exterior with cantilevered roof and warm lighting",
        featured: true,
      },
      {
        id: "sample-02",
        title: "Signature Urban Duplex",
        category: "Residential",
        subtitle: "Sample Visual · Residential Architecture",
        image: "assets/images/gallery-residential-2.jpg",
        alt: "Modern residential duplex exterior with clean concrete geometry and glass balconies",
        featured: false,
      },
      {
        id: "sample-03",
        title: "Corporate Atrium Plaza",
        category: "Commercial",
        subtitle: "Sample Visual · Commercial Complex",
        image: "assets/images/gallery-commercial-2.jpg",
        alt: "Modern commercial corporate building with geometric louvers and illuminated glass atrium",
        featured: false,
      },
      {
        id: "sample-04",
        title: "Twilight Glass & Steel Tower",
        category: "Commercial",
        subtitle: "Sample Visual · Commercial Elevation",
        image: "assets/images/service-commercial.jpg",
        alt: "Modern commercial office structure with black steel frame and glass facade",
        featured: false,
      },
      {
        id: "sample-05",
        title: "Cantilevered Concrete Villa",
        category: "Residential",
        subtitle: "Sample Visual · Custom Home Concept",
        image: "assets/images/about-architecture.jpg",
        alt: "Architectural concrete and stone residence bathed in golden-hour sunlight",
        featured: true,
      },
      {
        id: "sample-06",
        title: "Skyline Mixed-Use Residences",
        category: "Exterior",
        subtitle: "Sample Visual · Building Development",
        image: "assets/images/service-development.jpg",
        alt: "Modern multi-unit building exterior with warm terrace lighting",
        featured: false,
      },
    ],
  },
};
