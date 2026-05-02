"use client";

import { useState } from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { CalendarIcon, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

interface ReportFiltersProps {
  onFiltersChange?: (filters: ReportFiltersValues) => void;
  onApply?: (filters: ReportFiltersValues) => void;
}

export interface ReportFiltersValues {
  startDate: Date | null;
  endDate: Date | null;
  reportType: string;
  groupBy: string;
}

const REPORT_TYPES = [
  { value: "attendance", label: "Asistencia General" },
  { value: "by-level", label: "Por Nivel Educativo" },
  { value: "by-grade", label: "Por Grado" },
  { value: "by-student", label: "Por Estudiante" },
  { value: "patterns", label: "Patrones de Inasistencia" },
];

const GROUP_BY_OPTIONS = [
  { value: "daily", label: "Diario" },
  { value: "weekly", label: "Semanal" },
  { value: "monthly", label: "Mensual" },
];

export function ReportFilters({
  onFiltersChange,
  onApply,
}: ReportFiltersProps) {
  const today = new Date();
  const thirtyDaysAgo = new Date(today);
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const [startDate, setStartDate] = useState<Date | null>(thirtyDaysAgo);
  const [endDate, setEndDate] = useState<Date | null>(today);
  const [reportType, setReportType] = useState<string>("attendance");
  const [groupBy, setGroupBy] = useState<string>("weekly");

  const [openStartDate, setOpenStartDate] = useState(false);
  const [openEndDate, setOpenEndDate] = useState(false);

  const handleApply = () => {
    const filters: ReportFiltersValues = {
      startDate,
      endDate,
      reportType,
      groupBy,
    };
    onFiltersChange?.(filters);
    onApply?.(filters);
  };

  const handleClear = () => {
    const newStartDate = new Date();
    newStartDate.setDate(newStartDate.getDate() - 30);

    setStartDate(newStartDate);
    setEndDate(today);
    setReportType("attendance");
    setGroupBy("weekly");

    const filters: ReportFiltersValues = {
      startDate: newStartDate,
      endDate: today,
      reportType: "attendance",
      groupBy: "weekly",
    };
    onFiltersChange?.(filters);
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-6">
        Filtros de Reporte
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Start Date Picker */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Fecha de Inicio
          </label>
          <Popover open={openStartDate} onOpenChange={setOpenStartDate}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !startDate && "text-gray-500"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {startDate
                  ? format(startDate, "dd MMM yyyy", { locale: es })
                  : "Seleccionar fecha"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={startDate || undefined}
                onSelect={(date) => {
                  setStartDate(date || null);
                  setOpenStartDate(false);
                }}
                disabled={(date) =>
                  date > (endDate || new Date()) ||
                  date > new Date("2100-01-01")
                }
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* End Date Picker */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Fecha de Fin
          </label>
          <Popover open={openEndDate} onOpenChange={setOpenEndDate}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !endDate && "text-gray-500"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {endDate
                  ? format(endDate, "dd MMM yyyy", { locale: es })
                  : "Seleccionar fecha"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={endDate || undefined}
                onSelect={(date) => {
                  setEndDate(date || null);
                  setOpenEndDate(false);
                }}
                disabled={(date) =>
                  date < (startDate || new Date("1900-01-01")) ||
                  date > new Date()
                }
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Report Type Select */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Tipo de Reporte
          </label>
          <Select value={reportType} onValueChange={setReportType}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Seleccionar tipo" />
            </SelectTrigger>
            <SelectContent>
              {REPORT_TYPES.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Group By Select */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Agrupar Por
          </label>
          <Select value={groupBy} onValueChange={setGroupBy}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Seleccionar agrupación" />
            </SelectTrigger>
            <SelectContent>
              {GROUP_BY_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex gap-3 justify-end">
        <Button
          variant="outline"
          onClick={handleClear}
          className="gap-2"
        >
          <RotateCcw className="h-4 w-4" />
          Limpiar
        </Button>
        <Button
          onClick={handleApply}
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          Aplicar Filtros
        </Button>
      </div>
    </div>
  );
}
