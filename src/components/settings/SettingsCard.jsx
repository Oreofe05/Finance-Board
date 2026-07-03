const SettingsCard = ({ title, description, children }) => {
  return (
    <section className="rounded-3xl border border-white/5 bg-[#17181D] p-8">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white">
          {title}
        </h2>

        <p className="mt-2 text-sm text-zinc-500">
          {description}
        </p>
      </div>

      {children}
    </section>
  );
};

export default SettingsCard;