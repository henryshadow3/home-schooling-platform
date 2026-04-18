"use client"

import { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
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
  Image,
  Video,
  FileText,
  CheckCircle2,
  Clock,
  AlertCircle,
  X,
  Plus,
  Camera,
  Trash2,
  Eye,
  Calendar,
  BookOpen,
  Send,
  Info,
} from "lucide-react"

interface UploadedFile {
  id: string
  name: string
  type: "image" | "video" | "document"
  size: string
  preview?: string
}

const subjects = [
  { id: "matematicas", name: "Matematicas", pending: 1, completed: 3 },
  { id: "espanol", name: "Espanol", pending: 0, completed: 4 },
  { id: "ciencias", name: "Ciencias", pending: 1, completed: 2 },
  { id: "historia", name: "Historia", pending: 0, completed: 3 },
  { id: "arte", name: "Arte y Creatividad", pending: 2, completed: 2 },
]

const pendingEvidence = [
  {
    id: 1,
    subject: "Matematicas",
    title: "Ejercicios de fracciones - Unidad 4",
    description: "Subir fotos de los ejercicios resueltos del cuadernillo paginas 45-48",
    dueDate: "20 Abr 2026",
    urgent: true,
    requirements: ["Fotos claras de los ejercicios", "Minimo 4 paginas", "Formato JPG o PNG"]
  },
  {
    id: 2,
    subject: "Ciencias",
    title: "Proyecto de ecosistemas",
    description: "Video o fotos del proyecto sobre ecosistemas mexicanos",
    dueDate: "25 Abr 2026",
    urgent: false,
    requirements: ["Video de max 3 minutos o 5 fotos", "Mostrar el proyecto completo", "Incluir explicacion"]
  },
  {
    id: 3,
    subject: "Arte",
    title: "Dibujo libre - Abril",
    description: "Subir fotos de los dibujos realizados durante el mes",
    dueDate: "30 Abr 2026",
    urgent: false,
    requirements: ["Minimo 3 dibujos", "Fotos de buena calidad"]
  },
  {
    id: 4,
    subject: "Arte",
    title: "Manualidad de primavera",
    description: "Fotos de la manualidad con tema de primavera",
    dueDate: "30 Abr 2026",
    urgent: false,
    requirements: ["Mostrar proceso y resultado final", "Incluir materiales usados"]
  },
]

const submittedEvidence = [
  {
    id: 1,
    subject: "Espanol",
    title: "Lectura comprensiva - Marzo",
    submittedDate: "15 Mar 2026",
    status: "approved",
    feedback: "Excelente trabajo. La comprension lectora ha mejorado notablemente."
  },
  {
    id: 2,
    subject: "Matematicas",
    title: "Tablas de multiplicar",
    submittedDate: "10 Mar 2026",
    status: "approved",
    feedback: "Muy bien! Dominio completo de las tablas."
  },
  {
    id: 3,
    subject: "Historia",
    title: "Linea del tiempo - Revolucion",
    submittedDate: "5 Mar 2026",
    status: "reviewing",
    feedback: null
  },
]

