import { BrowserRouter, Routes, Route } from "react-router-dom"
import './App.css'
import Layout from './components/Layout'
import EditorLayout from "./pages/Editor/EditorLayout"
import Dashboard from './pages/Dashboard/Dashboard'
import Editor from './pages/Editor/Editor'
import ExportPage from "./pages/Export/ExportPage"
import Login from "./pages/Authentication/Login"
import Signup from "./pages/Authentication/Signup"
import HomePage from "./pages/Home/HomePage"
import ProtectedRoute from "./routes/ProtectedRoute"
import PublicRoute from "./routes/PublicRoute"
import NotFound from "./pages/NotFound/NotFound"
import DesktopOnlyRoute from "./routes/DesktopOnlyRoute"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />

          <Route element={<DesktopOnlyRoute />}>
            <Route element={<PublicRoute />}>
              <Route path="login" element={<Login />} />
              <Route path="signup" element={<Signup />} />
            </Route>

            <Route element={<ProtectedRoute />}>
              <Route path="pages" element={<Dashboard />} />
              <Route path="pages/:id/export" element={<ExportPage />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>

        <Route element={<DesktopOnlyRoute editor withHeader />}>
          <Route element={<ProtectedRoute />}>
            <Route element={<EditorLayout />}>
              <Route path="pages/:id" element={<Editor />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App
