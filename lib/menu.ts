// Dishes and prices shown on the home page menu and the menu pages.
export type Dish = { name: string; price: string; desc?: string; tag?: string };
export type Course = { title: string; dishes: Dish[] };

export const food: Course[] = [
  {
    title: "Small plates",
    dishes: [
      { name: "Grilled sourdough, cultured butter", price: "7" },
      { name: "Charred peppers", price: "9", desc: "Sea salt, lemon, whipped feta", tag: "veg" },
      { name: "Garlic prawns", price: "16", desc: "Chili oil, parsley, grilled bread" },
    ],
  },
  {
    title: "From the fire",
    dishes: [
      { name: "Ribeye for one", price: "38", desc: "Dry-aged, oak-grilled, bone-marrow butter" },
      { name: "Half chicken", price: "26", desc: "Brined overnight, green sauce, crispy potatoes" },
      { name: "Backyard burger", price: "19", desc: "Two smashed patties, cheddar, pickles, fries" },
      { name: "Whole cauliflower", price: "21", desc: "Tahini, pomegranate, toasted almonds", tag: "vegan" },
    ],
  },
  {
    title: "Pizza and pasta",
    dishes: [
      { name: "Margherita", price: "18", desc: "San Marzano tomato, fior di latte, basil", tag: "veg" },
      { name: "Hot honey pizza", price: "22", desc: "Spicy salami, mozzarella, chili honey" },
      { name: "Tagliatelle with ragù", price: "24", desc: "Cut by hand every afternoon" },
    ],
  },
];

export const drinkHighlights: Course = {
  title: "Drinks",
  dishes: [
    { name: "Smoked old fashioned", price: "16", desc: "Bourbon, demerara, cherrywood smoke" },
    { name: "Garden spritz", price: "13", desc: "Aperitivo, cucumber, basil, soda" },
    { name: "Draft lager or pale ale", price: "8" },
    { name: "House red or white, glass", price: "11" },
    { name: "Homemade lemonade", price: "6", tag: "no alcohol" },
  ],
};

export const dessert: Course = {
  title: "Dessert",
  dishes: [
    { name: "Burnt Basque cheesecake", price: "12", desc: "Berry compote" },
    { name: "Campfire s'more", price: "10", desc: "Toasted at your table" },
    { name: "Affogato", price: "8", desc: "Vanilla gelato, hot espresso" },
  ],
};

export const sides: Course = {
  title: "On the side",
  dishes: [
    { name: "Crispy potatoes, rosemary salt", price: "8", tag: "vegan" },
    { name: "Charred greens, lemon", price: "8", tag: "vegan" },
    { name: "Fries, garlic mayo", price: "7", tag: "veg" },
  ],
};
