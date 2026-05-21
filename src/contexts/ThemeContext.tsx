import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { LIGHT_COLORS, DARK_COLORS } from '../components/shared/styleConstants'

type ThemeMode = 'light' | 'dark'

interface ThemeContextType {
  mode: ThemeMode
  colors: typeof LIGHT_COLORS
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

interface ThemeProviderProps {
  children: ReactNode
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const savedMode = localStorage.getItem('themeMode') as ThemeMode
    return savedMode || 'light'
  })

  useEffect(() => {
    localStorage.setItem('themeMode', mode)
    document.body.style.backgroundColor = mode === 'dark' ? '#0f172a' : '#ffffff'
    
    // Toggle dark-mode class on body
    if (mode === 'dark') {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
  }, [mode])

  const toggleTheme = () => {
    setMode(prevMode => prevMode === 'light' ? 'dark' : 'light')
  }

  const colors = mode === 'light' ? LIGHT_COLORS : DARK_COLORS

  const value: ThemeContextType = {
    mode,
    colors,
    toggleTheme,
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}