import { useState } from 'react'
import AppShell from './components/AppShell'
import TopBar from './components/TopBar'
import TabBar from './components/TabBar'
import SplashScreen from './components/SplashScreen'
import InstallBanner from './components/InstallBanner'
import OfflineBanner from './components/OfflineBanner'
import OnboardingScreen from './screens/OnboardingScreen'
import HomeScreen from './screens/HomeScreen'
import DispensaScreen from './screens/DispensaScreen'
import RicetteScreen from './screens/RicetteScreen'
import ProfiloScreen from './screens/ProfiloScreen'
import useAppState from './hooks/useAppState'
import useInstallPrompt from './hooks/useInstallPrompt'
import useOnlineStatus from './hooks/useOnlineStatus'

const TAB_TITLES = {
  home:     'NutriCoach',
  dispensa: 'Dispensa',
  ricette:  'Ricette',
  profilo:  'Profilo',
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const appState   = useAppState()
  const isOnline   = useOnlineStatus()
  const { loading, onboardingCompleted, completeOnboarding } = appState
  const { isIos, shouldShowIos, shouldShowAndroid, promptInstall, snooze } = useInstallPrompt()

  if (loading) return <SplashScreen />

  if (!onboardingCompleted) {
    return <OnboardingScreen onComplete={(data) => completeOnboarding(data)} />
  }

  return (
    <AppShell>
      <TopBar title={TAB_TITLES[activeTab]} />
      <OfflineBanner isOnline={isOnline} />

      <main className="flex-1 flex flex-col overflow-y-auto">
        {activeTab === 'home'     && <HomeScreen     appState={appState} navigate={setActiveTab} />}
        {activeTab === 'dispensa' && <DispensaScreen appState={appState} />}
        {activeTab === 'ricette'  && <RicetteScreen  appState={appState} />}
        {activeTab === 'profilo'  && <ProfiloScreen  appState={appState} />}
      </main>

      <TabBar active={activeTab} onChange={setActiveTab} />

      <InstallBanner
        shouldShowIos={shouldShowIos}
        shouldShowAndroid={shouldShowAndroid}
        onInstall={promptInstall}
        onSnooze={snooze}
      />
    </AppShell>
  )
}
