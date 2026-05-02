"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { StudentTable } from "@/components/StudentTable";
import { StudentFilters } from "@/components/StudentFilters";
import { StudentDialog, type Student } from "@/components/StudentDialog";
import { Button } from "@/components/ui/button";
import { Plus, Download } from "lucide-react";

const defaultStudents: Student[] = [
  {
    id: "1",
    name: "Juan Carlos Mendoza",
    email: "juan.mendoza@colegio.edu",
    phone: "+56 9 2345 6789",
    level: "Primaria",
    grade: "5°A",
    status: "active",
    attendanceRate: 92,
    joinDate: "2023-03-15",
    address: "Av. Principal 1234, Santiago",
    parentName: "Roberto Mendoza García",
    parentPhone: "+56 9 1234 5678",
    notes: "Estudiante destacado, participativo en clase",
  },
  {
    id: "2",
    name: "María José García",
    email: "maria.garcia@colegio.edu",
    phone: "+56 9 3456 7890",
    level: "Primaria",
    grade: "5°A",
    status: "active",
    attendanceRate: 88,
    joinDate: "2023-03-15",
    address: "Calle Secundaria 567, Santiago",
    parentName: "Carmen García López",
    parentPhone: "+56 9 2345 6789",
    notes: "Excelente rendimiento académico",
  },
  {
    id: "3",
    name: "Carlos Roberto López",
    email: "carlos.lopez@colegio.edu",
    phone: "+56 9 4567 8901",
    level: "Primaria",
    grade: "6°B",
    status: "active",
    attendanceRate: 85,
    joinDate: "2023-09-01",
    address: "Pasaje Los Andes 890, Santiago",
    parentName: "Jorge López Rodríguez",
    parentPhone: "+56 9 3456 7890",
    notes: "Presenta dificultades en matemáticas, requiere apoyo",
  },
  {
    id: "4",
    name: "Sofía Alejandra Rodríguez",
    email: "sofia.rodriguez@colegio.edu",
    phone: "+56 9 5678 9012",
    level: "Secundaria",
    grade: "8°A",
    status: "active",
    attendanceRate: 95,
    joinDate: "2022-03-10",
    address: "Av. Alameda 2345, Santiago",
    parentName: "Patricia Rodríguez Martín",
    parentPhone: "+56 9 4567 8901",
    notes: "Estudiante sobresaliente, candidata a beca",
  },
  {
    id: "5",
    name: "Diego Fernando Soto",
    email: "diego.soto@colegio.edu",
    phone: "+56 9 6789 0123",
    level: "Secundaria",
    grade: "8°A",
    status: "inactive",
    attendanceRate: 45,
    joinDate: "2024-01-20",
    address: "Calle Estación 456, Santiago",
    parentName: "Fernando Soto Jiménez",
    parentPhone: "+56 9 5678 9012",
    notes: "Trasladado a otra institución en abril",
  },
  {
    id: "6",
    name: "Valentina Morales",
    email: "valentina.morales@colegio.edu",
    phone: "+56 9 7890 1234",
    level: "Secundaria",
    grade: "10°B",
    status: "active",
    attendanceRate: 91,
    joinDate: "2022-09-15",
    address: "Av. Providencia 3456, Santiago",
    parentName: "Mónica Morales Flores",
    parentPhone: "+56 9 6789 0123",
    notes: "Líder de curso, excelente comportamiento",
  },
  {
    id: "7",
    name: "Andrés Felipe Vargas",
    email: "andres.vargas@colegio.edu",
    phone: "+56 9 8901 2345",
    level: "Primaria",
    grade: "4°C",
    status: "active",
    attendanceRate: 89,
    joinDate: "2024-02-01",
    address: "Pasaje Central 789, Santiago",
    parentName: "Felipe Vargas Espinoza",
    parentPhone: "+56 9 7890 1234",
    notes: "Ingreso reciente, se adapta bien al curso",
  },
  {
    id: "8",
    name: "Isabella Ramírez",
    email: "isabella.ramirez@colegio.edu",
    phone: "+56 9 9012 3456",
    level: "Secundaria",
    grade: "9°A",
    status: "active",
    attendanceRate: 93,
    joinDate: "2023-03-15",
    address: "Av. Costanera 1111, Santiago",
    parentName: "Catalina Ramírez Acuña",
    parentPhone: "+56 9 8901 2345",
    notes: "Excelente participación en actividades extracurriculares",
  },
];

