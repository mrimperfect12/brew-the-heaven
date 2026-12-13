export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export const photos = {
  interior: {
    src: "/images/brew-the-heaven-interior-asiyana-lucknow.webp",
    width: 1080,
    height: 1101,
    alt: "Interior of Brew The Heaven cafe in Ashiyana, Lucknow with a hand-painted mural wall and dark wood tables",
    caption: "The mural room, Sector L",
  },
  latte: {
    src: "/images/signature-cappuccino-latte-art-brew-the-heaven.webp",
    width: 1080,
    height: 1479,
    alt: "Cappuccino with leaf latte art served in a blue cup at Brew The Heaven specialty cafe, Lucknow",
    caption: "House cappuccino, poured to order",
  },
  garden: {
    src: "/images/garden-seating-buddha-cafe-lucknow.webp",
    width: 1080,
    height: 1452,
    alt: "Garden seating at Brew The Heaven with a stone Buddha statue, palms and warm string lights",
    caption: "The garden, after sunset",
  },
  ceiling: {
    src: "/images/cosy-interior-brew-the-heaven-asiyana.webp",
    width: 1080,
    height: 1557,
    alt: "Cozy interior of Brew The Heaven cafe in Ashiyana with woven pendant lamps and a chalkboard menu",
    caption: "Woven light over the main hall",
  },
  chaiGate: {
    src: "/images/outdoor-chai-garden-brew-the-heaven.webp",
    width: 1080,
    height: 1530,
    alt: "Bamboo chai gate and outdoor garden seating at Brew The Heaven cafe near Khazana Market, Lucknow",
    caption: "The chai gate entrance",
  },
  library: {
    src: "/images/library-corner-specialty-cafe-lucknow.webp",
    width: 1080,
    height: 1517,
    alt: "Boat-shaped bookshelf and chalkboard coffee menu in the library corner of Brew The Heaven, Lucknow",
    caption: "The reading corner",
  },
} satisfies Record<string, Photo>;

export const galleryPhotos: Photo[] = [
  photos.interior,
  photos.latte,
  photos.garden,
  photos.ceiling,
  photos.chaiGate,
  photos.library,
];

export const heroImage = photos.interior;
export const ogImage = {
  url: photos.interior.src,
  width: photos.interior.width,
  height: photos.interior.height,
  alt: photos.interior.alt,
};
