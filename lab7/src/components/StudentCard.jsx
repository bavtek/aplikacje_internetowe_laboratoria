export default function StudentCard({ student }) {
  return (
    <article className="student-card">
      <h2>{student.fullName}</h2>
      <p>{student.email}</p>
      <p>{student.city}</p>
      <p>{student.fieldOfStudy}, rok {student.year}</p>
    </article>
  )
}