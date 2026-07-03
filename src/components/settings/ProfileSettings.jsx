import SettingsCard from "./SettingsCard";

const ProfileSettings = () => {
  return (
    <SettingsCard
      title="Profile"
      description="Manage your personal information."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-zinc-400">
            Full Name
          </label>

          <input
            defaultValue="John Doe"
            className="w-full rounded-xl border border-white/5 bg-[#111113] px-4 py-3 outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-zinc-400">
            Email
          </label>

          <input
            defaultValue="john@company.com"
            className="w-full rounded-xl border border-white/5 bg-[#111113] px-4 py-3 outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      <button className="mt-6 rounded-xl bg-emerald-500 px-6 py-3 font-medium transition hover:bg-emerald-400">
        Save Changes
      </button>
    </SettingsCard>
  );
};

export default ProfileSettings;