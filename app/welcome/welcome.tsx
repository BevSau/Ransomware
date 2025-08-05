import { useState } from "react";
import type { ViewType } from "../types/index";
import LoginScreen from "../components/common/LoginScreen";
import ReportedLogsView from "~/components/report/ReportedLogsView";
import Sidebar from "../components/common/Sidebar";
import TopBar from "../components/common/TopBar";
import DashboardView from "../components/dashboard/DashboardView";
import AlertsView from "../components/alerts/AlertsView";
import ThreatsView from "../components/threats/ThreatsView";
import MachineLearningView from "../components/ml/MachineLearningView";
import LogsView from "../components/logs/LogsView";
import UserManagement from "../components/users/UserManagement";

export default function Welcome() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState<ViewType>("dashboard");

  const login = () => setIsLoggedIn(true);
  const logout = () => setIsLoggedIn(false);

  if (!isLoggedIn) {
    return <LoginScreen login={login} />;
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar
        logout={logout}
        currentView={currentView}
        setCurrentView={setCurrentView}
      />

      <main className="flex-1 overflow-auto">
        <TopBar />
        <div className="p-6">
          {currentView === "dashboard" && <DashboardView />}
          {currentView === "alerts" && <AlertsView />}
          {currentView === "threats" && <ThreatsView />}
          {currentView === "machineLearning" && <MachineLearningView />}
          {currentView === "logs" && <LogsView />}
          {currentView === "reports" && <ReportedLogsView />}
          {currentView === "users" && <UserManagement />}
        </div>
      </main>
    </div>
  );
}
