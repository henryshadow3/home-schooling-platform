"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  GraduationCap,
  TrendingUp,
  TrendingDown,
  Minus,
  BookOpen,
  Star,
  Award,
  Calendar,
  ChevronRight,
  Download,
  BarChart3,
  Target,
} from "lucide-react"

const subjects = [
  { 
    id: "matematicas", 
    name: "Matematicas", 
    average: 9.2, 
    trend: "up",
    color: "from-blue-400 to-cyan-400",
    grades: [
      { evaluation: "Examen Unidad 3", grade: 9.5, date: "15 Abr", weight: 30 },
      { evaluation: "Tareas Abril", grade: 9.0, date: "10 Abr", weight: 20 },
      { evaluation: "Proyecto Fracciones", grade: 9.2, date: "5 Abr", weight: 25 },
      { evaluation: "Participacion", grade: 9.0, date: "1 Abr", weight: 25 },
    ]
  },
  { 
    id: "espanol", 
    name: "Espanol", 
    average: 8.8, 
    trend: "up",
    color: "from-pink-400 to-rose-400",
    grades: [
      { evaluation: "Comprension Lectora", grade: 9.0, date: "14 Abr", weight: 30 },
      { evaluation: "Redaccion", grade: 8.5, date: "10 Abr", weight: 30 },
      { evaluation: "Ortografia", grade: 8.8, date: "5 Abr", weight: 20 },
      { evaluation: "Expresion Oral", grade: 9.0, date: "1 Abr", weight: 20 },
    ]
  },
  { 
    id: "ciencias", 
    name: "Ciencias Naturales", 
    average: 9.5, 
    trend: "same",
    color: "from-green-400 to-emerald-400",
    grades: [
      { evaluation: "Proyecto Ecosistemas", grade: 10, date: "12 Abr", weight: 40 },
      { evaluation: "Examen Unidad 3", grade: 9.2, date: "8 Abr", weight: 30 },
      { evaluation: "Participacion", grade: 9.0, date: "1 Abr", weight: 30 },
    ]
  },
  { 
    id: "historia", 
    name: "Historia", 
    average: 8.5, 
    trend: "down",
    color: "from-purple-400 to-violet-400",
    grades: [
      { evaluation: "Linea del Tiempo", grade: 8.5, date: "10 Abr", weight: 35 },
      { evaluation: "Examen Revolucion", grade: 8.2, date: "5 Abr", weight: 35 },
      { evaluation: "Tareas", grade: 9.0, date: "1 Abr", weight: 30 },
    ]
  },
  { 
    id: "arte", 
    name: "Arte y Creatividad", 
    average: 9.8, 
    trend: "up",
    color: "from-orange-400 to-amber-400",
    grades: [
      { evaluation: "Portafolio Abril", grade: 10, date: "15 Abr", weight: 40 },
      { evaluation: "Manualidad Primavera", grade: 9.5, date: "10 Abr", weight: 30 },
      { evaluation: "Dibujo Libre", grade: 10, date: "5 Abr", weight: 30 },
    ]
  },
]

const monthlyProgress = [
  { month: "Enero", average: 8.5 },
  { month: "Febrero", average: 8.7 },
  { month: "Marzo", average: 8.9 },
  { month: "Abril", average: 9.1 },
]

const achievements = [
  { title: "Excelencia Academica", description: "Promedio superior a 9.0", icon: Star, color: "text-yellow-500" },
  { title: "Cientifico Estrella", description: "Proyecto destacado en Ciencias", icon: Award, color: "text-green-500" },
  { title: "Artista Brillante", description: "Maximo puntaje en Arte", icon: Target, color: "text-pink-500" },
]

