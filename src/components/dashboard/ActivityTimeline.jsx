import activityData from "../../data/activityData";

const ActivityTimeline = () => {
  return (
    <section className="rounded-3xl border border-white/5 bg-[#17181D] p-8">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
          Activity
        </p>

        <h2 className="mt-2 text-2xl font-bold">
          Recent Events
        </h2>
      </div>

      <div className="space-y-6">
        {activityData.map((item) => (
          <div
            key={item.id}
            className="flex items-start gap-4"
          >
            <div
              className={`mt-2 h-3 w-3 rounded-full ${
                item.status === "success"
                  ? "bg-emerald-400"
                  : item.status === "warning"
                  ? "bg-amber-400"
                  : "bg-cyan-400"
              }`}
            />

            <div>
              <p className="font-medium">
                {item.title}
              </p>

              <p className="text-sm text-zinc-500">
                {item.user}
              </p>

              <p className="mt-1 text-xs text-zinc-600">
                {item.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ActivityTimeline;