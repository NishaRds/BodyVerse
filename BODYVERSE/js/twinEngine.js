/**
 * BODYVERSE - Underlying Human Digital Twin Lifestyle Engine
 * Translates logged meals and everyday habits into friendly, plain-English
 * insights across the 6 body systems, daily tips, and progress summaries.
 * All indicators are transparently framed as lifestyle estimates, not medical tests.
 */

window.BodyverseEngine = (function () {
  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function qualityToScore(quality) {
    const map = { Excellent: 100, Good: 82, Fair: 58, Poor: 32 };
    return map[quality] ?? 65;
  }

  function balanceToScore(balance) {
    const map = { Balanced: 95, 'Moderately Balanced': 70, Unbalanced: 38 };
    return map[balance] ?? 65;
  }

  function consistencyToScore(consistency) {
    const map = { Consistent: 95, Moderate: 70, Irregular: 38 };
    return map[consistency] ?? 65;
  }

  function getResolvedNutrition(log, profile) {
    if (window.BodyverseNutrition) {
      return window.BodyverseNutrition.summarizeDailyMeals(log?.meals || [], profile, log?.nutrition);
    }
    const n = log?.nutrition || {};
    return {
      totalCalories: n.calories || 0,
      totalProtein: n.proteinGrams || 0,
      totalCarbs: n.carbsGrams || 0,
      totalFats: n.fatsGrams || 0,
      totalFiber: n.fiberGrams || 0,
      mealSlotCount: n.mealsCount || 0,
      foodQuality: n.foodQuality || 'Fair',
      balanceStatus: n.balanceStatus || 'Moderately Balanced',
      targets: { calories: 2000, protein: 65, carbs: 250, fats: 60, fiber: 25 },
      hasLoggedMeals: (log?.meals || []).length > 0
    };
  }

  function scoreDayPillars(log, profile) {
    if (!log) {
      return { hydration: 0, nutrition: 0, activity: 0, sleep: 0, mental: 0, overall: 0 };
    }

    const waterTarget = log.hydration?.targetLiters || profile?.waterTargetLiters || 2.5;
    const stepTarget = profile?.stepTarget || 8000;
    const sleepTarget = profile?.sleepTargetHours || 7.5;

    // 1. Water
    const waterRatio = (log.hydration?.waterLiters || 0) / Math.max(1, waterTarget);
    const hydration = clamp(Math.round(waterRatio * 100), 10, 100);

    // 2. Food & Nutrition (auto-derived from meals)
    const nut = getResolvedNutrition(log, profile);
    let nutrition = 52;
    if (nut.hasLoggedMeals || nut.totalCalories > 0) {
      const mealsScore = nut.mealSlotCount >= 3 ? 92 : nut.mealSlotCount === 2 ? 68 : 48;
      const proteinRatio = clamp((nut.totalProtein / Math.max(45, nut.targets.protein)) * 100, 20, 100);
      nutrition = clamp(
        Math.round(
          qualityToScore(nut.foodQuality) * 0.35 +
            balanceToScore(nut.balanceStatus) * 0.35 +
            proteinRatio * 0.2 +
            mealsScore * 0.1
        ),
        15,
        100
      );
    }

    // 3. Movement & Sitting
    const stepScore = clamp(((log.activity?.steps || 0) / stepTarget) * 100, 10, 100);
    const exScore = clamp(((log.activity?.exerciseMinutes || 0) / 35) * 100, 15, 100);
    const sedentaryPenalty = Math.max(0, ((log.activity?.sedentaryHours || 7) - 6.5) * 7.5);
    const activity = clamp(Math.round(stepScore * 0.48 + exScore * 0.52 - sedentaryPenalty * 0.35), 15, 100);

    // 4. Sleep
    const sleepRatio = clamp(((log.sleep?.hours || 6) / sleepTarget) * 100, 20, 105);
    const sleep = clamp(
      Math.round(
        sleepRatio * 0.52 +
          qualityToScore(log.sleep?.quality) * 0.28 +
          consistencyToScore(log.sleep?.consistency) * 0.2
      ),
      15,
      100
    );

    // 5. Mood & Stress
    const stressRaw = log.mental?.stressLevel ?? 5;
    const stressCalmScore = clamp(110 - stressRaw * 10, 15, 100);
    const focusScore = clamp((log.mental?.mentalFocus ?? 6) * 10, 15, 100);
    const screenPenalty = Math.max(0, ((log.mental?.screenTimeHours ?? 6) - 6) * 6);
    const mental = clamp(Math.round(stressCalmScore * 0.5 + focusScore * 0.5 - screenPenalty * 0.4), 15, 100);

    const overall = Math.round((hydration + nutrition + activity + sleep + mental) / 5);
    return { hydration, nutrition, activity, sleep, mental, overall };
  }

  function classifyState(score) {
    if (score >= 76) {
      return {
        label: 'Doing Well',
        shortLabel: 'Good',
        tone: 'positive',
        badgeClass: 'text-emerald-700 bg-emerald-50 border-emerald-200',
        dotColor: '#059669'
      };
    }
    if (score >= 56) {
      return {
        label: 'Okay — Room to Improve',
        shortLabel: 'Okay',
        tone: 'moderate',
        badgeClass: 'text-sky-700 bg-sky-50 border-sky-200',
        dotColor: '#0284c7'
      };
    }
    return {
      label: 'Needs Care Today',
      shortLabel: 'Needs Care',
      tone: 'attention',
      badgeClass: 'text-amber-700 bg-amber-50 border-amber-200',
      dotColor: '#d97706'
    };
  }

  function analyzeBodySystems(log, profile, recentLogs) {
    const pillars = scoreDayPillars(log, profile);
    const nut = getResolvedNutrition(log, profile);
    const waterTarget = log?.hydration?.targetLiters || profile?.waterTargetLiters || 2.5;
    const stepTarget = profile?.stepTarget || 8000;
    const sleepTarget = profile?.sleepTargetHours || 7.5;

    const water = log?.hydration?.waterLiters ?? 0;
    const steps = log?.activity?.steps ?? 0;
    const exMin = log?.activity?.exerciseMinutes ?? 0;
    const sitting = log?.activity?.sedentaryHours ?? 0;
    const sleepHrs = log?.sleep?.hours ?? 0;
    const stress = log?.mental?.stressLevel ?? 5;
    const screenHrs = log?.mental?.screenTimeHours ?? 6;
    const protein = nut.totalProtein;
    const calories = nut.totalCalories;
    const balance = nut.balanceStatus;

    const systemScores = {
      cardiovascular: clamp(Math.round(pillars.activity * 0.42 + pillars.sleep * 0.23 + pillars.hydration * 0.18 + pillars.mental * 0.17), 15, 100),
      respiratory: clamp(Math.round(pillars.activity * 0.5 + pillars.mental * 0.25 + pillars.sleep * 0.15 + pillars.hydration * 0.1), 15, 100),
      muscular: clamp(Math.round(pillars.activity * 0.35 + pillars.nutrition * 0.3 + pillars.sleep * 0.25 + pillars.hydration * 0.1), 15, 100),
      skeletal: clamp(Math.round(pillars.activity * 0.45 + pillars.nutrition * 0.3 + pillars.hydration * 0.15 + pillars.sleep * 0.1), 15, 100),
      digestive: clamp(Math.round(pillars.nutrition * 0.48 + pillars.hydration * 0.32 + pillars.mental * 0.2), 15, 100),
      nervous: clamp(Math.round(pillars.sleep * 0.45 + pillars.mental * 0.35 + pillars.hydration * 0.1 + pillars.activity * 0.1), 15, 100)
    };

    const insights = {
      cardiovascular: {
        score: systemScores.cardiovascular,
        state: classifyState(systemScores.cardiovascular),
        possibleResponses: [
          steps >= stepTarget
            ? `Your ${steps.toLocaleString()} steps and ${exMin} min of movement help keep blood flowing smoothly and build stamina.`
            : `You walked ${steps.toLocaleString()} steps today (your goal is ${stepTarget.toLocaleString()}). A short brisk walk can give your heart a healthy boost.`,
          sitting >= 8.5
            ? `Sitting for ${sitting} hours slows blood flow in your legs and can leave you feeling sluggish.`
            : `Your sitting time (${sitting} hrs) is in a comfortable range.`,
          water < waterTarget * 0.8
            ? `Drinking ${water} L (below ${waterTarget} L) leaves your body slightly low on fluids.`
            : `Your water intake (${water} L) helps blood move easily through your body.`
        ],
        userInsight:
          `Based on ${steps.toLocaleString()} steps, ${water} L of water, and ${sitting} hours of sitting, your heart and blood flow look ${classifyState(systemScores.cardiovascular).shortLabel.toLowerCase()} today.`,
        recommendations: [
          sitting >= 8 ? 'Stand up and walk for 3–5 minutes every hour.' : 'Keep taking regular breaks from sitting.',
          steps < stepTarget ? `Try a ${Math.max(10, Math.round((stepTarget - steps) / 100))}-minute brisk walk later today.` : 'Great job staying active today!'
        ]
      },
      respiratory: {
        score: systemScores.respiratory,
        state: classifyState(systemScores.respiratory),
        possibleResponses: [
          exMin >= 30
            ? `${exMin} minutes of ${log?.activity?.exerciseType || 'movement'} gets you breathing deeper and strengthens your stamina.`
            : `Only ${exMin} minutes of exercise today means your lungs didn’t get much of an active workout yet.`,
          stress >= 7
            ? `Higher stress (${stress}/10) often leads to fast, shallow chest breathing.`
            : `Calm stress levels (${stress}/10) make deep, relaxed breathing easier.`
        ],
        userInsight:
          `With ${exMin} minutes of exercise and stress at ${stress}/10, your lungs and breathing support is ${classifyState(systemScores.respiratory).shortLabel.toLowerCase()} today.`,
        recommendations: [
          exMin < 25 ? 'A 20-minute brisk walk or bike ride helps open up your lungs.' : 'Take 2 minutes of slow, deep breaths to cool down after activity.',
          stress >= 7 ? 'Pause for 5 slow belly breaths when work feels busy.' : 'Sit tall and stretch your chest occasionally while working.'
        ]
      },
      muscular: {
        score: systemScores.muscular,
        state: classifyState(systemScores.muscular),
        possibleResponses: [
          protein >= nut.targets.protein * 0.8
            ? `Your meals gave you about ${protein} g of protein, which helps your muscles repair and stay strong.`
            : `Your logged meals gave ${protein} g of protein so far (target ~${nut.targets.protein} g). Adding dal, eggs, curd, paneer, or chicken helps muscles recover.`,
          sleepHrs < sleepTarget - 0.8
            ? `${sleepHrs} hours of sleep is a bit short — muscles do most of their repair while you sleep.`
            : `${sleepHrs} hours of sleep gives your muscles solid time to recover overnight.`
        ],
        userInsight:
          `Shaped by ${exMin} min of activity, ~${protein} g protein from your meals, and ${sleepHrs} hrs of sleep.`,
        recommendations: [
          protein < nut.targets.protein * 0.8 ? 'Include a protein food (dal, curd, paneer, eggs, fish, or nuts) in your next meal.' : 'Nice job getting steady protein from your meals.',
          sitting >= 8 ? 'Do a 3-minute leg and back stretch to shake off sitting stiffness.' : 'Keep balancing active days with good sleep.'
        ]
      },
      skeletal: {
        score: systemScores.skeletal,
        state: classifyState(systemScores.skeletal),
        possibleResponses: [
          steps >= 7000
            ? `Walking ${steps.toLocaleString()} steps puts gentle, healthy load on your legs and spine to keep bones strong.`
            : `Fewer steps (${steps.toLocaleString()}) and ${sitting} hours of sitting mean your joints moved less today.`,
          water >= waterTarget * 0.8
            ? `Good hydration helps keep your joints comfortable when you bend and walk.`
            : `Low water (${water} L) and long sitting can make joints feel stiffer.`
        ],
        userInsight:
          `Your bones and joints respond to your ${steps.toLocaleString()} daily steps, ${sitting} hrs seated time, and meal variety.`,
        recommendations: [
          sitting >= 8 ? 'Stand up every hour and roll your shoulders and hips gently.' : 'Keep walking daily — it’s great for joint comfort.',
          balance !== 'Balanced' ? 'Include milk, curd, leafy greens, or nuts for bone-friendly minerals.' : 'Keep up your varied home-cooked meals.'
        ]
      },
      digestive: {
        score: systemScores.digestive,
        state: classifyState(systemScores.digestive),
        possibleResponses: [
          nut.hasLoggedMeals
            ? `Today's meals (${calories} kcal, ${nut.totalFiber} g fiber) are rated "${balance.toLowerCase()}".`
            : 'Log what you ate today so BODYVERSE can check how your meals support digestion.',
          water < waterTarget * 0.8
            ? `Drinking ${water} L (below ${waterTarget} L) can slow down digestion.`
            : `${water} L of water helps food move smoothly through your stomach and gut.`,
          stress >= 7
            ? `High stress (${stress}/10) can make your stomach feel tense or unsettled.`
            : `Lower stress (${stress}/10) helps your stomach digest meals calmly.`
        ],
        userInsight:
          `Based on what you ate (${calories} kcal, ${protein} g protein, ${nut.totalCarbs} g carbs), ${water} L of water, and stress (${stress}/10).`,
        recommendations: [
          water < waterTarget * 0.85 ? `Sip another ${(waterTarget - water).toFixed(1)} L of water slowly through the rest of the day.` : 'Keep sipping water steadily between meals.',
          nut.totalFiber < 18 ? 'Add a bowl of salad, vegetables, or fruit to help digestion.' : 'Take a gentle 10-minute walk after dinner.'
        ]
      },
      nervous: {
        score: systemScores.nervous,
        state: classifyState(systemScores.nervous),
        possibleResponses: [
          sleepHrs < 6.5
            ? `Sleeping ${sleepHrs} hours can make it harder to focus, slow your mood, and leave you feeling drained.`
            : `${sleepHrs} hours of ${log?.sleep?.quality?.toLowerCase() || 'fair'} sleep helps your brain stay sharp and calm.`,
          screenHrs >= 8
            ? `${screenHrs} hours on screens plus stress (${stress}/10) tires your eyes and mind.`
            : `Keeping screens to ${screenHrs} hours gives your brain more breathing room.`
        ],
        userInsight:
          `Driven by ${sleepHrs} hrs of sleep, stress at ${stress}/10, and ${screenHrs} hrs of screen time today.`,
        recommendations: [
          sleepHrs < sleepTarget ? `Try going to bed 30 minutes earlier tonight toward your ${sleepTarget}-hr goal.` : 'Keep your steady sleep and wake routine.',
          screenHrs >= 7.5 || stress >= 7 ? 'Put phones and laptops away 30 minutes before bed to help your mind unwind.' : 'Take short 5-minute breaks from screens during the day.'
        ]
      }
    };

    return { pillars, systemScores, insights, nutritionSummary: nut };
  }

  function computeAveragePillars(logs, profile) {
    if (!logs || logs.length === 0) {
      return { hydration: 0, nutrition: 0, activity: 0, sleep: 0, mental: 0, overall: 0 };
    }
    const totals = logs.reduce(
      (acc, l) => {
        const p = scoreDayPillars(l, profile);
        acc.hydration += p.hydration;
        acc.nutrition += p.nutrition;
        acc.activity += p.activity;
        acc.sleep += p.sleep;
        acc.mental += p.mental;
        acc.overall += p.overall;
        return acc;
      },
      { hydration: 0, nutrition: 0, activity: 0, sleep: 0, mental: 0, overall: 0 }
    );
    const n = logs.length;
    return {
      hydration: Math.round(totals.hydration / n),
      nutrition: Math.round(totals.nutrition / n),
      activity: Math.round(totals.activity / n),
      sleep: Math.round(totals.sleep / n),
      mental: Math.round(totals.mental / n),
      overall: Math.round(totals.overall / n)
    };
  }

  function generateRecommendations(log, profile, recentLogs) {
    if (!log) return [];

    const recs = [];
    const nut = getResolvedNutrition(log, profile);
    const waterTarget = log.hydration?.targetLiters || profile?.waterTargetLiters || 2.5;
    const water = log.hydration?.waterLiters ?? 0;
    const sleepTarget = profile?.sleepTargetHours || 7.5;
    const sleepHrs = log.sleep?.hours ?? 0;
    const steps = log.activity?.steps ?? 0;
    const stepTarget = profile?.stepTarget || 8000;
    const exMin = log.activity?.exerciseMinutes ?? 0;
    const sitting = log.activity?.sedentaryHours ?? 0;
    const stress = log.mental?.stressLevel ?? 5;
    const screenHrs = log.mental?.screenTimeHours ?? 6;

    // 1. Water
    if (water < waterTarget * 0.85) {
      const deficit = (waterTarget - water).toFixed(1);
      recs.push({
        id: 'rec-hydration',
        pillar: 'Water',
        priority: water < waterTarget * 0.65 ? 'Focus First' : 'Good Tip',
        title: 'Drink a Little More Water Today',
        triggerReason: `You logged ${water} L of water today, which is ${deficit} L below your ${waterTarget} L goal.`,
        affectedSystems: ['digestive', 'cardiovascular', 'muscular'],
        internalContext: 'Helps blood flow smoothly, keeps digestion comfortable, and prevents tired muscles.',
        externalEffect: 'Helps you feel fresher, less thirsty, and more alert in the afternoon.',
        action: `Keep a bottle nearby and drink 1–2 extra glasses (${Math.min(0.5, Number(deficit)).toFixed(1)} L) over the next couple of hours.`
      });
    }

    // 2. Sleep
    if (sleepHrs < sleepTarget - 0.6 || log.sleep?.consistency === 'Irregular') {
      recs.push({
        id: 'rec-sleep',
        pillar: 'Sleep',
        priority: sleepHrs < 6.0 ? 'Focus First' : 'Good Tip',
        title: 'Get a Bit More Restful Sleep',
        triggerReason: `You slept ${sleepHrs} hours (your goal is ${sleepTarget} hrs) with a "${log.sleep?.consistency}" bedtime.`,
        affectedSystems: ['nervous', 'muscular', 'cardiovascular'],
        internalContext: 'Sleep gives your brain time to reset and lets your muscles repair from the day.',
        externalEffect: 'Helps you wake up fresher, think clearer, and handle stress better.',
        action: 'Try going to bed 30 minutes earlier tonight and putting screens away beforehand.'
      });
    }

    // 3. Sitting
    if (sitting >= 8.0) {
      recs.push({
        id: 'rec-sitting',
        pillar: 'Sitting Breaks',
        priority: sitting >= 9.5 ? 'Focus First' : 'Good Tip',
        title: 'Take Short Breaks From Sitting',
        triggerReason: `You spent about ${sitting} hours sitting today.`,
        affectedSystems: ['muscular', 'skeletal', 'cardiovascular'],
        internalContext: 'Long sitting makes leg circulation slower and puts steady pressure on your back and neck.',
        externalEffect: 'Reduces lower-back stiffness and keeps your legs feeling lighter.',
        action: 'Stand up, stretch, or walk around for 3–5 minutes once every hour.'
      });
    }

    // 4. Activity
    if (steps < stepTarget * 0.8 || exMin < 20) {
      recs.push({
        id: 'rec-activity',
        pillar: 'Movement',
        priority: steps < stepTarget * 0.55 ? 'Focus First' : 'Good Tip',
        title: 'Add a Short Walk or Light Exercise',
        triggerReason: `You logged ${steps.toLocaleString()} steps (goal: ${stepTarget.toLocaleString()}) and ${exMin} min of exercise.`,
        affectedSystems: ['cardiovascular', 'respiratory', 'muscular', 'skeletal'],
        internalContext: 'Walking and exercise strengthen your heart, lungs, muscles, and bones together.',
        externalEffect: 'Builds daily stamina so stairs and errands feel easier.',
        action: 'Take a 15–20 minute brisk walk today — even an evening stroll after dinner counts!'
      });
    }

    // 5. Smart Nutrition
    if (!nut.hasLoggedMeals) {
      recs.push({
        id: 'rec-food-log',
        pillar: 'Food',
        priority: 'Good Tip',
        title: 'Log Your Meals for Personalized Food Tips',
        triggerReason: 'No meals are logged for today yet.',
        affectedSystems: ['digestive', 'muscular', 'nervous'],
        internalContext: 'Your meals tell BODYVERSE how much energy, protein, and carbs your body received.',
        externalEffect: 'Helps spot why you might feel tired or hungry later in the day.',
        action: 'Open "Log Today" and pick what you ate for breakfast, lunch, snacks, or dinner.'
      });
    } else if (nut.balanceStatus === 'Unbalanced' || nut.totalProtein < nut.targets.protein * 0.78) {
      recs.push({
        id: 'rec-nutrition',
        pillar: 'Food',
        priority: nut.balanceStatus === 'Unbalanced' ? 'Focus First' : 'Good Tip',
        title: 'Balance Your Next Meal With Protein & Veggies',
        triggerReason: `Your meals today gave ~${nut.totalCalories} kcal and ${nut.totalProtein} g protein (goal ~${nut.targets.protein} g).`,
        affectedSystems: ['digestive', 'muscular', 'nervous'],
        internalContext: 'Protein and fiber keep digestion steady and help your muscles recover.',
        externalEffect: 'Helps avoid sudden afternoon hunger or energy crashes.',
        action: 'Add dal, curd, eggs, paneer, sprouts, chicken, or fish along with a bowl of vegetables or fruit.'
      });
    }

    // 6. Stress & Screens
    if (stress >= 7 || screenHrs >= 8.5) {
      recs.push({
        id: 'rec-stress',
        pillar: 'Stress & Screens',
        priority: stress >= 8 ? 'Focus First' : 'Good Tip',
        title: 'Give Your Mind a Screen-Free Break',
        triggerReason: `Your stress is ${stress}/10 and screen time is ${screenHrs} hours today.`,
        affectedSystems: ['nervous', 'cardiovascular', 'respiratory', 'digestive'],
        internalContext: 'Ongoing stress keeps your brain and heart on high alert and can upset your stomach.',
        externalEffect: 'Helps you feel calmer, breathe easier, and sleep better tonight.',
        action: 'Step away from screens for 10 minutes, stretch, or take slow, calm breaths.'
      });
    }

    // 7. Positive reinforcement
    const pillars = scoreDayPillars(log, profile);
    if (pillars.overall >= 76) {
      recs.push({
        id: 'rec-maintain',
        pillar: 'Great Rhythm',
        priority: 'Keep Going',
        title: 'Your Daily Habits Are Working Well Together',
        triggerReason: `You’re hitting a strong balance across water, food, movement, sleep, and stress today.`,
        affectedSystems: ['cardiovascular', 'respiratory', 'muscular', 'skeletal', 'digestive', 'nervous'],
        internalContext: 'Consistent everyday habits support steady energy, good digestion, and smooth recovery.',
        externalEffect: 'Builds lasting stamina and better sleep over the coming weeks.',
        action: 'Keep up your simple daily routine — consistency matters more than perfection.'
      });
    }

    if (recentLogs && recentLogs.length >= 3) {
      const avg = computeAveragePillars(recentLogs.slice(0, 7), profile);
      if (avg.sleep < 65 && !recs.some((r) => r.id === 'rec-sleep')) {
        recs.push({
          id: 'rec-sleep-trend',
          pillar: 'Weekly Pattern',
          priority: 'Good Tip',
          title: 'Catch Up on Sleep Over the Next Two Nights',
          triggerReason: `Your sleep has been a bit short on average over the past week.`,
          affectedSystems: ['nervous', 'muscular'],
          internalContext: 'Several short nights in a row make it harder for your brain and muscles to feel fully rested.',
          externalEffect: 'Two good 7.5–8 hr nights can quickly lift your daytime energy.',
          action: 'Plan an earlier bedtime tonight and tomorrow.'
        });
      }
    }

    return recs;
  }

  function buildLiveImpactAnalysis(inputs, profile) {
    const waterTarget = profile?.waterTargetLiters || 2.6;
    const sleepHrs = Number(inputs.sleepHours ?? 7);
    const water = Number(inputs.waterLiters ?? 2);
    const steps = Number(inputs.steps ?? 7000);
    const sitting = Number(inputs.sedentaryHours ?? 7.5);
    const stress = Number(inputs.stressLevel ?? 5);
    const balance = inputs.balanceStatus || 'Moderately Balanced';

    const triggers = [];
    const affectedSet = new Set();
    const responses = [];
    const externals = [];
    const actions = [];

    if (sleepHrs < 6.5) {
      triggers.push(`Short sleep (${sleepHrs} hrs)`);
      ['nervous', 'muscular', 'cardiovascular'].forEach((s) => affectedSet.add(s));
      responses.push('Your brain gets less overnight rest and muscles have less time to recover.');
      externals.push('Feeling sleepy, slower focus, and tired legs');
      actions.push('Aim for bed 30–45 min earlier tonight');
    }
    if (water < waterTarget * 0.8) {
      triggers.push(`Low water (${water} L vs ${waterTarget} L)`);
      ['digestive', 'cardiovascular', 'muscular'].forEach((s) => affectedSet.add(s));
      responses.push('Less water slows digestion and makes your heart and muscles work slightly harder.');
      externals.push('Thirst, dry mouth, and afternoon tiredness');
      actions.push(`Drink an extra ${(waterTarget - water).toFixed(1)} L spaced across the day`);
    }
    if (sitting >= 8.5) {
      triggers.push(`Long sitting (${sitting} hrs)`);
      ['muscular', 'skeletal', 'cardiovascular'].forEach((s) => affectedSet.add(s));
      responses.push('Sitting still slows leg blood flow and puts extra pressure on your lower back.');
      externals.push('Back or neck stiffness and heavy legs');
      actions.push('Stand and walk for 3–5 minutes every hour');
    }
    if (balance === 'Unbalanced') {
      triggers.push('Unbalanced meals');
      ['digestive', 'muscular', 'nervous'].forEach((s) => affectedSet.add(s));
      responses.push('Low protein or heavy fried meals cause quick energy ups and downs.');
      externals.push('Mid-day energy dips and slower recovery');
      actions.push('Include dal, eggs, curd, or paneer plus vegetables at your next meal');
    }
    if (stress >= 7) {
      triggers.push(`High stress (${stress}/10)`);
      ['nervous', 'respiratory', 'cardiovascular', 'digestive'].forEach((s) => affectedSet.add(s));
      responses.push('High stress makes breathing faster, raises tension, and can unsettle your stomach.');
      externals.push('Mental tiredness, tight shoulders, and restless sleep');
      actions.push('Take a 10-minute screen-free walk or slow breaths');
    }
    if (steps >= 8000 && sleepHrs >= 7 && water >= waterTarget * 0.85) {
      triggers.push(`Active walking (${steps.toLocaleString()} steps) + good rest`);
      ['cardiovascular', 'respiratory', 'muscular', 'skeletal', 'nervous'].forEach((s) => affectedSet.add(s));
      responses.push('Steady walking, water, and sleep help your heart, lungs, muscles, and mood work smoothly together.');
      externals.push('Better daily energy, easier stairs, and clearer focus');
      actions.push('Keep up this healthy daily rhythm');
    }

    if (triggers.length === 0) {
      triggers.push(`Steady day (${steps.toLocaleString()} steps, ${sleepHrs} hrs sleep, ${water} L water)`);
      ['cardiovascular', 'muscular', 'digestive', 'nervous'].forEach((s) => affectedSet.add(s));
      responses.push('Your habits are keeping your body in a steady everyday balance.');
      externals.push('Comfortable baseline energy with room for an extra walk or glass of water');
      actions.push('Aim for 8,000+ steps and steady water sips');
    }

    return {
      title: 'How Today’s Habits Affect Your Body',
      severity: triggers.some((t) => t.includes('Short') || t.includes('Low') || t.includes('Long') || t.includes('High') || t.includes('Unbalanced'))
        ? 'caution'
        : 'positive',
      lifestyleActivity: triggers.join(' • '),
      affectedSystems: Array.from(affectedSet),
      internalResponse: responses.join(' '),
      externalEffects: externals,
      recommendation: actions.join(' • ')
    };
  }

  function analyzeExternalDomains(dailyLogs, externalLogs, profile) {
    const recent = (dailyLogs || []).slice(0, 7);
    const avg = computeAveragePillars(recent, profile);
    const latestMeasured = (externalLogs || []).find((e) => e.entryType === 'measured');
    const latestExternal = (externalLogs || [])[0];

    const avgSteps = recent.length
      ? Math.round(recent.reduce((s, l) => s + (l.activity?.steps || 0), 0) / recent.length)
      : 0;
    const avgSleep = recent.length
      ? (recent.reduce((s, l) => s + (l.sleep?.hours || 0), 0) / recent.length).toFixed(1)
      : '0.0';
    const avgEx = recent.length
      ? Math.round(recent.reduce((s, l) => s + (l.activity?.exerciseMinutes || 0), 0) / recent.length)
      : 0;

    return [
      {
        id: 'endurance',
        title: 'Stamina & Daily Fitness',
        indicatorScore: Math.round(avg.activity * 0.65 + avg.hydration * 0.2 + avg.sleep * 0.15),
        dataType: 'Estimated from Habits',
        driverSummary: `7-day avg: ${avgSteps.toLocaleString()} steps & ${avgEx} min exercise/day`,
        internalLink: 'Supported by Heart, Blood Flow & Lungs',
        possibleExternalChange:
          avg.activity >= 72
            ? 'Regular walking and exercise help climbing stairs and daily errands feel easier.'
            : 'Moving a little more each day can gradually build better everyday stamina.',
        measuredNote: latestExternal?.enduranceRating
          ? `How you rated your stamina: ${latestExternal.enduranceRating}/10 (${latestExternal.date})`
          : 'You haven’t rated your stamina yet.'
      },
      {
        id: 'strength-recovery',
        title: 'Muscle Strength & Recovery',
        indicatorScore: Math.round(avg.nutrition * 0.4 + avg.sleep * 0.35 + avg.activity * 0.25),
        dataType: 'Estimated from Habits',
        driverSummary: `Food & protein + Sleep habits`,
        internalLink: 'Supported by Digestion, Muscles & Sleep',
        possibleExternalChange:
          avg.nutrition >= 70 && avg.sleep >= 70
            ? 'Balanced meals and good sleep help your muscles bounce back cleanly after activity.'
            : 'Short sleep or low protein can leave your body feeling stiff or sore longer.',
        measuredNote: latestExternal?.strengthFeel
          ? `Your note: "${latestExternal.strengthFeel}"`
          : 'Add a quick note below about how your body feels.'
      },
      {
        id: 'energy-performance',
        title: 'Daytime Energy & Focus',
        indicatorScore: Math.round(avg.sleep * 0.35 + avg.hydration * 0.25 + avg.mental * 0.25 + avg.nutrition * 0.15),
        dataType: 'Estimated from Habits',
        driverSummary: `Water, sleep, food & stress balance`,
        internalLink: 'Supported by Brain, Digestion & Hydration',
        possibleExternalChange:
          avg.sleep >= 70 && avg.hydration >= 70
            ? 'Helps keep your energy steady through the afternoon without heavy crashes.'
            : 'Low water, short sleep, or high stress often show up as afternoon tiredness.',
        measuredNote: latestExternal?.energyRating
          ? `How you rated your energy: ${latestExternal.energyRating}/10 (${latestExternal.date})`
          : 'You haven’t rated your energy yet.'
      },
      {
        id: 'body-composition',
        title: 'Weight & Body Measurements',
        indicatorScore: Math.round(avg.nutrition * 0.45 + avg.activity * 0.4 + avg.sleep * 0.15),
        dataType: latestMeasured ? 'Real Measurement + Habits' : 'Estimated from Habits',
        driverSummary: `Profile weight: ${profile?.weightKg || '--'} kg`,
        internalLink: 'Shaped slowly over weeks by food, movement & sleep',
        possibleExternalChange:
          'Healthy weight and fitness changes happen gradually over weeks of steady habits — never overnight.',
        measuredNote: latestMeasured
          ? `Real measurement (${latestMeasured.date}): ${latestMeasured.weightKg} kg${latestMeasured.waistCm ? `, Waist ${latestMeasured.waistCm} cm` : ''}${latestMeasured.restingHrBpm ? `, Resting pulse ${latestMeasured.restingHrBpm} bpm` : ''}`
          : 'Log your actual scale weight or waist measurement below to track real progress.'
      },
      {
        id: 'sleep-recovery-pattern',
        title: 'Sleep & Morning Freshness',
        indicatorScore: avg.sleep,
        dataType: 'Your Sleep Log + Estimate',
        driverSummary: `7-day avg sleep: ${avgSleep} hrs/night`,
        internalLink: 'Supported by Brain & Calmer Heart Rate',
        possibleExternalChange:
          Number(avgSleep) >= 7
            ? 'Steady 7+ hour nights help you wake up clearer and calmer.'
            : 'Short sleep over several nights can make mornings feel heavy and slow.',
        measuredNote: latestExternal?.sleepRecoveryNotes
          ? `Your note: "${latestExternal.sleepRecoveryNotes}"`
          : 'No sleep freshness note logged yet.'
      }
    ];
  }

  return {
    getResolvedNutrition,
    scoreDayPillars,
    classifyState,
    analyzeBodySystems,
    computeAveragePillars,
    generateRecommendations,
    buildLiveImpactAnalysis,
    analyzeExternalDomains
  };
})();
