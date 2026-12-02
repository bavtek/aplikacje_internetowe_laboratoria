const mongoose = require("mongoose")
const { mongoUri } = require("../src/config/env")
const repo = require("../src/repositories/studentRepository")

async function main() {
    await mongoose.connect(mongoUri)

    const standard = await repo.findAll({ city: "Lublin", sortBy: "fullName", order: "asc", page: 1, limit: 10 })
    console.log("Standard (Lublin, page 1, limit 10):", standard.items.length, "z", standard.total)

    const pageZero = await repo.findAll({ city: "Lublin", page: 0, limit: 5 })
    console.log("page=0 (powinno działać jak page=1):", pageZero.items.length)

    const pageNegative = await repo.findAll({ city: "Lublin", page: -1, limit: 5 })
    console.log("page=-1 (powinno działać jak page=1):", pageNegative.items.length)

    const limitMax = await repo.findAll({ city: "Lublin", page: 1, limit: 1000 })
    console.log("limit=1000 (ucięte do max 50):", limitMax.items.length)

    const limitInvalid = await repo.findAll({ city: "Lublin", page: 1, limit: "abc" })
    console.log('limit="abc" (domyślne 10):', limitInvalid.items.length)

    const outOfRange = await repo.findAll({ city: "Lublin", page: 9999, limit: 10 })
    console.log("page=9999 (pusta strona):", outOfRange.items.length, "total:", outOfRange.total)
}

main()
    .catch((err) => {
        console.error(err)
        process.exitCode = 1
    })
    .finally(async () => {
        await mongoose.disconnect()
    })