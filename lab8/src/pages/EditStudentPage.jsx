import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router"
import { studentsApi } from "../api/studentsApi"
import StudentForm from "../components/StudentForm"
import {
  toFormValues,
  toStudentPayload,
  toFieldErrors
} from "../utils/studentPayload"

export default function EditStudentPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [student, setStudent] = useState(null)
  const [status, setStatus] = useState("loading")
  const [error, setError] = useState("")

  const [formStatus, setFormStatus] = useState("idle")
  const [formError, setFormError] = useState("")
  const [serverErrors, setServerErrors] = useState({})

  useEffect(() => {
    const controller = new AbortController()

    async function loadStudent() {
      setStatus("loading")
      setError("")
      try {
        const data = await studentsApi.getById(id, {
          signal: controller.signal
        })
        setStudent(data)
        setStatus("data")
      } catch (err) {
        if (err.name === "AbortError") return
        setError(
          err.status === 404
            ? "Student nie istnieje."
            : err.message
        )
        setStatus("error")
      }
    }

    loadStudent()

    return () => controller.abort()
  }, [id])

  async function handleUpdate(form) {
    setFormStatus("saving")
    setFormError("")
    setServerErrors({})
    try {
      const updated = await studentsApi.update(id, toStudentPayload(form))
      setStudent(updated)
      setFormStatus("success")
      navigate(`/students/${updated.id}`)
      return true
    } catch (err) {
      setFormStatus("error")
      setFormError(err.message)
      setServerErrors(toFieldErrors(err))
      return false
    }
  }

  if (status === "loading") {
    return <p>Ładowanie danych studenta...</p>
  }

  if (status === "error") {
    return (
      <section className="student-details" role="alert">
        <p>{error}</p>
        <Link to="/students" className="btn-link">
          Powrót do listy studentów
        </Link>
      </section>
    )
  }

  return (
    <section>
      <h2>Edycja studenta: {student.fullName}</h2>
      {formError && <p role="alert">{formError}</p>}
      <StudentForm
        key={student.id}
        initialValues={toFormValues(student)}
        onSubmit={handleUpdate}
        serverErrors={serverErrors}
        saving={formStatus === "saving"}
        submitLabel="Zapisz zmiany"
      />
      <div className="toolbar">
        <Link to={`/students/${student.id}`} className="btn-link">
          Anuluj
        </Link>
      </div>
    </section>
  )
}
