USE lab5;

INSERT INTO students (full_name, email, city, field_of_study, year, active) VALUES
  ('Anna Nowak', 'anna.nowak@example.com', 'Lublin', 'Informatyka', 2, TRUE),
  ('Piotr Wiśniewski', 'piotr.wisniewski@example.com', 'Lublin', 'Informatyka', 3, TRUE),
  ('Maria Zając', 'maria.zajac@example.com', 'Kraków', 'Matematyka', 1, TRUE),
  ('Tomasz Lis', 'tomasz.lis@example.com', 'Warszawa', 'Informatyka', 4, FALSE);

INSERT INTO courses (name, ects) VALUES
  ('Aplikacje internetowe', 5),
  ('Bazy danych', 6),
  ('Interakcja człowiek-komputer', 4);

INSERT INTO enrollments (student_id, course_id, grade) VALUES
  (1, 1, 4.5),
  (1, 3, 5.0),
  (2, 1, 3.5),
  (3, 2, NULL);