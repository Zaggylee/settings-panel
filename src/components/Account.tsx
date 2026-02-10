import type { UserSettings } from "../types";

interface Props {
  settings: UserSettings;
  update: <K extends keyof UserSettings>(
    key: K,
    value: UserSettings[K],
  ) => void;
}

export default function Account({ settings, update }: Props) {
  return (
    <div>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-2xl font-semibold">Profile Information</h2>
        <p className="text-sm text-gray-400 pb-6">
          Update your account details
        </p>

        <label className="font-semibold">Username</label>
        <input
          className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={settings.username}
          onChange={(e) => update("username", e.target.value)}
        />
        <p className="text-sm text-gray-400 mt-2">
          This is your public display name. It can be changed anytime.
        </p>
      </div>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mt-7">
        <h2 className="text-2xl font-semibold">Account Status</h2>
        <p className="text-sm text-gray-400 pb-6">Your account information</p>

        <div className="flex justify-between">
          <p className="font-semibold">Account Type</p>
          <p className="text-gray-400">Premium</p>
        </div>
        <div className="flex justify-between mt-2.5">
          <p className="font-semibold">Member Since</p>
          <p className="text-gray-400">January 2024</p>
        </div>
      </div>
    </div>
  );
}
