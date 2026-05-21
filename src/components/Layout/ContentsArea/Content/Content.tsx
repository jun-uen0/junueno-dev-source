import { useEffect, useState, useCallback } from "react"
import { Box, Container, Typography, Card, CircularProgress } from '@mui/material'
import { useParams } from 'react-router-dom'
import { ContentProps } from '../../../types'
import MarkdownContent from './parts/MarkdownContent'
import BackButton from './parts/BackButton'
import RadixConversion from '../Original/Math/RadixConversion'
import { SHADOWS, BORDER_RADIUS } from '../../../shared/styleConstants'
import { useTheme } from '../../../../contexts/ThemeContext'

const Content: React.FC<ContentProps> = (props) => {
  const { colors } = useTheme()
  const { categoryName } = useParams<{ categoryName: string }>()
  const isAboutPage = categoryName === 'about'

  const defaultContent = {
    title: "Content Not Found",
    path: "",
    description: "The requested content does not exist."
  }

  const content = props.content || defaultContent

  const language = useCallback(() => props.selectedLanguage ?? 'en', [props.selectedLanguage])
  const getLanguageLabel = (lang: string): string => {
    switch (lang) {
      case "en":
        return "English";
      case "jp":
        return "日本語";
      // case "th":
      //   return "Thai";
      default:
        return "Unknown";
    }
  }

  const [read, setRead] = useState('')
  const [showNoContent, setShowNoContent] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    setShowNoContent(false)

    if (!content.path) {
      setShowNoContent(true)
      setLoading(false)
      return
    }

    const loadMarkdownFile = async () => {
      try {
        const fileName = content.path.split('/').pop()
        const filePath = `${process.env.PUBLIC_URL}/${content.path}/${fileName}_${language()}.md`
        const response = await fetch(filePath)
        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.status}`)
        }
        const markdownText = await response.text()
        setRead(markdownText)
        setLoading(false)
      } catch (error) {
        console.error('Failed to load markdown file:', error)
        setRead('')
        setLoading(false)
        setTimeout(() => setShowNoContent(true), 1000)
      }
    }

    loadMarkdownFile()
  }, [props.selectedLanguage, content.path, language])

  const showNormal = () => {
    if (loading) {
      return (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress sx={{ color: colors.accent }} />
        </Box>
      )
    }

    if (showNoContent) {
      return (
        <Card sx={{
          p: 6,
          textAlign: 'center',
          background: colors.cardGradient,
          borderRadius: BORDER_RADIUS.large,
          boxShadow: SHADOWS.card,
          border: `1px solid rgba(0, 162, 255, 0.1)`,
        }}>
          <Typography variant="h5" sx={{
            color: colors.secondary,
            fontWeight: 600,
            mb: 2
          }}>
            Content Not Available
          </Typography>
          <Typography sx={{ color: colors.muted }}>
            This page is not available in {getLanguageLabel(language())}.
          </Typography>
        </Card>
      )
    }

    return read ? <MarkdownContent read={read} title={content.title} /> : null
  }

  const showOriginal = (item: string) => {
    return item === "math" ? <RadixConversion /> : <RadixConversion />
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4, minHeight: '100vh' }}>
      {/* Only show back button if not on About page */}
      {!isAboutPage && <BackButton setShowCards={props.setShowCards} />}

      {content.original ? (
        <Card sx={{
          background: colors.cardGradient,
          borderRadius: BORDER_RADIUS.large,
          boxShadow: SHADOWS.card,
          border: `1px solid rgba(0, 162, 255, 0.1)`,
          overflow: 'hidden',
          p: 4,
        }}>
          {showOriginal(content.original)}
        </Card>
      ) : (
        showNormal()
      )}
    </Container>
  )
}

export default Content
