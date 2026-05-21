import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { Container } from '@mui/material'
import { useParams } from 'react-router-dom'
import ContentCard from './parts/ContentCard'
import { contentType, ContentCardsProps } from '../../../types'
import { COLORS } from '../../../shared/styleConstants'

const ContentCards: React.FC<ContentCardsProps> = (props) => {
  const { categoryName } = useParams<{ categoryName: string }>()

  const getSectionInfo = (category: string | undefined) => {
    switch (category) {
      case 'leetcode':
        return {
          title: 'LeetCode Solutions',
          description: 'Step-by-step solutions to popular coding interview problems'
        }
      case 'algorithms':
        return {
          title: 'Algorithm Explanations',
          description: 'Comprehensive guides to fundamental algorithms and data structures'
        }
      case 'aws':
        return {
          title: 'AWS Tutorials',
          description: 'Cloud computing tutorials and AWS service implementations'
        }
      case 'others':
        return {
          title: 'Development Articles',
          description: 'Docker, React, and various development tools and techniques'
        }
      case 'about':
        return {
          title: 'About',
          description: 'Learn more about this blog and its author'
        }
      case 'projects':
        return {
          title: 'My Projects',
          description: 'Showcase of my personal projects and applications'
        }
      default:
        return {
          title: 'Latest Articles',
          description: 'Explore our collection of programming tutorials and technical insights'
        }
    }
  }

  const sectionInfo = getSectionInfo(categoryName)

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header Section */}
      <Box sx={{ mb: 6, textAlign: 'center' }}>
        <Typography
          variant="h4"
          component="h2"
          sx={{
            mb: 1,
            fontWeight: 700,
            color: COLORS.primary, // Solid color
            textAlign: 'center'
          }}
        >
          {sectionInfo.title}
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: COLORS.secondary,
            textAlign: 'center',
            maxWidth: '600px',
            mx: 'auto'
          }}
        >
          {sectionInfo.description}
        </Typography>
      </Box>

      {/* Cards Grid */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            md: categoryName === 'projects' ? '1fr' : 'repeat(2, 1fr)',
            lg: categoryName === 'projects' ? '1fr' : 'repeat(2, 1fr)'
          },
          gap: 3,
          maxWidth: categoryName === 'projects' ? '800px' : '1000px',
          mx: 'auto'
        }}
      >
        {props.contents.map((content: contentType, idx: number) => {
          return (
            <ContentCard
              key={idx}
              idx={idx}
              title={content.title}
              title_en={content.title_en}
              title_jp={content.title_jp}
              description={content.description}
              description_en={content.description_en}
              description_jp={content.description_jp}
              url={content.url}
              image={content.image}
              image_pc={content.image_pc}
              image_mobile={content.image_mobile}
              setShowCards={props.setShowCards}
              setContentNumber={props.setContentNumber}
            />
          )
        })}
      </Box>
    </Container>
  )
}

export default ContentCards