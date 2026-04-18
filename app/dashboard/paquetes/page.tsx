"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Package,
  CheckCircle2,
  Home,
  Star,
  Sparkles,
  Truck,
  BookOpen,
  Video,
  Award,
  MessageSquare,
  Download,
  Palette,
  Clock,
  Users,
  Shield,
  Gift,
} from "lucide-react"

const packages = [
  {
    id: "esencial",
    name: "Esencial",
    price: "2,499",
    description: "Seguimiento en linea y certificado oficial",
    longDescription: "El plan perfecto para comenzar tu aventura de homeschooling. Incluye todo lo necesario para el seguimiento academico de tu hijo con certificacion oficial.",
    features: [
      { text: "Acceso completo a plataforma digital", included: true },
      { text: "Seguimiento de avances en tiempo real", included: true },
      { text: "Evaluaciones en linea ilimitadas", included: true },
      { text: "Certificado SEP al finalizar", included: true },
      { text: "Soporte por chat", included: true },
      { text: "Material digital descargable", included: false },
      { text: "Videos educativos exclusivos", included: false },
      { text: "Mentorias grupales", included: false },
      { text: "Material impreso", included: false },
      { text: "Kit de arte y manualidades", included: false },
    ],
    popular: false,
    color: "from-blue-400 to-cyan-400",
    icon: BookOpen,
    delivery: null
  },
  {
    id: "digital",
    name: "Digital Plus",
    price: "4,999",
    description: "Material digital completo + certificado",
    longDescription: "Todo el contenido digital que necesitas para una educacion completa en casa. Incluye mentorias grupales y acceso a nuestra biblioteca virtual.",
    features: [
      { text: "Acceso completo a plataforma digital", included: true },
      { text: "Seguimiento de avances en tiempo real", included: true },
      { text: "Evaluaciones en linea ilimitadas", included: true },
      { text: "Certificado SEP al finalizar", included: true },
      { text: "Soporte prioritario", included: true },
      { text: "Material digital descargable", included: true },
      { text: "Videos educativos exclusivos", included: true },
      { text: "Mentorias grupales mensuales", included: true },
      { text: "Material impreso", included: false },
      { text: "Kit de arte y manualidades", included: false },
    ],
    popular: true,
    color: "from-pink-500 to-purple-500",
    icon: Video,
    delivery: null
  },
  {
    id: "casita",
    name: "Casita Brillante",
    price: "7,999",
    description: "Material impreso entregado en tu hogar",
    longDescription: "La experiencia completa de Brilliant. Tu material llegara en una hermosa casita de carton directo a tu puerta. Incluye mentorias individuales y atencion 24/7.",
    features: [
      { text: "Acceso completo a plataforma digital", included: true },
      { text: "Seguimiento de avances en tiempo real", included: true },
      { text: "Evaluaciones en linea ilimitadas", included: true },
      { text: "Certificado SEP al finalizar", included: true },
      { text: "Soporte prioritario 24/7", included: true },
      { text: "Material digital descargable", included: true },
      { text: "Videos educativos exclusivos", included: true },
      { text: "Mentorias individuales", included: true },
      { text: "Material impreso premium", included: true },
      { text: "Kit de arte y manualidades", included: true },
    ],
    popular: false,
    color: "from-orange-400 to-pink-500",
    icon: Home,
    highlight: true,
    delivery: {
      title: "Entrega en Casita de Carton",
      description: "Tu material llegara en una hermosa casita de carton decorada, perfecta para que tu hijo la conserve como su rinconcito de aprendizaje.",
      image: "house"
    }
  }
]

const addons = [
  {
    name: "Kit de Experimentos",
    price: "599",
    description: "Materiales para 10 experimentos de ciencias",
    icon: Sparkles
  },
  {
    name: "Mentoria Extra",
    price: "299",
    description: "1 sesion individual de 45 minutos",
    icon: Users
  },
  {
    name: "Material Impreso Extra",
    price: "499",
    description: "Cuadernillos adicionales de refuerzo",
    icon: BookOpen
  },
]

