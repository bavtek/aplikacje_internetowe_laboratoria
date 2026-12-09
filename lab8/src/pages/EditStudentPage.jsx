import { Link, useParams } from "react-router"

export default function EditStudentPage() {
  const { id } = useParams()

  return (
    <section className="student-details">
      <h2>Edycja studenta (ID: {id})</h2>
      <p>Formularz edycji zostanie zaimplementowany w zadaniu 8.6.</p>
      <Link to={`/students/${id}`} className="btn-link">
        Powrót do szczegółów
      </Link>
    </section>
  )
}
