/**
 * BODYVERSE - LocalStorage Persistence Layer
 * Stores user profile, daily habit + meal logs, and physical observations locally.
 */

window.BodyverseStorage = (function () {
  const STORAGE_KEY = 'bodyverse_v1_state';

  function getDefaultTargets(activityLevel, weightKg) {
    const baseWater = Math.max(2.0, Math.min(3.8, Number(((weightKg || 70) * 0.035).toFixed(1))));
    const stepMap = {
      Sedentary: 6000,
      'Lightly Active': 7500,
      'Moderately Active': 8500,
      'Very Active': 10000,
      Athlete: 12000
    };
    return {
      waterTargetLiters: baseWater,
      sleepTargetHours: 7.5,
      stepTarget: stepMap[activityLevel] || 8000
    };
  }

  function syncNutritionFromMeals(logEntry, profile) {
    const meals = Array.isArray(logEntry.meals) ? logEntry.meals : [];
    if (window.BodyverseNutrition) {
      const summary = window.BodyverseNutrition.summarizeDailyMeals(meals, profile, logEntry.nutrition);
      return {
        ...logEntry,
        meals,
        nutrition: {
          mealsCount: summary.mealSlotCount,
          calories: summary.totalCalories,
          proteinGrams: summary.totalProtein,
          carbsGrams: summary.totalCarbs,
          fatsGrams: summary.totalFats,
          fiberGrams: summary.totalFiber,
          foodQuality: summary.foodQuality,
          balanceStatus: summary.balanceStatus,
          notes: logEntry.nutrition?.notes || ''
        }
      };
    }
    return logEntry;
  }

  function createEmptyDailyLog(dateStr, profile) {
    const date = dateStr || window.BodyverseData.daysAgoISO(0);
    const targetLiters = (profile && profile.waterTargetLiters) || 2.5;
    return {
      id: `log-${date}`,
      date,
      meals: [],
      nutrition: {
        mealsCount: 0,
        calories: 0,
        proteinGrams: 0,
        carbsGrams: 0,
        fatsGrams: 0,
        fiberGrams: 0,
        foodQuality: 'Fair',
        balanceStatus: 'Moderately Balanced',
        notes: ''
      },
      hydration: {
        waterLiters: 1.5,
        targetLiters
      },
      activity: {
        steps: 5000,
        exerciseMinutes: 20,
        exerciseType: 'Brisk Walk',
        sedentaryHours: 7.5
      },
      sleep: {
        hours: 7.0,
        quality: 'Good',
        consistency: 'Moderate'
      },
      mental: {
        stressLevel: 5,
        mood: 'Okay',
        screenTimeHours: 6.0,
        mentalFocus: 7
      },
      updatedAt: new Date().toISOString()
    };
  }

  function getEmptyState() {
    return {
      profile: null,
      dailyLogs: [],
      externalLogs: [],
      isDemoMode: false
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getEmptyState();
      const parsed = JSON.parse(raw);
      const profile = parsed.profile || null;
      const dailyLogs = Array.isArray(parsed.dailyLogs)
        ? sortLogsDesc(parsed.dailyLogs.map((l) => syncNutritionFromMeals(l, profile)))
        : [];
      return {
        profile,
        dailyLogs,
        externalLogs: Array.isArray(parsed.externalLogs) ? sortLogsDesc(parsed.externalLogs) : [],
        isDemoMode: Boolean(parsed.isDemoMode)
      };
    } catch (e) {
      console.warn('BODYVERSE storage load fallback:', e);
      return getEmptyState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      console.error('BODYVERSE storage save error:', e);
      return false;
    }
  }

  function sortLogsDesc(logs) {
    return [...logs].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  }

  function createDemoState() {
    const state = {
      profile: window.BodyverseData.createDemoProfile(),
      dailyLogs: sortLogsDesc(window.BodyverseData.createDemoDailyLogs()),
      externalLogs: sortLogsDesc(window.BodyverseData.createDemoExternalLogs()),
      isDemoMode: true
    };
    saveState(state);
    return state;
  }

  function resetAllData() {
    const fresh = getEmptyState();
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn('Storage remove error:', e);
    }
    return fresh;
  }

  function saveOnboardingProfile(formData) {
    const existing = loadState();
    const targets = getDefaultTargets(formData.activityLevel, Number(formData.weightKg));
    const profile = {
      name: formData.name.trim(),
      age: Number(formData.age),
      heightCm: Number(formData.heightCm),
      weightKg: Number(formData.weightKg),
      gender: formData.gender || 'Prefer not to say',
      fitnessGoal: formData.fitnessGoal,
      activityLevel: formData.activityLevel,
      waterTargetLiters: Number(formData.waterTargetLiters || targets.waterTargetLiters),
      sleepTargetHours: Number(formData.sleepTargetHours || targets.sleepTargetHours),
      stepTarget: Number(formData.stepTarget || targets.stepTarget),
      onboardedAt: existing.profile?.onboardedAt || window.BodyverseData.daysAgoISO(0),
      isDemo: false
    };

    const today = window.BodyverseData.daysAgoISO(0);
    let dailyLogs = existing.isDemoMode ? [] : [...existing.dailyLogs];
    if (!dailyLogs.some((l) => l.date === today)) {
      dailyLogs.unshift(createEmptyDailyLog(today, profile));
    }

    const next = {
      profile,
      dailyLogs: sortLogsDesc(dailyLogs),
      externalLogs: existing.isDemoMode ? [] : existing.externalLogs,
      isDemoMode: false
    };
    saveState(next);
    return next;
  }

  function updateProfile(state, updatedFields) {
    const profile = {
      ...state.profile,
      ...updatedFields,
      age: Number(updatedFields.age ?? state.profile.age),
      heightCm: Number(updatedFields.heightCm ?? state.profile.heightCm),
      weightKg: Number(updatedFields.weightKg ?? state.profile.weightKg),
      waterTargetLiters: Number(updatedFields.waterTargetLiters ?? state.profile.waterTargetLiters),
      sleepTargetHours: Number(updatedFields.sleepTargetHours ?? state.profile.sleepTargetHours),
      stepTarget: Number(updatedFields.stepTarget ?? state.profile.stepTarget),
      isDemo: false
    };
    const next = { ...state, profile, isDemoMode: false };
    saveState(next);
    return next;
  }

  function upsertDailyLog(state, logEntry) {
    const synced = syncNutritionFromMeals(logEntry, state.profile);
    const cleanEntry = {
      ...synced,
      id: synced.id || `log-${synced.date}`,
      updatedAt: new Date().toISOString()
    };
    const filtered = state.dailyLogs.filter((l) => l.date !== cleanEntry.date);
    const next = {
      ...state,
      dailyLogs: sortLogsDesc([cleanEntry, ...filtered])
    };
    saveState(next);
    return next;
  }

  function deleteDailyLog(state, date) {
    const next = {
      ...state,
      dailyLogs: state.dailyLogs.filter((l) => l.date !== date)
    };
    saveState(next);
    return next;
  }

  function addExternalLog(state, entry) {
    const clean = {
      ...entry,
      id: entry.id || `ext-${Date.now()}`,
      date: entry.date || window.BodyverseData.daysAgoISO(0)
    };
    const next = {
      ...state,
      externalLogs: sortLogsDesc([clean, ...state.externalLogs])
    };
    saveState(next);
    return next;
  }

  return {
    getDefaultTargets,
    createEmptyDailyLog,
    syncNutritionFromMeals,
    loadState,
    saveState,
    createDemoState,
    resetAllData,
    saveOnboardingProfile,
    updateProfile,
    upsertDailyLog,
    deleteDailyLog,
    addExternalLog
  };
})();
