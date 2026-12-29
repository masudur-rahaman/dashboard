import { LogOut } from "lucide-react";
import Logo from "../assets/Frame 1686553342-1.svg";

export default function Header() {
  return (
    <header className="w-full px-6 md:px-11 py-4 bg-[#EBF6FF] shadow-md flex items-center justify-between">
      <div className="flex items-center gap-3">
        <img src={Logo} alt="Logo" className="h-14 w-auto max-w-[200px]" />
      </div>

      <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-[#BE8283]">
        <LogOut className="w-5 h-10" />
        <span className="font-medium h-7">Logout</span>
      </button>
    </header>
  );
}
