'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

export default function FadeIn({
                                 children,
                                 className = "",
                                 delay = 0
                               }: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    // RESET: Ogni volta che montiamo o torniamo indietro,
    // partiamo da false per forzare la nuova animazione
    setIsVisible(false)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Usiamo un piccolo timeout per assicurarci che il browser
          // abbia renderizzato il componente prima di animarlo
          setTimeout(() => {
            setIsVisible(true)
          }, 50)
          observer.unobserve(entry.target)
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px' // Fa scattare l'animazione leggermente prima
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) observer.disconnect()
    }
  }, [pathname]) // Si riattiva se cambia il percorso

  return (
    <div
      ref={ref}
      // LA CHIAVE MAGICA: Forza React a ricreare il componente da zero
      // risolvendo il bug della freccetta "indietro" del browser
      key={pathname + delay}
      style={{
        transitionDelay: `${delay}ms`,
      }}
      className={cn(
        "transition-all duration-1000 ease-out transform",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
        className
      )}
    >
      {children}
    </div>
  )
}

// Utility per gestire le classi se non l'hai già importata
function cn(...classes: string[]) {
  return classes.filter(Boolean).join(" ")
}