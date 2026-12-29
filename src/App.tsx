import { lazy, Suspense } from 'react';
import { Outlet, Route, Routes } from 'react-router-dom';
import { JHandLoading } from '@/components/ui/status/JHandLoading';
import { RequireAuth } from '@/features/auth/components/RequireAuth';
import { LoginView } from '@/features/auth/views/LoginView';
import { RegisterView } from '@/features/auth/views/RegisterView';
import { DashboardView } from '@/features/dashboard/views/DashboardView';
import { EquityCalculatorView } from '@/features/equity-calculator/views/EquityCalculatorView';
import { HandReplayView } from '@/features/hands/views/HandReplayView';
import { HandResultView } from '@/features/hands/views/HandResultView';
import { PreFlopChartView } from '@/features/pre-flop-chart/views/PreFlopChartView';
import { SessionsView } from '@/features/sessions/views/SessionsView';
import { SettingsView } from '@/features/settings/views/SettingsView';
import { MainLayout } from '@/layouts/MainLayout';
import { LOGIN_PATH, REGISTER_PATH } from '@/lib/routes';

// Lazy so that the chart library (recharts) is only downloaded when a chart page is opened.
const SessionDetailView = lazy(() =>
  import('@/features/sessions/views/SessionDetailView').then((module) => ({ default: module.SessionDetailView })),
);
const ResultsView = lazy(() =>
  import('@/features/results/views/ResultsView').then((module) => ({ default: module.ResultsView })),
);

function App() {
  return (
    <Routes>
      <Route path={LOGIN_PATH} element={<LoginView />} />
      <Route path={REGISTER_PATH} element={<RegisterView />} />
      <Route
        element={
          <RequireAuth>
            <MainLayout>
              <Outlet />
            </MainLayout>
          </RequireAuth>
        }
      >
        <Route path="/" element={<DashboardView />} />
        <Route path="/settings" element={<SettingsView />} />
        <Route path="/pre-flop-chart" element={<PreFlopChartView />} />
        <Route path="/hand-result" element={<HandResultView />} />
        <Route path="/hand-result/:handId" element={<HandReplayView />} />
        <Route path="/sessions" element={<SessionsView />} />
        <Route
          path="/sessions/:sessionId"
          element={
            <Suspense fallback={<JHandLoading />}>
              <SessionDetailView />
            </Suspense>
          }
        />
        <Route
          path="/results"
          element={
            <Suspense fallback={<JHandLoading />}>
              <ResultsView />
            </Suspense>
          }
        />
        <Route path="/equity-calculator" element={<EquityCalculatorView />} />
      </Route>
    </Routes>
  );
}

export default App;
