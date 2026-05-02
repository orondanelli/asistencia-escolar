import { AttendanceReport } from "./AttendanceReport";

export function AttendanceReportExample() {
  const exampleRecords = [
    {
      studentId: "E001",
      name: "Carlos Mendoza García",
      level: "Primaria",
      grade: "6A",
      present: 18,
      absent: 2,
      justified: 0,
      total: 20,
    },
    {
      studentId: "E002",
      name: "María González López",
      level: "Primaria",
      grade: "6A",
      present: 19,
      absent: 1,
      justified: 0,
      total: 20,
    },
    {
      studentId: "E003",
      name: "Juan Rodríguez Pérez",
      level: "Primaria",
      grade: "6A",
      present: 16,
      absent: 4,
      justified: 2,
      total: 20,
    },
    {
      studentId: "E004",
      name: "Ana Martínez Silva",
      level: "Primaria",
      grade: "6A",
      present: 20,
      absent: 0,
      justified: 0,
      total: 20,
    },
    {
      studentId: "E005",
      name: "Luis Fernández Castro",
      level: "Primaria",
      grade: "6A",
      present: 15,
      absent: 5,
      justified: 1,
      total: 20,
    },
  ];

  return (
    <AttendanceReport
      period="Mayo 2026"
      level="Primaria - 6A"
      startDate="01/05/2026"
      endDate="31/05/2026"
      records={exampleRecords}
      totalDays={20}
    />
  );
}
