/** Site copy for DJM Roofing and Build — adapted from AnchorPark Homes materials */
export const site = {
  businessName: "DJM Roofing and Build",
  domain: "djmbuild.co.uk",
  tagline:
    "New builds, roofs, extensions and renovations across Devon and Cornwall — craftsmanship you can trust.",
  ownerName: "Daniel Martin",
  contactEmail: "djmroofandbuild23@gmail.com",
  phoneDisplay: "+44 7843 489512",
  phoneHref: "tel:+447843489512",
  instagramUrl: "https://www.instagram.com/djm_roofing_and_build/?hl=en",
  instagramHandle: "@djm_roofing_and_build",
  anchorParkHomes: {
    name: "AnchorPark Homes",
    url: "https://anchorparkhomes.co.uk",
  },
  intro: [
    "Daniel Martin has been working in the industry for 25 years, delivering new builds, renovations, extensions and roofing through his sole-trader business DJM Roofing and Build.",
    "From full house builds to complex multi-storey extensions, Daniel leads teams on site and sees projects through from groundworks to finish — reliable, skilled carpentry and general building across North Devon and North Cornwall.",
  ],
  services: [
    "New-build houses",
    "Roofing — new and replacement",
    "Single- and two-storey extensions",
    "Renovations and conversions",
    "Kitchens, joinery and fit-out",
    "General building and site leadership",
  ],
  projects: [
    {
      id: "bungalow-extension",
      title: "Bungalow extension & remodel",
      area: "Near Holsworthy, Devon",
      summary:
        "Side extension creating a new master bedroom with en-suite, bathroom refit, fencing and patio works — groundworks through to finish.",
      images: [
        {
          src: "/work/bean-progress.jpg",
          alt: "Bungalow extension under construction with scaffolding",
        },
        {
          src: "/work/bean-complete.jpg",
          alt: "Completed single-storey bungalow extension",
        },
      ],
    },
    {
      id: "family-home-extension",
      title: "Family home extension & outbuilding",
      area: "Rural Holsworthy, Devon",
      summary:
        "Large living extension for kitchen, dining and lounge, remodel of the original kitchen, new patios, and an ancillary outbuilding with bedroom and bathroom.",
      images: [
        {
          src: "/work/isherwood-progress.jpg",
          alt: "Timber-clad house extension under scaffolding",
        },
      ],
    },
    {
      id: "farmhouse-extension",
      title: "Two-storey farmhouse extension",
      area: "Near Bude, Cornwall",
      summary:
        "Double-storey addition providing two extra bedrooms and a new lounge, with structural blockwork, roof carpentry and careful integration into the existing farmhouse.",
      images: [
        {
          src: "/work/vincent-progress-a.jpg",
          alt: "Two-storey farmhouse extension in progress",
        },
        {
          src: "/work/vincent-structure.jpg",
          alt: "Roof structure being built on residential extension",
        },
      ],
    },
  ],
  moreProjects: [
    "Bedroom suite and outbuilding — Flexbury / Bude area",
    "Four-bedroom new build — Holsworthy area",
    "Twin extensions and decking — Pyworthy area",
  ],
} as const;
