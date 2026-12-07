/**
 * BODYVERSE - Smart Nutrition Database & Automatic Nutrient Estimator
 * Includes common Indian & everyday foods, intuitive portion sizes,
 * cooking method adjustments, extra ingredients, and automatic macro/balance analysis.
 * Users only enter what they ate — calories, protein, carbs, fats, and balance are auto-calculated.
 */

window.BodyverseNutrition = (function () {
  const MEAL_TYPES = [
    { id: 'breakfast', label: 'Breakfast', hint: 'Morning meal' },
    { id: 'lunch', label: 'Lunch', hint: 'Midday meal' },
    { id: 'snacks', label: 'Snacks', hint: 'Tea-time or light bites' },
    { id: 'dinner', label: 'Dinner', hint: 'Evening meal' }
  ];

  const COOKING_METHODS = [
    { id: 'standard', label: 'Regular / Home-style', calMult: 1.0, fatAdd: 0, note: 'Standard preparation' },
    { id: 'steamed', label: 'Steamed or Boiled', calMult: 0.94, fatAdd: -1, note: 'Light, minimal oil' },
    { id: 'grilled', label: 'Grilled, Baked or Roasted', calMult: 1.0, fatAdd: 0.5, note: 'Low added oil' },
    { id: 'sauteed', label: 'Stir-fried / Light Tadka', calMult: 1.12, fatAdd: 3.5, note: 'Adds ~1 tsp cooking oil' },
    { id: 'creamy', label: 'Rich Gravy (Butter / Cream / Ghee)', calMult: 1.28, fatAdd: 7.5, note: 'Richer dairy or ghee base' },
    { id: 'deep_fried', label: 'Deep-fried', calMult: 1.38, fatAdd: 10, note: 'Higher oil absorption' }
  ];

  const EXTRA_INGREDIENTS = [
    { id: 'ghee', label: 'Ghee / Butter (1 tsp)', calories: 45, protein: 0, carbs: 0, fats: 5.0, fiber: 0 },
    { id: 'oil', label: 'Extra Oil (1 tsp)', calories: 40, protein: 0, carbs: 0, fats: 4.5, fiber: 0 },
    { id: 'chutney', label: 'Coconut Chutney (2 tbsp)', calories: 65, protein: 1.2, carbs: 3.5, fats: 5.2, fiber: 1.5 },
    { id: 'cheese', label: 'Cheese (1 slice / 20g)', calories: 65, protein: 4.0, carbs: 0.5, fats: 5.2, fiber: 0 },
    { id: 'nuts_addon', label: 'Sprinkled Nuts / Seeds', calories: 55, protein: 2.0, carbs: 1.8, fats: 4.5, fiber: 0.8 },
    { id: 'veggies_addon', label: 'Extra Veggies / Salad', calories: 25, protein: 1.0, carbs: 5.0, fats: 0.2, fiber: 2.0 },
    { id: 'sugar', label: 'Sugar / Jaggery (1 tsp)', calories: 20, protein: 0, carbs: 5.0, fats: 0, fiber: 0 }
  ];

  const PORTION_SIZES = [
    { id: 'small', label: 'Small (0.75x)', mult: 0.75 },
    { id: 'regular', label: 'Regular (1x)', mult: 1.0 },
    { id: 'large', label: 'Large (1.5x)', mult: 1.5 }
  ];

  /**
   * Nutritional values per 1 standard serving (1x regular unit)
   * Categories: grain, protein, pulse, vegetable, fruit, dairy, drink, snack, mixed
   */
  const FOODS = [
    // South Indian & Breakfast Staples
    { id: 'idli', name: 'Idli', unit: 'piece', defaultQty: 2, category: 'grain', quality: 'whole', calories: 58, protein: 2.0, carbs: 12.0, fats: 0.4, fiber: 0.8, tags: ['south indian', 'steamed', 'breakfast'] },
    { id: 'dosa_plain', name: 'Plain Dosa', unit: 'piece', defaultQty: 1, category: 'grain', quality: 'whole', calories: 135, protein: 3.5, carbs: 24.0, fats: 2.8, fiber: 1.2, tags: ['south indian', 'breakfast'] },
    { id: 'dosa_masala', name: 'Masala Dosa', unit: 'piece', defaultQty: 1, category: 'mixed', quality: 'moderate', calories: 250, protein: 5.2, carbs: 38.0, fats: 8.5, fiber: 2.8, tags: ['south indian', 'potato', 'breakfast'] },
    { id: 'uttapam', name: 'Vegetable Uttapam', unit: 'piece', defaultQty: 1, category: 'mixed', quality: 'whole', calories: 185, protein: 4.8, carbs: 31.0, fats: 4.2, fiber: 2.5, tags: ['south indian', 'breakfast'] },
    { id: 'upma', name: 'Rava / Suji Upma', unit: 'bowl', defaultQty: 1, category: 'grain', quality: 'moderate', calories: 195, protein: 4.5, carbs: 32.0, fats: 5.2, fiber: 2.2, tags: ['south indian', 'breakfast', 'semolina'] },
    { id: 'poha', name: 'Vegetable Poha', unit: 'bowl', defaultQty: 1, category: 'grain', quality: 'whole', calories: 210, protein: 4.5, carbs: 36.0, fats: 5.0, fiber: 2.8, tags: ['breakfast', 'flattened rice'] },
    { id: 'besan_chilla', name: 'Besan Chilla (Gram Flour)', unit: 'piece', defaultQty: 2, category: 'protein', quality: 'whole', calories: 115, protein: 5.8, carbs: 14.0, fats: 3.5, fiber: 2.6, tags: ['protein', 'breakfast', 'pancake'] },
    { id: 'moong_chilla', name: 'Moong Dal Chilla', unit: 'piece', defaultQty: 2, category: 'protein', quality: 'whole', calories: 110, protein: 6.5, carbs: 13.5, fats: 2.8, fiber: 2.4, tags: ['protein', 'breakfast', 'lentil'] },

    // Breads & Rice
    { id: 'chapati', name: 'Chapati / Roti (Whole Wheat)', unit: 'piece', defaultQty: 2, category: 'grain', quality: 'whole', calories: 90, protein: 3.0, carbs: 18.0, fats: 0.8, fiber: 2.5, tags: ['roti', 'phulka', 'wheat', 'bread'] },
    { id: 'paratha_plain', name: 'Plain Paratha', unit: 'piece', defaultQty: 1, category: 'grain', quality: 'moderate', calories: 180, protein: 4.0, carbs: 26.0, fats: 6.5, fiber: 2.5, tags: ['bread', 'wheat'] },
    { id: 'paratha_aloo', name: 'Aloo Paratha', unit: 'piece', defaultQty: 1, category: 'mixed', quality: 'moderate', calories: 240, protein: 5.0, carbs: 35.0, fats: 8.5, fiber: 3.2, tags: ['stuffed', 'breakfast', 'potato'] },
    { id: 'rice_white', name: 'Steamed White Rice', unit: 'bowl', defaultQty: 1, category: 'grain', quality: 'moderate', calories: 205, protein: 4.2, carbs: 44.0, fats: 0.5, fiber: 0.8, tags: ['chawal', 'rice', 'lunch', 'dinner'] },
    { id: 'rice_brown', name: 'Brown Rice', unit: 'bowl', defaultQty: 1, category: 'grain', quality: 'whole', calories: 215, protein: 5.0, carbs: 44.0, fats: 1.8, fiber: 3.5, tags: ['chawal', 'whole grain'] },
    { id: 'khichdi', name: 'Moong Dal Khichdi', unit: 'bowl', defaultQty: 1, category: 'mixed', quality: 'whole', calories: 235, protein: 8.5, carbs: 39.0, fats: 4.5, fiber: 4.0, tags: ['comfort food', 'dal rice'] },
    { id: 'pulao', name: 'Vegetable Pulao', unit: 'bowl', defaultQty: 1, category: 'mixed', quality: 'moderate', calories: 270, protein: 5.8, carbs: 45.0, fats: 7.2, fiber: 3.0, tags: ['rice', 'veg'] },
    { id: 'biryani_chicken', name: 'Chicken Biryani', unit: 'plate', defaultQty: 1, category: 'mixed', quality: 'moderate', calories: 440, protein: 22.0, carbs: 50.0, fats: 16.0, fiber: 2.5, tags: ['rice', 'chicken'] },
    { id: 'oats', name: 'Cooked Oats / Oatmeal', unit: 'bowl', defaultQty: 1, category: 'grain', quality: 'whole', calories: 165, protein: 5.8, carbs: 28.0, fats: 3.0, fiber: 4.2, tags: ['breakfast', 'porridge'] },
    { id: 'bread_toast', name: 'Whole Wheat Bread Toast', unit: 'slice', defaultQty: 2, category: 'grain', quality: 'whole', calories: 75, protein: 2.8, carbs: 14.0, fats: 1.0, fiber: 2.0, tags: ['bread', 'breakfast'] },

    // Dals, Curries & Pulses
    { id: 'dal_tadka', name: 'Dal (Toor / Moong / Masoor)', unit: 'bowl', defaultQty: 1, category: 'pulse', quality: 'whole', calories: 155, protein: 8.5, carbs: 21.0, fats: 3.8, fiber: 4.8, tags: ['lentils', 'protein', 'lunch', 'dinner'] },
    { id: 'dal_makhani', name: 'Dal Makhani', unit: 'bowl', defaultQty: 1, category: 'pulse', quality: 'moderate', calories: 260, protein: 9.5, carbs: 25.0, fats: 13.0, fiber: 5.0, tags: ['lentils', 'rich'] },
    { id: 'sambar', name: 'Sambar', unit: 'bowl', defaultQty: 1, category: 'pulse', quality: 'whole', calories: 120, protein: 5.5, carbs: 18.0, fats: 2.5, fiber: 4.5, tags: ['south indian', 'dal', 'veggies'] },
    { id: 'rasam', name: 'Rasam', unit: 'bowl', defaultQty: 1, category: 'vegetable', quality: 'whole', calories: 55, protein: 1.5, carbs: 9.0, fats: 1.2, fiber: 1.5, tags: ['south indian', 'soup'] },
    { id: 'rajma', name: 'Rajma Curry (Kidney Beans)', unit: 'bowl', defaultQty: 1, category: 'pulse', quality: 'whole', calories: 210, protein: 10.5, carbs: 30.0, fats: 4.8, fiber: 7.5, tags: ['beans', 'protein'] },
    { id: 'chole', name: 'Chole / Chana Masala', unit: 'bowl', defaultQty: 1, category: 'pulse', quality: 'whole', calories: 225, protein: 10.0, carbs: 32.0, fats: 5.8, fiber: 7.0, tags: ['chickpeas', 'protein'] },
    { id: 'sprouts', name: 'Moong Sprouts Salad', unit: 'bowl', defaultQty: 1, category: 'pulse', quality: 'whole', calories: 110, protein: 8.0, carbs: 17.0, fats: 0.8, fiber: 5.0, tags: ['sprouts', 'salad', 'protein'] },

    // Vegetables & Sabzi
    { id: 'mixed_veg', name: 'Mixed Vegetable Sabzi', unit: 'bowl', defaultQty: 1, category: 'vegetable', quality: 'whole', calories: 135, protein: 3.5, carbs: 16.0, fats: 6.0, fiber: 4.5, tags: ['veg', 'curry', 'subzi'] },
    { id: 'palak_paneer', name: 'Palak Paneer', unit: 'bowl', defaultQty: 1, category: 'protein', quality: 'whole', calories: 265, protein: 14.0, carbs: 10.0, fats: 19.0, fiber: 3.8, tags: ['spinach', 'paneer', 'protein'] },
    { id: 'bhindi', name: 'Bhindi Fry / Okra Sabzi', unit: 'bowl', defaultQty: 1, category: 'vegetable', quality: 'whole', calories: 120, protein: 2.8, carbs: 13.0, fats: 6.2, fiber: 4.2, tags: ['okra', 'veg'] },
    { id: 'aloo_gobi', name: 'Aloo Gobi (Potato Cauliflower)', unit: 'bowl', defaultQty: 1, category: 'vegetable', quality: 'whole', calories: 155, protein: 3.5, carbs: 21.0, fats: 6.5, fiber: 3.8, tags: ['veg', 'sabzi'] },
    { id: 'green_salad', name: 'Fresh Salad (Cucumber, Tomato, Carrot)', unit: 'bowl', defaultQty: 1, category: 'vegetable', quality: 'whole', calories: 45, protein: 1.5, carbs: 9.0, fats: 0.3, fiber: 3.2, tags: ['raw', 'fiber', 'salad'] },
    { id: 'stir_fry_veg', name: 'Sautéed Greens / Broccoli / Beans', unit: 'bowl', defaultQty: 1, category: 'vegetable', quality: 'whole', calories: 95, protein: 4.0, carbs: 11.0, fats: 3.8, fiber: 4.5, tags: ['greens', 'fiber'] },

    // Proteins: Eggs, Paneer, Chicken, Fish, Tofu
    { id: 'egg_boiled', name: 'Boiled Egg', unit: 'piece', defaultQty: 2, category: 'protein', quality: 'whole', calories: 78, protein: 6.3, carbs: 0.6, fats: 5.3, fiber: 0, tags: ['anda', 'eggs', 'protein'] },
    { id: 'egg_omelette', name: 'Egg Omelette / Bhurji (2 eggs)', unit: 'serving', defaultQty: 1, category: 'protein', quality: 'whole', calories: 190, protein: 13.0, carbs: 2.0, fats: 14.0, fiber: 0.4, tags: ['anda', 'eggs', 'breakfast'] },
    { id: 'paneer_grilled', name: 'Paneer (Grilled / Raw Cubes, 100g)', unit: 'serving', defaultQty: 1, category: 'protein', quality: 'whole', calories: 265, protein: 18.0, carbs: 3.5, fats: 20.0, fiber: 0, tags: ['cottage cheese', 'vegetarian protein'] },
    { id: 'paneer_bhurji', name: 'Paneer Bhurji / Curry', unit: 'bowl', defaultQty: 1, category: 'protein', quality: 'whole', calories: 280, protein: 15.0, carbs: 8.0, fats: 21.0, fiber: 1.5, tags: ['paneer', 'protein'] },
    { id: 'tofu', name: 'Tofu Stir-fry (100g)', unit: 'serving', defaultQty: 1, category: 'protein', quality: 'whole', calories: 130, protein: 12.0, carbs: 4.0, fats: 7.0, fiber: 1.2, tags: ['vegan', 'protein'] },
    { id: 'chicken_grilled', name: 'Grilled / Roasted Chicken Breast (120g)', unit: 'serving', defaultQty: 1, category: 'protein', quality: 'whole', calories: 195, protein: 32.0, carbs: 0, fats: 6.5, fiber: 0, tags: ['lean protein', 'meat'] },
    { id: 'chicken_curry', name: 'Home-style Chicken Curry', unit: 'bowl', defaultQty: 1, category: 'protein', quality: 'whole', calories: 270, protein: 24.0, carbs: 7.5, fats: 15.5, fiber: 1.5, tags: ['chicken', 'protein'] },
    { id: 'fish_grilled', name: 'Grilled / Pan-Seared Fish (120g)', unit: 'serving', defaultQty: 1, category: 'protein', quality: 'whole', calories: 185, protein: 26.0, carbs: 0.5, fats: 8.2, fiber: 0, tags: ['omega 3', 'seafood', 'protein'] },
    { id: 'fish_curry', name: 'Fish Curry', unit: 'bowl', defaultQty: 1, category: 'protein', quality: 'whole', calories: 245, protein: 22.0, carbs: 6.5, fats: 14.0, fiber: 1.2, tags: ['fish', 'protein'] },

    // Dairy & Drinks
    { id: 'curd', name: 'Curd / Plain Dahi', unit: 'bowl', defaultQty: 1, category: 'dairy', quality: 'whole', calories: 105, protein: 5.5, carbs: 7.5, fats: 5.8, fiber: 0, tags: ['yogurt', 'dahi', 'probiotic'] },
    { id: 'raita', name: 'Vegetable Raita', unit: 'bowl', defaultQty: 1, category: 'dairy', quality: 'whole', calories: 95, protein: 4.5, carbs: 7.5, fats: 4.8, fiber: 1.0, tags: ['curd', 'yogurt'] },
    { id: 'buttermilk', name: 'Buttermilk / Chaas', unit: 'glass', defaultQty: 1, category: 'dairy', quality: 'whole', calories: 48, protein: 2.5, carbs: 4.5, fats: 2.0, fiber: 0, tags: ['chaas', 'lassi', 'drink'] },
    { id: 'milk', name: 'Milk (Warm / Plain)', unit: 'glass', defaultQty: 1, category: 'dairy', quality: 'whole', calories: 135, protein: 7.5, carbs: 11.0, fats: 6.5, fiber: 0, tags: ['dairy', 'calcium'] },
    { id: 'tea_chai', name: 'Milk Tea / Masala Chai', unit: 'cup', defaultQty: 1, category: 'drink', quality: 'moderate', calories: 75, protein: 2.0, carbs: 10.5, fats: 2.5, fiber: 0, tags: ['chai', 'tea'] },
    { id: 'coffee_milk', name: 'Milk Coffee', unit: 'cup', defaultQty: 1, category: 'drink', quality: 'moderate', calories: 85, protein: 2.5, carbs: 11.0, fats: 3.0, fiber: 0, tags: ['coffee'] },
    { id: 'coconut_water', name: 'Fresh Coconut Water', unit: 'glass', defaultQty: 1, category: 'drink', quality: 'whole', calories: 46, protein: 1.5, carbs: 9.0, fats: 0.4, fiber: 2.0, tags: ['electrolytes', 'hydration'] },

    // Fruits & Nuts
    { id: 'banana', name: 'Banana', unit: 'piece', defaultQty: 1, category: 'fruit', quality: 'whole', calories: 105, protein: 1.3, carbs: 27.0, fats: 0.4, fiber: 3.1, tags: ['fruit', 'potassium', 'snack'] },
    { id: 'apple', name: 'Apple', unit: 'piece', defaultQty: 1, category: 'fruit', quality: 'whole', calories: 95, protein: 0.5, carbs: 25.0, fats: 0.3, fiber: 4.4, tags: ['fruit', 'snack'] },
    { id: 'papaya', name: 'Papaya / Seasonal Fruit Bowl', unit: 'bowl', defaultQty: 1, category: 'fruit', quality: 'whole', calories: 75, protein: 1.0, carbs: 18.5, fats: 0.3, fiber: 3.2, tags: ['fruit', 'fiber'] },
    { id: 'orange', name: 'Orange / Mosambi', unit: 'piece', defaultQty: 1, category: 'fruit', quality: 'whole', calories: 62, protein: 1.2, carbs: 15.4, fats: 0.2, fiber: 3.1, tags: ['citrus', 'fruit'] },
    { id: 'almonds', name: 'Almonds / Mixed Nuts', unit: 'handful', defaultQty: 1, category: 'protein', quality: 'whole', calories: 165, protein: 6.0, carbs: 5.5, fats: 14.0, fiber: 3.2, tags: ['nuts', 'badam', 'walnuts', 'healthy fats'] },
    { id: 'peanuts', name: 'Roasted Peanuts / Chana', unit: 'handful', defaultQty: 1, category: 'protein', quality: 'whole', calories: 155, protein: 7.0, carbs: 5.5, fats: 12.5, fiber: 2.5, tags: ['nuts', 'snack', 'protein'] },
    { id: 'peanut_butter', name: 'Peanut Butter', unit: 'tbsp', defaultQty: 1, category: 'protein', quality: 'whole', calories: 95, protein: 4.0, carbs: 3.2, fats: 8.0, fiber: 1.0, tags: ['spread', 'protein'] },

    // Everyday Snacks, Fast Food & Sweets (to accurately reflect unbalanced/fried choices too)
    { id: 'samosa', name: 'Samosa / Kachori', unit: 'piece', defaultQty: 1, category: 'snack', quality: 'processed', calories: 255, protein: 4.5, carbs: 30.0, fats: 13.0, fiber: 2.0, tags: ['fried', 'snack', 'street food'] },
    { id: 'pakora', name: 'Pakora / Bhajji', unit: 'plate', defaultQty: 1, category: 'snack', quality: 'processed', calories: 270, protein: 5.0, carbs: 26.0, fats: 16.0, fiber: 2.2, tags: ['fried', 'snack'] },
    { id: 'biscuits', name: 'Biscuits / Cookies', unit: 'piece', defaultQty: 3, category: 'snack', quality: 'processed', calories: 45, protein: 0.6, carbs: 6.5, fats: 1.8, fiber: 0.2, tags: ['tea time', 'sweet'] },
    { id: 'chips', name: 'Packaged Chips / Namkeen', unit: 'pack', defaultQty: 1, category: 'snack', quality: 'processed', calories: 185, protein: 2.2, carbs: 19.0, fats: 11.0, fiber: 1.2, tags: ['snack', 'fried'] },
    { id: 'sandwich_veg', name: 'Veg Sandwich', unit: 'piece', defaultQty: 1, category: 'mixed', quality: 'moderate', calories: 220, protein: 6.5, carbs: 32.0, fats: 7.0, fiber: 3.5, tags: ['bread', 'snack'] },
    { id: 'paneer_roll', name: 'Paneer Kathi Roll / Wrap', unit: 'piece', defaultQty: 1, category: 'mixed', quality: 'moderate', calories: 340, protein: 14.0, carbs: 36.0, fats: 15.0, fiber: 3.0, tags: ['wrap', 'lunch'] },
    { id: 'pizza_slice', name: 'Pizza Slice', unit: 'slice', defaultQty: 2, category: 'snack', quality: 'processed', calories: 270, protein: 10.5, carbs: 33.0, fats: 10.5, fiber: 2.0, tags: ['fast food'] },
    { id: 'burger', name: 'Burger', unit: 'piece', defaultQty: 1, category: 'snack', quality: 'processed', calories: 380, protein: 14.0, carbs: 40.0, fats: 18.0, fiber: 2.2, tags: ['fast food'] },
    { id: 'maggi', name: 'Instant Noodles', unit: 'bowl', defaultQty: 1, category: 'snack', quality: 'processed', calories: 310, protein: 6.5, carbs: 44.0, fats: 12.0, fiber: 2.0, tags: ['noodles', 'snack'] },
    { id: 'sweet_dessert', name: 'Indian Sweet / Chocolate / Ice Cream', unit: 'serving', defaultQty: 1, category: 'snack', quality: 'processed', calories: 210, protein: 3.0, carbs: 29.0, fats: 9.0, fiber: 0.5, tags: ['dessert', 'sugar'] }
  ];

  // Fallback category defaults for custom user-entered foods not in the built-in list
  const CUSTOM_CATEGORY_DEFAULTS = {
    grain: { label: 'Rice, Roti, Bread or Grain', unit: 'serving', calories: 170, protein: 4.5, carbs: 32, fats: 2.5, fiber: 2.2, quality: 'moderate' },
    protein: { label: 'Dal, Eggs, Paneer, Meat or Fish', unit: 'serving', calories: 190, protein: 15.0, carbs: 8, fats: 10.0, fiber: 2.0, quality: 'whole' },
    vegetable: { label: 'Vegetables or Salad', unit: 'bowl', calories: 95, protein: 3.0, carbs: 12, fats: 3.5, fiber: 4.0, quality: 'whole' },
    fruit: { label: 'Fruit', unit: 'serving', calories: 85, protein: 1.0, carbs: 21, fats: 0.3, fiber: 3.2, quality: 'whole' },
    dairy: { label: 'Milk, Curd or Dairy', unit: 'serving', calories: 115, protein: 6.0, carbs: 9, fats: 5.5, fiber: 0, quality: 'whole' },
    snack: { label: 'Fried Snack, Fast Food or Sweet', unit: 'serving', calories: 240, protein: 4.5, carbs: 28, fats: 12.0, fiber: 1.5, quality: 'processed' }
  };

  // Helpful 1-click everyday meal presets for fast entry
  const QUICK_MEAL_COMBOS = [
    {
      label: 'Idli & Sambar',
      mealType: 'breakfast',
      items: [
        { foodId: 'idli', quantity: 3, portionSize: 'regular', cookingMethod: 'steamed', extras: ['chutney'] },
        { foodId: 'sambar', quantity: 1, portionSize: 'regular', cookingMethod: 'standard', extras: [] }
      ]
    },
    {
      label: 'Poha + Boiled Egg',
      mealType: 'breakfast',
      items: [
        { foodId: 'poha', quantity: 1, portionSize: 'regular', cookingMethod: 'standard', extras: ['nuts_addon'] },
        { foodId: 'egg_boiled', quantity: 2, portionSize: 'regular', cookingMethod: 'steamed', extras: [] }
      ]
    },
    {
      label: '2 Chapatis, Dal, Sabzi & Curd',
      mealType: 'lunch',
      items: [
        { foodId: 'chapati', quantity: 2, portionSize: 'regular', cookingMethod: 'standard', extras: ['ghee'] },
        { foodId: 'dal_tadka', quantity: 1, portionSize: 'regular', cookingMethod: 'standard', extras: [] },
        { foodId: 'mixed_veg', quantity: 1, portionSize: 'regular', cookingMethod: 'sauteed', extras: [] },
        { foodId: 'curd', quantity: 1, portionSize: 'regular', cookingMethod: 'standard', extras: [] }
      ]
    },
    {
      label: 'Rice, Sambar & Chicken / Paneer',
      mealType: 'lunch',
      items: [
        { foodId: 'rice_white', quantity: 1, portionSize: 'regular', cookingMethod: 'steamed', extras: [] },
        { foodId: 'sambar', quantity: 1, portionSize: 'regular', cookingMethod: 'standard', extras: [] },
        { foodId: 'chicken_curry', quantity: 1, portionSize: 'regular', cookingMethod: 'standard', extras: [] }
      ]
    },
    {
      label: 'Fruit + Nuts + Chai',
      mealType: 'snacks',
      items: [
        { foodId: 'banana', quantity: 1, portionSize: 'regular', cookingMethod: 'standard', extras: [] },
        { foodId: 'almonds', quantity: 1, portionSize: 'regular', cookingMethod: 'standard', extras: [] },
        { foodId: 'tea_chai', quantity: 1, portionSize: 'regular', cookingMethod: 'standard', extras: [] }
      ]
    },
    {
      label: 'Light Khichdi & Salad',
      mealType: 'dinner',
      items: [
        { foodId: 'khichdi', quantity: 1, portionSize: 'regular', cookingMethod: 'standard', extras: ['ghee'] },
        { foodId: 'green_salad', quantity: 1, portionSize: 'regular', cookingMethod: 'standard', extras: [] },
        { foodId: 'curd', quantity: 1, portionSize: 'small', cookingMethod: 'standard', extras: [] }
      ]
    }
  ];

  const SYNONYM_MAP = {
    roti: 'chapati',
    phulka: 'chapati',
    chawal: 'rice_white',
    rice: 'rice_white',
    dahi: 'curd',
    yogurt: 'curd',
    anda: 'egg_boiled',
    egg: 'egg_boiled',
    eggs: 'egg_boiled',
    chai: 'tea_chai',
    tea: 'tea_chai',
    coffee: 'coffee_milk',
    dal: 'dal_tadka',
    lentil: 'dal_tadka',
    sabzi: 'mixed_veg',
    vegetables: 'mixed_veg',
    veggies: 'mixed_veg',
    salad: 'green_salad',
    chicken: 'chicken_curry',
    fish: 'fish_grilled',
    paneer: 'paneer_grilled',
    nuts: 'almonds',
    badam: 'almonds',
    chaas: 'buttermilk',
    dosa: 'dosa_plain',
    paratha: 'paratha_plain',
    fruit: 'papaya',
    fruits: 'papaya'
  };

  function getFoodById(foodId) {
    return FOODS.find((f) => f.id === foodId) || null;
  }

  function findBestFoodMatch(queryText) {
    if (!queryText) return null;
    const q = queryText.trim().toLowerCase();
    if (SYNONYM_MAP[q]) {
      return getFoodById(SYNONYM_MAP[q]);
    }
    const exact = FOODS.find((f) => f.name.toLowerCase() === q);
    if (exact) return exact;
    return (
      FOODS.find(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          (f.tags && f.tags.some((t) => t.toLowerCase().includes(q)))
      ) || null
    );
  }

  function searchFoods(queryText) {
    const q = (queryText || '').trim().toLowerCase();
    if (!q) return FOODS;
    const mappedId = SYNONYM_MAP[q];
    return FOODS.filter((f) => {
      if (mappedId && f.id === mappedId) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        (f.tags && f.tags.some((t) => t.toLowerCase().includes(q)))
      );
    });
  }

  /**
   * Estimates calories, protein, carbs, fats, and fiber for a single logged meal entry.
   */
  function estimateMealItemMacros(entry) {
    const baseFood = entry.foodId ? getFoodById(entry.foodId) : null;
    const customCat = CUSTOM_CATEGORY_DEFAULTS[entry.customCategory || 'grain'] || CUSTOM_CATEGORY_DEFAULTS.grain;
    const source = baseFood || {
      name: entry.foodName || 'Custom Food',
      unit: entry.unit || customCat.unit,
      category: entry.customCategory || 'grain',
      quality: customCat.quality,
      calories: customCat.calories,
      protein: customCat.protein,
      carbs: customCat.carbs,
      fats: customCat.fats,
      fiber: customCat.fiber
    };

    const qty = Math.max(0.25, Number(entry.quantity || 1));
    const portion = PORTION_SIZES.find((p) => p.id === entry.portionSize) || PORTION_SIZES[1];
    const method = COOKING_METHODS.find((m) => m.id === entry.cookingMethod) || COOKING_METHODS[0];
    const scale = qty * portion.mult;

    let calories = source.calories * scale * method.calMult;
    let protein = source.protein * scale;
    let carbs = source.carbs * scale;
    let fats = Math.max(0.2, source.fats * scale + method.fatAdd * Math.min(qty, 2));
    let fiber = (source.fiber || 0) * scale;

    const extrasList = Array.isArray(entry.extras) ? entry.extras : [];
    extrasList.forEach((extId) => {
      const ext = EXTRA_INGREDIENTS.find((e) => e.id === extId);
      if (ext) {
        calories += ext.calories;
        protein += ext.protein;
        carbs += ext.carbs;
        fats += ext.fats;
        fiber += ext.fiber;
      }
    });

    return {
      name: entry.foodName || source.name,
      unit: entry.unit || source.unit,
      category: source.category,
      quality: source.quality,
      calories: Math.round(calories),
      protein: Number(protein.toFixed(1)),
      carbs: Number(carbs.toFixed(1)),
      fats: Number(fats.toFixed(1)),
      fiber: Number(fiber.toFixed(1))
    };
  }

  /**
   * Computes personalized daily nutrition targets (simple, reasonable fitness estimates).
   */
  function getDailyNutritionTargets(profile) {
    const weight = Number(profile?.weightKg) || 70;
    const height = Number(profile?.heightCm) || 170;
    const age = Number(profile?.age) || 25;
    const activityMultMap = {
      Sedentary: 1.3,
      'Lightly Active': 1.45,
      'Moderately Active': 1.58,
      'Very Active': 1.72,
      Athlete: 1.88
    };
    const actMult = activityMultMap[profile?.activityLevel] || 1.5;

    // Mifflin-St Jeor neutral baseline
    const genderAdj = profile?.gender === 'Male' ? 5 : profile?.gender === 'Female' ? -161 : -78;
    const bmr = 10 * weight + 6.25 * height - 5 * age + genderAdj;
    let targetCalories = Math.round(bmr * actMult);

    if (profile?.fitnessGoal === 'Balanced Weight & Mobility') {
      targetCalories = Math.max(1500, targetCalories - 200);
    } else if (profile?.fitnessGoal === 'Strength & Muscle Support') {
      targetCalories += 120;
    }
    targetCalories = Math.max(1450, Math.min(3400, targetCalories));

    const proteinFactor = profile?.fitnessGoal === 'Strength & Muscle Support' ? 1.3 : 1.05;
    const targetProtein = Math.max(50, Math.round(weight * proteinFactor));
    const targetFats = Math.round((targetCalories * 0.27) / 9);
    const targetCarbs = Math.max(120, Math.round((targetCalories - targetProtein * 4 - targetFats * 9) / 4));
    const targetFiber = 25;

    return {
      calories: targetCalories,
      protein: targetProtein,
      carbs: targetCarbs,
      fats: targetFats,
      fiber: targetFiber
    };
  }

  /**
   * Automatically summarizes all meals logged for a day and derives
   * calories, macros, food quality, dietary balance, and friendly guidance.
   */
  function summarizeDailyMeals(meals, profile, legacyNutrition) {
    const mealList = Array.isArray(meals) ? meals : [];
    const targets = getDailyNutritionTargets(profile);

    if (mealList.length === 0) {
      // Graceful fallback for any legacy log without itemised meals
      if (legacyNutrition && (legacyNutrition.calories || legacyNutrition.proteinGrams)) {
        const cals = Number(legacyNutrition.calories || 1800);
        const prot = Number(legacyNutrition.proteinGrams || 65);
        const carbs = Number(legacyNutrition.carbsGrams || Math.round((cals * 0.52) / 4));
        const fats = Number(legacyNutrition.fatsGrams || Math.round((cals * 0.28) / 9));
        return {
          totalCalories: cals,
          totalProtein: prot,
          totalCarbs: carbs,
          totalFats: fats,
          totalFiber: Number(legacyNutrition.fiberGrams || 18),
          mealSlotCount: legacyNutrition.mealsCount || 3,
          itemCount: 0,
          byMealType: { breakfast: [], lunch: [], snacks: [], dinner: [] },
          mealTotals: { breakfast: 0, lunch: 0, snacks: 0, dinner: 0 },
          foodQuality: legacyNutrition.foodQuality || 'Good',
          balanceStatus: legacyNutrition.balanceStatus || 'Moderately Balanced',
          summaryLabel: 'Log your meals to see automatic food breakdown',
          feedbackNotes: ['Add what you ate for breakfast, lunch, snacks, or dinner to see an automatic breakdown.'],
          targets,
          hasLoggedMeals: false
        };
      }
      return {
        totalCalories: 0,
        totalProtein: 0,
        totalCarbs: 0,
        totalFats: 0,
        totalFiber: 0,
        mealSlotCount: 0,
        itemCount: 0,
        byMealType: { breakfast: [], lunch: [], snacks: [], dinner: [] },
        mealTotals: { breakfast: 0, lunch: 0, snacks: 0, dinner: 0 },
        foodQuality: 'Fair',
        balanceStatus: 'Moderately Balanced',
        summaryLabel: 'No meals logged yet today',
        feedbackNotes: ['Start by picking what you ate for breakfast, lunch, snacks, or dinner.'],
        targets,
        hasLoggedMeals: false
      };
    }

    const byMealType = { breakfast: [], lunch: [], snacks: [], dinner: [] };
    const mealTotals = { breakfast: 0, lunch: 0, snacks: 0, dinner: 0 };

    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFats = 0;
    let totalFiber = 0;
    let wholeCalories = 0;
    let processedCalories = 0;
    let vegOrFruitCount = 0;

    mealList.forEach((entry) => {
      const m = estimateMealItemMacros(entry);
      const slot = byMealType[entry.mealType] ? entry.mealType : 'snacks';
      byMealType[slot].push({ ...entry, estimated: m });
      mealTotals[slot] += m.calories;

      totalCalories += m.calories;
      totalProtein += m.protein;
      totalCarbs += m.carbs;
      totalFats += m.fats;
      totalFiber += m.fiber;

      if (m.quality === 'whole') wholeCalories += m.calories;
      if (m.quality === 'processed') processedCalories += m.calories;
      if (m.category === 'vegetable' || m.category === 'fruit') vegOrFruitCount += 1;
    });

    totalCalories = Math.round(totalCalories);
    totalProtein = Math.round(totalProtein);
    totalCarbs = Math.round(totalCarbs);
    totalFats = Math.round(totalFats);
    totalFiber = Math.round(totalFiber);

    const mealSlotCount = Object.values(byMealType).filter((arr) => arr.length > 0).length;
    const wholeShare = totalCalories > 0 ? wholeCalories / totalCalories : 0;
    const processedShare = totalCalories > 0 ? processedCalories / totalCalories : 0;
    const proteinRatio = totalProtein / Math.max(40, targets.protein);
    const calRatio = totalCalories / Math.max(1200, targets.calories);

    // Automatically infer Food Quality & Dietary Balance (never asked from user!)
    let foodQuality = 'Good';
    if (wholeShare >= 0.72 && processedShare <= 0.12 && vegOrFruitCount >= 1) {
      foodQuality = 'Excellent';
    } else if (processedShare >= 0.42 || wholeShare < 0.35) {
      foodQuality = 'Poor';
    } else if (processedShare >= 0.22 || wholeShare < 0.55) {
      foodQuality = 'Fair';
    }

    let balanceStatus = 'Balanced';
    if (
      calRatio < 0.55 ||
      calRatio > 1.38 ||
      proteinRatio < 0.58 ||
      processedShare >= 0.38 ||
      mealSlotCount <= 1
    ) {
      balanceStatus = 'Unbalanced';
    } else if (
      calRatio < 0.78 ||
      calRatio > 1.18 ||
      proteinRatio < 0.8 ||
      vegOrFruitCount === 0
    ) {
      balanceStatus = 'Moderately Balanced';
    }

    // Friendly plain-English feedback notes
    const feedbackNotes = [];
    if (calRatio < 0.65) {
      feedbackNotes.push(`You have logged ${totalCalories} kcal so far, which is still light for a full day (around ${targets.calories} kcal is typical for your profile).`);
    } else if (calRatio > 1.25) {
      feedbackNotes.push(`Total intake is on the heavier side today (${totalCalories} kcal vs ~${targets.calories} kcal guideline).`);
    } else {
      feedbackNotes.push(`Your total energy (${totalCalories} kcal) fits comfortably within your daily range (~${targets.calories} kcal).`);
    }

    if (proteinRatio >= 0.85) {
      feedbackNotes.push(`Great protein coverage (${totalProtein} g) to support muscle repair and steady energy.`);
    } else {
      feedbackNotes.push(`Protein is a bit low (${totalProtein} g vs ~${targets.protein} g goal). Adding dal, eggs, curd, paneer, or fish helps.`);
    }

    if (vegOrFruitCount === 0) {
      feedbackNotes.push('Try adding a bowl of vegetables, salad, or a fresh fruit for extra fiber and vitamins.');
    } else if (processedShare >= 0.28) {
      feedbackNotes.push('Several fried or packaged items today — balancing your next meal with home-cooked whole foods will help digestion.');
    }

    let summaryLabel = 'Well-balanced day of eating';
    if (balanceStatus === 'Moderately Balanced') {
      summaryLabel = 'Mostly steady — a small boost could help';
    } else if (balanceStatus === 'Unbalanced') {
      summaryLabel = 'Needs a little more balance today';
    }

    return {
      totalCalories,
      totalProtein,
      totalCarbs,
      totalFats,
      totalFiber,
      mealSlotCount,
      itemCount: mealList.length,
      byMealType,
      mealTotals,
      foodQuality,
      balanceStatus,
      summaryLabel,
      feedbackNotes,
      targets,
      hasLoggedMeals: true
    };
  }

  return {
    MEAL_TYPES,
    COOKING_METHODS,
    EXTRA_INGREDIENTS,
    PORTION_SIZES,
    FOODS,
    CUSTOM_CATEGORY_DEFAULTS,
    QUICK_MEAL_COMBOS,
    getFoodById,
    findBestFoodMatch,
    searchFoods,
    estimateMealItemMacros,
    getDailyNutritionTargets,
    summarizeDailyMeals
  };
})();
