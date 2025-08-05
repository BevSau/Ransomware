import { useState } from "react";
import type { MLDetection, ModelMetric, DetectionStatus } from "../../types";

export default function MachineLearningView() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [scanResults, setScanResults] = useState<MLDetection[]>([]);
  const [isScanning, setIsScanning] = useState(false);

  // Mock detection data
  const initialDetections: MLDetection[] = [
    {
      id: 1,
      filename: "invoice.exe",
      fileType: "Executable",
      size: "2.4 MB",
      status: "Ransomware",
      confidence: 98.7,
      timestamp: "2023-04-22 14:30:15",
    },
    {
      id: 2,
      filename: "report.pdf",
      fileType: "Document",
      size: "1.2 MB",
      status: "Benign",
      confidence: 99.2,
      timestamp: "2023-04-22 14:25:43",
    },
    {
      id: 3,
      filename: "backup.zip",
      fileType: "Archive",
      size: "15.7 MB",
      status: "Ransomware",
      confidence: 87.3,
      timestamp: "2023-04-22 14:18:29",
    },
    {
      id: 4,
      filename: "image.jpg",
      fileType: "Image",
      size: "4.3 MB",
      status: "Benign",
      confidence: 95.1,
      timestamp: "2023-04-22 14:10:56",
    },
    {
      id: 5,
      filename: "payment.js",
      fileType: "Script",
      size: "0.8 MB",
      status: "Suspicious",
      confidence: 65.4,
      timestamp: "2023-04-22 14:02:17",
    },
  ];

  // Model performance metrics
  const modelMetrics: ModelMetric[] = [
    { name: "Accuracy", value: "98.2%", improvement: "+1.5%" },
    { name: "Precision", value: "97.8%", improvement: "+2.1%" },
    { name: "Recall", value: "96.5%", improvement: "+1.8%" },
    { name: "F1 Score", value: "97.2%", improvement: "+1.9%" },
    { name: "False Positives", value: "0.8%", improvement: "-0.3%" },
  ];

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  // Simulate file scanning
  const handleScanFile = () => {
    if (!selectedFile) return;

    setIsScanning(true);

    // Simulate scanning delay
    setTimeout(() => {
      const newDetection: MLDetection = {
        id: scanResults.length + initialDetections.length + 1,
        filename: selectedFile.name,
        fileType: selectedFile.type || "Unknown",
        size: `${(selectedFile.size / 1024 / 1024).toFixed(2)} MB`,
        status: Math.random() > 0.7 ? "Ransomware" : "Benign",
        confidence: parseFloat((Math.random() * 40 + 60).toFixed(1)),
        timestamp: new Date().toLocaleString(),
      };

      setScanResults((prev) => [newDetection, ...prev]);
      setSelectedFile(null);
      setIsScanning(false);
    }, 2000);
  };

  // Get status badge color
  const getStatusColor = (status: DetectionStatus) => {
    switch (status) {
      case "Ransomware":
        return "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200";
      case "Benign":
        return "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200";
      case "Suspicious":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200";
      case "Scanning":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
          Ransomware Threat Detection
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          AI-powered ransomware detection using machine learning models trained
          on 500k+ malware samples
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              File Scanner
            </h2>
            <div className="flex items-center space-x-3">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {selectedFile ? selectedFile.name : "No file selected"}
              </span>
              <label
                className={`cursor-pointer text-sm py-2 px-4 rounded-lg ${
                  isScanning
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-purple-600 hover:bg-purple-700 text-white"
                }`}
              >
                Choose File
                <input
                  type="file"
                  className="hidden"
                  onChange={handleFileChange}
                  disabled={isScanning}
                />
              </label>
              <button
                onClick={handleScanFile}
                disabled={!selectedFile || isScanning}
                className={`text-sm py-2 px-4 rounded-lg ${
                  selectedFile && !isScanning
                    ? "bg-blue-600 hover:bg-blue-700 text-white"
                    : "bg-gray-200 text-gray-500 cursor-not-allowed"
                }`}
              >
                {isScanning ? "Scanning..." : "Scan File"}
              </button>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-md font-medium text-gray-800 dark:text-white mb-4">
              Model Performance
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {modelMetrics.map((metric, index) => (
                <div
                  key={index}
                  className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-center"
                >
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                    {metric.name}
                  </p>
                  <p className="text-lg font-bold text-gray-800 dark:text-white">
                    {metric.value}
                  </p>
                  <p
                    className={`text-xs ${metric.improvement.startsWith("+") ? "text-green-600" : "text-red-600"}`}
                  >
                    {metric.improvement}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-md font-medium text-gray-800 dark:text-white mb-4">
              Detection History
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead>
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      File
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Size
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Confidence
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Timestamp
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {[...scanResults, ...initialDetections].map((detection) => (
                    <tr
                      key={detection.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-800 dark:text-gray-200">
                        {detection.filename}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                        {detection.fileType}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                        {detection.size}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(detection.status)}`}
                        >
                          {detection.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                        <div className="flex items-center">
                          <span className="mr-2">{detection.confidence}%</span>
                          <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                detection.confidence > 90
                                  ? "bg-green-500"
                                  : detection.confidence > 70
                                    ? "bg-yellow-500"
                                    : "bg-red-500"
                              }`}
                              style={{ width: `${detection.confidence}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                        {detection.timestamp}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Ransomware Detection System
          </h2>

          <div className="mb-6">
            <h3 className="text-md font-medium text-gray-800 dark:text-white mb-2">
              Model Overview
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Our deep learning model analyzes file characteristics and behavior
              patterns to detect ransomware with 98.2% accuracy.
            </p>

            <div className="space-y-3">
              <div className="flex items-center">
                <div className="bg-green-500 rounded-full w-3 h-3 mr-2"></div>
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Detects 150+ ransomware variants
                </span>
              </div>
              <div className="flex items-center">
                <div className="bg-blue-500 rounded-full w-3 h-3 mr-2"></div>
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Average scan time: 0.8 seconds
                </span>
              </div>
              <div className="flex items-center">
                <div className="bg-purple-500 rounded-full w-3 h-3 mr-2"></div>
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Last updated: April 15, 2023
                </span>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-md font-medium text-gray-800 dark:text-white mb-2">
              Detection Statistics
            </h3>
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <div className="flex justify-between mb-3">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Total files scanned
                </span>
                <span className="text-sm font-medium text-gray-800 dark:text-white">
                  24,817
                </span>
              </div>
              <div className="flex justify-between mb-3">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Ransomware detected
                </span>
                <span className="text-sm font-medium text-red-600 dark:text-red-400">
                  428
                </span>
              </div>
              <div className="flex justify-between mb-3">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Prevented attacks
                </span>
                <span className="text-sm font-medium text-green-600 dark:text-green-400">
                  392
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  False positives
                </span>
                <span className="text-sm font-medium text-yellow-600 dark:text-yellow-400">
                  36
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-md font-medium text-gray-800 dark:text-white mb-2">
              Top Detected Threats
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  LockBit 3.0
                </span>
                <span className="text-xs bg-red-500 text-white px-2 py-1 rounded-full">
                  48 detections
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  BlackCat
                </span>
                <span className="text-xs bg-red-500 text-white px-2 py-1 rounded-full">
                  37 detections
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Conti
                </span>
                <span className="text-xs bg-red-500 text-white px-2 py-1 rounded-full">
                  32 detections
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Hive
                </span>
                <span className="text-xs bg-red-500 text-white px-2 py-1 rounded-full">
                  28 detections
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  REvil
                </span>
                <span className="text-xs bg-red-500 text-white px-2 py-1 rounded-full">
                  24 detections
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <div className="bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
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
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"
                />
              </svg>
            </div>
            <h3 className="font-medium text-gray-800 dark:text-white mb-1">
              File Upload
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              User uploads files for analysis
            </p>
          </div>
          <div className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <div className="bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-200 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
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
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                />
              </svg>
            </div>
            <h3 className="font-medium text-gray-800 dark:text-white mb-1">
              Feature Extraction
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Extract behavioral patterns and characteristics
            </p>
          </div>
          <div className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <div className="bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-200 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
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
                  d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                />
              </svg>
            </div>
            <h3 className="font-medium text-gray-800 dark:text-white mb-1">
              ML Analysis
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Deep learning model analyzes patterns
            </p>
          </div>
          <div className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <div className="bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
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
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="font-medium text-gray-800 dark:text-white mb-1">
              Threat Report
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Detailed report with confidence score
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
