'use client';

import { LevelSummary } from './LevelSummary';

export function LevelSummaryExample() {
  const levelData = [
    {
      level: 'Preescolar',
      attendanceRate: 96,
      totalStudents: 45,
      presentStudents: 43,
      absentStudents: 2,
      trend: {
        value: 2,
        direction: 'up' as const,
      },
    },
    {
      level: 'Primaria',
      attendanceRate: 92,
      totalStudents: 142,
      presentStudents: 131,
      absentStudents: 11,
      trend: {
        value: 1,
        direction: 'up' as const,
      },
    },
    {
      level: 'Secundaria',
      attendanceRate: 85,
      totalStudents: 98,
      presentStudents: 83,
      absentStudents: 15,
      trend: {
        value: 3,
        direction: 'down' as const,
      },
    },
    {
      level: 'Media',
      attendanceRate: 88,
      totalStudents: 67,
      presentStudents: 59,
      absentStudents: 8,
      trend: {
        value: 1,
        direction: 'up' as const,
      },
    },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Resumen por Nivel</h1>
        <p className="mt-2 text-gray-600">
          Comportamiento de asistencia por cada nivel educativo
        </p>
      </div>
      <LevelSummary data={levelData} />
    </div>
  );
}
