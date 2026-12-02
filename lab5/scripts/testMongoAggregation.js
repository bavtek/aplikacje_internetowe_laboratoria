const mongoose = require("mongoose")
const { mongoUri } = require("../src/config/env")
const Student = require("../src/models/Student")
const Course = require("../src/models/Course")
const Enrollment = require("../src/models/Enrollment")

async function main() {
    await mongoose.connect(mongoUri)
    console.log("Połączono z MongoDB")

    await Enrollment.init()
    await Enrollment.deleteMany({})
    await Course.deleteMany({})

    // Pobierz 3 przykładowych studentów z bazy (jeśli brak, utwórz)
    let students = await Student.find().limit(3)
    if (students.length < 3) {
        await Student.deleteMany({})
        students = await Student.insertMany([
            { fullName: "Anna Nowak", email: "anna.nowak@example.com", city: "Lublin", fieldOfStudy: "Informatyka", year: 2 },
            { fullName: "Piotr Wiśniewski", email: "piotr.wisniewski@example.com", city: "Lublin", fieldOfStudy: "Informatyka", year: 3 },
            { fullName: "Maria Zając", email: "maria.zajac@example.com", city: "Kraków", fieldOfStudy: "Matematyka", year: 1 }
        ])
    }

    // 1. Dodaj kursy
    const [webApps, databases, hci] = await Course.insertMany([
        { name: "Aplikacje internetowe", ects: 5 },
        { name: "Bazy danych", ects: 6 },
        { name: "Interakcja człowiek-komputer", ects: 4 }
    ])

    // 2. Dodaj zapisy na kursy
    await Enrollment.insertMany([
        { student: students[0]._id, course: webApps._id, grade: 4.5 },
        { student: students[0]._id, course: hci._id, grade: 5.0 },
        { student: students[1]._id, course: webApps._id, grade: 3.5 },
        { student: students[2]._id, course: databases._id } // brak oceny (null/undefined)
    ])

    // 3. Test duplikatu (ten sam student na ten sam kurs)
    try {
        await Enrollment.create({ student: students[0]._id, course: webApps._id, grade: 4.0 })
        console.log("BŁĄD: duplikat zapisu został dodany")
    } catch (err) {
        if (err.code === 11000) {
            console.log("Duplikat zapisu wykryty poprawnie (kod 11000)")
        } else {
            throw err
        }
    }

    // 4. Pobieranie danych powiązanych przez populate()
    const populated = await Enrollment.find()
        .populate("student", "fullName email")
        .populate("course", "name ects")
        .sort({ createdAt: -1 })

    console.log("\n--- Wynik populate() ---")
    for (const item of populated) {
        console.log(`${item.student.fullName} -> ${item.course.name} (${item.course.ects} ECTS), ocena: ${item.grade ?? "brak"}`)
    }

    // 5. Agregacja: liczba zapisów i średnia ocen dla każdego kursu + $lookup
    const aggregationResult = await Enrollment.aggregate([
        {
            $group: {
                _id: "$course",
                enrollmentsCount: { $sum: 1 },
                averageGrade: { $avg: "$grade" }
            }
        },
        {
            $lookup: {
                from: "courses",
                localField: "_id",
                foreignField: "_id",
                as: "courseInfo"
            }
        },
        {
            $unwind: "$courseInfo"
        },
        {
            $project: {
                _id: 0,
                courseName: "$courseInfo.name",
                ects: "$courseInfo.ects",
                enrollmentsCount: 1,
                averageGrade: { $round: ["$averageGrade", 2] }
            }
        },
        {
            $sort: { enrollmentsCount: -1, courseName: 1 }
        }
    ])

    console.log("\n--- Wynik agregacji ($group + $lookup + $avg) ---")
    console.table(aggregationResult)
}

main()
    .catch((err) => {
        console.error(err)
        process.exitCode = 1
    })
    .finally(async () => {
        await mongoose.disconnect()
    })