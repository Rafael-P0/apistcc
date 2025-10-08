import * as repo from "../repository/medicoRepository.js"

import { Router } from "express"
const endpoints = Router();

endpoints.get('curso/', async (req, resp) => {
    const registros = await repo.doacao();
    resp.send(registros)
})

export default endpoints;