const pool = require("../../db/mysql");

async function findCoursesByStudent(studentId) {
  const [rows] = await pool.execute(
    `SELECT
       c.id AS courseId,
       c.name AS courseName,
       c.ects,
       e.grade,
       e.enrolled_at AS enrolledAt
     FROM enrollments e
     JOIN students s ON s.id = e.student_id
     JOIN courses c ON c.id = e.course_id
     WHERE s.id = ?
     ORDER BY c.name`,
    [studentId]
  );
  return rows;
}

module.exports = { findCoursesByStudent };
