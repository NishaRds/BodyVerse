/**
 * BODYVERSE - Everyday Knowledge Base, 6 Body Systems, Habit Impact Scenarios & 14-Day Demo Data
 * Written in clear, friendly, everyday English for ordinary users.
 */

window.BodyverseData = (function () {
  const SYSTEM_ORDER = [
    'cardiovascular',
    'respiratory',
    'muscular',
    'skeletal',
    'digestive',
    'nervous'
  ];

  const SYSTEMS = {
    cardiovascular: {
      id: 'cardiovascular',
      name: 'Cardiovascular System',
      shortName: 'Heart & Blood Flow',
      labelShort: 'Heart & Vessels',
      tagline: 'Heart & Blood Circulation',
      accent: '#e11d48',
      accentHex: '#e11d48',
      softBg: 'bg-rose-50',
      softBorder: 'border-rose-200',
      badgeClass: 'text-rose-700 bg-rose-50 border-rose-200',
      basicFunction:
        'Your heart pumps blood through your body to carry oxygen, water, and nutrients from your food to your muscles and brain.',
      influencingFactors: [
        'Daily walking and active movement',
        'Sitting still for many hours at a stretch',
        'Drinking enough water through the day',
        'Getting restful sleep at night',
        'Ongoing daily stress'
      ],
      connectedSystems: [
        {
          id: 'respiratory',
          reason: 'Your lungs bring fresh oxygen into your blood so your heart can pump it everywhere you need it.'
        },
        {
          id: 'muscular',
          reason: 'Active muscles need steady blood flow to keep moving and to recover after exercise.'
        },
        {
          id: 'nervous',
          reason: 'Your brain and nerves speed up your heartbeat when you are stressed and calm it down when you rest.'
        },
        {
          id: 'skeletal',
          reason: 'Walking and standing help blood flow smoothly through your legs while strengthening your bones.'
        }
      ],
      educationalNote:
        'Note: This is an estimate based on your daily habits (steps, water, sleep, and stress) — not a medical heart test.'
    },
    respiratory: {
      id: 'respiratory',
      name: 'Respiratory System',
      shortName: 'Lungs & Breathing',
      labelShort: 'Lungs',
      tagline: 'Breathing & Fresh Oxygen',
      accent: '#0284c7',
      accentHex: '#0284c7',
      softBg: 'bg-sky-50',
      softBorder: 'border-sky-200',
      badgeClass: 'text-sky-700 bg-sky-50 border-sky-200',
      basicFunction:
        'Your lungs bring fresh oxygen into your body when you breathe in and release stale air when you breathe out, giving your cells energy.',
      influencingFactors: [
        'Brisk walking, running, cycling, or sports',
        'Sitting hunched vs. standing and stretching',
        'Stress (which can make breathing fast and shallow)',
        'Staying hydrated through the day',
        'Good-quality sleep'
      ],
      connectedSystems: [
        {
          id: 'cardiovascular',
          reason: 'Your lungs pass oxygen straight into your blood, and your heart delivers it to the rest of your body.'
        },
        {
          id: 'muscular',
          reason: 'Your chest and belly muscles power every breath, and your leg/arm muscles use oxygen while moving.'
        },
        {
          id: 'nervous',
          reason: 'Calm breathing slows down stress signals in your brain, while high stress makes breathing faster.'
        }
      ],
      educationalNote:
        'Note: This reflects how your daily movement, posture breaks, and stress may support comfortable breathing.'
    },
    muscular: {
      id: 'muscular',
      name: 'Muscular System',
      shortName: 'Muscles',
      labelShort: 'Muscles',
      tagline: 'Strength, Movement & Recovery',
      accent: '#2563eb',
      accentHex: '#2563eb',
      softBg: 'bg-blue-50',
      softBorder: 'border-blue-200',
      badgeClass: 'text-blue-700 bg-blue-50 border-blue-200',
      basicFunction:
        'Your muscles help you move, lift, walk, and keep good posture every day. After activity, they repair and grow stronger while you rest.',
      influencingFactors: [
        'Daily exercise, walking, and strength activity',
        'Eating enough protein-rich foods (dal, eggs, curd, paneer, fish, chicken)',
        'Getting enough sleep so muscles can recover',
        'Drinking water to avoid cramps and tiredness',
        'Long sitting hours that cause stiffness'
      ],
      connectedSystems: [
        {
          id: 'skeletal',
          reason: 'Your muscles pull on your bones to move your joints and protect your spine and knees.'
        },
        {
          id: 'digestive',
          reason: 'Food digested in your stomach gives your muscles the protein and energy they need to repair.'
        },
        {
          id: 'nervous',
          reason: 'Nerves tell your muscles when to move, and deep sleep helps muscles feel fresh the next morning.'
        },
        {
          id: 'cardiovascular',
          reason: 'Blood flow brings oxygen to working muscles and helps clear away soreness after exercise.'
        }
      ],
      educationalNote:
        'Note: Based on your logged movement, meals, and sleep — this does not directly measure muscle size.'
    },
    skeletal: {
      id: 'skeletal',
      name: 'Skeletal System',
      shortName: 'Bones & Joints',
      labelShort: 'Bones & Joints',
      tagline: 'Body Frame, Posture & Joint Support',
      accent: '#475569',
      accentHex: '#64748b',
      softBg: 'bg-slate-100',
      softBorder: 'border-slate-300',
      badgeClass: 'text-slate-700 bg-slate-100 border-slate-300',
      basicFunction:
        'Your bones and joints form your body’s frame, protect your organs, and let you stand tall, walk, and bend smoothly.',
      influencingFactors: [
        'Weight-bearing movement like walking and climbing stairs',
        'Sitting in one place for too long',
        'Eating nutrient-rich foods (milk, curd, greens, nuts, dal)',
        'Drinking enough water for joint comfort',
        'Regular sleep for daily tissue upkeep'
      ],
      connectedSystems: [
        {
          id: 'muscular',
          reason: 'Strong muscles support your joints and reduce strain on your lower back and knees.'
        },
        {
          id: 'digestive',
          reason: 'Your digestive system absorbs calcium, protein, and vitamins from meals to keep bones healthy.'
        },
        {
          id: 'cardiovascular',
          reason: 'Gentle daily movement keeps blood and joint fluids flowing around your hips, knees, and spine.'
        }
      ],
      educationalNote:
        'Note: Estimated from your daily steps, sitting time, and meals — not a bone scan or medical measurement.'
    },
    digestive: {
      id: 'digestive',
      name: 'Digestive System',
      shortName: 'Digestion & Food Fuel',
      labelShort: 'Digestion',
      tagline: 'Turning Food & Water into Daily Energy',
      accent: '#059669',
      accentHex: '#059669',
      softBg: 'bg-emerald-50',
      softBorder: 'border-emerald-200',
      badgeClass: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      basicFunction:
        'Your stomach and gut break down the meals you eat into energy, protein, vitamins, and water that power every part of your body.',
      influencingFactors: [
        'What you eat: whole home-cooked meals vs. heavy fried or sugary snacks',
        'Drinking enough water throughout the day',
        'Eating regular meals instead of skipping',
        'Daily stress (which can upset your stomach)',
        'Light walking after meals instead of sitting right away'
      ],
      connectedSystems: [
        {
          id: 'muscular',
          reason: 'Protein and carbs from your meals fuel your workouts and help sore muscles recover.'
        },
        {
          id: 'nervous',
          reason: 'Your brain and gut talk constantly — high stress can slow digestion or affect your appetite.'
        },
        {
          id: 'cardiovascular',
          reason: 'Water and nutrients absorbed from food enter your bloodstream to keep your energy steady.'
        },
        {
          id: 'skeletal',
          reason: 'Healthy digestion helps your body absorb calcium and minerals needed for strong bones.'
        }
      ],
      educationalNote:
        'Note: Estimated from the meals, water, and stress you log — not a medical gut check.'
    },
    nervous: {
      id: 'nervous',
      name: 'Nervous System',
      shortName: 'Brain, Sleep & Focus',
      labelShort: 'Brain & Nerves',
      tagline: 'Focus, Mood, Stress & Sleep',
      accent: '#7c3aed',
      accentHex: '#7c3aed',
      softBg: 'bg-violet-50',
      softBorder: 'border-violet-200',
      badgeClass: 'text-violet-700 bg-violet-50 border-violet-200',
      basicFunction:
        'Your brain and nerves control your focus, mood, stress response, coordination, and sleep cycle — helping everything in your body stay in sync.',
      influencingFactors: [
        'How many hours you sleep and how regular your bedtime is',
        'Daily stress level and emotional mood',
        'Hours spent looking at phone or laptop screens',
        'Drinking water and eating balanced meals for steady brain energy',
        'Daily movement to clear stress and boost mood'
      ],
      connectedSystems: [
        {
          id: 'muscular',
          reason: 'Your brain sends signals to move your muscles, and good sleep helps your body feel coordinated.'
        },
        {
          id: 'cardiovascular',
          reason: 'When stress is high, your nerves make your heart work harder; calm rest lets it relax.'
        },
        {
          id: 'digestive',
          reason: 'Stress and irregular sleep often affect hunger, cravings, and stomach comfort.'
        },
        {
          id: 'respiratory',
          reason: 'Slow, deep breathing signals your brain to calm down and lower tension.'
        }
      ],
      educationalNote:
        'Note: Based on your sleep, stress, mood, and screen time — helps show your mental rest and focus load.'
    }
  };

  // Plain-English Lifestyle Impact Scenarios
  const IMPACT_SCENARIOS = [
    {
      id: 'insufficient-sleep',
      title: 'Sleeping Only 5 Hours',
      category: 'Sleep',
      badge: 'Common Habit 1',
      severity: 'caution',
      lifestyleActivity:
        'Sleeping only 5 hours at night, with irregular bedtimes or screens right before bed.',
      affectedSystems: ['nervous', 'muscular', 'cardiovascular'],
      internalResponse:
        'Your brain gets less deep rest overnight, stress signals stay higher the next day, and tired muscles do not fully repair.',
      externalEffects: [
        'Feeling sleepy and heavy in the morning',
        'Slower focus and trouble concentrating at work or study',
        'Workouts or stairs feel harder than usual'
      ],
      recommendation:
        'Aim for 7 to 8 hours of sleep and put screens away 30–45 minutes before bed.',
      metricsPreview: { sleep: '5.0 hrs', focus: 'Low', recovery: 'Tired' }
    },
    {
      id: 'low-water',
      title: 'Not Drinking Enough Water',
      category: 'Water',
      badge: 'Common Habit 2',
      severity: 'caution',
      lifestyleActivity:
        'Drinking around 1 litre of water across a busy day instead of your usual 2.5+ litre goal.',
      affectedSystems: ['digestive', 'cardiovascular', 'muscular'],
      internalResponse:
        'Your body has less fluid to keep blood flowing easily, digestion slows down, and muscles tire faster.',
      externalEffects: [
        'Dry mouth, thirst, or mild afternoon headache',
        'Feeling sluggish and getting tired sooner during exercise',
        'Dip in afternoon alertness'
      ],
      recommendation:
        'Keep a water bottle nearby and sip regularly from morning through evening.',
      metricsPreview: { water: '1.1 L', hydration: 'Low', comfort: 'Tired' }
    },
    {
      id: 'regular-activity',
      title: 'Daily Walking & Exercise',
      category: 'Movement',
      badge: 'Healthy Habit',
      severity: 'positive',
      lifestyleActivity:
        'Walking 8,500+ steps and doing 35–40 minutes of brisk walking, cycling, or exercise.',
      affectedSystems: ['cardiovascular', 'respiratory', 'muscular', 'nervous', 'skeletal'],
      internalResponse:
        'Your heart pumps more smoothly, your lungs take in oxygen more easily, muscles stay strong, and your brain releases mood-boosting chemicals.',
      externalEffects: [
        'Climbing stairs feels easier with less breathlessness',
        'Steadier energy through the day',
        'Better mood and deeper sleep at night'
      ],
      recommendation:
        'Keep up your daily movement routine and pair active days with good sleep and protein-rich meals.',
      metricsPreview: { steps: '9,000+', workout: '40 min', trend: 'Strong' }
    },
    {
      id: 'unbalanced-nutrition',
      title: 'Skipping Balanced Meals or Protein',
      category: 'Food',
      badge: 'Common Habit 3',
      severity: 'caution',
      lifestyleActivity:
        'Eating mostly quick fried snacks or refined carbs with very little protein, dal, curd, or vegetables.',
      affectedSystems: ['digestive', 'muscular', 'nervous'],
      internalResponse:
        'Your blood energy spikes and drops quickly, your gut works harder on heavy oils, and muscles miss the protein needed for repair.',
      externalEffects: [
        'Mid-afternoon energy crashes and cravings',
        'Slower recovery and feeling sore after activity',
        'Heavy stomach or foggy focus'
      ],
      recommendation:
        'Include a protein food (dal, eggs, curd, paneer, chicken, or fish) plus vegetables or fruit in your main meals.',
      metricsPreview: { protein: 'Low', balance: 'Uneven', energy: 'Up & Down' }
    },
    {
      id: 'prolonged-sitting',
      title: 'Sitting 10+ Hours at a Desk',
      category: 'Sitting',
      badge: 'Common Habit 4',
      severity: 'caution',
      lifestyleActivity:
        'Staying seated for 10+ hours studying or working with almost no standing or walking breaks.',
      affectedSystems: ['muscular', 'skeletal', 'cardiovascular'],
      internalResponse:
        'Leg muscles stay inactive so blood flow slows down, while your lower back, neck, and hips hold static pressure all day.',
      externalEffects: [
        'Stiff neck, shoulders, or lower back',
        'Heavy legs and feeling sluggish by evening',
        'Gradual loss of stamina over weeks'
      ],
      recommendation:
        'Stand up, stretch, or walk around for 3–5 minutes once every hour.',
      metricsPreview: { sitting: '10+ hrs', breaks: 'Very Few', posture: 'Stiff' }
    },
    {
      id: 'high-stress-screens',
      title: 'High Stress & Heavy Screen Time',
      category: 'Stress & Mood',
      badge: 'Common Habit 5',
      severity: 'caution',
      lifestyleActivity:
        'Feeling stressed (8/10) while spending 9+ hours looking at phones or laptops.',
      affectedSystems: ['nervous', 'cardiovascular', 'digestive', 'respiratory'],
      internalResponse:
        'Your body stays on high alert, breathing becomes shallow, heart rate stays slightly higher, and your stomach feels tense.',
      externalEffects: [
        'Mental tiredness, restlessness, or eye strain',
        'Trouble falling asleep even when tired',
        'Harder to stay calm and focused'
      ],
      recommendation:
        'Take a 10-minute screen-free walk or do 2 minutes of slow, deep breathing.',
      metricsPreview: { stress: 'High', screens: '9+ hrs', focus: 'Scattered' }
    }
  ];

  // How Body Systems Work Together
  const SYSTEM_PATHWAYS = [
    {
      id: 'exercise-synergy',
      title: 'How Exercise Connects Your Body',
      subtitle: '4 systems teaming up whenever you move',
      systems: ['cardiovascular', 'respiratory', 'muscular', 'nervous'],
      summary:
        'When you walk fast or exercise, your brain tells your muscles to move, your lungs pull in extra oxygen, and your heart pumps it straight to your muscles.',
      steps: [
        { system: 'nervous', role: 'Sends signals from your brain to get your muscles moving.' },
        { system: 'respiratory', role: 'Breathes faster and deeper to pull in fresh oxygen.' },
        { system: 'cardiovascular', role: 'Pumps oxygen-rich blood quickly to working muscles.' },
        { system: 'muscular', role: 'Uses that oxygen and food fuel to power your movement.' }
      ],
      whyTogether:
        'Stamina comes from teamwork — your muscles, heart, lungs, and brain all support each other.'
    },
    {
      id: 'sleep-recovery',
      title: 'How Sleep Helps You Recover',
      subtitle: 'Overnight repair for brain, heart, and muscles',
      systems: ['nervous', 'muscular', 'cardiovascular'],
      summary:
        'Good sleep lets your brain rest, lowers daily heart strain, and gives your muscles quiet time to repair.',
      steps: [
        { system: 'nervous', role: 'Clears mental fatigue, calms stress, and resets your focus.' },
        { system: 'muscular', role: 'Repairs tired muscle fibers after walking or workouts.' },
        { system: 'cardiovascular', role: 'Rests smoothly with a slower nighttime heart rate.' }
      ],
      whyTogether:
        'Too little sleep keeps stress high, which slows down muscle and heart recovery the next day.'
    },
    {
      id: 'nutrition-fueling',
      title: 'How Food Fuels Muscles & Bones',
      subtitle: 'From your plate to your strength',
      systems: ['digestive', 'muscular', 'skeletal'],
      summary:
        'Balanced meals (like chapati, dal, sabzi, curd, eggs, or fish) are broken down in your gut to rebuild muscles and keep bones strong.',
      steps: [
        { system: 'digestive', role: 'Breaks down meals into protein, carbs, healthy fats, and minerals.' },
        { system: 'muscular', role: 'Uses protein and carbs to build strength and keep energy steady.' },
        { system: 'skeletal', role: 'Uses calcium, minerals, and protein to keep bones sturdy.' }
      ],
      whyTogether:
        'Exercise alone isn’t enough — your muscles and bones rely on the food your stomach absorbs.'
    },
    {
      id: 'movement-posture',
      title: 'Walking Breaks vs. Long Sitting',
      subtitle: 'Keeping joints, muscles, and blood flowing',
      systems: ['muscular', 'skeletal', 'cardiovascular'],
      summary:
        'Standing up and walking every hour activates your leg muscles, cushions your joints, and keeps blood moving smoothly.',
      steps: [
        { system: 'skeletal', role: 'Gets gentle movement so your spine and joints don’t feel stiff.' },
        { system: 'muscular', role: 'Leg muscles gently squeeze blood back up toward your heart.' },
        { system: 'cardiovascular', role: 'Maintains smooth circulation through your legs and feet.' }
      ],
      whyTogether:
        'Sitting still for hours affects your back, muscles, and circulation all at once.'
    },
    {
      id: 'hydration-gut-brain',
      title: 'How Water Helps Gut, Blood & Brain',
      subtitle: 'Why a few extra glasses make a real difference',
      systems: ['digestive', 'cardiovascular', 'nervous'],
      summary:
        'Drinking enough water keeps digestion smooth, helps blood move easily, and prevents afternoon brain fog.',
      steps: [
        { system: 'digestive', role: 'Helps break down food and keeps digestion comfortable.' },
        { system: 'cardiovascular', role: 'Keeps blood fluid levels healthy so your heart works easily.' },
        { system: 'nervous', role: 'Supports clear thinking, steady mood, and alertness.' }
      ],
      whyTogether:
        'Even mild dehydration can make your stomach feel sluggish and your mind feel tired.'
    }
  ];

  function daysAgoISO(daysAgo) {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function createDemoProfile() {
    return {
      name: 'Aarav Mehta',
      age: 23,
      heightCm: 175,
      weightKg: 71.5,
      gender: 'Male',
      fitnessGoal: 'Build Endurance & Recovery',
      activityLevel: 'Moderately Active',
      waterTargetLiters: 2.8,
      sleepTargetHours: 7.5,
      stepTarget: 8500,
      onboardedAt: daysAgoISO(14),
      isDemo: true
    };
  }

  function makeMeal(mealType, foodId, quantity = 1, cookingMethod = 'standard', extras = []) {
    return {
      id: `${mealType}-${foodId}-${Math.random().toString(36).slice(2, 7)}`,
      mealType,
      foodId,
      quantity,
      portionSize: 'regular',
      cookingMethod,
      extras
    };
  }

  // 14-day realistic Indian lifestyle demo dataset
  function createDemoDailyLogs() {
    const templates = [
      {
        daysAgo: 13,
        meals: [
          makeMeal('breakfast', 'tea_chai', 1),
          makeMeal('breakfast', 'biscuits', 4),
          makeMeal('snacks', 'samosa', 2, 'deep_fried'),
          makeMeal('dinner', 'maggi', 1),
          makeMeal('dinner', 'rice_white', 1)
        ],
        waterLiters: 1.4, steps: 3800, exerciseMinutes: 0, exerciseType: 'None', sedentaryHours: 10.5,
        sleepHours: 5.2, sleepQuality: 'Poor', sleepConsistency: 'Irregular',
        stressLevel: 8, mood: 'Tired', screenTimeHours: 10.0, mentalFocus: 4
      },
      {
        daysAgo: 12,
        meals: [
          makeMeal('breakfast', 'paratha_plain', 1, 'sauteed'),
          makeMeal('breakfast', 'tea_chai', 1),
          makeMeal('lunch', 'rice_white', 1),
          makeMeal('lunch', 'dal_tadka', 1),
          makeMeal('snacks', 'chips', 1),
          makeMeal('dinner', 'chapati', 2),
          makeMeal('dinner', 'aloo_gobi', 1)
        ],
        waterLiters: 1.5, steps: 4200, exerciseMinutes: 10, exerciseType: 'Stretching', sedentaryHours: 10.0,
        sleepHours: 5.5, sleepQuality: 'Poor', sleepConsistency: 'Irregular',
        stressLevel: 8, mood: 'Stressed', screenTimeHours: 9.5, mentalFocus: 5
      },
      {
        daysAgo: 11,
        meals: [
          makeMeal('breakfast', 'poha', 1),
          makeMeal('lunch', 'chapati', 2),
          makeMeal('lunch', 'dal_tadka', 1),
          makeMeal('lunch', 'curd', 1),
          makeMeal('snacks', 'banana', 1),
          makeMeal('dinner', 'rice_white', 1),
          makeMeal('dinner', 'sambar', 1)
        ],
        waterLiters: 1.8, steps: 5400, exerciseMinutes: 20, exerciseType: 'Brisk Walk', sedentaryHours: 9.0,
        sleepHours: 6.0, sleepQuality: 'Fair', sleepConsistency: 'Irregular',
        stressLevel: 7, mood: 'Okay', screenTimeHours: 8.5, mentalFocus: 5
      },
      {
        daysAgo: 10,
        meals: [
          makeMeal('breakfast', 'idli', 3, 'steamed', ['chutney']),
          makeMeal('breakfast', 'sambar', 1),
          makeMeal('lunch', 'chapati', 2),
          makeMeal('lunch', 'rajma', 1),
          makeMeal('lunch', 'green_salad', 1),
          makeMeal('snacks', 'almonds', 1),
          makeMeal('dinner', 'egg_omelette', 1),
          makeMeal('dinner', 'chapati', 2)
        ],
        waterLiters: 2.1, steps: 6800, exerciseMinutes: 30, exerciseType: 'Cycling', sedentaryHours: 8.2,
        sleepHours: 6.6, sleepQuality: 'Fair', sleepConsistency: 'Moderate',
        stressLevel: 6, mood: 'Focused', screenTimeHours: 7.5, mentalFocus: 6
      },
      {
        daysAgo: 9,
        meals: [
          makeMeal('breakfast', 'egg_boiled', 2, 'steamed'),
          makeMeal('breakfast', 'oats', 1),
          makeMeal('lunch', 'rice_white', 1),
          makeMeal('lunch', 'dal_tadka', 1),
          makeMeal('lunch', 'chicken_curry', 1),
          makeMeal('snacks', 'apple', 1),
          makeMeal('dinner', 'chapati', 2),
          makeMeal('dinner', 'mixed_veg', 1),
          makeMeal('dinner', 'curd', 1)
        ],
        waterLiters: 2.3, steps: 7600, exerciseMinutes: 35, exerciseType: 'Running', sedentaryHours: 7.5,
        sleepHours: 7.0, sleepQuality: 'Good', sleepConsistency: 'Moderate',
        stressLevel: 5, mood: 'Energized', screenTimeHours: 7.0, mentalFocus: 7
      },
      {
        daysAgo: 8,
        meals: [
          makeMeal('breakfast', 'dosa_masala', 1, 'sauteed'),
          makeMeal('lunch', 'biryani_chicken', 1),
          makeMeal('snacks', 'samosa', 1, 'deep_fried'),
          makeMeal('snacks', 'tea_chai', 1),
          makeMeal('dinner', 'chapati', 2),
          makeMeal('dinner', 'dal_tadka', 1)
        ],
        waterLiters: 1.7, steps: 4900, exerciseMinutes: 15, exerciseType: 'Mobility', sedentaryHours: 9.4,
        sleepHours: 5.8, sleepQuality: 'Fair', sleepConsistency: 'Irregular',
        stressLevel: 7, mood: 'Tired', screenTimeHours: 8.8, mentalFocus: 5
      },
      {
        daysAgo: 7,
        meals: [
          makeMeal('breakfast', 'besan_chilla', 2),
          makeMeal('breakfast', 'curd', 1),
          makeMeal('lunch', 'chapati', 3),
          makeMeal('lunch', 'palak_paneer', 1),
          makeMeal('lunch', 'green_salad', 1),
          makeMeal('snacks', 'peanuts', 1),
          makeMeal('snacks', 'banana', 1),
          makeMeal('dinner', 'khichdi', 1, 'standard', ['ghee']),
          makeMeal('dinner', 'buttermilk', 1)
        ],
        waterLiters: 2.4, steps: 8400, exerciseMinutes: 40, exerciseType: 'Strength Training', sedentaryHours: 7.0,
        sleepHours: 7.4, sleepQuality: 'Good', sleepConsistency: 'Consistent',
        stressLevel: 5, mood: 'Calm', screenTimeHours: 6.2, mentalFocus: 7
      },
      {
        daysAgo: 6,
        meals: [
          makeMeal('breakfast', 'idli', 3, 'steamed'),
          makeMeal('breakfast', 'sambar', 1),
          makeMeal('breakfast', 'egg_boiled', 2),
          makeMeal('lunch', 'rice_brown', 1),
          makeMeal('lunch', 'chole', 1),
          makeMeal('lunch', 'raita', 1),
          makeMeal('snacks', 'papaya', 1),
          makeMeal('dinner', 'chapati', 2),
          makeMeal('dinner', 'fish_grilled', 1),
          makeMeal('dinner', 'stir_fry_veg', 1)
        ],
        waterLiters: 2.5, steps: 8900, exerciseMinutes: 35, exerciseType: 'Brisk Walk', sedentaryHours: 7.2,
        sleepHours: 7.5, sleepQuality: 'Good', sleepConsistency: 'Consistent',
        stressLevel: 4, mood: 'Energized', screenTimeHours: 6.5, mentalFocus: 8
      },
      {
        daysAgo: 5,
        meals: [
          makeMeal('breakfast', 'moong_chilla', 2),
          makeMeal('breakfast', 'milk', 1),
          makeMeal('lunch', 'chapati', 2),
          makeMeal('lunch', 'dal_tadka', 1),
          makeMeal('lunch', 'chicken_grilled', 1),
          makeMeal('lunch', 'green_salad', 1),
          makeMeal('snacks', 'almonds', 1),
          makeMeal('snacks', 'orange', 1),
          makeMeal('dinner', 'rice_white', 1),
          makeMeal('dinner', 'sambar', 1),
          makeMeal('dinner', 'curd', 1)
        ],
        waterLiters: 2.7, steps: 9600, exerciseMinutes: 45, exerciseType: 'Running', sedentaryHours: 6.5,
        sleepHours: 7.8, sleepQuality: 'Excellent', sleepConsistency: 'Consistent',
        stressLevel: 4, mood: 'Motivated', screenTimeHours: 5.8, mentalFocus: 8
      },
      {
        daysAgo: 4,
        meals: [
          makeMeal('breakfast', 'poha', 1, 'standard', ['nuts_addon']),
          makeMeal('breakfast', 'egg_boiled', 2),
          makeMeal('lunch', 'chapati', 2),
          makeMeal('lunch', 'rajma', 1),
          makeMeal('lunch', 'curd', 1),
          makeMeal('snacks', 'apple', 1),
          makeMeal('dinner', 'paneer_bhurji', 1),
          makeMeal('dinner', 'chapati', 2),
          makeMeal('dinner', 'green_salad', 1)
        ],
        waterLiters: 2.4, steps: 7900, exerciseMinutes: 30, exerciseType: 'Yoga', sedentaryHours: 7.4,
        sleepHours: 7.2, sleepQuality: 'Good', sleepConsistency: 'Consistent',
        stressLevel: 4, mood: 'Calm', screenTimeHours: 6.4, mentalFocus: 8
      },
      {
        daysAgo: 3,
        meals: [
          makeMeal('breakfast', 'dosa_plain', 2),
          makeMeal('breakfast', 'sambar', 1),
          makeMeal('lunch', 'rice_white', 1),
          makeMeal('lunch', 'dal_tadka', 1),
          makeMeal('snacks', 'tea_chai', 1),
          makeMeal('snacks', 'biscuits', 3),
          makeMeal('dinner', 'chapati', 2),
          makeMeal('dinner', 'bhindi', 1)
        ],
        waterLiters: 1.9, steps: 6100, exerciseMinutes: 20, exerciseType: 'Brisk Walk', sedentaryHours: 8.6,
        sleepHours: 6.3, sleepQuality: 'Fair', sleepConsistency: 'Moderate',
        stressLevel: 6, mood: 'Okay', screenTimeHours: 8.0, mentalFocus: 6
      },
      {
        daysAgo: 2,
        meals: [
          makeMeal('breakfast', 'oats', 1, 'standard', ['nuts_addon']),
          makeMeal('breakfast', 'egg_boiled', 2),
          makeMeal('lunch', 'chapati', 3),
          makeMeal('lunch', 'chicken_curry', 1),
          makeMeal('lunch', 'green_salad', 1),
          makeMeal('snacks', 'banana', 1),
          makeMeal('snacks', 'curd', 1),
          makeMeal('dinner', 'dal_tadka', 1),
          makeMeal('dinner', 'rice_white', 1),
          makeMeal('dinner', 'mixed_veg', 1)
        ],
        waterLiters: 2.6, steps: 9300, exerciseMinutes: 45, exerciseType: 'Strength Training', sedentaryHours: 6.8,
        sleepHours: 7.6, sleepQuality: 'Good', sleepConsistency: 'Consistent',
        stressLevel: 4, mood: 'Energized', screenTimeHours: 6.0, mentalFocus: 8
      },
      {
        daysAgo: 1,
        meals: [
          makeMeal('breakfast', 'idli', 3, 'steamed'),
          makeMeal('breakfast', 'sambar', 1),
          makeMeal('breakfast', 'egg_boiled', 2),
          makeMeal('lunch', 'chapati', 2),
          makeMeal('lunch', 'palak_paneer', 1),
          makeMeal('lunch', 'dal_tadka', 1),
          makeMeal('lunch', 'green_salad', 1),
          makeMeal('snacks', 'almonds', 1),
          makeMeal('snacks', 'papaya', 1),
          makeMeal('dinner', 'fish_grilled', 1),
          makeMeal('dinner', 'rice_brown', 1),
          makeMeal('dinner', 'stir_fry_veg', 1)
        ],
        waterLiters: 2.8, steps: 10200, exerciseMinutes: 50, exerciseType: 'HIIT & Walk', sedentaryHours: 6.0,
        sleepHours: 7.9, sleepQuality: 'Excellent', sleepConsistency: 'Consistent',
        stressLevel: 3, mood: 'Focused', screenTimeHours: 5.5, mentalFocus: 9
      },
      {
        daysAgo: 0,
        meals: [
          makeMeal('breakfast', 'idli', 3, 'steamed', ['chutney']),
          makeMeal('breakfast', 'sambar', 1),
          makeMeal('lunch', 'chapati', 2),
          makeMeal('lunch', 'dal_tadka', 1),
          makeMeal('lunch', 'mixed_veg', 1),
          makeMeal('lunch', 'curd', 1),
          makeMeal('snacks', 'banana', 1),
          makeMeal('snacks', 'almonds', 1)
        ],
        waterLiters: 1.9, steps: 7100, exerciseMinutes: 30, exerciseType: 'Cycling', sedentaryHours: 8.2,
        sleepHours: 6.4, sleepQuality: 'Fair', sleepConsistency: 'Moderate',
        stressLevel: 6, mood: 'Focused', screenTimeHours: 7.4, mentalFocus: 7
      }
    ];

    const demoProfile = createDemoProfile();

    return templates.map((t) => {
      const date = daysAgoISO(t.daysAgo);
      const summary = window.BodyverseNutrition
        ? window.BodyverseNutrition.summarizeDailyMeals(t.meals, demoProfile)
        : null;

      return {
        id: `log-${date}`,
        date,
        meals: t.meals,
        nutrition: {
          mealsCount: summary ? summary.mealSlotCount : 3,
          calories: summary ? summary.totalCalories : 1850,
          proteinGrams: summary ? summary.totalProtein : 70,
          carbsGrams: summary ? summary.totalCarbs : 240,
          fatsGrams: summary ? summary.totalFats : 55,
          fiberGrams: summary ? summary.totalFiber : 22,
          foodQuality: summary ? summary.foodQuality : 'Good',
          balanceStatus: summary ? summary.balanceStatus : 'Moderately Balanced'
        },
        hydration: {
          waterLiters: t.waterLiters,
          targetLiters: 2.8
        },
        activity: {
          steps: t.steps,
          exerciseMinutes: t.exerciseMinutes,
          exerciseType: t.exerciseType,
          sedentaryHours: t.sedentaryHours
        },
        sleep: {
          hours: t.sleepHours,
          quality: t.sleepQuality,
          consistency: t.sleepConsistency
        },
        mental: {
          stressLevel: t.stressLevel,
          mood: t.mood,
          screenTimeHours: t.screenTimeHours,
          mentalFocus: t.mentalFocus
        },
        updatedAt: new Date().toISOString()
      };
    });
  }

  function createDemoExternalLogs() {
    return [
      {
        id: 'ext-1',
        date: daysAgoISO(12),
        entryType: 'measured',
        weightKg: 72.4,
        restingHrBpm: 74,
        waistCm: 82.0,
        enduranceRating: 5,
        energyRating: 4,
        recoveryRating: 4,
        strengthFeel: 'Legs felt heavy after short sleep',
        sleepRecoveryNotes: 'Woke up tired during a busy week.'
      },
      {
        id: 'ext-2',
        date: daysAgoISO(6),
        entryType: 'user-reported',
        weightKg: 71.9,
        restingHrBpm: 69,
        waistCm: 81.5,
        enduranceRating: 7,
        energyRating: 7,
        recoveryRating: 7,
        strengthFeel: 'Felt steadier during 40-minute walks and workouts',
        sleepRecoveryNotes: 'Sleeping 7+ hours helped avoid afternoon tiredness.'
      },
      {
        id: 'ext-3',
        date: daysAgoISO(1),
        entryType: 'measured',
        weightKg: 71.5,
        restingHrBpm: 66,
        waistCm: 81.0,
        enduranceRating: 8,
        energyRating: 8,
        recoveryRating: 8,
        strengthFeel: 'Smoother recovery between workout days',
        sleepRecoveryNotes: 'Morning heart rate felt calmer after regular sleep and water.'
      }
    ];
  }

  return {
    SYSTEM_ORDER,
    SYSTEMS,
    IMPACT_SCENARIOS,
    SYSTEM_PATHWAYS,
    daysAgoISO,
    createDemoProfile,
    createDemoDailyLogs,
    createDemoExternalLogs
  };
})();
