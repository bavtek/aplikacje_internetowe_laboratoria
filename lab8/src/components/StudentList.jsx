import StudentCard from "./StudentCard"

export default function StudentList({
  students,
  totalCount,
  selectedId,
  togglingId = null,
  deletingId = null,
  onSelect,
  onDelete,
  onToggleActive
}) {
  if (totalCount === 0) {
    return <p>Brak studentów.</p>
  }

  if (students.length === 0) {
    return <p>Brak wyników wyszukiwania.</p>
  }

  return (
    <section>
      {students.map(student => (
        <StudentCard
          key={student.id}
          student={student}
          selected={student.id === selectedId}
          isToggling={togglingId === student.id}
          isDeleting={deletingId === student.id}
          onSelect={onSelect}
          onDelete={onDelete}
          onToggleActive={onToggleActive}
        />
      ))}
    </section>
  )
}
