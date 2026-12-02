import { Link } from "react-router"

export default function NotFoundPage() {
  return (
    <section className="student-details">
      <h2>404 – Nie znaleziono strony</h2>
      <p>Podany adres URL nie istnieje w aplikacji.</p>
      <Link to="/students" className="btn-link">
        Przejdź do listy studentów
      </Link>
    </section>
  )
}