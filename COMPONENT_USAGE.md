# StudentDialog - Guía de Uso

## Descripción
Modal para ver y editar detalles completos de un estudiante. Incluye 3 tabs organizados:
- **Personal**: Información personal (nombre, email, teléfono, dirección, grado, fecha de ingreso)
- **Asistencia**: Tasa de asistencia, estado del estudiante
- **Tutor**: Información del tutor/apoderado y notas adicionales

## Importar y usar

```typescript
"use client";

import { useState } from "react";
import { StudentDialog, type Student } from "@/components/StudentDialog";
import { SAMPLE_STUDENTS } from "@/types/student";

export function StudentListExample() {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleOpenStudent = (student: Student) => {
    setSelectedStudent(student);
    setDialogOpen(true);
  };

  const handleSaveStudent = (student: Student) => {
    console.log("Guardando estudiante:", student);
    // Aquí ir actualizar en la API/base de datos
    setDialogOpen(false);
  };

  return (
    <div className="space-y-4">
      {SAMPLE_STUDENTS.map((student) => (
        <div
          key={student.id}
          className="flex items-center justify-between rounded border p-4"
        >
          <div>
            <h3 className="font-semibold">{student.name}</h3>
            <p className="text-sm text-gray-600">{student.level} - {student.grade}</p>
          </div>
          <button
            onClick={() => handleOpenStudent(student)}
            className="rounded bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700"
          >
            Ver Detalles
          </button>
        </div>
      ))}

      <StudentDialog
        student={selectedStudent}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSave={handleSaveStudent}
      />
    </div>
  );
}
```

## Props

```typescript
interface StudentDialogProps {
  student: Student | null;           // Estudiante a mostrar (null si el dialog está cerrado)
  open: boolean;                     // Controla si el dialog está abierto
  onOpenChange: (open: boolean) => void;  // Callback cuando abre/cierra
  onSave?: (student: Student) => void;    // Callback cuando guarda cambios (opcional)
}
```

## Interface Student

```typescript
interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  level: "Primaria" | "Secundaria";
  grade: string;
  attendanceRate: number;            // 0-100
  joinDate: string;                  // YYYY-MM-DD
  status: "active" | "inactive";
  avatar?: string;
  address?: string;
  parentName?: string;
  parentPhone?: string;
  notes?: string;
}
```

## Características

✅ **Visualización**: Muestra todos los datos del estudiante de forma legible
✅ **Edición**: Modo edición para modificar cualquier campo
✅ **Validación**: Campos de tipo (email, date, number) validan automáticamente
✅ **Responsive**: Diseño mobile-first que se adapta a cualquier pantalla
✅ **Design System**: Colores blue, tipografía Outfit/Inter, radio 0.5rem
✅ **Iconos**: Usa lucide-react para mejorar la UX
✅ **Tabs**: Organización clara de la información en 3 secciones

## Ejemplo Completo en Página

```typescript
// app/estudiantes/page.tsx
import { StudentTable } from "@/components/StudentTable";

export default function EstudiantesPage() {
  return (
    <main className="container py-8">
      <h1 className="text-3xl font-bold mb-6">Gestión de Estudiantes</h1>
      <StudentTable />
    </main>
  );
}
```

Desde StudentTable puedes disparar el StudentDialog al hacer click en una fila.

---

# ExportActions - Guía de Uso

## Descripción
Componente para exportar reportes y datos en múltiples formatos: PDF, Excel y CSV. Incluye opciones para imprimir. Disponible en dos variantes: dropdown (compacto) y botones (separados).

## Importar y usar

```typescript
"use client";

import { ExportActions } from "@/components/ExportActions";

export function ReportePageExample() {
  const handleExportPDF = async () => {
    // Lógica para generar y descargar PDF
    await generatePDF();
  };

  const handleExportExcel = async () => {
    // Lógica para generar y descargar Excel
    await generateExcel();
  };

  const handleExportCSV = async () => {
    // Lógica para generar y descargar CSV
    await generateCSV();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-4">
      <ExportActions
        onExportPDF={handleExportPDF}
        onExportExcel={handleExportExcel}
        onExportCSV={handleExportCSV}
        onPrint={handlePrint}
        showPrintOption={true}
      />
    </div>
  );
}
```

