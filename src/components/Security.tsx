import type { UserSettings } from "../types";

interface Props {
  settings: UserSettings;
  update: <K extends keyof UserSettings>(
    key: K,
    value: UserSettings[K],
  ) => void;
}

export default function Security({ settings, update }: Props) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <h2>Security</h2>

      <label>
        <input
          className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          type="checkbox"
          checked={settings.twoFactorAuth}
          onChange={(e) => update("twoFactorAuth", e.target.checked)}
        />
        Enable Two Factor Authentication
      </label>
    </div>
  );
}
