import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Users,
  Building2,
  Coins,
  Video,
  History,
  Armchair,
  UserCheck,
  Shield,
  BarChart3,
  Gift,
  Settings,
} from "lucide-react";
import Logo from "../assets/Frame 1686553342.svg";

const navItems = [
  { label: "Dashboard", path: "/", icon: <Home className="w-5 h-5" /> },
  { label: "Users", path: "/users", icon: <Users className="w-5 h-5" /> },
  {
    label: "Agencies",
    path: "/agencies",
    icon: <Building2 className="w-5 h-5" />,
  },
  {
    label: "Coin Management",
    path: "/coin-management",
    icon: <Coins className="w-5 h-5" />,
  },
  {
    label: "Live Streams",
    path: "/live-streams",
    icon: <Video className="w-5 h-5" />,
  },
  {
    label: "Transaction History",
    path: "/transaction-history",
    icon: <History className="w-5 h-5" />,
  },
  {
    label: "PK Masters",
    path: "/pk-masters",
    icon: <Armchair className="w-5 h-5" />,
  },
  {
    label: "KYC Centre",
    path: "/kyc-centre",
    icon: <UserCheck className="w-5 h-5" />,
  },
  {
    label: "Moderation",
    path: "/moderation",
    icon: <Shield className="w-5 h-5" />,
  },
  {
    label: "Analytics",
    path: "/analytics",
    icon: <BarChart3 className="w-5 h-5" />,
  },
  {
    label: "Gifts & Assets",
    path: "/gifts-assets",
    icon: <Gift className="w-5 h-5" />,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: <Settings className="w-5 h-5" />,
  },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="flex flex-col gap-0 pt-6   ">
      <aside className="flex-1  mb-4 pb-0  rounded-3xl bg-[#BCC5D7] flex flex-col rounded-xl border  border-gray-300 ">
        {/* Logo Section with top padding */}
        <div className="pt-1 px-4">
          <div className="flex items-center gap-3  py-3">
            <img src={Logo} alt="Logo" className="h-14 w-auto max-w-[200px]" />
          </div>
        </div>

        {/* Navigation with padding on all sides */}
        <nav className="flex-1 px-4 py-0 overflow-y-auto ">
          <div className="flex flex-col gap-1 ">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 pl-6 pr-2 py-2.5 rounded-lg transition-colors ${
                    isActive
                      ? " text-[#FE543C]"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {item.icon}
                  <span className="font-medium text-sm">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Bottom padding */}
        <div className="pb-4"></div>
      </aside>
    </div>
  );
}
