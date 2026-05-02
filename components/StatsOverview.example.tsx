// Ejemplo de uso del componente StatsOverview
import { StatsOverview } from './StatsOverview';

export function DashboardExample() {
  return (
    <StatsOverview
      globalAttendanceRate={92}
      studentsPresent={230}
      studentsAbsent={20}
      totalStudents={250}
      weeklyTrend={{
        value: 2.5,
        direction: 'up',
      }}
      levelMetrics={[
        {
          level: 'Básica (1º-3º)',
          attendanceRate: 95,
          students: 75,
        },
        {
          level: 'Media Baja (4º-6º)',
          attendanceRate: 92,
          students: 85,
        },
        {
          level: 'Media Alta (7º-8º)',
          attendanceRate: 88,
          students: 60,
        },
        {
          level: 'Enseñanza Media (9º-12º)',
          attendanceRate: 89,
          students: 30,
        },
      ]}
    />
  );
}
