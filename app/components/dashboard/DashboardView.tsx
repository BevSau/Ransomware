import type { SecurityEvent, ThreatType } from "../../types";

export default function DashboardView() {
  const securityEvents: SecurityEvent[] = [
    {
      event: "Unauthorized Access Attempt",
      source: "192.168.1.45",
      severity: "High",
      time: "2 min ago",
    },
    {
      event: "Malware Detected",
      source: "Employee Workstation",
      severity: "Critical",
      time: "15 min ago",
    },
    {
      event: "Data Exfiltration Attempt",
      source: "External Network",
      severity: "High",
      time: "42 min ago",
    },
    {
      event: "Phishing Email Reported",
      source: "user@company.com",
      severity: "Medium",
      time: "1 hour ago",
    },
    {
      event: "Suspicious Login",
      source: "VPN Gateway",
      severity: "Medium",
      time: "2 hours ago",
    },
  ];

  const threatDistribution: ThreatType[] = [
    { name: "Malware", percentage: 45, color: "bg-red-500", count: 18 },
    { name: "Phishing", percentage: 25, color: "bg-orange-500", count: 10 },
    {
      name: "Unauthorized Access",
      percentage: 15,
      color: "bg-yellow-500",
      count: 6,
    },
    {
      name: "Data Exfiltration",
      percentage: 10,
      color: "bg-blue-500",
      count: 4,
    },
    { name: "Other", percentage: 5, color: "bg-gray-500", count: 2 },
  ];
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden">
          <div className="p-5 flex items-start">
            <div className="flex-shrink-0 p-3 rounded-lg bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016zM12 9v2m0 4h.01"
                />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Active Threats
              </h3>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                24
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                +3 since yesterday
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden">
          <div className="p-5 flex items-start">
            <div className="flex-shrink-0 p-3 rounded-lg bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                High Severity
              </h3>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                8
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Critical issues
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden">
          <div className="p-5 flex items-start">
            <div className="flex-shrink-0 p-3 rounded-lg bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Incidents Resolved
              </h3>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                42
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                This week
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden">
          <div className="p-5 flex items-start">
            <div className="flex-shrink-0 p-3 rounded-lg bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Avg. Response Time
              </h3>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                28m
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Improved by 12%
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Recent Security Events
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead>
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Event
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Source
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Severity
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Time
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {securityEvents.map((event, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-800 dark:text-gray-200">
                      {event.event}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                      {event.source}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          event.severity === "Critical"
                            ? "text-red-700 bg-red-100 dark:text-red-100 dark:bg-red-700"
                            : event.severity === "High"
                              ? "text-orange-700 bg-orange-100 dark:text-orange-100 dark:bg-orange-700"
                              : "text-yellow-700 bg-yellow-100 dark:text-yellow-100 dark:bg-yellow-700"
                        }`}
                      >
                        {event.severity}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                      {event.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Threat Distribution
          </h2>
          <div className="space-y-4">
            {threatDistribution.map((threat, index) => (
              <div key={index}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {threat.name}
                  </span>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {threat.percentage}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                  <div
                    className={`${threat.color} h-2 rounded-full`}
                    style={{ width: `${threat.percentage}%` }}
                  ></div>
                </div>
                <div className="text-right text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {threat.count} incidents
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
