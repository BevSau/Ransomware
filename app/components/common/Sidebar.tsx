import type { ViewType } from "../../types";

interface SidebarProps {
  logout: () => void;
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
}

export default function Sidebar({
  logout,
  currentView,
  setCurrentView,
}: SidebarProps) {
  return (
    <div className="w-64 bg-gray-800 text-white flex flex-col">
      <div className="p-4 flex items-center">
        <div className="w-10 mr-3">
          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-10 h-10" />
        </div>
        <h1 className="text-xl font-bold">SOC Dashboard</h1>
      </div>

      <nav className="flex-1 px-2 py-4">
        <button
          onClick={() => setCurrentView("dashboard")}
          className={`flex items-center w-full p-3 mb-1 rounded-lg transition ${
            currentView === "dashboard"
              ? "bg-blue-600 text-white"
              : "text-gray-300 hover:bg-gray-700 hover:text-white"
          }`}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
          <span className="ml-3">Dashboard</span>
        </button>

        <button
          onClick={() => setCurrentView("alerts")}
          className={`flex items-center w-full p-3 mb-1 rounded-lg transition ${
            currentView === "alerts"
              ? "bg-blue-600 text-white"
              : "text-gray-300 hover:bg-gray-700 hover:text-white"
          }`}
        >
          <svg
            className="w-5 h-5"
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
          <span className="ml-3">Alerts</span>
          <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            24
          </span>
        </button>

        <button
          onClick={() => setCurrentView("threats")}
          className={`flex items-center w-full p-3 mb-1 rounded-lg transition ${
            currentView === "threats"
              ? "bg-blue-600 text-white"
              : "text-gray-300 hover:bg-gray-700 hover:text-white"
          }`}
        >
          <svg
            className="w-5 h-5"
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
          <span className="ml-3">Threat Intelligence</span>
        </button>

        <button
          onClick={() => setCurrentView("logs")}
          className={`flex items-center w-full p-3 mb-1 rounded-lg transition ${
            currentView === "logs"
              ? "bg-blue-600 text-white"
              : "text-gray-300 hover:bg-gray-700 hover:text-white"
          }`}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 10h16M4 14h16M4 18h16"
            />
          </svg>
          <span className="ml-3">Logs</span>
        </button>

        <button
          onClick={() => setCurrentView("machineLearning")}
          className={`flex items-center w-full p-3 mb-1 rounded-lg transition ${
            currentView === "machineLearning"
              ? "bg-purple-600 text-white"
              : "text-gray-300 hover:bg-gray-700 hover:text-white"
          }`}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
            />
          </svg>
          <span className="ml-3">Ransomware AI</span>
          <span className="ml-auto bg-purple-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            New
          </span>
        </button>

        <button
          onClick={() => setCurrentView("reports")}
          className={`flex items-center w-full p-3 mb-1 rounded-lg transition ${
            currentView === "reports"
              ? "bg-purple-600 text-white"
              : "text-gray-300 hover:bg-gray-700 hover:text-white"
          }`}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v1m0 4v1m0 4v1"
              className="text-yellow-500"
            />
            <circle
              cx="18"
              cy="6"
              r="1"
              fill="currentColor"
              className="text-yellow-500"
            />
          </svg>
          <span className="ml-3">Log Reports</span>
          <span className="ml-auto bg-purple-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            New
          </span>
        </button>
      </nav>

      <div className="p-4 border-t border-gray-700">
        <button
          onClick={() => setCurrentView("users")}
          className={`flex items-center w-full p-3 mb-1 rounded-lg transition ${
            currentView === "users"
              ? "bg-purple-600 text-white"
              : "text-gray-300 hover:bg-gray-700 hover:text-white"
          }`}
        >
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
              d="M11.25 2.25c.966 0 1.75.784 1.75 1.75v.254a6.75 6.75 0 013.111 1.305l.18-.18a1.75 1.75 0 112.475 2.475l-.18.18a6.75 6.75 0 011.305 3.111h.254a1.75 1.75 0 110 3.5h-.254a6.75 6.75 0 01-1.305 3.111l.18.18a1.75 1.75 0 11-2.475 2.475l-.18-.18a6.75 6.75 0 01-3.111 1.305v.254a1.75 1.75 0 11-3.5 0v-.254a6.75 6.75 0 01-3.111-1.305l-.18.18a1.75 1.75 0 11-2.475-2.475l.18-.18a6.75 6.75 0 01-1.305-3.111H2.25a1.75 1.75 0 110-3.5h.254a6.75 6.75 0 011.305-3.111l-.18-.18a1.75 1.75 0 112.475-2.475l.18.18a6.75 6.75 0 013.111-1.305V4c0-.966.784-1.75 1.75-1.75zM12 15a3 3 0 100-6 3 3 0 000 6z"
            />
          </svg>
          Settings
        </button>
        <button
          onClick={logout}
          className="flex items-center w-full p-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg transition"
        >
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
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            />
          </svg>
          Logout
        </button>
      </div>
    </div>
  );
}
