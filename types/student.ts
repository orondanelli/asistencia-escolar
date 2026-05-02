export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  level: "Primaria" | "Secundaria";
  grade: string;
  attendanceRate: number;
  joinDate: string;
  status: "active" | "inactive";
  avatar?: string;
  address?: string;
  parentName?: string;
  parentPhone?: string;
  notes?: string;
}

export const SAMPLE_STUDENTS: Student[] = [
  {
    id: "1",
    name: "María García López",
    email: "maria.garcia@colegio.edu",
    phone: "+56 9 1234 5678",
    level: "Primaria",
    grade: "4°",
    attendanceRate: 92,
    joinDate: "2024-03-15",
    status: "active",
    address: "Av. Principal 1234, Santiago",
    parentName: "Carlos García Martínez",
    parentPhone: "+56 9 9876 5432",
    notes: "Estudiante dedicada, excelente desempeño académico",
  },
  {
    id: "2",
    name: "Juan Rodríguez Cortés",
    email: "juan.rodriguez@colegio.edu",
    phone: "+56 9 2345 6789",
    level: "Secundaria",
    grade: "2°",
    attendanceRate: 85,
    joinDate: "2024-01-10",
    status: "active",
    address: "Calle Secundaria 567, Ñuñoa",
    parentName: "Ana Cortés Silva",
    parentPhone: "+56 9 8765 4321",
    notes: "Requiere apoyo en matemáticas",
  },
  {
    id: "3",
    name: "Sofia Mendez Gonzalez",
    email: "sofia.mendez@colegio.edu",
    phone: "+56 9 3456 7890",
    level: "Primaria",
    grade: "6°",
    attendanceRate: 78,
    joinDate: "2023-08-22",
    status: "active",
    address: "Pasaje Arce 890, La Florida",
    parentName: "Roberto Gonzalez Díaz",
    parentPhone: "+56 9 7654 3210",
    notes: "Asistencia irregular durante el segundo semestre",
  },
];
