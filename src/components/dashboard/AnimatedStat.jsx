import CountUp from "react-countup";

const AnimatedStat = ({
  title,
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  color = "emerald",
}) => {
  const colors = {
    emerald: "text-emerald-400",
    cyan: "text-cyan-400",
    purple: "text-purple-400",
    rose: "text-rose-400",
  };

  return (
    <div className="rounded-3xl border border-white/5 bg-[#17181D] p-6">
      <p className="text-sm uppercase tracking-[0.18em] text-zinc-500">
        {title}
      </p>

      <h2 className={`mt-5 text-4xl font-bold ${colors[color]}`}>
        {prefix}
        <CountUp
          end={value}
          duration={2.5}
          separator=","
          decimals={decimals}
        />
        {suffix}
      </h2>
    </div>
  );
};

export default AnimatedStat;