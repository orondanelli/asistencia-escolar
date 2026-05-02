"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, MoreHorizontal, Edit2, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  level: "Primaria" | "Secundaria";
  grade: string;
  status: "Activo" | "Inactivo";
  joinDate: string;
}

interface StudentTableProps {
  students?: Student[];
  onEdit?: (student: Student) => void;
  onDelete?: (studentId: string) => void;
}

const defaultStudents: Student[] = [
  {
    id: "1",
    name: "Juan Carlos Mendoza",
    email: "juan.mendoza@colegio.edu",
    phone: "+56 9 2345 6789",
    level: "Primaria",
    grade: "5°A",
    status: "Activo",
    joinDate: "2023-03-15",
  },
  {
    id: "2",
    name: "María José García",
    email: "maria.garcia@colegio.edu",
    phone: "+56 9 3456 7890",
    level: "Primaria",
    grade: "5°A",
    status: "Activo",
    joinDate: "2023-03-15",
  },
  {
    id: "3",
    name: "Carlos Roberto López",
    email: "carlos.lopez@colegio.edu",
    phone: "+56 9 4567 8901",
    level: "Primaria",
    grade: "6°B",
    status: "Activo",
    joinDate: "2023-09-01",
  },
  {
    id: "4",
    name: "Sofía Alejandra Rodríguez",
    email: "sofia.rodriguez@colegio.edu",
    phone: "+56 9 5678 9012",
    level: "Secundaria",
    grade: "8°A",
    status: "Activo",
    joinDate: "2022-03-10",
  },
  {
    id: "5",
    name: "Diego Fernando Soto",
    email: "diego.soto@colegio.edu",
    phone: "+56 9 6789 0123",
    level: "Secundaria",
    grade: "8°A",
    status: "Inactivo",
    joinDate: "2024-01-20",
  },
  {
    id: "6",
    name: "Valentina Morales",
    email: "valentina.morales@colegio.edu",
    phone: "+56 9 7890 1234",
    level: "Secundaria",
    grade: "10°B",
    status: "Activo",
    joinDate: "2022-09-15",
  },
  {
    id: "7",
    name: "Andrés Felipe Vargas",
    email: "andres.vargas@colegio.edu",
    phone: "+56 9 8901 2345",
    level: "Primaria",
    grade: "4°C",
    status: "Activo",
    joinDate: "2024-02-01",
  },
  {
    id: "8",
    name: "Isabella Ramírez",
    email: "isabella.ramirez@colegio.edu",
    phone: "+56 9 9012 3456",
    level: "Secundaria",
    grade: "9°A",
    status: "Activo",
    joinDate: "2023-03-15",
  },
];

const ITEMS_PER_PAGE = 5;

export function StudentTable({
  students = defaultStudents,
  onEdit,
  onDelete,
}: StudentTableProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(students.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedStudents = students.slice(startIndex, endIndex);

  const getInitials = (name: string): string => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getAvatarColor = (id: string): string => {
    const colors = [
      "bg-blue-100 text-blue-700",
      "bg-indigo-100 text-indigo-700",
      "bg-cyan-100 text-cyan-700",
      "bg-sky-100 text-sky-700",
    ];
    return colors[parseInt(id) % colors.length];
  };

  const levelColors = {
    Primaria: "bg-blue-50 text-blue-700 border-blue-200",
    Secundaria: "bg-indigo-50 text-indigo-700 border-indigo-200",
  };

  const statusColors = {
    Activo: "bg-green-50 text-green-700 border-green-200",
    Inactivo: "bg-gray-50 text-gray-700 border-gray-200",
  };

  const handlePrevious = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  return (
    <div className="w-full space-y-4">
      <div className="rounded-lg border border-gray-200 bg-white overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50">
            <TableRow className="border-gray-200 hover:bg-gray-50">
              <TableHead className="text-gray-700 font-semibold">Estudiante</TableHead>
              <TableHead className="text-gray-700 font-semibold">Email</TableHead>
              <TableHead className="text-gray-700 font-semibold">Teléfono</TableHead>
              <TableHead className="text-gray-700 font-semibold">Nivel</TableHead>
              <TableHead className="text-gray-700 font-semibold">Grado</TableHead>
              <TableHead className="text-gray-700 font-semibold">Estado</TableHead>
              <TableHead className="text-gray-700 font-semibold text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedStudents.map((student) => (
              <TableRow key={student.id} className="border-gray-200 hover:bg-blue-50">
                <TableCell className="py-4">
                  <div className="flex items-center gap-3">
                    <Avatar className={cn("h-9 w-9", getAvatarColor(student.id))}>
                      <AvatarFallback className="text-sm font-semibold">
                        {getInitials(student.name)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-gray-900">{student.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-gray-600 text-sm">{student.email}</TableCell>
                <TableCell className="text-gray-600 text-sm">{student.phone}</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn("font-medium", levelColors[student.level])}
                  >
                    {student.level}
                  </Badge>
                </TableCell>
                <TableCell className="font-medium text-gray-900">{student.grade}</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn("font-medium", statusColors[student.status])}
                  >
                    {student.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                      onClick={() => onEdit?.(student)}
                      title="Editar estudiante"
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-gray-600 hover:text-red-600 hover:bg-red-50"
                      onClick={() => onDelete?.(student.id)}
                      title="Eliminar estudiante"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Mostrando <span className="font-semibold">{startIndex + 1}</span> a{" "}
          <span className="font-semibold">{Math.min(endIndex, students.length)}</span> de{" "}
          <span className="font-semibold">{students.length}</span> estudiantes
        </p>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9 border-gray-200 text-gray-600 hover:bg-blue-50 hover:text-blue-600"
            onClick={handlePrevious}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? "default" : "outline"}
                size="sm"
                className={cn(
                  "h-8 w-8 text-sm",
                  currentPage === page
                    ? "bg-blue-600 text-white border-blue-600 hover:bg-blue-700"
                    : "border-gray-200 text-gray-600 hover:bg-blue-50"
                )}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </Button>
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9 border-gray-200 text-gray-600 hover:bg-blue-50 hover:text-blue-600"
            onClick={handleNext}
            disabled={currentPage === totalPages}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
