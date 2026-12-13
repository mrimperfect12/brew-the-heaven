export const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://brewtheheaven.in";

export const site = {
  name: "Brew The Heaven",
  alternateName: "Brew the heaven",
  category: "Restaurant",
  tagline: "Garden Cafe & All-Day Kitchen in Ashiyana, Lucknow",
  shortDescription:
    "Brew The Heaven is an all-day restaurant and garden cafe in Ashiyana, Lucknow serving specialty coffee, North Indian and Indo-Chinese plates, all-day breakfast and eggless desserts from 11 AM to 11 PM daily.",
  phoneDisplay: "+91 87557 00409",
  phoneHref: "tel:+918755700409",
  phoneSchema: "+91-87557-00409",
  whatsappNumber: "918755700409",
  instagram: "https://www.instagram.com/brewtheheaven_bth/",
  instagramHandle: "@brewtheheaven_bth",
  mapsUrl:
    "https://maps.google.com/?q=Brew+The+Heaven+263+A+1+LDA+Colony+Sector+L+Ashiyana+Lucknow+226012",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Brew+The+Heaven+LDA+Colony+Sector+L+Ashiyana+Lucknow",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Brew+The+Heaven+263+Plot+1A+LDA+Colony+Sector+L+Ashiyana+Lucknow+226012&output=embed",
  address: {
    streetAddress:
      "263, Plot 1A, LDA Colony, Sector L, near Khazana Market Chauraha, Ashiyana",
    addressLocality: "Lucknow",
    addressRegion: "Uttar Pradesh",
    postalCode: "226012",
    addressCountry: "IN",
  },
  addressLines: [
    "263, Plot 1A, LDA Colony, Sector L,",
    "near Khazana Market Chauraha,",
    "Ashiyana, Lucknow, Uttar Pradesh 226012",
  ],
  fullAddress:
    "263, Plot 1A, LDA Colony, Sector L, near Khazana Market Chauraha, Ashiyana, Lucknow, Uttar Pradesh 226012",
  geo: { latitude: 26.7905, longitude: 80.9195 },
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
    "Best restaurant in Ashiyana Lucknow",
    "Best food in Ashiyana Lucknow",
    "Best dining place in Ashiyana Lucknow",
    "Family restaurant in Ashiyana Lucknow",
    "Best vegetarian restaurant in Ashiyana Lucknow",
    "Best North Indian restaurant in Ashiyana Lucknow",
    "Best paneer tikka in Ashiyana Lucknow",
    "Best chilli paneer near Khazana Market",
    "Restaurant near Khazana Market Chauraha",
    "Cafe near Bhootnath Market Lucknow",
    "Brew The Heaven Lucknow",
    "Brew The Heaven Ashiyana",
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
  "Hi Brew The Heaven, I would like to book a table at your Ashiyana cafe.",
);
