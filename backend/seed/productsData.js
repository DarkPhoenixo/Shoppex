/**
 * Chamunda Consumer Shopee — canonical product catalog (100 items)
 * Update this file to change seed inventory without touching seed logic.
 */

export const CATEGORIES = [
  'Grains, Flours & Staples',
  'Pulses & Dals',
  'Cooking Oils & Ghee',
  'Spices, Condiments & Sugar',
  'Dairy, Bakery & Beverages',
  'Packaged Foods & Snacks',
  'Household, Soap & Personal Care',
];

const featuredNames = new Set([
  'Premium Basmati Rice',
  'Pure Desi Cow Ghee',
  'Tur / Arhar Dal',
  'Fresh Paneer (Cottage Cheese)',
  'Instant Noodles (Masala)',
  'Red Chilli Powder',
  'Toned Milk Pouches',
  'Good Day Cashew Cookies',
  'Detergent Powder (Top Load)',
  'Mustard Oil (Kachi Ghani)',
]);

const rawProducts = [
  // Grains, Flours & Staples
  ['Premium Basmati Rice', 'Grains, Flours & Staples', 'per kg', 110],
  ['Regular Kolam Rice', 'Grains, Flours & Staples', 'per kg', 55],
  ['Sharbati Wheat Atta', 'Grains, Flours & Staples', 'per kg', 45],
  ['Maida (Refined Flour)', 'Grains, Flours & Staples', 'per kg', 42],
  ['Suji (Semolina)', 'Grains, Flours & Staples', 'per kg', 48],
  ['Besan (Gram Flour)', 'Grains, Flours & Staples', 'per kg', 96],
  ['Poha (Flattened Rice)', 'Grains, Flours & Staples', 'per kg', 52],
  ['Sabudana (Tapioca Pearls)', 'Grains, Flours & Staples', 'per kg', 85],
  ['Whole Wheat Grains', 'Grains, Flours & Staples', 'per kg', 32],
  ['Ragi (Finger Millet) Flour', 'Grains, Flours & Staples', 'per kg', 60],
  ['Bajra (Pearl Millet) Flour', 'Grains, Flours & Staples', 'per kg', 45],
  ['Makai (Corn) Atta', 'Grains, Flours & Staples', 'per kg', 50],
  ['Dalia (Broken Wheat)', 'Grains, Flours & Staples', 'per packet', 30],
  ['Vermicelli (Seviyan)', 'Grains, Flours & Staples', 'per packet', 25],
  ['Rice Flour', 'Grains, Flours & Staples', 'per kg', 46],
  // Pulses & Dals
  ['Tur / Arhar Dal', 'Pulses & Dals', 'per kg', 160],
  ['Chana Dal', 'Pulses & Dals', 'per kg', 90],
  ['Moong Dal (Split)', 'Pulses & Dals', 'per kg', 120],
  ['Moong Whole (Green Gram)', 'Pulses & Dals', 'per kg', 115],
  ['Urad Dal (White Split)', 'Pulses & Dals', 'per kg', 135],
  ['Urad Whole (Black Gram)', 'Pulses & Dals', 'per kg', 125],
  ['Masoor Dal (Red Lentil)', 'Pulses & Dals', 'per kg', 95],
  ['Kabuli Chana (Chickpeas)', 'Pulses & Dals', 'per kg', 140],
  ['Kala Chana (Brown Chickpeas)', 'Pulses & Dals', 'per kg', 85],
  ['Rajma (Chitran Kidney Beans)', 'Pulses & Dals', 'per kg', 150],
  ['Kashmiri Rajma', 'Pulses & Dals', 'per kg', 170],
  ['Lobia (Black Eyed Peas)', 'Pulses & Dals', 'per kg', 100],
  ['Matar (Green Dried Peas)', 'Pulses & Dals', 'per kg', 75],
  ['Kulthi Dal (Horse Gram)', 'Pulses & Dals', 'per kg', 90],
  ['Mixed Dal Mix', 'Pulses & Dals', 'per kg', 130],
  // Cooking Oils & Ghee
  ['Mustard Oil (Kachi Ghani)', 'Cooking Oils & Ghee', 'per liter', 175],
  ['Sunflower Refined Oil', 'Cooking Oils & Ghee', 'per liter', 145],
  ['Refined Soyabean Oil', 'Cooking Oils & Ghee', 'per liter', 135],
  ['Groundnut Oil', 'Cooking Oils & Ghee', 'per liter', 195],
  ['Rice Bran Oil', 'Cooking Oils & Ghee', 'per liter', 150],
  ['Pure Desi Cow Ghee', 'Cooking Oils & Ghee', 'per liter', 680],
  ['Vanaspati Ghee', 'Cooking Oils & Ghee', 'per liter', 120],
  ['Amul Pasteurised Butter', 'Cooking Oils & Ghee', 'per packet', 58],
  ['Coconut Oil (Cooking)', 'Cooking Oils & Ghee', 'per liter', 240],
  ['Olive Oil (Pomace)', 'Cooking Oils & Ghee', 'per liter', 750],
  // Spices, Condiments & Sugar
  ['Refined Iodised Salt', 'Spices, Condiments & Sugar', 'per kg', 22],
  ['White Crystal Sugar', 'Spices, Condiments & Sugar', 'per kg', 45],
  ['Organic Jaggery (Gur) Blocks', 'Spices, Condiments & Sugar', 'per kg', 65],
  ['Turmeric (Haldi) Powder', 'Spices, Condiments & Sugar', 'per packet', 35],
  ['Red Chilli Powder', 'Spices, Condiments & Sugar', 'per packet', 55],
  ['Coriander (Dhania) Powder', 'Spices, Condiments & Sugar', 'per packet', 40],
  ['Garam Masala Powder', 'Spices, Condiments & Sugar', 'per packet', 80],
  ['Whole Cumin Seeds (Jeera)', 'Spices, Condiments & Sugar', 'per kg', 450],
  ['Mustard Seeds (Rai)', 'Spices, Condiments & Sugar', 'per kg', 110],
  ['Black Pepper Whole', 'Spices, Condiments & Sugar', 'per kg', 750],
  ['Green Cardamom (Elaichi)', 'Spices, Condiments & Sugar', 'per packet', 150],
  ['Cloves (Laung) Whole', 'Spices, Condiments & Sugar', 'per packet', 90],
  ['Tamarind (Imli) Slab', 'Spices, Condiments & Sugar', 'per kg', 160],
  ['Kasuri Methi Leaves', 'Spices, Condiments & Sugar', 'per packet', 25],
  ['Hing (Asafoetida) Powder', 'Spices, Condiments & Sugar', 'per piece', 65],
  // Dairy, Bakery & Beverages
  ['Toned Milk Pouches', 'Dairy, Bakery & Beverages', 'per liter', 56],
  ['Full Cream Milk Pouch', 'Dairy, Bakery & Beverages', 'per liter', 66],
  ['Fresh Paneer (Cottage Cheese)', 'Dairy, Bakery & Beverages', 'per kg', 420],
  ['Fresh Curd (Dahi)', 'Dairy, Bakery & Beverages', 'per packet', 35],
  ['Amul Cheese Slices', 'Dairy, Bakery & Beverages', 'per packet', 145],
  ['White Sandwich Bread', 'Dairy, Bakery & Beverages', 'per piece', 45],
  ['Brown Wheat Bread', 'Dairy, Bakery & Beverages', 'per piece', 50],
  ['Rusks (Premium Toast)', 'Dairy, Bakery & Beverages', 'per packet', 40],
  ['Loose Assam Tea Powder', 'Dairy, Bakery & Beverages', 'per kg', 320],
  ['Instant Coffee Powder', 'Dairy, Bakery & Beverages', 'per packet', 70],
  ['Dairy Whitener (Milk Powder)', 'Dairy, Bakery & Beverages', 'per packet', 240],
  ['Bournvita / Health Drink Mix', 'Dairy, Bakery & Beverages', 'per packet', 230],
  ['Tomato Ketchup', 'Dairy, Bakery & Beverages', 'per piece', 120],
  ['Fresh Eggs Basket', 'Dairy, Bakery & Beverages', 'per dozen', 84],
  ['Condensed Milk Can', 'Dairy, Bakery & Beverages', 'per piece', 140],
  // Packaged Foods & Snacks
  ['Instant Noodles (Masala)', 'Packaged Foods & Snacks', 'per packet', 14],
  ['Marie Gold Biscuits', 'Packaged Foods & Snacks', 'per packet', 10],
  ['Good Day Cashew Cookies', 'Packaged Foods & Snacks', 'per packet', 20],
  ['Corn Flakes Breakfast Cereal', 'Packaged Foods & Snacks', 'per packet', 180],
  ['Aloo Bhujia Namkeen', 'Packaged Foods & Snacks', 'per packet', 50],
  ['Roasted Peanuts', 'Packaged Foods & Snacks', 'per packet', 40],
  ['Dark Chocolate Bar', 'Packaged Foods & Snacks', 'per piece', 100],
  ['Fruit Jam (Mixed Fruit)', 'Packaged Foods & Snacks', 'per piece', 90],
  ['Chilli Vinegar Sauce', 'Packaged Foods & Snacks', 'per piece', 55],
  ['Rice Papad Pack', 'Packaged Foods & Snacks', 'per packet', 45],
  ['Roasted Vermicelli', 'Packaged Foods & Snacks', 'per packet', 35],
  ['Mixed Vegetable Pickle', 'Packaged Foods & Snacks', 'per piece', 85],
  ['Hakka Noodles Strands', 'Packaged Foods & Snacks', 'per packet', 40],
  ['Honey (Pure)', 'Packaged Foods & Snacks', 'per piece', 195],
  ['Table Margarine Spread', 'Packaged Foods & Snacks', 'per packet', 60],
  // Household, Soap & Personal Care
  ['Detergent Powder (Top Load)', 'Household, Soap & Personal Care', 'per kg', 190],
  ['Dishwashing Bar Soap', 'Household, Soap & Personal Care', 'per piece', 15],
  ['Liquid Dishwash Gel', 'Household, Soap & Personal Care', 'per piece', 105],
  ['Toilet Cleaning Liquid', 'Household, Soap & Personal Care', 'per piece', 95],
  ['Floor Cleaner Disinfectant', 'Household, Soap & Personal Care', 'per piece', 115],
  ['Bathing Soap Bar (Neem/Aloe)', 'Household, Soap & Personal Care', 'per piece', 40],
  ['Herbal Anti-Dandruff Shampoo', 'Household, Soap & Personal Care', 'per piece', 160],
  ['Fluoride Toothpaste', 'Household, Soap & Personal Care', 'per packet', 110],
  ['Liquid Handwash Refill', 'Household, Soap & Personal Care', 'per packet', 99],
  ['Bath Tissue / Toilet Roll', 'Household, Soap & Personal Care', 'per piece', 45],
  ['Garbage Bags (Medium Size)', 'Household, Soap & Personal Care', 'per packet', 75],
  ['Nylon Scrub Pads', 'Household, Soap & Personal Care', 'per piece', 12],
  ['Mosquito Repellent Refill', 'Household, Soap & Personal Care', 'per piece', 85],
  ['Air Freshener Pocket', 'Household, Soap & Personal Care', 'per piece', 55],
  ['Stainless Steel Wool Scrub', 'Household, Soap & Personal Care', 'per piece', 20],
];

const categoryTags = {
  'Grains, Flours & Staples': ['grains', 'staples', 'atta', 'rice'],
  'Pulses & Dals': ['dal', 'pulses', 'protein'],
  'Cooking Oils & Ghee': ['oil', 'ghee', 'cooking'],
  'Spices, Condiments & Sugar': ['masala', 'spices', 'sugar'],
  'Dairy, Bakery & Beverages': ['dairy', 'milk', 'bakery', 'beverages'],
  'Packaged Foods & Snacks': ['snacks', 'packaged', 'namkeen'],
  'Household, Soap & Personal Care': ['household', 'cleaning', 'personal care'],
};

function buildDescription(name, category) {
  return `Quality ${name} from Chamunda Consumer Shopee. Fresh stock in ${category} section.`;
}

export const productsData = rawProducts.map(([name, category, unit, price], index) => {
  const inStock = index % 17 !== 0;
  const quantityAvailable = inStock ? 15 + (index % 85) : 0;

  return {
    name,
    category,
    unit,
    price,
    description: buildDescription(name, category),
    inStock,
    quantityAvailable,
    featured: featuredNames.has(name),
    image: '',
    tags: categoryTags[category] || [],
  };
});

export default productsData;
