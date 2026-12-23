import { baseUrl, site } from "./site";

export const cafeSchema = {
  "@context": "https://schema.org",
  "@type": ["Restaurant", "CafeOrCoffeeShop", "LocalBusiness"],
  "@id": `${baseUrl}/#restaurant`,
  name: site.name,
  alternateName: site.alternateName,
  description: site.shortDescription,
  url: baseUrl,
  hasMenu: `${baseUrl}/menu`,
  menu: `${baseUrl}/menu`,
  telephone: site.phoneSchema,
  image: [
    `${baseUrl}/images/brew-the-heaven-interior-asiyana-lucknow.webp`,
    `${baseUrl}/images/signature-cappuccino-latte-art-brew-the-heaven.webp`,
    `${baseUrl}/images/garden-seating-buddha-cafe-lucknow.webp`,
  ],
  logo: `${baseUrl}/icon.svg`,
  priceRange: site.priceRange,
  servesCuisine: site.cuisines,
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, UPI, Credit Card, Debit Card",
  acceptsReservations: true,
  publicAccess: true,
  smokingAllowed: false,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.streetAddress,
    addressLocality: site.address.addressLocality,
    addressRegion: site.address.addressRegion,
    postalCode: site.address.postalCode,
    addressCountry: site.address.addressCountry,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.geo.latitude,
    longitude: site.geo.longitude,
  },
  hasMap: site.mapsUrl,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: site.hours.opens,
      closes: site.hours.closes,
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.rating.value,
    reviewCount: site.rating.count,
    bestRating: "5",
    worstRating: "1",
  },
  sameAs: [site.instagram, site.mapsUrl],
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
    {
      "@type": "LocationFeatureSpecification",
      name: "Work friendly seating",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Outdoor garden seating",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Air conditioned indoor hall",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Vegetarian and eggless options",
      value: true,
    },
  ],
  areaServed: [
    { "@type": "City", name: "Pune" },
    { "@type": "Place", name: "Green Park, Pune" },
    { "@type": "Place", name: "Palm Grove Sector 5, Pune" },
    { "@type": "Place", name: "Fountain Circle, Pune" },
    { "@type": "Place", name: "Green Park, Pune" },
  ],
};

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${baseUrl}/#organization`,
  name: site.name,
  url: baseUrl,
  logo: `${baseUrl}/icon.svg`,
  sameAs: [site.instagram, site.mapsUrl],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: site.phoneSchema,
    contactType: "reservations",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi"],
  },
};

export type Faq = { question: string; answer: string };

export const homeFaqs: Faq[] = [
  {
    question: "Where exactly is Cafe in Green Park, Pune?",
    answer:
      "Cafe is at Shop 4, Sample Plaza, 14 Demo Road, Palm Grove, Sector 5, near Fountain Circle, Green Park, Pune, Maharashtra 411001. It is a short walk from Fountain Circle and easy to reach from Sector 5, Sector 6 and the Green Park ring road.",
  },
  {
    question: "What are the opening hours of Cafe?",
    answer:
      "Cafe is open every day from 11:00 AM to 11:00 PM, including Sundays and public holidays. The kitchen closes at 10:30 PM, so the last food order is best placed before then.",
  },
  {
    question: "How do I reserve a table near Fountain Circle?",
    answer:
      "Call or WhatsApp +91 55500 00000, or send the table inquiry form on our contact page. Share your date, time, group size and any birthday or celebration request, and our team confirms your table on WhatsApp.",
  },
  {
    question: "Does Cafe serve eggless cakes and desserts?",
    answer:
      "Yes. Our dessert counter carries eggless brownies, eggless cheesecake slices and eggless waffles, and we can arrange an eggless celebration cake for birthdays with two days notice. Every menu item carries a Veg, Eggless or Contains Egg tag.",
  },
  {
    question: "Is Cafe good for work, study or a quiet hangout?",
    answer:
      "Yes. The indoor hall has free Wi-Fi, charging points and wide tables, and the library corner stays quiet through the afternoon. The garden and chai gate are better for groups and evening hangouts.",
  },
  {
    question: "Is parking available near Cafe, Sector 5?",
    answer:
      "There is free two-wheeler parking in front of the cafe on the Palm Grove service lane and paid four-wheeler parking near Fountain Circle, about a one minute walk away.",
  },
];

export const faqSchema = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: new URL(item.path, baseUrl).toString(),
  })),
});
