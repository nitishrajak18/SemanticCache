
import { Bell, Search, Menu } from "lucide-react";

function Header({ activePage, setIsOpen }) {
  return (
    <header className="sticky top-0 z-30 min-h-20 bg-slate-900 border-b border-slate-800 px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">

      <div className="flex items-center gap-3">
        {/* Mobile menu */}
        <button
          onClick={() => setIsOpen(true)}
          className="md:hidden text-slate-400 hover:text-white"
        >
          <Menu size={24} />
        </button>

        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-white">
            {activePage}
          </h2>

          <p className="text-xs sm:text-sm text-slate-400">
            Monitor your semantic caching engine
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <button className="text-slate-400 hover:text-white">
          <Search size={19} />
        </button>

        <button className="text-slate-400 hover:text-white">
          <Bell size={19} />
        </button>

        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
          S
        </div>
      </div>
    </header>
  );
}

export default Header;
