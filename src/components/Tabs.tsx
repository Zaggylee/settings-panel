import type { Tab } from "../types";

interface Props {
  activeTab: Tab;
  onChange: (tab: Tab) => void;
}

const tabs: Tab[] = ["account", "appearance", "notifications", "security"];

export default function Tabs({ activeTab, onChange }: Props) {
  return (
    <div className="flex bg-gray-200 rounded-lg p-1 w-fit">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`px-6 py-2 rounded-md text-sm font-medium capitalize transition ${
            activeTab === tab
              ? "bg-white shadow text-black"
              : "text-gray-500 hover:text-black"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
