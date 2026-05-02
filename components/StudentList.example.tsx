import { StudentList } from './StudentList';

const exampleStudents = [
  {
    id: 'est-001',
    name: 'María González López',
    level: '1º Básico',
    grade: 'A',
    status: 'present' as const,
  },
  {
    id: 'est-002',
    name: 'Carlos Rodríguez Martínez',
    level: '1º Básico',
    grade: 'A',
    status: 'absent' as const,
  },
  {
    id: 'est-003',
    name: 'Sofía Pérez Díaz',
    level: '1º Básico',
    grade: 'A',
    status: 'pending' as const,
  },
  {
    id: 'est-004',
    name: 'Diego Flores Soto',
    level: '1º Básico',
    grade: 'A',
    status: 'present' as const,
  },
  {
    id: 'est-005',
    name: 'Laura Gutiérrez Morales',
    level: '1º Básico',
    grade: 'A',
    status: 'present' as const,
  },
];

export function StudentListExample() {
  const handleStatusChange = (studentId: string, status: 'present' | 'absent') => {
    console.log(`Estudiante ${studentId} marcado como ${status}`);
  };

  return (
    <div className="p-6">
      <StudentList
        students={exampleStudents}
        onStatusChange={handleStatusChange}
        title="Registro de Asistencia - 1º Básico A"
        showGrade={true}
      />
    </div>
  );
}
