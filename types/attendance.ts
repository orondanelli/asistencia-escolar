export interface Student {
  id: string;
  name: string;
  level: string;
  grade: string;
}

export interface AttendanceRecord {
  studentId: string;
  present: boolean;
}

export interface AttendanceEntry {
  date: string;
  studentId: string;
  present: boolean;
}
