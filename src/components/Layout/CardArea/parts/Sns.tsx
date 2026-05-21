import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
// import YouTube from '@mui/icons-material/YouTube'
import GitHub from '@mui/icons-material/GitHub'
import LinkedIn from '@mui/icons-material/LinkedIn'
import NoteLogoBlack from '../../../../assets/note_logo.png'
import NoteLogoWhite from '../../../../assets/note_logo_white.png'
// Ensure exact import paths
// import LeetCodeLogoBlack from '../../../../assets/leetcode_black.png'
// import LeetCodeLogoWhite from '../../../../assets/leetcode_white.png'
import XBlack  from '../../../../assets/x_black.png'
import XWhite  from '../../../../assets/x_white.png'
import { useTheme } from '../../../../contexts/ThemeContext'

const SNS = () => {
  const { mode, colors } = useTheme()

  const snsLinks = [
    { icon: <img src={mode === 'dark' ? XWhite : XBlack} alt="X" height="25px" />, link: "https://x.com/jun_uen0" },
    { icon: <img src={mode === 'dark' ? NoteLogoWhite : NoteLogoBlack} alt="Note" height="25px" />, link: "https://note.com/jun_uen0" },
    { icon: <GitHub sx={{ color: colors.primary }} />, link: "https://github.com/jun-uen0" },
    { icon: <LinkedIn sx={{ color: colors.primary }} />, link: "https://www.linkedin.com/in/jun-uen0" },
    // { icon: <img src={mode === 'dark' ? LeetCodeLogoWhite : LeetCodeLogoBlack} alt="LeetCode" height="25px" />, link: "https://leetcode.com/u/jun-uen0" },
    // { icon: <YouTube />, link: "https://www.youtube.com/@JunTechJPN" },
    // { icon: <img src={Threads} alt="Threads" height="25px" />, link: "https://www.threads.net/@jun__ueno" },
  ]

  return (
    <Grid container spacing={3} justifyContent="center" alignItems="center" style={{ textAlign: 'center' }}>
      {snsLinks.map((sns, index) => (
        <Grid item xs={3} sm={3} key={index}>
          <Button
            href={sns.link}
            target="_blank"
            color="secondary"
            style={{ minWidth: '50px' }}
          >
            {sns.icon}
          </Button>
        </Grid>
      ))}
    </Grid>
  )
}

export default SNS