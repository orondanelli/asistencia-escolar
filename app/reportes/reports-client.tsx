"use client";

import { useState } from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { ReportFilters, type ReportFiltersValues } from "@/components/ReportFilters";
import { AttendanceReport } from "@/components/AttendanceReport";
import { ExportActions } from "@/components/ExportActions";

interface AttendanceRecord {
  studentId: string;
  name: string;
  level: string;
  grade: string;
  present: number;
  absent: number;
  justified: number;
  total: number;
}

const mockAttendanceData: AttendanceRecord[] = [
  {
    studentId: "E001",
    name: "María García López",
    level: "Primaria",
    grade: "5°A",
    present: 18,
    absent: 1,
    justified: 1,
    total: 20,
  },
  {
    studentId: "E002",
    name: "Juan Pérez Martínez",
    level: "Primaria",
    grade: "5°A",
    present: 17,
    absent: 2,
    justified: 1,
    total: 20,
  },
  {
    studentId: "E003",
    name: "Carlos Rodríguez Silva",
    level: "Primaria",
    grade: "5°B",
    present: 19,
    absent: 1,
    justified: 0,
    total: 20,
  },
  {
    studentId: "E004",
    name: "Ana Fernández González",
    level: "Primaria",
    grade: "5°B",
    present: 20,
    absent: 0,
    justified: 0,
    total: 20,
  },
  {
    studentId: "E005",
    name: "Pedro Sánchez Díaz",
    level: "Secundaria",
    grade: "8°A",
    present: 16,
    absent: 3,
    justified: 1,
    total: 20,
  },
  {
    studentId: "E006",
    name: "Laura Morales Torres",
    level: "Secundaria",
    grade: "8°A",
    present: 18,
    absent: 2,
    justified: 0,
    total: 20,
  },
  {
    studentId: "E007",
    name: "Diego Acosta Ruiz",
    level: "Secundaria",
    grade: "8°B",
    present: 15,
    absent: 4,
    justified: 1,
    total: 20,
  },
  {
    studentId: "E008",
    name: "Sofía Cabrera Méndez",
    level: "Secundaria",
    grade: "8°B",
    present: 17,
    absent: 2,
    justified: 1,
    total: 20,
  },
  {
    studentId: "E009",
    name: "Roberto Jiménez Flores",
    level: "Preescolar",
    grade: "Transición",
    present: 19,
    absent: 1,
    justified: 0,
    total: 20,
  },
  {
    studentId: "E010",
    name: "Valentina Núñez Vargas",
    level: "Preescolar",
    grade: "Transición",
    present: 18,
    absent: 2,
    justified: 0,
    total: 20,
  },
];

export function ReportsPageClient() {
  const [currentFilters, setCurrentFilters] = useState<ReportFiltersValues | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handleFiltersApply = (filters: ReportFiltersValues) => {
    setCurrentFilters(filters);
  };

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      console.log("Exportando PDF con filtros:", currentFilters);
      alert("Reporte PDF descargado exitosamente");
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportExcel = async () => {
    setIsExporting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      console.log("Exportando Excel con filtros:", currentFilters);
      alert("Reporte Excel descargado exitosamente");
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportCSV = async () => {
    setIsExporting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      console.log("Exportando CSV con filtros:", currentFilters);
      alert("Reporte CSV descargado exitosamente");
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = async () => {
    window.print();
  };

  const getReportPeriod = (): string => {
    if (!currentFilters?.startDate || !currentFilters?.endDate) {
      return "Abril 2026";
    }
    return format(currentFilters.startDate, "MMMM yyyy", { locale: es });
  };

  const getDisplayRecords = (): AttendanceRecord[] => {
    if (!currentFilters) {
      return mockAttendanceData;
    }

    if (currentFilters.reportType === "by-level" && currentFilters.startDate) {
      const selectedLevel = "Primaria";
      return mockAttendanceData.filter((r) => r.level === selectedLevel);
    }

    if (currentFilters.reportType === "by-student" && currentFilters.startDate) {
      return mockAttendanceData.slice(0, 5);
    }

    return mockAttendanceData;
  };

  const displayRecords = getDisplayRecords();
  const reportPeriod = getReportPeriod();

  return (
    <main className="flex-1 overflow-auto">
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-gray-900">Reportes</h1>
            <p className="text-gray-600">
              Análisis detallado de patrones de asistencia y reportes por período
            </p>
          </div>

          {/* Filters Section */}
          <section className="space-y-4">
            <ReportFilters onApply={handleFiltersApply} />
          </section>

          {/* Export Actions */}
          <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-gray-600">
              {currentFilters && (
                <span>
                  Mostrando reportes desde{" "}
                  {currentFilters.startDate &&
                    format(currentFilters.startDate, "dd 'de' MMMM", { locale: es })}{" "}
                  a{" "}
                  {currentFilters.endDate &&
                    format(currentFilters.endDate, "dd 'de' MMMM 'de' yyyy", {
                      locale: es,
                    })}
                </span>
              )}
              {!currentFilters && <span>Últimos 30 días</span>}
            </div>
            <div>
              <ExportActions
                onExportPDF={handleExportPDF}
                onExportExcel={handleExportExcel}
                onExportCSV={handleExportCSV}
                onPrint={handlePrint}
                isLoading={isExporting}
                variant="buttons"
              />
            </div>
          </section>

          {/* Report Section */}
          <section className="space-y-4">
            <AttendanceReport
              period={reportPeriod}
              startDate={
                currentFilters?.startDate
                  ? format(currentFilters.startDate, "dd 'de' MMMM", { locale: es })
                  : undefined
              }
              endDate={
                currentFilters?.endDate
                  ? format(currentFilters.endDate, "dd 'de' MMMM 'de' yyyy", {
                      locale: es,
                    })
                  : undefined
              }
              records={displayRecords}
              totalDays={20}
            />
          </section>
        </div>
      </div>
    </main>
  );
}
