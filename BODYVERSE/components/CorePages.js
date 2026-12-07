/**
 * BODYVERSE - Core Simple Pages:
 * 1. HomePage (DashboardPage) - Essential daily overview & friendly next actions
 * 2. MyBodyPage (DigitalBodyPage) - Interactive 6-system body explorer + integrated Habit Impact & Connections
 * 3. LogTodayPage (TrackerPage) - Smart Nutrition Analysis + Water, Movement, Sleep & Mood
 */

window.BodyverseCorePages = (function () {
  const { useState, useEffect } = React;
  const { Icon } = window.BodyverseIcons;
  const { AnatomyTwinSVG } = window.BodyverseAnatomy;
  const { LineTrendChart } = window.BodyverseCharts;
  const { SmartNutritionCard } = window.BodyverseNutritionUI;
  const { SYSTEMS, SYSTEM_ORDER } = window.BodyverseData;
  const Engine = window.BodyverseEngine;

  /* ========================================================================
     1. HOME PAGE (CLEAN OVERVIEW)
     ======================================================================== */
  function DashboardPage({ profile, dailyLogs, onNavigate }) {
    const [showTrends, setShowTrends] = useState(false);

    const latestLog = dailyLogs[0] || window.BodyverseStorage.createEmptyDailyLog(null, profile);
    const analysis = Engine.analyzeBodySystems(latestLog, profile, dailyLogs);
    const recs = Engine.generateRecommendations(latestLog, profile, dailyLogs);
    const nut = analysis.nutritionSummary;

    const overallState = Engine.classifyState(analysis.pillars.overall);
    const waterTarget = latestLog.hydration?.targetLiters || profile?.waterTargetLiters || 2.5;
    const waterPct = Math.min(100, Math.round(((latestLog.hydration?.waterLiters || 0) / waterTarget) * 100));

    const last7 = [...dailyLogs].slice(0, 7).reverse();
    const chartLabels = last7.map((l) => l.date.slice(5));
    const trendDatasets = [
      {
        label: 'Overall Balance',
        data: last7.map((l) => Engine.scoreDayPillars(l, profile).overall),
        borderColor: '#0d9488',
        backgroundColor: 'rgba(13, 148, 136, 0.1)',
        fill: true,
        tension: 0.35
      },
      {
        label: 'Sleep',
        data: last7.map((l) => Engine.scoreDayPillars(l, profile).sleep),
        borderColor: '#7c3aed',
        tension: 0.35
      }
    ];

    return (
      <div className="space-y-6">
        {/* Friendly Greeting & Clear Next Actions */}
        <div className="bv-card-highlight rounded-3xl p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-bold border ${overallState.badgeClass}`}>
                Today’s Body Balance: {overallState.label}
              </span>
              <span className="text-xs text-slate-500">{latestLog.date}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Hi, {profile?.name || 'there'}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Here is a simple look at how your meals, water, sleep, and movement are supporting your body today.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('tracker')}
              className="px-5 py-3 rounded-2xl bv-btn-primary font-bold text-sm flex items-center gap-2"
            >
              <Icon name="plus" size={17} />
              <span>Log Food & Habits</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('digital-body')}
              className="px-5 py-3 rounded-2xl bv-btn-secondary font-semibold text-sm flex items-center gap-2"
            >
              <Icon name="eye" size={17} className="text-teal-600" />
              <span>Explore My Body</span>
            </button>
          </div>
        </div>

        {/* 5 Simple Daily Essentials */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
          {/* Food */}
          <button
            type="button"
            onClick={() => onNavigate('tracker')}
            className="bv-card rounded-2xl p-4 text-left hover:border-teal-400 transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500">Food Today</span>
              <Icon name="utensils" size={17} className="text-emerald-600" />
            </div>
            <div className="text-xl font-extrabold text-slate-900">
              {nut.hasLoggedMeals ? `${nut.totalCalories} kcal` : 'Not logged'}
            </div>
            <p className="text-xs text-slate-600 mt-1">
              {nut.hasLoggedMeals
                ? `${nut.totalProtein}g protein • ${nut.totalCarbs}g carbs`
                : 'Tap to add your meals'}
            </p>
          </button>

          {/* Water */}
          <button
            type="button"
            onClick={() => onNavigate('tracker')}
            className="bv-card rounded-2xl p-4 text-left hover:border-teal-400 transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500">Water</span>
              <Icon name="droplets" size={17} className="text-sky-600" />
            </div>
            <div className="text-xl font-extrabold text-slate-900">
              {latestLog.hydration?.waterLiters} <span className="text-xs font-normal text-slate-500">/ {waterTarget} L</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-slate-200 mt-2 overflow-hidden">
              <div className="h-full rounded-full bg-sky-500" style={{ width: `${waterPct}%` }} />
            </div>
          </button>

          {/* Movement */}
          <button
            type="button"
            onClick={() => onNavigate('tracker')}
            className="bv-card rounded-2xl p-4 text-left hover:border-teal-400 transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500">Movement</span>
              <Icon name="flame" size={17} className="text-blue-600" />
            </div>
            <div className="text-xl font-extrabold text-slate-900">
              {(latestLog.activity?.steps || 0).toLocaleString()} <span className="text-xs font-normal text-slate-500">steps</span>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              {latestLog.activity?.exerciseMinutes} min exercise
            </p>
          </button>

          {/* Sleep */}
          <button
            type="button"
            onClick={() => onNavigate('tracker')}
            className="bv-card rounded-2xl p-4 text-left hover:border-teal-400 transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500">Sleep</span>
              <Icon name="moon" size={17} className="text-violet-600" />
            </div>
            <div className="text-xl font-extrabold text-slate-900">
              {latestLog.sleep?.hours} <span className="text-xs font-normal text-slate-500">hrs</span>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              Quality: {latestLog.sleep?.quality}
            </p>
          </button>

          {/* Mood & Stress */}
          <button
            type="button"
            onClick={() => onNavigate('tracker')}
            className="bv-card rounded-2xl p-4 text-left hover:border-teal-400 transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500">Mood & Stress</span>
              <Icon name="smile" size={17} className="text-rose-500" />
            </div>
            <div className="text-xl font-extrabold text-slate-900">
              {latestLog.mental?.mood || 'Okay'}
            </div>
            <p className="text-xs text-slate-600 mt-1">
              Stress: {latestLog.mental?.stressLevel}/10
            </p>
          </button>
        </div>

        {/* What You Can Do Today (Top 3 Plain-English Tips) */}
        <div className="bv-card rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Simple Ways to Help Your Body Today</h2>
              <p className="text-xs text-slate-500">Chosen automatically from what you logged today</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('recommendations')}
              className="text-xs font-bold text-teal-700 hover:underline"
            >
              See all tips →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {recs.slice(0, 3).map((rec) => (
              <div key={rec.id} className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700">
                    {rec.pillar}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900">{rec.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{rec.action}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Optional Expandable Weekly Chart (Hidden by default for simplicity) */}
        <div className="bv-card rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Want to see your 7-day trend?</h3>
              <p className="text-xs text-slate-500">Optional overview of how your balance changed this week</p>
            </div>
            <button
              type="button"
              onClick={() => setShowTrends(!showTrends)}
              className="px-3.5 py-2 rounded-xl bv-btn-secondary text-xs font-semibold flex items-center gap-1.5"
            >
              <span>{showTrends ? 'Hide Chart' : 'Show Weekly Chart'}</span>
              <Icon name={showTrends ? 'chevronUp' : 'chevronDown'} size={14} />
            </button>
          </div>
          {showTrends && (
            <div className="mt-4 pt-4 border-t border-slate-200">
              <LineTrendChart labels={chartLabels} datasets={trendDatasets} height={210} />
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ========================================================================
     2. MY BODY – INTERACTIVE BODY VISUALIZATION (+ HABIT IMPACT & CONNECTIONS)
     ======================================================================== */
  function DigitalBodyPage({ profile, dailyLogs, onNavigate }) {
    const { ImpactMapSection, ConnectionsSection } = window.BodyverseInnovationPages;
    const baseLog = dailyLogs[0] || window.BodyverseStorage.createEmptyDailyLog(null, profile);

    const [subTab, setSubTab] = useState('systems'); // 'systems' | 'impact' | 'connections'
    const [selectedSystem, setSelectedSystem] = useState('cardiovascular');
    const [simMode, setSimMode] = useState(false);
    const [simOverrides, setSimOverrides] = useState({
      waterLiters: baseLog.hydration?.waterLiters ?? 2.0,
      sleepHours: baseLog.sleep?.hours ?? 7.0,
      steps: baseLog.activity?.steps ?? 7000,
      stressLevel: baseLog.mental?.stressLevel ?? 5,
      sedentaryHours: baseLog.activity?.sedentaryHours ?? 8.0
    });

    useEffect(() => {
      setSimOverrides({
        waterLiters: baseLog.hydration?.waterLiters ?? 2.0,
        sleepHours: baseLog.sleep?.hours ?? 7.0,
        steps: baseLog.activity?.steps ?? 7000,
        stressLevel: baseLog.mental?.stressLevel ?? 5,
        sedentaryHours: baseLog.activity?.sedentaryHours ?? 8.0
      });
    }, [baseLog.date, baseLog.updatedAt]);

    const effectiveLog = simMode
      ? {
          ...baseLog,
          hydration: { ...baseLog.hydration, waterLiters: Number(simOverrides.waterLiters) },
          sleep: { ...baseLog.sleep, hours: Number(simOverrides.sleepHours) },
          activity: {
            ...baseLog.activity,
            steps: Number(simOverrides.steps),
            sedentaryHours: Number(simOverrides.sedentaryHours)
          },
          mental: { ...baseLog.mental, stressLevel: Number(simOverrides.stressLevel) }
        }
      : baseLog;

    const analysis = Engine.analyzeBodySystems(effectiveLog, profile, dailyLogs);
    const sysMeta = SYSTEMS[selectedSystem];
    const sysInsight = analysis.insights[selectedSystem];

    return (
      <div className="space-y-6">
        {/* Header & Clear Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              My Body
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Explore the 6 systems inside your body, how daily habits affect them, and how they work together.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
            {[
              { id: 'systems', label: 'Explore 6 Systems' },
              { id: 'impact', label: 'How Habits Affect You' },
              { id: 'connections', label: 'How Systems Connect' }
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  subTab === t.id
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clear Honest Disclaimer Banner */}
        <div className="rounded-2xl bg-sky-50 border border-sky-200 px-4 py-3 flex items-start gap-2.5 text-xs text-sky-900">
          <Icon name="info" size={16} className="text-sky-600 mt-0.5" />
          <span>
            <strong>Estimated from your daily habits:</strong> Everything here shows helpful estimates based on what you logged (food, water, sleep, and steps) — not real-time medical or organ measurements.
          </span>
        </div>

        {subTab === 'systems' && (
          <div className="space-y-5">
            {/* Optional Try "What-If" Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSimMode(!simMode)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 ${
                  simMode
                    ? 'bg-teal-600 text-white border-teal-600'
                    : 'bv-btn-secondary'
                }`}
              >
                <Icon name="sliders" size={15} />
                <span>{simMode ? 'Testing "What-If" Changes (Click to reset)' : 'Test "What-If" Habit Changes'}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('tracker')}
                className="text-xs font-bold text-teal-700 hover:underline"
              >
                Update Today’s Food & Habits →
              </button>
            </div>

            {simMode && (
              <div className="bv-card-highlight rounded-2xl p-4 space-y-3">
                <div className="text-xs font-bold text-teal-900">
                  Move the sliders to see how changing a habit affects your body systems:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-xs">
                  <div>
                    <div className="flex justify-between text-slate-700 mb-1">
                      <span>Water</span>
                      <span className="font-bold text-teal-700">{simOverrides.waterLiters} L</span>
                    </div>
                    <input
                      type="range" min="0.5" max="4.0" step="0.1"
                      value={simOverrides.waterLiters}
                      onChange={(e) => setSimOverrides({ ...simOverrides, waterLiters: Number(e.target.value) })}
                      className="w-full bv-slider"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-700 mb-1">
                      <span>Sleep</span>
                      <span className="font-bold text-violet-700">{simOverrides.sleepHours} hrs</span>
                    </div>
                    <input
                      type="range" min="4.0" max="9.5" step="0.5"
                      value={simOverrides.sleepHours}
                      onChange={(e) => setSimOverrides({ ...simOverrides, sleepHours: Number(e.target.value) })}
                      className="w-full bv-slider"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-700 mb-1">
                      <span>Daily Steps</span>
                      <span className="font-bold text-blue-700">{simOverrides.steps.toLocaleString()}</span>
                    </div>
                    <input
                      type="range" min="1500" max="14000" step="500"
                      value={simOverrides.steps}
                      onChange={(e) => setSimOverrides({ ...simOverrides, steps: Number(e.target.value) })}
                      className="w-full bv-slider"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-700 mb-1">
                      <span>Sitting Hours</span>
                      <span className="font-bold text-amber-700">{simOverrides.sedentaryHours} hrs</span>
                    </div>
                    <input
                      type="range" min="2" max="13" step="0.5"
                      value={simOverrides.sedentaryHours}
                      onChange={(e) => setSimOverrides({ ...simOverrides, sedentaryHours: Number(e.target.value) })}
                      className="w-full bv-slider"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-700 mb-1">
                      <span>Stress</span>
                      <span className="font-bold text-rose-700">{simOverrides.stressLevel}/10</span>
                    </div>
                    <input
                      type="range" min="1" max="10" step="1"
                      value={simOverrides.stressLevel}
                      onChange={(e) => setSimOverrides({ ...simOverrides, stressLevel: Number(e.target.value) })}
                      className="w-full bv-slider"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Interactive Body + Selected System Plain-English Details */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Body Illustration */}
              <div className="lg:col-span-5 bv-card rounded-3xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {simMode ? 'What-If Preview' : `Based on ${effectiveLog.date}`}
                    </span>
                    <h2 className="text-base font-bold text-slate-900">Tap any system to explore</h2>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full border font-semibold ${sysInsight.state.badgeClass}`}>
                    {sysInsight.state.shortLabel}
                  </span>
                </div>

                <AnatomyTwinSVG
                  selectedSystem={selectedSystem}
                  highlightedSystems={[selectedSystem, ...sysMeta.connectedSystems.map((c) => c.id)]}
                  systemScores={analysis.systemScores}
                  onSelectSystem={setSelectedSystem}
                  showStatusDots={true}
                />
              </div>

              {/* Right: Selected System Explanation */}
              <div className="lg:col-span-7 space-y-4">
                <div className="bv-card rounded-3xl p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: sysMeta.accentHex }}
                        />
                        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">{sysMeta.name}</h2>
                      </div>
                      <p className="text-xs sm:text-sm text-teal-700 font-semibold mt-0.5">{sysMeta.tagline}</p>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${sysInsight.state.badgeClass}`}>
                      Estimated Status: {sysInsight.state.label}
                    </span>
                  </div>

                  {/* 1. Basic Function */}
                  <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      What It Does
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed">{sysMeta.basicFunction}</p>
                  </div>

                  {/* 2. Personalized Insight */}
                  <div className="rounded-2xl bg-teal-50/80 border border-teal-200 p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-teal-800 mb-1">
                      Based on Your Habits Today
                    </h3>
                    <p className="text-sm text-slate-800 font-medium leading-relaxed mb-2">{sysInsight.userInsight}</p>
                    <ul className="space-y-1.5">
                      {sysInsight.possibleResponses.map((resp, idx) => (
                        <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                          <span className="text-teal-600 font-bold">•</span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 3. How Daily Habits Affect It + What To Do */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Daily Habits That Affect It
                      </h3>
                      <ul className="space-y-1.5 text-xs text-slate-700">
                        {sysMeta.influencingFactors.map((f, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-teal-600 font-bold">•</span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2">
                        Simple Tips for You
                      </h3>
                      <ul className="space-y-2 text-xs text-slate-800">
                        {sysInsight.recommendations.map((rec, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Icon name="checkCircle" size={14} className="text-emerald-600 mt-0.5" />
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* 4. Connected Systems */}
                <div className="bv-card rounded-3xl p-5">
                  <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <Icon name="network" size={16} className="text-teal-600" />
                    <span>Connected Body Systems (Click any to switch)</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {sysMeta.connectedSystems.map((conn) => {
                      const target = SYSTEMS[conn.id];
                      const targetState = Engine.classifyState(analysis.systemScores[conn.id]);
                      return (
                        <button
                          key={conn.id}
                          type="button"
                          onClick={() => setSelectedSystem(conn.id)}
                          className="text-left rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-500 p-3 transition-all"
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: target.accentHex }} />
                              {target.name}
                            </span>
                            <span className="text-[11px] font-semibold text-slate-500">
                              {targetState.shortLabel}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 leading-relaxed">{conn.reason}</p>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-3">{sysMeta.educationalNote}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {subTab === 'impact' && <ImpactMapSection profile={profile} dailyLogs={dailyLogs} />}
        {subTab === 'connections' && <ConnectionsSection profile={profile} dailyLogs={dailyLogs} />}
      </div>
    );
  }

  /* ========================================================================
     3. LOG TODAY (SMART NUTRITION + SIMPLE DAILY HABITS)
     ======================================================================== */
  function TrackerPage({ profile, dailyLogs, onSaveLog, onNavigate }) {
    const todayStr = window.BodyverseData.daysAgoISO(0);
    const [selectedDate, setSelectedDate] = useState(dailyLogs[0]?.date || todayStr);

    const buildFormForDate = (dateStr) => {
      const found = dailyLogs.find((l) => l.date === dateStr);
      return found
        ? JSON.parse(JSON.stringify(found))
        : window.BodyverseStorage.createEmptyDailyLog(dateStr, profile);
    };

    const [form, setForm] = useState(() => buildFormForDate(selectedDate));

    useEffect(() => {
      setForm(buildFormForDate(selectedDate));
    }, [selectedDate]);

    const preview = Engine.analyzeBodySystems(form, profile, dailyLogs);
    const waterTarget = form.hydration?.targetLiters || profile?.waterTargetLiters || 2.5;
    const waterPct = Math.min(100, Math.round(((form.hydration?.waterLiters || 0) / Math.max(0.5, waterTarget)) * 100));

    const handleSubmit = (e) => {
      e.preventDefault();
      onSaveLog(form);
    };

    const addWater = (delta) => {
      const nextVal = Math.max(0, Math.min(6, Number((Number(form.hydration.waterLiters || 0) + delta).toFixed(2))));
      setForm({
        ...form,
        hydration: { ...form.hydration, waterLiters: nextVal }
      });
    };

    return (
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Log Your Day</h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Add your meals and daily habits below. Saving updates your body insights right away.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-2 bg-white border border-slate-300 rounded-xl px-3 py-2">
              <Icon name="calendar" size={16} className="text-teal-600" />
              <input
                type="date"
                value={selectedDate}
                max={todayStr}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="bg-transparent text-xs sm:text-sm text-slate-800 focus:outline-none"
              />
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* SMART NUTRITION ANALYSIS (NO MANUAL MACRO/SCORE INPUTS!) */}
          <SmartNutritionCard
            meals={form.meals || []}
            profile={profile}
            onChangeMeals={(nextMeals) => setForm({ ...form, meals: nextMeals })}
          />

          {/* 4 Simple Everyday Habit Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* WATER */}
            <div className="bv-card rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Icon name="droplets" size={18} className="text-sky-600" />
                    <span>Water Drunk Today</span>
                  </h2>
                  <p className="text-xs text-slate-500">Helps digestion, blood flow, and daytime focus</p>
                </div>
                <span className="text-xs font-bold text-sky-700">{waterPct}% of goal</span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Water (Litres)</label>
                  <input
                    type="number" step="any" min="0" max="8"
                    value={form.hydration.waterLiters}
                    onChange={(e) => setForm({ ...form, hydration: { ...form.hydration, waterLiters: Number(e.target.value) } })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Daily Goal (Litres)</label>
                  <input
                    type="number" step="any" min="1" max="6"
                    value={form.hydration.targetLiters}
                    onChange={(e) => setForm({ ...form, hydration: { ...form.hydration, targetLiters: Number(e.target.value) } })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm"
                  />
                </div>
              </div>

              <div className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full rounded-full bg-sky-500 transition-all" style={{ width: `${waterPct}%` }} />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-500">Quick add:</span>
                {[
                  { delta: 0.25, label: '+ 1 Glass (250ml)' },
                  { delta: 0.5, label: '+ 1 Bottle (500ml)' },
                  { delta: -0.25, label: '- 1 Glass' }
                ].map((btn) => (
                  <button
                    key={btn.label}
                    type="button"
                    onClick={() => addWater(btn.delta)}
                    className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-300 hover:border-sky-500 text-xs font-semibold text-slate-700"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            {/* MOVEMENT & SITTING */}
            <div className="bv-card rounded-2xl p-5 space-y-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Icon name="flame" size={18} className="text-blue-600" />
                  <span>Movement & Sitting</span>
                </h2>
                <p className="text-xs text-slate-500">Supports your heart, lungs, muscles, and joints</p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Approximate Steps</label>
                  <input
                    type="number" step="100" min="0" max="40000"
                    value={form.activity.steps}
                    onChange={(e) => setForm({ ...form, activity: { ...form.activity, steps: Number(e.target.value) } })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Exercise Minutes</label>
                  <input
                    type="number" min="0" max="300"
                    value={form.activity.exerciseMinutes}
                    onChange={(e) => setForm({ ...form, activity: { ...form.activity, exerciseMinutes: Number(e.target.value) } })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Activity Type</label>
                  <select
                    value={form.activity.exerciseType}
                    onChange={(e) => setForm({ ...form, activity: { ...form.activity, exerciseType: e.target.value } })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm"
                  >
                    <option value="None">Rest day / No workout</option>
                    <option value="Brisk Walk">Brisk Walk</option>
                    <option value="Running">Running / Jogging</option>
                    <option value="Strength Training">Gym / Strength</option>
                    <option value="Cycling">Cycling</option>
                    <option value="Yoga">Yoga / Stretching</option>
                    <option value="Sports">Sports / Games</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Hours Spent Sitting</label>
                  <input
                    type="number" step="any" min="0" max="18"
                    value={form.activity.sedentaryHours}
                    onChange={(e) => setForm({ ...form, activity: { ...form.activity, sedentaryHours: Number(e.target.value) } })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* SLEEP */}
            <div className="bv-card rounded-2xl p-5 space-y-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Icon name="moon" size={18} className="text-violet-600" />
                  <span>Last Night’s Sleep</span>
                </h2>
                <p className="text-xs text-slate-500">Helps your brain stay clear and muscles repair overnight</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Hours Slept</label>
                  <input
                    type="number" step="any" min="1" max="14"
                    value={form.sleep.hours}
                    onChange={(e) => setForm({ ...form, sleep: { ...form.sleep, hours: Number(e.target.value) } })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">How Restful Was It?</label>
                  <select
                    value={form.sleep.quality}
                    onChange={(e) => setForm({ ...form, sleep: { ...form.sleep, quality: e.target.value } })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm"
                  >
                    <option value="Excellent">Very restful</option>
                    <option value="Good">Good</option>
                    <option value="Fair">Okay / Light</option>
                    <option value="Poor">Tired / Disturbed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Bedtime Routine</label>
                  <select
                    value={form.sleep.consistency}
                    onChange={(e) => setForm({ ...form, sleep: { ...form.sleep, consistency: e.target.value } })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm"
                  >
                    <option value="Consistent">Usual bedtime</option>
                    <option value="Moderate">A little late</option>
                    <option value="Irregular">Very irregular</option>
                  </select>
                </div>
              </div>
            </div>

            {/* MOOD & STRESS */}
            <div className="bv-card rounded-2xl p-5 space-y-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Icon name="smile" size={18} className="text-rose-500" />
                  <span>Mood, Stress & Screens</span>
                </h2>
                <p className="text-xs text-slate-500">Stress affects your sleep, breathing, and digestion</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="flex justify-between text-slate-700 font-semibold mb-1">
                    <span>Stress Today (1 calm – 10 high)</span>
                    <span className="text-rose-600 font-bold">{form.mental.stressLevel}/10</span>
                  </div>
                  <input
                    type="range" min="1" max="10"
                    value={form.mental.stressLevel}
                    onChange={(e) => setForm({ ...form, mental: { ...form.mental, stressLevel: Number(e.target.value) } })}
                    className="w-full bv-slider"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-slate-700 font-semibold mb-1">
                    <span>Focus Today (1 low – 10 sharp)</span>
                    <span className="text-teal-700 font-bold">{form.mental.mentalFocus}/10</span>
                  </div>
                  <input
                    type="range" min="1" max="10"
                    value={form.mental.mentalFocus}
                    onChange={(e) => setForm({ ...form, mental: { ...form.mental, mentalFocus: Number(e.target.value) } })}
                    className="w-full bv-slider"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Overall Mood</label>
                  <select
                    value={form.mental.mood}
                    onChange={(e) => setForm({ ...form, mental: { ...form.mental, mood: e.target.value } })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm"
                  >
                    <option value="Energized">Energized</option>
                    <option value="Focused">Focused</option>
                    <option value="Calm">Calm</option>
                    <option value="Okay">Okay</option>
                    <option value="Tired">Tired</option>
                    <option value="Stressed">Stressed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Screen Time (Hours)</label>
                  <input
                    type="number" step="any" min="0" max="18"
                    value={form.mental.screenTimeHours}
                    onChange={(e) => setForm({ ...form, mental: { ...form.mental, screenTimeHours: Number(e.target.value) } })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Save Footer */}
          <div className="bv-card-highlight rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs sm:text-sm text-slate-700">
              <span className="font-bold text-slate-900">Quick preview:</span>{' '}
              Overall day balance is{' '}
              <strong className="text-teal-700">{Engine.classifyState(preview.pillars.overall).label}</strong>.
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bv-btn-primary text-sm font-bold flex items-center gap-2"
              >
                <Icon name="checkCircle" size={17} />
                <span>Save Today’s Log</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onSaveLog(form);
                  onNavigate('digital-body');
                }}
                className="px-4 py-3 rounded-xl bv-btn-secondary text-sm font-semibold flex items-center gap-1.5"
              >
                <span>Save & View My Body</span>
                <Icon name="arrowRight" size={15} />
              </button>
            </div>
          </div>
        </form>
      </div>
    );
  }

  return { DashboardPage, DigitalBodyPage, TrackerPage };
})();
