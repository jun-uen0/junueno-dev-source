import { Box, Button } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import InfoIcon from '@mui/icons-material/Info'
import Code from '@mui/icons-material/Code'
import CloudQueue from '@mui/icons-material/CloudQueue'
import ComputerIcon from '@mui/icons-material/Computer'
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch'
import LeetCodeLogoBlack from '../../../../assets/leetcode_black.png'
import LeetCodeLogoWhite from '../../../../assets/leetcode_white.png'
import { TRANSITIONS, BORDER_RADIUS } from '../../../shared/styleConstants'
import { useTheme } from '../../../../contexts/ThemeContext'

interface DesktopNavigationProps {
  selectedLanguage: string
  setContentsType: (type: 'about' | 'algorithms' | 'leetcode' | 'others' | 'projects') => void
  setShowCards: (show: boolean) => void
}

const DesktopNavigation: React.FC<DesktopNavigationProps> = (props) => {
  const { mode, colors } = useTheme()
  const navigate = useNavigate()
  const { categoryName } = useParams<{ categoryName: string }>()

  const menuItems = [
    {
      key: 'About',
      type: 'about',
      icon: <InfoIcon sx={{ fontSize: 20, mr: 1, color: 'inherit' }} />,
      showCards: false,
    },
    {
      key: 'Algorithm',
      type: 'algorithms',
      icon: <Code sx={{ fontSize: 20, mr: 1, color: 'inherit' }} />,
      showCards: true,
    },
    {
      key: 'LeetCode',
      type: 'leetcode',
      icon: <img src={mode === 'dark' ? LeetCodeLogoWhite : LeetCodeLogoBlack} alt='LeetCode logo' height={'20px'} width={'20px'} style={{ marginRight: '8px' }} />,
      showCards: true,
    },
    {
      key: 'Project',
      type: 'projects',
      icon: <RocketLaunchIcon sx={{ fontSize: 20, mr: 1, color: 'inherit' }} />,
      showCards: true,
    },
    {
      key: 'Develop',
      type: 'others',
      icon: <ComputerIcon sx={{ fontSize: 20, mr: 1, color: 'inherit' }} />,
      showCards: true,
    },
  ]

  return (
    <Box sx={{ display: 'flex', gap: 1 }}>
      {menuItems.map((item) => (
        <Button
          key={item.key}
          variant={categoryName === item.type ? 'contained' : 'text'}
          onClick={() => {
            props.setContentsType(item.type as any)
            props.setShowCards(item.showCards)
            navigate(`/${props.selectedLanguage}/${item.type}`)
          }}
          sx={{
            display: 'flex',
            alignItems: 'center',
            textTransform: 'none',
            px: 2,
            py: 1,
            borderRadius: BORDER_RADIUS.medium,
            transition: TRANSITIONS.fast,
            color: categoryName === item.type ? '#ffffff' : colors.secondary,
            background: categoryName === item.type
              ? colors.accent
              : 'transparent',
            fontWeight: 600, // Fixed weight to prevent jitter
            fontSize: '0.9rem',
            '&:hover': {
              background: categoryName === item.type
                ? colors.accent
                : 'rgba(0, 162, 255, 0.1)',
              color: categoryName === item.type ? '#ffffff' : colors.accent,
            }
          }}
        >
          {item.icon}
          {item.key}
        </Button>
      ))}
    </Box>
  )
}

export default DesktopNavigation