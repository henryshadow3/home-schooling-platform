"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Upload,
  GraduationCap,
  MessageSquare,
  Video,
  BookOpen,
  Calendar,
  TrendingUp,
  Clock,
  Star,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  Package,
} from "lucide-react"

const quickActions = [
  {
    title: "Subir Evidencia",
    description: "Sube fotos del trabajo de tu hijo",
    icon: Upload,
    href: "/dashboard/evidencia",
    color: "from-orange-400 to-pink-500",
    urgent: true
  },
  {
    title: "Ver Calificaciones",
    description: "Revisa el progreso academico",
    icon: GraduationCap,
    href: "/dashboard/calificaciones",
    color: "from-blue-400 to-cyan-500",
    urgent: false
  },
  {
    title: "Agendar Mentoria",
    description: "Reserva una sesion en vivo",
    icon: Video,
    href: "/dashboard/mentorias",
    color: "from-purple-400 to-pink-500",
    urgent: false
  },
  {
    title: "Ver Cursos",
    description: "Accede al material de estudio",
    icon: BookOpen,
    href: "/dashboard/cursos",
    color: "from-green-400 to-emerald-500",
    urgent: false
  },
]

const recentGrades = [
  { subject: "Matematicas", grade: 9.5, date: "15 Abr", trend: "up" },
  { subject: "Espanol", grade: 8.8, date: "14 Abr", trend: "up" },
  { subject: "Ciencias", grade: 9.2, date: "12 Abr", trend: "same" },
  { subject: "Historia", grade: 8.5, date: "10 Abr", trend: "down" },
]

const pendingTasks = [
  { task: "Subir evidencia de Matematicas - Abril", dueDate: "20 Abr", urgent: true },
  { task: "Completar evaluacion de Espanol", dueDate: "22 Abr", urgent: false },
  { task: "Subir proyecto de Ciencias", dueDate: "25 Abr", urgent: false },
]

const recentComments = [
  {
    teacher: "Mtra. Ana Garcia",
    subject: "Matematicas",
    comment: "Excelente trabajo en fracciones. Sofia muestra gran dominio del tema.",
    date: "Hace 2 dias",
    avatar: "AG"
  },
  {
    teacher: "Mtro. Carlos Lopez",
    subject: "Espanol",
    comment: "Muy buena comprension lectora. Sugerir mas practica en redaccion.",
    date: "Hace 3 dias",
    avatar: "CL"
  },
]

