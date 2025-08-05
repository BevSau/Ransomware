import { useState } from "react";
import type { LogEntry, LogLevel } from "../../types";

export default function LogsView() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<LogLevel | "ALL">("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);
  const [isReporting, setIsReporting] = useState(false);
  const [reportStatus, setReportStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const logsPerPage = 15;

  // Sample log data (same as before)
  const logEntries: LogEntry[] = [
    {
      id: 1,
      timestamp: "2023-04-22 14:30:15",
      level: "INFO",
      source: "Authentication",
      message: "User jsmith logged in successfully",
      user: "jsmith",
    },
    {
      id: 2,
      timestamp: "2023-04-22 14:28:42",
      level: "WARNING",
      source: "Firewall",
      message: "Blocked suspicious IP: 192.168.34.56",
      user: "System",
    },
    {
      id: 3,
      timestamp: "2023-04-22 14:25:18",
      level: "INFO",
      source: "Database",
      message: "Backup completed successfully",
      user: "backup-svc",
    },
    {
      id: 4,
      timestamp: "2023-04-22 14:22:05",
      level: "ERROR",
      source: "API Gateway",
      message: "Failed to process request from 10.0.0.23",
      user: "api-gateway",
    },
    {
      id: 5,
      timestamp: "2023-04-22 14:20:33",
      level: "CRITICAL",
      source: "AntiVirus",
      message: "Detected ransomware: invoice.exe",
      user: "av-svc",
    },
    {
      id: 6,
      timestamp: "2023-04-22 14:18:57",
      level: "INFO",
      source: "System",
      message: "Server maintenance started",
      user: "admin",
    },
    {
      id: 7,
      timestamp: "2023-04-22 14:15:42",
      level: "DEBUG",
      source: "Application",
      message: "Processing request ID: 12345",
      user: "app-svc",
    },
    {
      id: 8,
      timestamp: "2023-04-22 14:12:29",
      level: "INFO",
      source: "Network",
      message: "New device connected: 00:1A:2B:3C:4D:5E",
      user: "System",
    },
    {
      id: 9,
      timestamp: "2023-04-22 14:10:15",
      level: "WARNING",
      source: "Database",
      message: "High CPU usage detected on DB-02",
      user: "monitoring",
    },
    {
      id: 10,
      timestamp: "2023-04-22 14:08:42",
      level: "ERROR",
      source: "Email Gateway",
      message: "Failed to deliver message to user@external.com",
      user: "email-svc",
    },
    {
      id: 11,
      timestamp: "2023-04-22 14:05:33",
      level: "INFO",
      source: "Authentication",
      message: "User mjohnson logged out",
      user: "mjohnson",
    },
    {
      id: 12,
      timestamp: "2023-04-22 14:02:18",
      level: "CRITICAL",
      source: "Firewall",
      message: "Multiple failed login attempts from 94.23.45.67",
      user: "System",
    },
    {
      id: 13,
      timestamp: "2023-04-22 13:58:42",
      level: "INFO",
      source: "Backup",
      message: "Incremental backup started",
      user: "backup-svc",
    },
    {
      id: 14,
      timestamp: "2023-04-22 13:55:29",
      level: "WARNING",
      source: "System",
      message: "Disk usage at 85% on server FS-01",
      user: "monitoring",
    },
    {
      id: 15,
      timestamp: "2023-04-22 13:52:17",
      level: "DEBUG",
      source: "Application",
      message: "Request completed in 342ms",
      user: "app-svc",
    },
    {
      id: 16,
      timestamp: "2023-04-22 13:50:05",
      level: "INFO",
      source: "Authentication",
      message: "Password changed for user rwilliams",
      user: "rwilliams",
    },
    {
      id: 17,
      timestamp: "2023-04-22 13:48:33",
      level: "ERROR",
      source: "API Gateway",
      message: "Timeout processing request from 10.0.0.45",
      user: "api-gateway",
    },
    {
      id: 18,
      timestamp: "2023-04-22 13:45:22",
      level: "CRITICAL",
      source: "AntiVirus",
      message: "Quarantined malicious file: report.exe",
      user: "av-svc",
    },
    {
      id: 19,
      timestamp: "2023-04-22 13:42:18",
      level: "INFO",
      source: "System",
      message: "Security policy updated",
      user: "admin",
    },
    {
      id: 20,
      timestamp: "2023-04-22 13:40:05",
      level: "WARNING",
      source: "Firewall",
      message: "Port scan detected from 78.91.23.45",
      user: "System",
    },
  ];

  // Filter logs based on search and level
  const filteredLogs = logEntries.filter((log) => {
    const matchesSearch =
      log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.source.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.user.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = selectedLevel === "ALL" || log.level === selectedLevel;
    return matchesSearch && matchesLevel;
  });

  // Pagination
  const indexOfLastLog = currentPage * logsPerPage;
  const indexOfFirstLog = indexOfLastLog - logsPerPage;
  const currentLogs = filteredLogs.slice(indexOfFirstLog, indexOfLastLog);
  const totalPages = Math.ceil(filteredLogs.length / logsPerPage);

  // Get log level color
  const getLevelColor = (level: LogLevel) => {
    switch (level) {
      case "INFO":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200";
      case "WARNING":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200";
      case "ERROR":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-200";
      case "CRITICAL":
        return "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200";
      case "DEBUG":
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
    }
  };

  // Open log details modal
  const openLogDetails = (log: LogEntry) => {
    setSelectedLog(log);
    setReportStatus("idle"); // Reset report status when opening new log
  };

  // Close modal
  const closeModal = () => {
    setSelectedLog(null);
    setIsReporting(false);
    setReportStatus("idle");
  };

  // Report log entry (simulated API call)
  const reportLogEntry = async () => {
    if (!selectedLog) return;

    setIsReporting(true);
    setReportStatus("idle");

    try {
      // Simulate API call to report log
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // In a real app, you would make an API call here:
      // const response = await fetch('/api/logs/report', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ logId: selectedLog.id })
      // });

      // Simulated success
      setReportStatus("success");

      // In a real app, you might want to update the log entry locally
      // or refetch data to show it's been reported
    } catch (error) {
      setReportStatus("error");
      console.error("Failed to report log:", error);
    } finally {
      setIsReporting(false);
    }
  };

  return (
    <div>
      {/* Log Details Modal */}
      {selectedLog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg w-full max-w-7xl max-h-[90vh] overflow-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                    Log Entry Details
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Detailed view of log entry #{selectedLog.id}
                  </p>
                </div>
                <button
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Report Status Indicator */}
              {reportStatus === "success" && (
                <div className="mb-4 p-3 bg-green-100 text-green-800 rounded-lg flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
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
                  Log reported successfully! Our security team has been
                  notified.
                </div>
              )}

              {reportStatus === "error" && (
                <div className="mb-4 p-3 bg-red-100 text-red-800 rounded-lg flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Failed to report log. Please try again.
                </div>
              )}

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Timestamp
                    </h3>
                    <p className="mt-1 text-gray-900 dark:text-white">
                      {selectedLog.timestamp}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Log Level
                    </h3>
                    <p className="mt-1">
                      <span
                        className={`px-3 py-1 text-sm font-semibold rounded-full ${getLevelColor(selectedLog.level)}`}
                      >
                        {selectedLog.level}
                      </span>
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      User
                    </h3>
                    <p className="mt-1 text-gray-900 dark:text-white">
                      {selectedLog.user}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Source
                  </h3>
                  <p className="mt-1 text-gray-900 dark:text-white">
                    {selectedLog.source}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Full Message
                  </h3>
                  <div className="mt-2 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <p className="text-gray-800 dark:text-gray-200 whitespace-pre-wrap">
                      {selectedLog.message}
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mt-4">
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                    Raw Data
                  </h3>
                  <pre className="text-xs text-gray-700 dark:text-gray-300 overflow-x-auto">
                    {JSON.stringify(selectedLog, null, 2)}
                  </pre>
                </div>
              </div>

              {/* Reporting Section */}
              <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-6">
                <h3 className="text-lg font-medium text-gray-800 dark:text-white mb-3">
                  Report Suspicious Activity
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Found something suspicious? Report this log entry to our
                  security team for further investigation.
                </p>

                <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-4">
                  <div className="flex">
                    <svg
                      className="w-5 h-5 text-blue-500 dark:text-blue-400 mt-0.5 mr-2 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <p className="text-blue-700 dark:text-blue-300">
                      Reports are sent directly to our security team. Please
                      provide any additional details in the box below.
                    </p>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Additional Information
                  </label>
                  <textarea
                    placeholder="Explain why you're reporting this log entry..."
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                    rows={3}
                  ></textarea>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-3">
                <button
                  onClick={closeModal}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  Close
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center">
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  Export Entry
                </button>
                <button
                  onClick={reportLogEntry}
                  disabled={isReporting || reportStatus === "success"}
                  className={`px-4 py-2 rounded-lg flex items-center justify-center ${
                    reportStatus === "success"
                      ? "bg-green-600 text-white"
                      : isReporting
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-red-600 hover:bg-red-700 text-white"
                  }`}
                >
                  {isReporting ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Reporting...
                    </>
                  ) : reportStatus === "success" ? (
                    <>
                      <svg
                        className="w-4 h-4 mr-2"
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
                      Reported
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-4 h-4 mr-2"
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
                      Report to Security Team
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main UI */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
          System Logs
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Audit trail of all system activities and security events
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search logs..."
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <svg
                className="w-5 h-5 absolute left-3 top-2.5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            <select
              value={selectedLevel}
              onChange={(e) =>
                setSelectedLevel(e.target.value as LogLevel | "ALL")
              }
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="ALL">All Levels</option>
              <option value="INFO">Info</option>
              <option value="WARNING">Warning</option>
              <option value="ERROR">Error</option>
              <option value="CRITICAL">Critical</option>
              <option value="DEBUG">Debug</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <button className="flex items-center text-sm bg-gray-100 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-200 py-1.5 px-4 rounded-lg">
              <svg
                className="w-4 h-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Export
            </button>
            <button className="flex items-center text-sm bg-blue-600 hover:bg-blue-700 text-white py-1.5 px-4 rounded-lg">
              <svg
                className="w-4 h-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              New Log
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Timestamp
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Level
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Source
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Message
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {currentLogs.map((log) => (
                <tr
                  key={log.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    {log.timestamp}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${getLevelColor(log.level)}`}
                    >
                      {log.level}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800 dark:text-gray-200">
                    {log.source}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-800 dark:text-gray-300 max-w-md">
                    <div className="truncate max-w-xs md:max-w-md lg:max-w-lg xl:max-w-xl">
                      {log.message}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    {log.user}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button
                      onClick={() => openLogDetails(log)}
                      className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 mr-3"
                    >
                      View Details
                    </button>
                    <button className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="bg-white dark:bg-gray-800 px-6 py-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-sm text-gray-700 dark:text-gray-300">
              Showing <span className="font-medium">{indexOfFirstLog + 1}</span>{" "}
              to{" "}
              <span className="font-medium">
                {Math.min(indexOfLastLog, filteredLogs.length)}
              </span>{" "}
              of <span className="font-medium">{filteredLogs.length}</span> logs
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className={`px-3 py-1 rounded-md ${
                  currentPage === 1
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed dark:bg-gray-700"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-200"
                }`}
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-1 rounded-md ${
                      currentPage === page
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 hover:bg-gray-200 text-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-200"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}

              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                className={`px-3 py-1 rounded-md ${
                  currentPage === totalPages
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed dark:bg-gray-700"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-200"
                }`}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Log Statistics
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-600 dark:text-gray-300">
                  Total Logs
                </span>
                <span className="font-medium text-gray-800 dark:text-white">
                  1,248
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: "100%" }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-600 dark:text-gray-300">
                  Errors & Critical
                </span>
                <span className="font-medium text-red-600 dark:text-red-400">
                  142
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                <div
                  className="bg-red-500 h-2 rounded-full"
                  style={{ width: "11.4%" }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-600 dark:text-gray-300">
                  Warnings
                </span>
                <span className="font-medium text-yellow-600 dark:text-yellow-400">
                  87
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                <div
                  className="bg-yellow-500 h-2 rounded-full"
                  style={{ width: "7%" }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-600 dark:text-gray-300">
                  Info & Debug
                </span>
                <span className="font-medium text-blue-600 dark:text-blue-400">
                  1,019
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: "81.6%" }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Log Sources
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <h4 className="font-medium text-gray-800 dark:text-white mb-2">
                Top Sources
              </h4>
              <ul className="space-y-2">
                <li className="flex justify-between">
                  <span>Authentication</span>
                  <span className="font-medium">312</span>
                </li>
                <li className="flex justify-between">
                  <span>Firewall</span>
                  <span className="font-medium">287</span>
                </li>
                <li className="flex justify-between">
                  <span>Application</span>
                  <span className="font-medium">198</span>
                </li>
                <li className="flex justify-between">
                  <span>System</span>
                  <span className="font-medium">176</span>
                </li>
                <li className="flex justify-between">
                  <span>Database</span>
                  <span className="font-medium">154</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <h4 className="font-medium text-gray-800 dark:text-white mb-2">
                Log Levels
              </h4>
              <ul className="space-y-2">
                <li className="flex justify-between">
                  <span>INFO</span>
                  <span className="font-medium text-blue-600 dark:text-blue-400">
                    845
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>WARNING</span>
                  <span className="font-medium text-yellow-600 dark:text-yellow-400">
                    87
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>ERROR</span>
                  <span className="font-medium text-orange-600 dark:text-orange-400">
                    63
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>CRITICAL</span>
                  <span className="font-medium text-red-600 dark:text-red-400">
                    79
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>DEBUG</span>
                  <span className="font-medium text-gray-600 dark:text-gray-400">
                    174
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
