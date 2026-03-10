import { BrowserRouter, Routes, Route } from "react-router-dom"
import './App.css'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard/Dashboard'
import Editor from './pages/Editor/Editor'
import ExportPage from "./pages/Export/ExportPage"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="pages/:id" element={<Editor />} />
          <Route path="pages/:id/export" element={<ExportPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App