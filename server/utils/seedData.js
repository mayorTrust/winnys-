const Admin = require('../models/Admin');
const Category = require('../models/Category');
const Product = require('../models/Product');
const Inventory = require('../models/Inventory');
const MenuItem = require('../models/MenuItem');

/**
 * Editable sample catalogue for Winnys Mart & Winny's Meals.
 * All sample items are explicitly marked with `isSample: true` so management
 * can replace or update them via the Admin Dashboard before production launch.
 */

const MART_CATEGORIES = [
  { name: 'Groceries', slug: 'mart-groceries', division: 'mart', description: 'Everyday pantry staples, grains, cooking oils, and fresh produce.', sortOrder: 1 },
  { name: 'Beverages', slug: 'mart-beverages', division: 'mart', description: 'Refreshing fruit juices, bottled water, teas, and chilled drinks.', sortOrder: 2 },
  { name: 'Snacks', slug: 'mart-snacks', division: 'mart', description: 'Crispy chips, roasted nuts, biscuits, and light treats.', sortOrder: 3 },
  { name: 'Household Essentials', slug: 'mart-household-essentials', division: 'mart', description: 'Laundry care, dishwashing liquids, paper goods, and home essentials.', sortOrder: 4 },
  { name: 'Personal Care', slug: 'mart-personal-care', division: 'mart', description: 'Bath, body, skincare, and daily hygiene essentials.', sortOrder: 5 },
  { name: 'Frozen Foods', slug: 'mart-frozen-foods', division: 'mart', description: 'Chilled and frozen poultry, seafood, and kitchen-ready proteins.', sortOrder: 6 },
];

const MEALS_CATEGORIES = [
  { name: 'African Cuisine', slug: 'meals-african-cuisine', division: 'meals', description: 'Authentic Nigerian rice dishes, rich local soups, and grilled proteins.', sortOrder: 1 },
  { name: 'Chinese Cuisine', slug: 'meals-chinese-cuisine', division: 'meals', description: 'Wok-tossed fried rice, stir-fried noodles, and glazed savory mains.', sortOrder: 2 },
  { name: 'Breakfast', slug: 'meals-breakfast', division: 'meals', description: 'Hearty morning plates, fluffy pancakes, eggs, and freshly brewed beverages.', sortOrder: 3 },
  { name: 'Snacks', slug: 'meals-snacks', division: 'meals', description: 'Quick savory bites and freshly fried small chops.', sortOrder: 4 },
  { name: 'Pastries', slug: 'meals-pastries', division: 'meals', description: 'Oven-fresh meat pies, flaky sausage rolls, and golden doughnuts.', sortOrder: 5 },
  { name: 'Drinks', slug: 'meals-drinks', division: 'meals', description: 'Chilled natural fruit blends, hibiscus zobo, and soft drinks.', sortOrder: 6 },
];

