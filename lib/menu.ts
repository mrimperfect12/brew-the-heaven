export type MenuTag = "Veg" | "Eggless" | "Contains Egg";

export type MenuItem = {
  name: string;
  description: string;
  price: string;
  tags: MenuTag[];
  highlight?: boolean;
};

export type MenuCategory = {
  id: string;
  title: string;
  script: string;
  intro: string;
  items: MenuItem[];
};

/**
 * PLACEHOLDER: menu prices are not verified. Replace the "₹ —" values with
 * live prices before launch, and keep lib/menu.ts as the only source.
 */
export const menuNote =
  "Prices are being finalised for this launch build. Call +91 87557 00409 for today's rates, or check the counter menu in the cafe.";

export const signatureDishes = [
  {
    name: "Chilli Paneer",
    detail:
      "Paneer, capsicum and onion tossed on a high flame in a soy-chilli glaze. The plate our regulars order with a second round of coffee.",
    price: "₹ —",
    imageKey: "chilliPaneer",
    category: "Indo-Chinese",
  },
  {
    name: "Eggless Belgian Brownie",
    detail:
      "A fudge-centre brownie served warm, with vanilla ice cream and a dust of cocoa. The bake counter's most ordered plate.",
    price: "₹ —",
    imageKey: "brownie",
    category: "Dessert",
  },
  {
    name: "House Cappuccino",
    detail:
      "House blend pulled on double, steamed milk and micro-foam with a cocoa finish. Ground to order, every cup.",
    price: "₹ —",
    imageKey: "latte",
    category: "Specialty Coffee",
  },
  {
    name: "Paneer Tikka Sandwich",
    detail:
      "Tandoori paneer with mint chutney, onion and house bread. A full plate from the all-day breakfast section.",
    price: "₹ —",
    imageKey: "paneerTikka",
    category: "All-Day Breakfast",
  },
] as const;

