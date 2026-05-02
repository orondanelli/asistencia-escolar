"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface AttendanceData {
  date: string;
  asistencia: number;
}

interface LevelData {
  level: string;
  data: AttendanceData[];
}

const attendanceData: LevelData[] = [
  {
    level: "Primaria (1-3)",
    data: [
      { date: "2 Abr", asistencia: 92 },
      { date: "3 Abr", asistencia: 93 },
      { date: "4 Abr", asistencia: 91 },
      { date: "7 Abr", asistencia: 94 },
      { date: "8 Abr", asistencia: 95 },
      { date: "9 Abr", asistencia: 93 },
      { date: "10 Abr", asistencia: 96 },
      { date: "11 Abr", asistencia: 94 },
      { date: "14 Abr", asistencia: 95 },
      { date: "15 Abr", asistencia: 97 },
      { date: "16 Abr", asistencia: 94 },
      { date: "17 Abr", asistencia: 95 },
      { date: "18 Abr", asistencia: 96 },
    ],
  },
  {
    level: "Primaria (4-6)",
    data: [
      { date: "2 Abr", asistencia: 88 },
      { date: "3 Abr", asistencia: 89 },
      { date: "4 Abr", asistencia: 87 },
      { date: "7 Abr", asistencia: 91 },
      { date: "8 Abr", asistencia: 90 },
      { date: "9 Abr", asistencia: 89 },
      { date: "10 Abr", asistencia: 92 },
      { date: "11 Abr", asistencia: 91 },
      { date: "14 Abr", asistencia: 93 },
      { date: "15 Abr", asistencia: 92 },
      { date: "16 Abr", asistencia: 90 },
      { date: "17 Abr", asistencia: 91 },
      { date: "18 Abr", asistencia: 93 },
    ],
  },
  {
    level: "Secundaria (7-9)",
    data: [
      { date: "2 Abr", asistencia: 82 },
      { date: "3 Abr", asistencia: 80 },
      { date: "4 Abr", asistencia: 81 },
      { date: "7 Abr", asistencia: 84 },
      { date: "8 Abr", asistencia: 85 },
      { date: "9 Abr", asistencia: 83 },
      { date: "10 Abr", asistencia: 86 },
      { date: "11 Abr", asistencia: 84 },
      { date: "14 Abr", asistencia: 87 },
      { date: "15 Abr", asistencia: 85 },
      { date: "16 Abr", asistencia: 83 },
      { date: "17 Abr", asistencia: 86 },
      { date: "18 Abr", asistencia: 84 },
    ],
  },
  {
    level: "Secundaria (10-12)",
    data: [
      { date: "2 Abr", asistencia: 78 },
      { date: "3 Abr", asistencia: 76 },
      { date: "4 Abr", asistencia: 77 },
      { date: "7 Abr", asistencia: 80 },
      { date: "8 Abr", asistencia: 81 },
      { date: "9 Abr", asistencia: 79 },
      { date: "10 Abr", asistencia: 82 },
      { date: "11 Abr", asistencia: 80 },
      { date: "14 Abr", asistencia: 83 },
      { date: "15 Abr", asistencia: 81 },
      { date: "16 Abr", asistencia: 79 },
      { date: "17 Abr", asistencia: 82 },
      { date: "18 Abr", asistencia: 80 },
    ],
  },
];

interface AttendanceChartProps {
  defaultLevel?: string;
}

export function AttendanceChart({ defaultLevel = "Primaria (1-3)" }: AttendanceChartProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Evolución de Asistencia por Nivel</CardTitle>
        <CardDescription>Porcentaje de asistencia diaria del 2 al 18 de abril</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue={defaultLevel} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            {attendanceData.map((level) => (
              <TabsTrigger key={level.level} value={level.level} className="text-xs sm:text-sm">
                {level.level.split(" ")[0]}
              </TabsTrigger>
            ))}
          </TabsList>

          {attendanceData.map((level) => (
            <TabsContent key={level.level} value={level.level} className="mt-6">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={level.data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis domain={[70, 100]} label={{ value: "% Asistencia", angle: -90, position: "insideLeft" }} />
                  <Tooltip
                    formatter={(value) => `${value}%`}
                    contentStyle={{ borderRadius: "0.5rem", border: "1px solid #e5e7eb" }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="asistencia"
                    stroke="#2563eb"
                    strokeWidth={2}
                    dot={{ fill: "#2563eb", r: 4 }}
                    activeDot={{ r: 6 }}
                    name={`${level.level}`}
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-4 flex justify-between text-sm text-muted-foreground">
                <span>
                  Promedio:{" "}
                  <span className="font-semibold text-foreground">
                    {Math.round(level.data.reduce((sum, d) => sum + d.asistencia, 0) / level.data.length)}%
                  </span>
                </span>
                <span>
                  Máximo:{" "}
                  <span className="font-semibold text-foreground">
                    {Math.max(...level.data.map((d) => d.asistencia))}%
                  </span>
                </span>
                <span>
                  Mínimo:{" "}
                  <span className="font-semibold text-foreground">
                    {Math.min(...level.data.map((d) => d.asistencia))}%
                  </span>
                </span>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}
