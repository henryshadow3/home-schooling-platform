"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  MessageSquare,
  Send,
  Heart,
  Star,
  BookOpen,
  ThumbsUp,
  AlertCircle,
  CheckCircle2,
  Clock,
  Filter,
} from "lucide-react"

const comments = [
  {
    id: 1,
    teacher: "Mtra. Ana Garcia",
    subject: "Matematicas",
    avatar: "AG",
    date: "15 Abr 2026",
    type: "positive",
    comment: "Excelente trabajo en fracciones. Sofia muestra gran dominio del tema y ayuda a sus companeros a entender los conceptos. Su actitud hacia el aprendizaje es admirable.",
    topic: "Fracciones - Unidad 4",
    liked: true
  },
  {
    id: 2,
    teacher: "Mtro. Carlos Lopez",
    subject: "Espanol",
    avatar: "CL",
    date: "14 Abr 2026",
    type: "suggestion",
    comment: "Muy buena comprension lectora. Sugerir mas practica en redaccion creativa para desarrollar aun mas su expresion escrita. Los cuentos cortos pueden ser una excelente herramienta.",
    topic: "Comprension Lectora",
    liked: false
  },
  {
    id: 3,
    teacher: "Mtra. Laura Mendez",
    subject: "Ciencias",
    avatar: "LM",
    date: "12 Abr 2026",
    type: "positive",
    comment: "El proyecto de ecosistemas fue excepcional. Sofia demostro creatividad y profundo entendimiento del tema. Su presentacion fue clara y bien estructurada.",
    topic: "Proyecto Ecosistemas",
    liked: true
  },
  {
    id: 4,
    teacher: "Mtro. Roberto Sanchez",
    subject: "Historia",
    avatar: "RS",
    date: "10 Abr 2026",
    type: "attention",
    comment: "Sofia necesita reforzar las fechas historicas y la secuencia de eventos de la Revolucion Mexicana. Recomiendo usar lineas del tiempo interactivas y juegos de memoria.",
    topic: "Revolucion Mexicana",
    liked: false
  },
  {
    id: 5,
    teacher: "Mtra. Patricia Flores",
    subject: "Arte",
    avatar: "PF",
    date: "8 Abr 2026",
    type: "positive",
    comment: "Increible creatividad en sus dibujos! Sofia tiene un talento natural para las artes visuales. Sus colores y composiciones son muy expresivas para su edad.",
    topic: "Dibujo Libre",
    liked: true
  },
  {
    id: 6,
    teacher: "Mtra. Ana Garcia",
    subject: "Matematicas",
    avatar: "AG",
    date: "5 Abr 2026",
    type: "positive",
    comment: "Dominio completo de las tablas de multiplicar. Sofia puede resolver problemas de multiplicacion con rapidez y precision. Lista para temas mas avanzados.",
    topic: "Tablas de Multiplicar",
    liked: false
  },
]

const teachers = [
  { id: "AG", name: "Mtra. Ana Garcia", subject: "Matematicas", color: "from-blue-400 to-cyan-400" },
  { id: "CL", name: "Mtro. Carlos Lopez", subject: "Espanol", color: "from-pink-400 to-rose-400" },
  { id: "LM", name: "Mtra. Laura Mendez", subject: "Ciencias", color: "from-green-400 to-emerald-400" },
  { id: "RS", name: "Mtro. Roberto Sanchez", subject: "Historia", color: "from-purple-400 to-violet-400" },
  { id: "PF", name: "Mtra. Patricia Flores", subject: "Arte", color: "from-orange-400 to-amber-400" },
]

