import { Download, Plus } from "lucide-react";

const DashboardHeader = () => {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
          Dashboard
        </p>

        <h1 className="mt-2 text-5xl font-bold tracking-tight">
          Financial Intelligence
        </h1>

        <p className="mt-3 max-w-2xl text-zinc-400">
          Monitor revenue, customer growth, transactions, and
          operational performance from one place.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">

        <div className="rounded-2xl border border-white/5 bg-[#17181D] px-5 py-4">
          <p className="text-xs text-zinc-500">
            Today
          </p>

          <p className="mt-1 font-semibold">
            {today}
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#17181D] px-5 py-4 transition hover:bg-[#20232B]">
          <Download size={18} />
          Export
        </button>

        <button className="flex items-center gap-2 rounded-2xl bg-emerald-500 px-5 py-4 font-semibold text-black transition hover:bg-emerald-400">
          <Plus size={18} />
          New Report
        </button>

      </div>

    </div>
  );
};

export default DashboardHeader;