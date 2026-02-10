import { useState } from "react";
import type { Tab, UserSettings } from "./types";
import Tabs from "./components/Tabs.tsx";
import Account from "./components/Account.tsx";
import Appearance from "./components/Appearance.tsx";
import Notifications from "./components/Notifications.tsx";
import Security from "./components/Security.tsx";
import Summary from "./components/Summary.tsx";

import "./index.css";

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("account");

  const [settings, setSettings] = useState<UserSettings>({
    username: "Test Test",
    theme: "dark",
    notifications: true,
    twoFactorAuth: true,
  });

  function updateSettings<K extends keyof UserSettings>(
    key: K,
    value: UserSettings[K],
  ) {
    setSettings((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-6xl mx-auto grid grid-cols-3 gap-8">
        {/* LEFT PANEL */}
        <div className="col-span-2">
          <h1 className="text-3xl font-semibold mb-1">Settings</h1>
          <p className="text-gray-500 mb-6">
            Manage your account and preferences
          </p>

          <Tabs activeTab={activeTab} onChange={setActiveTab} />

          <div className="mt-6">
            {activeTab === "account" && (
              <Account settings={settings} update={updateSettings} />
            )}
            {activeTab === "appearance" && (
              <Appearance settings={settings} update={updateSettings} />
            )}
            {activeTab === "notifications" && (
              <Notifications settings={settings} update={updateSettings} />
            )}
            {activeTab === "security" && (
              <Security settings={settings} update={updateSettings} />
            )}
          </div>
        </div>

        {/* RIGHT SUMMARY */}
        <Summary settings={settings} />
      </div>
    </div>
  );
}
