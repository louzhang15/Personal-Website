export type LogSeverity = 'system' | 'access' | 'scan' | 'alert';

export type LogEntry = {
  id: number;
  message: string;
  severity: LogSeverity;
};

export type LogDispatcher = (message: string, severity?: LogSeverity) => void;
