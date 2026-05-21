import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import Layout from "./components/Layout/Layout"
import { ThemeProvider } from "./contexts/ThemeContext"

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/:language/:categoryName/:articleId" element={<Layout />} />
          <Route path="/:language/:categoryName" element={<Layout />} />
          <Route path="*" element={<Navigate replace to="/jp/projects" />} />
        </Routes>
      </Router>
    </ThemeProvider>
  )
}

export default App
