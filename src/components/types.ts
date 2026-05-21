import { Dispatch, SetStateAction } from "react"

export type contents = 'about' | 'algorithms' | 'leetcode' | 'others' | 'projects'

export interface contentType {
  title?: string
  title_en?: string
  title_jp?: string
  path: string
  description?: string
  description_en?: string
  description_jp?: string
  original?: string
  url?: string
  image?: string
  image_pc?: string
  image_mobile?: string
}

export interface MarkdownContentProps {
  read: string
  title?: string
}

export interface ContentProps {
  setShowCards: Dispatch<SetStateAction<boolean>>
  content: contentType
  selectedLanguage: string
}

export interface BackButtonProps {
  setShowCards: Dispatch<SetStateAction<boolean>>
}

export interface ContentCardProps {
  idx?: number
  setShowCards: any
  setContentNumber: any
  title?: string
  title_en?: string
  title_jp?: string
  description?: string
  description_en?: string
  description_jp?: string
  url?: string
  image?: string
  image_pc?: string
  image_mobile?: string
}

export interface ContentCardsProps {
  setShowCards: Dispatch<SetStateAction<boolean>>
  setContentNumber: Dispatch<SetStateAction<number>>
  contents: Array<contentType>
}

export interface ContentsAreaProps {
  setShowCards: Dispatch<SetStateAction<boolean>>
  showCards: boolean
  selectedLanguage: string
  contentsType: contents
  articleId?: string
}

export interface SideBarProps {
  setContentsType: Dispatch<SetStateAction<contents>>
  setShowCards: Dispatch<SetStateAction<boolean>>
  selectedLanguage: string
  setSelectedLanguage: Dispatch<SetStateAction<string>>
  mobileOpen: boolean
  toggleDrawer: () => void
}

export interface NavBarProps {
  selectedLanguage: string
  setSelectedLanguage: Dispatch<SetStateAction<string>>
  isMobile: boolean
  toggleDrawer: () => void
  setContentsType: Dispatch<SetStateAction<contents>>
  setShowCards: Dispatch<SetStateAction<boolean>>
}