import type { ThreatIndicatorProps } from "../../types";

export default function ThreatsView() {
  const threats: ThreatIndicatorProps[] = [
    {
      indicator: "192.168.34.56",
      type: "IP Address",
      firstSeen: "2023-04-12",
      lastSeen: "2 hours ago",
      confidence: "High",
      status: "Active",
    },
    {
      indicator: "malware-domain.com",
      type: "Domain",
      firstSeen: "2023-04-10",
      lastSeen: "5 hours ago",
      confidence: "Medium",
      status: "Active",
    },
    {
      indicator: "a1b2c3d4e5f6...",
      type: "File Hash",
      firstSeen: "2023-04-05",
      lastSeen: "1 day ago",
      confidence: "High",
      status: "Active",
    },
    {
      indicator: "user@malicious.com",
      type: "Email",
      firstSeen: "2023-04-15",
      lastSeen: "3 days ago",
      confidence: "Low",
      status: "Inactive",
    },
  ];
  return (
    <div>
      <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
        Threat Intelligence
      </h2>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-center p-4">
            <h3 className="font-semibold text-gray-800 dark:text-white">
              Active Threat Indicators
            </h3>
            <button className="text-sm bg-blue-600 hover:bg-blue-700 text-white py-1.5 px-4 rounded-lg">
              Add Indicator
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Indicator
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  First Seen
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Last Seen
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Confidence
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {threats.map((threat, index) => (
                <tr
                  key={index}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200">
                    {threat.indicator}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    {threat.type}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    {threat.firstSeen}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    {threat.lastSeen}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        threat.confidence === "High"
                          ? "text-red-700 bg-red-100 dark:text-red-100 dark:bg-red-700"
                          : threat.confidence === "Medium"
                            ? "text-yellow-700 bg-yellow-100 dark:text-yellow-100 dark:bg-yellow-700"
                            : "text-green-700 bg-green-100 dark:text-green-100 dark:bg-green-700"
                      }`}
                    >
                      {threat.confidence}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        threat.status === "Active"
                          ? "text-red-800 bg-red-100 dark:text-red-200 dark:bg-red-900/50"
                          : "text-green-800 bg-green-100 dark:text-green-200 dark:bg-green-900/50"
                      }`}
                    >
                      {threat.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
