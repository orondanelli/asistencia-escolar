'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  TrendingUp,
  TrendingDown,
  Calendar,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
  description?: string;
  color?: 'blue' | 'green' | 'red' | 'amber';
}

interface StatsOverviewProps {
  globalAttendanceRate: number;
  studentsPresent: number;
  studentsAbsent: number;
  totalStudents: number;
  weeklyTrend: {
    value: number;
    direction: 'up' | 'down';
  };
  levelMetrics?: Array<{
    level: string;
    attendanceRate: number;
    students: number;
  }>;
}

function StatCard({
  title,
  value,
  icon,
  trend,
  description,
  color = 'blue',
}: StatCardProps) {
  const colorClasses = {
    blue: 'border-blue-100 bg-blue-50',
    green: 'border-green-100 bg-green-50',
    red: 'border-red-100 bg-red-50',
    amber: 'border-amber-100 bg-amber-50',
  };

  return (
    <Card className={cn('border', colorClasses[color])}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-gray-600">
            {title}
          </CardTitle>
          <div className="text-gray-400">{icon}</div>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="text-2xl font-bold text-gray-900">{value}</div>
        {trend && (
          <div
            className={cn(
              'flex items-center gap-1 text-sm font-medium',
              trend.direction === 'up' ? 'text-green-600' : 'text-red-600'
            )}
          >
            {trend.direction === 'up' ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <TrendingDown className="h-4 w-4" />
            )}
            <span>{Math.abs(trend.value)}% vs semana anterior</span>
          </div>
        )}
        {description && (
          <p className="text-xs text-gray-500">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}

export function StatsOverview({
  globalAttendanceRate,
  studentsPresent,
  studentsAbsent,
  totalStudents,
  weeklyTrend,
  levelMetrics = [],
}: StatsOverviewProps) {
  const attendancePercentage = `${globalAttendanceRate}%`;

  return (
    <div className="space-y-6">
      {/* Tarjetas principales */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Asistencia Global"
          value={attendancePercentage}
          icon={<Calendar className="h-5 w-5 text-blue-500" />}
          trend={weeklyTrend}
          color="blue"
        />

        <StatCard
          title="Estudiantes Presentes"
          value={studentsPresent}
          icon={<CheckCircle2 className="h-5 w-5 text-green-500" />}
          description={`de ${totalStudents} estudiantes`}
          color="green"
        />

        <StatCard
          title="Estudiantes Ausentes"
          value={studentsAbsent}
          icon={<XCircle className="h-5 w-5 text-red-500" />}
          description={`${((studentsAbsent / totalStudents) * 100).toFixed(1)}% del total`}
          color="red"
        />

        <StatCard
          title="Total de Estudiantes"
          value={totalStudents}
          icon={<Users className="h-5 w-5 text-amber-500" />}
          description="registrados en el sistema"
          color="amber"
        />
      </div>

      {/* Métricas por nivel */}
      {levelMetrics.length > 0 && (
        <Card className="border-blue-100">
          <CardHeader>
            <CardTitle className="text-base">Asistencia por Nivel</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {levelMetrics.map((metric) => (
                <div
                  key={metric.level}
                  className="flex items-center justify-between rounded-lg bg-gray-50 p-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-gray-900">
                      {metric.level}
                    </span>
                    <Badge variant="outline" className="text-gray-600">
                      {metric.students} estudiantes
                    </Badge>
                  </div>
                  <div
                    className={cn(
                      'text-lg font-bold',
                      metric.attendanceRate >= 90
                        ? 'text-green-600'
                        : metric.attendanceRate >= 80
                          ? 'text-amber-600'
                          : 'text-red-600'
                    )}
                  >
                    {metric.attendanceRate}%
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