export default function PaquetesPage() {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null)
  const currentPlan = "digital"

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold gradient-text mb-2">Paquetes Educativos</h1>
        <p className="text-muted-foreground">
          Elige el plan perfecto para la educacion de tus hijos
        </p>
      </div>

      {/* Current Plan Banner */}
      <Card className="bg-gradient-to-r from-pink-100 to-purple-100 border-purple-200">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center shadow-lg">
                <Video className="w-7 h-7 text-white" />
              </div>
              <div>
                <Badge className="mb-1 bg-purple-500 hover:bg-purple-500">Tu Plan Actual</Badge>
                <h3 className="text-xl font-bold">Digital Plus</h3>
                <p className="text-sm text-muted-foreground">$4,999 MXN/mes - Renovacion: 15 Mayo 2026</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="border-purple-300 hover:bg-purple-50">
                Ver Facturacion
              </Button>
              <Button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white">
                Actualizar Plan
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Packages Grid */}
      <div>
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="all">Todos los planes</TabsTrigger>
            <TabsTrigger value="compare">Comparar</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="grid md:grid-cols-3 gap-6">
              {packages.map((pkg) => (
                <Card 
                  key={pkg.id}
                  className={`relative overflow-hidden border-2 transition-all duration-300 hover:shadow-2xl ${
                    pkg.popular ? "border-purple-400 shadow-xl shadow-purple-500/20" : "border-border/50"
                  } ${pkg.highlight ? "ring-4 ring-orange-400/30" : ""} ${
                    currentPlan === pkg.id ? "bg-gradient-to-b from-purple-50/50 to-transparent" : ""
                  }`}
                >
                  {pkg.popular && (
                    <div className="absolute top-0 right-0 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-bold px-4 py-1 rounded-bl-xl">
                      MAS POPULAR
                    </div>
                  )}
                  {pkg.highlight && (
                    <div className="absolute top-0 left-0 bg-gradient-to-r from-orange-400 to-pink-500 text-white text-xs font-bold px-4 py-1 rounded-br-xl flex items-center gap-1">
                      <Home className="w-3 h-3" /> CASITA
                    </div>
                  )}
                  {currentPlan === pkg.id && (
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-green-500 hover:bg-green-500">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Activo
                      </Badge>
                    </div>
                  )}
                  
                  <CardHeader className="pb-4 pt-8">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${pkg.color} flex items-center justify-center mb-4 shadow-lg`}>
                      <pkg.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                    <CardDescription>{pkg.description}</CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="mb-6">
                      <span className="text-4xl font-bold">${pkg.price}</span>
                      <span className="text-muted-foreground"> MXN/mes</span>
                    </div>

                    {pkg.delivery && (
                      <div className="mb-6 p-4 bg-gradient-to-r from-orange-50 to-pink-50 rounded-xl border border-orange-200">
                        <div className="flex items-center gap-2 mb-2">
                          <Truck className="w-4 h-4 text-orange-600" />
                          <span className="font-semibold text-sm text-orange-700">{pkg.delivery.title}</span>
                        </div>
                        <p className="text-xs text-orange-600">{pkg.delivery.description}</p>
                      </div>
                    )}

                    <ul className="space-y-2 mb-6">
                      {pkg.features.slice(0, 6).map((feature, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${feature.included ? "text-green-500" : "text-muted-foreground/30"}`} />
                          <span className={`text-sm ${feature.included ? "" : "text-muted-foreground/50 line-through"}`}>
                            {feature.text}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" className="w-full mb-4 text-sm">
                          Ver todas las caracteristicas
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-lg">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${pkg.color} flex items-center justify-center`}>
                              <pkg.icon className="w-5 h-5 text-white" />
                            </div>
                            {pkg.name}
                          </DialogTitle>
                          <DialogDescription>{pkg.longDescription}</DialogDescription>
                        </DialogHeader>
                        <div className="mt-4">
                          <h4 className="font-semibold mb-3">Caracteristicas incluidas:</h4>
                          <ul className="space-y-2">
                            {pkg.features.map((feature, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${feature.included ? "text-green-500" : "text-muted-foreground/30"}`} />
                                <span className={`text-sm ${feature.included ? "" : "text-muted-foreground/50"}`}>
                                  {feature.text}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </DialogContent>
                    </Dialog>
                    
                    <Button 
                      className={`w-full ${
                        currentPlan === pkg.id
                          ? "bg-muted text-muted-foreground cursor-default hover:bg-muted"
                          : pkg.popular 
                            ? "bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white shadow-lg" 
                            : "bg-foreground/10 hover:bg-foreground/20"
                      }`}
                      disabled={currentPlan === pkg.id}
                    >
                      {currentPlan === pkg.id ? "Plan Actual" : "Seleccionar Plan"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="compare">
            <Card>
              <CardContent className="p-6 overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-4 px-2 font-medium">Caracteristica</th>
                      {packages.map((pkg) => (
                        <th key={pkg.id} className="text-center py-4 px-2">
                          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${pkg.color} text-white font-semibold`}>
                            <pkg.icon className="w-4 h-4" />
                            {pkg.name}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="py-4 px-2 font-semibold text-muted-foreground">Precio mensual</td>
                      {packages.map((pkg) => (
                        <td key={pkg.id} className="text-center py-4 px-2 font-bold text-lg">
                          ${pkg.price}
                        </td>
                      ))}
                    </tr>
                    {packages[2].features.map((_, featureIndex) => (
                      <tr key={featureIndex} className="border-b">
                        <td className="py-3 px-2 text-sm">
                          {packages[2].features[featureIndex].text}
                        </td>
                        {packages.map((pkg) => (
                          <td key={pkg.id} className="text-center py-3 px-2">
                            {pkg.features[featureIndex]?.included ? (
                              <CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" />
                            ) : (
                              <span className="text-muted-foreground/30">-</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Casita Brillante Highlight */}
      <Card className="bg-gradient-to-r from-orange-50 via-pink-50 to-purple-50 border-orange-200 overflow-hidden">
        <CardContent className="p-8">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* House Illustration */}
            <div className="relative shrink-0">
              <div className="w-48 h-48 relative animate-float">
                <div className="absolute inset-0 flex flex-col items-center justify-end">
                  <div className="w-0 h-0 border-l-[100px] border-r-[100px] border-b-[60px] border-l-transparent border-r-transparent" 
                       style={{ borderBottomColor: "#f97316" }} />
                  <div className="w-[160px] h-[100px] bg-gradient-to-br from-orange-400 to-pink-400 rounded-b-2xl flex items-center justify-center shadow-xl">
                    <div className="text-center text-white">
                      <Gift className="w-8 h-8 mx-auto mb-1" />
                      <p className="font-bold text-sm">Tu Casita</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg animate-pulse-glow">
                <Star className="w-4 h-4 text-white" />
              </div>
            </div>

            <div className="flex-1 text-center lg:text-left">
              <Badge className="mb-3 bg-orange-500 hover:bg-orange-500">
                <Truck className="w-3 h-3 mr-1" />
                Envio a Domicilio
              </Badge>
              <h2 className="text-2xl lg:text-3xl font-bold mb-3">
                Recibe tu material en una <span className="gradient-text">Casita Brillante</span>
              </h2>
              <p className="text-muted-foreground mb-6 max-w-xl">
                Con el plan Casita Brillante, tu material llegara en una hermosa casita de carton 
                decorada, llena de sorpresas y materiales premium. Tu hijo la adorara y sera su 
                rinconcito especial de aprendizaje.
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-6">
                <div className="flex items-center gap-2 text-sm">
                  <Palette className="w-4 h-4 text-pink-500" />
                  <span>Kit de Arte</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <BookOpen className="w-4 h-4 text-blue-500" />
                  <span>Libros Premium</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Award className="w-4 h-4 text-yellow-500" />
                  <span>Certificado SEP</span>
                </div>
              </div>
              <Button className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white shadow-lg">
                Cambiar a Casita Brillante - $7,999/mes
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add-ons */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Complementos Disponibles</h2>
        <p className="text-muted-foreground mb-6">Agrega extras a tu plan actual</p>
        <div className="grid md:grid-cols-3 gap-4">
          {addons.map((addon, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center shrink-0">
                    <addon.icon className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{addon.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{addon.description}</p>
                    <p className="font-bold text-lg">${addon.price} <span className="text-sm font-normal text-muted-foreground">MXN</span></p>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4">
                  Agregar
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-purple-500" />
            Preguntas Frecuentes
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-muted/30 rounded-xl">
            <h4 className="font-semibold mb-2">¿Puedo cambiar de plan en cualquier momento?</h4>
            <p className="text-sm text-muted-foreground">
              Si, puedes actualizar o cambiar tu plan en cualquier momento. Los cambios se aplicaran en tu proximo ciclo de facturacion.
            </p>
          </div>
          <div className="p-4 bg-muted/30 rounded-xl">
            <h4 className="font-semibold mb-2">¿Que pasa si no subo la evidencia a tiempo?</h4>
            <p className="text-sm text-muted-foreground">
              Es importante subir la evidencia dentro del plazo establecido para que podamos validar el avance de tu hijo y emitir el certificado correspondiente.
            </p>
          </div>
          <div className="p-4 bg-muted/30 rounded-xl">
            <h4 className="font-semibold mb-2">¿Como llega la Casita Brillante?</h4>
            <p className="text-sm text-muted-foreground">
              La casita se envia por paqueteria a toda la Republica Mexicana. Recibiras un numero de rastreo para seguir tu envio.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
