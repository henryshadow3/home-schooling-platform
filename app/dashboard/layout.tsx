"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  Home,
  Upload,
  GraduationCap,
  MessageSquare,
  Video,
  BookOpen,
  Package,
  Settings,
  LogOut,
  Menu,
  Sparkles,
  Bell,
  ChevronDown,
  User,
} from "lucide-react"

const navigation = [
  { name: "Inicio", href: "/dashboard", icon: Home },
  { name: "Subir Evidencia", href: "/dashboard/evidencia", icon: Upload },
  { name: "Calificaciones", href: "/dashboard/calificaciones", icon: GraduationCap },
  { name: "Comentarios", href: "/dashboard/comentarios", icon: MessageSquare },
  { name: "Mentorias", href: "/dashboard/mentorias", icon: Video },
  { name: "Cursos", href: "/dashboard/cursos", icon: BookOpen },
  { name: "Paquetes", href: "/dashboard/paquetes", icon: Package },
]

const students = [
  { id: 1, name: "Sofia Martinez", grade: "3° Primaria", avatar: "SM" },
  { id: 2, name: "Diego Martinez", grade: "Kinder 3", avatar: "DM" },
]

function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname()
  const [selectedStudent, setSelectedStudent] = useState(students[0])

  return (
    <div className={cn("flex flex-col h-full bg-white border-r border-border/50", className)}>
      {/* Logo */}
      <div className="p-6 border-b border-border/50">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-lg shadow-pink-500/30">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold gradient-text">BRILLIANT</h1>
            <p className="text-xs text-muted-foreground -mt-1">Home Schooling</p>
          </div>
        </Link>
      </div>

      {/* Student Selector */}
      <div className="p-4 border-b border-border/50">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="w-full justify-between h-auto p-3 hover:bg-muted/50">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 border-2 border-primary/20">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-gradient-to-br from-pink-400 to-purple-400 text-white font-semibold">
                    {selectedStudent.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="text-left">
                  <p className="font-semibold text-sm">{selectedStudent.name}</p>
                  <p className="text-xs text-muted-foreground">{selectedStudent.grade}</p>
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-[240px]">
            <DropdownMenuLabel>Seleccionar Alumno</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {students.map((student) => (
              <DropdownMenuItem 
                key={student.id}
                onClick={() => setSelectedStudent(student)}
                className="cursor-pointer"
              >
                <Avatar className="h-8 w-8 mr-2">
                  <AvatarFallback className="bg-gradient-to-br from-pink-400 to-purple-400 text-white text-xs">
                    {student.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-sm">{student.name}</p>
                  <p className="text-xs text-muted-foreground">{student.grade}</p>
                </div>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.name} href={item.href}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3 h-11 font-medium",
                  isActive 
                    ? "bg-gradient-to-r from-pink-100 to-purple-100 text-purple-700 hover:from-pink-100 hover:to-purple-100" 
                    : "hover:bg-muted/50"
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-purple-600" : "text-muted-foreground")} />
                {item.name}
                {item.name === "Subir Evidencia" && (
                  <Badge className="ml-auto bg-orange-500 hover:bg-orange-500 text-white text-xs">
                    Pendiente
                  </Badge>
                )}
              </Button>
            </Link>
          )
        })}
      </nav>

      {/* Current Package */}
      <div className="p-4 border-t border-border/50">
        <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4 border border-purple-100">
          <div className="flex items-center gap-2 mb-2">
            <Package className="w-4 h-4 text-purple-600" />
            <span className="text-xs font-semibold text-purple-600">TU PLAN</span>
          </div>
          <p className="font-bold text-foreground">Digital Plus</p>
          <p className="text-xs text-muted-foreground mb-3">$4,999 MXN/mes</p>
          <Link href="/dashboard/paquetes">
            <Button size="sm" variant="outline" className="w-full text-xs border-purple-200 hover:bg-purple-50">
              Actualizar Plan
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50/50 via-purple-50/50 to-blue-50/50">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-50 lg:block lg:w-72">
        <Sidebar className="h-full" />
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-50 flex items-center justify-between h-16 px-4 border-b border-border/50 bg-white/80 backdrop-blur">
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-72">
            <Sidebar />
          </SheetContent>
        </Sheet>

        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold gradient-text">BRILLIANT</span>
        </Link>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-gradient-to-br from-pink-400 to-purple-400 text-white text-sm">
                    PM
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="w-4 h-4 mr-2" />
                Perfil
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="w-4 h-4 mr-2" />
                Configuracion
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-600">
                <LogOut className="w-4 h-4 mr-2" />
                Cerrar Sesion
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Main Content */}
      <main className="lg:pl-72">
        {/* Desktop Header */}
        <header className="hidden lg:flex items-center justify-between h-16 px-8 border-b border-border/50 bg-white/60 backdrop-blur sticky top-0 z-40">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Bienvenida, Patricia</h2>
            <p className="text-sm text-muted-foreground">Familia Martinez</p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-gradient-to-br from-pink-400 to-purple-400 text-white text-sm">
                      PM
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-medium">Patricia M.</span>
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="w-4 h-4 mr-2" />
                  Perfil
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="w-4 h-4 mr-2" />
                  Configuracion
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-600">
                  <LogOut className="w-4 h-4 mr-2" />
                  Cerrar Sesion
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
