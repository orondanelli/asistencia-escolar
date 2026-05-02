import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { AttendanceForm } from "@/components/AttendanceForm";

export const metadata: Metadata = {
  title: "Registro de Asistencia | Asistencia Escolar",
  description: "Registra la asistencia diaria de tus estudiantes de forma rápida y sencilla. Marca presentes y ausentes, filtra por nivel educativo y guarda los cambios.",
};

export default function RegistroPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Navbar />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Registro de Asistencia
            </h1>
            <p className="text-slate-600">
              Registra la asistencia diaria de tus estudiantes. Selecciona la fecha, nivel educativo y marca presentes o ausentes.
            </p>
          </div>

          {/* Attendance Form */}
          <AttendanceForm />
        </div>
      </main>
    </div>
  );
}
