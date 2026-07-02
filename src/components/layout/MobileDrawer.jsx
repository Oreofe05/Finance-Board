import { X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import navigation from "../../data/navigation";

const MobileDrawer = ({ open, close }) => {
  const location = useLocation();

  return (
    <>
      {/* Overlay */}
      <div
        onClick={close}
        className={`fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 lg:hidden ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}
      <aside
        className={`fixed left-0 top-0 z-50 h-full w-72 bg-[#111113] border-r border-white/10 transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex h-20 items-center justify-between border-b border-white/5 px-6">
          <div>
            <h1 className="text-xl font-bold text-white">
              FinSight
            </h1>

            <p className="text-xs text-zinc-500">
              Financial Intelligence
            </p>
          </div>

          <button
            onClick={close}
            className="rounded-lg p-2 hover:bg-zinc-800 transition"
          >
            <X className="h-5 w-5 text-white" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-6 flex flex-col gap-2 px-4">
          {navigation.map((item) => {
            const Icon = item.icon;

            const active =
              location.pathname === item.path;

            return (
              <Link
                key={item.id}
                to={item.path}
                onClick={close}
                className={`flex items-center gap-4 rounded-xl px-4 py-3 transition-all ${
                  active
                    ? "bg-emerald-500/15 text-emerald-400"
                    : "text-zinc-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon size={20} />

                <span>{item.title}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default MobileDrawer;