const upcomingMentoring = [
  { title: "Mentoria de Matematicas", teacher: "Mtra. Ana Garcia", date: "Martes 20", time: "10:00 AM" },
  { title: "Resolucion de dudas", teacher: "Mtro. Carlos Lopez", date: "Jueves 22", time: "3:00 PM" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-2xl p-6 lg:p-8 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIyIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L3N2Zz4=')] opacity-50" />
        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold mb-2">
                Hola, Sofia esta aprendiendo increible!
              </h1>
              <p className="text-white/90 max-w-xl">
                Has completado el 75% de las actividades de este mes. 
                Recuerda subir la evidencia pendiente antes del 20 de Abril.
              </p>
            </div>
            <div className="flex gap-3">
              <Link href="/dashboard/evidencia">
                <Button className="bg-white text-purple-600 hover:bg-white/90 font-semibold">
                  <Upload className="w-4 h-4 mr-2" />
                  Subir Evidencia
                </Button>
              </Link>
            </div>
          </div>
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-medium">Progreso del mes</span>
              <span className="text-sm font-bold">75%</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3">
              <div className="bg-white rounded-full h-3 transition-all duration-500" style={{ width: "75%" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Video Section */}
      <Card className="overflow-hidden border-0 shadow-xl bg-gradient-to-br from-white via-purple-50/30 to-pink-50/30">
        <CardContent className="p-0">
          <div className="grid lg:grid-cols-5 gap-0">
            {/* Main Video Player */}
            <div className="lg:col-span-3 relative">
              <div className="aspect-video bg-gradient-to-br from-purple-900 via-pink-800 to-orange-700 relative overflow-hidden group cursor-pointer">
                {/* Video Thumbnail/Placeholder */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L3N2Zz4=')] opacity-30" />
                
                {/* Animated Background Elements */}
                <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-400/20 rounded-full blur-xl animate-pulse" />
                <div className="absolute bottom-10 right-10 w-32 h-32 bg-pink-400/20 rounded-full blur-xl animate-pulse delay-700" />
                <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-cyan-400/20 rounded-full blur-xl animate-pulse delay-300" />
                
                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-6">
                  {/* Play Button */}
                  <div className="relative mb-4">
                    <div className="absolute inset-0 bg-white/20 rounded-full blur-xl scale-150 group-hover:scale-175 transition-transform" />
                    <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-white/90 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all duration-300 relative">
                      <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-purple-600 border-b-[12px] border-b-transparent ml-2" />
                    </div>
                  </div>
                  
                  {/* Video Title */}
                  <h3 className="text-xl lg:text-2xl font-bold mb-2 drop-shadow-lg">
                    Bienvenidos a Brilliant Home Schooling
                  </h3>
                  <p className="text-white/80 text-sm lg:text-base max-w-md drop-shadow">
                    Conoce nuestra plataforma y todo lo que tenemos preparado para ti y tu familia
                  </p>
                  
                  {/* Duration Badge */}
                  <div className="mt-4 px-3 py-1 bg-black/30 rounded-full text-sm backdrop-blur-sm">
                    5:32 min
                  </div>
                </div>
                
                {/* Now Playing Indicator */}
                <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full text-white text-xs font-semibold shadow-lg">
                  <span className="flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                  </span>
                  Video de Bienvenida
                </div>
              </div>
            </div>
            
            {/* Video Playlist */}
            <div className="lg:col-span-2 bg-gradient-to-b from-gray-50 to-white p-4 lg:p-5">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-gray-800 flex items-center gap-2">
                  <Video className="w-4 h-4 text-purple-500" />
                  Videos Importantes
                </h4>
                <Badge className="bg-gradient-to-r from-pink-500 to-purple-500 text-white border-0 text-xs">
                  3 nuevos
                </Badge>
              </div>
              
              <div className="space-y-3 max-h-[240px] overflow-y-auto pr-1 custom-scrollbar">
                {/* Video Item - Active */}
                <div className="flex gap-3 p-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl border-2 border-purple-300 cursor-pointer">
                  <div className="w-24 h-14 rounded-lg bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center shrink-0 relative overflow-hidden">
                    <div className="w-6 h-6 rounded-full bg-white/90 flex items-center justify-center">
                      <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[6px] border-l-purple-600 border-b-[4px] border-b-transparent ml-0.5" />
                    </div>
                    <div className="absolute bottom-1 right-1 text-[10px] bg-black/60 px-1 rounded text-white">5:32</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-purple-800 truncate">Bienvenida a la Plataforma</p>
                    <p className="text-xs text-purple-600 truncate">Conoce todas las funciones</p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                      <span className="text-[10px] text-green-600 font-medium">Reproduciendo</span>
                    </div>
                  </div>
                </div>
                
                {/* Video Item */}
                <div className="flex gap-3 p-2 hover:bg-gray-100 rounded-xl cursor-pointer transition-colors group">
                  <div className="w-24 h-14 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shrink-0 relative overflow-hidden group-hover:scale-105 transition-transform">
                    <div className="w-5 h-5 rounded-full bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-0 h-0 border-t-[3px] border-t-transparent border-l-[5px] border-l-orange-600 border-b-[3px] border-b-transparent ml-0.5" />
                    </div>
                    <div className="absolute bottom-1 right-1 text-[10px] bg-black/60 px-1 rounded text-white">3:45</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">Como subir evidencia correctamente</p>
                    <p className="text-xs text-muted-foreground truncate">Tutorial paso a paso</p>
                    <Badge variant="outline" className="text-[10px] px-1.5 py-0 mt-1 border-orange-300 text-orange-600">Nuevo</Badge>
                  </div>
                </div>
                
                {/* Video Item */}
                <div className="flex gap-3 p-2 hover:bg-gray-100 rounded-xl cursor-pointer transition-colors group">
                  <div className="w-24 h-14 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shrink-0 relative overflow-hidden group-hover:scale-105 transition-transform">
                    <div className="w-5 h-5 rounded-full bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-0 h-0 border-t-[3px] border-t-transparent border-l-[5px] border-l-blue-600 border-b-[3px] border-b-transparent ml-0.5" />
                    </div>
                    <div className="absolute bottom-1 right-1 text-[10px] bg-black/60 px-1 rounded text-white">4:20</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">Novedades Abril 2026</p>
                    <p className="text-xs text-muted-foreground truncate">Nuevas funciones y mejoras</p>
                    <Badge variant="outline" className="text-[10px] px-1.5 py-0 mt-1 border-blue-300 text-blue-600">Nuevo</Badge>
                  </div>
                </div>
                
                {/* Video Item */}
                <div className="flex gap-3 p-2 hover:bg-gray-100 rounded-xl cursor-pointer transition-colors group">
                  <div className="w-24 h-14 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shrink-0 relative overflow-hidden group-hover:scale-105 transition-transform">
                    <div className="w-5 h-5 rounded-full bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-0 h-0 border-t-[3px] border-t-transparent border-l-[5px] border-l-green-600 border-b-[3px] border-b-transparent ml-0.5" />
                    </div>
                    <div className="absolute bottom-1 right-1 text-[10px] bg-black/60 px-1 rounded text-white">6:15</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">Preparacion para examenes</p>
                    <p className="text-xs text-muted-foreground truncate">Consejos para padres</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alert Banner */}
      <Card className="border-orange-200 bg-orange-50">
        <CardContent className="p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
            <AlertCircle className="w-5 h-5 text-orange-600" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-orange-800">Evidencia pendiente</p>
            <p className="text-sm text-orange-700">
              Tienes 1 evidencia pendiente de subir para este mes. Fecha limite: 20 de Abril.
            </p>
          </div>
          <Link href="/dashboard/evidencia">
            <Button variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-100 shrink-0">
              Subir ahora
            </Button>
          </Link>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-bold mb-4">Acciones Rapidas</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <Link key={index} href={action.href}>
              <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border-border/50 relative overflow-hidden">
                {action.urgent && (
                  <div className="absolute top-2 right-2">
                    <span className="flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
                    </span>
                  </div>
                )}
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                    <action.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">{action.title}</h3>
                  <p className="text-sm text-muted-foreground">{action.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Grades */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-blue-500" />
                Calificaciones Recientes
              </CardTitle>
              <CardDescription>Ultimas evaluaciones de Sofia</CardDescription>
            </div>
            <Link href="/dashboard/calificaciones">
              <Button variant="ghost" size="sm">
                Ver todas
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentGrades.map((grade, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">{grade.subject}</p>
                      <p className="text-xs text-muted-foreground">{grade.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-2xl font-bold ${
                      grade.grade >= 9 ? "text-green-600" : grade.grade >= 8 ? "text-blue-600" : "text-orange-600"
                    }`}>
                      {grade.grade}
                    </span>
                    {grade.trend === "up" && <TrendingUp className="w-4 h-4 text-green-500" />}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-orange-500" />
              Pendientes
            </CardTitle>
            <CardDescription>Tareas por completar</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingTasks.map((task, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded-xl">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    task.urgent ? "bg-orange-100" : "bg-muted"
                  }`}>
                    {task.urgent ? (
                      <AlertCircle className="w-4 h-4 text-orange-500" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{task.task}</p>
                    <p className="text-xs text-muted-foreground">Vence: {task.dueDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Comments */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-purple-500" />
                Comentarios de Maestros
              </CardTitle>
              <CardDescription>Retroalimentacion reciente</CardDescription>
            </div>
            <Link href="/dashboard/comentarios">
              <Button variant="ghost" size="sm">
                Ver todos
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentComments.map((comment, index) => (
                <div key={index} className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                  <div className="flex items-start gap-3">
                    <Avatar className="h-10 w-10 border-2 border-purple-200">
                      <AvatarFallback className="bg-gradient-to-br from-purple-400 to-pink-400 text-white text-sm">
                        {comment.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-sm">{comment.teacher}</p>
                        <Badge variant="secondary" className="text-xs">{comment.subject}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{comment.comment}</p>
                      <p className="text-xs text-muted-foreground">{comment.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Mentoring */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Video className="w-5 h-5 text-green-500" />
              Proximas Mentorias
            </CardTitle>
            <CardDescription>Sesiones agendadas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingMentoring.map((session, index) => (
                <div key={index} className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-semibold text-green-700">{session.date} - {session.time}</span>
                  </div>
                  <p className="font-medium text-sm">{session.title}</p>
                  <p className="text-xs text-muted-foreground">{session.teacher}</p>
                </div>
              ))}
              <Link href="/dashboard/mentorias">
                <Button variant="outline" className="w-full mt-2 border-green-200 text-green-700 hover:bg-green-50">
                  Agendar Mentoria
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            Progreso Mensual - Abril 2026
          </CardTitle>
          <CardDescription>Avance general de Sofia en todas las materias</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { subject: "Matematicas", progress: 85, color: "bg-blue-500" },
              { subject: "Espanol", progress: 78, color: "bg-pink-500" },
              { subject: "Ciencias", progress: 92, color: "bg-green-500" },
              { subject: "Historia", progress: 70, color: "bg-purple-500" },
            ].map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">{item.subject}</span>
                  <span className="text-sm font-bold">{item.progress}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3">
                  <div 
                    className={`${item.color} rounded-full h-3 transition-all duration-500`} 
                    style={{ width: `${item.progress}%` }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
