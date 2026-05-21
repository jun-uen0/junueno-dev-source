import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { useNavigate } from 'react-router-dom'
import { TRANSITIONS } from '../../../shared/styleConstants'
import { useTheme } from '../../../../contexts/ThemeContext'

const TitleAndLogo: React.FC = () => {
  const { colors } = useTheme()
  const navigate = useNavigate()
  
  const titleClick = () => {
    navigate('/en/about')
  }

  return (
    <Typography variant="h4" sx={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
      <Button
        onClick={titleClick}
        sx={{ 
          fontFamily: "'Inter', 'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: { xs: '1.25rem', md: '1.5rem' },
          letterSpacing: '0.02em',
          color: colors.primary,
          textTransform: 'none',
          transition: TRANSITIONS.fast,
          '&:hover': {
            color: colors.accent,
            background: 'transparent',
            transform: 'scale(1.02)',
          }
        }}
      >
        Jun's blog
      </Button>
    </Typography>
  )
}

export default TitleAndLogo