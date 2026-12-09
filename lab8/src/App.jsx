import { BrowserRouter, Routes, Route, NavLink, Navigate } from "react-router"
import "./App.css"
import Header from "./components/Header"
import Footer from "./components/Footer"
import StudentsPage from "./pages/StudentsPage"
import StudentDetailsPage from "./pages/StudentDetailsPage"
import EditStudentPage from "./pages/EditStudentPage"
import NotFoundPage from "./pages/NotFoundPage"

export default function App() {
  return (
    <BrowserRouter>
      <Header title="Panel studentów" />
      <nav className="main-nav">
        <NavLink to="/students">Studenci</NavLink>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/students" replace />} />
          <Route path="/students" element={<StudentsPage />} />
          <Route path="/students/:id" element={<StudentDetailsPage />} />
          <Route path="/students/:id/edit" element={<EditStudentPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