export const menuCategories: MenuCategory[] = [
  {
    id: "specialty-coffee",
    title: "Specialty Coffee",
    script: "Roasted for the neighbourhood",
    intro:
      "Single origin arabica, ground to order and pulled on a calibrated machine. Ask for the BTH house blend if you like chocolate and dried fruit in the cup.",
    items: [
      {
        name: "Espresso",
        description:
          "A 30 ml double shot of our house blend, served with sparkling water.",
        price: "₹ —",
        tags: ["Veg"],
      },
      {
        name: "Doppio",
        description: "Two ristretto-pulled shots for a thicker, sweeter body.",
        price: "₹ —",
        tags: ["Veg"],
      },
      {
        name: "Americano",
        description: "Espresso lengthened with hot water, clean and bright.",
        price: "₹ —",
        tags: ["Veg"],
      },
      {
        name: "Cappuccino",
        description:
          "Equal parts espresso, steamed milk and micro-foam with a cocoa dusting.",
        price: "₹ —",
        tags: ["Veg"],
        highlight: true,
      },
      {
        name: "Flat White",
        description: "Velvet-steamed milk over a double shot, stronger and silkier.",
        price: "₹ —",
        tags: ["Veg"],
      },
      {
        name: "Café Latte",
        description: "A gentle, milk-forward cup with a clean coffee finish.",
        price: "₹ —",
        tags: ["Veg"],
      },
      {
        name: "Mocha",
        description: "Dark cocoa, espresso and milk, finished with cream.",
        price: "₹ —",
        tags: ["Veg"],
      },
      {
        name: "Hazelnut or Caramel Latte",
        description: "Our house latte with a warm nut or caramel syrup.",
        price: "₹ —",
        tags: ["Veg"],
      },
      {
        name: "BTH Special Cold Coffee",
        description:
          "The house thick-shake cold coffee, blended with ice cream and a cocoa rim.",
        price: "₹ —",
        tags: ["Veg"],
        highlight: true,
      },
      {
        name: "Masala Chai",
        description: "Slow-boiled chai with ginger, cardamom and green cardamom dust.",
        price: "₹ —",
        tags: ["Veg"],
      },
    ],
  },
  {
    id: "cold-brews",
    title: "Cold Brews & Coolers",
    script: "Steeped for eighteen hours",
    intro:
      "Cold brew is steeped overnight in small batches for a smooth, low-acid cup. The coolers are made fresh to order with real fruit and no artificial colours.",
    items: [
      {
        name: "Classic Cold Brew",
        description: "Eighteen-hour steep, served over a single clear ice cube.",
        price: "₹ —",
        tags: ["Veg"],
        highlight: true,
      },
      {
        name: "Vanilla Cream Cold Brew",
        description: "Cold brew with vanilla and a soft cream float.",
        price: "₹ —",
        tags: ["Veg"],
      },
      {
        name: "Iced Latte",
        description: "Double espresso, cold milk and ice, lightly sweetened on request.",
        price: "₹ —",
        tags: ["Veg"],
      },
      {
        name: "Cold Coffee Shake",
        description: "Blended cold coffee, thick enough for a straw to stand in.",
        price: "₹ —",
        tags: ["Veg"],
      },
      {
        name: "Oreo Shake",
        description: "Cookies, milk and vanilla ice cream, finished with crumble.",
        price: "₹ —",
        tags: ["Veg"],
      },
      {
        name: "Blue Lagoon Cooler",
        description: "Citrus, mint and soda over crushed ice. Caffeine free.",
        price: "₹ —",
        tags: ["Veg"],
      },
    ],
  },
  {
    id: "all-day-breakfast",
    title: "All-Day Breakfast & Continental",
    script: "Served from eleven to eleven",
    intro:
      "Breakfast plates, sandwiches and pizza run all day. Tell us if you want the egg kept out of any plate and the kitchen will adjust it for you.",
    items: [
      {
        name: "Masala Cheese Omelette",
        description: "Three egg omelette with onion, tomato, green chilli and cheese.",
        price: "₹ —",
        tags: ["Contains Egg"],
      },
      {
        name: "Eggless Cheese Toast",
        description: "Thick sourdough toast with a herb cheese melt and cracked pepper.",
        price: "₹ —",
        tags: ["Veg", "Eggless"],
        highlight: true,
      },
      {
        name: "Avocado & Tomato Bruschetta",
        description: "Toasted baguette, smashed avocado, tomato and basil oil.",
        price: "₹ —",
        tags: ["Veg", "Eggless"],
      },
      {
        name: "Paneer Tikka Sandwich",
        description: "Grilled tandoori paneer, mint chutney and onion in house bread.",
        price: "₹ —",
        tags: ["Veg"],
        highlight: true,
      },
      {
        name: "Margherita Pizza",
        description: "Nine inch hand-stretched base, tomato, basil and mozzarella.",
        price: "₹ —",
        tags: ["Veg"],
      },
      {
        name: "Peri Peri Fries with Dip",
        description: "Crisp fries tossed in peri peri spice with a garlic aioli dip.",
        price: "₹ —",
        tags: ["Veg"],
      },
    ],
  },
  {
    id: "artisanal-bites",
    title: "Artisanal Bites & Indo-Chinese",
    script: "Wok-fired to order",
    intro:
      "The wok section is the loudest part of the kitchen and the reason groups stay for a second round. Everything here is cooked fresh on a high flame.",
    items: [
      {
        name: "Chilli Paneer",
        description: "Paneer, capsicum and onion tossed in a soy-chilli glaze.",
        price: "₹ —",
        tags: ["Veg"],
        highlight: true,
      },
      {
        name: "Veg Hakka Noodles",
        description: "Wok-tossed noodles with julienned vegetables and white pepper.",
        price: "₹ —",
        tags: ["Veg"],
      },
      {
        name: "Veg Momos, Steamed or Fried",
        description: "Eight pieces of cabbage and carrot momos with a fiery red chutney.",
        price: "₹ —",
        tags: ["Veg"],
      },
      {
        name: "Cheese Garlic Bread",
        description: "Four pieces of garlic bread with a mozzarella crust.",
        price: "₹ —",
        tags: ["Veg"],
      },
      {
        name: "Veg Burger",
        description: "A crisp veg patty, lettuce, cheese and house burger sauce.",
        price: "₹ —",
        tags: ["Veg"],
      },
      {
        name: "Honey Chilli Potato",
        description: "Crisp potato batons in a honey-chilli toss with sesame.",
        price: "₹ —",
        tags: ["Veg"],
      },
    ],
  },
  {
    id: "desserts",
    title: "Desserts & Bakes",
    script: "Eggless, mostly",
    intro:
      "The bake counter changes through the week. Eggless options are marked clearly, and celebration cakes need two days notice.",
    items: [
      {
        name: "Belgian Chocolate Brownie",
        description: "Fudge-centre brownie served warm with vanilla ice cream.",
        price: "₹ —",
        tags: ["Veg", "Eggless"],
        highlight: true,
      },
      {
        name: "New York Cheesecake Slice",
        description: "Baked cheesecake on a butter biscuit base, no egg added.",
        price: "₹ —",
        tags: ["Veg", "Eggless"],
      },
      {
        name: "Belgian Waffle",
        description: "Thick waffle with chocolate drizzle and a scoop of ice cream.",
        price: "₹ —",
        tags: ["Veg", "Eggless"],
      },
      {
        name: "Tiramisu Cup",
        description: "Coffee-soaked sponge, mascarpone cream and cocoa.",
        price: "₹ —",
        tags: ["Contains Egg"],
      },
      {
        name: "Red Velvet Slice",
        description: "Cream cheese frosting on a soft cocoa sponge.",
        price: "₹ —",
        tags: ["Contains Egg"],
      },
      {
        name: "Celebration Cake, 500 g",
        description: "Eggless cake with a custom message. Two days notice please.",
        price: "₹ —",
        tags: ["Veg", "Eggless"],
      },
    ],
  },
];
