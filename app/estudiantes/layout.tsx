import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gestión de Estudiantes | Asistencia Escolar",
  description:
    "Administra el listado completo de estudiantes, consulta información detallada y visualiza su estado de asistencia.",
};

export default function EstudiantesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