const SAMPLE_PRODUCTS = [
  {
    name: 'Long-Grain Parboiled Rice (5kg)',
    slug: 'long-grain-parboiled-rice-5kg',
    sku: 'WM-GRC-001',
    categoryName: 'Groceries',
    shortDescription: 'Clean, stone-free long-grain parboiled rice ideal for Jollof, fried, and white rice.',
    description: 'Editable sample product entry. Carefully selected long-grain parboiled rice packaged for clean cooking and fluffy separation. Update brand, weight, and official retail price via the Admin Dashboard.',
    price: 11500,
    unit: '5kg Bag',
    thumbnail: '/images/prod-rice.webp',
    images: ['/images/prod-rice.webp', '/images/mart-division.webp'],
    stock: 42,
    lowStockThreshold: 10,
    isFeatured: true,
    isSample: true,
    tags: ['rice', 'staple', 'grains', 'pantry'],
  },
  {
    name: 'Pure Refined Vegetable Cooking Oil (2L)',
    slug: 'pure-refined-vegetable-oil-2l',
    sku: 'WM-GRC-002',
    categoryName: 'Groceries',
    shortDescription: 'Light, cholesterol-free cooking oil suitable for everyday frying and stews.',
    description: 'Editable sample product entry. Clear golden vegetable cooking oil bottled for freshness and everyday kitchen use. Replace with official stocked brand and price in the Admin Dashboard.',
    price: 6800,
    unit: '2 Litre Bottle',
    thumbnail: '/images/prod-oil.webp',
    images: ['/images/prod-oil.webp'],
    stock: 30,
    lowStockThreshold: 8,
    isFeatured: true,
    isSample: true,
    tags: ['oil', 'cooking', 'pantry'],
  },
  {
    name: 'Fresh Produce Kitchen Basket',
    slug: 'fresh-produce-kitchen-basket',
    sku: 'WM-GRC-003',
    categoryName: 'Groceries',
    shortDescription: 'Ripe plum tomatoes, sweet bell peppers, red onions, and crisp leafy greens.',
    description: 'Editable sample product entry. A curated fresh produce pack ideal for weekly home cooking. Adjust bundle contents and pricing directly from the Admin Dashboard.',
    price: 5500,
    unit: 'Family Basket',
    thumbnail: '/images/prod-produce.webp',
    images: ['/images/prod-produce.webp'],
    stock: 18,
    lowStockThreshold: 6,
    isFeatured: true,
    isSample: true,
    tags: ['fresh', 'vegetables', 'tomatoes', 'produce'],
  },
  {
    name: 'Natural Citrus & Hibiscus Juice Pack',
    slug: 'natural-citrus-hibiscus-juice-pack',
    sku: 'WM-BEV-001',
    categoryName: 'Beverages',
    shortDescription: 'Assorted chilled orange, pineapple, and spiced hibiscus fruit drinks.',
    description: 'Editable sample product entry. Refreshing assortment of bottled fruit beverages suited for home entertaining and everyday refreshment. Replace with stocked beverage lines in Admin.',
    price: 4200,
    unit: 'Pack of 3 Bottles',
    thumbnail: '/images/prod-beverages.webp',
    images: ['/images/prod-beverages.webp'],
    stock: 36,
    lowStockThreshold: 10,
    isFeatured: true,
    isSample: true,
    tags: ['juice', 'drinks', 'beverages', 'chilled'],
  },
  {
    name: 'Table Water & Sparkling Refreshment Case',
    slug: 'table-water-sparkling-case',
    sku: 'WM-BEV-002',
    categoryName: 'Beverages',
    shortDescription: 'Clean bottled hydration pack for home, office, and family convenience.',
    description: 'Editable sample product entry. Convenient multi-pack of bottled drinking water and light beverages. Update brand and pack count in Admin.',
    price: 3200,
    unit: 'Pack of 12',
    thumbnail: '/images/prod-beverages.webp',
    images: ['/images/prod-beverages.webp'],
    stock: 50,
    lowStockThreshold: 12,
    isFeatured: false,
    isSample: true,
    tags: ['water', 'drinks', 'beverages'],
  },
  {
    name: 'Crispy Plantain Chips & Roasted Cashew Trio',
    slug: 'crispy-plantain-chips-cashew-trio',
    sku: 'WM-SNK-001',
    categoryName: 'Snacks',
    shortDescription: 'Lightly salted plantain chips paired with crunchy roasted cashews and biscuits.',
    description: 'Editable sample product entry. Everyday snacking assortment ideal for work, travel, and family movie nights. Replace with official snack inventory in Admin.',
    price: 3800,
    unit: 'Assorted Pack',
    thumbnail: '/images/prod-snacks.webp',
    images: ['/images/prod-snacks.webp'],
    stock: 25,
    lowStockThreshold: 8,
    isFeatured: true,
    isSample: true,
    tags: ['snacks', 'plantain', 'cashew', 'biscuits'],
  },
  {
    name: 'Butter Shortbread & Biscuit Selection',
    slug: 'butter-shortbread-biscuit-selection',
    sku: 'WM-SNK-002',
    categoryName: 'Snacks',
    shortDescription: 'Crisp baked tea-time biscuits sealed for lasting crunch.',
    description: 'Editable sample product entry. Classic pantry biscuits great with tea, coffee, or chilled drinks.',
    price: 2400,
    unit: '400g Pack',
    thumbnail: '/images/prod-snacks.webp',
    images: ['/images/prod-snacks.webp'],
    stock: 7,
    lowStockThreshold: 10,
    isFeatured: false,
    isSample: true,
    tags: ['biscuits', 'snacks', 'tea'],
  },
  {
    name: 'Home Care Laundry & Dishwashing Kit',
    slug: 'home-care-laundry-dishwashing-kit',
    sku: 'WM-HSH-001',
    categoryName: 'Household Essentials',
    shortDescription: 'Concentrated liquid laundry detergent, grease-cutting dish liquid, and kitchen towels.',
    description: 'Editable sample product entry. Essential home cleaning supplies curated for everyday household maintenance. Update exact SKUs and pricing via Admin.',
    price: 7500,
    unit: '3-Piece Kit',
    thumbnail: '/images/prod-household.webp',
    images: ['/images/prod-household.webp'],
    stock: 22,
    lowStockThreshold: 8,
    isFeatured: true,
    isSample: true,
    tags: ['detergent', 'household', 'cleaning'],
  },
  {
    name: 'Multi-Surface Home Cleaner & Tissue Pack',
    slug: 'multi-surface-cleaner-tissue-pack',
    sku: 'WM-HSH-002',
    categoryName: 'Household Essentials',
    shortDescription: 'Fresh-scent surface cleaner paired with soft absorbent household paper rolls.',
    description: 'Editable sample product entry. Practical household pack for kitchen and bathroom upkeep.',
    price: 4900,
    unit: 'Value Bundle',
    thumbnail: '/images/prod-household.webp',
    images: ['/images/prod-household.webp'],
    stock: 6,
    lowStockThreshold: 10,
    isFeatured: false,
    isSample: true,
    tags: ['cleaner', 'tissue', 'household'],
  },
  {
    name: 'Botanical Body Wash & Shea Care Set',
    slug: 'botanical-body-wash-shea-care-set',
    sku: 'WM-PRC-001',
    categoryName: 'Personal Care',
    shortDescription: 'Gentle moisturizing body wash paired with nourishing shea soap and bath sponge.',
    description: 'Editable sample product entry. Everyday bath and skincare essentials formulated for gentle cleansing and hydration. Update with stocked personal care items in Admin.',
    price: 6200,
    unit: 'Care Bundle',
    thumbnail: '/images/prod-personalcare.webp',
    images: ['/images/prod-personalcare.webp'],
    stock: 19,
    lowStockThreshold: 6,
    isFeatured: true,
    isSample: true,
    tags: ['soap', 'body wash', 'personal care', 'hygiene'],
  },
  {
    name: 'Freshly Frozen Chicken Cuts (2kg)',
    slug: 'freshly-frozen-chicken-cuts-2kg',
    sku: 'WM-FRZ-001',
    categoryName: 'Frozen Foods',
    shortDescription: 'Hygienically cleaned and cold-stored chicken laps and wings ready for cooking.',
    description: 'Editable sample product entry. Quality frozen poultry stored at proper temperature for freshness and convenient meal preparation. Adjust weight and daily pricing in Admin.',
    price: 9800,
    unit: '2kg Pack',
    thumbnail: '/images/prod-frozen.webp',
    images: ['/images/prod-frozen.webp'],
    stock: 15,
    lowStockThreshold: 8,
    isFeatured: true,
    isSample: true,
    tags: ['frozen', 'chicken', 'poultry', 'protein'],
  },
  {
    name: 'Cleaned Jumbo Prawns Pack (1kg)',
    slug: 'cleaned-jumbo-prawns-1kg',
    sku: 'WM-FRZ-002',
    categoryName: 'Frozen Foods',
    shortDescription: 'Flash-frozen seafood pack ideal for stir-fries, pasta, and traditional soups.',
    description: 'Editable sample product entry. Convenient frozen seafood kept cold from storage to checkout.',
    price: 14500,
    unit: '1kg Pack',
    thumbnail: '/images/prod-frozen.webp',
    images: ['/images/prod-frozen.webp'],
    stock: 5,
    lowStockThreshold: 8,
    isFeatured: false,
    isSample: true,
    tags: ['frozen', 'prawns', 'seafood'],
  },
];

