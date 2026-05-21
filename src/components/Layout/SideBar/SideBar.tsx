import Box from '@mui/material/Box'
import Toolbar from '@mui/material/Toolbar'
import List from '@mui/material/List'
import Drawer from '@mui/material/Drawer'
import useMediaQuery from '@mui/material/useMediaQuery'
import Items from './parts/Items'
import { SideBarProps } from '../../types'
import { SHADOWS } from '../../shared/styleConstants'
import { useTheme } from '../../../contexts/ThemeContext'

const SideBar: React.FC<SideBarProps> = (props) => {
  const { mode } = useTheme()
  const isMobile = useMediaQuery('(max-width: 768px)')

  const sidebarStyles = {
    background: mode === 'light' 
      ? 'rgba(255, 255, 255, 0.95)' 
      : 'rgba(30, 41, 59, 0.95)',
    backdropFilter: 'blur(10px)',
    borderRight: `1px solid rgba(0, 162, 255, 0.1)`,
    boxShadow: SHADOWS.surface,
  }

  return (
    <>
      {isMobile ? (
        <Drawer
          variant="temporary"
          open={props.mobileOpen}
          onClose={props.toggleDrawer}
          ModalProps={{ keepMounted: true }}
          PaperProps={{
            sx: sidebarStyles
          }}
        >
          <Box sx={{ width: 240 }}>
            <Toolbar />
            <List sx={{ px: 2 }}>
              <Items
                setContentsType={props.setContentsType}
                setShowCards={props.setShowCards}
                selectedLanguage={props.selectedLanguage}
                setSelectedLanguage={props.setSelectedLanguage}
                mobileOpen={props.mobileOpen}
                toggleDrawer={props.toggleDrawer}
              />
            </List>
          </Box>
        </Drawer>
      ) : (
        <Box sx={{ 
          width: 240,
          ...sidebarStyles,
          height: '100vh',
          position: 'sticky',
          top: 0,
        }}>
          <Toolbar />
          <List sx={{ px: 2 }}>
            <Items
              setContentsType={props.setContentsType}
              setShowCards={props.setShowCards}
              selectedLanguage={props.selectedLanguage}
              setSelectedLanguage={props.setSelectedLanguage}
              mobileOpen={props.mobileOpen}
              toggleDrawer={props.toggleDrawer}
            />
          </List>
        </Box>
      )}
    </>
  )
}

export default SideBar