import { useState } from "react";
import SettingsCard from "./SettingsCard";

const NotificationSettings = () => {
  const [email, setEmail] = useState(true);
  const [push, setPush] = useState(false);

  return (
    <SettingsCard
      title="Notifications"
      description="Choose how you receive updates."
    >
      <div className="space-y-5">
        <label className="flex items-center justify-between">
          <span>Email Notifications</span>

          <input
            type="checkbox"
            checked={email}
            onChange={() => setEmail(!email)}
          />
        </label>

        <label className="flex items-center justify-between">
          <span>Push Notifications</span>

          <input
            type="checkbox"
            checked={push}
            onChange={() => setPush(!push)}
          />
        </label>
      </div>
    </SettingsCard>
  );
};

export default NotificationSettings;