"use client"

import Link from "next/link"
import { Particles } from "@/components/particles"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  GraduationCap, 
  BookOpen, 
  Home, 
  Video, 
  Award, 
  Upload, 
  Users, 
  Star,
  ChevronRight,
  Package,
  Sparkles,
  CheckCircle2,
  ArrowRight
} from "lucide-react"

const packages = [
  {
    name: "Esencial",
    price: "2,499",
    description: "Seguimiento en linea y certificado oficial",
    features: [
      "Acceso a plataforma digital",
      "Seguimiento de avances",
      "Evaluaciones en linea",
      "Certificado SEP",
      "Soporte por chat"
    ],
    popular: false,
    color: "from-blue-400 to-cyan-400"
  },
  {
    name: "Digital Plus",
    price: "4,999",
    description: "Material digital completo + certificado",
    features: [
      "Todo lo del plan Esencial",
      "Material digital descargable",
      "Videos educativos exclusivos",
      "Mentorias grupales mensuales",
      "Acceso a biblioteca virtual",
      "Reportes detallados"
    ],
    popular: true,
    color: "from-pink-500 to-purple-500"
  },
  {
    name: "Casita Brillante",
    price: "7,999",
    description: "Material impreso entregado en tu hogar",
    features: [
      "Todo lo del plan Digital Plus",
      "Material impreso premium",
      "Entrega en casita de carton",
      "Kit de arte y manualidades",
      "Mentorias individuales",
      "Atencion prioritaria 24/7"
    ],
    popular: false,
    color: "from-orange-400 to-pink-500",
    highlight: true
  }
]

const levels = [
  { name: "Kinder 1", age: "3-4 anos", icon: "🌱" },
  { name: "Kinder 2", age: "4-5 anos", icon: "🌸" },
  { name: "Kinder 3", age: "5-6 anos", icon: "🌻" },
  { name: "1° Primaria", age: "6-7 anos", icon: "📚" },
  { name: "2° Primaria", age: "7-8 anos", icon: "✏️" },
  { name: "3° Primaria", age: "8-9 anos", icon: "🎨" },
  { name: "4° Primaria", age: "9-10 anos", icon: "🔬" },
  { name: "5° Primaria", age: "10-11 anos", icon: "🌍" },
  { name: "6° Primaria", age: "11-12 anos", icon: "🎓" },
]

