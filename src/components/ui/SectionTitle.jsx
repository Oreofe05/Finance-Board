const SectionTitle = ({
  eyebrow,
  title,
  subtitle,
}) => {
  return (
    <div className="space-y-2">
      <p
        className="
        uppercase
        tracking-[0.2em]
        text-xs
        text-zinc-500
        "
      >
        {eyebrow}
      </p>

      <h2
        className="
        text-3xl
        font-bold
        tracking-tight
        "
      >
        {title}
      </h2>

      <p className="text-zinc-400">
        {subtitle}
      </p>
    </div>
  );
};

export default SectionTitle;