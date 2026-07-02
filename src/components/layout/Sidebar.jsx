import { ChevronLeft } from "lucide-react";
import navigation from "../../data/navigation";

const Sidebar = ({ collapsed, toggleSidebar }) => {
  return (
    <aside
      className={`
      hidden lg:flex
      flex-col
      bg-[#111113]
      border-r border-white/5
      transition-all
      duration-300
      ${
        collapsed
          ? "w-20"
          : "w-72"
      }
      `}
    >
      <div className="h-20 flex items-center justify-between px-6">

        {!collapsed && (
          <div>
            <h1 className="font-bold text-xl">
              FinSight
            </h1>

            <p className="text-xs text-zinc-500">
              Financial Intelligence
            </p>
          </div>
        )}

        <button
          onClick={toggleSidebar}
          className="h-10 w-10 rounded-xl bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center transition"
        >
          <ChevronLeft
            size={18}
            className={
              collapsed
                ? "rotate-180 transition"
                : "transition"
            }
          />
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-6">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-zinc-800 transition cursor-pointer"
            >
              <Icon size={20} />

              {!collapsed && (
                <span>{item.title}</span>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;