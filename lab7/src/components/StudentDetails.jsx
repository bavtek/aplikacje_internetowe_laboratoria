export default function StudentDetails({ student, onClose }) {
  if (!student) {
    return null
  }

  return (
    <aside aria-label="Szczegóły studenta" className="student-details">
      <h2>Szczegóły studenta</h2>
      <p><strong>Imię i nazwisko:</strong> {student.fullName}</p>
      <p><strong>E-mail:</strong> {student.email}</p>
      <p><strong>Miasto:</strong> {student.city}</p>
      <p><strong>Kierunek:</strong> {student.fieldOfStudy}</p>
      <p><strong>Rok studiów:</strong> {student.year}</p>
      <p><strong>Status:</strong> {student.active ? "Aktywny" : "Nieaktywny"}</p>
      <p><strong>Data dodania:</strong> {new Date(student.createdAt).toLocaleString("pl-PL")}</p>
      <button type="button" onClick={onClose}>
        Zamknij szczegóły
      </button>
    </aside>
  )
}