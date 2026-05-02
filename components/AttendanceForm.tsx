"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { CheckCircle2, AlertCircle, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { Student, AttendanceRecord } from "@/types/attendance";

interface AttendanceFormProps {
  students: Student[];
  onSubmit?: (attendance: AttendanceRecord[], date: string) => void;
  isLoading?: boolean;
}

const DEFAULT_STUDENTS: Student[] = [
  { id: "1", name: "María García López", level: "Primaria", grade: "4º A" },
  { id: "2", name: "Juan Carlos Méndez", level: "Primaria", grade: "4º A" },
  { id: "3", name: "Andrea Rodríguez Silva", level: "Primaria", grade: "4º A" },
  { id: "4", name: "Luis Fernando Díaz", level: "Primaria", grade: "4º A" },
  { id: "5", name: "Sofía Martínez Ruiz", level: "Primaria", grade: "4º A" },
  { id: "6", name: "Carlos Alejandro Torres", level: "Primaria", grade: "4º B" },
  { id: "7", name: "Patricia Elena Núñez", level: "Primaria", grade: "4º B" },
  { id: "8", name: "Diego Gustavo Flores", level: "Primaria", grade: "4º B" },
  { id: "9", name: "Valentina Isabel Gómez", level: "Secundaria", grade: "1º A" },
  { id: "10", name: "Roberto Miguel Sánchez", level: "Secundaria", grade: "1º A" },
];

export function AttendanceForm({
  students = DEFAULT_STUDENTS,
  onSubmit,
  isLoading = false,
}: AttendanceFormProps) {
  const [attendance, setAttendance] = useState<Map<string, boolean>>(
    new Map(students.map((s) => [s.id, true]))
  );
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split("T")[0]
  );
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [submitted, setSubmitted] = useState(false);

  const levels = ["all", ...new Set(students.map((s) => s.level))];

  const filteredStudents =
    selectedLevel === "all"
      ? students
      : students.filter((s) => s.level === selectedLevel);

  const handleToggleStudent = (studentId: string) => {
    const newAttendance = new Map(attendance);
    newAttendance.set(studentId, !newAttendance.get(studentId));
    setAttendance(newAttendance);
  };

  const handleMarkAllPresent = () => {
    const newAttendance = new Map(attendance);
    filteredStudents.forEach((s) => newAttendance.set(s.id, true));
    setAttendance(newAttendance);
  };

  const handleMarkAllAbsent = () => {
    const newAttendance = new Map(attendance);
    filteredStudents.forEach((s) => newAttendance.set(s.id, false));
    setAttendance(newAttendance);
  };

  const handleSubmit = () => {
    const attendanceRecords: AttendanceRecord[] = Array.from(attendance.entries()).map(
      ([studentId, present]) => ({
        studentId,
        present,
      })
    );

    onSubmit?.(attendanceRecords, selectedDate);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const presentCount = Array.from(attendance.values()).filter(Boolean).length;
  const totalCount = students.length;
  const absentCount = totalCount - presentCount;

  return (
    <div className="w-full max-w-4xl mx-auto">
      <Card>
        <CardHeader className="border-b">
          <div className="flex flex-col gap-2">
            <CardTitle className="text-2xl font-bold text-slate-900">
              Registro de Asistencia
            </CardTitle>
            <CardDescription>
              Marca la asistencia diaria de los estudiantes de tu clase
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="pt-6">
          {/* Header Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {/* Date Picker */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-700">
                Fecha
              </label>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-600" />
                <Input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="flex-1"
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Level Filter */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-700">
                Nivel
              </label>
              <Select
                value={selectedLevel}
                onValueChange={setSelectedLevel}
                disabled={isLoading}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar nivel" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los niveles</SelectItem>
                  {levels.slice(1).map((level) => (
                    <SelectItem key={level} value={level}>
                      {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-green-50 p-3 rounded-lg border border-green-200">
              <div className="text-xs font-semibold text-green-700 uppercase tracking-wide">
                Presentes
              </div>
              <div className="text-2xl font-bold text-green-900 mt-1">
                {presentCount}
              </div>
            </div>
            <div className="bg-red-50 p-3 rounded-lg border border-red-200">
              <div className="text-xs font-semibold text-red-700 uppercase tracking-wide">
                Ausentes
              </div>
              <div className="text-2xl font-bold text-red-900 mt-1">
                {absentCount}
              </div>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
              <div className="text-xs font-semibold text-blue-700 uppercase tracking-wide">
                Total
              </div>
              <div className="text-2xl font-bold text-blue-900 mt-1">
                {totalCount}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-2 mb-6">
            <Button
              variant="outline"
              size="sm"
              onClick={handleMarkAllPresent}
              disabled={isLoading}
              className="text-sm"
            >
              ✓ Marcar todos presente
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleMarkAllAbsent}
              disabled={isLoading}
              className="text-sm"
            >
              ✗ Marcar todos ausente
            </Button>
          </div>

          {/* Student List */}
          <div className="space-y-2 mb-6 max-h-96 overflow-y-auto border rounded-lg p-4 bg-slate-50">
            {filteredStudents.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                No hay estudiantes en este nivel
              </div>
            ) : (
              filteredStudents.map((student) => {
                const isPresent = attendance.get(student.id) ?? true;

                return (
                  <div
                    key={student.id}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-lg border transition-colors",
                      isPresent
                        ? "bg-white border-slate-200 hover:bg-slate-50"
                        : "bg-red-50 border-red-200 hover:bg-red-100"
                    )}
                  >
                    <Checkbox
                      id={`student-${student.id}`}
                      checked={isPresent}
                      onCheckedChange={() => handleToggleStudent(student.id)}
                      disabled={isLoading}
                      className="w-5 h-5"
                    />
                    <label
                      htmlFor={`student-${student.id}`}
                      className="flex-1 cursor-pointer"
                    >
                      <div className="font-medium text-slate-900">
                        {student.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        {student.level} • {student.grade}
                      </div>
                    </label>
                    {isPresent ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Submit Section */}
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="text-sm text-slate-600">
              {filteredStudents.length > 0 && (
                <>
                  Mostrando <span className="font-semibold">{filteredStudents.length}</span> de{" "}
                  <span className="font-semibold">{totalCount}</span> estudiantes
                </>
              )}
            </div>
            <Button
              onClick={handleSubmit}
              disabled={isLoading || filteredStudents.length === 0}
              className={cn(
                "min-w-48",
                submitted
                  ? "bg-green-600 hover:bg-green-600"
                  : "bg-blue-600 hover:bg-blue-700"
              )}
            >
              {isLoading && <span className="animate-spin mr-2">⏳</span>}
              {submitted && <span className="mr-2">✓</span>}
              {isLoading
                ? "Guardando..."
                : submitted
                  ? "¡Guardado!"
                  : "Guardar asistencia"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
