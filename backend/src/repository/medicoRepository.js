import { conection } from "./server.js";

export async function buscarMedico() {
    const comando = `
    SELECT
    `

    const [registros] = (await conection).query(comando)
}

