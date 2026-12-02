import Header from "./components/Header"
import Footer from "./components/Footer"
import StudentSummary from "./components/StudentSummary"

const total = 12
const active = 9

export default function App() {
  return (
    <>
      <Header title="Panel studentów" />
      <main>
        <StudentSummary total={total} active={active} />
      </main>
      <Footer />
    </>
  )
}