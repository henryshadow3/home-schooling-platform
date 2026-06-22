"use client"

import { useState, useCallback, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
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
  Upload,
  ImageIcon,
  Video,
  FileText,
  CheckCircle2,
  Clock,
  AlertCircle,
  X,
  Plus,
  Send,
  Info,
  Calendar,
  GraduationCap,
  ListChecks,
  Inbox,
  RotateCcw,
  ChevronRight,
  Sparkles,
  CircleDot,
} from "lucide-react"

interface UploadedFile {
  id: string
  name: string
  type: "image" | "video" | "document"
  size: string
  preview?: string
}

type DeliverableStatus = "pending" | "reviewing" | "approved" | "changes"

interface Deliverable {
  id: number
  course: string
  courseIcon: string
  courseColor: string
  title: string
  description: string
  source: string
  sourceType: "mentoria" | "leccion" | "material"
  sourceDetail: string
  dueDate: string
  daysLeft: number
  urgent: boolean
  status: DeliverableStatus
  format: string
  requirements: string[]
  feedback?: string
  submittedDate?: string
}

const courses = [
  { id: "todos", name: "Todas", icon: "📋", color: "from-purple-500 to-pink-500" },
  { id: "matematicas", name: "Matematicas", icon: "📐", color: "from-blue-500 to-cyan-500" },
  { id: "espanol", name: "Espanol", icon: "📚", color: "from-pink-500 to-rose-500" },
  { id: "ciencias", name: "Ciencias", icon: "🔬", color: "from-green-500 to-emerald-500" },
  { id: "arte", name: "Arte", icon: "🎨", color: "from-orange-500 to-amber-500" },
]

const deliverables: Deliverable[] = [
  {
    id: 1,
    course: "Matematicas",
    courseIcon: "📐",
    courseColor: "from-blue-500 to-cyan-500",
    title: "Ejercicios de fracciones - Unidad 4",
    description: "Sube fotos de los ejercicios resueltos del cuadernillo, paginas 45 a 48.",
    source: "Mentoria",
    sourceType: "mentoria",
    sourceDetail: "Asignado en mentoria del 12 Abr con Profe Laura",
    dueDate: "20 Abr 2026",
    daysLeft: 2,
    urgent: true,
    status: "pending",
    format: "Fotos (JPG/PNG)",
    requirements: [
      "Fotos claras de cada ejercicio resuelto",
      "Minimo 4 paginas (45 a 48)",
      "Que se vea el nombre de Sofia en la hoja",
    ],
  },
  {
    id: 2,
    course: "Ciencias",
    courseIcon: "🔬",
    courseColor: "from-green-500 to-emerald-500",
    title: "Proyecto de ecosistemas mexicanos",
    description: "Graba un video corto o sube fotos del proyecto sobre un ecosistema de Mexico.",
    source: "Leccion",
    sourceType: "leccion",
    sourceDetail: "Leccion 6: Ecosistemas - Ciencias Naturales",
    dueDate: "25 Abr 2026",
    daysLeft: 7,
    urgent: false,
    status: "pending",
    format: "Video o Fotos",
    requirements: [
      "Video de maximo 3 minutos o 5 fotos",
      "Mostrar el proyecto completo y terminado",
      "Sofia debe explicar que ecosistema eligio",
    ],
  },
  {
    id: 3,
    course: "Arte",
    courseIcon: "🎨",
    courseColor: "from-orange-500 to-amber-500",
    title: "Manualidad de primavera",
    description: "Sube fotos del proceso y el resultado final de la manualidad con tema primavera.",
    source: "Material fisico",
    sourceType: "material",
    sourceDetail: "Incluido en el paquete fisico de Abril",
    dueDate: "30 Abr 2026",
    daysLeft: 12,
    urgent: false,
    status: "changes",
    format: "Fotos (JPG/PNG)",
    feedback: "Las fotos estaban algo borrosas. Por favor vuelve a subirlas con mejor luz.",
    requirements: [
      "Mostrar proceso paso a paso",
      "Foto del resultado final",
      "Incluir los materiales que se usaron",
    ],
  },
  {
    id: 4,
    course: "Espanol",
    courseIcon: "📚",
    courseColor: "from-pink-500 to-rose-500",
    title: "Lectura comprensiva - Abril",
    description: "Audio o video de Sofia leyendo el cuento asignado y respondiendo 3 preguntas.",
    source: "Mentoria",
    sourceType: "mentoria",
    sourceDetail: "Asignado en mentoria del 10 Abr con Profe Carlos",
    dueDate: "22 Abr 2026",
    daysLeft: 4,
    urgent: false,
    status: "reviewing",
    submittedDate: "16 Abr 2026",
    format: "Video o Audio",
    requirements: [
      "Lectura en voz alta del cuento completo",
      "Responder las 3 preguntas de comprension",
    ],
  },
  {
    id: 5,
    course: "Matematicas",
    courseIcon: "📐",
    courseColor: "from-blue-500 to-cyan-500",
    title: "Tablas de multiplicar del 6 al 9",
    description: "Video de Sofia recitando las tablas o fotos de la practica escrita.",
    source: "Leccion",
    sourceType: "leccion",
    sourceDetail: "Leccion 2: Multiplicacion - Matematicas",
    dueDate: "8 Abr 2026",
    daysLeft: -10,
    urgent: false,
    status: "approved",
    submittedDate: "6 Abr 2026",
    feedback: "Excelente! Dominio completo de las tablas. Sigue asi.",
    format: "Video o Fotos",
    requirements: ["Recitar o escribir tablas del 6 al 9"],
  },
  {
    id: 6,
    course: "Espanol",
    courseIcon: "📚",
    courseColor: "from-pink-500 to-rose-500",
    title: "Caligrafia - Cuadernillo Marzo",
    description: "Fotos de las planas de caligrafia completadas.",
    source: "Material fisico",
    sourceType: "material",
    sourceDetail: "Incluido en el paquete fisico de Marzo",
    dueDate: "28 Mar 2026",
    daysLeft: -21,
    urgent: false,
    status: "approved",
    submittedDate: "26 Mar 2026",
    feedback: "Muy buena letra, mejoro mucho respecto al mes pasado.",
    format: "Fotos (JPG/PNG)",
    requirements: ["Fotos de las planas completas"],
  },
]

