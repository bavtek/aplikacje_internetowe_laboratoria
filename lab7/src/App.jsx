import Header from "./components/Header"
import Footer from "./components/Footer"
import StudentSummary from "./components/StudentSummary"
import StudentList from "./components/StudentList"
import initialStudents from "./data/initialStudents"

function filterStudents(students, query, fieldOfStudy) {
  const normalizedQuery = query.trim().toLowerCase()
  const normalizedField = fieldOfStudy.trim().toLowerCase()

  return students.filter(student => {
    const matchesQuery =
      !normalizedQuery ||
      student.fullName.toLowerCase().includes(normalizedQuery)

    const matchesField =
      !normalizedField ||
      student.fieldOfStudy.toLowerCase() === normalizedField

    return matchesQuery && matchesField
  })
}

const query = ""
const fieldOfStudy = ""

export default function App() {
  const total = initialStudents.length
  const active = initialStudents.filter(s => s.active).length

  const filteredStudents = filterStudents(initialStudents, query, fieldOfStudy)
  const visibleStudents = [...filteredStudents].sort((a, b) =>
    a.fullName.localeCompare(b.fullName, "pl")
  )

  return (
    <>
      <Header title="Panel studentów" />
      <main>
        <StudentSummary total={total} active={active} />
        <StudentList
          students={visibleStudents}
          totalCount={initialStudents.length}
        />
      </main>
      <Footer />
    </>
  )
}