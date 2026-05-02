'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  TrendingUp,
  TrendingDown,
  Users,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface LevelData {
  level: string;
  attendanceRate: number;
  totalStudents: number;
  presentStudents: number;
  absentStudents: number;
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
}

interface LevelSummaryProps {
  data: LevelData[];
}

function getAttendanceStatus(
  rate: number
): { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' } {
  if (rate >= 95) return { label: 'Excelente', variant: 'default' };
  if (rate >= 85) return { label: 'Bueno', variant: 'secondary' };
  if (rate >= 75) return { label: 'Regular', variant: 'outline' };
  return { label: 'Bajo', variant: 'destructive' };
}


export function LevelSummary({ data }: LevelSummaryProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {data.map((level) => {
          const status = getAttendanceStatus(level.attendanceRate);

          return (
            <Card key={level.level} className="flex flex-col border-gray-100">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    {level.level}
                  </CardTitle>
                  <Badge variant={status.variant} className="text-xs">
                    {status.label}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col gap-4">
                {/* Porcentaje y progreso */}
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-bold text-gray-900">
                      {level.attendanceRate}%
                    </span>
                    {level.trend && (
                      <span
                        className={cn(
                          'flex items-center gap-1 text-xs font-medium',
                          level.trend.direction === 'up'
                            ? 'text-green-600'
                            : 'text-red-600'
                        )}
                      >
                        {level.trend.direction === 'up' ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        {Math.abs(level.trend.value)}%
                      </span>
                    )}
                  </div>
                  <Progress value={level.attendanceRate} className="h-2" />
                </div>

                {/* Estudiantes y detalles */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="h-4 w-4" />
                    <span>{level.totalStudents} estudiantes</span>
                  </div>

                  <div className="flex gap-3 text-xs">
                    <div className="flex items-center gap-1">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      <span className="font-medium text-green-700">
                        {level.presentStudents}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <XCircle className="h-4 w-4 text-red-500" />
                      <span className="font-medium text-red-700">
                        {level.absentStudents}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
