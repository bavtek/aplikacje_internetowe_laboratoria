USE lab5;

-- 1. Wszystkie zapisy (JOIN 3 tabel)
SELECT s.full_name, c.name AS course_name, e.grade
FROM enrollments e
JOIN students s ON s.id = e.student_id
JOIN courses c ON c.id = e.course_id
ORDER BY s.full_name, c.name;

-- 2. Wszyscy studenci z miasta Lublin
SELECT id, full_name, email, city, field_of_study, year, active
FROM students
WHERE city = 'Lublin'
ORDER BY full_name;

-- 3. Studenci zapisani na więcej niż jeden kurs
SELECT s.id, s.full_name, COUNT(e.course_id) AS courses_count
FROM students s
JOIN enrollments e ON e.student_id = s.id
GROUP BY s.id, s.full_name
HAVING COUNT(e.course_id) > 1;

-- 4. Wszyscy studenci wraz z liczbą kursów (z uwzględnieniem studentów bez zapisów - LEFT JOIN)
SELECT s.id, s.full_name, COUNT(e.course_id) AS courses_count
FROM students s
LEFT JOIN enrollments e ON e.student_id = s.id
GROUP BY s.id, s.full_name
ORDER BY courses_count DESC, s.full_name;

-- 5. Średnia ocena dla każdego kursu
SELECT c.id, c.name, ROUND(AVG(e.grade), 2) AS average_grade
FROM courses c
LEFT JOIN enrollments e ON e.course_id = c.id
GROUP BY c.id, c.name;

-- 6. Kursy, na które zapisano co najmniej dwóch studentów
SELECT c.id, c.name, COUNT(e.student_id) AS students_count
FROM courses c
JOIN enrollments e ON e.course_id = c.id
GROUP BY c.id, c.name
HAVING COUNT(e.student_id) >= 2;