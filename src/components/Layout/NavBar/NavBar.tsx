import { Dispatch, SetStateAction, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import Toolbar from "@mui/material/Toolbar"
import AppBar from "@mui/material/AppBar"
import IconButton from "@mui/material/IconButton"
import MenuIcon from "@mui/icons-material/Menu"
import LanguageIcon from "@mui/icons-material/Language"
import DarkModeIcon from "@mui/icons-material/DarkMode"
import LightModeIcon from "@mui/icons-material/LightMode"
import Menu from "@mui/material/Menu"
import MenuItem from "@mui/material/MenuItem"
import Box from "@mui/material/Box"
import TitleAndLogo from "./parts/TitleAndLogo"
import DesktopNavigation from "./parts/DesktopNavigation"
import Language from "./parts/Language"
import { NavBarProps } from "../../types"
import { SHADOWS, TRANSITIONS } from "../../shared/styleConstants"
import { useTheme } from "../../../contexts/ThemeContext"

const NavBar: React.FC<NavBarProps> = (props) => {
  const { mode, colors, toggleTheme } = useTheme()
  const { categoryName } = useParams<{ categoryName: string }>()
  const navigate = useNavigate()
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  }

  const handleMenuClose = (lang: string) => {
    props.setSelectedLanguage(lang);
    navigate(`/${lang}/${categoryName}`);
    setAnchorEl(null);
  }


  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar sx={{
        position: "relative",
        zIndex: 1201,
        background: mode === 'light' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(30, 41, 59, 0.95)',
        backdropFilter: 'blur(10px)',
        color: colors.primary,
        boxShadow: SHADOWS.surface,
        borderBottom: `1px solid rgba(0, 162, 255, 0.1)`,
      }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: 1 }}>
          {/* Mobile Menu Button - Absolute Left */}
          {/* Left Side: Mobile Menu Button or Spacer */}
          {props.isMobile ? (
            <IconButton
              edge="start"
              sx={{
                color: colors.primary,
                transition: TRANSITIONS.fast,
                '&:hover': {
                  background: 'rgba(0, 162, 255, 0.1)',
                  transform: 'scale(1.05)',
                }
              }}
              aria-label="menu"
              onClick={props.toggleDrawer}
            >
              <MenuIcon />
            </IconButton>
          ) : (
            <Box sx={{ width: 40 }} /> // Spacer to force space-between to push right controls to the end
          )}

          {/* Site Title Removed as requested */}

          {/* Desktop Navigation - Absolute Center */}
          {!props.isMobile && (
            <Box sx={{
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              alignItems: 'center'
            }}>
              <DesktopNavigation
                selectedLanguage={props.selectedLanguage}
                setContentsType={props.setContentsType}
                setShowCards={props.setShowCards}
              />
            </Box>
          )}

          {/* Right side spacer if mobile, otherwise Theme/Lang controls */}
          {props.isMobile ? (
            <Box sx={{ width: 40 }} /> // Spacer to balance mobile menu icon
          ) : (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {/* Dark Mode Toggle */}
              <IconButton
                sx={{
                  color: colors.primary,
                  transition: TRANSITIONS.fast,
                  background: 'rgba(0, 162, 255, 0.05)',
                  '&:hover': {
                    background: 'rgba(0, 162, 255, 0.15)',
                    transform: 'scale(1.1)',
                  }
                }}
                onClick={toggleTheme}
                aria-label="toggle theme"
              >
                {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
              </IconButton>

              {/* Language Selector */}
              <IconButton
                sx={{
                  color: colors.primary,
                  transition: TRANSITIONS.fast,
                  background: 'rgba(0, 162, 255, 0.05)',
                  '&:hover': {
                    background: 'rgba(0, 162, 255, 0.15)',
                    transform: 'scale(1.1)',
                  }
                }}
                onClick={handleMenuOpen}
              >
                <LanguageIcon />
              </IconButton>
            </Box>
          )}

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
            PaperProps={{
              sx: {
                mt: 1,
                borderRadius: '12px',
                boxShadow: SHADOWS.cardHover,
                border: `1px solid rgba(0, 162, 255, 0.1)`,
                background: mode === 'light' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(30, 41, 59, 0.95)',
                backdropFilter: 'blur(10px)',
              }
            }}
          >
            <MenuItem
              onClick={() => handleMenuClose("en")}
              sx={{
                py: 1.5,
                px: 3,
                color: colors.primary,
                transition: TRANSITIONS.fast,
                '&:hover': {
                  background: 'rgba(0, 162, 255, 0.1)',
                }
              }}
            >
              English
            </MenuItem>
            <MenuItem
              onClick={() => handleMenuClose("jp")}
              sx={{
                py: 1.5,
                px: 3,
                color: colors.primary,
                transition: TRANSITIONS.fast,
                '&:hover': {
                  background: 'rgba(0, 162, 255, 0.1)',
                }
              }}
            >
              日本語
            </MenuItem>
            {/* Thai Disabled as requested */}
            {/* <MenuItem
              onClick={() => handleMenuClose("th")}
              sx={{
                py: 1.5,
                px: 3,
                color: colors.primary,
                transition: TRANSITIONS.fast,
                '&:hover': {
                  background: 'rgba(0, 162, 255, 0.1)',
                }
              }}
            >
              ไทย
            </MenuItem> */}
          </Menu>
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default NavBar