const { Client } = require("pg")

const client = new Client({
    host: "localhost",
    port: 5432,
    user: "postgres",
    password: "admin123",
    database: "Evaluacionmod5"
})

const setupDB = async () => {
    try {
        await client.connect()
        await client.query(`DROP TABLE IF EXISTS finanzas_personales;`)
        await client.query(`
            CREATE TABLE IF NOT EXISTS finanzas_personales (
                id          SERIAL PRIMARY KEY,
                descripcion VARCHAR(100) NOT NULL,
                monto       INT NOT NULL,
                tipo        VARCHAR(20) NOT NULL
            );
        `)

        await client.query(`
            INSERT INTO finanzas_personales(descripcion, monto, tipo)
            VALUES ('Sueldo', 800000, 'ingreso'),
                   ('Arriendo', 300000, 'gasto'),
                   ('Supermercado', 120000, 'gasto');
        `)

        console.log("Base de datos inicializada con éxito")
    } catch (error) {
        console.error(error)
    } finally {
        await client.end()
        console.log("Proceso terminado")
    }
}

setupDB()