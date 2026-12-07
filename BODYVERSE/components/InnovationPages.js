/**
 * BODYVERSE - Interactive Body Sub-Sections (Plain-English & Uncluttered)
 * 1. ImpactMapSection: Simple visual flow from everyday habit -> body response -> what you feel -> tip
 * 2. ConnectionsSection: Interactive 6-system connection diagram in simple language
 * 3. ExternalChangesSection: Clearly separates habit estimates vs. how you feel vs. real measurements
 */

window.BodyverseInnovationPages = (function () {
  const { useState } = React;
  const { Icon } = window.BodyverseIcons;
  const { AnatomyTwinSVG } = window.BodyverseAnatomy;
  const { SYSTEMS, SYSTEM_ORDER, IMPACT_SCENARIOS, SYSTEM_PATHWAYS } = window.BodyverseData;
  const Engine = window.BodyverseEngine;

  /* ========================================================================
     1. HOW HABITS AFFECT YOUR BODY (LIFESTYLE IMPACT FLOW)
     ======================================================================== */
  function ImpactMapSection({ profile, dailyLogs }) {
    const latestLog = dailyLogs[0] || window.BodyverseStorage.createEmptyDailyLog(null, profile);
    const [mode, setMode] = useState('scenarios'); // 'scenarios' | 'my-day'
    const [selectedScenarioId, setSelectedScenarioId] = useState(IMPACT_SCENARIOS[0].id);

    const activeData =
      mode === 'scenarios'
        ? IMPACT_SCENARIOS.find((s) => s.id === selectedScenarioId) || IMPACT_SCENARIOS[0]
        : Engine.buildLiveImpactAnalysis(
            {
              sleepHours: latestLog.sleep?.hours,
              waterLiters: latestLog.hydration?.waterLiters,
              steps: latestLog.activity?.steps,
              sedentaryHours: latestLog.activity?.sedentaryHours,
              stressLevel: latestLog.mental?.stressLevel,
              balanceStatus: Engine.getResolvedNutrition(latestLog, profile).balanceStatus
            },
            profile
          );

    const primaryHighlighted = activeData.affectedSystems[0] || 'nervous';
    const isPositive = activeData.severity === 'positive';

    return (
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">See How Everyday Habits Affect Your Body</h2>
            <p className="text-xs text-slate-500">Pick a common habit below or check your own logged day</p>
          </div>
          <div className="flex gap-1.5 bg-white p-1 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setMode('scenarios')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                mode === 'scenarios' ? 'bg-teal-600 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Common Habits
            </button>
            <button
              type="button"
              onClick={() => setMode('my-day')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                mode === 'my-day' ? 'bg-teal-600 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              My Logged Day
            </button>
          </div>
        </div>

        {mode === 'scenarios' && (
          <div className="flex flex-wrap gap-2">
            {IMPACT_SCENARIOS.map((sc) => {
              const active = sc.id === selectedScenarioId;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setSelectedScenarioId(sc.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    active
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-teal-500'
                  }`}
                >
                  {sc.title}
                </button>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Simple 4-step story */}
          <div className="lg:col-span-7 space-y-3">
            <div className="bv-card rounded-2xl p-4 border-l-4 border-l-sky-500">
              <div className="text-[11px] font-bold uppercase text-sky-700 mb-1">1. The Habit</div>
              <div className="text-sm font-bold text-slate-900 mb-0.5">{activeData.title}</div>
              <p className="text-xs sm:text-sm text-slate-600">{activeData.lifestyleActivity}</p>
            </div>

            <div className="bv-card rounded-2xl p-4 border-l-4 border-l-teal-500">
              <div className="text-[11px] font-bold uppercase text-teal-700 mb-1.5">2. Body Systems Involved</div>
              <div className="flex flex-wrap gap-2 mb-2">
                {activeData.affectedSystems.map((sysId) => {
                  const s = SYSTEMS[sysId];
                  return (
                    <span
                      key={sysId}
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold border flex items-center gap-1.5 ${s.badgeClass}`}
                    >
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.accentHex }} />
                      {s.shortName}
                    </span>
                  );
                })}
              </div>
              <p className="text-xs sm:text-sm text-slate-700">{activeData.internalResponse}</p>
            </div>

            <div className={`bv-card rounded-2xl p-4 border-l-4 ${isPositive ? 'border-l-emerald-500' : 'border-l-amber-500'}`}>
              <div className={`text-[11px] font-bold uppercase mb-1.5 ${isPositive ? 'text-emerald-700' : 'text-amber-700'}`}>
                3. How You Might Feel
              </div>
              <ul className="space-y-1">
                {activeData.externalEffects.map((ef, i) => (
                  <li key={i} className="text-xs sm:text-sm text-slate-700 flex items-start gap-2">
                    <span className="font-bold">•</span>
                    <span>{ef}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-2.5">
              <Icon name="checkCircle" size={18} className="text-emerald-600 mt-0.5" />
              <div className="text-xs sm:text-sm text-slate-800">
                <strong className="text-emerald-800">What helps: </strong>
                {activeData.recommendation}
              </div>
            </div>
          </div>

          {/* Synchronized Body Highlight */}
          <div className="lg:col-span-5 bv-card rounded-3xl p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-2">
              {activeData.affectedSystems.length} Body Systems Highlighted
            </h3>
            <AnatomyTwinSVG
              selectedSystem={primaryHighlighted}
              highlightedSystems={activeData.affectedSystems}
              compact={true}
              showHotspots={true}
              showStatusDots={false}
            />
          </div>
        </div>
      </div>
    );
  }

  /* ========================================================================
     2. HOW BODY SYSTEMS CONNECT
     ======================================================================== */
  function ConnectionsSection({ profile, dailyLogs }) {
    const latestLog = dailyLogs[0] || window.BodyverseStorage.createEmptyDailyLog(null, profile);
    const analysis = Engine.analyzeBodySystems(latestLog, profile, dailyLogs);
    const [selectedSystem, setSelectedSystem] = useState('cardiovascular');
    const [selectedPathwayId, setSelectedPathwayId] = useState(SYSTEM_PATHWAYS[0].id);

    const activePathway = SYSTEM_PATHWAYS.find((p) => p.id === selectedPathwayId) || SYSTEM_PATHWAYS[0];
    const activeSys = SYSTEMS[selectedSystem];

    const nodes = {
      nervous: { x: 220, y: 54 },
      respiratory: { x: 365, y: 122 },
      cardiovascular: { x: 365, y: 242 },
      muscular: { x: 220, y: 310 },
      skeletal: { x: 75, y: 242 },
      digestive: { x: 75, y: 122 }
    };

    const pathwaySet = new Set(activePathway.systems);
    const edges = [];
    const seen = new Set();
    SYSTEM_ORDER.forEach((from) => {
      SYSTEMS[from].connectedSystems.forEach((c) => {
        const key = [from, c.id].sort().join('--');
        if (!seen.has(key)) {
          seen.add(key);
          edges.push({ from, to: c.id });
        }
      });
    });

    return (
      <div className="space-y-5">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Your Body Works as One Team</h2>
          <p className="text-xs text-slate-500">
            Pick an everyday activity below to see which systems team up together.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {SYSTEM_PATHWAYS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setSelectedPathwayId(p.id);
                setSelectedSystem(p.systems[0]);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                selectedPathwayId === p.id
                  ? 'bg-teal-600 text-white border-teal-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-teal-500'
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Connection Map */}
          <div className="lg:col-span-6 bv-card rounded-3xl p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-slate-900">Tap Any System</h3>
              <span className="text-xs text-teal-700 font-semibold">{activePathway.systems.length} connected here</span>
            </div>

            <svg viewBox="0 0 440 364" className="w-full h-auto">
              <circle cx="220" cy="182" r="128" fill="none" stroke="#e2e8f0" strokeDasharray="4 6" />
              {edges.map((e) => {
                const p1 = nodes[e.from];
                const p2 = nodes[e.to];
                const inPathway = pathwaySet.has(e.from) && pathwaySet.has(e.to);
                const touchesSelected = e.from === selectedSystem || e.to === selectedSystem;
                return (
                  <line
                    key={`${e.from}-${e.to}`}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={inPathway ? '#0d9488' : touchesSelected ? '#0284c7' : '#cbd5e1'}
                    strokeWidth={inPathway ? '2.6' : touchesSelected ? '1.8' : '1.1'}
                  />
                );
              })}

              <circle cx="220" cy="182" r="36" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="1.5" />
              <text x="220" y="179" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f766e">
                BODY
              </text>
              <text x="220" y="192" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f172a">
                TEAMWORK
              </text>

              {SYSTEM_ORDER.map((sysId) => {
                const pos = nodes[sysId];
                const sys = SYSTEMS[sysId];
                const isSelected = sysId === selectedSystem;
                const inPathway = pathwaySet.has(sysId);
                return (
                  <g
                    key={sysId}
                    onClick={() => setSelectedSystem(sysId)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={isSelected ? 33 : 27}
                      fill={isSelected ? sys.accentHex : '#ffffff'}
                      stroke={isSelected ? sys.accentHex : inPathway ? '#0d9488' : '#cbd5e1'}
                      strokeWidth={isSelected ? '2.5' : inPathway ? '2' : '1.3'}
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 3}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fill={isSelected ? '#ffffff' : '#1e293b'}
                    >
                      {sys.labelShort}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="mt-3 rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
              <div className="text-xs font-bold text-teal-800">{activePathway.title}</div>
              <p className="text-xs text-slate-600 leading-relaxed">{activePathway.summary}</p>
              <p className="text-xs font-semibold text-slate-800">{activePathway.whyTogether}</p>
            </div>
          </div>

          {/* Step-by-step roles */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bv-card rounded-3xl p-5">
              <h3 className="text-base font-bold text-slate-900 mb-1">Step-by-Step Teamwork</h3>
              <p className="text-xs text-slate-500 mb-3">{activePathway.subtitle}</p>
              <div className="space-y-2.5">
                {activePathway.steps.map((st, idx) => {
                  const s = SYSTEMS[st.system];
                  return (
                    <div
                      key={st.system}
                      onClick={() => setSelectedSystem(st.system)}
                      className="cursor-pointer rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-500 p-3 flex items-start gap-3"
                    >
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold text-white shrink-0"
                        style={{ backgroundColor: s.accentHex }}
                      >
                        {idx + 1}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">{s.name}</div>
                        <p className="text-xs text-slate-600 mt-0.5">{st.role}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bv-card rounded-3xl p-5">
              <h3 className="text-sm font-bold text-slate-900 mb-2">
                How {activeSys.name} connects with others
              </h3>
              <div className="space-y-2">
                {activeSys.connectedSystems.map((c) => {
                  const target = SYSTEMS[c.id];
                  const st = Engine.classifyState(analysis.systemScores[c.id]);
                  return (
                    <div
                      key={c.id}
                      onClick={() => setSelectedSystem(c.id)}
                      className="cursor-pointer rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-500 p-3"
                    >
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-xs font-bold text-slate-900">{target.name}</span>
                        <span className="text-[11px] font-semibold text-slate-500">{st.shortLabel}</span>
                      </div>
                      <p className="text-xs text-slate-600">{c.reason}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ========================================================================
     3. MEASUREMENTS & HOW YOU FEEL (EXTERNAL CHANGES)
     ======================================================================== */
  function ExternalChangesSection({ profile, dailyLogs, externalLogs, onAddExternalLog }) {
    const domains = Engine.analyzeExternalDomains(dailyLogs, externalLogs, profile);
    const todayStr = window.BodyverseData.daysAgoISO(0);

    const [form, setForm] = useState({
      date: todayStr,
      entryType: 'user-reported',
      weightKg: profile?.weightKg || 70,
      restingHrBpm: '',
      waistCm: '',
      enduranceRating: 7,
      energyRating: 7,
      recoveryRating: 7,
      strengthFeel: '',
      sleepRecoveryNotes: ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      onAddExternalLog({
        ...form,
        weightKg: form.weightKg ? Number(form.weightKg) : null,
        restingHrBpm: form.restingHrBpm ? Number(form.restingHrBpm) : null,
        waistCm: form.waistCm ? Number(form.waistCm) : null,
        enduranceRating: Number(form.enduranceRating),
        energyRating: Number(form.energyRating),
        recoveryRating: Number(form.recoveryRating)
      });
      setForm({ ...form, strengthFeel: '', sleepRecoveryNotes: '' });
    };

    return (
      <div className="space-y-6">
        <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 flex items-start gap-2.5 text-xs text-sky-900">
          <Icon name="shieldCheck" size={18} className="text-sky-600 mt-0.5" />
          <div>
            <strong>Estimates vs. Real Measurements:</strong> BODYVERSE separates{' '}
            <span className="font-semibold">habit-based estimates</span> from{' '}
            <span className="font-semibold">how you personally feel</span> and{' '}
            <span className="font-semibold">real measurements</span> (like scale weight or resting pulse).
          </div>
        </div>

        {/* 5 Clean Everyday Outcome Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {domains.map((dom) => (
            <div key={dom.id} className="bv-card rounded-2xl p-5 flex flex-col justify-between space-y-3">
              <div>
                <span className="inline-block text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200 mb-2">
                  {dom.dataType}
                </span>
                <h3 className="text-base font-bold text-slate-900 mb-1">{dom.title}</h3>
                <p className="text-xs text-teal-700 font-semibold mb-1.5">{dom.driverSummary}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{dom.possibleExternalChange}</p>
              </div>
              <div className="pt-2.5 border-t border-slate-200 text-[11px] text-slate-600">
                {dom.measuredNote}
              </div>
            </div>
          ))}
        </div>

        {/* Form + Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form onSubmit={handleSubmit} className="lg:col-span-5 bv-card rounded-3xl p-5 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Record Real Measurements or How You Feel</h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Date</label>
                <input
                  type="date"
                  value={form.date}
                  max={todayStr}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Entry Type</label>
                <select
                  value={form.entryType}
                  onChange={(e) => setForm({ ...form, entryType: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 bg-white"
                >
                  <option value="user-reported">How I Feel</option>
                  <option value="measured">Real Measurement</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Weight (kg)</label>
                <input
                  type="number" step="any"
                  value={form.weightKg}
                  onChange={(e) => setForm({ ...form, weightKg: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Resting Pulse (optional)</label>
                <input
                  type="number" placeholder="e.g. 68"
                  value={form.restingHrBpm}
                  onChange={(e) => setForm({ ...form, restingHrBpm: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Waist cm (optional)</label>
                <input
                  type="number" step="any" placeholder="e.g. 81"
                  value={form.waistCm}
                  onChange={(e) => setForm({ ...form, waistCm: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Stamina Feel ({form.enduranceRating}/10)</label>
                <input
                  type="range" min="1" max="10"
                  value={form.enduranceRating}
                  onChange={(e) => setForm({ ...form, enduranceRating: e.target.value })}
                  className="w-full bv-slider mt-2"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Energy Feel ({form.energyRating}/10)</label>
                <input
                  type="range" min="1" max="10"
                  value={form.energyRating}
                  onChange={(e) => setForm({ ...form, energyRating: e.target.value })}
                  className="w-full bv-slider mt-2"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Recovery Feel ({form.recoveryRating}/10)</label>
                <input
                  type="range" min="1" max="10"
                  value={form.recoveryRating}
                  onChange={(e) => setForm({ ...form, recoveryRating: e.target.value })}
                  className="w-full bv-slider mt-2"
                />
              </div>
            </div>
            <div className="text-xs">
              <label className="block text-slate-700 font-semibold mb-1">Short note (optional)</label>
              <input
                type="text"
                value={form.strengthFeel}
                onChange={(e) => setForm({ ...form, strengthFeel: e.target.value })}
                placeholder="e.g. Felt energetic on stairs today"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900"
              />
            </div>
            <button type="submit" className="w-full py-2.5 rounded-xl bv-btn-primary text-xs font-bold">
              Save Entry
            </button>
          </form>

          <div className="lg:col-span-7 bv-card rounded-3xl p-5 space-y-3">
            <h3 className="text-base font-bold text-slate-900">Your Recorded Measurements & Notes</h3>
            {externalLogs.length === 0 ? (
              <p className="text-xs text-slate-500">No measurements or notes recorded yet.</p>
            ) : (
              <div className="space-y-3">
                {externalLogs.map((entry) => (
                  <div key={entry.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-bold text-slate-900">{entry.date}</span>
                      <span
                        className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${
                          entry.entryType === 'measured'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-violet-50 text-violet-700 border-violet-200'
                        }`}
                      >
                        {entry.entryType === 'measured' ? 'Real Measurement' : 'How You Felt'}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-3 text-xs text-slate-700 mb-1">
                      {entry.weightKg && <span>Weight: <strong>{entry.weightKg} kg</strong></span>}
                      {entry.restingHrBpm && <span>Pulse: <strong>{entry.restingHrBpm} bpm</strong></span>}
                      {entry.waistCm && <span>Waist: <strong>{entry.waistCm} cm</strong></span>}
                      <span>Stamina: <strong>{entry.enduranceRating}/10</strong></span>
                      <span>Energy: <strong>{entry.energyRating}/10</strong></span>
                    </div>
                    {entry.strengthFeel && <p className="text-xs text-slate-600">• {entry.strengthFeel}</p>}
                    {entry.sleepRecoveryNotes && <p className="text-xs text-slate-500 mt-0.5">• {entry.sleepRecoveryNotes}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return { ImpactMapSection, ConnectionsSection, ExternalChangesSection };
})();
