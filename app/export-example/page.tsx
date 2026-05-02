import { ExportActionsExample } from "@/components/ExportActions.example";
import { Navbar } from "@/components/Navbar";

export default function ExportExamplePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        <div className="container py-8">
          <h1 className="mb-2 text-4xl font-bold text-gray-900">ExportActions Component</h1>
          <p className="mb-8 text-lg text-gray-600">
            Componente para exportar reportes en diferentes formatos (PDF, Excel, CSV) e imprimir
          </p>
          <ExportActionsExample />
        </div>
      </main>
    </>
  );
}
