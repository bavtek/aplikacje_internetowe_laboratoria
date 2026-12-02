const pool = require("../db/mysql")

async function enrollStudent(studentId, courseId, grade = null, { simulateError = false } = {}) {
    const connection = await pool.getConnection()

    try {
        await connection.beginTransaction()

        await connection.execute(
            `INSERT INTO enrollments (student_id, course_id, grade)
             VALUES (?, ?, ?)`,
            [studentId, courseId, grade]
        )

        // Sprawdzenie łącznej liczby punktów ECTS studenta po zapisie
        const [ectsRows] = await connection.execute(
            `SELECT COALESCE(SUM(c.ects), 0) AS totalEcts
             FROM enrollments e
             JOIN courses c ON c.id = e.course_id
             WHERE e.student_id = ?`,
            [studentId]
        )

        const totalEcts = Number(ectsRows[0].totalEcts)
        if (totalEcts > 30) {
            throw new Error(`Przekroczono limit 30 ECTS (aktualna suma: ${totalEcts} ECTS).`)
        }

        if (simulateError) {
            throw new Error("Symulowany błąd w połowie transakcji.")
        }

        await connection.execute(
            `INSERT INTO audit_log (action, details)
             VALUES (?, JSON_OBJECT('studentId', ?, 'courseId', ?, 'totalEcts', ?))`,
            ["ENROLL_STUDENT", studentId, courseId, totalEcts]
        )

        await connection.commit()
        return { studentId, courseId, totalEcts }
    } catch (error) {
        await connection.rollback()
        throw error
    } finally {
        connection.release()
    }
}

module.exports = { enrollStudent }