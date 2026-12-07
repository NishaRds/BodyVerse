/**
 * BODYVERSE - Progress, Daily Tips & Profile Pages
 * Clean, plain-English UX with technical Human Digital Twin presentation note preserved cleanly.
 */

window.BodyverseInsightsPages = (function () {
  const { useState } = React;
  const { Icon } = window.BodyverseIcons;
  const { LineTrendChart, BarComparisonChart } = window.BodyverseCharts;
  const { SYSTEMS } = window.BodyverseData;
  const Engine = window.BodyverseEngine;

  /* ========================================================================
     4. PROGRESS PAGE (EVOLUTION OVER TIME + REAL MEASUREMENTS)
     ======================================================================== */
  function EvolutionPage({ profile, dailyLogs, externalLogs, onAddExternalLog, onDeleteLog, onNavigate }) {
    const { ExternalChangesSection } = window.BodyverseInnovationPages;
    const [tab, setTab] = useState('trends'); // 'trends' | 'measurements'
    const [range, setRange] = useState('14d');

    const sortedAsc = [...dailyLogs].reverse();
    const sliceCount = range === '7d' ? 7 : range === '14d' ? 14 : 30;
    const windowLogs = sortedAsc.slice(-sliceCount);

    const [compareA, setCompareA] = useState(dailyLogs[dailyLogs.length - 1]?.date || dailyLogs[0]?.date || '');
    const [compareB, setCompareB] = useState(dailyLogs[0]?.date || '');

    const logA = dailyLogs.find((l) => l.date === compareA) || dailyLogs[dailyLogs.length - 1];
    const logB = dailyLogs.find((l) => l.date === compareB) || dailyLogs[0];

    const labels = windowLogs.map((l) => l.date.slice(5));
    const evolutionDatasets = [
      {
        label: 'Overall Body Balance',
        data: windowLogs.map((l) => Engine.scoreDayPillars(l, profile).overall),
        borderColor: '#0d9488',
        backgroundColor: 'rgba(13, 148, 136, 0.1)',
        fill: true,
        tension: 0.35
      },
      {
        label: 'Sleep',
        data: windowLogs.map((l) => Engine.scoreDayPillars(l, profile).sleep),
        borderColor: '#7c3aed',
        tension: 0.35
      }
    ];

    const stepBarDatasets = [
      {
        label: 'Daily Steps',
        data: windowLogs.map((l) => l.activity?.steps || 0),
        backgroundColor: 'rgba(2, 132, 199, 0.72)',
        borderRadius: 6
      }
    ];

    const firstScore = windowLogs.length ? Engine.scoreDayPillars(windowLogs[0], profile).overall : 0;
    const latestScore = windowLogs.length ? Engine.scoreDayPillars(windowLogs[windowLogs.length - 1], profile).overall : 0;
    const evolutionDelta = latestScore - firstScore;
    const goodDays = windowLogs.filter((l) => Engine.scoreDayPillars(l, profile).overall >= 72).length;

    return (
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Your Progress</h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              See how your daily habits are changing over time and record real body measurements.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
            <button
              type="button"
              onClick={() => setTab('trends')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold ${
                tab === 'trends' ? 'bg-teal-600 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Habits Over Time
            </button>
            <button
              type="button"
              onClick={() => setTab('measurements')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold ${
                tab === 'measurements' ? 'bg-teal-600 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Measurements & How I Feel
            </button>
          </div>
        </div>

        {tab === 'measurements' ? (
          <ExternalChangesSection
            profile={profile}
            dailyLogs={dailyLogs}
            externalLogs={externalLogs}
            onAddExternalLog={onAddExternalLog}
          />
        ) : (
          <div className="space-y-6">
            {/* Time range buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">
                {[
                  { id: '7d', label: 'Last 7 Days' },
                  { id: '14d', label: 'Last 14 Days' },
                  { id: '30d', label: 'Last 30 Days' }
                ].map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRange(r.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border ${
                      range === r.id
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
              <span className="text-xs text-slate-500">
                {goodDays} of {windowLogs.length} days had strong daily habits
              </span>
            </div>

            {/* Simple 2-chart row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bv-card rounded-2xl p-5">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-base font-bold text-slate-900">Overall Habit Balance</h2>
                  <span className={`text-xs font-bold ${evolutionDelta >= 0 ? 'text-emerald-700' : 'text-amber-700'}`}>
                    {evolutionDelta >= 0 ? `Improving (+${evolutionDelta})` : `Slightly down (${evolutionDelta})`}
                  </span>
                </div>
                <LineTrendChart labels={labels} datasets={evolutionDatasets} height={220} />
              </div>

              <div className="lg:col-span-5 bv-card rounded-2xl p-5">
                <h2 className="text-base font-bold text-slate-900 mb-2">Daily Steps</h2>
                <BarComparisonChart labels={labels} datasets={stepBarDatasets} height={220} />
              </div>
            </div>

            {/* Compare Any Two Days */}
            {logA && logB && (
              <div className="bv-card rounded-3xl p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">Compare Any Two Days</h2>
                    <p className="text-xs text-slate-500">See what changed between an earlier day and a recent day</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <select
                      value={logA.date}
                      onChange={(e) => setCompareA(e.target.value)}
                      className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-800"
                    >
                      {dailyLogs.map((l) => (
                        <option key={l.date} value={l.date}>First: {l.date}</option>
                      ))}
                    </select>
                    <span className="text-slate-400 font-bold">vs</span>
                    <select
                      value={logB.date}
                      onChange={(e) => setCompareB(e.target.value)}
                      className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-800"
                    >
                      {dailyLogs.map((l) => (
                        <option key={l.date} value={l.date}>Second: {l.date}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                  {[
                    { label: 'Water', a: logA.hydration?.waterLiters, b: logB.hydration?.waterLiters, unit: ' L' },
                    { label: 'Steps', a: logA.activity?.steps, b: logB.activity?.steps, unit: '' },
                    { label: 'Sleep', a: logA.sleep?.hours, b: logB.sleep?.hours, unit: ' hrs' },
                    { label: 'Calories', a: Engine.getResolvedNutrition(logA, profile).totalCalories, b: Engine.getResolvedNutrition(logB, profile).totalCalories, unit: ' kcal', neutral: true },
                    { label: 'Stress', a: logA.mental?.stressLevel, b: logB.mental?.stressLevel, unit: '/10', lowerBetter: true }
                  ].map((m) => {
                    const diff = Number((Number(m.b) - Number(m.a)).toFixed(1));
                    const improved = m.lowerBetter ? diff < 0 : diff > 0;
                    return (
                      <div key={m.label} className="rounded-2xl bg-slate-50 border border-slate-200 p-3">
                        <div className="text-slate-500 mb-1">{m.label}</div>
                        <div className="text-sm font-bold text-slate-900">
                          {m.a}{m.unit} → {m.b}{m.unit}
                        </div>
                        {!m.neutral && (
                          <div className={`text-[11px] font-semibold mt-1 ${diff === 0 ? 'text-slate-400' : improved ? 'text-emerald-700' : 'text-amber-700'}`}>
                            {diff > 0 ? `+${diff}` : diff}{m.unit}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Simple History Table */}
            <div className="bv-card rounded-3xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold text-slate-900">Your Daily Log History</h2>
                <button
                  type="button"
                  onClick={() => onNavigate('tracker')}
                  className="text-xs font-bold text-teal-700 hover:underline"
                >
                  + Add / Edit Day
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2.5 pr-3">Date</th>
                      <th className="py-2.5 px-3">Food</th>
                      <th className="py-2.5 px-3">Water</th>
                      <th className="py-2.5 px-3">Steps</th>
                      <th className="py-2.5 px-3">Sleep</th>
                      <th className="py-2.5 px-3">Mood</th>
                      <th className="py-2.5 pl-3 text-right">Remove</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {dailyLogs.map((log) => {
                      const nut = Engine.getResolvedNutrition(log, profile);
                      return (
                        <tr key={log.date} className="hover:bg-slate-50">
                          <td className="py-2.5 pr-3 font-semibold text-slate-900">{log.date}</td>
                          <td className="py-2.5 px-3 text-slate-700">
                            {nut.hasLoggedMeals ? `${nut.totalCalories} kcal (${nut.totalProtein}g protein)` : '—'}
                          </td>
                          <td className="py-2.5 px-3 text-slate-700">{log.hydration?.waterLiters} L</td>
                          <td className="py-2.5 px-3 text-slate-700">{(log.activity?.steps || 0).toLocaleString()}</td>
                          <td className="py-2.5 px-3 text-slate-700">{log.sleep?.hours} hrs</td>
                          <td className="py-2.5 px-3 text-slate-700">{log.mental?.mood}</td>
                          <td className="py-2.5 pl-3 text-right">
                            {dailyLogs.length > 1 && (
                              <button
                                type="button"
                                onClick={() => onDeleteLog(log.date)}
                                className="text-slate-400 hover:text-rose-600 p-1"
                                title="Delete day"
                              >
                                <Icon name="trash2" size={14} />
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ========================================================================
     5. DAILY TIPS PAGE (RECOMMENDATIONS)
     ======================================================================== */
  function RecommendationsPage({ profile, dailyLogs, onNavigate }) {
    const latestLog = dailyLogs[0] || window.BodyverseStorage.createEmptyDailyLog(null, profile);
    const recs = Engine.generateRecommendations(latestLog, profile, dailyLogs);
    const [filterSystem, setFilterSystem] = useState('all');

    const filtered =
      filterSystem === 'all'
        ? recs
        : recs.filter((r) => r.affectedSystems.includes(filterSystem));

    return (
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Your Daily Tips</h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Practical, easy suggestions based on your latest log ({latestLog.date}) — and why each one helps.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('tracker')}
            className="px-4 py-2.5 rounded-xl bv-btn-secondary text-xs font-bold"
          >
            Update Today’s Log
          </button>
        </div>

        {/* Simple Filter */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilterSystem('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
              filterSystem === 'all'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-600 border-slate-200'
            }`}
          >
            All Tips ({recs.length})
          </button>
          {Object.values(SYSTEMS).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setFilterSystem(s.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                filterSystem === s.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200'
              }`}
            >
              {s.labelShort}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filtered.map((rec) => (
            <div key={rec.id} className="bv-card rounded-3xl p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                      rec.priority === 'Focus First'
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : rec.priority === 'Keep Going'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-sky-50 text-sky-800 border-sky-200'
                    }`}
                  >
                    {rec.priority} • {rec.pillar}
                  </span>
                </div>

                <h2 className="text-lg font-extrabold text-slate-900">{rec.title}</h2>

                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700">
                  <strong className="text-slate-900">Why this popped up: </strong>
                  {rec.triggerReason}
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong>How it helps: </strong>
                  {rec.internalContext} {rec.externalEffect}
                </p>
              </div>

              <div className="rounded-xl bg-teal-50 border border-teal-200 p-3.5 flex items-start gap-2.5 text-xs text-slate-800">
                <Icon name="checkCircle" size={16} className="text-teal-600 mt-0.5" />
                <div>
                  <strong className="text-teal-900">Try this: </strong>
                  {rec.action}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ========================================================================
     6. MY PROFILE & DATA CONTROLS
     ======================================================================== */
  function ProfilePage({ profile, dailyLogs, externalLogs, isDemoMode, onUpdateProfile, onActivateDemo, onResetAll }) {
    const [form, setForm] = useState({
      name: profile?.name || '',
      age: profile?.age || 24,
      heightCm: profile?.heightCm || 170,
      weightKg: profile?.weightKg || 68,
      gender: profile?.gender || '',
      fitnessGoal: profile?.fitnessGoal || 'Build Endurance & Recovery',
      activityLevel: profile?.activityLevel || 'Moderately Active',
      waterTargetLiters: profile?.waterTargetLiters || 2.5,
      sleepTargetHours: profile?.sleepTargetHours || 7.5,
      stepTarget: profile?.stepTarget || 8000
    });
    const [confirmReset, setConfirmReset] = useState(false);
    const [showTechInfo, setShowTechInfo] = useState(false);

    const handleSave = (e) => {
      e.preventDefault();
      onUpdateProfile(form);
    };

    const handleExportJSON = () => {
      const payload = {
        exportedAt: new Date().toISOString(),
        profile,
        dailyLogs,
        externalLogs
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `bodyverse-backup-${window.BodyverseData.daysAgoISO(0)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    };

    return (
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">My Profile</h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Update your details, daily goals, backup file, or sample data anytime.
            </p>
          </div>
          {isDemoMode && (
            <span className="self-start px-3 py-1.5 rounded-full text-xs font-bold bg-teal-50 border border-teal-200 text-teal-800">
              Sample Profile Active (14 days)
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form onSubmit={handleSave} className="lg:col-span-7 bv-card rounded-3xl p-5 sm:p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900">Personal Details & Daily Goals</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="sm:col-span-2">
                <label className="block text-slate-700 font-semibold mb-1">Your Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Age</label>
                <input
                  type="number"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Gender (Optional)</label>
                <input
                  type="text"
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Height (cm)</label>
                <input
                  type="number"
                  value={form.heightCm}
                  onChange={(e) => setForm({ ...form, heightCm: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Weight (kg)</label>
                <input
                  type="number" step="any"
                  value={form.weightKg}
                  onChange={(e) => setForm({ ...form, weightKg: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Main Goal</label>
                <select
                  value={form.fitnessGoal}
                  onChange={(e) => setForm({ ...form, fitnessGoal: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm bg-white"
                >
                  <option value="Build Endurance & Recovery">Build Daily Stamina & Fitness</option>
                  <option value="Strength & Muscle Support">Get Stronger & Support Muscles</option>
                  <option value="Energy & Sleep Consistency">Improve Sleep & Daytime Energy</option>
                  <option value="Balanced Weight & Mobility">Healthy Weight & Stay Active</option>
                  <option value="Stress & Cognitive Wellness">Reduce Stress & Feel Calmer</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Usual Activity</label>
                <select
                  value={form.activityLevel}
                  onChange={(e) => setForm({ ...form, activityLevel: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm bg-white"
                >
                  <option value="Sedentary">Mostly sitting</option>
                  <option value="Lightly Active">Lightly active</option>
                  <option value="Moderately Active">Moderately active</option>
                  <option value="Very Active">Very active</option>
                  <option value="Athlete">Athlete</option>
                </select>
              </div>
              <div>
                <label className="block text-sky-700 font-semibold mb-1">Daily Water Goal (L)</label>
                <input
                  type="number" step="any"
                  value={form.waterTargetLiters}
                  onChange={(e) => setForm({ ...form, waterTargetLiters: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm"
                />
              </div>
              <div>
                <label className="block text-violet-700 font-semibold mb-1">Daily Sleep Goal (hrs)</label>
                <input
                  type="number" step="any"
                  value={form.sleepTargetHours}
                  onChange={(e) => setForm({ ...form, sleepTargetHours: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-teal-700 font-semibold mb-1">Daily Step Goal</label>
                <input
                  type="number" step="100"
                  value={form.stepTarget}
                  onChange={(e) => setForm({ ...form, stepTarget: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm"
                />
              </div>
            </div>

            <button type="submit" className="px-6 py-2.5 rounded-xl bv-btn-primary text-xs sm:text-sm font-bold">
              Save Changes
            </button>
          </form>

          {/* Right: Backup, Sample Data & Hackathon Architecture */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bv-card rounded-3xl p-5 space-y-3">
              <h2 className="text-base font-bold text-slate-900">Your Data & Backup</h2>
              <p className="text-xs text-slate-600">
                Everything is stored privately in this browser ({dailyLogs.length} daily logs, {externalLogs.length} measurement notes).
              </p>

              <button
                type="button"
                onClick={handleExportJSON}
                className="w-full py-2.5 px-4 rounded-xl bv-btn-secondary text-xs font-bold flex items-center justify-center gap-2"
              >
                <Icon name="download" size={15} />
                <span>Download Profile Backup (.json)</span>
              </button>

              <button
                type="button"
                onClick={onActivateDemo}
                className="w-full py-2.5 px-4 rounded-xl bv-btn-secondary text-xs font-semibold flex items-center justify-center gap-2"
              >
                <Icon name="sparkles" size={15} className="text-teal-600" />
                <span>Load 14-Day Sample Profile</span>
              </button>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="w-full py-2.5 px-4 rounded-xl bg-rose-50 border border-rose-200 hover:bg-rose-100 text-rose-700 text-xs font-bold flex items-center justify-center gap-2"
                >
                  <Icon name="trash2" size={15} />
                  <span>Start Fresh (Clear All Data)</span>
                </button>
              ) : (
                <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 space-y-2">
                  <p className="text-xs text-rose-800 font-semibold">
                    Delete your profile and all saved logs from this browser?
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmReset(false);
                        onResetAll();
                      }}
                      className="flex-1 py-2 rounded-lg bg-rose-600 text-white text-xs font-bold"
                    >
                      Yes, Clear Data
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="flex-1 py-2 rounded-lg bg-white border border-slate-300 text-slate-700 text-xs font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Collapsible Hackathon Presentation Note */}
            <div className="bv-card rounded-3xl p-5 space-y-2">
              <button
                type="button"
                onClick={() => setShowTechInfo(!showTechInfo)}
                className="w-full flex items-center justify-between text-left"
              >
                <span className="text-xs font-bold text-slate-700">
                  BETATHON 2026 • Underlying Digital Twin Architecture
                </span>
                <Icon name={showTechInfo ? 'chevronUp' : 'chevronDown'} size={15} className="text-slate-400" />
              </button>
              {showTechInfo && (
                <div className="pt-2 text-xs text-slate-600 leading-relaxed space-y-1.5 border-t border-slate-200">
                  <p>
                    Under the simple user-facing interface, BODYVERSE runs a rule-based{' '}
                    <strong>Human Digital Twin engine</strong> (`twinEngine.js` + `foodDatabase.js`) connecting
                    5 lifestyle pillars (auto-estimated nutrition, hydration, activity/sedentary load, sleep, and cognitive stress)
                    across 6 coupled physiological systems.
                  </p>
                  <p>
                    All indicators are transparently labeled as educational lifestyle estimates rather than clinical diagnoses.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return { EvolutionPage, RecommendationsPage, ProfilePage };
})();
