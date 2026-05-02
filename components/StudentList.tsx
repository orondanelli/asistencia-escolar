'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle2, XCircle, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Student {
  id: string;
  name: string;
  level: string;
  grade: string;
  status: 'present' | 'absent' | 'pending';
}

interface StudentListProps {
  students: Student[];
  onStatusChange?: (studentId: string, status: 'present' | 'absent') => void;
  title?: string;
  showGrade?: boolean;
}

const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();
};

const getStatusColor = (status: 'present' | 'absent' | 'pending'): string => {
  switch (status) {
    case 'present':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'absent':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'pending':
      return 'bg-amber-100 text-amber-800 border-amber-200';
  }
};

const getStatusLabel = (status: 'present' | 'absent' | 'pending'): string => {
  switch (status) {
    case 'present':
      return 'Presente';
    case 'absent':
      return 'Ausente';
    case 'pending':
      return 'Pendiente';
  }
};

const getStatusIcon = (status: 'present' | 'absent' | 'pending') => {
  switch (status) {
    case 'present':
      return <CheckCircle2 className="h-4 w-4 text-green-600" />;
    case 'absent':
      return <XCircle className="h-4 w-4 text-red-600" />;
    case 'pending':
      return <Clock className="h-4 w-4 text-amber-600" />;
  }
};

export function StudentList({
  students,
  onStatusChange,
  title = 'Lista de Estudiantes',
  showGrade = true,
}: StudentListProps) {
  const [localStatus, setLocalStatus] = useState<Record<string, 'present' | 'absent' | 'pending'>>(
    students.reduce(
      (acc, student) => {
        acc[student.id] = student.status;
        return acc;
      },
      {} as Record<string, 'present' | 'absent' | 'pending'>
    )
  );

  const handleStatusToggle = (studentId: string, newStatus: 'present' | 'absent') => {
    setLocalStatus((prev) => ({
      ...prev,
      [studentId]: newStatus,
    }));
    onStatusChange?.(studentId, newStatus);
  };

  const presentCount = Object.values(localStatus).filter((s) => s === 'present').length;
  const absentCount = Object.values(localStatus).filter((s) => s === 'absent').length;
  const pendingCount = Object.values(localStatus).filter((s) => s === 'pending').length;

  return (
    <Card className="border-blue-100">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{title}</CardTitle>
          <div className="flex gap-3">
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <CheckCircle2 className="mr-1 h-3 w-3" />
              {presentCount}
            </Badge>
            <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
              <XCircle className="mr-1 h-3 w-3" />
              {absentCount}
            </Badge>
            <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
              <Clock className="mr-1 h-3 w-3" />
              {pendingCount}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {students.map((student) => {
            const currentStatus = localStatus[student.id];
            return (
              <div
                key={student.id}
                className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <Avatar className="h-10 w-10 border-2 border-blue-100 flex-shrink-0">
                    <AvatarFallback className="bg-blue-100 text-blue-700 font-semibold">
                      {getInitials(student.name)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{student.name}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-600 mt-1 flex-wrap">
                      <span>{student.level}</span>
                      {showGrade && (
                        <>
                          <span>•</span>
                          <span>{student.grade}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  <Badge
                    variant="outline"
                    className={cn('text-xs border', getStatusColor(currentStatus))}
                  >
                    <span className="mr-1">{getStatusIcon(currentStatus)}</span>
                    {getStatusLabel(currentStatus)}
                  </Badge>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant={currentStatus === 'present' ? 'default' : 'outline'}
                      className={cn(
                        'h-8 px-3 text-xs font-medium',
                        currentStatus === 'present'
                          ? 'bg-green-600 hover:bg-green-700 text-white'
                          : 'text-green-700 border-green-200 hover:bg-green-50'
                      )}
                      onClick={() => handleStatusToggle(student.id, 'present')}
                    >
                      <CheckCircle2 className="mr-1 h-3 w-3" />
                      P
                    </Button>
                    <Button
                      size="sm"
                      variant={currentStatus === 'absent' ? 'default' : 'outline'}
                      className={cn(
                        'h-8 px-3 text-xs font-medium',
                        currentStatus === 'absent'
                          ? 'bg-red-600 hover:bg-red-700 text-white'
                          : 'text-red-700 border-red-200 hover:bg-red-50'
                      )}
                      onClick={() => handleStatusToggle(student.id, 'absent')}
                    >
                      <XCircle className="mr-1 h-3 w-3" />
                      A
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {students.length === 0 && (
          <div className="py-8 text-center text-gray-500">
            <p className="text-sm">No hay estudiantes registrados</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
