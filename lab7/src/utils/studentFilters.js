export function filterAndSortStudents(
  students,
  { searchQuery = "", fieldOfStudy = "", sort = "fullName", order = "asc" }
) {
  const normalizedQuery = searchQuery.trim().toLowerCase()
  const normalizedField = fieldOfStudy.trim().toLowerCase()

  const filtered = students.filter(student => {
    const matchesQuery =
      !normalizedQuery ||
      student.fullName.toLowerCase().includes(normalizedQuery)

    const matchesField =
      !normalizedField ||
      student.fieldOfStudy.toLowerCase() === normalizedField

    return matchesQuery && matchesField
  })

  return [...filtered].sort((a, b) => {
    let comparison = 0
    if (sort === "fullName") {
      comparison = a.fullName.localeCompare(b.fullName, "pl")
    }
    return order === "desc" ? -comparison : comparison
  })
}