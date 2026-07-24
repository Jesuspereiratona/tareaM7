const path = require("node:path")
const { Pool } = require('pg')
const express = require("express")
const app = express()

const PORT = process.env.PORT || 3001

const pool = new Pool({
    host: "localhost",
    port: 5432,
    user: "postgres",
    password: "admin123",
    database: "Evaluacionmod5"
})

app.use(express.static(path.join(__dirname, "/public")))

app.get("/finanzas", async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM finanzas_personales;')
        res.status(200).json({ data: result.rows, count: result.rowCount })
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: "Hubo un error al consultar los datos." })
    }
})

app.listen(PORT, () => {
    console.log(`server running on http://localhost:${PORT}`)
})