export default function EvidenciaPage() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [selectedSubject, setSelectedSubject] = useState("")
  const [description, setDescription] = useState("")
  const [dragActive, setDragActive] = useState(false)
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
  const [selectedEvidence, setSelectedEvidence] = useState<typeof pendingEvidence[0] | null>(null)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    const files = Array.from(e.dataTransfer.files)
    handleFiles(files)
  }, [])

  const handleFiles = (files: File[]) => {
    const newFiles: UploadedFile[] = files.map((file, index) => ({
      id: `file-${Date.now()}-${index}`,
      name: file.name,
      type: file.type.startsWith("image/") ? "image" : file.type.startsWith("video/") ? "video" : "document",
      size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
      preview: file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined
    }))
    setUploadedFiles(prev => [...prev, ...newFiles])
  }

  const removeFile = (id: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== id))
  }

  const totalPending = subjects.reduce((acc, s) => acc + s.pending, 0)
  const totalCompleted = subjects.reduce((acc, s) => acc + s.completed, 0)
  const completionRate = Math.round((totalCompleted / (totalCompleted + totalPending)) * 100)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold gradient-text mb-2">Subir Evidencia</h1>
        <p className="text-muted-foreground">
          Sube fotos y videos del trabajo de tu hijo para validar su avance
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-orange-50 to-pink-50 border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-700 font-medium">Pendientes</p>
                <p className="text-3xl font-bold text-orange-600">{totalPending}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-700 font-medium">Completadas</p>
                <p className="text-3xl font-bold text-green-600">{totalCompleted}</p>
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
                <p className="text-sm text-blue-700 font-medium">Tasa de Cumplimiento</p>
                <p className="text-3xl font-bold text-blue-600">{completionRate}%</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <Upload className="w-6 h-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-700 font-medium">Mes Actual</p>
                <p className="text-3xl font-bold text-purple-600">Abril</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-purple-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Important Notice */}
      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="p-4 flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
            <Info className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="font-semibold text-blue-800">Importante sobre la evidencia</p>
            <p className="text-sm text-blue-700">
              La evidencia es necesaria para validar el avance de tu hijo y emitir su certificado oficial. 
              Asegurate de subir fotos claras y completas de sus trabajos. Las evidencias son revisadas 
              por nuestro equipo pedagogico.
            </p>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="pending" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="pending" className="relative">
            Pendientes
            {totalPending > 0 && (
              <Badge className="ml-2 bg-orange-500 hover:bg-orange-500 text-white">
                {totalPending}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="submitted">Enviadas</TabsTrigger>
          <TabsTrigger value="upload">Nueva Subida</TabsTrigger>
        </TabsList>

        {/* Pending Tab */}
        <TabsContent value="pending" className="space-y-4">
          {pendingEvidence.map((evidence) => (
            <Card key={evidence.id} className={`${evidence.urgent ? "border-orange-300 bg-orange-50/50" : ""}`}>
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                      evidence.urgent 
                        ? "bg-gradient-to-br from-orange-400 to-pink-400" 
                        : "bg-gradient-to-br from-blue-400 to-cyan-400"
                    }`}>
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="secondary">{evidence.subject}</Badge>
                        {evidence.urgent && (
                          <Badge className="bg-orange-500 hover:bg-orange-500 text-white">
                            <AlertCircle className="w-3 h-3 mr-1" />
                            Urgente
                          </Badge>
                        )}
                      </div>
                      <h3 className="font-semibold text-lg">{evidence.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{evidence.description}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>Fecha limite: <strong className={evidence.urgent ? "text-orange-600" : ""}>{evidence.dueDate}</strong></span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 lg:shrink-0">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          Ver requisitos
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>{evidence.title}</DialogTitle>
                          <DialogDescription>{evidence.description}</DialogDescription>
                        </DialogHeader>
                        <div className="mt-4">
                          <h4 className="font-semibold mb-3">Requisitos:</h4>
                          <ul className="space-y-2">
                            {evidence.requirements.map((req, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                <span className="text-sm">{req}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Dialog open={selectedEvidence?.id === evidence.id} onOpenChange={(open) => !open && setSelectedEvidence(null)}>
                      <DialogTrigger asChild>
                        <Button 
                          className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white"
                          onClick={() => setSelectedEvidence(evidence)}
                        >
                          <Upload className="w-4 h-4 mr-1" />
                          Subir
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Subir Evidencia: {evidence.title}</DialogTitle>
                          <DialogDescription>{evidence.description}</DialogDescription>
                        </DialogHeader>
                        
                        <div className="space-y-4 mt-4">
                          {/* Drop Zone */}
                          <div
                            className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                              dragActive 
                                ? "border-primary bg-primary/5" 
                                : "border-border hover:border-primary/50"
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
                            <p className="text-sm text-muted-foreground mb-4">
                              o haz clic para seleccionar
                            </p>
                            <input
                              type="file"
                              multiple
                              accept="image/*,video/*,.pdf"
                              className="hidden"
                              id="file-upload"
                              onChange={(e) => e.target.files && handleFiles(Array.from(e.target.files))}
                            />
                            <label htmlFor="file-upload">
                              <Button variant="outline" className="cursor-pointer" asChild>
                                <span>
                                  <Plus className="w-4 h-4 mr-2" />
                                  Seleccionar Archivos
                                </span>
                              </Button>
                            </label>
                            <p className="text-xs text-muted-foreground mt-4">
                              JPG, PNG, MP4, PDF - Max 50MB por archivo
                            </p>
                          </div>

                          {/* Uploaded Files */}
                          {uploadedFiles.length > 0 && (
                            <div className="space-y-2">
                              <h4 className="font-semibold text-sm">Archivos seleccionados:</h4>
                              {uploadedFiles.map((file) => (
                                <div key={file.id} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                                    {file.type === "image" && <Image className="w-5 h-5 text-blue-500" />}
                                    {file.type === "video" && <Video className="w-5 h-5 text-pink-500" />}
                                    {file.type === "document" && <FileText className="w-5 h-5 text-orange-500" />}
                                  </div>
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

                          {/* Description */}
                          <div>
                            <label className="text-sm font-medium mb-2 block">
                              Comentarios adicionales (opcional)
                            </label>
                            <Textarea 
                              placeholder="Agrega cualquier comentario o nota sobre esta evidencia..."
                              value={description}
                              onChange={(e) => setDescription(e.target.value)}
                            />
                          </div>
                        </div>

                        <DialogFooter className="mt-6">
                          <Button variant="outline" onClick={() => setSelectedEvidence(null)}>
                            Cancelar
                          </Button>
                          <Button 
                            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white"
                            disabled={uploadedFiles.length === 0}
                          >
                            <Send className="w-4 h-4 mr-2" />
                            Enviar Evidencia
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Submitted Tab */}
        <TabsContent value="submitted" className="space-y-4">
          {submittedEvidence.map((evidence) => (
            <Card key={evidence.id}>
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                      evidence.status === "approved" 
                        ? "bg-gradient-to-br from-green-400 to-emerald-400" 
                        : "bg-gradient-to-br from-yellow-400 to-orange-400"
                    }`}>
                      {evidence.status === "approved" ? (
                        <CheckCircle2 className="w-6 h-6 text-white" />
                      ) : (
                        <Clock className="w-6 h-6 text-white" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="secondary">{evidence.subject}</Badge>
                        <Badge className={
                          evidence.status === "approved" 
                            ? "bg-green-500 hover:bg-green-500" 
                            : "bg-yellow-500 hover:bg-yellow-500"
                        }>
                          {evidence.status === "approved" ? "Aprobada" : "En revision"}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-lg">{evidence.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        Enviada el {evidence.submittedDate}
                      </p>
                      {evidence.feedback && (
                        <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                          <p className="text-sm text-green-800">
                            <strong>Retroalimentacion:</strong> {evidence.feedback}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-1" />
                    Ver detalles
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Upload New Tab */}
        <TabsContent value="upload">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5 text-purple-500" />
                Subir Nueva Evidencia
              </CardTitle>
              <CardDescription>
                Selecciona la materia y sube los archivos de evidencia
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Subject Select */}
              <div>
                <label className="text-sm font-medium mb-2 block">Materia</label>
                <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                  <SelectTrigger className="w-full md:w-[300px]">
                    <SelectValue placeholder="Selecciona una materia" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((subject) => (
                      <SelectItem key={subject.id} value={subject.id}>
                        {subject.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Drop Zone */}
              <div
                className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
                  dragActive 
                    ? "border-primary bg-primary/5" 
                    : "border-border hover:border-primary/50"
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
                  <Camera className="w-10 h-10 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Arrastra tus archivos aqui</h3>
                <p className="text-muted-foreground mb-6">
                  Sube fotos, videos o documentos del trabajo de tu hijo
                </p>
                <div className="flex gap-4 justify-center flex-wrap">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    className="hidden"
                    id="image-upload"
                    onChange={(e) => e.target.files && handleFiles(Array.from(e.target.files))}
                  />
                  <label htmlFor="image-upload">
                    <Button variant="outline" className="cursor-pointer" asChild>
                      <span>
                        <Image className="w-4 h-4 mr-2" />
                        Fotos
                      </span>
                    </Button>
                  </label>
                  <input
                    type="file"
                    multiple
                    accept="video/*"
                    className="hidden"
                    id="video-upload"
                    onChange={(e) => e.target.files && handleFiles(Array.from(e.target.files))}
                  />
                  <label htmlFor="video-upload">
                    <Button variant="outline" className="cursor-pointer" asChild>
                      <span>
                        <Video className="w-4 h-4 mr-2" />
                        Videos
                      </span>
                    </Button>
                  </label>
                  <input
                    type="file"
                    multiple
                    accept=".pdf"
                    className="hidden"
                    id="doc-upload"
                    onChange={(e) => e.target.files && handleFiles(Array.from(e.target.files))}
                  />
                  <label htmlFor="doc-upload">
                    <Button variant="outline" className="cursor-pointer" asChild>
                      <span>
                        <FileText className="w-4 h-4 mr-2" />
                        PDF
                      </span>
                    </Button>
                  </label>
                </div>
                <p className="text-xs text-muted-foreground mt-6">
                  Formatos aceptados: JPG, PNG, MP4, MOV, PDF - Max 50MB por archivo
                </p>
              </div>

              {/* Uploaded Files */}
              {uploadedFiles.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold">Archivos seleccionados ({uploadedFiles.length})</h4>
                    <Button variant="ghost" size="sm" onClick={() => setUploadedFiles([])}>
                      <Trash2 className="w-4 h-4 mr-1" />
                      Limpiar todo
                    </Button>
                  </div>
                  <div className="grid md:grid-cols-2 gap-3">
                    {uploadedFiles.map((file) => (
                      <div key={file.id} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                        {file.preview ? (
                          <div className="w-12 h-12 rounded-lg bg-muted overflow-hidden shrink-0">
                            <img src={file.preview} alt="" className="w-full h-full object-cover" />
                          </div>
                        ) : (
                          <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center shrink-0">
                            {file.type === "video" && <Video className="w-6 h-6 text-pink-500" />}
                            {file.type === "document" && <FileText className="w-6 h-6 text-orange-500" />}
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
                </div>
              )}

              {/* Description */}
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Descripcion (opcional)
                </label>
                <Textarea 
                  placeholder="Describe brevemente el contenido de la evidencia..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                />
              </div>

              {/* Submit */}
              <div className="flex justify-end gap-3">
                <Button variant="outline">Guardar Borrador</Button>
                <Button 
                  className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white"
                  disabled={!selectedSubject || uploadedFiles.length === 0}
                >
                  <Send className="w-4 h-4 mr-2" />
                  Enviar Evidencia
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
