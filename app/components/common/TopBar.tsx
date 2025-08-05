export default function TopBar() {
  return (
    <header className="bg-white dark:bg-gray-800 shadow">
      <div className="flex justify-between items-center px-6 py-4">
        <div>
          <h1 className="text-xl font-bold text-gray-800 dark:text-white">
            Security Operations Center
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Threat Monitoring Dashboard
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <button className="relative p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full">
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
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              3
            </span>
          </button>

          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold mr-2">
              JD
            </div>
            <span className="text-gray-700 dark:text-gray-300 font-medium">
              John Doe
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
