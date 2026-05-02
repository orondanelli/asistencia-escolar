import { ExportActions } from "@/components/ExportActions";

export function ExportActionsExample() {
  const handleExportPDF = async () => {
    // Simular generación de PDF
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("PDF exportado");
  };

  const handleExportExcel = async () => {
    // Simular generación de Excel
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Excel exportado");
  };

  const handleExportCSV = async () => {
    // Simular generación de CSV
    await new Promise((resolve) => setTimeout(resolve, 800));
    console.log("CSV exportado");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 p-8">
      <div>
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          ExportActions - Variante Dropdown (Default)
        </h2>
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <ExportActions
            onExportPDF={handleExportPDF}
            onExportExcel={handleExportExcel}
            onExportCSV={handleExportCSV}
            onPrint={handlePrint}
            showPrintOption={true}
          />
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          ExportActions - Variante Botones
        </h2>
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <ExportActions
            onExportPDF={handleExportPDF}
            onExportExcel={handleExportExcel}
            onExportCSV={handleExportCSV}
            onPrint={handlePrint}
            variant="buttons"
            showPrintOption={true}
          />
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          ExportActions - Solo Opciones Específicas
        </h2>
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <ExportActions
            onExportCSV={handleExportCSV}
            onExportExcel={handleExportExcel}
            variant="buttons"
          />
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          ExportActions - Tamaños
        </h2>
        <div className="space-y-3 rounded-lg border border-gray-200 bg-white p-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Pequeño:</span>
            <ExportActions
              onExportPDF={handleExportPDF}
              onExportCSV={handleExportCSV}
              size="sm"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Medio:</span>
            <ExportActions
              onExportPDF={handleExportPDF}
              onExportCSV={handleExportCSV}
              size="md"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Grande:</span>
            <ExportActions
              onExportPDF={handleExportPDF}
              onExportCSV={handleExportCSV}
              size="lg"
            />
          </div>
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          ExportActions - Estados
        </h2>
        <div className="space-y-3 rounded-lg border border-gray-200 bg-white p-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Normal:</span>
            <ExportActions onExportPDF={handleExportPDF} />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Deshabilitado:</span>
            <ExportActions onExportPDF={handleExportPDF} disabled={true} />
          </div>
        </div>
      </div>
    </div>
  );
}
