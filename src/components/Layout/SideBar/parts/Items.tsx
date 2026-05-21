import { useNavigate, useParams } from 'react-router-dom'
import ListItem from '@mui/material/ListItem'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Button from '@mui/material/Button'
import InfoIcon from '@mui/icons-material/Info'
import Code from '@mui/icons-material/Code'
import CloudQueue from '@mui/icons-material/CloudQueue'
import ComputerIcon from '@mui/icons-material/Computer'
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch'
import { SideBarProps } from '../../../types'
import LeetCodeLogoBlack from '../../../../assets/leetcode_black.png'
import LeetCodeLogoWhite from '../../../../assets/leetcode_white.png'
import { TRANSITIONS, BORDER_RADIUS } from '../../../shared/styleConstants'
import { useTheme } from '../../../../contexts/ThemeContext'

const Items: React.FC<SideBarProps> = (props) => {
  const { mode, colors } = useTheme()
  const navigate = useNavigate()
  const { categoryName } = useParams<{ categoryName: string }>()

  const menuItems = [
    {
      key: 'About Me',
      type: 'about',
      icon: <InfoIcon sx={{ color: colors.primary }} />,
      showCards: false,
    },
    {
      key: 'Algorithm',
      type: 'algorithms',
      icon: <Code sx={{ color: colors.primary }} />,
      showCards: true,
    },
    {
      key: 'LeetCode',
      type: 'leetcode',
      icon: <img src={mode === 'dark' ? LeetCodeLogoWhite : LeetCodeLogoBlack} alt='LeetCode logo' height={'24px'} width={'24px'} />,
      showCards: true,
    },
    {
      key: 'Project',
      type: 'projects',
      icon: <RocketLaunchIcon sx={{ color: colors.primary }} />,
      showCards: true,
    },
    {
      key: 'Develop',
      type: 'others',
      icon: <ComputerIcon sx={{ color: colors.primary }} />,
      showCards: true,
    },
  ]

  return (
    <>
      {menuItems.map((item) => (
        <ListItem key={item.key} sx={{ px: 0, mb: 1 }}>
          <Button
            fullWidth
            variant={categoryName === item.type ? 'contained' : 'text'}
            onClick={() => {
              props.setContentsType(item.type as any)
              props.setShowCards(item.showCards)
              navigate(`/${props.selectedLanguage}/${item.type}`)
              props.toggleDrawer()
            }}
            sx={{
              justifyContent: 'flex-start',
              textTransform: 'none',
              py: 1.5,
              px: 2,
              borderRadius: BORDER_RADIUS.medium,
              transition: TRANSITIONS.smooth,
              background: categoryName === item.type
                ? 'rgba(0, 162, 255, 0.1)'
                : 'transparent',
              color: categoryName === item.type
                ? colors.accent
                : colors.secondary,
              fontWeight: categoryName === item.type ? 600 : 500,
              border: categoryName === item.type
                ? `1px solid rgba(0, 162, 255, 0.2)`
                : `1px solid transparent`,
              '&:hover': {
                background: categoryName === item.type
                  ? 'rgba(0, 162, 255, 0.15)'
                  : 'rgba(0, 162, 255, 0.05)',
                transform: 'translateX(4px)',
                boxShadow: '0 2px 8px rgba(0, 162, 255, 0.15)',
              }
            }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.key}
              sx={{
                color: 'inherit',
                '& .MuiTypography-root': {
                  fontWeight: 'inherit',
                  fontSize: '0.95rem',
                }
              }}
            />
          </Button>
        </ListItem>
      ))}
    </>
  )
}

export default Items