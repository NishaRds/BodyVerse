/**
 * BODYVERSE - Smart Nutrition Analysis Component
 * Users simply select their meal (Breakfast, Lunch, Snacks, Dinner), pick or type
 * common Indian & everyday foods, set portion size, and optionally choose cooking style.
 * Calories, Protein, Carbohydrates, Fats, and Meal Balance are estimated automatically.
 */

window.BodyverseNutritionUI = (function () {
  const { useState } = React;
  const { Icon } = window.BodyverseIcons;
  const Nutrition = window.BodyverseNutrition;

  const POPULAR_FOOD_IDS = [
    'idli',
    'dosa_plain',
    'poha',
    'chapati',
    'rice_white',
    'dal_tadka',
    'sambar',
    'mixed_veg',
    'curd',
    'paneer_grilled',
    'egg_boiled',
    'chicken_curry',
    'fish_grilled',
    'banana',
    'almonds',
    'milk',
    'tea_chai'
  ];

  function SmartNutritionCard({ meals = [], profile, onChangeMeals }) {
    const [activeMealType, setActiveMealType] = useState('breakfast');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFoodId, setSelectedFoodId] = useState('idli');
    const [customFoodName, setCustomFoodName] = useState('');
    const [customCategory, setCustomCategory] = useState('grain');
    const [isCustomMode, setIsCustomMode] = useState(false);

    const [quantity, setQuantity] = useState(2);
    const [portionSize, setPortionSize] = useState('regular');
    const [showCookingOptions, setShowCookingOptions] = useState(false);
    const [cookingMethod, setCookingMethod] = useState('standard');
    const [selectedExtras, setSelectedExtras] = useState([]);

    const summary = Nutrition.summarizeDailyMeals(meals, profile);
    const matchingFoods = Nutrition.searchFoods(searchQuery).slice(0, 12);
    const selectedFood = Nutrition.getFoodById(selectedFoodId);

    const previewEntry = isCustomMode
      ? {
          mealType: activeMealType,
          foodName: customFoodName.trim() || 'Custom food',
          customCategory,
          quantity,
          portionSize,
          cookingMethod,
          extras: selectedExtras
        }
      : {
          mealType: activeMealType,
          foodId: selectedFoodId,
          quantity,
          portionSize,
          cookingMethod,
          extras: selectedExtras
        };
    const itemPreviewMacros = Nutrition.estimateMealItemMacros(previewEntry);

    const handlePickFood = (food) => {
      setIsCustomMode(false);
      setSelectedFoodId(food.id);
      setQuantity(food.defaultQty || 1);
      setSearchQuery('');
    };

    const handleToggleExtra = (extId) => {
      setSelectedExtras((prev) =>
        prev.includes(extId) ? prev.filter((id) => id !== extId) : [...prev, extId]
      );
    };

    const handleAddItem = () => {
      if (isCustomMode && !customFoodName.trim()) return;
      const newEntry = {
        id: `meal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        ...previewEntry
      };
      onChangeMeals([...meals, newEntry]);
      setSelectedExtras([]);
      setCookingMethod('standard');
      if (isCustomMode) {
        setCustomFoodName('');
        setIsCustomMode(false);
      }
    };

    const handleAddCombo = (combo) => {
      const additions = combo.items.map((item, idx) => ({
        id: `combo-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 5)}`,
        mealType: combo.mealType || activeMealType,
        ...item
      }));
      onChangeMeals([...meals, ...additions]);
      setActiveMealType(combo.mealType || activeMealType);
    };

    const handleRemoveItem = (entryId) => {
      onChangeMeals(meals.filter((m) => m.id !== entryId));
    };

    const mealLabel = Nutrition.MEAL_TYPES.find((m) => m.id === activeMealType)?.label || 'Meal';

    const macroCards = [
      {
        label: 'Calories',
        value: summary.totalCalories,
        target: summary.targets.calories,
        unit: 'kcal',
        barColor: 'bg-teal-500',
        textColor: 'text-teal-700'
      },
      {
        label: 'Protein',
        value: summary.totalProtein,
        target: summary.targets.protein,
        unit: 'g',
        barColor: 'bg-blue-500',
        textColor: 'text-blue-700'
      },
      {
        label: 'Carbohydrates',
        value: summary.totalCarbs,
        target: summary.targets.carbs,
        unit: 'g',
        barColor: 'bg-amber-500',
        textColor: 'text-amber-700'
      },
      {
        label: 'Fats',
        value: summary.totalFats,
        target: summary.targets.fats,
        unit: 'g',
        barColor: 'bg-violet-500',
        textColor: 'text-violet-700'
      }
    ];

    return (
      <div className="bv-card rounded-2xl p-5 sm:p-6 space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Icon name="utensils" size={20} className="text-teal-600" />
              <span>What You Ate Today</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Just add your foods and portions — BODYVERSE estimates calories, protein, carbs, and fats automatically.
            </p>
          </div>
          {summary.hasLoggedMeals && (
            <span
              className={`self-start sm:self-auto text-xs font-semibold px-3 py-1 rounded-full border ${
                summary.balanceStatus === 'Balanced'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : summary.balanceStatus === 'Moderately Balanced'
                  ? 'bg-sky-50 text-sky-700 border-sky-200'
                  : 'bg-amber-50 text-amber-700 border-amber-200'
              }`}
            >
              {summary.summaryLabel}
            </span>
          )}
        </div>

        {/* Auto-calculated Macronutrients Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {macroCards.map((m) => {
            const pct = Math.min(100, Math.round((m.value / Math.max(1, m.target)) * 100));
            return (
              <div key={m.label} className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                <div className="text-[11px] font-semibold text-slate-500">{m.label}</div>
                <div className={`text-lg font-extrabold mt-0.5 ${m.textColor}`}>
                  {m.value} <span className="text-xs font-semibold text-slate-500">{m.unit}</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-200 mt-2 overflow-hidden">
                  <div className={`h-full rounded-full ${m.barColor}`} style={{ width: `${pct}%` }} />
                </div>
                <div className="text-[10px] text-slate-400 mt-1">Daily guide: ~{m.target} {m.unit}</div>
              </div>
            );
          })}
        </div>

        {/* Plain-English Automatic Feedback */}
        {summary.hasLoggedMeals && summary.feedbackNotes.length > 0 && (
          <div className="rounded-xl bg-teal-50/70 border border-teal-200/80 px-4 py-3 text-xs text-slate-700 space-y-1">
            {summary.feedbackNotes.slice(0, 2).map((note, idx) => (
              <p key={idx} className="flex items-start gap-2">
                <Icon name="checkCircle" size={14} className="text-teal-600 mt-0.5" />
                <span>{note}</span>
              </p>
            ))}
          </div>
        )}

        {/* Meal Type Selector Tabs */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-2">1. Choose a meal</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {Nutrition.MEAL_TYPES.map((mt) => {
              const active = activeMealType === mt.id;
              const count = summary.byMealType[mt.id]?.length || 0;
              const cals = summary.mealTotals[mt.id] || 0;
              return (
                <button
                  key={mt.id}
                  type="button"
                  onClick={() => setActiveMealType(mt.id)}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    active
                      ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400'
                  }`}
                >
                  <div className="text-xs font-bold flex items-center justify-between">
                    <span>{mt.label}</span>
                    {count > 0 && (
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${active ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-600'}`}>
                        {count}
                      </span>
                    )}
                  </div>
                  <div className={`text-[11px] mt-0.5 ${active ? 'text-teal-100' : 'text-slate-400'}`}>
                    {cals > 0 ? `${cals} kcal` : mt.hint}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Food Picker */}
        <div className="rounded-2xl bg-slate-50/80 border border-slate-200 p-4 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              2. Pick or search what you ate for {mealLabel}
            </label>
            <div className="relative">
              <Icon name="search" size={16} className="text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search e.g. idli, dosa, chapati, dal, rice, sambar, egg, paneer, banana..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-teal-500"
              />
            </div>

            {/* Search results or quick popular Indian foods */}
            <div className="flex flex-wrap gap-1.5 mt-2.5">
              {(searchQuery.trim()
                ? matchingFoods
                : POPULAR_FOOD_IDS.map((id) => Nutrition.getFoodById(id)).filter(Boolean)
              ).map((food) => {
                const isSelected = !isCustomMode && selectedFoodId === food.id;
                return (
                  <button
                    key={food.id}
                    type="button"
                    onClick={() => handlePickFood(food)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                      isSelected
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-teal-500'
                    }`}
                  >
                    {food.name}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setIsCustomMode(true);
                  setCustomFoodName(searchQuery.trim());
                  setQuantity(1);
                }}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  isCustomMode
                    ? 'bg-teal-600 text-white border-teal-600'
                    : 'bg-teal-50 text-teal-700 border-teal-200 hover:bg-teal-100'
                }`}
              >
                + Other / Custom Food
              </button>
            </div>
          </div>

          {/* Custom food inputs if chosen */}
          {isCustomMode && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-xl bg-white border border-teal-200">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Food Name</label>
                <input
                  type="text"
                  value={customFoodName}
                  onChange={(e) => setCustomFoodName(e.target.value)}
                  placeholder="e.g., Upma, Smoothie, Fish fry"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Closest Food Type</label>
                <select
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white"
                >
                  {Object.entries(Nutrition.CUSTOM_CATEGORY_DEFAULTS).map(([k, v]) => (
                    <option key={k} value={k}>{v.label}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Selected Food Quantity & Portion Size */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Quantity ({isCustomMode ? 'servings' : `${selectedFood?.unit || 'serving'}s`})
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(0.5, Number((quantity - 0.5).toFixed(1))))}
                  className="w-9 h-9 rounded-lg bg-white border border-slate-300 flex items-center justify-center text-slate-700 hover:border-teal-500"
                  aria-label="Decrease quantity"
                >
                  <Icon name="minus" size={14} />
                </button>
                <span className="min-w-[68px] text-center text-sm font-bold text-slate-900">
                  {quantity} {isCustomMode ? 'serving' : selectedFood?.unit}
                  {quantity > 1 ? 's' : ''}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(Math.min(12, Number((quantity + 0.5).toFixed(1))))}
                  className="w-9 h-9 rounded-lg bg-white border border-slate-300 flex items-center justify-center text-slate-700 hover:border-teal-500"
                  aria-label="Increase quantity"
                >
                  <Icon name="plus" size={14} />
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Portion Size</label>
              <div className="grid grid-cols-3 gap-1.5">
                {Nutrition.PORTION_SIZES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPortionSize(p.id)}
                    className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-all ${
                      portionSize === p.id
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-teal-500'
                    }`}
                  >
                    {p.label.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Optional Cooking Method & Extra Ingredients (Collapsible for Simplicity) */}
          <div>
            <button
              type="button"
              onClick={() => setShowCookingOptions(!showCookingOptions)}
              className="text-xs font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1"
            >
              <Icon name={showCookingOptions ? 'chevronUp' : 'chevronDown'} size={15} />
              <span>Optional: How was it cooked or any extras? (ghee, chutney, fried...)</span>
            </button>

            {showCookingOptions && (
              <div className="mt-3 p-3.5 rounded-xl bg-white border border-slate-200 space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Cooking Method</label>
                  <select
                    value={cookingMethod}
                    onChange={(e) => setCookingMethod(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-800 bg-white"
                  >
                    {Nutrition.COOKING_METHODS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.label} — {m.note}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Extra Ingredients</label>
                  <div className="flex flex-wrap gap-1.5">
                    {Nutrition.EXTRA_INGREDIENTS.map((ext) => {
                      const active = selectedExtras.includes(ext.id);
                      return (
                        <button
                          key={ext.id}
                          type="button"
                          onClick={() => handleToggleExtra(ext.id)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                            active
                              ? 'bg-teal-600 text-white border-teal-600'
                              : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-teal-400'
                          }`}
                        >
                          {active ? '✓ ' : '+ '}
                          {ext.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Live preview & Add button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <div className="text-xs text-slate-600">
              <span className="font-bold text-slate-900">{itemPreviewMacros.name}:</span>{' '}
              ~{itemPreviewMacros.calories} kcal • {itemPreviewMacros.protein}g protein •{' '}
              {itemPreviewMacros.carbs}g carbs • {itemPreviewMacros.fats}g fat
            </div>
            <button
              type="button"
              onClick={handleAddItem}
              className="px-4 py-2.5 rounded-xl bv-btn-primary text-xs font-bold flex items-center justify-center gap-1.5 shrink-0"
            >
              <Icon name="plus" size={15} />
              <span>Add to {mealLabel}</span>
            </button>
          </div>
        </div>

        {/* 1-Click Everyday Meal Combos */}
        <div>
          <div className="text-[11px] font-semibold text-slate-500 mb-1.5">
            Or add a common Indian meal in 1 click:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {Nutrition.QUICK_MEAL_COMBOS.map((combo) => (
              <button
                key={combo.label}
                type="button"
                onClick={() => handleAddCombo(combo)}
                className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-teal-500 text-[11px] font-semibold text-slate-700 transition-all"
              >
                + {combo.label}
              </button>
            ))}
          </div>
        </div>

        {/* Logged Meals List Grouped by Breakfast, Lunch, Snacks, Dinner */}
        {summary.hasLoggedMeals && (
          <div className="space-y-3 pt-1">
            <div className="text-xs font-bold text-slate-700">Today’s Food Log ({summary.itemCount} items)</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {Nutrition.MEAL_TYPES.map((mt) => {
                const items = summary.byMealType[mt.id] || [];
                if (items.length === 0) return null;
                return (
                  <div key={mt.id} className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                      <span>{mt.label}</span>
                      <span className="text-teal-700">{summary.mealTotals[mt.id]} kcal</span>
                    </div>
                    <div className="space-y-1.5">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-2 bg-white rounded-lg px-2.5 py-2 border border-slate-200/80 text-xs"
                        >
                          <div className="min-w-0">
                            <div className="font-semibold text-slate-800 truncate">
                              {item.quantity} {item.estimated.unit}
                              {item.quantity > 1 ? 's' : ''} {item.estimated.name}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {item.estimated.calories} kcal • {item.estimated.protein}g protein • {item.estimated.carbs}g carbs
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(item.id)}
                            className="p-1 text-slate-400 hover:text-rose-600"
                            title="Remove food item"
                          >
                            <Icon name="x" size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  return { SmartNutritionCard };
})();