## Props

```typescript
interface ExportActionsProps {
  onExportPDF?: () => void | Promise<void>;    // Handler para exportar PDF
  onExportExcel?: () => void | Promise<void>;  // Handler para exportar Excel
  onExportCSV?: () => void | Promise<void>;    // Handler para exportar CSV
  onPrint?: () => void | Promise<void>;        // Handler para imprimir
  isLoading?: boolean;                         // Estado de carga global
  disabled?: boolean;                          // Deshabilitar todo el componente
  variant?: "dropdown" | "buttons";            // Estilo: dropdown compacto o botones
  size?: "sm" | "md" | "lg";                   // Tamaño de botones
  showPrintOption?: boolean;                   // Mostrar opción de impresión
}
```

## Características

✅ **Múltiples formatos**: PDF, Excel, CSV en un mismo componente
✅ **Dos variantes**: dropdown compacto o botones separados
✅ **Loading states**: Indica qué formato se está procesando
✅ **Flexible**: Solo mostrar los formatos que necesites (todos son opcionales)
✅ **Async support**: Soporta handlers síncronos y asíncronos
✅ **Responsive**: Botones de diferentes tamaños (sm, md, lg)
✅ **Design System**: Colores diferenciados por formato (blue para PDF, green para Excel, amber para CSV)
✅ **Iconos**: Lucide-react icons claros para cada formato

## Ejemplos de Uso

### Variante Dropdown (Compacta)

```typescript
<ExportActions
  onExportPDF={handleExportPDF}
  onExportExcel={handleExportExcel}
  onExportCSV={handleExportCSV}
  variant="dropdown"  // Default
/>
```

### Variante Botones (Separados)

```typescript
<ExportActions
  onExportPDF={handleExportPDF}
  onExportExcel={handleExportExcel}
  onExportCSV={handleExportCSV}
  variant="buttons"
/>
```

### Solo Opciones Específicas

```typescript
<ExportActions
  onExportCSV={handleExportCSV}
  // Solo CSV, sin PDF ni Excel
/>
```

### Con Estado de Carga

```typescript
const [isLoading, setIsLoading] = useState(false);

const handleExport = async () => {
  setIsLoading(true);
  try {
    // Lógica de exportación
  } finally {
    setIsLoading(false);
  }
};

<ExportActions
  onExportPDF={handleExport}
  isLoading={isLoading}
/>
```

### Diferentes Tamaños

```typescript
<ExportActions size="sm" onExportPDF={handleExportPDF} />
<ExportActions size="md" onExportPDF={handleExportPDF} />
<ExportActions size="lg" onExportPDF={handleExportPDF} />
```

## Ejemplo Completo en Página

```typescript
// app/reportes/page.tsx
"use client";

import { useState } from "react";
import { ExportActions } from "@/components/ExportActions";
import { AttendanceReport } from "@/components/AttendanceReport";

export default function ReportesPage() {
  const [isExporting, setIsExporting] = useState(false);

  const generatePDF = async () => {
    // Usar librería como jsPDF o pdfkit
    console.log("Generando PDF...");
  };

  const generateExcel = async () => {
    // Usar librería como xlsx
    console.log("Generando Excel...");
  };

  const generateCSV = async () => {
    // Generar CSV manualmente
    console.log("Generando CSV...");
  };

  return (
    <main className="container py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Reportes</h1>
        <ExportActions
          onExportPDF={generatePDF}
          onExportExcel={generateExcel}
          onExportCSV={generateCSV}
          isLoading={isExporting}
        />
      </div>
      <AttendanceReport />
    </main>
  );
}
```
