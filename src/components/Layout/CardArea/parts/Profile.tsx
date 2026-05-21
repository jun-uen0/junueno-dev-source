import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Sns from './Sns'
import profilePic from '../../../../assets/profile_20241028.png'
import { SHADOWS, BORDER_RADIUS } from '../../../shared/styleConstants'
import { useTheme } from '../../../../contexts/ThemeContext'

const Profile: React.FC = () => {
  const { colors } = useTheme()
  
  return (
    <Card sx={{ 
      background: colors.cardGradient,
      borderRadius: BORDER_RADIUS.large,
      boxShadow: SHADOWS.card,
      border: `1px solid rgba(0, 162, 255, 0.1)`,
      p: 2,
      position: 'sticky',
      top: 100,
    }}>
      <CardContent>
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Box sx={{
            display: 'inline-block',
            padding: '4px',
            background: `linear-gradient(45deg, ${colors.accent}, #3b82f6)`,
            borderRadius: '50%',
            mb: 2,
          }}>
            <img
              alt="profile"
              src={profilePic}
              style={{
                width: 150,
                height: 150,
                borderRadius: "50%",
                border: '4px solid white',
                display: 'block',
              }}
            />
          </Box>
        </Box>
        
        <Typography 
          variant="h5" 
          component="div" 
          sx={{ 
            textAlign: "center", 
            mb: 2,
            fontWeight: 600,
            color: colors.primary,
          }}
        >
          Jumpei Ueno (Jun)
        </Typography>
        
        <Typography sx={{ 
          textAlign: "center", 
          mb: 2,
          color: colors.secondary,
          lineHeight: 1.4,
          fontSize: '0.95rem',
        }}>
          SRE, DevOps, Cloud Platform <br />
          Remote (GMT+7)
        </Typography>
        
        <Sns />
        
        <Box sx={{
          mt: 3,
          pt: 3,
          borderTop: `1px solid rgba(0, 162, 255, 0.1)`,
        }}>
          <Typography 
            variant="body2" 
            sx={{ 
              textAlign: "center",
              fontStyle: 'italic',
              color: colors.muted,
              fontSize: '0.9rem',
              lineHeight: 1.3,
            }}
          >
            "If you feel like the dumbest person in the room, you're in the right room."
          </Typography>
        </Box>
      </CardContent>
    </Card>
  )
}

export default Profile
