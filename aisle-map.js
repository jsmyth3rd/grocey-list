// Wegmans Cherry Hill, NJ - Department/Aisle mapping
// Departments are ordered in typical store walking order.
// Each department has a sort_order so the shopping list follows
// the path you'd walk through the store.

const departments = [
  { name: 'Produce', sort_order: 1 },
  { name: 'Bakery', sort_order: 2 },
  { name: 'Deli', sort_order: 3 },
  { name: 'Prepared Foods', sort_order: 4 },
  { name: 'Cheese', sort_order: 5 },
  { name: 'Meat', sort_order: 6 },
  { name: 'Seafood', sort_order: 7 },
  { name: 'Bread & Baked Goods', sort_order: 8 },
  { name: 'Cereal & Breakfast', sort_order: 9 },
  { name: 'Canned Goods & Soups', sort_order: 10 },
  { name: 'Pasta, Rice & Grains', sort_order: 11 },
  { name: 'Condiments & Sauces', sort_order: 12 },
  { name: 'Oils, Vinegar & Dressings', sort_order: 13 },
  { name: 'Baking & Spices', sort_order: 14 },
  { name: 'Snacks & Chips', sort_order: 15 },
  { name: 'Cookies & Crackers', sort_order: 16 },
  { name: 'Candy & Chocolate', sort_order: 17 },
  { name: 'Coffee & Tea', sort_order: 18 },
  { name: 'Beverages', sort_order: 19 },
  { name: 'Juice & Water', sort_order: 20 },
  { name: 'International Foods', sort_order: 21 },
  { name: 'Baby & Kids', sort_order: 22 },
  { name: 'Health & Wellness', sort_order: 23 },
  { name: 'Paper & Cleaning', sort_order: 24 },
  { name: 'Pet Supplies', sort_order: 25 },
  { name: 'Dairy', sort_order: 26 },
  { name: 'Frozen', sort_order: 27 },
  { name: 'Wine, Beer & Spirits', sort_order: 28 },
  { name: 'Other', sort_order: 99 },
];

