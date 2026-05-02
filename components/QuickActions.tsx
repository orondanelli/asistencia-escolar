"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Check, X, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuickActionsProps {
  onMarkAllPresent?: () => void;
  onMarkAllAbsent?: () => void;
  onClearSelection?: () => void;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: "horizontal" | "vertical";
}

export function QuickActions({
  onMarkAllPresent,
  onMarkAllAbsent,
  onClearSelection,
  disabled = false,
  size = "md",
  variant = "horizontal",
}: QuickActionsProps) {
  const buttonSize =
    size === "sm"
      ? "h-8 px-3 text-xs"
      : size === "lg"
        ? "h-10 px-4 text-base"
        : "h-9 px-3 text-sm";

  const containerClasses = cn(
    "flex gap-2 items-center",
    variant === "vertical" && "flex-col items-stretch"
  );

  const separatorClasses = cn(
    "bg-gray-200",
    variant === "vertical" ? "h-px w-full" : "h-5 w-px"
  );

  return (
    <div className={containerClasses}>
      <Button
        onClick={onMarkAllPresent}
        disabled={disabled}
        variant="outline"
        className={cn(
          buttonSize,
          "border-green-200 text-green-700 hover:bg-green-50 hover:border-green-300"
        )}
      >
        <Check className="mr-1 h-4 w-4" />
        Marcar todos presente
      </Button>

      <Button
        onClick={onMarkAllAbsent}
        disabled={disabled}
        variant="outline"
        className={cn(
          buttonSize,
          "border-red-200 text-red-700 hover:bg-red-50 hover:border-red-300"
        )}
      >
        <X className="mr-1 h-4 w-4" />
        Marcar todos ausente
      </Button>

      <Separator className={separatorClasses} />

      <Button
        onClick={onClearSelection}
        disabled={disabled}
        variant="ghost"
        className={cn(buttonSize, "text-gray-600 hover:text-gray-900")}
      >
        <RotateCcw className="mr-1 h-4 w-4" />
        Limpiar
      </Button>
    </div>
  );
}