const SAMPLE_MENU_ITEMS = [
  {
    name: 'Smoky Party Jollof Rice & Grilled Chicken',
    slug: 'smoky-party-jollof-grilled-chicken',
    categoryName: 'African Cuisine',
    description: 'Editable sample menu item. Richly spiced Nigerian Jollof rice served with tender char-grilled chicken, sweet fried plantain, and crisp coleslaw.',
    price: 6500,
    image: '/images/meals-division.webp',
    preparationTime: '20–25 mins',
    dietaryTags: ['Popular', 'Freshly Prepared'],
    isAvailable: true,
    isFeatured: true,
    isSample: true,
  },
  {
    name: 'Rich Egusi Soup & Pounded Yam',
    slug: 'rich-egusi-soup-pounded-yam',
    categoryName: 'African Cuisine',
    description: 'Editable sample menu item. Traditional melon-seed soup simmered with leafy greens and assorted meats, paired with smooth pounded yam.',
    price: 7500,
    image: '/images/food-african.webp',
    preparationTime: '25–30 mins',
    dietaryTags: ['Traditional', 'Hearty'],
    isAvailable: true,
    isFeatured: true,
    isSample: true,
  },
  {
    name: 'Efo Riro with Beef & Steamed White Rice',
    slug: 'efo-riro-beef-white-rice',
    categoryName: 'African Cuisine',
    description: 'Editable sample menu item. Savory spiced vegetable stew cooked with tender beef cuts, served alongside fluffy steamed rice or swallow.',
    price: 6800,
    image: '/images/food-african.webp',
    preparationTime: '20–25 mins',
    dietaryTags: ['Local Favourite'],
    isAvailable: true,
    isFeatured: false,
    isSample: true,
  },
  {
    name: 'Special Chinese Fried Rice & Glazed Chicken',
    slug: 'special-chinese-fried-rice-glazed-chicken',
    categoryName: 'Chinese Cuisine',
    description: 'Editable sample menu item. Wok-fried rice tossed with prawns, egg, spring onions, and crisp vegetables, paired with sweet-and-savory glazed chicken.',
    price: 8200,
    image: '/images/food-chinese.webp',
    preparationTime: '20–30 mins',
    dietaryTags: ['Wok-Fresh', 'Popular'],
    isAvailable: true,
    isFeatured: true,
    isSample: true,
  },
  {
    name: 'Stir-Fried Singapore Noodles with Shredded Beef',
    slug: 'stir-fried-singapore-noodles-beef',
    categoryName: 'Chinese Cuisine',
    description: 'Editable sample menu item. Aromatic wok-tossed noodles with crisp bell peppers, carrots, sesame notes, and tender marinated beef strips.',
    price: 7800,
    image: '/images/food-chinese.webp',
    preparationTime: '20–25 mins',
    dietaryTags: ['Chef Special'],
    isAvailable: true,
    isFeatured: true,
    isSample: true,
  },
  {
    name: 'WINNYS Classic Morning Breakfast Platter',
    slug: 'winnys-classic-morning-breakfast',
    categoryName: 'Breakfast',
    description: 'Editable sample menu item. Golden pancakes drizzled with honey, fluffy herb omelette, buttered toast, seasonal fruit bowl, and brewed coffee or tea.',
    price: 5800,
    image: '/images/food-breakfast.webp',
    preparationTime: '15–20 mins',
    dietaryTags: ['Morning Menu'],
    isAvailable: true,
    isFeatured: true,
    isSample: true,
  },
  {
    name: 'Yam & Egg Sauce Breakfast Plate',
    slug: 'yam-and-egg-sauce-breakfast',
    categoryName: 'Breakfast',
    description: 'Editable sample menu item. Soft boiled or crisp fried yam served with freshly sautéed tomato, pepper, and onion egg sauce.',
    price: 4500,
    image: '/images/food-breakfast.webp',
    preparationTime: '15–20 mins',
    dietaryTags: ['Nigerian Classic'],
    isAvailable: true,
    isFeatured: false,
    isSample: true,
  },
  {
    name: 'Freshly Baked Nigerian Meat Pie & Sausage Roll Duo',
    slug: 'meat-pie-sausage-roll-duo',
    categoryName: 'Pastries',
    description: 'Editable sample menu item. Warm, flaky pastry stuffed with seasoned minced beef and vegetables, paired with a golden oven-baked sausage roll.',
    price: 2500,
    image: '/images/food-pastries.webp',
    preparationTime: '10 mins',
    dietaryTags: ['Oven Fresh'],
    isAvailable: true,
    isFeatured: true,
    isSample: true,
  },
  {
    name: 'Small Chops & Puff-Puff Sharing Box',
    slug: 'small-chops-puff-puff-sharing-box',
    categoryName: 'Snacks',
    description: 'Editable sample menu item. Crispy spring rolls, savory samosas, soft golden puff-puff, and spiced grilled meat bites packed fresh to order.',
    price: 4800,
    image: '/images/food-pastries.webp',
    preparationTime: '15–20 mins',
    dietaryTags: ['Great for Sharing'],
    isAvailable: true,
    isFeatured: true,
    isSample: true,
  },
  {
    name: 'Chilled Spiced Zobo & Natural Fruit Blend',
    slug: 'chilled-spiced-zobo-fruit-blend',
    categoryName: 'Drinks',
    description: 'Editable sample menu item. House-chilled hibiscus infusion brewed with natural pineapple and gentle ginger spice, or freshly pressed citrus juice.',
    price: 1800,
    image: '/images/prod-beverages.webp',
    preparationTime: '5 mins',
    dietaryTags: ['Served Chilled'],
    isAvailable: true,
    isFeatured: false,
    isSample: true,
  },
];

