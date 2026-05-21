import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { BackButtonProps } from '../../../../types'

const BackButton: React.FC<BackButtonProps> = (props) => {
  const navigate = useNavigate()
  const { language, categoryName, articleId } = useParams<{ language: string; categoryName: string; articleId?: string }>()

  const handleBackClick = () => {
    // For backward compatibility, also update the old state
    props.setShowCards(true)
    
    // If we're on an article page, navigate back to the category listing
    if (articleId) {
      navigate(`/${language}/${categoryName}`)
    }
  }

  return (
    <Button
      onClick={handleBackClick}
      startIcon={<ArrowBackIcon />}
      sx={{
        background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
        color: '#475569',
        fontWeight: 600,
        textTransform: 'none',
        px: 3,
        py: 1.5,
        borderRadius: '12px',
        mb: 3,
        border: '1px solid rgba(0, 162, 255, 0.1)',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
        transition: 'all 0.2s ease-out',
        '&:hover': {
          background: 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)',
          transform: 'translateX(-2px)',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)',
        }
      }}
    >
      Back to Articles
    </Button>
  )
}

export default BackButton