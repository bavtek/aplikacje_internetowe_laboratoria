import StudentCard from "./StudentCard"

export default function StudentList({ students, totalCount }) {
  if (totalCount === 0) {
    return <p>Brak studentów.</p>
  }

  if (students.length === 0) {
    return <p>Brak wyników wyszukiwania.</p>
  }

  return (
    <section>
      {students.map(student => (
        <StudentCard key={student.id} student={student} />
      ))}
    </section>
  )
}