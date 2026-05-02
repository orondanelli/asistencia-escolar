"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { Download, FileText, Sheet, FileJson, Printer, ChevronDown } from "lucide-react";

interface ExportActionsProps {
  onExportPDF?: () => void | Promise<void>;
  onExportExcel?: () => void | Promise<void>;
  onExportCSV?: () => void | Promise<void>;
  onPrint?: () => void | Promise<void>;
  isLoading?: boolean;
  disabled?: boolean;
  variant?: "dropdown" | "buttons";
  size?: "sm" | "md" | "lg";
  showPrintOption?: boolean;
}

export function ExportActions({
  onExportPDF,
  onExportExcel,
  onExportCSV,
  onPrint,
  isLoading = false,
  disabled = false,
  variant = "dropdown",
  size = "md",
  showPrintOption = true,
}: ExportActionsProps) {
  const [loadingFormat, setLoadingFormat] = useState<string | null>(null);

  const handleExport = async (format: string, handler?: () => void | Promise<void>) => {
    if (!handler || isLoading || loadingFormat) return;

    setLoadingFormat(format);
    try {
      await handler();
    } finally {
      setLoadingFormat(null);
    }
  };

  const buttonSize =
    size === "sm"
      ? "h-8 px-3 text-xs"
      : size === "lg"
        ? "h-10 px-4 text-base"
        : "h-9 px-3 text-sm";

  if (variant === "buttons") {
    return (
      <div className="flex flex-wrap gap-2">
        {onExportPDF && (
          <Button
            onClick={() => handleExport("pdf", onExportPDF)}
            disabled={disabled || isLoading || loadingFormat !== null}
            variant="outline"
            className={cn(buttonSize, "border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-300")}
          >
            <FileText className="h-4 w-4" />
            {loadingFormat === "pdf" ? "Exportando..." : "PDF"}
          </Button>
        )}

        {onExportExcel && (
          <Button
            onClick={() => handleExport("excel", onExportExcel)}
            disabled={disabled || isLoading || loadingFormat !== null}
            variant="outline"
            className={cn(buttonSize, "border-green-200 text-green-700 hover:bg-green-50 hover:border-green-300")}
          >
            <Sheet className="h-4 w-4" />
            {loadingFormat === "excel" ? "Exportando..." : "Excel"}
          </Button>
        )}

        {onExportCSV && (
          <Button
            onClick={() => handleExport("csv", onExportCSV)}
            disabled={disabled || isLoading || loadingFormat !== null}
            variant="outline"
            className={cn(buttonSize, "border-amber-200 text-amber-700 hover:bg-amber-50 hover:border-amber-300")}
          >
            <FileJson className="h-4 w-4" />
            {loadingFormat === "csv" ? "Exportando..." : "CSV"}
          </Button>
        )}

        {showPrintOption && onPrint && (
          <Button
            onClick={() => handleExport("print", onPrint)}
            disabled={disabled || isLoading || loadingFormat !== null}
            variant="ghost"
            className={cn(buttonSize, "text-gray-600 hover:text-gray-900")}
          >
            <Printer className="h-4 w-4" />
            {loadingFormat === "print" ? "Preparando..." : "Imprimir"}
          </Button>
        )}
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="default"
          disabled={disabled || isLoading}
          className={buttonSize}
        >
          <Download className="h-4 w-4" />
          {isLoading && loadingFormat ? "Exportando..." : "Exportar"}
          <ChevronDown className="h-3 w-3 opacity-50" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-48">
        {onExportPDF && (
          <DropdownMenuItem
            onClick={() => handleExport("pdf", onExportPDF)}
            disabled={isLoading || loadingFormat !== null}
            className="cursor-pointer"
          >
            <FileText className="mr-2 h-4 w-4 text-blue-600" />
            <span>Exportar como PDF</span>
            {loadingFormat === "pdf" && <span className="ml-auto text-xs text-gray-500">Procesando...</span>}
          </DropdownMenuItem>
        )}

        {onExportExcel && (
          <DropdownMenuItem
            onClick={() => handleExport("excel", onExportExcel)}
            disabled={isLoading || loadingFormat !== null}
            className="cursor-pointer"
          >
            <Sheet className="mr-2 h-4 w-4 text-green-600" />
            <span>Exportar como Excel</span>
            {loadingFormat === "excel" && <span className="ml-auto text-xs text-gray-500">Procesando...</span>}
          </DropdownMenuItem>
        )}

        {onExportCSV && (
          <DropdownMenuItem
            onClick={() => handleExport("csv", onExportCSV)}
            disabled={isLoading || loadingFormat !== null}
            className="cursor-pointer"
          >
            <FileJson className="mr-2 h-4 w-4 text-amber-600" />
            <span>Exportar como CSV</span>
            {loadingFormat === "csv" && <span className="ml-auto text-xs text-gray-500">Procesando...</span>}
          </DropdownMenuItem>
        )}

        {showPrintOption && onPrint && (
          <>
            <DropdownMenuSeparator />
          </>
        )}

        {showPrintOption && onPrint && (
          <DropdownMenuItem
            onClick={() => handleExport("print", onPrint)}
            disabled={isLoading || loadingFormat !== null}
            className="cursor-pointer"
          >
            <Printer className="mr-2 h-4 w-4 text-gray-600" />
            <span>Imprimir</span>
            {loadingFormat === "print" && <span className="ml-auto text-xs text-gray-500">Preparando...</span>}
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
