"use client";
import Dashboard from "./components/Dashboard";
import { DashboardProvider } from "./dashboardContext/dashboardContext";

const DefaultPage = () => {
  return (
    <div className="bg-slate-800 h-full flex flex-col justify-between">
      <DashboardProvider>
        <Dashboard />
      </DashboardProvider>
    </div>
  );
};

export default DefaultPage;
