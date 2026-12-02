const pool = require("../../db/mysql")

async function findCoursesByStudent(studentId) {
    const [rows] = await pool.execute(
        `SELECT
            s.id,
            s.full_name,
            c.id AS course_id,
            c.name AS course_name,
            c.ects,
            e.grade,
            e.enrolled_at
         FROM enrollments e
         JOIN students s ON s.id = e.student_id
         JOIN courses c ON c.id = e.course_id
         WHERE s.id = ?
         ORDER BY c.name`,
        [Number(studentId)]
    )

    return rows
}

module.exports = { findCoursesByStudent }