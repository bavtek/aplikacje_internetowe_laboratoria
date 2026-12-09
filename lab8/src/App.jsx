import { useState } from "react"
import { BrowserRouter, Routes, Route, NavLink, Navigate } from "react-router"
import "./App.css"
import Header from "./components/Header"
import Footer from "./components/Footer"
import StudentsPage from "./pages/StudentsPage"
import StudentDetailsPage from "./pages/StudentDetailsPage"
import NotFoundPage from "./pages/NotFoundPage"

export default function App() {
  const [students, setStudents] = useState([])

  function addStudent(data) {
    // W 8.1 nie nadajemy już id lokalnie - serwer nada id w zadaniu 8.5
    setStudents(current => [...current, data])
  }

  function deleteStudent(id) {
    setStudents(current => current.filter(student => student.id !== id))
  }

  function toggleActive(id) {
    setStudents(current =>
      current.map(student =>
        student.id === id
          ? { ...student, active: !student.active }
          : student
      )
    )
  }

  return (
    <BrowserRouter>
      <Header title="Panel studentów" />
      <nav className="main-nav">
        <NavLink to="/students">Studenci</NavLink>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/students" replace />} />
          <Route
            path="/students"
            element={
              <StudentsPage
                students={students}
                onAddStudent={addStudent}
                onDeleteStudent={deleteStudent}
                onToggleActive={toggleActive}
              />
            }
          />
          <Route
            path="/students/:id"
            element={<StudentDetailsPage students={students} />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