async function ensureSeedData({ force = false } = {}) {
  // 1. Ensure default admin exists
  const adminEmail = (process.env.ADMIN_SEED_EMAIL || 'admin@winnys.ng').toLowerCase();
  const existingAdmin = await Admin.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await Admin.hashPassword(
      process.env.ADMIN_SEED_PASSWORD || 'ChangeMeNow!2026'
    );
    await Admin.create({
      fullName: process.env.ADMIN_SEED_NAME || 'WINNYS Administrator',
      email: adminEmail,
      passwordHash,
      role: 'superadmin',
      isActive: true,
    });
    console.log(`[SEED] Created initial admin account: ${adminEmail}`);
  }

  // 2. Seed categories if empty
  const catCount = await Category.countDocuments();
  if (catCount === 0 || force) {
    const allCats = [...MART_CATEGORIES, ...MEALS_CATEGORIES];
    for (const cat of allCats) {
      await Category.findOneAndUpdate({ slug: cat.slug }, { $setOnInsert: cat }, { upsert: true });
    }
    console.log('[SEED] Categories initialized');
  }

  const categoryMap = new Map();
  const allCategoryDocs = await Category.find().lean();
  for (const c of allCategoryDocs) {
    categoryMap.set(`${c.division}:${c.name.toLowerCase()}`, c._id);
  }

  // 3. Seed sample products if empty
  const prodCount = await Product.countDocuments();
  if (prodCount === 0 || force) {
    for (const p of SAMPLE_PRODUCTS) {
      const catId = categoryMap.get(`mart:${p.categoryName.toLowerCase()}`);
      const existing = await Product.findOne({ slug: p.slug });
      if (!existing) {
        const created = await Product.create({ ...p, category: catId });
        await Inventory.create({
          product: created._id,
          quantityOnHand: created.stock,
          reorderLevel: created.lowStockThreshold,
          lastRestockedAt: new Date(),
          history: [
            {
              change: created.stock,
              reason: 'initial_seed',
              note: 'Editable sample inventory entry',
              performedBy: 'system',
            },
          ],
        });
      }
    }
    console.log('[SEED] Sample Winnys Mart products initialized');
  }

  // 4. Seed sample menu items if empty
  const menuCount = await MenuItem.countDocuments();
  if (menuCount === 0 || force) {
    for (const m of SAMPLE_MENU_ITEMS) {
      const catId = categoryMap.get(`meals:${m.categoryName.toLowerCase()}`);
      await MenuItem.findOneAndUpdate(
        { slug: m.slug },
        { $setOnInsert: { ...m, category: catId } },
        { upsert: true }
      );
    }
    console.log('[SEED] Sample Winny\'s Meals menu items initialized');
  }
}

module.exports = { ensureSeedData };
