export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

/**
 * Interior photography is the cafe's own. The four dish photographs
 * (paneer tikka, chilli paneer, brownie, breakfast toast) are placeholders
 * for the launch build and should be replaced with the cafe's own plates.
 */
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
  paneerTikka: {
    src: "/images/paneer-tikka-platter-brew-the-heaven-lucknow.webp",
    width: 1184,
    height: 880,
    alt: "Tandoori paneer tikka skewers with capsicum, onion, mint chutney and lemon on a dark platter",
    caption: "Paneer from the tandoor",
  },
  chilliPaneer: {
    src: "/images/chilli-paneer-wok-brew-the-heaven-lucknow.webp",
    width: 1184,
    height: 880,
    alt: "Chilli paneer with capsicum, onion and sesame in a soy-chilli glaze, served in a black bowl",
    caption: "Chilli paneer, wok-fired",
  },
  brownie: {
    src: "/images/eggless-belgian-brownie-brew-the-heaven.webp",
    width: 1184,
    height: 880,
    alt: "Warm eggless Belgian chocolate brownie with a fudge centre and a scoop of vanilla ice cream",
    caption: "Eggless Belgian brownie",
  },
  breakfast: {
    src: "/images/all-day-breakfast-toast-brew-the-heaven.webp",
    width: 1184,
    height: 880,
    alt: "Sourdough toast with a herb cheese melt, grilled tomato and avocado on a cream ceramic plate",
    caption: "All-day breakfast",
  },
} satisfies Record<string, Photo>;

export const galleryPhotos: Photo[] = [
  photos.interior,
  photos.latte,
  photos.paneerTikka,
  photos.garden,
  photos.brownie,
  photos.ceiling,
  photos.chilliPaneer,
  photos.chaiGate,
  photos.breakfast,
  photos.library,
];

export const heroImage = photos.interior;
export const ogImage = {
  url: photos.interior.src,
  width: photos.interior.width,
  height: photos.interior.height,
  alt: photos.interior.alt,
};
