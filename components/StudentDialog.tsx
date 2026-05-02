"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Calendar, Mail, Phone, BookOpen, Percent, User } from "lucide-react";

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

interface StudentDialogProps {
  student: Student | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave?: (student: Student) => void;
}

export function StudentDialog({ student, open, onOpenChange, onSave }: StudentDialogProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<Student | null>(null);

  if (!student) return null;

  const handleEdit = () => {
    setEditData(student);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData(null);
  };

  const handleSave = () => {
    if (editData && onSave) {
      onSave(editData);
    }
    setIsEditing(false);
    setEditData(null);
  };

  const handleInputChange = (field: keyof Student, value: string | number) => {
    if (editData) {
      setEditData({ ...editData, [field]: value });
    }
  };

  const displayData = isEditing && editData ? editData : student;
  const initials = displayData.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Detalles del Estudiante</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header con avatar e info básica */}
          <div className="flex items-start justify-between border-b pb-6">
            <div className="flex gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={displayData.avatar} />
                <AvatarFallback className="bg-blue-100 text-blue-700 font-semibold">{initials}</AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-foreground">{displayData.name}</h2>
                <div className="flex gap-2">
                  <Badge variant="outline">{displayData.level}</Badge>
                  <Badge variant="outline">{displayData.grade}</Badge>
                  <Badge variant={displayData.status === "active" ? "default" : "secondary"}>
                    {displayData.status === "active" ? "Activo" : "Inactivo"}
                  </Badge>
                </div>
              </div>
            </div>
            {!isEditing && (
              <Button variant="outline" size="sm" onClick={handleEdit}>
                Editar
              </Button>
            )}
          </div>

          {/* Tabs con información organizada */}
          <Tabs defaultValue="personal" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="personal">Personal</TabsTrigger>
              <TabsTrigger value="attendance">Asistencia</TabsTrigger>
              <TabsTrigger value="guardian">Tutor</TabsTrigger>
            </TabsList>

            {/* Tab: Personal */}
            <TabsContent value="personal" className="space-y-4 pt-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name" className="flex items-center gap-2 text-sm font-medium">
                    <User className="h-4 w-4" />
                    Nombre
                  </Label>
                  {isEditing ? (
                    <Input
                      id="name"
                      value={editData?.name || ""}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      className="rounded-[0.5rem]"
                    />
                  ) : (
                    <p className="text-sm text-foreground">{displayData.name}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2 text-sm font-medium">
                    <Mail className="h-4 w-4" />
                    Correo
                  </Label>
                  {isEditing ? (
                    <Input
                      id="email"
                      type="email"
                      value={editData?.email || ""}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="rounded-[0.5rem]"
                    />
                  ) : (
                    <p className="text-sm text-foreground">{displayData.email}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-2 text-sm font-medium">
                    <Phone className="h-4 w-4" />
                    Teléfono
                  </Label>
                  {isEditing ? (
                    <Input
                      id="phone"
                      value={editData?.phone || ""}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      className="rounded-[0.5rem]"
                    />
                  ) : (
                    <p className="text-sm text-foreground">{displayData.phone}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address" className="text-sm font-medium">
                    Dirección
                  </Label>
                  {isEditing ? (
                    <Input
                      id="address"
                      value={editData?.address || ""}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      className="rounded-[0.5rem]"
                    />
                  ) : (
                    <p className="text-sm text-foreground">{displayData.address || "—"}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="grade" className="flex items-center gap-2 text-sm font-medium">
                    <BookOpen className="h-4 w-4" />
                    Grado
                  </Label>
                  {isEditing ? (
                    <Input
                      id="grade"
                      value={editData?.grade || ""}
                      onChange={(e) => handleInputChange("grade", e.target.value)}
                      className="rounded-[0.5rem]"
                    />
                  ) : (
                    <p className="text-sm text-foreground">{displayData.grade}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="joinDate" className="flex items-center gap-2 text-sm font-medium">
                    <Calendar className="h-4 w-4" />
                    Fecha de Ingreso
                  </Label>
                  {isEditing ? (
                    <Input
                      id="joinDate"
                      type="date"
                      value={editData?.joinDate || ""}
                      onChange={(e) => handleInputChange("joinDate", e.target.value)}
                      className="rounded-[0.5rem]"
                    />
                  ) : (
                    <p className="text-sm text-foreground">{new Date(displayData.joinDate).toLocaleDateString("es-ES")}</p>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* Tab: Asistencia */}
            <TabsContent value="attendance" className="space-y-4 pt-4">
              <div className="space-y-4">
                <div className="rounded-lg bg-blue-50 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Tasa de Asistencia</p>
                      <p className="text-4xl font-bold text-blue-700">{displayData.attendanceRate}%</p>
                    </div>
                    <Percent className="h-12 w-12 text-blue-300" />
                  </div>
                </div>

                {isEditing && (
                  <div className="space-y-2">
                    <Label htmlFor="attendanceRate" className="text-sm font-medium">
                      Tasa de Asistencia (%)
                    </Label>
                    <Input
                      id="attendanceRate"
                      type="number"
                      min="0"
                      max="100"
                      value={editData?.attendanceRate || 0}
                      onChange={(e) => handleInputChange("attendanceRate", parseInt(e.target.value))}
                      className="rounded-[0.5rem]"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Estado</Label>
                  <div className="flex items-center gap-2">
                    <Badge variant={displayData.status === "active" ? "default" : "secondary"}>
                      {displayData.status === "active" ? "Activo" : "Inactivo"}
                    </Badge>
                    {isEditing && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleInputChange("status", displayData.status === "active" ? "inactive" : "active")}
                      >
                        Cambiar Estado
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Tab: Tutor */}
            <TabsContent value="guardian" className="space-y-4 pt-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="parentName" className="flex items-center gap-2 text-sm font-medium">
                    <User className="h-4 w-4" />
                    Nombre del Tutor
                  </Label>
                  {isEditing ? (
                    <Input
                      id="parentName"
                      value={editData?.parentName || ""}
                      onChange={(e) => handleInputChange("parentName", e.target.value)}
                      className="rounded-[0.5rem]"
                    />
                  ) : (
                    <p className="text-sm text-foreground">{displayData.parentName || "—"}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="parentPhone" className="flex items-center gap-2 text-sm font-medium">
                    <Phone className="h-4 w-4" />
                    Teléfono del Tutor
                  </Label>
                  {isEditing ? (
                    <Input
                      id="parentPhone"
                      value={editData?.parentPhone || ""}
                      onChange={(e) => handleInputChange("parentPhone", e.target.value)}
                      className="rounded-[0.5rem]"
                    />
                  ) : (
                    <p className="text-sm text-foreground">{displayData.parentPhone || "—"}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes" className="text-sm font-medium">
                  Notas Adicionales
                </Label>
                {isEditing ? (
                  <Textarea
                    id="notes"
                    value={editData?.notes || ""}
                    onChange={(e) => handleInputChange("notes", e.target.value)}
                    placeholder="Agregar notas o comentarios..."
                    className="min-h-24 rounded-[0.5rem] resize-none"
                  />
                ) : (
                  <p className="text-sm text-foreground">{displayData.notes || "—"}</p>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer con acciones */}
        <DialogFooter>
          {isEditing ? (
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleCancel}>
                Cancelar
              </Button>
              <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
                Guardar Cambios
              </Button>
            </div>
          ) : (
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cerrar
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