export default function ComentariosPage() {
  const [selectedFilter, setSelectedFilter] = useState("all")
  const [selectedTeacher, setSelectedTeacher] = useState("all")
  const [message, setMessage] = useState("")
  const [likedComments, setLikedComments] = useState<number[]>(
    comments.filter(c => c.liked).map(c => c.id)
  )

  const toggleLike = (id: number) => {
    setLikedComments(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const filteredComments = comments.filter(comment => {
    if (selectedFilter !== "all" && comment.type !== selectedFilter) return false
    if (selectedTeacher !== "all" && comment.avatar !== selectedTeacher) return false
    return true
  })

  const positiveCount = comments.filter(c => c.type === "positive").length
  const suggestionCount = comments.filter(c => c.type === "suggestion").length
  const attentionCount = comments.filter(c => c.type === "attention").length

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold gradient-text mb-2">Comentarios de Maestros</h1>
        <p className="text-muted-foreground">
          Retroalimentacion y observaciones sobre el progreso de Sofia
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-700 font-medium">Comentarios Positivos</p>
                <p className="text-3xl font-bold text-green-600">{positiveCount}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <ThumbsUp className="w-6 h-6 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-700 font-medium">Sugerencias</p>
                <p className="text-3xl font-bold text-blue-600">{suggestionCount}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <Star className="w-6 h-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-700 font-medium">Areas de Atencion</p>
                <p className="text-3xl font-bold text-orange-600">{attentionCount}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-orange-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="comments" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="comments">Comentarios</TabsTrigger>
          <TabsTrigger value="teachers">Maestros</TabsTrigger>
          <TabsTrigger value="contact">Contactar</TabsTrigger>
        </TabsList>

        {/* Comments Tab */}
        <TabsContent value="comments" className="space-y-6">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={selectedFilter} onValueChange={setSelectedFilter}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Filtrar por tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los comentarios</SelectItem>
                <SelectItem value="positive">Positivos</SelectItem>
                <SelectItem value="suggestion">Sugerencias</SelectItem>
                <SelectItem value="attention">Areas de atencion</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedTeacher} onValueChange={setSelectedTeacher}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Filtrar por maestro" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los maestros</SelectItem>
                {teachers.map((teacher) => (
                  <SelectItem key={teacher.id} value={teacher.id}>
                    {teacher.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Comments List */}
          <div className="space-y-4">
            {filteredComments.map((comment) => (
              <Card key={comment.id} className={`${
                comment.type === "positive" ? "border-l-4 border-l-green-500" :
                comment.type === "suggestion" ? "border-l-4 border-l-blue-500" :
                "border-l-4 border-l-orange-500"
              }`}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-12 w-12 border-2 border-primary/20 shrink-0">
                      <AvatarFallback className="bg-gradient-to-br from-pink-400 to-purple-400 text-white font-semibold">
                        {comment.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <p className="font-semibold">{comment.teacher}</p>
                        <Badge variant="secondary">{comment.subject}</Badge>
                        <Badge className={
                          comment.type === "positive" ? "bg-green-500 hover:bg-green-500" :
                          comment.type === "suggestion" ? "bg-blue-500 hover:bg-blue-500" :
                          "bg-orange-500 hover:bg-orange-500"
                        }>
                          {comment.type === "positive" && <CheckCircle2 className="w-3 h-3 mr-1" />}
                          {comment.type === "suggestion" && <Star className="w-3 h-3 mr-1" />}
                          {comment.type === "attention" && <AlertCircle className="w-3 h-3 mr-1" />}
                          {comment.type === "positive" ? "Positivo" :
                           comment.type === "suggestion" ? "Sugerencia" : "Atencion"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">
                        <BookOpen className="w-3 h-3 inline mr-1" />
                        {comment.topic}
                      </p>
                      <p className="text-foreground leading-relaxed mb-4">
                        {comment.comment}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {comment.date}
                        </span>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          className={likedComments.includes(comment.id) ? "text-pink-500" : ""}
                          onClick={() => toggleLike(comment.id)}
                        >
                          <Heart className={`w-4 h-4 mr-1 ${likedComments.includes(comment.id) ? "fill-pink-500" : ""}`} />
                          {likedComments.includes(comment.id) ? "Guardado" : "Guardar"}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Teachers Tab */}
        <TabsContent value="teachers">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {teachers.map((teacher) => {
              const teacherComments = comments.filter(c => c.avatar === teacher.id)
              return (
                <Card key={teacher.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <Avatar className="h-14 w-14 border-2 border-primary/20">
                        <AvatarFallback className={`bg-gradient-to-br ${teacher.color} text-white font-semibold`}>
                          {teacher.id}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold">{teacher.name}</h3>
                        <p className="text-sm text-muted-foreground">{teacher.subject}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <span className="text-sm text-muted-foreground">Comentarios</span>
                      <Badge variant="secondary">{teacherComments.length}</Badge>
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Enviar Mensaje
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        {/* Contact Tab */}
        <TabsContent value="contact">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-purple-500" />
                Enviar Mensaje a un Maestro
              </CardTitle>
              <CardDescription>
                Comunicate directamente con los maestros de Sofia
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="text-sm font-medium mb-2 block">Selecciona un maestro</label>
                <Select>
                  <SelectTrigger className="w-full md:w-[300px]">
                    <SelectValue placeholder="Seleccionar maestro" />
                  </SelectTrigger>
                  <SelectContent>
                    {teachers.map((teacher) => (
                      <SelectItem key={teacher.id} value={teacher.id}>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className={`bg-gradient-to-br ${teacher.color} text-white text-xs`}>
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
                <label className="text-sm font-medium mb-2 block">Asunto</label>
                <Select>
                  <SelectTrigger className="w-full md:w-[300px]">
                    <SelectValue placeholder="Seleccionar asunto" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="question">Pregunta sobre el progreso</SelectItem>
                    <SelectItem value="meeting">Solicitar reunion</SelectItem>
                    <SelectItem value="feedback">Comentario o sugerencia</SelectItem>
                    <SelectItem value="concern">Preocupacion</SelectItem>
                    <SelectItem value="other">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Mensaje</label>
                <Textarea 
                  placeholder="Escribe tu mensaje aqui..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={6}
                />
              </div>

              <div className="flex justify-end">
                <Button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white">
                  <Send className="w-4 h-4 mr-2" />
                  Enviar Mensaje
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
