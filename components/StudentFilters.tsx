"use client";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";
import { useState } from "react";

interface StudentFiltersProps {
  onFiltersChange?: (filters: FilterState) => void;
}

interface FilterState {
  search: string;
  level: string;
  grade: string;
  status: string;
}

const EDUCATION_LEVELS = [
  { value: "all", label: "Todos los niveles" },
  { value: "preescolar", label: "Preescolar" },
  { value: "primaria", label: "Primaria" },
  { value: "secundaria", label: "Secundaria" },
  { value: "bachillerato", label: "Bachillerato" },
];

const GRADE_OPTIONS = [
  { value: "all", label: "Todos los grados" },
  { value: "1", label: "Grado 1" },
  { value: "2", label: "Grado 2" },
  { value: "3", label: "Grado 3" },
  { value: "4", label: "Grado 4" },
  { value: "5", label: "Grado 5" },
  { value: "6", label: "Grado 6" },
  { value: "7", label: "Grado 7" },
  { value: "8", label: "Grado 8" },
  { value: "9", label: "Grado 9" },
  { value: "10", label: "Grado 10" },
  { value: "11", label: "Grado 11" },
];

const STATUS_OPTIONS = [
  { value: "all", label: "Todos los estados" },
  { value: "present", label: "Presente" },
  { value: "absent", label: "Ausente" },
  { value: "late", label: "Tardío" },
  { value: "excuse", label: "Con excusa" },
];

export function StudentFilters({ onFiltersChange }: StudentFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    level: "all",
    grade: "all",
    status: "all",
  });

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  const handleClearFilters = () => {
    const clearedFilters = {
      search: "",
      level: "all",
      grade: "all",
      status: "all",
    };
    setFilters(clearedFilters);
    onFiltersChange?.(clearedFilters);
  };

  const hasActiveFilters =
    filters.search !== "" ||
    filters.level !== "all" ||
    filters.grade !== "all" ||
    filters.status !== "all";

  return (
    <div className="flex flex-col gap-4 rounded-lg bg-white p-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-slate-900">
          Filtrar estudiantes
        </h3>
      </div>

      {/* Filters Grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {/* Search Input */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-700">
            Buscar por nombre
          </label>
          <Input
            placeholder="Nombre del estudiante"
            value={filters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
            className="border-slate-300"
          />
        </div>

        {/* Level Select */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-700">Nivel</label>
          <Select value={filters.level} onValueChange={(value) => handleFilterChange("level", value)}>
            <SelectTrigger className="border-slate-300">
              <SelectValue placeholder="Seleccionar nivel" />
            </SelectTrigger>
            <SelectContent>
              {EDUCATION_LEVELS.map((level) => (
                <SelectItem key={level.value} value={level.value}>
                  {level.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Grade Select */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-700">Grado</label>
          <Select value={filters.grade} onValueChange={(value) => handleFilterChange("grade", value)}>
            <SelectTrigger className="border-slate-300">
              <SelectValue placeholder="Seleccionar grado" />
            </SelectTrigger>
            <SelectContent>
              {GRADE_OPTIONS.map((grade) => (
                <SelectItem key={grade.value} value={grade.value}>
                  {grade.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Status Select */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-700">Estado</label>
          <Select value={filters.status} onValueChange={(value) => handleFilterChange("status", value)}>
            <SelectTrigger className="border-slate-300">
              <SelectValue placeholder="Seleccionar estado" />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((status) => (
                <SelectItem key={status.value} value={status.value}>
                  {status.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Clear Filters Button */}
      {hasActiveFilters && (
        <div className="flex justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={handleClearFilters}
            className="gap-2 border-slate-300 text-slate-700 hover:bg-slate-50"
          >
            <X className="h-4 w-4" />
            Limpiar filtros
          </Button>
        </div>
      )}
    </div>
  );
}
