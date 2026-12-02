const pool = require("../src/db/mysql")
const studentRepo = require("../src/repositories/mysql/studentRepository")
const enrollmentRepo = require("../src/repositories/mysql/enrollmentRepository")
const { enrollStudent } = require("../src/services/enrollmentService")

async function main() {
    // 1. Test połączenia z pulą
    await pool.query("SELECT 1")
    console.log("Połączono z MySQL (pula aktywna).")

    // 2. Filtrowanie i paginacja
    const lublinPage = await studentRepo.findAll({ city: "Lublin", page: 1, limit: 10 })
    console.log("Studenci z Lublina:", lublinPage.items.length, "z", lublinPage.total)

    // 3. Zapytanie JOIN - kursy studenta o id = 1
    const studentCoursesBefore = await enrollmentRepo.findCoursesByStudent(1)
    console.log("\nKursy studenta ID=1 przed zapisem:")
    console.table(studentCoursesBefore)

    // 4. Transakcja zakończona sukcesem (zapis studenta ID=1 na kurs ID=2 - Bazy danych, 6 ECTS -> razem 15 ECTS)
    await pool.execute("DELETE FROM enrollments WHERE student_id = 1 AND course_id = 2")
    const enrolled = await enrollStudent(1, 2, 4.0)
    console.log("Transakcja OK:", enrolled)

    // 5. Test wycofania transakcji przy błędzie w połowie operacji
    try {
        await enrollStudent(2, 2, 5.0, { simulateError: true })
    } catch (err) {
        console.log("Wycofano transakcję po błędzie w połowie:", err.message)
    }
    const student2Courses = await enrollmentRepo.findCoursesByStudent(2)
    console.log("Liczba kursów studenta ID=2 (powinna nadal wynosić 1):", student2Courses.length)

    // 6. Test limitu > 30 ECTS (utworzenie kursu 20 ECTS i próba przekroczenia 30 ECTS dla studenta ID=1)
    const [bigCourseRes] = await pool.execute(
        "INSERT INTO courses (name, ects) VALUES ('Projekt zespołowy XXL', 20)"
    )
    const bigCourseId = bigCourseRes.insertId

    try {
        await enrollStudent(1, bigCourseId, null)
        console.log("BŁĄD: transakcja przekraczająca 30 ECTS nie została wycofana!")
    } catch (err) {
        console.log("Wycofano transakcję (limit ECTS):", err.message)
    }

    // Sprzątanie testowego kursu i nadmiarowego zapisu
    await pool.execute("DELETE FROM courses WHERE id = ?", [bigCourseId])
    await pool.execute("DELETE FROM enrollments WHERE student_id = 1 AND course_id = 2")

    // Podgląd ostatnich wpisów w audit_log
    const [logs] = await pool.query("SELECT id, action, details, created_at FROM audit_log ORDER BY id DESC LIMIT 3")
    console.log("\nOstatnie wpisy w audit_log:")
    console.table(logs)
}

main()
    .catch((err) => {
        console.error(err)
        process.exitCode = 1
    })
    .finally(async () => {
        await pool.end()
    })