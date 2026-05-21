import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { Card, Typography, Box } from '@mui/material'
import { MarkdownContentProps } from './../../../../types'
import { SHADOWS, BORDER_RADIUS, TRANSITIONS } from '../../../../shared/styleConstants'
import { useTheme } from '../../../../../contexts/ThemeContext'

const MarkdownContent: React.FC<MarkdownContentProps> = (props) => {
  const { mode, colors } = useTheme()
  
  return (
    <Card sx={{
      background: colors.cardGradient,
      borderRadius: BORDER_RADIUS.large,
      boxShadow: SHADOWS.card,
      border: `1px solid rgba(0, 162, 255, 0.1)`,
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Header with title */}
      {props.title && (
        <Box sx={{ 
          p: 4, 
          pb: 2,
          borderBottom: '1px solid rgba(0, 162, 255, 0.1)',
          background: mode === 'light' 
            ? 'linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(248,250,252,0.8) 100%)'
            : 'linear-gradient(135deg, rgba(30,41,59,0.8) 0%, rgba(51,65,85,0.8) 100%)',
        }}>
          <Typography 
            variant="h3" 
            component="h1"
            sx={{
              fontWeight: 700,
              background: colors.headerGradient,
              backgroundClip: 'text',
              color: 'transparent',
              mb: 1,
              fontSize: { xs: '1.8rem', md: '2.2rem' },
              lineHeight: 1.2,
            }}
          >
            {props.title}
          </Typography>
        </Box>
      )}
      
      {/* Content */}
      <Box 
        className="markdown-content"
        sx={{ 
          p: 4,
          '& h1, & h2, & h3, & h4, & h5, & h6': {
            fontWeight: 600,
            color: colors.primary,
            mt: 2,
            mb: 1.5,
            lineHeight: 1.2,
          },
          '& h1': { fontSize: '2rem', borderBottom: `2px solid ${colors.accent}`, pb: 1 },
          '& h2': { fontSize: '1.5rem', color: colors.secondary },
          '& h3': { fontSize: '1.25rem', color: colors.secondary },
          '& p': {
            color: colors.secondary,
            lineHeight: 1.5,
            mb: 1.5,
            fontSize: '1rem',
          },
          '& a': {
            color: colors.accent,
            textDecoration: 'none',
            fontWeight: 500,
            transition: TRANSITIONS.fast,
            borderBottom: `1px solid transparent`,
            '&:hover': {
              borderBottom: `1px solid ${colors.accent}`,
            }
          },
          '& blockquote': {
            borderLeft: `4px solid ${colors.accent}`,
            background: 'rgba(0, 162, 255, 0.05)',
            margin: '1.5rem 0',
            padding: '1rem 1.5rem',
            borderRadius: BORDER_RADIUS.small,
            fontStyle: 'italic',
            color: colors.secondary,
          },
          '& ul, & ol': {
            color: colors.secondary,
            lineHeight: 1.4,
            pl: 2,
            mb: 1.5,
          },
          '& li': {
            mb: 0.5,
          },
          '& code': {
            background: 'rgba(0, 162, 255, 0.1)',
            color: colors.accent,
            padding: '2px 6px',
            borderRadius: '4px',
            fontSize: '0.9em',
            fontFamily: 'Monaco, Consolas, "Courier New", monospace',
          },
          '& pre': {
            mb: 3,
            borderRadius: BORDER_RADIUS.medium,
            overflow: 'hidden',
            boxShadow: SHADOWS.subtle,
          },
          '& table': {
            width: '100%',
            borderCollapse: 'collapse',
            mb: 3,
            boxShadow: SHADOWS.subtle,
            borderRadius: BORDER_RADIUS.small,
            overflow: 'hidden',
          },
          '& th, & td': {
            padding: '12px 16px',
            textAlign: 'left',
            borderBottom: '1px solid rgba(0, 162, 255, 0.1)',
          },
          '& th': {
            background: 'rgba(0, 162, 255, 0.05)',
            fontWeight: 600,
            color: colors.primary,
          },
          '& img': {
            maxWidth: '100%',
            height: 'auto',
            borderRadius: BORDER_RADIUS.medium,
            boxShadow: SHADOWS.subtle,
            mb: 2,
          },
          '& hr': {
            border: 'none',
            height: '1px',
            background: 'rgba(0, 162, 255, 0.2)',
            my: 3,
          }
        }}
      >
        <ReactMarkdown
          children={props.read}
          components={{
            code({inline, className, children}) {
              const match = /language-(\w+)/.exec(className || '')
              
              if (!inline && match) {
                return (
                  <SyntaxHighlighter
                    children={String(children).replace(/\n$/, '')}
                    style={oneDark as any}
                    language={match[1]}
                    PreTag="div"
                    customStyle={{
                      margin: 0,
                      borderRadius: BORDER_RADIUS.medium,
                      border: `1px solid rgba(0, 162, 255, 0.1)`,
                    }}
                  />
                )
              }
              
              return (
                <code className={className} style={{ 
                  background: 'rgba(0, 162, 255, 0.1)',
                  color: colors.accent,
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontSize: '0.9em',
                }}>
                  {children}
                </code>
              )
            }
          }}
        />
      </Box>
    </Card>
  )
}

export default MarkdownContent