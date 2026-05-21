import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'
import Typography from '@mui/material/Typography'
import { Box } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { ContentCardProps } from '../../../../types'
import { SHADOWS, BORDER_RADIUS, TRANSITIONS } from '../../../../shared/styleConstants'
import { useTheme } from '../../../../../contexts/ThemeContext'
import { PROJECT_IMAGES } from '../../../../../assets/images'
import useMediaQuery from '@mui/material/useMediaQuery'

const ContentCard: React.FC<ContentCardProps> = (props) => {
  const { mode, colors } = useTheme()
  const navigate = useNavigate()
  const { language, categoryName } = useParams<{ language: string; categoryName: string }>()
  const isMobile = useMediaQuery('(max-width: 768px)')

  // Localization Logic
  const displayTitle = (language === 'jp' ? props.title_jp : props.title_en) || props.title || props.title_en
  const displayDescription = (language === 'jp' ? props.description_jp : props.description_en) || props.description || props.description_en

  // Image Logic
  const imageKey = isMobile ? (props.image_mobile || props.image_pc || props.image) : (props.image_pc || props.image || props.image_mobile)
  const displayImage = imageKey ? PROJECT_IMAGES[imageKey] : undefined

  const handleCardClick = () => {
    if (props.url) {
      window.open(props.url, '_blank', 'noopener,noreferrer');
      return;
    }

    // For backward compatibility, also update the old state
    props.setShowCards(false)
    props.setContentNumber(props.idx)

    // Navigate to the new dynamic route
    navigate(`/${language}/${categoryName}/${props.idx}`)
  }

  return (
    <Card
      sx={{
        background: colors.cardGradient,
        borderRadius: BORDER_RADIUS.large,
        boxShadow: SHADOWS.card,
        border: `1px solid rgba(0, 162, 255, 0.1)`,
        mb: 3,
        p: 0,
        overflow: 'hidden',
        position: 'relative',
        transition: TRANSITIONS.smooth,
        cursor: 'pointer',
        minHeight: props.url ? '300px' : 'auto', // Taller for projects
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: SHADOWS.cardHover,
          '& .card-accent': {
            transform: 'scaleX(1)',
          },
          '& .read-button': {
            background: colors.buttonHoverGradient,
            transform: 'translateX(4px)',
          }
        }
      }}
      onClick={handleCardClick}
    >
      {/* Accent bar */}
      <Box
        className="card-accent"
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: colors.accent, // Solid color
          transform: 'scaleX(0)',
          transformOrigin: 'left',
          transition: 'transform 0.3s ease-out',
        }}
      />

      {/* Project Image */}
      {props.url && displayImage && (
        <Box
          sx={{
            height: '160px',
            width: '100%',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: mode === 'dark' ? '#0f172a' : '#f1f5f9',
            borderBottom: `1px solid rgba(0, 162, 255, 0.1)`,
          }}
        >
          <img
            src={displayImage}
            alt={displayTitle}
            style={{
              height: '100%',
              width: '100%',
              objectFit: 'cover',
              opacity: 0.9
            }}
          />
        </Box>
      )}

      <CardContent sx={{ p: 4, pb: 1, flexGrow: 1 }}>
        <Typography
          variant="h5"
          component="div"
          sx={{
            fontWeight: 700,
            color: colors.primary, // Solid color
            mb: 2,
            lineHeight: 1.2,
          }}
        >
          {displayTitle}
        </Typography>

        <Typography
          sx={{
            color: colors.muted,
            lineHeight: 1.6,
            fontSize: props.url ? '1.1rem' : '0.95rem',
          }}
        >
          {displayDescription}
        </Typography>
      </CardContent>

      <CardActions sx={{ p: 3, pt: 1, justifyContent: 'flex-end' }}>
        <Button
          className="read-button"
          variant="contained"
          sx={{
            background: colors.buttonGradient,
            color: '#ffffff',
            fontWeight: 600,
            px: 3,
            py: 1,
            borderRadius: BORDER_RADIUS.medium,
            textTransform: 'none',
            fontSize: '0.9rem',
            boxShadow: SHADOWS.button,
            transition: TRANSITIONS.button,
            '&:hover': {
              boxShadow: SHADOWS.buttonHover,
            }
          }}
          onClick={(e) => {
            e.stopPropagation();
            handleCardClick();
          }}
        >
          {props.url ? "Visit Project" : "Read Article"}
        </Button>
      </CardActions>
    </Card>
  )
}

export default ContentCard