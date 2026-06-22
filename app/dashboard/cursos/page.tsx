"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import {
  BookOpen,
  Play,
  Clock,
  CheckCircle2,
  Lock,
  Star,
  Search,
  Filter,
  ChevronRight,
  FileText,
  Video,
  Download,
  Sparkles,
  Upload,
  Inbox,
  AlertCircle,
  Calendar,
  ListChecks,
} from "lucide-react"

const grades = [
  { id: "kinder", name: "Kinder", icon: "🌈", color: "from-pink-400 to-rose-500" },
  { id: "1", name: "1er Grado", icon: "🎨", color: "from-orange-400 to-amber-500" },
  { id: "2", name: "2do Grado", icon: "🚀", color: "from-yellow-400 to-orange-500" },
  { id: "3", name: "3er Grado", icon: "🌟", color: "from-green-400 to-emerald-500" },
  { id: "4", name: "4to Grado", icon: "🎯", color: "from-cyan-400 to-blue-500" },
  { id: "5", name: "5to Grado", icon: "💡", color: "from-blue-400 to-indigo-500" },
  { id: "6", name: "6to Grado", icon: "🏆", color: "from-purple-400 to-violet-500" },
]

const subjects = [
  {
    id: "matematicas",
    name: "Matematicas",
    icon: "📐",
    color: "from-blue-500 to-cyan-500",
    lessons: 24,
    completed: 18,
    description: "Numeros, operaciones, geometria y mas"
  },
  {
    id: "espanol",
    name: "Espanol",
    icon: "📚",
    color: "from-pink-500 to-rose-500",
    lessons: 28,
    completed: 22,
    description: "Lectura, escritura y comprension"
  },
  {
    id: "ciencias",
    name: "Ciencias Naturales",
    icon: "🔬",
    color: "from-green-500 to-emerald-500",
    lessons: 20,
    completed: 15,
    description: "Naturaleza, cuerpo humano y experimentos"
  },
  {
    id: "historia",
    name: "Historia",
    icon: "🏛️",
    color: "from-amber-500 to-orange-500",
    lessons: 16,
    completed: 10,
    description: "Mexico y el mundo a traves del tiempo"
  },
  {
    id: "geografia",
    name: "Geografia",
    icon: "🌍",
    color: "from-teal-500 to-cyan-500",
    lessons: 14,
    completed: 8,
    description: "Nuestro planeta y sus regiones"
  },
  {
    id: "formacion",
    name: "Formacion Civica",
    icon: "🤝",
    color: "from-purple-500 to-pink-500",
    lessons: 12,
    completed: 9,
    description: "Valores y ciudadania"
  },
]

const lessons = [
  {
    id: 1,
    title: "Introduccion a las fracciones",
    duration: "15 min",
    type: "video",
    completed: true,
    description: "Aprende que son las fracciones y como representarlas"
  },
  {
    id: 2,
    title: "Fracciones equivalentes",
    duration: "20 min",
    type: "video",
    completed: true,
    description: "Descubre como encontrar fracciones que representan lo mismo"
  },
  {
    id: 3,
    title: "Ejercicios practicos: Fracciones",
    duration: "30 min",
    type: "exercise",
    completed: true,
    description: "Practica lo aprendido con ejercicios interactivos"
  },
  {
    id: 4,
    title: "Suma de fracciones",
    duration: "25 min",
    type: "video",
    completed: false,
    current: true,
    description: "Aprende a sumar fracciones con el mismo denominador"
  },
  {
    id: 5,
    title: "Resta de fracciones",
    duration: "25 min",
    type: "video",
    completed: false,
    locked: true,
    description: "Aprende a restar fracciones paso a paso"
  },
  {
    id: 6,
    title: "Evaluacion: Fracciones basicas",
    duration: "45 min",
    type: "exam",
    completed: false,
    locked: true,
    description: "Demuestra lo que has aprendido"
  },
]

const resources = [
  { name: "Guia de estudio - Fracciones", type: "PDF", size: "2.4 MB" },
  { name: "Ejercicios adicionales", type: "PDF", size: "1.8 MB" },
  { name: "Material imprimible", type: "PDF", size: "3.2 MB" },
  { name: "Video complementario", type: "MP4", size: "45 MB" },
]

