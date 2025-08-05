import type { AlertCardProps } from "../../types/index";

export default function AlertsView() {
  const alerts: AlertCardProps[] = [
    {
      title: "Multiple Failed Login Attempts",
      severity: "High",
      source: "192.168.1.23",
      time: "10 minutes ago",
      description:
        "15 failed login attempts detected on user account jsmith within 5 minutes",
    },
    {
      title: "Suspicious File Download",
      severity: "Critical",
      source: "Employee Workstation (WS-045)",
      time: "45 minutes ago",
      description:
        "Executable file downloaded from suspicious domain and executed",
    },
    {
      title: "Unusual Data Transfer",
      severity: "Medium",
      source: "Database Server (DB-02)",
      time: "2 hours ago",
      description: "Large volume of data transferred to external IP address",
    },
    {
      title: "Phishing Email Detected",
      severity: "Medium",
      source: "Email Gateway",
      time: "3 hours ago",
      description:
        "Multiple employees received phishing email with malicious attachment",
    },
  ];

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
        Security Alerts
      </h2>
      <div className="grid grid-cols-1 gap-4">
        {alerts.map((alert, index) => (
          <div
            key={index}
            className={`bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden border-l-4 ${
              alert.severity === "Critical"
                ? "border-red-500"
                : alert.severity === "High"
                  ? "border-orange-500"
                  : "border-yellow-500"
            }`}
          >
            <div className="p-4">
              <div className="flex items-start">
                <div
                  className={`w-3 h-3 rounded-full mt-1.5 ${
                    alert.severity === "Critical"
                      ? "bg-red-500"
                      : alert.severity === "High"
                        ? "bg-orange-500"
                        : "bg-yellow-500"
                  }`}
                ></div>
                <div className="ml-3 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      {alert.title}
                    </h3>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {alert.time}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    {alert.description}
                  </p>
                  <div className="mt-3 flex items-center text-sm">
                    <span className="text-gray-500 dark:text-gray-400">
                      Source:
                    </span>
                    <span className="ml-2 font-medium text-gray-700 dark:text-gray-300">
                      {alert.source}
                    </span>
                    <span className="mx-3 text-gray-300 dark:text-gray-600">
                      •
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">
                      Severity:
                    </span>
                    <span className="ml-2 font-medium text-gray-700 dark:text-gray-300">
                      {alert.severity}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex space-x-3">
                <button className="text-sm bg-blue-600 hover:bg-blue-700 text-white py-1.5 px-4 rounded-lg">
                  Investigate
                </button>
                <button className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-200 py-1.5 px-4 rounded-lg">
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
