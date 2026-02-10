import type { UserSettings } from "../types";

interface Props {
  settings: UserSettings;
}

export default function Summary({ settings }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-fit">
      <h2 className="text-xl font-semibold mb-2">Summary</h2>
      <p className="text-sm text-gray-400 pb-4 ">Your current configuration</p>

      <div className="space-y-4 text-sm">
        <div>
          <p className="text-gray-500">USERNAME</p>
          <p className="font-medium">{settings.username}</p>
        </div>

        <div>
          <p className="text-gray-500">THEME</p>
          <span className="inline-block bg-black text-white px-3 py-1 rounded-full text-xs">
            {settings.theme === "dark" ? "🌙 Dark" : "☀️ Light"}
          </span>
        </div>

        <div>
          <p className="text-gray-500">NOTIFICATIONS</p>
          <span className="inline-block bg-black text-white px-3 py-1 rounded-full text-xs">
            {settings.notifications ? "✔ Enabled" : "✖ Disabled"}
          </span>
        </div>

        <div>
          <p className="text-gray-500">2FA STATUS</p>
          <span className="inline-block bg-black text-white px-3 py-1 rounded-full text-xs">
            {settings.twoFactorAuth ? "🔒 Active" : "Off"}
          </span>
        </div>

        <p className="text-xs text-gray-400 pt-4 border-t">
          All changes are applied instantly.
        </p>
      </div>
    </div>
  );
}
