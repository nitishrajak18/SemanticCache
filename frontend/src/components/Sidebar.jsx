
import {
  LayoutDashboard,
  MessageSquare,
  Database,
  BarChart3,
  Settings,
  Zap,
  X
} from "lucide-react";

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Query Playground", icon: MessageSquare },
  { name: "Cache Management", icon: Database },
  { name: "Analytics", icon: BarChart3 },
];

function Sidebar({ activePage, setActivePage, isOpen, setIsOpen }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`
          fixed md:sticky top-0 left-0 z-50
          w-64 h-screen shrink-0
          bg-slate-900 border-r border-slate-800
          flex flex-col p-5
          transition-transform duration-300
          md:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between gap-3 mb-10">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Zap size={23} className="text-white" />
            </div>

            <div>
              <h1 className="text-xl font-bold text-white">
                SemanticCache
              </h1>
              <p className="text-xs text-slate-400">
                Intelligent AI Caching
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="md:hidden text-slate-400 hover:text-white"
          >
            <X size={22} />
          </button>
        </div>

        <p className="text-xs text-slate-500 uppercase mb-3">
          Main Menu
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.name;

            return (
              <button
                key={item.name}
                onClick={() => {
                  setActivePage(item.name);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto pt-5 border-t border-slate-800">
          <button className="flex items-center gap-3 text-slate-400 hover:text-white px-4 py-3 text-sm">
            <Settings size={19} />
            Settings
          </button>

          <div className="mt-4 bg-slate-800 rounded-lg p-3">
            <p className="text-sm text-white font-medium">
              SemanticCache API
            </p>
            <p className="text-xs text-green-400 mt-1">
              ● Backend configured locally
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
