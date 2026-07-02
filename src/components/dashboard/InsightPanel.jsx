import insightData from "../../data/insightData";

const colors = {
  emerald: "bg-emerald-500",
  cyan: "bg-cyan-500",
  purple: "bg-purple-500",
};

const InsightPanel = () => {
  return (
    <section className="rounded-3xl border border-white/5 bg-[#17181D] p-8">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
          AI Insights
        </p>

        <h2 className="mt-2 text-2xl font-bold">
          Business Intelligence
        </h2>
      </div>

      <div className="space-y-5">
        {insightData.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl bg-zinc-900 p-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">
                {item.title}
              </h3>

              <span
                className={`h-3 w-3 rounded-full ${colors[item.color]}`}
              />
            </div>

            <p className="mt-3 text-3xl font-bold">
              {item.value}
            </p>

            <p className="mt-2 text-sm text-zinc-400">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InsightPanel;