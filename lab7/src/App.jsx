const studentCount = 12

export default function App() {
  return (
    <main>
      <h1>Panel studentów</h1>
      <p>Aplikacja laboratoryjna React.</p>
      <p>Liczba studentów: {studentCount}</p>
      <p>
        {studentCount > 0
          ? "W systemie są zarejestrowani studenci."
          : "Brak studentów w systemie."}
      </p>
    </main>
  )
}