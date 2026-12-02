const pool = require("../../db/mysql")

async function findAll({ city, page = 1, limit = 10 } = {}) {
    const safePage = Math.max(Number(page) || 1, 1)
    const safeLimit = Math.min(Math.max(Number(limit) || 10, 1), 50)
    const offset = (safePage - 1) * safeLimit

    const conditions = []
    const params = []

    if (typeof city === "string" && city.trim()) {
        conditions.push("city = ?")
        params.push(city.trim())
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : ""

    const dataSql = `
        SELECT id, full_name, email, city, field_of_study, year, active, created_at
        FROM students
        ${whereClause}
        ORDER BY full_name, id
        LIMIT ? OFFSET ?
    `

    const countSql = `
        SELECT COUNT(*) AS total
        FROM students
        ${whereClause}
    `

    const [rows] = await pool.execute(dataSql, [...params, String(safeLimit), String(offset)])
    const [countRows] = await pool.execute(countSql, params)

    return {
        items: rows,
        total: Number(countRows[0].total)
    }
}

async function findById(id) {
    const numericId = Number(id)
    if (!Number.isInteger(numericId) || numericId <= 0) {
        return null
    }

    const [rows] = await pool.execute(
        "SELECT id, full_name, email, city, field_of_study, year, active, created_at FROM students WHERE id = ?",
        [numericId]
    )

    return rows[0] || null
}

async function create({ full_name, email, city, field_of_study, year, active = true }) {
    const [result] = await pool.execute(
        `INSERT INTO students (full_name, email, city, field_of_study, year, active)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [full_name, email, city, field_of_study, year, active ? 1 : 0]
    )

    return findById(result.insertId)
}

async function remove(id) {
    const numericId = Number(id)
    if (!Number.isInteger(numericId) || numericId <= 0) {
        return false
    }

    const [result] = await pool.execute("DELETE FROM students WHERE id = ?", [numericId])
    return result.affectedRows > 0
}

module.exports = { findAll, findById, create, remove }