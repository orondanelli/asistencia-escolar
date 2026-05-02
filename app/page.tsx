import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { StatsOverview } from "@/components/StatsOverview";
import { AttendanceChart } from "@/components/AttendanceChart";
import { LevelSummary } from "@/components/LevelSummary";

export const metadata: Metadata = {
  title: "Dashboard | Asistencia Escolar",
  description:
    "Vista general del sistema de asistencia escolar con resumen de métricas y análisis por niveles educativos",
};

export default function Dashboard() {
  const totalStudents = 450;
  const studentsPresent = 405;
  const studentsAbsent = 45;
  const globalAttendanceRate = 90;

  const levelMetrics = [
    { level: "Primaria (1-3)", attendanceRate: 95, students: 120 },
    { level: "Primaria (4-6)", attendanceRate: 92, students: 110 },
    { level: "Secundaria (7-9)", attendanceRate: 87, students: 115 },
    { level: "Secundaria (10-12)", attendanceRate: 82, students: 105 },
  ];

  const levelSummaryData = [
    {
      level: "Primaria (1-3)",
      attendanceRate: 95,
      totalStudents: 120,
      presentStudents: 114,
      absentStudents: 6,
      trend: { value: 2, direction: "up" as const },
    },
    {
      level: "Primaria (4-6)",
      attendanceRate: 92,
      totalStudents: 110,
      presentStudents: 101,
      absentStudents: 9,
      trend: { value: 1, direction: "up" as const },
    },
    {
      level: "Secundaria (7-9)",
      attendanceRate: 87,
      totalStudents: 115,
      presentStudents: 100,
      absentStudents: 15,
      trend: { value: 1, direction: "down" as const },
    },
    {
      level: "Secundaria (10-12)",
      attendanceRate: 82,
      totalStudents: 105,
      presentStudents: 86,
      absentStudents: 19,
      trend: { value: 2, direction: "down" as const },
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Dashboard
          </h1>
          <p className="mt-2 text-gray-600">
            Resumen general del sistema de asistencia escolar y análisis por
            niveles
          </p>
        </div>

        <div className="mb-8">
          <StatsOverview
            globalAttendanceRate={globalAttendanceRate}
            studentsPresent={studentsPresent}
            studentsAbsent={studentsAbsent}
            totalStudents={totalStudents}
            weeklyTrend={{ value: 1, direction: "up" }}
            levelMetrics={levelMetrics}
          />
        </div>

        <div className="mb-8">
          <AttendanceChart />
        </div>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">
            Detalle de Asistencia por Nivel
          </h2>
          <LevelSummary data={levelSummaryData} />
        </section>
      </main>
    </div>
  );
}
