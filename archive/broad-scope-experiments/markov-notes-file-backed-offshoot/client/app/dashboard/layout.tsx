import { DashboardProvider } from "./dashboardContext/dashboardContext";

export default function DashboardLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <>
      <DashboardProvider>
        {children}
        {modal}
      </DashboardProvider>
    </>
  );
}
