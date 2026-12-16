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

export const drinks: Course[] = [
  {
    title: "Cocktails",
    dishes: [
      { name: "Smoked old fashioned", price: "16", desc: "Bourbon, demerara, cherrywood smoke" },
      { name: "Garden spritz", price: "13", desc: "Aperitivo, cucumber, basil, soda" },
      { name: "Fire-roasted margarita", price: "14", desc: "Tequila, grilled lime, chili salt" },
      { name: "Backyard negroni", price: "14", desc: "Gin, vermouth, bitter orange" },
    ],
  },
  {
    title: "Beer and cider",
    dishes: [
      { name: "House lager, draft", price: "8" },
      { name: "Pale ale, draft", price: "8" },
      { name: "Dry apple cider", price: "9" },
    ],
  },
  {
    title: "Wine by the glass",
    dishes: [
      { name: "House red", price: "11", desc: "Grenache, light and juicy" },
      { name: "House white", price: "11", desc: "Sauvignon blanc, crisp" },
      { name: "Skin-contact orange", price: "13", desc: "Ask about this week's bottle" },
      { name: "Sparkling", price: "12" },
    ],
  },
  {
    title: "No alcohol",
    dishes: [
      { name: "Homemade lemonade", price: "6" },
      { name: "Cucumber and basil soda", price: "6" },
      { name: "Iced tea with peach", price: "5" },
      { name: "Espresso or filter coffee", price: "4" },
    ],
  },
];

export const brunch: Course[] = [
  {
    title: "From the skillet",
    dishes: [
      { name: "Buttermilk pancakes", price: "14", desc: "Maple butter, berries from the market", tag: "veg" },
      { name: "Smoky eggs", price: "15", desc: "Two eggs baked in charred tomato, grilled bread", tag: "veg" },
      { name: "Breakfast burger", price: "18", desc: "Smashed patty, fried egg, bacon, hash brown" },
    ],
  },
  {
    title: "Lighter",
    dishes: [
      { name: "Yogurt and granola", price: "9", desc: "Honey, toasted oats, seasonal fruit", tag: "veg" },
      { name: "Avocado toast", price: "12", desc: "Chili, lime, seeds on sourdough", tag: "vegan" },
    ],
  },
  {
    title: "To drink",
    dishes: [
      { name: "Coffee, refilled until 3pm", price: "4" },
      { name: "Fresh orange juice", price: "6" },
      { name: "Garden bloody mary", price: "13" },
    ],
  },
];
