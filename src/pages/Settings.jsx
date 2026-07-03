import ProfileSettings from "../components/settings/ProfileSettings";
import NotificationSettings from "../components/settings/NotificationSettings";

const Settings = () => {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
          Settings
        </p>

        <h1 className="mt-2 text-4xl font-bold">
          Workspace Settings
        </h1>

        <p className="mt-2 max-w-2xl text-zinc-400">
          Manage your profile, notifications, and workspace preferences.
        </p>
      </div>

      <ProfileSettings />

      <NotificationSettings />
    </div>
  );
};

export default Settings;