const statusConfig: Record<
  DeliverableStatus,
  { label: string; badge: string; icon: typeof Clock; accent: string }
> = {
  pending: {
    label: "Por entregar",
    badge: "bg-orange-500 text-white",
    icon: Clock,
    accent: "text-orange-600",
  },
  reviewing: {
    label: "En revision",
    badge: "bg-yellow-500 text-white",
    icon: RotateCcw,
    accent: "text-yellow-600",
  },
  approved: {
    label: "Aprobada",
    badge: "bg-green-500 text-white",
    icon: CheckCircle2,
    accent: "text-green-600",
  },
  changes: {
    label: "Requiere cambios",
    badge: "bg-red-500 text-white",
    icon: AlertCircle,
    accent: "text-red-600",
  },
}

const sourceConfig: Record<Deliverable["sourceType"], { label: string; className: string; icon: typeof Video }> = {
  mentoria: { label: "Mentoria", className: "border-purple-300 text-purple-600 bg-purple-50", icon: Video },
  leccion: { label: "Leccion", className: "border-blue-300 text-blue-600 bg-blue-50", icon: GraduationCap },
  material: { label: "Material fisico", className: "border-amber-300 text-amber-600 bg-amber-50", icon: Inbox },
}

export default function EntregasPage() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [description, setDescription] = useState("")
  const [dragActive, setDragActive] = useState(false)
  const [activeDeliverable, setActiveDeliverable] = useState<Deliverable | null>(null)
  const [courseFilter, setCourseFilter] = useState("todos")

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleFiles = (files: File[]) => {
    const newFiles: UploadedFile[] = files.map((file, index) => ({
      id: `file-${Date.now()}-${index}`,
      name: file.name,
      type: file.type.startsWith("image/") ? "image" : file.type.startsWith("video/") ? "video" : "document",
      size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
      preview: file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined,
    }))
    setUploadedFiles((prev) => [...prev, ...newFiles])
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    const files = Array.from(e.dataTransfer.files)
    handleFiles(files)
  }, [])

  const removeFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id))
  }

  const closeUpload = () => {
    setActiveDeliverable(null)
    setUploadedFiles([])
    setDescription("")
  }

  const filtered = useMemo(
    () =>
      courseFilter === "todos"
        ? deliverables
        : deliverables.filter((d) => d.course.toLowerCase() === courseFilter),
    [courseFilter],
  )

  const pending = filtered.filter((d) => d.status === "pending" || d.status === "changes")
  const reviewing = filtered.filter((d) => d.status === "reviewing")
  const approved = filtered.filter((d) => d.status === "approved")

  const totalPending = deliverables.filter((d) => d.status === "pending" || d.status === "changes").length
  const totalReviewing = deliverables.filter((d) => d.status === "reviewing").length
  const totalApproved = deliverables.filter((d) => d.status === "approved").length
  const completionRate = Math.round((totalApproved / deliverables.length) * 100)

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-fuchsia-600 via-purple-600 to-indigo-600 p-6 lg:p-8 text-white shadow-xl shadow-purple-500/20">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-400/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 left-1/3 w-40 h-40 bg-cyan-400/20 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <Inbox className="w-5 h-5" />
            </div>
            <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">Centro de Entregas</Badge>
          </div>
          <h1 className="text-2xl lg:text-4xl font-bold mb-2 text-balance">Entregas de Sofia</h1>
          <p className="text-white/85 max-w-2xl text-pretty">
            Aqui tienes todo lo que tu hija debe entregar, perfectamente organizado por materia. Cada entrega
            indica que se necesita, de donde viene (mentoria, leccion o material fisico) y su fecha limite.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
              <p className="text-3xl font-bold">{totalPending}</p>
              <p className="text-white/80 text-sm">Por entregar</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
              <p className="text-3xl font-bold">{totalReviewing}</p>
              <p className="text-white/80 text-sm">En revision</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
              <p className="text-3xl font-bold">{totalApproved}</p>
              <p className="text-white/80 text-sm">Aprobadas</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
              <p className="text-3xl font-bold">{completionRate}%</p>
              <p className="text-white/80 text-sm">Cumplimiento</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mentoria Notice */}
      <Card className="border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50">
        <CardContent className="p-4 flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center shrink-0">
            <Video className="w-5 h-5 text-purple-600" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-purple-800">La mayoria de tus entregas vienen de las mentorias</p>
            <p className="text-sm text-purple-700">
              Durante cada sesion en vivo, el profesor asigna las actividades que Sofia debe realizar. Aqui
              apareceran automaticamente para que tengas claro que entregar y cuando. La evidencia es obligatoria
              para validar el avance y emitir el certificado oficial.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Course Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {courses.map((course) => (
          <Button
            key={course.id}
            variant={courseFilter === course.id ? "default" : "outline"}
            onClick={() => setCourseFilter(course.id)}
            className={`shrink-0 ${
              courseFilter === course.id
                ? `bg-gradient-to-r ${course.color} border-0 text-white hover:opacity-90`
                : "hover:bg-muted"
            }`}
          >
            <span className="mr-2">{course.icon}</span>
            {course.name}
          </Button>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="pending" className="w-full">
        <TabsList className="w-full grid grid-cols-3 h-auto">
          <TabsTrigger value="pending" className="flex-col sm:flex-row gap-1 sm:gap-2 py-2.5">
            <ListChecks className="w-4 h-4" />
            Por entregar
            {pending.length > 0 && (
              <Badge className="bg-orange-500 hover:bg-orange-500 text-white text-xs">{pending.length}</Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="reviewing" className="flex-col sm:flex-row gap-1 sm:gap-2 py-2.5">
            <RotateCcw className="w-4 h-4" />
            En revision
            {reviewing.length > 0 && (
              <Badge className="bg-yellow-500 hover:bg-yellow-500 text-white text-xs">{reviewing.length}</Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="approved" className="flex-col sm:flex-row gap-1 sm:gap-2 py-2.5">
            <CheckCircle2 className="w-4 h-4" />
            Aprobadas
            {approved.length > 0 && (
              <Badge className="bg-green-500 hover:bg-green-500 text-white text-xs">{approved.length}</Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4 mt-6">
          {pending.length === 0 ? (
            <EmptyState message="No tienes entregas pendientes en esta materia. Buen trabajo!" />
          ) : (
            pending.map((d) => (
              <DeliverableCard key={d.id} deliverable={d} onUpload={() => setActiveDeliverable(d)} />
            ))
          )}
        </TabsContent>

        <TabsContent value="reviewing" className="space-y-4 mt-6">
          {reviewing.length === 0 ? (
            <EmptyState message="No hay entregas en revision por ahora." />
          ) : (
            reviewing.map((d) => (
              <DeliverableCard key={d.id} deliverable={d} onUpload={() => setActiveDeliverable(d)} />
            ))
          )}
        </TabsContent>

        <TabsContent value="approved" className="space-y-4 mt-6">
          {approved.length === 0 ? (
            <EmptyState message="Aun no hay entregas aprobadas en esta materia." />
          ) : (
            approved.map((d) => (
              <DeliverableCard key={d.id} deliverable={d} onUpload={() => setActiveDeliverable(d)} />
            ))
          )}
        </TabsContent>
      </Tabs>

      {/* Upload Dialog */}
      <Dialog open={!!activeDeliverable} onOpenChange={(open) => !open && closeUpload()}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {activeDeliverable && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="secondary">{activeDeliverable.course}</Badge>
                  <Badge variant="outline" className={sourceConfig[activeDeliverable.sourceType].className}>
                    {activeDeliverable.source}
                  </Badge>
                </div>
                <DialogTitle>{activeDeliverable.title}</DialogTitle>
                <DialogDescription>{activeDeliverable.description}</DialogDescription>
              </DialogHeader>

              <div className="space-y-4 mt-2">
                {/* Requirements reminder */}
                <div className="rounded-xl border border-purple-100 bg-purple-50/60 p-4">
                  <p className="font-semibold text-sm text-purple-800 mb-2 flex items-center gap-2">
                    <ListChecks className="w-4 h-4" />
                    Que debes entregar
                  </p>
                  <ul className="space-y-1.5">
                    {activeDeliverable.requirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-purple-900">
                        <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                        {req}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-purple-600 mt-3 flex items-center gap-1">
                    <Info className="w-3 h-3" /> Formato sugerido: {activeDeliverable.format}
                  </p>
                </div>

                {/* Drop Zone */}
                <div
                  className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                    dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
                    <Upload className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Arrastra tus archivos aqui</h3>
                  <p className="text-sm text-muted-foreground mb-4">o haz clic para seleccionar</p>
                  <input
                    type="file"
                    multiple
                    accept="image/*,video/*,.pdf"
                    className="hidden"
                    id="deliverable-upload"
                    onChange={(e) => e.target.files && handleFiles(Array.from(e.target.files))}
                  />
                  <label htmlFor="deliverable-upload">
                    <Button variant="outline" className="cursor-pointer" asChild>
                      <span>
                        <Plus className="w-4 h-4 mr-2" />
                        Seleccionar Archivos
                      </span>
                    </Button>
                  </label>
                  <p className="text-xs text-muted-foreground mt-4">JPG, PNG, MP4, PDF - Max 50MB por archivo</p>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Archivos seleccionados ({uploadedFiles.length}):</h4>
                    {uploadedFiles.map((file) => (
                      <div key={file.id} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                        {file.preview ? (
                          <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0">
                            <img src={file.preview || "/placeholder.svg"} alt="" className="w-full h-full object-cover" />
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                            {file.type === "video" && <Video className="w-5 h-5 text-pink-500" />}
                            {file.type === "document" && <FileText className="w-5 h-5 text-orange-500" />}
                            {file.type === "image" && <ImageIcon className="w-5 h-5 text-blue-500" />}
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{file.name}</p>
                          <p className="text-xs text-muted-foreground">{file.size}</p>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => removeFile(file.id)}>
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium mb-2 block">Comentarios para el profesor (opcional)</label>
                  <Textarea
                    placeholder="Agrega cualquier nota sobre esta entrega..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
              </div>

              <DialogFooter className="mt-4">
                <Button variant="outline" onClick={closeUpload}>
                  Cancelar
                </Button>
                <Button
                  className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white"
                  disabled={uploadedFiles.length === 0}
                  onClick={closeUpload}
                >
                  <Send className="w-4 h-4 mr-2" />
                  Enviar Entrega
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function EmptyState({ message }: { message: string }) {
  return (
    <Card className="border-dashed">
      <CardContent className="p-10 flex flex-col items-center text-center">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center mb-3">
          <Sparkles className="w-7 h-7 text-emerald-500" />
        </div>
        <p className="text-muted-foreground">{message}</p>
      </CardContent>
    </Card>
  )
}

function DeliverableCard({
  deliverable,
  onUpload,
}: {
  deliverable: Deliverable
  onUpload: () => void
}) {
  const status = statusConfig[deliverable.status]
  const StatusIcon = status.icon
  const source = sourceConfig[deliverable.sourceType]
  const SourceIcon = source.icon
  const isActionable = deliverable.status === "pending" || deliverable.status === "changes"

  return (
    <Card
      className={`overflow-hidden transition-all hover:shadow-lg ${
        deliverable.urgent ? "border-orange-300" : deliverable.status === "changes" ? "border-red-200" : ""
      }`}
    >
      <div className={`h-1.5 bg-gradient-to-r ${deliverable.courseColor}`} />
      <CardContent className="p-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="flex items-start gap-4 flex-1 min-w-0">
            <div
              className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${deliverable.courseColor} flex items-center justify-center text-2xl shrink-0 shadow-md`}
            >
              {deliverable.courseIcon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <Badge variant="secondary">{deliverable.course}</Badge>
                <Badge variant="outline" className={`gap-1 ${source.className}`}>
                  <SourceIcon className="w-3 h-3" />
                  {deliverable.source}
                </Badge>
                <Badge className={`gap-1 ${status.badge} hover:${status.badge}`}>
                  <StatusIcon className="w-3 h-3" />
                  {status.label}
                </Badge>
                {deliverable.urgent && deliverable.status === "pending" && (
                  <Badge className="bg-orange-500 hover:bg-orange-500 text-white gap-1">
                    <AlertCircle className="w-3 h-3" />
                    Urgente
                  </Badge>
                )}
              </div>
              <h3 className="font-bold text-lg leading-snug">{deliverable.title}</h3>
              <p className="text-sm text-muted-foreground mt-0.5">{deliverable.description}</p>

              <p className="flex items-center gap-1.5 text-xs text-muted-foreground mt-2">
                <CircleDot className="w-3 h-3 text-purple-400" />
                {deliverable.sourceDetail}
              </p>

              {/* Requirements */}
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                {deliverable.requirements.map((req, i) => (
                  <span key={i} className="flex items-center gap-1.5 text-xs text-foreground/70">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    {req}
                  </span>
                ))}
              </div>

              {/* Feedback */}
              {deliverable.feedback && (
                <div
                  className={`mt-3 p-3 rounded-lg text-sm ${
                    deliverable.status === "changes"
                      ? "bg-red-50 border border-red-200 text-red-800"
                      : "bg-green-50 border border-green-200 text-green-800"
                  }`}
                >
                  <strong>{deliverable.status === "changes" ? "Correccion: " : "Retroalimentacion: "}</strong>
                  {deliverable.feedback}
                </div>
              )}
            </div>
          </div>

          {/* Right column: due + action */}
          <div className="flex flex-row lg:flex-col items-center lg:items-end gap-3 lg:shrink-0 lg:text-right">
            <div className="flex items-center gap-1.5 text-sm">
              <Calendar className={`w-4 h-4 ${status.accent}`} />
              <div>
                <p className="text-xs text-muted-foreground leading-none">Fecha limite</p>
                <p className={`font-semibold ${deliverable.urgent ? "text-orange-600" : ""}`}>
                  {deliverable.dueDate}
                </p>
              </div>
            </div>
            {isActionable && deliverable.daysLeft >= 0 && (
              <Badge
                variant="outline"
                className={deliverable.daysLeft <= 3 ? "border-orange-300 text-orange-600" : ""}
              >
                {deliverable.daysLeft === 0 ? "Vence hoy" : `Faltan ${deliverable.daysLeft} dias`}
              </Badge>
            )}
            {isActionable ? (
              <Button
                onClick={onUpload}
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white w-full lg:w-auto"
              >
                <Upload className="w-4 h-4 mr-1" />
                {deliverable.status === "changes" ? "Reenviar" : "Subir entrega"}
              </Button>
            ) : deliverable.status === "reviewing" ? (
              <Button variant="outline" disabled className="w-full lg:w-auto">
                <RotateCcw className="w-4 h-4 mr-1" />
                En revision
              </Button>
            ) : (
              <Button variant="outline" className="w-full lg:w-auto">
                Ver entrega
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}
            {deliverable.submittedDate && (
              <p className="text-xs text-muted-foreground">Enviada: {deliverable.submittedDate}</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