const features = [
  {
    icon: Package,
    title: "Casita Brillante",
    description: "Tu material llegara en una hermosa casita de carton directo a tu puerta"
  },
  {
    icon: Upload,
    title: "Sube tu Evidencia",
    description: "Sube fotos y videos del trabajo de tu hijo para su seguimiento"
  },
  {
    icon: Video,
    title: "Salas de Mentoria",
    description: "Sesiones en vivo con maestros certificados para resolver dudas"
  },
  {
    icon: Award,
    title: "Certificacion SEP",
    description: "Obten certificados con validez oficial ante la SEP"
  },
  {
    icon: BookOpen,
    title: "Cursos en Linea",
    description: "Accede a cursos estructurados por grado y materia"
  },
  {
    icon: Users,
    title: "Comunidad",
    description: "Conecta con otras familias homeschoolers de Mexico"
  }
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 relative overflow-hidden">
      <Particles count={60} />
      
      {/* Decorative gradients */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-pink-300/40 to-purple-300/40 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-blue-300/40 to-cyan-300/40 rounded-full blur-3xl translate-x-1/2" />
      <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-gradient-to-tr from-orange-300/30 to-yellow-300/30 rounded-full blur-3xl" />

      {/* Navigation */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-4 lg:px-12">
        <div className="flex items-center gap-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-lg shadow-pink-500/30">
            <Sparkles className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold gradient-text">BRILLIANT</h1>
            <p className="text-xs text-muted-foreground -mt-1">Home Schooling</p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#paquetes" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Paquetes</a>
          <a href="#niveles" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Niveles</a>
          <a href="#caracteristicas" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Caracteristicas</a>
          <a href="#contacto" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Contacto</a>
        </div>

        <Link href="/dashboard">
          <Button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white shadow-lg shadow-pink-500/30 font-semibold">
            Iniciar Sesion
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 px-6 pt-12 pb-24 lg:px-12 lg:pt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="mb-6 bg-gradient-to-r from-pink-100 to-purple-100 text-purple-700 border-purple-200 px-4 py-2 text-sm">
              <Star className="w-4 h-4 mr-2 fill-yellow-400 text-yellow-400" />
              La educacion en casa nunca fue tan brillante
            </Badge>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight mb-6">
              <span className="gradient-text">Educacion Brillante</span>
              <br />
              <span className="text-foreground">Desde Tu Hogar</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Descubre nuestros paquetes educativos desde <strong>Kinder hasta 6to de Primaria</strong>. 
              Material que llega en una hermosa casita directo a tu puerta, 
              plataforma digital y certificacion oficial.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#paquetes">
                <Button size="lg" className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white text-lg px-8 py-6 shadow-xl shadow-pink-500/30 font-bold">
                  Ver Paquetes
                  <Package className="w-5 h-5 ml-2" />
                </Button>
              </a>
              <Link href="/dashboard">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 border-purple-300 hover:bg-purple-50 font-semibold">
                  Entrar a Mi Cuenta
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Image - House Package */}
          <div className="mt-16 flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 lg:w-80 lg:h-80 relative animate-float">
                {/* House shape */}
                <div className="absolute inset-0 flex flex-col items-center justify-end">
                  {/* Roof */}
                  <div className="w-0 h-0 border-l-[140px] border-r-[140px] border-b-[80px] lg:border-l-[175px] lg:border-r-[175px] lg:border-b-[100px] border-l-transparent border-r-transparent border-b-gradient-to-r from-pink-400 to-purple-500" 
                       style={{ borderBottomColor: "#ec4899" }} />
                  {/* House body */}
                  <div className="w-[220px] h-[140px] lg:w-[280px] lg:h-[180px] bg-gradient-to-br from-purple-400 to-pink-400 rounded-b-3xl flex items-center justify-center shadow-2xl shadow-pink-500/40">
                    <div className="text-center text-white">
                      <Home className="w-12 h-12 lg:w-16 lg:h-16 mx-auto mb-2" />
                      <p className="font-bold text-lg lg:text-xl">Casita Brillante</p>
                      <p className="text-sm opacity-90">Tu material llega aqui</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating elements around house */}
              <div className="absolute -top-4 -left-8 w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center shadow-lg animate-pulse-glow">
                <Star className="w-6 h-6 text-white" />
              </div>
              <div className="absolute top-1/4 -right-10 w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full flex items-center justify-center shadow-lg animate-pulse-glow" style={{ animationDelay: "0.5s" }}>
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div className="absolute bottom-1/4 -left-12 w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-400 rounded-xl flex items-center justify-center shadow-lg animate-pulse-glow" style={{ animationDelay: "1s" }}>
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="paquetes" className="relative z-10 px-6 py-24 lg:px-12 bg-gradient-to-b from-transparent to-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gradient-to-r from-orange-100 to-pink-100 text-pink-700 border-pink-200">
              Nuestros Paquetes
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              <span className="gradient-text">Elige tu Plan</span> Educativo
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Todos nuestros paquetes incluyen acceso completo a la plataforma y certificacion oficial
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card 
                key={index} 
                className={`relative overflow-hidden border-2 transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                  pkg.popular ? "border-purple-400 shadow-xl shadow-purple-500/20" : "border-border/50"
                } ${pkg.highlight ? "ring-4 ring-orange-400/30" : ""}`}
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
                <CardHeader className="pb-4">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${pkg.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <Package className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                  <CardDescription>{pkg.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <span className="text-4xl font-bold">${pkg.price}</span>
                    <span className="text-muted-foreground"> MXN/mes</span>
                  </div>
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full ${
                      pkg.popular 
                        ? "bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white shadow-lg" 
                        : "bg-foreground/10 hover:bg-foreground/20"
                    }`}
                  >
                    Elegir Plan
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground text-sm">
              <strong>Importante:</strong> Para validar el avance de tu hijo, es necesario 
              <span className="text-primary font-semibold"> subir evidencia mensual </span>
              de sus trabajos a la plataforma.
            </p>
          </div>
        </div>
      </section>

      {/* Levels Section */}
      <section id="niveles" className="relative z-10 px-6 py-24 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 border-blue-200">
              Niveles Educativos
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Desde <span className="gradient-text">Kinder hasta Primaria</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Curricula adaptada para cada etapa del desarrollo de tu hijo
            </p>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-4">
            {levels.map((level, index) => (
              <div 
                key={index}
                className="group bg-white/80 backdrop-blur rounded-2xl p-4 text-center border border-border/50 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-2 cursor-pointer"
              >
                <div className="text-3xl mb-2">{level.icon}</div>
                <h3 className="font-semibold text-sm mb-1 group-hover:text-primary transition-colors">{level.name}</h3>
                <p className="text-xs text-muted-foreground">{level.age}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="caracteristicas" className="relative z-10 px-6 py-24 lg:px-12 bg-gradient-to-b from-white/50 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border-green-200">
              Caracteristicas
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Todo lo que <span className="gradient-text">Necesitas</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="group bg-white/80 backdrop-blur border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center mb-4 group-hover:from-pink-500 group-hover:to-purple-500 transition-all duration-300">
                    <feature.icon className="w-7 h-7 text-purple-600 group-hover:text-white transition-colors" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 py-24 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-3xl p-12 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIyIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L3N2Zz4=')] opacity-50" />
            <div className="relative z-10">
              <Sparkles className="w-12 h-12 mx-auto mb-6" />
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Comienza tu Aventura Educativa Hoy
              </h2>
              <p className="text-lg opacity-90 mb-8 max-w-xl mx-auto">
                Unete a cientos de familias mexicanas que han elegido Brilliant Home Schooling 
                para la educacion de sus hijos
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#paquetes">
                  <Button size="lg" className="bg-white text-purple-600 hover:bg-white/90 font-bold px-8">
                    Ver Paquetes
                  </Button>
                </a>
                <Link href="/dashboard">
                  <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/20 font-bold px-8">
                    Iniciar Sesion
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contacto" className="relative z-10 px-6 py-12 lg:px-12 bg-foreground/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold gradient-text">BRILLIANT</h3>
                  <p className="text-xs text-muted-foreground">Home Schooling</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Educacion en casa con validez oficial. Desde Kinder hasta 6to de Primaria.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Paquetes</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#paquetes" className="hover:text-primary transition-colors">Esencial</a></li>
                <li><a href="#paquetes" className="hover:text-primary transition-colors">Digital Plus</a></li>
                <li><a href="#paquetes" className="hover:text-primary transition-colors">Casita Brillante</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Niveles</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#niveles" className="hover:text-primary transition-colors">Kinder</a></li>
                <li><a href="#niveles" className="hover:text-primary transition-colors">Primaria Baja</a></li>
                <li><a href="#niveles" className="hover:text-primary transition-colors">Primaria Alta</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>hola@brillianthomeschooling.mx</li>
                <li>+52 (55) 1234-5678</li>
                <li>Ciudad de Mexico, Mexico</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 Brilliant Home Schooling. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
