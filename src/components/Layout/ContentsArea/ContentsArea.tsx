import { useEffect, useState } from "react"
import ContentCards from "./ContentCards/ContentCards"
import Content from "./Content/Content"
import { ContentsAreaProps } from "../../types"

const ContentsArea: React.FC<ContentsAreaProps> = (props) => {
  const contents = require(`../../../contents/${props.contentsType}.json`)

  const [contentNumber, setContentNumber] = useState(() => {
    if (props.contentsType === "about") {
      return 0
    }
    const savedContentNumber = localStorage.getItem('contentNumber')
    return JSON.parse(savedContentNumber as string) as number ?? -1
  })

  useEffect(() => {
    localStorage.setItem('contentNumber', JSON.stringify(contentNumber))
  }, [contentNumber])

  // If articleId is provided, find the content by ID, otherwise use existing logic
  const getSelectedContent = () => {
    if (props.articleId) {
      const articleIndex = contents.findIndex((content: any, index: number) => index.toString() === props.articleId)
      return articleIndex !== -1 ? contents[articleIndex] : contents[0]
    }
    const validContentNumber = contentNumber >= 0 && contentNumber < contents.length ? contentNumber : 0
    return contents[validContentNumber]
  }

  const selectedContent = getSelectedContent()
  const showCardsMode = !props.articleId && props.showCards

  return (
    <>
      {props.contentsType === "about" || !showCardsMode || props.articleId
        ? <Content
          setShowCards={props.setShowCards}
          content={selectedContent}
          selectedLanguage={props.selectedLanguage}
        />
        : <ContentCards
          setShowCards={props.setShowCards}
          setContentNumber={setContentNumber}
          contents={contents}
        />
      }
    </>
  )
}

export default ContentsArea