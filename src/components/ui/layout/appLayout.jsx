import { Outlet } from "react-router-dom";

export default function AppLayout() {
  return (
    <div className="min-h-svh w-screen">
      {/* Header/Sidebar can go here */}
      <main className="p-4 md:p-6">
        <Outlet />
      </main>
    </div>
  );
}
