export type ViewType =
  | "dashboard"
  | "alerts"
  | "threats"
  | "machineLearning"
  | "logs";
export type SeverityType = "Critical" | "High" | "Medium" | "Low";
export type ConfidenceType = "High" | "Medium" | "Low";
export type StatusType = "Active" | "Inactive";
export type DetectionStatus =
  | "Ransomware"
  | "Benign"
  | "Suspicious"
  | "Scanning";
export type LogLevel = "INFO" | "WARNING" | "ERROR" | "CRITICAL" | "DEBUG";

export interface Credentials {
  username: string;
  password: string;
}

export interface SecurityEvent {
  event: string;
  source: string;
  severity: SeverityType;
  time: string;
}

export interface ThreatType {
  name: string;
  percentage: number;
  color: string;
  count: number;
}

export interface AlertCardProps {
  title: string;
  severity: SeverityType;
  source: string;
  time: string;
  description: string;
}

export interface ThreatIndicatorProps {
  indicator: string;
  type: string;
  firstSeen: string;
  lastSeen: string;
  confidence: ConfidenceType;
  status: StatusType;
}

export interface MLDetection {
  id: number;
  filename: string;
  fileType: string;
  size: string;
  status: DetectionStatus;
  confidence: number;
  timestamp: string;
}

export interface ModelMetric {
  name: string;
  value: string;
  improvement: string;
}

export interface LogEntry {
  id: number;
  timestamp: string;
  level: LogLevel;
  source: string;
  message: string;
  user: string;
}
