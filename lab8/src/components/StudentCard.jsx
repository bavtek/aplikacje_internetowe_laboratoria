import { Link } from "react-router"

export default function StudentCard({
  student,
  selected,
  isToggling = false,
  onSelect,
  onDelete,
  onToggleActive
}) {
  return (
    <article
      className={selected ? "student-card selected" : "student-card"}
    >
      <h2>
        <Link to={`/students/${student.id}`}>{student.fullName}</Link>
      </h2>
      <p>{student.email}</p>
      <p>{student.city}</p>
      <p>{student.fieldOfStudy}, rok {student.year}</p>

      <label>
        <input
          type="checkbox"
          checked={student.active}
          disabled={isToggling}
          onChange={() => onToggleActive(student.id)}
        />
        Aktywny
      </label>

      <div>
        <button type="button" onClick={() => onSelect(student.id)}>
          Wybierz
        </button>
        <Link to={`/students/${student.id}`} className="btn-link">
          Szczegóły
        </Link>
        <Link to={`/students/${student.id}/edit`} className="btn-link">
          Edytuj
        </Link>
        <button
          type="button"
          aria-label={`Usuń ${student.fullName}`}
          onClick={() => onDelete(student.id)}
        >
          Usuń
        </button>
      </div>
    </article>
  )
}
