const mongoose = require("mongoose")
const { mongoUri } = require("../config/env")
const Student = require("../models/Student")

const CITIES = ["Lublin", "Warszawa", "Kraków", "Wrocław", "Gdańsk", "Poznań"]
const FIELDS = ["Informatyka", "Matematyka", "Automatyka", "Cyberbezpieczeństwo"]
const FIRST_NAMES = ["Jan", "Anna", "Piotr", "Maria", "Tomasz", "Katarzyna", "Michał", "Agnieszka"]
const LAST_NAMES = ["Nowak", "Kowalski", "Wiśniewski", "Wójcik", "Kowalczyk", "Kamiński", "Lewandowski", "Zając"]

function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)]
}

async function main() {
    await mongoose.connect(mongoUri)
    console.log("Połączono z MongoDB")

    await Student.deleteMany({})

    const students = []
    for (let i = 1; i <= 5000; i++) {
        const firstName = pickRandom(FIRST_NAMES)
        const lastName = pickRandom(LAST_NAMES)
        const albumNumber = String(100000 + i)

        students.push({
            fullName: `${firstName} ${lastName} (${albumNumber})`,
            email: `student.${albumNumber}@example.com`,
            city: pickRandom(CITIES),
            fieldOfStudy: pickRandom(FIELDS),
            year: (i % 5) + 1,
            active: i % 4 !== 0
        })
    }

    await Student.insertMany(students)
    await Student.syncIndexes()
    console.log("Wstawiono 5000 studentów i zsynchronizowano indeksy.")

    // Sprawdzenie explain("executionStats") dla zapytania z filtrem i sortowaniem
    const explainResult = await Student.find({ city: "Lublin" })
        .sort({ fullName: 1, _id: 1 })
        .limit(10)
        .explain("executionStats")

    const stats = explainResult.executionStats
    console.log("Statystyki zapytania (explain):")
    console.log("- Etap:", stats.executionStages.stage, "| Input stage:", stats.executionStages.inputStage?.stage)
    console.log("- totalDocsExamined:", stats.totalDocsExamined)
    console.log("- executionTimeMillis:", stats.executionTimeMillis)
}

main()
    .catch((err) => {
        console.error(err)
        process.exitCode = 1
    })
    .finally(async () => {
        await mongoose.disconnect()
    })