interface TableStudent {
  id: string;
  name: string;
  email: string;
  phone: string;
  level: "Primaria" | "Secundaria";
  grade: string;
  status: "Activo" | "Inactivo";
  joinDate: string;
}

interface FilterState {
  search: string;
  level: string;
  grade: string;
  status: string;
}

export default function EstudiantesPage() {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    level: "all",
    grade: "all",
    status: "all",
  });

  const filteredStudents = defaultStudents
    .filter((student) => {
      const matchSearch =
        student.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        student.email.toLowerCase().includes(filters.search.toLowerCase());

      const matchLevel =
        filters.level === "all" ||
        student.level.toLowerCase() === filters.level.toLowerCase();

      const matchGrade =
        filters.grade === "all" || student.grade.includes(filters.grade);

      const matchStatus =
        filters.status === "all" ||
        (filters.status === "present" && student.status === "active") ||
        (filters.status === "absent" && student.status === "inactive");

      return matchSearch && matchLevel && matchGrade && matchStatus;
    })
    .map((student) => ({
      id: student.id,
      name: student.name,
      email: student.email,
      phone: student.phone,
      level: student.level,
      grade: student.grade,
      status: student.status === "active" ? "Activo" : "Inactivo",
      joinDate: student.joinDate,
    } as TableStudent));

  const handleEdit = (tableStudent: TableStudent) => {
    const originalStudent = defaultStudents.find((s) => s.id === tableStudent.id);
    if (originalStudent) {
      setSelectedStudent(originalStudent);
      setDialogOpen(true);
    }
  };

  const handleDelete = (studentId: string) => {
    console.log("Eliminar estudiante:", studentId);
  };

  const handleSave = (student: Student) => {
    console.log("Guardar estudiante:", student);
    setDialogOpen(false);
  };

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={{ id: "1", name: "Administrador", email: "admin@colegio.edu" }} />

      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Gestión de Estudiantes</h1>
            <p className="mt-2 text-slate-600">
              Administra el listado completo de estudiantes y consulta su información
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="gap-2 border-slate-300 text-slate-700 hover:bg-slate-50"
            >
              <Download className="h-4 w-4" />
              Exportar
            </Button>
            <Button size="sm" className="gap-2 bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4" />
              Nuevo Estudiante
            </Button>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-sm text-slate-600">Total de Estudiantes</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {defaultStudents.length}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-sm text-slate-600">Activos</p>
            <p className="mt-2 text-2xl font-bold text-green-600">
              {defaultStudents.filter((s) => s.status === "active").length}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-sm text-slate-600">Inactivos</p>
            <p className="mt-2 text-2xl font-bold text-slate-600">
              {defaultStudents.filter((s) => s.status === "inactive").length}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-sm text-slate-600">Asistencia Promedio</p>
            <p className="mt-2 text-2xl font-bold text-blue-600">
              {Math.round(
                defaultStudents.reduce((sum, s) => sum + s.attendanceRate, 0) /
                  defaultStudents.length
              )}
              %
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <StudentFilters onFiltersChange={handleFiltersChange} />
        </div>

        {/* Table */}
        <div className="rounded-lg bg-white">
          <StudentTable
            students={filteredStudents}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </main>

      {/* Student Dialog */}
      <StudentDialog
        student={selectedStudent}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSave={handleSave}
      />
    </div>
  );
}
