import { useEffect, useState } from 'react'

// Indique si l'élément est visible : sert à mettre en pause les scènes 3D hors écran
export function useInView(ref, rootMargin = '0px') {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin })
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, rootMargin])

  return inView
}

export const isSmallScreen = () => typeof window !== 'undefined' && window.innerWidth < 768
