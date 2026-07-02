const Sparkline = ({
  color = "#10B981",
}) => {
  return (
    <svg
      viewBox="0 0 120 40"
      className="w-full h-14"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient
          id={color}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor={color}
            stopOpacity="0.5"
          />

          <stop
            offset="100%"
            stopColor={color}
            stopOpacity="0"
          />
        </linearGradient>
      </defs>

      <path
        d="M0 30 L15 28 L30 20 L45 25 L60 15 L75 17 L90 8 L105 12 L120 5"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />

      <path
        d="M0 40 L0 30 L15 28 L30 20 L45 25 L60 15 L75 17 L90 8 L105 12 L120 5 L120 40 Z"
        fill={`url(#${color})`}
      />
    </svg>
  );
};

export default Sparkline;