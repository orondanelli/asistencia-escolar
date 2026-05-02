import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ReportsPageClient } from "./reports-client";

export const metadata: Metadata = {
  title: "Reportes | Asistencia Escolar",
  description: "Análisis detallado de patrones de asistencia y reportes por período. Genera reportes personalizados y exporta datos en múltiples formatos.",
};

export default function ReportesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <ReportsPageClient />
    </div>
  );
}
