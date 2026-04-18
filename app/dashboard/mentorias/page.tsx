"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import {
  Video,
  Calendar as CalendarIcon,
  Clock,
  Users,
  Play,
  BookOpen,
  Star,
  CheckCircle2,
  Plus,
  ExternalLink,
  User,
} from "lucide-react"

const upcomingSessions = [
  {
    id: 1,
    title: "Mentoria de Matematicas",
    teacher: "Mtra. Ana Garcia",
    avatar: "AG",
    date: "Martes 20 Abril",
    time: "10:00 AM",
    duration: "45 min",
    type: "individual",
    subject: "Matematicas",
    topic: "Resolucion de problemas con fracciones",
    status: "confirmed",
    color: "from-blue-400 to-cyan-400"
  },
  {
    id: 2,
    title: "Resolucion de Dudas",
    teacher: "Mtro. Carlos Lopez",
    avatar: "CL",
    date: "Jueves 22 Abril",
    time: "3:00 PM",
    duration: "30 min",
    type: "group",
    subject: "Espanol",
    topic: "Redaccion creativa",
    status: "confirmed",
    color: "from-pink-400 to-rose-400"
  },
  {
    id: 3,
    title: "Taller de Ciencias",
    teacher: "Mtra. Laura Mendez",
    avatar: "LM",
    date: "Viernes 23 Abril",
    time: "11:00 AM",
    duration: "60 min",
    type: "group",
    subject: "Ciencias",
    topic: "Experimentos con plantas",
    status: "pending",
    color: "from-green-400 to-emerald-400"
  },
]

const pastSessions = [
  {
    id: 1,
    title: "Introduccion a fracciones",
    teacher: "Mtra. Ana Garcia",
    avatar: "AG",
    date: "10 Abril 2026",
    duration: "45 min",
    subject: "Matematicas",
    attended: true,
    recording: true
  },
  {
    id: 2,
    title: "Lectura comprensiva",
    teacher: "Mtro. Carlos Lopez",
    avatar: "CL",
    date: "5 Abril 2026",
    duration: "30 min",
    subject: "Espanol",
    attended: true,
    recording: true
  },
  {
    id: 3,
    title: "Ecosistemas mexicanos",
    teacher: "Mtra. Laura Mendez",
    avatar: "LM",
    date: "1 Abril 2026",
    duration: "60 min",
    subject: "Ciencias",
    attended: true,
    recording: false
  },
]

const availableSlots = [
  { time: "9:00 AM", available: true },
  { time: "10:00 AM", available: false },
  { time: "11:00 AM", available: true },
  { time: "12:00 PM", available: true },
  { time: "3:00 PM", available: true },
  { time: "4:00 PM", available: false },
  { time: "5:00 PM", available: true },
]

const teachers = [
  { id: "AG", name: "Mtra. Ana Garcia", subject: "Matematicas", available: true },
  { id: "CL", name: "Mtro. Carlos Lopez", subject: "Espanol", available: true },
  { id: "LM", name: "Mtra. Laura Mendez", subject: "Ciencias", available: false },
  { id: "RS", name: "Mtro. Roberto Sanchez", subject: "Historia", available: true },
  { id: "PF", name: "Mtra. Patricia Flores", subject: "Arte", available: true },
]