// Keyword-to-department mapping. Each keyword is checked against
// the item name (case-insensitive). More specific keywords should
// come first in the array to avoid false matches.
const keywordMap = [
  // --- Specific multi-word matches (must come before generic single-word matches) ---
  { keywords: ['tortilla chip', 'tortilla chips', 'pita chip', 'pita chips'], department: 'Snacks & Chips' },
  { keywords: ['ice cream', 'frozen pizza', 'frozen waffle', 'frozen fries', 'frozen dinner', 'frozen vegetable', 'frozen fruit', 'frozen chicken', 'frozen shrimp', 'frozen burrito', 'fish stick', 'hot pocket', 'pizza roll', 'bagel bite'], department: 'Frozen' },
  { keywords: ['canned tuna', 'canned bean', 'canned corn', 'can of'], department: 'Canned Goods & Soups' },
  { keywords: ['hot dog bun', 'hamburger bun'], department: 'Bread & Baked Goods' },
  { keywords: ['green tea', 'herbal tea', 'tea bag'], department: 'Coffee & Tea' },
  { keywords: ['granola bar', 'protein bar', 'fruit snack', 'beef jerky'], department: 'Snacks & Chips' },

  // Produce
  { keywords: ['apple', 'apples'], department: 'Produce' },
  { keywords: ['banana', 'bananas'], department: 'Produce' },
  { keywords: ['grape', 'grapes'], department: 'Produce' },
  { keywords: ['strawberr', 'blueberr', 'raspberr', 'blackberr', 'berries'], department: 'Produce' },
  { keywords: ['orange', 'oranges', 'clementine', 'tangerine', 'mandarin'], department: 'Produce' },
  { keywords: ['lemon', 'lime', 'grapefruit'], department: 'Produce' },
  { keywords: ['watermelon', 'cantaloupe', 'honeydew', 'melon'], department: 'Produce' },
  { keywords: ['peach', 'plum', 'nectarine', 'pear', 'cherry', 'cherries'], department: 'Produce' },
  { keywords: ['mango', 'papaya', 'pineapple', 'kiwi', 'coconut', 'pomegranate'], department: 'Produce' },
  { keywords: ['avocado'], department: 'Produce' },
  { keywords: ['tomato', 'tomatoes'], department: 'Produce' },
  { keywords: ['potato', 'potatoes', 'sweet potato'], department: 'Produce' },
  { keywords: ['onion', 'shallot', 'scallion', 'green onion', 'leek'], department: 'Produce' },
  { keywords: ['garlic', 'ginger'], department: 'Produce' },
  { keywords: ['lettuce', 'romaine', 'arugula', 'spinach', 'kale', 'salad', 'spring mix'], department: 'Produce' },
  { keywords: ['broccoli', 'cauliflower', 'brussels sprout'], department: 'Produce' },
  { keywords: ['carrot', 'carrots', 'celery'], department: 'Produce' },
  { keywords: ['pepper', 'peppers', 'bell pepper', 'jalapeno', 'habanero'], department: 'Produce' },
  { keywords: ['cucumber', 'zucchini', 'squash', 'eggplant'], department: 'Produce' },
  { keywords: ['corn on the cob', 'fresh corn'], department: 'Produce' },
  { keywords: ['mushroom', 'mushrooms'], department: 'Produce' },
  { keywords: ['asparagus', 'green bean', 'snap pea', 'snow pea'], department: 'Produce' },
  { keywords: ['cabbage', 'bok choy', 'collard', 'swiss chard'], department: 'Produce' },
  { keywords: ['herb', 'basil', 'cilantro', 'parsley', 'dill', 'mint', 'rosemary', 'thyme'], department: 'Produce' },
  { keywords: ['fruit', 'vegetable', 'veggie', 'produce'], department: 'Produce' },
  { keywords: ['hummus', 'guacamole', 'fresh salsa'], department: 'Produce' },

  // Bakery
  { keywords: ['bakery', 'cake', 'cupcake', 'muffin', 'croissant', 'danish', 'scone', 'pastry', 'donut', 'doughnut', 'pie crust'], department: 'Bakery' },
  { keywords: ['baguette', 'french bread', 'italian bread', 'sourdough', 'artisan bread', 'rolls', 'dinner roll'], department: 'Bakery' },

  // Deli
  { keywords: ['deli', 'cold cut', 'lunch meat', 'turkey breast', 'roast beef', 'ham slice', 'salami', 'pepperoni', 'prosciutto', 'mortadella', 'pastrami', 'corned beef'], department: 'Deli' },
  { keywords: ['sub roll', 'hoagie'], department: 'Deli' },

  // Prepared Foods
  { keywords: ['prepared', 'rotisserie', 'ready to eat', 'hot bar', 'salad bar', 'sushi tray'], department: 'Prepared Foods' },

  // Cheese
  { keywords: ['brie', 'gouda', 'cheddar block', 'swiss cheese', 'provolone', 'mozzarella ball', 'fresh mozzarella', 'parmesan wedge', 'goat cheese', 'feta block', 'blue cheese', 'gruyere', 'manchego', 'specialty cheese'], department: 'Cheese' },

  // Meat
  { keywords: ['chicken', 'beef', 'steak', 'ground beef', 'ground turkey', 'pork', 'lamb', 'veal', 'sausage', 'bratwurst', 'hot dog', 'bacon', 'ribs', 'roast', 'tenderloin', 'drumstick', 'thigh', 'wing', 'chop', 'brisket', 'filet', 'sirloin', 'ribeye', 'flank'], department: 'Meat' },
  { keywords: ['meat', 'poultry', 'turkey whole', 'cornish hen'], department: 'Meat' },

  // Seafood
  { keywords: ['salmon', 'tuna steak', 'shrimp', 'crab', 'lobster', 'scallop', 'cod', 'tilapia', 'halibut', 'swordfish', 'mahi', 'trout', 'catfish', 'clam', 'mussel', 'oyster', 'calamari', 'squid', 'seafood', 'fish fillet'], department: 'Seafood' },

  // Bread & Baked Goods (packaged)
  { keywords: ['bread', 'english muffin', 'bagel', 'pita', 'tortilla', 'wrap', 'flatbread', 'naan', 'hamburger bun', 'hot dog bun'], department: 'Bread & Baked Goods' },

  // Cereal & Breakfast
  { keywords: ['cereal', 'oatmeal', 'granola', 'pancake mix', 'waffle mix', 'syrup', 'pop tart', 'breakfast bar', 'instant oat'], department: 'Cereal & Breakfast' },

  // Canned Goods & Soups
  { keywords: ['canned', 'can of', 'soup', 'broth', 'stock', 'tomato sauce', 'tomato paste', 'diced tomato', 'crushed tomato', 'canned bean', 'canned corn', 'canned tuna', 'spam', 'chili'], department: 'Canned Goods & Soups' },

  // Pasta, Rice & Grains
  { keywords: ['pasta', 'spaghetti', 'penne', 'rigatoni', 'linguine', 'fettuccine', 'macaroni', 'orzo', 'lasagna noodle', 'egg noodle', 'ramen noodle', 'rice', 'quinoa', 'couscous', 'barley', 'farro', 'lentil', 'dried bean', 'black bean bag', 'chickpea bag'], department: 'Pasta, Rice & Grains' },

  // Condiments & Sauces
  { keywords: ['ketchup', 'mustard', 'mayonnaise', 'mayo', 'relish', 'hot sauce', 'bbq sauce', 'barbecue sauce', 'soy sauce', 'worcestershire', 'sriracha', 'salsa', 'taco sauce', 'steak sauce', 'marinara', 'alfredo sauce', 'pasta sauce', 'pesto'], department: 'Condiments & Sauces' },

  // Oils, Vinegar & Dressings
  { keywords: ['olive oil', 'vegetable oil', 'canola oil', 'coconut oil', 'cooking spray', 'vinegar', 'balsamic', 'salad dressing', 'ranch dressing', 'italian dressing', 'caesar dressing'], department: 'Oils, Vinegar & Dressings' },

  // Baking & Spices
  { keywords: ['flour', 'sugar', 'brown sugar', 'powdered sugar', 'baking soda', 'baking powder', 'yeast', 'vanilla extract', 'cocoa powder', 'chocolate chip', 'sprinkles', 'frosting', 'cake mix', 'brownie mix', 'cornstarch', 'gelatin', 'food coloring'], department: 'Baking & Spices' },
  { keywords: ['salt', 'pepper', 'cinnamon', 'paprika', 'cumin', 'oregano', 'chili powder', 'garlic powder', 'onion powder', 'turmeric', 'nutmeg', 'bay leaf', 'spice', 'seasoning'], department: 'Baking & Spices' },

  // Snacks & Chips
  { keywords: ['chip', 'chips', 'pretzel', 'popcorn', 'tortilla chip', 'pita chip', 'cheese puff', 'cheeto', 'dorito', 'snack', 'trail mix', 'mixed nuts', 'nut', 'almond', 'cashew', 'peanut', 'pistachio', 'sunflower seed', 'dried fruit', 'beef jerky', 'slim jim', 'rice cake', 'granola bar', 'protein bar', 'fruit snack'], department: 'Snacks & Chips' },

  // Cookies & Crackers
  { keywords: ['cookie', 'cookies', 'oreo', 'cracker', 'crackers', 'goldfish', 'graham cracker', 'animal cracker', 'wheat thin', 'ritz', 'cheez-it', 'triscuit'], department: 'Cookies & Crackers' },

  // Candy & Chocolate
  { keywords: ['candy', 'chocolate bar', 'gummy', 'gummies', 'skittles', 'starburst', 'twizzler', 'licorice', 'lollipop', 'hard candy', 'chocolate'], department: 'Candy & Chocolate' },

  // Coffee & Tea
  { keywords: ['coffee', 'k-cup', 'kcup', 'espresso', 'tea', 'tea bag', 'green tea', 'herbal tea', 'creamer', 'coffee filter'], department: 'Coffee & Tea' },

  // Beverages
  { keywords: ['soda', 'cola', 'pepsi', 'coke', 'sprite', 'ginger ale', 'tonic', 'seltzer', 'sparkling water', 'la croix', 'energy drink', 'red bull', 'gatorade', 'sports drink', 'lemonade', 'iced tea'], department: 'Beverages' },

  // Juice & Water
  { keywords: ['juice', 'orange juice', 'apple juice', 'cranberry juice', 'grape juice', 'water', 'bottled water', 'spring water', 'coconut water'], department: 'Juice & Water' },

  // International Foods
  { keywords: ['international', 'asian', 'mexican', 'indian', 'thai', 'curry paste', 'coconut milk can', 'fish sauce', 'hoisin', 'teriyaki', 'miso', 'tofu', 'rice noodle', 'taco shell', 'taco kit', 'enchilada', 'refried bean', 'tortilla chip', 'wasabi', 'nori', 'seaweed'], department: 'International Foods' },

  // Baby & Kids
  { keywords: ['baby food', 'baby formula', 'diaper', 'wipes', 'baby cereal', 'sippy cup', 'pacifier', 'baby'], department: 'Baby & Kids' },

  // Health & Wellness
  { keywords: ['vitamin', 'supplement', 'medicine', 'tylenol', 'advil', 'ibuprofen', 'allergy', 'band-aid', 'bandage', 'first aid', 'antacid', 'tums', 'cough', 'cold medicine', 'thermometer', 'sunscreen', 'lotion', 'hand sanitizer'], department: 'Health & Wellness' },
  { keywords: ['shampoo', 'conditioner', 'body wash', 'soap', 'deodorant', 'toothpaste', 'toothbrush', 'floss', 'mouthwash', 'razor', 'shaving cream', 'cotton ball', 'q-tip'], department: 'Health & Wellness' },

  // Paper & Cleaning
  { keywords: ['paper towel', 'toilet paper', 'tissue', 'napkin', 'paper plate', 'plastic wrap', 'aluminum foil', 'zip lock', 'ziploc', 'trash bag', 'garbage bag'], department: 'Paper & Cleaning' },
  { keywords: ['dish soap', 'dishwasher detergent', 'laundry detergent', 'fabric softener', 'dryer sheet', 'bleach', 'cleaner', 'windex', 'lysol', 'sponge', 'scrub brush', 'mop', 'broom'], department: 'Paper & Cleaning' },

  // Pet Supplies
  { keywords: ['dog food', 'cat food', 'pet food', 'dog treat', 'cat treat', 'cat litter', 'pet'], department: 'Pet Supplies' },

  // Dairy
  { keywords: ['milk', 'whole milk', 'skim milk', '2% milk', 'oat milk', 'almond milk', 'soy milk'], department: 'Dairy' },
  { keywords: ['butter', 'margarine'], department: 'Dairy' },
  { keywords: ['yogurt', 'greek yogurt'], department: 'Dairy' },
  { keywords: ['egg', 'eggs', 'dozen eggs'], department: 'Dairy' },
  { keywords: ['cream cheese', 'sour cream', 'cottage cheese', 'ricotta', 'whipped cream', 'heavy cream', 'half and half', 'half & half'], department: 'Dairy' },
  { keywords: ['shredded cheese', 'sliced cheese', 'american cheese', 'string cheese', 'cheese stick', 'velveeta', 'kraft cheese'], department: 'Dairy' },
  { keywords: ['orange juice refrig', 'oj'], department: 'Dairy' },

  // Frozen
  { keywords: ['frozen', 'ice cream', 'popsicle', 'frozen pizza', 'frozen vegetable', 'frozen fruit', 'frozen dinner', 'tv dinner', 'frozen waffle', 'frozen fries', 'french fries', 'tater tot', 'fish stick', 'frozen chicken', 'frozen shrimp', 'ice pop', 'sorbet', 'gelato', 'frozen burrito', 'hot pocket', 'pizza roll', 'bagel bite', 'eggo', 'cool whip'], department: 'Frozen' },

  // Wine, Beer & Spirits
  { keywords: ['wine', 'beer', 'ale', 'lager', 'ipa', 'hard seltzer', 'white claw', 'champagne', 'prosecco', 'vodka', 'rum', 'whiskey', 'bourbon', 'tequila', 'gin', 'liquor', 'spirits', 'mixer'], department: 'Wine, Beer & Spirits' },

  // Peanut butter & jelly (usually near bread or condiments)
  { keywords: ['peanut butter', 'almond butter', 'jelly', 'jam', 'preserves', 'nutella'], department: 'Condiments & Sauces' },

  // Canned/jarred items
  { keywords: ['pickle', 'olive', 'artichoke', 'roasted pepper', 'sun dried tomato', 'caper'], department: 'Condiments & Sauces' },

  // Honey, maple syrup
  { keywords: ['honey', 'maple syrup', 'agave', 'molasses'], department: 'Baking & Spices' },
];

function classifyItem(itemName) {
  const lower = itemName.toLowerCase();

  for (const entry of keywordMap) {
    for (const kw of entry.keywords) {
      if (lower.includes(kw)) {
        return entry.department;
      }
    }
  }

  return 'Other';
}

function getDepartments() {
  return departments;
}

function getDepartmentOrder(departmentName) {
  const dept = departments.find(d => d.name === departmentName);
  return dept ? dept.sort_order : 99;
}

module.exports = { classifyItem, getDepartments, getDepartmentOrder };
