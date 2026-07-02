const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#181A20] p-4 shadow-xl">
      <p className="text-zinc-400">{label}</p>

      <h4 className="mt-2 text-lg font-bold text-emerald-400">
        ${payload[0].value.toLocaleString()}
      </h4>
    </div>
  );
};

export default CustomTooltip;