# Laboratorium 6 – REST API (Node.js, Express, MySQL)

Warstwa REST API zbudowana nad warstwą dostępu do danych (repository) z wykorzystaniem relacyjnej bazy danych MySQL.

## 1. Struktura projektu

```text
lab6/
├── docs/
│   └── api-contract.md          # Specyfikacja kontraktu API (v1)
├── sql/
│   └── schema.sql               # Schemat bazy danych i tabel MySQL
├── src/
│   ├── config/
│   │   └── env.js               # Wczytywanie i walidacja zmiennych środowiskowych
│   ├── controllers/
│   │   └── studentController.js # Obsługa żądań HTTP, mapowanie odpowiedzi
│   ├── db/
│   │   └── mysql.js             # Pula połączeń mysql2/promise
│   ├── errors/
│   │   └── ApiError.js          # Klasa wyjątków aplikacyjnych HTTP
│   ├── mappers/
│   │   └── studentMapper.js     # Konwersja rekordów DB (snake_case) -> API (camelCase)
│   ├── middleware/
│   │   ├── errorHandler.js      # Centralna obsługa błędów (RFC 9457 problem+json)
│   │   └── validate.js          # Middleware przetwarzające błędy express-validator
│   ├── repositories/
│   │   └── mysql/
│   │       ├── enrollmentRepository.js # Zapytania JOIN dla zapisów na kursy
│   │       └── studentRepository.js    # Operacje CRUD, filtrowanie, sortowanie i paginacja
│   ├── routes/
│   │   └── studentRoutes.js     # Definicje tras i reguł walidacji zasobu /students
│   ├── app.js                   # Konfiguracja aplikacji Express
│   └── server.js                # Punkt wejścia uruchamiający serwer HTTP
├── tests/
│   └── students.test.js         # Testy integracyjne API (node:test + supertest)
├── .env.example                 # Przykładowa konfiguracja zmiennych środowiskowych
└── package.json
