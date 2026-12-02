import { useState } from "react"
import Header from "./components/Header"
import Footer from "./components/Footer"
import StudentSummary from "./components/StudentSummary"
import StudentForm from "./components/StudentForm"
import StudentList from "./components/StudentList"
import StudentDetails from "./components/StudentDetails"
import initialStudents from "./data/initialStudents"

function filterStudents(students, query, fieldOfStudy) {
  const normalizedQuery = query.trim().toLowerCase()
  const normalizedField = fieldOfStudy.trim().toLowerCase()

  return students.filter(student => {
    const matchesQuery =
      !normalizedQuery ||
      student.fullName.toLowerCase().includes(normalizedQuery)

    const matchesField =
      !normalizedField ||
      student.fieldOfStudy.toLowerCase() === normalizedField

    return matchesQuery && matchesField
  })
}

const query = ""
const fieldOfStudy = ""

export default function App() {
  const [students, setStudents] = useState(initialStudents)
  const [selectedId, setSelectedId] = useState(null)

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

  const total = students.length
  const active = students.filter(s => s.active).length
  const existingEmails = students.map(s => s.email)

  const filteredStudents = filterStudents(students, query, fieldOfStudy)
  const visibleStudents = [...filteredStudents].sort((a, b) =>
    a.fullName.localeCompare(b.fullName, "pl")
  )

  const selectedStudent = students.find(s => s.id === selectedId) || null

  return (
    <>
      <Header title="Panel studentów" />
      <main>
        <StudentSummary total={total} active={active} />
        <StudentForm onAdd={addStudent} existingEmails={existingEmails} />
        <StudentDetails
          student={selectedStudent}
          onClose={() => setSelectedId(null)}
        />
        <StudentList
          students={visibleStudents}
          totalCount={students.length}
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