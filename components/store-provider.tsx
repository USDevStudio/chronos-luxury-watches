'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

type StoreContextValue = {
  wishlist: string[]
  compare: string[]
  toggleWishlist: (id: string) => void
  toggleCompare: (id: string) => void
  clearCompare: () => void
  isWishlisted: (id: string) => boolean
  isComparing: (id: string) => boolean
}

const StoreContext = createContext<StoreContextValue | null>(null)

const MAX_COMPARE = 3

export function StoreProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([])
  const [compare, setCompare] = useState<string[]>([])

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }, [])

  const toggleCompare = useCallback((id: string) => {
    setCompare((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id)
      if (prev.length >= MAX_COMPARE) return [...prev.slice(1), id]
      return [...prev, id]
    })
  }, [])

  const clearCompare = useCallback(() => setCompare([]), [])

  const value = useMemo(
    () => ({
      wishlist,
      compare,
      toggleWishlist,
      toggleCompare,
      clearCompare,
      isWishlisted: (id: string) => wishlist.includes(id),
      isComparing: (id: string) => compare.includes(id),
    }),
    [wishlist, compare, toggleWishlist, toggleCompare, clearCompare],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
