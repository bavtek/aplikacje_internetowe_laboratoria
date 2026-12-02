import { useEffect, useState } from "react"
import { BrowserRouter, Routes, Route, NavLink, Navigate } from "react-router"
import "./App.css"
import Header from "./components/Header"
import Footer from "./components/Footer"
import StudentsPage from "./pages/StudentsPage"
import StudentDetailsPage from "./pages/StudentDetailsPage"
import NotFoundPage from "./pages/NotFoundPage"
import initialStudents from "./data/initialStudents"

const STORAGE_KEY = "lab7.students"

function loadStudents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return initialStudents
    }
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : initialStudents
  } catch (error) {
    console.error("Nie udało się odczytać danych:", error)
    return initialStudents
  }
}

export default function App() {
  const [students, setStudents] = useState(loadStudents)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
  }, [students])

  useEffect(() => {
    document.title = `Studenci (${students.length})`
  }, [students.length])

  function addStudent(data) {
    setStudents(current => [
      ...current,
      {
        ...data,
        id: Math.max(0, ...current.map(s => s.id)) + 1,
        active: true,
        createdAt: new Date().toISOString()
      }
    ])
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

  function resetToSampleData() {
    setStudents(initialStudents)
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
                onReset={resetToSampleData}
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