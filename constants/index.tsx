import {BookOpen, Home, Library, User} from "lucide-react";

export const NAVBAR_ELEMENTS = [
  { title: "Inicio", url: "/" },
  { title: "Cursos", url: "/cursos",
    subItems: [
      { title: "Clases de Instrumento", url: "/cursos/clases-de-instrumento" },
      { title: "Escuela de Verano", url: "/cursos/escuela-de-verano" },
      { title: "En los Colegios", url: "/cursos/colegios" },
    ]
  },
  { title: "Metodología", url: "/metodologia" },
  { title: "Acerca del Creador", url: "/acerca-del-creador" },
  { title: "Trabaja con Nosotros", url: "/trabaja-con-nosotros" },
]

export const ADMIN_LINKS = [
  { title: 'Estudiantes', url: '/admin/estudiantes' },
  { title: 'Clases', url: '/admin/clases' },
  { title: 'Clases grupales', url: '/admin/clases-grupales' },
  { title: 'Material didáctico', url: '/admin/material-didactico' },
];

export const STUDENTS_SIDEBAR = [
  { name: "Inicio", href: "/estudiante", icon: Home },
  { name: "Mis Clases", href: "/estudiante/clases", icon: BookOpen },
  { name: "Biblioteca", href: "/estudiante/materiales", icon: Library },
  { name: "Perfil", href:"/estudiante/perfil", icon: User },
]

export const LEVELS = [
  'Nota Curiosa',
  'Ritmo Saltarín',
  'Aventurero Musical',
  'Mago del Sonido',
  'Leyenda KidPampum'
]

export const LEVEL_COLORS: Record<string, string> = {
  'Nota Curiosa': 'bg-green-100 text-green-700 border border-green-200',
  'Ritmo Saltarín': 'bg-blue-100 text-blue-700 border border-blue-200',
  'Aventurero Musical': 'bg-purple-100 text-purple-700 border border-purple-200',
  'Mago del Sonido': 'bg-red-100 text-red-700 border border-red-200',
  'Leyenda KidPampum': 'bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 text-yellow-950 font-extrabold shadow-sm border-none',
  'default': 'bg-gray-100 text-gray-600 border border-gray-200'
};

export const MATERIAL_CATEGORIES = [
  { "partitura": "Partitura" },
  { "fichas": "Fichas" },
  { "video": "Video" },
  { "cartas_ideas": "Ideas para cartas" }
]