"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { AlertCircle, CheckCircle2, XCircle, Calendar } from "lucide-react";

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

interface AttendanceReportProps {
  period: string;
  level?: string;
  startDate?: string;
  endDate?: string;
  records: AttendanceRecord[];
  totalDays: number;
}

function getAttendancePercentage(present: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((present / total) * 100);
}

function getAttendanceColor(percentage: number): string {
  if (percentage >= 90) return "text-green-600";
  if (percentage >= 75) return "text-yellow-600";
  return "text-red-600";
}

function getProgressColor(percentage: number): string {
  if (percentage >= 90) return "bg-green-500";
  if (percentage >= 75) return "bg-yellow-500";
  return "bg-red-500";
}

export function AttendanceReport({
  period,
  level,
  startDate,
  endDate,
  records,
  totalDays,
}: AttendanceReportProps) {
  const totalRecords = records.length;
  const totalPresent = records.reduce((sum, r) => sum + r.present, 0);
  const totalAbsent = records.reduce((sum, r) => sum + r.absent, 0);
  const totalJustified = records.reduce((sum, r) => sum + r.justified, 0);
  const overallPercentage = getAttendancePercentage(totalPresent, totalRecords * totalDays);

  return (
    <div className="space-y-6">
      {/* Header Summary */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-900">Reporte de Asistencia</h1>
        </div>
        <p className="text-sm text-gray-600">
          {level && `Nivel: ${level} • `}
          Período: {period}
          {startDate && endDate && ` • ${startDate} a ${endDate}`}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Estudiantes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{totalRecords}</div>
            <p className="text-xs text-gray-500">Total registrados</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Presentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{totalPresent}</div>
            <p className="text-xs text-gray-500">Asistencias totales</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Ausentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{totalAbsent}</div>
            <p className="text-xs text-gray-500">Inasistencias</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Justificadas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{totalJustified}</div>
            <p className="text-xs text-gray-500">Con justificativo</p>
          </CardContent>
        </Card>
      </div>

      {/* Overall Attendance Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Asistencia General</CardTitle>
          <CardDescription>Porcentaje de asistencia del período</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm text-gray-600">Promedio de asistencia</p>
              <p className={cn("text-3xl font-bold", getAttendanceColor(overallPercentage))}>
                {overallPercentage}%
              </p>
            </div>
            <div className="space-y-1 text-right text-sm">
              <div className="flex items-center justify-end gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <span className="text-gray-600">{totalPresent} presentes</span>
              </div>
              <div className="flex items-center justify-end gap-2">
                <XCircle className="h-4 w-4 text-red-600" />
                <span className="text-gray-600">{totalAbsent} ausentes</span>
              </div>
            </div>
          </div>
          <Progress
            value={overallPercentage}
            className="h-2"
          />
        </CardContent>
      </Card>

      {/* Detailed Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Detalle por Estudiante</CardTitle>
          <CardDescription>
            Asistencia individual para el período {period}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-gray-200">
                  <TableHead className="font-semibold text-gray-700">Estudiante</TableHead>
                  <TableHead className="text-center font-semibold text-gray-700">Nivel</TableHead>
                  <TableHead className="text-center font-semibold text-gray-700">Presentes</TableHead>
                  <TableHead className="text-center font-semibold text-gray-700">Ausentes</TableHead>
                  <TableHead className="text-center font-semibold text-gray-700">
                    Justificadas
                  </TableHead>
                  <TableHead className="text-center font-semibold text-gray-700">Porcentaje</TableHead>
                  <TableHead className="text-center font-semibold text-gray-700">Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {records.map((record) => {
                  const percentage = getAttendancePercentage(record.present, record.total);
                  const isExcellent = percentage >= 90;
                  const isGood = percentage >= 75;

                  return (
                    <TableRow key={record.studentId} className="border-gray-100">
                      <TableCell className="font-medium text-gray-900">{record.name}</TableCell>
                      <TableCell className="text-center text-sm text-gray-600">
                        {record.level} - {record.grade}
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="font-semibold text-green-600">{record.present}</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="font-semibold text-red-600">{record.absent}</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="font-semibold text-yellow-600">{record.justified}</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="space-y-1">
                          <div className={cn("font-bold", getAttendanceColor(percentage))}>
                            {percentage}%
                          </div>
                          <Progress
                            value={percentage}
                            className="h-1.5 w-full"
                          />
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        {isExcellent && (
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                            Excelente
                          </Badge>
                        )}
                        {!isExcellent && isGood && (
                          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
                            Bueno
                          </Badge>
                        )}
                        {!isGood && (
                          <Badge variant="destructive" className="bg-red-100 text-red-800 hover:bg-red-100">
                            <AlertCircle className="mr-1 h-3 w-3" />
                            Requiere seguimiento
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          {records.length === 0 && (
            <div className="flex flex-col items-center justify-center space-y-2 py-8">
              <AlertCircle className="h-8 w-8 text-gray-400" />
              <p className="text-gray-600">No hay datos de asistencia para mostrar</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="text-xs text-gray-500">
        Reporte generado para el período {period} • Total de días: {totalDays}
      </div>
    </div>
  );
}
