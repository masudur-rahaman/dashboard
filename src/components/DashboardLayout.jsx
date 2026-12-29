import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function DashboardLayout() {
  return (
    <div>
      <Header />
      <div className="flex pl-8 pr-3 py-6 space-x-2 lg:space-x-3"> {/* Custom horizontal spacing */}
        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
        <div className="w-64 xl:w-72 pl-14 pr-2">
          <Sidebar />
        </div>
      </div>
    </div>
  );
}