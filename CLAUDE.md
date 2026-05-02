# asistencia-escolar

Sistema de registro y seguimiento de asistencia escolar con análisis por niveles educativos

## Stack
- Next.js 14 (App Router)
- TypeScript (strict)
- Tailwind CSS + shadcn/ui
- Vercel

## Design System
- Estilo: professional educational clean
- Color: blue
- Display font: Outfit
- Body font: Inter
- Dark mode: No

## Páginas
- **Dashboard** (`/`): Vista general con resumen de asistencia por niveles y métricas principales
- **Registro** (`/registro`): Formulario para registrar la asistencia diaria de estudiantes
- **Estudiantes** (`/estudiantes`): Gestión y visualización del listado completo de estudiantes
- **Reportes** (`/reportes`): Análisis detallado de patrones de asistencia y reportes por período

## Componentes
- **Navbar**: Barra de navegación principal con logo del colegio y menú
- **StatsOverview**: Tarjetas con métricas clave de asistencia global
- **AttendanceChart**: Gráfico temporal de evolución de asistencia por nivel
- **LevelSummary**: Resumen de comportamiento de asistencia por cada nivel escolar
- **AttendanceForm**: Formulario para marcar presente/ausente a estudiantes
- **StudentList**: Lista interactiva de estudiantes para registro rápido
- **QuickActions**: Acciones rápidas como marcar todos presente/ausente
- **StudentTable**: Tabla completa de estudiantes con filtros y paginación
- **StudentFilters**: Filtros para buscar estudiantes por nivel, grado y estado
- **StudentDialog**: Modal para ver/editar detalles completos de un estudiante
- **ReportFilters**: Controles para seleccionar período y tipo de reporte
- **AttendanceReport**: Visualización detallada de reportes de asistencia
- **ExportActions**: Botones para exportar reportes en diferentes formatos
