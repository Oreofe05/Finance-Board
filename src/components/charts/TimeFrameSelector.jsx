const timeframes = ["7D", "30D", "90D", "1Y"];

const TimeframeSelector = ({ active, onChange }) => {
  return (
    <div className="flex rounded-xl bg-zinc-900 p-1">
      {timeframes.map((item) => (
        <button
          key={item}
          onClick={() => onChange(item)}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
            active === item
              ? "bg-emerald-500 text-black"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default TimeframeSelector;