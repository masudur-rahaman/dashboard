import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-black p-4 md:p-6">
      {/* Main Container with Rounded Corners */}
      <div className="max-w-screen-2xl mx-auto  overflow-hidden">
        {/* Header - Top Section */}
        <div className="relative z-10">
          <Header />
        </div>

        {/* Sidebar and Content Container with Blue Background */}
        <div className="flex bg-[#90B4C8]">
          {/* Sidebar with more left spacing */} 
          <div className="w-64 pl-14 pt-4 pb-4 bg-[#90B4C8]">
            <Sidebar />
          </div>

          {/* Main Content Area with Rounded Top-Left Corner */}
          <div className="flex-1 pt-4 pb-4 pl-0 rounded-tl-3xl overflow-hidden bg-[#90B4C8]">
            <div className="p-4 md:p-6 min-h-full shadow-sm h-full">
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}