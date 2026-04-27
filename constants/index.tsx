import {BookOpen, Home, Library} from "lucide-react";

export const NAVBAR_ELEMENTS = [
  { title: "Inicio", url: "/" },
  { title: "Cursos", url: "/cursos" },
  { title: "Material didàctico", url: "/para-escuelas" },
  { title: "Acerca del Creadòr", url: "/quienes-somos" },
  { title: "Contacto", url: "/contacto" }
]

export const STUDENTS_SIDEBAR = [
  { name: "Inicio", href: "/estudiante/dashboard", icon: Home },
  { name: "Mis Lecciones", href: "/estudiante/lecciones", icon: BookOpen },
  { name: "Biblioteca", href: "/estudiante/materiales", icon: Library }
]