export default function CalificacionesPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("abril")
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)

  const generalAverage = (subjects.reduce((acc, s) => acc + s.average, 0) / subjects.length).toFixed(1)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold gradient-text mb-2">Calificaciones</h1>
          <p className="text-muted-foreground">
            Seguimiento academico de Sofia Martinez - 3° Primaria
          </p>
        </div>
        <div className="flex gap-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Periodo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="abril">Abril 2026</SelectItem>
              <SelectItem value="marzo">Marzo 2026</SelectItem>
              <SelectItem value="febrero">Febrero 2026</SelectItem>
              <SelectItem value="enero">Enero 2026</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Descargar Boleta
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-pink-500 to-purple-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm font-medium">Promedio General</p>
                <p className="text-4xl font-bold">{generalAverage}</p>
              </div>
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
                <GraduationCap className="w-7 h-7" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm">+0.2 vs mes anterior</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-400 to-emerald-500 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm font-medium">Mejor Materia</p>
                <p className="text-2xl font-bold">Arte</p>
              </div>
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
                <Star className="w-7 h-7" />
              </div>
            </div>
            <div className="mt-4">
              <span className="text-3xl font-bold">9.8</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-400 to-cyan-500 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm font-medium">Evaluaciones</p>
                <p className="text-4xl font-bold">18</p>
              </div>
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
                <BookOpen className="w-7 h-7" />
              </div>
            </div>
            <div className="mt-4">
              <span className="text-sm">Completadas este mes</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-400 to-pink-500 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm font-medium">Logros</p>
                <p className="text-4xl font-bold">3</p>
              </div>
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
                <Award className="w-7 h-7" />
              </div>
            </div>
            <div className="mt-4">
              <span className="text-sm">Obtenidos este periodo</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-500" />
            Logros Recientes
          </CardTitle>
          <CardDescription>Reconocimientos obtenidos por Sofia</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            {achievements.map((achievement, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200"
              >
                <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center">
                  <achievement.icon className={`w-6 h-6 ${achievement.color}`} />
                </div>
                <div>
                  <p className="font-semibold">{achievement.title}</p>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="materias" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="materias">Por Materia</TabsTrigger>
          <TabsTrigger value="progreso">Progreso Mensual</TabsTrigger>
          <TabsTrigger value="detalle">Detalle de Evaluaciones</TabsTrigger>
        </TabsList>

        {/* Por Materia Tab */}
        <TabsContent value="materias" className="space-y-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {subjects.map((subject) => (
              <Card 
                key={subject.id}
                className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                onClick={() => setSelectedSubject(subject.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${subject.color} flex items-center justify-center shadow-lg`}>
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex items-center gap-1">
                      {subject.trend === "up" && <TrendingUp className="w-4 h-4 text-green-500" />}
                      {subject.trend === "down" && <TrendingDown className="w-4 h-4 text-red-500" />}
                      {subject.trend === "same" && <Minus className="w-4 h-4 text-gray-400" />}
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{subject.name}</h3>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Promedio</p>
                      <p className={`text-3xl font-bold ${
                        subject.average >= 9 ? "text-green-600" : 
                        subject.average >= 8 ? "text-blue-600" : "text-orange-600"
                      }`}>
                        {subject.average}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm">
                      Ver detalle
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                  <div className="mt-4">
                    <Progress 
                      value={subject.average * 10} 
                      className="h-2"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Progreso Mensual Tab */}
        <TabsContent value="progreso">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-purple-500" />
                Evolucion del Promedio General
              </CardTitle>
              <CardDescription>Progreso academico durante el ciclo escolar</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {monthlyProgress.map((month, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-24 text-sm font-medium text-muted-foreground">
                      {month.month}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-4">
                        <div className="flex-1 h-8 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full transition-all duration-500 flex items-center justify-end pr-3"
                            style={{ width: `${month.average * 10}%` }}
                          >
                            <span className="text-white text-sm font-bold">{month.average}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    {index > 0 && (
                      <div className="w-16 text-right">
                        {month.average > monthlyProgress[index - 1].average ? (
                          <span className="text-green-600 text-sm font-medium flex items-center justify-end gap-1">
                            <TrendingUp className="w-4 h-4" />
                            +{(month.average - monthlyProgress[index - 1].average).toFixed(1)}
                          </span>
                        ) : (
                          <span className="text-red-600 text-sm font-medium flex items-center justify-end gap-1">
                            <TrendingDown className="w-4 h-4" />
                            {(month.average - monthlyProgress[index - 1].average).toFixed(1)}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-8 grid md:grid-cols-5 gap-4">
                {subjects.map((subject) => (
                  <div key={subject.id} className="text-center">
                    <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${subject.color} flex items-center justify-center text-white text-xl font-bold shadow-lg`}>
                      {subject.average}
                    </div>
                    <p className="mt-2 text-sm font-medium">{subject.name}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Detalle Tab */}
        <TabsContent value="detalle" className="space-y-6">
          {subjects.map((subject) => (
            <Card key={subject.id}>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${subject.color} flex items-center justify-center shadow-lg`}>
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{subject.name}</CardTitle>
                      <CardDescription>Promedio: {subject.average}</CardDescription>
                    </div>
                  </div>
                  <Badge className={
                    subject.average >= 9 ? "bg-green-500 hover:bg-green-500" : 
                    subject.average >= 8 ? "bg-blue-500 hover:bg-blue-500" : "bg-orange-500 hover:bg-orange-500"
                  }>
                    {subject.average >= 9 ? "Excelente" : subject.average >= 8 ? "Bueno" : "Regular"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Evaluacion</th>
                        <th className="text-center py-3 px-2 text-sm font-medium text-muted-foreground">Fecha</th>
                        <th className="text-center py-3 px-2 text-sm font-medium text-muted-foreground">Peso</th>
                        <th className="text-center py-3 px-2 text-sm font-medium text-muted-foreground">Calificacion</th>
                      </tr>
                    </thead>
                    <tbody>
                      {subject.grades.map((grade, index) => (
                        <tr key={index} className="border-b last:border-0">
                          <td className="py-3 px-2">
                            <p className="font-medium">{grade.evaluation}</p>
                          </td>
                          <td className="text-center py-3 px-2">
                            <span className="text-sm text-muted-foreground">{grade.date}</span>
                          </td>
                          <td className="text-center py-3 px-2">
                            <Badge variant="secondary">{grade.weight}%</Badge>
                          </td>
                          <td className="text-center py-3 px-2">
                            <span className={`text-xl font-bold ${
                              grade.grade >= 9 ? "text-green-600" : 
                              grade.grade >= 8 ? "text-blue-600" : "text-orange-600"
                            }`}>
                              {grade.grade}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
