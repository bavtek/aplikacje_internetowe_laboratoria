import { useState } from "react"
import StudentSummary from "../components/StudentSummary"
import StudentForm from "../components/StudentForm"
import StudentFilters from "../components/StudentFilters"
import StudentList from "../components/StudentList"
import StudentDetails from "../components/StudentDetails"
import { filterAndSortStudents } from "../utils/studentFilters"

export default function StudentsPage({
  students,
  onAddStudent,
  onDeleteStudent,
  onToggleActive,
  onReset
}) {
  const [selectedId, setSelectedId] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [fieldOfStudy, setFieldOfStudy] = useState("")
  const [sort] = useState("fullName")
  const [order, setOrder] = useState("asc")

  function handleAdd(data) {
    onAddStudent(data)
    setIsFormOpen(false)
  }

  function handleDelete(id) {
    onDeleteStudent(id)
    setSelectedId(current => (current === id ? null : current))
  }

  function handleReset() {
    onReset()
    setSelectedId(null)
    setSearchQuery("")
    setFieldOfStudy("")
  }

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
      <StudentSummary total={totalCount} active={activeCount} />

      <div className="toolbar">
        <button
          type="button"
          onClick={() => setIsFormOpen(current => !current)}
        >
          {isFormOpen ? "Ukryj formularz" : "Dodaj nowego studenta"}
        </button>

        <button type="button" onClick={handleReset}>
          Przywróć dane przykładowe
        </button>
      </div>

      {isFormOpen && (
        <StudentForm onAdd={handleAdd} existingEmails={existingEmails} />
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
        onDelete={handleDelete}
        onToggleActive={onToggleActive}
      />
    </>
  )
}