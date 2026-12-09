import { Link, useParams } from "react-router"

export default function StudentDetailsPage({ students }) {
  const { id } = useParams()
  const student = students.find(s => s.id === Number(id))

  if (!student) {
    return (
      <section className="student-details">
        <h2>Nie znaleziono studenta</h2>
        <p>Student o identyfikatorze {id} nie istnieje.</p>
        <Link to="/students" className="btn-link">
          Powrót do listy studentów
        </Link>
      </section>
    )
  }

  return (
    <article className="student-details">
      <h2>{student.fullName}</h2>
      <p><strong>ID:</strong> {student.id}</p>
      <p><strong>E-mail:</strong> {student.email}</p>
      <p><strong>Miasto:</strong> {student.city}</p>
      <p><strong>Kierunek studiów:</strong> {student.fieldOfStudy}</p>
      <p><strong>Rok studiów:</strong> {student.year}</p>
      <p><strong>Status:</strong> {student.active ? "Aktywny" : "Nieaktywny"}</p>
      <p><strong>Data utworzenia:</strong> {new Date(student.createdAt).toLocaleString("pl-PL")}</p>

      <Link to="/students" className="btn-link">
        Powrót do listy
      </Link>
    </article>
  )
}