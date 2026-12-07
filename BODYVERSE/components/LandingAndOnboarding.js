/**
 * BODYVERSE - Welcoming Landing Page, Existing Profile Access & Simple Onboarding
 * Designed for ordinary users with zero medical or technical jargon.
 */

window.BodyverseEntry = (function () {
  const { useState } = React;
  const { Icon } = window.BodyverseIcons;
  const { AnatomyTwinSVG } = window.BodyverseAnatomy;
  const { SYSTEMS } = window.BodyverseData;

  function BrandLogo({ compact = false }) {
    return (
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-sm">
          <Icon name="activity" size={18} className="text-white" />
        </div>
        <div>
          <div className="font-extrabold tracking-tight text-slate-900 text-lg leading-none">
            BODY<span className="text-teal-600">VERSE</span>
          </div>
          {!compact && (
            <p className="text-[11px] text-slate-500 mt-0.5">
              Your Life. Your Body. Your Health.
            </p>
          )}
        </div>
      </div>
    );
  }

  function LandingPage({
    hasProfile,
    profileName,
    onGetStarted,
    onGoDashboard,
    onLaunchDemo,
    onImportProfile
  }) {
    const [previewSystem, setPreviewSystem] = useState('cardiovascular');
    const [existingModalOpen, setExistingModalOpen] = useState(false);
    const [importError, setImportError] = useState('');
    const activeSys = SYSTEMS[previewSystem];

    const handleFileRestore = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (!parsed.profile || !parsed.profile.name) {
            setImportError('This file does not look like a BODYVERSE profile backup.');
            return;
          }
          setImportError('');
          setExistingModalOpen(false);
          onImportProfile(parsed);
        } catch (err) {
          setImportError('Could not read this file. Please choose a valid JSON backup.');
        }
      };
      reader.readAsText(file);
    };

    return (
      <div className="min-h-screen bv-soft-bg text-slate-800 flex flex-col">
        {/* Clean Top Navigation */}
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            <BrandLogo />
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => (hasProfile ? onGoDashboard() : setExistingModalOpen(true))}
                className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bv-btn-secondary flex items-center gap-1.5"
              >
                <Icon name="user" size={15} className="text-teal-600" />
                <span>{hasProfile ? `My Profile (${profileName})` : 'Access My Profile'}</span>
              </button>
              <button
                type="button"
                onClick={hasProfile ? onGoDashboard : onGetStarted}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bv-btn-primary flex items-center gap-1.5"
              >
                <span>{hasProfile ? 'Open App' : 'Get Started'}</span>
                <Icon name="arrowRight" size={15} />
              </button>
            </div>
          </div>
        </header>

        {/* Main Hero */}
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-14 space-y-16">
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Friendly Plain-English Intro */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
                <Icon name="heart" size={14} className="text-teal-600" />
                <span>Simple Daily Wellness Guide</span>
              </div>

              <div className="space-y-3">
                <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-teal-700">
                  BODYVERSE — Your Life. Your Body. Your Health.
                </p>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-slate-900">
                  Your daily lifestyle affects your body.{' '}
                  <span className="text-teal-600">BODYVERSE helps you understand the connection.</span>
                </h1>
              </div>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Track what you eat, how much water you drink, your movement, sleep, and mood in plain
                everyday words — and see simple tips to help your body feel better every day.
              </p>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={hasProfile ? onGoDashboard : onGetStarted}
                  className="px-7 py-3.5 rounded-2xl font-bold text-sm sm:text-base bv-btn-primary flex items-center gap-2"
                >
                  <span>{hasProfile ? 'Go to My Home Page' : 'Get Started'}</span>
                  <Icon name="arrowRight" size={17} />
                </button>

                <button
                  type="button"
                  onClick={() => (hasProfile ? onGoDashboard() : setExistingModalOpen(true))}
                  className="px-5 py-3.5 rounded-2xl font-semibold text-sm bv-btn-secondary flex items-center gap-2"
                >
                  <Icon name="user" size={16} className="text-teal-600" />
                  <span>{hasProfile ? `Continue as ${profileName}` : 'Already have a profile?'}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                <span className="flex items-center gap-1.5">
                  <Icon name="checkCircle" size={15} className="text-teal-600" />
                  No medical knowledge needed
                </span>
                <span className="flex items-center gap-1.5">
                  <Icon name="utensils" size={15} className="text-teal-600" />
                  Automatic food & nutrition estimates
                </span>
                <span className="flex items-center gap-1.5">
                  <Icon name="shieldCheck" size={15} className="text-teal-600" />
                  Private on your device
                </span>
              </div>
            </div>

            {/* Right: Clean Interactive Body Illustration (No complex scores) */}
            <div className="lg:col-span-6">
              <div className="bv-card rounded-3xl p-5 sm:p-6">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">Explore the Human Body</h2>
                    <p className="text-xs text-slate-500">Tap any part to see what it does</p>
                  </div>
                </div>

                <AnatomyTwinSVG
                  selectedSystem={previewSystem}
                  onSelectSystem={setPreviewSystem}
                  showStatusDots={false}
                />

                {/* Friendly 1-sentence explanation only (no scores) */}
                <div className="mt-4 rounded-2xl bg-slate-50 border border-slate-200 p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: activeSys.accentHex }}
                    />
                    <span className="text-sm font-bold text-slate-900">{activeSys.name}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {activeSys.basicFunction}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section className="space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">How BODYVERSE Works</h2>
              <p className="text-sm text-slate-600">
                Three quick steps that take less than a minute a day.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bv-card rounded-2xl p-6 space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 font-extrabold text-sm flex items-center justify-center">
                  1
                </div>
                <h3 className="text-base font-bold text-slate-900">Tell us about your day</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Simply pick the meals you ate (like idli, chapati, dal, rice, or eggs), how much water you drank, your sleep, and your daily walk.
                </p>
              </div>

              <div className="bv-card rounded-2xl p-6 space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 font-extrabold text-sm flex items-center justify-center">
                  2
                </div>
                <h3 className="text-base font-bold text-slate-900">See how your body responds</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Click any of the 6 body systems to understand in simple words how your sleep, food, water, and activity affect your body.
                </p>
              </div>

              <div className="bv-card rounded-2xl p-6 space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 font-extrabold text-sm flex items-center justify-center">
                  3
                </div>
                <h3 className="text-base font-bold text-slate-900">Get easy everyday tips</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Receive clear, practical suggestions — like drinking one more glass of water or adding protein to dinner — and watch your habits improve over time.
                </p>
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section className="bv-card-highlight rounded-3xl p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 space-y-2">
                <h2 className="text-2xl font-extrabold text-slate-900">Why People Love Using BODYVERSE</h2>
                <p className="text-sm text-slate-600">
                  Built for real life, not medical experts.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={hasProfile ? onGoDashboard : onGetStarted}
                    className="px-5 py-2.5 rounded-xl bv-btn-primary text-sm font-bold"
                  >
                    {hasProfile ? 'Open My Profile' : 'Get Started Free'}
                  </button>
                  <button
                    type="button"
                    onClick={onLaunchDemo}
                    className="px-4 py-2.5 rounded-xl bv-btn-secondary text-sm font-semibold"
                  >
                    Try Sample Profile
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-4 border border-slate-200/80">
                  <div className="font-bold text-slate-900 text-sm mb-1 flex items-center gap-2">
                    <Icon name="utensils" size={16} className="text-teal-600" />
                    <span>No Manual Calorie Math</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Just choose the food and portion you ate — calories, protein, carbs, and fats are estimated for you.
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-slate-200/80">
                  <div className="font-bold text-slate-900 text-sm mb-1 flex items-center gap-2">
                    <Icon name="eye" size={16} className="text-sky-600" />
                    <span>Clear Body Visuals</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    See how sleep, sitting, water, and exercise connect across your heart, lungs, muscles, bones, digestion, and brain.
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-slate-200/80">
                  <div className="font-bold text-slate-900 text-sm mb-1 flex items-center gap-2">
                    <Icon name="trendingUp" size={16} className="text-emerald-600" />
                    <span>Simple Progress Tracking</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Compare good days and busy days side by side, and record real measurements like weight whenever you want.
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-slate-200/80">
                  <div className="font-bold text-slate-900 text-sm mb-1 flex items-center gap-2">
                    <Icon name="shieldCheck" size={16} className="text-violet-600" />
                    <span>Honest & Transparent</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Always clearly shows what is an everyday lifestyle estimate versus your own real measurements.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Simple Footer */}
        <footer className="border-t border-slate-200 bg-white/80 py-5 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <span>BODYVERSE • BETATHON 2026 (Fitness Track)</span>
            <span>Educational wellness guide — not a medical diagnostic tool.</span>
          </div>
        </footer>

        {/* Existing User Profile Access Modal */}
        {existingModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <div className="bv-card rounded-3xl w-full max-w-md p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">Access Your Profile</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    BODYVERSE saves your profile privately in this browser.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setExistingModalOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700"
                >
                  <Icon name="x" size={18} />
                </button>
              </div>

              {importError && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700">
                  {importError}
                </div>
              )}

              <div className="space-y-3 text-xs">
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2">
                  <div className="font-bold text-slate-800">Have a saved BODYVERSE backup file?</div>
                  <p className="text-slate-500">
                    If you exported a `.json` backup earlier, upload it here to restore your profile and logs.
                  </p>
                  <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bv-btn-secondary font-semibold cursor-pointer">
                    <Icon name="download" size={14} className="text-teal-600" />
                    <span>Restore from Backup File</span>
                    <input type="file" accept=".json,application/json" onChange={handleFileRestore} className="hidden" />
                  </label>
                </div>

                <div className="rounded-2xl bg-teal-50/70 border border-teal-200 p-4 space-y-2">
                  <div className="font-bold text-slate-800">Want to explore first?</div>
                  <p className="text-slate-600">
                    Load our 14-day sample profile (Aarav) to see how meals, water, movement, and body insights work.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setExistingModalOpen(false);
                      onLaunchDemo();
                    }}
                    className="px-4 py-2 rounded-xl bv-btn-primary font-bold"
                  >
                    Open Sample Profile
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                <span className="text-slate-500">New to BODYVERSE?</span>
                <button
                  type="button"
                  onClick={() => {
                    setExistingModalOpen(false);
                    onGetStarted();
                  }}
                  className="font-bold text-teal-700 hover:underline"
                >
                  Create New Profile →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  function OnboardingModal({ isOpen, initialProfile, onClose, onSave, onUseDemo }) {
    const [form, setForm] = useState({
      name: initialProfile?.name || '',
      age: initialProfile?.age || 24,
      heightCm: initialProfile?.heightCm || 170,
      weightKg: initialProfile?.weightKg || 68,
      gender: initialProfile?.gender || '',
      fitnessGoal: initialProfile?.fitnessGoal || 'Build Endurance & Recovery',
      activityLevel: initialProfile?.activityLevel || 'Moderately Active'
    });
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!form.name.trim()) {
        setError('Please enter your first name so we can personalize your space.');
        return;
      }
      if (Number(form.age) < 10 || Number(form.age) > 100) {
        setError('Please enter an age between 10 and 100.');
        return;
      }
      if (Number(form.heightCm) < 100 || Number(form.heightCm) > 240) {
        setError('Please enter your height in cm (between 100 and 240).');
        return;
      }
      if (Number(form.weightKg) < 30 || Number(form.weightKg) > 250) {
        setError('Please enter your weight in kg (between 30 and 250).');
        return;
      }
      setError('');
      onSave(form);
    };

    const previewTargets = window.BodyverseStorage.getDefaultTargets(
      form.activityLevel,
      Number(form.weightKg)
    );

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-sm">
        <div className="bv-card rounded-3xl w-full max-w-xl p-6 sm:p-7 max-h-[92vh] overflow-y-auto">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Tell Us a Bit About Yourself
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Used only to suggest friendly daily water, food, and step goals. Saved privately on your device.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-800"
              aria-label="Close setup"
            >
              <Icon name="x" size={18} />
            </button>
          </div>

          {error && (
            <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <Icon name="alertTriangle" size={15} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g., Priya, Aarav"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Age (years) *</label>
                <input
                  type="number"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Gender (optional)</label>
                <select
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-teal-500"
                >
                  <option value="">Prefer not to say</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Non-binary">Non-binary</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Height (cm) *</label>
                <input
                  type="number"
                  value={form.heightCm}
                  onChange={(e) => setForm({ ...form, heightCm: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-teal-500"
                />
                <span className="text-[11px] text-slate-400">Helps estimate your daily calorie needs</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Weight (kg) *</label>
                <input
                  type="number"
                  step="any"
                  value={form.weightKg}
                  onChange={(e) => setForm({ ...form, weightKg: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-teal-500"
                />
                <span className="text-[11px] text-slate-400">Helps suggest daily water & protein goals</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">What’s your main goal?</label>
                <select
                  value={form.fitnessGoal}
                  onChange={(e) => setForm({ ...form, fitnessGoal: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-teal-500"
                >
                  <option value="Build Endurance & Recovery">Build Daily Stamina & Fitness</option>
                  <option value="Strength & Muscle Support">Get Stronger & Support Muscles</option>
                  <option value="Energy & Sleep Consistency">Improve Sleep & Daytime Energy</option>
                  <option value="Balanced Weight & Mobility">Healthy Weight & Stay Active</option>
                  <option value="Stress & Cognitive Wellness">Reduce Stress & Feel Calmer</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">How active is your usual day?</label>
                <select
                  value={form.activityLevel}
                  onChange={(e) => setForm({ ...form, activityLevel: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-teal-500"
                >
                  <option value="Sedentary">Mostly sitting (desk job / study)</option>
                  <option value="Lightly Active">Light walking each day</option>
                  <option value="Moderately Active">Regular walks or light workouts</option>
                  <option value="Very Active">Very active / regular workouts</option>
                  <option value="Athlete">Heavy daily sports or training</option>
                </select>
              </div>
            </div>

            {/* Suggested daily targets preview */}
            <div className="rounded-2xl bg-teal-50/70 border border-teal-200 p-3.5">
              <p className="text-xs font-bold text-teal-800 mb-2">
                Your Suggested Daily Guides (you can change these anytime)
              </p>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-xl bg-white p-2 border border-teal-100">
                  <div className="text-slate-500">Water</div>
                  <div className="font-bold text-teal-700 text-sm">{previewTargets.waterTargetLiters} L</div>
                </div>
                <div className="rounded-xl bg-white p-2 border border-teal-100">
                  <div className="text-slate-500">Daily Steps</div>
                  <div className="font-bold text-sky-700 text-sm">{previewTargets.stepTarget.toLocaleString()}</div>
                </div>
                <div className="rounded-xl bg-white p-2 border border-teal-100">
                  <div className="text-slate-500">Sleep</div>
                  <div className="font-bold text-violet-700 text-sm">{previewTargets.sleepTargetHours} hrs</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={onUseDemo}
                className="text-xs font-semibold text-teal-700 hover:underline"
              >
                Or try a sample profile first
              </button>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold bv-btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bv-btn-primary"
                >
                  Start Using BODYVERSE
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return { BrandLogo, LandingPage, OnboardingModal };
})();