export default function MentoriasPage() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [selectedTeacher, setSelectedTeacher] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold gradient-text mb-2">Mentorias</h1>
          <p className="text-muted-foreground">
            Sesiones en vivo con maestros certificados
          </p>
        </div>
        <Dialog open={bookingDialogOpen} onOpenChange={setBookingDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Agendar Mentoria
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Agendar Nueva Mentoria</DialogTitle>
              <DialogDescription>
                Selecciona el maestro, fecha y horario para tu sesion
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid md:grid-cols-2 gap-6 mt-4">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Maestro</label>
                  <Select value={selectedTeacher} onValueChange={setSelectedTeacher}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar maestro" />
                    </SelectTrigger>
                    <SelectContent>
                      {teachers.filter(t => t.available).map((teacher) => (
                        <SelectItem key={teacher.id} value={teacher.id}>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarFallback className="bg-gradient-to-br from-pink-400 to-purple-400 text-white text-xs">
                                {teacher.id}
                              </AvatarFallback>
                            </Avatar>
                            {teacher.name} - {teacher.subject}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Tipo de Sesion</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="individual">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          Individual (45 min)
                        </div>
                      </SelectItem>
                      <SelectItem value="group">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          Grupal (30 min)
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Horarios Disponibles</label>
                  <div className="grid grid-cols-2 gap-2">
                    {availableSlots.map((slot) => (
                      <Button
                        key={slot.time}
                        variant={selectedTime === slot.time ? "default" : "outline"}
                        className={`${!slot.available ? "opacity-50 cursor-not-allowed" : ""} ${
                          selectedTime === slot.time ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white" : ""
                        }`}
                        disabled={!slot.available}
                        onClick={() => setSelectedTime(slot.time)}
                      >
                        {slot.time}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Fecha</label>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-md border"
                />
              </div>
            </div>

            <DialogFooter className="mt-6">
              <Button variant="outline" onClick={() => setBookingDialogOpen(false)}>
                Cancelar
              </Button>
              <Button 
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white"
                disabled={!selectedTeacher || !selectedTime || !date}
              >
                Confirmar Mentoria
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-700 font-medium">Proximas Sesiones</p>
                <p className="text-3xl font-bold text-purple-600">{upcomingSessions.length}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                <CalendarIcon className="w-6 h-6 text-purple-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-700 font-medium">Sesiones Completadas</p>
                <p className="text-3xl font-bold text-green-600">{pastSessions.length}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-700 font-medium">Horas de Mentoria</p>
                <p className="text-3xl font-bold text-blue-600">5.5</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <Clock className="w-6 h-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-700 font-medium">Grabaciones</p>
                <p className="text-3xl font-bold text-orange-600">2</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                <Play className="w-6 h-6 text-orange-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="upcoming">Proximas</TabsTrigger>
          <TabsTrigger value="past">Historial</TabsTrigger>
          <TabsTrigger value="recordings">Grabaciones</TabsTrigger>
        </TabsList>

        {/* Upcoming Sessions Tab */}
        <TabsContent value="upcoming" className="space-y-4">
          {upcomingSessions.map((session) => (
            <Card key={session.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="flex flex-col lg:flex-row">
                  {/* Color Bar */}
                  <div className={`w-full lg:w-2 h-2 lg:h-auto bg-gradient-to-r lg:bg-gradient-to-b ${session.color}`} />
                  
                  <div className="flex-1 p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-14 w-14 border-2 border-primary/20 shrink-0">
                          <AvatarFallback className={`bg-gradient-to-br ${session.color} text-white font-semibold`}>
                            {session.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h3 className="font-semibold text-lg">{session.title}</h3>
                            <Badge className={
                              session.type === "individual" 
                                ? "bg-purple-500 hover:bg-purple-500" 
                                : "bg-blue-500 hover:bg-blue-500"
                            }>
                              {session.type === "individual" ? (
                                <><User className="w-3 h-3 mr-1" /> Individual</>
                              ) : (
                                <><Users className="w-3 h-3 mr-1" /> Grupal</>
                              )}
                            </Badge>
                            <Badge variant="secondary">{session.subject}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{session.teacher}</p>
                          <p className="text-sm">
                            <BookOpen className="w-3 h-3 inline mr-1" />
                            {session.topic}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col lg:items-end gap-3">
                        <div className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1">
                            <CalendarIcon className="w-4 h-4 text-muted-foreground" />
                            {session.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            {session.time}
                          </span>
                          <Badge variant="outline">{session.duration}</Badge>
                        </div>
                        <div className="flex gap-2">
                          {session.status === "confirmed" && (
                            <Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white">
                              <Video className="w-4 h-4 mr-2" />
                              Unirse a la Sesion
                            </Button>
                          )}
                          {session.status === "pending" && (
                            <Badge className="bg-yellow-500 hover:bg-yellow-500">
                              <Clock className="w-3 h-3 mr-1" />
                              Pendiente de Confirmacion
                            </Badge>
                          )}
                          <Button variant="outline">Cancelar</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {upcomingSessions.length === 0 && (
            <Card className="p-12 text-center">
              <CalendarIcon className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="font-semibold text-lg mb-2">No hay mentorias programadas</h3>
              <p className="text-muted-foreground mb-4">Agenda una sesion con nuestros maestros</p>
              <Button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Agendar Mentoria
              </Button>
            </Card>
          )}
        </TabsContent>

        {/* Past Sessions Tab */}
        <TabsContent value="past" className="space-y-4">
          {pastSessions.map((session) => (
            <Card key={session.id}>
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12 border-2 border-primary/20">
                      <AvatarFallback className="bg-gradient-to-br from-pink-400 to-purple-400 text-white font-semibold">
                        {session.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{session.title}</h3>
                        <Badge variant="secondary">{session.subject}</Badge>
                        {session.attended && (
                          <Badge className="bg-green-500 hover:bg-green-500">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            Asistio
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{session.teacher}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-sm text-muted-foreground">
                      <span>{session.date}</span>
                      <span className="mx-2">|</span>
                      <span>{session.duration}</span>
                    </div>
                    {session.recording && (
                      <Button variant="outline" size="sm">
                        <Play className="w-4 h-4 mr-1" />
                        Ver Grabacion
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Recordings Tab */}
        <TabsContent value="recordings">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pastSessions.filter(s => s.recording).map((session) => (
              <Card key={session.id} className="group cursor-pointer hover:shadow-lg transition-all duration-300">
                <CardContent className="p-0">
                  <div className="aspect-video bg-gradient-to-br from-purple-100 to-pink-100 relative rounded-t-lg overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-white/90 shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-8 h-8 text-purple-600 ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2">
                      <Badge className="bg-black/70">{session.duration}</Badge>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold mb-1">{session.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{session.teacher}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">{session.subject}</Badge>
                      <span className="text-xs text-muted-foreground">{session.date}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Available Teachers */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            Nuestros Mentores
          </CardTitle>
          <CardDescription>Maestros certificados disponibles para mentorias</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {teachers.map((teacher) => (
              <div key={teacher.id} className="text-center p-4 bg-muted/30 rounded-xl">
                <Avatar className="h-16 w-16 mx-auto mb-3 border-2 border-primary/20">
                  <AvatarFallback className="bg-gradient-to-br from-pink-400 to-purple-400 text-white font-semibold">
                    {teacher.id}
                  </AvatarFallback>
                </Avatar>
                <h4 className="font-semibold text-sm">{teacher.name}</h4>
                <p className="text-xs text-muted-foreground mb-2">{teacher.subject}</p>
                <Badge className={teacher.available ? "bg-green-500 hover:bg-green-500" : "bg-gray-400 hover:bg-gray-400"}>
                  {teacher.available ? "Disponible" : "Ocupado"}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