const subjectDeliverables = [
  {
    id: 1,
    title: "Ejercicios de fracciones - Unidad 4",
    source: "Mentoria del 12 Abr",
    dueDate: "20 Abr 2026",
    status: "pending" as const,
    urgent: true,
    requirements: ["Fotos claras de paginas 45-48", "Que se vea el nombre de Sofia"],
  },
  {
    id: 2,
    title: "Tablas de multiplicar del 6 al 9",
    source: "Leccion 2: Multiplicacion",
    dueDate: "8 Abr 2026",
    status: "approved" as const,
    urgent: false,
    requirements: ["Recitar o escribir tablas del 6 al 9"],
  },
]

export default function CursosPage() {
  const [selectedGrade] = useState("3")
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
            Cursos y Material de Estudio
          </h1>
          <p className="text-muted-foreground mt-1">
            Accede a todo el contenido educativo para Sofia - 3er Grado
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar lecciones..."
              className="pl-10 w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Grade Selector */}
      <Card className="border-0 shadow-lg bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <span className="text-sm font-medium text-emerald-700">Nivel actual: 3er Grado</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {grades.map((grade) => (
              <Button
                key={grade.id}
                variant={selectedGrade === grade.id ? "default" : "outline"}
                className={`shrink-0 ${
                  selectedGrade === grade.id
                    ? `bg-gradient-to-r ${grade.color} border-0 text-white hover:opacity-90`
                    : "hover:bg-muted"
                }`}
              >
                <span className="mr-2">{grade.icon}</span>
                {grade.name}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {!selectedSubject ? (
        <>
          {/* Progress Overview */}
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <BookOpen className="w-8 h-8 opacity-80" />
                  <Badge className="bg-white/20 text-white border-0">Este mes</Badge>
                </div>
                <p className="text-3xl font-bold">82</p>
                <p className="text-white/80">Lecciones completadas</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Clock className="w-8 h-8 opacity-80" />
                  <Badge className="bg-white/20 text-white border-0">Total</Badge>
                </div>
                <p className="text-3xl font-bold">24h 35m</p>
                <p className="text-white/80">Tiempo de estudio</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-purple-500 to-pink-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Star className="w-8 h-8 opacity-80" />
                  <Badge className="bg-white/20 text-white border-0">Promedio</Badge>
                </div>
                <p className="text-3xl font-bold">9.2</p>
                <p className="text-white/80">Calificacion general</p>
              </CardContent>
            </Card>
          </div>

          {/* Subjects Grid */}
          <div>
            <h2 className="text-xl font-bold mb-4">Materias</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {subjects.map((subject) => {
                const progress = Math.round((subject.completed / subject.lessons) * 100)
                return (
                  <Card
                    key={subject.id}
                    className="group cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                    onClick={() => setSelectedSubject(subject.id)}
                  >
                    <div className={`h-2 bg-gradient-to-r ${subject.color}`} />
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center text-2xl shadow-inner">
                          {subject.icon}
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {subject.completed}/{subject.lessons} lecciones
                        </Badge>
                      </div>
                      <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">
                        {subject.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">{subject.description}</p>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Progreso</span>
                          <span className="font-semibold">{progress}%</span>
                        </div>
                        <Progress value={progress} className="h-2" />
                      </div>
                      <Button className={`w-full mt-4 bg-gradient-to-r ${subject.color} border-0 text-white`}>
                        Continuar
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Continua donde te quedaste</CardTitle>
              <CardDescription>Lecciones en progreso</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex gap-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-100">
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-3xl shrink-0">
                    📐
                  </div>
                  <div className="flex-1">
                    <Badge className="bg-blue-100 text-blue-700 border-0 mb-2">Matematicas</Badge>
                    <h4 className="font-semibold mb-1">Suma de fracciones</h4>
                    <p className="text-sm text-muted-foreground mb-2">Leccion 4 de 24</p>
                    <div className="flex items-center gap-2">
                      <Progress value={45} className="h-1.5 flex-1" />
                      <span className="text-xs text-muted-foreground">45%</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4 p-4 bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl border border-pink-100">
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center text-3xl shrink-0">
                    📚
                  </div>
                  <div className="flex-1">
                    <Badge className="bg-pink-100 text-pink-700 border-0 mb-2">Espanol</Badge>
                    <h4 className="font-semibold mb-1">Comprension lectora</h4>
                    <p className="text-sm text-muted-foreground mb-2">Leccion 8 de 28</p>
                    <div className="flex items-center gap-2">
                      <Progress value={30} className="h-1.5 flex-1" />
                      <span className="text-xs text-muted-foreground">30%</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      ) : (
        <>
          {/* Subject Detail View */}
          <Button
            variant="ghost"
            onClick={() => setSelectedSubject(null)}
            className="mb-4"
          >
            <ChevronRight className="w-4 h-4 mr-1 rotate-180" />
            Volver a materias
          </Button>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Lessons List */}
            <div className="lg:col-span-2 space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-3xl">
                      📐
                    </div>
                    <div>
                      <CardTitle>Matematicas - 3er Grado</CardTitle>
                      <CardDescription>Unidad 3: Fracciones</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              <Tabs defaultValue="lessons" className="w-full">
                <TabsList className="w-full grid grid-cols-2 sm:grid-cols-4 h-auto">
                  <TabsTrigger value="lessons">Lecciones</TabsTrigger>
                  <TabsTrigger value="resources">Recursos</TabsTrigger>
                  <TabsTrigger value="progress">Progreso</TabsTrigger>
                  <TabsTrigger
                    value="entregas"
                    className="gap-1.5 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-600 data-[state=active]:text-white font-semibold"
                  >
                    <Inbox className="w-4 h-4" />
                    Entregas
                    <Badge className="bg-orange-500 hover:bg-orange-500 text-white text-[10px] px-1.5">1</Badge>
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="lessons" className="space-y-3 mt-4">
                  {lessons.map((lesson, index) => (
                    <Card
                      key={lesson.id}
                      className={`transition-all ${
                        lesson.current
                          ? "border-blue-300 bg-blue-50/50 shadow-lg"
                          : lesson.locked
                          ? "opacity-60"
                          : "hover:shadow-md cursor-pointer"
                      }`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                            lesson.completed
                              ? "bg-green-100"
                              : lesson.current
                              ? "bg-gradient-to-br from-blue-500 to-cyan-500"
                              : lesson.locked
                              ? "bg-gray-100"
                              : "bg-muted"
                          }`}>
                            {lesson.completed ? (
                              <CheckCircle2 className="w-6 h-6 text-green-600" />
                            ) : lesson.locked ? (
                              <Lock className="w-5 h-5 text-gray-400" />
                            ) : lesson.type === "video" ? (
                              <Play className={`w-5 h-5 ${lesson.current ? "text-white" : "text-muted-foreground"}`} />
                            ) : lesson.type === "exercise" ? (
                              <FileText className="w-5 h-5 text-muted-foreground" />
                            ) : (
                              <Star className="w-5 h-5 text-muted-foreground" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs text-muted-foreground">Leccion {index + 1}</span>
                              {lesson.current && (
                                <Badge className="bg-blue-500 text-white border-0 text-xs">En progreso</Badge>
                              )}
                              {lesson.type === "exam" && (
                                <Badge variant="outline" className="text-xs border-amber-300 text-amber-600">
                                  Evaluacion
                                </Badge>
                              )}
                            </div>
                            <h4 className="font-semibold truncate">{lesson.title}</h4>
                            <p className="text-sm text-muted-foreground truncate">{lesson.description}</p>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Clock className="w-4 h-4" />
                              {lesson.duration}
                            </div>
                            {!lesson.locked && (
                              <Button
                                size="sm"
                                className={
                                  lesson.current
                                    ? "bg-gradient-to-r from-blue-500 to-cyan-500 border-0 text-white"
                                    : lesson.completed
                                    ? "bg-green-100 text-green-700 hover:bg-green-200"
                                    : ""
                                }
                                variant={lesson.completed ? "ghost" : lesson.current ? "default" : "outline"}
                              >
                                {lesson.completed ? "Repasar" : lesson.current ? "Continuar" : "Iniciar"}
                              </Button>
                            )}
                          </div>
                        </div>
                        {lesson.current && (
                          <div className="mt-4 pt-4 border-t">
                            <div className="flex items-center justify-between text-sm mb-2">
                              <span className="text-muted-foreground">Progreso de la leccion</span>
                              <span className="font-medium">45%</span>
                            </div>
                            <Progress value={45} className="h-2" />
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="resources" className="mt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Material Descargable</CardTitle>
                      <CardDescription>Recursos adicionales para esta unidad</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {resources.map((resource, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-100 to-orange-100 flex items-center justify-center">
                              {resource.type === "PDF" ? (
                                <FileText className="w-5 h-5 text-red-500" />
                              ) : (
                                <Video className="w-5 h-5 text-blue-500" />
                              )}
                            </div>
                            <div>
                              <p className="font-medium text-sm">{resource.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {resource.type} - {resource.size}
                              </p>
                            </div>
                          </div>
                          <Button variant="ghost" size="sm">
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="progress" className="mt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Tu Progreso</CardTitle>
                      <CardDescription>Estadisticas de la unidad</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="p-4 bg-green-50 rounded-xl text-center">
                          <p className="text-3xl font-bold text-green-600">3/6</p>
                          <p className="text-sm text-green-700">Lecciones completadas</p>
                        </div>
                        <div className="p-4 bg-blue-50 rounded-xl text-center">
                          <p className="text-3xl font-bold text-blue-600">1h 5m</p>
                          <p className="text-sm text-blue-700">Tiempo estudiado</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progreso general</span>
                          <span className="font-semibold">50%</span>
                        </div>
                        <Progress value={50} className="h-3" />
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="entregas" className="mt-4 space-y-4">
                  {/* Highlighted intro */}
                  <Card className="border-0 overflow-hidden bg-gradient-to-br from-fuchsia-600 via-purple-600 to-indigo-600 text-white">
                    <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                          <Inbox className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">Entregas de esta materia</h3>
                          <p className="text-white/85 text-sm max-w-md">
                            Aqui esta lo que Sofia debe entregar de Matematicas. Sube su evidencia para validar
                            el avance. La mayoria se asigna en las mentorias.
                          </p>
                        </div>
                      </div>
                      <Link href="/dashboard/entregas">
                        <Button className="bg-white text-purple-600 hover:bg-white/90 font-semibold shrink-0">
                          Ver todas las entregas
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>

                  {subjectDeliverables.map((d) => (
                    <Card
                      key={d.id}
                      className={d.status === "pending" && d.urgent ? "border-orange-300" : ""}
                    >
                      <CardContent className="p-5">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                          <div className="flex items-start gap-4 flex-1 min-w-0">
                            <div
                              className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                                d.status === "approved"
                                  ? "bg-green-100"
                                  : "bg-gradient-to-br from-orange-400 to-pink-400"
                              }`}
                            >
                              {d.status === "approved" ? (
                                <CheckCircle2 className="w-6 h-6 text-green-600" />
                              ) : (
                                <Upload className="w-6 h-6 text-white" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-2 mb-1">
                                <Badge
                                  className={
                                    d.status === "approved"
                                      ? "bg-green-500 hover:bg-green-500 text-white"
                                      : "bg-orange-500 hover:bg-orange-500 text-white"
                                  }
                                >
                                  {d.status === "approved" ? "Aprobada" : "Por entregar"}
                                </Badge>
                                {d.status === "pending" && d.urgent && (
                                  <Badge className="bg-orange-500 hover:bg-orange-500 text-white gap-1">
                                    <AlertCircle className="w-3 h-3" />
                                    Urgente
                                  </Badge>
                                )}
                              </div>
                              <h4 className="font-semibold">{d.title}</h4>
                              <p className="text-xs text-muted-foreground mt-0.5">{d.source}</p>
                              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                                {d.requirements.map((req, i) => (
                                  <span key={i} className="flex items-center gap-1.5 text-xs text-foreground/70">
                                    <ListChecks className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                                    {req}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-row lg:flex-col items-center lg:items-end gap-3 shrink-0">
                            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                              <Calendar className="w-4 h-4" />
                              {d.dueDate}
                            </div>
                            {d.status === "pending" ? (
                              <Link href="/dashboard/entregas">
                                <Button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white">
                                  <Upload className="w-4 h-4 mr-1" />
                                  Subir entrega
                                </Button>
                              </Link>
                            ) : (
                              <Button variant="outline">Ver entrega</Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <Card className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white border-0">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                    <Play className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Continuar aprendiendo</h3>
                  <p className="text-white/80 text-sm mb-4">Suma de fracciones - 45% completado</p>
                  <Button className="w-full bg-white text-blue-600 hover:bg-white/90">
                    Reanudar leccion
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Logros de la unidad</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-xl">
                      🏅
                    </div>
                    <div>
                      <p className="font-medium text-sm">Primera leccion</p>
                      <p className="text-xs text-muted-foreground">Completada</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl">
                    <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-xl">
                      ⭐
                    </div>
                    <div>
                      <p className="font-medium text-sm">3 lecciones seguidas</p>
                      <p className="text-xs text-muted-foreground">Completada</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl opacity-50">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-xl">
                      🎯
                    </div>
                    <div>
                      <p className="font-medium text-sm">Unidad completa</p>
                      <p className="text-xs text-muted-foreground">En progreso</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
