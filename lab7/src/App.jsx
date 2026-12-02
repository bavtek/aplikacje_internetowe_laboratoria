import { useEffect, useState } from "react"
import Header from "./components/Header"
import Footer from "./components/Footer"
import StudentSummary from "./components/StudentSummary"
import StudentForm from "./components/StudentForm"
import StudentFilters from "./components/StudentFilters"
import StudentList from "./components/StudentList"
import StudentDetails from "./components/StudentDetails"
import initialStudents from "./data/initialStudents"
import { filterAndSortStudents } from "./utils/studentFilters"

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
  // Stan domenowy inicjalizowany z localStorage
  const [students, setStudents] = useState(loadStudents)

  // Stan interfejsu
  const [selectedId, setSelectedId] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [fieldOfStudy, setFieldOfStudy] = useState("")
  const [sort] = useState("fullName")
  const [order, setOrder] = useState("asc")

  // Synchronizacja stanu studentów z localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
  }, [students])

  // Synchronizacja tytułu strony z liczbą studentów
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
    setIsFormOpen(false)
  }

  function deleteStudent(id) {
    setStudents(current => current.filter(student => student.id !== id))
    setSelectedId(current => (current === id ? null : current))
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
    setSelectedId(null)
    setSearchQuery("")
    setFieldOfStudy("")
  }

  // Wartości wyliczane
  const totalCount = students.length
  const activeCount = students.filter(student => student.active).length
  const existingEmails = students.map(student => student.email)
  const availableFields = [
    ...new Set(students.map(student => student.fieldOfStudy))
  ].sort((a, b) => a.localeCompare(b, "pl"))

  const visibleStudents = filterAndSortStudents(students, {
    searchQuery,
    fieldOfStudy,
    sort,
    order
  })

  const selectedStudent = students.find(s => s.id === selectedId) || null

  return (
    <>
      <Header title="Panel studentów" />
      <main>
        <StudentSummary total={totalCount} active={activeCount} />

        <div>
          <button
            type="button"
            onClick={() => setIsFormOpen(current => !current)}
          >
            {isFormOpen ? "Ukryj formularz" : "Dodaj nowego studenta"}
          </button>

          <button type="button" onClick={resetToSampleData}>
            Przywróć dane przykładowe
          </button>
        </div>

        {isFormOpen && (
          <StudentForm onAdd={addStudent} existingEmails={existingEmails} />
        )}

        <StudentFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          fieldOfStudy={fieldOfStudy}
          onFieldChange={setFieldOfStudy}
          availableFields={availableFields}
          order={order}
          onOrderChange={setOrder}
          filteredCount={visibleStudents.length}
        />

        <StudentDetails
          student={selectedStudent}
          onClose={() => setSelectedId(null)}
        />

        <StudentList
          students={visibleStudents}
          totalCount={totalCount}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onDelete={deleteStudent}
          onToggleActive={toggleActive}
        />
      </main>
      <Footer />
    </>
  )
}