import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { studentsApi } from "../api/studentsApi"
import StudentSummary from "../components/StudentSummary"
import StudentList from "../components/StudentList"

export default function StudentsPage() {
  const navigate = useNavigate()

  const [pageData, setPageData] = useState({
    items: [],
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  })
  const [status, setStatus] = useState("loading")
  const [error, setError] = useState("")
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadStudents() {
      setStatus("loading")
      setError("")
      try {
        const data = await studentsApi.list("?page=1&limit=10", {
          signal: controller.signal
        })
        setPageData(data)
        setStatus("data")
      } catch (err) {
        if (err.name === "AbortError") return
        setError(err.message)
        setStatus("error")
      }
    }

    loadStudents()

    return () => controller.abort()
  }, [reloadKey])

  const activeOnPage = pageData.items.filter(s => s.active).length

  if (status === "loading") {
    return <p>Ładowanie studentów...</p>
  }

  if (status === "error") {
    return (
      <section role="alert">
        <p>{error}</p>
        <button
          type="button"
          onClick={() => setReloadKey(value => value + 1)}
        >
          Spróbuj ponownie
        </button>
      </section>
    )
  }

  return (
    <>
      <StudentSummary total={pageData.total} active={activeOnPage} />

      <p>
        Łącznie studentów: <strong>{pageData.total}</strong> | Strona{" "}
        <strong>{pageData.page}</strong> z{" "}
        <strong>{Math.max(pageData.pages, 1)}</strong>
      </p>

      {pageData.items.length === 0 ? (
        <p>Brak studentów.</p>
      ) : (
        <StudentList
          students={pageData.items}
          totalCount={pageData.total}
          selectedId={null}
          onSelect={id => navigate(`/students/${id}`)}
          onDelete={() => {}}
          onToggleActive={() => {}}
        />
      )}
    </>
  )
}
