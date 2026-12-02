const pool = require("../src/db/mysql")

const CITIES = ["Lublin", "Warszawa", "Kraków", "Wrocław", "Gdańsk"]
const FIELDS = ["Informatyka", "Matematyka", "Automatyka"]

async function main() {
    await pool.query("SELECT 1")

    // Usuń istniejące indeksy pomocnicze, jeśli istnieją (do powtarzalnego testu)
    await pool.query("DROP INDEX idx_students_city ON students").catch(() => {})
    await pool.query("DROP INDEX idx_students_city_name ON students").catch(() => {})

    // Wstaw 5000 rekordów testowych w paczkach (bulk insert)
    await pool.query("DELETE FROM students WHERE email LIKE 'bulk.%@example.com'")
    const values = []
    for (let i = 1; i <= 5000; i++) {
        values.push([
            `Student Testowy ${i}`,
            `bulk.${i}@example.com`,
            CITIES[i % CITIES.length],
            FIELDS[i % FIELDS.length],
            (i % 5) + 1,
            1
        ])
    }
    await pool.query(
        "INSERT INTO students (full_name, email, city, field_of_study, year, active) VALUES ?",
        [values]
    )
    console.log("Wstawiono 5000 rekordów testowych.")

    const explainSql = `
        EXPLAIN
        SELECT id, full_name, email, city
        FROM students
        WHERE city = 'Lublin'
        ORDER BY full_name, id
    `

    const [before] = await pool.query(explainSql)
    console.log("\n--- EXPLAIN PRZED utworzeniem indeksów ---")
    console.table(before.map(({ select_type, table, type, key, rows, Extra }) => ({ select_type, table, type, key, rows, Extra })))

    // Utworzenie indeksów jako root lub użytkownik z uprawnieniami INDEX
    await pool.query("CREATE INDEX idx_students_city ON students (city)")
    await pool.query("CREATE INDEX idx_students_city_name ON students (city, full_name)")

    const [after] = await pool.query(explainSql)
    console.log("\n--- EXPLAIN PO utworzeniu indeksów (idx_students_city_name) ---")
    console.table(after.map(({ select_type, table, type, key, rows, Extra }) => ({ select_type, table, type, key, rows, Extra })))
}

main()
    .catch((err) => {
        console.error(err)
        process.exitCode = 1
    })
    .finally(async () => {
        await pool.end()
    })