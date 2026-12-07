/**
 * BODYVERSE - Main Application Shell
 * Clean, responsive, easy-to-use 6-item navigation for everyday people.
 */

(function () {
  const { useState } = React;
  const { Icon } = window.BodyverseIcons;
  const { BrandLogo, LandingPage, OnboardingModal } = window.BodyverseEntry;
  const { DashboardPage, DigitalBodyPage, TrackerPage } = window.BodyverseCorePages;
  const { EvolutionPage, RecommendationsPage, ProfilePage } = window.BodyverseInsightsPages;
  const Storage = window.BodyverseStorage;

  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Home', icon: 'home' },
    { id: 'digital-body', label: 'My Body', icon: 'eye' },
    { id: 'tracker', label: 'Log Today', icon: 'utensils' },
    { id: 'evolution', label: 'Progress', icon: 'trendingUp' },
    { id: 'recommendations', label: 'Daily Tips', icon: 'sparkles' },
    { id: 'profile', label: 'Profile', icon: 'user' }
  ];

  function App() {
    const [appState, setAppState] = useState(() => Storage.loadState());
    const [viewMode, setViewMode] = useState('landing');
    const [activePage, setActivePage] = useState('dashboard');
    const [onboardingOpen, setOnboardingOpen] = useState(false);
    const [mobileNavOpen, setMobileNavOpen] = useState(false);
    const [toast, setToast] = useState(null);

    const showToast = (message, tone = 'info') => {
      const id = Date.now();
      setToast({ id, message, tone });
      setTimeout(() => {
        setToast((curr) => (curr && curr.id === id ? null : curr));
      }, 3000);
    };

    const handleLaunchDemo = (targetPage = 'dashboard') => {
      const demo = Storage.createDemoState();
      setAppState(demo);
      setOnboardingOpen(false);
      setActivePage(targetPage);
      setViewMode('app');
      showToast('Sample profile loaded with 14 days of everyday meals & habits.', 'success');
    };

    const handleSaveOnboarding = (formData) => {
      const next = Storage.saveOnboardingProfile(formData);
      setAppState(next);
      setOnboardingOpen(false);
      setActivePage('dashboard');
      setViewMode('app');
      showToast(`Welcome to BODYVERSE, ${next.profile.name}!`, 'success');
    };

    const handleImportProfile = (backupPayload) => {
      const profile = backupPayload.profile;
      const dailyLogs = Array.isArray(backupPayload.dailyLogs)
        ? backupPayload.dailyLogs.map((l) => Storage.syncNutritionFromMeals(l, profile))
        : [];
      const externalLogs = Array.isArray(backupPayload.externalLogs) ? backupPayload.externalLogs : [];
      const next = { profile, dailyLogs, externalLogs, isDemoMode: false };
      Storage.saveState(next);
      setAppState(next);
      setActivePage('dashboard');
      setViewMode('app');
      showToast(`Welcome back, ${profile.name}! Your profile was restored.`, 'success');
    };

    const handleUpdateProfile = (updatedFields) => {
      const next = Storage.updateProfile(appState, updatedFields);
      setAppState(next);
      showToast('Profile and daily goals saved.', 'success');
    };

    const handleSaveDailyLog = (logEntry) => {
      const next = Storage.upsertDailyLog(appState, logEntry);
      setAppState(next);
      showToast(`Saved ${logEntry.date} and updated your body insights.`, 'success');
    };

    const handleDeleteDailyLog = (date) => {
      const next = Storage.deleteDailyLog(appState, date);
      setAppState(next);
      showToast(`Removed log for ${date}.`, 'info');
    };

    const handleAddExternalLog = (entry) => {
      const next = Storage.addExternalLog(appState, entry);
      setAppState(next);
      showToast('Saved your measurement note.', 'success');
    };

    const handleResetAll = () => {
      const fresh = Storage.resetAllData();
      setAppState(fresh);
      setViewMode('landing');
      setActivePage('dashboard');
      showToast('Profile data cleared.', 'info');
    };

    const navigateTo = (pageId) => {
      setActivePage(pageId);
      setMobileNavOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (viewMode === 'landing' || !appState.profile) {
      return (
        <>
          <LandingPage
            hasProfile={Boolean(appState.profile)}
            profileName={appState.profile?.name || ''}
            onGetStarted={() => setOnboardingOpen(true)}
            onGoDashboard={() => setViewMode('app')}
            onLaunchDemo={() => handleLaunchDemo('dashboard')}
            onImportProfile={handleImportProfile}
          />
          <OnboardingModal
            isOpen={onboardingOpen}
            initialProfile={appState.profile}
            onClose={() => setOnboardingOpen(false)}
            onSave={handleSaveOnboarding}
            onUseDemo={() => handleLaunchDemo('dashboard')}
          />
          {toast && <ToastBanner toast={toast} />}
        </>
      );
    }

    const { profile, dailyLogs, externalLogs, isDemoMode } = appState;

    return (
      <div className="min-h-screen bv-soft-bg text-slate-800 flex flex-col">
        {/* Clean Responsive Top Header */}
        <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                className="md:hidden p-2 rounded-xl border border-slate-200 text-slate-700"
                aria-label="Open menu"
              >
                <Icon name="menu" size={18} />
              </button>
              <button type="button" onClick={() => setViewMode('landing')} className="text-left">
                <BrandLogo compact />
              </button>
            </div>

            {/* Clean 6-item Navigation on Laptop/Tablet */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const active = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                      active
                        ? 'bg-teal-50 text-teal-800 border border-teal-200'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent'
                    }`}
                  >
                    <Icon
                      name={item.icon}
                      size={15}
                      className={active ? 'text-teal-600' : 'text-slate-400'}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              {isDemoMode && (
                <button
                  type="button"
                  onClick={() => setOnboardingOpen(true)}
                  className="hidden sm:inline-flex px-3 py-1.5 rounded-xl text-xs font-semibold bv-btn-secondary"
                >
                  Create My Profile
                </button>
              )}
              <button
                type="button"
                onClick={() => navigateTo('tracker')}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bv-btn-primary flex items-center gap-1.5"
              >
                <Icon name="plus" size={14} />
                <span>Log Day</span>
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
              onClick={() => setMobileNavOpen(false)}
            />
            <div className="relative w-72 max-w-[85vw] bg-white border-r border-slate-200 p-4 flex flex-col z-10">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <BrandLogo compact />
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  className="p-2 rounded-lg text-slate-500 hover:text-slate-900"
                >
                  <Icon name="x" size={18} />
                </button>
              </div>
              <nav className="flex-1 py-4 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const active = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigateTo(item.id)}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2.5 ${
                        active
                          ? 'bg-teal-50 text-teal-800 border border-teal-200'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Icon name={item.icon} size={16} className={active ? 'text-teal-600' : 'text-slate-400'} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
              <button
                type="button"
                onClick={() => {
                  setMobileNavOpen(false);
                  setViewMode('landing');
                }}
                className="text-xs text-slate-500 hover:text-slate-800 pt-3 border-t border-slate-200 text-left"
              >
                ← Back to Welcome Page
              </button>
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {activePage === 'dashboard' && (
            <DashboardPage
              profile={profile}
              dailyLogs={dailyLogs}
              onNavigate={navigateTo}
            />
          )}
          {activePage === 'digital-body' && (
            <DigitalBodyPage
              profile={profile}
              dailyLogs={dailyLogs}
              onNavigate={navigateTo}
            />
          )}
          {activePage === 'tracker' && (
            <TrackerPage
              profile={profile}
              dailyLogs={dailyLogs}
              onSaveLog={handleSaveDailyLog}
              onNavigate={navigateTo}
            />
          )}
          {activePage === 'evolution' && (
            <EvolutionPage
              profile={profile}
              dailyLogs={dailyLogs}
              externalLogs={externalLogs}
              onAddExternalLog={handleAddExternalLog}
              onDeleteLog={handleDeleteDailyLog}
              onNavigate={navigateTo}
            />
          )}
          {activePage === 'recommendations' && (
            <RecommendationsPage
              profile={profile}
              dailyLogs={dailyLogs}
              onNavigate={navigateTo}
            />
          )}
          {activePage === 'profile' && (
            <ProfilePage
              profile={profile}
              dailyLogs={dailyLogs}
              externalLogs={externalLogs}
              isDemoMode={isDemoMode}
              onUpdateProfile={handleUpdateProfile}
              onActivateDemo={() => handleLaunchDemo('profile')}
              onResetAll={handleResetAll}
            />
          )}
        </main>

        <OnboardingModal
          isOpen={onboardingOpen}
          initialProfile={null}
          onClose={() => setOnboardingOpen(false)}
          onSave={handleSaveOnboarding}
          onUseDemo={() => handleLaunchDemo(activePage)}
        />
        {toast && <ToastBanner toast={toast} />}
      </div>
    );
  }

  function ToastBanner({ toast }) {
    return (
      <div className="fixed bottom-5 right-5 z-50 bv-toast">
        <div className="bv-card rounded-2xl px-4 py-3 border border-teal-200 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-900 shadow-lg">
          <Icon
            name={toast.tone === 'success' ? 'checkCircle' : 'info'}
            size={17}
            className={toast.tone === 'success' ? 'text-teal-600' : 'text-sky-600'}
          />
          <span>{toast.message}</span>
        </div>
      </div>
    );
  }

  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(<App />);
})();
