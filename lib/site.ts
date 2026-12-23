export const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://cafe.example";

export const site = {
  name: "Cafe",
  alternateName: "Cafe",
  category: "Restaurant",
  tagline: "Garden Cafe & All-Day Kitchen in Green Park, Pune",
  shortDescription:
    "Cafe is an all-day restaurant and garden cafe in Green Park, Pune serving specialty coffee, North Indian and Indo-Chinese plates, all-day breakfast and eggless desserts from 11 AM to 11 PM daily.",
  phoneDisplay: "+91 55500 00000",
  phoneHref: "tel:+915550000000",
  phoneSchema: "+91-55500-00000",
  whatsappNumber: "915550000000",
  instagram: "https://www.instagram.com/cafe_demo/",
  instagramHandle: "@cafe_demo",
  mapsUrl:
    "https://maps.google.com/?q=Cafe+Sample+Plaza+Demo+Road+Green+Park+Pune",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Cafe+Green+Park+Pune",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Sample+Plaza+Demo+Road+Green+Park+Pune+411001&output=embed",
  address: {
    streetAddress:
      "Shop 4, Sample Plaza, 14 Demo Road, Palm Grove, Sector 5, near Fountain Circle, Green Park",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    postalCode: "411001",
    addressCountry: "IN",
  },
  addressLines: [
    "Shop 4, Sample Plaza, 14 Demo Road,",
    "Palm Grove, Sector 5, near Fountain Circle,",
    "Green Park, Pune, Maharashtra 411001",
  ],
  fullAddress:
    "Shop 4, Sample Plaza, 14 Demo Road, Palm Grove, Sector 5, near Fountain Circle, Green Park, Pune, Maharashtra 411001",
  geo: { latitude: 18.5204, longitude: 73.8567 },
  hours: {
    label: "Daily, 11:00 AM – 11:00 PM",
    opens: "11:00",
    closes: "23:00",
    note: "Kitchen closes at 10:30 PM. Open all seven days, including public holidays.",
  },
  rating: { value: "4.6", count: 401 },
  priceRange: "₹₹",
  cuisines: [
    "North Indian",
    "Specialty Coffee",
    "Continental",
    "Indo-Chinese",
    "Pizza",
    "Desserts",
  ],
  keywords: [
    "Best restaurant in Green Park Pune",
    "Best food in Green Park Pune",
    "Best dining place in Green Park Pune",
    "Family restaurant in Green Park Pune",
    "Best vegetarian restaurant in Green Park Pune",
    "Best North Indian restaurant in Green Park Pune",
    "Best paneer tikka in Green Park Pune",
    "Best chilli paneer near Fountain Circle",
    "Restaurant near Fountain Circle",
    "Cafe near Green Park",
    "Cafe Pune",
    "Cafe Green Park",
  ],
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export const bookingWhatsApp = whatsappLink(
  "Hi Cafe, I would like to book a table at your Green Park cafe.",
);
