import { useState } from "react"
import StudentSummary from "../components/StudentSummary"
import StudentForm from "../components/StudentForm"
import StudentList from "../components/StudentList"

export default function StudentsPage({
  students,
  onAddStudent,
  onDeleteStudent,
  onToggleActive
}) {
  const [isFormOpen, setIsFormOpen] = useState(false)

  function handleAdd(data) {
    onAddStudent(data)
    setIsFormOpen(false)
  }

  const totalCount = students.length
  const activeCount = students.filter(student => student.active).length
  const existingEmails = students.map(student => student.email)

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
      </div>

      {isFormOpen && (
        <StudentForm onAdd={handleAdd} existingEmails={existingEmails} />
      )}

      <StudentList
        students={students}
        totalCount={totalCount}
        selectedId={null}
        onSelect={() => {}}
        onDelete={onDeleteStudent}
        onToggleActive={onToggleActive}
      />
    </>
  )
}
